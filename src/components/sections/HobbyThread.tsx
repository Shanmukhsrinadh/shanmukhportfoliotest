"use client";

import { useEffect, useRef, useState, useCallback, memo } from "react";
import { Camera } from "lucide-react";
import { useReducedMotion } from "framer-motion";



interface HobbyShot {
  id: number;
  title: string;
  caption: string;
  baseAngle: number;
  clipAngle: string;
  image: string;
}

const capturedShots: HobbyShot[] = [
  {
    id: 1,
    title: "Curious Cats",
    caption: "Quiet afternoons & street companions",
    baseAngle: -4.5,
    clipAngle: "-rotate-6",
    image:
      "https://shanmukhsrinadh.github.io/Unseen-stories/assets/img/gallery/gallery1.png",
  },
  {
    id: 2,
    title: "Wild Stillness",
    caption: "Chasing soft green mornings",
    baseAngle: 3.2,
    clipAngle: "rotate-3",
    image:
      "https://shanmukhsrinadh.github.io/Unseen-stories/assets/img/gallery/gallery2.png",
  },
  {
    id: 3,
    title: "Radiant Realms",
    caption: "Light breaking before dusk",
    baseAngle: -2.4,
    clipAngle: "-rotate-2",
    image:
      "https://shanmukhsrinadh.github.io/Unseen-stories/assets/img/gallery/gallery3.png",
  },
  {
    id: 4,
    title: "Everyday Moments",
    caption: "Unscripted corners noticed in passing",
    baseAngle: 5,
    clipAngle: "rotate-6",
    image:
      "https://shanmukhsrinadh.github.io/Unseen-stories/assets/img/gallery/gallery4.png",
  },
  {
    id: 5,
    title: "Unseen Frame I",
    caption: "Textures caught between errands",
    baseAngle: -3.8,
    clipAngle: "-rotate-3",
    image:
      "https://shanmukhsrinadh.github.io/Unseen-stories/assets/img/gallery/instra1.png",
  },
  {
    id: 6,
    title: "Unseen Frame II",
    caption: "Shadows and quiet symmetry",
    baseAngle: 2.2,
    clipAngle: "rotate-2",
    image:
      "https://shanmukhsrinadh.github.io/Unseen-stories/assets/img/gallery/instra2.png",
  },
  {
    id: 7,
    title: "Unseen Frame III",
    caption: "Warm hues on slow evenings",
    baseAngle: -5.2,
    clipAngle: "-rotate-6",
    image:
      "https://shanmukhsrinadh.github.io/Unseen-stories/assets/img/gallery/instra3.png",
  },
  {
    id: 8,
    title: "Unseen Frame IV",
    caption: "Open skies along the coast",
    baseAngle: 4,
    clipAngle: "rotate-3",
    image:
      "https://shanmukhsrinadh.github.io/Unseen-stories/assets/img/gallery/instra4.png",
  },
  {
    id: 9,
    title: "Unseen Frame V",
    caption: "Weekend wanders off-screen",
    baseAngle: -1.8,
    clipAngle: "-rotate-2",
    image:
      "https://shanmukhsrinadh.github.io/Unseen-stories/assets/img/gallery/instra5.png",
  },
  {
    id: 10,
    title: "Unseen Frame VI",
    caption: "Captured simply for the joy of looking",
    baseAngle: 3.6,
    clipAngle: "rotate-6",
    image:
      "https://shanmukhsrinadh.github.io/Unseen-stories/assets/img/gallery/instra6.png",
  },
];

const LOOPED_SHOTS = [...capturedShots, ...capturedShots];

