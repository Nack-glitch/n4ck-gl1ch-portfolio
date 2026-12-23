import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Github, Lock } from "lucide-react";

interface PrivateRepoButtonProps {
  title: string;
  size?: "icon" | "full";
}

export function PrivateRepoButton({
  title,
  size = "icon",
}: PrivateRepoButtonProps) {
  const [revealed, setRevealed] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    setRevealed(true);
    timerRef.current = window.setTimeout(() => {
      setRevealed(false);
      timerRef.current = null;
    }, 2500);
  };

  if (size === "full") {
    return (
      <motion.button
        type="button"
        layout
        onClick={handleClick}
        aria-label={
          revealed
            ? `${title} repository is private`
            : `Check ${title} repository visibility`
        }
        aria-pressed={revealed}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border font-mono-tech text-xs font-semibold tracking-[0.14em] uppercase overflow-hidden whitespace-nowrap transition-colors duration-200 ${
          revealed
            ? "border-[#ff5500]/75 bg-[#ff5500]/12 text-[#ff5500] shadow-[0_0_24px_rgba(255,85,0,0.22)]"
            : "border-[#F4F4F6]/16 bg-[#111116] text-[#F4F4F6] hover:border-[#ff5500]/60 hover:text-[#ff5500]"
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {revealed ? (
            <motion.span
              key="private"
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2"
            >
              <Lock className="w-4 h-4 shrink-0" />
              <span>PRIVATE</span>
            </motion.span>
          ) : (
            <motion.span
              key="github"
              initial={{ opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2"
            >
              <Github className="w-4 h-4 shrink-0" />
              <span>Repository</span>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    );
  }

  return (
    <motion.button
      type="button"
      layout
      onClick={handleClick}
      aria-label={
        revealed
          ? `${title} repository is private`
          : `Check ${title} repository visibility`
      }
      aria-pressed={revealed}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className={`inline-flex items-center justify-center h-9 rounded-md border font-mono-tech text-[11px] font-semibold tracking-[0.14em] uppercase overflow-hidden whitespace-nowrap transition-colors duration-200 ${
        revealed
          ? "px-3.5 gap-1.5 border-[#ff5500]/75 bg-[#ff5500]/12 text-[#ff5500] shadow-[0_0_20px_rgba(255,85,0,0.2)]"
          : "w-9 border-[#F4F4F6]/16 bg-[#070709]/70 text-[#F4F4F6] hover:border-[#ff5500]/60 hover:text-[#ff5500]"
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {revealed ? (
          <motion.span
            key="private"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 6 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-1.5"
          >
            <Lock className="w-3.5 h-3.5 shrink-0" />
            <span>PRIVATE</span>
          </motion.span>
        ) : (
          <motion.span
            key="github"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center justify-center"
          >
            <Github className="w-4 h-4" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
