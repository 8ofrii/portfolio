const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

function generateResumePDF(roleTitle, summaryText, outputPath) {
  const doc = new PDFDocument({
    size: 'A4',
    margin: 36,
    compress: false,
    info: {
      Title: `Mahmoud Abd El-Ghaffar - ${roleTitle}`,
      Author: 'Mahmoud Abd El-Ghaffar (Mahmoud Zanaty)',
      Subject: 'Professional Resume - AI Product Engineer',
      Keywords: 'AI Product Engineer, AI Solutions, Workflow Automation, Web Applications, Smart Task Assistant, Flowise, MicroMind, TypeScript, PostgreSQL, REST APIs'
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
  const margin = 36;
  const contentWidth = pageWidth - (margin * 2);

  // Helper: Section Divider
  function addSectionHeader(title) {
    doc.moveDown(0.5);
    doc.fillColor(darkColor).fontSize(10.5).font('Helvetica-Bold').text(title.toUpperCase(), { characterSpacing: 0.5 });
    doc.strokeColor(ruleColor).lineWidth(0.8)
       .moveTo(margin, doc.y + 2)
       .lineTo(pageWidth - margin, doc.y + 2)
       .stroke();
    doc.moveDown(0.35);
  }

  // Helper: Bullet point with bold prefix
  function addBullet(label, text) {
    const bulletIndent = 12;
    doc.fillColor(darkColor).fontSize(8.5).font('Helvetica-Bold').text('•  ' + label + ': ', margin, doc.y, {
      continued: true,
      lineGap: 1.5,
      width: contentWidth
    });
    doc.fillColor(bodyTextColor).font('Helvetica').text(text, {
      lineGap: 1.5,
      width: contentWidth
    });
    doc.moveDown(0.2);
  }

  // 1. Header
  doc.fillColor(darkColor).fontSize(18).font('Helvetica-Bold').text('MAHMOUD ABD EL-GHAFFAR (Mahmoud Zanaty)', { align: 'left' });
  doc.moveDown(0.15);
  doc.fillColor(primaryColor).fontSize(10).font('Helvetica-Bold').text(roleTitle);
  doc.moveDown(0.25);

  // Contact Info
  doc.fillColor(bodyTextColor).fontSize(8.2).font('Helvetica').text('Cairo / Benha, Egypt   •   Phone: ', { continued: true });
  doc.fillColor(primaryColor).font('Helvetica-Bold').text('+20 102 419 0741', { link: 'tel:+201024190741', underline: true, continued: true });
  doc.fillColor(bodyTextColor).font('Helvetica').text('   •   Email: ', { continued: true });
  doc.fillColor(primaryColor).font('Helvetica-Bold').text('mahmoudzanaty454@gmail.com', { link: 'mailto:mahmoudzanaty454@gmail.com', underline: true });

  doc.moveDown(0.15);
  doc.fillColor(bodyTextColor).fontSize(8.2).font('Helvetica').text('LinkedIn: ', { continued: true });
  doc.fillColor(primaryColor).font('Helvetica-Bold').text('linkedin.com/in/mahmoud-abd-el-gaffar-4aa378219', { link: 'https://www.linkedin.com/in/mahmoud-abd-el-gaffar-4aa378219/', underline: true, continued: true });
  doc.fillColor(bodyTextColor).font('Helvetica').text('   •   GitHub: ', { continued: true });
  doc.fillColor(primaryColor).font('Helvetica-Bold').text('github.com/8ofrii', { link: 'https://github.com/8ofrii', underline: true, continued: true });
  doc.fillColor(bodyTextColor).font('Helvetica').text('   •   Portfolio: ', { continued: true });
  doc.fillColor(primaryColor).font('Helvetica-Bold').text('portfolio-mrt6.onrender.com', { link: 'https://portfolio-mrt6.onrender.com/', underline: true });

  // 2. Professional Summary
  addSectionHeader('Professional Summary');
  doc.fillColor(bodyTextColor).fontSize(8.5).font('Helvetica').text(summaryText, {
    lineGap: 2,
    align: 'justify',
    width: contentWidth
  });

  // 3. Core Competencies
  addSectionHeader('Core Technical Competencies');
  addBullet('AI & Automation', 'AI Agents, Workflow Automation, Flowise, MicroMind Platform, n8n, Make, Zapier, RAG Concepts, LangChain, LangGraph, Model Context Protocol (MCP), LLM APIs.');
  addBullet('Enterprise Integrations', 'REST APIs, Webhooks, OAuth 2.0, Google Workspace, Microsoft 365, CRM Integrations (HubSpot), ERP Data Interfaces, WhatsApp Business API (WAPA).');
  addBullet('Web & UI Engineering', 'HTML5, CSS3, JavaScript (Core Foundation), Bootstrap, Responsive UI/UX, Component Architecture, Product Dashboards.');
  addBullet('Databases', 'PostgreSQL (Direct Hands-on), MySQL, Relational Schema Design, Parameterized Querying.');
  addBullet('Tools & Deployment', 'Google Antigravity, Claude Code, Git/GitHub, Docker, Render, AWS, Linux VPS.');
  addBullet('Programming Foundations', 'JavaScript (Practical), TypeScript (Basic), Python (Basic).');

  // 4. Professional Experience
  addSectionHeader('Professional Experience');

  // Job 1
  doc.fillColor(darkColor).fontSize(9.5).font('Helvetica-Bold').text('AI & Automation Engineer ', { continued: true });
  doc.fillColor(primaryColor).text('— AI MicroMind', { continued: true });
  doc.fillColor(mutedColor).font('Helvetica').text('  |  2024 – Present', { align: 'right' });
  doc.moveDown(0.15);

  doc.fillColor(mutedColor).fontSize(8).font('Helvetica-Oblique').text('Startup environment with end-to-end task ownership across platform features and integrations.');
  doc.moveDown(0.2);

  addBullet('End-to-End Ownership', 'Independently owned features from requirements gathering through technical research, solution design, AI-assisted implementation, code review, debugging, and delivery.');
  addBullet('Platform & Node Dev', 'Engineered and enhanced native platform nodes in Node.js runtime (WAPA WhatsApp API, Telegram, Webhook dispatchers, Cron Schedulers, and PostgreSQL logging) utilizing AI-assisted development tools (Claude Code, Google Antigravity).');
  addBullet('AI Data Agent & Reporting', 'Developed an AI Data Agent translating natural language queries into relational database operations, delivering automated analytical business summaries without manual SQL reporting.');
  addBullet('Workflow Creation & Monetization (Internal)', 'Researched and integrated Flowise platform APIs to build an automated workflow creation engine; enabled Chatflow/Agent Flow construction from natural language with LLM model selection, API key configuration, and usage monetization logic.');
  addBullet('Web Applications & Dashboards', 'Built and deployed responsive web dashboards connecting client interfaces with backend APIs and PostgreSQL databases on Render.');

  doc.moveDown(0.25);

  // Job 2
  doc.fillColor(darkColor).fontSize(9.5).font('Helvetica-Bold').text('Workflow Automation & Operations Specialist ', { continued: true });
  doc.fillColor(primaryColor).text('— Operatives', { continued: true });
  doc.fillColor(mutedColor).font('Helvetica').text('  |  2020 – 2022', { align: 'right' });
  doc.moveDown(0.2);

  addBullet('Workflow Automation (2021 – 2022)', 'Designed and maintained internal event-driven automations using n8n, Zapier, Make, and Teamwork; eliminated manual bottlenecks through webhook integrations and dynamic variable mapping.');
  addBullet('Operations & E-Invoicing (2020 – 2021)', 'Troubleshooted operational discrepancies and supported electronic invoicing system workflows across enterprise business systems.');

  // 5. Selected Projects
  addSectionHeader('Selected Key Projects');

  // Project 1
  doc.fillColor(darkColor).fontSize(9).font('Helvetica-Bold').text('1. Smart Task Assistant ', { continued: true });
  doc.fillColor(primaryColor).text('[Public Production Project]  ', { continued: true });
  doc.fillColor(primaryColor).text('• GitHub: github.com/8ofrii/smart-task-assistant', {
    link: 'https://github.com/8ofrii/smart-task-assistant',
    underline: true
  });
  doc.moveDown(0.15);
  addBullet('Architecture & Security', 'Engineered an intelligent task management system in TypeScript & PostgreSQL enforcing deterministic Role-Based Access Control (RBAC) that isolates the AI layer from operational execution. Documented with 29 automated tests (Vitest) and live deployment on Render.');

  // Project 2
  doc.fillColor(darkColor).fontSize(9).font('Helvetica-Bold').text('2. AI Workflow Creation & Monetization Engine ', { continued: true });
  doc.fillColor(mutedColor).font('Helvetica').text('[Internal Development Project]');
  doc.moveDown(0.15);
  addBullet('Flowise API Integration', 'Researched Flowise APIs to automate Chatflow and Agent Flow creation from natural language descriptions; implemented API key management and token-based usage monetization with complete endpoint testing.');

  // Project 3
  doc.fillColor(darkColor).fontSize(9).font('Helvetica-Bold').text('3. AI Data Agent & Conversational Reporting ', { continued: true });
  doc.fillColor(mutedColor).font('Helvetica').text('[Internal Project]');
  doc.moveDown(0.15);
  addBullet('Business Intelligence', 'Engineered a natural-language-to-SQL conversational interface that inspects schema metadata and extracts structured business reports securely.');

  // 6. Education & Training
  addSectionHeader('Education & Professional Training');
  doc.fillColor(darkColor).fontSize(8.8).font('Helvetica-Bold').text('B.Sc. in Computer Engineering ', { continued: true });
  doc.fillColor(bodyTextColor).font('Helvetica').text('— Faculty of Engineering Shoubra, Benha University (2025)');
  doc.moveDown(0.15);
  doc.fillColor(darkColor).fontSize(8.8).font('Helvetica-Bold').text('Web Design & Freelancing Professional Diploma (120 Hours) ', { continued: true });
  doc.fillColor(bodyTextColor).font('Helvetica').text('— NTI / ITIDA (National Telecommunication Institute, 2024)');

  doc.end();

  stream.on('finish', () => {
    console.log(`Generated PDF: ${outputPath}`);
  });
}

// 1. Primary: AI Product Engineer
const summaryProduct = "Computer Engineering graduate and AI Product Engineer specializing in translating business requirements into complete, production-ready digital products. Experienced in end-to-end technical ownership—spanning requirements research, solution architecture, AI-assisted development (leveraging Claude Code and Google Antigravity), API integrations, and thorough testing. Proven ability in developing custom platform integration nodes, conversational BI data agents over relational databases, workflow creation and monetization systems, and responsive web dashboards.";

generateResumePDF(
  'AI Product Engineer  |  AI Solutions, Automation & Web Applications',
  summaryProduct,
  path.join(__dirname, 'Mahmoud_Abd_El-Ghaffar_Resume.pdf')
);

// 2. Tailored: AI Automation & Integration Engineer
const summaryAutomation = "Computer Engineering graduate and AI Automation & Integration Engineer with extensive experience designing and deploying robust workflow automation systems since 2021. Specializes in building native platform integration nodes, event-driven webhooks, and conversational AI agents connecting enterprise databases (PostgreSQL, MySQL), ERP/CRM platforms, and messaging APIs. Employs AI-assisted development workflows to rapidly prototype, test, and deliver end-to-end automations.";

generateResumePDF(
  'AI Automation & Integration Engineer  |  Workflow Platforms & Enterprise Integrations',
  summaryAutomation,
  path.join(__dirname, 'Mahmoud_Abd_El-Ghaffar_Automation_Engineer.pdf')
);