const WIRE_REST_Y = 36;
const MAX_PULL_UP = -48;
const MAX_PULL_DOWN = 108;

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function getStringDeflection(
  x: number,
  width: number,
  pinX: number,
  pinDy: number
): number {
  if (width <= 0) return 0;
  const safeX = clamp(pinX, 18, width - 18);
  const clampedX = clamp(x, 0, width);

  // Subtle natural catenary sag at rest across the span
  const norm = clampedX / width;
  const baseSag = 4.5 * 4 * norm * (1 - norm);

  if (Math.abs(pinDy) < 0.05) return baseSag;

  if (clampedX <= safeX) {
    const u = clampedX / safeX;
    return baseSag + pinDy * Math.pow(u, 0.86);
  }
  const v = (width - clampedX) / Math.max(width - safeX, 1);
  return baseSag + pinDy * Math.pow(v, 0.86);
}

function getStringSlope(
  x: number,
  width: number,
  pinX: number,
  pinDy: number
): number {
  const eps = 6;
  const y1 = getStringDeflection(x - eps, width, pinX, pinDy);
  const y2 = getStringDeflection(x + eps, width, pinX, pinDy);
  return (y2 - y1) / (eps * 2);
}

function buildWireD(width: number, pinX: number, pinDy: number) {
  const segments = 26;
  let d = "";
  for (let i = 0; i <= segments; i++) {
    const x = (i / segments) * width;
    const y = WIRE_REST_Y + getStringDeflection(x, width, pinX, pinDy);
    d += i === 0 ? `M ${x.toFixed(1)} ${y.toFixed(2)}` : ` L ${x.toFixed(1)} ${y.toFixed(2)}`;
  }
  return d;
}

function WoodenClothespin({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 60"
      fill="none"
      aria-hidden="true"
      className={`w-[24px] h-[46px] md:drop-shadow-[0_3px_4px_rgba(17,17,17,0.22)] ${className}`}
    >
      {/* Subtle 3D side thickness of wooden peg */}
      <path
        d="M11.2 4.5C11.2 3.4 12.1 2.5 13.2 2.5H20.8C21.9 2.5 22.8 3.4 22.8 4.5L23.4 25.5L22.2 28.8L23.3 32L21.9 54.8C21.8 55.9 20.9 56.7 19.8 56.7H13.4C12.3 56.7 11.4 55.9 11.3 54.8L10.3 32L11.4 28.8L10.3 25.5L11.2 4.5Z"
        fill="#B68554"
      />

      {/* Main warm natural birch front paddle */}
      <path
        d="M9.6 4.2C9.6 3.1 10.5 2.2 11.6 2.2H19.4C20.5 2.2 21.4 3.1 21.4 4.2L22 25.2L20.8 28.6L21.9 32L20.5 54.4C20.4 55.5 19.5 56.3 18.4 56.3H12.6C11.5 56.3 10.6 55.5 10.5 54.4L9.1 32L10.2 28.6L9 25.2L9.6 4.2Z"
        fill="#E0BA8B"
        stroke="#A47444"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />

      {/* Light wood center bevel highlight */}
      <path
        d="M12.2 4.5H18.4L18.9 24.5H11.9L12.2 4.5Z"
        fill="#ECCDA2"
        opacity="0.7"
      />
      <path
        d="M11.9 34.5H19L18.2 54.2H12.7L11.9 34.5Z"
        fill="#EAC89B"
        opacity="0.65"
      />

      {/* Finger-grip thumb recess shadow at top half */}
      <path
        d="M11.1 15.5C13.6 16.4 17.4 16.4 19.9 15.5"
        stroke="#B88756"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Subtle wood grain lines */}
      <path
        d="M13.6 5.5C13.3 12 13.7 18.5 13.5 24M16.8 6C17.1 13 16.6 19 16.9 24.2M14.1 35C13.9 41.5 14.3 48 14 53.5M17 36C17.2 42 16.7 48.5 16.9 53.2"
        stroke="#B48453"
        strokeWidth="0.65"
        strokeLinecap="round"
        opacity="0.48"
      />

      {/* Darkened slot shadow where string passes inside the jaws */}
      <rect
        x="9.8"
        y="27.2"
        width="11.4"
        height="3.2"
        rx="1.2"
        fill="#7C542F"
        opacity="0.45"
      />

      {/* Coiled galvanized steel spring */}
      <path
        d="M8 29.2H23.2"
        stroke="#3F3F46"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M8.4 28.6H22.8"
        stroke="#D4D4D8"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Side wire arms of the torsion spring */}
      <path
        d="M9 28.8C7.2 28.8 6.8 25.5 7.4 21.8M22.2 28.8C24 28.8 24.3 25.5 23.7 21.8"
        stroke="#52525B"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M11.6 27.6V30.8M14 27.6V30.8M16.4 27.6V30.8M18.8 27.6V30.8"
        stroke="#27272A"
        strokeWidth="0.75"
        opacity="0.55"
      />
    </svg>
  );
}

