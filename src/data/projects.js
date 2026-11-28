import gunjon from "../assets/projects/gunjon.webp"
import manga from "../assets/projects/manga.webp"
import khaddo from "../assets/projects/khaddo.webp"
import civic from "../assets/projects/civic.webp"
import dance from "../assets/projects/dance.webp"
import timmit from "../assets/projects/timmit.webp"
import chess from "../assets/projects/chess.webp"

export const projects = [
  {
    index: "01",
    slug: "gunjon",
    title: "Gunjon",
    native: "গুঞ্জন",
    subtitle: "Anonymous voice & secret messages",
    year: "2025",
    type: "Product · Full-stack",
    role: "Design & development",
    image: gunjon,
    imageAlt: "Gunjon anonymous messaging homepage",
    accent: "#ed3f8c",
    tagline: "Speak your heart, anonymously.",
    summary:
      "A premium anonymous messaging platform where a single link turns into voice notes, texts, photos and GIFs — wrapped in playful voice filters, story-ready sharing and a real-time admin layer.",
    bullets: [
      "Built the end-to-end messaging flow with anonymous identities, secure auth and a Firestore data layer.",
      "Shipped real-time voice notes with robot, chipmunk, alien and anime voice filters.",
      "Designed Instagram Story sharing, geolocation insights, rate limiting and a moderation dashboard.",
    ],
    stack: ["React 19", "Vite", "Firebase", "Cloud Functions", "Tailwind CSS"],
    links: [{ label: "Live site", href: "https://www.gunjon.me", kind: "live" }],
  },
  {
    index: "02",
    slug: "color-panel",
    title: "COLOR-PANEL AI",
    subtitle: "Manga colorization, on device",
    year: "2025",
    type: "AI · Creative tool",
    role: "Design & development",
    image: manga,
    imageAlt: "COLOR-PANEL AI manga colorizer interface",
    accent: "#8f7bff",
    tagline: "Edge ML, in the browser.",
    summary:
      "A browser-based colorization studio for manga lineart. Place a few colour hints, hit render, and an ONNX model colours the panel on your own GPU — no uploads, no waiting.",
    bullets: [
      "Built interactive hinting with a live draft-vs-final render comparison.",
      "Ran ONNX Runtime Web inference with WebGPU and a WASM fallback inside Web Workers.",
      "Preserved inked lineart with multiply blending, lineart hardening and a manga-studio interface.",
    ],
    stack: ["React 19", "ONNX Runtime Web", "WebGPU", "Web Workers", "Vite"],
    links: [
      { label: "Live app", href: "https://mdsium003.github.io/manga-colorizer/", kind: "live" },
      { label: "Source", href: "https://github.com/MdSium003/manga-colorizer", kind: "code" },
    ],
  },
  {
    index: "03",
    slug: "khaddokotha",
    title: "KhaddoKotha",
    native: "খাদ্যকথা",
    subtitle: "AI food management for less waste",
    year: "2025",
    type: "Product · AI",
    role: "Full-stack build",
    image: khaddo,
    imageAlt: "KhaddoKotha food waste platform hero",
    accent: "#2e9f5f",
    tagline: "Reduce waste. Save money. Eat well.",
    summary:
      "A sustainability platform that helps households track what is in the fridge, plan meals around it and share surplus with the community before it becomes waste.",
    bullets: [
      "Integrated Gemini for diet planning, a food assistant chatbot and consumption analytics.",
      "Built OCR receipt scanning and inventory tracking to make logging effortless.",
      "Designed waste prediction, budget insights and a neighbourhood food-sharing flow.",
    ],
    stack: ["Next.js", "TypeScript", "Express", "Neon Postgres", "Gemini AI"],
    links: [{ label: "Source", href: "https://github.com/MdSium003/KhaddoKotha", kind: "code" }],
  },
  {
    index: "04",
    slug: "civicmoncho",
    title: "CivicMoncho",
    native: "নাগরিক মঞ্চ",
    subtitle: "Civic engagement, in two languages",
    year: "2025",
    type: "Platform · Full-stack",
    role: "Design & development",
    image: civic,
    imageAlt: "CivicMoncho bilingual civic platform identity",
    accent: "#18a999",
    tagline: "Empowering citizens through digital democracy.",
    summary:
      "A bilingual civic platform where citizens vote on local projects, join events and follow the work of officials — while government users get the tools to run it all.",
    bullets: [
      "Designed the dual citizen/official role system, approvals and access control.",
      "Built project voting, budget tracking, event registration and volunteer management.",
      "Shipped full Bengali/English switching, certificate generation and targeted notifications.",
    ],
    stack: ["TypeScript", "React", "Express", "PostgreSQL", "Drizzle ORM", "Tailwind CSS"],
    links: [
      { label: "Live site", href: "https://civicmoncho.vercel.app", kind: "live" },
      { label: "Source", href: "https://github.com/MdSium003/CivicMoncho", kind: "code" },
    ],
  },
  {
    index: "05",
    slug: "agamiops",
    title: "AgamiOps",
    subtitle: "AI business plans for founders",
    year: "2026",
    type: "Product · AI",
    role: "Design & development",
    poster: "agami",
    accent: "#c9ef6f",
    tagline: "Marking the future.",
    summary:
      "Turn a rough idea into an investor-ready business model: market analysis, financial projections and a step-by-step execution roadmap, generated in minutes.",
    bullets: [
      "Built AI business-model generation with OpenRouter and a structured, editable output.",
      "Generated 3- and 24-month financial forecasts with shareable execution roadmaps.",
      "Added a community marketplace, collaboration requests and plan exports.",
    ],
    stack: ["React", "Express", "Neon Postgres", "OpenRouter", "Tailwind CSS"],
    links: [
      { label: "Live site", href: "https://agami-ops.vercel.app", kind: "live" },
      { label: "Source", href: "https://github.com/MdSium003/AgamiOps", kind: "code" },
    ],
  },
  {
    index: "06",
    slug: "learnit",
    title: "LearnIT",
    subtitle: "A learning management system, end to end",
    year: "2026",
    type: "Platform · PERN",
    role: "Full-stack build",
    poster: "learn",
    accent: "#ff6b4a",
    tagline: "Every course, every role, one system.",
    summary:
      "A full-stack LMS with separate student, teacher and admin experiences — course creation, assessments, progress and automatically issued certificates.",
    bullets: [
      "Built three role dashboards with course approval and content moderation.",
      "Designed a course/subtopic builder with videos, assignments and timed quizzes.",
      "Implemented JWT auth, PostgreSQL triggers and automatic certificate generation.",
    ],
    stack: ["React 19", "Express", "PostgreSQL", "JWT", "Tailwind CSS"],
    links: [{ label: "Source", href: "https://github.com/MdSium003/LearnIT", kind: "code" }],
  },
]

