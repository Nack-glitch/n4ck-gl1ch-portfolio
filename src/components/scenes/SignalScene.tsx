import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Terminal,
} from "lucide-react";
import {
  PORTFOLIO_DATA,
  isConfiguredEmail,
  isConfiguredUrl,
} from "../../data/portfolioData";

interface SignalSceneProps {
  onCopyEmail: () => void;
  onReplayIntro: () => void;
  onNotify: (text: string, tone?: "success" | "info") => void;
}

type TerminalMode = "email" | "status" | "base";

export function SignalScene({
  onCopyEmail,
  onReplayIntro,
  onNotify,
}: SignalSceneProps) {
  const [mode, setMode] = useState<TerminalMode>("email");
  const [copiedFlash, setCopiedFlash] = useState(false);

  const emailConfigured = isConfiguredEmail(PORTFOLIO_DATA.personal.email);

  const handleTriggerCopy = () => {
    onCopyEmail();
    if (emailConfigured) {
      setCopiedFlash(true);
      window.setTimeout(() => setCopiedFlash(false), 1800);
    }
  };

  const terminalOutput: Record<TerminalMode, { cmd: string; lines: string[] }> = {
    email: {
      cmd: "transmit --email",
      lines: [
        emailConfigured
          ? `target   :: ${PORTFOLIO_DATA.personal.email}`
          : "target   :: [YOUR_EMAIL]  // update src/data/portfolioData.ts",
        "channel  :: direct encrypted human response",
      ],
    },
    status: {
      cmd: "whoami --status",
      lines: [
        `operator :: ${PORTFOLIO_DATA.personal.name} (${PORTFOLIO_DATA.personal.brand})`,
        `track    :: ${PORTFOLIO_DATA.personal.education}`,
        "status   :: building.learning.creating()",
      ],
    },
    base: {
      cmd: "locate --origin",
      lines: [
        `region   :: ${PORTFOLIO_DATA.personal.region}, ${PORTFOLIO_DATA.personal.location}`,
        `coords   :: ${PORTFOLIO_DATA.personal.coordinates}`,
        `tz       :: ${PORTFOLIO_DATA.personal.timezone}`,
      ],
    },
  };

  const currentOutput = terminalOutput[mode];

  return (
    <section
      id="signal"
      aria-label="Scene 04 — Signal & End Credits"
      className="relative min-h-screen w-full bg-[#070709] overflow-hidden flex flex-col justify-between pt-20 sm:pt-24 pb-16 sm:pb-20 px-4 sm:px-8"
    >
      {/* Stark Overhead Cinema Spotlight Cone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[680px] opacity-80"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(244,244,246,0.14) 0%, rgba(255,87,51,0.08) 28%, rgba(0,240,255,0.03) 48%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 cinema-scanlines opacity-20"
      />

      {/* Main High-Contrast Spotlight Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-3xl mx-auto w-full">
        {/* Director's End-Credits Portrait Medallion */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-6"
        >
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full p-[2px] bg-gradient-to-tr from-[#FF5733] via-[#F4F4F6]/40 to-[#00F0FF] shadow-[0_0_40px_rgba(255,87,51,0.25),0_0_60px_rgba(0,240,255,0.12)]">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-[#070709]">
              <img
                src={PORTFOLIO_DATA.personal.portraitUrl}
                alt={`${PORTFOLIO_DATA.personal.name} (${PORTFOLIO_DATA.personal.brand})`}
                className="w-full h-full object-cover object-center grayscale contrast-[1.1] brightness-[0.95]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 cinema-scanlines opacity-20 pointer-events-none"
              />
            </div>
          </div>
          <span
            aria-hidden="true"
            className="absolute -bottom-0.5 right-1 w-3 h-3 rounded-full bg-[#FF5733] border-2 border-[#070709] shadow-[0_0_10px_#FF5733]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-3 font-mono-tech text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#FF5733] mb-5"
        >
          <span className="h-px w-8 bg-[#FF5733]/60" />
          <span>04 // SIGNAL</span>
          <span className="h-px w-8 bg-[#FF5733]/60" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold tracking-[-0.045em] leading-[0.95] text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#F4F4F6]"
        >
          {PORTFOLIO_DATA.signal.heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 font-mono-tech text-xs sm:text-[13px] tracking-[0.12em] text-[#8A8A98] max-w-lg"
        >
          {PORTFOLIO_DATA.signal.subtext}
        </motion.p>

        {/* Minimal Interactive Terminal / Signal Trigger */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 w-full max-w-xl rounded-xl border border-[#F4F4F6]/14 bg-[#111116]/85 backdrop-blur-xl overflow-hidden text-left shadow-[0_28px_80px_rgba(0,0,0,0.7)]"
        >
          {/* Terminal Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[#F4F4F6]/10 bg-[#0b0b10]">
            <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.18em] text-[#8A8A98]">
              <Terminal className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span>SIGNAL CONSOLE</span>
            </div>

            <div className="flex items-center gap-1">
              {(["email", "status", "base"] as TerminalMode[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setMode(tab)}
                  className={`px-2 py-0.5 rounded font-mono-tech text-[10px] uppercase tracking-[0.14em] transition-colors ${
                    mode === tab
                      ? "bg-[#FF5733] text-[#070709] font-semibold"
                      : "text-[#8A8A98] hover:text-[#F4F4F6]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Terminal Body */}
          <div className="p-5 font-mono-tech text-xs space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[#00F0FF]">
                {PORTFOLIO_DATA.signal.terminalPrompt}
              </span>
              <span className="text-[#F4F4F6]">{currentOutput.cmd}</span>
              <span className="inline-block w-2 h-3.5 bg-[#FF5733] animate-pulse" />
            </div>

            <div className="space-y-1 pl-3 border-l border-[#F4F4F6]/15 text-[11px] sm:text-xs text-[#F4F4F6]/75">
              {currentOutput.lines.map((line) => (
                <div key={line} className="break-all">
                  {line}
                </div>
              ))}
            </div>

            {/* Action Triggers */}
            <div className="pt-3 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleTriggerCopy}
                data-cursor="COPY"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#FF5733] text-[#070709] font-mono-tech text-[11px] font-semibold tracking-[0.14em] uppercase hover:bg-[#ff6d4d] transition-colors shadow-[0_0_24px_rgba(255,87,51,0.3)]"
              >
                {copiedFlash ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedFlash ? "Copied" : "Copy Email"}</span>
              </button>

              {PORTFOLIO_DATA.socials.map((social) => {
                const configured = isConfiguredUrl(social.url);
                if (configured) {
                  return (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#F4F4F6]/16 bg-[#070709]/80 text-[#F4F4F6] font-mono-tech text-[11px] tracking-[0.12em] uppercase hover:border-[#00F0FF] hover:text-[#00F0FF] transition-colors"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  );
                }
                return (
                  <button
                    key={social.label}
                    type="button"
                    onClick={() =>
                      onNotify(
                        `${social.label} URL isn't configured yet — update socials in src/data/portfolioData.ts.`,
                        "info"
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#F4F4F6]/14 bg-[#070709]/60 text-[#F4F4F6]/80 font-mono-tech text-[11px] tracking-[0.12em] uppercase hover:border-[#00F0FF]/60 hover:text-[#00F0FF] transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Movie End Credits Roll */}
      <motion.footer
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mt-14 pt-8 border-t border-[#F4F4F6]/10 max-w-4xl mx-auto w-full"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3 font-mono-tech text-[10px] tracking-[0.14em] sm:tracking-[0.18em]">
          {PORTFOLIO_DATA.credits.map((credit) => (
            <div
              key={credit.role}
              className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4 border-b border-[#F4F4F6]/[0.06] pb-2"
            >
              <span className="text-[#8A8A98] shrink-0">{credit.role}</span>
              <span className="text-[#F4F4F6]/85 sm:text-right break-words">
                {credit.value}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.24em] uppercase text-[#F4F4F6]">
            {PORTFOLIO_DATA.personal.creditsLine}
          </div>

          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.22em] uppercase text-[#8A8A98] hover:text-[#FF5733] transition-colors"
          >
            <span>Replay Intro</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.footer>
    </section>
  );
}
