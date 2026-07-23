# codexom — Om Kailas More's Portfolio

A dark, circuit-inspired portfolio site built with vanilla HTML/CSS/JS and a Three.js hero scene.

## Status

Personalized and ready to launch — email, LinkedIn, and GitHub links are all live.

Optional additions if you want them later:
- **Resume** — drop a PDF into `assets/` and add a "Download Resume" button.
- **Photo** — swap in a real photo instead of the abstract 3D hero.
- **Specific repo links** — the Sahaay and DriveSafe cards currently link to your GitHub profile (`github.com/omkailasmore`); point them to the exact repos whenever you want.

## Run it locally

No build step needed — it's static. From this folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deploy for free — Vercel (recommended, gives you codexom.vercel.app)

**Option A — no terminal needed:**
1. Go to https://vercel.com/new and choose "Deploy without Git" to drag-and-drop this folder.
2. When Vercel asks for a **Project Name**, type exactly: `codexom`
3. Deploy. Your live URL will be `https://codexom.vercel.app`.

**Option B — via GitHub + Vercel (recommended long-term, auto-redeploys on every push):**
```bash
git init
git add .
git commit -m "Launch codexom portfolio"
git branch -M main
git remote add origin https://github.com/omkailasmore/codexom.git
git push -u origin main
```
Then:
1. Go to https://vercel.com/new
2. Import the `codexom` GitHub repo
3. Set **Project Name** to `codexom` (Vercel suggests this from the repo name automatically)
4. Framework preset: **Other** (it's static HTML, no build step needed)
5. Deploy → live at `https://codexom.vercel.app` in under a minute

Every time you `git push` after that, it redeploys automatically.

### Later: pointing a real `codexom.com` at this
If you buy the domain, go to your Vercel project → **Settings → Domains** → add `codexom.com` → Vercel gives you the exact DNS records (A/CNAME) to add at your registrar (Namecheap/GoDaddy/Hostinger). No code changes needed — same deployment, just a domain layered on top.

### Alternative — GitHub Pages
If you'd rather host on GitHub Pages instead (URL becomes `omkailasmore.github.io/codexom`), the same repo works — just enable Pages in repo **Settings → Pages**, source: `main` branch, root folder.

## File structure

```
codexom/
├── index.html          # all page content/sections
├── css/style.css        # design system + layout
├── js/hero3d.js         # Three.js circuit-core hero animation
├── js/main.js           # nav + scroll-reveal behavior
└── assets/              # put resume/photo here if you add them
```
