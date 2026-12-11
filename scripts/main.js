(function () {
  // 1. Animaciones al hacer scroll
  const revealElements = document.querySelectorAll(".reveal");
  if (revealElements.length) {
    if (!("IntersectionObserver" in window)) {
      revealElements.forEach(function (el) {
        el.classList.add("is-visible");
      });
    } else {
      const observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );

      revealElements.forEach(function (el) {
        observer.observe(el);
      });
    }
  }

  // 2. Parallax del Hero y barra de navegación al desplazarse
  const heroParallax = document.querySelector(".hero-parallax");
  const siteNav = document.querySelector(".site-nav");
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let ticking = false;

  function updateScrollEffects() {
    ticking = false;
    const viewportHeight = Math.max(window.innerHeight, 1);
    const scrollY = window.scrollY || window.pageYOffset || 0;

    if (siteNav) {
      siteNav.classList.toggle("is-visible", scrollY > viewportHeight * 0.55);
    }

    if (heroParallax) {
      const progress = Math.min(Math.max(scrollY / viewportHeight, 0), 1);
      const arrowOpacity = Math.max(0, 1 - progress * 4);
      const heroDim = progress * 0.34;

      heroParallax.style.setProperty("--arrow-opacity", arrowOpacity.toFixed(3));
      heroParallax.style.setProperty("--hero-dim", heroDim.toFixed(3));

      if (!prefersReducedMotion) {
        const scale = 1 + progress * 0.06;
        const shift = -progress * 28;
        heroParallax.style.setProperty("--hero-scale", scale.toFixed(4));
        heroParallax.style.setProperty("--hero-shift", `${shift.toFixed(2)}px`);
      }
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollEffects);
    }
  }

  updateScrollEffects();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
})();
