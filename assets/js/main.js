/* ==========================================================================
   Bhavesh Dental Care & Implant Centre — Shared UI & Booking Logic
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.CLINIC_DATA;
  const currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();

  /* ------------------------------------------------------------------------
     Shared SVG Icons
     ------------------------------------------------------------------------ */
  const ICONS = {
    tooth: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5.5C9.7 3.7 6.5 3.6 5.1 6c-1.5 2.5-.8 6.4.4 9.5.8 2.1 1.4 4.5 2.9 4.5 1.3 0 1.4-2.8 2.1-4.8.4-1.1 2.6-1.1 3 0 .7 2 .8 4.8 2.1 4.8 1.5 0 2.1-2.4 2.9-4.5 1.2-3.1 1.9-7 .4-9.5-1.4-2.4-4.6-2.3-6.9-.5Z"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.48 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.34 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.46-4.44 9.88-9.89 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.04-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`
  };

  function waLink(message) {
    const text = message || "Hello Bhavesh Dental Care & Implant Centre, I would like to book a dental consultation.";
    return `${DATA.contact.whatsappBase}?text=${encodeURIComponent(text)}`;
  }

  /* ------------------------------------------------------------------------
     Shared Navigation Header & Footer
     ------------------------------------------------------------------------ */
  const NAV_ITEMS = [
    { href: "index.html", label: "Home" },
    { href: "about.html", label: "About" },
    { href: "services.html", label: "Services" },
    { href: "virtual-tour.html", label: "Virtual Tour" },
    { href: "gallery.html", label: "Gallery" },
    { href: "contact.html", label: "Contact" }
  ];

  function renderHeader() {
    const mount = document.getElementById("site-header-mount");
    if (!mount) return;

    const linksHtml = NAV_ITEMS.map((item) => {
      const isActive = currentPage === item.href || (currentPage === "" && item.href === "index.html");
      return `<a href="${item.href}" class="nav-link${isActive ? " is-active" : ""}">${item.label}</a>`;
    }).join("");

    const drawerLinksHtml = [...NAV_ITEMS, { href: "appointment.html", label: "Book Appointment" }].map((item) => {
      const isActive = currentPage === item.href;
      return `<a href="${item.href}" class="mobile-drawer__link${isActive ? " is-active" : ""}">${item.label}</a>`;
    }).join("");

    mount.innerHTML = `
      <div class="topbar">
        <div class="container topbar__inner">
          <div class="topbar__group">
            <a href="${DATA.address.mapsDirectionsUrl}" target="_blank" rel="noopener noreferrer" class="topbar__item">
              ${ICONS.pin}
              <span>Opposite Maruka Maa Mandir, Pandeypur, Varanasi</span>
            </a>
            <span class="topbar__item topbar__group--hide-sm">
              ${ICONS.clock}
              <span>${DATA.hours.summary}</span>
            </span>
          </div>
          <div class="topbar__group topbar__group--hide-sm">
            <span class="topbar__badge">Consultation &amp; Check-up: ${DATA.hours.consultationFee}</span>
            <a href="${waLink()}" target="_blank" rel="noopener noreferrer" class="topbar__item">
              ${ICONS.whatsapp}
              <span>WhatsApp Support</span>
            </a>
          </div>
        </div>
      </div>
      <header class="site-header" id="site-header">
        <div class="container navbar">
          <a href="index.html" class="brand" aria-label="Bhavesh Dental Care & Implant Centre Home">
            <span class="brand__mark">${ICONS.tooth}</span>
            <span class="brand__text">
              <span class="brand__name">Bhavesh Dental Care</span>
              <span class="brand__sub">&amp; Implant Centre</span>
            </span>
          </a>
          <nav class="nav-links" aria-label="Primary Navigation">
            ${linksHtml}
          </nav>
          <div class="nav-actions">
            <a href="${DATA.contact.phoneHref}" class="nav-phone" aria-label="Call clinic">
              ${ICONS.phone}
              <span>${DATA.contact.phoneDisplay}</span>
            </a>
            <a href="appointment.html" class="btn btn--primary btn--sm">
              Book Appointment
              ${ICONS.arrowRight}
            </a>
            <button type="button" class="nav-toggle" id="nav-toggle" aria-label="Open menu" aria-expanded="false">
              ${ICONS.menu}
            </button>
          </div>
        </div>
      </header>
      <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
        <div class="mobile-drawer__backdrop" data-close-drawer></div>
        <div class="mobile-drawer__panel" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <div class="mobile-drawer__head">
            <a href="index.html" class="brand">
              <span class="brand__mark">${ICONS.tooth}</span>
              <span class="brand__text">
                <span class="brand__name">Bhavesh Dental</span>
                <span class="brand__sub">Varanasi</span>
              </span>
            </a>
            <button type="button" class="mobile-drawer__close" data-close-drawer aria-label="Close menu">
              ${ICONS.close}
            </button>
          </div>
          <nav class="mobile-drawer__nav">${drawerLinksHtml}</nav>
          <div class="mobile-drawer__cta">
            <a href="appointment.html" class="btn btn--primary">Book Appointment</a>
            <a href="${waLink()}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp">
              ${ICONS.whatsapp}
              Chat on WhatsApp
            </a>
            <a href="${DATA.contact.phoneHref}" class="btn btn--outline">
              ${ICONS.phone}
              ${DATA.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    `;

    // Drawer controls
    const toggle = document.getElementById("nav-toggle");
    const drawer = document.getElementById("mobile-drawer");
    const setDrawer = (open) => {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    };
    toggle?.addEventListener("click", () => setDrawer(true));
    drawer?.querySelectorAll("[data-close-drawer]").forEach((el) => el.addEventListener("click", () => setDrawer(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) setDrawer(false);
    });

    // Header scroll shadow
    const header = document.getElementById("site-header");
    const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer-mount");
    if (!mount) return;

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand">
                <span class="brand__mark">${ICONS.tooth}</span>
                <span class="brand__text">
                  <span class="brand__name">Bhavesh Dental Care</span>
                  <span class="brand__sub">&amp; Implant Centre</span>
                </span>
              </a>
              <p class="footer-desc">
                Delivering ethical, comfortable, and modern dentistry in Pandeypur, Varanasi. Led by ${DATA.doctor.name}, specializing in Dental Implants, Painless Root Canal Treatment, Orthodontics, and Cosmetic Smile Design.
              </p>
            </div>
            <div class="footer-col">
              <h4>Quick Links</h4>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About &amp; Doctor</a></li>
                <li><a href="services.html">All Treatments</a></li>
                <li><a href="virtual-tour.html">360° Virtual Tour</a></li>
                <li><a href="gallery.html">Clinic Gallery</a></li>
                <li><a href="appointment.html">Book Appointment</a></li>
                <li><a href="contact.html">Contact &amp; Directions</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Key Treatments</h4>
              <ul class="footer-links">
                <li><a href="services.html#dental-implants">Dental Implants</a></li>
                <li><a href="services.html#restorative-dentistry">Root Canal Treatment (RCT)</a></li>
                <li><a href="services.html#orthodontics">Braces &amp; Clear Aligners</a></li>
                <li><a href="services.html#cosmetic-dentistry">Teeth Whitening &amp; Veneers</a></li>
                <li><a href="services.html#pediatric-dentistry">Pediatric Dentistry</a></li>
                <li><a href="services.html#advanced-treatments">Laser Dentistry &amp; DSD</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Clinic Information</h4>
              <ul class="footer-contact">
                <li>${ICONS.pin}<span>${DATA.address.full}</span></li>
                <li>${ICONS.phone}<a href="${DATA.contact.phoneHref}">${DATA.contact.phoneDisplay}</a></li>
                <li>${ICONS.clock}<span>Morning: 10:00 AM – 2:00 PM<br>Evening: 5:00 PM – 9:00 PM<br>Walk-ins Welcome</span></li>
              </ul>
              <div style="margin-top: 18px;">
                <a href="${waLink()}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--sm">
                  ${ICONS.whatsapp}
                  WhatsApp Appointment
                </a>
              </div>
            </div>
          </div>
          <div class="footer-bottom">
            <span>&copy; ${new Date().getFullYear()} ${DATA.name}. All rights reserved.</span>
            <span>Opposite Maruka Maa Mandir, Pandeypur, Varanasi</span>
          </div>
        </div>
      </footer>
      <a href="${waLink()}" target="_blank" rel="noopener noreferrer" class="wa-float" aria-label="Chat with Bhavesh Dental Care on WhatsApp">
        ${ICONS.whatsapp}
        <span class="wa-float__label">WhatsApp Us</span>
      </a>
      <nav class="mobile-bottom-bar" aria-label="Quick clinic actions">
        <a href="${DATA.contact.phoneHref}" class="mobile-bottom-bar__item">
          ${ICONS.phone}
          <span>Call</span>
        </a>
        <a href="${waLink()}" target="_blank" rel="noopener noreferrer" class="mobile-bottom-bar__item mobile-bottom-bar__item--wa">
          ${ICONS.whatsapp}
          <span>WhatsApp</span>
        </a>
        <a href="virtual-tour.html" class="mobile-bottom-bar__item">
          ${ICONS.compass}
          <span>360° Tour</span>
        </a>
        <a href="appointment.html" class="mobile-bottom-bar__item mobile-bottom-bar__item--book">
          ${ICONS.calendar}
          <span>Book</span>
        </a>
      </nav>
    `;
  }

  /* ------------------------------------------------------------------------
     Services Catalog Page Renderer & Filter
     ------------------------------------------------------------------------ */
  function initServicesCatalog() {
    const sidebar = document.getElementById("catalog-filters");
    const listEl = document.getElementById("catalog-list");
    const searchInput = document.getElementById("service-search");
    if (!sidebar || !listEl) return;

    let activeCategory = "all";
    let query = "";

    const totalTreatments = DATA.serviceCategories.reduce((sum, c) => sum + c.treatments.length, 0);

    function renderFilters() {
      const buttons = [
        `<button type="button" class="filter-btn${activeCategory === "all" ? " is-active" : ""}" data-cat="all">
          <span>All Treatments</span>
          <span class="filter-btn__count">${totalTreatments}</span>
        </button>`
      ];
      DATA.serviceCategories.forEach((cat) => {
        buttons.push(`
          <button type="button" class="filter-btn${activeCategory === cat.id ? " is-active" : ""}" data-cat="${cat.id}">
            <span>${cat.title}</span>
            <span class="filter-btn__count">${cat.treatments.length}</span>
          </button>
        `);
      });
      sidebar.innerHTML = `<div class="catalog-sidebar__title">Treatment Categories</div>${buttons.join("")}`;
      sidebar.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCategory = btn.dataset.cat;
          renderFilters();
          renderList();
        });
      });
    }

    function renderList() {
      const q = query.trim().toLowerCase();
      const blocks = DATA.serviceCategories
        .filter((cat) => activeCategory === "all" || cat.id === activeCategory)
        .map((cat) => {
          const matching = cat.treatments.filter((t) =>
            !q ||
            t.name.toLowerCase().includes(q) ||
            t.desc.toLowerCase().includes(q) ||
            cat.title.toLowerCase().includes(q)
          );
          if (matching.length === 0) return "";
          const items = matching.map((t) => {
            const msg = `Hello Bhavesh Dental Care & Implant Centre, I would like to inquire about ${t.name} (${cat.title}).`;
            return `
              <div class="treatment-item">
                <div>
                  <h4>${t.name}</h4>
                  <p>${t.desc}</p>
                </div>
                <a href="${waLink(msg)}" target="_blank" rel="noopener noreferrer" class="treatment-item__action">
                  Book on WhatsApp ${ICONS.arrowRight}
                </a>
              </div>
            `;
          }).join("");

          return `
            <article class="category-block" id="${cat.id}">
              <div class="category-block__head">
                <div>
                  <h3>${cat.title}</h3>
                  <p>${cat.subtitle}</p>
                </div>
                <a href="appointment.html?service=${encodeURIComponent(cat.title)}" class="btn btn--outline btn--sm">
                  Request Slot
                </a>
              </div>
              <div class="treatment-list">${items}</div>
            </article>
          `;
        })
        .filter(Boolean)
        .join("");

      listEl.innerHTML = blocks || `
        <div class="category-block" style="text-align:center;padding:48px 24px;">
          <h3>No matching treatments found</h3>
          <p>Try searching for implants, root canal, braces, whitening, or contact us directly on WhatsApp.</p>
          <a href="${waLink()}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--sm">Ask on WhatsApp</a>
        </div>
      `;
    }

    // Check hash on load
    const hashId = window.location.hash.replace("#", "");
    if (hashId && DATA.serviceCategories.some((c) => c.id === hashId)) {
      activeCategory = hashId;
    }

    searchInput?.addEventListener("input", (e) => {
      query = e.target.value;
      renderList();
    });

    renderFilters();
    renderList();
  }

  /* ------------------------------------------------------------------------
     Appointment Request Form (GMB Hours + Services -> WhatsApp Payload)
     ------------------------------------------------------------------------ */
  function initAppointmentForm() {
    const form = document.getElementById("appointment-form");
    if (!form) return;

    const dateInput = document.getElementById("appt-date");
    const sessionTabs = document.querySelectorAll("[data-session]");
    const slotSelect = document.getElementById("appt-slot");
    const categorySelect = document.getElementById("appt-category");
    const procedureSelect = document.getElementById("appt-procedure");
    const successBox = document.getElementById("booking-success");
    const summaryPre = document.getElementById("booking-summary");
    const waSendBtn = document.getElementById("booking-wa-link");
    const copyBtn = document.getElementById("booking-copy-btn");

    // Set min date to today
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    if (dateInput) {
      dateInput.min = `${yyyy}-${mm}-${dd}`;
      if (!dateInput.value) dateInput.value = `${yyyy}-${mm}-${dd}`;
    }

    let currentSession = "morning";

    function populateSlots(sessionKey) {
      currentSession = sessionKey;
      const session = DATA.hours.sessions[sessionKey];
      slotSelect.innerHTML = session.slots
        .map((slot) => `<option value="${slot} (${session.label})">${slot} — ${session.label}</option>`)
        .join("");
      sessionTabs.forEach((tab) => {
        tab.classList.toggle("is-active", tab.dataset.session === sessionKey);
      });
    }

    sessionTabs.forEach((tab) => {
      tab.addEventListener("click", () => populateSlots(tab.dataset.session));
    });
    populateSlots("morning");

    // Populate service categories and dependent treatments
    categorySelect.innerHTML = [
      `<option value="">Select a treatment category</option>`,
      ...DATA.serviceCategories.map((c) => `<option value="${c.title}">${c.title}</option>`)
    ].join("");

    function populateProcedures(catTitle) {
      const cat = DATA.serviceCategories.find((c) => c.title === catTitle);
      if (!cat) {
        procedureSelect.innerHTML = `<option value="General Consultation & Check-up">General Consultation & Check-up (₹100)</option>`;
        return;
      }
      procedureSelect.innerHTML = [
        `<option value="Consultation — ${cat.title}">General Consultation (${cat.title})</option>`,
        ...cat.treatments.map((t) => `<option value="${t.name}">${t.name}</option>`)
      ].join("");
    }

    categorySelect.addEventListener("change", () => populateProcedures(categorySelect.value));

    // Preselect from query parameter (?service=...)
    const params = new URLSearchParams(window.location.search);
    const preService = params.get("service");
    if (preService) {
      const match = DATA.serviceCategories.find((c) => c.title.toLowerCase() === preService.toLowerCase());
      if (match) {
        categorySelect.value = match.title;
        populateProcedures(match.title);
      }
    } else {
      populateProcedures("");
    }

    function setFieldError(id, hasError) {
      const wrapper = document.getElementById(id)?.closest(".field");
      if (wrapper) wrapper.classList.toggle("has-error", hasError);
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("appt-name").value.trim();
      const phone = document.getElementById("appt-phone").value.replace(/\D/g, "");
      const email = document.getElementById("appt-email").value.trim();
      const patientType = document.getElementById("appt-type").value;
      const date = dateInput.value;
      const slot = slotSelect.value;
      const category = categorySelect.value;
      const procedure = procedureSelect.value;
      const notes = document.getElementById("appt-notes").value.trim();

      let invalid = false;
      setFieldError("appt-name", name.length < 2);
      if (name.length < 2) invalid = true;

      const phoneValid = phone.length >= 10 && phone.length <= 12;
      setFieldError("appt-phone", !phoneValid);
      if (!phoneValid) invalid = true;

      setFieldError("appt-date", !date);
      if (!date) invalid = true;

      setFieldError("appt-category", !category);
      if (!category) invalid = true;

      if (invalid) return;

      const formattedDate = new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      });

      const lines = [
        "Hello Bhavesh Dental Care & Implant Centre,",
        "",
        "I would like to request an appointment with the following details:",
        `• Patient Name: ${name}`,
        `• Phone Number: ${phone}`,
        email ? `• Email: ${email}` : null,
        `• Visit Type: ${patientType}`,
        `• Preferred Date: ${formattedDate}`,
        `• Preferred Time: ${slot}`,
        `• Service Category: ${category}`,
        `• Specific Treatment: ${procedure}`,
        notes ? `• Concern / Notes: ${notes}` : null,
        "",
        "Please confirm slot availability at your earliest convenience. Thank you."
      ].filter((line) => line !== null);

      const message = lines.join("\n");
      const url = waLink(message);

      summaryPre.textContent = message;
      waSendBtn.href = url;
      successBox.classList.add("is-visible");
      successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });

      // Copy handler
      copyBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(message);
          copyBtn.textContent = "Copied!";
          setTimeout(() => { copyBtn.textContent = "Copy Request"; }, 2200);
        } catch {
          copyBtn.textContent = "Copy manually above";
        }
      };
    });
  }

  /* ------------------------------------------------------------------------
     Gallery Filters & Lightbox Modal
     ------------------------------------------------------------------------ */
  function initGallery() {
    const filterBtns = document.querySelectorAll("[data-gallery-filter]");
    const items = document.querySelectorAll("[data-gallery-cat]");
    const modal = document.getElementById("lightbox-modal");
    if (!items.length || !modal) return;

    const modalImg = document.getElementById("lightbox-img");
    const modalCap = document.getElementById("lightbox-caption");

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.galleryFilter;
        filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        items.forEach((item) => {
          const show = filter === "all" || item.dataset.galleryCat === filter;
          item.style.display = show ? "" : "none";
        });
      });
    });

    items.forEach((item) => {
      item.addEventListener("click", () => {
        const img = item.querySelector("img");
        const title = item.querySelector("strong")?.textContent || "";
        modalImg.src = img.src;
        modalImg.alt = img.alt;
        modalCap.textContent = title;
        modal.classList.add("is-open");
        document.body.style.overflow = "hidden";
      });
    });

    const closeModal = () => {
      modal.classList.remove("is-open");
      document.body.style.overflow = "";
    };
    modal.querySelector("[data-close-modal]")?.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });
  }

  /* ------------------------------------------------------------------------
     Video Walkthrough Modal (Homepage)
     ------------------------------------------------------------------------ */
  function initVideoModal() {
    const triggers = document.querySelectorAll("[data-open-video]");
    const modal = document.getElementById("video-modal");
    if (!triggers.length || !modal) return;

    const iframe = document.getElementById("video-modal-frame");
    const closeModal = () => {
      modal.classList.remove("is-open");
      iframe.src = "";
      document.body.style.overflow = "";
    };

    triggers.forEach((btn) => {
      btn.addEventListener("click", () => {
        const url = btn.dataset.openVideo;
        iframe.src = url + (url.includes("?") ? "&" : "?") + "autoplay=1&rel=0";
        modal.classList.add("is-open");
        document.body.style.overflow = "hidden";
      });
    });

    modal.querySelector("[data-close-modal]")?.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });
  }

  /* ------------------------------------------------------------------------
     FAQ Accordion
     ------------------------------------------------------------------------ */
  function initFaqs() {
    const mount = document.getElementById("faq-mount");
    if (mount && DATA.faqs) {
      mount.innerHTML = DATA.faqs.map((item, idx) => `
        <div class="faq-item${idx === 0 ? " is-open" : ""}">
          <button type="button" class="faq-item__q" aria-expanded="${idx === 0}">
            <span>${item.q}</span>
            ${ICONS.chevronDown}
          </button>
          <div class="faq-item__a">${item.a}</div>
        </div>
      `).join("");
    }

    document.querySelectorAll(".faq-item__q").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const willOpen = !item.classList.contains("is-open");
        document.querySelectorAll(".faq-item").forEach((other) => {
          other.classList.remove("is-open");
          other.querySelector(".faq-item__q")?.setAttribute("aria-expanded", "false");
        });
        item.classList.toggle("is-open", willOpen);
        btn.setAttribute("aria-expanded", String(willOpen));
      });
    });
  }

  /* ------------------------------------------------------------------------
     Quick WhatsApp Inquiry Form (Contact Page)
     ------------------------------------------------------------------------ */
  function initContactQuickForm() {
    const form = document.getElementById("quick-contact-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("qc-name").value.trim();
      const phone = document.getElementById("qc-phone").value.trim();
      const message = document.getElementById("qc-message").value.trim();
      if (!name || !message) return;

      const text = [
        "Hello Bhavesh Dental Care & Implant Centre,",
        "",
        `Name: ${name}`,
        phone ? `Phone: ${phone}` : null,
        `Inquiry: ${message}`
      ].filter(Boolean).join("\n");

      window.open(waLink(text), "_blank", "noopener,noreferrer");
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal
     ------------------------------------------------------------------------ */
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Before / After Interactive Comparison Slider
     ------------------------------------------------------------------------ */
  function initBeforeAfterSlider() {
    document.querySelectorAll("[data-ba-slider]").forEach((slider) => {
      const range = slider.querySelector(".ba-slider__range");
      if (!range) return;
      const update = (val) => {
        const clamped = Math.max(4, Math.min(96, Number(val)));
        slider.style.setProperty("--ba-pos", `${clamped}%`);
      };
      range.addEventListener("input", () => update(range.value));
      update(range.value || 52);
    });
  }

  /* ------------------------------------------------------------------------
     Initialize All Modules
     ------------------------------------------------------------------------ */
  renderHeader();
  renderFooter();
  initServicesCatalog();
  initAppointmentForm();
  initGallery();
  initVideoModal();
  initFaqs();
  initContactQuickForm();
  initBeforeAfterSlider();
  initReveal();
})();
