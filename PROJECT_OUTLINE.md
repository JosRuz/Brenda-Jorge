# Brenda & Jorge — Plan del Proyecto (Invitación Web Estática)

Sitio web estático *mobile-first* centrado en la fotografía de **Brenda & Jorge**, diseñado con estética **Editorial Clásica**, carga rápida (`loading="lazy"` en galería), fácil de compartir por WhatsApp/QR y compatible con hosting gratuito.

---

## 1. Decisiones Definidas

- **Stack técnico:** HTML5 + CSS3 + Vanilla JS (sin paso de compilación / zero-build).
- **Idioma:** Español.
- **Estilo visual:** Editorial Clásico (marfil, verde salvia, acentos dorados suaves y tipografía serif elegante).
- **Confirmación (RSVP):** Formulario integrado compatible con **Formspree / Web3Forms**, con soporte de `?invitados=N` en la URL.
- **Curaduría Fotográfica (15 fotografías seleccionadas):**
  - **1 Fotografía Principal (Portada Hero):** Protagonista a pantalla completa con velo editorial suave para mantener legibilidad.
  - **3 Fotografías Secundarias (Destacadas):** Distribuidas estratégicamente como respiros visuales a lo largo de la invitación (Nuestra Historia, Interludio Editorial entre secciones y Retrato de cierre antes del RSVP).
  - **11 Fotografías en Carrusel + Lightbox:** Galería editorial horizontal con vista previa de la siguiente foto, navegación táctil/teclado y visor a pantalla completa.

---

## 2. Secciones del Sitio

1. **Portada / Hero (`Foto 01`)** — Fotografía principal a sangre completa, nombres, fecha, ciudad y botones principales.
2. **Cuenta Regresiva** — Días, horas, minutos y segundos hacia la ceremonia.
3. **Nuestra Historia (`Foto 02`)** — Dedicatoria acompañada de la primera fotografía secundaria en marco editorial.
4. **Cuándo y Dónde** — Tarjetas para Ceremonia y Recepción con Google Maps y `.ics`.
5. **Interludio Editorial (`Foto 03`)** — Segunda fotografía secundaria en formato panorámico con frase breve.
6. **Itinerario del Día** — Línea de tiempo con los momentos clave.
7. **Galería de Momentos (`Fotos 05–15`)** — Carrusel editorial de 11 fotografías con visor Lightbox.
8. **Código de Vestimenta** — Etiqueta y paleta sugerida.
9. **Mesa de Regalos** — Tienda departamental y lluvia de sobres.
10. **Confirmación de Asistencia (`Foto 04` + Formulario RSVP)** — Tercera fotografía secundaria junto al llamado final para confirmar asistencia.

---

## 3. Estructura de Archivos

```text
Brenda&Jorge/
├── PROJECT_OUTLINE.md      # Plan y arquitectura del proyecto
├── index.html              # Invitación principal en español
├── assets/
│   ├── images/             # Colocar aquí las 15 fotografías (.jpg / .webp) + og-cover.jpg
│   └── icons/              # Íconos SVG personalizados
├── styles/
│   ├── tokens.css          # Variables de color, tipografía y espaciado
│   └── main.css            # Estilos editoriales, carrusel, lightbox y diseño responsivo
└── scripts/
    ├── config.js           # Datos editables y listado de las 15 fotografías
    ├── countdown.js        # Lógica de la cuenta regresiva
    ├── calendar.js         # Generador de evento .ics para calendario
    ├── gallery.js          # Carrusel editorial y visor Lightbox
    ├── rsvp.js             # Validación y envío asíncrono del formulario RSVP
    └── main.js             # Animaciones al hacer scroll y utilidades de UI
```

---

## 4. Cómo Cargar tus 15 Fotografías

1. Exporta tus 15 fotos favoritas optimizadas para web (idealmente `.webp` o `.jpg`, ~1600px de ancho máximo para portada/panorámicas y ~1200px para galería).
2. Guárdalas dentro de `assets/images/` (por ejemplo: `hero.jpg`, `destacada-1.jpg`, `destacada-2.jpg`, `destacada-3.jpg` y `galeria-01.jpg` hasta `galeria-11.jpg`).
3. Ajusta los nombres de archivo, textos alternativos (`alt`) y pies de foto opcionales en `scripts/config.js`.
4. Mientras las imágenes reales no existan en la carpeta, cada espacio mostrará un marco editorial elegante indicando el número de foto correspondiente.
