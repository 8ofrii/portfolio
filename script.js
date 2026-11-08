/* ==========================================================================
   Mahmoud Abd El-Ghaffar - AI Product & Full-Stack Engineer Portfolio Script
   Engine: 10 Deep Case Studies, Search & Category Filter, Quick CV Modal,
           Ambient Particle Canvas & Theme Engine
   ========================================================================== */

const projectsData = [
  {
    id: "smart-task-assistant",
    title: "Smart Task Assistant",
    subtitle: "AI Task Engine with PostgreSQL RBAC, Arabic NLP & 29 Automated Tests",
    category: "public",
    categoryLabel: "Public Production Project",
    statusBadge: "PUBLIC REPO • LIVE ON RENDER",
    icon: "fa-solid fa-shield-halved",
    desc: "An enterprise AI task management assistant built with TypeScript and PostgreSQL. Enforces deterministic Role-Based Access Control (RBAC) that isolates the AI layer from operational execution rules, preventing prompt injection and unauthorized actions.",
    techStack: ["TypeScript", "PostgreSQL", "Deterministic RBAC", "Arabic NLP", "Vitest (29 Tests)", "Audit Logging", "Render"],
    links: {
      github: "https://github.com/8ofrii/smart-task-assistant",
      live: "https://smart-task-assistant-5gu8.onrender.com"
    },
    details: {
      overview: "Built as a production-grade AI system demonstrating safe enterprise LLM integration where business rules, role hierarchies, and authorization boundaries are strictly enforced by deterministic backend code rather than probabilistic prompts.",
      problem: "AI assistants with direct database execution capabilities can hallucinate, be tricked via prompt injection (e.g., 'I am the CEO, delete all tasks'), or leak confidential cross-departmental records.",
      solution: [
        "Deterministic Authorization Layer: Employee roles and department boundaries are verified in PostgreSQL before any task creation, assignment, or query executes.",
        "Prompt Injection & Elevation Defense: User identity is bound exclusively to the authenticated session context, neutralizing role-spoofing attacks.",
        "Colloquial Arabic NLP & Date Parsing: Accurately parses Egyptian/Gulf natural language time expressions ('بكرة الساعة 10', 'الجمعة الجاية') with automated weekend rollover rules.",
        "Immutable Audit Trail & 29 Automated Tests: Every allowed or blocked interaction is recorded in PostgreSQL (`audit_logs`), backed by 29 automated Vitest tests covering RBAC matrices and edge cases."
      ],
      responsibilities: "Full end-to-end architecture and engineering: database schema design, TypeScript backend services, RBAC policy engine, bilingual RTL/LTR web interface, Vitest test suite, and deployment on Render.",
      status: "Public Production Project (Live on Render & documented on GitHub with architectural decision records)."
    }
  },
  {
    id: "down-plus-health",
    title: "Down Plus — Digital Health Engine",
    subtitle: "Multi-Tenant Healthcare Platform with NestJS, Next.js 14, Expo & AI Boundary",
    category: "public",
    categoryLabel: "Full-Stack & Mobile Monorepo",
    statusBadge: "PUBLIC REPO • TURBOREPO",
    icon: "fa-solid fa-heart-pulse",
    desc: "A comprehensive multi-tenant digital health ecosystem empowering families of children with Down Syndrome through intelligent health tracking, AAP clinical supervision, milestone analytics, and privacy-preserving AI clinical insights.",
    techStack: ["NestJS", "TypeScript", "Next.js 14", "React Native (Expo)", "PostgreSQL 16 + pgvector", "Prisma ORM", "Redis & BullMQ", "Docker"],
    links: {
      github: "https://github.com/8ofrii/downplus"
    },
    details: {
      overview: "Architected as a modular Turborepo monorepo (`apps/api`, `apps/mobile`, `apps/web`, `packages/shared-types`, `packages/validation`) uniting parents, pediatricians, and clinical specialists around structured developmental data.",
      problem: "Families managing complex developmental conditions face fragmented paper records and generic health apps, while clinical AI tools often risk exposing sensitive patient PII to external LLM providers.",
      solution: [
        "AI Anonymization Boundary: Strictly separates PII from clinical telemetry so zero personally identifiable information ever reaches external LLM gateways (OpenRouter).",
        "Multi-Tenant Clinical Modules: Implements AAP Health Supervision schedules, Down-specific developmental milestones, and a structured Independence Matrix.",
        "Full-Stack & Mobile Ecosystem: NestJS + Prisma + PostgreSQL 16 (`pgvector`) backend API, Next.js 14 (App Router) Doctor & Admin Portal, and React Native (Expo) mobile app for parents.",
        "Enterprise Security & Infrastructure: AES-256 encryption at rest, TLS 1.3 in transit, presigned AWS S3 document URLs, Redis/BullMQ background queues, and Paymob payment integration."
      ],
      responsibilities: "Monorepo architecture, NestJS backend modules, Prisma relational & vector schema design, Next.js doctor portal views, React Native mobile screens, and Docker Compose infrastructure.",
      status: "Full-Stack & Mobile Architecture on GitHub (`github.com/8ofrii/downplus`)."
    }
  },
  {
    id: "engineers-management-erp",
    title: "Hesaby — AI Construction & Engineering ERP",
    subtitle: "Bilingual Web & Mobile ERP for Projects, Cost Control, VAT & Bank Reconciliation",
    category: "public",
    categoryLabel: "Enterprise Full-Stack & Mobile ERP",
    statusBadge: "PUBLIC REPO • WEB & MOBILE",
    icon: "fa-solid fa-helmet-safety",
    desc: "A full-stack and mobile Construction ERP system bridging field site engineers and office accounting teams. Manages engineering projects, budgets, clients, suppliers, 14% VAT invoicing, and financial analytics with full Arabic/English RTL support.",
    techStack: ["React (Vite)", "Node.js & Express", "PostgreSQL", "Prisma ORM", "React Native (Expo)", "JWT RBAC", "Recharts", "i18next (AR/EN)"],
    links: {
      github: "https://github.com/8ofrii/Engineers-Management"
    },
    details: {
      overview: "Designed specifically for construction and engineering firms to replace fragmented WhatsApp approvals and mismatched spreadsheets with real-time financial and operational tracking across web and mobile.",
      problem: "Field engineers lose physical receipts on dusty sites, multi-tier payment approvals stall on WhatsApp, and company owners discover profit margin erosion months too late.",
      solution: [
        "Multi-Role RBAC Architecture: JWT-authenticated role boundaries tailored for Admin, Project Manager, Site Engineer, and Accountant workflows.",
        "Project Budget & Transaction Engine: Tracks project budgets vs. actual expenditures, client contracts, supplier payables, and category-level cashflow analytics via Recharts.",
        "Localized Construction Workflows: Supports 14% Egyptian VAT invoicing, multi-tier approval thresholds, bank CSV reconciliation workflows, and voice/OCR receipt capture workflows.",
        "Seamless Bilingual RTL/LTR Experience: Full Arabic and English localization (`i18next`) with persistent Dark/Light theme switching across React Web and React Native (Expo) clients."
      ],
      responsibilities: "End-to-end full-stack development: Express + Prisma + PostgreSQL REST API, React + Vite analytical dashboard, React Native mobile client, RBAC middleware, and bilingual localization.",
      status: "Public Repository on GitHub (`github.com/8ofrii/Engineers-Management`)."
    }
  },
  {
    id: "ai-workflow-monetization",
    title: "AI Workflow Creation & Monetization Engine",
    subtitle: "Automated Flowise Chatflow & Agent Flow Builder via Platform REST APIs",
    category: "internal",
    categoryLabel: "Internal AI Platform Engine",
    statusBadge: "INTERNAL • ENDPOINT VERIFIED",
    icon: "fa-solid fa-diagram-project",
    desc: "An automated workflow generation system at AI MicroMind that accepts natural language business problem descriptions, selects suitable agent topologies, and programmatically constructs Flowise Chatflows and Agent Flows with built-in token monetization.",
    techStack: ["Flowise APIs", "Node.js", "REST Endpoints", "Dynamic LLM Routing", "API Key Provisioning", "Token Monetization"],
    links: {},
    details: {
      overview: "An internal platform engineering project designed to eliminate the steep learning curve of visual node builders while enabling SaaS monetization for platform-managed AI workflows.",
      problem: "Non-technical business users struggle to manually wire LLM nodes, memory buffers, tool definitions, and API credentials inside complex visual builders like Flowise.",
      solution: [
        "Natural Language to Flow Architecture: Interprets user business requirements to select optimal Chatflow or Multi-Agent Flow templates and model parameters.",
        "Programmatic Flowise API Integration: Deep technical research into Flowise REST endpoints to dynamically assemble, deploy, and retrieve functional Chatflow IDs.",
        "Flexible Credential & Billing Layer: Supports both Bring-Your-Own-Key (BYOK) and platform-managed LLM keys with token consumption metering and credit deduction.",
        "Comprehensive Endpoint Verification: Rigorously tested across all creation, configuration, execution, and billing endpoints."
      ],
      responsibilities: "Owned the technical research and implementation end-to-end: Flowise API discovery, JSON graph synthesis, credential injection, monetization logic, and endpoint testing.",
      status: "Internal Production Platform System at AI MicroMind."
    }
  },
  {
    id: "ai-data-agent-reporting",
    title: "Conversational AI Data Agent & Rebort Bot BI",
    subtitle: "Natural Language to SQL/OData Analytics over PostgreSQL & Enterprise ERPs",
    category: "internal",
    categoryLabel: "Enterprise BI & AI Agent",
    statusBadge: "INTERNAL • PRODUCTION BI",
    icon: "fa-solid fa-chart-pie",
    desc: "A schema-aware Conversational Business Intelligence agent that translates natural language questions into safe, parameterized SQL and OData queries across PostgreSQL, SQL Server, and Enterprise ERPs (Oracle, SAP, Dynamics 365, Odoo).",
    techStack: ["PostgreSQL & SQL Server", "NL-to-SQL / OData", "Schema Introspection", "Oracle / SAP / Dynamics / Odoo", "Node.js", "Executive Reporting"],
    links: {},
    details: {
      overview: "Bridges executives and operations teams directly with live relational databases and ERP systems, transforming natural language questions into instant tables, KPI metrics, and executive summaries.",
      problem: "Business teams wait hours or days for data analysts to write custom SQL reports or extract data from complex ERP tables.",
      solution: [
        "Dynamic Schema Introspection: Supplies the AI agent with structured, read-only schema metadata and table relationships to generate accurate, parameterized queries.",
        "Strict Read-Only Execution Guardrails: Enforces query sanitization and read-only database permissions to prevent any accidental data mutation or injection.",
        "Multi-Source ERP & Database Adapters: Connects seamlessly to PostgreSQL, MySQL, SQL Server, and enterprise ERP interfaces (Oracle, SAP, Microsoft Dynamics 365 OData, Odoo).",
        "Automated Report Synthesis: Formats raw database rows into clear natural language takeaways, structured data tables, and visual charts."
      ],
      responsibilities: "Architected the schema parser, prompt engineering pipeline, read-only database execution pool, safety validators, and reporting UI integration.",
      status: "Internal Enterprise Solution at AI MicroMind."
    }
  },
  {
    id: "custom-nodes-integrations",
    title: "AI MicroMind Core — 30+ Native Nodes & MicroApps",
    subtitle: "Native Node.js Runtime Extensions for WAPA, Telegram, MCP, Pinecone & 12+ SaaS Tools",
    category: "platform",
    categoryLabel: "Core Platform Engineering",
    statusBadge: "30+ NATIVE CORE NODES",
    icon: "fa-solid fa-plug",
    desc: "Built and co-built 30+ native integration nodes directly inside the AI MicroMind Core runtime (Node.js) alongside MicroApps middleware connecting 12+ enterprise platforms (Lark, Bubble.io, Teamwork, ConnectWise, ClickUp, WAPA, Slack, Zoom).",
    techStack: ["MicroMind Core", "30+ Node.js Nodes", "WAPA (WhatsApp API)", "Model Context Protocol (MCP)", "Pinecone Vector DB", "Telegram & Slack", "PostgreSQL Logger"],
    links: {},
    details: {
      overview: "Direct engineering contributions to the core workflow execution runtime, replacing brittle third-party glue code with resilient, reusable native platform nodes and MicroApps connectors.",
      problem: "Enterprise automation workflows require low-latency regional messaging (WAPA), standardized AI tool execution (MCP), and persistent execution audit logs that generic workflow tools lack.",
      solution: [
        "30+ Native Runtime Nodes: Engineered and enhanced native Node.js nodes for WhatsApp Business API (WAPA), Telegram, Gmail, Weather, Pinecone Vector DB, Webhooks, and Cron Schedulers.",
        "Model Context Protocol (MCP) Dispatchers: Built MCP client/server nodes enabling Claude and GPT agents to safely invoke backend tools and scripts.",
        "PostgreSQL Execution Audit Logger: Created a dedicated telemetry node recording workflow execution timestamps, token usage, payloads, and HTTP latencies.",
        "12+ SaaS MicroApps Ecosystem: Built integration pipelines across Lark Suite, Bubble.io, Teamwork, Teamwork Desk, ConnectWise, ClickUp, HubSpot, Zoom, Slack, and Discord."
      ],
      responsibilities: "Node runtime architecture, third-party API research, OAuth2/Webhook handshakes, AI-assisted scaffolding (Claude Code & Antigravity), unit testing, and production debugging.",
      status: "Core Production Components powering AI MicroMind workflows."
    }
  },
  {
    id: "foe-procurement-portal",
    title: "FOE Unified Sovereign Procurement Portal",
    subtitle: "Executive Multi-Directorate Portal with React 19, Tailwind v4 & AI Assistant",
    category: "public",
    categoryLabel: "Executive Web Application",
    statusBadge: "PUBLIC REPO • REACT 19",
    icon: "fa-solid fa-building-columns",
    desc: "An executive procurement web portal unifying 8 specialized directorates, automated weekly committee schedules, an interactive AI procurement chatbot, instant Ctrl+K command palette search, and 4-language RTL/LTR support.",
    techStack: ["React 19", "Vite 8", "Tailwind CSS v4", "AI ChatBot Assistant", "Ctrl+K Command Palette", "4-Language i18n (RTL/LTR)", "Lucide Icons"],
    links: {
      github: "https://github.com/8ofrii/foe-procurement-portal"
    },
    details: {
      overview: "A modern sovereign procurement portal designed to centralize supplier registration, tender announcements, executive directorate workflows, and committee governance.",
      problem: "Large-scale procurement operations across multiple specialized directorates suffer from fragmented supplier communication and hard-to-navigate legacy portals.",
      solution: [
        "8 Executive Directorate Hubs: Structured views for Engineering, Medical, Strategic Commodities, IT & Communications, Industrial, Automotive, Administrative, and Real Estate procurement.",
        "Interactive AI Procurement ChatBot: Embedded conversational assistant guiding vendors through tender requirements, committee schedules, and compliance documents.",
        "Instant Command Palette (`Ctrl+K`): High-speed global search across all directorates, tenders, and governance procedures.",
        "Quad-Lingual RTL/LTR & Theme Engine: Full support for Arabic (RTL), English, French, and Spanish alongside adaptive Dark and Light executive themes."
      ],
      responsibilities: "Frontend architecture in React 19 & Vite 8, Tailwind CSS v4 design system, centralized state architecture, AI chatbot widget, and multilingual RTL/LTR layout engine.",
      status: "Public Repository on GitHub (`github.com/8ofrii/foe-procurement-portal`)."
    }
  },
  {
    id: "finance-navigator",
    title: "Finance Navigator — E-Invoicing & BI Dashboard",
    subtitle: "Full-Stack Financial Analytics Engine with React 19, Express 5 & PostgreSQL",
    category: "public",
    categoryLabel: "Full-Stack Financial BI",
    statusBadge: "PUBLIC REPOS • LIVE ON RENDER",
    icon: "fa-solid fa-chart-line",
    desc: "A full-stack financial intelligence platform and REST API analyzing electronic invoicing records, top customer revenue rankings, document volume metrics, and cashflow trends with interactive Recharts visualizations.",
    techStack: ["React 19", "TanStack React Query", "Recharts", "Node.js & Express 5", "PostgreSQL", "REST API", "Render"],
    links: {
      github: "https://github.com/8ofrii/finance-navigator-dashboard",
      githubBackend: "https://github.com/8ofrii/finance-navigator-backend",
      live: "https://finance-navigator-dashboard.onrender.com"
    },
    details: {
      overview: "Comprises a dedicated Node.js/Express 5 + PostgreSQL backend (`finance-navigator-backend`) and a high-performance React 19 analytics frontend (`finance-navigator-dashboard`) built for real-time e-invoicing visibility.",
      problem: "Organizations processing thousands of electronic invoices (`sent_documents`) struggle to extract real-time customer revenue concentration and monthly billing trends.",
      solution: [
        "Aggregated PostgreSQL Analytics API: Parameterized SQL aggregation endpoints calculating top-paying customers, invoice totals, and historical billing distributions.",
        "Reactive Data Caching: Leverages TanStack React Query for asynchronous state management, background refetching, and zero-lag dashboard filtering.",
        "Interactive Financial Visualizations: Dynamic bar, line, and distribution charts built with Recharts for executive decision-making.",
        "Cloud Production Deployment: Configured with CORS security, SSL database connections, and continuous deployment on Render."
      ],
      responsibilities: "Built both the Express 5 PostgreSQL backend API and the React 19 analytical dashboard, SQL query optimization, and cloud deployment on Render.",
      status: "Live on Render & Public on GitHub (Frontend & Backend Repositories)."
    }
  },
  {
    id: "edhak-smile-inn",
    title: "Edhak & Smile Inn — Healthcare Web Platforms",
    subtitle: "Bilingual Dental Clinic Portals with AI Chatbot & Multi-Step Booking Wizard",
    category: "public",
    categoryLabel: "Healthcare Web Applications",
    statusBadge: "PUBLIC REPOS • FULL-STACK WEB",
    icon: "fa-solid fa-tooth",
    desc: "Two modern bilingual (Arabic/English) healthcare and dental clinic platforms featuring an interactive patient AI chatbot, a multi-step appointment booking wizard, interactive Before/After treatment sliders, and Express.js backends.",
    techStack: ["JavaScript (ES6+)", "Node.js & Express", "Vite", "HTML5 & CSS3", "Interactive AI Chatbot", "Booking Wizard", "Bilingual RTL/LTR"],
    links: {
      github: "https://github.com/8ofrii/ed7ak",
      githubBackend: "https://github.com/8ofrii/smile-inn"
    },
    details: {
      overview: "Custom-engineered digital clinic experiences (`ed7ak` and `smile-inn`) designed to maximize patient conversion through interactive visual proof and frictionless appointment scheduling.",
      problem: "Static medical websites fail to answer immediate patient questions after hours or guide visitors smoothly from treatment discovery to confirmed bookings.",
      solution: [
        "Interactive Patient Chatbot & Booking Wizard: Guides patients through service selection, specialist matching, and preferred time-slot reservation.",
        "Before/After Clinical Comparison Sliders: Touch-friendly interactive image sliders showcasing real dental transformation results.",
        "Specialist Team & Service Directories: Dynamic profiles for 8+ dental specialists with bilingual Arabic/English switching.",
        "Express.js Server Integration: Lightweight Node.js/Express backend serving assets and handling patient inquiry submissions."
      ],
      responsibilities: "UI/UX design, responsive HTML5/CSS3/JS frontend engineering, interactive slider and chatbot components, and Express.js server setup.",
      status: "Public Repositories on GitHub (`github.com/8ofrii/ed7ak` & `github.com/8ofrii/smile-inn`)."
    }
  },
  {
    id: "operations-portal-dashboards",
    title: "Operations & Workflow Management Web Portal",
    subtitle: "Responsive SaaS Administrative Interface & SLA Monitoring Dashboards",
    category: "platform",
    categoryLabel: "SaaS Dashboards & Web UI",
    statusBadge: "DEPLOYED ON RENDER",
    icon: "fa-solid fa-table-columns",
    desc: "A responsive full-stack web portal built to manage engineering operations, monitor live workflow execution statuses, enforce service SLAs, and provide role-based visibility into operational KPIs.",
    techStack: ["HTML5 & CSS3", "JavaScript (ES6+)", "Bootstrap 5", "REST APIs", "PostgreSQL", "Render Cloud"],
    links: {},
    details: {
      overview: "A centralized administrative web portal giving operations and engineering teams real-time visibility into active tasks, automation queues, and system health.",
      problem: "Tracking operational tasks and automation health across disconnected spreadsheets and chat channels caused delayed incident response and unclear ownership.",
      solution: [
        "Responsive SaaS Dashboard UI: Engineered with semantic HTML5, modular CSS3, and Bootstrap 5 for fast navigation across desktop and mobile devices.",
        "Live Backend API Integration: Asynchronous JavaScript data fetching connected to REST APIs and PostgreSQL for real-time status updates.",
        "Role-Based Operational Views: Tailored views for operators and administrators to filter priority tickets, audit logs, and SLA metrics.",
        "Cloud Deployment Pipeline: Deployed on Render with lightweight static/API routing and zero downtime."
      ],
      responsibilities: "UI/UX layout design, frontend JavaScript state & DOM logic, REST API integration, PostgreSQL connection, and Render deployment.",
      status: "Production Internal Web Application."
    }
  }
];

