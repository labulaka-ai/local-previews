(() => {
  "use strict";
  const DATA = {"businessName": "Bradford Roofing Contractors Ltd", "location": "Bradford, West Yorkshire", "phoneHref": "+441274602025", "phoneDisplay": "01274 602025", "email": "info@bradford-roofing.co.uk", "whatsappDigits": "", "primaryChannel": "whatsapp", "zones": {"ridge": {"id": "ridge", "code": "01", "label": "Roof Field & Ridge Cap", "badge": "WEATHER SHIELD", "summary": "Targeted repair for wind-lifted shingles, slipped tiles, storm damage, and weathered ridge caps.", "checks": ["Fastener lift, granule loss, and tile seating check", "Decking firmness around exposed eaves and ridges", "Targeted repair scope before recommending full tear-off"]}, "flashing": {"id": "flashing", "code": "02", "label": "Valleys, Chimneys & Flashing", "badge": "WATER TRANSITIONS", "summary": "Resealing high-volume water channels around skylights, pipe boots, chimneys, and wall intersections.", "checks": ["Step-flashing and counter-flashing joint inspection", "Pipe boot collar and valley metal condition check", "Gutter pitch and fascia water-runoff verification"]}, "grounds": {"id": "grounds", "code": "03", "label": "Tree Clearance & Perimeter", "badge": "SITE SAFETY", "summary": "Safe pruning, hazard limb removal, perimeter drainage, and exterior structural maintenance.", "checks": ["Overhanging limb clearance over roof and service drops", "Clean rigging and property-safe debris removal plan", "Perimeter surface and access inspection"]}, "service": {"id": "service", "code": "04", "label": "Exterior Systems & Access", "badge": "FIELD INSPECTION", "summary": "Comprehensive visual inspection of exterior finishes, electrical feeds, or property enclosures.", "checks": ["Written condition notes with prioritized repair items", "Clear material and timeline overview before start", "Direct walkthrough upon completion"]}}};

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
