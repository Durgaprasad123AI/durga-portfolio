# Durga Prasad Vasamsetty — Developer Portfolio

A premium, responsive personal portfolio built with **HTML5, CSS3 and vanilla JavaScript** — no React, no Tailwind, no build step. Designed for recruiters, HR teams and placement cells, and ready to deploy on **Vercel** in under two minutes.

**Theme:** Modern Editorial — Midnight Violet · Soft Lavender · Champagne Gold
**Fonts:** Fraunces (display serif) + Inter (body) + JetBrains Mono (labels), loaded from Google Fonts.

---

## 1. What's inside

```
durga-portfolio/
├── index.html                  All page content and structure
├── css/
│   └── style.css               All styling, responsive rules, animations
├── js/
│   ├── projects.js             PROJECTS array + card renderer (edit this for projects)
│   └── script.js               CONFIG block + all interactions
├── assets/
│   ├── profile.jpg             Hero portrait (currently a DP monogram placeholder)
│   ├── resume.pdf              Downloadable resume (generated from your resume)
│   ├── favicon.svg             Browser tab icon
│   ├── certificates/           Optional: certificate images, if you add a gallery
│   └── projects/
│       ├── travel-diary.svg    Project card thumbnail
│       ├── truthlens.svg       Project card thumbnail
│       └── electronics-cart.svg Project card thumbnail
├── vercel.json                 Vercel config (clean URLs + asset caching)
├── .gitignore
└── README.md                   This file
```

**Sections:** Home / Hero · About · Services · Experience (timeline) · Projects · Skills & Certifications · Achievements · Contact · Footer.

Everything is driven by your resume — education, CGPA, certifications, skills and achievements. No internships, employers or metrics were invented.

---

## 2. Run it locally (VS Code + Live Server)

1. Open the `durga-portfolio` folder in **VS Code** (`File → Open Folder`).
2. Install the **Live Server** extension (by Ritwick Dey) from the Extensions panel.
3. Right-click `index.html` → **Open with Live Server**.
4. It opens at `http://127.0.0.1:5500` and reloads on every save.

> A plain double-click on `index.html` also works, but Live Server is better: it gives you live reload and correct relative paths.

No `npm install`, no dependencies. Optionally use Python: `python3 -m http.server 5500` inside the folder.

---

## 3. Customise — the 6 things you'll actually change

### 3.1 Your photo
Replace `assets/profile.jpg` with your own square photo (**800 × 800 px or larger**, face centred). Keep the same filename so nothing else needs editing.

Tip: the frame is circular with `object-fit: cover`, so a square portrait crops best.

### 3.2 Your resume
Replace `assets/resume.pdf` with your latest PDF, keeping the filename. The **Download Resume** button in the hero and footer will pick it up automatically.

### 3.3 Social links (GitHub / LinkedIn)
Your resume didn't include profile URLs, so they're intentionally **hidden** rather than faked.

Open `js/script.js` and fill in the `CONFIG.socials` block at the top:

```js
socials: {
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-profile",
},
```

Save, reload — the icons appear in the Contact section automatically. Leave either one as `""` and it stays hidden.

### 3.4 Projects — edit one array only

All project cards are generated from the `PROJECTS` array in **`js/projects.js`**. You never touch HTML or CSS to add a project.

```js
{
  title: "Travel Diary",                 // required
  category: "Full-stack",                // label on the thumbnail
  year: "2026",
  summary: "MERN travel journal",        // one-line meta under the title
  description: "2–3 sentences …",        // clamped to 4 lines on screen
  tech: ["React", "Node.js", "MongoDB"], // only technologies actually used
  github: "https://github.com/you/repo", // required
  demo: "https://your-live-url",         // leave "" if there is no real deployment
  image: "assets/projects/your.svg",     // leave "" for an automatic monogram tile
}
```

Save the file and reload — the new card appears with the same design, responsive
behaviour and hover effect. Order in the array = order on the page, and the
`01 / 02 / 03` numbers and the "N repositories" counter update themselves.

Thumbnails are plain SVG in `assets/projects/` (1200 × 675, 16:9). Any `.png` /
`.jpg` at the same ratio also works.

