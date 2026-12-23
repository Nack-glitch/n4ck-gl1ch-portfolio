import portraitImg from "../assets/images/naol-portrait.jpg";

export type SceneId = "intro" | "builds" | "security" | "signal";
export type SkillLevel = "Learning" | "Practicing" | "Building with";

export interface SceneMeta {
  id: SceneId;
  index: string;
  navLabel: string;
  sceneTag: string;
  legacyLabel: string; // Maps conceptually to Home / Projects / About / Contact
}

export interface SocialLink {
  label: string;
  url: string;
  handle: string;
  code: string;
}

export interface ProjectCaseStudy {
  overview: string;
  problem: string;
  solution: string;
  architecture: string[];
  techChoices: { name: string; reason: string }[];
  challenges: string[];
  keyFeatures: string[];
}

export interface ProjectItem {
  id: string;
  reelCode: string;
  title: string;
  category: string;
  year: string;
  logline: string;
  shortDesc: string;
  fullDesc: string;
  tech: string[];
  badges: string[]; // Ultra-minimal 2–3 badges shown inside the 21:9 cinema frame
  highlights: string[];
  liveUrl: string;
  githubUrl: string;
  repoPrivate?: boolean;
  accentColor: string;
  secondaryColor: string;
  status: string;
  mockupType: "attendx" | "ibbsss" | "portfolio";
  caseStudy: ProjectCaseStudy;
}

export interface SecurityLayer {
  id: string;
  index: string;
  stage: string;
  title: string;
  subtitle: string;
  accentColor: string;
  metrics: { label: string; value: string }[];
  chips: { label: string; status?: SkillLevel }[];
  scanLines: string[];
}

export interface SecurityNode {
  id: string;
  label: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  group: "code" | "scan" | "harden";
}

export interface SecurityEdge {
  from: string;
  to: string;
}

export interface PortfolioConfig {
  scenes: SceneMeta[];
  personal: {
    name: string;
    brand: string;
    handle: string;
    role: string;
    subtitle: string;
    tagline: string;
    location: string;
    region: string;
    coordinates: string;
    timezone: string;
    email: string;
    portraitUrl: string;
    resumeUrl: string;
    education: string;
    bioLine: string;
    visionLine: string;
    creditsLine: string;
  };
  cinemaHud: {
    aspectLabel: string;
    frameRate: number;
    filmLengthSeconds: number;
  };
  socials: SocialLink[];
  projects: ProjectItem[];
  securityLayers: SecurityLayer[];
  securityNodes: SecurityNode[];
  securityEdges: SecurityEdge[];
  journeyStamps: { year: string; label: string }[];
  credits: { role: string; value: string }[];
  signal: {
    heading: string;
    subtext: string;
    terminalPrompt: string;
  };
}

/**
 * Single source of truth for the entire N4CK GL1CH cinematic portfolio.
 * Edit your personal email, social URLs, project links, or copy here.
 */
