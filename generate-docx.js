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
            size: 20, // 10pt
            color: bodyColor,
          },
          paragraph: {
            spacing: { line: 276, before: 60, after: 60 },
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 720,    // 0.5 inch
              bottom: 720,
              left: 720,
              right: 720,
            },
          },
        },
        children: [
          // Header: Name
          new Paragraph({
            alignment: AlignmentType.LEFT,
            spacing: { before: 0, after: 40 },
            children: [
              new TextRun({
                text: "MAHMOUD ABD EL-GHAFFAR",
                bold: true,
                size: 32, // 16pt
                color: darkColor,
              }),
            ],
          }),
          // Title
          new Paragraph({
            alignment: AlignmentType.LEFT,
            spacing: { before: 0, after: 80 },
            children: [
              new TextRun({
                text: roleTitle,
                bold: true,
                size: 22, // 11pt
                color: primaryColor,
              }),
            ],
          }),
          // Contact Information
          new Paragraph({
            spacing: { before: 0, after: 120 },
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
                    text: "GitHub",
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
            spacing: { before: 60, after: 140 },
            children: [
              new TextRun({
                text: summaryText,
              }),
            ],
          }),

          // Section: Core Competencies
          createSectionHeader("CORE COMPETENCIES"),
          createBulletPoint("AI & Automation", "AI Agents, Workflow Automation, Flowise, MicroMind Platform, n8n, Make, Zapier, RAG Concepts, LangChain, LangGraph, Model Context Protocol (MCP), LLM APIs."),
          createBulletPoint("Enterprise Integrations", "REST APIs, Webhooks, OAuth 2.0, Google Workspace, Microsoft 365, CRM (HubSpot), ERP Data Interfaces, WhatsApp Business API (WAPA)."),
          createBulletPoint("Web & UI Development", "HTML5, CSS3, JavaScript (Core Foundation), Bootstrap, Responsive UI/UX, Component Architecture, Product Dashboards."),
          createBulletPoint("Databases", "PostgreSQL (Direct Hands-on), MySQL, Relational Schema Design, Parameterized Querying."),
          createBulletPoint("Tools & Deployment", "Google Antigravity, Claude Code, Git/GitHub, Docker, Render, AWS, Linux VPS."),
          createBulletPoint("Programming Foundations", "JavaScript (Practical Experience), TypeScript (Basic), Python (Basic)."),

          // Section: Professional Experience
          createSectionHeader("PROFESSIONAL EXPERIENCE"),
          createJobHeader("AI & Automation Engineer", "AI MicroMind", "2024 – Present"),
          createSubHeader("Startup environment with end-to-end task ownership across platform features and integrations:"),
          createBulletPoint("End-to-End Task Ownership", "Independently owned features from requirements gathering through technical research, solution design, AI-assisted implementation, code review, debugging, and delivery."),
          createBulletPoint("AI Platform & Node Development", "Engineered and enhanced native platform nodes in Node.js runtime (including WAPA WhatsApp API, Telegram, Webhook dispatchers, Cron Schedulers, and PostgreSQL logging) utilizing AI-assisted development tools (Claude Code, Google Antigravity)."),
          createBulletPoint("AI Data Agent & Reporting", "Developed an AI Data Agent translating natural language queries into relational database operations, delivering automated analytical business summaries without manual SQL reporting."),
          createBulletPoint("Workflow Creation & Monetization (Internal)", "Researched and integrated Flowise platform APIs to build an end-to-end workflow creation engine; enabled automated Chatflow/Agent Flow construction from natural language problem definitions with LLM model selection, API key configuration, and monetization mechanisms."),
          createBulletPoint("Web Applications & Dashboards", "Built and deployed responsive web dashboards connecting client interfaces with backend APIs and PostgreSQL databases on Render."),

          createJobHeader("Workflow Automation & Operations Specialist", "Operatives", "2020 – 2022"),
          createBulletPoint("Workflow Automation (2021 – 2022)", "Designed and maintained internal event-driven automations using n8n, Zapier, Make, and Teamwork; eliminated manual bottlenecks through webhook integrations and dynamic variable mapping."),
          createBulletPoint("Operations & E-Invoicing Support (2020 – 2021)", "Troubleshooted operational discrepancies and supported electronic invoicing system workflows across enterprise business software."),

          // Section: Selected Projects
          createSectionHeader("SELECTED PROJECTS"),
          createProjectHeader("Smart Task Assistant", "Public Production Project", "https://github.com/8ofrii/smart-task-assistant"),
          createBulletPoint("Architecture & Security", "Engineered an intelligent task management system in TypeScript & PostgreSQL enforcing deterministic Role-Based Access Control (RBAC) that isolates the AI layer from operational execution. Documented with 29 automated tests (Vitest) and live deployment on Render."),

          createProjectHeader("AI Workflow Creation & Monetization System", "Internal Development Project", null),
          createBulletPoint("API Integration", "Researched Flowise APIs to automate Chatflow and Agent Flow creation from natural language descriptions; implemented API key management and token-based usage monetization with complete endpoint testing."),

          createProjectHeader("AI Data Agent & Conversational Reporting", "Internal Project", null),
          createBulletPoint("Business Intelligence", "Engineered a natural-language-to-SQL conversational interface that inspects schema metadata and extracts structured business reports securely."),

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
    spacing: { before: 180, after: 80 },
    heading: HeadingLevel.HEADING_2,
    children: [
      new TextRun({
        text: title,
        bold: true,
        size: 22,
        color: "0F172A",
      }),
    ],
  });
}

