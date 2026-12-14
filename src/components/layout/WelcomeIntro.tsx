import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface WelcomeIntroProps {
  onComplete: () => void;
}

const EASE_SNAP = [0.22, 1, 0.36, 1] as const;

interface ChromaticTextProps {
  children: string;
  className?: string;
  delay?: number;
  offset?: number;
}

function ChromaticText({
  children,
  className = "",
  delay = 0,
  offset = 7,
}: ChromaticTextProps) {
  return (
    <span className={`relative inline-block ${className}`}>
      {/* Cobalt print-registration layer */}
      <motion.span
        aria-hidden="true"
        initial={{ x: -offset * 2.2, y: -offset * 0.7, opacity: 0 }}
        animate={{
          x: [-offset * 2.2, offset * 0.6, -offset * 0.4, 0],
          y: [-offset * 0.7, offset * 0.3, 0, 0],
          opacity: [0, 0.85, 0.65, 0],
        }}
        transition={{
          duration: 0.55,
          delay,
          times: [0, 0.35, 0.7, 1],
          ease: "easeOut",
        }}
        className="absolute inset-0 text-blue-600 select-none pointer-events-none"
      >
        {children}
      </motion.span>

      {/* Vermilion print-registration layer */}
      <motion.span
        aria-hidden="true"
        initial={{ x: offset * 2.2, y: offset * 0.7, opacity: 0 }}
        animate={{
          x: [offset * 2.2, -offset * 0.6, offset * 0.4, 0],
          y: [offset * 0.7, -offset * 0.3, 0, 0],
          opacity: [0, 0.8, 0.6, 0],
        }}
        transition={{
          duration: 0.55,
          delay,
          times: [0, 0.35, 0.7, 1],
          ease: "easeOut",
        }}
        className="absolute inset-0 text-[#E63946] select-none pointer-events-none"
      >
        {children}
      </motion.span>

      {/* Main crisp ink */}
      <span className="relative z-10">{children}</span>
    </span>
  );
}

const BEAT_TIMINGS = [0, 1200, 2450, 3700];
const TOTAL_DURATION = 5400;

