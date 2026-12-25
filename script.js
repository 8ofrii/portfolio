/* ==========================================================================
   Mahmoud Abd El-Ghaffar — AI Product Engineer Portfolio Engine
   Features: Case Study Cards & Modal, Search & Filter, Dual Frosted Themes
   ========================================================================== */

const projectsData = [
  {
    id: "smart-task-assistant",
    title: "Smart Task Assistant",
    subtitle: "Technical Assessment Project — PostgreSQL RBAC & Arabic/English NLP",
    category: "public",
    statusClass: "status-public",
    statusBadge: "Technical Assessment • Open Source",
    icon: "fa-solid fa-shield-halved",
    desc: "Open-source engineering assessment built with TypeScript and PostgreSQL. Isolates the LLM from business execution rules by enforcing deterministic Role-Based Access Control (RBAC), audit logging, and Arabic/English scheduling logic.",
    techStack: ["TypeScript", "PostgreSQL", "RBAC Security", "Zod & Luxon", "Arabic/English NLP", "Vitest (29 Tests)"],
    links: {
      github: "https://github.com/8ofrii/smart-task-assistant"
    },
    details: {
      overview: "A role-evaluation technical assessment application demonstrating safe AI product engineering where business rules, user roles, and data boundaries are enforced deterministically at the database and service layers rather than trusting LLM prompts.",
      problem: "AI assistants connected directly to operational tools can hallucinate policy answers, execute unauthorized cross-department actions, or fall victim to prompt-injection privilege escalation.",
      solution: [
        "Deterministic Authorization Layer: Role checks (Employee, Supervisor, Manager) and department scopes are validated in TypeScript and PostgreSQL before any task query or assignment runs.",
        "Prompt Injection Protection: User identity is resolved exclusively from the database employee record, neutralizing instructions attempting to claim elevated roles.",
        "Bilingual Scheduling & Policy Q&A: Handles natural Arabic and English task phrases, applies Friday-to-Saturday schedule rollover rules, and refuses to invent policy answers outside documented facts.",
        "Audit Logging & Web UI: Tracks allowed and blocked operations in an audit_logs table with an interactive dual-language (RTL/LTR) and dark/light assessment web interface."
      ],
      challenges: "Preventing LLM ambiguity on relative dates and colloquial Arabic employee names while keeping authorization strictly deterministic and verifiable.",
      testing: "Documented with 29 automated tests (Vitest) covering the 10 official evaluation scenarios (T01–T10), authorization boundaries, date rollover logic, and policy answers grounded in documented facts.",
      responsibilities: "End-to-end assessment ownership: architecture design, PostgreSQL schema setup, TypeScript authorization services, bilingual UI implementation, cost modeling (DECISIONS.md), and automated test verification.",
      status: "Open-Source Technical Assessment Project — Source code and documentation available on GitHub (not hosted as a live production service)."
    }
  },
  {
    id: "ai-workflow-monetization",
    title: "AI Workflow Creation & Monetization System",
    subtitle: "Automated Flowise Chatflow & Agent Flow Builder via Platform APIs",
    category: "internal",
    statusClass: "status-internal",
    statusBadge: "Internal • Unpublished",
    icon: "fa-solid fa-diagram-project",
    desc: "Internal R&D system enabling users to describe a business problem in natural language, select an LLM and API key mode (user-provided or platform-managed for monetization), and programmatically generate Flowise Chatflows or Agent Flows.",
    techStack: ["Flowise APIs", "REST Integration", "LLM Selection", "API Key Monetization", "MicroMind Integration"],
    links: {},
    details: {
      overview: "An internal MicroMind development project built to lower the barrier for creating AI agent workflows while supporting platform-managed API monetization.",
      problem: "Non-technical users struggle to assemble node graphs manually inside visual builders like Flowise, configure model credentials, and wire resulting endpoints into their applications.",
      solution: [
        "Natural Language Problem Intake: Users describe their business need and provide a workflow/chatflow name; the system determines an appropriate workflow structure.",
        "LLM & Credential Routing: Supports selecting a preferred LLM model and choosing between a personal API key or a platform-managed key tied to a monetization mechanism.",
        "Programmatic Flowise API Orchestration: Researched Flowise API documentation and endpoints to create Chatflows and Agent Flows dynamically.",
        "Direct Integration Output: Returns a ready-to-use Chatflow ID for immediate use inside MicroMind or external application integration."
      ],
      challenges: "Mapping Flowise API payload schemas and authentication requirements accurately across both Chatflows and Agent Flows, and debugging payload validation errors during integration.",
      testing: "Completed comprehensive endpoint testing verifying Chatflow/Agent Flow creation payloads, API key handling, and Chatflow ID retrieval.",
      responsibilities: "Independently led technical implementation end-to-end: researched Flowise APIs, identified required endpoints and parameters, built frontend/backend integration logic, troubleshot API issues, and completed endpoint testing.",
      status: "Internal Development Project — Endpoint testing completed; not publicly published or launched."
    }
  },
  {
    id: "ai-data-agent-reporting",
    title: "AI Data Agent & Report Bot",
    subtitle: "Conversational Database Querying & Automated Business Reporting",
    category: "internal",
    statusClass: "status-internal",
    statusBadge: "Internal • Anonymized",
    icon: "fa-solid fa-chart-pie",
    desc: "Internal conversational AI tools enabling business users to ask natural-language questions, retrieve relevant records from relational business databases, and receive formatted analytical reports.",
    techStack: ["AI Agents", "Conversational BI", "PostgreSQL / MySQL", "Database Connectivity", "Web Interface"],
    links: {},
    details: {
      overview: "Anonymized internal MicroMind initiative focused on giving operations and business teams conversational access to structured business data and automated report generation.",
      problem: "Business teams regularly needed ad-hoc answers and reports from company databases without waiting on manual database queries or static report exports.",
      solution: [
        "Report Bot Interface: Accepted user prompts in natural language and generated structured report responses.",
        "Database-Connected Data Agent: Interpreted natural-language intent, queried connected business database tables, and retrieved matching operational records.",
        "Human-Readable Formatting: Transformed raw database outputs into concise summaries and organized tables for non-technical readers."
      ],
      challenges: "Ensuring natural-language interpretations mapped cleanly to real relational tables while formatting multi-row database responses clearly for end users.",
      testing: "Conducted functional conversational testing against business database scenarios to validate query retrieval and response formatting.",
      responsibilities: "Collaborated on requirements analysis, database connectivity logic, prompt/agent workflow refinement, debugging, and functional testing.",
      status: "Internal Enterprise Work — Anonymized to protect confidential company and client details."
    }
  },
  {
    id: "enterprise-integrations-nodes",
    title: "Enterprise Integrations & Custom Platform Nodes",
    subtitle: "Extending Automation Platforms with Native Connectors & API Workflows",
    category: "platform",
    statusClass: "status-platform",
    statusBadge: "Platform Engineering",
    icon: "fa-solid fa-plug",
    desc: "Built, restructured, and refined 30+ custom workflow and integration nodes inside the platform runtime, and implemented API/webhook integrations alongside internal pipelines supporting ~30 companies.",
    techStack: ["30+ Custom Nodes", "REST APIs", "Webhooks", "OAuth 2.0", "Google Workspace / M365", "HubSpot"],
    links: {},
    details: {
      overview: "Core platform engineering and enterprise integration work at AI MicroMind (anonymized) alongside internal workflow automation dating back to 2021.",
      problem: "Workflow automation platforms require ongoing customization, well-structured node hierarchies, new node actions, and reliable third-party API connectivity to support real business operations without repetitive manual overhead.",
      solution: [
        "30+ Custom Platform Nodes: Built new nodes from scratch, enhanced existing node actions, and iteratively restructured node tiers (~10 nodes per iteration) inside the platform runtime while resolving edge-case bugs.",
        "Enterprise & Workspace Integrations: Worked on integrations spanning Google Workspace, Microsoft 365, HubSpot CRM, WhatsApp integration initiatives, and relational databases.",
        "Event-Driven Internal Automations (Since 2021): Built internal Zapier, Make, n8n, Teamwork, and Teamwork Desk automations supporting workflows across ~30 companies using webhooks, comment triggers, and dynamic variable mapping (task IDs, owners, names) to reduce repetitive manual work."
      ],
      challenges: "Distinguishing documentation gaps in external APIs, handling OAuth2 authentication flows, and debugging webhook payload mismatches across third-party systems.",
      testing: "Verified node actions, webhook triggers, authentication handshakes, and payload mappings across staging test runs.",
      responsibilities: "Researched API documentation, implemented node modifications and custom integrations using AI-assisted workflows, reviewed generated code, resolved bugs, and helped teammates troubleshoot issues.",
      status: "Internal & Platform Engineering Experience — Anonymized across client/internal environments."
    }
  },
  {
    id: "hesaby-construction-accounting",
    title: "Hesaby — Construction Accounting Platform",
    subtitle: "Accounting & Operations Built for Egyptian Contracting Companies",
    category: "web",
    statusClass: "status-web",
    statusBadge: "Live Product • AI MicroMind",
    icon: "fa-solid fa-calculator",
    desc: "Live accounting platform for Egyptian construction companies: receipt OCR in Arabic and English, safes and custody, daily site reports, payroll and draws, inventory, approvals and bank matching.",
    techStack: ["React", "Node.js", "PostgreSQL", "Prisma", "Receipt OCR", "Arabic / English"],
    links: { github: "https://github.com/8ofrii/Engineers-Management", live: "https://hesaby.aimicromind.com" },
    details: {
      overview: "Hesaby is a live product by AI MicroMind built around how Egyptian contracting companies actually run their books: expenses are captured from photographed receipts, cash sits in safes and employee custody, and site activity is recorded through daily reports.",
      problem: "Construction accounting is usually forced into generic tools that do not model safes, custody, subcontractor draws, daily site reports or Arabic receipts, so teams fall back to spreadsheets and paper.",
      solution: [
        "Receipt OCR: Photograph a receipt and extract its data in Arabic or English, including VAT details, instead of typing every expense by hand.",
        "Safes & Custody: Track cash safes, employee custody and approvals so money movements stay accountable.",
        "Site Operations: Daily site reports (DSR), payroll and draws, inventory and bank matching in one system."
      ],
      challenges: "Modelling construction-specific money flows — safes, custody, draws and approvals — while keeping data entry fast enough for site teams working from receipts and daily reports.",
      testing: "Exercised the live product flows end to end, from receipt capture and OCR review through approvals, payroll and bank matching.",
      responsibilities: "Product and engineering work on the Hesaby platform at AI MicroMind, from requirements and data modelling to the web application and deployment.",
      status: "Live Product — Available at hesaby.aimicromind.com."
    }
  },
  {
    id: "meem-digital-invitations",
    title: "MEEM — Digital Wedding Invitations",
    subtitle: "Bilingual Invitation Experience with Live Personalisation",
    category: "web",
    statusClass: "status-web",
    statusBadge: "Live Product • Render Deployed",
    icon: "fa-solid fa-envelope-open-text",
    desc: "Digital wedding and celebration invitations for Egypt in Arabic, English or both, with curated designs, a live try-it-with-your-names preview, optional QR add-ons and WhatsApp ordering.",
    techStack: ["HTML5 & CSS3", "JavaScript", "Arabic / English RTL", "QR Add-Ons", "Render"],
    links: { github: "https://github.com/8ofrii/meem-invitations", live: "https://Meem-invitations.onrender.com" },
    details: {
      overview: "MEEM is a live digital invitation service for weddings, katb ketab, engagements and henna nights, presenting each invitation as an animated, bilingual experience guests open from a link.",
      problem: "Couples want invitations that feel personal and premium, work in Arabic and English, and are easy to share — without printing, delivery or guests installing an app.",
      solution: [
        "Curated Collections: Designs across luxury, floral, minimal, royal, Arabic romantic, liquid glass, video and silent-card styles.",
        "Live Personalisation Studio: Couples preview a design with their own names, date, venue, colours, song and photo before ordering.",
        "Optional Add-Ons: QR guest camera, VIP gate QR and table seating passes, voice guestbook and vertical reels video, ordered through WhatsApp."
      ],
      challenges: "Keeping rich motion, music and bilingual RTL layouts smooth on guests phones while the site stays a lightweight zero-build static deployment.",
      testing: "Checked the live collections, personalisation preview and add-on flows across desktop and mobile viewports.",
      responsibilities: "Designed and built the MEEM site, invitation templates, personalisation preview and ordering flow, and deployed it on Render.",
      status: "Live Product — Available at Meem-invitations.onrender.com."
    }
  },
  {
    id: "web-applications-dashboards",
    title: "Web Applications & Operations Dashboards",
    subtitle: "Responsive Frontends Connected to Backend Services & Cloud Hosting",
    category: "web",
    statusClass: "status-web",
    statusBadge: "Web • Render Deployed",
    icon: "fa-solid fa-table-columns",
    desc: "Built complete web applications and administrative dashboards from scratch using HTML5, CSS3, Bootstrap, and JavaScript—connecting interactive UIs to backend APIs and relational databases on Render.",
    techStack: ["HTML5 & CSS3", "Bootstrap 5", "JavaScript", "UI/UX Design", "REST APIs", "PostgreSQL / Render"],
    links: {},
    details: {
      overview: "Product-focused web application and dashboard engineering combining responsive UI/UX design fundamentals (reinforced by NTI/ITIDA training) with backend API and database integration.",
      problem: "AI capabilities and backend workflows need intuitive, responsive web dashboards so users can configure parameters, inspect data, and manage daily operations smoothly.",
      solution: [
        "Responsive UI Architecture: Designed clean interfaces with HTML5, CSS3, Bootstrap, and JavaScript focused on clarity, spacing, and mobile responsiveness.",
        "Full Backend Connectivity: Wired dashboard views to REST endpoints and PostgreSQL/MySQL databases for live data retrieval and form submission.",
        "Cloud Deployment: Configured static and web service deployments on Render and Linux VPS environments."
      ],
      challenges: "Balancing clean visual hierarchy and responsive mobile behavior while keeping frontend logic maintainable and easy to connect to backend APIs.",
      testing: "Tested responsive layouts across desktop and mobile viewports, verified API integration states, and validated live Render deployments.",
      responsibilities: "Designed interfaces, directed AI-assisted frontend/backend implementation, connected database endpoints, tested workflows, and managed deployment.",
      status: "Completed Web Applications & Internal Dashboards — Deployed across Render and internal environments."
    }
  }
];

