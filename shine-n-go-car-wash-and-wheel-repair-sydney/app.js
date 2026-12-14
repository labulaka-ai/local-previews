(() => {
  "use strict";
  const DATA = {"businessName": "Shine N Go Car Wash and Wheel Repair", "location": "Sydney, New South Wales", "phoneHref": "+61451555552", "phoneDisplay": "+61 451 555 552", "email": "basshillcarwashcafe@gmail.com", "whatsappDigits": "61451555552", "primaryChannel": "whatsapp", "zones": {"exterior": {"id": "exterior", "code": "01", "label": "Exterior Wash & Decontamination", "badge": "PAINT PREP", "summary": "Safe multi-stage wash and surface decontamination that lifts road film and brake dust without swirling clearcoat.", "checks": ["Pre-rinse snow foam and pH-neutral contact hand wash", "Iron fallout, tar, and bug-splatter safe removal", "Microfiber towel and forced-air crevice drying"]}, "protection": {"id": "protection", "code": "02", "label": "Polish, Wax & Sealant Finish", "badge": "GLOSS SHIELD", "summary": "Restoring clarity and hydrophobic gloss so daily weather, UV exposure, and grime wash away easily.", "checks": ["Paint inspection under directional lighting before treatment", "Machine polish or gloss-enhancing sealant application", "Glass clarity treatment and exterior trim dressing"]}, "wheels": {"id": "wheels", "code": "03", "label": "Wheels, Tires & Arch Care", "badge": "WHEEL FINISH", "summary": "Dedicated cleaning and finish restoration for alloy wheels, brake calipers, tire sidewalls, and wheel wells.", "checks": ["Non-acidic alloy face, barrel, and lug-nut decontamination", "Wheel-arch flush and satin non-sling tire dressing", "Visual check for curb rash or wheel finish repair needs"]}, "interior": {"id": "interior", "code": "04", "label": "Interior Deep Clean & Cabin Care", "badge": "CABIN RESTORE", "summary": "Detailed vacuuming, steam sanitization, upholstery care, and matte UV protection across every cabin surface.", "checks": ["Crevice vacuuming, carpet agitation, and floor-mat extraction", "Leather conditioning or fabric stain spot-treatment", "Dash, console, vents, and streak-free interior glass finish"]}}};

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
