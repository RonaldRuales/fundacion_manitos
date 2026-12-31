import {
  ESMERALDAS_CAMPAIGN,
  FOUNDATION_INFO,
  MISSION_AND_VISION,
  PRESIDENT_BIO,
  BOARD_2024_2029,
  FOUNDING_MEMBERS_2019,
  TIMELINE_HISTORY,
  CENTRO_DEL_DIA_AREAS,
  OFFICIAL_DOCUMENTS,
  GALLERY_ITEMS,
  ISO_COMPLIANCE_ITEMS
} from "./data/foundation-data.js?v=20261231a";
import { PAYMENTS_CONFIG } from "./config/payments.config.js";
import {
  confirmPayphoneTransaction,
  extractPayphoneReturnParams,
  getGatewayCapabilities,
  isSafeHttpsUrl,
  prepareGatewayDonation
} from "./services/payment-gateways.js?v=20261230a";

const PAYPHONE_BOX_CSS_URL =
  "https://cdn.payphonetodoesposible.com/box/v2.0/payphone-payment-box.css";
const PAYPHONE_BOX_JS_URL =
  "https://cdn.payphonetodoesposible.com/box/v2.0/payphone-payment-box.js";

let lastConfirmedReturnKey = "";

const state = {
  selectedAmount: 0,
  selectedPurpose: PAYMENTS_CONFIG.purposes[0],
  activeFilter: "all",
  lightboxIndex: 0,
  filteredGallery: [...GALLERY_ITEMS],
  activePayphoneBox: null,
  payphoneSdkPromise: null,
  sessionOverrides: {
    payphoneLink: "",
    payphoneStoreId: "",
    nuveiLink: ""
  }
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function setupMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("is-open", !expanded);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    });
  });
}

function renderMissionAndActivities() {
  const missionEl = document.getElementById("mission-text");
  const missionSourceEl = document.getElementById("mission-source");
  const visionEl = document.getElementById("vision-text");
  const visionSourceEl = document.getElementById("vision-source");
  const ciiuContainer = document.getElementById("ciiu-list");

  if (missionEl) missionEl.textContent = `"${MISSION_AND_VISION.mission.text}"`;
  if (missionSourceEl) missionSourceEl.textContent = MISSION_AND_VISION.mission.source;
  if (visionEl) visionEl.textContent = MISSION_AND_VISION.vision.text;
  if (visionSourceEl) visionSourceEl.textContent = MISSION_AND_VISION.vision.source;

  if (ciiuContainer) {
    ciiuContainer.replaceChildren();
    MISSION_AND_VISION.sriActivities.forEach((act) => {
      const card = el("article", "card");
      card.appendChild(el("span", "ciiu-code", `CIIU ${act.code}`));
      card.appendChild(el("h3", "card__title", act.title));
      card.appendChild(el("p", "", act.detail));
      ciiuContainer.appendChild(card);
    });
  }
}

function renderPresidentAndBoard() {
  const bioSummary = document.getElementById("president-summary");
  const bioMilestones = document.getElementById("president-milestones");
  const boardBody = document.getElementById("board-table-body");
  const foundersList = document.getElementById("founders-list");

  if (bioSummary) bioSummary.textContent = PRESIDENT_BIO.summary;

  if (bioMilestones) {
    bioMilestones.replaceChildren();
    PRESIDENT_BIO.verifiedMilestones.forEach((item) => {
      const li = el("li");
      const strong = el("strong", "", `${item.period}: `);
      li.appendChild(strong);
      li.appendChild(document.createTextNode(item.text));
      bioMilestones.appendChild(li);
    });
  }

  if (boardBody) {
    boardBody.replaceChildren();
    BOARD_2024_2029.forEach((member) => {
      const tr = el("tr");
      tr.appendChild(el("td", "", member.role));
      tr.appendChild(el("td", "", member.name));
      tr.appendChild(el("td", "", member.idMasked));
      boardBody.appendChild(tr);
    });
  }

  if (foundersList) {
    foundersList.replaceChildren();
    FOUNDING_MEMBERS_2019.forEach((name) => {
      foundersList.appendChild(el("li", "", name));
    });
  }
}

function renderTimelineAndProject() {
  const timelineEl = document.getElementById("history-timeline");
  const areasEl = document.getElementById("project-areas");

  if (timelineEl) {
    timelineEl.replaceChildren();
    TIMELINE_HISTORY.forEach((step) => {
      const card = el("article", "timeline__item");
      card.appendChild(el("span", "timeline__date", step.date));
      card.appendChild(el("h3", "timeline__title", step.title));
      card.appendChild(el("p", "timeline__desc", step.desc));
      card.appendChild(el("p", "timeline__ref", step.ref));
      timelineEl.appendChild(card);
    });
  }

  if (areasEl) {
    areasEl.replaceChildren();
    CENTRO_DEL_DIA_AREAS.forEach((area) => {
      const card = el("article", "area-card");
      card.appendChild(el("h4", "area-card__title", area.title));
      card.appendChild(el("p", "area-card__desc", area.desc));
      areasEl.appendChild(card);
    });
  }
}

