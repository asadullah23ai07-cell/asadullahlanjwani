const SKILLS = [
  {
    title: "AI and Machine Learning",
    level: "75%",
    items: ["AI Fundamentals", "ML Fundamentals", "Generative AI", "ANN", "Deep Learning"]
  },
  {
    title: "Programming",
    level: "80%",
    items: ["Python", "C", "Java", "OOP", "Algorithms"]
  },
  {
    title: "Python Development",
    level: "78%",
    items: ["Flask", "File Handling", "Exception Handling", "Database Connectivity"]
  },
  {
    title: "Web Development",
    level: "82%",
    items: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5"]
  },
  {
    title: "Databases",
    level: "75%",
    items: ["MySQL", "SQLite", "SQL", "Database Design"]
  },
  {
    title: "Cybersecurity",
    level: "72%",
    items: ["Cybersecurity Fundamentals", "Networking", "Blue Team Fundamentals"]
  },
  {
    title: "Tools",
    level: "80%",
    items: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Google Colab"]
  }
];

const PROJECTS = [
  {
    title: "RideConnect",
    category: "Full Stack",
    group: "Full Stack",
    desc: "Full Stack Web Application with Passenger, Driver, and Admin roles for connecting passengers and drivers.",
    tags: ["Python", "Flask", "MySQL", "HTML", "CSS", "JavaScript", "Bootstrap 5"]
  },

  {
    title: "Zivo — Climate & Sustainability Project",
    category: "Award-Winning Innovation",
    group: "AI & IoT",
    desc: "Innovation project presented at ICCES'26 (BBS UTECH). Awarded 1st Position in the Innovation Award.",
    tags: ["Innovation", "Sustainability", "ICCES'26", "1st Position"]
  },
  {
    title: "Digital Student ID Card System",
    category: "HCI Semester Project",
    group: "Academic",
    desc: "A Human Computer Interaction (HCI) project developed during the 6th semester of BS Artificial Intelligence at BBSUTSD. The project focuses on designing a user friendly digital student ID card system with digital identity, QR code verification, attendance tracking, library access, and university event entry features.",
    tags: [
      "Human Computer Interaction",
      "6th Semester",
      "UI/UX Design",
      "Figma Prototype",
      "Digital Student ID",
      "QR Code Verification",
      "BBSU-UTECH"
    ]
  },

  {
    title: "Smart Barber and Spa Management System",
    category: "Academic Project",
    group: "Academic",
    desc: "Management system project for handling appointments, customer records, and service operations.",
    tags: ["Management System", "Web", "Database"]
  },
  {
    title: "Academy Learning Management System",
    category: "Academic Project",
    group: "Academic",
    desc: "Academic learning platform for organizing courses, learning materials, and student progress.",
    tags: ["LMS", "Education", "Management"]
  },
  {
    title: "Hostel Management System",
    category: "Academic Project",
    group: "Academic",
    desc: "Academic project for managing hostel records, room allocation, and related administrative operations.",
    tags: ["Administration", "System Design"]
  }
];

const AWARDS = [
  {
    pos: "1st",
    title: "Digital Pakistan Cybersecurity Hackathon 2026",
    org: "Sukkur IBA University"
  },
  {
    pos: "13th",
    title: "Regional Hackathon",
    org: "Among 93 teams, Team Block Cipher X, PC Hotel Karachi"
  },
  {
    pos: "1st",
    title: "Innovation Award",
    org: "Zivo Project, ICCES'26, BBS UTECH"
  },
  {
    pos: "Top",
    title: "HEC Generative AI Training Hackathon",
    org: "Top Performer, Cohort 3"
  }
];

const CERTS = [
  {
    title: "Generative AI Application Developer Certificate",
    org: "HEC, Pak Angels, Aspire Pakistan and iCodeGuru.",
    tag: "Cohort 3"
  },
  {
    title: "Advanced Cybersecurity Hands On Workshop",
    org: "5th Digital Pakistan Cybersecurity Hackathon (DPCH) 2026.",
    tag: "2026"
  },
  {
    title: "Six Week ISPR Internship",
    org: "Completed a six-week internship.",
    tag: "Internship"
  },
  {
    title: "Basic ICT Skills Certificate",
    org: "Sukkur IBA University.",
    tag: "Certificate"
  },
  {
    title: "Conference Volunteer",
    org: "4th International Multidisciplinary Conference on Emerging Trends in Emerging Technology 2026.",
    tag: "Volunteer"
  }
];

