(function () {
  const calendarBtn = document.getElementById("add-calendar-btn");
  if (!calendarBtn || !window.WEDDING_CONFIG) {
    return;
  }

  function toICSDate(isoString) {
    const date = new Date(isoString);
    return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  }

  function escapeICS(text) {
    return String(text || "")
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\n/g, "\\n");
  }

  calendarBtn.addEventListener("click", function () {
    const cfg = window.WEDDING_CONFIG;
    const start = toICSDate(cfg.eventDateISO);
    const end = toICSDate(cfg.eventEndDateISO || cfg.eventDateISO);
    const stamp = toICSDate(new Date().toISOString());

    const icsLines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Brenda y Jorge//Invitacion Boda//ES",
      "BEGIN:VEVENT",
      `UID:boda-brenda-jorge-${start}@invitacion`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `SUMMARY:${escapeICS("Boda de " + cfg.coupleNames)}`,
      `LOCATION:${escapeICS(cfg.eventLocationSummary)}`,
      `DESCRIPTION:${escapeICS(cfg.eventDescription)}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ];

    const blob = new Blob([icsLines.join("\r\n")], {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Boda-Brenda-y-Jorge.ics";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });
})();
