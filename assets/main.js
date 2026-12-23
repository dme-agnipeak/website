/* ============================================================
   VINAYAK AGNIPEAK LLP — shared site behaviour
   ============================================================ */

/* ----- Mobile nav ----- */
var burger = document.getElementById('burger');
if (burger) {
  burger.addEventListener('click', function () {
    document.querySelector('.nav').classList.toggle('nav-open');
  });
}

/* ----- Reveal on scroll ----- */
(function () {
  var els = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (e) { e.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.14 });
  els.forEach(function (e) { io.observe(e); });
})();

/* ----- Animated counters (hero stats) ----- */
(function () {
  var counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  var run = function (el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    var dur = 1400, start = null;
    var step = function (ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-IN') + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (!('IntersectionObserver' in window)) { counters.forEach(run); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
    });
  }, { threshold: 0.6 });
  counters.forEach(function (c) { io.observe(c); });
})();

/* ----- Hero lighter: click to ignite / extinguish ----- */
var heroLighter = document.getElementById('heroLighter');
if (heroLighter) {
  var lit = true;
  heroLighter.addEventListener('click', function () {
    heroLighter.classList.add('igniting');
    setTimeout(function () { heroLighter.classList.remove('igniting'); }, 520);
    lit = !lit;
    if (lit) {
      /* small spark delay before the flame appears — feels mechanical */
      setTimeout(function () {
        heroLighter.classList.remove('flame-unlit');
        heroLighter.classList.add('flame-lit');
      }, 240);
    } else {
      heroLighter.classList.remove('flame-lit');
      heroLighter.classList.add('flame-unlit');
    }
  });
}

/* ----- Contact form → WhatsApp / Email ----- */
function sendWhatsApp() {
  var name = (document.getElementById('cf_name') || {}).value || '';
  var comp = (document.getElementById('cf_comp') || {}).value || '';
  var msg  = (document.getElementById('cf_msg')  || {}).value || '';
  var text = 'Hello Vinayak Agnipeak LLP,%0A%0AName: ' + encodeURIComponent(name) +
             '%0ACompany: ' + encodeURIComponent(comp) +
             '%0A%0A' + encodeURIComponent(msg || 'I would like to enquire about your lighter products.');
  window.open('https://wa.me/918178368060?text=' + text, '_blank');
}
function sendEmail() {
  var name = (document.getElementById('cf_name') || {}).value || '';
  var comp = (document.getElementById('cf_comp') || {}).value || '';
  var msg  = (document.getElementById('cf_msg')  || {}).value || '';
  var body = 'Name: ' + name + '%0D%0ACompany: ' + comp + '%0D%0A%0D%0A' + (msg || 'I would like to enquire about your lighter products.');
  window.location.href = 'mailto:sales@agnipeak.com?subject=' + encodeURIComponent('Product Enquiry — ' + (comp || name)) + '&body=' + body;
}

/* ----- Footer year ----- */
var yr = document.getElementById('year');
if (yr) yr.textContent = new Date().getFullYear();

/* ============================================================
   v3 — FUTURISTIC UPGRADES
   ============================================================ */

/* ----- Floating embers in hero ----- */
(function () {
  var host = document.getElementById('embers');
  if (!host) return;
  for (var i = 0; i < 16; i++) {
    var e = document.createElement('i');
    e.style.left = (4 + Math.random() * 92) + '%';
    e.style.setProperty('--dx', (Math.random() * 90 - 45) + 'px');
    e.style.animationDuration = (6 + Math.random() * 7) + 's';
    e.style.animationDelay = (Math.random() * 8) + 's';
    e.style.width = e.style.height = (4 + Math.random() * 5) + 'px';
    host.appendChild(e);
  }
})();

/* ----- 3D tilt on product cards ----- */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.prod-card').forEach(function (card) {
    card.addEventListener('pointermove', function (ev) {
      var r = card.getBoundingClientRect();
      var x = (ev.clientX - r.left) / r.width - 0.5;
      var y = (ev.clientY - r.top) / r.height - 0.5;
      card.style.transform = 'translateY(-8px) rotateX(' + (-y * 7) + 'deg) rotateY(' + (x * 9) + 'deg)';
    });
    card.addEventListener('pointerleave', function () { card.style.transform = ''; });
  });
})();

