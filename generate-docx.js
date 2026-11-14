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
const cvData = require('./cv-data');

async function createResumeDocx(variantKey, outputPath) {
  const variant = cvData.variants[variantKey];
  const { profile, experienceMicroMind, experienceOperatives, educationAndTraining } = cvData;

  const primaryColor = '0284C7';
  const darkColor = '0F2942';
  const bodyColor = '334155';
  const mutedColor = '64748B';

  const children = [
    // 1. Header
    new Paragraph({
      alignment: AlignmentType.LEFT,
      spacing: { before: 0, after: 40 },
      children: [
        new TextRun({
          text: profile.headerName,
          bold: true,
          size: 32, // 16pt
          color: darkColor
        })
      ]
    }),
    new Paragraph({
      alignment: AlignmentType.LEFT,
      spacing: { before: 0, after: 80 },
      children: [
        new TextRun({
          text: variant.roleTitle,
          bold: true,
          size: 21, // 10.5pt
          color: primaryColor
        })
      ]
    }),
    // Contact Line 1
    new Paragraph({
      spacing: { before: 0, after: 35 },
      children: [
        new TextRun({ text: `${profile.location}   •   Phone: `, size: 18 }),
        buildLinkRun(profile.phoneDisplay, profile.phoneHref, primaryColor, 18),
        new TextRun({ text: '   •   Email: ', size: 18 }),
        buildLinkRun(profile.email, profile.emailHref, primaryColor, 18)
      ]
    }),
    // Contact Line 2
    new Paragraph({
      spacing: { before: 0, after: 120 },
      border: {
        bottom: {
          color: primaryColor,
          space: 6,
          style: BorderStyle.SINGLE,
          size: 8
        }
      },
      children: [
        new TextRun({ text: 'LinkedIn: ', size: 18 }),
        buildLinkRun(profile.linkedinDisplay, profile.linkedinHref, primaryColor, 18),
        new TextRun({ text: '   •   GitHub: ', size: 18 }),
        buildLinkRun(profile.githubDisplay, profile.githubHref, primaryColor, 18),
        new TextRun({ text: '   •   Portfolio: ', size: 18 }),
        buildLinkRun(profile.portfolioDisplay, profile.portfolioHref, primaryColor, 18)
      ]
    }),

    // 2. Professional Summary
    createSectionHeader('PROFESSIONAL SUMMARY', darkColor),
    new Paragraph({
      alignment: AlignmentType.LEFT,
      spacing: { before: 50, after: 110, line: 276 },
      keepLines: true,
      children: [
        new TextRun({ text: variant.summary, size: 19.5, color: bodyColor })
      ]
    }),

    // 3. Core Technical Competencies
    createSectionHeader('CORE TECHNICAL COMPETENCIES', darkColor),
    ...variant.skillsOrder.map((skill) =>
      createBulletPoint(skill.label, skill.text, darkColor, bodyColor, 19)
    ),

    // 4. Professional Experience
    createSectionHeader('PROFESSIONAL EXPERIENCE', darkColor),
    createJobHeader(
      experienceMicroMind.role,
      experienceMicroMind.company,
      experienceMicroMind.period,
      darkColor,
      primaryColor,
      mutedColor
    ),
    createSubHeader(experienceMicroMind.subtitle, mutedColor),
    ...variant.microMindBulletOrder.map((b) =>
      createBulletPoint(b.label, b.text, darkColor, bodyColor, 19.5)
    ),

    createJobHeader(
      experienceOperatives.role,
      experienceOperatives.company,
      experienceOperatives.period,
      darkColor,
      primaryColor,
      mutedColor
    ),
    createSubHeader(experienceOperatives.subtitle, mutedColor),
    ...experienceOperatives.bullets.map((b) =>
      createBulletPoint(b.label, b.text, darkColor, bodyColor, 19.5)
    ),

    // 5. Selected Key Projects
    createSectionHeader('SELECTED KEY PROJECTS', darkColor),
    ...variant.projectOrder.flatMap((proj, idx) => [
      createProjectHeader(idx + 1, proj, darkColor, primaryColor, mutedColor),
      new Paragraph({
        spacing: { before: 10, after: 30 },
        keepNext: true,
        children: [
          new TextRun({
            text: `Stack: ${proj.stack}`,
            bold: true,
            size: 17.5,
            color: mutedColor
          })
        ]
      }),
      ...proj.bullets.map((b) =>
        createBulletPoint(b.label, b.text, darkColor, bodyColor, 19)
      )
    ]),

    // 6. Education & Training
    createSectionHeader('EDUCATION & PROFESSIONAL TRAINING', darkColor),
    ...educationAndTraining.flatMap((edu) => [
      createEducationHeader(edu.title, edu.institution, edu.period, darkColor, bodyColor, mutedColor),
      new Paragraph({
        spacing: { before: 15, after: 75 },
        keepLines: true,
        children: [
          new TextRun({
            text: edu.details,
            size: 18,
            color: mutedColor
          })
        ]
      })
    ])
  ];

  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            font: 'Calibri',
            size: 19.5,
            color: bodyColor
          },
          paragraph: {
            spacing: { line: 270, before: 30, after: 40 }
          }
        }
      }
    },
    sections: [
      {
        properties: {
          page: {
            size: {
              width: 11906, // A4
              height: 16838
            },
            margin: {
              top: 700,
              bottom: 700,
              left: 760,
              right: 760
            }
          }
        },
        children
      }
    ]
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(outputPath, buffer);
  console.log(`Generated DOCX: ${path.basename(outputPath)}`);
}

