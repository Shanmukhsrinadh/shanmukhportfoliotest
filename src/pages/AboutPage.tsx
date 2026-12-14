import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "wouter";
import { useIsTransitionReady } from "@/lib/routeTransition";
import {
  LuxuryReveal,
  AppleMaskText,
  AppleWordSplit,
} from "@/components/ui/LuxuryReveal";
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  Instagram,
  Mail,
  MessageCircle,
  Globe,
} from "lucide-react";
import CursorFollower from "@/components/layout/CursorFollower";
import Navbar from "@/components/layout/Navbar";
import About from "@/components/sections/About";
import Certifications from "@/components/sections/Certifications";
import AboutProjects from "@/components/sections/AboutProjects";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

const Chatbot = lazy(() => import("@/components/layout/Chatbot"));

const experienceTimeline = [
  {
    period: "2025 — Present",
    role: "Freelance UI/UX Designer & Frontend Developer",
    organization: "Independent Practice · Visakhapatnam",
    summary:
      "Designing and shipping custom web products, WordPress & WooCommerce storefronts, and Figma product prototypes for regional and growth-focused brands including Sri Lakshmi Oil Mills, CGRS Elite Events, and Tarak Constructions.",
  },
  {
    period: "2025 — 2026",
    role: "Instructional & UI/UX Design Fellow",
    organization:
      "Dr Reddy's Foundation · Tech Mahindra Foundation · InAmigos Foundation",
    summary:
      "Completed applied product design, instructional design, and visual communication certifications—building structured user flows, accessible design systems, and interactive digital learning experiences.",
  },
  {
    period: "2022 — 2024",
    role: "Web Engineering & Visual Exploration",
    organization: "Microsoft · Infosys · Independent Projects",
    summary:
      "Built foundational expertise in HTML5 application development, cloud & Azure AI fundamentals, React frontend workflows, and started Unseen Stories to practice candid storytelling through photography.",
  },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Shanmukhsrinadh",
    icon: Github,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/shannu._26/profilecard/?igsh=MWZmcGZ6OHdrcmYx",
    icon: Instagram,
  },
  {
    label: "Pinterest",
    href: "https://in.pinterest.com/shanny_1/",
    icon: Globe,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/919550563283",
    icon: MessageCircle,
  },
  {
    label: "Email",
    href: "mailto:shanmukhsrinadh01@gmail.com",
    icon: Mail,
  },
];

