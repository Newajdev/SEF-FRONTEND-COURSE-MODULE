const data = [
  {
    phase: "Phase 1",
    title: "Web Fundamentals",
    color: "#3B8BD4",
    bg: "#E6F1FB",
    textColor: "#0C447C",
    modules: [
      {
        name: "Module 1 — Course Overview And Orientation",
        topics: [],
      },
      {
        name: "Module 2 — HTML5 Mastery",
        topics: [
          "Semantic HTML",
          "Forms",
          "Tables",
          "Accessibility",
          "SEO-friendly Structure",
        ],
      },
      {
        name: "Module 3 — CSS3 Mastery",
        topics: [
          "Selectors",
          "Box Model",
          "Flexbox",
          "Grid",
          "Animations",
          "Responsive Design",
        ],
      },
      {
        name: "Module 4 — Tailwind CSS",
        topics: ["Utility First CSS", "Responsive Design", "Dark Mode"],
      },
      {
        name: "Module 5 — Git & GitHub",
        topics: [
          "Git Basics",
          "Branching",
          "Pull Request",
          "Team Collaboration",
        ],
      },
    ],
    projects: ["Landing Page"],
  },
  {
    phase: "Phase 2",
    title: "UI/UX for Developers",
    color: "#D85A30",
    bg: "#FAECE7",
    textColor: "#712B13",
    modules: [
      {
        name: "Module 6 — UI/UX Fundamentals",
        topics: [
          "Design Principles",
          "Typography",
          "Color Theory",
          "Layout Systems",
          "User Psychology",
        ],
      },
      {
        name: "Module 7 — Figma for Developers",
        topics: [
          "Reading Figma Files",
          "Design Handoff",
          "Design System Understanding",
        ],
      },
    ],
    projects: ["Design System Mockup"],
  },
  {
    phase: "Phase 3",
    title: "Modern Frontend Foundation",
    color: "#1D9E75",
    bg: "#E1F5EE",
    textColor: "#085041",
    modules: [
      {
        name: "Module 8 — JavaScript (ES6+)",
        topics: [
          "Variables",
          "Functions",
          "Arrays",
          "Objects",
          "DOM Manipulation",
          "Async/Await",
          "Fetch API",
        ],
      },
      {
        name: "Module 9 — Advanced JavaScript",
        topics: [
          "Closures",
          "Scope",
          "Hoisting",
          "Event Loop",
          "Modules",
          "OOP",
          "Functional Programming",
        ],
      },
    ],
    projects: ["To-do App"],
  },
  {
    phase: "Phase 4",
    title: "React Ecosystem",
    color: "#7F77DD",
    bg: "#EEEDFE",
    textColor: "#3C3489",
    modules: [
      {
        name: "Module 10 — React Fundamentals",
        topics: ["Components", "Props", "State", "Hooks"],
      },
      {
        name: "Module 11 — Advanced React",
        topics: [
          "Context API",
          "Custom Hooks",
          "Performance Optimization",
          "Error Boundaries",
        ],
      },
      {
        name: "Module 12 — State Management",
        topics: ["Redux Toolkit"],
      },
    ],
    projects: ["React Dashboard"],
  },
  {
    phase: "Phase 5",
    title: "Professional Frontend Stack",
    color: "#D4537E",
    bg: "#FBEAF0",
    textColor: "#72243E",
    modules: [
      {
        name: "Module 13 — TypeScript",
        topics: ["Types", "Interfaces", "Generics", "React + TypeScript"],
      },
      {
        name: "Module 14 — Component Driven Development",
        topics: ["Shadcn UI", "Reusable Components", "Design Systems"],
      },
    ],
    projects: ["Component Library"],
  },
  {
    phase: "Phase 6",
    title: "Next.js",
    color: "#3B8BD4",
    bg: "#E6F1FB",
    textColor: "#0C447C",
    modules: [
      {
        name: "Module 15 — Next.js Fundamentals",
        topics: ["App Router", "Routing", "Layouts", "Server Components"],
      },
      {
        name: "Module 16 — Advanced Next.js",
        topics: [
          "Authentication",
          "Middleware",
          "SEO",
          "Image Optimization",
          "Caching",
        ],
      },
    ],
    projects: ["Next.js Portfolio"],
  },
  {
    phase: "Phase 7",
    title: "AI Integration",
    color: "#BA7517",
    bg: "#FAEEDA",
    textColor: "#633806",
    modules: [
      {
        name: "Module 17 — AI-Powered Development",
        topics: ["ChatGPT", "Claude", "Cursor AI"],
      },
      {
        name: "Module 18 — Prompt Engineering",
        topics: [
          "Code Generation",
          "Debugging Prompts",
          "Refactoring Prompts",
          "Doc Generation",
        ],
      },
      {
        name: "Module 19 — Building AI Features",
        topics: ["OpenAI API", "AI Chat Interface"],
      },
      {
        name: "Module 20 — AI Workflow Automation",
        topics: [
          "AI-assisted Coding",
          "AI Testing",
          "AI UI Generation",
          "AI Documentation",
        ],
      },
    ],
    projects: ["AI Chat Prototype"],
  },
  {
    phase: "Phase 8",
    title: "Backend Communication",
    color: "#1D9E75",
    bg: "#E1F5EE",
    textColor: "#085041",
    modules: [
      {
        name: "Module 21 — APIs & Data Fetching",
        topics: [
          "REST API",
          "Authentication",
          "JWT",
          "Cookies",
          "Axios",
          "TanStack Query",
        ],
      },
    ],
    projects: ["API-powered Blog"],
  },
  {
    phase: "Phase 9",
    title: "Testing & Quality",
    color: "#7F77DD",
    bg: "#EEEDFE",
    textColor: "#3C3489",
    modules: [
      {
        name: "Module 22 — Testing",
        topics: ["Unit Testing", "Integration Testing", "Debugging Techniques"],
      },
    ],
    projects: ["Test Suite Setup"],
  },
  {
    phase: "Phase 10",
    title: "Deployment & DevOps",
    color: "#888780",
    bg: "#F1EFE8",
    textColor: "#444441",
    modules: [
      {
        name: "Module 23 — Deployment",
        topics: ["Vercel", "Netlify"],
      },
    ],
    projects: ["Deploy Portfolio"],
  },
  {
    phase: "Phase 11",
    title: "Freelancing & Career",
    color: "#D85A30",
    bg: "#FAECE7",
    textColor: "#712B13",
    modules: [
      {
        name: "Module 24 — Career Track",
        topics: [
          "Fiverr Profile",
          "Upwork Profile",
          "Client Communication",
          "Proposal Writing",
          "Project Estimation",
          "Portfolio Creation",
        ],
      },
    ],
    projects: ["Freelancing Kit"],
  },
];

