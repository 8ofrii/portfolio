const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  ExternalHyperlink,
  AlignmentType,
  UnderlineType,
  BorderStyle,
  TabStopType,
  TabStopPosition
} = require('docx');
const fs = require('fs');
const path = require('path');

async function createResumeDocx(roleTitle, summaryText, outputPath) {
  const primaryColor = "0284C7";
  const darkColor = "0F2942";
  const bodyColor = "334155";
  const mutedColor = "64748B";

  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            font: "Calibri",
            size: 20, // 10pt
            color: bodyColor,
          },
          paragraph: {
            spacing: { line: 260, before: 40, after: 40 },
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 680,
              bottom: 680,
              left: 720,
              right: 720,
            },
          },
        },
        children: [
          // Header: Name
          new Paragraph({
            alignment: AlignmentType.LEFT,
            spacing: { before: 0, after: 30 },
            children: [
              new TextRun({
                text: "MAHMOUD ABD EL-GHAFFAR (Mahmoud Zanaty)",
                bold: true,
                size: 30, // 15pt
                color: darkColor,
              }),
            ],
          }),
          // Role Title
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
          // Contact Information Line 1
          new Paragraph({
            spacing: { before: 0, after: 40 },
            children: [
              new TextRun({ text: "Cairo / Benha, Egypt  •  Phone: " }),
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
              new TextRun({ text: "  •  Email: " }),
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
            ],
          }),
          // Contact Information Line 2
          new Paragraph({
            spacing: { before: 0, after: 110 },
            children: [
              new TextRun({ text: "LinkedIn: " }),
              new ExternalHyperlink({
                children: [
                  new TextRun({
                    text: "linkedin.com/in/mahmoud-abd-el-gaffar-4aa378219",
                    color: primaryColor,
                    bold: true,
                    underline: { type: UnderlineType.SINGLE },
                  }),
                ],
                link: "https://www.linkedin.com/in/mahmoud-abd-el-gaffar-4aa378219/",
              }),
              new TextRun({ text: "  •  GitHub: " }),
              new ExternalHyperlink({
                children: [
                  new TextRun({
                    text: "github.com/8ofrii",
                    color: primaryColor,
                    bold: true,
                    underline: { type: UnderlineType.SINGLE },
                  }),
                ],
                link: "https://github.com/8ofrii",
              }),
              new TextRun({ text: "  •  Portfolio: " }),
              new ExternalHyperlink({
                children: [
                  new TextRun({
                    text: "portfolio-mrt6.onrender.com",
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
          createSectionHeader("PROFESSIONAL SUMMARY", darkColor),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { before: 50, after: 100 },
            children: [
              new TextRun({ text: summaryText }),
            ],
          }),

          // Section: Core Technical Competencies
          createSectionHeader("CORE TECHNICAL COMPETENCIES", darkColor),
          createBulletPoint("AI & Automation", "AI Agents, Workflow Automation, Flowise, MicroMind Platform, n8n, Make, Zapier, RAG Concepts, LangChain, LangGraph, Model Context Protocol (MCP), LLM API Integrations.", darkColor, bodyColor),
          createBulletPoint("Enterprise Integrations", "REST APIs, Webhooks, OAuth 2.0, Google Workspace, Microsoft 365, CRM Integrations (HubSpot), WhatsApp Integration Initiatives, ERP Exposure (SAP, Odoo, Oracle).", darkColor, bodyColor),
          createBulletPoint("Web & UI Engineering", "HTML5, CSS3, Bootstrap 5, Responsive UI/UX, Dashboard Development, JavaScript (Practical Foundation), Frontend/Backend Integration.", darkColor, bodyColor),
          createBulletPoint("Databases", "PostgreSQL (Direct Hands-on), MySQL (Direct Hands-on), Relational Schema Design, Parameterized Querying.", darkColor, bodyColor),
          createBulletPoint("Development & Cloud", "Google Antigravity, Claude Code, Git/GitHub, Render, Docker, AWS, DigitalOcean, Linux VPS.", darkColor, bodyColor),
          createBulletPoint("Programming Foundations", "JavaScript (Practical Foundation), TypeScript (Basic), Python (Basic).", darkColor, bodyColor),

          // Section: Professional Experience
          createSectionHeader("PROFESSIONAL EXPERIENCE", darkColor),
          createJobHeader("AI & Automation Engineer", "AI MicroMind", "2024 – Present", darkColor, primaryColor, mutedColor),
          createSubHeader("Startup environment owning technical tasks end-to-end from requirements analysis to testing and delivery:", mutedColor),
          createBulletPoint("End-to-End Ownership", "Independently led technical tasks from requirements gathering and API research through solution design, AI-assisted coding, code review, debugging, testing, and delivery.", darkColor, bodyColor),
          createBulletPoint("AI Platform & Node Development", "Modified existing platform components and built new custom nodes from scratch, enhancing node actions and resolving bugs using Claude Code and Google Antigravity.", darkColor, bodyColor),
          createBulletPoint("AI Data Agent & Report Bot", "Worked on conversational AI tools including a Report Bot and Data Agent that interpret natural-language questions, query connected business databases, and return formatted reports.", darkColor, bodyColor),
          createBulletPoint("Workflow Creation & Monetization (Internal)", "Independently implemented an internal system integrating Flowise APIs to generate Chatflows and Agent Flows from natural language problem descriptions, with LLM selection, API key routing, and monetization support.", darkColor, bodyColor),
          createBulletPoint("Web Applications & Integrations", "Built responsive web dashboards connected to backend APIs and databases (deployed on Render); worked on integrations across Google Workspace, Microsoft 365, HubSpot, webhooks, and external APIs.", darkColor, bodyColor),

          createJobHeader("Workflow Automation & Operations", "Operatives", "2020 – 2022", darkColor, primaryColor, mutedColor),
          createBulletPoint("Internal Workflow Automation (2021 – 2022)", "Built internal business process automations using Zapier, Make, n8n, Teamwork, and Teamwork Desk, utilizing event-driven triggers, webhooks, comment-based automation, and dynamic variable mapping.", darkColor, bodyColor),
          createBulletPoint("Operations & E-Invoicing Support (2020 – 2021)", "Worked with electronic invoicing processes, troubleshot system discrepancies, and supported enterprise applications with exposure to SAP, Odoo, and Oracle.", darkColor, bodyColor),

          // Section: Selected Key Projects
          createSectionHeader("SELECTED KEY PROJECTS", darkColor),
          createProjectHeader("1. Smart Task Assistant", "Public Production", "https://github.com/8ofrii/smart-task-assistant", darkColor, primaryColor),
          createBulletPoint("Architecture & Security", "Personal project built with TypeScript & PostgreSQL enforcing deterministic Role-Based Access Control (RBAC) that isolates the AI layer from business execution rules. Includes Arabic/English NLP, audit logging, and 29 automated tests (Vitest).", darkColor, bodyColor),

          createProjectHeader("2. AI Workflow Creation & Monetization System", "Internal • Unpublished", null, darkColor, mutedColor),
          createBulletPoint("Flowise API Integration", "Researched Flowise APIs and endpoints to automate Chatflow and Agent Flow creation from natural language inputs, supporting user/platform API key selection and monetization logic with completed endpoint testing.", darkColor, bodyColor),

          createProjectHeader("3. AI Data Agent & Conversational Reporting", "Internal • Anonymized", null, darkColor, mutedColor),
          createBulletPoint("Database Intelligence", "Natural-language interface connecting to business databases, retrieving relevant operational results, and formatting structured report outputs for stakeholders.", darkColor, bodyColor),

          // Section: Education & Training
          createSectionHeader("EDUCATION & PROFESSIONAL TRAINING", darkColor),
          createEducationItem("B.Sc. in Computer Engineering", "Faculty of Engineering, Shoubra — Benha University", "Graduated 2025", darkColor, bodyColor, mutedColor),
          createEducationItem("Web Designer Professional Training (120 Hours)", "NTI / ITIDA (National Telecommunication Institute)", "Aug 25 – Sep 19, 2024", darkColor, bodyColor, mutedColor),
          new Paragraph({
            spacing: { before: 10, after: 40 },
            children: [
              new TextRun({
                text: "Focus: HTML, CSS, JavaScript, Bootstrap, UI/UX Fundamentals, Portfolio Development, Pricing, Project Management & Proposal Writing.",
                size: 18,
                color: mutedColor,
              }),
            ],
          }),
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(outputPath, buffer);
  console.log(`Generated DOCX: ${outputPath}`);
}

function createSectionHeader(title, darkColor) {
  return new Paragraph({
    spacing: { before: 150, after: 70 },
    border: {
      bottom: {
        color: "CBD5E1",
        space: 3,
        style: BorderStyle.SINGLE,
        size: 6,
      },
    },
    children: [
      new TextRun({
        text: title,
        bold: true,
        size: 21,
        color: darkColor,
      }),
    ],
  });
}

function createJobHeader(role, company, period, darkColor, primaryColor, mutedColor) {
  return new Paragraph({
    spacing: { before: 90, after: 30 },
    tabStops: [
      {
        type: TabStopType.RIGHT,
        position: TabStopPosition.MAX,
      },
    ],
    children: [
      new TextRun({ text: `${role} `, bold: true, color: darkColor, size: 21 }),
      new TextRun({ text: `— ${company}`, color: primaryColor, bold: true, size: 20 }),
      new TextRun({ text: `\t${period}`, color: mutedColor, bold: true, size: 19 }),
    ],
  });
}

function createSubHeader(text, mutedColor) {
  return new Paragraph({
    spacing: { before: 10, after: 40 },
    children: [
      new TextRun({ text, italics: true, color: mutedColor, size: 18 }),
    ],
  });
}

function createProjectHeader(title, type, url, darkColor, badgeColor) {
  const children = [
    new TextRun({ text: `${title} `, bold: true, color: darkColor, size: 20 }),
    new TextRun({ text: `[${type}]`, color: badgeColor, bold: true, size: 18 }),
  ];

  if (url) {
    children.push(new TextRun({ text: " — " }));
    children.push(
      new ExternalHyperlink({
        children: [
          new TextRun({ text: "GitHub Repository", color: "0284C7", underline: { type: UnderlineType.SINGLE }, size: 18 }),
        ],
        link: url,
      })
    );
  }

  return new Paragraph({
    spacing: { before: 80, after: 30 },
    children,
  });
}

function createEducationItem(title, institution, year, darkColor, bodyColor, mutedColor) {
  return new Paragraph({
    spacing: { before: 50, after: 20 },
    children: [
      new TextRun({ text: `${title} `, bold: true, color: darkColor, size: 19 }),
      new TextRun({ text: `— ${institution} `, color: bodyColor, size: 19 }),
      new TextRun({ text: `(${year})`, color: mutedColor, size: 18 }),
    ],
  });
}

function createBulletPoint(label, content, darkColor, bodyColor) {
  return new Paragraph({
    bullet: { level: 0 },
    alignment: AlignmentType.JUSTIFIED,
    spacing: { before: 20, after: 35 },
    children: [
      new TextRun({ text: `${label}: `, bold: true, color: darkColor }),
      new TextRun({ text: content, color: bodyColor }),
    ],
  });
}

async function main() {
  const summaryProduct = "Computer Engineering graduate and AI Product Engineer specializing in translating business requirements into complete, production-ready digital products. Experienced in end-to-end technical ownership—spanning requirements research, solution architecture, AI-assisted development (using Claude Code and Google Antigravity), API integrations, and thorough testing. Proven ability in developing custom platform integration nodes, conversational BI data agents over relational databases, workflow creation and monetization systems, and responsive web dashboards.";

  const summaryAutomation = "Computer Engineering graduate and AI Automation & Integration Engineer with workflow automation experience dating back to 2021. Specializes in building custom platform nodes, event-driven webhooks, API integrations, and conversational AI agents connecting relational databases (PostgreSQL, MySQL), workspace tools, and CRM/ERP interfaces. Employs AI-assisted development workflows to rapidly prototype, test, and deliver end-to-end automations.";

  await createResumeDocx(
    "AI Product Engineer  |  AI Solutions, Automation & Web Applications",
    summaryProduct,
    path.join(__dirname, "Mahmoud_Abd_El-Ghaffar_AI_Product_Engineer.docx")
  );

  await createResumeDocx(
    "AI Automation & Integration Engineer  |  Workflow Platforms & Enterprise Integrations",
    summaryAutomation,
    path.join(__dirname, "Mahmoud_Abd_El-Ghaffar_Automation_Engineer.docx")
  );
}

main();
