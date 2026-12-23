import { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import {
  PORTFOLIO_DATA,
  ProjectItem,
  SceneId,
  isConfiguredEmail,
} from "./data/portfolioData";
import { tactileAudio } from "./lib/sound";
import { prefersReducedMotion } from "./lib/utils";
import { CinemaChrome } from "./components/cinema/CinemaChrome";
import { IntroScene } from "./components/scenes/IntroScene";
import { BuildsScene } from "./components/scenes/BuildsScene";
import { SecurityScene } from "./components/scenes/SecurityScene";
import { SignalScene } from "./components/scenes/SignalScene";
import { ProjectModal } from "./components/projects/ProjectModal";
import { CustomCursor } from "./components/ui/CustomCursor";
import { Toast, ToastMessage } from "./components/ui/Toast";

export default function App() {
  const [activeScene, setActiveScene] = useState<SceneId>("intro");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const notify = useCallback(
    (text: string, tone: "success" | "info" = "success") => {
      setToast({ id: Date.now(), text, tone });
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 3400);
    },
    []
  );

  // Pause background Lenis smooth scroll while the Inspect Frame modal drawer is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (activeProject) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [activeProject]);

  // Clean up toast timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Initialize smooth inertial Lenis scrolling (disabled under reduced motion)
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll-spy: detect active scene accurately for tall scroll-pinned sections
  useEffect(() => {
    const ids: SceneId[] = PORTFOLIO_DATA.scenes.map((s) => s.id);

    const updateActive = () => {
      const markerY = window.scrollY + window.innerHeight * 0.42;
      let current: SceneId = "intro";

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        if (markerY >= top) {
          current = id;
        }
      }
      setActiveScene((prev) => (prev === current ? prev : current));
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  const handleJumpToScene = useCallback((sceneId: SceneId) => {
    const el = document.getElementById(sceneId);
    if (!el) return;
    setActiveScene(sceneId);

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.15 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const email = PORTFOLIO_DATA.personal.email;
    if (!isConfiguredEmail(email)) {
      notify(
        "Email placeholder detected — update personal.email in src/data/portfolioData.ts.",
        "info"
      );
      return;
    }
    try {
      await navigator.clipboard.writeText(email);
      notify(`Copied ${email} to clipboard.`);
    } catch {
      notify(`Email: ${email}`, "info");
    }
  }, [notify]);

  const handleOpenCaseStudy = useCallback((project: ProjectItem) => {
    tactileAudio.playOpen();
    setActiveProject(project);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#070709] text-[#F4F4F6] overflow-x-clip">
        {/* Global Cinema Chrome: 4-link navbar, letterbox bars, live timecode, grain & timeline */}
        <CinemaChrome
          activeScene={activeScene}
          onJumpToScene={handleJumpToScene}
        />

        {/* Custom desktop physics cursor */}
        <CustomCursor />

        {/* 4 Full-Screen Cinematic Scrollytelling Scenes */}
        <main className="relative z-10 w-full">
          {/* Scene 01 // INTRO — 3D WebGL stage + glitch-decode title */}
          <IntroScene onScrollNext={() => handleJumpToScene("builds")} />

          {/* Scene 02 // BUILDS — Scroll-pinned 21:9 horizontal filmstrip reel */}
          <BuildsScene
            onOpenCaseStudy={handleOpenCaseStudy}
            onJumpToSignal={() => handleJumpToScene("signal")}
            onNotify={notify}
          />

          {/* Scene 03 // SECURITY — Z-axis depth zoom & radar lab */}
          <SecurityScene />

          {/* Scene 04 // SIGNAL — High-contrast end credits & terminal contact */}
          <SignalScene
            onCopyEmail={handleCopyEmail}
            onReplayIntro={() => handleJumpToScene("intro")}
            onNotify={notify}
          />
        </main>

        {/* Slide-over Case Study Drawer (triggered from Scene 02 frames) */}
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onNotify={notify}
        />

        {/* Toast Notifications */}
        <Toast toast={toast} />
      </div>
    </MotionConfig>
  );
}