function renderGallery(filter = "all") {
  state.activeFilter = filter;
  state.filteredGallery =
    filter === "all"
      ? [...GALLERY_ITEMS]
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const grid = document.getElementById("gallery-grid");
  if (!grid) return;
  grid.replaceChildren();

  state.filteredGallery.forEach((item, idx) => {
    const article = el("article", "gallery-item");
    const trigger = el("button", "gallery-item__trigger");
    trigger.type = "button";
    trigger.setAttribute("aria-label", `Ampliar fotografía: ${item.title}`);

    const img = document.createElement("img");
    img.className = "gallery-item__img";
    img.src = item.src;
    img.alt = `${item.title} — ${item.desc}`;
    img.width = item.width;
    img.height = item.height;
    img.loading = "lazy";
    img.decoding = "async";

    trigger.appendChild(img);
    trigger.addEventListener("click", () => openLightbox(idx));

    const body = el("div", "gallery-item__body");
    body.appendChild(el("span", "gallery-item__cat", item.categoryLabel));
    body.appendChild(el("h3", "gallery-item__title", item.title));
    body.appendChild(el("p", "gallery-item__desc", item.desc));

    article.appendChild(trigger);
    article.appendChild(body);
    grid.appendChild(article);
  });
}

function setupGalleryFilters() {
  const buttons = document.querySelectorAll("[data-gallery-filter]");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-gallery-filter") || "all";
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderGallery(filter);
    });
  });

  const posterBtn = document.getElementById("project-poster-zoom");
  if (posterBtn) {
    posterBtn.addEventListener("click", () => {
      openSingleLightbox({
        src: "./assets/img/proyecto-centro-del-dia.jpg",
        title: "Lámina oficial: Proyecto Social Centro del Día Manitos que Ayudan",
        desc: "Distribución oficial del proyecto: Psicología, Talleres, Clases para niños, Centro Diurno, Piscina, Comedor, Espacio de Terapia Física y Bienestar & Ayuda."
      });
    });
  }
}

function openLightbox(index) {
  state.lightboxIndex = index;
  const dialog = document.getElementById("lightbox-dialog");
  if (!dialog) return;
  updateLightboxSlide();
  dialog.showModal();
}

function openSingleLightbox(customItem) {
  const dialog = document.getElementById("lightbox-dialog");
  if (!dialog) return;
  const img = document.getElementById("lightbox-image");
  const title = document.getElementById("lightbox-title");
  const desc = document.getElementById("lightbox-desc");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  if (img) {
    img.src = customItem.src;
    img.alt = customItem.title;
  }
  if (title) title.textContent = customItem.title;
  if (desc) desc.textContent = customItem.desc;
  if (prevBtn) prevBtn.hidden = true;
  if (nextBtn) nextBtn.hidden = true;
  dialog.showModal();
}

function updateLightboxSlide() {
  const item = state.filteredGallery[state.lightboxIndex];
  if (!item) return;
  const img = document.getElementById("lightbox-image");
  const title = document.getElementById("lightbox-title");
  const desc = document.getElementById("lightbox-desc");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  if (img) {
    img.src = item.src;
    img.alt = item.title;
  }
  if (title) title.textContent = item.title;
  if (desc) desc.textContent = item.desc;
  if (prevBtn) prevBtn.hidden = state.filteredGallery.length <= 1;
  if (nextBtn) nextBtn.hidden = state.filteredGallery.length <= 1;
}

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay();
}

async function closeAnimatedDialog(dialog) {
  if (!dialog || !dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations =
      typeof dialog.getAnimations === "function"
        ? dialog.getAnimations({ subtree: true })
        : [];
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 400))
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }
  dialog.close();
}

function setupLightboxDialog() {
  const dialog = document.getElementById("lightbox-dialog");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  if (!dialog) return;

  closeBtn?.addEventListener("click", () => closeAnimatedDialog(dialog));
  prevBtn?.addEventListener("click", () => {
    state.lightboxIndex =
      (state.lightboxIndex - 1 + state.filteredGallery.length) %
      state.filteredGallery.length;
    updateLightboxSlide();
  });
  nextBtn?.addEventListener("click", () => {
    state.lightboxIndex = (state.lightboxIndex + 1) % state.filteredGallery.length;
    updateLightboxSlide();
  });

  dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    closeAnimatedDialog(dialog);
  });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) closeAnimatedDialog(dialog);
  });
}

function renderDocumentsAndIso() {
  const docsGrid = document.getElementById("docs-grid");
  const isoGrid = document.getElementById("iso-grid");

  if (docsGrid) {
    docsGrid.replaceChildren();
    OFFICIAL_DOCUMENTS.forEach((doc) => {
      const card = el("article", "doc-card");
      const top = el("div");
      top.appendChild(el("span", "doc-card__code", doc.code));
      top.appendChild(el("h3", "doc-card__title", doc.title));

      const ul = el("ul", "doc-card__meta");
      ul.appendChild(el("li", "", `Emisor: ${doc.issuer}`));
      ul.appendChild(el("li", "", `Fecha: ${doc.date}`));
      ul.appendChild(el("li", "", `Autoridad: ${doc.signer}`));
      top.appendChild(ul);
      top.appendChild(el("p", "", doc.summary));

      const actions = el("div", "doc-card__actions");
      const openLink = el("a", "btn-secondary", "Ver PDF oficial");
      openLink.href = doc.pdfUrl;
      openLink.target = "_blank";
      openLink.rel = "noopener noreferrer";

      const dlLink = el("a", "btn-donate-2d btn-donate-2d--outline btn-donate-2d--sm", "Descargar");
      dlLink.href = doc.pdfUrl;
      dlLink.download = "";

      actions.appendChild(openLink);
      actions.appendChild(dlLink);

      card.appendChild(top);
      card.appendChild(actions);
      docsGrid.appendChild(card);
    });
  }

  if (isoGrid) {
    isoGrid.replaceChildren();
    ISO_COMPLIANCE_ITEMS.forEach((iso) => {
      const card = el("article", "iso-card");
      card.appendChild(el("span", "iso-card__code", iso.standard));
      card.appendChild(el("h3", "timeline__title", iso.title));
      card.appendChild(el("p", "timeline__desc", iso.detail));
      isoGrid.appendChild(card);
    });
  }
}

