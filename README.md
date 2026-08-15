# 🇮🇳 INDIA 2.0 — "My India. My Pride. My Future."

A cinematic, futuristic Independence Day web experience. Built with plain HTML5, CSS3 and vanilla JavaScript, plus GSAP (ScrollTrigger), Lenis (smooth scroll) and Lucide (icons) via CDN. No build step, no backend — just open it.

Created by **Sathish** for Independence Day 2026.

---

## 1. Run it locally

No installation needed.

- **Easiest:** double‑click `index.html` and open it in Chrome/Edge/Firefox.
- **Recommended** (so the video/fonts load exactly like production): serve the folder with a tiny local server, e.g.
  ```bash
  npx serve .
  # or
  python3 -m http.server 5500
  ```
  then visit `http://localhost:5500`.

## 2. Project structure

```
/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── images/     → hero-india.jpg, green-india.jpg, digital-india.jpg,
│   │                 growing-india.jpg, independence-final.jpg, india-vision.jpg
│   ├── videos/      → india-2.0.mp4  (hero background)
│   ├── audio/        → background-music.mp3 (optional, not included)
│   └── icons/
└── README.md
```

Your uploaded images/video were already dropped into `assets/` under the names the site expects (they were compressed for web — swap in higher‑res versions any time using the **same filenames**, or update the paths in `CONFIG` at the top of `script.js`).

## 3. Where to put your media

Everything is centralized at the top of `script.js`:

```js
const CONFIG = {
  heroVideo: "assets/videos/india-2.0.mp4",
  heroPoster: "assets/images/hero-india.jpg",
  images: { ... },
  ...
};
```

Drop new files into `assets/images` / `assets/videos` / `assets/audio` and either keep the same filenames or update the paths in `CONFIG`.

- **Background music (optional):** add `assets/audio/background-music.mp3` and it will automatically power the "🔊 Experience Mode" button. Nothing autoplays.

## 4. How to change the creator name / bio

Open `script.js` → `CONFIG.creator` at the top:

```js
creator: {
  name: "SATHISH",
  role: "Student • Developer • AI Enthusiast • Creator",
  bio: "...",
  stats: { projects: 12, technologies: 12, ideas: 30, dreams: 1 }
}
```

The footer signature ("Developed by Sathish") is set via `CONFIG.creator.name` as well — it updates automatically.

## 5. How to change social links

Still in `script.js` → `CONFIG.social`:

```js
social: {
  instagram: "https://instagram.com/yourhandle",
  linkedin: "https://linkedin.com/in/yourhandle",
  whatsapp: "https://wa.me/?text=",
  siteUrl: "https://your-deployed-site.com"
}
```

## 6. Connecting a real AI API later (Gemini / OpenRouter)

The "Build India" generator (`#build-india`) currently runs a **local template‑based generator** — no keys, no backend, works offline. It's structured so you can swap in a real model:

1. Open `script.js` and find `generateVision(data)`.
2. Replace the body of the function with a `fetch()` call to your backend endpoint (e.g. a small serverless function you control) which in turn calls Gemini or OpenRouter.
3. **Never put an API key in this frontend file.** Call your own backend/serverless proxy, and let *that* hold the key as a server‑side environment variable.
4. Keep the function's return shape the same (`{ headline, message }`) and the rest of the UI (card render, download, share) keeps working unchanged.

## 7. Deploying

**GitHub Pages**
```bash
git init
git add .
git commit -m "India 2.0"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```
Then in your repo: Settings → Pages → Deploy from branch → `main` / root.

**Netlify**
- Drag‑and‑drop the whole project folder onto app.netlify.com/drop, or
- `npx netlify-cli deploy --prod` from inside the folder.

**Vercel**
```bash
npx vercel --prod
```
No build command needed — it's a static site.

## 8. Notes

- Video autoplays muted/looped for the hero background; if a browser blocks autoplay, a poster image + "▶ Play Experience" button appears instead.
- Respects `prefers-reduced-motion`.
- Custom golden cursor auto-disables on touch devices.
- Everything is a single page (`index.html`) with anchor navigation — easy to split into multiple pages later if you want.

Jai Hind 🇮🇳
