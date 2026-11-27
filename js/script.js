/* ==========================================================================
   DURGA PRASAD VASAMSETTY — PORTFOLIO SCRIPT
   --------------------------------------------------------------------------
   Vanilla JavaScript only. No build step, no dependencies.
   Sections:
     1. CONFIG            ← the only place you need to edit for links/email
     2. Utilities
     3. Sticky navigation + mobile menu
     4. Active nav highlighting
     5. Typing animation
     6. Scroll reveal
     7. Animated counters
     8. Project cards (rendered from js/projects.js)
     9. Contact form (EmailJS with mailto fallback)
    10. Back to top + footer year
   ========================================================================== */

/* ==========================================================================
   1. CONFIG — EDIT THIS BLOCK
   --------------------------------------------------------------------------
   Fill in your links below. Anything left as "" stays hidden on the page,
   so the site never shows a broken or invented link.
   ========================================================================== */
const CONFIG = {
  email: "durgaprasadvasamsetty29@gmail.com",

  socials: {
    // Example: "https://github.com/your-username"
    github: "https://github.com/Durgaprasad123AI",
    // Example: "https://www.linkedin.com/in/your-profile"
    linkedin: "https://www.linkedin.com/in/durga-prasad-vasamsetty-94a149323/",
  },

  /* ------------------------------------------------------------------
     EMAILJS (makes the contact form deliver to your inbox)
     ------------------------------------------------------------------
     1. Create a free account at https://www.emailjs.com
     2. Add an email service (Gmail) → copy the SERVICE ID
     3. Create an email template with variables:
          {{from_name}} {{from_email}} {{subject}} {{message}}
        and set "To email" to durgaprasadvasamsetty29@gmail.com
        → copy the TEMPLATE ID
     4. Account → General → copy the PUBLIC KEY
     5. Paste all three below and push to Vercel. Done.

     Until these are filled in, the form opens the visitor's email client
     with the message pre-filled (mailto fallback) so nothing is lost.
     Never put a PRIVATE key here — the public key is designed to be exposed.
  ------------------------------------------------------------------ */
  emailjs: {
    publicKey: "",   // e.g. "AbCdEfGhIjKlMnOp"
    serviceId: "",   // e.g. "service_abc123"
    templateId: "",  // e.g. "template_xyz789"
  },
};

/* ==========================================================================
   2. Utilities
   ========================================================================== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isEmailJSConfigured = () =>
  Boolean(CONFIG.emailjs.publicKey && CONFIG.emailjs.serviceId && CONFIG.emailjs.templateId);

/* ==========================================================================
   3. Sticky navigation + mobile menu
   ========================================================================== */
function initNavigation() {
  const navbar = $("#navbar");
  const toggle = $("#navToggle");
  const links = $("#navLinks");

  // Shrink/flip navbar background after scrolling
  const onScroll = () => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  const closeMenu = () => {
    links.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  };

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  // Close after choosing a destination
  $$(".nav-link, .nav-cta", links).forEach((a) => a.addEventListener("click", closeMenu));

  // Close on Escape or when resizing back to desktop
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) closeMenu();
  });

  // Close when tapping outside the menu
  document.addEventListener("click", (e) => {
    if (!links.classList.contains("is-open")) return;
    if (links.contains(e.target) || toggle.contains(e.target)) return;
    closeMenu();
  });
}

/* ==========================================================================
   4. Active navigation highlighting (scroll spy)
   ========================================================================== */
function initScrollSpy() {
  const sections = $$("main section[id]");
  const navLinks = $$(".nav-link");
  if (!sections.length) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        // Choose the entry closest to the top of the viewport
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
  }

  // Fallback / catch-all on scroll
  window.addEventListener(
    "scroll",
    () => {
      if ("IntersectionObserver" in window) return;
      const y = window.scrollY + 140;
      let current = sections[0].id;
      sections.forEach((s) => {
        if (s.offsetTop <= y) current = s.id;
      });
      setActive(current);
    },
    { passive: true }
  );
}

/* ==========================================================================
   5. Typing animation for the hero role
   ========================================================================== */
