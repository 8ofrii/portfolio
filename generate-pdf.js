const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');
const cvData = require('./cv-data');

function generateResumePDF(variantKey, outputPath) {
  const variant = cvData.variants[variantKey];
  const { profile, experienceMicroMind, experienceOperatives, educationAndTraining } = cvData;

  return new Promise((resolve, reject) => {
    const pageWidth = 595.28;
    const pageHeight = 841.89;
    const margin = 38;
    const bottomLimit = pageHeight - 36;
    const contentWidth = pageWidth - margin * 2;

    const doc = new PDFDocument({
      size: 'A4',
      margins: { top: 34, bottom: 36, left: margin, right: margin },
      compress: false,
      bufferPages: true,
      info: {
        Title: `Mahmoud Abd El-Ghaffar - ${variant.roleTitle}`,
        Author: profile.headerName,
        Subject: variant.subject,
        Keywords: 'AI Product Engineer, AI Solutions, Workflow Automation, Web Applications, Smart Task Assistant, Flowise, MicroMind, TypeScript, PostgreSQL, REST APIs, Webhooks, OAuth 2.0, Claude Code, Antigravity, Docker, Render, n8n, Zapier, Make, LangChain, LangGraph, RBAC'
      }
    });

    const stream = fs.createWriteStream(outputPath);
    doc.pipe(stream);
    stream.on('error', reject);

    // Design Palette (Oceanic Slate & Sky — Print-Friendly Executive Hierarchy)
    const primary = '#0284c7';
    const tealAccent = '#0d9488';
    const darkNavy = '#0f2942';
    const bodyText = '#334155';
    const muted = '#64748b';
    const ruleColor = '#cbd5e1';

    function drawTopAccentBar() {
      doc.save();
      doc.rect(0, 0, pageWidth * 0.65, 4).fill(primary);
      doc.rect(pageWidth * 0.65, 0, pageWidth * 0.35, 4).fill(tealAccent);
      doc.restore();
    }

    function ensureSpace(neededHeight) {
      if (doc.y + neededHeight > bottomLimit) {
        doc.addPage();
        drawTopAccentBar();
        doc.y = 36;
      }
    }

    function addSectionHeader(title) {
      ensureSpace(46);
      doc.moveDown(0.5);
      const yStart = doc.y;
      doc.fillColor(darkNavy)
        .font('Helvetica-Bold')
        .fontSize(10.5)
        .text(title.toUpperCase(), margin, yStart, { characterSpacing: 0.7, width: contentWidth });
      const lineY = doc.y + 2;
      doc.strokeColor(ruleColor).lineWidth(0.75)
        .moveTo(margin, lineY)
        .lineTo(pageWidth - margin, lineY)
        .stroke();
      doc.strokeColor(primary).lineWidth(2.0)
        .moveTo(margin, lineY)
        .lineTo(margin + 36, lineY)
        .stroke();
      doc.y = lineY + 7;
    }

    function addHangingBullet(label, text, fontSize = 9.0, lineGap = 1.9, bottomSpace = 3) {
      const textX = margin + 12;
      const textWidth = contentWidth - 12;
      const combined = `${label}: ${text}`;
      doc.font('Helvetica').fontSize(fontSize);
      const estHeight = doc.heightOfString(combined, { width: textWidth, lineGap }) + bottomSpace;
      ensureSpace(Math.min(estHeight + 4, 140));

      const startY = doc.y;
      doc.fillColor(primary).font('Helvetica-Bold').fontSize(fontSize).text('•', margin + 2, startY);
      doc.fillColor(darkNavy)
        .font('Helvetica-Bold')
        .fontSize(fontSize)
        .text(`${label}: `, textX, startY, { continued: true, lineGap, width: textWidth });
      doc.fillColor(bodyText)
        .font('Helvetica')
        .fontSize(fontSize)
        .text(text, { lineGap, width: textWidth, align: 'left' });
      doc.y += bottomSpace;
    }

    function addJobHeader(role, company, period, subtitle) {
      doc.font('Helvetica').fontSize(8.4);
      const subH = subtitle ? doc.heightOfString(subtitle, { width: contentWidth, lineGap: 1.4 }) + 6 : 0;
      ensureSpace(58 + subH);

      const yPos = doc.y;
      doc.fillColor(darkNavy).font('Helvetica-Bold').fontSize(10.2).text(`${role} `, margin, yPos, { continued: true });
      doc.fillColor(primary).font('Helvetica-Bold').fontSize(10.0).text(`— ${company}`);
      doc.fillColor(muted).font('Helvetica-Bold').fontSize(8.9).text(period, margin, yPos + 0.8, {
        width: contentWidth,
        align: 'right'
      });
      doc.x = margin;
      doc.y += 2;

      if (subtitle) {
        doc.fillColor(muted)
          .font('Helvetica-Oblique')
          .fontSize(8.4)
          .text(subtitle, margin, doc.y, { width: contentWidth, lineGap: 1.4 });
        doc.y += 4;
      } else {
        doc.y += 2;
      }
    }

    // --- Page 1 Top Accent ---
    drawTopAccentBar();

    // 1. Header
    doc.fillColor(darkNavy)
      .font('Helvetica-Bold')
      .fontSize(17.5)
      .text(profile.headerName, margin, 26, { width: contentWidth });
    doc.moveDown(0.12);

    doc.fillColor(primary)
      .font('Helvetica-Bold')
      .fontSize(10.0)
      .text(variant.roleTitle, margin, doc.y, { width: contentWidth });
    doc.moveDown(0.28);

    // Contact Line 1
    doc.fillColor(bodyText).font('Helvetica').fontSize(8.5)
      .text(`${profile.location}  •  Phone: `, margin, doc.y, { continued: true });
    doc.fillColor(primary).font('Helvetica-Bold')
      .text(profile.phoneDisplay, { link: profile.phoneHref, underline: true, continued: true });
    doc.fillColor(bodyText).font('Helvetica')
      .text('  •  Email: ', { continued: true });
    doc.fillColor(primary).font('Helvetica-Bold')
      .text(profile.email, { link: profile.emailHref, underline: true });

    doc.moveDown(0.16);

    // Contact Line 2 (sized compactly so all three links sit cleanly on one unbroken line)
    doc.fillColor(bodyText).font('Helvetica').fontSize(8.15)
      .text('LinkedIn: ', margin, doc.y, { continued: true });
    doc.fillColor(primary).font('Helvetica-Bold')
      .text(profile.linkedinDisplay, { link: profile.linkedinHref, underline: true, continued: true });
    doc.fillColor(bodyText).font('Helvetica')
      .text('  •  GitHub: ', { continued: true });
    doc.fillColor(primary).font('Helvetica-Bold')
      .text(profile.githubDisplay, { link: profile.githubHref, underline: true, continued: true });
    doc.fillColor(bodyText).font('Helvetica')
      .text('  •  Portfolio: ', { continued: true });
    doc.fillColor(primary).font('Helvetica-Bold')
      .text(profile.portfolioDisplay, { link: profile.portfolioHref, underline: true });

    doc.y += 7;
    doc.strokeColor(primary).lineWidth(1.1).moveTo(margin, doc.y).lineTo(pageWidth - margin, doc.y).stroke();
    doc.y += 4;

    // 2. Professional Summary
    addSectionHeader('Professional Summary');
    doc.fillColor(bodyText)
      .font('Helvetica')
      .fontSize(9.1)
      .text(variant.summary, margin, doc.y, {
        width: contentWidth,
        lineGap: 2.1,
        align: 'left'
      });
    doc.y += 2;

    // 3. Core Technical Competencies
    addSectionHeader('Core Technical Competencies');
    variant.skillsOrder.forEach((skill) => {
      addHangingBullet(skill.label, skill.text, 8.85, 1.8, 2.5);
    });

    // 4. Professional Experience
    addSectionHeader('Professional Experience');

    addJobHeader(
      experienceMicroMind.role,
      experienceMicroMind.company,
      experienceMicroMind.period,
      experienceMicroMind.subtitle
    );
    variant.microMindBulletOrder.forEach((b) => {
      addHangingBullet(b.label, b.text, 9.0, 1.9, 3.2);
    });

    doc.y += 6;
    addJobHeader(
      experienceOperatives.role,
      experienceOperatives.company,
      experienceOperatives.period,
      experienceOperatives.subtitle
    );
    experienceOperatives.bullets.forEach((b) => {
      addHangingBullet(b.label, b.text, 9.0, 1.9, 3.2);
    });

    // 5. Selected Key Projects
    addSectionHeader('Selected Key Projects');
    variant.projectOrder.forEach((proj, idx) => {
      // Measure minimum block header + first bullet to avoid mid-title page split
      const firstBullet = proj.bullets[0];
      doc.font('Helvetica').fontSize(8.9);
      const firstBulletH = doc.heightOfString(`${firstBullet.label}: ${firstBullet.text}`, {
        width: contentWidth - 12,
        lineGap: 1.8
      });
      ensureSpace(34 + Math.min(firstBulletH, 90));

      const titleLineY = doc.y;
      doc.fillColor(darkNavy)
        .font('Helvetica-Bold')
        .fontSize(9.5)
        .text(`${idx + 1}. ${proj.title} `, margin, titleLineY, { continued: true });

      const badgeColor = proj.statusKind === 'public' ? primary : muted;
      doc.fillColor(badgeColor)
        .font('Helvetica-Bold')
        .fontSize(8.6)
        .text(`[${proj.status}]`, { continued: proj.links.length > 0 });

      if (proj.links.length > 0) {
        proj.links.forEach((lnk) => {
          doc.fillColor(bodyText).font('Helvetica').fontSize(8.6).text('  •  ', { continued: true });
          doc.fillColor(primary).font('Helvetica-Bold').fontSize(8.6).text(lnk.label, {
            link: lnk.url,
            underline: true,
            continued: lnk !== proj.links[proj.links.length - 1]
          });
        });
      }

      doc.y += 2;
      doc.fillColor(muted)
        .font('Helvetica-Bold')
        .fontSize(8.2)
        .text(`Stack: ${proj.stack}`, margin, doc.y, { width: contentWidth, lineGap: 1.4 });
      doc.y += 2.5;

      proj.bullets.forEach((b) => {
        addHangingBullet(b.label, b.text, 8.9, 1.85, 2.5);
      });
      doc.y += 4;
    });

    // 6. Education & Professional Training
    addSectionHeader('Education & Professional Training');
    educationAndTraining.forEach((edu) => {
      doc.font('Helvetica').fontSize(8.6);
      const detailH = doc.heightOfString(edu.details, { width: contentWidth, lineGap: 1.6 });
      ensureSpace(26 + detailH);

      const eduY = doc.y;
      doc.fillColor(darkNavy).font('Helvetica-Bold').fontSize(9.4).text(`${edu.title} `, margin, eduY, { continued: true });
      doc.fillColor(bodyText).font('Helvetica').fontSize(9.2).text(`— ${edu.institution}`);
      doc.fillColor(muted).font('Helvetica-Bold').fontSize(8.7).text(edu.period, margin, eduY + 0.5, {
        width: contentWidth,
        align: 'right'
      });
      doc.x = margin;
      doc.y += 1.5;
      doc.fillColor(muted).font('Helvetica').fontSize(8.5).text(edu.details, margin, doc.y, {
        width: contentWidth,
        lineGap: 1.6
      });
      doc.y += 5;
    });

    const pageRange = doc.bufferedPageRange();
    const finalY = Math.round(doc.y);
    doc.end();

    stream.on('finish', () => {
      console.log(`Generated PDF: ${path.basename(outputPath)} | Pages: ${pageRange.count} | Final Y: ${finalY}/${Math.round(bottomLimit)}`);
      resolve();
    });
  });
}

async function main() {
  await generateResumePDF('product', path.join(__dirname, 'Mahmoud_Abd_El-Ghaffar_Resume.pdf'));
  await generateResumePDF('product', path.join(__dirname, 'Mahmoud_Abd_El-Ghaffar_CV.pdf'));
  await generateResumePDF('automation', path.join(__dirname, 'Mahmoud_Abd_El-Ghaffar_Automation_Engineer.pdf'));
}

main().catch((err) => {
  console.error('Failed to generate PDFs:', err);
  process.exit(1);
});
