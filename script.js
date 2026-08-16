/* =========================================================
   SEF FRONTEND DEVELOPMENT ROADMAP 2026
   Vanilla JavaScript Course Tracker
   ========================================================= */

const STORAGE_KEY = "sef_frontend_course_progress_v2";

/* =========================================================
   COURSE DATA
   ========================================================= */

const COURSE = [
  {
    phase: "Phase 1",
    title: "Web Fundamentals",
    project: "Responsive Landing Page",

    modules: [
      {
        id: 1,
        title: "Course Overview & Orientation",
        topics: [
          "Course roadmap & learning strategy",
          "How the modern web works",
          "Frontend developer responsibilities",
          "Development environment setup",
          "VS Code workflow",
          "Browser DevTools fundamentals",
          "How to practice effectively",
          "GitHub account & project workflow",
        ],
      },

      {
        id: 2,
        title: "HTML5 Mastery",
        topics: [
          "HTML document structure",
          "Semantic HTML",
          "Headings, paragraphs & text elements",
          "Links, images & media",
          "Lists & tables",
          "Forms & input types",
          "Form validation",
          "Accessibility & ARIA basics",
          "SEO-friendly HTML structure",
          "Meta tags & Open Graph",
        ],
      },

      {
        id: 3,
        title: "CSS3 Mastery",
        topics: [
          "CSS syntax & selectors",
          "Specificity & inheritance",
          "Box model",
          "Display & positioning",
          "Flexbox",
          "CSS Grid",
          "Typography & spacing",
          "Pseudo classes & elements",
          "Transitions & animations",
          "Responsive design",
          "Media queries",
          "CSS variables",
          "Modern CSS architecture",
        ],
      },

      {
        id: 4,
        title: "Tailwind CSS",
        topics: [
          "Utility-first CSS concept",
          "Tailwind installation & setup",
          "Layout utilities",
          "Spacing & sizing",
          "Typography utilities",
          "Responsive breakpoints",
          "Flexbox & Grid with Tailwind",
          "States & interactions",
          "Dark mode",
          "Reusable Tailwind patterns",
        ],
      },

      {
        id: 5,
        title: "Git & GitHub",
        topics: [
          "Git fundamentals",
          "Repository creation",
          "Commits & commit messages",
          "Branches",
          "Merge & conflict resolution",
          "Pull requests",
          "GitHub collaboration",
          "Git workflow for teams",
          "Rebase basics",
          "Professional Git workflow",
        ],
      },
    ],
  },

  {
    phase: "Phase 2",
    title: "UI/UX for Developers",
    project: "Design System Mockup",

    modules: [
      {
        id: 6,
        title: "UI/UX Fundamentals",
        topics: [
          "UI vs UX",
          "Design principles",
          "Visual hierarchy",
          "Typography",
          "Color theory",
          "Spacing systems",
          "Layout systems",
          "User psychology",
          "Responsive UX",
          "Accessibility-first design",
        ],
      },

      {
        id: 7,
        title: "Figma for Developers",
        topics: [
          "Understanding Figma interface",
          "Reading Figma files",
          "Frames & auto layout",
          "Components & variants",
          "Design tokens",
          "Responsive design interpretation",
          "Design handoff",
          "Developer measurements",
          "Assets & exports",
          "Building from Figma to code",
        ],
      },
    ],
  },

  {
    phase: "Phase 3",
    title: "Modern Frontend Foundation",
    project: "JavaScript Application",

    modules: [
      {
        id: 8,
        title: "JavaScript ES6+",
        topics: [
          "Variables & data types",
          "Operators & expressions",
          "Functions",
          "Arrays",
          "Array methods",
          "Objects",
          "Destructuring",
          "Spread & rest operators",
          "DOM manipulation",
          "Events & event delegation",
          "LocalStorage",
          "Promises",
          "Async/Await",
          "Fetch API",
          "JSON & API responses",
        ],
      },

      {
        id: 9,
        title: "Advanced JavaScript",
        topics: [
          "Scope",
          "Closures",
          "Hoisting",
          "Execution context",
          "This keyword",
          "Prototype & prototype chain",
          "OOP",
          "Modules",
          "Functional programming",
          "Event loop",
          "Microtasks & macrotasks",
          "Error handling",
          "Debouncing",
          "Throttling",
          "Browser APIs",
        ],
      },
    ],
  },

  {
    phase: "Phase 4",
    title: "React Ecosystem",
    project: "Production React Dashboard",

    modules: [
      {
        id: 10,
        title: "React Fundamentals",
        topics: [
          "Why React",
          "React project setup",
          "JSX",
          "Components",
          "Props",
          "State",
          "Event handling",
          "Conditional rendering",
          "List rendering & keys",
          "Forms",
          "Controlled components",
          "useState",
          "useEffect",
          "useRef",
          "Component composition",
        ],
      },

      {
        id: 11,
        title: "Advanced React",
        topics: [
          "Context API",
          "useReducer",
          "Custom hooks",
          "Lifting state up",
          "State architecture",
          "Error boundaries",
          "React DevTools",
          "Memoization",
          "useMemo",
          "useCallback",
          "Rendering optimization",
          "Component architecture",
          "Reusable patterns",
        ],
      },

      {
        id: 12,
        title: "State Management",
        topics: [
          "State management problems",
          "Local vs global state",
          "Context vs global state",
          "Redux fundamentals",
          "Redux Toolkit",
          "Slices",
          "Reducers",
          "Actions",
          "Selectors",
          "Async Redux",
          "Server state vs client state",
          "When to use Redux",
        ],
      },
    ],
  },

  {
    phase: "Phase 5",
    title: "Professional Frontend Stack",
    project: "Reusable Component Library",

    modules: [
      {
        id: 13,
        title: "TypeScript",
        topics: [
          "Why TypeScript",
          "Primitive types",
          "Type aliases",
          "Interfaces",
          "Union types",
          "Intersection types",
          "Literal types",
          "Type narrowing",
          "Generics",
          "Utility types",
          "Partial, Pick & Omit",
          "Record",
          "unknown & never",
          "Function typing",
          "React + TypeScript",
          "Typed API responses",
        ],
      },

      {
        id: 14,
        title: "Component Driven Development",
        topics: [
          "Component architecture",
          "Reusable components",
          "Design systems",
          "Shadcn UI",
          "Component variants",
          "Composition patterns",
          "Reusable forms",
          "Design tokens",
          "Accessibility in components",
          "Component documentation",
          "Folder architecture",
          "Scalable UI patterns",
        ],
      },
    ],
  },

  {
    phase: "Phase 6",
    title: "Next.js",
    project: "Production Next.js SaaS",

    modules: [
      {
        id: 15,
        title: "Next.js Fundamentals",
        topics: [
          "Why Next.js",
          "App Router",
          "Project structure",
          "Layouts",
          "Pages",
          "Nested routes",
          "Dynamic routes",
          "Route groups",
          "Server Components",
          "Client Components",
          "Loading UI",
          "Error UI",
          "Not Found pages",
        ],
      },

      {
        id: 16,
        title: "Advanced Next.js",
        topics: [
          "Data fetching",
          "Server Actions",
          "Route Handlers",
          "Authentication",
          "Authorization",
          "Middleware",
          "Metadata API",
          "SEO",
          "Image optimization",
          "Font optimization",
          "Caching",
          "Revalidation",
          "Streaming",
          "Suspense",
          "Environment variables",
        ],
      },
    ],
  },

  {
    phase: "Phase 7",
    title: "AI Integration",
    project: "AI-Powered Application",

    modules: [
      {
        id: 17,
        title: "AI-Powered Development",
        topics: [
          "AI-assisted development",
          "ChatGPT for developers",
          "Claude for developers",
          "Cursor AI",
          "GitHub Copilot",
          "AI debugging",
          "AI code review",
          "AI refactoring",
          "AI documentation",
          "Responsible AI usage",
        ],
      },

      {
        id: 18,
        title: "Prompt Engineering",
        topics: [
          "Prompt fundamentals",
          "Context engineering",
          "Role & instruction design",
          "Code generation prompts",
          "Debugging prompts",
          "Refactoring prompts",
          "Documentation prompts",
          "Structured output prompts",
          "Few-shot prompting",
          "AI workflow design",
        ],
      },

      {
        id: 19,
        title: "Building AI Features",
        topics: [
          "AI application architecture",
          "OpenAI API fundamentals",
          "API key security",
          "Chat interfaces",
          "Streaming responses",
          "Conversation history",
          "Structured outputs",
          "Function calling",
          "Error handling",
          "AI UX patterns",
          "Token & cost awareness",
        ],
      },

      {
        id: 20,
        title: "AI Workflow Automation",
        topics: [
          "AI-assisted coding workflows",
          "AI testing workflows",
          "AI UI generation",
          "AI documentation",
          "AI code review",
          "Prompt libraries",
          "Developer productivity workflows",
          "AI automation patterns",
          "Prompt injection basics",
          "AI data privacy basics",
        ],
      },
    ],
  },

  {
    phase: "Phase 8",
    title: "Backend Communication",
    project: "API-Powered Application",

    modules: [
      {
        id: 21,
        title: "APIs & Data Fetching",
        topics: [
          "HTTP fundamentals",
          "REST API concepts",
          "HTTP methods",
          "HTTP status codes",
          "Request & response",
          "Headers",
          "JSON",
          "Fetch API",
          "Axios",
          "Authentication",
          "JWT",
          "Cookies",
          "Access & refresh tokens",
          "CORS",
          "TanStack Query",
          "Caching & invalidation",
          "Pagination",
          "Search & filtering",
          "Loading & error states",
          "Optimistic updates",
        ],
      },
    ],
  },

  {
    phase: "Phase 9",
    title: "Testing & Quality",
    project: "Production Test Suite",

    modules: [
      {
        id: 22,
        title: "Testing",
        topics: [
          "Why testing matters",
          "Testing pyramid",
          "Unit testing",
          "Vitest / Jest",
          "Component testing",
          "React Testing Library",
          "Integration testing",
          "Mocking APIs",
          "Test cases",
          "Debugging techniques",
          "Coverage",
          "End-to-end testing",
          "Playwright",
          "CI testing",
        ],
      },
    ],
  },

  {
    phase: "Phase 10",
    title: "Deployment & DevOps",
    project: "Production Deployment",

    modules: [
      {
        id: 23,
        title: "Deployment",
        topics: [
          "Production builds",
          "Environment variables",
          "Vercel",
          "Netlify",
          "Custom domains",
          "DNS basics",
          "HTTPS",
          "Deployment previews",
          "GitHub Actions",
          "CI/CD fundamentals",
          "Build logs",
          "Monitoring",
          "Rollback strategies",
          "Production debugging",
          "Frontend performance",
          "Core Web Vitals",
          "LCP",
          "CLS",
          "INP",
          "Code splitting & lazy loading",
        ],
      },
    ],
  },

  {
    phase: "Phase 11",
    title: "Freelancing & Career",
    project: "Freelancing Career Kit",

    modules: [
      {
        id: 24,
        title: "Career Track",
        topics: [
          "Frontend developer career roadmap",
          "Portfolio strategy",
          "GitHub profile",
          "LinkedIn profile",
          "Fiverr profile",
          "Upwork profile",
          "Client discovery",
          "Requirement gathering",
          "Client communication",
          "Proposal writing",
          "Project estimation",
          "Pricing strategy",
          "Scope definition",
          "Milestones",
          "Revision management",
          "Project handoff",
          "Client retention",
          "Maintenance contracts",
          "Professional communication",
          "Freelancing workflow",
        ],
      },
    ],
  },
];