function initTyping() {
  const el = $("#roleTyped");
  if (!el) return;

  const roles = [
    "Aspiring Full-Stack Developer",
    "B.Tech Information Technology Student",
    "RHCSA Certified Linux Administrator",
    "Problem Solver — 700+ challenges",
  ];

  // Respect reduced motion: show the first role, no animation.
  if (prefersReducedMotion) {
    el.textContent = roles[0];
    return;
  }

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;
  const TYPE_SPEED = 62;
  const DELETE_SPEED = 30;
  const HOLD_TIME = 1700;

  const tick = () => {
    const word = roles[roleIndex];

    if (!deleting) {
      el.textContent = word.slice(0, ++charIndex);
      if (charIndex === word.length) {
        deleting = true;
        setTimeout(tick, HOLD_TIME);
        return;
      }
      setTimeout(tick, TYPE_SPEED);
    } else {
      el.textContent = word.slice(0, --charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, DELETE_SPEED);
    }
  };

  setTimeout(tick, 500);
}

/* ==========================================================================
   6. Scroll reveal
   ========================================================================== */
function initReveal() {
  const items = $$(".reveal");
  if (!items.length) return;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((el, i) => {
    // Slight stagger for grids that share a parent
    el.style.transitionDelay = `${Math.min(i % 6, 5) * 45}ms`;
    observer.observe(el);
  });
}

/* ==========================================================================
   7. Animated counters
   ========================================================================== */
function initCounters() {
  const counters = $$("[data-count]");
  if (!counters.length) return;

  const animate = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = value.toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(decimals) + suffix;
    };
    requestAnimationFrame(step);
  };

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    counters.forEach((el) => {
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      el.textContent = parseFloat(el.dataset.count).toFixed(decimals) + (el.dataset.suffix || "");
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animate(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   8. Project links
   --------------------------------------------------------------------------
   Project cards (and their links) are generated by js/projects.js, so there is
   nothing to wire up here — every card renders real <a> elements that open the
   repository or live demo in a new tab.
   ========================================================================== */

/* Certificate and achievement destinations are intentionally left blank until
   the owner's real files/profile URLs are supplied. No credentials are fabricated. */
function initCredentialLinks() {
  const openCertificate = (card) => {
    const path = card.dataset.certificate;
    fetch(path, { method: "HEAD" }).then((response) => {
      if (response.ok) window.open(path, "_blank", "noopener,noreferrer");
      else alert("This certificate file has not been added yet. Add the PDF to " + path + " to enable its preview.");
    }).catch(() => alert("This certificate file has not been added yet. Add the PDF to " + path + " to enable its preview."));
  };
  $$(".cert-card--clickable").forEach((card) => {
    card.addEventListener("click", () => openCertificate(card));
    card.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openCertificate(card); } });
  });

  const profileUrls = { codechef: "https://www.codechef.com/users/dprasad_143", leetcode: "https://leetcode.com/u/durgaprasad_143/", "hackerrank-problem-solving": "https://www.hackerrank.com/profile/durgaprasadvasa3", "hackerrank-c": "https://www.geeksforgeeks.org/profile/durgaprasadvfeex " };
  $$(".achievement--clickable").forEach((card) => {
    const openProfile = () => {
      const url = profileUrls[card.dataset.profile];
      if (url) window.open(url, "_blank", "noopener,noreferrer");
      else alert("Add your actual profile URL for this achievement in profileUrls inside js/script.js.");
    };
    card.addEventListener("click", openProfile);
    card.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openProfile(); } });
  });
}

function initSnowfall() {
  if (prefersReducedMotion) return;
  const layer = $("#snowLayer");
  if (!layer) return;
  for (let i = 0; i < 42; i += 1) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.style.setProperty("--x", `${Math.random() * 100}%`);
    flake.style.setProperty("--size", `${2 + Math.random() * 4}px`);
    flake.style.setProperty("--opacity", `${0.22 + Math.random() * 0.48}`);
    flake.style.setProperty("--duration", `${10 + Math.random() * 17}s`);
    flake.style.setProperty("--delay", `${-Math.random() * 24}s`);
    flake.style.setProperty("--drift", `${-35 + Math.random() * 70}px`);
    layer.appendChild(flake);
  }
}

/* ==========================================================================
   9. Social links from CONFIG
   ========================================================================== */
function initSocials() {
  $$("[data-social]").forEach((link) => {
    const key = link.dataset.social;
    const url = CONFIG.socials[key];
    if (url) {
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.hidden = false;
    } else {
      link.hidden = true;
    }
  });
}

/* ==========================================================================
   10. Contact form
   ========================================================================== */
