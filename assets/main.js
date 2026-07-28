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

/* ----- Custom colour lab ----- */
(function () {
  function clamp(v){return Math.max(0,Math.min(255,Math.round(v)))}
  function mix(hex, w) { /* w>0 lighten toward white, w<0 darken */
    var h = hex.replace('#',''); if (h.length===3) h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
    var r=parseInt(h.substr(0,2),16), g=parseInt(h.substr(2,2),16), b=parseInt(h.substr(4,2),16);
    var t = w>0?255:0, a=Math.abs(w);
    r=clamp(r+(t-r)*a); g=clamp(g+(t-g)*a); b=clamp(b+(t-b)*a);
    return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);
  }
  window.setCustomColor = function (hex) {
    var st = document.getElementById('ccStage');
    if (!st) return;
    st.style.setProperty('--ccd', mix(hex,-0.18));
    st.style.setProperty('--cc',  mix(hex, 0.3));
    st.style.setProperty('--ccl', mix(hex, 0.68));
    var hx = document.getElementById('ccHex'); if (hx) hx.textContent = hex.toUpperCase();
    var inp = document.getElementById('ccInput'); if (inp && inp.value.toLowerCase()!==hex.toLowerCase()) inp.value = hex;
  };
})();

/* ============================================================
   REAL-TIME 3D LIGHTER (Three.js) — slim electronic design
   ============================================================ */