export const PORTFOLIO_DATA: PortfolioConfig = {
  scenes: [
    {
      id: "intro",
      index: "01",
      navLabel: "01. Intro",
      sceneTag: "01 // INTRO",
      legacyLabel: "Home",
    },
    {
      id: "builds",
      index: "02",
      navLabel: "02. Builds",
      sceneTag: "02 // BUILDS",
      legacyLabel: "Projects",
    },
    {
      id: "security",
      index: "03",
      navLabel: "03. Security",
      sceneTag: "03 // SECURITY",
      legacyLabel: "About",
    },
    {
      id: "signal",
      index: "04",
      navLabel: "04. Signal",
      sceneTag: "04 // SIGNAL",
      legacyLabel: "Contact",
    },
  ],

  personal: {
    name: "Naol Gudeta",
    brand: "N4CK GL1CH",
    handle: "@n4ckgl1ch",
    role: "Developer & Future Cybersecurity Engineer",
    subtitle: "INDEPENDENT DEVELOPER // ETHIOPIA // FUTURE CYBERSECURITY ENGINEER",
    tagline: "Beyond the ordinary.",
    location: "Ethiopia",
    region: "Addis Ababa Region",
    coordinates: "9.0054° N, 38.7636° E",
    timezone: "Africa/Addis_Ababa",
    email: "nackglitch@gmail.com",
    portraitUrl: portraitImg,
    resumeUrl: "[YOUR_RESUME_LINK]",
    education: "Grade 11 · Natural Science",
    bioLine: "A builder, not just a user — crafting resilient systems from Ethiopia.",
    visionLine: "Ambition. Focus. Discipline. Contributing to Africa's digital future.",
    creditsLine: "DIRECTED & ENGINEERED BY N4CK GL1CH",
  },

  cinemaHud: {
    aspectLabel: "2.39:1 ANAMORPHIC",
    frameRate: 24,
    filmLengthSeconds: 240, // 00:04:00:00 timeline
  },

  socials: [
    {
      label: "GitHub",
      url: "https://github.com/Nack-glitch",
      handle: "Nack-glitch",
      code: "GH",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/naol-gudeta-b53622379/",
      handle: "naol-gudeta-b53622379",
      code: "IN",
    },
    {
      label: "X",
      url: "https://x.com/gudeta_nao23318",
      handle: "@gudeta_nao23318",
      code: "X",
    },
  ],

  projects: [
    {
      id: "attendx",
      reelCode: "REEL 01",
      title: "AttendX",
      category: "IoT & Full-Stack",
      year: "2026",
      logline: "Smart RFID attendance uniting ESP32 hardware, Express APIs & Flutter.",
      shortDesc: "A smart attendance management platform using RFID technology.",
      fullDesc:
        "AttendX explores how RFID technology can improve classroom attendance management with teacher authentication, student attendance records, and director monitoring through web and mobile interfaces.",
      badges: ["ESP32 + RC522", "MERN Stack", "Flutter"],
      tech: [
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "MongoDB",
        "Flutter",
        "ESP32",
      ],
      highlights: [
        "ESP32 and RC522 RFID integration",
        "Role-based authentication",
        "Node.js and Express backend",
        "MongoDB database architecture",
        "React and Flutter interfaces",
      ],
      liveUrl: "[ATTENDX_LIVE_URL]",
      githubUrl: "https://github.com/Nack-glitch/AttendX_kanenus",
      accentColor: "#FF5733",
      secondaryColor: "#00F0FF",
      status: "In Development",
      mockupType: "attendx",
      caseStudy: {
        overview:
          "AttendX is an ongoing hardware-meets-software concept aimed at making classroom attendance faster, structured, and easier for school directors to review without relying purely on paper registers.",
        problem:
          "Manual attendance roll calls consume instructional time in crowded classrooms and create delayed, error-prone records when directors need weekly or term summaries.",
        solution:
          "An RFID-assisted workflow pairing an ESP32 + RC522 reader with a centralized Node.js/Express API, MongoDB records, a React monitoring web dashboard, and a planned Flutter mobile companion.",
        architecture: [
          "Edge Hardware Layer: ESP32 microcontroller reads student RFID card UIDs via RC522 module.",
          "API & Auth Layer: Express.js service handles role-based authentication and scan validation.",
          "Data Layer: MongoDB collections model students, classes, sessions, and timestamped attendance events.",
          "Client Interfaces: React web dashboard for directors/teachers and Flutter mobile view for quick checks.",
        ],
        techChoices: [
          { name: "ESP32 & RC522", reason: "Affordable hardware with built-in Wi-Fi for prototype testing." },
          { name: "Node.js & Express", reason: "Fast REST endpoint development matching the JavaScript frontend stack." },
          { name: "MongoDB", reason: "Flexible document schema suited for evolving class and session records." },
          { name: "React & Flutter", reason: "Web portal for desktop monitoring alongside a mobile-first teacher workflow." },
        ],
        challenges: [
          "Preventing duplicate tap events within a single class period.",
          "Keeping authentication and role separation clean across teacher and director views.",
          "Handling intermittent local network connectivity gracefully during prototype tests.",
        ],
        keyFeatures: [
          "RFID card registration and UID mapping",
          "Teacher session start and closure flow",
          "Attendance history filters by class and date",
          "Representative director overview interface",
        ],
      },
    },
    {
      id: "ibbsss",
      reelCode: "REEL 02",
      title: "IBBSSS",
      category: "School Management",
      year: "2026",
      logline: "Four-portal academic results platform with strict approval workflows.",
      shortDesc: "A digital school management and student academic results platform.",
      fullDesc:
        "IBBSSS is a school management platform concept digitizing academic result management with separate portals for students, classroom teachers, subject teachers, and directors.",
      badges: ["React", "Node / Express", "MongoDB"],
      tech: ["React", "JavaScript", "Node.js", "Express", "MongoDB", "CSS"],
      highlights: [
        "Four role-based portals",
        "Student result management",
        "Teacher-specific mark entry",
        "Classroom teacher approval workflow",
        "Director administration",
      ],
      liveUrl: "https://ifa-boru-bite-special-secondary-school.onrender.com/",
      githubUrl: "https://github.com/Nack-glitch/ifa-boru-bite-school",
      repoPrivate: true,
      accentColor: "#00F0FF",
      secondaryColor: "#FF5733",
      status: "In Development",
      mockupType: "ibbsss",
      caseStudy: {
        overview:
          "IBBSSS explores digitizing school academic administration so mark entry, verification, and student report viewing follow one accountable workflow.",
        problem:
          "Coordinating marks across multiple subject teachers, homeroom approvals, and final report sheets manually introduces transcription errors and administrative friction.",
        solution:
          "A four-role web platform separating responsibilities clearly between Subject Teachers, Classroom Teachers, Directors, and Students.",
        architecture: [
          "Student Portal: Read-only access to approved academic results and term summaries.",
          "Subject Teacher Portal: Focused mark-entry grid scoped strictly to assigned subjects.",
          "Classroom Teacher Portal: Review and approval workflow before marks publish to students.",
          "Director Administration: User oversight, class setup, and academic calendar controls.",
        ],
        techChoices: [
          { name: "React & CSS", reason: "Modular portal interfaces that adapt cleanly across laptop and mobile screens." },
          { name: "Node.js & Express", reason: "Structured API routes designed around explicit role checks." },
          { name: "MongoDB", reason: "Models flexible term structures, subjects, and assessment breakdowns." },
        ],
        challenges: [
          "Enforcing strict role boundaries so subject teachers only edit their own subjects.",
          "Designing an approval state machine that prevents unverified marks from appearing early.",
          "Structuring dense grade tables cleanly on smaller screens.",
        ],
        keyFeatures: [
          "Four distinct role-based portal concepts",
          "Subject-specific mark submission",
          "Classroom approval checkpoint",
          "Responsive academic result view",
        ],
      },
    },
    {
      id: "portfolio",
      reelCode: "REEL 03",
      title: "N4CK GL1CH",
      category: "Creative Web & 3D",
      year: "2026",
      logline: "Cinematic 3D scrollytelling experience built with R3F, shaders & motion.",
      shortDesc: "A personal digital space showcasing my development journey and projects.",
      fullDesc:
        "A cinematic personal portfolio combining interactive WebGL 3D visuals, scroll-linked film-reel storytelling, and centralized TypeScript configuration.",
      badges: ["React + TS", "Framer Motion", "Three.js"],
      tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js"],
      highlights: [
        "Scroll-linked 4-scene architecture",
        "Interactive 3D GLSL obsidian core",
        "Widescreen horizontal filmstrip track",
        "Centralized content configuration",
      ],
      liveUrl: "[PORTFOLIO_LIVE_URL]",
      githubUrl: "[PORTFOLIO_GITHUB_URL]",
      repoPrivate: true,
      accentColor: "#FF5733",
      secondaryColor: "#F4F4F6",
      status: "Live Build",
      mockupType: "portfolio",
      caseStudy: {
        overview:
          "Refactored into an ultra-visual 4-scene cinematic experience replacing traditional web cards and long text walls with scroll-linked motion and 3D depth.",
        problem:
          "Most personal templates feel generic, cluttered with multi-page navigation, and fail to visually convey systems thinking and engineering craft.",
        solution:
          "A single-file data architecture powering four full-screen scenes: 3D Intro Title Sequence, Widescreen Builds Reel, Z-Axis Security Lab, and End-Credits Signal.",
        architecture: [
          "Config Layer: Single editable src/data/portfolioData.ts powers every scene.",
          "Visual Layer: React Three Fiber 3D obsidian sculpture with custom GLSL shader.",
          "Motion Layer: Framer Motion useScroll/useTransform/useSpring 60fps pipelines.",
          "Cinema Chrome: Minimal 4-link nav, letterbox HUD, timecode & vertical timeline.",
        ],
        techChoices: [
          { name: "React & TypeScript", reason: "Clean scene modularity and strict typing over portfolio content." },
          { name: "Three.js & R3F", reason: "Interactive 3D centerpiece reacting to cursor and scroll position." },
          { name: "Framer Motion", reason: "Hardware-accelerated scroll-linked horizontal tracks and Z-axis depth zooms." },
          { name: "Tailwind CSS", reason: "Sharp obsidian, coral-orange, and electric cyan design tokens." },
        ],
        challenges: [
          "Maintaining buttery 60fps across pinned horizontal tracks and blurred 3D depth panels.",
          "Balancing dramatic cinema framing with clean responsive behavior on mobile viewports.",
          "Respecting reduced-motion preferences gracefully across WebGL and Framer Motion.",
        ],
        keyFeatures: [
          "Live SMPTE film timecode synchronized with scroll position",
          "Cursor-reactive 3D stage with chromatic aberration title reveal",
          "21:9 widescreen filmstrip track with Ken Burns hover zoom",
          "Z-axis camera push through translucent security glass HUD layers",
        ],
      },
    },
  ],

  securityLayers: [
    {
      id: "code",
      index: "LAYER 01",
      stage: "CODE",
      title: "Build From Zero",
      subtitle: "Naol Gudeta · Grade 11 Natural Science · Addis Ababa",
      accentColor: "#FF5733",
      metrics: [
        { label: "STACK", value: "MERN + FLUTTER" },
        { label: "HARDWARE", value: "ESP32 / RFID" },
        { label: "ORIGIN", value: "2025 → NOW" },
      ],
      chips: [
        { label: "React", status: "Building with" },
        { label: "TypeScript", status: "Practicing" },
        { label: "Node.js", status: "Practicing" },
        { label: "Express", status: "Practicing" },
        { label: "MongoDB", status: "Practicing" },
        { label: "Tailwind", status: "Building with" },
        { label: "Flutter", status: "Learning" },
        { label: "Python", status: "Learning" },
      ],
      scanLines: [
        "$ stack --verify core-engineering",
        "[OK] Frontend  → React / TS / Tailwind",
        "[OK] Backend   → Node / Express / MongoDB",
        "[..] Mobile    → Flutter / Dart (active study)",
      ],
    },
    {
      id: "scan",
      index: "LAYER 02",
      stage: "VULNERABILITY SCAN",
      title: "Inspect The Wire",
      subtitle: "Packets, permissions, auth surfaces & OWASP risk study",
      accentColor: "#00F0FF",
      metrics: [
        { label: "OS LAB", value: "LINUX / WSL" },
        { label: "FOCUS", value: "APPSEC & NET" },
        { label: "MODE", value: "ETHICAL LABS" },
      ],
      chips: [
        { label: "Linux CLI", status: "Practicing" },
        { label: "TCP / IP", status: "Learning" },
        { label: "OWASP Top 10", status: "Learning" },
        { label: "Wireshark", status: "Learning" },
        { label: "Nmap", status: "Learning" },
        { label: "Burp Suite", status: "Learning" },
        { label: "Web Security", status: "Learning" },
      ],
      scanLines: [
        "$ radar --sweep authorized-lab",
        "[SCAN] Inspecting HTTP headers & session state...",
        "[SCAN] Mapping TCP/IP, DNS & packet flows...",
        "[INFO] Permission-first methodology enforced.",
      ],
    },
    {
      id: "harden",
      index: "LAYER 03",
      stage: "SYSTEM HARDENING",
      title: "Engineer Resilience",
      subtitle: "Least-privilege architecture toward Africa's digital future",
      accentColor: "#F4F4F6",
      metrics: [
        { label: "AUTH", value: "ROLE-BASED" },
        { label: "ETHOS", value: "DISCIPLINE" },
        { label: "TARGET", value: "CYBER ENG." },
      ],
      chips: [
        { label: "Input Validation" },
        { label: "Role Isolation" },
        { label: "Secure Config" },
        { label: "Git Discipline" },
        { label: "Systems Thinking" },
        { label: "Africa's Digital Future" },
      ],
      scanLines: [
        "$ harden --policy zero-trust-mindset",
        "[LOCK] Validate inputs & isolate role boundaries",
        "[LOCK] Build practical tools for real classrooms",
        "[READY] Ambition. Focus. Discipline.",
      ],
    },
  ],

  securityNodes: [
    { id: "react", label: "CLIENT", x: 14, y: 28, group: "code" },
    { id: "api", label: "REST API", x: 34, y: 18, group: "code" },
    { id: "db", label: "MONGODB", x: 26, y: 68, group: "code" },
    { id: "esp", label: "ESP32", x: 16, y: 50, group: "code" },
    { id: "net", label: "TCP/IP", x: 52, y: 34, group: "scan" },
    { id: "owasp", label: "OWASP", x: 56, y: 66, group: "scan" },
    { id: "linux", label: "LINUX", x: 46, y: 80, group: "scan" },
    { id: "auth", label: "RBAC", x: 74, y: 24, group: "harden" },
    { id: "shield", label: "HARDEN", x: 84, y: 52, group: "harden" },
    { id: "future", label: "CORE", x: 72, y: 76, group: "harden" },
  ],

  securityEdges: [
    { from: "react", to: "api" },
    { from: "esp", to: "api" },
    { from: "esp", to: "db" },
    { from: "api", to: "db" },
    { from: "api", to: "net" },
    { from: "db", to: "linux" },
    { from: "net", to: "owasp" },
    { from: "net", to: "auth" },
    { from: "owasp", to: "linux" },
    { from: "owasp", to: "shield" },
    { from: "auth", to: "shield" },
    { from: "shield", to: "future" },
    { from: "owasp", to: "future" },
  ],

  journeyStamps: [
    { year: "2025", label: "FOUNDATION" },
    { year: "2026", label: "FULL-STACK & IOT" },
    { year: "NEXT", label: "CYBERSECURITY" },
  ],

  credits: [
    { role: "IDENTITY", value: "NAOL GUDETA // N4CK GL1CH" },
    { role: "BASE", value: "ADDIS ABABA, ETHIOPIA · 9.0054° N, 38.7636° E" },
    { role: "STACK", value: "REACT · TAILWIND · FRAMER MOTION · THREE.JS" },
    { role: "VISION", value: "BEYOND THE ORDINARY" },
  ],

  signal: {
    heading: "Transmit a Signal.",
    subtext: "Open for collaborations, builds, and cybersecurity conversations.",
    terminalPrompt: "n4ck@signal:~$",
  },
};

export function isConfiguredUrl(value: string): boolean {
  if (!value) return false;
  if (value.startsWith("[") && value.endsWith("]")) return false;
  return /^https?:\/\//i.test(value);
}

export function isConfiguredEmail(value: string): boolean {
  if (!value) return false;
  if (value.startsWith("[") && value.endsWith("]")) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
