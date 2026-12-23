import { useMemo, useRef, useState } from "react";
import {
  motion,
  MotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ShieldCheck, Terminal, Radar } from "lucide-react";
import { PORTFOLIO_DATA, SecurityLayer } from "../../data/portfolioData";

interface DepthLayerPanelProps {
  layer: SecurityLayer;
  index: number;
  progress: MotionValue<number>;
  isActive: boolean;
}

function DepthLayerPanel({
  layer,
  index,
  progress,
  isActive,
}: DepthLayerPanelProps) {
  // Overlapping Z-axis camera push windows across [0..1]
  // Layer 0 (Code): centers ~0.16, Layer 1 (Scan): ~0.50, Layer 2 (Harden): ~0.84
  const ranges: [number, number, number, number][] = [
    [-0.1, 0.14, 0.3, 0.48],
    [0.24, 0.46, 0.6, 0.78],
    [0.56, 0.76, 0.92, 1.12],
  ];
  const [enter, focusStart, focusEnd, exit] = ranges[index];

  const scale = useTransform(
    progress,
    [enter, focusStart, focusEnd, exit],
    [0.44, 1, 1.04, 1.72]
  );
  const opacity = useTransform(
    progress,
    [enter, focusStart, focusEnd, exit],
    [0, 1, 1, 0]
  );
  const blurVal = useTransform(
    progress,
    [enter, focusStart, focusEnd, exit],
    [12, 0, 0, 10]
  );
  const filter = useTransform(blurVal, (v) => `blur(${Math.max(0, v).toFixed(1)}px)`);
  const y = useTransform(
    progress,
    [enter, focusStart, focusEnd, exit],
    [48, 0, -6, -34]
  );

  const Icon = index === 0 ? Terminal : index === 1 ? Radar : ShieldCheck;

  return (
    <motion.div
      style={{
        scale,
        opacity,
        filter,
        y,
        pointerEvents: isActive ? "auto" : "none",
      }}
      className="absolute inset-0 flex items-center justify-center px-3.5 sm:px-8 py-2 will-change-transform"
    >
      <div
        className="relative w-full max-w-3xl max-h-full overflow-hidden rounded-2xl border bg-[#111116]/76 backdrop-blur-xl p-4 sm:p-8 md:p-10 shadow-[0_32px_100px_rgba(0,0,0,0.75)]"
        style={{
          borderColor: `${layer.accentColor}45`,
          boxShadow: `0 32px 100px rgba(0,0,0,0.75), inset 0 1px 0 rgba(244,244,246,0.12), 0 0 60px ${layer.accentColor}16`,
        }}
      >
        {/* Translucent corner HUD ticks */}
        <span
          aria-hidden="true"
          className="absolute top-3 left-3 w-3.5 h-3.5 border-t border-l"
          style={{ borderColor: layer.accentColor }}
        />
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 w-3.5 h-3.5 border-t border-r"
          style={{ borderColor: layer.accentColor }}
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-3 w-3.5 h-3.5 border-b border-l"
          style={{ borderColor: layer.accentColor }}
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 w-3.5 h-3.5 border-b border-r"
          style={{ borderColor: layer.accentColor }}
        />

        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-5">
          <div className="flex items-center gap-2 font-mono-tech text-[9.5px] sm:text-[11px] tracking-[0.16em] sm:tracking-[0.24em] uppercase min-w-0">
            <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" style={{ color: layer.accentColor }} />
            <span style={{ color: layer.accentColor }} className="whitespace-nowrap">
              {layer.index}
            </span>
            <span className="text-[#F4F4F6]/25">//</span>
            <span className="text-[#F4F4F6] truncate">{layer.stage}</span>
          </div>

          <span className="font-mono-tech text-[9px] sm:text-[10px] tracking-[0.16em] text-[#8A8A98] whitespace-nowrap shrink-0">
            HUD 0{index + 1} / 03
          </span>
        </div>

        {/* Display Title + One-Line Subtitle (with Operator Portrait on Layer 01) */}
        <div className={index === 0 ? "flex items-center justify-between gap-3.5 sm:gap-8" : ""}>
          <div className="min-w-0 flex-1">
            <h3 className="font-display font-extrabold tracking-[-0.035em] leading-[1.02] text-2xl sm:text-4xl md:text-5xl text-[#F4F4F6]">
              {layer.title}
            </h3>
            <p className="mt-1.5 sm:mt-2 font-mono-tech text-[10px] sm:text-xs tracking-[0.08em] sm:tracking-[0.12em] text-[#8A8A98] leading-snug">
              {layer.subtitle}
            </p>
          </div>

          {index === 0 && (
            <figure className="relative shrink-0 w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-xl overflow-hidden border border-[#FF5733]/45 bg-[#070709] shadow-[0_0_32px_rgba(255,87,51,0.18)]">
              <img
                src={PORTFOLIO_DATA.personal.portraitUrl}
                alt={`${PORTFOLIO_DATA.personal.name} (${PORTFOLIO_DATA.personal.brand}) portrait`}
                className="w-full h-full object-cover object-center grayscale contrast-[1.12] brightness-[0.96]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 cinema-scanlines opacity-30 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-transparent pointer-events-none"
              />
              <figcaption className="absolute bottom-1 inset-x-1.5 flex items-center justify-between font-mono-tech text-[7px] sm:text-[8px] tracking-[0.14em] text-[#F4F4F6]/90">
                <span>ID//01</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5733] shadow-[0_0_6px_#FF5733]" />
              </figcaption>
            </figure>
          )}
        </div>

        {/* Compact Metrics Row */}
        <div className="mt-4 sm:mt-6 grid grid-cols-3 gap-2 sm:gap-4 border-y border-[#F4F4F6]/10 py-2.5 sm:py-3.5">
          {layer.metrics.map((metric) => (
            <div key={metric.label} className="min-w-0">
              <div className="font-mono-tech text-[8.5px] sm:text-[9px] tracking-[0.14em] sm:tracking-[0.2em] text-[#8A8A98] truncate">
                {metric.label}
              </div>
              <div
                className="font-mono-tech text-[9.5px] sm:text-xs font-semibold mt-0.5 truncate"
                style={{ color: layer.accentColor }}
              >
                {metric.value}
              </div>
            </div>
          ))}
        </div>

        {/* Minimal Tag Chips (Stack / Security Nodes / Principles) */}
        <div className="mt-3.5 sm:mt-5 flex flex-wrap gap-1.5 sm:gap-2">
          {layer.chips.map((chip) => (
            <span
              key={chip.label}
              className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md border border-[#F4F4F6]/12 bg-[#070709]/65 font-mono-tech text-[9px] sm:text-[10px] tracking-[0.08em] sm:tracking-[0.1em] uppercase text-[#F4F4F6]/90"
            >
              <span>{chip.label}</span>
              {chip.status && (
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  title={chip.status}
                  style={{
                    backgroundColor:
                      chip.status === "Building with"
                        ? "#FF5733"
                        : chip.status === "Practicing"
                        ? "#00F0FF"
                        : "#8A8A98",
                  }}
                />
              )}
            </span>
          ))}
        </div>

        {/* Compact Live Scan Readout */}
        <div className="mt-3.5 sm:mt-5 rounded-lg border border-[#F4F4F6]/10 bg-[#070709]/80 px-3 sm:px-3.5 py-2 sm:py-2.5 font-mono-tech text-[9px] sm:text-[11px] leading-relaxed text-[#8A8A98] space-y-0.5 overflow-hidden">
          {layer.scanLines.map((line, i) => (
            <div
              key={line}
              className={`truncate sm:whitespace-normal ${
                i === 0
                  ? "text-[#F4F4F6]"
                  : line.includes("[LOCK]") || line.includes("[READY]")
                  ? "text-[#FF5733]/90"
                  : line.includes("[SCAN]")
                  ? "text-[#00F0FF]/90"
                  : "text-[#F4F4F6]/70"
              }`}
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function SecurityScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const depthRef = useRef<HTMLSpanElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const nextIdx = latest < 0.34 ? 0 : latest < 0.67 ? 1 : 2;
    setActiveLayerIdx((prev) => (prev === nextIdx ? prev : nextIdx));
    if (depthRef.current) {
      const zMeters = Math.round((latest - 0.5) * 480);
      const sign = zMeters > 0 ? "+" : "";
      depthRef.current.textContent = `Z ${sign}${String(zMeters).padStart(3, "0")}m`;
    }
  });

  const nodeMap = useMemo(() => {
    const map = new Map<string, (typeof PORTFOLIO_DATA.securityNodes)[number]>();
    PORTFOLIO_DATA.securityNodes.forEach((n) => map.set(n.id, n));
    return map;
  }, []);

  const radarScale = useTransform(smoothProgress, [0, 1], [0.9, 1.32]);
  const networkOpacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0.35, 0.75, 0.75, 0.3]);

  return (
    <section
      ref={sectionRef}
      id="security"
      aria-label="Scene 03 — Security Lab"
      className="relative h-[340vh] w-full bg-[#070709]"
    >
      {/* Sticky full-screen 3D depth viewport (3-row flex prevents header/panel/rail overlap on mobile) */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pt-14 md:pt-16 pb-10 md:pb-12 [perspective:1200px]">
        {/* Deep Atmospheric Backdrop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,240,255,0.08)_0%,rgba(255,87,51,0.04)_38%,rgba(7,7,9,1)_75%)] pointer-events-none"
        />

        {/* Animated Radar / Scanner Sweep */}
        <motion.div
          style={{ scale: radarScale }}
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="relative w-[360px] h-[360px] sm:w-[520px] sm:h-[520px] md:w-[680px] md:h-[680px]">
            <div className="absolute inset-0 rounded-full border border-[#00F0FF]/10" />
            <div className="absolute inset-[14%] rounded-full border border-[#F4F4F6]/[0.07]" />
            <div className="absolute inset-[28%] rounded-full border border-[#FF5733]/14 border-dashed" />
            <div className="absolute inset-[42%] rounded-full border border-[#00F0FF]/20" />

            {/* Crosshairs */}
            <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-[#F4F4F6]/[0.06]" />
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-[#F4F4F6]/[0.06]" />

            {/* Rotating conic radar sweep */}
            <div
              className="absolute inset-0 rounded-full animate-radar"
              style={{
                background:
                  "conic-gradient(from 0deg, rgba(0,240,255,0.22) 0deg, rgba(0,240,255,0.05) 38deg, transparent 78deg, transparent 360deg)",
              }}
            />
          </div>
        </motion.div>

        {/* Animated Network Node Connections SVG */}
        <motion.svg
          style={{ opacity: networkOpacity }}
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          {PORTFOLIO_DATA.securityEdges.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            const strokeColor =
              idx % 2 === 0 ? "rgba(0,240,255,0.26)" : "rgba(255,87,51,0.24)";
            return (
              <g key={`${edge.from}-${edge.to}`}>
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={strokeColor}
                  strokeWidth="0.16"
                />
                {/* Traveling data pulse */}
                <circle r="0.34" fill={idx % 2 === 0 ? "#00F0FF" : "#FF5733"}>
                  <animateMotion
                    dur={`${3.5 + (idx % 4) * 0.9}s`}
                    repeatCount="indefinite"
                    path={`M ${from.x} ${from.y} L ${to.x} ${to.y}`}
                  />
                </circle>
              </g>
            );
          })}

          {PORTFOLIO_DATA.securityNodes.map((node) => {
            const color =
              node.group === "code"
                ? "#FF5733"
                : node.group === "scan"
                ? "#00F0FF"
                : "#F4F4F6";
            return (
              <g key={node.id}>
                <circle cx={node.x} cy={node.y} r="0.58" fill={color} fillOpacity="0.9" />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="1.35"
                  fill="none"
                  stroke={color}
                  strokeOpacity="0.35"
                  strokeWidth="0.12"
                />
                <text
                  x={node.x + 1.2}
                  y={node.y - 1.1}
                  fill="rgba(244,244,246,0.42)"
                  fontSize="1.65"
                  fontFamily="JetBrains Mono, monospace"
                  className="hidden sm:block"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </motion.svg>

        {/* Top Scene Header (in flow so HUD panels never overlap it) */}
        <div className="relative z-20 px-4 sm:px-6 md:px-12 pt-2 pb-1 flex items-center justify-between pointer-events-none shrink-0">
          <div>
            <div className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#00F0FF]">
              03 // SECURITY
            </div>
            <div className="font-display font-bold text-base sm:text-xl text-[#F4F4F6]/90 mt-0.5">
              Depth Lab
            </div>
          </div>

          <div className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] text-[#8A8A98] whitespace-nowrap">
            <span ref={depthRef} className="text-[#FF5733]">
              Z -240m
            </span>
          </div>
        </div>

        {/* 3 Z-Axis Depth-Zoom Glass HUD Panels */}
        <div className="relative z-10 w-full flex-1 min-h-0">
          {PORTFOLIO_DATA.securityLayers.map((layer, idx) => (
            <DepthLayerPanel
              key={layer.id}
              layer={layer}
              index={idx}
              progress={smoothProgress}
              isActive={activeLayerIdx === idx}
            />
          ))}
        </div>

        {/* Bottom Camera-Push Stage Progress Rail (in flow so HUD panels never overlap it) */}
        <div className="relative z-20 px-3 pt-2 flex flex-col items-center pointer-events-none shrink-0">
          <div className="inline-flex items-center gap-2 sm:gap-4 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-[#F4F4F6]/12 bg-[#070709]/85 backdrop-blur-md max-w-full">
            {PORTFOLIO_DATA.securityLayers.map((layer, idx) => {
              const active = activeLayerIdx === idx;
              const shortLabel =
                idx === 0 ? "CODE" : idx === 1 ? "SCAN" : "HARDEN";
              return (
                <div key={layer.id} className="flex items-center gap-2 sm:gap-3 whitespace-nowrap">
                  <span
                    className={`font-mono-tech text-[9px] sm:text-[10px] tracking-[0.14em] sm:tracking-[0.16em] uppercase transition-colors ${
                      active ? "text-[#F4F4F6] font-semibold" : "text-[#8A8A98]/55"
                    }`}
                    style={active ? { color: layer.accentColor } : undefined}
                  >
                    <span className="sm:hidden">{shortLabel}</span>
                    <span className="hidden sm:inline">{layer.stage}</span>
                  </span>
                  {idx < PORTFOLIO_DATA.securityLayers.length - 1 && (
                    <span className="text-[#F4F4F6]/20 font-mono-tech text-[10px]">
                      →
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