const PhotoPrint = memo(function PhotoPrint({
  shot,
  index,
  setAnchorRef,
  setFigureRef,
}: {
  shot: HobbyShot;
  index: number;
  setAnchorRef: (idx: number, el: HTMLDivElement | null) => void;
  setFigureRef: (idx: number, el: HTMLElement | null) => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      aria-hidden={index >= capturedShots.length}
      ref={(el) => setAnchorRef(index, el)}
      className="relative shrink-0 w-60 sm:w-64 md:w-72 pt-[38px] pb-8 select-none"
      
    >
      {/* Wooden clothespin clasping wire at WIRE_REST_Y (36px) & clamping photo top border */}
      <div
        aria-hidden="true"
        className={`absolute top-[13px] left-1/2 -translate-x-1/2 origin-[50%_50%] pointer-events-none z-20 ${shot.clipAngle}`}
      >
        <WoodenClothespin />
      </div>

      <figure
        ref={(el) => setFigureRef(index, el)}
        className="w-full origin-top bg-white p-3 pb-4 rounded-xl border border-neutral-200/90 shadow-sm md:shadow-[0_12px_28px_-6px_rgba(17,17,17,0.14),0_4px_10px_rgba(17,17,17,0.06)]"
        style={{
          transform: `rotate(${shot.baseAngle}deg)`,

        }}
      >
        <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#F7F7F5]">
          {failed ? (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-neutral-400">
              <Camera className="w-7 h-7 mb-2 text-blue-600/60" />
              <span className="font-display font-medium text-neutral-800 text-sm">
                {shot.title}
              </span>
            </div>
          ) : (
            <img
              src={shot.image}
              alt={shot.title}
              loading="lazy"
              decoding="async"
              draggable={false}
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className="w-full h-full object-cover pointer-events-none select-none"
            />
          )}
        </div>

        <figcaption className="mt-3 px-0.5">
          <p className="font-display font-semibold text-sm text-neutral-900">
            {shot.title}
          </p>
          <p className="text-xs text-neutral-500 mt-0.5 truncate">
            {shot.caption}
          </p>
        </figcaption>
      </figure>
    </div>
  );
});

