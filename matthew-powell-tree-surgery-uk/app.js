(() => {
  "use strict";
  const DATA = {"businessName": "Matthew Powell Tree Surgery", "location": "United Kingdom", "phoneHref": "+447516541276", "phoneDisplay": "07516541276", "email": "mattpowell.treesurgeon@hotmail.co.uk", "whatsappDigits": "447516541276", "primaryChannel": "whatsapp", "zones": {"canopy": {"id": "canopy", "code": "01", "label": "Crown Thinning & Roof Clearance", "badge": "CANOPY HEALTH", "summary": "Selective branch reduction to keep limbs clear of rooflines, gutters, and service lines while preserving tree structure.", "checks": ["Deadwood, rubbing limbs, and weak union visual inspection", "Measured clearance over roofs, driveways, and cables", "Clean arboricultural cuts supporting healthy regrowth"]}, "felling": {"id": "felling", "code": "02", "label": "Sectional Dismantling & Removal", "badge": "CONTROLLED RIGGING", "summary": "Controlled rope-rigged removal for hazardous, storm-damaged, or tight-access trees near structures and fences.", "checks": ["Drop-zone protection plan for lawns, patios, and neighboring fences", "Controlled limb-by-limb lowering in tight residential spaces", "Full timber sectioning and brush chipping arranged upfront"]}, "stump": {"id": "stump", "code": "03", "label": "Stump Grinding & Root Zone", "badge": "GROUND FINISH", "summary": "Grinding stumps cleanly below grade so turf, paving, or replanting can move forward safely.", "checks": ["Access-width check and underground utility awareness", "Below-grade stump reduction and surface-root cleanup", "Neat woodchip backfill or full green-waste haul-away"]}, "storm": {"id": "storm", "code": "04", "label": "Storm Response & Site Cleanup", "badge": "HAZARD CLEARANCE", "summary": "Prompt make-safe work for split limbs, wind-thrown trees, and blocked accessways.", "checks": ["Immediate hazard stabilization around structures and paths", "Clear written scope before full site clearance begins", "Thorough rake-down and tidy handover on completion"]}}};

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