const INTERESTS = [
  "Artificial Intelligence",
  "Machine Learning",
  "Generative AI",
  "Large Language Models",
  "Python Development",
  "Full Stack Web Development",
  "Computer Vision",
  "Cybersecurity",
  "Blue Team Operations",
  "Cloud Security"
];

// Render Technical Skills Accordion
const skillsList = document.getElementById("skills-list");
skillsList.innerHTML = SKILLS.map((s, i) => `
  <li class="skill-row${i === 0 ? " is-open" : ""}">
    <button class="skill-head" type="button" aria-expanded="${i === 0}">
      <span class="skill-num">${String(i + 1).padStart(2, "0")}</span>
      <span class="skill-title">${s.title}</span>
      <span class="skill-plus" aria-hidden="true"></span>
    </button>
    <div class="skill-body">
      <div class="skill-body-inner">
        <div class="skill-body-content">
          <div class="skill-tags">${s.items.map((t) => `<span>${t}</span>`).join("")}</div>
          <div class="skill-meter" style="--level: ${s.level};">
            <div class="skill-meter-track"><div class="skill-meter-fill"></div></div>
            <span class="mono">${s.level}</span>
          </div>
        </div>
      </div>
    </div>
  </li>
`).join("");

skillsList.addEventListener("click", (e) => {
  const btn = e.target.closest(".skill-head");
  if (!btn) return;
  const row = btn.parentElement;
  const isOpen = row.classList.toggle("is-open");
  btn.setAttribute("aria-expanded", String(isOpen));
});

// Render Featured Projects with Filter Tabs + subtle 3D tilt + cursor glow
const projectFiltersEl = document.getElementById("project-filters");
const projectsGrid = document.getElementById("projects-grid");
const FILTER_GROUPS = ["All", ...new Set(PROJECTS.map((p) => p.group))];

function attachProjectInteractions() {
  projectsGrid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      const rx = ((y / r.height) - 0.5) * -4;
      const ry = ((x / r.width) - 0.5) * 4;
      card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

function renderProjects(group = "All", animateIn = false) {
  const list = group === "All" ? PROJECTS : PROJECTS.filter((p) => p.group === group);
  projectsGrid.innerHTML = list.map((p, i) => `
    <article class="project-card rv${animateIn ? " in" : ""}">
      <div>
        <div class="project-top">
          <span class="project-num">${String(i + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}</span>
          <span class="project-cat">${p.category}</span>
        </div>
        <h3 style="margin-top: 20px;">${p.title}</h3>
        <p>${p.desc}</p>
      </div>
      <div class="project-tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
    </article>
  `).join("");
  attachProjectInteractions();
}

projectFiltersEl.innerHTML = FILTER_GROUPS.map((g, i) => `
  <button class="filter-btn${i === 0 ? " is-active" : ""}" type="button" role="tab" aria-selected="${i === 0}" data-group="${g}">${g}</button>
`).join("");

projectFiltersEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  const group = btn.dataset.group;
  projectFiltersEl.querySelectorAll(".filter-btn").forEach((b) => {
    const active = b === btn;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-selected", String(active));
  });
  renderProjects(group, true);
});

renderProjects("All", false);

// Render Awards
document.getElementById("awards-grid").innerHTML = AWARDS.map((a) => `
  <article class="award-card">
    <span class="award-pos">${a.pos}</span>
    <div>
      <h3>${a.title}</h3>
      <p>${a.org}</p>
    </div>
  </article>
`).join("");

// Render Certifications
document.getElementById("cert-list").innerHTML = CERTS.map((c, i) => `
  <article class="cert-item">
    <span class="cert-num">${String(i + 1).padStart(2, "0")}</span>
    <div>
      <h3>${c.title}</h3>
      <p>${c.org}</p>
    </div>
    <span class="cert-tag">${c.tag}</span>
  </article>
`).join("");

