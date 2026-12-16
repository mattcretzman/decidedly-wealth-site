/* Ad measurement for decidedlyvaluation.com (RJ's valuation tool).
   Loaded by ONE line in the tool's pages: <script src="https://decidedlywealth.com/valuation-tracking.js" defer></script>
   - Google Ads tag (AW-18360721058) + LinkedIn Insight tag (partner 10344852) + Microsoft Ads UET tag (97294196):
     page visits, for ad reporting and retargeting.
   - One Google Ads conversion "Valuation Tool Lead (decidedlyvaluation.com)" and one LinkedIn conversion
     "Valuation tool lead (decidedlyvaluation.com)" (30650516) when the report opens (the tool adds body.rpt-open).
     Microsoft Ads gets UET event action 'valuation_lead' (goal 'Valuation tool lead (decidedlyvaluation.com)') at the same moment.
   Sends no answers, names or emails: only that a report opened. Owner: Stormbreaker Digital for Decidedly Wealth. */
(function () {
  if (window.__dwValTrk) return; window.__dwValTrk = 1;
  var AW = 'AW-18360721058', SEND_TO = 'AW-18360721058/7hhfCOGjmb4dEKK9ibNE', LI = '10344852', LI_CONV = 30650516;
  var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + AW;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { dataLayer.push(arguments); };
  gtag('js', new Date()); gtag('config', AW);
  window._linkedin_partner_id = LI; window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
  window._linkedin_data_partner_ids.push(LI);
  if (!window.lintrk) { window.lintrk = function (a, b) { window.lintrk.q.push([a, b]); }; window.lintrk.q = []; }
  var l = document.createElement('script'); l.async = true; l.src = 'https://snap.licdn.com/li.lms-analytics/insight.min.js';
  document.head.appendChild(l);
  window.uetq = window.uetq || [];
  var u = document.createElement('script'); u.async = true; u.src = 'https://bat.bing.com/bat.js';
  u.onload = function () { var o = { ti: '97294196', enableAutoSpaLoad: true }; o.q = window.uetq; window.uetq = new UET(o); window.uetq.push('pageLoad'); };
  document.head.appendChild(u);
  var fired = false;
  function check() {
    if (fired || !document.body || !document.body.classList.contains('rpt-open')) return;
    fired = true; gtag('event', 'conversion', { send_to: SEND_TO });
    window.lintrk('track', { conversion_id: LI_CONV });
    window.uetq = window.uetq || []; window.uetq.push('event', 'valuation_lead', { event_category: 'lead', event_label: location.hostname + location.pathname });
  }
  function watch() { check(); new MutationObserver(check).observe(document.body, { attributes: true, attributeFilter: ['class'] }); }
  if (document.body) watch(); else document.addEventListener('DOMContentLoaded', watch);
})();