### 3.5 Experience timeline
In `index.html`, the `#experience` section contains one `.timeline-item` per entry. Copy a block to add a new one (internship, workshop, certification). Update `.timeline-period`, the `.pill`, the heading, the organisation line, the description and the tags.

Keep it truthful — a well-presented student timeline beats invented employment.

### 3.6 Colours, fonts, spacing
Open `css/style.css` and edit the variables at the very top (`:root`):

```css
--ink: #0b0a0f;          /* page background   */
--violet: #7c5cff;       /* primary accent    */
--lavender: #c9b8ff;     /* soft accent       */
--gold: #e8c98a;         /* champagne accent  */
--font-display: "Fraunces", serif;
--space-section: clamp(80px, 9vw, 136px);
```

Change those and the whole site re-themes. To swap fonts, update both the `:root` variables and the Google Fonts `<link>` in `index.html`.

---

## 4. Make the contact form actually send email (EmailJS — free)

Out of the box the form is **already functional**: it validates input, then opens the visitor's email app with the message pre-filled to `durgaprasadvasamsetty29@gmail.com`. Nothing is lost, no setup required.

For silent background delivery (the professional option), connect EmailJS — takes ~5 minutes:

1. Create a free account at **https://www.emailjs.com**.
2. **Email Services → Add New Service → Gmail**, connect `durgaprasadvasamsetty29@gmail.com`. Copy the **Service ID** (looks like `service_abc123`).
3. **Email Templates → Create New Template**. Set:
   - **To email:** `durgaprasadvasamsetty29@gmail.com`
   - **Subject:** `{{subject}}`
   - **Body:**
     ```
     New message from your portfolio

     Name:    {{from_name}}
     Email:   {{from_email}}
     Subject: {{subject}}

     {{message}}
     ```
   Copy the **Template ID** (`template_xyz789`).
4. **Account → General → Public Key** — copy it.
5. Open `js/script.js` and fill the `CONFIG.emailjs` block:

```js
emailjs: {
  publicKey: "YOUR_PUBLIC_KEY",
  serviceId: "YOUR_SERVICE_ID",
  templateId: "YOUR_TEMPLATE_ID",
},
```

6. Reload and send yourself a test message.

