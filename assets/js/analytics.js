/**
 * LeadFlow CRM — Mock Analytics Tracker
 *
 * Purpose: Demonstrates event tracking architecture for a SaaS landing page.
 *
 * Tracked events (documented here and in README):
 *  CTA       | click        | hero-primary, nav-cta, final-cta-primary, final-cta-demo, etc.
 *  UI        | dismiss-announcement
 *  Form      | submit       | trial-signup (value: 1)
 *  Form      | error        | comma-separated invalid field names
 *  Pricing   | plan-click   | pricing-starter, pricing-growth, pricing-enterprise
 *  Pricing   | billing-toggle | monthly, annual
 *  FAQ       | open         | question text
 *
 * In production replace the track() body with your analytics service call:
 *  - Google Analytics 4: gtag('event', action, { event_category: category, event_label: label })
 *  - Segment: analytics.track(action, { category, label, value })
 *  - Plausible: plausible(action, { props: { category, label } })
 *
 * Events are stored in localStorage['lf_analytics'] (capped at 100) so you can
 * inspect them in DevTools → Application → Local Storage for demo purposes.
 */

(function (global) {
  "use strict";

  const STORAGE_KEY = "lf_analytics";
  const MAX_EVENTS  = 100;

  function getStored() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function persist(events) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(events)); } catch { /* storage full */ }
  }

  /**
   * Track a single event.
   * @param {string} category  - High-level group (e.g. "CTA", "Form", "Pricing", "FAQ")
   * @param {string} action    - Specific interaction (e.g. "click", "submit", "open")
   * @param {string} [label]   - Additional context (e.g. "hero-primary", question text)
   * @param {number} [value]   - Optional numeric value (e.g. 1 for a conversion)
   */
  function track(category, action, label, value) {
    const event = {
      id:        Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      timestamp: new Date().toISOString(),
      page:      global.location.pathname,
      category,
      action,
      label:  label  !== undefined ? String(label) : null,
      value:  value  !== undefined ? Number(value) : null,
    };

    const stored = getStored();
    stored.push(event);
    if (stored.length > MAX_EVENTS) stored.splice(0, stored.length - MAX_EVENTS);
    persist(stored);

    /* Dev-friendly coloured console output ─────────────────────── */
    console.log(
      "%c[LeadFlow Analytics]%c %s › %s%c %s",
      "color:#6366f1;font-weight:700;",
      "color:#1e293b;",
      category, action,
      "color:#94a3b8;font-size:11px;",
      [label, value !== null && value !== undefined ? `(${value})` : ""].filter(Boolean).join(" ")
    );

    /* Emit DOM event for tag manager / GTM integration ──────────── */
    global.dispatchEvent(new CustomEvent("lf:track", { detail: event }));

    /* Production hook (uncomment and replace as needed):
    if (typeof gtag === "function") {
      gtag("event", action, {
        event_category: category,
        event_label:    label,
        value:          value,
      });
    } */
  }

  /* Public API ──────────────────────────────────────────────────── */
  global.LeadFlowAnalytics = {
    track,
    getEvents:   getStored,
    clearEvents: function () { localStorage.removeItem(STORAGE_KEY); },
  };

})(window);
