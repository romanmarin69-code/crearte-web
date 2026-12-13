/* crearte. — landing */
if (window.top !== window.self) { document.documentElement.style.display = 'none'; throw new Error('crearte: embebido'); }
document.body.classList.remove('no-js');

(function () {
  'use strict';
  /* ---------- config ---------- */
  var CONFIG = {
    whatsapp: '',            // número con código de país, ej. '5493442000000'. Vacío = los botones no redirigen todavía.
    msg: '¡Hola crearte! Vengo de la web y quiero hacer una consulta.'
  };
  var yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();

  document.querySelectorAll('[data-wa]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!CONFIG.whatsapp) return;
      var plan = b.getAttribute('data-plan');
      var text = plan ? '¡Hola crearte! Quiero el Pack ' + plan + '.' : CONFIG.msg;
      window.open('https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  });

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mobile = window.innerWidth < 760 || window.innerHeight > window.innerWidth * 1.1;

  /* ---------- hero frames ---------- */
  var N = 120, set = mobile ? 'm' : 'd', frames = new Array(N), loaded = 0;
  var cv = document.getElementById('heroCv'), cx = cv.getContext('2d');
  var FOCUS = mobile ? { x: 0.447, y: 0.44 } : { x: 0.477, y: 0.44 }; // centro del pato en el último cuadro
  var cur = -1, want = 0;
  function src(i) { return 'img/hero/' + set + '/f' + String(i + 1).padStart(3, '0') + '.webp'; }
  function sizeCanvas() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(cv.clientWidth * dpr); cv.height = Math.round(cv.clientHeight * dpr);
    cur = -1; draw(want);
  }
  var fit = { s: 1, ox: 0, oy: 0, iw: 1280, ih: 720 };
  function draw(i) {
    i = Math.max(0, Math.min(N - 1, Math.round(i)));
    var im = frames[i];
    if (!im || !im.complete || !im.naturalWidth) { // nearest loaded frame
      for (var d = 1; d < N; d++) {
        var a = frames[i - d], b = frames[i + d];
        if (a && a.naturalWidth) { im = a; break; }
        if (b && b.naturalWidth) { im = b; break; }
      }
      if (!im || !im.naturalWidth) return;
    }
    if (im === cur) return; cur = im;
    var W = cv.width, H = cv.height, iw = im.naturalWidth, ih = im.naturalHeight;
    var s = Math.max(W / iw, H / ih);
    var dw = iw * s, dh = ih * s;
    // keep the duck near the centre when cropping
    var ox = Math.min(0, Math.max(W - dw, W / 2 - FOCUS.x * dw));
    var oy = Math.min(0, Math.max(H - dh, H / 2 - FOCUS.y * dh));
    fit = { s: s, ox: ox, oy: oy, iw: iw, ih: ih };
    cx.drawImage(im, ox, oy, dw, dh);
  }
  function duckScreen() { // focus point in CSS px of the canvas
    var dpr = cv.width / cv.clientWidth;
    return { x: (fit.ox + FOCUS.x * fit.iw * fit.s) / dpr, y: (fit.oy + FOCUS.y * fit.ih * fit.s) / dpr };
  }

  var ldBar = document.getElementById('ldBar'), ldDuck = document.getElementById('ldDuck'), ldPct = document.getElementById('ldPct');
  var loader = document.getElementById('loader'), started = false, NEED = 36;
  function progress() {
    var p = Math.min(1, loaded / NEED);
    ldBar.style.width = (p * 100) + '%'; ldDuck.style.left = (p * 100) + '%';
    ldPct.textContent = Math.round(p * 100) + '%';
    if (p >= 1 && !started) start();
  }
  function load(i) {
    var im = new Image(); im.decoding = 'async'; frames[i] = im;
    im.onload = im.onerror = function () { loaded++; if (i === 0 || Math.abs(i - want) < 2) { cur = -1; draw(want); } progress(); };
    im.src = src(i);
  }
  // first frames in order (needed to start), then the rest
  for (var k = 0; k < N; k++) load(k);
  setTimeout(function () { if (!started) start(); }, 7000); // never hold the page hostage

  /* ---------- smooth scroll ---------- */
  gsap.registerPlugin(ScrollTrigger);
  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href'); if (id.length < 2) return;
      var el = document.querySelector(id); if (!el) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(el, { duration: 1.6 }); else el.scrollIntoView();
    });
  });

  function start() {
    started = true;
    sizeCanvas(); layoutPortal();
    gsap.to(loader, { autoAlpha: 0, duration: 0.7, ease: 'power2.inOut', delay: 0.15, onComplete: function () { loader.remove(); } });
    if (lenis) lenis.start();
    intro();
  }

  /* ---------- nav hide/show ---------- */
  var nav = document.getElementById('nav'), lastY = 0;
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: function (s) {
    var y = s.scroll(); if (Math.abs(y - lastY) < 6) return;
    nav.classList.toggle('hide', y > lastY && y > 200); lastY = y;
  } });

  /* ---------- PORTAL: the logo on the wall, the duck is a window ---------- */
  var stage = document.getElementById('heroStage'), portal = document.getElementById('portal');
  var hole = document.getElementById('hole'), edge = document.getElementById('duckEdge'), word = document.getElementById('word');
  var paper = document.getElementById('paper'), tint = document.getElementById('paperTint'), pmR = document.getElementById('pmR');
  var LOGO = { w: 2017.28, h: 665.5 }, PW = 0, PH = 0, base = { s: 1, tx: 0, ty: 0 }, C = { x: 0, y: 0 };
  var pst = { k: 1, open: 0, t: 0 };
  function duckCenter() {
    var bb = hole.getBBox(), best = { x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 }, pt = portal.createSVGPoint ? portal.createSVGPoint() : null;
    if (pt && hole.isPointInFill) {
      // find the point of the body that is deepest inside the shape (coarse search)
      var bestD = -1;
      for (var gy = 0.25; gy <= 0.7; gy += 0.05) for (var gx = 0.2; gx <= 0.8; gx += 0.05) {
        var x = bb.x + bb.width * gx, y = bb.y + bb.height * gy, d = 0;
        pt.x = x; pt.y = y; if (!hole.isPointInFill(pt)) continue;
        for (var r = 4; r < 200; r += 4) { var ok = true;
          for (var a = 0; a < 8 && ok; a++) { pt.x = x + Math.cos(a * Math.PI / 4) * r; pt.y = y + Math.sin(a * Math.PI / 4) * r; ok = hole.isPointInFill(pt); }
          if (!ok) break; d = r; }
        if (d > bestD) { bestD = d; best = { x: x, y: y }; }
      }
    }
    return best;
  }
  function layoutPortal() {
    PW = stage.clientWidth; PH = stage.clientHeight;
    portal.setAttribute('viewBox', '0 0 ' + PW + ' ' + PH);
    [pmR, paper, tint].forEach(function (el) { el.setAttribute('width', PW); el.setAttribute('height', PH); });
    var mob = PW < 760;
    var s0 = Math.min(PW * (mob ? 0.9 : 0.74) / LOGO.w, PH * 0.42 / LOGO.h);
    base = { s: s0, tx: (PW - LOGO.w * s0) / 2, ty: PH * (mob ? 0.36 : 0.4) - LOGO.h * s0 / 2 };
    // the duck must not depend on transforms already applied
    hole.removeAttribute('transform');
    C = duckCenter();
    renderPortal();
  }
  function renderPortal() {
    var s = base.s * pst.k;
    var p0x = base.tx + C.x * base.s, p0y = base.ty + C.y * base.s;
    var px = p0x + (PW / 2 - p0x) * pst.t, py = p0y + (PH / 2 - p0y) * pst.t;
    var m = function (sc) { return 'matrix(' + sc + ',0,0,' + sc + ',' + (px - C.x * sc) + ',' + (py - C.y * sc) + ')'; };
    word.setAttribute('transform', m(s));
    edge.setAttribute('transform', m(s));
    hole.setAttribute('transform', m(s * pst.open));
  }
  layoutPortal();
  var edgeLen = 0; try { edgeLen = edge.getTotalLength(); } catch (e) {}

  /* ---------- intro on load: the yellow line draws the duck, then the window opens ---------- */
  function intro() {
    if (reduce) { pst.open = 1; renderPortal(); return; }
    var tl = gsap.timeline({ delay: 0.25 });
    if (edgeLen) { edge.style.strokeDasharray = edgeLen; edge.style.strokeDashoffset = edgeLen; tl.to(edge.style, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut' }, 0); }
    tl.from(word, { opacity: 0, duration: 0.9, ease: 'power2.out' }, 0.1)
      .to(pst, { open: 1, duration: 1.1, ease: 'expo.out', onUpdate: renderPortal }, 1.0)
      .from('#pCopy > *', { y: 26, opacity: 0, stagger: 0.09, duration: 0.9, ease: 'power3.out' }, 1.05)
      .from('#nav', { y: -30, opacity: 0, duration: 0.9, ease: 'power3.out' }, 1.1);
  }

  window.addEventListener('resize', function () { sizeCanvas(); layoutPortal(); sizeRain(); });

  /* ---------- rain in front of the lens: speed follows the scroll ---------- */
  var rain = document.getElementById('rain'), rx = rain.getContext('2d'), drops = [], rainOn = true, vel = 0;
  function sizeRain() {
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    rain.width = Math.round(rain.clientWidth * dpr); rain.height = Math.round(rain.clientHeight * dpr);
    var n = Math.round(rain.width * rain.height / 14000); drops = [];
    for (var i = 0; i < n; i++) drops.push({ x: Math.random() * rain.width, y: Math.random() * rain.height, z: 0.3 + Math.random() * 0.9 });
  }
  sizeRain();
  function tickRain() {
    if (!rainOn) return;
    var W = rain.width, H = rain.height, boost = 1 + Math.min(4, Math.abs(vel) / 900);
    rx.clearRect(0, 0, W, H);
    rx.strokeStyle = 'rgba(235,238,240,0.42)'; rx.lineCap = 'round';
    rx.beginPath();
    for (var i = 0; i < drops.length; i++) {
      var d = drops[i], len = (10 + 16 * d.z) * boost, sp = (7 + 12 * d.z) * boost;
      rx.lineWidth = d.z * 1.4;
      rx.moveTo(d.x, d.y); rx.lineTo(d.x - len * 0.12, d.y + len);
      d.y += sp; d.x -= sp * 0.12;
      if (d.y > H) { d.y = -20; d.x = Math.random() * W * 1.1; }
    }
    rx.stroke();
    vel *= 0.92;
  }
  if (!reduce) gsap.ticker.add(tickRain);

  if (reduce) { document.documentElement.classList.add('no-anim'); draw(0); buildTunnelStatic(); return; }

  /* ---------- HERO: through the duck, down the street, into the duck ---------- */
  var hudN = document.getElementById('hudN'), hudBar = document.getElementById('hudBar');
  var kinL = gsap.utils.toArray('#kin span');
  var barH = function () { var vw = window.innerWidth, vh = window.innerHeight; return vw < 760 ? vh * 0.07 : Math.max(0, (vh - vw / 2.39) / 2); };
  // initial camera: the window in the logo looks at the walker with the umbrella
  var CAM0 = (function () {
    var vw = window.innerWidth, vh = window.innerHeight, mob = vw < 760;
    var hx = base.tx + C.x * base.s, hy = base.ty + C.y * base.s;        // window centre on screen
    var tx = mob ? 0.62 : 0.7, ty = mob ? 0.7 : 0.66;                      // walker in the frame (fraction of screen)
    var sc = mob ? 1.8 : 1.75;
    return { s: sc, x: (hx - vw / 2) - (tx * vw - vw / 2) * sc, y: (hy - vh / 2) - (ty * vh - vh / 2) * sc };
  })();
  gsap.set(kinL, { '--hl': 0 }); gsap.set('#kin b', { '--ty': '110%' });
  var fr = { f: 0 };
  var htl = gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom bottom', scrub: 0.7, invalidateOnRefresh: true,
    onUpdate: function (s) { vel = s.getVelocity(); hudBar.style.height = (s.progress * 100) + '%'; hudN.textContent = String(Math.round(s.progress * 100)).padStart(2, '0'); },
    onToggle: function (s) { rainOn = s.isActive; if (!rainOn) rx.clearRect(0, 0, rain.width, rain.height); } } });
  htl
    // 1. through the duck window
    .to('#pCopy', { opacity: 0, y: -30, duration: 0.05, ease: 'power1.in' }, 0)
    .to(edge, { opacity: 0, duration: 0.05 }, 0.02)
    .to(pst, { k: 70, t: 1, duration: 0.2, ease: 'power3.in', onUpdate: renderPortal }, 0)
    .fromTo(cv, { scale: CAM0.s, x: CAM0.x, y: CAM0.y, transformOrigin: '50% 50%' }, { scale: 1, x: 0, y: 0, duration: 0.22, ease: 'power2.inOut', immediateRender: true }, 0)
    .set(portal, { autoAlpha: 0 }, 0.2)
    // 2. cinema bars + the street
    .fromTo('#barT, #barB', { height: 0 }, { height: barH, duration: 0.07, ease: 'power2.out' }, 0.17)
    .to('.hero-hud', { opacity: 1, duration: 0.04 }, 0.2)
    .to(fr, { f: N - 1, ease: 'none', duration: 0.62, onUpdate: function () { want = fr.f; draw(want); } }, 0.21)
    // 3. the words, marker first then the type
    .to(kinL, { '--hl': 1, stagger: 0.08, duration: 0.06, ease: 'power2.inOut' }, 0.3)
    .to(gsap.utils.toArray('#kin b'), { '--ty': '0%', stagger: 0.08, duration: 0.06, ease: 'power3.out' }, 0.33)
    .to(gsap.utils.toArray('#kin b'), { '--ty': '-110%', stagger: 0.02, duration: 0.05, ease: 'power2.in' }, 0.7)
    .to(kinL, { '--hl': 0, stagger: 0.02, duration: 0.05, ease: 'power2.in' }, 0.73)
    // 4. out through the duck on the facade
    .to('#barT, #barB', { height: 0, duration: 0.06, ease: 'power2.in' }, 0.8)
    .to('.hero-hud', { opacity: 0, duration: 0.04 }, 0.84)
    .fromTo(cv, { scale: 1 }, { scale: 16, ease: 'power3.in', duration: 0.17, immediateRender: false,
        onStart: function () { var p = duckScreen(); gsap.set(cv, { transformOrigin: p.x + 'px ' + p.y + 'px' }); } }, 0.83)
    .to('#heroY', { opacity: 1, duration: 0.05, ease: 'none' }, 0.95);
  ScrollTrigger.addEventListener('refresh', function () { var p = duckScreen(); gsap.set(cv, { transformOrigin: p.x + 'px ' + p.y + 'px' }); });

  /* ---------- MANIFIESTO: words light up ---------- */
  var mt = document.getElementById('maniTxt');
  mt.innerHTML = mt.textContent.trim().split(/\s+/).map(function (w) { return '<span class="wd">' + w + '</span>'; }).join(' ');
  var mtl = gsap.timeline({ scrollTrigger: { trigger: '.mani', start: 'top top', end: 'bottom bottom', scrub: 0.5 } });
  mtl.to('#maniTxt .wd', { opacity: 1, stagger: 0.05, duration: 0.12, ease: 'none' }, 0)
     .from('#maniSub', { opacity: 0, y: 30, duration: 0.2 }, 0.62)
     .fromTo('#maniDuck', { x: function () { return -window.innerWidth; }, rotation: -8 }, { x: 0, rotation: 0, ease: 'power2.out', duration: 0.5 }, 0.35);

  /* ---------- TUNNEL: fly through the objectives ---------- */
  var ITEMS = [
    { t: 'Verse profesional', s: 'Una imagen cuidada en cada publicación, para que te elijan con confianza.' },
    { img: 'img/mock/vidrio-lluvia-colectivo.webp' },
    { t: 'Ordenar tus redes', s: 'Un perfil claro, con un estilo propio y un calendario que se cumple.', y: 1 },
    { img: 'img/mock/tarjetas.webp' },
    { t: 'Posicionar tu marca', s: 'Que te reconozcan en la calle, en el feed y en los medios.' },
    { img: 'img/mock/credencial.webp', v: 1 },
    { t: 'Generar confianza', s: 'Mostrar quién está detrás, cómo trabajás y lo que dicen tus clientes.' },
    { img: 'img/mock/notebook.webp' },
    { t: 'Más consultas', s: 'Contenido pensado para que te escriban y te compren.', y: 1 },
    { img: 'img/mock/papeleria.webp' },
    { t: 'Difundir lo que hacés', s: 'Tus actividades, eventos y proyectos, contados como se merecen.' },
    { img: 'img/mock/cuaderno.webp' },
    { t: 'Crecer', s: 'Contenido constante y de calidad que acompaña tu crecimiento.', y: 1 }
  ];
  var world = document.getElementById('world'), panes = [], GAP = 1300;
  function buildTunnel() {
    var vw = window.innerWidth, mob = vw < 760;
    world.innerHTML = ''; panes = [];
    var side = 1;
    ITEMS.forEach(function (it, i) {
      var el = document.createElement('div');
      if (it.img) {
        el.className = 'pane ph' + (it.v ? ' v' : '');
        el.innerHTML = '<img src="' + it.img + '" alt="" loading="lazy" decoding="async">';
      } else {
        el.className = 'pane word' + (it.y ? ' y' : '');
        el.innerHTML = '<span>' + it.t + '</span><small>' + it.s + '</small>';
      }
      world.appendChild(el);
      var w = el.offsetWidth, h = el.offsetHeight;
      var x = it.img ? side * (mob ? vw * 0.16 : vw * 0.2) : -w / 2;
      var y = it.img ? (i % 4 === 1 ? -h * 0.95 : h * 0.05) : -h / 2;
      if (it.img) side = -side;
      var z = -(i + 1) * GAP;
      panes.push({ el: el, x: x - (it.img ? w / 2 : 0), y: y, z: z, word: !it.img });
      gsap.set(el, { x: x - (it.img ? w / 2 : 0), y: y, z: z, opacity: 0 });
    });
  }
  buildTunnel();
  var tunN = document.getElementById('tunN'), words = panes.filter(function (p) { return p.word; });
  var cam = { z: 0 }, total = (ITEMS.length + 0.6) * GAP;
  function renderTunnel() {
    gsap.set(world, { z: cam.z });
    var near = 0;
    panes.forEach(function (p) {
      var d = p.z + cam.z; // >0 means passed the camera
      var o;
      if (d > 700) o = 0;
      else if (d > 250) o = 1 - (d - 250) / 450;
      else if (d < -2300) o = 0;
      else if (d < -1300) o = (d + 2300) / 1000;
      else o = 1;
      p.el.style.opacity = o.toFixed(3);
      p.el.style.visibility = o < 0.01 ? 'hidden' : 'visible';
    });
    words.forEach(function (p, i) { if (p.z + cam.z > -900) near = i; });
    tunN.textContent = String(near + 1).padStart(2, '0');
  }
  gsap.to(cam, { z: total, ease: 'none', onUpdate: renderTunnel,
    scrollTrigger: { trigger: '.tunnel', start: 'top top', end: 'bottom bottom', scrub: 0.8, invalidateOnRefresh: true } });
  renderTunnel();
  ScrollTrigger.addEventListener('refreshInit', function () { buildTunnel(); words = panes.filter(function (p) { return p.word; }); renderTunnel(); });
  gsap.from('.tun-head', { opacity: 0, y: 30, scrollTrigger: { trigger: '.tunnel', start: 'top 60%', end: 'top top', scrub: true } });

  /* ---------- EQUIPO: zoom into the letter ---------- */
  var mask = document.getElementById('eqMask'), eqL = gsap.utils.toArray('#eq-h span');
  function maskOrigin() {
    // layout position (ignores the letters' own animation transforms)
    var l = eqL[3], x = 0, y = 0, el = l;
    while (el && el !== mask) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; }
    var fs = parseFloat(getComputedStyle(l).fontSize);
    gsap.set(mask, { transformOrigin: (x + l.offsetWidth / 2) + 'px ' + (y + l.offsetHeight / 2 + fs * 0.06) + 'px' });
  }
  maskOrigin();
  if (document.fonts) document.fonts.ready.then(function () { maskOrigin(); ScrollTrigger.refresh(); });
  ScrollTrigger.addEventListener('refresh', maskOrigin);
  var etl = gsap.timeline({ scrollTrigger: { trigger: '#eqIntro', start: 'top top', end: 'bottom bottom', scrub: 0.8, invalidateOnRefresh: true } });
  etl.fromTo(eqL, { yPercent: 120, rotation: function (i) { return i % 2 ? 14 : -14; }, opacity: 0 }, { yPercent: 0, rotation: 0, opacity: 1, stagger: 0.025, duration: 0.2, ease: 'back.out(1.6)' }, 0)
     .fromTo('#eqScene', { scale: 1.35 }, { scale: 1, ease: 'none', duration: 1 }, 0)
     .fromTo('#eqSub', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.1 }, 0.16)
     .to('#eqSub', { opacity: 0, y: -10, duration: 0.06 }, 0.34)
     .fromTo(mask, { scale: 1 }, { scale: 110, ease: 'power3.in', duration: 0.46 }, 0.34)
     .to('#eqFlash', { opacity: 0.9, duration: 0.03, ease: 'none' }, 0.78)
     .set(mask, { autoAlpha: 0 }, 0.81)
     .to('#eqFlash', { opacity: 0, duration: 0.12, ease: 'power2.out' }, 0.81)
     .fromTo('#eqCap', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.12 }, 0.86);
  gsap.set('#eqCap', { opacity: 0 });

  /* ---------- PEOPLE: photo becomes character ---------- */
  gsap.utils.toArray('.person').forEach(function (p) {
    var fr = p.querySelector('[data-frame]'), real = fr.querySelector('.real'), lbl = fr.querySelector('[data-lbl]'), btn = fr.querySelector('[data-swap]');
    var vid = fr.querySelector('video'), shown = false;
    function setLbl(toon) { lbl.textContent = toon ? 'Personaje crearte' : 'Foto real'; btn.textContent = toon ? 'Ver foto' : 'Ver personaje'; shown = toon; if (toon) playV(); }
    function playV() {
      if (!vid) return;
      if (!vid.src && vid.dataset.src) { vid.src = vid.dataset.src; vid.addEventListener('error', function () { vid.removeAttribute('src'); vid = null; }, { once: true }); }
      if (vid) { var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {}); }
    }
    var st = gsap.fromTo(real, { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 100% 0%)', ease: 'none',
      scrollTrigger: { trigger: fr, start: 'top 30%', end: 'top -15%', scrub: 0.6,
        onUpdate: function (s) { var t = s.progress > 0.5; if (t !== shown) setLbl(t); } } });
    btn.addEventListener('click', function () {
      var toon = !shown;
      st.scrollTrigger.disable(false);
      gsap.to(real, { clipPath: toon ? 'inset(0% 0% 100% 0%)' : 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power3.inOut' });
      setLbl(toon);
    });
    gsap.from(p.querySelectorAll('.who h4 .ln>span'), { yPercent: 105, stagger: 0.08, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: p, start: 'top 70%' } });
    gsap.from(p.querySelectorAll('.who p, .who .chips li, .who .ig'), { y: 24, opacity: 0, stagger: 0.04, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: p, start: 'top 65%' } });
    gsap.fromTo(fr, { y: 60, rotation: p.id === 'pablo' ? 2 : -2 }, { y: -40, rotation: 0, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* ---------- MISIÓN / VISIÓN ---------- */
  document.querySelectorAll('[data-lines]').forEach(function (el) {
    el.innerHTML = el.textContent.trim().split(/\s+/).map(function (w) { return '<span class="ln" style="display:inline-block"><span style="display:inline-block">' + w + '</span></span>'; }).join(' ');
    gsap.from(el.querySelectorAll('.ln>span'), { yPercent: 110, stagger: 0.025, duration: 0.9, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 78%' } });
  });
  gsap.from('.mv .goal', { opacity: 0, y: 40, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.mv .goal', start: 'top 85%' } });

  /* ---------- PACKS: the deck stacks ---------- */
  var cards = gsap.utils.toArray('.card');
  if (window.innerWidth >= 860) {
    cards.forEach(function (c, i) {
      var next = cards[i + 1]; if (!next) return;
      gsap.to(c, { scale: 0.9, yPercent: -4, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 15%', scrub: true } });
    });
  }
  cards.forEach(function (c) {
    gsap.from(c.querySelectorAll('li'), { x: 30, opacity: 0, stagger: 0.05, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 70%' } });
    gsap.from(c.querySelector('h3'), { yPercent: 40, opacity: 0, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: c, start: 'top 75%' } });
  });
  gsap.from('.packs-head h2', { yPercent: 60, opacity: 0, duration: 1.1, ease: 'power4.out', scrollTrigger: { trigger: '.packs', start: 'top 75%' } });

  /* ---------- ADICIONALES: belts ---------- */
  var EX = ['Videos para redes', 'Sesión de fotos', 'Historias, comentarios y mensajes', 'Mini entrevistas', 'Spot publicitario', 'Entrevistas en medios', 'Posicionamiento en medios', 'Capacitación a tu equipo', 'Cobertura de eventos', 'Publicidad para radio'];
  function belt(id, list) {
    var b = document.getElementById(id), one = list.map(function (t) { return '<span class="it"><img src="img/logo/crearte-personaje-amarillo.svg" alt="">' + t + '</span>'; }).join('');
    b.innerHTML = one + one;
  }
  belt('belt1', EX.slice(0, 5).concat(EX.slice(5, 7)));
  belt('belt2', EX.slice(5).concat(EX.slice(0, 3)));
  gsap.fromTo('#belt1', { xPercent: 0 }, { xPercent: -35, ease: 'none', scrollTrigger: { trigger: '.extra', start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
  gsap.fromTo('#belt2', { xPercent: -35 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: '.extra', start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
  gsap.from('.extra-head > *', { y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.extra', start: 'top 75%' } });

  /* ---------- CIERRE: tu marca en movimiento ---------- */
  var ctl = gsap.timeline({ scrollTrigger: { trigger: '.close', start: 'top top', end: 'bottom bottom', scrub: 0.6 } });
  ctl.fromTo('#cl1', { xPercent: 5 }, { xPercent: -45, ease: 'none', duration: 1 }, 0)
     .fromTo('#cl2', { xPercent: -50 }, { xPercent: 0, ease: 'none', duration: 1 }, 0)
     .fromTo('#rider', { x: function () { return -window.innerWidth * 0.25; }, yPercent: -50 }, { x: function () { return window.innerWidth * 1.05; }, ease: 'none', duration: 1 }, 0)
     .to('#rider', { y: -40, rotation: -10, duration: 0.08, yoyo: true, repeat: 7, ease: 'sine.inOut' }, 0.05)
     .from('.close .end > *', { y: 40, opacity: 0, stagger: 0.1, duration: 0.2 }, 0.35);

  /* the floating WhatsApp steps aside where the page has its own button */
  var fab = document.querySelector('.fab');
  ScrollTrigger.create({ trigger: '.close', start: 'top 60%', end: 'max', onToggle: function (s) { fab.classList.toggle('off', s.isActive); } });

  /* nav logo goes white over dark scenes */
  [['#eqIntro', function () { var el = document.getElementById('eqIntro'); return 'top+=' + Math.round((el.offsetHeight - innerHeight) * 0.79) + ' top'; }], ['.mv', 'bottom 40px'], ['footer', 'bottom top']].forEach(function (d) {
    ScrollTrigger.create({ trigger: d[0], start: 'top 40px', end: d[1], invalidateOnRefresh: true, onToggle: function (s) { nav.classList.toggle('dark', s.isActive); } });
  });

  function buildTunnelStatic() {}
})();
