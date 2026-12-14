"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { APPLE_EASE, AppleMaskText } from "@/components/ui/LuxuryReveal";
import { smoothScrollTo } from "@/lib/smoothScroll";
import { useViewportActive } from "@/hooks/useViewportAndVisibility";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "spline-viewer": any;
    }
  }
}

interface SplineRuntimeHandle {
  isStopped?: boolean;
  disposed?: boolean;
  stop?: () => void;
  play?: () => void;
  dispose?: () => void;
  requestRender?: () => void;
  _resize?: (force?: boolean) => void;
  _renderer?: {
    setPixelRatio?: (ratio: number) => void;
    hdTransmission?: boolean;
  };
}

interface SplineViewerElement extends HTMLElement {
  _spline?: SplineRuntimeHandle;
}

interface SplineProfile {
  supported: boolean;
  targetDpr: number;
  isLowPower: boolean;
}

function getSplineProfile(reducedMotion: boolean | null): SplineProfile {
  if (typeof window === "undefined" || reducedMotion) {
    return { supported: false, targetDpr: 1, isLowPower: true };
  }

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };

  if (nav.connection?.saveData) {
    return { supported: false, targetDpr: 1, isLowPower: true };
  }

  let hasWebGL = false;
  try {
    const canvas = document.createElement("canvas");
    hasWebGL = !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl"))
    );
  } catch {
    hasWebGL = false;
  }

  if (!hasWebGL) {
    return { supported: false, targetDpr: 1, isLowPower: true };
  }

  const hwCores = nav.hardwareConcurrency ?? 4;
  const devMem = nav.deviceMemory ?? 4;
  if (hwCores <= 2 || devMem <= 2) {
    return { supported: false, targetDpr: 1, isLowPower: true };
  }

  const isCoarseOrCompact =
    window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
  const isLowPower = isCoarseOrCompact || hwCores <= 4 || devMem <= 4;
  const nativeDpr = window.devicePixelRatio || 1;
  const targetDpr = isLowPower
    ? Math.min(nativeDpr, 1.2)
    : Math.min(nativeDpr, 1.5);

  return { supported: true, targetDpr, isLowPower };
}

