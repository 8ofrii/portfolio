const fs = require('fs');
const path = require('path');
const cvData = require('./cv-data');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function generateMasterMarkdown() {
  const { profile, experienceMicroMind, experienceOperatives, educationAndTraining, variants } = cvData;
  const prod = variants.product;
  const auto = variants.automation;

  const lines = [];
  lines.push(`# ${profile.headerName}`);
  lines.push(`**${prod.roleTitle}**`);
  lines.push('');
  lines.push(`- **Location:** ${profile.location}`);
  lines.push(`- **Phone / WhatsApp:** [${profile.phoneDisplay}](${profile.phoneHref})`);
  lines.push(`- **Email:** [${profile.email}](${profile.emailHref})`);
  lines.push(`- **LinkedIn:** [${profile.linkedinDisplay}](${profile.linkedinHref})`);
  lines.push(`- **GitHub:** [${profile.githubDisplay}](${profile.githubHref})`);
  lines.push(`- **Portfolio:** [${profile.portfolioDisplay}](${profile.portfolioHref})`);
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('## Professional Summary');
  lines.push('');
  lines.push(`### Primary Focus — AI Product Engineer`);
  lines.push(prod.summary);
  lines.push('');
  lines.push(`### Tailored Focus — AI Automation & Integration Engineer`);
  lines.push(auto.summary);
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('## Core Technical Competencies');
  lines.push('');
  prod.skillsOrder.forEach((s) => {
    lines.push(`- **${s.label}:** ${s.text}`);
  });
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('## Professional Experience');
  lines.push('');
  lines.push(`### **${experienceMicroMind.company}** — *${experienceMicroMind.role}*`);
  lines.push(`**${experienceMicroMind.period}**`);
  lines.push(`*${experienceMicroMind.subtitle}*`);
  lines.push('');
  prod.microMindBulletOrder.forEach((b) => {
    lines.push(`- **${b.label}:** ${b.text}`);
  });
  lines.push('');
  lines.push(`### **${experienceOperatives.company}** — *${experienceOperatives.role}*`);
  lines.push(`**${experienceOperatives.period}**`);
  lines.push(`*${experienceOperatives.subtitle}*`);
  lines.push('');
  experienceOperatives.bullets.forEach((b) => {
    lines.push(`- **${b.label}:** ${b.text}`);
  });
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('## Selected Key Projects');
  lines.push('');
  prod.projectOrder.forEach((proj, idx) => {
    lines.push(`### **${idx + 1}. ${proj.title}** *(${proj.status})*`);
    if (proj.links.length > 0) {
      const mdLinks = proj.links.map((l) => `[${l.label}](${l.url})`).join(' • ');
      lines.push(`- **Links:** ${mdLinks}`);
    }
    lines.push(`- **Stack:** ${proj.stack}`);
    proj.bullets.forEach((b) => {
      lines.push(`- **${b.label}:** ${b.text}`);
    });
    lines.push('');
  });
  lines.push('---');
  lines.push('');
  lines.push('## Education & Professional Training');
  lines.push('');
  educationAndTraining.forEach((edu) => {
    lines.push(`- **${edu.title}**  `);
    lines.push(`  *${edu.institution}* (${edu.period})  `);
    lines.push(`  *${edu.details}*`);
  });
  lines.push('');

  const outPath = path.join(__dirname, 'CV_Master.md');
  fs.writeFileSync(outPath, lines.join('\r\n'), 'utf8');
  console.log('Generated Markdown: CV_Master.md');
}

