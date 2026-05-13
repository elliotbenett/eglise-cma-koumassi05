(() => {
  const header = document.querySelector("[data-header]");
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navMenu = document.querySelector("[data-nav-menu]");
  const year = document.getElementById("year");

  const modal = document.querySelector("[data-modal]");
  const modalImg = document.querySelector("[data-modal-img]");
  const modalCaption = document.querySelector("[data-modal-caption]");
  const modalText = document.querySelector("[data-modal-text]");

  if (year) year.textContent = String(new Date().getFullYear());

  // Navbar style on scroll
  const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  // Mobile menu toggle
  const closeMenu = () => {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute("aria-expanded", "false");
    navMenu.classList.remove("is-open");
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const next = navToggle.getAttribute("aria-expanded") !== "true";
      navToggle.setAttribute("aria-expanded", String(next));
      navMenu.classList.toggle("is-open", next);
    });

    // Close menu on link click
    navMenu.addEventListener("click", (e) => {
      const a = e.target instanceof Element ? e.target.closest("a") : null;
      if (a) closeMenu();
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!(e.target instanceof Element)) return;
      const clickedInside = navMenu.contains(e.target) || navToggle.contains(e.target);
      if (!clickedInside) closeMenu();
    });

    // Close menu on escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  // Reveal on scroll
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Light parallax for hero background
  const heroBg = document.querySelector(".hero-bg");
  const applyParallax = () => {
    if (!heroBg) return;
    const y = Math.min(window.scrollY, 500);
    heroBg.style.transform = `translate3d(0, ${y * 0.08}px, 0)`;
  };
  applyParallax();
  window.addEventListener("scroll", applyParallax, { passive: true });

  // Modal helpers
  const openModal = (src, caption, text = "") => {
    if (!modal || !modalImg || !modalCaption || !modalText) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");

    if (text) {
      modalImg.removeAttribute("src");
      modalImg.alt = "";
      modalImg.style.display = "none";
      modalText.innerHTML = text;
    } else {
      if (src) {
        modalImg.src = src;
        modalImg.alt = caption || "Image";
        modalImg.style.display = "block";
      } else {
        modalImg.removeAttribute("src");
        modalImg.alt = "";
        modalImg.style.display = "none";
      }
      modalText.textContent = "";
    }

    modalCaption.textContent = caption || "";
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    if (!modal || !modalImg || !modalCaption || !modalText) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    modalImg.removeAttribute("src");
    modalImg.alt = "";
    modalImg.style.display = "block";
    modalCaption.textContent = "";
    modalText.textContent = "";
    document.body.style.overflow = "";
  };

  // Gallery interaction
  document.addEventListener("click", (e) => {
    if (!(e.target instanceof Element)) return;

    const item = e.target.closest("[data-full]");
    if (item) {
      const src = item.getAttribute("data-full") || "";
      const title = item.querySelector(".gallery-title")?.textContent?.trim() || "Galerie";
      openModal(src, title);
      return;
    }

    const close = e.target.closest("[data-modal-close]");
    if (close) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Read more (simple modal reuse)
  document.addEventListener("click", (e) => {
    if (!(e.target instanceof Element)) return;
    const btn = e.target.closest("[data-readmore]");
    if (!btn) return;
    const title = btn.getAttribute("data-title") || "Actualité";
    const contentText = btn.getAttribute("data-content") || "";
    if (contentText) {
      const contentHtml = contentText
        .split("|")
        .map((line, index) => {
          if (index === 0) {
            return `<p class="modal-note-title">${line}</p>`;
          }
          return `<p>${line}</p>`;
        })
        .join("");
      openModal("", title, contentHtml);
      return;
    }
    const contentSvg = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1600' height='900'%3E%3Cdefs%3E%3CradialGradient id='g' cx='30%25' cy='30%25'%3E%3Cstop offset='0%25' stop-color='%2331c48d'/%3E%3Cstop offset='60%25' stop-color='%230f3d2e'/%3E%3Cstop offset='100%25' stop-color='%23091511'/%3E%3C/radialGradient%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23g)'/%3E%3Ctext x='70' y='140' fill='%23ffffff' font-family='Poppins,Arial' font-size='64' font-weight='700'%3E${encodeURIComponent(
      title
    )}%3C/text%3E%3Ctext x='70' y='220' fill='%23d7fff0' font-family='Poppins,Arial' font-size='28'%3EActualit%C3%A9%20%E2%80%94%20Eglise%20CMA%20de%20Koumassi%2005%3C/text%3E%3C/svg%3E`;
    openModal(contentSvg, title);
  });
})();

