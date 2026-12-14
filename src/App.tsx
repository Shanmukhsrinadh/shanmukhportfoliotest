import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import { Toaster } from "@/components/ui/toaster";
import ViewportVeil from "@/components/layout/ViewportVeil";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import { APPLE_EASE } from "@/components/ui/LuxuryReveal";
import { RouteTransitionContext } from "@/lib/routeTransition";
import { smoothScrollTo } from "@/lib/smoothScroll";
import Home from "@/pages/Home";

const AboutPage = lazy(() => import("@/pages/AboutPage"));
const NotFound = lazy(() => import("@/pages/not-found"));

const routerBase = import.meta.env.BASE_URL.replace(/\/$/, "");

type TransitionPhase = "idle" | "covering" | "settling" | "revealing";

function AnimatedRoutes() {
  const [location] = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const [committedLocation, setCommittedLocation] = useState(location);
  const [phase, setPhase] = useState<TransitionPhase>("idle");

  const phaseRef = useRef<TransitionPhase>(phase);
  phaseRef.current = phase;
  const targetLocationRef = useRef(location);

  // Trigger white-canvas dissolve only when navigating between routes
  useEffect(() => {
    targetLocationRef.current = location;

    if (location !== committedLocation) {
      if (phaseRef.current === "idle" || phaseRef.current === "revealing") {
        setPhase("covering");
      }
    } else if (phaseRef.current === "covering") {
      setPhase("revealing");
    }
  }, [location, committedLocation]);

  // While covered by the opaque white canvas, swap routes and settle scroll at top cleanly
  useEffect(() => {
    if (phase !== "settling") return;

    smoothScrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    setCommittedLocation(targetLocationRef.current);

    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      smoothScrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
      raf2 = window.requestAnimationFrame(() => {
        smoothScrollTo(0, { immediate: true, force: true });
        window.scrollTo(0, 0);
        setPhase("revealing");
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [phase]);

  const isTransitionReady = phase === "idle" || phase === "revealing";
  const isCovered = phase === "covering" || phase === "settling";

  return (
    <RouteTransitionContext.Provider
      value={{ committedLocation, isTransitionReady }}
    >
      <div className="min-h-screen bg-white">
        <ViewportVeil />

        <Suspense fallback={<div className="min-h-screen bg-white" />}>
          <Switch location={committedLocation}>
            <Route path="/" component={Home} />
            <Route path="/about" component={AboutPage} />
            <Route component={NotFound} />
          </Switch>
        </Suspense>

        {phase !== "idle" && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: isCovered ? 1 : 0 }}
            transition={{
              duration: isCovered
                ? shouldReduceMotion
                  ? 0.12
                  : 0.22
                : shouldReduceMotion
                  ? 0.16
                  : 0.36,
              ease: APPLE_EASE,
            }}
            onAnimationComplete={() => {
              if (phaseRef.current === "covering") {
                setPhase("settling");
              } else if (phaseRef.current === "revealing") {
                setPhase("idle");
              }
            }}
            className={`fixed inset-0 z-[75] bg-white ${
              isCovered ? "pointer-events-auto" : "pointer-events-none"
            }`}
          />
        )}
      </div>
    </RouteTransitionContext.Provider>
  );
}

function Router() {
  return (
    <WouterRouter base={routerBase}>
      <AnimatedRoutes />
    </WouterRouter>
  );
}

function App() {
  return (
    <>
      <SmoothScrollProvider />
      <Toaster />
      <Router />
    </>
  );
}

export default App;