function renderDonationControls() {
  const amountsContainer = document.getElementById("preset-amounts");
  const customInput = document.getElementById("custom-amount");
  const purposeSelect = document.getElementById("donation-purpose");

  if (amountsContainer && Array.isArray(PAYMENTS_CONFIG.presetAmountsUsd)) {
    amountsContainer.replaceChildren();
    PAYMENTS_CONFIG.presetAmountsUsd.forEach((amt) => {
      const btn = el("button", "amount-chip", `$${amt}`);
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(amt === state.selectedAmount));
      btn.addEventListener("click", () => {
        state.selectedAmount = amt;
        if (customInput) customInput.value = String(amt);
        amountsContainer.querySelectorAll(".amount-chip").forEach((chip) => {
          chip.setAttribute("aria-pressed", String(chip === btn));
        });
        updateDonateButtonLabels();
      });
      amountsContainer.appendChild(btn);
    });
  }

  if (customInput) {
    customInput.value = state.selectedAmount >= 1 ? String(state.selectedAmount) : "";
    customInput.addEventListener("input", () => {
      const val = Number(customInput.value);
      state.selectedAmount = Number.isFinite(val) ? val : 0;
      amountsContainer?.querySelectorAll(".amount-chip").forEach((chip) => {
        chip.setAttribute(
          "aria-pressed",
          String(chip.textContent === `$${state.selectedAmount}`)
        );
      });
      updateDonateButtonLabels();
    });
  }

  if (purposeSelect) {
    purposeSelect.replaceChildren();
    PAYMENTS_CONFIG.purposes.forEach((purpose) => {
      const opt = el("option", "", purpose);
      opt.value = purpose;
      purposeSelect.appendChild(opt);
    });
    const destinoParam = new URLSearchParams(window.location.search).get("destino");
    if (destinoParam === "esmeraldas") {
      purposeSelect.value = ESMERALDAS_CAMPAIGN.purposeLabel;
      state.selectedPurpose = purposeSelect.value;
    }
    purposeSelect.addEventListener("change", () => {
      state.selectedPurpose = purposeSelect.value;
    });
  }

  updateDonateButtonLabels();
  refreshGatewayBadges();
}

function setupBankCopyButton(
  buttonId,
  feedbackId,
  bankConfig = PAYMENTS_CONFIG.bankTransfer
) {
  const btn = document.getElementById(buttonId);
  const feedback = document.getElementById(feedbackId);
  const accountNumber = bankConfig?.accountNumber;
  const bankLabel = `${bankConfig?.bankName || "Banco"} (${bankConfig?.accountType || "Cuenta"})`;
  if (!btn || !accountNumber) return;

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      if (feedback) {
        feedback.textContent = `Cuenta ${bankLabel} ${accountNumber} copiada.`;
      }
    } catch {
      if (feedback) {
        feedback.textContent = `${bankLabel}: ${accountNumber}`;
      }
    }
  });
}

