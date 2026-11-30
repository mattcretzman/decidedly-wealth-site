/* Decidedly Wealth: value-first industry calculator (HVAC page, Sanger's Nov 2026 plan)
 *
 * Flow: 1. the business (type, revenue, profit)  2. a few industry questions, all answerable
 * from memory  3. name, phone and email (all required)  4. the value range right away, then an
 * optional readiness score (business + personal) ending with a Decision Lab invite.
 *
 * Multiples, segments and industry questions come from exit-calculator.js (window.DW_CALC),
 * which must load first with window.CALC_FLOW = 'value-first'. Sources: ops/niche-multiples-sources.md
 * Personal readiness questions: T28 wording (Kestra APPROVED, ACR 9235274).
 */
(function(){
  'use strict';
  var D = window.DW_CALC; if (!D) return;
  var CFG = D.CONFIGS[window.CALC_INDUSTRY]; if (!CFG) return;
  var YES_GOOD = D.YES_GOOD;

  var PERSONAL = [
    { id: 'next', pillar: 'you', opts: YES_GOOD, q: 'Do you know what you want to do with your time after the sale?',
      gap: 'Life after the sale. Knowing what comes next makes the decision to sell, and its timing, much clearer.' },
    { id: 'plan', pillar: 'you', opts: YES_GOOD, q: 'Do you have a written exit plan?',
      gap: 'A written plan. It ties the business, the money and the timing together, so nothing gets decided under pressure.' },
    { id: 'family', pillar: 'family', opts: YES_GOOD, q: 'Have you talked with your spouse or family about when you exit and what comes next?',
      gap: 'Family alignment. Your exit changes life for the whole family, so these conversations belong early.' },
    { id: 'successor', pillar: 'family', opts: YES_GOOD, q: 'Is it settled who runs the business after you: family, your team, or an outside buyer?',
      gap: 'Who runs it next. Family, your team and an outside buyer each need different preparation, and the choice shapes the timeline.' }
  ];

  var $ = function(id){ return document.getElementById(id); };
  var money = function(n){ return '$' + (Math.round(n / 1e4) * 1e4).toLocaleString('en-US'); };
  var num = function(el){ return parseFloat(String(el.value).replace(/[^0-9.]/g, '')) || 0; };
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var answers = {}, pans = {}, step = 1, result = null;

  /* ---------------- Sliders (log scale) paired with the text boxes ---------------- */
  var SLIDERS = { revenue: { min: 100e3, max: 100e6 }, profit: { min: 50e3, max: 25e6 } };
  var STEPS = 1000;
  function snap(v){ var s = v < 100e3 ? 5e3 : v < 1e6 ? 10e3 : v < 10e6 ? 50e3 : 250e3; return Math.round(v / s) * s; }
  function posToVal(c, p){ return snap(c.min * Math.pow(c.max / c.min, p / STEPS)); }
  function valToPos(c, v){ return Math.round(Math.log(Math.max(c.min, Math.min(c.max, v)) / c.min) / Math.log(c.max / c.min) * STEPS); }
  function fmt(n){ return n ? n.toLocaleString('en-US') : ''; }
  Object.keys(SLIDERS).forEach(function(id){
    var box = $(id), c = SLIDERS[id], wrap = box.closest('.money'), name = box.closest('label').firstChild.textContent.trim();
    var start = num({ value: box.getAttribute('placeholder') || '0' });
    box.value = fmt(start); box.setAttribute('aria-label', name);
    var r = document.createElement('input');
    r.type = 'range'; r.min = 0; r.max = STEPS; r.step = 1; r.className = 'slider'; r.setAttribute('aria-label', name + ' slider');
    wrap.insertAdjacentElement('afterend', r);
    var paint = function(v){ r.style.setProperty('--p', (r.value / STEPS * 100) + '%'); r.setAttribute('aria-valuetext', '$' + fmt(v)); };
    r.value = valToPos(c, start); paint(start);
    r.addEventListener('input', function(){ var v = posToVal(c, +r.value); box.value = fmt(v); paint(v); live(); });
    r.addEventListener('change', function(){ live(true); });
    box.addEventListener('input', function(){ var v = num(box); box.value = v ? v.toLocaleString('en-US') : ''; r.value = valToPos(c, v); paint(v); live(); });
    box.addEventListener('change', function(){ live(true); });
  });

  function tween(el, to, render){
    var from = el._v || 0; el._v = to;
    if (reduced || from === to){ el.textContent = render(to); return; }
    var t0 = null; cancelAnimationFrame(el._raf);
    var tick = function(ts){ if (t0 === null) t0 = ts; var p = Math.min(1, (ts - t0) / 650), e = 1 - Math.pow(1 - p, 3);
      el.textContent = render(from + (to - from) * e); if (p < 1) el._raf = requestAnimationFrame(tick); };
    el._raf = requestAnimationFrame(tick);
    clearTimeout(el._to); el._to = setTimeout(function(){ el.textContent = render(to); }, 900);
  }

  /* ---------------- Build segments and question blocks ---------------- */
  CFG.segments.forEach(function(s, k){ var o = document.createElement('option'); o.value = k; o.textContent = s[0]; $('industry').appendChild(o); });
  $('industry').insertAdjacentHTML('afterbegin', '<option value="" selected disabled>Choose one</option>');
  function qBlock(box, qs, store){
    qs.forEach(function(q){
      box.insertAdjacentHTML('beforeend', '<div class="q" data-q="' + q.id + '" role="group" aria-label="' + q.q.replace(/"/g, '&quot;') + '"><p>' + q.q + '</p><div class="opts">' +
        q.opts.map(function(o, k){ return '<button type="button" aria-pressed="false" data-v="' + k + '">' + o[0] + '</button>'; }).join('') + '</div></div>');
    });
    box.querySelectorAll('.q').forEach(function(el){
      el.addEventListener('click', function(e){
        var b = e.target.closest('button'); if (!b) return;
        el.querySelectorAll('button').forEach(function(x){ x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
        b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); store[el.dataset.q] = +b.dataset.v; el.classList.remove('err');
      });
    });
  }
  qBlock($('questions'), CFG.questions, answers);
  qBlock($('pquestions'), PERSONAL, pans);

  document.querySelector('.calc-steps').insertAdjacentHTML('afterend',
    '<div class="live" id="live"><span class="live-k">Typical market range for ' + CFG.article + ' ' + CFG.noun + ' your size</span>' +
    '<b class="live-v"><span id="live-lo">$0</span> <i>to</i> <span id="live-hi">$0</span></b>' +
    '<small>Move the profit slider to see it change. Your answers in step 2 place you inside this range.</small>' +
    '<span class="sr-only" aria-live="polite" id="live-sr"></span></div>');

  function segFactor(){ var v = $('industry').value; return v === '' ? 1 : CFG.segments[+v][1]; }
  function bandFor(p){ return CFG.bands.filter(function(b){ return p < b.max; })[0]; }
  function live(announce){
    var p = num($('profit')), b = bandFor(p), f = segFactor(), lo = p * b.lo * f, hi = p * b.hi * f;
    tween($('live-lo'), lo, money); tween($('live-hi'), hi, money);
    if (announce) $('live-sr').textContent = 'Typical range ' + money(lo) + ' to ' + money(hi);
  }
  $('industry').addEventListener('change', function(){ live(true); });

  function valid(s){
    var ok = true, mark = function(el, bad){ el.closest('label').classList.toggle('err', bad); if (bad) ok = false; };
    if (s === 1){ mark($('industry'), $('industry').value === ''); mark($('profit'), num($('profit')) <= 0); }
    if (s === 2){ CFG.questions.forEach(function(q){ if (answers[q.id] === undefined){ document.querySelector('#questions [data-q="' + q.id + '"]').classList.add('err'); ok = false; } }); }
    return ok;
  }
  function go(s){
    step = s;
    document.querySelectorAll('.step').forEach(function(el){ el.classList.toggle('on', +el.dataset.step === s); });
    document.querySelectorAll('.calc-steps span').forEach(function(el, i){ el.classList.toggle('on', i < s); });
    $('bar').style.width = (Math.min(s, 4) / 4 * 100) + '%';
    $('live').hidden = s > 2;
    $('calc').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }

  /* ---------------- Model (same math as exit-calculator.js) ---------------- */
  function computeWith(ans){
    var profit = num($('profit')), seg = CFG.segments[+$('industry').value], band = bandFor(profit);
    var score = 0, pts = {};
    CFG.questions.forEach(function(q){ pts[q.id] = q.opts[ans[q.id]][1]; score += q.w * pts[q.id]; });
    score = Math.round(score);
    var lo = band.lo * seg[1], hi = band.hi * seg[1], mid = lo + (hi - lo) * score / 100;
    return { industryKey: CFG.key, industry: CFG.noun + ' (' + seg[0] + ')', profit: profit, revenue: num($('revenue')),
             score: score, pts: pts, lo: lo, hi: hi, mid: mid,
             vLo: profit * mid * 0.9, vHi: profit * mid * 1.1, vMid: profit * mid, upside: Math.max(0, profit * hi - profit * mid) };
  }
  function levers(r){
    return CFG.questions.filter(function(q){ return r.pts[q.id] < 1; }).map(function(q){
      var best = 0; q.opts.forEach(function(o, k){ if (o[1] > q.opts[best][1]) best = k; });
      var alt = {}; Object.keys(answers).forEach(function(k){ alt[k] = answers[k]; }); alt[q.id] = best;
      return { q: q, add: Math.round(computeWith(alt).vMid - r.vMid) };
    }).sort(function(a, b){ return b.add - a.add; });
  }
  function answerText(){ return CFG.questions.map(function(q){ return [q.q, q.opts[answers[q.id]][0]]; }); }

  /* ---------------- Step 4: value first ---------------- */
  function showValue(r){
    $('r-val').innerHTML = '<span id="rv-lo"></span> to <span id="rv-hi"></span>';
    tween($('rv-lo'), r.vLo, money); tween($('rv-hi'), r.vHi, money);
    var t = 'About ' + r.mid.toFixed(1) + 'x annual profit for ' + CFG.article + ' ' + CFG.noun + ' your size';
    if (CFG.revenueCheck && r.revenue > 0) t += '. For comparison, ' + CFG.revenueCheck.text + ', which would be ' +
      money(r.revenue * CFG.revenueCheck.lo) + ' to ' + money(r.revenue * CFG.revenueCheck.hi) + ' for you.';
    $('r-mult').textContent = t;
    var gaps = CFG.questions.filter(function(q){ return r.pts[q.id] < 1; })
      .sort(function(a, b){ return (b.w * (1 - r.pts[b.id])) - (a.w * (1 - r.pts[a.id])); }).slice(0, 3);
    $('gaps').innerHTML = gaps.length ? gaps.map(function(q){ return '<li>' + q.gap + '</li>'; }).join('')
      : '<li>No major gaps from these questions. A full review looks deeper at contracts, taxes, and deal structure.</li>';
    $('upside').innerHTML = r.upside > 1000
      ? '<p><strong>Readiness is worth money.</strong> If this ' + CFG.noun.split(' ').pop() + ' scored 100 instead of ' + r.score + ', the same profit points to roughly <strong>' + money(r.upside) + ' more</strong> at sale. Here is where that comes from.</p>'
      : '<p><strong>Your business is already in strong shape.</strong> From here, the biggest levers are growing profit and structuring the deal and your taxes well.</p>';
    var lv = levers(r).filter(function(l){ return l.add >= 5e3; }), top = lv.length ? lv[0].add : 1;
    $('levers-box').hidden = !lv.length;
    $('levers').innerHTML = lv.map(function(l){
      return '<li><div class="lev-row"><span>' + l.q.fix + ' could add about</span><b>' + money(l.add) + '</b></div>' +
             '<div class="lev-bar"><i style="--w:' + Math.max(6, l.add / top * 100).toFixed(1) + '%"></i></div></li>';
    }).join('');
  }

  /* ---------------- Optional readiness score ---------------- */
  function showReadiness(r){
    var avg = function(p){ var qs = PERSONAL.filter(function(q){ return q.pillar === p; });
      return Math.round(qs.reduce(function(t, q){ return t + q.opts[pans[q.id]][1]; }, 0) / qs.length * 100); };
    var you = avg('you'), fam = avg('family');
    var overall = Math.round(r.score * 0.5 + you * 0.25 + fam * 0.25);
    var c = 2 * Math.PI * 52;
    $('gfg').style.strokeDasharray = c; $('gfg').style.strokeDashoffset = c * (1 - overall / 100);
    tween($('score'), overall, function(n){ return String(Math.round(n)); });
    $('score-head').textContent = overall >= 80 ? 'Buyer ready' : overall >= 55 ? 'Getting there' : 'Early stage';
    $('score-line').textContent = overall >= 80
      ? 'You and the business have most of what a strong exit needs. The work now is protecting that value through the sale.'
      : overall >= 55
        ? 'You have a real foundation, and a few gaps that could cost you at the closing table. Most can be closed in one to three years.'
        : 'Right now there is more to put in place before a sale. The good news: these are fixable with time and a plan.';
    var row = function(name, v){ return '<div class="pil"><span>' + name + '</span><div class="pil-bar"><i style="--w:' + Math.max(4, v) + '%"></i></div><b>' + v + ' of 100</b></div>'; };
    $('pillars').innerHTML = row('Business readiness', r.score) + row('Your next chapter', you) + row('Family and successor', fam);
    var pg = PERSONAL.filter(function(q){ return q.opts[pans[q.id]][1] < 1; }).map(function(q){ return '<li>' + q.gap + '</li>'; }).join('');
    $('pgaps').innerHTML = pg || '<li>You have thought through the personal side. That puts you ahead of most owners.</li>';
    $('ready-ask').hidden = true; $('ready-qs').hidden = true; $('ready-out').hidden = false;
    if (window.gtag) gtag('event', 'exit_calc_readiness', { calc_industry: CFG.key });
  }
  $('ready-start').addEventListener('click', function(){ $('ready-ask').hidden = true; $('ready-qs').hidden = false; $('ready-qs').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); });
  $('ready-go').addEventListener('click', function(){
    var ok = true;
    PERSONAL.forEach(function(q){ if (pans[q.id] === undefined){ document.querySelector('#pquestions [data-q="' + q.id + '"]').classList.add('err'); ok = false; } });
    if (ok) showReadiness(result);
  });

  /* ---------------- Navigation + gate ---------------- */
  document.querySelectorAll('[data-next]').forEach(function(b){
    b.addEventListener('click', function(){
      if (!valid(step)) return;
      if (step === 2){ result = computeWith(answers); if (window.gtag) gtag('event', 'exit_calc_complete', { calc_industry: CFG.key }); }
      go(step + 1);
    });
  });
  document.querySelectorAll('[data-back]').forEach(function(b){ b.addEventListener('click', function(){ go(step - 1); }); });
  document.querySelector('[data-restart]').addEventListener('click', function(){ go(1); });
  live();

  var loadedAt = Date.now();
  $('gate').addEventListener('submit', function(e){
    e.preventDefault();
    var f = this, btn = f.querySelector('button');
    var phone = f.phone.value.trim();
    if (phone.replace(/\D/g, '').length < 10){ f.phone.setCustomValidity('Please enter a 10 digit phone number'); f.phone.reportValidity(); f.phone.setCustomValidity(''); return; }
    btn.textContent = 'One moment...'; btn.disabled = true;
    var reveal = function(){ go(4); showValue(result); };
    var payload = {}; Object.keys(result).forEach(function(k){ if (k !== 'pts') payload[k] = result[k]; });
    fetch('/api/exit-calculator', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ firstName: f.first.value.trim(), lastName: f.last.value.trim(), email: f.email.value.trim(), phone: phone,
                             website: f.website.value, _t: loadedAt, source: 'exit-calculator-' + CFG.key, industry: CFG.key,
                             answers: answerText(), result: payload })
    }).then(function(r){
      return r.json().then(function(j){
        if (j && j.lead){
          if (window.gtag) gtag('event', 'exit_calc_lead', { calc_industry: CFG.key });
          if (window.gtag && window.CALC_CONVERSION) gtag('event', 'conversion', { send_to: window.CALC_CONVERSION });
        }
      }).catch(function(){});
    }).then(reveal, reveal);
  });
})();