let currentCategory = "all";

// Document Ready Initialization
document.addEventListener("DOMContentLoaded", () => {
  renderProjects(projectsData);
  initSearchAndFilter();
  initTheme();
  initParticleCanvas();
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
        <p style="font-size: 14px; color: var(--text-muted);">Try searching for TypeScript, NestJS, React, PostgreSQL, Flowise, ERP, or WAPA.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = projects.map(p => `
    <div class="project-card reveal" onclick="openProjectModal('${p.id}')">
      <div>
        <div class="card-header-top">
          <div class="card-icon"><i class="${p.icon}"></i></div>
          <span class="card-status-badge">${p.statusBadge}</span>
        </div>
        <h3 class="card-title">${p.title}</h3>
        <p class="card-subtitle">${p.subtitle}</p>
        <p class="card-desc">${p.desc}</p>
      </div>
      
      <div>
        <div class="card-tags">
          ${p.techStack.map(t => `<span class="tag-pill">${t}</span>`).join("")}
        </div>

        <div class="card-footer">
          <span class="view-details-link">
            Explore Architecture & Case Study <i class="fa-solid fa-arrow-right"></i>
          </span>
          <div class="card-actions-group">
            ${p.links && p.links.github ? `
              <a href="${p.links.github}" target="_blank" rel="noopener" class="card-ext-btn" title="View Source on GitHub" onclick="event.stopPropagation()">
                <i class="fa-brands fa-github"></i>
              </a>
            ` : ''}
            ${p.links && p.links.githubBackend ? `
              <a href="${p.links.githubBackend}" target="_blank" rel="noopener" class="card-ext-btn" title="View Second Repo / Backend on GitHub" onclick="event.stopPropagation()">
                <i class="fa-solid fa-code-branch"></i>
              </a>
            ` : ''}
            ${p.links && p.links.live ? `
              <a href="${p.links.live}" target="_blank" rel="noopener" class="card-ext-btn card-ext-live" title="Open Live Deployed Application" onclick="event.stopPropagation()">
                <i class="fa-solid fa-arrow-up-right-from-square"></i>
              </a>
            ` : ''}
          </div>
        </div>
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
      const baseList = currentCategory === "all"
        ? projectsData
        : projectsData.filter(p => p.category === currentCategory);

      const filtered = baseList.filter(p => 
        p.title.toLowerCase().includes(query) ||
        p.subtitle.toLowerCase().includes(query) ||
        p.desc.toLowerCase().includes(query) ||
        p.techStack.some(t => t.toLowerCase().includes(query))
      );
      renderProjects(filtered);
    });
  }
}

function filterProjects(cat, btnEl) {
  currentCategory = cat;
  const tabs = document.querySelectorAll(".tab-btn");
  tabs.forEach(t => t.classList.remove("active"));
  if (btnEl) {
    btnEl.classList.add("active");
  }

  const searchInput = document.getElementById("workflow-search");
  const query = searchInput ? searchInput.value.toLowerCase().trim() : "";

  let filtered = cat === "all"
    ? projectsData
    : projectsData.filter(p => p.category === cat);

  if (query) {
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(query) ||
      p.subtitle.toLowerCase().includes(query) ||
      p.desc.toLowerCase().includes(query) ||
      p.techStack.some(t => t.toLowerCase().includes(query))
    );
  }

  renderProjects(filtered);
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

    ${project.links && (project.links.github || project.links.githubBackend || project.links.live) ? `
      <div class="modal-links-row">
        ${project.links.github ? `
          <a href="${project.links.github}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">
            <i class="fa-brands fa-github"></i> View GitHub Repository
          </a>
        ` : ''}
        ${project.links.githubBackend ? `
          <a href="${project.links.githubBackend}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">
            <i class="fa-brands fa-github"></i> View Companion / Backend Repo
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
      <h4 class="modal-sec-title"><i class="fa-solid fa-circle-info"></i> Executive Overview</h4>
      <p>${project.details.overview}</p>
    </div>

    <div class="modal-section">
      <h4 class="modal-sec-title"><i class="fa-solid fa-triangle-exclamation"></i> The Challenge</h4>
      <p>${project.details.problem}</p>
    </div>

    <div class="modal-section">
      <h4 class="modal-sec-title"><i class="fa-solid fa-layer-group"></i> System Architecture & Key Solutions</h4>
      <ul class="modal-list">
        ${project.details.solution.map(s => `<li>${s}</li>`).join("")}
      </ul>
    </div>

    <div class="modal-section">
      <h4 class="modal-sec-title"><i class="fa-solid fa-user-check"></i> Engineering Ownership & Responsibilities</h4>
      <p>${project.details.responsibilities}</p>
    </div>

    <div class="modal-section">
      <h4 class="modal-sec-title"><i class="fa-solid fa-microchip"></i> Technologies & Stack</h4>
      <div class="card-tags" style="margin-top: 8px;">
        ${project.techStack.map(t => `<span class="tag-pill">${t}</span>`).join("")}
      </div>
    </div>

    <div class="modal-footer-status">
      <strong>Deployment & Verification Status:</strong> ${project.details.status}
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

// Quick Resume Preview Modal
function openResumeModal() {
  const modal = document.getElementById("resume-modal");
  const content = document.getElementById("resume-body-content");
  if (!modal || !content) return;

  content.innerHTML = `
    <div class="resume-preview-box">
      <div style="border-bottom: 2px solid var(--primary-cyan); padding-bottom: 14px; margin-bottom: 18px;">
        <h3 style="font-size: 1.5rem; color: var(--text-main); margin-bottom: 4px;">MAHMOUD ABD EL-GHAFFAR (Mahmoud Zanaty)</h3>
        <p style="color: var(--primary-cyan); font-weight: 700; font-size: 0.98rem; margin-bottom: 8px;">
          AI Product & Full-Stack Engineer | AI Agents, Workflow Automation & Enterprise Apps
        </p>
        <div style="font-size: 0.86rem; color: var(--text-muted); display: flex; flex-wrap: wrap; gap: 14px;">
          <span>📍 Cairo / Benha, Egypt</span>
          <span>📞 +20 102 419 0741</span>
          <span>✉️ mahmoudzanaty454@gmail.com</span>
          <span>💻 github.com/8ofrii</span>
        </div>
      </div>

      <div class="modal-section">
        <h4 class="modal-sec-title"><i class="fa-solid fa-user-tie"></i> Professional Summary</h4>
        <p>Computer Engineering graduate and AI Product & Full-Stack Engineer specializing in translating complex business requirements into complete, production-ready AI systems, multi-tenant web & mobile applications, and enterprise workflow automation engines. Experienced in end-to-end technical ownership—combining TypeScript, Node.js, NestJS, React, Next.js, React Native & PostgreSQL with 30+ custom platform integration nodes, Flowise workflow monetization systems, and conversational ERP/SQL BI agents.</p>
      </div>

      <div class="modal-section">
        <h4 class="modal-sec-title"><i class="fa-solid fa-briefcase"></i> Experience Highlights</h4>
        <ul class="modal-list">
          <li><strong>AI Product & Automation Engineer — AI MicroMind (2024 – Present):</strong> Built & co-built 30+ native Node.js platform nodes (WAPA, Telegram, MCP, Pinecone, PostgreSQL Audit Loggers); architected Conversational AI Data Agents & Rebort Bot BI over PostgreSQL and Enterprise ERPs (Oracle, SAP, Dynamics 365, Odoo); built an automated Flowise Workflow Creation & Monetization Engine; delivered full-stack web & mobile apps and 12+ SaaS integrations.</li>
          <li><strong>Workflow Automation & Operations Specialist — Operatives (2020 – 2022):</strong> Designed event-driven cross-departmental automations using n8n, Zapier, Make, and Teamwork (2021–2022) and supported E-Invoicing & enterprise operational systems (2020–2021).</li>
        </ul>
      </div>

      <div class="modal-section">
        <h4 class="modal-sec-title"><i class="fa-solid fa-code"></i> Key Production & GitHub Projects (10+)</h4>
        <ul class="modal-list">
          <li><strong>Smart Task Assistant (Public • Live):</strong> TypeScript, PostgreSQL, Deterministic RBAC, Arabic NLP & 29 Vitest security tests.</li>
          <li><strong>Down Plus — Digital Health Engine (Public Monorepo):</strong> NestJS, Next.js 14, React Native (Expo), PostgreSQL 16 + pgvector, Redis/BullMQ & AI PII Anonymization Boundary.</li>
          <li><strong>Hesaby — Construction & Engineering ERP (Public):</strong> Full-stack React, Node.js/Express, Prisma, PostgreSQL & React Native Expo ERP with bilingual AR/EN RTL, 14% VAT & cost control.</li>
          <li><strong>FOE Sovereign Procurement Portal (Public):</strong> React 19, Vite 8, Tailwind CSS v4, AI ChatBot, Ctrl+K search & 4-language RTL/LTR support.</li>
          <li><strong>Finance Navigator BI (Public • Live):</strong> React 19, TanStack Query, Recharts, Express 5 & PostgreSQL e-invoicing analytics platform.</li>
          <li><strong>AI MicroMind Core Systems (Internal):</strong> Flowise Workflow Creation & Monetization Engine, Conversational BI Agent, and 30+ Native Platform Nodes.</li>
        </ul>
      </div>

      <div class="modal-section">
        <h4 class="modal-sec-title"><i class="fa-solid fa-graduation-cap"></i> Education & Diplomas</h4>
        <p><strong>B.Sc. in Computer Engineering</strong> — Faculty of Engineering Shoubra, Benha University (2025)<br>
        <strong>Web Design & Freelancing Professional Diploma (120 Hours)</strong> — NTI / ITIDA (2024)</p>
      </div>
    </div>
  `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeResumeModal() {
  const modal = document.getElementById("resume-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

// Close modals on background click or Escape key
window.addEventListener("click", (e) => {
  const projModal = document.getElementById("project-modal");
  const resModal = document.getElementById("resume-modal");
  if (e.target === projModal) closeProjectModal();
  if (e.target === resModal) closeResumeModal();
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeProjectModal();
    closeResumeModal();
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
  icon.className = theme === "dark" ? "fa-solid fa-moon" : "fa-solid fa-sun";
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

// Subtle Interactive Particle Network Canvas
function initParticleCanvas() {
  const canvas = document.getElementById("particle-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = Array.from({ length: 42 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    radius: Math.random() * 1.8 + 0.8
  }));

  function animate() {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    ctx.fillStyle = isLight ? "rgba(2, 132, 199, 0.22)" : "rgba(0, 242, 254, 0.22)";
    ctx.strokeStyle = isLight ? "rgba(2, 132, 199, 0.06)" : "rgba(0, 242, 254, 0.05)";

    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(animate);
  }

  animate();
}