function renderEsmeraldasCampaign() {
  const eyebrow = document.getElementById("campaign-eyebrow");
  const slogan = document.getElementById("campaign-slogan");
  const lead = document.getElementById("campaign-lead");
  const bannerImg = document.getElementById("campaign-banner-img");
  const bannerCaption = document.getElementById("campaign-banner-caption");
  const whatHappenedEl = document.getElementById("campaign-what-happened");
  const affectedZonesEl = document.getElementById("campaign-affected-zones");
  const collageEl = document.getElementById("campaign-collage");
  const storyCardsEl = document.getElementById("campaign-story-cards");
  const stepsEl = document.getElementById("campaign-steps");
  const postersEl = document.getElementById("campaign-posters");
  const faqsEl = document.getElementById("campaign-faqs");
  const donateCta = document.getElementById("btn-campaign-donate");

  if (eyebrow) eyebrow.textContent = ESMERALDAS_CAMPAIGN.eyebrow;
  if (slogan) slogan.textContent = ESMERALDAS_CAMPAIGN.slogan;
  if (lead) lead.textContent = ESMERALDAS_CAMPAIGN.lead;

  if (bannerImg && ESMERALDAS_CAMPAIGN.banner) {
    bannerImg.src = ESMERALDAS_CAMPAIGN.banner.src;
    bannerImg.alt = ESMERALDAS_CAMPAIGN.banner.alt;
    bannerImg.width = ESMERALDAS_CAMPAIGN.banner.width;
    bannerImg.height = ESMERALDAS_CAMPAIGN.banner.height;
  }
  if (bannerCaption && ESMERALDAS_CAMPAIGN.banner) {
    bannerCaption.textContent = ESMERALDAS_CAMPAIGN.banner.caption;
  }

  if (whatHappenedEl && Array.isArray(ESMERALDAS_CAMPAIGN.whatHappened)) {
    whatHappenedEl.replaceChildren();
    ESMERALDAS_CAMPAIGN.whatHappened.forEach((fact) => {
      whatHappenedEl.appendChild(el("li", "", fact));
    });
  }

  if (affectedZonesEl && Array.isArray(ESMERALDAS_CAMPAIGN.affectedZones)) {
    affectedZonesEl.replaceChildren();
    ESMERALDAS_CAMPAIGN.affectedZones.forEach((zone) => {
      const card = el("article", "zone-card");
      card.appendChild(el("h4", "", zone.canton));
      card.appendChild(el("p", "", zone.detail));
      affectedZonesEl.appendChild(card);
    });
  }

  if (collageEl && Array.isArray(ESMERALDAS_CAMPAIGN.collage)) {
    collageEl.replaceChildren();
    ESMERALDAS_CAMPAIGN.collage.forEach((tile) => {
      const fig = el(
        "figure",
        tile.featured ? "collage-tile collage-tile--featured" : "collage-tile"
      );
      const btn = el("button", "collage-tile__btn");
      btn.type = "button";
      btn.setAttribute("aria-label", `Ampliar imagen del collage: ${tile.title}`);

      const img = document.createElement("img");
      img.className = "collage-tile__img";
      img.src = tile.src;
      img.alt = `${tile.title} (${tile.badge}) — ${tile.desc}`;
      img.width = tile.width;
      img.height = tile.height;
      img.loading = "lazy";
      img.decoding = "async";

      const overlay = el("figcaption", "collage-tile__overlay");
      overlay.appendChild(el("span", "collage-tile__badge", tile.badge));
      overlay.appendChild(el("span", "collage-tile__title", tile.title));

      btn.appendChild(img);
      btn.appendChild(overlay);
      btn.addEventListener("click", () =>
        openSingleLightbox({
          src: tile.src,
          title: `${tile.title} (${tile.badge})`,
          desc: tile.desc
        })
      );

      fig.appendChild(btn);
      collageEl.appendChild(fig);
    });
  }

  if (storyCardsEl) {
    storyCardsEl.replaceChildren();
    ESMERALDAS_CAMPAIGN.storyCards.forEach((story) => {
      const card = el("article", "campaign-visual-card");
      const img = document.createElement("img");
      img.className = "campaign-visual-card__img";
      img.src = story.image.src;
      img.alt = story.image.alt;
      img.width = story.image.width;
      img.height = story.image.height;
      img.loading = "lazy";
      img.decoding = "async";
      card.appendChild(img);

      const body = el("div", "campaign-visual-card__body");
      body.appendChild(el("h3", "card__title", story.title));
      body.appendChild(el("p", "", story.description));

      const ul = el("ul", "campaign-list");
      story.items.forEach((item) => ul.appendChild(el("li", "", item)));
      body.appendChild(ul);
      body.appendChild(el("p", "campaign-visual-card__caption", story.image.caption));
      card.appendChild(body);
      storyCardsEl.appendChild(card);
    });
  }

  if (stepsEl) {
    stepsEl.replaceChildren();
    ESMERALDAS_CAMPAIGN.howItWorks.forEach((item) => {
      const card = el("article", "campaign-step-card");
      card.appendChild(el("h3", "", item.step));
      card.appendChild(el("p", "", item.detail));
      stepsEl.appendChild(card);
    });
  }

  if (postersEl) {
    postersEl.replaceChildren();
    ESMERALDAS_CAMPAIGN.posters.forEach((poster) => {
      const card = el("article", "campaign-poster-card");
      const btn = el("button", "campaign-poster-card__btn");
      btn.type = "button";
      btn.setAttribute("aria-label", `Ampliar afiche: ${poster.title}`);

      const img = document.createElement("img");
      img.className = "campaign-poster-card__img";
      img.src = poster.src;
      img.alt = `${poster.title} — ${poster.desc}`;
      img.width = poster.width;
      img.height = poster.height;
      img.loading = "lazy";
      img.decoding = "async";

      btn.appendChild(img);
      btn.addEventListener("click", () => openSingleLightbox(poster));

      card.appendChild(btn);
      card.appendChild(el("p", "campaign-poster-card__cap", poster.title));
      postersEl.appendChild(card);
    });
  }

  if (faqsEl) {
    faqsEl.replaceChildren();
    ESMERALDAS_CAMPAIGN.faqs.forEach((faq) => {
      const details = el("details", "faq-item");
      details.appendChild(el("summary", "", faq.question));
      details.appendChild(el("p", "", faq.answer));
      faqsEl.appendChild(details);
    });
  }

  if (donateCta) {
    donateCta.addEventListener("click", () => {
      const donateSection = document.getElementById("donar");
      if (!donateSection) {
        window.location.href = "./contacto.html?destino=esmeraldas#donar";
        return;
      }
      const purposeSelect = document.getElementById("donation-purpose");
      if (purposeSelect) {
        purposeSelect.value = ESMERALDAS_CAMPAIGN.purposeLabel;
        state.selectedPurpose = purposeSelect.value;
      }
      donateSection.scrollIntoView({ behavior: "smooth" });
      document.getElementById("custom-amount")?.focus({ preventScroll: true });
    });
  }

  setupBankCopyButton("btn-copy-bank", "copy-bank-feedback");
  setupBankCopyButton("btn-copy-bank-donate", "copy-bank-donate-feedback");
  setupBankCopyButton(
    "btn-copy-pichincha",
    "copy-pichincha-feedback",
    PAYMENTS_CONFIG.secondaryBankTransfer
  );
  setupBankCopyButton(
    "btn-copy-pichincha-donate",
    "copy-pichincha-donate-feedback",
    PAYMENTS_CONFIG.secondaryBankTransfer
  );
}

