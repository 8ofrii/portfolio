# Mahmoud Abd El-Ghaffar — AI Product Engineer Portfolio & CV

Official web portfolio and ATS-optimized CV suite for **Mahmoud Abd El-Ghaffar (Mahmoud Zanaty)** — Computer Engineering graduate and **AI Product Engineer** specializing in AI solutions, workflow automation, enterprise integrations, and web applications.

---

## ✨ Design & Architecture

- **Design System:** Executive Frosted Glassmorphism supporting both **Light Mode** (warm alabaster cream & airy sky-blue mesh) and **Dark Mode** (deep oceanic petrol & translucent frosted glass).
- **Zero-Build Frontend:** Pure semantic HTML5, modern CSS3 (`backdrop-filter`, CSS variables, fluid responsive grids), and vanilla JavaScript (`index.html`, `styles.css`, `script.js`, `resume.html`).
- **CV Generation & Verification Suite:**
  - `cv-data.js` — Single source of truth driving all CV outputs and role-tailored variants (`product` and `automation`).
  - `CV_Master.md` — Generated Markdown master copy covering both tailored focus variants.
  - `generate-pdf.js` — Generates 2-page ATS-compliant PDF resumes with clickable hyperlink annotations (`Mahmoud_Abd_El-Ghaffar_Resume.pdf`, `Mahmoud_Abd_El-Ghaffar_CV.pdf`, and `Mahmoud_Abd_El-Ghaffar_Automation_Engineer.pdf`).
  - `generate-docx.js` — Generates editable Microsoft Word resumes (`Mahmoud_Abd_El-Ghaffar_AI_Product_Engineer.docx` and `Mahmoud_Abd_El-Ghaffar_Automation_Engineer.docx`).
  - `generate-web-and-md.js` — Regenerates `CV_Master.md` and the interactive Web CV (`resume.html`) with live variant switching.
  - `test-ats.js`, `inspect-pdf.js`, `verify-hyperlinks.js` — Automated ATS parsing, text extraction, and hyperlink integrity checks.

---

## 🚀 Deployment

Configured for static deployment via [`render.yaml`](./render.yaml) (Render Static Site, GitHub Pages, Vercel, or Netlify) with zero build steps required for the web portfolio.

---

## 🛠️ Local Commands

Preview the portfolio locally:
```bash
npx serve .
```

Regenerate PDF & DOCX resumes and run all ATS / hyperlink verification checks:
```bash
npm install
npm run build:cv
npm run verify:cv
```
