const { Document, Packer, Paragraph, TextRun, HeadingLevel, ExternalHyperlink, AlignmentType, UnderlineType } = require('docx');
const fs = require('fs');
const path = require('path');

function createResumeDocx(roleTitle, summaryText, outputPath) {
  const primaryColor = "0284C7"; // Professional Blue
  const darkColor = "0F172A";    // Slate 900
  const bodyColor = "334155";    // Slate 700

  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            font: "Arial",
            size: 19, // 9.5pt
            color: bodyColor,
          },
          paragraph: {
            spacing: { line: 260, before: 50, after: 50 },
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 640,
              bottom: 640,
              left: 680,
              right: 680,
            },
          },
        },
        children: [
          // Header: Name
          new Paragraph({
            alignment: AlignmentType.LEFT,
            spacing: { before: 0, after: 35 },
            children: [
              new TextRun({
                text: "MAHMOUD ABD EL-GHAFFAR (Mahmoud Zanaty)",
                bold: true,
                size: 32, // 16pt
                color: darkColor,
              }),
            ],
          }),
          // Title
          new Paragraph({
            alignment: AlignmentType.LEFT,
            spacing: { before: 0, after: 70 },
            children: [
              new TextRun({
                text: roleTitle,
                bold: true,
                size: 21, // 10.5pt
                color: primaryColor,
              }),
            ],
          }),
          // Contact Information
          new Paragraph({
            spacing: { before: 0, after: 110 },
            children: [
              new TextRun({ text: "Cairo / Benha, Egypt  •  " }),
              new ExternalHyperlink({
                children: [
                  new TextRun({
                    text: "+20 102 419 0741",
                    color: primaryColor,
                    bold: true,
                    underline: { type: UnderlineType.SINGLE },
                  }),
                ],
                link: "tel:+201024190741",
              }),
              new TextRun({ text: "  •  " }),
              new ExternalHyperlink({
                children: [
                  new TextRun({
                    text: "mahmoudzanaty454@gmail.com",
                    color: primaryColor,
                    bold: true,
                    underline: { type: UnderlineType.SINGLE },
                  }),
                ],
                link: "mailto:mahmoudzanaty454@gmail.com",
              }),
              new TextRun({ text: "  •  " }),
              new ExternalHyperlink({
                children: [
                  new TextRun({
                    text: "LinkedIn",
                    color: primaryColor,
                    bold: true,
                    underline: { type: UnderlineType.SINGLE },
                  }),
                ],
                link: "https://www.linkedin.com/in/mahmoud-abd-el-gaffar-4aa378219/",
              }),
              new TextRun({ text: "  •  " }),
              new ExternalHyperlink({
                children: [
                  new TextRun({
                    text: "GitHub (github.com/8ofrii)",
                    color: primaryColor,
                    bold: true,
                    underline: { type: UnderlineType.SINGLE },
                  }),
                ],
                link: "https://github.com/8ofrii",
              }),
              new TextRun({ text: "  •  " }),
              new ExternalHyperlink({
                children: [
                  new TextRun({
                    text: "Live Portfolio",
                    color: primaryColor,
                    bold: true,
                    underline: { type: UnderlineType.SINGLE },
                  }),
                ],
                link: "https://portfolio-mrt6.onrender.com/",
              }),
            ],
          }),

          // Section: Professional Summary
          createSectionHeader("PROFESSIONAL SUMMARY"),
          new Paragraph({
            spacing: { before: 50, after: 120 },
            children: [
              new TextRun({
                text: summaryText,
              }),
            ],
          }),

          // Section: Core Technical Competencies
          createSectionHeader("CORE TECHNICAL COMPETENCIES"),
          createBulletPoint("AI Agents & Workflow Automation", "AI Agents, Multi-Agent Systems (LangChain, LangGraph), Flowise & Chatflow APIs, AI MicroMind Platform (30+ Native Core Nodes), n8n, Make, Zapier, Model Context Protocol (MCP), RAG Pipelines (Pinecone, pgvector), OpenRouter / OpenAI / Claude / Gemini APIs, Arabic NLP."),
          createBulletPoint("Full-Stack & Mobile Engineering", "TypeScript, JavaScript (ES6+), Node.js, Express.js, NestJS, React 19, Next.js 14 (App Router), React Native (Expo), HTML5, CSS3, Tailwind CSS v4, Bootstrap 5, Bilingual RTL/LTR UI Architecture (i18next), Recharts, TanStack React Query."),
          createBulletPoint("Databases, BI & Security", "PostgreSQL 16 (Prisma ORM, Parameterized SQL, pgvector, Audit Logging), MySQL, SQL Server, Redis & BullMQ, Deterministic RBAC Security, JWT & OAuth 2.0, PII Anonymization Boundaries, Conversational BI (Rebort Bot / NL-to-SQL & OData)."),
          createBulletPoint("Enterprise ERP & SaaS Integrations", "REST APIs, Webhooks, Oracle ERP / Fusion, Microsoft Dynamics 365 (OData), SAP, Odoo, Lark Suite, Bubble.io, Teamwork & Teamwork Desk, ConnectWise, ClickUp, HubSpot CRM, Google Workspace, Microsoft 365, WhatsApp Business API (WAPA), Telegram, Slack, Discord, Zoom, Paymob."),
          createBulletPoint("Cloud, DevOps & Quality Assurance", "Google Antigravity, Claude Code, OpenAI Codex, Docker & Docker Compose, Turborepo Monorepos, AWS (EC2, S3), DigitalOcean Linux VPS, Render Cloud, Git/GitHub Actions CI/CD, Vitest Automated Testing, Playwright E2E."),

          // Section: Professional Experience
          createSectionHeader("PROFESSIONAL EXPERIENCE"),
          createJobHeader("AI Product & Automation Engineer", "AI MicroMind", "2024 – Present"),
          createSubHeader("Startup platform & product engineering environment with full end-to-end ownership across AI engines, platform nodes, and web/mobile applications:"),
          createBulletPoint("End-to-End Product Ownership", "Independently owned technical deliverables from requirements discovery, third-party API research, and relational database schema design through AI-assisted implementation (Claude Code, Google Antigravity), automated testing, and cloud deployment."),
          createBulletPoint("Core Platform & Native Node Development (30+ Nodes)", "Engineered and co-built 30+ native integration nodes directly inside the AI MicroMind Core runtime (Node.js) including WhatsApp Business API (WAPA), Telegram, Gmail, Weather, Model Context Protocol (MCP) Client/Server dispatchers, Pinecone Vector DB, Webhook triggers, Cron Schedulers, and PostgreSQL Audit Loggers."),
          createBulletPoint("Conversational AI Data Agent & Rebort Bot BI", "Architected a schema-aware conversational Business Intelligence agent translating natural language questions into safe, read-only parameterized SQL and OData queries across PostgreSQL, MySQL, SQL Server, and Enterprise ERPs (Oracle, SAP, Microsoft Dynamics 365, Odoo)."),
          createBulletPoint("Workflow Creation & Monetization (Flowise APIs)", "Researched and integrated Flowise platform APIs to build an end-to-end workflow creation engine; enabled automated Chatflow/Agent Flow construction from natural language problem definitions with dynamic LLM model selection, API key configuration, and token monetization logic."),
          createBulletPoint("Full-Stack Web Apps, Mobile Clients & MicroApps", "Built and deployed responsive web dashboards, full-stack mobile applications, and MicroApps middleware connecting 12+ enterprise platforms (Lark Suite, Bubble.io, Teamwork, ConnectWise, ClickUp, HubSpot, Zoom, Slack, Discord) to PostgreSQL backends on Render, AWS, and Linux VPS."),

          createJobHeader("Workflow Automation & Operations Specialist", "Operatives", "2020 – 2022"),
          createBulletPoint("Workflow Automation Engineer (2021 – 2022)", "Designed, deployed, and maintained internal event-driven automations using n8n, Zapier, Make, and Teamwork; eliminated manual data entry bottlenecks through webhook integrations and dynamic variable mapping (task IDs, owners, SLA statuses)."),
          createBulletPoint("Operations & E-Invoicing Specialist (2020 – 2021)", "Administered operational workflows, monitored execution logs for SLA compliance, and collaborated with technical teams to troubleshoot electronic invoicing (E-Invoicing) and enterprise software discrepancies."),

          // Section: Selected Key Projects
          createSectionHeader("SELECTED KEY PROJECTS"),
          createProjectHeader("1. Smart Task Assistant — AI Task Engine with Deterministic RBAC", "Public Production", "https://github.com/8ofrii/smart-task-assistant", "https://smart-task-assistant-5gu8.onrender.com"),
          createBulletPoint("TypeScript, PostgreSQL & RBAC Security", "Engineered an intelligent task management system in TypeScript & PostgreSQL enforcing deterministic Role-Based Access Control (RBAC) that isolates the AI layer from operational execution. Features colloquial Arabic NLP date parsing, immutable audit logging, and 29 automated tests (Vitest)."),

          createProjectHeader("2. Down Plus — Multi-Tenant Digital Health & AI Clinical Engine", "Full-Stack & Mobile Monorepo", "https://github.com/8ofrii/downplus", null),
          createBulletPoint("NestJS, Next.js 14, React Native (Expo) & PostgreSQL 16 (pgvector)", "Architected a Turborepo digital health platform empowering families of children with Down Syndrome with AAP clinical supervision, milestone analytics, an Independence Matrix, Redis/BullMQ queues, Paymob payments, and an AI Anonymization Boundary ensuring zero patient PII reaches external LLMs."),

          createProjectHeader("3. Hesaby (Engineers Management) — AI Construction & Engineering ERP", "Web & Mobile ERP", "https://github.com/8ofrii/Engineers-Management", null),
          createBulletPoint("React (Vite), Node.js/Express, Prisma, PostgreSQL & Expo", "Engineered a bilingual (Arabic/English RTL) construction ERP managing engineering projects, budgets vs. actual costs, clients, suppliers, 14% VAT invoicing, bank CSV reconciliation, and multi-role JWT RBAC (Admin, Project Manager, Engineer, Accountant)."),

          createProjectHeader("4. AI Workflow Creation & Monetization Engine", "AI MicroMind Internal", null, null),
          createBulletPoint("Flowise APIs, Node.js & Token Monetization", "Researched and integrated Flowise REST APIs to automatically construct Chatflows and Agent Flows from natural language problem statements; implemented API key management and token-based usage monetization with complete endpoint verification."),

          createProjectHeader("5. Conversational AI Data Agent & Rebort Bot BI Framework", "AI MicroMind Enterprise BI", null, null),
          createBulletPoint("NL-to-SQL/OData, PostgreSQL & Enterprise ERPs", "Engineered a schema-aware conversational BI interface translating natural language inquiries into safe, read-only parameterized queries across PostgreSQL, SQL Server, and ERPs (Oracle, SAP, Dynamics 365, Odoo), returning structured tables and executive summaries."),

          createProjectHeader("6. Future of Egypt (FOE) — Unified Sovereign Procurement Portal", "Executive Web Portal", "https://github.com/8ofrii/foe-procurement-portal", null),
          createBulletPoint("React 19, Vite 8 & Tailwind CSS v4", "Developed a multi-directorate procurement portal featuring 8 executive directorate hubs, automated committee schedules, an interactive AI procurement ChatBot, instant Ctrl+K command-palette search, and 4-language RTL/LTR internationalization (AR/EN/FR/ES)."),

          createProjectHeader("7. Finance Navigator — E-Invoicing & Financial Intelligence Dashboard", "Full-Stack Analytics", "https://github.com/8ofrii/finance-navigator-dashboard", "https://finance-navigator-dashboard.onrender.com"),
          createBulletPoint("React 19, TanStack Query, Recharts, Express 5 & PostgreSQL", "Built a full-stack financial intelligence platform and REST API analyzing electronic invoicing records, top customer revenue concentration, and cashflow analytics deployed on Render."),

          createProjectHeader("8. Edhak & Smile Inn — Bilingual Healthcare Portals & AI Booking Engines", "Full-Stack Healthcare Web", "https://github.com/8ofrii/ed7ak", "https://github.com/8ofrii/smile-inn"),
          createBulletPoint("JavaScript (ES6+), Vite, Node.js & Express", "Engineered bilingual (Arabic/English) dental clinic web platforms featuring an interactive patient AI chatbot, multi-step appointment booking wizard, interactive Before/After clinical comparison sliders, and specialist directories."),

          // Section: Education & Training
          createSectionHeader("EDUCATION & PROFESSIONAL TRAINING"),
          createEducationItem("B.Sc. in Computer Engineering", "Faculty of Engineering Shoubra, Benha University", "2025"),
          createEducationItem("Web Design & Freelancing Professional Diploma (120 Hours)", "NTI / ITIDA (National Telecommunication Institute)", "2024"),
        ],
      },
    ],
  });

  Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync(outputPath, buffer);
    console.log(`Generated DOCX: ${outputPath}`);
  });
}

