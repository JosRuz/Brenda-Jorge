(function () {
  const cfg = window.WEDDING_CONFIG;
  if (!cfg || !cfg.photos) {
    return;
  }

  function pad(num) {
    return String(num).padStart(2, "0");
  }

  // 1. Fotografía Principal (Portada Hero)
  function initHeroPhoto() {
    const heroSection = document.getElementById("inicio");
    const heroImg = document.getElementById("hero-bg-img");
    const heroCfg = cfg.photos.hero;

    if (!heroSection || !heroImg || !heroCfg) {
      return;
    }

    heroImg.addEventListener("load", function () {
      heroImg.style.display = "block";
      heroSection.classList.add("has-photo");
    });

    heroImg.addEventListener("error", function () {
      heroImg.style.display = "none";
      heroSection.classList.remove("has-photo");
    });

    heroImg.alt = heroCfg.alt || cfg.coupleNames;
    if (heroCfg.position) {
      heroImg.style.objectPosition = heroCfg.position;
    }
    heroImg.src = heroCfg.src;
  }

  // 2. Fotografías Secundarias (3 destacadas distribuidas)
  function initSecondaryPhotos() {
    const list = cfg.photos.secondary || [];
    list.forEach(function (item) {
      const slot = document.getElementById(item.id);
      if (!slot) {
        return;
      }

      const img = slot.querySelector(".photo-slot__img");
      const captionEl = document.querySelector(`[data-caption-for="${item.id}"]`);

      if (captionEl) {
        captionEl.textContent = item.caption || "";
      }

      if (!img) {
        return;
      }

      img.addEventListener("load", function () {
        slot.classList.remove("is-missing");
      });

      img.addEventListener("error", function () {
        slot.classList.add("is-missing");
      });

      img.alt = item.alt || "";
      img.src = item.src;
    });
  }

  // 3. Carrusel y Lightbox (11 fotografías restantes)
  function initGalleryCarousel() {
    const track = document.getElementById("gallery-track");
    const dotsContainer = document.getElementById("gallery-dots");
    const counterEl = document.getElementById("gallery-counter");
    const prevBtn = document.getElementById("gallery-prev");
    const nextBtn = document.getElementById("gallery-next");

    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxMeta = document.getElementById("lightbox-meta");
    const lightboxClose = document.getElementById("lightbox-close");
    const lightboxPrev = document.getElementById("lightbox-prev");
    const lightboxNext = document.getElementById("lightbox-next");

    const photos = cfg.photos.gallery || [];
    if (!track || !photos.length) {
      return;
    }

    let activeIndex = 0;
    let lightboxIndex = 0;
    let lastFocusedEl = null;

    function updateIndicators(index) {
      activeIndex = index;
      if (counterEl) {
        counterEl.textContent = `${pad(index + 1)} / ${pad(photos.length)}`;
      }
      if (dotsContainer) {
        Array.from(dotsContainer.children).forEach(function (dot, i) {
          dot.classList.toggle("is-active", i === index);
          dot.setAttribute("aria-current", i === index ? "true" : "false");
        });
      }
    }

    function scrollToSlide(index) {
      const clamped = (index + photos.length) % photos.length;
      const slide = track.children[clamped];
      if (!slide) {
        return;
      }
      slide.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
      updateIndicators(clamped);
    }

    function renderLightbox(index) {
      const photo = photos[index];
      if (!photo || !lightboxImg || !lightboxMeta) {
        return;
      }
      lightboxIndex = index;
      lightboxImg.src = photo.src;
      lightboxImg.alt = photo.alt || "";
      const label = photo.caption ? `${photo.caption} — ` : "";
      lightboxMeta.textContent = `${label}${pad(index + 1)} / ${pad(photos.length)}`;
    }

    function openLightbox(index) {
      if (!lightbox) {
        return;
      }
      lastFocusedEl = document.activeElement;
      renderLightbox(index);
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      if (lightboxClose) {
        lightboxClose.focus();
      }
    }

    function closeLightbox() {
      if (!lightbox || lightbox.hidden) {
        return;
      }
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }

    // Construir slides y dots
    photos.forEach(function (photo, index) {
      const slide = document.createElement("article");
      slide.className = "carousel__slide";

      const slot = document.createElement("div");
      slot.className = "photo-slot carousel__slide-slot";

      const img = document.createElement("img");
      img.className = "photo-slot__img";
      img.loading = "lazy";
      img.alt = photo.alt || `Fotografía ${index + 5}`;

      const fallback = document.createElement("div");
      fallback.className = "photo-slot__fallback";
      const labelP = document.createElement("p");
      const labelStrong = document.createElement("strong");
      labelStrong.textContent = `Foto ${pad(index + 5)} · Galería`;
      labelP.appendChild(labelStrong);

      const pathP = document.createElement("p");
      const pathCode = document.createElement("code");
      pathCode.textContent = photo.src;
      pathP.appendChild(pathCode);

      fallback.appendChild(labelP);
      fallback.appendChild(pathP);

      img.addEventListener("load", function () {
        slot.classList.remove("is-missing");
      });
      img.addEventListener("error", function () {
        slot.classList.add("is-missing");
      });
      img.src = photo.src;

      slot.appendChild(img);
      slot.appendChild(fallback);
      slide.appendChild(slot);

      const caption = document.createElement("p");
      caption.className = "carousel__slide-caption";
      caption.textContent = photo.caption || "";
      slide.appendChild(caption);

      slide.addEventListener("click", function () {
        if (!slot.classList.contains("is-missing")) {
          openLightbox(index);
        }
      });

      track.appendChild(slide);

      if (dotsContainer) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "carousel__dot";
        dot.setAttribute("aria-label", `Ir a fotografía ${index + 1}`);
        dot.addEventListener("click", function () {
          scrollToSlide(index);
        });
        dotsContainer.appendChild(dot);
      }
    });

    updateIndicators(0);

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        scrollToSlide(activeIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        scrollToSlide(activeIndex + 1);
      });
    }

    // Sincronizar indicador activo al deslizar manualmente
    let scrollTimer = null;
    track.addEventListener("scroll", function () {
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(function () {
        const trackCenter = track.scrollLeft + track.clientWidth / 2;
        let closestIndex = 0;
        let minDistance = Infinity;

        Array.from(track.children).forEach(function (slide, idx) {
          const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
          const dist = Math.abs(trackCenter - slideCenter);
          if (dist < minDistance) {
            minDistance = dist;
            closestIndex = idx;
          }
        });
        updateIndicators(closestIndex);
      }, 80);
    });

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    if (lightboxPrev) {
      lightboxPrev.addEventListener("click", function () {
        renderLightbox((lightboxIndex - 1 + photos.length) % photos.length);
      });
    }

    if (lightboxNext) {
      lightboxNext.addEventListener("click", function () {
        renderLightbox((lightboxIndex + 1) % photos.length);
      });
    }

    if (lightbox) {
      lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
          closeLightbox();
        }
      });
    }

    document.addEventListener("keydown", function (event) {
      if (!lightbox || lightbox.hidden) {
        return;
      }
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        renderLightbox((lightboxIndex - 1 + photos.length) % photos.length);
      } else if (event.key === "ArrowRight") {
        renderLightbox((lightboxIndex + 1) % photos.length);
      }
    });
  }

  initHeroPhoto();
  initSecondaryPhotos();
  initGalleryCarousel();
})();
