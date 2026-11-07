/* ==========================================================================
   Mahmoud Abd El-Ghaffar - AI Product Engineer Portfolio Script
   Engine: Case Studies Modal, Search & Filter, Modern Theme Engine
   ========================================================================== */

// 5 Honest, Deep Case Studies (Product Engineering & Real Implementations)
const projectsData = [
  {
    id: "smart-task-assistant",
    title: "Smart Task Assistant",
    subtitle: "AI Task Engine with PostgreSQL RBAC, Arabic NLP & Automated Testing",
    category: "public",
    categoryLabel: "Public Production Project",
    statusBadge: "PUBLIC REPO • LIVE ON RENDER",
    icon: "fa-solid fa-shield-halved",
    desc: "An intelligent enterprise task management assistant built with TypeScript and PostgreSQL. Enforces deterministic Role-Based Access Control (RBAC) that isolates the AI from business execution rules, preventing prompt injections and unauthorized actions.",
    techStack: ["TypeScript", "PostgreSQL", "RBAC Security", "Arabic NLP", "Vitest (29 Tests)", "Render"],
    links: {
      github: "https://github.com/8ofrii/smart-task-assistant",
      live: "https://smart-task-assistant-5gu8.onrender.com"
    },
    details: {
      overview: "Built as a production-grade personal project demonstrating robust AI integration where business rules and authorization are strictly enforced by backend code, not delegated to probabilistic LLM prompts.",
      problem: "AI assistants with direct execution capabilities can hallucinate, be bypassed by prompt injection (e.g. 'I am the CEO, delete all tasks'), or leak confidential cross-departmental data.",
      solution: [
        "Deterministic Authorization Layer: Employee roles and department boundaries are verified in PostgreSQL before any task assignment or view operation.",
        "Prompt Injection Defense: User identity is extracted exclusively from the authenticated session, immediately blocking elevation attacks.",
        "Arabic Date & NLP Parsing: Handled Egyptian/Gulf colloquial dates ('بكرة الساعة 10', 'الجمعة الجاية') with automated Friday-to-Saturday rollover rules.",
        "Automated Test Coverage: 29 automated tests (Vitest) verifying authorization matrices, hallucination prevention, and edge cases."
      ],
      responsibilities: "Full end-to-end implementation: architecture design, database schema, TypeScript services, authorization logic, web interface, and deployment on Render.",
      status: "Public Production Project (Fully documented on GitHub with video demo guidelines and test suite)."
    }
  },
  {
    id: "ai-workflow-monetization",
    title: "AI Workflow Creation & Monetization Engine",
    subtitle: "Automated Flowise Chatflow & Agent Flow Builder via Platform APIs",
    category: "internal",
    categoryLabel: "Internal Development Project",
    statusBadge: "INTERNAL • ENDPOINT TESTED",
    icon: "fa-solid fa-diagram-project",
    desc: "An automated workflow generation system that takes natural language problem descriptions, identifies suitable agent architectures, and programmatically constructs Flowise Chatflows and Agent Flows with monetization logic.",
    techStack: ["Flowise APIs", "Node.js", "REST Endpoints", "LLM Routing", "Token Monetization"],
    links: {},
    details: {
      overview: "An internal research and development project designed to simplify AI workflow creation for non-technical users while providing a monetization layer for platform-managed LLM usage.",
      problem: "Visual workflow builders like Flowise are powerful but have a steep learning curve for users who cannot manually connect nodes, configure parameters, and manage API keys.",
      solution: [
        "Natural Language to Architecture Mapping: Analyzed user requirements to determine the optimal agent topology and model parameters.",
        "Flowise API Integration: Deep technical research into Flowise documentation to programmatically create and configure Chatflows and Agent Flows via REST endpoints.",
        "Dynamic API Key & Monetization: Enabled users to bring their own API key or use platform-managed keys with built-in token consumption and billing hooks.",
        "Endpoint Testing & Verification: Successfully completed rigorous endpoint testing for workflow creation, parameter injection, and Chatflow ID retrieval."
      ],
      responsibilities: "Owned the technical research and implementation end-to-end: API discovery, endpoint integration, payload formatting, error handling, and testing.",
      status: "Internal Development Project (Endpoints tested and verified; not publicly published)."
    }
  },
  {
    id: "ai-data-agent-reporting",
    title: "Conversational AI Data Agent & Reporting",
    subtitle: "Natural Language Database Interaction & Automated Business Reports",
    category: "internal",
    categoryLabel: "Internal Enterprise Solution",
    statusBadge: "INTERNAL • PRODUCTION READY",
    icon: "fa-solid fa-chart-pie",
    desc: "An AI-powered Data Agent that interprets natural language business questions, introspects relational database schemas, and extracts structured analytical summaries without manual SQL querying.",
    techStack: ["PostgreSQL", "LLM Schema Introspection", "Dynamic Reporting", "REST APIs", "Node.js"],
    links: {},
    details: {
      overview: "A business intelligence agent bridging non-technical stakeholders with enterprise databases, providing conversational access to operational metrics.",
      problem: "Operational teams frequently need customized business reports, creating constant backlog requests for developers to write and verify manual SQL queries.",
      solution: [
        "Schema-Aware Contextual Parser: Provided the LLM with read-only schema definitions to translate user inquiries into precise, parameterized queries.",
        "Safe Execution Boundary: Enforced strict read-only query permissions, preventing accidental database mutations or data corruption.",
        "Automated Report Synthesizer: Converted raw query results into conversational summaries, bullet points, and downloadable reports.",
        "Conversational Memory: Supported follow-up questions and drill-downs into previously returned metrics."
      ],
      responsibilities: "Designed the agent query workflow, prompt engineering, database connection pool, safety filters, and response formatting.",
      status: "Internal Production System (Anonymized to protect proprietary company data)."
    }
  },
  {
    id: "custom-nodes-integrations",
    title: "Enterprise Custom Nodes & Integrations",
    subtitle: "Native Platform Extensions in Node.js for WhatsApp, Webhooks & Logs",
    category: "platform",
    categoryLabel: "Platform Engineering",
    statusBadge: "CORE PLATFORM EXTENSIONS",
    icon: "fa-solid fa-plug",
    desc: "Engineered and enhanced native platform nodes in Node.js runtime, extending workflow capabilities for WhatsApp (WAPA), Telegram, event-driven webhooks, cron schedulers, and persistent PostgreSQL audit loggers.",
    techStack: ["MicroMind Core", "Node.js Runtime", "WAPA WhatsApp API", "Telegram API", "Webhooks", "PostgreSQL"],
    links: {},
    details: {
      overview: "Direct contribution to core platform execution runtime, developing reusable nodes that eliminate brittle third-party middleware and streamline messaging automation.",
      problem: "Standard workflow engines lack tailored native integrations for regional messaging channels (WAPA) and persistent enterprise execution telemetry.",
      solution: [
        "Native Messaging Nodes: Developed custom nodes for WhatsApp Business API (WAPA) and Telegram handling bi-directional payloads and media attachments.",
        "Audit Logging Node: Built a dedicated PostgreSQL logger node tracking execution timestamps, payloads, response codes, and latencies.",
        "Asynchronous Schedulers & Webhooks: Enhanced event-driven triggers for real-time external system synchronization.",
        "AI-Assisted Development: Leveraged Claude Code and Google Antigravity to accelerate node scaffolding, unit testing, and edge-case resolution."
      ],
      responsibilities: "Node architecture, API research, parameter schema definition, integration testing, and bug fixing within the platform runtime.",
      status: "Production Platform Component (Actively powering internal workflows)."
    }
  },
  {
    id: "operations-portal-dashboards",
    title: "Operations & Task Management Web Portal",
    subtitle: "Responsive Administrative Interface & Workflow Monitoring Dashboards",
    category: "web",
    categoryLabel: "Web Applications & UI",
    statusBadge: "DEPLOYED ON RENDER",
    icon: "fa-solid fa-table-columns",
    desc: "A responsive web application and dashboard built from scratch to manage engineering operations, monitor workflow statuses, and provide unified visibility into operational metrics.",
    techStack: ["HTML5 / CSS3", "JavaScript", "Bootstrap", "REST APIs", "Render", "PostgreSQL"],
    links: {},
    details: {
      overview: "A clean, functional web application serving operations teams with real-time visibility into internal tasks, service tickets, and system health.",
      problem: "Managing operations across fragmented communication channels led to delayed response times and lack of clear accountability for ongoing tasks.",
      solution: [
        "Clean SaaS Interface: Developed a responsive UI utilizing Bootstrap and modular CSS, prioritizing legibility and swift navigation.",
        "Backend Connectivity: Connected front-end views to REST API endpoints and PostgreSQL for live status updates without full-page reloads.",
        "Role-Based Views: Created tailored views for team members and administrators to track priority tasks and service SLAs.",
        "Zero-Friction Deployment: Configured deployment pipelines on Render with lightweight runtime requirements."
      ],
      responsibilities: "Designed UI/UX layouts, authored frontend templates and JavaScript logic, integrated backend endpoints, and handled deployment.",
      status: "Deployed Web Application (Internal tooling architecture)."
    }
  }
];