(function () {
  var mount = document.getElementById('lighter3d');
  var wrap = document.getElementById('hero3d');
  if (!mount || !wrap) return;
  if (!window.THREE) { wrap.classList.add('no-webgl'); return; }

  var renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
  catch (e) { wrap.classList.add('no-webgl'); return; }

  var W = mount.clientWidth, H = mount.clientHeight;
  renderer.setSize(W, H);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  mount.appendChild(renderer.domElement);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(32, W / H, 0.1, 60);
  camera.position.set(0, 0.35, 9.2);

  function envFace(top, bottom) {
    var c = document.createElement('canvas'); c.width = c.height = 64;
    var g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 64);
    gr.addColorStop(0, top); gr.addColorStop(1, bottom);
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    return c;
  }
  var envTex = new THREE.CubeTexture([
    envFace('#eef3f8', '#cfd9e4'), envFace('#eef3f8', '#cfd9e4'),
    envFace('#ffffff', '#eef3f8'), envFace('#b9c6d3', '#8fa2b5'),
    envFace('#f6e5d2', '#d8e1ea'), envFace('#e8eef5', '#c9d4df')
  ]);
  envTex.needsUpdate = true;
  scene.environment = envTex;

  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  var key = new THREE.DirectionalLight(0xffffff, 0.95); key.position.set(4, 6, 6); scene.add(key);
  var rim = new THREE.DirectionalLight(0xbfd8ff, 0.5); rim.position.set(-5, 2, -4); scene.add(rim);
  var flameLight = new THREE.PointLight(0xff8a2a, 0, 9); flameLight.position.set(-0.12, 3.1, 0.35); scene.add(flameLight);

  var COLORS = {
    cyan:   { tint: 0x59c9e8, deep: 0x0b85ac },
    red:    { tint: 0xf0625c, deep: 0xb5151b },
    purple: { tint: 0xb87bd6, deep: 0x7a2f9e },
    yellow: { tint: 0xe8db60, deep: 0xa8940f },
    green:  { tint: 0x6ed96c, deep: 0x189427 }
  };

  var root = new THREE.Group(); scene.add(root);
  root.position.y = -0.25;

  /* slim transparent body (subtle taper) */
  var bodyMat = new THREE.MeshPhysicalMaterial({
    color: COLORS.red.tint, transparent: true, opacity: 0.32,
    roughness: 0.05, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06,
    side: THREE.DoubleSide
  });
  var body = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.63, 3.8, 48), bodyMat);
  body.scale.z = 0.56; root.add(body);

  var baseMat = new THREE.MeshPhysicalMaterial({ color: COLORS.red.deep, roughness: 0.22, clearcoat: 0.8 });
  var base = new THREE.Mesh(new THREE.CylinderGeometry(0.63, 0.56, 0.18, 48), baseMat);
  base.scale.z = 0.56; base.position.y = -1.95; root.add(base);

  /* fuel liquid */
  var liqMat = new THREE.MeshPhysicalMaterial({ color: COLORS.red.deep, transparent: true, opacity: 0.85, roughness: 0.1, clearcoat: 0.6 });
  var liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.49, 0.53, 1.75, 40), liqMat);
  liquid.scale.z = 0.52; liquid.position.y = -0.95; root.add(liquid);

  /* internals */
  var darkPlastic = new THREE.MeshStandardMaterial({ color: 0x161d24, roughness: 0.45, metalness: 0.25 });
  var stem = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 3.3, 16), darkPlastic);
  stem.position.y = 0.25; root.add(stem);
  var refill = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 3.2, 12),
    new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, roughness: 0.2 })
  );
  refill.position.set(-0.3, 0.1, 0.06); root.add(refill);

  (function () { /* spring */
    var pts = [];
    for (var i = 0; i <= 110; i++) {
      var t = i / 110, ang = t * Math.PI * 11;
      pts.push(new THREE.Vector3(Math.cos(ang) * 0.1 + 0.33, -1.6 + t * 0.95, Math.sin(ang) * 0.06));
    }
    var spring = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 150, 0.022, 8, false),
      new THREE.MeshStandardMaterial({ color: 0x9fb0c0, metalness: 0.9, roughness: 0.3 })
    );
    root.add(spring);
  })();

  var chrome = new THREE.MeshStandardMaterial({ color: 0xd4dee6, metalness: 1, roughness: 0.15 });
  var blackHead = new THREE.MeshStandardMaterial({ color: 0x1a222a, roughness: 0.42, metalness: 0.3 });

  /* head assembly */
  var head = new THREE.Group(); head.position.y = 1.95; root.add(head);
  var collar = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.62, 0.1, 48), chrome);
  collar.scale.z = 0.58; collar.position.y = -0.28; head.add(collar);
  var housing = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.6, 0.5, 48), blackHead);
  housing.scale.z = 0.58; head.add(housing);
  /* chrome shroud (front-left) */
  var shroud = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.46, 24, 1, true), chrome);
  shroud.position.set(-0.16, 0.44, 0); shroud.scale.z = 0.85; head.add(shroud);
  for (var s = 0; s < 5; s++) {
    var slot = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.24, 0.015), blackHead);
    var a = (s / 5) * Math.PI * 2 + 0.3;
    slot.position.set(-0.16 + Math.cos(a) * 0.27, 0.44, Math.sin(a) * 0.23);
    slot.lookAt(-0.16, 0.44, 0);
    head.add(slot);
  }
  var nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.34, 14), darkPlastic);
  nozzle.position.set(-0.16, 0.46, 0); head.add(nozzle);
  /* black thumb button (rounded paddle, back-right) */
  var button = new THREE.Group();
  var bpad = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.42, 24), blackHead);
  bpad.rotation.z = Math.PI / 2; bpad.scale.y = 0.72; button.add(bpad);
  var bcap = new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), blackHead);
  bcap.scale.set(0.72, 0.5, 1); bcap.position.y = 0.14; button.add(bcap);
  button.position.set(0.52, 0.34, 0);
  head.add(button);

  /* flame */
  function flameTexture() {
    var c = document.createElement('canvas'); c.width = 128; c.height = 256;
    var g = c.getContext('2d');
    var gr = g.createRadialGradient(64, 200, 6, 64, 170, 130);
    gr.addColorStop(0, 'rgba(255,250,220,1)');
    gr.addColorStop(0.25, 'rgba(255,197,61,.95)');
    gr.addColorStop(0.55, 'rgba(242,91,4,.85)');
    gr.addColorStop(0.8, 'rgba(27,116,222,.45)');
    gr.addColorStop(1, 'rgba(27,116,222,0)');
    g.fillStyle = gr;
    g.beginPath(); g.moveTo(64, 6);
    g.bezierCurveTo(112, 96, 118, 168, 64, 244);
    g.bezierCurveTo(10, 168, 16, 96, 64, 6);
    g.fill();
    return new THREE.CanvasTexture(c);
  }
  var flameMat = new THREE.MeshBasicMaterial({ map: flameTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  var flameGroup = new THREE.Group();
  var fp1 = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.55), flameMat);
  var fp2 = fp1.clone(); fp2.rotation.y = Math.PI / 2;
  flameGroup.add(fp1); flameGroup.add(fp2);
  flameGroup.position.set(-0.16, 3.35, 0); root.add(flameGroup);

  /* sparks */
  var sparkGeo = new THREE.BufferGeometry();
  var SPN = 40, sPos = new Float32Array(SPN * 3), sVel = [];
  for (var sp = 0; sp < SPN; sp++) { sPos[sp*3]=-0.16; sPos[sp*3+1]=2.55; sPos[sp*3+2]=0; sVel.push(null); }
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  var sparkMat = new THREE.PointsMaterial({ color: 0xffd27a, size: 0.07, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  root.add(new THREE.Points(sparkGeo, sparkMat));
  var sparkLife = 0;
  function burstSparks() {
    for (var i = 0; i < SPN; i++) {
      sPos[i*3] = -0.16; sPos[i*3+1] = 2.5; sPos[i*3+2] = 0;
      sVel[i] = new THREE.Vector3((Math.random()-.5)*.08, Math.random()*.09+.02, (Math.random()-.5)*.08);
    }
    sparkGeo.attributes.position.needsUpdate = true;
    sparkMat.opacity = 1; sparkLife = 1;
  }

  (function () { /* ground shadow */
    var c = document.createElement('canvas'); c.width = c.height = 128;
    var g = c.getContext('2d');
    var gr = g.createRadialGradient(64, 64, 4, 64, 64, 62);
    gr.addColorStop(0, 'rgba(15,26,40,.36)'); gr.addColorStop(1, 'rgba(15,26,40,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    var shadow = new THREE.Mesh(new THREE.PlaneGeometry(3, 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = -2.15;
    scene.add(shadow);
  })();

  var isLit = true, ignitePress = 0;
  function setLit(v) { isLit = v; flameGroup.visible = v; flameLight.intensity = v ? 1.5 : 0; }
  setLit(true);

  window.igniteLighter = function () {
    ignitePress = 1; burstSparks();
    if (!isLit) setTimeout(function () { setLit(true); }, 230);
    else setLit(false);
  };
  renderer.domElement.addEventListener('dblclick', function(){ window.igniteLighter(); });

  window.setLighterColor = function (name, el) {
    var c = COLORS[name]; if (!c) return;
    bodyMat.color.setHex(c.tint);
    liqMat.color.setHex(c.deep);
    baseMat.color.setHex(c.deep);
    document.querySelectorAll('.h3d-controls .cdot').forEach(function (d) { d.classList.remove('sel'); });
    if (el) el.classList.add('sel');
  };

  var dragging = false, px = 0, py = 0, rotY = 0.55, rotX = 0.05, autorot = true;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  mount.addEventListener('pointerdown', function (e) { dragging = true; autorot = false; px = e.clientX; py = e.clientY; });
  window.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    rotY += (e.clientX - px) * 0.011; rotX += (e.clientY - py) * 0.006;
    rotX = Math.max(-0.5, Math.min(0.6, rotX));
    px = e.clientX; py = e.clientY;
  });
  window.addEventListener('pointerup', function () { dragging = false; setTimeout(function(){ autorot = true; }, 2600); });

  window.addEventListener('resize', function () {
    W = mount.clientWidth; H = mount.clientHeight;
    if (!W || !H) return;
    camera.aspect = W / H; camera.updateProjectionMatrix();
    renderer.setSize(W, H);
  });

  var clock = new THREE.Clock();
  function tick() {
    requestAnimationFrame(tick);
    var t = clock.getElapsedTime();
    if (autorot && !reduced) rotY += 0.0042;
    root.rotation.y = rotY; root.rotation.x = rotX;
    if (isLit) {
      var f = 1 + Math.sin(t * 21) * 0.07 + Math.sin(t * 9.3) * 0.05;
      flameGroup.scale.set(1 + Math.sin(t * 13) * 0.05, f, 1);
      flameGroup.rotation.y = t * 1.6;
      flameLight.intensity = 1.35 + Math.sin(t * 19) * 0.3;
    }
    if (ignitePress > 0) {
      ignitePress = Math.max(0, ignitePress - 0.07);
      button.position.y = 0.34 + 1.95 - 1.95 - Math.sin(ignitePress * Math.PI) * 0.13;
    }
    if (sparkLife > 0) {
      sparkLife = Math.max(0, sparkLife - 0.03);
      sparkMat.opacity = sparkLife;
      for (var i = 0; i < SPN; i++) {
        if (!sVel[i]) continue;
        sPos[i*3] += sVel[i].x; sPos[i*3+1] += sVel[i].y; sPos[i*3+2] += sVel[i].z;
        sVel[i].y -= 0.004;
      }
      sparkGeo.attributes.position.needsUpdate = true;
    }
    renderer.render(scene, camera);
  }
  tick();
})();
