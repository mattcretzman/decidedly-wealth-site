/**
 * Decidedly Wealth Management — Google Ads Conversion Tracking
 * Fires gtag conversion events for:
 *   1. Contact form submissions (AW-18360721058/XxZFCK3bqN8cEKK9ibNE)
 *   2. Phone call clicks (AW-18360721058/IfezCODhud8cEKK9ibNE)
 *   3. Gated-article newsletter signups -> LinkedIn conversion 30650196
 *      ("DW newsletter signup (article gate)", Insight Tag 10344852), fired when
 *      #gate-form swaps to its "You're in" message.
 *   4. Decision Lab booking-link clicks (any link to app.greminders.com, incl. links the calculator adds later)
 *      -> Google Ads 'Decision Lab booking click' (AW-18360721058/DJO2CMObhsgdEKK9ibNE, secondary) + Bing UET 'booking_click'.
 *      A click is not a confirmed booking; confirmed bookings live in GReminders.
 *   Book requests are counted on books-thank-you.html and after the blog popup succeeds,
 *   never on a link click (a click on a books link is not a request).
 *
 * Include this script on every page AFTER the gtag config snippet.
 * It hooks into existing DOM elements — no changes needed to page HTML.
 */
(function() {
  'use strict';

  // Wait for DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    trackFormSubmissions();
    trackPhoneClicks();
    trackGateSignups();
    trackBookingClicks();
  }

  // 4. Decision Lab booking-link clicks (delegated, so links added after load count too)
  function trackBookingClicks() {
    document.addEventListener('click', function(e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href*="greminders.com"]') : null;
      if (!a) return;
      fireConversion('AW-18360721058/DJO2CMObhsgdEKK9ibNE', 'booking_click');
      window.uetq = window.uetq || [];
      window.uetq.push('event', 'booking_click', { event_category: 'lead', event_label: location.pathname });
    }, true);
  }

  // 3. Gated article signup (LinkedIn conversion)
  function trackGateSignups() {
    var form = document.getElementById('gate-form');
    if (!form) return;
    var fired = false;
    var observer = new MutationObserver(function() {
      if (!fired && form.textContent.indexOf("You're in") > -1) {
        fired = true;
        observer.disconnect();
        if (typeof window.lintrk === 'function') {
          window.lintrk('track', { conversion_id: 30650196 });
        }
      }
    });
    observer.observe(form, { childList: true, subtree: true });
  }

  // 1. Contact Form Submission
  function trackFormSubmissions() {
    var form = document.querySelector('.contact-form form');
    if (!form) return;

    // Intercept the existing fetch success — listen for the thank-you swap
    var observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(m) {
        if (m.type === 'childList' && form.innerHTML.indexOf('Thank you') > -1) {
          fireConversion('AW-18360721058/XxZFCK3bqN8cEKK9ibNE', 'contact_form');
          observer.disconnect();
        }
      });
    });
    observer.observe(form, { childList: true, subtree: true });
  }

  // 2. Phone Call Clicks
  function trackPhoneClicks() {
    var phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(function(link) {
      link.addEventListener('click', function() {
        fireConversion('AW-18360721058/IfezCODhud8cEKK9ibNE', 'phone_click');
      });
    });
  }

  function fireConversion(sendTo, label) {
    if (typeof gtag === 'function') {
      gtag('event', 'conversion', {
        'send_to': sendTo,
        'event_callback': function() {
          console.log('[DWM] Conversion fired: ' + label);
        }
      });
    }
  }
})();
