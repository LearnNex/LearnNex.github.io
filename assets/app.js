(() => {
  const CLASS_DATA = {
    "1-5": {
      title: "Primary Foundation (Classes 1–5)",
      subtitle: "Build strong reading, writing, and numeracy basics with NCERT books & video lessons.",
      subjects: [
        { emoji: "📐", name: "Mathematics" },
        { emoji: "📖", name: "English" },
        { emoji: "🔬", name: "Science" },
        { emoji: "🌍", name: "Social Science" },
        { emoji: "🪔", name: "Hindi" }
      ]
    },
    "6-8": {
      title: "Middle School (Classes 6–8)",
      subtitle: "NCERT textbooks paired with RD Sharma, RS Aggarwal & Lakhmir Singh (Class 8).",
      subjects: [
        { emoji: "📐", name: "Mathematics" },
        { emoji: "⚗️", name: "Science" },
        { emoji: "🪔", name: "Hindi" },
        { emoji: "📖", name: "English" },
        { emoji: "🌍", name: "Social Science" },
        { emoji: "📜", name: "Sanskrit" }
      ]
    },
    "9-10": {
      title: "Secondary & Class 10 Boards (Classes 9–10)",
      subtitle: "Includes 2025 Board Papers, Sample Papers, RD Sharma, RS Aggarwal & Lakhmir Singh.",
      subjects: [
        { emoji: "📐", name: "Mathematics" },
        { emoji: "🧬", name: "Science" },
        { emoji: "🌍", name: "Social Science" },
        { emoji: "📖", name: "English" },
        { emoji: "🪔", name: "Hindi" }
      ]
    },
    "11-12": {
      title: "Senior Secondary, JEE & NEET (Classes 11–12)",
      subtitle: "Science, Commerce & Humanities books, HC Verma, RD Sharma & 2025 Board Papers.",
      subjects: [
        { emoji: "📐", name: "Mathematics" },
        { emoji: "⚛️", name: "Physics" },
        { emoji: "🧪", name: "Chemistry" },
        { emoji: "🧬", name: "Biology" },
        { emoji: "📊", name: "Economics" },
        { emoji: "📒", name: "Accountancy" },
        { emoji: "🏛️", name: "Political Science" },
        { emoji: "👥", name: "Sociology" },
        { emoji: "📖", name: "English" }
      ]
    }
  };

  const SCREENSHOTS = [
    { src: "assets/screenshots/ss-4.webp", caption: "All NCERT Books & Solutions in One Place — Home & Quick Continue" },
    { src: "assets/screenshots/ss-1.webp", caption: "NCERT Books for Class 1 to 12 — Instant Offline Access" },
    { src: "assets/screenshots/ss-2.webp", caption: "Popular Reference Books — RD Sharma, RS Aggarwal & Lakhmir Singh" },
    { src: "assets/screenshots/ss-3.webp", caption: "10+ Years Board Papers With Step-by-Step Solutions" },
    { src: "assets/screenshots/ss-5.webp", caption: "English & Hindi Medium — All Subjects Included" },
    { src: "assets/screenshots/ss-6.webp", caption: "Chapter-Wise Video Lectures for Classes 1 to 12" },
    { src: "assets/screenshots/ss-7.webp", caption: "Read Anywhere, Anytime — Offline & AMOLED Pure Dark Mode" },
    { src: "assets/screenshots/ss-8.webp", caption: "Crisp PDF Reader — Seamless Dual-Medium Switching" }
  ];

  // Site-wide theme toggle
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("learnnex-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("learnnex-theme", next);
  });

  // Mobile menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  menuToggle?.addEventListener("click", () => {
    const isOpen = !mobileMenu.hidden;
    mobileMenu.hidden = isOpen;
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
  });

  mobileMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.hidden = true;
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Hero Promotional Screenshot Carousel
  let heroIndex = 0;
  const heroImg = document.getElementById("heroShowcaseImg");
  const heroCounter = document.getElementById("heroCounter");
  const heroPrevBtn = document.getElementById("heroPrevBtn");
  const heroNextBtn = document.getElementById("heroNextBtn");

  function updateHeroShowcase(index) {
    heroIndex = (index + SCREENSHOTS.length) % SCREENSHOTS.length;
    const item = SCREENSHOTS[heroIndex];
    if (heroImg) {
      heroImg.src = item.src;
      heroImg.alt = item.caption;
    }
    if (heroCounter) {
      heroCounter.textContent = `${heroIndex + 1} / ${SCREENSHOTS.length}`;
    }
  }

  heroPrevBtn?.addEventListener("click", () => updateHeroShowcase(heroIndex - 1));
  heroNextBtn?.addEventListener("click", () => updateHeroShowcase(heroIndex + 1));

  // Lightbox for Screenshot Gallery
  let lightboxIndex = 0;
  const lightbox = document.getElementById("ssLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  function openLightbox(index) {
    lightboxIndex = (index + SCREENSHOTS.length) % SCREENSHOTS.length;
    const item = SCREENSHOTS[lightboxIndex];
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.caption;
    }
    if (lightboxCaption) lightboxCaption.textContent = item.caption;
    if (lightbox) lightbox.hidden = false;
  }

  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
  }

  document.querySelectorAll("[data-ss-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-ss-index") || 0);
      openLightbox(idx);
    });
  });

  heroImg?.addEventListener("click", () => openLightbox(heroIndex));
  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => openLightbox(lightboxIndex - 1));
  lightboxNext?.addEventListener("click", () => openLightbox(lightboxIndex + 1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(lightboxIndex - 1);
    if (e.key === "ArrowRight") openLightbox(lightboxIndex + 1);
  });

  // Class & Subject Explorer
  const classTabs = document.querySelectorAll(".class-tab");
  const classPanel = document.getElementById("classPanel");

  function renderClassGroup(key) {
    const data = CLASS_DATA[key];
    if (!data || !classPanel) return;

    const chips = data.subjects
      .map(
        (s) =>
          `<div class="subject-chip"><span class="emoji" aria-hidden="true">${s.emoji}</span><span>${s.name}</span></div>`
      )
      .join("");

    classPanel.innerHTML = `
      <div class="class-panel-head">
        <div>
          <h3>${data.title}</h3>
          <p style="margin:0">${data.subtitle}</p>
        </div>
        <a
          href="https://play.google.com/store/apps/details?id=com.discom.allncert"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary btn-sm"
        >
          Open in App
        </a>
      </div>
      <div class="subject-grid">${chips}</div>
    `;
  }

  classTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-class");
      if (!key) return;
      classTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderClassGroup(key);
    });
  });

  renderClassGroup("1-5");
})();
