# Will You Be Mine? 💌

A tiny 3-screen love proposal website — built with plain **HTML, Tailwind CSS (CDN) and vanilla JS only**. No build step, no dependencies to install. Ready to deploy straight to **GitHub Pages**.

## How it works

1. **Screen 1 — Hi.** The visitor types their name and presses **Say hi**.
2. **Screen 2 — The question.** A proposal sentence appears with two buttons:
   - **Yes 💍** — works normally.
   - **No** — it's shy. It dodges the cursor/finger on hover or touch, dodges on keyboard focus, and even if somehow "clicked" it just dodges again and does nothing. It can never be confirmed.
3. **Screen 3 — The answer.** A big **"I Love You, my Princess"** reveal with a soft petal burst.

## Color theme

Rose 🌹 · Butter 🧈 · Lavender 💜 — soft romantic gradient background, defined as Tailwind theme tokens in `index.html` and CSS variables/classes in `style.css`.

## Files

```
index.html   → structure + Tailwind config (CDN)
style.css    → custom animations, buttons, petal field
script.js    → name capture, screen transitions, dodge logic
```

## Run locally

Just open `index.html` in a browser — no server required. (Or use any static file server, e.g. `npx serve .`)

## Deploy to GitHub Pages

1. Create a new GitHub repository (e.g. `will-you-be-mine`).
2. Upload/push these three files (`index.html`, `style.css`, `script.js`) to the repo root.
3. On GitHub: go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Pick the **main** branch and **/ (root)** folder, then **Save**.
6. Wait ~1 minute — GitHub will give you a live link like:
   `https://<your-username>.github.io/<repo-name>/`

That's it — share the link with your special someone. 💗

## Customize

- **Wording**: edit the proposal sentence and final message directly in `index.html`.
- **Colors**: tweak the `rose` / `butter` / `lavender` hex values in the `tailwind.config` block at the top of `index.html`.
- **Petal count / speed**: adjust `PETAL_COUNT` and duration ranges in `script.js`.
