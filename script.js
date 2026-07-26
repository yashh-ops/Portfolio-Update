// ===========================================================
// Yashhops Portfolio — Behavior
// Mobile nav toggle, scroll-reveal animations, and the
// floating contact bubble (FAB) with its popup menu.
// ===========================================================

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const iconOpen = document.getElementById("menuIconOpen");
  const iconClose = document.getElementById("menuIconClose");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const isOpen = !mobileMenu.classList.contains("hidden");
      mobileMenu.classList.toggle("hidden");
      iconOpen.classList.toggle("hidden");
      iconClose.classList.toggle("hidden");
      menuBtn.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        iconOpen.classList.remove("hidden");
        iconClose.classList.add("hidden");
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    // Fallback: just show everything
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Floating contact bubble ---------- */
  const fabWrap = document.getElementById("fabWrap");
  const fabBtn = document.getElementById("fabBtn");

  if (fabWrap && fabBtn) {
    const closeFab = () => {
      fabWrap.classList.remove("is-open");
      fabBtn.classList.remove("is-open");
      fabBtn.setAttribute("aria-expanded", "false");
    };

    const toggleFab = (e) => {
      e.stopPropagation();
      const isOpen = fabWrap.classList.toggle("is-open");
      fabBtn.classList.toggle("is-open", isOpen);
      fabBtn.setAttribute("aria-expanded", String(isOpen));
    };

    fabBtn.addEventListener("click", toggleFab);

    // Close when tapping outside the bubble
    document.addEventListener("click", (e) => {
      if (!fabWrap.contains(e.target)) closeFab();
    });

    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeFab();
    });

    // Close after choosing a contact option
    fabWrap.querySelectorAll(".fab-item").forEach((item) => {
      item.addEventListener("click", () => closeFab());
    });
  }
});
