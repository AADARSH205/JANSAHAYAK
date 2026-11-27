# 🇮🇳 JanSahayak — Government Schemes, Made Simple for Everyone

**सरकारी योजनाएँ, अब आपकी भाषा में।**  
**सरकारी योजना, आता तुमच्या भाषेत.**

JanSahayak is a modern, startup-grade Indian public-service discovery and application assistance platform designed for **Pixelcraft 2026 (Design Brief DS-02: Government schemes in your language)**.

> **Independent Prototype Notice:** JanSahayak is an independent hackathon prototype, not an official government portal. All document uploads and application tracking statuses are simulated locally in the browser. Official scheme links direct to authentic `.gov.in` / `.nic.in` portals.

---

## ✨ Implemented Features

- **Calm Forest-Green Startup Design System:** Built around `#173B35` (Primary Forest Green), `#21865D` (Secondary Green), `#F5F7F2` (Main Canvas), `#FFFFFF` (Cards), `#F2B544` (Sparing Saffron Accents), `#26343B` / `#68777B` typography with **Inter** + **Noto Sans Devanagari** + **JetBrains Mono**.
- **Full Multilingual Experience (`English` · `हिंदी` · `मराठी`):** Persistent language switcher translating navigation, headings, buttons, forms, errors, eligibility explanations, document guidance, tracker statuses, and glossary terms across the entire app without losing progress.
- **Responsive Startup App Shell:**
  - **Desktop:** Left sidebar (`Home`, `Discover Schemes`, `Check Eligibility`, `My Applications`, `My Documents`, `Help & Support`) + sticky top navigation (`Language`, `Accessibility`, `Help`, `Profile` menu).
  - **Mobile (`375px`):** Compact navigation drawer + 4-tab bottom navigation (`Home`, `Schemes`, `Applications`, `Profile`).
- **Conversational Smart Eligibility Checker:** 4-step guided wizard asking only relevant role, age, location, income, and household conditions—explaining *why we ask this* and supporting quick demo personas (*Rahul Patil*, *Asha Devi*, *Ananya Deshmukh*).
- **10 Verified-Style Schemes Across All 8 Categories:** Covers Education & Scholarships, Farmers & Agriculture, Women & Child Welfare, Health & Insurance, Employment & Skill Development, Housing & Basic Needs, Pension & Senior Citizens, and Business & Self Employment—with Central/State filters, eligibility status badges, official source links, and last-checked dates.
- **Scheme Details & Expandable Accordions:** Prominent eligibility match summary explaining *why* answers match, expandable *How to Apply*, *Process*, and *FAQs* sections, and direct application launch.
- **Safe Document Readiness & Validation:** Drag-and-drop uploads (`PDF/JPG/PNG`, `5 MB` limit), why-needed explanations, compressed image thumbnails, preview modal, remove confirmation dialog, and simulated blurry-scan error recovery.
- **5-Stage Application Tracker (`My Applications`):** Visual timeline (`Application started` → `Documents prepared` → `Application submitted` → `Under review` → `Decision received`), clear `Simulated Demo Status` badges, 7 previewable outcomes, and printable PDF/TXT receipts.
- **Standout Feature — `JanSahayak Simplify`:** Plain-language bureaucratic term translator, searchable citizen glossary (`DBT`, `7/12`, `e-KYC`, `SECC`, etc.), and browser **Read-Aloud (`speechSynthesis`)** support across English, Hindi, and Marathi.
- **Accessibility Controls:** `Default` / `Large` / `Extra Large` text size, **High-Contrast Mode**, **Simple Reading Mode**, keyboard-accessible modals, and `44px+` touch targets.

---

## 🛠️ Tech Stack & Run Locally

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), `lucide-react`, `motion`

```bash
npm install
npm run dev
```

Typecheck and production build:

```bash
npm run lint
npm run build
```