/* =========================================================
   FLATTEN COURSE
   ========================================================= */

const modules = COURSE.flatMap((phase) =>
  phase.modules.map((module) => ({
    ...module,
    phase: phase.phase,
    phaseTitle: phase.title,
    project: phase.project,
  })),
);

const totalLessons = modules.reduce(
  (total, module) => total + module.topics.length,
  0,
);

/* =========================================================
   STATE
   ========================================================= */

const defaultState = {
  completedTopics: {},
  currentModule: 1,
  currentTopic: 0,
  theme: "dark",
};

let state = loadState();

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return { ...defaultState };
    }

    return {
      ...defaultState,
      ...JSON.parse(saved),
    };
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/* =========================================================
   HELPERS
   ========================================================= */

function getModule(moduleId) {
  return modules.find((module) => module.id === moduleId);
}

function getPhaseForModule(moduleId) {
  return COURSE.find((phase) =>
    phase.modules.some((module) => module.id === moduleId),
  );
}

function topicKey(moduleId, topicIndex) {
  return `${moduleId}-${topicIndex}`;
}

function isTopicCompleted(moduleId, topicIndex) {
  return Boolean(state.completedTopics[topicKey(moduleId, topicIndex)]);
}

function getModuleCompletedCount(moduleId) {
  const module = getModule(moduleId);

  return module.topics.filter((_, index) => isTopicCompleted(moduleId, index))
    .length;
}

