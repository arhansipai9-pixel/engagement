# Arhan & Salomi — Ring Ceremony Invitation

A single-page, fully static invitation website. No build tools required.

## 🚀 Deploy to GitHub Pages (Free)

1. Create a new GitHub repository (e.g. `ring-ceremony`)
2. Upload all three files: `index.html`, `style.css`, `script.js`
3. Go to **Settings → Pages**
4. Under **Source**, select `main` branch → `/ (root)` → **Save**
5. Your site will be live at: `https://<your-username>.github.io/ring-ceremony/`

## 📍 Customize

| What | Where |
|------|-------|
| Couple names | `index.html` — hero section |
| Date & time | `index.html` + `script.js` (countdown target date) |
| Venue | `index.html` — details section |
| Map location | `index.html` — update the `iframe src` lat/lon coordinates |
| Gallery photos | Replace `polaroid-img--1` to `--4` background-image in `style.css` |
| Background music | Change the `<source src>` in `index.html` to your own audio file |

## 📁 Files

```
index.html   — complete page structure
style.css    — all styles + animations
script.js    — interactivity (cursor, countdown, confetti, etc.)
```

All external dependencies loaded from CDN — works offline after first load.