function createSectionHeader(title) {
  return new Paragraph({
    spacing: { before: 150, after: 65 },
    heading: HeadingLevel.HEADING_2,
    children: [
      new TextRun({
        text: title,
        bold: true,
        size: 21,
        color: "0F172A",
      }),
    ],
  });
}

function createJobHeader(role, company, period) {
  return new Paragraph({
    spacing: { before: 90, after: 35 },
    children: [
      new TextRun({ text: `${role} `, bold: true, color: "0F172A", size: 20 }),
      new TextRun({ text: `— ${company} `, color: "0284C7", bold: true, size: 19 }),
      new TextRun({ text: `(${period})`, color: "64748B", size: 18 }),
    ],
  });
}

function createSubHeader(text) {
  return new Paragraph({
    spacing: { before: 15, after: 35 },
    children: [
      new TextRun({ text: text, italics: true, color: "475569", size: 18 }),
    ],
  });
}

function createProjectHeader(title, type, repoUrl, liveUrl) {
  const children = [
    new TextRun({ text: `${title} `, bold: true, color: "0F172A", size: 20 }),
    new TextRun({ text: `[${type}]`, color: "0284C7", bold: true, size: 18 }),
  ];

  if (repoUrl) {
    children.push(new TextRun({ text: " — " }));
    children.push(
      new ExternalHyperlink({
        children: [
          new TextRun({ text: "GitHub Repo", color: "0284C7", underline: { type: UnderlineType.SINGLE }, size: 18 }),
        ],
        link: repoUrl,
      })
    );
  }

  if (liveUrl) {
    children.push(new TextRun({ text: " • " }));
    children.push(
      new ExternalHyperlink({
        children: [
          new TextRun({ text: "Live Link", color: "0284C7", underline: { type: UnderlineType.SINGLE }, size: 18 }),
        ],
        link: liveUrl,
      })
    );
  }

  return new Paragraph({
    spacing: { before: 85, after: 30 },
    children,
  });
}

