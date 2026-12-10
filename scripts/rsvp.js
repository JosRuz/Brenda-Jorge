(function () {
  const form = document.getElementById("rsvp-form");
  const attendanceSelect = document.getElementById("guest-attendance");
  const guestCountSelect = document.getElementById("guest-count");
  const submitBtn = document.getElementById("rsvp-submit-btn");
  const statusBox = document.getElementById("rsvp-status");

  if (!form || !statusBox) {
    return;
  }

  // Permite personalizar lugares asignados vía URL, por ejemplo: ?invitados=2
  const params = new URLSearchParams(window.location.search);
  const maxGuests = Number.parseInt(params.get("invitados") || "", 10);
  if (guestCountSelect && Number.isInteger(maxGuests) && maxGuests > 0) {
    const cappedGuests = Math.min(maxGuests, 20);
    guestCountSelect.innerHTML = "";
    for (let i = 1; i <= cappedGuests; i += 1) {
      const opt = document.createElement("option");
      opt.value = String(i);
      opt.textContent = i === 1 ? "1 persona" : `${i} personas`;
      guestCountSelect.appendChild(opt);
    }
    guestCountSelect.value = String(cappedGuests);
  }

  function showStatus(message, type) {
    statusBox.textContent = message;
    statusBox.className = `form-status form-status--${type}`;
    statusBox.hidden = false;
  }

  if (attendanceSelect && guestCountSelect) {
    attendanceSelect.addEventListener("change", function () {
      const declining = attendanceSelect.value.startsWith("No");
      guestCountSelect.disabled = declining;
      if (declining) {
        guestCountSelect.value = "1";
      }
    });
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    statusBox.hidden = true;

    if (!form.reportValidity()) {
      return;
    }

    const cfg = window.WEDDING_CONFIG || {};
    const endpoint = cfg.rsvpEndpoint || "";

    if (!endpoint || endpoint.includes("TU_ID_AQUI")) {
      showStatus(
        "Formulario listo para conectar: configura tu endpoint de Formspree o Web3Forms en scripts/config.js.",
        "error"
      );
      return;
    }

    const formData = new FormData(form);
    if (cfg.rsvpAccessKey) {
      formData.append("access_key", cfg.rsvpAccessKey);
    }
    if (guestCountSelect && guestCountSelect.disabled) {
      formData.set("invitados", "0");
    }

    submitBtn.disabled = true;
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Enviando...";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("No se pudo enviar la confirmación.");
      }

      form.reset();
      if (guestCountSelect) {
        guestCountSelect.disabled = false;
      }
      showStatus(
        "¡Gracias por confirmar! Hemos recibido tu respuesta con mucha alegría.",
        "success"
      );
    } catch (_err) {
      showStatus(
        "Ocurrió un problema al enviar tu confirmación. Por favor intenta de nuevo en unos momentos.",
        "error"
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
})();