export default function WelcomeIntro({ onComplete }: WelcomeIntroProps) {
  const [beat, setBeat] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const isExitingRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const handleFinish = useCallback(() => {
    if (isExitingRef.current) return;
    isExitingRef.current = true;
    setIsExiting(true);
    setTimeout(() => {
      onCompleteRef.current();
    }, 700);
  }, []);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setBeat(3);
      const timer = setTimeout(handleFinish, 1200);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = prevOverflow;
      };
    }

    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setBeat(1), BEAT_TIMINGS[1]),
      setTimeout(() => setBeat(2), BEAT_TIMINGS[2]),
      setTimeout(() => setBeat(3), BEAT_TIMINGS[3]),
      setTimeout(handleFinish, TOTAL_DURATION),
    ];

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleFinish();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [handleFinish]);

  return (
    <div
      role="region"
      aria-label="Portfolio animated intro"
      className="fixed inset-0 z-[60] overflow-hidden select-none pointer-events-auto"
    >
      {/* Diagonal Comic-Panel Shutter Exit Halves (Pure Gallery White) */}
      <motion.div
        aria-hidden="true"
        initial={{ x: "0%", y: "0%" }}
        animate={isExiting ? { x: "-105%", y: "-28%" } : { x: "0%", y: "0%" }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 42%, 0 64%)" }}
        className="absolute inset-0 bg-white"
      />
      <motion.div
        aria-hidden="true"
        initial={{ x: "0%", y: "0%" }}
        animate={isExiting ? { x: "105%", y: "28%" } : { x: "0%", y: "0%" }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        style={{ clipPath: "polygon(0 64%, 100% 42%, 100% 100%, 0 100%)" }}
        className="absolute inset-0 bg-white"
      />

      {/* Graphic Halftone, Grid & Action Layers */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: isExiting ? 0 : 1 }}
        transition={{ duration: 0.25 }}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Minimalist Halftone Dot Matrix */}
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(rgba(17, 17, 17, 0.16) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
            maskImage:
              "radial-gradient(circle at center, transparent 30%, black 88%)",
            WebkitMaskImage:
              "radial-gradient(circle at center, transparent 30%, black 88%)",
          }}
        />

        {/* Subtle Editorial Paper Grain */}
        <div
          className="absolute inset-0 opacity-[0.03] mix-blend-multiply"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Beat-Reactive Warm Stone Diagonal Slash Band */}
        <motion.div
          key={`slash-${beat}`}
          initial={{ scaleX: 0, opacity: 0.8 }}
          animate={{ scaleX: 1, opacity: beat === 1 ? 0.9 : 0.45 }}
          transition={{ duration: 0.45, ease: EASE_SNAP }}
          className="absolute left-[-20%] top-1/2 h-[22vh] w-[140%] -translate-y-1/2 -rotate-[8deg] origin-left bg-[#F3F3F0]"
        />

        {/* Swiss Print Registration Corner Marks */}
        <div className="absolute left-6 top-6 h-4 w-4 border-l border-t border-neutral-900/25 md:left-10 md:top-10" />
        <div className="absolute right-6 top-6 h-4 w-4 border-r border-t border-neutral-900/25 md:right-10 md:top-10" />
        <div className="absolute bottom-14 left-6 h-4 w-4 border-b border-l border-neutral-900/25 md:bottom-16 md:left-10" />
        <div className="absolute bottom-14 right-6 h-4 w-4 border-b border-r border-neutral-900/25 md:bottom-16 md:right-10" />
      </motion.div>

      {/* Full-Viewport Kinetic Typography Stage */}
      <motion.div
        animate={{ opacity: isExiting ? 0 : 1, scale: isExiting ? 1.06 : 1 }}
        transition={{ duration: 0.3, ease: EASE_SNAP }}
        className="relative z-10 flex h-full w-full flex-col justify-between px-6 py-7 md:px-12 md:py-10"
      >
        {/* Top Kicker Row */}
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.26em] text-neutral-500">
          <span>Portfolio · 2026</span>
          <span className="tabular-nums text-blue-600 font-semibold">
            0{beat + 1} / 04
          </span>
        </div>

        {/* Center Full-Screen Kinetic Beats */}
        <div className="relative flex flex-1 w-full items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            {/* BEAT 0: Giant Slam + Chromatic Snap */}
            {beat === 0 && (
              <motion.div
                key="beat-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{
                  scale: 1.18,
                  opacity: 0,
                  filter: "blur(6px)",
                  transition: { duration: 0.22, ease: "easeIn" },
                }}
                className="flex w-full flex-col items-center justify-center text-center"
              >
                <motion.span
                  initial={{ x: -60, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.35, ease: EASE_SNAP }}
                  className="mb-2 font-mono text-xs md:text-sm uppercase tracking-[0.45em] text-neutral-500 font-medium"
                >
                  Crafting
                </motion.span>

                <motion.h2
                  initial={{ scale: 1.85, rotate: -4, opacity: 0 }}
                  animate={{
                    scale: [1.85, 0.96, 1],
                    rotate: [-4, 1, 0],
                    opacity: 1,
                  }}
                  transition={{ duration: 0.45, ease: EASE_SNAP }}
                  className="font-display font-bold uppercase leading-[0.88] tracking-tighter text-neutral-900 text-[clamp(3.75rem,17vw,14rem)]"
                >
                  <ChromaticText delay={0.08} offset={9}>
                    DESIGN
                  </ChromaticText>
                </motion.h2>
              </motion.div>
            )}

            {/* BEAT 1: Opposite Kinetic Split + Architectural Outline */}
            {beat === 1 && (
              <motion.div
                key="beat-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{
                  x: "-12%",
                  opacity: 0,
                  transition: { duration: 0.2, ease: "easeIn" },
                }}
                className="flex w-full flex-col items-center justify-center gap-1 md:gap-3"
              >
                <motion.div
                  initial={{ x: "-38vw", skewX: -12, opacity: 0 }}
                  animate={{ x: "-4vw", skewX: 0, opacity: 1 }}
                  transition={{ duration: 0.45, ease: EASE_SNAP }}
                  className="font-display font-bold uppercase leading-[0.88] tracking-tight text-transparent text-[clamp(3.25rem,14.5vw,11.5rem)]"
                  style={{ WebkitTextStroke: "2px #111111" }}
                >
                  LOGIC
                </motion.div>

                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.35, delay: 0.1, ease: EASE_SNAP }}
                  className="my-1 flex items-center gap-4 text-xs font-mono uppercase tracking-[0.4em] text-blue-600"
                >
                  <span className="h-px w-10 bg-neutral-300" />
                  <span>×</span>
                  <span className="h-px w-10 bg-neutral-300" />
                </motion.div>

                <motion.div
                  initial={{ x: "38vw", skewX: 12, opacity: 0 }}
                  animate={{ x: "4vw", skewX: 0, opacity: 1 }}
                  transition={{ duration: 0.48, delay: 0.08, ease: EASE_SNAP }}
                  className="font-serif italic font-bold leading-[0.9] tracking-tight text-neutral-900 text-[clamp(3.25rem,14.5vw,11.5rem)]"
                >
                  <ChromaticText delay={0.14} offset={8}>
                    Rhythm
                  </ChromaticText>
                </motion.div>
              </motion.div>
            )}

            {/* BEAT 2: Asymmetric Black Ink Stamp + Cobalt Linger */}
            {beat === 2 && (
              <motion.div
                key="beat-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{
                  scale: 0.86,
                  opacity: 0,
                  transition: { duration: 0.2, ease: "easeIn" },
                }}
                className="flex w-full max-w-6xl flex-col items-center justify-center text-center"
              >
                <motion.div
                  initial={{ y: 50, rotate: -3, opacity: 0 }}
                  animate={{ y: 0, rotate: -2, opacity: 1 }}
                  transition={{ duration: 0.36, ease: EASE_SNAP }}
                  className="bg-neutral-900 px-5 py-1.5 md:px-8 md:py-2 text-white font-display font-bold uppercase tracking-tight leading-none text-[clamp(2.5rem,10vw,7.5rem)]"
                >
                  MAKE IT
                </motion.div>

                <motion.h2
                  initial={{ scale: 0.65, y: 30, opacity: 0 }}
                  animate={{
                    scale: [0.65, 1.06, 1],
                    y: 0,
                    opacity: 1,
                    x: [0, -5, 4, -2, 0],
                  }}
                  transition={{
                    duration: 0.5,
                    delay: 0.14,
                    ease: EASE_SNAP,
                  }}
                  className="mt-2 font-serif italic font-bold leading-[0.9] tracking-tight text-blue-600 text-[clamp(4rem,16vw,13rem)]"
                >
                  <ChromaticText delay={0.18} offset={10}>
                    Linger.
                  </ChromaticText>
                </motion.h2>
              </motion.div>
            )}

            {/* BEAT 3: Full-Screen Hero Title Lockup + Speed Lines */}
            {beat === 3 && (
              <motion.div
                key="beat-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative flex w-full flex-col items-center justify-center text-center"
              >
                {/* Subtle Radial Action Lines */}
                <motion.svg
                  aria-hidden="true"
                  viewBox="0 0 800 800"
                  initial={{ scale: 0.7, opacity: 0, rotate: -10 }}
                  animate={{ scale: 1.25, opacity: 0.14, rotate: 0 }}
                  transition={{ duration: 0.9, ease: EASE_SNAP }}
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[110vmax] w-[110vmax] -translate-x-1/2 -translate-y-1/2"
                >
                  {Array.from({ length: 24 }).map((_, i) => {
                    const angle = (i * 360) / 24;
                    return (
                      <line
                        key={i}
                        x1="400"
                        y1="210"
                        x2="400"
                        y2="20"
                        stroke="#111111"
                        strokeWidth={i % 3 === 0 ? "1.6" : "0.7"}
                        transform={`rotate(${angle} 400 400)`}
                      />
                    );
                  })}
                </motion.svg>

                <motion.p
                  initial={{ y: -16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.35, ease: EASE_SNAP }}
                  className="relative z-10 mb-3 font-mono text-xs md:text-sm uppercase tracking-[0.35em] text-neutral-500 font-medium"
                >
                  UI/UX Designer · Web Developer
                </motion.p>

                <div className="relative z-10 flex flex-col items-center leading-[0.88]">
                  <motion.h1
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.06, ease: EASE_SNAP }}
                    className="font-display font-bold uppercase tracking-tighter text-neutral-900 text-[clamp(2.75rem,12vw,9.5rem)]"
                  >
                    <ChromaticText delay={0.08} offset={8}>
                      SHANMUKH
                    </ChromaticText>
                  </motion.h1>

                  <motion.span
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.42, delay: 0.16, ease: EASE_SNAP }}
                    className="font-serif italic font-bold tracking-tight text-blue-600 text-[clamp(2.75rem,12vw,9.5rem)]"
                  >
                    <ChromaticText delay={0.18} offset={8}>
                      Srinadh
                    </ChromaticText>
                  </motion.span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Progress & Skip */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-400">
              Visakhapatnam, IN
            </span>

            <button
              type="button"
              onClick={handleFinish}
              aria-label="Skip intro"
              className="group inline-flex min-h-[44px] items-center gap-2 px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-neutral-500 hover:text-neutral-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md cursor-pointer"
            >
              <span>Skip</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
            </button>
          </div>

          <div className="h-[2px] w-full bg-neutral-200 overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: TOTAL_DURATION / 1000, ease: "linear" }}
              className="h-full w-full origin-left bg-neutral-900"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
