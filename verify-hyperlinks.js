const fs = require('fs');
const path = require('path');

function verifyLinks(fileName) {
  console.log(`\n=====================================================`);
  console.log(`🔗 VERIFYING HYPERLINKS IN: ${fileName}`);
  console.log(`=====================================================`);

  const pdfPath = path.join(__dirname, fileName);
  const content = fs.readFileSync(pdfPath, 'utf8');

  const uriMatches = content.match(/\/URI\s*\(([^)]+)\)/g) || [];
  console.log(`Found ${uriMatches.length} clickable URI annotations:`);

  uriMatches.forEach((m, idx) => {
    const rawUri = m.replace(/\/URI\s*\(/, '').replace(/\)$/, '');
    console.log(`  ${idx + 1}. -> ${rawUri}`);
  });

  const hasLinkedIn = uriMatches.some(m => m.includes('linkedin.com/in/mahmoud-abd-el-gaffar-4aa378219'));
  const hasPortfolio = uriMatches.some(m => m.includes('portfolio-mrt6.onrender.com'));
  const hasGitHub = uriMatches.some(m => m.includes('github.com/8ofrii'));
  const hasEmail = uriMatches.some(m => m.includes('mailto:mahmoudzanaty454@gmail.com'));
  const hasPhone = uriMatches.some(m => m.includes('tel:+201024190741'));

  console.log('\n--- INTEGRITY STATUS ---');
  console.log(`• LinkedIn:  ${hasLinkedIn ? 'ACTIVE ✅' : 'FAILED ❌'}`);
  console.log(`• GitHub:    ${hasGitHub ? 'ACTIVE ✅' : 'FAILED ❌'}`);
  console.log(`• Portfolio: ${hasPortfolio ? 'ACTIVE ✅' : 'FAILED ❌'}`);
  console.log(`• Email:     ${hasEmail ? 'ACTIVE ✅' : 'FAILED ❌'}`);
  console.log(`• Phone:     ${hasPhone ? 'ACTIVE ✅' : 'FAILED ❌'}`);
}

verifyLinks('Mahmoud_Abd_El-Ghaffar_Resume.pdf');
verifyLinks('Mahmoud_Abd_El-Ghaffar_CV.pdf');