function updateDonateButtonLabels() {
  const amountText =
    state.selectedAmount >= 1 ? `$${state.selectedAmount.toFixed(2)} USD` : "USD";
  const ppLabel = document.getElementById("btn-payphone-amount");
  const ppLinkLabel = document.getElementById("btn-payphone-link-amount");
  const nvLabel = document.getElementById("btn-nuvei-amount");
  const caps = getGatewayCapabilities(state.sessionOverrides);
  if (ppLabel) ppLabel.textContent = amountText;
  if (ppLinkLabel) ppLinkLabel.textContent = amountText;
  if (nvLabel) {
    nvLabel.textContent = caps.nuvei.enabled ? amountText : "Inactivo";
  }
}

function refreshGatewayBadges() {
  const caps = getGatewayCapabilities(state.sessionOverrides);
  const ppBadge = document.getElementById("payphone-status-badge");
  const nvBadge = document.getElementById("nuvei-status-badge");
  const nvBtn = document.getElementById("btn-donate-nuvei");

  if (ppBadge) {
    if (caps.payphone.mode === "dual") {
      ppBadge.textContent = "Cajita Web y Link Activos";
      ppBadge.className = "pill-badge pill-badge--ok";
    } else if (caps.payphone.cajitaReady) {
      ppBadge.textContent = "Cajita Web Activa (falta Link Directo)";
      ppBadge.className = "pill-badge pill-badge--ok";
    } else if (caps.payphone.linkReady) {
      ppBadge.textContent = "Link Directo Activo (falta StoreId)";
      ppBadge.className = "pill-badge pill-badge--ok";
    } else if (caps.payphone.tokenConfigured) {
      ppBadge.textContent = "Token Web activo — falta StoreId y Link";
      ppBadge.className = "pill-badge";
    } else {
      ppBadge.textContent = "Listo para enlazar credenciales";
      ppBadge.className = "pill-badge";
    }
  }

  if (nvBadge) {
    if (!caps.nuvei.enabled) {
      nvBadge.textContent = "Deshabilitado temporalmente";
      nvBadge.className = "pill-badge";
    } else {
      nvBadge.textContent = caps.nuvei.ready
        ? "Enlace / Credencial Activa"
        : "Listo para enlazar credenciales";
      nvBadge.className = caps.nuvei.ready
        ? "pill-badge pill-badge--ok"
        : "pill-badge";
    }
  }

  if (nvBtn) {
    nvBtn.disabled = !caps.nuvei.enabled;
    nvBtn.setAttribute("aria-disabled", String(!caps.nuvei.enabled));
    nvBtn.classList.toggle("btn-donate-2d--disabled", !caps.nuvei.enabled);
  }
}

