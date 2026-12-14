import { useState, useEffect } from "react";
import { useCommittedLocation } from "@/lib/routeTransition";

export default function ViewportVeil() {
  const location = useCommittedLocation();
  const isAboutPage = location === "/about";
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    let rafPending = 0;

    const checkScroll = () => {
      rafPending = 0;
      const remaining =
        document.documentElement.scrollHeight -
        window.innerHeight -
        window.scrollY;
      setAtBottom(remaining <= 36);
    };

    const scheduleCheck = () => {
      if (rafPending) return;
      rafPending = window.requestAnimationFrame(checkScroll);
    };

    checkScroll();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });
    return () => {
      if (rafPending) window.cancelAnimationFrame(rafPending);
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
    };
  }, [location]);

  return (
    <>
      {/* Top Progressive Smoked-Glass Veil (optimized to 2 desktop blur passes, lightweight scrim on mobile) */}
      {!isAboutPage && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 right-0 h-12 sm:h-14 z-[35]"
        >
          <div className="veil-top-step-1 md:hidden absolute inset-0 backdrop-blur-[2px]" />
          <div className="hidden md:block veil-top-step-1 absolute inset-0 backdrop-blur-[1.5px] backdrop-saturate-[1.05]" />
          <div className="hidden md:block veil-top-step-3 absolute inset-0 backdrop-blur-[4.5px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/[0.03] via-neutral-900/[0.01] to-transparent" />
        </div>
      )}

      {/* Bottom Progressive Smoked-Glass Veil */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed bottom-0 left-0 right-0 h-10 sm:h-12 z-[35] transition-opacity duration-300 ${
          atBottom ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="veil-bottom-step-1 md:hidden absolute inset-0 backdrop-blur-[2px]" />
        <div className="hidden md:block veil-bottom-step-1 absolute inset-0 backdrop-blur-[1.5px] backdrop-saturate-[1.05]" />
        <div className="hidden md:block veil-bottom-step-3 absolute inset-0 backdrop-blur-[4.5px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/[0.03] via-neutral-900/[0.01] to-transparent" />
      </div>
    </>
  );
}
