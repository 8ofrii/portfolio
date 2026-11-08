const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

function generateResumePDF(roleTitle, summaryText, outputPath) {
  const doc = new PDFDocument({
    size: 'A4',
    margin: 34,
    compress: false,
    info: {
      Title: `Mahmoud Abd El-Ghaffar - ${roleTitle}`,
      Author: 'Mahmoud Abd El-Ghaffar (Mahmoud Zanaty)',
      Subject: 'Professional Resume - AI Product & Full-Stack Engineer',
      Keywords: 'AI Product Engineer, Full-Stack Engineer, AI Solutions, Workflow Automation, Web Applications, Smart Task Assistant, Down Plus, Hesaby, Flowise, MicroMind, TypeScript, NestJS, React, Next.js, React Native, PostgreSQL, REST APIs, LangChain, LangGraph'
    }
  });

  const stream = fs.createWriteStream(outputPath);
  doc.pipe(stream);

  // Design Tokens
  const primaryColor = '#0284c7';      // Professional Blue
  const darkColor = '#0f172a';         // Dark Slate
  const bodyTextColor = '#334155';     // Slate for Body
  const mutedColor = '#64748b';        // Muted
  const ruleColor = '#cbd5e1';         // Border Gray

  const pageWidth = 595.28;
  const margin = 34;
  const contentWidth = pageWidth - (margin * 2);

  // Helper: Section Divider
  function addSectionHeader(title) {
    doc.moveDown(0.45);
    doc.fillColor(darkColor).fontSize(10.2).font('Helvetica-Bold').text(title.toUpperCase(), margin, doc.y, { characterSpacing: 0.5 });
    doc.strokeColor(ruleColor).lineWidth(0.8)
       .moveTo(margin, doc.y + 2)
       .lineTo(pageWidth - margin, doc.y + 2)
       .stroke();
    doc.moveDown(0.3);
  }

  // Helper: Bullet point with bold prefix
  function addBullet(label, text) {
    doc.fillColor(darkColor).fontSize(8.3).font('Helvetica-Bold').text('•  ' + label + ': ', margin, doc.y, {
      continued: true,
      lineGap: 1.4,
      width: contentWidth
    });
    doc.fillColor(bodyTextColor).font('Helvetica').text(text, {
      lineGap: 1.4,
      width: contentWidth
    });
    doc.moveDown(0.16);
  }

  // Helper: Project header with optional clickable repo & live links
  function addProjectHeader(num, title, badgeText, repoDisplay, repoUrl, liveDisplay, liveUrl) {
    doc.fillColor(darkColor).fontSize(8.8).font('Helvetica-Bold').text(`${num}. ${title} `, margin, doc.y, { continued: true });
    doc.fillColor(primaryColor).fontSize(8.2).font('Helvetica-Bold').text(`[${badgeText}] `, { continued: Boolean(repoUrl || liveUrl) });
    if (repoUrl) {
      doc.fillColor(bodyTextColor).font('Helvetica').text('• ', { continued: true });
      doc.fillColor(primaryColor).font('Helvetica-Bold').text(repoDisplay, {
        link: repoUrl,
        underline: true,
        continued: Boolean(liveUrl)
      });
    }
    if (liveUrl) {
      doc.fillColor(bodyTextColor).font('Helvetica').text(' • ', { continued: true });
      doc.fillColor(primaryColor).font('Helvetica-Bold').text(liveDisplay, {
        link: liveUrl,
        underline: true
      });
    }
    doc.moveDown(0.12);
  }

  // 1. Header
  doc.fillColor(darkColor).fontSize(17.5).font('Helvetica-Bold').text('MAHMOUD ABD EL-GHAFFAR (Mahmoud Zanaty)', { align: 'left' });
  doc.moveDown(0.12);
  doc.fillColor(primaryColor).fontSize(9.8).font('Helvetica-Bold').text(roleTitle);
  doc.moveDown(0.22);

  // Contact Info
  doc.fillColor(bodyTextColor).fontSize(8.1).font('Helvetica').text('Cairo / Benha, Egypt   •   Phone: ', { continued: true });
  doc.fillColor(primaryColor).font('Helvetica-Bold').text('+20 102 419 0741', { link: 'tel:+201024190741', underline: true, continued: true });
  doc.fillColor(bodyTextColor).font('Helvetica').text('   •   Email: ', { continued: true });
  doc.fillColor(primaryColor).font('Helvetica-Bold').text('mahmoudzanaty454@gmail.com', { link: 'mailto:mahmoudzanaty454@gmail.com', underline: true });

  doc.moveDown(0.12);
  doc.fillColor(bodyTextColor).fontSize(8.1).font('Helvetica').text('LinkedIn: ', { continued: true });
  doc.fillColor(primaryColor).font('Helvetica-Bold').text('linkedin.com/in/mahmoud-abd-el-gaffar-4aa378219', { link: 'https://www.linkedin.com/in/mahmoud-abd-el-gaffar-4aa378219/', underline: true, continued: true });
  doc.fillColor(bodyTextColor).font('Helvetica').text('   •   GitHub: ', { continued: true });
  doc.fillColor(primaryColor).font('Helvetica-Bold').text('github.com/8ofrii', { link: 'https://github.com/8ofrii', underline: true, continued: true });
  doc.fillColor(bodyTextColor).font('Helvetica').text('   •   Portfolio: ', { continued: true });
  doc.fillColor(primaryColor).font('Helvetica-Bold').text('portfolio-mrt6.onrender.com', { link: 'https://portfolio-mrt6.onrender.com/', underline: true });

  // 2. Professional Summary
  addSectionHeader('Professional Summary');
  doc.fillColor(bodyTextColor).fontSize(8.4).font('Helvetica').text(summaryText, {
    lineGap: 1.6,
    align: 'justify',
    width: contentWidth
  });

  // 3. Core Technical Competencies
  addSectionHeader('Core Technical Competencies');
  addBullet('AI Agents & Workflow Automation', 'AI Agents, Multi-Agent Systems (LangChain, LangGraph), Flowise & Chatflow APIs, AI MicroMind Platform (30+ Native Core Nodes), n8n, Make, Zapier, Model Context Protocol (MCP), RAG Pipelines (Pinecone, pgvector), OpenRouter / OpenAI / Claude / Gemini APIs, Arabic NLP.');
  addBullet('Full-Stack & Mobile Engineering', 'TypeScript, JavaScript (ES6+), Node.js, Express.js, NestJS, React 19, Next.js 14 (App Router), React Native (Expo), HTML5, CSS3, Tailwind CSS v4, Bootstrap 5, Bilingual RTL/LTR UI Architecture (i18next), Recharts, TanStack React Query.');
  addBullet('Databases, BI & Security', 'PostgreSQL 16 (Prisma ORM, Parameterized SQL, pgvector, Audit Logging), MySQL, SQL Server, Redis & BullMQ, Deterministic RBAC Security, JWT & OAuth 2.0, PII Anonymization Boundaries, Conversational BI (Rebort Bot / NL-to-SQL & OData).');
  addBullet('Enterprise ERP & SaaS Integrations', 'REST APIs, Webhooks, Oracle ERP / Fusion, Microsoft Dynamics 365 (OData), SAP, Odoo, Lark Suite, Bubble.io, Teamwork & Teamwork Desk, ConnectWise, ClickUp, HubSpot CRM, Google Workspace, Microsoft 365, WhatsApp Business API (WAPA), Telegram, Slack, Discord, Zoom, Paymob.');
  addBullet('Cloud, DevOps & Quality Assurance', 'Google Antigravity, Claude Code, OpenAI Codex, Docker & Docker Compose, Turborepo Monorepos, AWS (EC2, S3), DigitalOcean Linux VPS, Render Cloud, Git/GitHub Actions CI/CD, Vitest Automated Testing, Playwright E2E.');

  // 4. Professional Experience
  addSectionHeader('Professional Experience');

  // Job 1
  doc.fillColor(darkColor).fontSize(9.2).font('Helvetica-Bold').text('AI Product & Automation Engineer ', { continued: true });
  doc.fillColor(primaryColor).text('— AI MicroMind', { continued: true });
  doc.fillColor(mutedColor).font('Helvetica').text('  |  2024 – Present (Cairo, Egypt)');
  doc.moveDown(0.12);

  doc.fillColor(mutedColor).fontSize(7.9).font('Helvetica-Oblique').text('Startup platform & product engineering environment with full end-to-end ownership across AI engines, platform nodes, and web/mobile applications:');
  doc.moveDown(0.16);

  addBullet('End-to-End Product Ownership', 'Independently owned deliverables from business requirements discovery, third-party API research, and relational schema design through AI-assisted implementation (Claude Code, Google Antigravity), endpoint verification, and cloud deployment.');
  addBullet('Core Platform & Native Nodes (30+ Nodes)', 'Engineered and co-built 30+ native integration nodes directly inside the AI MicroMind Core runtime (Node.js) including WhatsApp Business API (WAPA), Telegram, Gmail, Weather, Model Context Protocol (MCP) Client/Server dispatchers, Pinecone Vector DB, Webhook triggers, Cron Schedulers, and PostgreSQL Audit Loggers.');
  addBullet('Conversational AI Data Agent & Rebort Bot BI', 'Architected a schema-aware conversational Business Intelligence agent translating natural language questions into safe, read-only parameterized SQL and OData queries across PostgreSQL, MySQL, SQL Server, and Enterprise ERPs (Oracle, SAP, Microsoft Dynamics 365, Odoo).');
  addBullet('Workflow Creation & Monetization (Flowise APIs)', 'Researched and integrated Flowise platform APIs to build an automated workflow creation engine; enabled natural-language-to-Chatflow/Agent Flow construction with dynamic LLM model selection, user/platform API key provisioning, and token-based monetization logic.');
  addBullet('Full-Stack Apps, Mobile & 12+ Integrations', 'Built and deployed responsive web dashboards, full-stack mobile applications, and MicroApps middleware connecting 12+ enterprise platforms (Lark Suite, Bubble.io, Teamwork, ConnectWise, ClickUp, HubSpot, Zoom, Slack, Discord) to PostgreSQL backends on Render, AWS, and Linux VPS.');

  doc.moveDown(0.18);

  // Job 2
  doc.fillColor(darkColor).fontSize(9.2).font('Helvetica-Bold').text('Workflow Automation & Operations Specialist ', { continued: true });
  doc.fillColor(primaryColor).text('— Operatives', { continued: true });
  doc.fillColor(mutedColor).font('Helvetica').text('  |  2020 – 2022 (Cairo, Egypt)');
  doc.moveDown(0.15);

  addBullet('Workflow Automation Engineer (2021 – 2022)', 'Designed, deployed, and maintained internal event-driven automations using n8n, Zapier, Make, and Teamwork; eliminated manual data entry bottlenecks through webhook integrations and dynamic variable mapping (task IDs, owners, SLA statuses).');
  addBullet('Operations & E-Invoicing Specialist (2020 – 2021)', 'Administered operational workflows, monitored execution logs for SLA compliance, and collaborated with technical teams to troubleshoot electronic invoicing (E-Invoicing) and enterprise software integration discrepancies.');

  // 5. Selected Key Projects
  addSectionHeader('Selected Key Projects');

  addProjectHeader(
    1,
    'Smart Task Assistant — AI Task Engine with Deterministic RBAC',
    'Public Production',
    'github.com/8ofrii/smart-task-assistant',
    'https://github.com/8ofrii/smart-task-assistant',
    'Live Demo',
    'https://smart-task-assistant-5gu8.onrender.com'
  );
  addBullet('TypeScript, PostgreSQL & RBAC Security', 'Built an intelligent enterprise task assistant enforcing deterministic Role-Based Access Control (RBAC) in PostgreSQL that isolates the AI layer from operational execution, preventing prompt injection and privilege escalation. Features colloquial Arabic NLP date parsing, immutable audit logging, and 29 automated tests (Vitest).');

  addProjectHeader(
    2,
    'Down Plus — Multi-Tenant Digital Health & AI Clinical Engine',
    'Full-Stack & Mobile Monorepo',
    'github.com/8ofrii/downplus',
    'https://github.com/8ofrii/downplus',
    null,
    null
  );
  addBullet('NestJS, Next.js 14, React Native (Expo) & PostgreSQL 16 (pgvector)', 'Architected a Turborepo digital health platform empowering families of children with Down Syndrome with AAP clinical supervision, milestone analytics, an Independence Matrix, Redis/BullMQ queues, Paymob payments, and an AI Anonymization Boundary ensuring zero patient PII reaches external LLMs.');

  addProjectHeader(
    3,
    'Hesaby (Engineers Management) — AI Construction & Engineering ERP',
    'Web & Mobile ERP',
    'github.com/8ofrii/Engineers-Management',
    'https://github.com/8ofrii/Engineers-Management',
    null,
    null
  );
  addBullet('React (Vite), Node.js/Express, Prisma, PostgreSQL & Expo', 'Engineered a bilingual (Arabic/English RTL) construction ERP managing engineering projects, budgets vs. actual costs, clients, suppliers, 14% VAT invoicing, bank CSV reconciliation, and multi-role JWT RBAC (Admin, Project Manager, Engineer, Accountant).');

  addProjectHeader(
    4,
    'AI Workflow Creation & Monetization Engine',
    'AI MicroMind Internal',
    null,
    null,
    null,
    null
  );
  addBullet('Flowise APIs, Node.js & Token Monetization', 'Integrated Flowise REST APIs to automatically construct Chatflows and Agent Flows from natural language problem statements; implemented dynamic LLM routing, BYOK/platform API key management, and token-based billing hooks verified across all endpoints.');

  addProjectHeader(
    5,
    'Conversational AI Data Agent & Rebort Bot BI Framework',
    'AI MicroMind Enterprise BI',
    null,
    null,
    null,
    null
  );
  addBullet('NL-to-SQL/OData, PostgreSQL & Enterprise ERPs', 'Engineered a schema-aware conversational BI interface translating natural language business inquiries into safe, read-only parameterized queries across PostgreSQL, SQL Server, and ERPs (Oracle, SAP, Dynamics 365, Odoo), returning structured tables and executive summaries.');

  addProjectHeader(
    6,
    'Future of Egypt (FOE) — Unified Sovereign Procurement Portal',
    'Executive Web Portal',
    'github.com/8ofrii/foe-procurement-portal',
    'https://github.com/8ofrii/foe-procurement-portal',
    null,
    null
  );
  addBullet('React 19, Vite 8 & Tailwind CSS v4', 'Developed a multi-directorate procurement portal featuring 8 executive directorate hubs, automated committee schedules, an interactive AI procurement ChatBot, instant Ctrl+K command-palette search, and 4-language RTL/LTR internationalization (AR/EN/FR/ES).');

  addProjectHeader(
    7,
    'Finance Navigator — E-Invoicing & Financial Intelligence Dashboard',
    'Full-Stack Analytics',
    'github.com/8ofrii/finance-navigator-dashboard',
    'https://github.com/8ofrii/finance-navigator-dashboard',
    'Live Dashboard',
    'https://finance-navigator-dashboard.onrender.com'
  );
  addBullet('React 19, TanStack Query, Recharts, Express 5 & PostgreSQL', 'Built a full-stack financial intelligence platform and REST API analyzing electronic invoicing records, top customer revenue concentration, and cashflow analytics deployed on Render.');

  addProjectHeader(
    8,
    'Edhak & Smile Inn — Bilingual Healthcare Portals & AI Booking Engines',
    'Full-Stack Healthcare Web',
    'github.com/8ofrii/ed7ak',
    'https://github.com/8ofrii/ed7ak',
    'github.com/8ofrii/smile-inn',
    'https://github.com/8ofrii/smile-inn'
  );
  addBullet('JavaScript (ES6+), Vite, Node.js & Express', 'Engineered bilingual (Arabic/English) dental clinic web platforms featuring an interactive patient AI chatbot, multi-step appointment booking wizard, interactive Before/After clinical comparison sliders, and specialist directories.');

  // 6. Education & Training
  addSectionHeader('Education & Professional Training');
  doc.fillColor(darkColor).fontSize(8.6).font('Helvetica-Bold').text('B.Sc. in Computer Engineering ', { continued: true });
  doc.fillColor(bodyTextColor).font('Helvetica').text('— Faculty of Engineering Shoubra, Benha University (Graduated 2025)');
  doc.moveDown(0.1);
  doc.fillColor(mutedColor).fontSize(8).font('Helvetica-Oblique').text('Focus: Computer Systems Architecture, Relational Database Management Systems, Algorithms, Software Engineering & AI Systems.');
  doc.moveDown(0.18);
  doc.fillColor(darkColor).fontSize(8.6).font('Helvetica-Bold').text('Web Design & Freelancing Professional Diploma (120 Hours) ', { continued: true });
  doc.fillColor(bodyTextColor).font('Helvetica').text('— NTI / ITIDA (National Telecommunication Institute, 2024)');
  doc.moveDown(0.1);
  doc.fillColor(mutedColor).fontSize(8).font('Helvetica-Oblique').text('Specialization: Semantic HTML5, Modern CSS3, JavaScript, Bootstrap 5, Responsive UI/UX Principles, Personal Branding & Client Proposals.');

  doc.end();

  stream.on('finish', () => {
    console.log(`Generated PDF: ${outputPath}`);
  });
}

