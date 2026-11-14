// Shared verified CV data module — single source of truth for PDF, DOCX, Markdown, and Web CV generators.

const profile = {
  fullName: 'MAHMOUD ABD EL-GHAFFAR',
  alternateName: 'Mahmoud Zanaty',
  headerName: 'MAHMOUD ABD EL-GHAFFAR (Mahmoud Zanaty)',
  location: 'Cairo / Benha, Egypt',
  phoneDisplay: '+20 102 419 0741',
  phoneHref: 'tel:+201024190741',
  email: 'mahmoudzanaty454@gmail.com',
  emailHref: 'mailto:mahmoudzanaty454@gmail.com',
  linkedinDisplay: 'linkedin.com/in/mahmoud-abd-el-gaffar-4aa378219',
  linkedinHref: 'https://www.linkedin.com/in/mahmoud-abd-el-gaffar-4aa378219/',
  githubDisplay: 'github.com/8ofrii',
  githubHref: 'https://github.com/8ofrii',
  portfolioDisplay: 'portfolio-mrt6.onrender.com',
  portfolioHref: 'https://portfolio-mrt6.onrender.com/'
};

const skillSets = {
  aiLlm: {
    label: 'AI & LLM Technologies',
    text: 'LLM API Integrations, Prompt & Context Engineering, Conversational BI, RAG Concepts, Policy-Grounded Q&A (Zero-Hallucination Design), Token & Cost Estimation'
  },
  agentsAutomation: {
    label: 'AI Agents & Automation',
    text: 'AI Agents, Workflow Automation (Since 2021), Flowise (Chatflows & Agent Flows APIs), MicroMind Platform, n8n, Make, Zapier, LangChain, LangGraph, Model Context Protocol (MCP)'
  },
  integrations: {
    label: 'Enterprise Integrations',
    text: 'REST APIs, Webhooks, OAuth 2.0, Google Workspace, Microsoft 365, HubSpot CRM, WhatsApp Integration Initiatives, Enterprise ERP Exposure (SAP, Odoo, Oracle)'
  },
  webDev: {
    label: 'Web Development',
    text: 'Web Applications, Operations Dashboards, HTML5, CSS3, Bootstrap 5, Responsive Design, Bilingual RTL/LTR Interfaces, Frontend–Backend Connectivity'
  },
  productUiUx: {
    label: 'UI/UX & Product Ownership',
    text: 'Requirements Discovery, End-to-End Solution Architecture, Workflow UX Design, Admin & Verification Interfaces, Stakeholder Translation'
  },
  apisDatabases: {
    label: 'APIs & Databases',
    text: 'PostgreSQL (Direct Hands-on), MySQL (Direct Hands-on), Relational Schema Design, Connection Pooling, Role-Based Access Control (RBAC), Audit Logging, Zod Schema Validation'
  },
  devCloud: {
    label: 'Development, QA & Cloud',
    text: 'Claude Code, Google Antigravity, Git / GitHub, Automated Verification (Vitest, Endpoint Testing), Render, Docker, AWS, DigitalOcean, Linux VPS'
  },
  programming: {
    label: 'Programming Foundations',
    text: 'JavaScript (Practical Foundation); TypeScript & Python (Working Knowledge / AI-Assisted Implementation)'
  }
};

const experienceMicroMind = {
  role: 'AI & Automation Engineer',
  company: 'AI MicroMind',
  period: 'Jun 2024 – Present',
  subtitle: 'Startup AI product and automation engineering role with end-to-end ownership from stakeholder discovery and API research through architecture, AI-assisted delivery, debugging, and verification.',
  bullets: {
    ownership: {
      label: 'End-to-End Product & Solution Ownership',
      text: 'Owned platform features and standalone deliverables from stakeholder requirements and API contract analysis through system architecture, AI-assisted implementation (Claude Code, Google Antigravity), code review, root-cause debugging, and functional QA.'
    },
    monetization: {
      label: 'Flowise Workflow & Monetization Engine (Internal)',
      text: 'Solely architected and executed an internal Flowise API orchestration system converting natural-language descriptions into programmatic Chatflows and Agent Flows—implementing LLM routing, dual-key monetization switching (user vs. platform key), schema validation, and dynamic Chatflow ID provisioning.'
    },
    nodes: {
      label: '30+ Custom Platform & Integration Nodes',
      text: 'Built, restructured, and refined 30+ custom workflow and integration nodes from scratch and across the platform runtime—organizing node tiers iteratively (~10 nodes per cycle), extending native actions, isolating integration edge cases, and supporting cross-team debugging.'
    },
    dataAgent: {
      label: 'Conversational BI Data Agent & Report Bot',
      text: 'Engineered and iterated conversational BI tools—a natural-language Report Bot and database-connected Data Agent—translating user questions into structured relational database queries and verified operational reports.'
    },
    integrations: {
      label: 'Enterprise & SaaS API Integrations',
      text: 'Mapped external API specifications, OAuth 2.0 flows, and webhook payloads to build and integrate connectors spanning Google Workspace, Microsoft 365, HubSpot CRM, external REST services, relational databases, and WhatsApp integration initiatives.'
    },
    webApps: {
      label: 'Web Applications & Operational Dashboards',
      text: 'Built responsive web interfaces and internal operations dashboards from scratch (HTML5, CSS3, Bootstrap 5, JavaScript), connecting interactive UIs to backend REST endpoints and relational databases deployed on Render.'
    }
  }
};