function PortraitFrame() {
  const primaryPortrait =
    "https://github.com/Shanmukhsrinadh/Shannuportfolio/blob/main/img/IMG_20230309_004942_142.jpg?raw=true";
  const fallbackPortrait =
    "https://i.ibb.co/bJ1s686/IMG-20230309-004942-142.jpg";

  const [src, setSrc] = useState(primaryPortrait);
  const [failed, setFailed] = useState(false);

  const handleError = () => {
    if (src !== fallbackPortrait) {
      setSrc(fallbackPortrait);
      return;
    }
    setFailed(true);
  };

  return (
    <div className="pt-5 pb-4 px-2">
      <div className="relative mx-auto max-w-[360px] lg:max-w-none origin-[50%_14px] -rotate-[2.4deg] transition-transform duration-500 ease-out hover:-rotate-[0.9deg]">
        {/* Soft diffused white-wall shadows: tight near pin, deeper & wider where print lifts at bottom */}
        <div
          aria-hidden="true"
          className="absolute inset-x-3 top-5 -bottom-2.5 rounded-[3px] bg-neutral-950/[0.14] blur-xl translate-x-2 translate-y-2 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-1.5 left-8 right-2 h-5 rounded-full bg-neutral-950/[0.18] blur-md rotate-[1.2deg] pointer-events-none"
        />

        {/* Archival Matte Photo Print */}
        <div className="relative p-3 sm:p-3.5 pb-6 sm:pb-7 bg-[#FDFDFB] border border-neutral-200/85 rounded-[3px] shadow-[0_2px_6px_rgba(17,17,17,0.08),0_12px_24px_-6px_rgba(17,17,17,0.12)]">
          {/* Photorealistic Paper Pin Piercing the Top Margin */}
          <div
            aria-hidden="true"
            className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20 pointer-events-none select-none"
          >
            <svg
              viewBox="0 0 64 64"
              fill="none"
              className="w-14 h-14 overflow-visible"
            >
              <defs>
                <filter id="wallPinShadow" x="-40%" y="-40%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="1.9" />
                </filter>
                <filter id="pinHoleShadow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="0.6" />
                </filter>
                <linearGradient id="pinSteelShank" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#52525B" />
                  <stop offset="45%" stopColor="#F4F4F5" />
                  <stop offset="75%" stopColor="#A1A1AA" />
                  <stop offset="100%" stopColor="#3F3F46" />
                </linearGradient>
                <linearGradient id="pinFlangeGrad" x1="15%" y1="0%" x2="85%" y2="100%">
                  <stop offset="0%" stopColor="#52525B" />
                  <stop offset="45%" stopColor="#18181B" />
                  <stop offset="100%" stopColor="#09090B" />
                </linearGradient>
                <linearGradient id="pinWaistGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3F3F46" />
                  <stop offset="35%" stopColor="#27272A" />
                  <stop offset="100%" stopColor="#09090B" />
                </linearGradient>
                <radialGradient id="pinTopFace" cx="38%" cy="32%" r="68%">
                  <stop offset="0%" stopColor="#52525B" />
                  <stop offset="55%" stopColor="#18181B" />
                  <stop offset="100%" stopColor="#09090B" />
                </radialGradient>
              </defs>

              {/* Soft diagonal shadow cast onto the white photo border & print */}
              <g filter="url(#wallPinShadow)" opacity="0.34">
                <path
                  d="M31.5 23.5 L42.5 34.5"
                  stroke="#09090B"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <ellipse
                  cx="43.5"
                  cy="35.5"
                  rx="8.5"
                  ry="6.2"
                  transform="rotate(28 43.5 35.5)"
                  fill="#09090B"
                />
              </g>

              {/* Pinhole indentation & faint paper crease where needle enters print */}
              <ellipse
                cx="31.5"
                cy="23.2"
                rx="2.3"
                ry="1.3"
                fill="rgba(17,17,17,0.35)"
                filter="url(#pinHoleShadow)"
              />
              <ellipse cx="31.5" cy="23.1" rx="1.25" ry="0.75" fill="#18181B" />

              {/* Short steel needle shank entering the paper at an angle */}
              <path
                d="M29.4 17.8 L31.2 23.1 L32.2 22.8 L31.2 17.3 Z"
                fill="url(#pinSteelShank)"
              />

              {/* Pushpin lower collar / flange */}
              <ellipse
                cx="29.6"
                cy="16.4"
                rx="7.2"
                ry="4.2"
                transform="rotate(-14 29.6 16.4)"
                fill="#09090B"
              />
              <ellipse
                cx="29.4"
                cy="15.5"
                rx="7.1"
                ry="4.0"
                transform="rotate(-14 29.4 15.5)"
                fill="url(#pinFlangeGrad)"
              />

              {/* Sculpted hourglass / cylindrical grip */}
              <path
                d="M24.2 14.8 C25.2 11.4, 24.5 9.2, 22.6 7.4 L33.4 4.8 C32.3 7.4, 32.8 9.8, 34.2 12.4 Z"
                fill="url(#pinWaistGrad)"
              />

              {/* Rim underside */}
              <ellipse
                cx="27.8"
                cy="6.9"
                rx="8.5"
                ry="5.1"
                transform="rotate(-14 27.8 6.9)"
                fill="#09090B"
              />

              {/* Flat-top matte obsidian pushpin head */}
              <ellipse
                cx="27.5"
                cy="5.9"
                rx="8.4"
                ry="4.9"
                transform="rotate(-14 27.5 5.9)"
                fill="url(#pinTopFace)"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="0.6"
              />

              {/* Subtle concave inner dish on cap */}
              <ellipse
                cx="27.4"
                cy="5.8"
                rx="5.6"
                ry="3.1"
                transform="rotate(-14 27.4 5.8)"
                fill="rgba(0,0,0,0.32)"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="0.5"
              />

              {/* Studio edge catchlight */}
              <path
                d="M21.2 4.6 C23.2 2.4, 28.4 1.6, 32.1 2.5"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="0.9"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="aspect-[4/5] w-full overflow-hidden rounded-[1px] bg-[#F5F5F2] ring-1 ring-inset ring-black/[0.07]">
            {failed ? (
              <div className="w-full h-full flex flex-col items-center justify-center bg-neutral-50 text-neutral-700 p-6 text-center">
                <span className="font-display font-bold text-5xl tracking-tighter text-neutral-900">
                  SS<span className="text-blue-600">.</span>
                </span>
                <span className="mt-2 text-xs font-mono uppercase tracking-widest text-neutral-500">
                  Shanmukh Srinadh
                </span>
              </div>
            ) : (
              <img
                src={src}
                alt="Shanmukh Srinadh portrait"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={handleError}
                className="w-full h-full object-cover object-top"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AboutPage() {
  const ready = useIsTransitionReady();
  const [mountChatbot, setMountChatbot] = useState(false);

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => setMountChatbot(true), {
        timeout: 1000,
      });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setMountChatbot(true), 300);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
      <CursorFollower />
      <Navbar />
      {mountChatbot && (
        <Suspense fallback={null}>
          <Chatbot />
        </Suspense>
      )}

      <main>
        {/* Profile Header & Full Bio */}
        <section id="about-hero" className="pt-28 md:pt-32 pb-12 md:pb-16 bg-white">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <LuxuryReveal mode="mount" ready={ready} delay={0.02} y={10} duration={0.48}>
              <Link
                href="/"
                className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-neutral-500 hover:text-neutral-900 transition-colors mb-7 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                <span>Back to Portfolio</span>
              </Link>
            </LuxuryReveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Portrait Column */}
              <LuxuryReveal
                mode="mount"
                ready={ready}
                delay={0.04}
                y={14}
                duration={0.56}
                className="lg:col-span-4 max-w-sm lg:max-w-none"
              >
                <PortraitFrame />
              </LuxuryReveal>

              {/* Full Bio & Socials Column */}
              <div className="lg:col-span-8">
                <AppleMaskText mode="mount" ready={ready} delay={0.04} duration={0.52}>
                  <p className="text-xs font-mono uppercase tracking-[0.24em] text-blue-600 font-medium mb-4">
                    About Shanmukh Srinadh
                  </p>
                </AppleMaskText>

                <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight text-neutral-900 leading-[1.06] text-balance">
                  <AppleWordSplit
                    text="Designer by curiosity,"
                    mode="mount"
                    ready={ready}
                    delay={0.06}
                    stagger={0.03}
                    duration={0.56}
                  />{" "}
                  <AppleMaskText as="span" mode="mount" ready={ready} delay={0.14} duration={0.58}>
                    <span className="font-serif italic font-normal text-blue-600">
                      builder
                    </span>
                  </AppleMaskText>{" "}
                  <AppleWordSplit
                    text="by craft."
                    mode="mount"
                    ready={ready}
                    delay={0.18}
                    stagger={0.03}
                    duration={0.56}
                  />
                </h1>

                <div className="mt-7 space-y-5 text-base md:text-lg text-neutral-600 leading-relaxed max-w-2xl">
                  <AppleMaskText mode="mount" ready={ready} delay={0.16} duration={0.58}>
                    <p>
                      I&apos;m Shanmukh Srinadh—a UI/UX Designer and Frontend
                      Developer from Visakhapatnam, India. I bring technical
                      fluency, visual craft, and a user-first mindset together so
                      the gap between an early wireframe and a live browser build
                      stays seamless.
                    </p>
                  </AppleMaskText>
                  <AppleMaskText mode="mount" ready={ready} delay={0.22} duration={0.58}>
                    <p>
                      Across mobile app concepts in Figma, production business
                      websites in React and WordPress, and instructional design, I
                      care deeply about clear communication, thoughtful typography,
                      and interfaces that feel calm to navigate.
                    </p>
                  </AppleMaskText>
                  <AppleMaskText mode="mount" ready={ready} delay={0.28} duration={0.58}>
                    <p>
                      When I close the laptop, I wander with a camera collecting
                      unscripted frames of everyday life on{" "}
                      <a
                        href="https://shanmukhsrinadh.github.io/Unseen-stories/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-900 font-medium underline decoration-neutral-300 underline-offset-4 hover:text-blue-600 hover:decoration-blue-600 transition-colors"
                      >
                        Unseen Stories
                      </a>
                      .
                    </p>
                  </AppleMaskText>
                </div>

                {/* Social Media Icons & Resume */}
                <LuxuryReveal mode="mount" ready={ready} delay={0.22} y={12} duration={0.55}>
                  <div className="mt-10 pt-8 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-6">
                    <div className="flex flex-wrap items-center gap-3">
                      {socialLinks.map((item) => {
                        const Icon = item.icon;
                        return (
                          <a
                            key={item.label}
                            href={item.href}
                            target={
                              item.href.startsWith("mailto:") ? undefined : "_blank"
                            }
                            rel={
                              item.href.startsWith("mailto:")
                                ? undefined
                                : "noopener noreferrer"
                            }
                            aria-label={item.label}
                            title={item.label}
                            className="w-11 h-11 rounded-full border border-neutral-200 bg-white text-neutral-700 flex items-center justify-center hover:bg-neutral-900 hover:border-neutral-900 hover:text-white transition-colors"
                          >
                            <Icon className="w-4 h-4" />
                          </a>
                        );
                      })}
                    </div>

                    <a
                      href="https://drive.google.com/file/d/1OLceycvRwwfID2opWsnE5qqsKmDnwbND/view?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-neutral-900 text-white px-6 py-3 text-sm font-medium hover:bg-blue-600 transition-colors"
                    >
                      Download Resume
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </LuxuryReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Craft Stack */}
        <About />

        {/* Experience & Journey */}
        <section id="experience" className="py-14 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="mb-8 md:mb-10">
              <AppleMaskText delay={0.04} duration={0.72}>
                <p className="text-xs font-mono uppercase tracking-[0.24em] text-blue-600 font-medium mb-3">
                  Experience
                </p>
              </AppleMaskText>
              <AppleMaskText delay={0.12} duration={0.85}>
                <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-neutral-900">
                  Journey &amp;{" "}
                  <span className="font-serif italic font-normal text-neutral-400">
                    Milestones
                  </span>
                </h2>
              </AppleMaskText>
            </div>

            <div className="border-t border-neutral-200">
              {experienceTimeline.map((item, idx) => (
                <LuxuryReveal
                  key={item.period + item.role}
                  delay={idx * 0.08}
                  y={20}
                  duration={0.68}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 py-6 border-b border-neutral-200 items-start">
                    <div className="lg:col-span-3 font-mono text-xs uppercase tracking-wider text-blue-600 font-medium pt-1">
                      {item.period}
                    </div>
                    <div className="lg:col-span-4">
                      <h3 className="text-xl md:text-2xl font-display font-bold text-neutral-900">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm text-neutral-500">
                        {item.organization}
                      </p>
                    </div>
                    <p className="lg:col-span-5 text-sm md:text-base text-neutral-600 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </LuxuryReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Recognition & Certifications */}
        <Certifications />

        {/* Selected Projects Archive */}
        <AboutProjects />

        {/* Contact Box */}
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