function isModuleCompleted(moduleId) {
  const module = getModule(moduleId);

  return module && getModuleCompletedCount(moduleId) === module.topics.length;
}

function getOverallCompletedCount() {
  return Object.keys(state.completedTopics).length;
}

function getOverallProgress() {
  if (!totalLessons) return 0;

  return Math.round((getOverallCompletedCount() / totalLessons) * 100);
}

function getFirstIncomplete() {
  for (const module of modules) {
    for (let i = 0; i < module.topics.length; i++) {
      if (!isTopicCompleted(module.id, i)) {
        return {
          moduleId: module.id,
          topicIndex: i,
        };
      }
    }
  }

  return null;
}

function getCurrentPosition() {
  const incomplete = getFirstIncomplete();

  if (!incomplete) {
    return {
      moduleId: modules[modules.length - 1].id,
      topicIndex: modules[modules.length - 1].topics.length - 1,
    };
  }

  return incomplete;
}

/* =========================================================
   PAGE NAVIGATION
   ========================================================= */

function showPage(pageId) {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active");
  });

  const page = document.getElementById(pageId);

  if (page) {
    page.classList.add("active");
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

/* =========================================================
   HOME
   ========================================================= */

function renderHome() {
  const progress = getOverallProgress();
  const completed = getOverallCompletedCount();

  document.getElementById("homeProgressPercent").textContent = `${progress}%`;

  document.getElementById("homeProgressBar").style.width = `${progress}%`;

  document.getElementById("homeCompletedText").textContent =
    `${completed} of ${totalLessons} lessons completed`;

  document.getElementById("homeTopicCount").textContent = totalLessons;

  document.getElementById("structureProgress").textContent = `${progress}%`;

  const ring = document.getElementById("homeProgressRing");

  ring.style.background = `
    radial-gradient(
      circle at center,
      var(--surface) 58%,
      transparent 59%
    ),
    conic-gradient(
      var(--accent) ${progress * 3.6}deg,
      var(--surface-3) ${progress * 3.6}deg
    )
  `;

  ring.querySelector("span").textContent = `${progress}%`;

  const current = getFirstIncomplete();

  if (!current) {
    document.getElementById("homeCurrentModule").textContent =
      "Course Completed";

    document.getElementById("homeNextLesson").textContent = "Congratulations!";

    document.getElementById("homeNextTopic").textContent =
      "You have completed the entire curriculum.";
  } else {
    const module = getModule(current.moduleId);

    document.getElementById("homeCurrentModule").textContent =
      `Module ${module.id}`;

    document.getElementById("homeNextLesson").textContent = module.title;

    document.getElementById("homeNextTopic").textContent =
      module.topics[current.topicIndex];
  }
}

/* =========================================================
   CONTINUE COURSE
   ========================================================= */

function continueCourse() {
  const current = getFirstIncomplete();

  if (!current) {
    showPage("completePage");

    document.getElementById("finalLessons").textContent = totalLessons;

    return;
  }

  state.currentModule = current.moduleId;
  state.currentTopic = current.topicIndex;

  saveState();

  renderCourse();

  showPage("coursePage");
}

/* =========================================================
   STRUCTURE
   ========================================================= */

function renderStructure() {
  const container = document.getElementById("phaseContainer");

  container.innerHTML = "";

  COURSE.forEach((phase, phaseIndex) => {
    const phaseCard = document.createElement("div");

    phaseCard.className = "phase-card";

    const totalPhaseLessons = phase.modules.reduce(
      (sum, module) => sum + module.topics.length,
      0,
    );

    const completedPhaseLessons = phase.modules.reduce(
      (sum, module) => sum + getModuleCompletedCount(module.id),
      0,
    );

    phaseCard.innerHTML = `

      <div class="phase-header">

        <span class="phase-number">
          ${String(phaseIndex + 1).padStart(2, "0")}
        </span>

        <div>
          <h3>${phase.title}</h3>

          <p>
            ${phase.modules.length}
            module${phase.modules.length > 1 ? "s" : ""}
            ·
            ${totalPhaseLessons}
            lessons
          </p>
        </div>

        <span class="phase-meta">
          ${completedPhaseLessons}/${totalPhaseLessons}
        </span>

        <span class="phase-chevron">
          →
        </span>

      </div>

      <div class="phase-body">

        <div class="module-grid">

          ${phase.modules
            .map((module) => {
              const completed = getModuleCompletedCount(module.id);

              const percent = Math.round(
                (completed / module.topics.length) * 100,
              );

              return `

              <div
                class="structure-module"
                data-module-id="${module.id}"
              >

                <div class="module-top">

                  <strong>
                    Module ${module.id} —
                    ${module.title}
                  </strong>

                  <span class="module-progress">
                    ${percent}%
                  </span>

                </div>

                <p>
                  ${module.topics.length} structured lessons
                </p>

                <span class="project-tag">
                  Project: ${phase.project}
                </span>

              </div>

            `;
            })
            .join("")}

        </div>

      </div>

    `;

    phaseCard.querySelector(".phase-header").addEventListener("click", () => {
      phaseCard.classList.toggle("open");
    });

    phaseCard.querySelectorAll(".structure-module").forEach((moduleCard) => {
      moduleCard.addEventListener("click", () => {
        const moduleId = Number(moduleCard.dataset.moduleId);

        openModule(moduleId);
      });
    });

    container.appendChild(phaseCard);
  });
}

/* =========================================================
   OPEN MODULE
   ========================================================= */

function openModule(moduleId) {
  const module = getModule(moduleId);

  if (!module) return;

  const completedCount = getModuleCompletedCount(moduleId);

  let topicIndex = 0;

  for (let i = 0; i < module.topics.length; i++) {
    if (!isTopicCompleted(moduleId, i)) {
      topicIndex = i;
      break;
    }

    topicIndex = i;
  }

  state.currentModule = moduleId;
  state.currentTopic = topicIndex;

  saveState();

  renderCourse();

  showPage("coursePage");
}

/* =========================================================
   COURSE VIEW
   ========================================================= */

function renderCourse() {
  const module = getModule(state.currentModule);

  if (!module) return;

  const phase = getPhaseForModule(state.currentModule);

  const currentTopic = state.currentTopic;

  const completedCount = getModuleCompletedCount(module.id);

  const moduleComplete = isModuleCompleted(module.id);

  document.getElementById("coursePhaseLabel").textContent =
    phase.phase.toUpperCase();

  document.getElementById("courseModuleTitle").textContent =
    `Module ${module.id} — ${module.title}`;

  document.getElementById("coursePhaseTitle").textContent = phase.title;

  document.getElementById("moduleTopicProgress").textContent =
    `${completedCount} / ${module.topics.length}`;
  renderTopics(module);

  renderCourseProgress();

  renderCompletion(moduleComplete);

  renderNavigation();
}

function renderNavigation() {
  const prevBtn = document.getElementById("previousModuleBtn");
  const nextBottomBtn = document.getElementById("nextModuleBottomBtn");
  const nextBannerBtn = document.getElementById("nextModuleBtn");

  const hasPrevious = modules.some((m) => m.id === state.currentModule - 1);
  const moduleComplete = isModuleCompleted(state.currentModule);

  if (prevBtn) {
    prevBtn.disabled = !hasPrevious;
    prevBtn.classList.toggle("disabled", !hasPrevious);
  }

  if (nextBottomBtn) {
    nextBottomBtn.disabled = !moduleComplete;
    nextBottomBtn.classList.toggle("disabled", !moduleComplete);
  }

  if (nextBannerBtn) {
    nextBannerBtn.disabled = !moduleComplete;
    nextBannerBtn.classList.toggle("disabled", !moduleComplete);
  }
}
function renderTopics(module) {
  const list = document.getElementById("topicList");

  list.innerHTML = "";

  const currentIndex = state.currentTopic;

  const nextIncomplete = getFirstIncomplete();

  module.topics.forEach((topic, index) => {
    const completed = isTopicCompleted(module.id, index);

    const isCurrent = index === currentIndex;

    const isLocked =
      !completed &&
      nextIncomplete &&
      (module.id > nextIncomplete.moduleId ||
        (module.id === nextIncomplete.moduleId &&
          index > nextIncomplete.topicIndex));

    const item = document.createElement("div");

    item.className =
      "topic-item" +
      (completed ? " completed" : "") +
      (isCurrent ? " current" : "") +
      (isLocked ? " locked" : "");

    item.innerHTML = `

      <span class="topic-index">
        ${String(index + 1).padStart(2, "0")}
      </span>

      <span class="topic-check">
        ${completed ? "✓" : ""}
      </span>

      <span class="topic-name">
        ${topic}
      </span>

      ${
        isCurrent && !completed
          ? `<span class="topic-current-label">
               CURRENT
             </span>`
          : ""
      }

    `;

    if (!isLocked) {
      item.addEventListener("click", () => {
        if (completed) {
          state.currentTopic = index;
          saveState();
          renderCourse();

          return;
        }

        completeTopic(module.id, index);
      });
    }

    list.appendChild(item);
  });
}

function renderCourseProgress() {
  const progress = getOverallProgress();

  document.getElementById("courseProgressPercent").textContent = `${progress}%`;

  document.getElementById("courseProgressBar").style.width = `${progress}%`;
}

function renderCompletion(moduleComplete) {
  const banner = document.getElementById("completionBanner");

  if (moduleComplete) {
    banner.classList.remove("hidden");
  } else {
    banner.classList.add("hidden");
  }
}

/* =========================================================
   COMPLETE TOPIC
   ========================================================= */

function completeTopic(moduleId, topicIndex) {
  if (isTopicCompleted(moduleId, topicIndex)) {
    return;
  }

  state.completedTopics[topicKey(moduleId, topicIndex)] = true;

  saveState();

  showToast("Lesson completed");

  const module = getModule(moduleId);

  /*
   Find next topic
  */

  if (topicIndex + 1 < module.topics.length) {
    state.currentModule = moduleId;
    state.currentTopic = topicIndex + 1;
  } else {
    /*
      Module completed.
      Move to next module automatically.
    */

    const nextModule = modules.find((item) => item.id === moduleId + 1);

    if (nextModule) {
      state.currentModule = nextModule.id;

      state.currentTopic = 0;
    } else {
      /*
        Entire course completed
      */

      saveState();

      renderHome();

      setTimeout(() => {
        document.getElementById("finalLessons").textContent = totalLessons;

        showPage("completePage");
      }, 500);

      return;
    }
  }

  saveState();

  renderCourse();
}

/* =========================================================
   NAVIGATION
   ========================================================= */

function goPreviousModule() {
  const previous = modules.find(
    (module) => module.id === state.currentModule - 1,
  );

  if (!previous) return;

  /*
    Previous module is allowed for review.
  */

  state.currentModule = previous.id;

  state.currentTopic = previous.topics.length - 1;

  saveState();

  renderCourse();
}

function goNextModule() {
  const current = getModule(state.currentModule);

  if (!isModuleCompleted(current.id)) {
    showToast("Complete this module first");

    return;
  }

  const next = modules.find((module) => module.id === current.id + 1);

  if (!next) {
    showPage("completePage");

    return;
  }

  state.currentModule = next.id;

  state.currentTopic = 0;

  saveState();

  renderCourse();
}

/* =========================================================
   TOAST
   ========================================================= */

let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.querySelector("p").textContent = message;

  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
}