function renderVariantHtml(variantKey) {
  const variant = cvData.variants[variantKey];
  const { profile, experienceMicroMind, experienceOperatives, educationAndTraining } = cvData;

  return `
    <div class="header">
      <h1>${escapeHtml(profile.headerName)}</h1>
      <div class="title">${escapeHtml(variant.roleTitle)}</div>
      <div class="contact-info">
        <span>${escapeHtml(profile.location)}</span>
        <span>&bull; Phone: <a href="${escapeHtml(profile.phoneHref)}">${escapeHtml(profile.phoneDisplay)}</a></span>
        <span>&bull; Email: <a href="${escapeHtml(profile.emailHref)}">${escapeHtml(profile.email)}</a></span>
      </div>
      <div class="contact-links">
        <span>LinkedIn: <a href="${escapeHtml(profile.linkedinHref)}" target="_blank" rel="noopener">${escapeHtml(profile.linkedinDisplay)}</a></span>
        <span>GitHub: <a href="${escapeHtml(profile.githubHref)}" target="_blank" rel="noopener">${escapeHtml(profile.githubDisplay)}</a></span>
        <span>Portfolio: <a href="${escapeHtml(profile.portfolioHref)}" target="_blank" rel="noopener">${escapeHtml(profile.portfolioDisplay)}</a></span>
      </div>
    </div>

    <h2>Professional Summary</h2>
    <p>${escapeHtml(variant.summary)}</p>

    <h2>Core Technical Competencies</h2>
    <div class="skills-list">
      ${variant.skillsOrder.map((s) => `<div class="skill-row">&bull; <strong>${escapeHtml(s.label)}:</strong> ${escapeHtml(s.text)}</div>`).join('\n      ')}
    </div>

    <h2>Professional Experience</h2>

    <div class="exp-item">
      <div class="exp-header">
        <div>
          <span class="exp-role">${escapeHtml(experienceMicroMind.role)}</span> &mdash; <span class="exp-company">${escapeHtml(experienceMicroMind.company)}</span>
        </div>
        <span class="exp-date">${escapeHtml(experienceMicroMind.period)}</span>
      </div>
      <div class="exp-sub">${escapeHtml(experienceMicroMind.subtitle)}</div>
      <ul>
        ${variant.microMindBulletOrder.map((b) => `<li><strong>${escapeHtml(b.label)}:</strong> ${escapeHtml(b.text)}</li>`).join('\n        ')}
      </ul>
    </div>

    <div class="exp-item">
      <div class="exp-header">
        <div>
          <span class="exp-role">${escapeHtml(experienceOperatives.role)}</span> &mdash; <span class="exp-company">${escapeHtml(experienceOperatives.company)}</span>
        </div>
        <span class="exp-date">${escapeHtml(experienceOperatives.period)}</span>
      </div>
      <div class="exp-sub">${escapeHtml(experienceOperatives.subtitle)}</div>
      <ul>
        ${experienceOperatives.bullets.map((b) => `<li><strong>${escapeHtml(b.label)}:</strong> ${escapeHtml(b.text)}</li>`).join('\n        ')}
      </ul>
    </div>

    <h2>Selected Key Projects</h2>
    ${variant.projectOrder.map((proj, idx) => `
    <div class="project-card">
      <div class="project-title">
        <span>${idx + 1}. ${escapeHtml(proj.title)}</span>
        <span class="badge ${proj.statusKind === 'public' ? 'badge-public' : 'badge-internal'}">${escapeHtml(proj.status)}</span>
        ${proj.links.map((l) => `<span>&bull; <a href="${escapeHtml(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.label)}</a></span>`).join('')}
      </div>
      <div class="project-stack">Stack: ${escapeHtml(proj.stack)}</div>
      <ul>
        ${proj.bullets.map((b) => `<li><strong>${escapeHtml(b.label)}:</strong> ${escapeHtml(b.text)}</li>`).join('\n        ')}
      </ul>
    </div>`).join('')}

    <h2>Education &amp; Professional Training</h2>
    ${educationAndTraining.map((edu) => `
    <div class="edu-item">
      <div class="exp-header">
        <div><strong>${escapeHtml(edu.title)}</strong> &mdash; ${escapeHtml(edu.institution)}</div>
        <span class="exp-date">${escapeHtml(edu.period)}</span>
      </div>
      <p class="edu-details">${escapeHtml(edu.details)}</p>
    </div>`).join('')}
  `;
}

