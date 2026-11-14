const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');

async function inspectPDF(fileName) {
  const pdfPath = path.join(__dirname, fileName);
  const data = await pdfParse(fs.readFileSync(pdfPath));
  console.log(`\n=== Inspecting ${fileName} (Pages: ${data.numpages}, Words: ${data.text.split(/\s+/).filter(Boolean).length}) ===`);
  console.log(data.text.slice(0, 320).trim());

  const expectedTokens = [
    'MAHMOUD ABD EL-GHAFFAR',
    'Smart Task Assistant',
    'Flowise',
    'MicroMind',
    'Operatives',
    'PostgreSQL',
    'Claude Code',
    'Antigravity',
    'LinkedIn',
    'GitHub',
    'Portfolio'
  ];

  console.log('\nKeyword Extraction Check:');
  expectedTokens.forEach((kw) => {
    const match = data.text.includes(kw);
    console.log(`  - ${kw}: ${match ? 'FOUND' : 'MISSING'}`);
    if (!match) process.exitCode = 1;
  });

  if (data.text.includes('Mahmoud Zanaty')) {
    console.log('  - Legacy alias check: UNEXPECTED "Mahmoud Zanaty" FOUND');
    process.exitCode = 1;
  }
}

async function main() {
  await inspectPDF('Mahmoud_Abd_El-Ghaffar_Resume.pdf');
  await inspectPDF('Mahmoud_Abd_El-Ghaffar_CV.pdf');
}

main();
