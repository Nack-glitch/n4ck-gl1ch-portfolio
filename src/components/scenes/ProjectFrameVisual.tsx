import { ProjectItem } from "../../data/portfolioData";

interface ProjectFrameVisualProps {
  project: ProjectItem;
}

export function ProjectFrameVisual({ project }: ProjectFrameVisualProps) {
  if (project.mockupType === "attendx") {
    return (
      <div className="relative w-full h-full bg-[#09090d] overflow-hidden">
        {/* Ambient coral + cyan cinema lighting */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-[120px] opacity-35"
          style={{ background: "radial-gradient(circle, #FF5733 0%, transparent 70%)" }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-12 w-[380px] h-[380px] rounded-full blur-[110px] opacity-25"
          style={{ background: "radial-gradient(circle, #00F0FF 0%, transparent 70%)" }}
        />

        {/* Perspective cinema grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 cinema-grid opacity-45 animate-ken-burns-idle"
        />

        {/* Visual Composition: RFID Hardware Waves + Live Telemetry Bars */}
        <div className="absolute inset-0 flex items-center justify-end pr-6 md:pr-14 pointer-events-none">
          <div className="relative w-[300px] h-[300px] md:w-[440px] md:h-[440px] flex items-center justify-center opacity-90">
            {/* Concentric RFID signal rings */}
            <div className="absolute inset-0 rounded-full border border-[#FF5733]/18" />
            <div className="absolute inset-10 rounded-full border border-[#FF5733]/28" />
            <div className="absolute inset-20 rounded-full border border-[#00F0FF]/30 border-dashed animate-radar" />
            <div className="absolute inset-32 rounded-full border border-[#FF5733]/45" />

            {/* Center ESP32 chip silhouette */}
            <div className="relative z-10 w-24 h-24 md:w-32 md:h-32 rounded-xl border border-[#FF5733]/50 bg-[#111116]/90 backdrop-blur-md shadow-[0_0_50px_rgba(255,87,51,0.22)] flex flex-col items-center justify-center gap-1">
              <div className="w-8 h-1 rounded-full bg-[#FF5733] shadow-[0_0_12px_#FF5733]" />
              <span className="font-mono-tech text-[10px] md:text-xs font-semibold tracking-[0.2em] text-[#F4F4F6]">
                ESP32
              </span>
              <span className="font-mono-tech text-[9px] tracking-[0.16em] text-[#00F0FF]">
                RC522 · UID
              </span>
            </div>

            {/* Subtle floating telemetry strip */}
            <div className="hidden md:flex absolute -left-24 bottom-10 gap-1.5 items-end h-16 px-3 py-2 rounded-lg border border-[#F4F4F6]/10 bg-[#070709]/80 backdrop-blur-md">
              {[45, 72, 58, 92, 66, 84, 96].map((h, i) => (
                <div
                  key={i}
                  className="w-2 rounded-sm"
                  style={{
                    height: `${h}%`,
                    background:
                      i === 6
                        ? "#FF5733"
                        : i === 3
                        ? "#00F0FF"
                        : "rgba(244,244,246,0.2)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.mockupType === "ibbsss") {
    const portals = [
      { label: "STUDENT", color: "#F4F4F6" },
      { label: "SUBJECT TEACHER", color: "#00F0FF" },
      { label: "CLASSROOM APPROVAL", color: "#FF5733" },
      { label: "DIRECTOR", color: "#00F0FF" },
    ];

    return (
      <div className="relative w-full h-full bg-[#08090e] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute top-0 right-1/4 w-[480px] h-[360px] rounded-full blur-[130px] opacity-30"
          style={{ background: "radial-gradient(circle, #00F0FF 0%, transparent 70%)" }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 left-1/3 w-[380px] h-[320px] rounded-full blur-[110px] opacity-20"
          style={{ background: "radial-gradient(circle, #FF5733 0%, transparent 70%)" }}
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 cinema-grid opacity-40 animate-ken-burns-idle"
        />

        {/* Visual Composition: 4 Connected Role-Based Portal Planes */}
        <div className="absolute inset-0 flex items-center justify-end pr-6 md:pr-14 pointer-events-none">
          <div className="relative w-[290px] sm:w-[380px] md:w-[460px] [perspective:900px]">
            <div
              className="grid grid-cols-2 gap-3 md:gap-4"
              style={{ transform: "rotateY(-14deg) rotateX(6deg)" }}
            >
              {portals.map((p, i) => (
                <div
                  key={p.label}
                  className="p-4 md:p-5 rounded-xl border border-[#F4F4F6]/12 bg-[#111116]/82 backdrop-blur-md shadow-[0_24px_60px_rgba(0,0,0,0.55)] flex flex-col justify-between h-24 md:h-28"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[9px] tracking-[0.2em] text-[#8A8A98]">
                      0{i + 1}
                    </span>
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor: p.color,
                        boxShadow: `0 0 12px ${p.color}`,
                      }}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="font-mono-tech text-[10px] md:text-[11px] font-semibold tracking-[0.14em] text-[#F4F4F6]">
                      {p.label}
                    </div>
                    <div className="h-1 w-2/3 rounded-full bg-[#F4F4F6]/10 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: i === 2 ? "82%" : i === 1 ? "68%" : i === 3 ? "92%" : "58%",
                          backgroundColor: p.color,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Portfolio Studio Frame
  return (
    <div className="relative w-full h-full bg-[#070709] overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-1/2 right-12 -translate-y-1/2 w-[420px] h-[420px] rounded-full blur-[130px] opacity-30"
        style={{ background: "radial-gradient(circle, #FF5733 0%, #00F0FF 55%, transparent 72%)" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 cinema-grid opacity-45 animate-ken-burns-idle"
      />

      {/* Abstract 3D Wireframe Polyhedron Silhouette */}
      <div className="absolute inset-0 flex items-center justify-end pr-6 md:pr-20 pointer-events-none">
        <div className="relative w-[260px] h-[260px] md:w-[380px] md:h-[380px] flex items-center justify-center">
          <svg
            viewBox="0 0 240 240"
            className="w-full h-full animate-radar"
            style={{ animationDuration: "24s" }}
            aria-hidden="true"
          >
            <polygon
              points="120,16 210,68 210,172 120,224 30,172 30,68"
              fill="none"
              stroke="#00F0FF"
              strokeOpacity="0.4"
              strokeWidth="1.2"
            />
            <polygon
              points="120,42 186,80 186,160 120,198 54,160 54,80"
              fill="none"
              stroke="#FF5733"
              strokeOpacity="0.65"
              strokeWidth="1.4"
            />
            <line x1="120" y1="16" x2="120" y2="224" stroke="#F4F4F6" strokeOpacity="0.14" />
            <line x1="30" y1="68" x2="210" y2="172" stroke="#F4F4F6" strokeOpacity="0.14" />
            <line x1="210" y1="68" x2="30" y2="172" stroke="#F4F4F6" strokeOpacity="0.14" />
            <circle cx="120" cy="120" r="14" fill="#FF5733" fillOpacity="0.85" />
            <circle cx="120" cy="120" r="32" fill="none" stroke="#00F0FF" strokeOpacity="0.55" strokeDasharray="4 6" />
          </svg>
        </div>
      </div>
    </div>
  );
}