// Document Ready Initialization
document.addEventListener("DOMContentLoaded", () => {
  renderProjects(projectsData);
  initSearchAndFilter();
  initTheme();
});

// Render Project Cards
function renderProjects(projects) {
  const container = document.getElementById("projects-grid");
  if (!container) return;

  if (projects.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 48px; background: var(--bg-card); border-radius: var(--radius-md); border: 1px solid var(--border-color);">
        <i class="fa-solid fa-folder-open" style="font-size: 32px; color: var(--text-dim); margin-bottom: 12px;"></i>
        <h3 style="font-size: 18px; color: var(--text-main); margin-bottom: 6px;">No projects match your filter</h3>
        <p style="font-size: 14px; color: var(--text-muted);">Try a different search keyword or category tab.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = projects.map(p => `
    <div class="project-card reveal" onclick="openProjectModal('${p.id}')">
      <div class="card-header-top">
        <div class="card-icon"><i class="${p.icon}"></i></div>
        <span class="card-status-badge">${p.statusBadge}</span>
      </div>
      <h3 class="card-title">${p.title}</h3>
      <p class="card-subtitle">${p.subtitle}</p>
      <p class="card-desc">${p.desc}</p>
      
      <div class="card-tags">
        ${p.techStack.map(t => `<span class="tag-pill">${t}</span>`).join("")}
      </div>

      <div class="card-footer">
        <span class="view-details-link">
          Read Case Study <i class="fa-solid fa-arrow-right"></i>
        </span>
        ${p.links && p.links.github ? `
          <a href="${p.links.github}" target="_blank" rel="noopener" class="card-ext-btn" title="View Source on GitHub" onclick="event.stopPropagation()">
            <i class="fa-brands fa-github"></i>
          </a>
        ` : ''}
        ${p.links && p.links.live ? `
          <a href="${p.links.live}" target="_blank" rel="noopener" class="card-ext-btn" title="Open Live App" onclick="event.stopPropagation()">
            <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        ` : ''}
      </div>
    </div>
  `).join("");
}

// Search & Filter Logic
function initSearchAndFilter() {
  const searchInput = document.getElementById("workflow-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase().trim();
      const filtered = projectsData.filter(p => 
        p.title.toLowerCase().includes(query) ||
        p.subtitle.toLowerCase().includes(query) ||
        p.desc.toLowerCase().includes(query) ||
        p.techStack.some(t => t.toLowerCase().includes(query))
      );
      renderProjects(filtered);
    });
  }
}