function createJobHeader(role, company, period) {
  return new Paragraph({
    spacing: { before: 100, after: 40 },
    children: [
      new TextRun({ text: `${role} `, bold: true, color: "0F172A", size: 21 }),
      new TextRun({ text: `— ${company} `, color: "0284C7", bold: true, size: 20 }),
      new TextRun({ text: `(${period})`, color: "64748B", size: 19 }),
    ],
  });
}

function createSubHeader(text) {
  return new Paragraph({
    spacing: { before: 20, after: 40 },
    children: [
      new TextRun({ text: text, italics: true, color: "475569", size: 19 }),
    ],
  });
}

function createProjectHeader(title, type, url) {
  const children = [
    new TextRun({ text: `${title} `, bold: true, color: "0F172A", size: 21 }),
    new TextRun({ text: `[${type}]`, color: "0284C7", bold: true, size: 19 }),
  ];

  if (url) {
    children.push(new TextRun({ text: " — " }));
    children.push(
      new ExternalHyperlink({
        children: [
          new TextRun({ text: "View Repository", color: "0284C7", underline: { type: UnderlineType.SINGLE }, size: 19 }),
        ],
        link: url,
      })
    );
  }

  return new Paragraph({
    spacing: { before: 100, after: 40 },
    children,
  });
}

function createEducationItem(title, institution, year) {
  return new Paragraph({
    spacing: { before: 60, after: 40 },
    children: [
      new TextRun({ text: `${title} `, bold: true, color: "0F172A", size: 20 }),
      new TextRun({ text: `— ${institution} `, color: "334155", size: 20 }),
      new TextRun({ text: `(${year})`, color: "64748B", size: 19 }),
    ],
  });
}

function createBulletPoint(label, content) {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { before: 30, after: 40 },
    children: [
      new TextRun({ text: `${label}: `, bold: true, color: "0F172A" }),
      new TextRun({ text: content, color: "334155" }),
    ],
  });
}

// 1. Primary Profile: AI Product Engineer
const summaryProduct = "Computer Engineering graduate and AI Product Engineer specializing in translating business requirements into complete, production-ready digital products. Experienced in end-to-end technical ownership—spanning requirements research, solution architecture, AI-assisted development (leveraging Claude Code and Google Antigravity), API integrations, and thorough testing. Proven ability in developing custom platform integration nodes, conversational BI data agents over relational databases, workflow creation and monetization systems, and responsive web dashboards.";

createResumeDocx(
  "AI Product Engineer  |  AI Solutions, Automation & Web Applications",
  summaryProduct,
  path.join(__dirname, "Mahmoud_Abd_El-Ghaffar_AI_Product_Engineer.docx")
);

// 2. Tailored Profile: AI Automation & Integration Engineer
const summaryAutomation = "Computer Engineering graduate and AI Automation & Integration Engineer with extensive experience designing and deploying robust workflow automation systems since 2021. Specializes in building native platform integration nodes, event-driven webhooks, and conversational AI agents connecting enterprise databases (PostgreSQL, MySQL), ERP/CRM platforms, and messaging APIs. Employs AI-assisted development workflows to rapidly prototype, test, and deliver end-to-end automations.";

createResumeDocx(
  "AI Automation & Integration Engineer  |  Workflow Platforms & Enterprise Integrations",
  summaryAutomation,
  path.join(__dirname, "Mahmoud_Abd_El-Ghaffar_Automation_Engineer.docx")
);
