/* SLSA-Korea Main Shared Application Script */

// Initialize app when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  initLanguage();
  initMobileMenu();
  initHeaderScroll();
  initActiveNavLink();
  initBackToTop();
  initContactForm();
});

/* -------------------------------------------------------------
 * 1. Bilingual Language Switcher (EN & KO)
 * ------------------------------------------------------------- */
function initLanguage() {
  const savedLang = localStorage.getItem("slsa-language") || "en";
  setLanguage(savedLang);

  // Setup language selector button listeners
  const langSelectorBtns = document.querySelectorAll(".lang-select-btn");
  langSelectorBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const selectedLang = btn.getAttribute("data-lang");
      if (selectedLang) {
        setLanguage(selectedLang);
      }
    });
  });
}

function setLanguage(lang) {
  if (!translations[lang]) return;

  localStorage.setItem("slsa-language", lang);
  document.documentElement.lang = lang;

  // Update translatable elements
  const i18nElements = document.querySelectorAll("[data-i18n]");
  i18nElements.forEach(elem => {
    const key = elem.getAttribute("data-i18n");
    if (translations[lang][key] !== undefined) {
      // Retain HTML structure if key contains breaks/spans, otherwise textContent
      if (translations[lang][key].includes("<") || translations[lang][key].includes("\n")) {
        elem.innerHTML = translations[lang][key].replace(/\n/g, "<br>");
      } else {
        elem.textContent = translations[lang][key];
      }
    }
  });

  // Update input placeholders
  const placeholderElements = document.querySelectorAll("[data-i18n-placeholder]");
  placeholderElements.forEach(elem => {
    const key = elem.getAttribute("data-i18n-placeholder");
    if (translations[lang][key] !== undefined) {
      elem.placeholder = translations[lang][key];
    }
  });

  // Update active state on language selector UI
  const langBtns = document.querySelectorAll(".lang-select-btn");
  langBtns.forEach(btn => {
    if (btn.getAttribute("data-lang") === lang) {
      btn.classList.add("text-red-900", "font-bold", "underline");
      btn.classList.remove("text-gray-500");
    } else {
      btn.classList.remove("text-red-900", "font-bold", "underline");
      btn.classList.add("text-gray-500");
    }
  });

  // Trigger dynamic component re-renders if loaded
  if (typeof renderCommitteeGrid === "function") renderCommitteeGrid();
  if (typeof initEventsPage === "function") initEventsPage();
  if (typeof renderGalleryGrid === "function" && typeof galleryImages !== "undefined") {
    renderGalleryGrid(galleryImages, lang);
  }
}

/* -------------------------------------------------------------
 * 2. Mobile Navigation Drawer
 * ------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-btn");
  const closeBtn = document.getElementById("mobile-menu-close");
  const drawer = document.getElementById("mobile-menu-drawer");
  const backdrop = document.getElementById("mobile-menu-backdrop");

  if (!toggleBtn || !drawer) return;

  function openMenu() {
    drawer.classList.remove("closed");
    drawer.classList.add("open");
    if (backdrop) backdrop.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    drawer.classList.remove("open");
    drawer.classList.add("closed");
    if (backdrop) backdrop.classList.add("hidden");
    document.body.style.overflow = "";
  }

  toggleBtn.addEventListener("click", openMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeMenu);
  if (backdrop) backdrop.addEventListener("click", closeMenu);

  // Close drawer on link click
  const drawerLinks = drawer.querySelectorAll("a");
  drawerLinks.forEach(link => {
    link.addEventListener("click", closeMenu);
  });
}

/* -------------------------------------------------------------
 * 3. Sticky Header Scroll Shadow
 * ------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector("header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      header.classList.add("is-sticky");
    } else {
      header.classList.remove("is-sticky");
    }
  }, { passive: true });
}

/* -------------------------------------------------------------
 * 4. Active Navigation Link Highlighting
 * ------------------------------------------------------------- */
function initActiveNavLink() {
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPath || (currentPath === "" && href === "index.html")) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

/* -------------------------------------------------------------
 * 5. Back-to-Top Button
 * ------------------------------------------------------------- */
function initBackToTop() {
  const topBtn = document.getElementById("back-to-top");
  if (!topBtn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      topBtn.classList.remove("hidden");
    } else {
      topBtn.classList.add("hidden");
    }
  }, { passive: true });

  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* -------------------------------------------------------------
 * 6. Contact Form Client Validation & Feedback Modal
 * ------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const modal = document.getElementById("contact-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const closeModalBtn = document.getElementById("close-modal-btn");

  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener("click", () => {
      modal.classList.add("hidden");
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("[name='name']").value.trim();
    const email = form.querySelector("[name='email']").value.trim();
    const message = form.querySelector("[name='message']").value.trim();

    const currentLang = localStorage.getItem("slsa-language") || "en";

    // Simple email regex check
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !email || !emailValid || !message) {
      if (modalTitle && modalBody && modal) {
        modalTitle.textContent = translations[currentLang].formErrorTitle;
        modalBody.textContent = translations[currentLang].formErrorBody;
        modal.classList.remove("hidden");
      }
      return;
    }

    // Success simulation
    if (modalTitle && modalBody && modal) {
      modalTitle.textContent = translations[currentLang].formSuccessTitle;
      modalBody.textContent = translations[currentLang].formSuccessBody;
      modal.classList.remove("hidden");
    }

    form.reset();
  });
}
