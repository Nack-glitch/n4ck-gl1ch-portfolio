import { useEffect, useRef } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, X } from "lucide-react";
import { ProjectItem, isConfiguredUrl } from "../../data/portfolioData";
import { PrivateRepoButton } from "./PrivateRepoButton";
import { ProjectMockup } from "./ProjectMockups";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNotify: (text: string, tone?: "success" | "info") => void;
}

interface DrawerContentProps {
  project: ProjectItem;
  onClose: () => void;
  onNotify: (text: string, tone?: "success" | "info") => void;
}

function ProjectDrawerContent({ project, onClose, onNotify }: DrawerContentProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const progressTextRef = useRef<HTMLSpanElement>(null);
  const scrollHintRef = useRef<HTMLSpanElement>(null);

  const { scrollYProgress } = useScroll({
    container: scrollRef,
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const pct = Math.min(100, Math.max(0, Math.round(latest * 100)));
    if (progressTextRef.current) {
      progressTextRef.current.textContent = `${String(pct).padStart(3, "0")}%`;
    }
    if (scrollHintRef.current) {
      scrollHintRef.current.style.opacity = pct > 8 ? "0" : "1";
    }
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [project.id]);

  return (
    <motion.div
      ref={scrollRef}
      data-lenis-prevent
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-3xl h-full bg-[#070709] border-l border-[#F4F4F6]/12 overflow-y-auto overscroll-contain shadow-2xl scroll-smooth"
      style={{ WebkitOverflowScrolling: "touch" }}
    >
      {/* Sticky top bar inside drawer with live scroll progress bar */}
      <div className="sticky top-0 z-10 border-b border-[#F4F4F6]/10 bg-[#070709]/95 backdrop-blur-md">
        <div className="flex items-center justify-between gap-4 px-6 md:px-9 py-4">
          <div className="text-xs font-mono-tech text-[#8A8A98] truncate">
            {project.category} · {project.status}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span
              ref={scrollHintRef}
              className="hidden sm:inline-flex items-center gap-1 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#FF5733] transition-opacity duration-200"
            >
              <span>Scroll</span>
              <ArrowDown className="w-3 h-3 animate-bounce" />
            </span>
            <span
              ref={progressTextRef}
              className="font-mono-tech text-[10px] tracking-[0.16em] text-[#00F0FF] tabular-nums"
            >
              000%
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#F4F4F6]/15 bg-[#111116] text-[#F4F4F6] hover:border-[#FF5733] transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scroll-linked coral → cyan progress line */}
        <div className="h-[2px] w-full bg-[#F4F4F6]/[0.06] overflow-hidden">
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: "left" }}
            className="h-full w-full bg-gradient-to-r from-[#FF5733] to-[#00F0FF] shadow-[0_0_10px_rgba(255,87,51,0.75)]"
          />
        </div>
      </div>

      <div className="p-6 md:p-9 space-y-10 pb-16">
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#F5F5F5] mb-3">
            {project.title}
          </h2>
          <p className="text-base leading-relaxed text-[#a8a8a8]">
            {project.caseStudy.overview}
          </p>
          <div className="mt-4 text-xs font-mono-tech text-[#848484]">
            {project.tech.join(" · ")}
          </div>
        </div>

        <div className="min-h-[260px]">
          <ProjectMockup project={project} />
          <p className="text-[11px] font-mono-tech text-[#787878] mt-2">
            Representative interface concept illustrating planned workflows for this project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#222222]">
          <div>
            <h3 className="font-mono-tech text-xs text-[#FF5733] mb-2">
              Problem being solved
            </h3>
            <p className="text-sm leading-relaxed text-[#c4c4c4]">
              {project.caseStudy.problem}
            </p>
          </div>
          <div>
            <h3 className="font-mono-tech text-xs text-[#00F0FF] mb-2">
              Proposed solution
            </h3>
            <p className="text-sm leading-relaxed text-[#c4c4c4]">
              {project.caseStudy.solution}
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-[#222222]">
          <h3 className="font-display text-xl font-semibold text-[#F5F5F5] mb-4">
            System Architecture
          </h3>
          <div className="space-y-3">
            {project.caseStudy.architecture.map((line, i) => (
              <div
                key={line}
                className="flex items-baseline gap-3.5 text-sm text-[#c4c4c4] pb-3 border-b border-[#1c1c1c] last:border-b-0"
              >
                <span className="font-mono-tech text-xs text-[#F77041] shrink-0">
                  0{i + 1}
                </span>
                <span>{line}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-[#222222]">
          <h3 className="font-display text-xl font-semibold text-[#F5F5F5] mb-4">
            Technology Choices
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.caseStudy.techChoices.map((choice) => (
              <div
                key={choice.name}
                className="p-4 rounded-xl border border-[#222222] bg-[#121212]"
              >
                <div className="font-display font-semibold text-sm text-[#F5F5F5] mb-1">
                  {choice.name}
                </div>
                <p className="text-xs leading-relaxed text-[#929292]">
                  {choice.reason}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#222222]">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#F5F5F5] mb-3">
              Development Challenges
            </h3>
            <ul className="space-y-2 text-sm text-[#a8a8a8]">
              {project.caseStudy.challenges.map((ch) => (
                <li key={ch} className="leading-relaxed">
                  — {ch}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-[#F5F5F5] mb-3">
              Key Features
            </h3>
            <ul className="space-y-2 text-sm text-[#a8a8a8]">
              {project.caseStudy.keyFeatures.map((feat) => (
                <li key={feat} className="leading-relaxed">
                  — {feat}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Project Links */}
        <div className="pt-6 border-t border-[#222222] flex flex-wrap items-center gap-3 pb-6">
          {project.repoPrivate ? (
            <PrivateRepoButton title={project.title} size="full" />
          ) : isConfiguredUrl(project.githubUrl) ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#FF5733] text-[#070709] text-sm font-semibold hover:bg-[#ff6d4d] transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>View Source on GitHub</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() =>
                onNotify(
                  `${project.title} GitHub URL isn't configured yet in portfolioData.ts.`,
                  "info"
                )
              }
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#F4F4F6]/14 bg-[#111116] text-sm font-medium text-[#8A8A98] hover:text-[#F4F4F6]"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Link Pending</span>
            </button>
          )}

          {isConfiguredUrl(project.liveUrl) && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#F4F4F6]/14 bg-[#111116] text-sm font-medium text-[#F4F4F6] hover:border-[#00F0FF]"
            >
              <span>Open Live Demo</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectModal({ project, onClose, onNotify }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[85] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-[2px]"
          />

          <ProjectDrawerContent
            key={project.id}
            project={project}
            onClose={onClose}
            onNotify={onNotify}
          />
        </div>
      )}
    </AnimatePresence>
  );
}
