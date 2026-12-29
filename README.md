# Complete GS — Interactive Topic-Wise MCQ Hub

100% static frontend web app (HTML + CSS + Vanilla JavaScript) designed for SSC CGL, CHSL, RRB NTPC, and General Studies practice. No backend required — deploy directly on **GitHub Pages** or open `index.html` locally.

## Features
- **Full GS Syllabus Tree:** All 11 subjects (Geography, Ancient History, Medieval History, Modern History, Polity, Economics, Physics, Chemistry, Biology, Environment, Static GK) and 121 sub-topics.
- **Exam-Calibrated Timers:**
  - **SSC CGL / CHSL Pace:** 15 minutes per 25 questions (36 sec/question)
  - **Rapid Speed Drill:** 10 minutes per 25 questions (24 sec/question)
  - **No Timer:** Untimed practice mode
- **Dual Scoring (+2 / -0.5 / 0):**
  - **Total Score (Overall Basis):** out of `Total Questions × 2`
  - **Attempted-Only Score (Excluding Skipped):** out of `Attempted Questions × 2`
- **Reattempt Option Shuffle:** Automatically shuffles A/B/C/D options on reattempts so you don't memorize letter positions.
- **Local Progress Persistence (`localStorage`):** Saves mid-test progress (survives page refresh), attempt history, zoom level (`A-` / `A+`), and Light/Dark theme.

## Deploy on GitHub Pages
1. Push the `complete-gs` folder contents to a GitHub repository (with `index.html` at the root of the repo or `/docs`).
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, choose **Deploy from a branch** (`main` / root) and click **Save**.

## Adding More Topic Quizzes Later
1. Create a new file under `data/quizzes/<topic-name>.js` following the same `window.GS_QUIZZES["<quiz-key>"]` format as `data/quizzes/modern-history-advent.js`.
2. Add `<script src="data/quizzes/<topic-name>.js"></script>` in `index.html`.
3. Add `quizKey: "<quiz-key>"` to the matching topic in `data/gs-index.js`.
