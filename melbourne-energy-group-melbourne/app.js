(() => {
  "use strict";
  const DATA = {"businessName": "Melbourne Energy Group", "location": "Melbourne, Victoria", "phoneHref": "+61389006811", "phoneDisplay": "+61 3 8900 6811", "email": "info@melbourneenergygroup.com.au", "whatsappDigits": "", "primaryChannel": "whatsapp", "zones": {"panel": {"id": "panel", "code": "01", "label": "Switchboard & Main Panel", "badge": "LOAD & BREAKER CHECK", "summary": "Evaluating aging fuseboxes, overloaded main panels, and RCD/GFCI safety-switch protection before faults escalate.", "checks": ["Main breaker load balance, thermal check, and busbar inspection", "RCD / RCBO / GFCI trip-time and earthing continuity test", "Clear panel upgrade or circuit expansion scope upfront"]}, "faults": {"id": "faults", "code": "02", "label": "Fault Finding & Tripping Circuits", "badge": "CIRCUIT DIAGNOSTICS", "summary": "Structured root-cause testing for recurring breaker trips, dead outlets, flickering lights, and earth-leakage faults.", "checks": ["Insulation resistance and continuity testing across affected circuits", "Loose termination, junction box, and overloaded spur check", "Fault isolated and verified safe before energizing"]}, "wiring": {"id": "wiring", "code": "03", "label": "Lighting, Outlets & Rewiring", "badge": "CLEAN INSTALLATION", "summary": "Neat installation of indoor/outdoor LED lighting, power points, appliance feeds, and partial or full rewiring.", "checks": ["Circuit capacity check for new lighting, kitchen, or workshop loads", "Clean cable routing, secure fittings, and labeled circuits", "Full polarity and operational test on every point installed"]}, "ev": {"id": "ev", "code": "04", "label": "EV Chargers, Surge & Safety Checks", "badge": "CODE COMPLIANCE", "summary": "Dedicated high-draw circuits, whole-home surge protection, smoke alarms, and formal electrical safety inspections.", "checks": ["Service-head load assessment for EV charger or heat-pump feeds", "Whole-panel surge protection and earthing verification", "Clear safety notes and compliance documentation upon completion"]}}};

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
