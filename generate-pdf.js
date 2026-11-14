const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

function generateResumePDF(roleTitle, summaryText, outputPath) {
  return new Promise((resolve) => {
    const doc = new PDFDocument({
      size: 'A4',
      margin: 34,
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
    const primaryColor = '#0284c7';
    const darkColor = '#0f2942';
    const bodyTextColor = '#334155';
    const mutedColor = '#64748b';
    const ruleColor = '#cbd5e1';

    const pageWidth = 595.28;
    const margin = 34;
    const contentWidth = pageWidth - (margin * 2);

    function addSectionHeader(title) {
      doc.moveDown(0.45);
      doc.fillColor(darkColor).fontSize(10).font('Helvetica-Bold').text(title.toUpperCase(), margin, doc.y, { characterSpacing: 0.6 });
      doc.strokeColor(ruleColor).lineWidth(0.8)
         .moveTo(margin, doc.y + 2)
         .lineTo(pageWidth - margin, doc.y + 2)
         .stroke();
      doc.moveDown(0.35);
    }

    function addBullet(label, text) {
      doc.fillColor(darkColor).fontSize(8.4).font('Helvetica-Bold').text('•  ' + label + ': ', margin, doc.y, {
        continued: true,
        lineGap: 1.4,
        width: contentWidth
      });
      doc.fillColor(bodyTextColor).font('Helvetica').text(text, {
        lineGap: 1.4,
        width: contentWidth
      });
      doc.moveDown(0.18);
    }

    function addJobHeader(role, company, dateRange) {
      const yPos = doc.y;
      doc.fillColor(darkColor).fontSize(9.4).font('Helvetica-Bold').text(`${role} `, margin, yPos, { continued: true });
      doc.fillColor(primaryColor).text(`— ${company}`);
      doc.fillColor(mutedColor).fontSize(8.4).font('Helvetica-Bold').text(dateRange, margin, yPos + 0.5, {
        width: contentWidth,
        align: 'right'
      });
      doc.x = margin;
      doc.moveDown(0.2);
    }

    // 1. Header
    doc.fillColor(darkColor).fontSize(17.5).font('Helvetica-Bold').text('MAHMOUD ABD EL-GHAFFAR (Mahmoud Zanaty)', margin, doc.y);
    doc.moveDown(0.12);
    doc.fillColor(primaryColor).fontSize(9.8).font('Helvetica-Bold').text(roleTitle, margin, doc.y);
    doc.moveDown(0.25);

    // Contact Info
    doc.fillColor(bodyTextColor).fontSize(8.2).font('Helvetica').text('Cairo / Benha, Egypt   •   Phone: ', margin, doc.y, { continued: true });
    doc.fillColor(primaryColor).font('Helvetica-Bold').text('+20 102 419 0741', { link: 'tel:+201024190741', underline: true, continued: true });
    doc.fillColor(bodyTextColor).font('Helvetica').text('   •   Email: ', { continued: true });
    doc.fillColor(primaryColor).font('Helvetica-Bold').text('mahmoudzanaty454@gmail.com', { link: 'mailto:mahmoudzanaty454@gmail.com', underline: true });

    doc.moveDown(0.14);
    doc.fillColor(bodyTextColor).fontSize(8.2).font('Helvetica').text('LinkedIn: ', margin, doc.y, { continued: true });
    doc.fillColor(primaryColor).font('Helvetica-Bold').text('linkedin.com/in/mahmoud-abd-el-gaffar-4aa378219', { link: 'https://www.linkedin.com/in/mahmoud-abd-el-gaffar-4aa378219/', underline: true, continued: true });
    doc.fillColor(bodyTextColor).font('Helvetica').text('   •   GitHub: ', { continued: true });
    doc.fillColor(primaryColor).font('Helvetica-Bold').text('github.com/8ofrii', { link: 'https://github.com/8ofrii', underline: true, continued: true });
    doc.fillColor(bodyTextColor).font('Helvetica').text('   •   Portfolio: ', { continued: true });
    doc.fillColor(primaryColor).font('Helvetica-Bold').text('portfolio-mrt6.onrender.com', { link: 'https://portfolio-mrt6.onrender.com/', underline: true });

    // 2. Professional Summary
    addSectionHeader('Professional Summary');
    doc.fillColor(bodyTextColor).fontSize(8.4).font('Helvetica').text(summaryText, margin, doc.y, {
      lineGap: 1.8,
      align: 'justify',
      width: contentWidth
    });

    // 3. Core Competencies
    addSectionHeader('Core Technical Competencies');
    addBullet('AI & Automation', 'AI Agents, Workflow Automation, Flowise, MicroMind Platform, n8n, Make, Zapier, RAG Concepts, LangChain, LangGraph, Model Context Protocol (MCP), LLM API Integrations.');
    addBullet('Enterprise Integrations', 'REST APIs, Webhooks, OAuth 2.0, Google Workspace, Microsoft 365, CRM Integrations (HubSpot), WhatsApp Integration Initiatives, ERP Exposure (SAP, Odoo, Oracle).');
    addBullet('Web & UI Engineering', 'HTML5, CSS3, Bootstrap 5, Responsive UI/UX, Dashboard Development, JavaScript (Practical Foundation), Frontend/Backend Integration.');
    addBullet('Databases', 'PostgreSQL (Direct Hands-on), MySQL (Direct Hands-on), Relational Schema Design, Parameterized Querying.');
    addBullet('Development & Cloud', 'Google Antigravity, Claude Code, Git/GitHub, Render, Docker, AWS, DigitalOcean, Linux VPS.');
    addBullet('Programming Foundations', 'JavaScript (Practical Foundation), TypeScript (Basic), Python (Basic).');

    // 4. Professional Experience
    addSectionHeader('Professional Experience');

    // Job 1
    addJobHeader('AI & Automation Engineer', 'AI MicroMind', '2024 – Present');
    doc.fillColor(mutedColor).fontSize(7.9).font('Helvetica-Oblique').text('Startup environment owning technical tasks end-to-end from requirements analysis to testing and delivery.', margin, doc.y);
    doc.moveDown(0.2);

    addBullet('End-to-End Ownership', 'Independently led technical tasks from requirements gathering and API research through solution design, AI-assisted coding, code review, debugging, testing, and delivery.');
    addBullet('AI Platform & Node Dev', 'Modified existing platform components and built new custom nodes from scratch, enhancing node actions and resolving bugs using Claude Code and Google Antigravity.');
    addBullet('AI Data Agent & Report Bot', 'Worked on conversational AI tools including a Report Bot and Data Agent that interpret natural-language questions, query connected business databases, and return formatted reports.');
    addBullet('Workflow & Monetization (Internal)', 'Independently implemented an internal system integrating Flowise APIs to generate Chatflows and Agent Flows from natural language problem descriptions, with LLM selection, API key routing, and monetization support.');
    addBullet('Web Apps & Integrations', 'Built responsive web dashboards connected to backend APIs and databases (deployed on Render); worked on integrations across Google Workspace, Microsoft 365, HubSpot, webhooks, and external APIs.');

    doc.moveDown(0.22);

    // Job 2
    addJobHeader('Workflow Automation & Operations', 'Operatives', '2020 – 2022');
    addBullet('Internal Workflow Automation (2021 – 2022)', 'Built internal business process automations using Zapier, Make, n8n, Teamwork, and Teamwork Desk, utilizing event-driven triggers, webhooks, comment-based automation, and dynamic variable mapping.');
    addBullet('Operations & E-Invoicing (2020 – 2021)', 'Worked with electronic invoicing processes, troubleshot system discrepancies, and supported enterprise applications with exposure to SAP, Odoo, and Oracle.');

    // 5. Selected Key Projects
    addSectionHeader('Selected Key Projects');

    // Project 1
    doc.fillColor(darkColor).fontSize(8.8).font('Helvetica-Bold').text('1. Smart Task Assistant ', margin, doc.y, { continued: true });
    doc.fillColor(primaryColor).text('[Public Production]  •  ', { continued: true });
    doc.fillColor(primaryColor).text('github.com/8ofrii/smart-task-assistant', {
      link: 'https://github.com/8ofrii/smart-task-assistant',
      underline: true,
      continued: true
    });
    doc.fillColor(bodyTextColor).font('Helvetica').text('  •  ', { continued: true });
    doc.fillColor(primaryColor).font('Helvetica-Bold').text('Live App', {
      link: 'https://smart-task-assistant-5gu8.onrender.com',
      underline: true
    });
    doc.moveDown(0.12);
    addBullet('Architecture & Security', 'Personal project built with TypeScript & PostgreSQL enforcing deterministic Role-Based Access Control (RBAC) that isolates the LLM from business execution rules. Includes Arabic/English NLP, audit logging, and 29 automated tests (Vitest).');

    // Project 2
    doc.fillColor(darkColor).fontSize(8.8).font('Helvetica-Bold').text('2. AI Workflow Creation & Monetization System ', margin, doc.y, { continued: true });
    doc.fillColor(mutedColor).font('Helvetica').text('[Internal • Unpublished]');
    doc.moveDown(0.12);
    addBullet('Flowise API Integration', 'Researched Flowise APIs and endpoints to automate Chatflow and Agent Flow creation from natural language inputs, supporting user/platform API key selection and monetization logic with completed endpoint testing.');

    // Project 3
    doc.fillColor(darkColor).fontSize(8.8).font('Helvetica-Bold').text('3. AI Data Agent & Conversational Reporting ', margin, doc.y, { continued: true });
    doc.fillColor(mutedColor).font('Helvetica').text('[Internal • Anonymized]');
    doc.moveDown(0.12);
    addBullet('Database Intelligence', 'Natural-language interface connecting to business databases, retrieving relevant operational results, and formatting structured report outputs for stakeholders.');

    // 6. Education & Professional Training
    addSectionHeader('Education & Professional Training');
    doc.fillColor(darkColor).fontSize(8.6).font('Helvetica-Bold').text('B.Sc. in Computer Engineering ', margin, doc.y, { continued: true });
    doc.fillColor(bodyTextColor).font('Helvetica').text('— Faculty of Engineering, Shoubra, Benha University (Graduated 2025)');
    doc.moveDown(0.12);
    doc.fillColor(darkColor).fontSize(8.6).font('Helvetica-Bold').text('Web Designer Professional Training (120 Hours) ', margin, doc.y, { continued: true });
    doc.fillColor(bodyTextColor).font('Helvetica').text('— NTI / ITIDA (Aug 25 – Sep 19, 2024) • HTML, CSS, JavaScript, Bootstrap, UI/UX, Portfolio & Proposal Writing');

    doc.end();

    stream.on('finish', () => {
      console.log(`Generated PDF: ${outputPath}`);
      resolve();
    });
  });
}

async function main() {
  const summaryProduct = "Computer Engineering graduate and AI Product Engineer specializing in translating business requirements into complete, production-ready digital products. Experienced in end-to-end technical ownership—spanning requirements research, solution architecture, AI-assisted development (using Claude Code and Google Antigravity), API integrations, and thorough testing. Proven ability in developing custom platform integration nodes, conversational BI data agents over relational databases, workflow creation and monetization systems, and responsive web dashboards.";

  const summaryAutomation = "Computer Engineering graduate and AI Automation & Integration Engineer with workflow automation experience dating back to 2021. Specializes in building custom platform nodes, event-driven webhooks, API integrations, and conversational AI agents connecting relational databases (PostgreSQL, MySQL), workspace tools, and CRM/ERP interfaces. Employs AI-assisted development workflows to rapidly prototype, test, and deliver end-to-end automations.";

  await generateResumePDF(
    'AI Product Engineer  |  AI Solutions, Automation & Web Applications',
    summaryProduct,
    path.join(__dirname, 'Mahmoud_Abd_El-Ghaffar_Resume.pdf')
  );

  // Keep Mahmoud_Abd_El-Ghaffar_CV.pdf synchronized so no legacy file persists
  await generateResumePDF(
    'AI Product Engineer  |  AI Solutions, Automation & Web Applications',
    summaryProduct,
    path.join(__dirname, 'Mahmoud_Abd_El-Ghaffar_CV.pdf')
  );

  await generateResumePDF(
    'AI Automation & Integration Engineer  |  Workflow Platforms & Enterprise Integrations',
    summaryAutomation,
    path.join(__dirname, 'Mahmoud_Abd_El-Ghaffar_Automation_Engineer.pdf')
  );
}

main();