export default function HobbyThread() {
  const shouldReduceMotion = useReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const wirePathRef = useRef<SVGPathElement>(null);
  const wireShadowPathRef = useRef<SVGPathElement>(null);
  const anchorRefs = useRef<(HTMLDivElement | null)[]>([]);
  const figureRefs = useRef<(HTMLElement | null)[]>([]);

  const [isGrabbing, setIsGrabbing] = useState(false);

  const [isActive, setIsActive] = useState(false);
  const [isMobile, setIsMobile] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 767px), (pointer: coarse)").matches);
  const wakeRef = useRef<() => void>(() => {});
  const stageRectRef = useRef<DOMRect | null>(null);
  const setAnchorRef = useCallback((i: number, el: HTMLDivElement | null) => {
    anchorRefs.current[i] = el;
  }, []);
  const setFigureRef = useCallback((i: number, el: HTMLElement | null) => {
    figureRefs.current[i] = el;
  }, []);
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let visible = false;
    const sync = () => setIsActive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0 });
    observer.observe(stage);
    document.addEventListener("visibilitychange", sync);
    const mq = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      mq.removeEventListener("change", update);
    };
  }, []);

  // Physics state stored in refs for zero-React-render 60fps simulation when visible
  const physicsRef = useRef({
    stageWidth: 1200,
    halfTrackWidth: 0,
    itemWidth: 272,
    itemSpan: 316,
    wireRestDirty: true,
    scrollX: 0,
    isDragging: false,
    pointerId: null as number | null,
    startX: 0,
    startY: 0,
    // String grab / spring state
    pinX: 600,
    targetX: 600,
    pinDy: 0,
    targetDy: 0,
    velDy: 0,
    // Slight horizontal tug along the thread when dragging sideways
    pullX: 0,
    targetPullX: 0,
    velPullX: 0,
    // Track per-photo pendulum angles & angular velocities
    angles: LOOPED_SHOTS.map((s) => s.baseAngle),
    angVels: LOOPED_SHOTS.map(() => 0),
    // Touch disambiguation (only lock touch when horizontal or near wire)
    pendingTouch: false,
  });

  // Measure layout dimensions only on resize (never inside RAF loop)
  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;

    const measure = () => {
      const p = physicsRef.current;
      const rect = stage.getBoundingClientRect();
      const nextWidth = rect.width || window.innerWidth;
      if (Math.abs(nextWidth - p.stageWidth) > 0.5) {
        p.stageWidth = nextWidth;
        p.wireRestDirty = true;
      }
      const first = anchorRefs.current[0];
      const repeat = anchorRefs.current[capturedShots.length];
      p.halfTrackWidth = first && repeat ? repeat.offsetLeft - first.offsetLeft : 0;

      const firstWidth = anchorRefs.current[0]?.offsetWidth || 272;
      const baseGap = parseFloat(getComputedStyle(track).columnGap) || 32;
      p.itemWidth = firstWidth;
      p.itemSpan = firstWidth + baseGap;

      if (!p.isDragging) {
        p.pinX = p.stageWidth * 0.5;
        p.targetX = p.stageWidth * 0.5;
      }
      wakeRef.current();
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    ro.observe(track);

    return () => ro.disconnect();
  }, []);

  // One scheduler; idle marquee uses only cheap visible-card sag updates.
  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage || !isActive) return;
    const p = physicsRef.current;
    let rafId = 0;
    let lastTime = 0;
    let lastWire = "";
    let lastTrack = "";
    let previous = new Set<number>();
    let mobileRest = false;
    const anchorCache = new Map<number, string>();
    const angleCache = new Map<number, string>();
    const moving = () => p.isDragging || Math.abs(p.pinDy) > 0.08 ||
      Math.abs(p.velDy) > 0.12 || Math.abs(p.pullX) > 0.08 || Math.abs(p.velPullX) > 0.12;
    const wake = () => {
      if (!rafId && !document.hidden) rafId = requestAnimationFrame(tick);
    };
    function tick(now: number) {
      rafId = 0;
      if (document.hidden) return;
      // Cap expensive updates at ~60 Hz even on 120 Hz screens.
      if (!isMobile && lastTime && now - lastTime < 15) { wake(); return; }
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;
      if (shouldReduceMotion) p.scrollX = 0;
      if (!shouldReduceMotion && p.halfTrackWidth > 0) {
        p.scrollX = (p.scrollX + (p.isDragging ? 10 : 42) * dt) % p.halfTrackWidth;
      }
      const activePhysics = moving();
      if (activePhysics) {
        // Small substeps keep springs stable across dropped frames.
        const steps = Math.ceil(dt / (1 / 120));
        const h = dt / steps;
        for (let j = 0; j < steps; j++) {
          if (p.isDragging) p.pinX += (p.targetX - p.pinX) * Math.min(1, h * 22);
          p.velDy += ((p.isDragging ? p.targetDy - p.pinDy : -p.pinDy) *
            (p.isDragging ? 380 : 210) - p.velDy * (p.isDragging ? 24 : 12)) * h;
          p.pinDy += p.velDy * h;
          p.velPullX += ((p.isDragging ? p.targetPullX - p.pullX : -p.pullX) *
            (p.isDragging ? 240 : 120) - p.velPullX * (p.isDragging ? 22 : 16)) * h;
          p.pullX += p.velPullX * h;
        }
        p.wireRestDirty = true;
      } else if (p.pinDy || p.pullX || p.velDy || p.velPullX) {
        p.pinDy = p.pullX = p.velDy = p.velPullX = 0;
        p.wireRestDirty = true;
      }
      const tx = -p.scrollX + p.pullX;
      const trackTransform = `translate3d(${tx.toFixed(2)}px,0,0)`;
      if (trackTransform !== lastTrack) {
        track.style.transform = trackTransform;
        lastTrack = trackTransform;
      }
      if (p.wireRestDirty) {
        const d = isMobile && !activePhysics ? `M 0 ${WIRE_REST_Y} L ${p.stageWidth} ${WIRE_REST_Y}` : buildWireD(p.stageWidth, p.pinX, p.pinDy);
        if (d !== lastWire) {
          wirePathRef.current?.setAttribute("d", d);
          wireShadowPathRef.current?.setAttribute("d", d);
          lastWire = d;
        }
        p.wireRestDirty = false;
      }
      // On touch devices, idle motion changes only the track transform.
      // Restore cards once after interaction; no per-card work during idle drift.
      if (isMobile && !activePhysics && (mobileRest || Array.from(previous).every(i => Math.abs(p.angles[i] - LOOPED_SHOTS[i].baseAngle) < 0.2 && Math.abs(p.angVels[i]) < 0.3))) {
        if (!mobileRest) {
          for (let i = 0; i < LOOPED_SHOTS.length; i++) {
            const anchor = anchorRefs.current[i];
            const figure = figureRefs.current[i];
            if (anchor) anchor.style.transform = "";
            if (figure) figure.style.transform = `rotate(${LOOPED_SHOTS[i].baseAngle}deg)`;
            p.angles[i] = LOOPED_SHOTS[i].baseAngle;
            p.angVels[i] = 0;
          }
          previous.clear();
          anchorCache.clear();
          angleCache.clear();
          mobileRest = true;
        }
        if (!shouldReduceMotion) wake();
        else lastTime = 0;
        return;
      }
      mobileRest = false;
      const offset = 24 + p.itemWidth / 2 + tx;
      const buffer = p.itemWidth + 32;
      const first = Math.max(0, Math.ceil((-buffer - offset) / p.itemSpan));
      const last = Math.min(LOOPED_SHOTS.length - 1, Math.floor((p.stageWidth + buffer - offset) / p.itemSpan));
      const current = new Set<number>();
      let settling = false;
      for (let i = first; i <= last; i++) {
        current.add(i);
        const anchor = anchorRefs.current[i];
        const figure = figureRefs.current[i];
        if (!anchor || !figure) continue;
        const x = offset + i * p.itemSpan;
        const base = LOOPED_SHOTS[i].baseAngle;
        const norm = clamp(x / p.stageWidth, 0, 1);
        let y = isMobile ? 0 : 18 * norm * (1 - norm);
        let shift = 0;
        let target = base + (isMobile ? 0 : (18 / p.stageWidth) * (1 - 2 * norm) * 26);
        if (activePhysics && !shouldReduceMotion) {
          y = getStringDeflection(x, p.stageWidth, p.pinX, p.pinDy);
          const dist = x - p.pinX;
          const proximity = Math.exp(-(dist * dist) / (2 * 260 * 260));
          target = base + clamp(getStringSlope(x, p.stageWidth, p.pinX, p.pinDy) * 26, -14, 14)
            + clamp(-p.velPullX * 0.028 * (0.45 + 0.55 * proximity), -12, 12)
            + clamp(-p.velDy * 0.012 * Math.sign(dist || 1) * proximity, -8, 8);
          shift = p.pullX * 0.12 * proximity - Math.sin(p.pinDy / 220) * Math.sign(dist) * proximity * 6;
        }
        if (!previous.has(i) || shouldReduceMotion) {
          p.angles[i] = target;
          p.angVels[i] = 0;
        } else if (activePhysics || Math.abs(p.angles[i] - target) > 0.15 || Math.abs(p.angVels[i]) > 0.2) {
          const steps = Math.ceil(dt / (1 / 120));
          const h = dt / steps;
          for (let j = 0; j < steps; j++) {
            p.angVels[i] += ((target - p.angles[i]) * 78 - p.angVels[i] * 9) * h;
            p.angles[i] += p.angVels[i] * h;
          }
          settling = true;
        } else { p.angles[i] = target; p.angVels[i] = 0; }
        const a = `translate(${shift.toFixed(1)}px,${y.toFixed(1)}px)`;
        const f = `rotate(${p.angles[i].toFixed(1)}deg)`;
        if (anchorCache.get(i) !== a) { anchor.style.transform = a; anchorCache.set(i, a); }
        if (angleCache.get(i) !== f) { figure.style.transform = f; angleCache.set(i, f); }
      }
      previous = current;
      if (!shouldReduceMotion || moving() || settling) wake();
      else lastTime = 0;
    }
    wakeRef.current = wake;
    p.wireRestDirty = true;
    wake();
    return () => {
      cancelAnimationFrame(rafId);
      wakeRef.current = () => {};
      p.isDragging = p.pendingTouch = false;
      if (p.pointerId !== null && stage.hasPointerCapture(p.pointerId)) stage.releasePointerCapture(p.pointerId);
      p.pointerId = null;
      p.targetDy = p.targetPullX = 0;
      setIsGrabbing(false);
    };
  }, [isActive, shouldReduceMotion, isMobile]);

  const startGrab = (
    clientX: number,
    clientY: number,
    pointerId: number,
    captureTarget?: HTMLElement
  ) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const p = physicsRef.current;

    stageRectRef.current = rect;
    p.isDragging = true;
    p.pendingTouch = false;
    p.pointerId = pointerId;
    p.startX = clientX;
    p.startY = clientY;
    p.targetX = clamp(clientX - rect.left, 18, rect.width - 18);
    p.targetDy = clamp(clientY - rect.top - WIRE_REST_Y, MAX_PULL_UP, MAX_PULL_DOWN);
    p.targetPullX = 0;

    if (captureTarget) {
      try {
        captureTarget.setPointerCapture(pointerId);
      } catch {
        // Ignore if element cannot capture
      }
    }
    setIsGrabbing(true);
    wakeRef.current();
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const localY = e.clientY - rect.top;

    if (e.pointerType !== "touch" || localY >= 22 && localY <= 50) {
      startGrab(e.clientX, e.clientY, e.pointerId, stage);
    } else {
      const p = physicsRef.current;
      p.pendingTouch = true;
      p.pointerId = e.pointerId;
      p.startX = e.clientX;
      p.startY = e.clientY;
    }
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const p = physicsRef.current;

    if (p.pendingTouch && p.pointerId === e.pointerId) {
      const dx = Math.abs(e.clientX - p.startX);
      const dy = Math.abs(e.clientY - p.startY);
      if (dx > 8 && dx > dy * 1.1) {
        startGrab(e.clientX, e.clientY, e.pointerId, stage);
      } else if (dy > 10 && dy > dx) {
        p.pendingTouch = false;
        p.pointerId = null;
      }
      return;
    }

    if (!p.isDragging || p.pointerId !== e.pointerId) return;
    const rect = stageRectRef.current || stage.getBoundingClientRect();
    p.targetX = clamp(e.clientX - rect.left, 18, rect.width - 18);
    p.targetDy = clamp(e.clientY - rect.top - WIRE_REST_Y, MAX_PULL_UP, MAX_PULL_DOWN);
    p.targetPullX = clamp((e.clientX - p.startX) * 0.32, -96, 96);
  };

  const endGrab = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    p.pendingTouch = false;
    if (!p.isDragging || (p.pointerId !== null && p.pointerId !== e.pointerId)) {
      return;
    }
    p.isDragging = false;
    p.pointerId = null;
    p.targetDy = 0;
    p.targetPullX = 0;

    try {
      stageRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if not captured
    }
    setIsGrabbing(false);
    stageRectRef.current = null;
    wakeRef.current();
  };

  return (
    <section
      id="bored-hobby"
      className="py-14 md:py-20 bg-white border-t border-neutral-200/70 overflow-hidden"
    >
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 mb-8 md:mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.24em] text-blue-600 font-medium mb-3">
                When I&apos;m Bored
              </p>
            <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-neutral-900">
                Wandering off-screen with a{" "}
                <span className="font-serif italic font-normal text-neutral-500">
                  pocket lens.
                </span>
              </h2>
          </div>

          <div>
            <p className="max-w-md text-sm md:text-base text-neutral-600 leading-relaxed">
                No briefs, no pixels to align—just quiet moments I notice and collect
                along a little thread whenever I step away from the desk.
              </p>
            <p className="mt-2.5 text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-400">
                Grab &amp; pull the string anywhere
              </p>
          </div>
        </div>
      </div>

      {/* Interactive Physics Thread & Hanging Photo Prints */}
      <div>
        <div
          ref={stageRef}
          onPointerDown={handleStagePointerDown}
          onPointerMove={handleStagePointerMove}
          onPointerUp={endGrab}
          onPointerCancel={endGrab}
          onLostPointerCapture={endGrab}
          className={`relative w-full pb-2 select-none ${shouldReduceMotion ? "touch-auto" : "touch-pan-y"} ${
            isGrabbing ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {/* Dedicated touch-none hit zone along the string & paperclips for effortless mobile grabbing */}
          <div
            aria-hidden="true"
            className={`absolute left-0 right-0 top-[22px] h-7 z-30 ${shouldReduceMotion ? "pointer-events-none" : "touch-none"}`}
          />

          {/* Live Elastic String SVG */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 w-full h-44 z-10 overflow-visible"
          >
            {/* Subtle wall shadow cast by string */}
            <path
              ref={wireShadowPathRef}
              d={`M 0 ${WIRE_REST_Y} L 1200 ${WIRE_REST_Y}`}
              fill="none"
              stroke="rgba(17, 17, 17, 0.1)"
              strokeWidth="2.5"
              transform="translate(0, 3)"
            />
            {/* Primary taut metallic/twine thread */}
            <path
              ref={wirePathRef}
              d={`M 0 ${WIRE_REST_Y} L 1200 ${WIRE_REST_Y}`}
              fill="none"
              stroke="#737373"
              strokeWidth="1.65"
              strokeLinecap="round"
            />
          </svg>

          {/* Soft Edge Fades */}
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-30"
          />
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-30"
          />

          {/* Continuous Hanging Track */}
          <div className={shouldReduceMotion ? "overflow-x-auto" : "overflow-x-clip"}>
            <div
              ref={trackRef}
              className="flex w-max gap-8 md:gap-11 px-6 items-start"
              
            >
              {(shouldReduceMotion ? capturedShots : LOOPED_SHOTS).map((shot, idx) => (
                <PhotoPrint
                  key={`${shot.id}-${idx}`}
                  shot={shot}
                  index={idx}
                  setAnchorRef={setAnchorRef}
                  setFigureRef={setFigureRef}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
