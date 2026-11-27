# JANSAHAYAK — 1-Page UX Case Study (Pixelcraft 2026 · DS-02)

> **Brief:** DS-02 · Government schemes in your language  
> **Disclaimer:** JanSahayak is an independent hackathon prototype, not an official government portal.

---

## 1. The Problem
Ordinary Indian citizens—especially rural farmers, first-time smartphone users, senior citizens, and students—give up on government welfare applications because existing portals:
- Default to dense legal English and multi-page circular PDFs.
- Present 20+ form fields at once with zero explanation of *why* sensitive data is needed.
- Fail silently or post-submission on blurry document scans and mismatched file formats.
- Display vague tracking states (*"Pending"*) without telling citizens what to do next.

---

## 2. Three Tested Citizen Personas
1. **Rahul Patil (Marathi Farmer, Baramati, Pune):** Needs agricultural income & crop protection details in Marathi without paying middlemen.
2. **Asha Devi (Hindi Rural Homemaker, Varanasi, UP):** Needs simple Hindi explanations and audio read-aloud for housing, ration-card health cover, and Ujjwala connections.
3. **Ananya Deshmukh (College Student, Nagpur, Maharashtra):** Needs state & central post-matric scholarship matching, income/bonafide document readiness, and status tracking.

---

## 3. Key UX & Product Decisions
- **Calm Forest-Green Startup Aesthetic (`#173B35`, `#21865D`, `#F5F7F2`, `#F2B544`):** High-contrast, low-glare neutral surfaces with `Inter` (English) and `Noto Sans Devanagari` (Hindi/Marathi) typography.
- **Conversational 4-Step Eligibility Wizard:** Asks 1–2 focused questions per step, adapts conditional household questions to the user's role, explains *why we ask this*, and shows honest statuses (`Likely eligible`, `More information needed`, `Appears not eligible`)—never claiming guaranteed approval.
- **JanSahayak Simplify & Voice Guidance:** Translates complex legal phrases (*"Competent authority"*, *"NPCI-mapped Aadhaar-seeded account"*) into everyday words with Web Speech API read-aloud.
- **Safe Client-Side Document Readiness:** Explains why every document is required, previews local image thumbnails, enforces PDF/JPG/PNG + 5 MB limits, and models blurry-scan recovery.
- **Transparent 5-Stage Tracker:** Tracks `Application started → Documents prepared → Application submitted → Under review → Decision received` with explicit `Simulated Demo Status` labeling and printable receipts.

---

## 4. Accessibility & Technical Quality
- `Default / Large / Extra Large` text-size adjustment, **High-Contrast Mode**, and **Simple Reading Mode** accessible from the top bar.
- Full keyboard navigation, visible focus rings, `Escape`-closable focus-trapped modals, icon + text status indicators (never color alone), and `44px+` touch targets across `1440px` desktop and `375px` mobile.
- Attribution: Icons via `lucide-react`; fonts via Google Fonts (`Inter`, `Noto Sans Devanagari`, `JetBrains Mono`). Official links connect to authentic `.gov.in` / `.nic.in` portals.
