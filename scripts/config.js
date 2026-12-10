// Configuración centralizada de la invitación.
// Edita estos valores para personalizar fecha, sedes, endpoint RSVP y fotografías.
window.WEDDING_CONFIG = {
  coupleNames: "Brenda & Jorge",
  eventDateISO: "2027-06-19T17:00:00-06:00",
  eventEndDateISO: "2027-06-20T02:00:00-06:00",
  eventLocationSummary: "Ciudad / Sede por confirmar",
  eventDescription:
    "Ceremonia y recepción de la boda de Brenda y Jorge. ¡Gracias por acompañarnos!",
  // Reemplaza con tu endpoint real de Formspree (https://formspree.io/f/TU_ID)
  // o Web3Forms (https://api.web3forms.com/submit) con rsvpAccessKey.
  rsvpEndpoint: "https://formspree.io/f/TU_ID_AQUI",
  rsvpAccessKey: "",

  // Curaduría de 15 fotografías:
  // 1 principal (hero) + 3 secundarias (distribuidas) + 11 en carrusel.
  photos: {
    hero: {
      src: "assets/images/hero.jpg",
      alt: "Brenda y Jorge — Fotografía principal de portada",
      position: "center 30%",
    },
    secondary: [
      {
        id: "photo-story",
        src: "assets/images/destacada-1.jpg",
        alt: "Brenda y Jorge — Nuestra historia",
        caption: "Cada capítulo juntos nos trajo hasta este día.",
      },
      {
        id: "photo-interlude",
        src: "assets/images/destacada-2.jpg",
        alt: "Brenda y Jorge — Sesión fotográfica",
        caption: "El comienzo de nuestro para siempre.",
      },
      {
        id: "photo-rsvp",
        src: "assets/images/destacada-3.jpg",
        alt: "Brenda y Jorge — Te esperamos",
        caption: "Será un honor celebrar contigo.",
      },
    ],
    gallery: [
      { src: "assets/images/galeria-01.jpg", alt: "Brenda y Jorge — Momento 1", caption: "" },
      { src: "assets/images/galeria-02.jpg", alt: "Brenda y Jorge — Momento 2", caption: "" },
      { src: "assets/images/galeria-03.jpg", alt: "Brenda y Jorge — Momento 3", caption: "" },
      { src: "assets/images/galeria-04.jpg", alt: "Brenda y Jorge — Momento 4", caption: "" },
      { src: "assets/images/galeria-05.jpg", alt: "Brenda y Jorge — Momento 5", caption: "" },
      { src: "assets/images/galeria-06.jpg", alt: "Brenda y Jorge — Momento 6", caption: "" },
      { src: "assets/images/galeria-07.jpg", alt: "Brenda y Jorge — Momento 7", caption: "" },
      { src: "assets/images/galeria-08.jpg", alt: "Brenda y Jorge — Momento 8", caption: "" },
      { src: "assets/images/galeria-09.jpg", alt: "Brenda y Jorge — Momento 9", caption: "" },
      { src: "assets/images/galeria-10.jpg", alt: "Brenda y Jorge — Momento 10", caption: "" },
      { src: "assets/images/galeria-11.jpg", alt: "Brenda y Jorge — Momento 11", caption: "" },
      { src: "assets/images/galeria-12.jpg", alt: "Brenda y Jorge — Momento 12", caption: "" },
      { src: "assets/images/galeria-13.jpg", alt: "Brenda y Jorge — Momento 13", caption: "" },
      { src: "assets/images/galeria-14.jpg", alt: "Brenda y Jorge — Momento 14", caption: "" },
    ],
  },
};