// Render Professional Interests
document.getElementById("interests-wrap").innerHTML = INTERESTS.map((item) => `
  <span class="interest-pill">${item}</span>
`).join("");

// Split About Me text into scroll-lit words with italic serif accents
const introEl = document.getElementById("intro-text");
introEl.innerHTML = introEl.textContent
  .split(" ")
  .map((w) => {
    const isSerif = /^(Artificial|Intelligence,?|Python|Machine|Generative|Cybersecurity|hackathons,?|practical)$/.test(w);
    return `<span class="w${isSerif ? " serif" : ""}">${w}</span>`;
  })
  .join(" ");
const introWords = [...introEl.querySelectorAll(".w")];

// Mobile Menu
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobile-menu");
hamburger.addEventListener("click", () => {
  const open = !mobileMenu.classList.contains("open");
  mobileMenu.classList.toggle("open", open);
  hamburger.classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", String(open));
  mobileMenu.setAttribute("aria-hidden", String(!open));
});
mobileMenu.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    mobileMenu.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-hidden", "true");
  }
});

// Smooth Anchor Navigation
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const hash = a.getAttribute("href");
  if (!hash || hash === "#") return;
  const target = hash === "#home" ? document.body : document.querySelector(hash);
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
});

// Reveal Observer
const rvObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        rvObs.unobserve(en.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
document.querySelectorAll(".rv").forEach((el) => rvObs.observe(el));

// Smooth 95-Frame Scroll Animation (New folder/, skips missing ezgif-frame-037.jpg)
(() => {
  const FRAME_DIR = "New%20folder";
  const LERP = 0.08;

  const FRAME_FILES = [];
  for (let n = 1; n <= 96; n++) {
    if (n === 37) continue;
    FRAME_FILES.push(`${FRAME_DIR}/ezgif-frame-${String(n).padStart(3, "0")}.jpg`);
  }
  const FRAME_COUNT = FRAME_FILES.length;

  const canvas = document.getElementById("frame-canvas");
  const ctx = canvas.getContext("2d", { alpha: false });
  const heroScroll = document.getElementById("hero-scroll");
  const heroContent = document.getElementById("hero-content");
  const progressBar = document.getElementById("scroll-progress-bar");
  const navbar = document.getElementById("navbar");
  const pageProgress = document.getElementById("page-progress");
  const toTopBtn = document.getElementById("to-top");
  const navLinks = [...document.querySelectorAll(".navbar__menu a")];
  const spySections = navLinks
    .map((a) => {
      const id = a.getAttribute("href");
      const el = id && id.startsWith("#") ? document.querySelector(id) : null;
      return el ? { a, el, id } : null;
    })
    .filter(Boolean);

  const frames = new Array(FRAME_COUNT);
  const bitmaps = new Array(FRAME_COUNT);

  let viewW = 0;
  let viewH = 0;
  let currentProgress = 0;
  let targetProgress = 0;
  let lastDrawnIndex = -1;
  let lastTime = 0;
  let rafId = null;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    canvas.width = Math.round(viewW * dpr);
    canvas.height = Math.round(viewH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    if (lastDrawnIndex >= 0) drawFrame(lastDrawnIndex, true);
    updateTargets();
  }

  function getDrawable(index) {
    if (bitmaps[index]) return bitmaps[index];
    const img = frames[index];
    return img && img.complete && img.naturalWidth > 0 ? img : null;
  }

  function getClosestFrame(index) {
    const exact = getDrawable(index);
    if (exact) return exact;
    for (let offset = 1; offset < FRAME_COUNT; offset++) {
      const prev = getDrawable(index - offset);
      if (prev) return prev;
      const next = getDrawable(index + offset);
      if (next) return next;
    }
    return null;
  }

  function drawFrame(index, force = false) {
    if (!force && index === lastDrawnIndex) return;
    const src = getClosestFrame(index);
    if (!src) return;

    const sw = src.width || src.naturalWidth;
    const sh = src.height || src.naturalHeight;
    const sr = sw / sh;
    const vr = viewW / viewH;

    let dw, dh, ox, oy;
    if (vr > sr) {
      dw = viewW;
      dh = viewW / sr;
      ox = 0;
      oy = (viewH - dh) / 2;
    } else {
      dh = viewH;
      dw = viewH * sr;
      ox = (viewW - dw) / 2;
      oy = 0;
    }

    ctx.drawImage(src, ox, oy, dw, dh);
    lastDrawnIndex = index;
  }

  function updateTargets() {
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 40);

    // Top reading progress bar
    const docMax = Math.max(document.documentElement.scrollHeight - viewH, 1);
    const docPct = Math.min(Math.max(y / docMax, 0), 1) * 100;
    if (pageProgress) pageProgress.style.width = `${docPct.toFixed(2)}%`;

    // Back-to-top button visibility
    if (toTopBtn) toTopBtn.classList.toggle("is-visible", y > viewH * 0.85);

    // Active navbar scroll-spy
    const probe = y + viewH * 0.35;
    let activeId = "#home";
    for (const s of spySections) {
      if (s.el.offsetTop <= probe) activeId = s.id;
    }
    for (const s of spySections) {
      s.a.classList.toggle("is-active", s.id === activeId);
    }

    const heroMax = Math.max(heroScroll.offsetHeight - viewH, 1);
    targetProgress = Math.min(Math.max((y - heroScroll.offsetTop) / heroMax, 0), 1);
    progressBar.style.height = `${(targetProgress * 100).toFixed(1)}%`;
    heroContent.style.opacity = Math.max(0, 1 - targetProgress * 1.45).toFixed(3);

    // Scroll-lit words in About Me
    const rect = introEl.getBoundingClientRect();
    const start = viewH * 0.88;
    const end = viewH * 0.25;
    const wp = Math.min(Math.max((start - rect.top) / Math.max(start - end + rect.height * 0.4, 1), 0), 1);
    const lit = Math.round(wp * introWords.length);
    introWords.forEach((w, i) => w.classList.toggle("on", i < lit));
  }

  function tick(now) {
    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
    lastTime = now;

    const factor = 1 - Math.pow(1 - LERP, dt * 60);
    const delta = targetProgress - currentProgress;
    currentProgress = Math.abs(delta) > 0.00005 ? currentProgress + delta * factor : targetProgress;

    drawFrame(Math.round(currentProgress * (FRAME_COUNT - 1)));

    if (Math.abs(targetProgress - currentProgress) > 0.00005) {
      rafId = requestAnimationFrame(tick);
    } else {
      lastTime = 0;
      rafId = null;
    }
  }

  function startLoop() {
    if (rafId === null) {
      lastTime = 0;
      rafId = requestAnimationFrame(tick);
    }
  }

  function preloadFrames() {
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (typeof createImageBitmap === "function") {
          createImageBitmap(img)
            .then((bmp) => {
              bitmaps[i] = bmp;
              if (i === Math.round(currentProgress * (FRAME_COUNT - 1))) {
                drawFrame(i, true);
              }
            })
            .catch(() => { });
        }
        if (i === 0 && lastDrawnIndex === -1) {
          drawFrame(0, true);
        } else if (i === Math.round(currentProgress * (FRAME_COUNT - 1))) {
          drawFrame(i, true);
        }
      };
      img.src = FRAME_FILES[i];
      frames[i] = img;
    }
  }

  window.addEventListener("resize", resizeCanvas, { passive: true });
  window.addEventListener("scroll", () => {
    updateTargets();
    startLoop();
  }, { passive: true });

  resizeCanvas();
  currentProgress = targetProgress;
  preloadFrames();

  if (toTopBtn) {
    toTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();

// Toast & One-Click Copy Email
(() => {
  const toastEl = document.getElementById("toast");
  const copyBtn = document.getElementById("copy-email-btn");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2600);
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = "asadullahlanjwani1@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = email;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      copyBtn.textContent = "Copied!";
      copyBtn.classList.add("is-copied");
      showToast("Email copied to clipboard");
      setTimeout(() => {
        copyBtn.textContent = "Copy";
        copyBtn.classList.remove("is-copied");
      }, 2000);
    });
  }
})();
