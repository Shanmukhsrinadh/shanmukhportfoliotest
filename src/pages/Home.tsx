import { lazy, Suspense, useEffect, useState } from "react";
import { useIsTransitionReady } from "@/lib/routeTransition";
import CursorFollower from "@/components/layout/CursorFollower";
import Navbar from "@/components/layout/Navbar";
import WelcomeIntro from "@/components/layout/WelcomeIntro";
import Hero from "@/components/sections/Hero";
import ShortBio from "@/components/sections/ShortBio";
import Projects from "@/components/sections/Projects";
import HobbyThread from "@/components/sections/HobbyThread";
import Footer from "@/components/sections/Footer";

const Chatbot = lazy(() => import("@/components/layout/Chatbot"));

// Plays once per initial page load/refresh, never replays on client route switches
let hasPlayedInitialIntro = false;

export default function Home() {
  const [showIntro, setShowIntro] = useState(() => !hasPlayedInitialIntro);
  const [mountChatbot, setMountChatbot] = useState(false);
  const isTransitionReady = useIsTransitionReady();
  const contentReady = !showIntro && isTransitionReady;

  // Defer Chatbot chunk load until page intro finishes or browser is idle
  useEffect(() => {
    if (showIntro) return;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => setMountChatbot(true), {
        timeout: 1200,
      });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setMountChatbot(true), 400);
    return () => window.clearTimeout(timer);
  }, [showIntro]);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
      {showIntro && (
        <WelcomeIntro
          onComplete={() => {
            hasPlayedInitialIntro = true;
            setShowIntro(false);
          }}
        />
      )}
      <CursorFollower />
      <Navbar ready={contentReady} />
      {mountChatbot && (
        <Suspense fallback={null}>
          <Chatbot />
        </Suspense>
      )}

      <main>
        <Hero ready={contentReady} />
        <ShortBio />
        <Projects />
        <HobbyThread />
      </main>
      <Footer id="contact" />
    </div>
  );
}