function createEducationItem(title, institution, year) {
  return new Paragraph({
    spacing: { before: 50, after: 35 },
    children: [
      new TextRun({ text: `${title} `, bold: true, color: "0F172A", size: 19 }),
      new TextRun({ text: `— ${institution} `, color: "334155", size: 19 }),
      new TextRun({ text: `(${year})`, color: "64748B", size: 18 }),
    ],
  });
}

function createBulletPoint(label, content) {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { before: 25, after: 35 },
    children: [
      new TextRun({ text: `${label}: `, bold: true, color: "0F172A" }),
      new TextRun({ text: content, color: "334155" }),
    ],
  });
}

// 1. Primary Profile: AI Product & Full-Stack Engineer
const summaryProduct = "Computer Engineering graduate and AI Product & Full-Stack Engineer specializing in translating complex business requirements into complete, production-ready AI systems, multi-tenant web & mobile applications, and enterprise workflow automation engines. Experienced in end-to-end technical ownership—spanning requirements discovery, system & database architecture, AI-augmented development (leveraging Claude Code, Google Antigravity, and Codex), API integrations, and automated testing. Proven track record in building 30+ native platform integration nodes, conversational BI data agents (NL-to-SQL/OData) over relational databases and ERPs, Flowise workflow creation & monetization systems, and full-stack SaaS/ERP applications using TypeScript, Node.js, NestJS, React, Next.js, React Native, and PostgreSQL.";

