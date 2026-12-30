# Complete GS — Interactive Topic-Wise MCQ Hub

100% static frontend web app (HTML + CSS + Vanilla JavaScript) designed for SSC CGL, CHSL, RRB NTPC, and General Studies practice. No backend required — deploy directly on **GitHub Pages** or open `index.html` locally.

## Features
- **Full GS Syllabus Tree:** All 11 subjects (Geography, Ancient History, Medieval History, Modern History, Polity, Economics, Physics, Chemistry, Biology, Environment, Static GK) and 121 topics.
- **Quick Mixes, Presets & Custom Q# Ranges:** Choose **`15`, `25`, `30`, `40`, `50`, `75`, `100`**, **`🎯 Custom`** (any custom mix count or exact **`From Q# – To Q#`** range with optional shuffle), or **`Full`** (`Book Order` vs. `Mix All Questions`), plus **Subject `⚡ Mix`** (Home & inside Setup) and **Grand Mix**.
- **Built-in Interactive Guide (`❓ Guide`) & `📲 Install App`:** Step-by-step instructions on Home and inside any screen, plus Mobile/Tablet/Desktop PWA installability.
- **5 Themes (Saved Locally):** `Classic Vibrant` (default), `Soft Eye-Care`, `Cool Ocean`, `Bright Sun`, and `Night Dark`, alongside `80%–140%` zoom (`A−` / `A+`).
- **Exam-Calibrated Timers:** **SSC CGL / CHSL Pace** (`15m / 25 Qs`, `36s/Q`), **Rapid Speed Drill** (`24s/Q`), or **No Timer**.
- **Dual Scoring (`+2.0 / -0.5 / 0`) & 4 Reality-Check Diagnostics:** Total Score vs. Attempted-Only Score, Negative Penalty Diagnosis, Direct vs. Marked-for-Review accuracy, Speed Verdict vs. `36s/Q`, Sub-topic Breakdown Table, and filterable solutions.
- **Reattempt Auto-Shuffle (Questions + Options) & Depth Back Nav:** Reattempts automatically shuffle both question order and A/B/C/D options; browser/mobile Back steps back cleanly one view at a time (`Guide -> Results -> Setup -> Home`).
- **On-Demand Lazy Loading + Offline PWA (`sw.js` & `manifest.json`):** Zero quiz files loaded upfront, works over `file://` and HTTPS, and caches all live chapters in the background for 100% offline study after the first visit.

## Deploy on GitHub Pages
1. Push the `complete-gs` folder contents to a GitHub repository (`https://github.com/DHARMVEER079/Gk-Gs-Quiz-Prep.git`).
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, choose **Deploy from a branch** (`main` / `(root)`) and click **Save**.

## Adding More Topic Quizzes Later
1. Create a file under `data/quizzes/<topic-name>.js` using `window.GS_QUIZZES["<quiz-key>"] = { title, subject, subtopics, questions }`.
2. Add `quizKey: "<quiz-key>", file: "data/quizzes/<topic-name>.js", count: <N>` to the matching topic in `data/gs-index.js`.
3. Add `"./data/quizzes/<topic-name>.js"` to `QUIZ_ASSETS` in `sw.js` (and bump `CACHE_NAME` version so offline caches refresh).
