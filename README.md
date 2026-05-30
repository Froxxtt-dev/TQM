# TQM Exam Tutor — ISO 9001:2015

A fully **offline, free-to-deploy** web app for studying Total Quality Management and ISO 9001:2015 exam preparation.

## Features
- **15 Audit Observation Drills** — classify Major NC / Minor NC / Observation with instant clause-level feedback
- **50+ Quiz Questions** — challenging scenario-based questions across all 3 Section B topics
- **Clause Guide** — all key clauses with descriptions
- **Memory Aids** — mnemonics: MARC, MICE, CAPONE, DAVID, RECAP and more
- **Offline AI Tutor** — keyword-driven expert responses, no API key or payment needed
- **Progress tracking** — score, streak, audit completion

## Files
```
tqm-tutor/
├── index.html   ← Main page
├── style.css    ← All styles
├── data.js      ← All questions, observations, clauses, mnemonics
├── app.js       ← All app logic + offline tutor
└── README.md    ← This file
```

---

## Deployment Options (all FREE)

### Option 1 — GitHub Pages (Recommended)

1. Create a free account at [github.com](https://github.com)
2. Click **New repository** → name it `tqm-tutor` → set to **Public** → Create
3. Upload all 4 files (`index.html`, `style.css`, `data.js`, `app.js`) via the web interface:
   - Click **Add file → Upload files**
   - Drag and drop all 4 files → **Commit changes**
4. Go to **Settings → Pages**
5. Under **Source**, select `Deploy from a branch` → choose `main` branch → `/ (root)` → **Save**
6. Wait ~60 seconds, then your site is live at:
   `https://YOUR-USERNAME.github.io/tqm-tutor`

**That's it. Free forever. No credit card.**

---

### Option 2 — Netlify Drop (Fastest — 30 seconds)

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag your entire `tqm-tutor` folder onto the page
3. Your site is instantly live at a random URL like `https://amazing-name-123.netlify.app`
4. Optional: Create a free account to get a custom subdomain like `tqm-tutor.netlify.app`

**Free forever on the Netlify Starter plan.**

---

### Option 3 — Vercel (Also Free)

1. Create account at [vercel.com](https://vercel.com)
2. Click **Add New → Project**
3. Choose **Import from GitHub** (after pushing files there) OR use the CLI:
   ```bash
   npm i -g vercel
   cd tqm-tutor
   vercel
   ```
4. Follow the prompts — your site deploys in seconds
5. Free custom subdomain: `tqm-tutor.vercel.app`

---

### Option 4 — Run Locally (No Internet Needed)

1. Download all 4 files into the same folder
2. Double-click `index.html` — opens directly in any browser
3. Everything works offline — no server needed

---

## Sharing with Others

Once deployed (e.g. on GitHub Pages), just share the URL. Anyone can:
- Use the full tutor from any device (mobile-friendly)
- No login required
- No cost to you or them

---

## Customising Questions

Open `data.js` in any text editor (Notepad, VS Code, etc.) and add questions to the arrays:

```javascript
// Add a new question to the performance section:
questions.performance.push({
  topic: "Clause 9.1.1",
  q: "Your question here?",
  opts: ["Option A", "Option B", "Option C", "Option D"],
  correct: 1,   // 0-indexed: 0=A, 1=B, 2=C, 3=D
  exp: "Explanation of why the correct answer is correct."
});
```

Add to `tutorKnowledge` in `app.js` to extend the offline tutor's responses.

---

## Tech Stack
- Pure HTML, CSS, JavaScript
- No frameworks, no npm, no build step
- One external CDN: Tabler Icons (icons only)
- Works on all modern browsers

---

Built for ISO 9001:2015 exam preparation.