createResumeDocx(
  "AI Product & Full-Stack Engineer  |  AI Agents, Workflow Automation & Enterprise Apps",
  summaryProduct,
  path.join(__dirname, "Mahmoud_Abd_El-Ghaffar_AI_Product_Engineer.docx")
);

// 2. Tailored Profile: AI Automation & Integration Engineer
const summaryAutomation = "Computer Engineering graduate and AI Automation & Integration Engineer with extensive experience designing, scaling, and deploying enterprise workflow automation ecosystems since 2021. Built and co-built 30+ native platform integration nodes in AI MicroMind Core, automated Flowise Chatflow creation & monetization pipelines, and engineered conversational BI agents (NL-to-SQL/OData) connecting enterprise databases (PostgreSQL, MySQL, SQL Server) and ERPs (Oracle, SAP, Dynamics 365, Odoo) with 12+ SaaS platforms (Lark, Bubble.io, Teamwork, ConnectWise, HubSpot, WAPA). Combines full-stack TypeScript/Node.js/React engineering with modern AI coding tools (Claude Code, Google Antigravity) for rapid end-to-end delivery.";

createResumeDocx(
  "AI Automation & Integration Engineer  |  Multi-Agent Systems, ERP BI & Workflow Platforms",
  summaryAutomation,
  path.join(__dirname, "Mahmoud_Abd_El-Ghaffar_Automation_Engineer.docx")
);
