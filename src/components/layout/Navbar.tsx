import { memo, useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { useCommittedLocation } from "@/lib/routeTransition";
import { smoothScrollTo } from "@/lib/smoothScroll";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { LUXURY_EASE } from "@/components/ui/LuxuryReveal";
import { usePageVisible } from "@/hooks/useViewportAndVisibility";
import {
  Menu,
  X,
  ArrowUpRight,
  Home as HomeIcon,
  User,
  FolderKanban,
  Mail,
} from "lucide-react";

const AVATAR_PRIMARY =
  "https://github.com/Shanmukhsrinadh/Shannuportfolio/blob/main/img/IMG_20230309_004942_142.jpg?raw=true";
const AVATAR_FALLBACK =
  "https://i.ibb.co/bJ1s686/IMG-20230309-004942-142.jpg";

type LandingNavKey = "home" | "about" | "projects" | "contact";

const landingNavItems: {
  key: LandingNavKey;
  label: string;
  href: string;
  targetId: string;
  icon: typeof HomeIcon;
}[] = [
  { key: "home", label: "Home", href: "#hero", targetId: "hero", icon: HomeIcon },
  { key: "about", label: "About", href: "#bio", targetId: "bio", icon: User },
  {
    key: "projects",
    label: "Projects",
    href: "#projects",
    targetId: "projects",
    icon: FolderKanban,
  },
  {
    key: "contact",
    label: "Contact",
    href: "#contact",
    targetId: "contact",
    icon: Mail,
  },
];

function formatLocalTime() {
  return new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

const NavbarLocalClock = memo(function NavbarLocalClock() {
  const isPageVisible = usePageVisible();
  const [localTime, setLocalTime] = useState(() => formatLocalTime());

  useEffect(() => {
    if (!isPageVisible) return;
    setLocalTime(formatLocalTime());
    const timer = window.setInterval(() => {
      setLocalTime(formatLocalTime());
    }, 30000);
    return () => window.clearInterval(timer);
  }, [isPageVisible]);

  return (
    <p className="text-[11px] sm:text-xs text-neutral-500 leading-tight mt-0.5 truncate">
      Online <span aria-hidden="true">•</span> {localTime} local time
    </p>
  );
});

function StatusAvatar() {
  const [src, setSrc] = useState(AVATAR_PRIMARY);
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative w-10 h-10 shrink-0">
      <div className="w-10 h-10 rounded-full overflow-hidden border border-neutral-200 bg-neutral-50">
        {failed ? (
          <div className="w-full h-full flex items-center justify-center bg-neutral-900 text-white text-xs font-bold">
            SS
          </div>
        ) : (
          <img
            src={src}
            alt="Shanmukh S"
            width={40}
            height={40}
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
      <span
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white"
      />
    </div>
  );
}

export default function Navbar({ ready = true }: { ready?: boolean }) {
  const [, setLocation] = useLocation();
  const location = useCommittedLocation();
  const isAboutPage = location === "/about";

  const [isOpen, setIsOpen] = useState(false);
  const [activeLandingKey, setActiveLandingKey] =
    useState<LandingNavKey>("home");
  const [scrubKey, setScrubKey] = useState<LandingNavKey | null>(null);
  const [isScrubbing, setIsScrubbing] = useState(false);

  const [activeAboutTab, setActiveAboutTab] = useState<"about-me" | "works">(
    "about-me"
  );

  const headerRef = useRef<HTMLElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<Partial<Record<LandingNavKey, HTMLDivElement | null>>>(
    {}
  );
  const handledByPointerRef = useRef(0);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Scrollspy for Landing Page right-rail / mobile menu, coalesced to 1 check per frame
  useEffect(() => {
    if (isAboutPage) return;

    let rafPending = 0;

    const updateLandingScrollState = () => {
      rafPending = 0;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveLandingKey("contact");
        return;
      }

      const anchor = window.innerHeight * 0.38;
      let current: LandingNavKey = "home";
      for (const item of landingNavItems) {
        const el = document.getElementById(item.targetId);
        if (el && el.getBoundingClientRect().top <= anchor) {
          current = item.key;
        }
      }
      setActiveLandingKey(current);
    };

    const scheduleUpdate = () => {
      if (rafPending) return;
      rafPending = window.requestAnimationFrame(updateLandingScrollState);
    };

    updateLandingScrollState();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    return () => {
      if (rafPending) window.cancelAnimationFrame(rafPending);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [isAboutPage]);

  // Reset mobile dock state when closing
  useEffect(() => {
    if (!isOpen) {
      setScrubKey(null);
      setIsScrubbing(false);
    }
  }, [isOpen]);

  // Scrollspy on /about, coalesced to 1 check per frame
  useEffect(() => {
    if (!isAboutPage) return;

    let rafPending = 0;

    const updateActiveTab = () => {
      rafPending = 0;
      const worksEl = document.getElementById("projects");
      if (!worksEl) {
        setActiveAboutTab("about-me");
        return;
      }
      const headerOffset = (headerRef.current?.offsetHeight ?? 96) + 60;
      const top = worksEl.getBoundingClientRect().top;
      setActiveAboutTab(top <= headerOffset ? "works" : "about-me");
    };

    const scheduleUpdate = () => {
      if (rafPending) return;
      rafPending = window.requestAnimationFrame(updateActiveTab);
    };

    updateActiveTab();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    return () => {
      if (rafPending) window.cancelAnimationFrame(rafPending);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [isAboutPage]);

  const handleResumeDownload = () => {
    window.open(
      "https://drive.google.com/file/d/1OLceycvRwwfID2opWsnE5qqsKmDnwbND/view?usp=sharing",
      "_blank",
      "noopener,noreferrer"
    );
  };

  const navigateLandingTarget = (key: LandingNavKey) => {
    setIsOpen(false);
    setScrubKey(null);
    setIsScrubbing(false);

    if (key === "home") {
      smoothScrollTo(0);
      return;
    }
    const item = landingNavItems.find((i) => i.key === key);
    if (!item) return;
    const target = document.getElementById(item.targetId);
    if (!target) return;
    const offset = key === "contact" ? 0 : -72;
    smoothScrollTo(target, { offset });
  };

  const findScrubKeyAtPoint = (
    clientX: number,
    clientY: number
  ): LandingNavKey | null => {
    const dockEl = dockRef.current;
    if (!dockEl) return null;
    const dockRect = dockEl.getBoundingClientRect();

    if (clientX < dockRect.left - 110 || clientX > dockRect.right + 28) {
      return null;
    }

    for (const item of landingNavItems) {
      const row = rowRefs.current[item.key];
      if (!row) continue;
      const rect = row.getBoundingClientRect();
      if (clientY >= rect.top - 5 && clientY <= rect.bottom + 5) {
        return item.key;
      }
    }
    return null;
  };

  const handleDockPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsScrubbing(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Fallback safely if pointer capture is unsupported
    }
    setScrubKey(findScrubKeyAtPoint(e.clientX, e.clientY));
  };

  const handleDockPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbing && e.pointerType !== "mouse") return;
    const found = findScrubKeyAtPoint(e.clientX, e.clientY);
    setScrubKey(found);
  };

  const handleDockPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbing) return;
    const releasedKey =
      findScrubKeyAtPoint(e.clientX, e.clientY) ?? scrubKey;
    setIsScrubbing(false);
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors
    }

    if (releasedKey) {
      handledByPointerRef.current = Date.now();
      navigateLandingTarget(releasedKey);
    } else {
      setScrubKey(null);
    }
  };

  const handleDockPointerCancel = () => {
    setIsScrubbing(false);
    setScrubKey(null);
  };

  const handleAboutNavAction = (
    e: React.MouseEvent<HTMLAnchorElement>,
    tab: "about-me" | "works" | "portfolio"
  ) => {
    e.preventDefault();
    if (tab === "portfolio") {
      setLocation("/");
      return;
    }
    if (tab === "about-me") {
      smoothScrollTo(0);
      return;
    }
    const worksEl = document.getElementById("projects");
    if (!worksEl) return;
    const offset = -(headerRef.current?.offsetHeight ?? 96);
    smoothScrollTo(worksEl, { offset });
  };

  // About Me Page Navbar (single status navbar)
  if (isAboutPage) {
    const aboutTabs: {
      key: "about-me" | "works" | "portfolio";
      label: string;
      href: string;
    }[] = [
      { key: "about-me", label: "About Me", href: "#about-hero" },
      { key: "works", label: "Works", href: "#projects" },
      { key: "portfolio", label: "Portfolio", href: "/" },
    ];

    return (
      <header
        ref={headerRef}
        className="fixed top-0 w-full z-40 bg-white/70 md:bg-white/60 backdrop-blur-md md:backdrop-blur-xl border-b border-neutral-900/[0.06]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 pt-2.5 pb-1.5">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-3">
                <StatusAvatar />
                <div className="min-w-0">
                  <p className="text-sm sm:text-[15px] font-display font-bold text-neutral-900 leading-tight truncate">
                    Shanmukh S
                  </p>
                  <NavbarLocalClock />
                </div>
              </div>

              <nav
                aria-label="About page navigation"
                className="mt-2 flex items-center gap-6 sm:gap-7"
              >
                {aboutTabs.map((tab) => {
                  const isActive =
                    tab.key !== "portfolio" && activeAboutTab === tab.key;
                  return (
                    <a
                      key={tab.key}
                      href={tab.href}
                      onClick={(e) => handleAboutNavAction(e, tab.key)}
                      className={`text-xs sm:text-[13px] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                        isActive
                          ? "text-blue-600 font-semibold"
                          : "text-neutral-400 hover:text-blue-600 font-medium"
                      }`}
                    >
                      {tab.label}
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="shrink-0 pt-0.5">
              <button
                type="button"
                onClick={handleResumeDownload}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-neutral-200 bg-white/95 px-4 sm:px-5 py-1.5 text-xs sm:text-sm font-medium text-neutral-900 hover:bg-neutral-900 hover:border-neutral-900 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
              </button>
            </div>
          </div>
        </div>

        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-blue-600/85"
        />
      </header>
    );
  }

  // Landing Page Navbar: Top signature + Resume, Desktop right vertical links, Mobile scrub icon dock
  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 left-0 right-0 z-40 bg-transparent"
      >
        <motion.div
          initial={{ opacity: 0, y: -12, filter: "blur(6px)" }}
          animate={
            ready
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: -12, filter: "blur(6px)" }
          }
          transition={{ duration: 0.65, delay: 0.04, ease: LUXURY_EASE }}
          className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 h-16 md:h-20 flex items-center justify-between gap-4"
        >
          {/* Top Left: Handwritten Signature Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              navigateLandingTarget("home");
            }}
            aria-label="Shannu Home"
            className="font-signature text-[2rem] sm:text-[2.2rem] leading-none text-neutral-900 hover:opacity-75 transition-opacity select-none whitespace-nowrap shrink-0 pt-1"
          >
            Shannu
          </a>

          {/* Top Right: Outlined Resume Pill + Mobile 3-line Menu Dock Trigger */}
          <div className="relative flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleResumeDownload}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-neutral-200 bg-white/95 px-4 sm:px-5 py-1.5 text-xs sm:text-sm font-medium text-neutral-900 hover:bg-neutral-900 hover:border-neutral-900 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
            </button>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="md:hidden w-9 h-9 rounded-full flex items-center justify-center text-neutral-900 hover:bg-neutral-100/90 transition-colors cursor-pointer"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>

            {/* Mobile Vertical Scrub Icon Dock directly below the 3-line menu icon */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  ref={dockRef}
                  initial={{ opacity: 0, y: -8, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.94 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  onPointerDown={handleDockPointerDown}
                  onPointerMove={handleDockPointerMove}
                  onPointerUp={handleDockPointerUp}
                  onPointerCancel={handleDockPointerCancel}
                  className="md:hidden absolute right-0 top-full mt-2.5 z-50 flex flex-col items-end gap-2.5 touch-none select-none"
                  role="menu"
                  aria-label="Mobile quick navigation"
                >
                  {landingNavItems.map((item, idx) => {
                    const Icon = item.icon;
                    const isFingerActive = scrubKey === item.key;
                    const isSectionCurrent = activeLandingKey === item.key;

                    return (
                      <motion.div
                        key={item.key}
                        ref={(el) => {
                          rowRefs.current[item.key] = el;
                        }}
                        initial={{ opacity: 0, y: -6, scale: 0.85 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.85 }}
                        transition={{
                          duration: 0.18,
                          delay: idx * 0.035,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        onMouseEnter={() => setScrubKey(item.key)}
                        onMouseLeave={() => {
                          if (!isScrubbing) setScrubKey(null);
                        }}
                        className="flex items-center justify-end gap-3"
                      >
                        <AnimatePresence>
                          {isFingerActive && (
                            <motion.span
                              key={`label-${item.key}`}
                              initial={{ opacity: 0, x: 10, scale: 0.92 }}
                              animate={{ opacity: 1, x: 0, scale: 1 }}
                              exit={{ opacity: 0, x: 8, scale: 0.92 }}
                              transition={{
                                duration: 0.16,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              className="pointer-events-none px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-neutral-200/80 text-xs font-medium text-neutral-900 shadow-[0_12px_26px_-5px_rgba(17,17,17,0.22),0_4px_10px_-2px_rgba(17,17,17,0.1)] whitespace-nowrap"
                            >
                              {item.label}
                            </motion.span>
                          )}
                        </AnimatePresence>

                        <button
                          type="button"
                          role="menuitem"
                          aria-label={item.label}
                          onClick={() => {
                            if (Date.now() - handledByPointerRef.current < 350) {
                              return;
                            }
                            navigateLandingTarget(item.key);
                          }}
                          className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-150 cursor-pointer ${
                            isFingerActive
                              ? "scale-110 bg-neutral-900 text-white border-neutral-900 shadow-[0_18px_32px_-6px_rgba(17,17,17,0.36),0_6px_14px_-2px_rgba(17,17,17,0.2)]"
                              : isSectionCurrent
                                ? "bg-white text-neutral-950 border-neutral-900/25 shadow-[0_14px_28px_-6px_rgba(17,17,17,0.26),0_4px_12px_-2px_rgba(17,17,17,0.14),inset_0_1px_0_rgba(255,255,255,0.95)]"
                                : "bg-white/95 backdrop-blur-md text-neutral-700 border-neutral-200/85 shadow-[0_12px_24px_-6px_rgba(17,17,17,0.2),0_4px_10px_-2px_rgba(17,17,17,0.1),inset_0_1px_0_rgba(255,255,255,0.9)]"
                          }`}
                        >
                          <Icon className="w-[18px] h-[18px]" />
                        </button>
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </header>

      {/* Transparent backdrop to dismiss mobile icon dock when tapping outside */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
          className="md:hidden fixed inset-0 z-30"
        />
      )}

      {/* Large Screens: Floating Vertical Right-Edge Navigation Rail */}
      <nav
        aria-label="Primary landing navigation"
        className="hidden md:flex fixed right-7 lg:right-12 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3.5"
      >
        {landingNavItems.map((item, idx) => {
          const isActive = activeLandingKey === item.key;
          return (
            <motion.a
              key={item.key}
              href={item.href}
              initial={{ opacity: 0, x: 10, filter: "blur(5px)" }}
              animate={
                ready
                  ? { opacity: 1, x: 0, filter: "blur(0px)" }
                  : { opacity: 0, x: 10, filter: "blur(5px)" }
              }
              transition={{
                duration: 0.6,
                delay: 0.22 + idx * 0.07,
                ease: LUXURY_EASE,
              }}
              onClick={(e) => {
                e.preventDefault();
                navigateLandingTarget(item.key);
              }}
              className={`text-sm tracking-tight transition-colors duration-200 cursor-pointer ${
                isActive
                  ? "font-bold text-neutral-950"
                  : "font-normal text-neutral-400 hover:text-neutral-800"
              }`}
            >
              {item.label}
            </motion.a>
          );
        })}
      </nav>
    </>
  );
}