// 1. Primary: AI Product & Full-Stack Engineer
const summaryProduct = "Computer Engineering graduate and AI Product & Full-Stack Engineer specializing in translating complex business requirements into complete, production-ready AI systems, multi-tenant web & mobile applications, and enterprise workflow automation engines. Experienced in end-to-end technical ownership—spanning requirements discovery, system & database architecture, AI-augmented development (leveraging Claude Code, Google Antigravity, and Codex), API integrations, and automated testing. Proven track record in building 30+ native platform integration nodes, conversational BI data agents (NL-to-SQL/OData) over relational databases and ERPs, Flowise workflow creation & monetization systems, and full-stack SaaS/ERP applications using TypeScript, Node.js, NestJS, React, Next.js, React Native, and PostgreSQL.";

generateResumePDF(
  'AI Product & Full-Stack Engineer  |  AI Agents, Workflow Automation & Enterprise Apps',
  summaryProduct,
  path.join(__dirname, 'Mahmoud_Abd_El-Ghaffar_Resume.pdf')
);

generateResumePDF(
  'AI Product & Full-Stack Engineer  |  AI Agents, Workflow Automation & Enterprise Apps',
  summaryProduct,
  path.join(__dirname, 'Mahmoud_Abd_El-Ghaffar_CV.pdf')
);

// 2. Tailored: AI Automation & Integration Engineer
const summaryAutomation = "Computer Engineering graduate and AI Automation & Integration Engineer with extensive experience designing, scaling, and deploying enterprise workflow automation ecosystems since 2021. Built and co-built 30+ native platform integration nodes in AI MicroMind Core, automated Flowise Chatflow creation & monetization pipelines, and engineered conversational BI agents (NL-to-SQL/OData) connecting enterprise databases (PostgreSQL, MySQL, SQL Server) and ERPs (Oracle, SAP, Dynamics 365, Odoo) with 12+ SaaS platforms (Lark, Bubble.io, Teamwork, ConnectWise, HubSpot, WAPA). Combines full-stack TypeScript/Node.js/React engineering with modern AI coding tools (Claude Code, Google Antigravity) for rapid end-to-end delivery.";

generateResumePDF(
  'AI Automation & Integration Engineer  |  Multi-Agent Systems, ERP BI & Workflow Platforms',
  summaryAutomation,
  path.join(__dirname, 'Mahmoud_Abd_El-Ghaffar_Automation_Engineer.pdf')
);