function initContactForm() {
  const form = $("#contactForm");
  if (!form) return;

  const status = $("#formStatus");
  const submitBtn = $("#submitBtn");
  const submitLabel = $(".btn-label", submitBtn);

  // ---- Validation helpers ------------------------------------------------
  const validators = {
    name: (v) => {
      if (!v.trim()) return "Please enter your name.";
      if (v.trim().length < 2) return "That looks a little short.";
      return "";
    },
    email: (v) => {
      if (!v.trim()) return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())) return "Enter a valid email address.";
      return "";
    },
    subject: (v) => {
      if (!v.trim()) return "Please add a subject.";
      if (v.trim().length < 3) return "Give the subject a few more characters.";
      return "";
    },
    message: (v) => {
      if (!v.trim()) return "Please write a message.";
      if (v.trim().length < 12) return "A little more detail helps — at least 12 characters.";
      return "";
    },
  };

  const validateField = (input) => {
    const name = input.name;
    if (!validators[name]) return true;
    const message = validators[name](input.value);
    const field = input.closest(".field");
    const errorEl = $(`[data-error-for="${name}"]`, form);

    if (message) {
      field?.classList.add("has-error");
      input.setAttribute("aria-invalid", "true");
      if (errorEl) errorEl.textContent = message;
      return false;
    }
    field?.classList.remove("has-error");
    input.removeAttribute("aria-invalid");
    if (errorEl) errorEl.textContent = "";
    return true;
  };

  const fields = $$("input[name], textarea[name]", form).filter((el) => validators[el.name]);

  // Validate on blur; clear the error as soon as the user fixes it
  fields.forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => {
      if (input.closest(".field")?.classList.contains("has-error")) validateField(input);
    });
  });

  // ---- Status helpers ----------------------------------------------------
  const showStatus = (message, type = "info") => {
    status.textContent = message;
    status.className = `form-status is-visible is-${type}`;
  };
  const clearStatus = () => {
    status.textContent = "";
    status.className = "form-status";
  };

  const setLoading = (loading) => {
    submitBtn.classList.toggle("is-loading", loading);
    submitBtn.disabled = loading;
    if (submitLabel) submitLabel.textContent = loading ? "Sending…" : "Send Message";
  };

  // ---- Submit ------------------------------------------------------------
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearStatus();

    // Honeypot: silently ignore bots
    if (form.company_website?.value) return;

    const results = fields.map(validateField);
    if (results.includes(false)) {
      const firstInvalid = fields.find((f) => f.getAttribute("aria-invalid") === "true");
      firstInvalid?.focus();
      showStatus("Please correct the highlighted fields and try again.", "error");
      return;
    }

    const data = {
      from_name: $("#name").value.trim(),
      from_email: $("#email").value.trim(),
      subject: $("#subject").value.trim(),
      message: $("#message").value.trim(),
    };

    // Case A: EmailJS is configured → send silently in the background.
    if (isEmailJSConfigured() && window.emailjs) {
      setLoading(true);
      try {
        window.emailjs.init({ publicKey: CONFIG.emailjs.publicKey });
        await window.emailjs.send(CONFIG.emailjs.serviceId, CONFIG.emailjs.templateId, data);
        form.reset();
        showStatus("Message sent — thank you! I'll get back to you within a day or two.", "success");
      } catch (error) {
        console.error("EmailJS error:", error);
        showStatus(
          `The message could not be sent automatically. Please email me directly at ${CONFIG.email} — your text is still in the form.`,
          "error"
        );
      } finally {
        setLoading(false);
      }
      return;
    }

    // Case B: not configured yet → open the visitor's mail client pre-filled.
    const body = `Name: ${data.from_name}\nEmail: ${data.from_email}\n\n${data.message}`;
    const mailto = `mailto:${CONFIG.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    showStatus(
      "Opening your email app with the message ready to send. If nothing opens, write to " +
        CONFIG.email +
        " directly.",
      "info"
    );
  });
}

/* ==========================================================================
   11. Back to top + auto year
   ========================================================================== */
function initUtility() {
  const toTop = $("#toTop");
  const year = $("#year");

  if (year) year.textContent = String(new Date().getFullYear());

  if (toTop) {
    const toggle = () => toTop.classList.toggle("is-visible", window.scrollY > 600);
    toggle();
    window.addEventListener("scroll", toggle, { passive: true });
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }
}

/* ==========================================================================
   Boot
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initScrollSpy();
  initTyping();
  initReveal();
  initCounters();
  initCredentialLinks();
  initSnowfall();
  initSocials();
  initContactForm();
  initUtility();
});