/* ----- Ignition process stepper ----- */
(function () {
  var stage = document.getElementById('procStage');
  if (!stage) return;
  var steps = Array.prototype.slice.call(document.querySelectorAll('.pstep'));
  var cur = 0, timer = null, DUR = 3200;
  document.documentElement.style.setProperty('--pdur', DUR + 'ms');
  function setStep(n, resume) {
    cur = n;
    stage.className = stage.className.replace(/\bpst\d\b/g, '').trim();
    stage.classList.add('pst' + (n + 1));
    steps.forEach(function (s, i) {
      s.classList.toggle('act', i === n);
      s.classList.toggle('done', i < n);
    });
    if (timer) clearTimeout(timer);
    if (resume !== false) timer = setTimeout(function () { setStep((cur + 1) % steps.length); }, DUR);
  }
  steps.forEach(function (s, i) {
    s.addEventListener('click', function () { setStep(i); });
  });
  /* start only when visible */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { setStep(0); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(stage);
  } else setStep(0);
})();

/* ----- Bulk enquiry form: opens WhatsApp with the details filled in ----- */
function bulkPieces() {
  var q = parseInt(document.getElementById('bk_qty').value, 10) || 0;
  return q * (document.getElementById('bk_unit').selectedIndex === 0 ? 1000 : 50);
}
function sendBulk(ev) {
  ev.preventDefault();
  var v = function (id) { return document.getElementById(id).value.trim(); };
  var text = 'Hello Agni Peak, please send me a bulk price.\n\nName: ' + v('bk_name') + '\nMobile: ' + v('bk_mob') +
    '\nCity: ' + (v('bk_city') || '-') + '\nQuantity: ' + v('bk_qty') + ' ' + v('bk_unit').split(' (')[0].toLowerCase() +
    ' (' + bulkPieces().toLocaleString('en-IN') + ' lighters)';
  window.open('https://wa.me/918178368060?text=' + encodeURIComponent(text), '_blank');
  return false;
}
(function () {
  var out = document.getElementById('bk_out');
  if (!out) return;
  var up = function () { out.textContent = bulkPieces().toLocaleString('en-IN') + ' lighters'; };
  ['bk_qty', 'bk_unit'].forEach(function (id) { document.getElementById(id).addEventListener('input', up); });
  up();
})();

/* ----- Colour viewer ----- */
(function () {
  var st = document.getElementById('vStage');
  if (!st) return;
  var img = document.getElementById('vImg'), nm = document.getElementById('vName'), fire = document.getElementById('vFire');
  document.querySelectorAll('.v-dot').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.v-dot').forEach(function (o) { o.classList.toggle('on', o === b); o.setAttribute('aria-pressed', o === b); });
      img.src = 'assets/img/transparent-lighter-' + b.dataset.c + '.webp';
      img.alt = 'Agni Peak transparent ' + b.dataset.c + ' lighter, front view';
      nm.textContent = b.dataset.n;
    });
  });
  fire.addEventListener('click', function () {
    fire.querySelector('span').textContent = st.classList.toggle('lit') ? 'Flame off' : 'Light it';
  });
})();

/* ----- Photo gallery ----- */
(function () {
  var g = document.getElementById('gal');
  if (!g) return;
  var go = function (d) { g.scrollBy({ left: d * (g.firstElementChild.offsetWidth + 20), behavior: 'smooth' }); };
  document.querySelectorAll('.gbtn').forEach(function (b) { b.addEventListener('click', function () { go(+b.dataset.g); }); });
})();

/* ----- Play the film only while it is on screen ----- */
(function () {
  var v = document.querySelector('.film video');
  if (!v) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { v.autoplay = false; v.pause(); v.controls = true; return; }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { if (e[0].isIntersecting) { var p = v.play(); if (p) p.catch(function () {}); } else v.pause(); }).observe(v);
})();

