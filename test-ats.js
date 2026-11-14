const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');

async function testATSFile(fileName, extraKeywords = []) {
  const pdfPath = path.join(__dirname, fileName);
  const dataBuffer = fs.readFileSync(pdfPath);
  const data = await pdfParse(dataBuffer);

  console.log('================================================================');
  console.log(`ENTERPRISE ATS PARSING TEST: ${fileName}`);
  console.log('================================================================\n');

  const kb = (dataBuffer.length / 1024).toFixed(2);
  const wordCount = data.text.split(/\s+/).filter(Boolean).length;
  console.log(`File Size: ${kb} KB (Target < 500 KB)`);
  console.log(`Total Pages: ${data.numpages} (Target: 1-2 pages)`);
  console.log(`Total Characters: ${data.text.length} | Total Words: ${wordCount}\n`);

  const sections = [
    'MAHMOUD ABD EL-GHAFFAR',
    'PROFESSIONAL SUMMARY',
    'CORE TECHNICAL COMPETENCIES',
    'PROFESSIONAL EXPERIENCE',
    'SELECTED KEY PROJECTS',
    'EDUCATION & PROFESSIONAL TRAINING'
  ];

  let sectionsFound = 0;
  sections.forEach((sec) => {
    if (data.text.toUpperCase().includes(sec)) {
      console.log(`  [PASS] Section: "${sec}"`);
      sectionsFound++;
    } else {
      console.log(`  [FAIL] Missing Section: "${sec}"`);
    }
  });

  const contactChecks = [
    { label: 'Candidate Name', test: 'MAHMOUD ABD EL-GHAFFAR' },
    { label: 'Location', test: 'Cairo / Benha, Egypt' },
    { label: 'Phone', test: '+20 102 419 0741' },
    { label: 'Email', test: 'mahmoudzanaty454@gmail.com' },
    { label: 'LinkedIn', test: 'linkedin.com/in/mahmoud-abd-el-gaffar-4aa378219' },
    { label: 'GitHub', test: 'github.com/8ofrii' },
    { label: 'Portfolio', test: 'portfolio-mrt6.onrender.com' }
  ];

  let contactFound = 0;
  contactChecks.forEach((c) => {
    if (data.text.includes(c.test)) {
      console.log(`  [PASS] ${c.label}: "${c.test}"`);
      contactFound++;
    } else {
      console.log(`  [FAIL] ${c.label}: "${c.test}"`);
    }
  });

  const baseKeywords = [
    'AI Solutions', 'Workflow Automation', 'Web Applications',
    'Smart Task Assistant', 'Flowise', 'MicroMind', 'TypeScript', 'PostgreSQL',
    'REST APIs', 'Webhooks', 'OAuth 2.0', 'Claude Code', 'Antigravity', 'Docker',
    'Render', 'n8n', 'Zapier', 'Make', 'LangChain', 'LangGraph', 'RBAC',
    'Computer Engineering', 'Dashboards', 'HTML5', 'CSS3', 'JavaScript'
  ];

  const keywords = [...baseKeywords, ...extraKeywords];
  let kwMatches = 0;
  keywords.forEach((kw) => {
    const regex = new RegExp(kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    if (regex.test(data.text)) {
      kwMatches++;
    } else {
      console.log(`  [MISS] Keyword: ${kw}`);
    }
  });

  const score = Math.round(
    (sectionsFound / sections.length) * 35 +
    (contactFound / contactChecks.length) * 25 +
    (kwMatches / keywords.length) * 40
  );
  console.log(`\nKeyword Coverage: ${kwMatches} / ${keywords.length} (${((kwMatches / keywords.length) * 100).toFixed(1)}%)`);
  console.log(`OVERALL ATS SCORE: ${score} / 100\n`);

  if (data.numpages < 1 || data.numpages > 2 || score < 100) {
    process.exitCode = 1;
  }
}

async function main() {
  await testATSFile('Mahmoud_Abd_El-Ghaffar_Resume.pdf', ['AI Product Engineer']);
  await testATSFile('Mahmoud_Abd_El-Ghaffar_Automation_Engineer.pdf', ['AI Automation & Integration Engineer']);
}

main();