const featuredOrder = ["hesaby-construction-accounting", "meem-digital-invitations", "smart-task-assistant"];
projectsData.sort((a, b) => { const ai = featuredOrder.indexOf(a.id); const bi = featuredOrder.indexOf(b.id); return (ai === -1 ? featuredOrder.length : ai) - (bi === -1 ? featuredOrder.length : bi); });

let activeCategory = "all";
const VALID_SECTIONS = ["about", "approach", "projects", "skills", "experience", "contact"];

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderProjects(projectsData);
  initSearch();
  initKeyboardHandlers();
  initCleanRouting();
});

function scrollToSection(sectionId, instant = false) {
  if (!sectionId) {
    window.scrollTo({ top: 0, behavior: instant ? "auto" : "smooth" });
    return;
  }
  const targetEl = document.getElementById(sectionId);
  if (targetEl) {
    targetEl.scrollIntoView({ behavior: instant ? "auto" : "smooth", block: "start" });
  }
}

function resolveSectionFromPath() {
  if (window.__initialSection && VALID_SECTIONS.includes(window.__initialSection)) {
    return window.__initialSection;
  }
  const seg = window.location.pathname.replace(/^\/+|\/+$/g, "").toLowerCase();
  return VALID_SECTIONS.includes(seg) ? seg : "";
}

