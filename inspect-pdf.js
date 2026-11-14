const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');

async function inspectPDF(fileName) {
  const pdfPath = path.join(__dirname, fileName);
  const data = await pdfParse(fs.readFileSync(pdfPath));
  console.log(`\n=== Inspecting ${fileName} (Pages: ${data.numpages}) ===`);
  console.log(data.text.slice(0, 420).trim());

  const keywords = [
    'MAHMOUD ABD EL-GHAFFAR',
    'AI Product Engineer',
    'Smart Task Assistant',
    'Flowise',
    'MicroMind',
    'PostgreSQL',
    'TypeScript',
    'Claude Code',
    'Antigravity',
    'portfolio-mrt6.onrender.com'
  ];

  console.log('\nKeyword Extraction Check:');
  keywords.forEach(kw => {
    const match = data.text.includes(kw);
    console.log(`  - ${kw}: ${match ? 'FOUND ✅' : 'NOT FOUND ❌'}`);
  });
}

async function main() {
  await inspectPDF('Mahmoud_Abd_El-Ghaffar_Resume.pdf');
  await inspectPDF('Mahmoud_Abd_El-Ghaffar_CV.pdf');
}

main();