const container = document.getElementById("phases");
data.forEach((p) => {
  const card = document.createElement("div");
  card.className =
    "phase rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden";

  const modHTML = p.modules
    .map(
      (
        m,
      ) => `<div class="module rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <div class="module-name text-sm font-semibold text-slate-900 mb-3">${m.name}</div>
      <div class="topics flex flex-wrap gap-2">${m.topics
        .map(
          (t) =>
            `<span class="tag text-xs text-slate-600 bg-white border border-slate-200 rounded-full px-3 py-1">${t}</span>`,
        )
        .join("")}</div>
    </div>`,
    )
    .join("");

  const projectHTML = p.projects.length
    ? `<div class="mt-6 pt-5 border-t border-slate-200">
      <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 mb-3">Projects</p>
      <div class="projects flex flex-wrap gap-2">${p.projects
        .map(
          (project) =>
            `<span class="proj-tag text-xs font-semibold rounded-full px-3 py-1" style="background:${p.bg};color:${p.textColor};border:1px solid ${p.color}33">${project}</span>`,
        )
        .join("")}</div>
    </div>`
    : "";

  card.innerHTML = `<div class="phase-header flex flex-col sm:flex-row sm:items-center sm:gap-4 gap-3 p-5 sm:p-6 cursor-pointer bg-slate-50 hover:bg-slate-100 transition" onclick="toggle(this)">
      <span class="phase-badge text-[11px] font-semibold px-3 py-1 rounded-full" style="background:${p.bg};color:${p.textColor};border:1px solid ${p.color}40">${p.phase}</span>
      <span class="phase-title text-base sm:text-lg font-semibold text-slate-900 flex-1">${p.title}</span>
      <span class="phase-count text-sm text-slate-500">${p.modules.length} module${p.modules.length > 1 ? "s" : ""}</span>
      <span class="chevron text-xl text-slate-500 transition-transform duration-200">›</span>
    </div>
    <div class="phase-body hidden px-5 py-5 sm:px-6 sm:pb-6 bg-white">
      <div class="module-list space-y-4">${modHTML}</div>
      ${projectHTML}
    </div>`;

  container.appendChild(card);
});

function toggle(header) {
  const body = header.nextElementSibling;
  const chevron = header.querySelector(".chevron");
  const isOpen = !body.classList.toggle("hidden");
  chevron.style.transform = isOpen ? "rotate(90deg)" : "rotate(0deg)";
}
