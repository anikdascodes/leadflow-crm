(function () {
  "use strict";

  const track = (cat, act, lbl, val) =>
    window.LeadFlowAnalytics && window.LeadFlowAnalytics.track(cat, act, lbl, val);

  /* ─── Announcement bar dismiss ─────────────────────────────────── */
  const bar     = document.getElementById("announcementBar");
  const dismiss = document.getElementById("dismissAnnouncement");
  if (bar && dismiss) {
    dismiss.addEventListener("click", () => {
      bar.style.maxHeight = "0";
      bar.style.opacity   = "0";
      setTimeout(() => bar.remove(), 380);
      track("UI", "dismiss-announcement");
    });
  }

  /* ─── Navbar: shadow on scroll ──────────────────────────────────── */
  const navbar = document.getElementById("navbar");
  if (navbar) {
    const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 6);
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ─── Mobile menu toggle ────────────────────────────────────────── */
  const menuBtn    = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const open = mobileMenu.classList.toggle("hidden");
      menuBtn.setAttribute("aria-expanded", String(!open));
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ─── Smooth scroll for hash links ─────────────────────────────── */
  document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach((a) => {
    a.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      let target;
      try { target = document.querySelector(href); } catch (_) { return; }
      if (!target) return;
      e.preventDefault();
      const offset = (navbar ? navbar.offsetHeight : 0) + 8;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: "smooth" });
    });
  });

  /* ─── Billing period toggle ────────────────────────────────────── */
  const billingToggle = document.getElementById("billingToggle");
  const monthlyEls    = document.querySelectorAll(".price-monthly");
  const annualEls     = document.querySelectorAll(".price-annual");
  const savingBadge   = document.getElementById("annualSavingBadge");

  if (billingToggle) {
    billingToggle.addEventListener("click", () => {
      billingToggle.classList.toggle("on");
      const isAnnual = billingToggle.classList.contains("on");
      billingToggle.setAttribute("aria-pressed", String(isAnnual));
      monthlyEls.forEach((el) => el.classList.toggle("hidden", isAnnual));
      annualEls.forEach((el)  => el.classList.toggle("hidden", !isAnnual));
      if (savingBadge) savingBadge.classList.toggle("hidden", !isAnnual);
      track("Pricing", "billing-toggle", isAnnual ? "annual" : "monthly");
    });
  }

  /* ─── FAQ accordion ─────────────────────────────────────────────── */
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", function () {
      const item    = this.closest(".faq-item");
      const content = item.querySelector(".faq-content");
      const icon    = item.querySelector(".faq-icon");
      const wasOpen = content.classList.contains("open");

      /* Close all items */
      document.querySelectorAll(".faq-item").forEach((el) => {
        el.querySelector(".faq-content").classList.remove("open");
        el.querySelector(".faq-icon").classList.remove("open");
        el.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
      });

      /* Open the clicked item unless it was already open */
      if (!wasOpen) {
        content.classList.add("open");
        icon.classList.add("open");
        this.setAttribute("aria-expanded", "true");
        track("FAQ", "open", this.querySelector(".faq-question")?.textContent?.trim());
      }
    });
  });

  /* ─── CTA click tracking ────────────────────────────────────────── */
  document.querySelectorAll("[data-cta]").forEach((el) => {
    el.addEventListener("click", function () {
      track("CTA", "click", this.getAttribute("data-cta"));
    });
  });

  /* ─── Pricing plan click tracking ──────────────────────────────── */
  document.querySelectorAll("[data-plan]").forEach((el) => {
    el.addEventListener("click", function () {
      track("Pricing", "plan-click", this.getAttribute("data-plan"));
    });
  });

  /* ─── Trial form validation ─────────────────────────────────────── */
  const trialForm = document.getElementById("trialForm");
  const formMsg   = document.getElementById("formMessage");

  if (trialForm) {
    trialForm.addEventListener("submit", function (e) {
      e.preventDefault();
      let valid = true;
      const invalidFields = [];

      this.querySelectorAll("[required]").forEach((field) => {
        const wrap  = field.closest("[data-field]");
        const errEl = wrap?.querySelector(".field-error");
        const val   = field.value.trim();
        let fieldOk = !!val;
        if (field.type === "email" && val) fieldOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

        if (!fieldOk) {
          valid = false;
          invalidFields.push(field.name || field.id);
          field.classList.add("border-red-400");
          field.classList.remove("border-slate-300");
          if (errEl) errEl.classList.remove("hidden");
        } else {
          field.classList.remove("border-red-400");
          field.classList.add("border-slate-300");
          if (errEl) errEl.classList.add("hidden");
        }
      });

      if (valid) {
        track("Form", "submit", "trial-signup", 1);
        formMsg.innerHTML =
          '<span class="font-semibold">You\'re in!</span> Check your inbox for setup instructions.';
        formMsg.className =
          "mt-5 px-4 py-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg text-sm text-center";
        this.reset();
        this.querySelectorAll(".field-error").forEach((el) => el.classList.add("hidden"));
        this.querySelectorAll("[required]").forEach((f) => {
          f.classList.remove("border-red-400");
          f.classList.add("border-slate-300");
        });
      } else {
        track("Form", "error", invalidFields.join(","));
        formMsg.textContent = "Please complete all required fields correctly.";
        formMsg.className =
          "mt-5 px-4 py-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm text-center";
      }
    });

    /* Clear error state on re-input */
    trialForm.querySelectorAll("[required]").forEach((field) => {
      field.addEventListener("input", function () {
        if (!this.value.trim()) return;
        const wrap  = this.closest("[data-field]");
        const errEl = wrap?.querySelector(".field-error");
        this.classList.remove("border-red-400");
        this.classList.add("border-slate-300");
        if (errEl) errEl.classList.add("hidden");
      });
    });
  }

  /* ─── Scroll reveal ─────────────────────────────────────────────── */
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

  /* ─── Mobile sticky CTA: show after hero scrolled past ──────────── */
  const heroSection    = document.getElementById("hero");
  const stickyMobileCta = document.getElementById("stickyMobileCta");
  if (heroSection && stickyMobileCta) {
    const heroObs = new IntersectionObserver(
      ([entry]) => {
        const show = !entry.isIntersecting;
        stickyMobileCta.classList.toggle("visible", show);
        stickyMobileCta.setAttribute("aria-hidden", String(!show));
      },
      { threshold: 0.15 }
    );
    heroObs.observe(heroSection);
  }
})();
