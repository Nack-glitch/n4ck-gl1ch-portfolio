import { ProjectItem } from "../../data/portfolioData";

interface MockupProps {
  project: ProjectItem;
}

function BrowserChrome({ label, accentColor }: { label: string; accentColor: string }) {
  return (
    <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#222222] bg-[#0e0e0e]">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="w-2.5 h-2.5 rounded-full bg-[#2c2c2c]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#2c2c2c]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#2c2c2c]" />
      </div>
      <div className="font-mono-tech text-[10px] text-[#858585] truncate max-w-[190px] sm:max-w-none">
        {label}
      </div>
      <span
        className="font-mono-tech text-[10px] tracking-wide"
        style={{ color: accentColor }}
      >
        Concept preview
      </span>
    </div>
  );
}

export function ProjectMockup({ project }: MockupProps) {
  if (project.mockupType === "attendx") {
    const bars = [86, 78, 92, 81, 88, 74, 90];
    const days = ["M", "T", "W", "T", "F", "S", "M"];
    const rows = [
      { id: "UID-4A91", name: "Sample Student A", section: "11-A", state: "Recorded" },
      { id: "UID-8C22", name: "Sample Student B", section: "11-A", state: "Recorded" },
      { id: "UID-1F07", name: "Sample Student C", section: "11-B", state: "Pending tap" },
    ];

    return (
      <div className="w-full h-full rounded-xl border border-[#252525] bg-[#0a0a0a] overflow-hidden flex flex-col">
        <BrowserChrome label="attendx / director-overview" accentColor={project.accentColor} />
        <div className="p-4 md:p-5 flex-1 flex flex-col justify-between gap-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-lg bg-[#121212] border border-[#1f1f1f]">
              <div className="text-[10px] font-mono-tech text-[#808080]">Hardware</div>
              <div className="text-xs font-medium text-[#F5F5F5] mt-1">ESP32 + RC522</div>
            </div>
            <div className="p-3 rounded-lg bg-[#121212] border border-[#1f1f1f]">
              <div className="text-[10px] font-mono-tech text-[#808080]">Auth Model</div>
              <div className="text-xs font-medium text-[#F5F5F5] mt-1">Role-based</div>
            </div>
            <div className="p-3 rounded-lg bg-[#121212] border border-[#1f1f1f]">
              <div className="text-[10px] font-mono-tech text-[#808080]">Clients</div>
              <div className="text-xs font-medium text-[#F77041] mt-1">Web &amp; Mobile</div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-3 flex-1">
            {/* Representative Table */}
            <div className="col-span-12 sm:col-span-7 rounded-lg border border-[#1f1f1f] bg-[#101010] p-3">
              <div className="flex items-center justify-between mb-2.5 text-[10px] font-mono-tech text-[#858585]">
                <span>RFID Scan Feed (Sample UI)</span>
                <span>Class 11</span>
              </div>
              <div className="divide-y divide-[#1a1a1a]">
                {rows.map((r) => (
                  <div key={r.id} className="py-2 flex items-center justify-between text-[11px] gap-2">
                    <div className="min-w-0">
                      <div className="text-[#F5F5F5] truncate">{r.name}</div>
                      <div className="font-mono-tech text-[10px] text-[#707070]">
                        {r.id} · {r.section}
                      </div>
                    </div>
                    <span
                      className="font-mono-tech text-[10px] shrink-0"
                      style={{
                        color: r.state === "Recorded" ? "#10B981" : "#F77041",
                      }}
                    >
                      {r.state}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Director Chart Concept */}
            <div className="col-span-12 sm:col-span-5 rounded-lg border border-[#1f1f1f] bg-[#101010] p-3 flex flex-col justify-between">
              <div className="text-[10px] font-mono-tech text-[#858585]">
                Attendance Trend (Mock UI)
              </div>
              <div className="flex items-end justify-between gap-1.5 h-20 pt-2">
                {bars.map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <div
                      className="w-full rounded-sm transition-all duration-300 group-hover:opacity-100"
                      style={{
                        height: `${h}%`,
                        backgroundColor:
                          i === 6 ? "#F77041" : "rgba(247, 112, 65, 0.28)",
                      }}
                    />
                    <span className="font-mono-tech text-[9px] text-[#6d6d6d]">
                      {days[i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.mockupType === "ibbsss") {
    const portals = ["Student", "Subject Teacher", "Classroom Teacher", "Director"];
    const subjects = [
      { name: "Mathematics", entry: "Submitted", approval: "Approved" },
      { name: "Physics", entry: "Submitted", approval: "In review" },
      { name: "Computer Science", entry: "Draft", approval: "Pending" },
    ];

    return (
      <div className="w-full h-full rounded-xl border border-[#252525] bg-[#0a0a0a] overflow-hidden flex flex-col">
        <BrowserChrome label="ibbsss / academic-results-portal" accentColor={project.accentColor} />
        <div className="p-4 md:p-5 flex-1 flex flex-col justify-between gap-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {portals.map((portal, i) => (
              <div
                key={portal}
                className="px-2.5 py-2 rounded-md border text-[10px] font-mono-tech truncate"
                style={{
                  borderColor: i === 2 ? "rgba(99, 102, 241, 0.55)" : "#1f1f1f",
                  backgroundColor: i === 2 ? "rgba(99, 102, 241, 0.12)" : "#111111",
                  color: i === 2 ? "#c7d2fe" : "#929292",
                }}
              >
                {portal}
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-[#1f1f1f] bg-[#101010] p-3.5 flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[10px] font-mono-tech text-[#858585] pb-2 border-b border-[#1c1c1c]">
              <span>Subject Mark Approval Flow (Sample UI)</span>
              <span className="text-[#818cf8]">4 Portals</span>
            </div>
            <div className="divide-y divide-[#1a1a1a] mt-1">
              {subjects.map((sub) => (
                <div
                  key={sub.name}
                  className="py-2.5 flex items-center justify-between text-[11px] gap-2"
                >
                  <span className="text-[#F5F5F5] font-medium">{sub.name}</span>
                  <div className="flex items-center gap-3 font-mono-tech text-[10px]">
                    <span className="text-[#858585] hidden sm:inline">{sub.entry}</span>
                    <span
                      style={{
                        color:
                          sub.approval === "Approved"
                            ? "#10B981"
                            : sub.approval === "In review"
                            ? "#818cf8"
                            : "#929292",
                      }}
                    >
                      {sub.approval}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono-tech text-[#7c7c7c]">
            <span>Entry → Review → Approval → Publish</span>
            <span>MERN Architecture</span>
          </div>
        </div>
      </div>
    );
  }

  // Portfolio mockup
  return (
    <div className="w-full h-full rounded-xl border border-[#252525] bg-[#0a0a0a] overflow-hidden flex flex-col">
      <BrowserChrome label="n4ck-gl1ch / portfolio-studio" accentColor={project.accentColor} />
      <div className="p-4 md:p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="grid grid-cols-12 gap-3 flex-1">
          <div className="col-span-7 rounded-lg border border-[#1f1f1f] bg-[#101010] p-4 flex flex-col justify-between">
            <div>
              <div className="font-mono-tech text-[10px] text-[#10B981] mb-1.5">
                portfolioData.ts
              </div>
              <div className="font-display text-lg font-bold tracking-tight text-[#F5F5F5] leading-tight">
                N4CK GL1CH
              </div>
              <div className="text-[11px] text-[#858585] mt-1">
                Centralized config driving hero, bento, projects, journey &amp; security sections.
              </div>
            </div>
            <div className="flex items-center gap-2 font-mono-tech text-[10px] text-[#929292] pt-3 border-t border-[#1c1c1c]">
              <span>React</span>
              <span>·</span>
              <span>Three.js</span>
              <span>·</span>
              <span>GLSL</span>
            </div>
          </div>

          <div className="col-span-5 rounded-lg border border-[#1f1f1f] bg-[#0d0d0d] p-3 flex flex-col items-center justify-center relative overflow-hidden">
            <svg viewBox="0 0 120 120" className="w-24 h-24" aria-hidden="true">
              <polygon
                points="60,12 102,36 102,84 60,108 18,84 18,36"
                fill="none"
                stroke="#10B981"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <polygon
                points="60,26 88,42 88,78 60,94 32,78 32,42"
                fill="none"
                stroke="#F77041"
                strokeOpacity="0.6"
                strokeWidth="1"
              />
              <line x1="60" y1="12" x2="60" y2="108" stroke="#252525" strokeWidth="1" />
              <line x1="18" y1="36" x2="102" y2="84" stroke="#252525" strokeWidth="1" />
              <line x1="102" y1="36" x2="18" y2="84" stroke="#252525" strokeWidth="1" />
              <circle cx="60" cy="60" r="5" fill="#10B981" />
            </svg>
            <div className="font-mono-tech text-[9px] text-[#787878] mt-1">
              WebGL Core
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono-tech text-[#7c7c7c]">
          <span>Command Palette (K) · Smooth Scroll</span>
          <span>Responsive Layout</span>
        </div>
      </div>
    </div>
  );
}
