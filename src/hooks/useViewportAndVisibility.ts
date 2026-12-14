import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

function subscribeVisibility(callback: () => void) {
  if (typeof document === "undefined") return () => {};
  document.addEventListener("visibilitychange", callback);
  return () => {
    document.removeEventListener("visibilitychange", callback);
  };
}

function getVisibilitySnapshot(): boolean {
  if (typeof document === "undefined") return true;
  return document.visibilityState !== "hidden";
}

function getServerVisibilitySnapshot(): boolean {
  return true;
}

/**
 * Shared reactive Page Visibility API state across the app with a single listener.
 */
export function usePageVisible(): boolean {
  return useSyncExternalStore(
    subscribeVisibility,
    getVisibilitySnapshot,
    getServerVisibilitySnapshot
  );
}

interface ViewportOptions {
  rootMargin?: string;
  threshold?: number | number[];
  initialInView?: boolean;
}

/**
 * Tracks whether a ref element is within or near the visible viewport via IntersectionObserver.
 */
export function useInViewport(
  ref: RefObject<Element | null>,
  {
    rootMargin = "160px 0px",
    threshold = 0.01,
    initialInView = false,
  }: ViewportOptions = {}
): boolean {
  const [inView, setInView] = useState(initialInView);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin, threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin, threshold]);

  return inView;
}

/**
 * Combines viewport visibility and active browser tab visibility so heavy WebGL,
 * physics loops, marquees, and timers run ONLY when visible to the user.
 */
export function useViewportActive(
  ref: RefObject<Element | null>,
  options: ViewportOptions = {}
) {
  const inView = useInViewport(ref, options);
  const isPageVisible = usePageVisible();
  return {
    inView,
    isPageVisible,
    isActive: inView && isPageVisible,
  };
}
