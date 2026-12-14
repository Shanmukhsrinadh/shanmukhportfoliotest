"use client";

import { useRef, useState } from "react";
import { Link } from "wouter";
import {
  LuxuryReveal,
  AppleMaskText,
  AppleScrollQuote,
} from "@/components/ui/LuxuryReveal";
import { useViewportActive } from "@/hooks/useViewportAndVisibility";

const skillsMarquee = [
  "UI/UX Design",
  "Creative Development",
  "Design Systems",
  "Figma Prototyping",
  "React & TypeScript",
  "WordPress & WooCommerce",
  "Visual Direction",
  "Interactive Motion",
];

const AVATAR_PRIMARY =
  "https://github.com/Shanmukhsrinadh/Shannuportfolio/blob/main/img/IMG_20230309_004942_142.jpg?raw=true";
const AVATAR_FALLBACK =
  "https://i.ibb.co/bJ1s686/IMG-20230309-004942-142.jpg";

function HelloAvatar() {
  const [src, setSrc] = useState(AVATAR_PRIMARY);
  const [failed, setFailed] = useState(false);

  return (
    <div className="w-12 h-12 sm:w-[50px] sm:h-[50px] rounded-lg overflow-hidden bg-neutral-200 shadow-[0_12px_28px_rgba(17,17,17,0.16)] shrink-0">
      {failed ? (
        <div className="w-full h-full flex items-center justify-center bg-neutral-900 text-white text-xs font-bold">
          SS
        </div>
      ) : (
        <img
          src={src}
          alt="Shanmukh Srinadh"
          width={50}
          height={50}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => {
            if (src !== AVATAR_FALLBACK) {
              setSrc(AVATAR_FALLBACK);
            } else {
              setFailed(true);
            }
          }}
          className="w-full h-full object-cover object-top"
        />
      )}
    </div>
  );
}

export default function ShortBio() {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const { isActive: isMarqueeActive } = useViewportActive(marqueeRef, {
    rootMargin: "120px 0px",
    threshold: 0.01,
  });

  return (
    <section
      id="bio"
      className="bg-white border-y border-neutral-200/70 overflow-hidden"
    >
      {/* Endless Horizontal Skills & Capabilities Strip (pauses automatically when off-screen or tab hidden) */}
      <LuxuryReveal y={14} delay={0.04} duration={0.65} blur={4}>
        <div
          ref={marqueeRef}
          className="border-b border-neutral-200/70 py-3.5 bg-white overflow-hidden"
        >
          <div
            className="animate-marquee items-center hover:[animation-play-state:paused]"
            style={{
              animationPlayState: isMarqueeActive ? "running" : "paused",
              willChange: isMarqueeActive ? "transform" : "auto",
            }}
          >
            {[...skillsMarquee, ...skillsMarquee].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center shrink-0 px-5 text-xs font-mono uppercase tracking-[0.22em] text-neutral-600"
              >
                <span>{item}</span>
                <span
                  aria-hidden="true"
                  className="ml-10 text-blue-600 font-bold"
                >
                  ·
                </span>
              </div>
            ))}
          </div>
        </div>
      </LuxuryReveal>

      {/* Centered Editorial Quote & Direct /about Entry */}
      <div className="max-w-4xl mx-auto px-6 md:px-10 py-14 md:py-20">
        <div className="flex flex-col items-center text-center">
          {/* Compact Color Profile Lockup */}
          <LuxuryReveal y={16} delay={0.06} duration={0.72}>
            <Link
              href="/about"
              aria-label="Visit About Shanmukh Srinadh page"
              className="group inline-flex items-center gap-3.5 text-left mb-7 cursor-pointer"
            >
              <HelloAvatar />
              <div>
                <AppleMaskText delay={0.08} duration={0.78}>
                  <p className="text-[15px] font-sans font-semibold text-neutral-900 leading-tight group-hover:text-blue-600 transition-colors">
                    Shanmukh Srinadh
                  </p>
                </AppleMaskText>
                <AppleMaskText delay={0.14} duration={0.78}>
                  <p className="text-[13px] font-sans text-neutral-500 leading-tight mt-0.5">
                    UI/UX Designer &amp; Developer
                  </p>
                </AppleMaskText>
              </div>
            </Link>
          </LuxuryReveal>

          {/* Apple Scroll-Scrubbed Two-Tone Editorial Quote */}
          <AppleScrollQuote
            className="max-w-3xl font-serif text-[1.32rem] sm:text-[1.58rem] md:text-[1.88rem] leading-[1.56] tracking-[-0.01em] text-balance"
            segments={[
              {
                text: "“Somewhere between imagination and logic, I turn ideas into experiences.",
                className: "text-neutral-400",
              },
              {
                text: "A little of",
                className: "text-neutral-900",
              },
              {
                text: "who I am",
                render: (phrase) => (
                  <Link
                    href="/about"
                    aria-label="Open full About Me page"
                    className="text-blue-600 underline decoration-blue-600/50 decoration-[1.5px] underline-offset-4 hover:text-blue-700 hover:decoration-blue-700 transition-colors cursor-pointer"
                  >
                    {phrase}
                  </Link>
                ),
              },
              {
                text: "lives within everything I create, though not everything is visible at first glance.”",
                className: "text-neutral-900",
              },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