function buildLinkRun(text, url, color, size) {
  return new ExternalHyperlink({
    children: [
      new TextRun({
        text,
        color,
        bold: true,
        size,
        underline: { type: UnderlineType.SINGLE }
      })
    ],
    link: url
  });
}

function createSectionHeader(title, darkColor) {
  return new Paragraph({
    spacing: { before: 180, after: 75 },
    keepNext: true,
    border: {
      bottom: {
        color: 'CBD5E1',
        space: 3,
        style: BorderStyle.SINGLE,
        size: 6
      }
    },
    children: [
      new TextRun({
        text: title,
        bold: true,
        size: 21,
        color: darkColor
      })
    ]
  });
}

function createJobHeader(role, company, period, darkColor, primaryColor, mutedColor) {
  return new Paragraph({
    spacing: { before: 110, after: 25 },
    keepNext: true,
    tabStops: [
      {
        type: TabStopType.RIGHT,
        position: TabStopPosition.MAX
      }
    ],
    children: [
      new TextRun({ text: `${role} `, bold: true, color: darkColor, size: 21 }),
      new TextRun({ text: `— ${company}`, color: primaryColor, bold: true, size: 20.5 }),
      new TextRun({ text: `\t${period}`, color: mutedColor, bold: true, size: 18.5 })
    ]
  });
}

function createSubHeader(text, mutedColor) {
  return new Paragraph({
    spacing: { before: 10, after: 45 },
    keepNext: true,
    children: [
      new TextRun({ text, italics: true, color: mutedColor, size: 18 })
    ]
  });
}

function createProjectHeader(index, proj, darkColor, primaryColor, mutedColor) {
  const badgeColor = proj.statusKind === 'public' ? primaryColor : mutedColor;
  const children = [
    new TextRun({ text: `${index}. ${proj.title} `, bold: true, color: darkColor, size: 20 }),
    new TextRun({ text: `[${proj.status}]`, color: badgeColor, bold: true, size: 17.5 })
  ];

  proj.links.forEach((lnk) => {
    children.push(new TextRun({ text: '  •  ', size: 17.5 }));
    children.push(buildLinkRun(lnk.label, lnk.url, primaryColor, 17.5));
  });

  return new Paragraph({
    spacing: { before: 90, after: 20 },
    keepNext: true,
    children
  });
}

function createEducationHeader(title, institution, period, darkColor, bodyColor, mutedColor) {
  return new Paragraph({
    spacing: { before: 65, after: 15 },
    keepNext: true,
    tabStops: [
      {
        type: TabStopType.RIGHT,
        position: TabStopPosition.MAX
      }
    ],
    children: [
      new TextRun({ text: `${title} `, bold: true, color: darkColor, size: 19.5 }),
      new TextRun({ text: `— ${institution}`, color: bodyColor, size: 19 }),
      new TextRun({ text: `\t${period}`, color: mutedColor, bold: true, size: 18 })
    ]
  });
}

function createBulletPoint(label, content, darkColor, bodyColor, size = 19.5) {
  return new Paragraph({
    bullet: { level: 0 },
    alignment: AlignmentType.LEFT,
    spacing: { before: 20, after: 40, line: 270 },
    keepLines: true,
    children: [
      new TextRun({ text: `${label}: `, bold: true, color: darkColor, size }),
      new TextRun({ text: content, color: bodyColor, size })
    ]
  });
}

async function main() {
  await createResumeDocx('product', path.join(__dirname, 'Mahmoud_Abd_El-Ghaffar_AI_Product_Engineer.docx'));
  await createResumeDocx('automation', path.join(__dirname, 'Mahmoud_Abd_El-Ghaffar_Automation_Engineer.docx'));
}

main().catch((err) => {
  console.error('Failed to generate DOCX files:', err);
  process.exit(1);
});
