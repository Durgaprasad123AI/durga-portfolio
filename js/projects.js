/* ==========================================================================
   PROJECTS — SINGLE SOURCE OF TRUTH
   --------------------------------------------------------------------------
   This is the only file you edit to change the Projects section.

   TO ADD A PROJECT
   ----------------
   Copy one object below, paste it at the end of the array (mind the comma),
   and fill in the fields. The card is generated automatically and inherits
   the existing design — no HTML or CSS changes needed.

   FIELDS
   ------
   title        Project name (required)
   category     Short label shown on the thumbnail, e.g. "Full-stack"
   year         Year shown in the card meta row
   summary      One short line under the title (optional)
   description  2–3 sentence description (kept to 4 lines on screen)
   tech         Array of technologies ACTUALLY used in the repository
   github       Repository URL (required)
   demo         Live demo URL — leave "" if there is no real deployment
   image        Path to a thumbnail in assets/projects/ — leave "" to get an
                automatic monogram tile in the theme colours
   ========================================================================== */

const PROJECTS = [
  {
    title: "Travel Diary",
    category: "Full-stack",
    year: "2026",
    summary: "MERN travel journal with an admin panel",
    description:
      "A full-stack MERN travel journal for planning trips, writing memories, tracking expenses and saving destinations — plus a separate admin panel for users, content review and reports.",
    tech: ["React", "Vite", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/Durgaprasad123AI/travel-diary",

    image: "assets/projects/travel-diary.svg",
  },
  {
    title: "TruthLens AI",
    category: "Machine Learning",
    year: "2026",
    summary: "Fake-news detection with classical ML + NLP",
    description:
      "An AI fake-news detector that classifies a claim as Real, Misleading, Partially False or Fake, using TF-IDF features and four classical models trained on the LIAR benchmark.",
    tech: ["Python", "FastAPI", "scikit-learn", "React", "SQLite"],
    github: "https://github.com/Durgaprasad123AI/TruthLens-AI-Fake-News-Detection",
    demo: "",
    image: "assets/projects/truthlens.svg",
  },
  {
    title: "Electronics Cart System",
    category: "E-commerce",
    year: "2026",
    summary: "Storefront, cart and order flow on Express",
    description:
      "An electronics storefront with product browsing, cart, checkout and order history — Express REST APIs over MongoDB with JWT auth and an admin dashboard.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/Durgaprasad123AI/Electronics-Cart-System",
    demo: "",
    image: "assets/projects/electronics-cart.svg",
  },
];

/* ==========================================================================
   RENDERER — you should not need to touch anything below this line
   ========================================================================== */
(function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  const esc = (value) =>
    String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[ch]));

  const arrowIcon =
    '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">' +
    '<path d="M6 18 18 6M9 6h9v9" fill="none" stroke="currentColor" ' +
    'stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const githubIcon =
    '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">' +
    '<path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" fill="currentColor"/></svg>';

  const initials = (title) =>
    title
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();

  const number = (index) => String(index + 1).padStart(2, "0");

  const media = (project, index) => {
    const tag = project.category
      ? `<span class="pc-cat">${esc(project.category)}</span>`
      : "";
    const num = `<span class="pc-num" aria-hidden="true">${number(index)}</span>`;

    if (project.image) {
      return (
        '<a class="pc-media" href="' + esc(project.github) + '" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">' +
        `<img src="${esc(project.image)}" alt="${esc(project.title)} — project preview" loading="lazy" decoding="async" width="1200" height="675" />` +
        '<span class="pc-media-scrim" aria-hidden="true"></span>' +
        tag +
        num +
        "</a>"
      );
    }

    return (
      '<div class="pc-media pc-media--fallback">' +
      `<span class="pc-monogram" aria-hidden="true">${esc(initials(project.title))}</span>` +
      '<span class="pc-media-scrim" aria-hidden="true"></span>' +
      tag +
      num +
      "</div>"
    );
  };

  const techList = (project) =>
    Array.isArray(project.tech) && project.tech.length
      ? '<ul class="pc-tech" aria-label="Technology stack">' +
        project.tech.map((item) => `<li>${esc(item)}</li>`).join("") +
        "</ul>"
      : "";

  const actions = (project) => {
    const links = [
      `<a class="pc-link" href="${esc(project.github)}" target="_blank" rel="noopener noreferrer">` +
        githubIcon +
        "<span>Repository</span></a>",
    ];

    if (project.demo) {
      links.push(
        `<a class="pc-link pc-link--live" href="${esc(project.demo)}" target="_blank" rel="noopener noreferrer">` +
          "<span>Live demo</span>" +
          arrowIcon +
          "</a>"
      );
    }

    return '<div class="pc-actions">' + links.join("") + "</div>";
  };

  const card = (project, index) => {
    const meta = [];
    if (project.year) meta.push(`<span class="pc-year">${esc(project.year)}</span>`);
    if (project.summary) meta.push(`<span class="pc-tagline">${esc(project.summary)}</span>`);

    return (
      '<article class="pc-card reveal">' +
      '<span class="pc-rail" aria-hidden="true"></span>' +
      media(project, index) +
      '<div class="pc-body">' +
      (meta.length
        ? '<p class="pc-meta">' +
          meta.join('<span class="pc-sep" aria-hidden="true"></span>') +
          "</p>"
        : "") +
      `<h3 class="pc-title">${esc(project.title)}</h3>` +
      (project.description ? `<p class="pc-desc">${esc(project.description)}</p>` : "") +
      techList(project) +
      actions(project) +
      "</div>" +
      "</article>"
    );
  };

  if (!PROJECTS.length) {
    grid.innerHTML = '<p class="pc-empty">Projects are being published — check back soon.</p>';
    return;
  }

  grid.innerHTML = PROJECTS.map(card).join("");

  // Keep the section counter in sync with the data.
  document.querySelectorAll("[data-project-count]").forEach((el) => {
    el.textContent = String(PROJECTS.length);
  });
})();
