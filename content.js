// Shared, verified content for every design option. Facts come from the GitHub repos
// (READMEs, package.json) and the earlier portfolio's profile.ts.
window.PORTFOLIO = {
  name: "Darshan Patel",
  first: "Darshan",
  role: "Software Engineer",
  now: "SDE-II at Anblicks",
  location: "Ahmedabad, IN",
  tz: "Asia/Kolkata",
  years: "3.5+",
  headline: "I build tools out of data you already have.",
  lede: "3.5+ years of React, TypeScript and Node at work, and a habit of building things on the side — dashboards that read the logs your tools already write, a SQL classroom on real MySQL, and small apps that work without an account.",
  email: "darshanpatel2608ce@gmail.com",
  github: "https://github.com/darshan260802",
  linkedin: "https://www.linkedin.com/in/darshan-patel-2608",
  resume: "assets/darshan-patel-resume.pdf",
  projects: [
    {
      id: "sql", name: "SQL Playground", kind: "Self-hosted web app", date: "Oct–Nov 2026",
      line: "A MySQL classroom: practise on 1.7M realistic rows, then break your own private copy.",
      short: "A MySQL classroom on real data",
      source: "MySQL 8 · 1.7M rows", stays: "your private copy",
      stats: [["1.7M", "rows"], ["33", "lessons"], ["136", "checked exercises"], ["~10s", "reset"]],
      points: [
        "Anyone can query e-commerce, HR and finance data read-only; signed-in learners get a private copy of the whole database where INSERT, CREATE, triggers and procedures all work.",
        "Exercises are checked against the real database — results compared, DML rolled back, DDL inspected.",
        "Sessions survive between runs: START TRANSACTION in one, ROLLBACK in the next.",
        "Separate layouts for desktop, tablet and phone, with friendly hints for classic MySQL errors."
      ],
      stack: ["Go", "MySQL 8", "React 19", "TypeScript", "CodeMirror 6", "Zustand"],
      shots: ["assets/sqlp-playground.jpg", "assets/sqlp-lesson.jpg", "assets/sqlp-mobile.jpg"],
      links: [["Source", "https://github.com/darshan260802/sql-playground"]],
      color: "#FFE14D", ink: "#121212"
    },
    {
      id: "claude", name: "Claude Dash", kind: "npm CLI", date: "Aug 2026",
      line: "See what your Claude Code sessions actually cost — and replay any of them in full.",
      short: "Cost and replay for Claude Code",
      source: "~/.claude/**/*.jsonl", stays: "127.0.0.1 only",
      stats: [["2.1.3", "on npm"], ["12", "pages"], ["0", "bytes sent by default"]],
      points: [
        "Reads the session logs Claude Code already writes; a file-watching indexer keeps the Live view current.",
        "Exact per-token cost from live pricing, deduped across multi-block turns and forked sessions.",
        "Full transcript replay — thinking, Bash output, Edit diffs, sub-agents — plus full-text search.",
        "Optional sharing over a Cloudflare tunnel behind an 8-character code, scoped to one session if you like."
      ],
      stack: ["React 19", "TypeScript", "Hono", "chokidar", "Recharts", "Tailwind 4"],
      install: "npx @darshanpatel2608/claude-dash@latest",
      shots: ["assets/claude-dash.jpg"],
      links: [["npm", "https://www.npmjs.com/package/@darshanpatel2608/claude-dash"], ["Source", "https://github.com/darshan260802/claude-dash"]],
      color: "#D9775A", ink: "#1a0f0b"
    },
    {
      id: "cursor", name: "cursor-dash", kind: "npm CLI", date: "Aug 2026",
      line: "Every Cursor chat, tool call and token — indexed read-only from the files Cursor keeps on disk.",
      short: "Every Cursor session, read-only",
      source: "Cursor's state.vscdb", stays: "read-only, local",
      stats: [["2.2.0", "on npm"], ["5", "local sources"], ["0", "writes"]],
      points: [
        "Reads five local stores without writing to any; a missing one dims a panel, not the app.",
        "Draws the context-window budget Cursor tracks but never shows, as a stacked meter at three scales.",
        "Every number is tagged measured, reported or estimated. Unknown models read \"unpriced\", never $0.",
        "No native deps: node:sqlite where available, pure-WASM SQLite otherwise."
      ],
      stack: ["React 19", "TypeScript", "Node", "node:sqlite", "sql.js", "Recharts"],
      install: "npx @darshanpatel2608/cursor-dash@latest",
      shots: ["assets/cursor-dash.jpg"],
      links: [["npm", "https://www.npmjs.com/package/@darshanpatel2608/cursor-dash"], ["Source", "https://github.com/darshan260802/cursor-dash"]],
      color: "#9B8CFF", ink: "#0f0c24"
    },
    {
      id: "unloop", name: "Unloop", kind: "Offline PWA", date: "Sep 2026",
      line: "Four tiny puzzle worlds for a five- or ten-minute break. No account, no streaks, no score.",
      short: "Puzzle breaks with no score",
      source: "localStorage", stays: "this device, offline",
      stats: [["4", "puzzle worlds"], ["5/10", "minute breaks"], ["0", "servers"]],
      points: [
        "Installable, offline-first Angular PWA — every lazy game is prefetched, so it works on a plane.",
        "Number Trail, Picross, Cargo Sort and Circuit, alone or as a shuffled break.",
        "The clock counts active play only; hints, undo and skip carry no penalty.",
        "No account, backend, ads, ranks or streaks. Everything lives in browser storage."
      ],
      stack: ["Angular 22", "TypeScript", "Service Worker", "Less", "Bun"],
      shots: [],
      links: [["Source", "https://github.com/darshan260802/unloop"]],
      color: "#7EAE8E", ink: "#1d1a2b"
    },
    {
      id: "drive", name: "Drive Gallery", kind: "Web app", date: "Jan 2026",
      line: "Paste a Google Drive folder link, get back a gallery worth sending to people.",
      short: "A Drive folder, made shareable",
      source: "a Google Drive folder", stays: "a link you share",
      stats: [["Live", "on Vercel"], ["1", "link to share"], ["3", "views: grid, lightbox, video"]],
      points: [
        "Turns a Drive folder into a short gallery link that opens as a real gallery, not a file list.",
        "Subfolders become breadcrumbs; photos open in a lightbox, videos play inline, anything downloads in a click.",
        "Big folders load page by page through the Drive API, cached with TanStack Query."
      ],
      stack: ["React", "Vite", "Material UI", "TanStack Query", "Firebase", "Vercel"],
      shots: [],
      links: [["Live app", "https://drive-gallary.vercel.app"], ["Source", "https://github.com/darshan260802/drive-gallary"]],
      color: "#5B8DEF", ink: "#0b1530"
    }
  ],
  experience: [
    {
      company: "Anblicks Inc.", role: "SDE-II, Engineering & AI", period: "Dec 2024 — Present",
      points: [
        "Own onboarding and document workflows in React/TypeScript for an enterprise dealership management system.",
        "Built an e-signature document-preparation module that automated contract generation.",
        "Shipped a Smart CRM dashboard that pulls a salesperson's day into one actionable view."
      ]
    },
    {
      company: "WebOccult Technologies", role: "Frontend Engineer", period: "Jan 2023 — Nov 2024",
      points: [
        "Built production Angular and React apps with TypeScript, Redux and RxJS.",
        "Published angular-video-controller and @darshanpatel2608/human-body-react to npm.",
        "Turned Figma into responsive, accessible interfaces with design and product."
      ]
    }
  ],
  packages: [
    ["@darshanpatel2608/claude-dash", "2.1.3", "https://www.npmjs.com/package/@darshanpatel2608/claude-dash"],
    ["@darshanpatel2608/cursor-dash", "2.2.0", "https://www.npmjs.com/package/@darshanpatel2608/cursor-dash"],
    ["@darshanpatel2608/human-body-react", "1.2.9", "https://www.npmjs.com/package/@darshanpatel2608/human-body-react"],
    ["angular-video-controller", "1.1.7", "https://www.npmjs.com/package/angular-video-controller"]
  ],
  stack: ["React", "TypeScript", "Angular", "Node.js", "NestJS", "Hono", "Go", "RxJS", "Redux", "Socket.IO", "MySQL", "PostgreSQL", "SQLite", "Tailwind", "Electron"],
  education: "B.Tech Computer Engineering, GTU · 2023 · CGPA 8.29"
};
