(() => {
  "use strict";
  const DATA = {"businessName": "Jayden Pitman Plumbing & Gas Pty Ltd", "location": "Australia", "phoneHref": "+61431007784", "phoneDisplay": "0431007784", "email": "jpitmanplumbing@gmail.com", "whatsappDigits": "61431007784", "primaryChannel": "whatsapp", "zones": {"slab": {"id": "slab", "code": "01", "label": "Slab & Under-Floor Lines", "badge": "PRESSURE & ACOUSTIC CHECK", "summary": "Targeted isolation of hot-spot floor leaks, pressure drops, and aging under-slab lines without unnecessary interior demolition.", "checks": ["Static vs. dynamic water-pressure isolation test", "Hot and cold line acoustic pinpoint check", "Under-slab tunnel access & cast-iron pipe assessment"]}, "heater": {"id": "heater", "code": "02", "label": "Tankless & Water Heaters", "badge": "HOT WATER SYSTEMS", "summary": "Reliable troubleshooting, descaling, and clean installation for tankless and standard residential water heaters.", "checks": ["Burner, gas supply, and venting safety verification", "Heat exchanger scale inspection and flush review", "Expansion tank, shut-off valve, and temperature check"]}, "drains": {"id": "drains", "code": "03", "label": "Drains & Cast-Iron Sewer", "badge": "MAIN LINE FLOW", "summary": "Clearing recurring backups and evaluating aging cast-iron or clay sewer lines for durable long-term flow.", "checks": ["Cleanout access inspection and flow diagnostics", "Root intrusion, belly, or joint separation check", "Clear scope options before trenching or tunneling"]}, "yard": {"id": "yard", "code": "04", "label": "Yard & Supply Main Lines", "badge": "EXTERIOR SUPPLY", "summary": "Pinpointing wet lawn spots, meter spin, and main shut-off valve failures between the street meter and the house.", "checks": ["Meter leak-indicator and main shut-off valve test", "Supply trench routing and pressure regulator check", "Clean backfill and post-repair pressure verification"]}}};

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
