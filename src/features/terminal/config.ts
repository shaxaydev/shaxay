import type { Project, QuickAction, ThemeName } from "./types";

export const BOOT_LINES = [
  "SHAXAY_OS v2.0 // booting...",
  "checking memory blocks... ok",
  "mounting projects filesystem... ok",
  "loading terminal kernel... ok",
  "initializing retro renderer... ok",
] as const;

export const LOADER_BLOCKS = 18;
export const MAX_TERMINAL_LINES = 700;
export const RENDER_TERMINAL_WINDOW = 220;

export const COMMANDS = [
  "help",
  "about",
  "services",
  "skills",
  "projects",
  "open <id>",
  "contact",
  "hire",
  "modal <on|off>",
  "close",
  "theme <mono|amber|phosphor|ice>",
  "clear",
] as const;

export const COMMAND_NAMES = [
  "help",
  "about",
  "services",
  "skills",
  "projects",
  "open",
  "contact",
  "hire",
  "modal",
  "close",
  "theme",
  "clear",
] as const;

export const THEMES: ThemeName[] = ["mono", "amber", "phosphor", "ice"];

export const SKILLS = [
  { name: "Next.js", value: 86 },
  { name: "React", value: 90 },
  { name: "TypeScript", value: 82 },
  { name: "UI / Motion", value: 77 },
] as const;

export const SERVICES = [
  "landing pages with strong visual identity",
  "product frontends (React/Next.js) with animation",
  "design-to-code implementation for startups",
  "frontend refactor + performance cleanup",
] as const;

export const PROJECTS: Project[] = [
  {
    id: "p01",
    name: "glitch-market",
    stack: "Next.js / Stripe / Prisma",
    status: "online",
    summary: "Experimental e-commerce with CRT-inspired UX and animated checkout flow.",
    demo: "https://example.com/demo/glitch-market",
    github: "https://github.com/shaxay/glitch-market",
  },
  {
    id: "p02",
    name: "terminal-chat",
    stack: "React / WebSocket / Node",
    status: "beta",
    summary: "Real-time chat designed as a command-line social feed.",
    demo: "https://example.com/demo/terminal-chat",
    github: "https://github.com/shaxay/terminal-chat",
  },
  {
    id: "p03",
    name: "pixel-dashboard",
    stack: "Next.js / D3 / Supabase",
    status: "active",
    summary: "Data monitoring panel with old-school pixel graphics and alert system.",
    demo: "https://example.com/demo/pixel-dashboard",
    github: "https://github.com/shaxay/pixel-dashboard",
  },
];

export const TAB_ACTIONS: QuickAction[] = [
  { label: "About", command: "about" },
  { label: "Projects", command: "projects" },
  { label: "Services", command: "services" },
  { label: "Contact", command: "contact" },
  { label: "Terminal", command: "help" },
];

export const QUICK_ACTIONS: QuickAction[] = [
  { label: "View Case Studies", command: "projects" },
  { label: "Open Flagship Case", command: "open p01" },
  { label: "Service Packages", command: "services" },
  { label: "Book Intro Call", command: "hire" },
];