function initCleanRouting() {
  const isHttp = window.location.protocol !== "file:";
  const isHosted = isHttp && !/^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname);

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    const rawHref = anchor.getAttribute("href") || "";
    const targetId = rawHref.slice(1).toLowerCase();
    if (rawHref === "#") {
      anchor.dataset.section = "home";
      if (isHttp) anchor.setAttribute("href", "/");
    } else if (VALID_SECTIONS.includes(targetId)) {
      anchor.dataset.section = targetId;
      if (isHttp) anchor.setAttribute("href", "/" + targetId);
    }
  });

  if (isHosted) {
    document.querySelectorAll('a[href="resume.html"]').forEach((anchor) => {
      anchor.setAttribute("href", "/resume");
    });
  }

  document.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const link = e.target.closest("a[data-section]");
    if (!link) return;

    const section = link.dataset.section;
    if (section !== "home" && !VALID_SECTIONS.includes(section)) return;

    e.preventDefault();
    closeMobileMenu();

    if (isHttp) {
      const nextPath = section === "home" ? "/" : "/" + section;
      const targetUrl = nextPath + window.location.search;
      if (window.location.pathname + window.location.search !== targetUrl || window.location.hash) {
        window.history.pushState({ section }, "", targetUrl);
      }
    }

    scrollToSection(section === "home" ? "" : section);
  });

  if (isHttp) {
    window.addEventListener("popstate", (e) => {
      const stateSection = e.state && typeof e.state.section === "string" ? e.state.section : "";
      const section = VALID_SECTIONS.includes(stateSection) ? stateSection : resolveSectionFromPath();
      scrollToSection(section);
    });

    const initialSection = resolveSectionFromPath();
    if (initialSection) {
      window.requestAnimationFrame(() => scrollToSection(initialSection));
    }
  }
}

