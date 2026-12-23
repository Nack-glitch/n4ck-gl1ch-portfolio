import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Radio } from "lucide-react";
import {
  PORTFOLIO_DATA,
  ProjectItem,
  isConfiguredUrl,
} from "../../data/portfolioData";
import { PrivateRepoButton } from "../projects/PrivateRepoButton";
import { ProjectFrameVisual } from "./ProjectFrameVisual";

interface BuildsSceneProps {
  onOpenCaseStudy: (project: ProjectItem) => void;
  onJumpToSignal: () => void;
  onNotify: (text: string, tone?: "success" | "info") => void;
}

interface FilmFrameCardProps {
  project: ProjectItem;
  onInspect: () => void;
  onNotify: (text: string, tone?: "success" | "info") => void;
  className?: string;
}

function FilmFrameCard({
  project,
  onInspect,
  onNotify,
  className = "",
}: FilmFrameCardProps) {
  const hasGithub = isConfiguredUrl(project.githubUrl);
  const hasLive = isConfiguredUrl(project.liveUrl);

  return (
    <article
      className={`group relative flex flex-col justify-between min-h-[340px] sm:min-h-[330px] lg:aspect-[21/9] lg:min-h-0 rounded-2xl overflow-hidden border border-[#F4F4F6]/12 bg-[#111116] shadow-[0_32px_90px_rgba(0,0,0,0.65)] transition-colors duration-300 hover:border-[#FF5733]/55 ${className}`}
    >
      {/* Background Visual with Ken Burns Slow-Zoom on Hover */}
      <div className="absolute inset-0 transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07] group-hover:-translate-x-1">
        <ProjectFrameVisual project={project} />
      </div>

      {/* Left-to-right cinema scrim for ultra-crisp display type */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#070709]/95 via-[#070709]/80 sm:via-[#070709]/72 to-[#070709]/45 sm:to-transparent pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#070709]/92 via-[#070709]/20 to-[#070709]/55 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 cinema-scanlines opacity-25 pointer-events-none"
      />

      {/* Minimal Cinema HUD Top Row (in document flow so it never overlaps title on mobile) */}
      <div className="relative z-10 px-5 pt-4 md:px-8 md:pt-6 flex items-center justify-between gap-3 font-mono-tech text-[9.5px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.2em] text-[#8A8A98]">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{
              backgroundColor: project.accentColor,
              boxShadow: `0 0 10px ${project.accentColor}`,
            }}
          />
          <span className="text-[#F4F4F6]/90 whitespace-nowrap">{project.reelCode}</span>
          <span className="text-[#F4F4F6]/20">·</span>
          <span>{project.year}</span>
        </div>
        <span className="uppercase whitespace-nowrap shrink-0">{project.status}</span>
      </div>

      {/* Bottom Content Block (Ultra-Minimal) */}
      <div className="relative z-10 mt-auto flex flex-col justify-end p-5 pt-10 sm:p-7 md:p-10 max-w-2xl">
        <div className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#00F0FF] mb-1.5 sm:mb-2">
          {project.category}
        </div>

        <h3 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-3xl sm:text-5xl lg:text-6xl text-[#F4F4F6]">
          {project.title}
        </h3>

        <p className="mt-2 sm:mt-2.5 md:mt-3 text-xs sm:text-sm md:text-[15px] text-[#F4F4F6]/78 max-w-md leading-relaxed">
          {project.logline}
        </p>

        {/* 2–3 Minimal Tech Stack Badges */}
        <div className="mt-3.5 sm:mt-4 md:mt-5 flex flex-wrap items-center gap-1.5 sm:gap-2">
          {project.badges.slice(0, 3).map((badge) => (
            <span
              key={badge}
              className="px-2 sm:px-2.5 py-1 rounded border border-[#F4F4F6]/14 bg-[#070709]/75 backdrop-blur-md font-mono-tech text-[9.5px] sm:text-[10px] tracking-[0.1em] sm:tracking-[0.12em] uppercase text-[#F4F4F6]/90"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Minimal Actions */}
        <div className="mt-4 sm:mt-5 md:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onInspect}
            data-cursor="INSPECT"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#FF5733] text-[#070709] font-mono-tech text-[11px] font-semibold tracking-[0.14em] uppercase hover:bg-[#ff6d4d] transition-colors shadow-[0_0_24px_rgba(255,87,51,0.3)]"
          >
            <span>Inspect Frame</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {hasLive && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live site`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#00F0FF]/50 bg-[#070709]/80 text-[#00F0FF] font-mono-tech text-[11px] font-medium tracking-[0.14em] uppercase hover:bg-[#00F0FF] hover:text-[#070709] transition-colors"
            >
              <span>Live</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          {project.repoPrivate ? (
            <PrivateRepoButton title={project.title} />
          ) : hasGithub ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} source on GitHub`}
              className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#F4F4F6]/16 bg-[#070709]/70 text-[#F4F4F6] hover:border-[#00F0FF] hover:text-[#00F0FF] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() =>
                onNotify(
                  `${project.title} GitHub URL is pending in src/data/portfolioData.ts.`,
                  "info"
                )
              }
              aria-label={`${project.title} repository link pending`}
              className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#F4F4F6]/10 bg-[#070709]/50 text-[#8A8A98] hover:text-[#F4F4F6] transition-colors"
            >
              <Github className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function NextReelSlate({
  onJumpToSignal,
  className = "",
}: {
  onJumpToSignal: () => void;
  className?: string;
}) {
  return (
    <article
      className={`group relative min-h-[250px] py-12 lg:py-0 lg:aspect-[21/9] lg:min-h-0 rounded-2xl overflow-hidden border border-dashed border-[#F4F4F6]/18 bg-[#0b0b10] flex items-center justify-center ${className}`}
    >
      <div aria-hidden="true" className="absolute inset-0 cinema-grid opacity-30" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.1)_0%,transparent_65%)]"
      />
      <div className="relative z-10 text-center px-6">
        <div className="inline-flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.24em] uppercase text-[#00F0FF] mb-3">
          <Radio className="w-3.5 h-3.5 animate-rec-dot" />
          <span>REEL 04 // OPEN SLOT</span>
        </div>
        <h3 className="font-display font-extrabold tracking-[-0.03em] text-3xl sm:text-4xl lg:text-5xl text-[#F4F4F6]">
          Next Build Starts Here.
        </h3>
        <button
          type="button"
          onClick={onJumpToSignal}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#00F0FF]/45 bg-[#00F0FF]/10 text-[#00F0FF] font-mono-tech text-[11px] tracking-[0.16em] uppercase hover:bg-[#00F0FF] hover:text-[#070709] transition-colors"
        >
          <span>Transmit Signal</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </article>
  );
}

export function BuildsScene({
  onOpenCaseStudy,
  onJumpToSignal,
  onNotify,
}: BuildsSceneProps) {
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackWrapperRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  // Pan horizontally across 4 widescreen cinema frames (3 flagship + 1 open slate)
  const x = useTransform(smoothProgress, [0, 1], ["0%", "-74%"]);
  const progressBar = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <section
      id="builds"
      aria-label="Scene 02 — Builds"
      className="relative bg-[#070709]"
    >
      {/* DESKTOP: Scroll-Pinned Horizontal 21:9 Filmstrip Track */}
      <div
        ref={trackWrapperRef}
        className="hidden lg:block relative h-[360vh] w-full"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center">
          {/* Scene Header Strip */}
          <div className="px-10 xl:px-14 mb-5 flex items-end justify-between">
            <div>
              <div className="font-mono-tech text-[11px] tracking-[0.26em] uppercase text-[#FF5733] mb-1.5">
                02 // BUILDS
              </div>
              <h2 className="font-display font-extrabold tracking-[-0.035em] text-3xl xl:text-4xl text-[#F4F4F6]">
                Selected Film Reel
              </h2>
            </div>

            <div className="flex items-center gap-4 font-mono-tech text-[10px] tracking-[0.2em] text-[#8A8A98]">
              <span>03 FLAGSHIP + 01 OPEN</span>
              <div className="w-28 h-[2px] bg-[#F4F4F6]/12 rounded-full overflow-hidden">
                <motion.div
                  style={{ scaleX: progressBar, transformOrigin: "left" }}
                  className="w-full h-full bg-[#FF5733] shadow-[0_0_10px_#FF5733]"
                />
              </div>
            </div>
          </div>

          {/* Filmstrip Top Sprocket Rail */}
          <div
            aria-hidden="true"
            className="h-4 w-full border-y border-[#F4F4F6]/[0.07] bg-[#0b0b10] film-sprockets mb-4"
          />

          {/* Horizontally Translating Widescreen Track */}
          <motion.div
            style={{ x }}
            className="flex items-center gap-8 pl-10 xl:pl-14 pr-[18vw] w-max will-change-transform"
          >
            {PORTFOLIO_DATA.projects.map((project) => (
              <FilmFrameCard
                key={project.id}
                project={project}
                onInspect={() => onOpenCaseStudy(project)}
                onNotify={onNotify}
                className="w-[74vw] xl:w-[70vw] max-w-[1160px] shrink-0"
              />
            ))}

            <NextReelSlate
              onJumpToSignal={onJumpToSignal}
              className="w-[62vw] xl:w-[58vw] max-w-[940px] shrink-0"
            />
          </motion.div>

          {/* Filmstrip Bottom Sprocket Rail */}
          <div
            aria-hidden="true"
            className="h-4 w-full border-y border-[#F4F4F6]/[0.07] bg-[#0b0b10] film-sprockets mt-4"
          />
        </div>
      </div>

      {/* MOBILE & TABLET: Clean Vertical Widescreen Stack */}
      <div className="lg:hidden px-4 sm:px-6 pt-24 pb-20 space-y-8">
        <div>
          <div className="font-mono-tech text-[10px] tracking-[0.26em] uppercase text-[#FF5733] mb-2">
            02 // BUILDS
          </div>
          <h2 className="font-display font-extrabold tracking-[-0.035em] text-3xl sm:text-4xl text-[#F4F4F6]">
            Selected Film Reel
          </h2>
        </div>

        <div className="space-y-6">
          {PORTFOLIO_DATA.projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <FilmFrameCard
                project={project}
                onInspect={() => onOpenCaseStudy(project)}
                onNotify={onNotify}
              />
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <NextReelSlate onJumpToSignal={onJumpToSignal} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
