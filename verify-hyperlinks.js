const fs = require('fs');
const path = require('path');

function verifyLinks(fileName) {
  console.log(`\n=====================================================`);
  console.log(`VERIFYING HYPERLINKS IN: ${fileName}`);
  console.log(`=====================================================`);

  const pdfPath = path.join(__dirname, fileName);
  const content = fs.readFileSync(pdfPath, 'utf8');

  const uriMatches = content.match(/\/URI\s*\(([^)]+)\)/g) || [];
  console.log(`Found ${uriMatches.length} clickable URI annotations:`);

  uriMatches.forEach((m, idx) => {
    const rawUri = m.replace(/\/URI\s*\(/, '').replace(/\)$/, '');
    console.log(`  ${idx + 1}. -> ${rawUri}`);
  });

  const checks = [
    { name: 'LinkedIn', pass: uriMatches.some((m) => m.includes('linkedin.com/in/mahmoud-abd-el-gaffar-4aa378219')) },
    { name: 'GitHub', pass: uriMatches.some((m) => m.includes('github.com/8ofrii')) },
    { name: 'Portfolio', pass: uriMatches.some((m) => m.includes('portfolio-mrt6.onrender.com')) },
    { name: 'SmartTaskRepo', pass: uriMatches.some((m) => m.includes('github.com/8ofrii/smart-task-assistant')) },
    { name: 'SmartTaskLive', pass: uriMatches.some((m) => m.includes('smart-task-assistant-5gu8.onrender.com')) },
    { name: 'Email', pass: uriMatches.some((m) => m.includes('mailto:mahmoudzanaty454@gmail.com')) },
    { name: 'Phone', pass: uriMatches.some((m) => m.includes('tel:+201024190741')) }
  ];

  console.log('\n--- INTEGRITY STATUS ---');
  let allPassed = true;
  checks.forEach((c) => {
    console.log(`• ${c.name}: ${c.pass ? 'ACTIVE PASS' : 'FAILED'}`);
    if (!c.pass) allPassed = false;
  });

  if (!allPassed) {
    process.exitCode = 1;
  }
}

verifyLinks('Mahmoud_Abd_El-Ghaffar_Resume.pdf');
verifyLinks('Mahmoud_Abd_El-Ghaffar_CV.pdf');
verifyLinks('Mahmoud_Abd_El-Ghaffar_Automation_Engineer.pdf');