/* =========================================================
   THEME
   ========================================================= */

function applyTheme() {
  if (state.theme === "light") {
    document.documentElement.style.setProperty("--bg", "#f5f5f5");

    document.documentElement.style.setProperty("--surface", "#ffffff");

    document.documentElement.style.setProperty("--surface-2", "#f1f1f1");

    document.documentElement.style.setProperty("--surface-3", "#e5e5e5");

    document.documentElement.style.setProperty("--text", "#111111");

    document.documentElement.style.setProperty("--muted", "#666666");

    document.getElementById("themeToggle").textContent = "☀";
  } else {
    document.documentElement.style.setProperty("--bg", "#070707");

    document.documentElement.style.setProperty("--surface", "#101010");

    document.documentElement.style.setProperty("--surface-2", "#151515");

    document.documentElement.style.setProperty("--surface-3", "#1b1b1b");

    document.documentElement.style.setProperty("--text", "#f5f5f5");

    document.documentElement.style.setProperty("--muted", "#969696");

    document.getElementById("themeToggle").textContent = "☾";
  }
}

/* =========================================================
   EVENT LISTENERS
   ========================================================= */

function initEventListeners() {
  const continueBtn = document.getElementById("continueBtn");
  if (continueBtn) continueBtn.addEventListener("click", continueCourse);

  const structureBtn = document.getElementById("structureBtn");
  if (structureBtn)
    structureBtn.addEventListener("click", () => {
      renderStructure();
      showPage("structurePage");
    });

  const courseStructureBtn = document.getElementById("courseStructureBtn");
  if (courseStructureBtn)
    courseStructureBtn.addEventListener("click", () => {
      renderStructure();
      showPage("structurePage");
    });

  const courseHomeBtn = document.getElementById("courseHomeBtn");
  if (courseHomeBtn)
    courseHomeBtn.addEventListener("click", () => {
      renderHome();
      showPage("homePage");
    });

  const previousModuleBtn = document.getElementById("previousModuleBtn");
  if (previousModuleBtn)
    previousModuleBtn.addEventListener("click", goPreviousModule);

  const nextModuleBottomBtn = document.getElementById("nextModuleBottomBtn");
  if (nextModuleBottomBtn)
    nextModuleBottomBtn.addEventListener("click", goNextModule);

  const nextModuleBtn = document.getElementById("nextModuleBtn");
  if (nextModuleBtn) nextModuleBtn.addEventListener("click", goNextModule);

  const completeHomeBtn = document.getElementById("completeHomeBtn");
  if (completeHomeBtn)
    completeHomeBtn.addEventListener("click", () => {
      renderHome();
      showPage("homePage");
    });

  const reviewCourseBtn = document.getElementById("reviewCourseBtn");
  if (reviewCourseBtn)
    reviewCourseBtn.addEventListener("click", () => {
      renderStructure();
      showPage("structurePage");
    });

  const pageButtons = document.querySelectorAll("[data-page]");
  if (pageButtons && pageButtons.length) {
    pageButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const page = button.dataset.page;

        if (page === "homePage") {
          renderHome();
        }

        showPage(page);
      });
    });
  }

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle)
    themeToggle.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";

      saveState();
      applyTheme();
    });
}

initEventListeners();

/* =========================================================
   INITIALIZE
   ========================================================= */

applyTheme();

renderHome();

renderStructure();