**Security note:** only the *public* key goes in the browser — that is its purpose, and EmailJS is designed for it. Never paste a private key or SMTP password into this file. Your email address appears in the HTML on purpose (it's a contact link).

The form includes required-field validation, email-format checking, inline error messages, a loading state, a honeypot field for bots, and success/error messages.

---

## 5. Deploy to Vercel (recommended)

### Option A — Vercel CLI (fastest)

```bash
cd durga-portfolio
npx vercel          # first run: log in, accept the defaults
npx vercel --prod   # publish to production
```

You get a live URL like `https://durga-portfolio.vercel.app`. Re-run `npx vercel --prod` after any edit.

### Option B — GitHub + Vercel dashboard (auto-deploy on every push)

```bash
cd durga-portfolio
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/durga-portfolio.git
git push -u origin main
```

Then: **vercel.com → Add New… → Project → Import** your repository → **Framework Preset: Other**, Build Command: *empty*, Output Directory: *empty (root)* → **Deploy**.

Every `git push` to `main` now redeploys automatically. Add a custom domain under **Project → Settings → Domains** (e.g. `durgaprasad.dev`).

### Option C — Drag & drop
Run `vercel` once, or zip the folder and drop it on vercel.com/new. (Static sites don't need a build step.)

`vercel.json` in this project already enables clean URLs and long-term caching for `/assets`.

---

## 6. Deploy to GitHub Pages (alternative)

1. Push the folder to a GitHub repository (steps above).
2. **Settings → Pages → Source: Deploy from a branch → `main` / `root` → Save**.
3. Live at `https://YOUR-USERNAME.github.io/durga-portfolio/` in about a minute.

All paths in this project are **relative** (`css/style.css`, `assets/...`), so it works from a subfolder without changes.

---

## 7. Before you share the link — final checklist

- [ ] Replaced `assets/profile.jpg` with your real photo
- [ ] Replaced `assets/resume.pdf` with your latest resume
- [ ] Added GitHub and LinkedIn URLs in `js/script.js` and checked the icons appear
- [ ] Added real `data-github` / `data-demo` links to each project
- [ ] Connected EmailJS and sent yourself a test message
- [ ] Tested on a phone (menu opens, nothing scrolls sideways)
- [ ] Updated the `og:image` / description in `index.html` if you add a custom domain
- [ ] Proofread every line — recruiters read the About and Projects first

---

## 8. How the JavaScript is organised

`js/script.js` is split into numbered sections with comments:

| # | Feature | What it does |
|---|---------|--------------|
| 1 | `CONFIG` | Email, socials, EmailJS keys — the only block you normally edit |
| 2 | Utilities | Small DOM helpers, reduced-motion detection |
| 3 | Navigation | Sticky navbar state, mobile menu, Escape/outside-click close |
| 4 | Scroll spy | Highlights the current section in the nav |
| 5 | Typing | Rotating hero role text |
| 6 | Reveal | `IntersectionObserver` fade/slide-in |
| 7 | Counters | Animated stat numbers (700+, 2, 3, 97.4%) |
| 8 | Project links | Shows Source / Live demo buttons only when a URL exists |
| 9 | Socials | Reads URLs from `CONFIG` and reveals icons |
| 10 | Contact form | Validation, honeypot, EmailJS send, mailto fallback |
| 11 | Utility | Back-to-top button, auto-updating copyright year |

Accessibility: skip link, `aria` labels, keyboard-focus rings, visible focus states, and full `prefers-reduced-motion` support (animations and typing disable themselves).

---

## 9. Troubleshooting

**The menu doesn't open on mobile.** Make sure `js/script.js` loads — check the browser console for a file-path typo.

**Download Resume does nothing.** `assets/resume.pdf` must exist with that exact lowercase filename.

**Form says "Opening your email app…".** That's the fallback — EmailJS isn't configured yet (section 4).

**EmailJS error in the console (`400`/`403`).** Service ID, Template ID or Public Key is wrong, or the Gmail service isn't connected in your EmailJS dashboard. Also confirm the template uses the variable names `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`.

**Icons look like squares.** Google Fonts or the inline SVGs were stripped by an editor — restore the original `<head>` links.

**Page is blank.** All reveal animations are progressive; content shows even with JavaScript disabled. If it's blank, CSS failed to load — check that `css/style.css` exists at that path.

---

## 10. Content sources

All content comes from the provided resume:

- **Education:** B.Tech IT, Aditya University, 2024–2026, 6.35 CGPA; Intermediate (BIEAP), Aditya Junior College, 2022–2024, 97.4%
- **Certifications:** RHCSA (Red Hat, 2026), Oracle Certified Foundations Associate — Database (2026), Power BI (Microsoft, 2025)
- **Projects:** Travel Diary (MERN, live on Vercel); TruthLens AI — Fake News Detection (Python, FastAPI, scikit-learn, React); Electronics Cart System (Express, MongoDB)
- **Skills:** C, C++, Java, Python, HTML, CSS, JavaScript, Node.js, Red Hat Linux, SQL
- **Achievements:** 450+ CodeChef, 250 LeetCode, HackerRank 2★ Problem Solving and 3★ C

Nothing was fabricated. Add real internships, repositories and live URLs as you earn them.

## Portfolio link customization (updated)

The project cards now show a compact GitHub icon. Add each real repository URL to the matching project's `data-github` attribute in `index.html`:
- Electronics E-Commerce: first `.project-card`
- Skill Swap Platform: second `.project-card`

Certificate cards are clickable and expect these files (add your original PDFs later):
- `assets/certificates/rhcsa.pdf`
- `assets/certificates/oracle.pdf`
- `assets/certificates/powerbi.pdf`

Achievement cards are clickable. Add your real profile URLs in `profileUrls` inside `js/script.js` for `codechef`, `leetcode`, `hackerrank-problem-solving`, and `hackerrank-c`.

Until real URLs and certificate files are supplied, the site displays a helpful reminder instead of opening a broken or invented destination. A subtle falling-snow background is also enabled; it respects the visitor's reduced-motion setting.
