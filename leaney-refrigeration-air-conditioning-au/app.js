(() => {
  "use strict";
  const DATA = {"businessName": "Leaney Refrigeration & Air Conditioning", "location": "Australia", "phoneHref": "+61433345627", "phoneDisplay": "0433345627", "email": "", "whatsappDigits": "61433345627", "primaryChannel": "whatsapp", "zones": {"condenser": {"id": "condenser", "code": "01", "label": "Outdoor Condenser & Compressor", "badge": "HEAT REJECTION", "summary": "Electrical and refrigerant diagnostics for warm air, hard-starting compressors, and tripped outdoor breakers.", "checks": ["Capacitor, contactor, and compressor amp-draw test", "Coil cleanliness and condenser fan airflow check", "Subcooling and superheat performance verification"]}, "airhandler": {"id": "airhandler", "code": "02", "label": "Furnace & Indoor Air Handler", "badge": "AIR DELIVERY", "summary": "Blower motor, ignition sequence, and evaporator coil inspection to restore steady airflow and safe heating.", "checks": ["Blower static pressure and motor capacitor check", "Ignition, flame sensor, and safety limit verification", "Condensate drain line and safety float-switch check"]}, "ductwork": {"id": "ductwork", "code": "03", "label": "Plenum & Duct Distribution", "badge": "ROOM BALANCE", "summary": "Addressing hot bedrooms, weak vents, and leaky attic or crawlspace duct transitions.", "checks": ["Supply and return temperature split measurement", "Plenum seal and damper balance inspection", "Filter rack fitment and airflow restriction review"]}, "controls": {"id": "controls", "code": "04", "label": "Thermostat & Zoning Controls", "badge": "SYSTEM CONTROLS", "summary": "Resolving short-cycling, blank thermostats, and multi-zone control board communication faults.", "checks": ["24V control transformer and low-voltage wire check", "Thermostat call-for-heat/cool relay testing", "Zone damper actuator and schedule calibration"]}}};

  const bpZones = document.querySelectorAll(".bp-zone");
  const zoneTabs = document.querySelectorAll(".zone-tab");
  const diagCode = document.getElementById("diag-code");
  const diagBadge = document.getElementById("diag-badge");
  const diagTitle = document.getElementById("diag-title");
  const diagSummary = document.getElementById("diag-summary");
  const diagChecks = document.getElementById("diag-checks");

  function selectZone(zoneId) {
    const info = DATA.zones[zoneId];
    if (!info) return;
    bpZones.forEach((el) => el.classList.toggle("is-active", el.dataset.zone === zoneId));
    zoneTabs.forEach((el) => {
      const active = el.dataset.zone === zoneId;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-pressed", active ? "true" : "false");
    });
    if (diagCode) diagCode.textContent = "ZONE " + info.code + " / 04";
    if (diagBadge) diagBadge.textContent = info.badge;
    if (diagTitle) diagTitle.textContent = info.label;
    if (diagSummary) diagSummary.textContent = info.summary;
    if (diagChecks) {
      diagChecks.innerHTML = "";
      info.checks.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        diagChecks.appendChild(li);
      });
    }
  }

  bpZones.forEach((el) => {
    el.addEventListener("click", () => selectZone(el.dataset.zone));
    el.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        selectZone(el.dataset.zone);
      }
    });
  });
  zoneTabs.forEach((el) => el.addEventListener("click", () => selectZone(el.dataset.zone)));

  const issueInput = document.getElementById("quote-issue");
  const pills = document.querySelectorAll(".issue-pill");
  pills.forEach((btn) => {
    btn.addEventListener("click", () => {
      pills.forEach((b) => {
        const sel = b === btn;
        b.classList.toggle("is-selected", sel);
        b.setAttribute("aria-pressed", sel ? "true" : "false");
      });
      if (issueInput) issueInput.value = btn.dataset.issue || "";
    });
  });

  document.querySelectorAll("[data-prefill-service]").forEach((link) => {
    link.addEventListener("click", () => {
      if (issueInput) issueInput.value = link.dataset.prefillService || "";
    });
  });

  const form = document.getElementById("quote-form");
  const draftBox = document.getElementById("draft-output");
  const copyBtn = document.getElementById("copy-draft-btn");

  function composeMessage() {
    const name = (document.getElementById("quote-name")?.value || "").trim() || "Homeowner";
    const phone = (document.getElementById("quote-phone")?.value || "").trim();
    const issue = (issueInput?.value || "").trim() || "Service Inquiry";
    const notes = (document.getElementById("quote-notes")?.value || "").trim();
    const lines = [
      "Hello " + DATA.businessName + ",",
      "Name: " + name,
      phone ? "Callback: " + phone : null,
      "Area: " + DATA.location,
      "Scope: " + issue,
      notes ? "Details: " + notes : null,
    ].filter(Boolean);
    return lines.join("\n");
  }

  if (form) {
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const msg = composeMessage();
      if (draftBox) {
        draftBox.textContent = msg;
        draftBox.classList.add("is-visible");
      }
      const waLink = document.getElementById("send-wa-link");
      if (waLink && DATA.whatsappDigits) {
        waLink.href = "https://wa.me/" + DATA.whatsappDigits + "?text=" + encodeURIComponent(msg);
      }
      const mailLink = document.getElementById("send-email-link");
      if (mailLink && DATA.email) {
        mailLink.href = "mailto:" + DATA.email + "?subject=" + encodeURIComponent("Service Inquiry — " + DATA.businessName) + "&body=" + encodeURIComponent(msg);
      }
    });
  }

  if (copyBtn && draftBox) {
    copyBtn.addEventListener("click", () => {
      const msg = composeMessage();
      draftBox.textContent = msg;
      draftBox.classList.add("is-visible");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg).catch(() => {});
      }
    });
  }
})();
