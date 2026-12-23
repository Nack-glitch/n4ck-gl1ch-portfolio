import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { ListMusic, Menu, Pause, Play, X } from "lucide-react";
import { PORTFOLIO_DATA, SceneId } from "../../data/portfolioData";
import { backgroundAudio, MUSIC_TRACKS, tactileAudio } from "../../lib/sound";
import { cn } from "../../lib/utils";

interface CinemaChromeProps {
  activeScene: SceneId;
  onJumpToScene: (sceneId: SceneId) => void;
}

function formatTimecode(progress: number): string {
  const fps = PORTFOLIO_DATA.cinemaHud.frameRate;
  const totalFrames = PORTFOLIO_DATA.cinemaHud.filmLengthSeconds * fps;
  const currentFrame = Math.max(
    0,
    Math.min(totalFrames - 1, Math.round(progress * (totalFrames - 1)))
  );
  const ff = currentFrame % fps;
  const totalSeconds = Math.floor(currentFrame / fps);
  const ss = totalSeconds % 60;
  const mm = Math.floor(totalSeconds / 60) % 60;
  const hh = Math.floor(totalSeconds / 3600);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
}

export function CinemaChrome({
  activeScene,
  onJumpToScene,
}: CinemaChromeProps) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.0005,
  });

  const timecodeRef = useRef<HTMLSpanElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [playlistOpen, setPlaylistOpen] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState(0);

  // Update SMPTE timecode directly on DOM node for zero-jank 60fps updates
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (timecodeRef.current) {
      timecodeRef.current.textContent = formatTimecode(latest);
    }
    if (percentRef.current) {
      percentRef.current.textContent = `${String(Math.round(latest * 100)).padStart(3, "0")}%`;
    }
  });

  useEffect(() => {
    if (timecodeRef.current) {
      timecodeRef.current.textContent = formatTimecode(smoothProgress.get());
    }
  }, [smoothProgress]);

  const activeMeta =
    PORTFOLIO_DATA.scenes.find((s) => s.id === activeScene) ??
    PORTFOLIO_DATA.scenes[0];

  const handleSelect = (id: SceneId) => {
    tactileAudio.playClick();
    setMobileMenuOpen(false);
    onJumpToScene(id);
  };

  const handleMusicToggle = async () => {
    tactileAudio.playClick();
    const playing = await backgroundAudio.toggle();
    setMusicPlaying(playing);
  };

  const handleTrackSelect = async (index: number) => {
    tactileAudio.playClick();
    setSelectedTrack(index);
    setPlaylistOpen(false);
    setMusicPlaying(await backgroundAudio.playTrack(index));
  };

  return (
    <>
      {/* Film-grain texture overlay (opacity: 0.04) */}
      <div aria-hidden="true" className="film-grain" />

      {/* TOP LETTERBOX BAR + MINIMAL 4-LINK NAVBAR */}
      <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
        <div className="h-12 md:h-14 bg-gradient-to-b from-[#040406] via-[#040406]/92 to-[#040406]/60 backdrop-blur-md border-b border-[#F4F4F6]/[0.07] px-4 md:px-8 flex items-center justify-between pointer-events-auto">
          {/* Brand Monogram */}
          <button
            type="button"
            onClick={() => handleSelect("intro")}
            data-cursor="HOME"
            className="inline-flex items-center gap-2.5 text-[#F4F4F6] group whitespace-nowrap shrink-0"
          >
            <span className="relative flex items-center justify-center w-6 h-6 rounded border border-[#F4F4F6]/20 group-hover:border-[#FF5733] transition-colors">
              <span className="font-mono-tech text-[10px] font-bold text-[#F4F4F6]">
                N
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 bg-[#FF5733] shadow-[0_0_8px_#FF5733]" />
            </span>
            <span className="font-display font-extrabold tracking-[-0.02em] text-xs md:text-[13px]">
              {PORTFOLIO_DATA.personal.brand}
            </span>
          </button>

          {/* ONLY 4 Navigation Links */}
          <nav
            aria-label="Scene navigation"
            className="hidden md:flex items-center gap-1 lg:gap-2"
          >
            {PORTFOLIO_DATA.scenes.map((scene) => {
              const isActive = activeScene === scene.id;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => handleSelect(scene.id)}
                  onMouseEnter={() => tactileAudio.playHover()}
                  aria-current={isActive ? "location" : undefined}
                  aria-label={`${scene.navLabel} (${scene.legacyLabel})`}
                  className={cn(
                    "relative px-3.5 py-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0",
                    isActive
                      ? "text-[#F4F4F6]"
                      : "text-[#8A8A98] hover:text-[#F4F4F6]"
                  )}
                >
                  {scene.navLabel}
                  {isActive && (
                    <motion.span
                      layoutId="cinema-active-bar"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-x-3 -bottom-[1px] h-[2px] bg-[#FF5733] shadow-[0_0_12px_rgba(255,87,51,0.95),0_0_24px_rgba(255,87,51,0.5)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Frame Info / Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden lg:inline-flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.18em] text-[#8A8A98]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5733] animate-rec-dot shadow-[0_0_8px_#FF5733]" />
              <span>REC</span>
            </span>

            <div className="relative flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleMusicToggle}
                aria-label={
                  musicPlaying
                    ? `Pause ${MUSIC_TRACKS[selectedTrack].title}`
                    : `Play ${MUSIC_TRACKS[selectedTrack].title}`
                }
                aria-pressed={musicPlaying}
                title={musicPlaying ? "Pause music" : "Play music"}
                className="inline-flex items-center justify-center w-8 h-8 rounded border border-[#F4F4F6]/15 bg-[#111116]/90 text-[#F4F4F6] transition-colors hover:border-[#FF5733]/70 hover:text-[#FF5733]"
              >
                {musicPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setPlaylistOpen((open) => !open)}
                aria-label="Open music playlist"
                aria-expanded={playlistOpen}
                aria-controls="music-playlist"
                title="Music playlist"
                className="inline-flex items-center justify-center w-8 h-8 rounded border border-[#F4F4F6]/15 bg-[#111116]/90 text-[#F4F4F6] transition-colors hover:border-[#FF5733]/70 hover:text-[#FF5733]"
              >
                <ListMusic className="w-4 h-4" />
              </button>

              {playlistOpen && (
                <div
                  id="music-playlist"
                  role="region"
                  aria-label="Music playlist"
                  className="absolute right-0 top-full mt-2 w-64 rounded border border-[#F4F4F6]/15 bg-[#070709]/95 p-2 shadow-xl backdrop-blur-xl"
                >
                  <p className="px-2 py-1.5 font-mono-tech text-[9px] uppercase tracking-[0.18em] text-[#8A8A98]">
                    Now playing · Playlist
                  </p>
                  {MUSIC_TRACKS.map((track, index) => (
                    <button
                      key={track.src}
                      type="button"
                      onClick={() => void handleTrackSelect(index)}
                      aria-pressed={selectedTrack === index}
                      className={cn(
                        "flex w-full items-center justify-between gap-3 rounded px-2 py-2 text-left transition-colors",
                        selectedTrack === index
                          ? "bg-[#111116] text-[#FF5733]"
                          : "text-[#F4F4F6] hover:bg-[#111116]"
                      )}
                    >
                      <span className="min-w-0">
                        <span className="block truncate font-mono-tech text-[11px] uppercase tracking-[0.1em]">
                          {track.title}
                        </span>
                        <span className="block truncate text-[10px] text-[#8A8A98]">
                          {track.artist}
                        </span>
                      </span>
                      {selectedTrack === index && musicPlaying && (
                        <span className="shrink-0 font-mono-tech text-[9px] tracking-[0.12em]">
                          PLAYING
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded border border-[#F4F4F6]/15 bg-[#111116]/90 text-[#F4F4F6]"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Mobile scene navigation"
              className="md:hidden pointer-events-auto bg-[#070709]/96 backdrop-blur-xl border-b border-[#F4F4F6]/10 px-4 py-3 flex flex-col gap-1"
            >
              {PORTFOLIO_DATA.scenes.map((scene) => {
                const isActive = activeScene === scene.id;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => handleSelect(scene.id)}
                    className={cn(
                      "flex items-center justify-between px-3 py-2.5 rounded text-left font-mono-tech text-xs uppercase tracking-[0.14em] transition-colors",
                      isActive
                        ? "bg-[#111116] text-[#FF5733] border-l-2 border-[#FF5733]"
                        : "text-[#F4F4F6]/80 hover:bg-[#111116]"
                    )}
                  >
                    <span>{scene.navLabel}</span>
                    <span className="text-[10px] text-[#8A8A98]">
                      {scene.legacyLabel}
                    </span>
                  </button>
                );
              })}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* BOTTOM LETTERBOX BAR + LIVE SCROLL-LINKED TIMECODE */}
      <div
        aria-hidden="true"
        className="fixed bottom-0 inset-x-0 z-50 h-8 md:h-9 bg-gradient-to-t from-[#040406] via-[#040406]/92 to-[#040406]/55 backdrop-blur-sm border-t border-[#F4F4F6]/[0.07] px-4 md:px-8 flex items-center justify-between pointer-events-none select-none"
      >
        <div className="flex items-center gap-2 font-mono-tech text-[9.5px] sm:text-[10px] tracking-[0.14em] sm:tracking-[0.18em] text-[#8A8A98] min-w-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5733] animate-rec-dot shrink-0" />
          <span className="text-[#F4F4F6]/90 truncate">{activeMeta.sceneTag}</span>
        </div>

        <div className="hidden sm:flex items-center gap-3 font-mono-tech text-[10px] tracking-[0.2em] text-[#8A8A98]/80">
          <span>{PORTFOLIO_DATA.cinemaHud.aspectLabel}</span>
          <span className="text-[#F4F4F6]/20">|</span>
          <span>{PORTFOLIO_DATA.cinemaHud.frameRate} FPS</span>
          <span className="text-[#F4F4F6]/20 hidden md:inline">|</span>
          <span className="hidden md:inline">
            {PORTFOLIO_DATA.personal.location.toUpperCase()}
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono-tech text-[10px] md:text-[11px] tracking-[0.16em]">
          <span ref={percentRef} className="hidden sm:inline text-[#00F0FF]/80">
            000%
          </span>
          <span
            ref={timecodeRef}
            className="text-[#F4F4F6] tabular-nums font-medium"
          >
            00:00:00:00
          </span>
        </div>
      </div>

      {/* RIGHT-EDGE VERTICAL SCROLL-PROGRESS TIMELINE */}
      <aside
        aria-label="Film timeline scrubber"
        className="fixed right-2.5 md:right-4 top-1/2 -translate-y-1/2 z-50 hidden sm:flex flex-col items-center gap-3"
      >
        <div className="relative w-[2px] h-44 md:h-56 bg-[#F4F4F6]/12 rounded-full overflow-hidden">
          <motion.div
            style={{ scaleY: smoothProgress, transformOrigin: "top" }}
            className="w-full h-full bg-gradient-to-b from-[#FF5733] via-[#FF5733] to-[#00F0FF] shadow-[0_0_10px_rgba(255,87,51,0.8)]"
          />
        </div>

        <div className="flex flex-col items-center gap-2 mt-1">
          {PORTFOLIO_DATA.scenes.map((scene) => {
            const isActive = activeScene === scene.id;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => handleSelect(scene.id)}
                title={`${scene.navLabel} — ${scene.legacyLabel}`}
                aria-label={`Jump to ${scene.navLabel}`}
                className="group relative flex items-center justify-center w-5 h-5"
              >
                <span
                  className={cn(
                    "font-mono-tech text-[9px] transition-all duration-200",
                    isActive
                      ? "text-[#FF5733] font-semibold scale-110"
                      : "text-[#8A8A98]/60 group-hover:text-[#F4F4F6]"
                  )}
                >
                  {scene.index}
                </span>
                <span
                  className={cn(
                    "pointer-events-none absolute right-6 px-2 py-0.5 rounded bg-[#111116]/95 border border-[#F4F4F6]/10 font-mono-tech text-[9px] tracking-[0.14em] uppercase text-[#F4F4F6] opacity-0 -translate-x-1 transition-all duration-200 whitespace-nowrap group-hover:opacity-100 group-hover:translate-x-0"
                  )}
                >
                  {scene.navLabel}
                </span>
              </button>
            );
          })}
        </div>
      </aside>
    </>
  );
}
