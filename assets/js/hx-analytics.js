
/* ==========================================================
   HIMACHAL EXPLORER — GA4 ANALYTICS
   Measurement ID: G-0S39E0QD3H
   Tracks enquiry and booking intent, not confirmed revenue.
   ========================================================== */

(function () {
  'use strict';

  if (window.__HX_ANALYTICS_BOUND__) return;
  window.__HX_ANALYTICS_BOUND__ = true;

  function track(eventName, parameters) {
    parameters = parameters || {};

    parameters.page_location = window.location.href;
    parameters.page_title = document.title;
    parameters.page_path = window.location.pathname;

    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, parameters);
    }
  }

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href]');
    if (!link) return;

    var href = link.getAttribute('href') || '';
    var label = (
      link.innerText ||
      link.getAttribute('aria-label') ||
      link.title ||
      ''
    ).trim().slice(0, 100);

    if (/wa\.me|whatsapp/i.test(href)) {
      track('whatsapp_click', {
        link_url: href,
        link_text: label
      });
      track('contact_click', {
        contact_method: 'whatsapp',
        link_url: href
      });
      return;
    }

    if (/^tel:/i.test(href)) {
      track('phone_click', {
        link_url: href,
        link_text: label
      });
      track('contact_click', {
        contact_method: 'phone',
        link_url: href
      });
      return;
    }

    if (/^mailto:/i.test(href)) {
      track('email_click', {
        link_url: href,
        link_text: label
      });
      return;
    }

    if (/packages?\.html|booking\.html|group-pricing\.html/i.test(href)) {
      track('package_or_booking_click', {
        link_url: href,
        link_text: label
      });
      return;
    }

    if (/yui\.html|route/i.test(href)) {
      track('route_planner_click', {
        link_url: href,
        link_text: label
      });
    }
  }, true);

  document.addEventListener('submit', function (event) {
    var form = event.target;

    if (!form || form.tagName !== 'FORM') return;

    track('form_submit', {
      form_id: form.id || '',
      form_name: form.getAttribute('name') || '',
      form_action: form.getAttribute('action') ||
        window.location.pathname
    });
  }, true);

})();