export const experiments = [
  {
    title: "DakPakhi",
    kicker: "AI · Fintech",
    year: "2026",
    description:
      "Voice-first loan applications, trust-graph fraud detection and a credit score weighted for women and minority applicants.",
    tags: ["Next.js", "Supabase", "Gemini"],
    poster: "dak",
    href: "https://github.com/MdSium003/DakPakhi",
    linkLabel: "Source",
  },
  {
    title: "Anime Waifu",
    kicker: "3D · Realtime",
    year: "2025",
    description:
      "A VRM avatar with Gemini-driven conversation, ElevenLabs speech, lip-sync and five hand-animated poses.",
    tags: ["Three.js", "VRM", "ElevenLabs"],
    poster: "waifu",
    href: "https://github.com/MdSium003/AnimeWaifu",
    linkLabel: "Source",
  },
  {
    title: "Dancing Alarm",
    kicker: "Experiment · TensorFlow.js",
    year: "2026",
    description:
      "Pose detection turns waking up into a full-body workout. Rickroll included. Built for a worst-UI hackathon.",
    tags: ["TensorFlow.js", "MoveNet", "Vanilla JS"],
    image: dance,
    imageAlt: "Dancing Alarm Clock neon interface",
    href: "https://dancing-alarm-clock.vercel.app",
    linkLabel: "Live",
  },
  {
    title: "BizPilot",
    kicker: "Hackathon · AI",
    year: "2025",
    description:
      "AI business models, market analysis and financial projections with a collaborative execution board. Built at BUP CSE Tech Carnival.",
    tags: ["React", "Gemini", "PostgreSQL"],
    poster: "biz",
    href: "https://github.com/MdSium003/Bizpilot",
    linkLabel: "Source",
  },
  {
    title: "TIMMIT",
    kicker: "Game jam · Unity",
    year: "2025",
    description:
      "A 2D platformer where dying rewinds time instead of ending the run. Designed and built for a game jam.",
    tags: ["Unity", "C#", "Game design"],
    image: timmit,
    imageAlt: "TIMMIT game key art",
    href: "https://github.com/MdSium003/TIMMIT",
    linkLabel: "Source",
  },
  {
    title: "Chess, from scratch",
    kicker: "Systems · C++",
    year: "2025",
    description:
      "A two-player chess game with legal-move validation, timers and a custom-drawn board on C++ IGraphics.",
    tags: ["C++", "IGraphics", "OOP"],
    image: chess,
    imageAlt: "Chess game built with C++ IGraphics",
    href: "https://github.com/MdSium003/Chess_game_Igraphics",
    linkLabel: "Source",
  },
]

export const archive = [
  { label: "Cricket Database — Java + DBMS", href: "https://github.com/MdSium003/Database_Cricket" },
  { label: "Tic-Tac-Toe — C", href: "https://github.com/MdSium003/Tic-Tac-Toe" },
  { label: "3D Runner — Unity", href: "https://github.com/MdSium003/3D-Runner" },
]