function InlineProjectThumb({
  src,
  alt,
  rotateClass,
  onClick,
}: {
  src: string;
  alt: string;
  rotateClass: string;
  onClick: () => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Jump to ${alt} in projects`}
      title={alt}
      className={`group relative inline-flex align-middle mx-1 sm:mx-2 w-12 h-8 sm:w-18 sm:h-11 md:w-22 md:h-13 rounded-xl overflow-hidden bg-neutral-50 shadow-[0_14px_28px_-6px_rgba(17,17,17,0.34),0_6px_12px_-2px_rgba(17,17,17,0.16)] hover:-translate-y-0.5 hover:scale-110 hover:rotate-0 hover:shadow-[0_20px_36px_-6px_rgba(17,17,17,0.4),0_8px_16px_-2px_rgba(17,17,17,0.2)] active:translate-y-0 transition-all duration-200 pointer-events-auto cursor-pointer ${rotateClass}`}
    >
      {failed ? (
        <span className="w-full h-full flex items-center justify-center text-[10px] font-mono uppercase text-neutral-500">
          Work
        </span>
      ) : (
        <img
          src={src}
          alt={alt}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
        />
      )}
    </button>
  );
}

function CreatorAvatar() {
  const primary =
    "https://github.com/Shanmukhsrinadh/Shannuportfolio/blob/main/img/IMG_20230309_004942_142.jpg?raw=true";
  const fallback = "https://i.ibb.co/bJ1s686/IMG-20230309-004942-142.jpg";
  const [src, setSrc] = useState(primary);
  const [failed, setFailed] = useState(false);

  const handleError = () => {
    if (src !== fallback) {
      setSrc(fallback);
      return;
    }
    setFailed(true);
  };

  return (
    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border border-neutral-200 bg-neutral-50 shrink-0 flex items-center justify-center">
      {failed ? (
        <span className="text-xs font-display font-bold text-neutral-800">
          SS
        </span>
      ) : (
        <img
          src={src}
          alt="Shanmukh Srinadh"
          width={36}
          height={36}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={handleError}
          className="w-full h-full object-cover object-top"
        />
      )}
    </div>
  );
}

export default function Hero({ ready = true }: { ready?: boolean }) {
  const [showSpline, setShowSpline] = useState(false);
  const [splineLoaded, setSplineLoaded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const viewerRef = useRef<SplineViewerElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { isActive: isHeroActive } = useViewportActive(sectionRef, {
    rootMargin: "120px 0px",
    threshold: 0.01,
    initialInView: true,
  });

  const isHeroActiveRef = useRef(isHeroActive);
  isHeroActiveRef.current = isHeroActive;

  const profileRef = useRef<SplineProfile | null>(null);

  // Load Spline viewer script only when device can handle it smoothly, hero is active, and main thread is idle
  useEffect(() => {
    if (showSpline) return;
    if (!isHeroActive) return;

    const profile = getSplineProfile(shouldReduceMotion);
    profileRef.current = profile;
    if (!profile.supported) return;

    let cancelled = false;
    const loadSpline = () => {
      if (cancelled) return;
      if (customElements.get("spline-viewer")) {
        setShowSpline(true);
        return;
      }

      const existing = document.querySelector<HTMLScriptElement>(
        'script[data-spline-viewer="true"]'
      );
      if (existing) {
        const onLoad = () => !cancelled && setShowSpline(true);
        existing.addEventListener("load", onLoad, { once: true });
        return;
      }

      const script = document.createElement("script");
      script.type = "module";
      script.dataset.splineViewer = "true";
      script.src =
        "https://unpkg.com/@splinetool/viewer@1.12.57/build/spline-viewer.js";
      script.onload = () => {
        if (!cancelled) setShowSpline(true);
      };
      document.head.appendChild(script);
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const idleId = win.requestIdleCallback(loadSpline, { timeout: 900 });
      return () => {
        cancelled = true;
        win.cancelIdleCallback?.(idleId);
      };
    }

    const timer = window.setTimeout(loadSpline, 220);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [isHeroActive, shouldReduceMotion, showSpline]);

  // Configure adaptive DPR, handle context loss fallback, and dispose WebGL cleanly on unmount
  useEffect(() => {
    if (!showSpline) return;
    const viewer = viewerRef.current;
    if (!viewer) return;

    const handleLoadComplete = () => {
      setSplineLoaded(true);
      const spline = viewer._spline;
      const profile = profileRef.current;
      if (!spline) return;

      if (spline._renderer && profile) {
        spline._renderer.setPixelRatio?.(profile.targetDpr);
        if (profile.isLowPower) {
          spline._renderer.hdTransmission = false;
        }
        spline._resize?.(false);
      }

      if (!isHeroActiveRef.current) {
        spline.stop?.();
      } else {
        spline.play?.();
        spline.requestRender?.();
      }
    };

    const handleContextLoss = () => {
      setSplineLoaded(false);
      setShowSpline(false);
    };

    viewer.addEventListener("load-complete", handleLoadComplete);
    viewer.addEventListener("context-loss", handleContextLoss);

    // Sync immediately in case scene completed before listener attached
    if (viewer._spline && !viewer._spline.disposed) {
      handleLoadComplete();
    }

    return () => {
      viewer.removeEventListener("load-complete", handleLoadComplete);
      viewer.removeEventListener("context-loss", handleContextLoss);
      try {
        viewer._spline?.dispose?.();
      } catch {
        // Ignore cleanup errors if runtime partially unloaded
      }
    };
  }, [showSpline]);

  // Pause WebGL RAF loop + pointer listeners immediately when off-screen or tab hidden; resume without re-fetching
  useEffect(() => {
    if (!showSpline) return;
    const spline = viewerRef.current?._spline;
    if (!spline || spline.disposed) return;

    if (isHeroActive) {
      if (spline.isStopped) {
        spline.play?.();
        spline.requestRender?.();
      }
    } else if (!spline.isStopped) {
      spline.stop?.();
    }
  }, [isHeroActive, showSpline, splineLoaded]);

  const scrollToSection = (id: string) => {
    smoothScrollTo(`#${id}`, { offset: id === "contact" ? 0 : -72 });
  };

  const revealHidden = shouldReduceMotion
    ? { opacity: 0 }
    : { opacity: 0, y: 14 };
  const revealVisible = shouldReduceMotion
    ? { opacity: 1 }
    : { opacity: 1, y: 0 };

  const thumbHidden = shouldReduceMotion
    ? { opacity: 0 }
    : { opacity: 0, scale: 0.88, y: 12 };
  const thumbVisible = shouldReduceMotion
    ? { opacity: 1 }
    : { opacity: 1, scale: 1, y: 0 };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[calc(98svh-49px)] w-full overflow-hidden bg-white flex flex-col justify-between pt-20 sm:pt-24 pb-3 sm:pb-5"
    >
      {/* Background Texture & Adaptive Spatial Depth (Lightweight fallback + viewport-suspended Spline) */}
      <div
        className="absolute inset-0 z-0 bg-white overflow-hidden"
        style={{ contain: "layout paint" }}
      >
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(rgba(17,17,17,0.08) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_78%_30%,rgba(37,99,235,0.06),transparent_70%)]" />
        {showSpline && (
          <div
            className={`absolute inset-0 transition-opacity duration-300 ${
              isHeroActive
                ? "opacity-100 visible"
                : "opacity-0 invisible pointer-events-none"
            }`}
          >
            <spline-viewer
              ref={viewerRef}
              url="https://prod.spline.design/5FhkalGo8zOKwTsh/scene.splinecode"
              class="w-full h-full scale-[1.06] origin-center pointer-events-none md:pointer-events-auto opacity-15 invert grayscale contrast-125 mix-blend-multiply"
              loading-anim-type="none"
            />
          </div>
        )}
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/30 to-white/90 pointer-events-none z-10" />

      {/* Centered Sleek Minimalist Hero Content with Apple Masked Typography Reveal */}
      <div className="relative z-30 max-w-5xl mx-auto w-full px-5 sm:px-8 my-auto py-3 sm:py-5 flex flex-col items-center text-center pointer-events-none">
        {/* 1. Minimal Creator Greeting */}
        <motion.div
          initial={revealHidden}
          animate={ready ? revealVisible : revealHidden}
          transition={{ duration: 0.65, delay: 0.04, ease: APPLE_EASE }}
          className="inline-flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6 pointer-events-auto"
        >
          <CreatorAvatar />
          <p className="text-xs sm:text-sm text-neutral-600 font-medium tracking-tight">
            Shanmukh Srinadh
            <span className="mx-2 text-neutral-300" aria-hidden="true">
              ·
            </span>
            <span className="text-neutral-900">Designer Portfolio</span>
          </p>
        </motion.div>

        {/* 2. Centered Editorial Headline with Apple Baseline Clip Reveal */}
        <h1 className="text-[clamp(2rem,5.2vw,4.55rem)] font-display font-bold leading-[1.13] tracking-tight text-neutral-900 text-balance">
          <span className="block">
            <AppleMaskText as="span" mode="mount" ready={ready} delay={0.1} duration={0.85}>
              Effortless
            </AppleMaskText>{" "}
            <motion.span
              initial={thumbHidden}
              animate={ready ? thumbVisible : thumbHidden}
              transition={{ duration: 0.72, delay: 0.18, ease: APPLE_EASE }}
              className="inline-block align-middle"
            >
              <InlineProjectThumb
                src="https://i.ibb.co/VcsX0wHG/Untitled-1.jpg"
                alt="Timber Oak UI/UX"
                rotateClass="-rotate-3"
                onClick={() => scrollToSection("projects")}
              />
            </motion.span>{" "}
            <AppleMaskText as="span" mode="mount" ready={ready} delay={0.18} duration={0.85}>
              <span className="font-serif italic font-normal text-blue-600">
                Design
              </span>
            </AppleMaskText>
          </span>

          <span className="block mt-1 sm:mt-1.5">
            <AppleMaskText as="span" mode="mount" ready={ready} delay={0.22} duration={0.85}>
              <span
                className="font-semibold text-transparent"
                style={{ WebkitTextStroke: "1.25px rgba(17, 17, 17, 0.45)" }}
              >
                for
              </span>
            </AppleMaskText>{" "}
            <motion.span
              initial={thumbHidden}
              animate={ready ? thumbVisible : thumbHidden}
              transition={{ duration: 0.72, delay: 0.28, ease: APPLE_EASE }}
              className="inline-block align-middle"
            >
              <InlineProjectThumb
                src="https://shanmukhsrinadh.github.io/Shannuportfolio/img/M-wallet%20mockup%20screen%20figma.png"
                alt="M-Wallet Mobile Design"
                rotateClass="rotate-2"
                onClick={() => scrollToSection("projects")}
              />
            </motion.span>{" "}
            <AppleMaskText as="span" mode="mount" ready={ready} delay={0.3} duration={0.85}>
              Digital Products
            </AppleMaskText>
          </span>

          <span className="block mt-1 sm:mt-1.5">
            <AppleMaskText as="span" mode="mount" ready={ready} delay={0.34} duration={0.85}>
              <span
                className="font-semibold text-transparent"
                style={{ WebkitTextStroke: "1.25px rgba(17, 17, 17, 0.45)" }}
              >
                crafted with
              </span>
            </AppleMaskText>{" "}
            <AppleMaskText as="span" mode="mount" ready={ready} delay={0.4} duration={0.85}>
              Clarity
            </AppleMaskText>{" "}
            <motion.span
              initial={thumbHidden}
              animate={ready ? thumbVisible : thumbHidden}
              transition={{ duration: 0.72, delay: 0.44, ease: APPLE_EASE }}
              className="inline-block align-middle"
            >
              <InlineProjectThumb
                src="https://i.ibb.co/8nHynYTq/Screenshot-2026-04-12-023321.png"
                alt="CGRS Elite Web Build"
                rotateClass="-rotate-2"
                onClick={() => scrollToSection("projects")}
              />
            </motion.span>
          </span>
        </h1>

        {/* 3. Quiet Minimal Lead Copy */}
        <AppleMaskText
          mode="mount"
          ready={ready}
          delay={0.46}
          duration={0.82}
          className="mt-4 sm:mt-6 max-w-lg"
        >
          <p className="text-neutral-500 text-sm sm:text-base md:text-lg leading-relaxed">
            Welcome—I design calm, intuitive interfaces and bring them to life
            with clean frontend code.
          </p>
        </AppleMaskText>

        {/* 4. Single Dominant 3D Matte Black CTA */}
        <motion.div
          initial={revealHidden}
          animate={ready ? revealVisible : revealHidden}
          transition={{ duration: 0.72, delay: 0.56, ease: APPLE_EASE }}
          className="mt-6 sm:mt-7 pointer-events-auto"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("projects");
            }}
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-neutral-900 px-7 py-3.5 sm:px-8 sm:py-4 text-sm md:text-base font-medium text-white shadow-[0_12px_28px_-6px_rgba(17,17,17,0.28)] hover:-translate-y-0.5 hover:bg-blue-600 hover:shadow-[0_16px_32px_-6px_rgba(37,99,235,0.34)] active:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            {!shouldReduceMotion && isHeroActive && (
              <motion.span
                aria-hidden="true"
                initial={{ x: "-140%" }}
                animate={{ x: ["-140%", "240%"] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  repeatDelay: 3,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-24 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              />
            )}

            <span className="relative z-10">See My Works</span>
            <ArrowRight className="relative z-10 w-4 h-4 text-white/85 group-hover:text-white transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>

      {/* 5. Minimal Scroll Affordance */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ delay: 0.68, duration: 0.6, ease: APPLE_EASE }}
        className="relative z-30 flex justify-center pointer-events-auto"
      >
        <button
          type="button"
          onClick={() => scrollToSection("bio")}
          aria-label="Scroll to next section"
          className="p-1.5 text-neutral-400 hover:text-neutral-900 transition-colors cursor-pointer"
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      </motion.div>
    </section>
  );
}
