# JANSAHAYAK: 1-Page UX Case Study (Pixelcraft 2026, DS-02)

> **Brief:** DS-02: Government schemes in your language  
> **Disclaimer:** JanSahayak is an independent hackathon prototype, not an official government portal.

---

## 1. The problem
Many citizens, including rural farmers, first-time smartphone users, older adults, and students, abandon scheme applications because existing portals:
- Open in legal English with multi-page PDF circulars.
- Show 20 or more fields at once without explaining why personal details are requested.
- Reject blurry scans or wrong file formats after submission.
- Show vague statuses like *"Pending"* without saying what step to take next.

---

## 2. Illustrative citizen personas (assumptions to validate)
1. **Rahul Patil (Marathi Farmer, Baramati, Pune):** Wants crop protection and income support details in Marathi without paying an agent.
2. **Asha Devi (Hindi Rural Homemaker, Varanasi, UP):** Needs Hindi explanations and audio read-aloud for housing, ration-card health cover, and LPG support.
3. **Ananya Deshmukh (College Student, Nagpur, Maharashtra):** Needs state and central post-matric scholarship checks, document checklists, and status tracking.

---

## 3. Product and UX decisions
- **Forest green palette (`#173B35`, `#21865D`, `#F5F7F2`, `#F2B544`):** High-contrast surfaces paired with `Inter` for English and `Noto Sans Devanagari` for Hindi and Marathi.
- **4-step eligibility wizard:** Asks 1 or 2 questions per step, adjusts follow-up questions by role, states why each answer is asked, and marks results honestly (`Likely eligible`, `More information needed`, `Appears not eligible`) without promising approval.
- **JanSahayak Simplify and voice read-aloud:** Turns terms like *"Competent authority"* and *"NPCI-mapped Aadhaar-seeded account"* into everyday wording, with browser SpeechSynthesis playback.
- **Local document checklist:** Lists why each paper is needed, previews local thumbnails, checks PDF/JPG/PNG and 5 MB limits, and simulates blurry-scan recovery without uploading files to any server.
- **5-stage status tracker:** Shows `Application started → Documents prepared → Application submitted → Under review → Decision received` with `Simulated Demo Status` labels and printable receipts.

---

## 4. Accessibility and technical notes
- Adjustable text sizes (`Default / Large / Extra Large`), High-Contrast Mode, and Simple Reading Mode in the top bar.
- Keyboard navigation, visible focus outlines, `Escape`-closable dialogs, icon-plus-text status chips, and `44px+` touch targets tested across `320px`, `360px`, `390px`, `412px`, and `1280px`.
- Icons use `lucide-react`; fonts load from Google Fonts (`Inter`, `Noto Sans Devanagari`, `JetBrains Mono`). Official scheme links point to `.gov.in` and `.nic.in` portals.