function generateResumeHtml() {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mahmoud Abd El-Ghaffar | AI Product Engineer — Resume / CV</title>
  <link rel="shortcut icon" href="favicon.ico">
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Outfit:wght@600;700;800&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #0f2942;
      background: linear-gradient(125deg, #fbf7f0 0%, #f4f7fb 52%, #e4f1fb 100%);
      background-attachment: fixed;
      padding: 28px 18px 48px;
      line-height: 1.55;
      min-height: 100vh;
    }
    .print-bar {
      max-width: 880px;
      margin: 0 auto 18px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      background: linear-gradient(155deg, rgba(255, 255, 255, 0.88) 0%, rgba(255, 255, 255, 0.68) 100%);
      backdrop-filter: blur(22px) saturate(160%);
      -webkit-backdrop-filter: blur(22px) saturate(160%);
      border: 1px solid rgba(255, 255, 255, 0.92);
      color: #0f2942;
      padding: 14px 20px;
      border-radius: 16px;
      box-shadow: 0 12px 32px -10px rgba(15, 41, 66, 0.08), inset 0 1px 1px rgba(255, 255, 255, 0.95);
    }
    .bar-title {
      display: flex;
      align-items: center;
      gap: 10px;
      font-family: 'Outfit', sans-serif;
      font-size: 15px;
      flex-wrap: wrap;
    }
    .variant-tabs {
      max-width: 880px;
      margin: 0 auto 16px;
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .variant-tab {
      padding: 8px 16px;
      border-radius: 999px;
      border: 1px solid rgba(15, 41, 66, 0.12);
      background: rgba(255, 255, 255, 0.72);
      color: #47627d;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .variant-tab.active {
      background: linear-gradient(135deg, #0284c7 0%, #0ea5e9 55%, #0d9488 100%);
      color: #ffffff;
      border-color: transparent;
      box-shadow: 0 6px 16px -4px rgba(2, 132, 199, 0.35);
    }
    .bar-actions { display: flex; gap: 8px; flex-wrap: wrap; }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 13px;
      border-radius: 10px;
      font-weight: 700;
      font-size: 12.5px;
      text-decoration: none;
      cursor: pointer;
      border: 1px solid transparent;
      transition: all 0.2s ease;
    }
    .btn-primary {
      background: linear-gradient(135deg, #0284c7 0%, #0ea5e9 55%, #0d9488 100%);
      color: #fff;
      box-shadow: 0 6px 16px -4px rgba(2, 132, 199, 0.35);
    }
    .btn-primary:hover { transform: translateY(-1px); filter: brightness(1.06); }
    .btn-secondary {
      background: rgba(255, 255, 255, 0.78);
      border-color: rgba(15, 41, 66, 0.1);
      color: #0f2942;
    }
    .btn-secondary:hover { background: #ffffff; border-color: rgba(2, 132, 199, 0.35); color: #0284c7; }
    .page-container {
      max-width: 880px;
      margin: 0 auto;
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
      padding: 44px 48px;
      box-shadow: 0 18px 46px -14px rgba(15, 41, 66, 0.09), inset 0 1px 1px rgba(255, 255, 255, 1);
      border-radius: 20px;
      border: 1px solid rgba(255, 255, 255, 0.92);
    }
    .cv-variant { display: none; }
    .cv-variant.active { display: block; }
    .header { border-bottom: 2px solid #0284c7; padding-bottom: 16px; margin-bottom: 20px; }
    .header h1 { font-family: 'Outfit', sans-serif; font-size: 25px; font-weight: 800; color: #0f2942; letter-spacing: -0.4px; margin-bottom: 4px; }
    .header .title { font-size: 14px; font-weight: 700; color: #0284c7; margin-bottom: 10px; }
    .header .contact-info { font-size: 12.8px; color: #47627d; display: flex; flex-wrap: wrap; gap: 14px; font-weight: 500; margin-bottom: 6px; }
    .header .contact-links { font-size: 12.8px; display: flex; flex-wrap: wrap; gap: 16px; }
    .header a, .project-title a { color: #0284c7; text-decoration: none; font-weight: 600; }
    .header a:hover, .project-title a:hover { text-decoration: underline; }
    h2 {
      font-family: 'Outfit', sans-serif;
      font-size: 13.5px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: #0f2942;
      border-bottom: 1.5px solid #e2e8f0;
      padding-bottom: 4px;
      margin: 20px 0 10px;
    }
    p { font-size: 13px; color: #334155; margin-bottom: 10px; line-height: 1.62; }
    .skills-list { display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; }
    .skill-row { font-size: 12.7px; color: #334155; line-height: 1.52; }
    .skill-row strong { color: #0f2942; }
    .exp-item { margin-bottom: 16px; }
    .exp-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 3px; flex-wrap: wrap; gap: 6px; font-size: 13.5px; }
    .exp-role { font-size: 14px; font-weight: 800; color: #0f2942; }
    .exp-company { font-size: 13.5px; font-weight: 700; color: #0284c7; }
    .exp-date { font-size: 11.8px; font-weight: 700; color: #47627d; background: #f1f5f9; padding: 2px 9px; border-radius: 999px; white-space: nowrap; }
    .exp-sub { font-size: 12.2px; font-style: italic; color: #64748b; margin-bottom: 6px; }
    ul { padding-left: 18px; margin-top: 4px; }
    li { font-size: 12.7px; color: #334155; margin-bottom: 5px; line-height: 1.56; }
    li strong { color: #0f2942; }
    .project-card { margin-bottom: 14px; }
    .project-title { font-size: 13.4px; font-weight: 800; color: #0f2942; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .project-stack { font-size: 12px; font-weight: 600; color: #64748b; margin: 3px 0 4px; }
    .badge { font-size: 10.5px; padding: 2px 8px; border-radius: 999px; font-weight: 700; }
    .badge-public { background: #e0f2fe; color: #0369a1; }
    .badge-internal { background: #f1f5f9; color: #475569; }
    .edu-item { margin-bottom: 10px; }
    .edu-details { font-size: 12.2px; color: #64748b; margin-top: 2px; margin-bottom: 0; }
    @media (max-width: 640px) { .page-container { padding: 24px 18px; } }
    @media print {
      body { background: #fff; padding: 0; }
      .print-bar, .variant-tabs { display: none; }
      .page-container { box-shadow: none; border: none; padding: 0; max-width: 100%; border-radius: 0; }
      h2 { page-break-after: avoid; }
      .exp-item, .project-card, .edu-item { page-break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="print-bar">
    <div class="bar-title">
      <a id="portfolio-back-link" href="index.html" class="btn btn-secondary" style="padding: 6px 11px;">&larr; Portfolio</a>
      <strong>Mahmoud Abd El-Ghaffar &mdash; Tailored CV Suite</strong>
    </div>
    <div class="bar-actions">
      <a id="dl-pdf" href="Mahmoud_Abd_El-Ghaffar_Resume.pdf" download class="btn btn-primary">Download PDF</a>
      <a id="dl-docx" href="Mahmoud_Abd_El-Ghaffar_AI_Product_Engineer.docx" download class="btn btn-secondary">Download DOCX</a>
      <button class="btn btn-secondary" onclick="window.print()">Print</button>
    </div>
  </div>

  <div class="variant-tabs" role="tablist">
    <button class="variant-tab active" onclick="switchVariant('product', this)">AI Product Engineer (Primary)</button>
    <button class="variant-tab" onclick="switchVariant('automation', this)">AI Automation &amp; Integration Engineer</button>
  </div>

  <div class="page-container">
    <div id="cv-product" class="cv-variant active">${renderVariantHtml('product')}</div>
    <div id="cv-automation" class="cv-variant">${renderVariantHtml('automation')}</div>
  </div>

  <script>
    (function () {
      if (window.location.protocol === 'file:') return;
      if (/\\/resume\\.html$/i.test(window.location.pathname)) {
        window.history.replaceState(null, '', '/resume' + window.location.search + window.location.hash);
      }
      var backLink = document.getElementById('portfolio-back-link');
      if (backLink) {
        backLink.setAttribute('href', '/');
      }
    })();

    function switchVariant(key, btn) {
      document.querySelectorAll('.cv-variant').forEach(el => el.classList.remove('active'));
      document.querySelectorAll('.variant-tab').forEach(el => el.classList.remove('active'));
      document.getElementById('cv-' + key).classList.add('active');
      btn.classList.add('active');
      var dlPdf = document.getElementById('dl-pdf');
      var dlDocx = document.getElementById('dl-docx');
      if (key === 'automation') {
        dlPdf.href = 'Mahmoud_Abd_El-Ghaffar_Automation_Engineer.pdf';
        dlDocx.href = 'Mahmoud_Abd_El-Ghaffar_Automation_Engineer.docx';
      } else {
        dlPdf.href = 'Mahmoud_Abd_El-Ghaffar_Resume.pdf';
        dlDocx.href = 'Mahmoud_Abd_El-Ghaffar_AI_Product_Engineer.docx';
      }
    }
  </script>
</body>
</html>
`;

  const outPath = path.join(__dirname, 'resume.html');
  fs.writeFileSync(outPath, html, 'utf8');
  console.log('Generated Web CV: resume.html');
}

generateMasterMarkdown();
generateResumeHtml();