const experienceOperatives = {
  role: 'Workflow Automation & Operations Specialist',
  company: 'Operatives',
  period: 'Feb 2020 – Sep 2023',
  subtitle: 'Progressed from enterprise operations and e-invoicing troubleshooting (Feb 2020 – 2021) into multi-company internal workflow automation (2021 – Sep 2023).',
  bullets: [
    {
      label: 'Internal Workflow Automation (2021 – Sep 2023)',
      text: 'Architected and maintained internal business process automations across Zapier, Make, n8n, Teamwork, and Teamwork Desk supporting daily operations for ~30 companies—implementing event-driven triggers, webhooks, automated task provisioning, comment-triggered rules, and dynamic variable mapping (task IDs, names, owners) that significantly reduced repetitive manual work.'
    },
    {
      label: 'Operations & E-Invoicing Support (Feb 2020 – 2021)',
      text: 'Managed electronic invoicing operations, investigated cross-system discrepancies, and resolved daily operational bottlenecks across enterprise business environments with hands-on exposure to SAP, Odoo, and Oracle.'
    }
  ]
};

const projects = {
  smartTaskAssistant: {
    id: 'smart-task-assistant',
    title: 'Smart Task Assistant',
    status: 'Technical Assessment • Open Source',
    statusKind: 'public',
    links: [
      { label: 'github.com/8ofrii/smart-task-assistant', url: 'https://github.com/8ofrii/smart-task-assistant' }
    ],
    stack: 'TypeScript • PostgreSQL • Deterministic RBAC • Zod • Luxon • Arabic/English NLP • Vitest',
    bullets: [
      {
        label: 'Security & Architecture',
        text: 'Engineered a bilingual (Arabic/English RTL & LTR) AI task management application for a technical role evaluation—isolating LLM semantic parsing from business execution rules via deterministic Role-Based Access Control (authorization.service.ts, task.service.ts) and PostgreSQL identity verification.'
      },
      {
        label: 'Safeguards & Verification',
        text: 'Blocks prompt-injection role escalation (403 Forbidden logged to audit_logs), enforces Friday-to-Saturday schedule rollover (Asia/Riyadh timezone via Luxon), grounds policy Q&A without hallucination, documents 100-employee cost modeling (DECISIONS.md), and passes 29 automated Vitest tests plus an interactive T01–T10 evaluation UI.'
      }
    ]
  },
  workflowMonetization: {
    id: 'ai-workflow-monetization',
    title: 'AI Workflow Creation & Monetization System',
    status: 'Internal Development • Unpublished',
    statusKind: 'internal',
    links: [],
    stack: 'Flowise APIs • REST Integration • LLM Routing • API Key Monetization Architecture • Endpoint QA',
    bullets: [
      {
        label: 'End-to-End Orchestration',
        text: 'Independently researched Flowise API schemas and built frontend/backend integration logic transforming natural-language business descriptions into structured Chatflows and Agent Flows, provisioning Chatflow IDs with user-selected LLMs and dual-mode API keys (personal vs. platform-managed monetization keys).'
      },
      {
        label: 'Verification & Status',
        text: 'Debugged payload validation schemas across Chatflow and Agent Flow endpoints and completed full endpoint testing; retained strictly as an internal development system (never publicly launched).'
      }
    ]
  },
  dataAgentReporting: {
    id: 'ai-data-agent-reporting',
    title: 'AI Data Agent & Conversational BI Reporting',
    status: 'Internal • Anonymized',
    statusKind: 'internal',
    links: [],
    stack: 'AI Agents • Conversational BI • PostgreSQL / MySQL • Structured Report Formatting',
    bullets: [
      {
        label: 'Database Intelligence',
        text: 'Built and refined conversational AI interfaces (Data Agent and Report Bot) translating non-technical natural-language questions into structured relational database queries and readable operational reports verified through functional test scenarios.'
      }
    ]
  },
  enterpriseIntegrations: {
    id: 'enterprise-integrations-nodes',
    title: 'Enterprise Integrations & Custom Platform Nodes',
    status: 'Platform Engineering • Anonymized',
    statusKind: 'internal',
    links: [],
    stack: 'Custom Nodes • REST APIs • Webhooks • OAuth 2.0 • Google Workspace • Microsoft 365 • HubSpot • n8n / Make / Zapier',
    bullets: [
      {
        label: 'Connectors & Runtime Extensions',
        text: 'Extended automation platform capabilities by building and iteratively restructuring 30+ custom workflow and integration nodes (~10 nodes per iteration), upgrading existing actions, and connecting external APIs, OAuth 2.0 services, webhooks, CRM/workspace suites, and internal Teamwork/n8n/Make/Zapier pipelines supporting ~30 companies dating back to 2021.'
      }
    ]
  },
  webDashboards: {
    id: 'web-applications-dashboards',
    title: 'Web Applications & Operational Dashboards',
    status: 'Web & UI • Render Deployed',
    statusKind: 'public',
    links: [],
    stack: 'HTML5 • CSS3 • Bootstrap 5 • JavaScript • REST APIs • PostgreSQL / MySQL • Render',
    bullets: [
      {
        label: 'Full-Stack UI Delivery',
        text: 'Designed responsive web frontends and administrative dashboards from scratch, integrating form workflows and live data views with backend endpoints and SQL databases deployed on Render.'
      }
    ]
  }
};

