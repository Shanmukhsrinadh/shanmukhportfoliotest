import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export default function CursorFollower() {
  const [isTouchDevice, setIsTouchDevice] = useState(true);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const isHoverSupported = window.matchMedia("(hover: hover)").matches;
    const hasTouchOnly =
      window.matchMedia("(hover: none)").matches ||
      window.matchMedia("(pointer: coarse)").matches ||
      navigator.maxTouchPoints > 0;

    if (!isHoverSupported || hasTouchOnly) {
      setIsTouchDevice(true);
      return;
    }

    setIsTouchDevice(false);

    const moveCursor = (e: MouseEvent) => {
      if (document.hidden) return;
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const hideCursor = () => {
      cursorX.set(-100);
      cursorY.set(-100);
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });
    document.addEventListener("mouseleave", hideCursor);
    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", hideCursor);
    };
  }, [cursorX, cursorY]);

  if (isTouchDevice) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 top-0 w-8 h-8 rounded-full border border-neutral-900/35 bg-neutral-900/[0.04] pointer-events-none z-100"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        translateX: "-50%",
        translateY: "-50%",
      }}
    />
  );
}
