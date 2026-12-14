import { useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import {
  setLenisInstance,
  registerLenisInstance,
  unregisterLenisInstance,
  tickLenisInstances,
} from "@/lib/smoothScroll";

export const LENIS_CONFIG = {
  lerp: 0.075,
  smoothWheel: true,
  wheelMultiplier: 0.95,
  touchMultiplier: 1,
} as const;

export default function SmoothScrollProvider() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      ...LENIS_CONFIG,
      autoRaf: false,
    });

    setLenisInstance(lenis);
    registerLenisInstance(lenis);

    let rafId = 0;
    let resizeRaf = 0;

    const startRaf = () => {
      if (rafId || document.visibilityState === "hidden") return;
      const raf = (time: number) => {
        if (document.visibilityState === "hidden") {
          rafId = 0;
          return;
        }
        tickLenisInstances(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);
    };

    const stopRaf = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        stopRaf();
      } else {
        startRaf();
      }
    };

    startRaf();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Coalesce resize recalculations to at most once per animation frame
    const resizeObserver = new ResizeObserver(() => {
      if (resizeRaf) return;
      resizeRaf = window.requestAnimationFrame(() => {
        resizeRaf = 0;
        lenis.resize();
      });
    });
    resizeObserver.observe(document.body);

    // Pause root page inertia only while a modal dialog or intro explicitly locks body scrolling
    const syncBodyScrollLock = () => {
      const isScrollLocked =
        document.body.hasAttribute("data-scroll-locked") ||
        document.body.style.overflow === "hidden";

      if (isScrollLocked) {
        lenis.stop();
      } else {
        lenis.start();
        lenis.resize();
      }
    };

    syncBodyScrollLock();

    const bodyObserver = new MutationObserver(syncBodyScrollLock);
    bodyObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-scroll-locked", "style"],
    });

    // Global delegated handler for internal anchor links (<a href="#section">)
    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const targetNode = event.target as HTMLElement | null;
      const anchor = targetNode?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;

      const destination = document.getElementById(hash.slice(1));
      if (!destination) return;

      event.preventDefault();
      lenis.scrollTo(destination, { offset: -72 });
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.removeEventListener("click", handleAnchorClick);
      bodyObserver.disconnect();
      resizeObserver.disconnect();
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      stopRaf();
      unregisterLenisInstance(lenis);
      lenis.destroy();
      setLenisInstance(null);
    };
  }, []);

  return null;
}

interface SmoothScrollAreaProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  /** True for inline page scrollers (chains cleanly back to page at edges); false for modals/pop-ups */
  overscroll?: boolean;
  /** Re-sync dimensions immediately when dynamic tab/filter content changes */
  refreshKey?: string | number;
  /** Reset nested scroll to top whenever this key changes (e.g. stepping projects inside a modal) */
  resetScrollKey?: string | number;
  /** Smoothly scroll to bottom whenever this key changes (e.g. new chat messages) */
  scrollToBottomKey?: number;
  ariaLabel?: string;
}

export function SmoothScrollArea({
  children,
  className = "",
  contentClassName = "",
  overscroll = false,
  refreshKey,
  resetScrollKey,
  scrollToBottomKey,
  ariaLabel,
}: SmoothScrollAreaProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const nestedLenisRef = useRef<Lenis | null>(null);
  const prevResetKeyRef = useRef(resetScrollKey);
  const prevBottomKeyRef = useRef(scrollToBottomKey);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const detectOrientation = (): "vertical" | "horizontal" => {
      const style = window.getComputedStyle(wrapper);
      const canX =
        ["auto", "overlay", "scroll"].includes(style.overflowX) &&
        wrapper.scrollWidth > wrapper.clientWidth + 1;
      const canY =
        ["auto", "overlay", "scroll"].includes(style.overflowY) &&
        wrapper.scrollHeight > wrapper.clientHeight + 1;
      return canX && !canY ? "horizontal" : "vertical";
    };

    let activeOrientation = detectOrientation();

    const mountLenis = (orientation: "vertical" | "horizontal") => {
      const nested = new Lenis({
        wrapper,
        content,
        eventsTarget: wrapper,
        orientation,
        gestureOrientation: orientation,
        ...LENIS_CONFIG,
        overscroll,
        autoRaf: false,
        virtualScroll: ({ deltaX, deltaY, event }) => {
          if (event.ctrlKey) return false;

          const limit = nested.limit;
          if (limit <= 1) {
            return false;
          }

          if (orientation === "vertical") {
            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaY) < 1) {
              return false;
            }
            if (overscroll) {
              const current = nested.targetScroll;
              if (current <= 0.5 && deltaY < 0) return false;
              if (current >= limit - 0.5 && deltaY > 0) return false;
            }
          } else {
            if (Math.abs(deltaY) >= Math.abs(deltaX)) {
              return false;
            }
            if (overscroll) {
              const current = nested.targetScroll;
              if (current <= 0.5 && deltaX < 0) return false;
              if (current >= limit - 0.5 && deltaX > 0) return false;
            }
          }

          return true;
        },
      });

      nestedLenisRef.current = nested;
      registerLenisInstance(nested);
      return nested;
    };

    let currentInstance = mountLenis(activeOrientation);
    let resizeRaf = 0;

    const resizeObserver = new ResizeObserver(() => {
      if (resizeRaf) return;
      resizeRaf = window.requestAnimationFrame(() => {
        resizeRaf = 0;
        const nextOrientation = detectOrientation();
        if (nextOrientation !== activeOrientation) {
          unregisterLenisInstance(currentInstance);
          currentInstance.destroy();
          activeOrientation = nextOrientation;
          currentInstance = mountLenis(activeOrientation);
        } else {
          currentInstance.resize();
        }
      });
    });

    resizeObserver.observe(wrapper);
    resizeObserver.observe(content);

    return () => {
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      resizeObserver.disconnect();
      unregisterLenisInstance(currentInstance);
      currentInstance.destroy();
      nestedLenisRef.current = null;
    };
  }, [overscroll]);

  // Keep bounds crisp immediately when filtered items or active modal tab change
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      nestedLenisRef.current?.resize();
    });
    return () => window.cancelAnimationFrame(id);
  }, [refreshKey]);

  // Reset nested modal scroll to top when switching between case studies
  useEffect(() => {
    if (prevResetKeyRef.current === resetScrollKey) return;
    prevResetKeyRef.current = resetScrollKey;

    const inst = nestedLenisRef.current;
    if (inst) {
      inst.scrollTo(0, { immediate: true, force: true });
      window.requestAnimationFrame(() => inst.resize());
    } else if (wrapperRef.current) {
      wrapperRef.current.scrollTop = 0;
    }
  }, [resetScrollKey]);

  // Scroll smoothly to latest message in chat containers
  useEffect(() => {
    if (prevBottomKeyRef.current === scrollToBottomKey) return;
    prevBottomKeyRef.current = scrollToBottomKey;

    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    window.requestAnimationFrame(() => {
      const inst = nestedLenisRef.current;
      if (inst) {
        inst.resize();
        inst.scrollTo(inst.limit);
      } else {
        wrapper.scrollTop = wrapper.scrollHeight;
      }
    });
  }, [scrollToBottomKey]);

  return (
    <div ref={wrapperRef} aria-label={ariaLabel} className={className}>
      <div ref={contentRef} className={contentClassName}>
        {children}
      </div>
    </div>
  );
}
