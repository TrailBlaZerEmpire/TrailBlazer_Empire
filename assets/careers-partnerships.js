(() => {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progress = document.querySelector(".scroll-progress");
  const sectionLinks = [...document.querySelectorAll(".section-link")];
  const sections = sectionLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  // IntersectionObserver reveal matching existing site behavior
  if (!reducedMotion && "IntersectionObserver" in window) {
    root.classList.add("motion-ready");
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
  }

  // Progression framework interactive selector (accessible via keyboard and click)
  const levelCards = [...document.querySelectorAll(".level-card")];
  const detailBadge = document.querySelector("#level-detail-badge");
  const detailTitle = document.querySelector("#level-detail-title");
  const detailFocus = document.querySelector("#level-detail-focus");

  levelCards.forEach((card) => {
    card.addEventListener("click", () => {
      levelCards.forEach((item) => item.setAttribute("aria-pressed", String(item === card)));
      if (detailBadge) detailBadge.textContent = card.dataset.level || "";
      if (detailTitle) detailTitle.textContent = card.dataset.title || "";
      if (detailFocus) detailFocus.textContent = card.dataset.focus || "";
    });
  });

  // Single-open FAQ accordion behavior matching AboutUs.html
  const faqItems = [...document.querySelectorAll(".faq-item")];
  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      faqItems.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });

  // Scroll progress bar & active jump-nav state
  const updateScrollState = () => {
    if (progress) {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = available > 0 ? Math.min(1, Math.max(0, window.scrollY / available)) : 0;
      progress.style.width = `${ratio * 100}%`;
    }

    if (sections.length > 0) {
      const marker = window.innerHeight * 0.34;
      let active = sections[0];
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= marker) {
          active = section;
        }
      });
      sectionLinks.forEach((link) => {
        const selected = link.getAttribute("href") === `#${active.id}`;
        link.classList.toggle("is-active", selected);
        if (selected) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }
  };

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateScrollState();
        ticking = false;
      });
    },
    { passive: true }
  );

  updateScrollState();
})();
