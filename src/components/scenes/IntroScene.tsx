import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ChevronDown } from "lucide-react";
import { PORTFOLIO_DATA } from "../../data/portfolioData";
import { prefersReducedMotion } from "../../lib/utils";
import { IntroCanvas3D } from "./IntroCanvas3D";

const SCRAMBLE_CHARS = "01X#/_%$@*&<>=+";

interface IntroSceneProps {
  onScrollNext: () => void;
}

export function IntroScene({ onScrollNext }: IntroSceneProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  const targetTitle = PORTFOLIO_DATA.personal.brand; // "N4CK GL1CH"
  const [displayTitle, setDisplayTitle] = useState(targetTitle);
  const [isHovered, setIsHovered] = useState(false);
  const [rgbOffset, setRgbOffset] = useState({ x: 0, y: 0 });
  const decodeIntervalRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Push progress directly into ref for smooth WebGL camera dolly (zero React re-renders)
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    scrollProgressRef.current = latest;
  });

  // Scroll-driven exit choreography for title overlay
  const titleScale = useTransform(scrollYProgress, [0, 0.75], [1, 1.18]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.65, 0.92], [1, 0.85, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.85], [0, -64]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const runDecode = useCallback(() => {
    if (prefersReducedMotion()) {
      setDisplayTitle(targetTitle);
      return;
    }
    if (decodeIntervalRef.current) {
      window.clearInterval(decodeIntervalRef.current);
    }
    let iteration = 0;
    const totalLength = targetTitle.length;
    decodeIntervalRef.current = window.setInterval(() => {
      const next = targetTitle
        .split("")
        .map((char, idx) => {
          if (char === " ") return " ";
          if (idx < iteration) return targetTitle[idx];
          return SCRAMBLE_CHARS[
            Math.floor(Math.random() * SCRAMBLE_CHARS.length)
          ];
        })
        .join("");
      setDisplayTitle(next);
      iteration += 0.42;
      if (iteration >= totalLength) {
        setDisplayTitle(targetTitle);
        if (decodeIntervalRef.current) {
          window.clearInterval(decodeIntervalRef.current);
          decodeIntervalRef.current = null;
        }
      }
    }, 32);
  }, [targetTitle]);

  useEffect(() => {
    const startTimer = window.setTimeout(() => runDecode(), 120);
    return () => {
      window.clearTimeout(startTimer);
      if (decodeIntervalRef.current) {
        window.clearInterval(decodeIntervalRef.current);
      }
    };
  }, [runDecode]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (spotlightRef.current) {
      spotlightRef.current.style.setProperty("--mx", `${x}px`);
      spotlightRef.current.style.setProperty("--my", `${y}px`);
    }
    const nx = (x / rect.width - 0.5) * 2;
    const ny = (y / rect.height - 0.5) * 2;
    setRgbOffset({ x: nx * 5, y: ny * 2.5 });
  };

  return (
    <section
      ref={sectionRef}
      id="intro"
      aria-label="Scene 01 — Intro"
      onPointerMove={handlePointerMove}
      className="relative h-[135vh] w-full bg-[#070709]"
    >
      {/* Sticky full-screen 100vh cinema frame */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center">
        {/* Interactive cursor-reactive spotlight & grid mesh */}
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={
            {
              "--mx": "50%",
              "--my": "46%",
            } as React.CSSProperties
          }
        >
          {/* Base subtle grid */}
          <div className="absolute inset-0 cinema-grid opacity-30" />

          {/* Cursor-illuminated coral/cyan radial spotlight */}
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              background:
                "radial-gradient(620px circle at var(--mx) var(--my), rgba(255, 87, 51, 0.14), rgba(0, 240, 255, 0.08) 42%, transparent 72%)",
            }}
          />

          {/* Masked grid glow that activates under spotlight */}
          <div
            className="absolute inset-0 cinema-grid opacity-90"
            style={{
              maskImage:
                "radial-gradient(360px circle at var(--mx) var(--my), rgba(0,0,0,0.9), transparent 70%)",
              WebkitMaskImage:
                "radial-gradient(360px circle at var(--mx) var(--my), rgba(0,0,0,0.9), transparent 70%)",
            }}
          />

          {/* Ghost double-exposure portrait backdrop (inverted + screen blend dissolves white bg into obsidian) */}
          <div
            className="absolute inset-0 flex items-center justify-center overflow-hidden"
            style={{
              maskImage:
                "radial-gradient(ellipse 48% 64% at 50% 48%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.72) 48%, transparent 84%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 48% 64% at 50% 48%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.72) 48%, transparent 84%)",
            }}
          >
            <img
              src={PORTFOLIO_DATA.personal.portraitUrl}
              alt=""
              draggable={false}
              className="w-[540px] h-[540px] md:w-[720px] md:h-[720px] object-cover object-center opacity-[0.42] mix-blend-screen select-none"
              style={{
                filter: "grayscale(1) invert(1) contrast(1.42) brightness(1.05)",
              }}
            />
          </div>

          {/* Vignette for deep theater contrast */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_32%,rgba(7,7,9,0.82)_100%)]" />
        </div>

        {/* Fullscreen Interactive 3D WebGL Stage */}
        <IntroCanvas3D scrollProgressRef={scrollProgressRef} />

        {/* Subtle CRT scanline sheen */}
        <div
          aria-hidden="true"
          className="absolute inset-0 cinema-scanlines opacity-20 pointer-events-none"
        />

        {/* Centered Kinetic Title Overlay */}
        <motion.div
          style={{ scale: titleScale, opacity: titleOpacity, y: titleY }}
          className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6 pb-20 sm:pb-0 select-none will-change-transform max-w-full"
        >
          {/* Minimal scene kicker */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-3 mb-5 font-mono-tech text-[10px] md:text-xs tracking-[0.28em] uppercase text-[#00F0FF]"
          >
            <span className="h-px w-6 md:w-10 bg-[#00F0FF]/55" />
            <span>01 // INTRO</span>
            <span className="h-px w-6 md:w-10 bg-[#FF5733]/55" />
          </motion.div>

          {/* Main Glitch-Decode Movie Title with Chromatic Aberration (RGB Split) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => {
              setIsHovered(true);
              runDecode();
            }}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => runDecode()}
            data-cursor="DECODE"
            className="relative cursor-pointer"
          >
            <h1 className="glitch-title font-display font-extrabold tracking-[-0.045em] leading-[0.94] text-[clamp(2.35rem,11.8vw,9.6rem)] whitespace-nowrap text-[#F4F4F6] drop-shadow-[0_12px_40px_rgba(0,0,0,0.85)]">
              <span className="relative z-10">{displayTitle}</span>

              {/* Coral-Red Chromatic Split Layer */}
              <span
                aria-hidden="true"
                className="glitch-layer text-[#FF5733] transition-transform duration-150"
                style={{
                  transform: `translate3d(${isHovered ? -5.5 + rgbOffset.x * 0.6 : -1.5}px, ${isHovered ? -1.5 + rgbOffset.y * 0.4 : 0}px, 0)`,
                  opacity: isHovered ? 0.85 : 0.38,
                }}
              >
                {displayTitle}
              </span>

              {/* Electric Cyan Chromatic Split Layer */}
              <span
                aria-hidden="true"
                className="glitch-layer text-[#00F0FF] transition-transform duration-150"
                style={{
                  transform: `translate3d(${isHovered ? 5.5 - rgbOffset.x * 0.6 : 1.5}px, ${isHovered ? 1.5 - rgbOffset.y * 0.4 : 0}px, 0)`,
                  opacity: isHovered ? 0.85 : 0.38,
                }}
              >
                {displayTitle}
              </span>
            </h1>
          </motion.div>

          {/* Minimal One-Line Subtitle (No Bio Paragraphs) */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 sm:mt-6 md:mt-8 max-w-xs sm:max-w-3xl font-mono-tech text-[9.5px] sm:text-xs md:text-[13px] tracking-[0.14em] sm:tracking-[0.22em] md:tracking-[0.28em] text-[#F4F4F6]/80 uppercase leading-relaxed"
          >
            {PORTFOLIO_DATA.personal.subtitle}
          </motion.p>
        </motion.div>

        {/* Subtle Bottom Scroll Cue */}
        <motion.button
          type="button"
          style={{ opacity: cueOpacity }}
          onClick={onScrollNext}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="absolute bottom-11 sm:bottom-14 md:bottom-16 z-20 inline-flex flex-col items-center gap-1.5 font-mono-tech text-[9px] sm:text-[10px] tracking-[0.22em] uppercase text-[#8A8A98] hover:text-[#FF5733] transition-colors"
        >
          <span>Scroll to Play</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4 text-[#FF5733]" />
          </motion.span>
        </motion.button>
      </div>
    </section>
  );
}