function renderProjects(projects) {
  const container = document.getElementById("projects-grid");
  if (!container) return;

  if (projects.length === 0) {
    container.innerHTML = `
      <div class="glass-card" style="grid-column: 1 / -1; text-align: center; padding: 48px 24px; border-radius: var(--radius-lg);">
        <i class="fa-solid fa-folder-open" style="font-size: 32px; color: var(--text-dim); margin-bottom: 12px;"></i>
        <h3 style="font-size: 1.15rem; margin-bottom: 6px;">No matching case studies</h3>
        <p style="font-size: 0.92rem; color: var(--text-muted);">Try clearing your search or selecting another category filter.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = projects.map(p => `
    <article class="project-card" onclick="openProjectModal('${p.id}')" tabindex="0" onkeydown="if(event.key==='Enter') openProjectModal('${p.id}')">
      <div>
        <div class="card-header-top">
          <div class="card-icon"><i class="${p.icon}"></i></div>
          <span class="card-status-badge ${p.statusClass}">${p.statusBadge}</span>
        </div>
        <h3 class="card-title">${p.title}</h3>
        <p class="card-subtitle">${p.subtitle}</p>
        <p class="card-desc">${p.desc}</p>
        <div class="card-tags">
          ${p.techStack.map(t => `<span class="tag-pill">${t}</span>`).join("")}
        </div>
      </div>

      <div class="card-footer">
        <span class="view-details-link">
          Read Case Study <i class="fa-solid fa-arrow-right"></i>
        </span>
        <div class="card-ext-group">
          ${p.links && p.links.github ? `
            <a href="${p.links.github}" target="_blank" rel="noopener" class="card-ext-btn" title="View GitHub Repository" aria-label="View GitHub Repository" onclick="event.stopPropagation()">
              <i class="fa-brands fa-github"></i>
            </a>
          ` : ""}
          ${p.links && p.links.live ? `
            <a href="${p.links.live}" target="_blank" rel="noopener" class="card-ext-btn" title="Open Live Application" aria-label="Open Live Application" onclick="event.stopPropagation()">
              <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
          ` : ""}
        </div>
      </div>
    </article>
  `).join("");
}

function applyFilters() {
  const searchInput = document.getElementById("workflow-search");
  const query = searchInput ? searchInput.value.toLowerCase().trim() : "";

  const filtered = projectsData.filter(p => {
    const matchesCategory = activeCategory === "all" || p.category === activeCategory;
    if (!matchesCategory) return false;
    if (!query) return true;

    return (
      p.title.toLowerCase().includes(query) ||
      p.subtitle.toLowerCase().includes(query) ||
      p.desc.toLowerCase().includes(query) ||
      p.statusBadge.toLowerCase().includes(query) ||
      p.techStack.some(t => t.toLowerCase().includes(query))
    );
  });

  renderProjects(filtered);
}

function initSearch() {
  const searchInput = document.getElementById("workflow-search");
  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }
}

function filterProjects(cat, btnElement) {
  activeCategory = cat;
  const tabs = document.querySelectorAll(".tab-btn");
  tabs.forEach(t => t.classList.remove("active"));
  if (btnElement) {
    btnElement.classList.add("active");
  }
  applyFilters();
}

function openProjectModal(projectId) {
  const project = projectsData.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("project-modal");
  const content = document.getElementById("modal-project-details");
  if (!modal || !content) return;

  content.innerHTML = `
    <div class="modal-header-custom">
      <div class="modal-status">${project.statusBadge}</div>
      <h2 class="modal-title" id="modal-project-title">${project.title}</h2>
      <p class="modal-subtitle">${project.subtitle}</p>
    </div>

    ${project.links && (project.links.github || project.links.live) ? `
      <div class="modal-links-row">
        ${project.links.github ? `
          <a href="${project.links.github}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">
            <i class="fa-brands fa-github"></i> View GitHub Repository
          </a>
        ` : ""}
        ${project.links.live ? `
          <a href="${project.links.live}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> Launch Live Application
          </a>
        ` : ""}
      </div>
    ` : ""}

    <div class="modal-section">
      <h4 class="modal-sec-title"><i class="fa-solid fa-circle-info"></i> Overview</h4>
      <p>${project.details.overview}</p>
    </div>

    <div class="modal-section">
      <h4 class="modal-sec-title"><i class="fa-solid fa-bullseye"></i> Business Problem</h4>
      <p>${project.details.problem}</p>
    </div>

    <div class="modal-section">
      <h4 class="modal-sec-title"><i class="fa-solid fa-layer-group"></i> Architecture &amp; Proposed Solution</h4>
      <ul class="modal-list">
        ${project.details.solution.map(s => `<li>${s}</li>`).join("")}
      </ul>
    </div>

    <div class="modal-section">
      <h4 class="modal-sec-title"><i class="fa-solid fa-wrench"></i> Implementation Challenges</h4>
      <p>${project.details.challenges}</p>
    </div>

    <div class="modal-section">
      <h4 class="modal-sec-title"><i class="fa-solid fa-vial-circle-check"></i> Testing &amp; Outcome</h4>
      <p>${project.details.testing}</p>
    </div>

    <div class="modal-section">
      <h4 class="modal-sec-title"><i class="fa-solid fa-user-check"></i> My Responsibilities</h4>
      <p>${project.details.responsibilities}</p>
    </div>

    <div class="modal-section">
      <h4 class="modal-sec-title"><i class="fa-solid fa-microchip"></i> Technologies &amp; Integrations</h4>
      <div class="card-tags" style="margin-top: 8px; margin-bottom: 0;">
        ${project.techStack.map(t => `<span class="tag-pill">${t}</span>`).join("")}
      </div>
    </div>

    <div class="modal-footer-status">
      <strong>Project Status:</strong> ${project.details.status}
    </div>
  `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

function initKeyboardHandlers() {
  window.addEventListener("click", (e) => {
    const modal = document.getElementById("project-modal");
    if (e.target === modal) {
      closeProjectModal();
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      closeMobileMenu();
    }
  });
}

// Theme Management (Light Frosted Cream/Sky <-> Dark Oceanic Petrol Glass)
function initTheme() {
  const urlParams = new URLSearchParams(window.location.search);
  const queryTheme = urlParams.get("theme");
  const saved = (queryTheme === "dark" || queryTheme === "light")
    ? queryTheme
    : (localStorage.getItem("theme") || "light");
  document.documentElement.setAttribute("data-theme", saved);
  updateThemeUI(saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const target = current === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", target);
  localStorage.setItem("theme", target);
  updateThemeUI(target);
}

function updateThemeUI(theme) {
  const icon = document.getElementById("theme-icon");
  const label = document.getElementById("theme-label");
  if (icon) {
    icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }
  if (label) {
    label.textContent = theme === "dark" ? "Light" : "Dark";
  }
}

// Copy Email Utility
function copyEmail() {
  const email = "mahmoudzanaty454@gmail.com";
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(() => {
      showToast("Email copied: " + email);
    }).catch(() => {
      showToast("Email: " + email);
    });
  } else {
    showToast("Email: " + email);
  }
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toast-message");
  if (!toast || !toastMsg) return;

  toastMsg.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3200);
}

function toggleMobileMenu() {
  const navLinks = document.getElementById("nav-links");
  if (navLinks) {
    navLinks.classList.toggle("mobile-active");
  }
}

function closeMobileMenu() {
  const navLinks = document.getElementById("nav-links");
  if (navLinks) {
    navLinks.classList.remove("mobile-active");
  }
}
