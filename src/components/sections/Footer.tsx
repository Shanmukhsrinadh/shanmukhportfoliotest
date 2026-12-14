"use client";

import { memo, useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { useCommittedLocation } from "@/lib/routeTransition";
import { smoothScrollTo } from "@/lib/smoothScroll";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowUp, RotateCcw } from "lucide-react";
import {
  LuxuryReveal,
  AppleMaskText,
  APPLE_EASE,
} from "@/components/ui/LuxuryReveal";
import { useViewportActive } from "@/hooks/useViewportAndVisibility";

const studioNotes = [
  { line1: "Stay curious.", line2: "Keep creating." },
  { line1: "Good design", line2: "feels effortless." },
  { line1: "Details shape", line2: "the whole story." },
  { line1: "Always keep", line2: "looking closer." },
];

function formatVisakhapatnamTime() {
  return new Date()
    .toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    })
    .toUpperCase();
}

const FooterClock = memo(function FooterClock({ className }: { className: string }) {
  const clockRef = useRef<HTMLParagraphElement>(null);
  const { isActive } = useViewportActive(clockRef, {
    rootMargin: "120px 0px",
    threshold: 0.01,
  });
  const [time, setTime] = useState(() => formatVisakhapatnamTime());

  useEffect(() => {
    if (!isActive) return;

    setTime(formatVisakhapatnamTime());
    const interval = window.setInterval(() => {
      setTime(formatVisakhapatnamTime());
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isActive]);

  return (
    <p ref={clockRef} className={className}>
      Visakhapatnam · {time}
    </p>
  );
});

export default function Footer({ id }: { id?: string }) {
  const location = useCommittedLocation();
  const isAboutPage = location === "/about";
  const [noteIndex, setNoteIndex] = useState(0);

  const cycleNote = () => {
    setNoteIndex((prev) => (prev + 1) % studioNotes.length);
  };

  const scrollToTop = () => {
    smoothScrollTo(0);
  };

  const currentNote = studioNotes[noteIndex];
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id={id}
      className="bg-white text-neutral-900 pt-12 sm:pt-14 md:pt-16 pb-7 sm:pb-8 border-t border-neutral-200/80 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-14 lg:px-16">
        {/* Top Apex: Centered Eyebrow & Headline */}
        <div className="text-center max-w-2xl mx-auto">
          <AppleMaskText delay={0.04} duration={0.72}>
            <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.24em] text-blue-600 font-medium mb-2.5">
              Every good thing starts somewhere
            </p>
          </AppleMaskText>

          <AppleMaskText delay={0.1} duration={0.85}>
            <h2 className="text-3xl sm:text-5xl md:text-[3.2rem] font-display font-bold tracking-tight text-neutral-900 leading-[1.05] text-balance">
              The conversation
              <span className="block font-serif italic font-normal text-blue-600 mt-0.5">
                doesn&apos;t end here.
              </span>
            </h2>
          </AppleMaskText>
        </div>

        {/* Optical Triangle Base: Sticky Note (Left) | Subtitle & CTAs (Center) | Signature (Right) */}
        <div className="mt-3 sm:mt-3.5 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[224px_1fr_224px] lg:grid-cols-[276px_1fr_276px] items-stretch gap-7 md:gap-4">
          {/* Center Column (First on Mobile, Center on Desktop): Lead Copy + CTAs */}
          <div className="order-1 md:order-2 flex flex-col items-center justify-start text-center pt-0.5">
            <AppleMaskText delay={0.16} duration={0.82}>
              <p className="text-sm sm:text-base text-neutral-500 max-w-md mx-auto leading-relaxed">
                A new idea, an opportunity, or just a hello. I&apos;m all ears.
              </p>
            </AppleMaskText>

            <LuxuryReveal delay={0.2}>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="mailto:shanmukhsrinadh01@gmail.com"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-900 text-white px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-medium hover:bg-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Say hello</span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>

                <Link
                  href={isAboutPage ? "/" : "/about"}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-200 bg-white text-neutral-900 px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-medium hover:border-neutral-900 hover:bg-neutral-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{isAboutPage ? "Portfolio" : "Full profile"}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-neutral-500" />
                </Link>
              </div>
            </LuxuryReveal>
          </div>

          {/* Left Vertex (Second on Mobile, Left on Desktop): Larger Taped Sticky Note */}
          <LuxuryReveal
            delay={0.22}
            className="order-2 md:order-1 flex justify-center md:justify-start"
          >
            <div className="relative inline-block pt-2.5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 z-20 w-16 lg:w-[74px] h-6 bg-[#DBD3BE]/90 border border-[#C9C0A6]/60 shadow-[0_1px_2px_rgba(17,17,17,0.08)] -rotate-[2deg]"
              />

              <button
                type="button"
                onClick={cycleNote}
                aria-label="Cycle studio note"
                className="group relative flex flex-col justify-between w-[276px] sm:w-[296px] md:w-[224px] lg:w-[272px] min-h-[218px] md:min-h-[210px] lg:min-h-[244px] text-left rounded-[3px] bg-[#F6F2E4] border border-[#E7E0CA] px-6 md:px-5 lg:px-7 pt-8 pb-6 origin-[50%_2px] -rotate-[2.5deg] md:-rotate-[3.5deg] hover:-rotate-[1deg] active:-rotate-[2.2deg] shadow-[0_16px_32px_-12px_rgba(17,17,17,0.16),0_4px_10px_-3px_rgba(17,17,17,0.08)] hover:shadow-[0_20px_36px_-12px_rgba(17,17,17,0.2),0_6px_14px_-3px_rgba(17,17,17,0.1)] transition-[transform,box-shadow] duration-300 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 mb-3.5">
                    A note for you
                  </p>

                  <div className="min-h-[3.75rem]">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={noteIndex}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: APPLE_EASE }}
                        className="font-serif italic text-[1.3rem] sm:text-[1.38rem] md:text-[1.2rem] lg:text-[1.42rem] leading-[1.28] text-neutral-800"
                      >
                        {currentNote.line1}
                        <span className="block">{currentNote.line2}</span>
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Mobile Signature Inside Bottom-Right of Sticky Note */}
                <div className="mt-5 flex flex-col items-end text-right md:hidden">
                  <span className="font-signature text-[1.75rem] leading-none text-neutral-900 translate-y-[4px]">
                    Shannu
                  </span>
                  <span className="text-[11px] text-neutral-500 mt-0.5">
                    See you around.
                  </span>
                </div>

                {/* Desktop Subtle Cycle Indicator */}
                <span
                  aria-hidden="true"
                  className="hidden md:inline-flex items-center justify-center self-end text-neutral-400 group-hover:text-neutral-700 group-hover:-rotate-45 transition-all duration-200"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </LuxuryReveal>

          {/* Right Vertex (Desktop Only): Horizontally aligned with the lower-center line of the Sticky Note */}
          <LuxuryReveal
            delay={0.28}
            y={14}
            duration={0.75}
            className="hidden md:flex md:order-3 md:self-end md:pb-8 lg:pb-11 justify-center"
          >
            <div className="flex flex-col items-center text-center">
              <span className="font-signature text-[2.65rem] lg:text-[3.15rem] leading-none text-neutral-900 select-none translate-y-[7px]">
                Shannu
              </span>
              <span className="text-xs lg:text-[13px] text-neutral-500 mt-1 tracking-tight">
                See you around.
              </span>
            </div>
          </LuxuryReveal>
        </div>

        {/* Bottom Hairline Utility Bar */}
        <LuxuryReveal delay={0.26} y={10} blur={4}>
          <div className="mt-6 sm:mt-7 pt-5 border-t border-neutral-200/80 text-xs text-neutral-500">
            {/* Desktop 3-Column Utility Row */}
            <div className="hidden sm:grid sm:grid-cols-3 items-center gap-4">
              <p className="justify-self-start whitespace-nowrap">
                © {currentYear} Shanmukh Srinadh
              </p>

              <button
                type="button"
                onClick={scrollToTop}
                className="justify-self-center inline-flex items-center gap-1 min-h-[40px] px-2 text-xs text-neutral-500 hover:text-neutral-900 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>

              <FooterClock className="justify-self-end font-mono tabular-nums text-[11px] uppercase tracking-wider text-neutral-500 whitespace-nowrap" />
            </div>

            {/* Mobile 2-Row Compact Utility Stack */}
            <div className="flex flex-col items-center gap-2 sm:hidden">
              <div className="w-full flex items-center justify-between gap-4">
                <p className="whitespace-nowrap">
                  © {currentYear} Shanmukh Srinadh
                </p>

                <button
                  type="button"
                  onClick={scrollToTop}
                  className="inline-flex items-center gap-1 min-h-[44px] px-1 text-xs text-neutral-500 hover:text-neutral-900 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Back to top</span>
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
              </div>

              <FooterClock className="font-mono tabular-nums text-[11px] uppercase tracking-wider text-neutral-400 text-center" />
            </div>
          </div>
        </LuxuryReveal>
      </div>
    </footer>
  );
}