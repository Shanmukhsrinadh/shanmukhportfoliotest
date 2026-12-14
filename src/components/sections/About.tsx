"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { LuxuryReveal, AppleMaskText } from "@/components/ui/LuxuryReveal";
import {
  Code,
  Figma,
  Palette,
  Globe,
  Layers,
  Layout,
  Image,
  Smartphone,
  Monitor,
  Database,
  Github,
} from "lucide-react";

const skills = [
  { name: "HTML & CSS", icon: Layout },
  { name: "Bootstrap", icon: Layers },
  { name: "JavaScript", icon: Code },
  { name: "React JS", icon: Smartphone },
  { name: "Figma", icon: Figma },
  { name: "Photoshop", icon: Image },
  { name: "Illustrator", icon: Palette },
  { name: "VS Code", icon: Monitor },
  { name: "GitHub", icon: Github },
  { name: "WordPress", icon: Globe },
  { name: "Material UI", icon: Database },
];

export default function About() {
  const gridRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, {
    stiffness: 220,
    damping: 25,
  });

  const smoothY = useSpring(pointerY, {
    stiffness: 220,
    damping: 25,
  });

  const maskImage = useMotionTemplate`
    radial-gradient(170px circle at ${smoothX}px ${smoothY}px, black, transparent)
  `;

  const [canHover, setCanHover] = useState(false);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover)");
    setCanHover(mediaQuery.matches);
  }, []);

  const updatePosition = (clientX: number, clientY: number) => {
    const rect = gridRef.current?.getBoundingClientRect();
    if (!rect) return;

    pointerX.set(clientX - rect.left);
    pointerY.set(clientY - rect.top);
  };

  return (
    <section
      id="about"
      className="relative py-14 md:py-20 bg-white border-y border-neutral-200/70 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Original Narrative */}
          <div className="lg:col-span-6">
            <AppleMaskText delay={0.04} duration={0.72}>
              <p className="text-xs font-mono uppercase tracking-[0.24em] text-blue-600 font-medium mb-4">
                About
              </p>
            </AppleMaskText>

            <AppleMaskText delay={0.1} duration={0.85}>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-7 text-neutral-900 tracking-tight leading-[1.06]">
                Between{" "}
                <span className="font-serif italic font-normal text-neutral-500">
                  Pixel
                </span>{" "}
                &amp; Production.
              </h2>
            </AppleMaskText>

            <div className="space-y-5 text-base md:text-lg text-neutral-600 leading-relaxed max-w-xl">
              <AppleMaskText delay={0.18} duration={0.82}>
                <p>
                  I&apos;m Shanmukh Srinadh, a UI/UX Designer and Frontend
                  Developer based in Visakhapatnam. My process starts with
                  listening carefully—turning scattered ideas and rough workflows
                  into calm, intuitive systems.
                </p>
              </AppleMaskText>
              <AppleMaskText delay={0.26} duration={0.82}>
                <p>
                  Working fluently across Figma prototypes, React interfaces, and
                  WordPress architectures means nothing gets lost between the
                  design canvas and the shipped product.
                </p>
              </AppleMaskText>
            </div>

            <AppleMaskText delay={0.32} duration={0.75}>
              <div className="mt-8 pt-6 border-t border-neutral-200/90 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-mono uppercase tracking-wider text-neutral-500">
                <span className="text-neutral-900 font-medium">
                  Design Systems
                </span>
                <span aria-hidden="true" className="text-neutral-300">
                  ·
                </span>
                <span className="text-neutral-900 font-medium">
                  Interactive Prototypes
                </span>
                <span aria-hidden="true" className="text-neutral-300">
                  ·
                </span>
                <span className="text-neutral-900 font-medium">
                  Production Code
                </span>
              </div>
            </AppleMaskText>
          </div>

          {/* Interactive Spotlight Craft Stack */}
          <LuxuryReveal y={20} delay={0.14} duration={0.78} className="lg:col-span-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">
                Tools &amp; Stack
              </p>
              {canHover && (
                <p className="text-xs text-neutral-400">
                  Move pointer across tiles
                </p>
              )}
            </div>

            <div
              ref={gridRef}
              className={`relative ${canHover ? "cursor-none" : ""}`}
              style={{ touchAction: "auto" }}
              onPointerEnter={(e) => {
                if (canHover) {
                  setIsActive(true);
                  updatePosition(e.clientX, e.clientY);
                }
              }}
              onPointerLeave={() => {
                if (canHover) setIsActive(false);
              }}
              onPointerDown={(e) => {
                if (!canHover) return;
                setIsActive(true);
                updatePosition(e.clientX, e.clientY);
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (canHover && isActive) {
                  updatePosition(e.clientX, e.clientY);
                }
              }}
              onPointerUp={(e) => {
                if (!canHover) return;
                setIsActive(false);
                e.currentTarget.releasePointerCapture(e.pointerId);
              }}
            >
              {/* Base Grid */}
              <div
                className={`grid grid-cols-3 sm:grid-cols-4 gap-3.5 ${
                  canHover ? "opacity-55" : "opacity-100"
                }`}
              >
                {skills.map((skill) => (
                  <div
                    key={skill.name}
                    className={`aspect-square flex flex-col items-center justify-center p-4 border rounded-xl ${
                      canHover
                        ? "border-neutral-200 bg-white text-neutral-600"
                        : "border-neutral-300 bg-white text-neutral-900"
                    }`}
                  >
                    <skill.icon
                      className={`w-6 h-6 mb-2 ${
                        !canHover ? "text-blue-600" : "text-neutral-400"
                      }`}
                    />
                    <span className="text-[11px] text-center font-medium">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>

              {/* Spotlight Layer */}
              {canHover && isActive && (
                <motion.div
                  className="absolute inset-0 grid grid-cols-3 sm:grid-cols-4 gap-3.5 pointer-events-none"
                  style={{
                    maskImage,
                    WebkitMaskImage: maskImage,
                  }}
                >
                  {skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="aspect-square rounded-xl bg-white border border-neutral-900 flex flex-col items-center justify-center p-4 shadow-sm"
                    >
                      <skill.icon className="w-7 h-7 mb-2 text-blue-600" />
                      <span className="text-[11px] font-bold text-neutral-900 uppercase text-center">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </motion.div>
              )}
            </div>
          </LuxuryReveal>
        </div>
      </div>
    </section>
  );
}