function loadPayphoneBoxSdk() {
  if (window.PPaymentButtonBox) {
    return Promise.resolve(window.PPaymentButtonBox);
  }
  if (state.payphoneSdkPromise) {
    return state.payphoneSdkPromise;
  }

  state.payphoneSdkPromise = new Promise((resolve, reject) => {
    if (!document.querySelector(`link[href="${PAYPHONE_BOX_CSS_URL}"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = PAYPHONE_BOX_CSS_URL;
      document.head.appendChild(link);
    }

    const existingScript = document.querySelector(`script[src="${PAYPHONE_BOX_JS_URL}"]`);
    if (existingScript) {
      existingScript.addEventListener("load", () => {
        if (window.PPaymentButtonBox) resolve(window.PPaymentButtonBox);
        else reject(new Error("El SDK de PayPhone no expuso PPaymentButtonBox."));
      });
      existingScript.addEventListener("error", () => {
        reject(new Error("No se pudo cargar el script oficial de PayPhone Cajita de Pagos."));
      });
      return;
    }

    const script = document.createElement("script");
    script.src = PAYPHONE_BOX_JS_URL;
    script.type = "module";
    script.async = true;
    script.addEventListener("load", () => {
      if (window.PPaymentButtonBox) resolve(window.PPaymentButtonBox);
      else reject(new Error("El SDK de PayPhone no expuso PPaymentButtonBox."));
    });
    script.addEventListener("error", () => {
      state.payphoneSdkPromise = null;
      reject(new Error("No se pudo cargar el script oficial de PayPhone Cajita de Pagos."));
    });
    document.head.appendChild(script);
  });

  return state.payphoneSdkPromise;
}

function destroyActivePayphoneBox() {
  if (state.activePayphoneBox && typeof state.activePayphoneBox.destroy === "function") {
    try {
      state.activePayphoneBox.destroy();
    } catch {
      // Ignorar errores de limpieza si el nodo ya fue desmontado
    }
  }
  state.activePayphoneBox = null;
}

async function checkPayphoneReturnParams() {
  const { id: txId, clientTransactionId: clientTxId } = extractPayphoneReturnParams(
    window.location.search,
    window.location.hash
  );
  const statusBox = document.getElementById("gateway-status-box");
  if (!txId && !clientTxId) return;
  if (!statusBox) return;

  const returnKey = `${txId}:${clientTxId}`;
  if (lastConfirmedReturnKey === returnKey) return;
  lastConfirmedReturnKey = returnKey;

  statusBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  statusBox.replaceChildren();
  statusBox.appendChild(el("strong", "", "Retorno recibido desde PayPhone: "));
  statusBox.appendChild(
    document.createTextNode(
      `ID transacción: ${txId || "N/D"} · Referencia: ${clientTxId || "N/D"}. `
    )
  );

  const confirmUrl = PAYMENTS_CONFIG.payphone.cajita.confirmEndpoint;
  if (!isSafeHttpsUrl(confirmUrl)) {
    statusBox.appendChild(
      document.createTextNode(
        "Falta conectar el endpoint seguro de confirmación (V2/Confirm) para evitar reversos automáticos después de 5 minutos."
      )
    );
    return;
  }

  statusBox.appendChild(document.createTextNode("Confirmando pago con PayPhone..."));
  const result = await confirmPayphoneTransaction({
    confirmEndpoint: confirmUrl,
    id: txId,
    clientTransactionId: clientTxId
  });

  statusBox.replaceChildren();
  if (result.status === "APPROVED") {
    const amountUsd =
      typeof result.data?.amount === "number"
        ? ` por $${(result.data.amount / 100).toFixed(2)} USD`
        : "";
    const authCode = result.data?.authorizationCode
      ? ` · Autorización: ${result.data.authorizationCode}`
      : "";
    statusBox.appendChild(
      el("strong", "", `Donación confirmada en PayPhone${amountUsd}: `)
    );
    statusBox.appendChild(
      document.createTextNode(
        `Transacción ${txId} (${clientTxId})${authCode}. ¡Muchas gracias por tu aporte!`
      )
    );
  } else if (result.status === "NOT_APPROVED") {
    statusBox.appendChild(el("strong", "", "Estado reportado por PayPhone: "));
    statusBox.appendChild(
      document.createTextNode(
        `${result.data?.transactionStatus || "No aprobada"} (${result.data?.message || `ID ${txId}`}).`
      )
    );
  } else {
    statusBox.appendChild(el("strong", "", "Aviso de confirmación PayPhone: "));
    statusBox.appendChild(document.createTextNode(result.message));
  }
}

function setupGatewayActions() {
  const ppBtn = document.getElementById("btn-donate-payphone");
  const ppLinkBtn = document.getElementById("btn-donate-payphone-link");
  const nvBtn = document.getElementById("btn-donate-nuvei");
  const adminForm = document.getElementById("gateway-link-builder");
  const adminFeedback = document.getElementById("builder-feedback");

  ppBtn?.addEventListener("click", () => handleGatewayClick("payphone", "cajita"));
  ppLinkBtn?.addEventListener("click", () => handleGatewayClick("payphone", "link"));
  nvBtn?.addEventListener("click", () => handleGatewayClick("nuvei", "auto"));

  adminForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const ppStoreInput = document.getElementById("admin-payphone-storeid");
    const ppInput = document.getElementById("admin-payphone-url");
    const nvInput = document.getElementById("admin-nuvei-url");
    const ppStoreId = ppStoreInput?.value.trim() || "";
    const ppUrl = ppInput?.value.trim() || "";
    const nvUrl = nvInput?.value.trim() || "";

    if (ppUrl && !isSafeHttpsUrl(ppUrl)) {
      if (adminFeedback) {
        adminFeedback.textContent =
          "La URL de PayPhone debe iniciar obligatoriamente con https://";
      }
      return;
    }
    if (nvUrl && !isSafeHttpsUrl(nvUrl)) {
      if (adminFeedback) {
        adminFeedback.textContent =
          "La URL de Nuvei debe iniciar obligatoriamente con https://";
      }
      return;
    }

    state.sessionOverrides.payphoneStoreId = ppStoreId;
    state.sessionOverrides.payphoneLink = ppUrl;
    state.sessionOverrides.nuveiLink = nvUrl;
    refreshGatewayBadges();
    if (adminFeedback) {
      adminFeedback.textContent =
        "Datos aplicados en esta sesión. Para hacerlos permanentes en GitHub, compártelos para guardarlos en js/config/payments.config.js.";
    }
  });
}

function handleGatewayClick(gateway, mode = "auto") {
  const result = prepareGatewayDonation({
    gateway,
    mode,
    amount: state.selectedAmount,
    purpose: state.selectedPurpose,
    overrides: state.sessionOverrides
  });

  const statusBox = document.getElementById("gateway-status-box");
  const dialog = document.getElementById("gateway-dialog");
  const dialogTitle = document.getElementById("gateway-dialog-title");
  const dialogBody = document.getElementById("gateway-dialog-body");

  if (result.status === "DISABLED") {
    if (statusBox) statusBox.textContent = result.message;
    return;
  }

  if (result.status === "INVALID_AMOUNT") {
    if (statusBox) statusBox.textContent = result.message;
    document.getElementById("custom-amount")?.focus();
    return;
  }

  if (result.status === "REDIRECT_READY") {
    if (statusBox) {
      statusBox.textContent =
        typeof result.amount === "number"
          ? `Redirigiendo de forma segura a ${result.gatewayName} por $${result.amount.toFixed(2)} USD...`
          : `Redirigiendo de forma segura a ${result.gatewayName} para que ingreses tu aporte voluntario...`;
    }
    window.open(result.url, "_blank", "noopener,noreferrer");
    return;
  }

  if (dialog && dialogTitle && dialogBody) {
    destroyActivePayphoneBox();
    dialogTitle.textContent = `Donación vía ${result.gatewayName}`;
    dialogBody.replaceChildren();

    const formattedUsd =
      typeof result.amount === "number"
        ? `$${result.amount.toFixed(2)} USD`
        : `$${(result.payload.amount / 100).toFixed(2)} USD`;
    const pIntro = el(
      "p",
      "",
      `Aporte seleccionado: ${formattedUsd} · Destino: ${result.purpose || result.payload?.reference}.`
    );
    dialogBody.appendChild(pIntro);

    if (result.status === "CONFIGURATION_REQUIRED") {
      const pNotice = el(
        "p",
        "",
        `Esta opción de ${result.gatewayName} está preparada en arquitectura limpia, pero aún falta completar el dato comercial real (regla ISO: cero pagos simulados).`
      );
      dialogBody.appendChild(pNotice);

      dialogBody.appendChild(el("h4", "", "Para activar esta opción se requiere:"));
      const ul = el("ul");
      result.missingFields.forEach((field) => ul.appendChild(el("li", "", field)));
      dialogBody.appendChild(ul);

      dialogBody.appendChild(el("h4", "", "Canales oficiales directos verificados mientras se completa la activación:"));
      const contactList = el("ul");
      const liPhone = el("li");
      liPhone.appendChild(document.createTextNode("Teléfono / WhatsApp oficial: "));
      const waLink = el("a", "btn-whatsapp btn-whatsapp--sm", `WhatsApp ${FOUNDATION_INFO.contact.phoneDisplay}`);
      waLink.href = FOUNDATION_INFO.contact.whatsappUrl;
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      liPhone.appendChild(waLink);

      const liMail = el("li");
      liMail.appendChild(document.createTextNode("Correo oficial: "));
      const mailLink = el("a", "", FOUNDATION_INFO.contact.email);
      mailLink.href = `mailto:${FOUNDATION_INFO.contact.email}`;
      liMail.appendChild(mailLink);

      contactList.appendChild(liPhone);
      contactList.appendChild(liMail);
      dialogBody.appendChild(contactList);
    } else if (result.status === "SDK_PAYLOAD_READY") {
      const tipsNote = el(
        "p",
        "gateway-meta-note",
        "Para evitar rechazos: usa los datos exactos del titular de la tarjeta; si donas desde el exterior, cambia el código +593 por el de tu país (ej. +1) y elige Pasaporte. Si usas débito, verifica tener habilitadas las compras por internet/internacionales en tu banco y espera la redirección automática tras pagar."
      );
      dialogBody.appendChild(tipsNote);

      const mount = el("div", "payphone-box-wrap");
      mount.id = "payphone-box-mount";
      mount.textContent = "Cargando Cajita de Pagos oficial de PayPhone...";
      dialogBody.appendChild(mount);

      const metaNote = el(
        "p",
        "gateway-meta-note",
        `Referencia de transacción: ${result.payload.clientTransactionId} · Base sin IVA (0%): ${formattedUsd}.`
      );
      dialogBody.appendChild(metaNote);

      if (!isSafeHttpsUrl(result.confirmEndpoint)) {
        dialogBody.appendChild(
          el(
            "p",
            "gateway-meta-note",
            "Aviso técnico: aún falta enlazar el Cloudflare Worker de confirmación (V2/Confirm) para evitar reversos automáticos después de 5 minutos. Si deseas donar hoy con aprobación inmediata sin reverso, puedes usar también el botón 'Link Directo de Donación PayPhone'."
          )
        );
      }

      loadPayphoneBoxSdk()
        .then((PPaymentButtonBox) => {
          mount.replaceChildren();
          const box = new PPaymentButtonBox(result.payload);
          state.activePayphoneBox = box;
          box.render("payphone-box-mount");
        })
        .catch((err) => {
          mount.textContent = `No se pudo inicializar la Cajita de Pagos PayPhone: ${err.message}`;
        });
    } else if (result.status === "BACKEND_SESSION_READY") {
      dialogBody.appendChild(
        el(
          "p",
          "",
          `Endpoint backend de ${result.gatewayName} configurado (${result.endpoint}). Referencia: ${result.payload.reference}.`
        )
      );
    }

    dialog.showModal();
  }
}

function setupGatewayDialog() {
  const dialog = document.getElementById("gateway-dialog");
  const closeBtn = document.getElementById("gateway-dialog-close");
  if (!dialog) return;
  closeBtn?.addEventListener("click", () => closeAnimatedDialog(dialog));
  dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    closeAnimatedDialog(dialog);
  });
  dialog.addEventListener("close", () => destroyActivePayphoneBox());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) closeAnimatedDialog(dialog);
  });
}

const REVEAL_TARGETS_SELECTOR = [
  ".campaign-video-showcase",
  ".campaign-context-grid > *",
  ".campaign-visual-card",
  ".campaign-step-card",
  ".collage-tile",
  ".campaign-poster-card",
  ".mv-grid > *",
  ".ciiu-grid > *",
  ".timeline__item",
  ".area-card",
  ".faq-item",
  ".gallery-item",
  ".doc-card",
  ".iso-card",
  ".gateway-card",
  ".donation-guide-card",
  ".hub-card",
  ".contact-card"
].join(", ");

const clamp01 = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerpNum = (a, b, t) => a + (b - a) * t;
const easeOutCubic = (t) => 1 - (1 - t) ** 3;

function setupScrollRevealAnimations() {
  const supportsViewTimeline =
    window.CSS?.supports?.("(animation-timeline: view()) and (animation-range: entry)") ?? false;
  const prefersMotion = window.matchMedia?.("(prefers-reduced-motion: no-preference)")?.matches;
  if (supportsViewTimeline || !prefersMotion || typeof IntersectionObserver === "undefined") {
    return;
  }

  const targets = document.querySelectorAll(REVEAL_TARGETS_SELECTOR);
  if (!targets.length) return;

  const siblingCountByParent = new WeakMap();
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("reveal-pending");
        entry.target.classList.add("reveal-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );

  targets.forEach((node) => {
    const parent = node.parentElement;
    if (parent) {
      const idx = siblingCountByParent.get(parent) ?? 0;
      siblingCountByParent.set(parent, idx + 1);
      node.style.setProperty("--i", String(idx % 4));
    }
    const rect = node.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.92) {
      node.classList.add("reveal-pending");
      observer.observe(node);
    }
  });
}

function setupScrolltideMotionEngine() {
  const drawPath = document.getElementById("timeline-draw-path");
  const rider = document.getElementById("timeline-track-rider");
  const readoutYear = document.getElementById("timeline-readout-year");
  const readoutLabel = document.getElementById("timeline-readout-label");
  const timelineWrap = document.getElementById("history-timeline");
  const timelineItems = timelineWrap ? [...timelineWrap.querySelectorAll(".timeline__item")] : [];
  const timelineTrack = document.getElementById("timeline-track");

  const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  if (prefersReduced) {
    if (drawPath) drawPath.style.strokeDashoffset = "0";
    if (drawPath && rider) {
      const endPt = drawPath.getPointAtLength(drawPath.getTotalLength());
      rider.setAttribute("transform", `translate(${endPt.x.toFixed(1)} ${endPt.y.toFixed(1)})`);
    }
    if (timelineItems.length) {
      timelineItems[timelineItems.length - 1].classList.add("is-active");
    }
    return;
  }

  const heroImg = document.querySelector(".hero__img");
  const bannerImg = document.querySelector(".campaign-banner-img");
  const parallaxTargets = [
    heroImg ? { el: heroImg, amp: 12, lastY: NaN } : null,
    bannerImg ? { el: bannerImg, amp: 14, lastY: NaN } : null
  ].filter(Boolean);

  const pathTotalLength = drawPath ? drawPath.getTotalLength() : 0;
  let lastDrawProgress = -1;
  let lastActiveStep = -1;
  let rafPending = false;

  const updateScrollEffects = () => {
    rafPending = false;
    const vh = window.innerHeight || 800;

    parallaxTargets.forEach((item) => {
      const rect = item.el.getBoundingClientRect();
      if (rect.bottom < -40 || rect.top > vh + 40) return;
      const progress = clamp01((vh - rect.top) / Math.max(1, vh + rect.height));
      const offsetY = lerpNum(-item.amp, item.amp, progress);
      if (Math.abs(offsetY - item.lastY) < 0.15) return;
      item.lastY = offsetY;
      item.el.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0) scale(1.03)`;
    });

    if (drawPath && timelineTrack && pathTotalLength > 0) {
      const rect = timelineTrack.getBoundingClientRect();
      const raw = clamp01((vh * 0.85 - rect.top) / Math.max(1, vh * 0.5));
      const progress = easeOutCubic(raw);
      if (Math.abs(progress - lastDrawProgress) >= 0.002) {
        lastDrawProgress = progress;
        drawPath.style.strokeDashoffset = String((1 - progress).toFixed(4));
        if (rider) {
          const pt = drawPath.getPointAtLength(pathTotalLength * progress);
          rider.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
        }
        if (TIMELINE_HISTORY.length) {
          const activeIdx = Math.min(
            TIMELINE_HISTORY.length - 1,
            Math.max(0, Math.floor(progress * TIMELINE_HISTORY.length * 0.999))
          );
          if (activeIdx !== lastActiveStep) {
            lastActiveStep = activeIdx;
            timelineItems.forEach((card, idx) => card.classList.toggle("is-active", idx === activeIdx));
            const current = TIMELINE_HISTORY[activeIdx];
            if (readoutYear) readoutYear.textContent = current.date;
            if (readoutLabel) readoutLabel.textContent = `${current.title} (${activeIdx + 1}/${TIMELINE_HISTORY.length})`;
          }
        }
      }
    }
  };

  const scheduleFrame = () => {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(updateScrollEffects);
  };

  updateScrollEffects();
  window.addEventListener("scroll", scheduleFrame, { passive: true });
  window.addEventListener("resize", scheduleFrame, { passive: true });
}

function setupActiveNavHighlight() {
  if (document.querySelector('.site-nav__link[aria-current="page"]')) return;
  const navLinks = [...document.querySelectorAll('.site-nav__link[href^="#"]')];
  if (!navLinks.length || typeof IntersectionObserver === "undefined") return;

  const linkBySectionId = new Map();
  navLinks.forEach((link) => {
    const id = link.getAttribute("href")?.slice(1);
    if (id) linkBySectionId.set(id, link);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRect.height - a.intersectionRect.height)[0];
      if (!visible) return;
      navLinks.forEach((l) => l.removeAttribute("aria-current"));
      linkBySectionId.get(visible.target.id)?.setAttribute("aria-current", "location");
    },
    { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.05, 0.2] }
  );

  linkBySectionId.forEach((_, id) => {
    const sec = document.getElementById(id);
    if (sec) observer.observe(sec);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupMobileNav();
  renderEsmeraldasCampaign();
  renderMissionAndActivities();
  renderPresidentAndBoard();
  renderTimelineAndProject();
  renderGallery("all");
  setupGalleryFilters();
  setupLightboxDialog();
  renderDocumentsAndIso();
  renderDonationControls();
  setupGatewayActions();
  setupGatewayDialog();
  setupScrollRevealAnimations();
  setupScrolltideMotionEngine();
  setupActiveNavHighlight();
  checkPayphoneReturnParams();
  window.addEventListener("hashchange", () => {
    checkPayphoneReturnParams();
  });
});
