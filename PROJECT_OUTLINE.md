# Brenda & Jorge — Plan del Proyecto (Invitación Web Estática)

Sitio web estático *mobile-first* para la invitación de boda de **Brenda & Jorge**, diseñado con estética **Editorial Clásica**, carga rápida, fácil de compartir por WhatsApp/QR y compatible con hosting gratuito.

---

## 1. Decisiones Definidas

- **Stack técnico:** HTML5 + CSS3 + Vanilla JS (sin paso de compilación / zero-build).
- **Idioma:** Español.
- **Estilo visual:** Editorial Clásico (marfil, verde salvia, acentos dorados suaves y tipografía serif elegante).
- **Confirmación (RSVP):** Formulario integrado compatible con **Formspree / Web3Forms** (envío directo por correo o panel sin servidor propio), con soporte opcional de parámetro `?invitados=2` en la URL para limitar lugares asignados.

---

## 2. Secciones del Sitio

1. **Portada / Hero**
   - Nombres (`Brenda & Jorge`), fecha, ciudad y frase de bienvenida.
   - Animación sutil de entrada y botón para ir directo a los detalles o confirmar asistencia.
2. **Cuenta Regresiva**
   - Contador en tiempo real (días, horas, minutos y segundos) hacia la fecha de la ceremonia.
3. **Nuestra Historia / Mensaje de Bienvenida**
   - Breve dedicatoria para los invitados y espacio para fotografía principal.
4. **Cuándo y Dónde (Ceremonia y Recepción)**
   - Tarjetas separadas para Ceremonia y Recepción con horarios, dirección, botones directos a **Google Maps** y botón de **Agregar al Calendario (.ics)**.
5. **Itinerario del Día**
   - Línea de tiempo con los momentos clave (Ceremonia, Cóctel, Banquete, Baile).
6. **Código de Vestimenta**
   - Indicaciones de etiqueta (ej. Formal) y paleta sugerida / notas útiles.
7. **Mesa de Regalos**
   - Espacio modular para enlaces a tiendas departamentales o datos de transferencia / lluvia de sobres.
8. **Confirmación de Asistencia (RSVP)**
   - Formulario accesible con nombre, teléfono/correo, asistencia (Sí/No), número de acompañantes, restricciones alimentarias y canción sugerida.
   - Integrado con Web3Forms o Formspree mediante atributo `action` / `fetch` sin recargar la página.
9. **Preguntas Frecuentes / Notas**
   - Políticas de niños, estacionamiento y contacto de apoyo.

---

## 3. Estructura de Archivos

```text
Brenda&Jorge/
├── PROJECT_OUTLINE.md      # Plan y arquitectura del proyecto
├── index.html              # Invitación principal en español
├── assets/
│   ├── images/             # Fotos de la pareja y portada Open Graph
│   └── icons/              # Íconos SVG personalizados
├── styles/
│   ├── tokens.css          # Variables de color, tipografía y espaciado
│   └── main.css            # Estilos editoriales y diseño responsivo
└── scripts/
    ├── config.js           # Datos editables (fecha, sedes, enlaces, endpoint RSVP)
    ├── countdown.js        # Lógica de la cuenta regresiva
    ├── calendar.js         # Generador de evento .ics para calendario
    ├── rsvp.js             # Validación y envío asíncrono del formulario RSVP
    └── main.js             # Animaciones al hacer scroll y utilidades de UI
```

---

## 4. Próximos Pasos de Personalización

1. Reemplazar los valores de ejemplo en `scripts/config.js` y `index.html` (fecha real, sedes, enlaces de Google Maps y mesa de regalos).
2. Agregar fotografías reales en `assets/images/` (incluyendo imagen `og-cover.jpg` para la vista previa al compartir en WhatsApp).
3. Crear una cuenta gratuita en [Formspree](https://formspree.io/) o [Web3Forms](https://web3forms.com/) y colocar el endpoint/clave en `scripts/config.js`.
4. Publicar en **GitHub Pages**, **Cloudflare Pages** o **Netlify**.
