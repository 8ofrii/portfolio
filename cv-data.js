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
  period: 'Feb 2024 – Present',
  subtitle: 'Startup engineering environment with independent end-to-end ownership from requirements research through design, verification, and delivery.',
  bullets: {
    ownership: {
      label: 'End-to-End Solution Ownership',
      text: 'Independently owned features and standalone deliverables from requirements gathering and API documentation research through architecture design, AI-assisted implementation (Claude Code, Google Antigravity), code review, debugging, and functional testing.'
    },
    monetization: {
      label: 'Workflow Creation & Monetization System (Internal)',
      text: 'Solely executed A-to-Z technical implementation of an internal Flowise API integration converting natural-language problem descriptions into programmatic Chatflows and Agent Flows—with LLM selection, dual-key routing (user key vs. platform monetization key), and Chatflow ID provisioning.'
    },
    nodes: {
      label: 'AI Platform Nodes & Core Debugging',
      text: 'Built, restructured, and refined 30+ custom workflow and integration nodes from scratch and across existing platform runtimes—enhancing node actions, organizing node tiers iteratively (~10 nodes per iteration), investigating integration edge cases, and supporting cross-team debugging.'
    },
    dataAgent: {
      label: 'Conversational BI Data Agent & Report Bot',
      text: 'Developed and refined conversational BI tools—including a natural-language Report Bot and a database-connected Data Agent—interpreting user queries, querying connected relational business databases, and formatting structured operational outputs.'
    },
    integrations: {
      label: 'Enterprise & SaaS API Integrations',
      text: 'Researched external API contracts, OAuth 2.0 authentication flows, and webhook payloads to work on integrations across Google Workspace, Microsoft 365, HubSpot CRM, external REST services, databases, and WhatsApp integration initiatives.'
    },
    webApps: {
      label: 'Web Applications & Operational Dashboards',
      text: 'Built responsive web applications and internal dashboards from scratch (HTML5, CSS3, Bootstrap 5, JavaScript), connecting interactive interfaces to backend services and relational databases deployed on Render.'
    }
  }
};

const experienceOperatives = {
  role: 'Workflow Automation & Operations Specialist',
  company: 'Operatives',
  period: '2020 – 2022',
  subtitle: 'Progressive operational and internal workflow automation roles separated across distinct delivery phases.',
  bullets: [
    {
      label: 'Internal Workflow Automation (2021 – 2022)',
      text: 'Designed and deployed internal business process automations across Zapier, Make, n8n, Teamwork, and Teamwork Desk supporting internal operations across ~30 companies—utilizing event-driven triggers, webhooks, automated task creation, comment-based automation, and dynamic variable mapping (task IDs, names, owners) to significantly reduce repetitive manual work.'
    },
    {
      label: 'Operations & E-Invoicing Support (2020 – 2021)',
      text: 'Supported electronic invoicing operations, investigated cross-system discrepancies, and resolved daily workflow bottlenecks across enterprise business environments with hands-on exposure to SAP, Odoo, and Oracle.'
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
    summary: 'Computer Engineering graduate (2025) and AI Product Engineer who turns ambiguous business requirements into complete, tested digital products. Brings end-to-end technical ownership across requirements analysis, solution architecture, API research, relational database design (PostgreSQL, MySQL), UI/dashboard delivery, and AI-assisted development (Claude Code, Google Antigravity)—delivering safe RBAC web applications, Flowise workflow monetization systems, conversational BI data agents, and custom automation nodes.',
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
    summary: 'Computer Engineering graduate (2025) and AI Automation & Integration Engineer with workflow automation experience dating back to 2021. Specializes in translating operational bottlenecks into reliable AI solutions and automated pipelines—building custom platform nodes from scratch, researching third-party REST APIs and OAuth 2.0/webhook flows, orchestrating Flowise Chatflows and Agent Flows, and connecting relational databases (PostgreSQL, MySQL) and AI agents to enterprise workspace and CRM tools using AI-assisted development workflows (Claude Code, Google Antigravity).',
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