const educationAndTraining = [
  {
    title: 'B.Sc. in Computer Engineering',
    institution: 'Faculty of Engineering, Shoubra — Benha University',
    period: 'Graduated 2025',
    details: 'Academic foundation in Computer Systems Architecture, Database Management Systems, Algorithms, and Software Engineering.'
  },
  {
    title: 'Web Designer Professional Training (120 Hours)',
    institution: 'NTI / ITIDA (National Telecommunication Institute)',
    period: 'Aug 25 – Sep 19, 2024',
    details: 'Focus: HTML5, CSS3, JavaScript, Bootstrap, UI/UX Design Fundamentals, Portfolio Branding, Project Management, Pricing & Proposal Writing.'
  }
];

const variants = {
  product: {
    roleTitle: 'AI Product Engineer  |  AI Solutions, Automation & Web Applications',
    subject: 'Professional CV - AI Product Engineer',
    summary: 'AI Product Engineer with workflow automation delivery dating back to 2021 and end-to-end product ownership from stakeholder discovery through verification. Combining a Computer Engineering degree (2025) with startup AI engineering and internal operations automation across ~30 companies, I pair solution architecture, REST/OAuth API research, and relational database design (PostgreSQL, MySQL) with AI-assisted development (Claude Code, Google Antigravity) to ship production-ready software—delivering 30+ custom platform nodes, an A-to-Z Flowise workflow monetization engine, conversational BI database agents, operational dashboards, and deterministic RBAC AI applications.',
    skillsOrder: [
      skillSets.aiLlm,
      skillSets.agentsAutomation,
      skillSets.webDev,
      skillSets.productUiUx,
      skillSets.integrations,
      skillSets.apisDatabases,
      skillSets.devCloud,
      skillSets.programming
    ],
    microMindBulletOrder: [
      experienceMicroMind.bullets.ownership,
      experienceMicroMind.bullets.monetization,
      experienceMicroMind.bullets.dataAgent,
      experienceMicroMind.bullets.webApps,
      experienceMicroMind.bullets.nodes,
      experienceMicroMind.bullets.integrations
    ],
    projectOrder: [
      projects.smartTaskAssistant,
      projects.workflowMonetization,
      projects.dataAgentReporting,
      projects.enterpriseIntegrations,
      projects.webDashboards
    ]
  },
  automation: {
    roleTitle: 'AI Automation & Integration Engineer  |  Workflow Platforms, APIs & Enterprise Integrations',
    subject: 'Professional CV - AI Automation & Integration Engineer',
    summary: 'AI Automation & Integration Engineer bringing hands-on workflow automation expertise since 2021 and a Computer Engineering degree (2025), turning repetitive operational bottlenecks into resilient AI solutions, automated pipelines, and web applications. Proven track record architecting 30+ custom workflow and integration nodes, executing an internal Flowise Chatflow and Agent Flow monetization engine A-to-Z, automating processes across ~30 companies (n8n, Make, Zapier, Teamwork), and connecting relational databases (PostgreSQL, MySQL), webhooks, and OAuth 2.0/REST APIs across Google Workspace, Microsoft 365, and HubSpot using AI-assisted workflows (Claude Code, Google Antigravity).',
    skillsOrder: [
      skillSets.agentsAutomation,
      skillSets.integrations,
      skillSets.apisDatabases,
      skillSets.aiLlm,
      skillSets.devCloud,
      skillSets.webDev,
      skillSets.productUiUx,
      skillSets.programming
    ],
    microMindBulletOrder: [
      experienceMicroMind.bullets.nodes,
      experienceMicroMind.bullets.integrations,
      experienceMicroMind.bullets.monetization,
      experienceMicroMind.bullets.dataAgent,
      experienceMicroMind.bullets.ownership,
      experienceMicroMind.bullets.webApps
    ],
    projectOrder: [
      projects.enterpriseIntegrations,
      projects.workflowMonetization,
      projects.dataAgentReporting,
      projects.smartTaskAssistant,
      projects.webDashboards
    ]
  }
};

module.exports = {
  profile,
  skillSets,
  experienceMicroMind,
  experienceOperatives,
  projects,
  educationAndTraining,
  variants
};