function filterProjects(cat) {
  // Update active tab styling
  const tabs = document.querySelectorAll(".tab-btn");
  tabs.forEach(t => t.classList.remove("active"));
  event.target.classList.add("active");

  const searchInput = document.getElementById("workflow-search");
  if (searchInput) searchInput.value = "";

  if (cat === "all") {
    renderProjects(projectsData);
  } else {
    const filtered = projectsData.filter(p => p.category === cat);
    renderProjects(filtered);
  }
}

// Modal View for Deep Case Study
function openProjectModal(projectId) {
  const project = projectsData.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("project-modal");
  const content = document.getElementById("modal-project-details");
  if (!modal || !content) return;

  content.innerHTML = `
    <div class="modal-header-custom">
      <div class="modal-status">${project.statusBadge}</div>
      <h2 class="modal-title">${project.title}</h2>
      <p class="modal-subtitle">${project.subtitle}</p>
    </div>

    ${project.links && (project.links.github || project.links.live) ? `
      <div class="modal-links-row">
        ${project.links.github ? `
          <a href="${project.links.github}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">
            <i class="fa-brands fa-github"></i> View GitHub Repository
          </a>
        ` : ''}
        ${project.links.live ? `
          <a href="${project.links.live}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> Launch Live Application
          </a>
        ` : ''}
      </div>
    ` : ''}

    <div class="modal-section">
      <h4 class="modal-sec-title"><i class="fa-solid fa-circle-info"></i> Project Overview</h4>
      <p>${project.details.overview}</p>
    </div>

    <div class="modal-section">
      <h4 class="modal-sec-title"><i class="fa-solid fa-triangle-exclamation"></i> The Problem</h4>
      <p>${project.details.problem}</p>
    </div>

    <div class="modal-section">
      <h4 class="modal-sec-title"><i class="fa-solid fa-layer-group"></i> Architecture & Solution</h4>
      <ul class="modal-list">
        ${project.details.solution.map(s => `<li>${s}</li>`).join("")}
      </ul>
    </div>

    <div class="modal-section">
      <h4 class="modal-sec-title"><i class="fa-solid fa-user-check"></i> My Responsibilities</h4>
      <p>${project.details.responsibilities}</p>
    </div>

    <div class="modal-section">
      <h4 class="modal-sec-title"><i class="fa-solid fa-microchip"></i> Technologies & Tools</h4>
      <div class="card-tags" style="margin-top: 8px;">
        ${project.techStack.map(t => `<span class="tag-pill">${t}</span>`).join("")}
      </div>
    </div>

    <div class="modal-footer-status">
      <strong>Status:</strong> ${project.details.status}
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

// Close modal on background click
window.addEventListener("click", (e) => {
  const modal = document.getElementById("project-modal");
  if (e.target === modal) {
    closeProjectModal();
  }
});

// Theme Management
function initTheme() {
  const saved = localStorage.getItem("theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  updateThemeIcon(saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  const target = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", target);
  localStorage.setItem("theme", target);
  updateThemeIcon(target);
}

function updateThemeIcon(theme) {
  const icon = document.getElementById("theme-icon");
  if (!icon) return;
  if (theme === "dark") {
    icon.className = "fa-solid fa-moon";
  } else {
    icon.className = "fa-solid fa-sun";
  }
}

// Copy Email Utility
function copyEmail() {
  const email = "mahmoudzanaty454@gmail.com";
  navigator.clipboard.writeText(email).then(() => {
    showToast("Email copied to clipboard: " + email);
  }).catch(() => {
    showToast("Email: " + email);
  });
}

// Toast System
function showToast(msg) {
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toast-message");
  if (!toast || !toastMsg) return;

  toastMsg.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3500);
}

// Mobile Menu Toggle
function toggleMobileMenu() {
  const navLinks = document.getElementById("nav-links");
  if (navLinks) {
    navLinks.classList.toggle("mobile-active");
  }
}
