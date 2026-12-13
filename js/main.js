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
  var FOC = {"d":[[0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.464,0.463,0.463,0.463,0.463,0.463,0.463,0.463,0.463,0.463,0.463,0.463,0.463,0.463,0.463,0.463,0.463,0.463,0.463,0.463,0.462,0.462,0.462,0.462,0.462,0.462,0.462,0.462,0.462,0.462,0.462,0.462,0.462,0.462,0.462,0.462,0.462,0.461,0.461,0.461,0.461,0.461,0.461,0.461,0.461,0.461,0.461,0.461,0.46,0.46,0.46,0.46,0.46,0.46,0.46,0.46,0.46,0.459,0.459,0.459,0.459,0.459,0.459,0.459,0.458,0.458,0.458,0.458,0.458,0.458,0.457,0.457,0.457,0.457,0.457,0.456,0.456,0.456,0.456,0.456,0.456,0.456,0.456,0.456],[0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.346,0.346,0.346,0.346,0.346,0.346,0.346,0.347,0.347,0.347,0.347,0.347,0.348,0.348,0.348,0.349,0.349,0.349,0.35,0.35,0.351,0.351,0.352,0.352,0.353,0.353,0.354,0.355,0.355,0.356,0.357,0.358,0.359,0.36,0.361,0.362,0.363,0.364,0.365,0.366,0.367,0.368,0.37,0.371,0.372,0.374,0.375,0.377,0.378,0.38,0.381,0.383,0.385,0.386,0.388,0.39,0.392,0.394,0.396,0.398,0.4,0.402,0.404,0.406,0.408,0.41,0.412,0.414,0.417,0.419,0.421,0.424,0.426,0.428,0.431,0.433,0.435,0.438,0.44,0.443,0.445,0.448,0.45,0.452,0.455,0.457,0.46,0.462,0.465,0.467,0.47,0.472,0.474,0.476,0.477,0.478,0.479,0.48,0.482]],"m":[[0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.416,0.415,0.415,0.415,0.415,0.415,0.415,0.415,0.415,0.415,0.415,0.414,0.414,0.414,0.414,0.414,0.414,0.414,0.414,0.414,0.413,0.413,0.413,0.413,0.413,0.413,0.413,0.413,0.412,0.412,0.412,0.412,0.412,0.412,0.412,0.411,0.411,0.411,0.411,0.411,0.411,0.41,0.41,0.41,0.41,0.41,0.41,0.409,0.409,0.409,0.409,0.409,0.408,0.408,0.408,0.408,0.408,0.407,0.407,0.407,0.407,0.406,0.406,0.406,0.405,0.405,0.405,0.404,0.404,0.404,0.403,0.403,0.403,0.402,0.402,0.401,0.401,0.401,0.4,0.4,0.399,0.399,0.399,0.398,0.398,0.397,0.397,0.397,0.397,0.396,0.396,0.396],[0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.345,0.346,0.346,0.346,0.346,0.346,0.346,0.346,0.347,0.347,0.347,0.347,0.347,0.348,0.348,0.348,0.349,0.349,0.349,0.35,0.35,0.351,0.351,0.352,0.352,0.353,0.353,0.354,0.355,0.356,0.356,0.357,0.358,0.359,0.36,0.361,0.362,0.363,0.364,0.365,0.366,0.367,0.368,0.37,0.371,0.372,0.374,0.375,0.377,0.378,0.38,0.381,0.383,0.385,0.386,0.388,0.39,0.392,0.394,0.396,0.398,0.4,0.402,0.404,0.406,0.408,0.41,0.412,0.414,0.417,0.419,0.421,0.424,0.426,0.428,0.431,0.433,0.436,0.438,0.44,0.443,0.445,0.448,0.45,0.453,0.455,0.457,0.46,0.462,0.465,0.467,0.47,0.472,0.474,0.476,0.477,0.478,0.479,0.48,0.482]]};
  // where the duck is in every frame (measured, smoothed): the camera keeps it centred
  function focusAt(i) { var t = FOC[set]; i = Math.max(0, Math.min(N - 1, Math.round(i))); return { x: t[0][i], y: t[1][i] }; }
  var curI = 0, barPx = 0;
  var cur = -1, want = 0;
  function src(i) { return 'img/hero/' + set + '/f' + String(i + 1).padStart(3, '0') + '.webp'; }
  function sizeCanvas() {
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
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
    var key = im.src + '|' + barPx; if (key === cur) return; cur = key; curI = i;
    var W = cv.width, H = cv.height, iw = im.naturalWidth, ih = im.naturalHeight;
    var s = Math.max(W / iw, H / ih);
    var dw = iw * s, dh = ih * s;
    // keep the duck centred; vertically the black bars hide a little extra room
    var F = focusAt(i), slack = barPx * (cv.width / cv.clientWidth);
    var ox = Math.min(0, Math.max(W - dw, W / 2 - F.x * dw));
    var oy = Math.min(slack, Math.max(H - dh - slack, H / 2 - F.y * dh));
    cx.fillStyle = '#0b0b0c'; cx.fillRect(0, 0, W, H);
    fit = { s: s, ox: ox, oy: oy, iw: iw, ih: ih };
    cx.drawImage(im, ox, oy, dw, dh);
  }
  function duckScreen() { // focus point in CSS px of the canvas
    var dpr = cv.width / cv.clientWidth;
    var F = focusAt(curI); return { x: (fit.ox + F.x * fit.iw * fit.s) / dpr, y: (fit.oy + F.y * fit.ih * fit.s) / dpr };
  }

  var started = false;
  function progress() { if (!started && frames[0] && frames[0].naturalWidth) start(); }
  function load(i) {
    var im = new Image(); im.decoding = 'async'; frames[i] = im;
    im.onload = im.onerror = function () { if (im.decode) im.decode().catch(function () {}); loaded++; if (i === 0 || Math.abs(i - want) < 2) { cur = -1; draw(want); } progress(); next(); };
    im.src = src(i);
  }
  // frames stream in order, six at a time: the opening ones arrive first and nothing competes with them
  var queued = 0;
  function next() { if (queued < N) load(queued++); }
  for (var k = 0; k < 6; k++) next();
  setTimeout(function () { if (!started) start(); }, 1500); // the portal never waits for the street

  /* ---------- smooth scroll ---------- */
  gsap.registerPlugin(ScrollTrigger);
  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.13, wheelMultiplier: 1, smoothWheel: true });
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
    if (lenis) lenis.start();
    intro();
  }

  /* ---------- nav hide/show ---------- */
  var nav = document.getElementById('nav'), lastY = 0;
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: function (s) {
    var y = s.scroll(); if (Math.abs(y - lastY) < 6) return;
    nav.classList.toggle('hide', y > lastY && y > 200); lastY = y;
  } });

  /* ---------- cinema bars ---------- */
  var stage = document.getElementById('heroStage');
  function barH() { var vw = window.innerWidth, vh = window.innerHeight; return vw < 760 ? Math.round(vh * 0.06) : Math.max(0, Math.round((vh - vw / 2.39) / 2)); }
  var bar = { h: 0 };
  function setBar() { stage.style.setProperty('--bar', bar.h + 'px'); if (Math.round(bar.h) !== barPx) { barPx = Math.round(bar.h); draw(want); } }

  /* ---------- PORTAL: the logo on the wall, the duck is a window ---------- */
  var portal = document.getElementById('portal');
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
    var lines = gsap.utils.toArray('#heroH span'), words = gsap.utils.toArray('#heroH b');
    if (reduce) { pst.open = 1; renderPortal(); bar.h = barH(); setBar(); return; }
    gsap.set(lines, { '--hl': 0 }); gsap.set(words, { '--ty': '110%' });
    var tl = gsap.timeline({ delay: 0.15 });
    if (edgeLen) { edge.style.strokeDasharray = edgeLen; edge.style.strokeDashoffset = edgeLen; tl.to(edge.style, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut' }, 0); }
    tl.from(word, { opacity: 0, duration: 0.9, ease: 'power2.out' }, 0.1)
      .to(pst, { open: 1, duration: 1.1, ease: 'expo.out', onUpdate: renderPortal }, 1.0)
      .from('#pCopy > *', { y: 26, opacity: 0, stagger: 0.09, duration: 0.9, ease: 'power3.out' }, 1.05)
      .from('#nav > *', { y: -30, opacity: 0, stagger: 0.08, duration: 0.9, ease: 'power3.out', clearProps: 'transform,opacity' }, 1.1);
  }

  window.addEventListener('resize', function () { sizeCanvas(); layoutPortal(); sizeRain(); if (!ScrollTrigger.isScrolling()) { bar.h = Math.min(bar.h, barH()); setBar(); } });

  /* ---------- rain in front of the lens: speed follows the scroll ---------- */
  var rain = document.getElementById('rain'), rx = rain.getContext('2d'), drops = [], rainOn = true, vel = 0;
  function sizeRain() {
    var dpr = 1;
    rain.width = Math.round(rain.clientWidth * dpr); rain.height = Math.round(rain.clientHeight * dpr);
    var n = Math.round(rain.width * rain.height / 22000); drops = [];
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
  // first camera: the window in the logo looks at the walker with the umbrella
  var CAM0 = (function () {
    var vw = window.innerWidth, vh = window.innerHeight, mob = vw < 760;
    var hx = base.tx + C.x * base.s, hy = base.ty + C.y * base.s;
    var tx = mob ? 0.62 : 0.7, ty = mob ? 0.7 : 0.66, sc = mob ? 1.8 : 1.75;
    return { s: sc, x: (hx - vw / 2) - (tx * vw - vw / 2) * sc, y: (hy - vh / 2) - (ty * vh - vh / 2) * sc };
  })();
  var kinL = gsap.utils.toArray('#heroH span'), kinB = gsap.utils.toArray('#heroH b');
  var fr = { f: 0 };
  var htl = gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom bottom', scrub: 0.35, invalidateOnRefresh: true,
    onUpdate: function (s) { vel = s.getVelocity(); },
    onToggle: function (s) { rainOn = s.isActive; if (!rainOn) rx.clearRect(0, 0, rain.width, rain.height); } } });
  htl
    // 1. through the duck window
    .to('#pCopy', { opacity: 0, y: -30, duration: 0.05, ease: 'power1.in' }, 0)
    .to(edge, { opacity: 0, duration: 0.05 }, 0.02)
    .to(pst, { k: 70, t: 1, duration: 0.2, ease: 'power3.in', onUpdate: renderPortal }, 0)
    .fromTo(cv, { scale: CAM0.s, x: CAM0.x, y: CAM0.y, transformOrigin: '50% 50%' }, { scale: 1, x: 0, y: 0, duration: 0.22, ease: 'power2.inOut', immediateRender: true }, 0)
    .set(portal, { autoAlpha: 0 }, 0.2)
    // 2. the film: bars, then the line, marker first then the type
    .to(bar, { h: barH, duration: 0.07, ease: 'power2.out', onUpdate: setBar }, 0.17)
    .to(kinL, { '--hl': 1, stagger: 0.03, duration: 0.05, ease: 'power2.inOut' }, 0.22)
    .to(kinB, { '--ty': '0%', stagger: 0.03, duration: 0.05, ease: 'power3.out' }, 0.24)
    .to(fr, { f: N - 1, ease: 'none', duration: 0.6, onUpdate: function () { want = fr.f; draw(want); } }, 0.2)
    .to(kinB, { '--ty': '-110%', stagger: 0.02, duration: 0.05, ease: 'power2.in' }, 0.5)
    .to(kinL, { '--hl': 0, stagger: 0.02, duration: 0.05, ease: 'power2.in' }, 0.53)
    // 3. into the duck on the facade
    .to(bar, { h: 0, duration: 0.06, ease: 'power2.in', onUpdate: setBar }, 0.76)
    .fromTo(cv, { scale: 1 }, { scale: 16, ease: 'power3.in', duration: 0.18, immediateRender: false,
        onStart: function () { var p = duckScreen(); gsap.set(cv, { transformOrigin: p.x + 'px ' + p.y + 'px' }); } }, 0.8)
    .to('#heroY', { opacity: 1, duration: 0.03, ease: 'none' }, 0.97);
  ScrollTrigger.addEventListener('refresh', function () { var p = duckScreen(); gsap.set(cv, { transformOrigin: p.x + 'px ' + p.y + 'px' }); });

  /* ---------- MANIFIESTO: words light up ---------- */
  var mt = document.getElementById('maniTxt');
  mt.innerHTML = mt.textContent.trim().split(/\s+/).map(function (w) { return '<span class="wd">' + w + '</span>'; }).join(' ');
  var mtl = gsap.timeline({ scrollTrigger: { trigger: '.mani', start: 'top top', end: 'bottom bottom', scrub: 0.5 } });
  mtl.to('#maniTxt .wd', { opacity: 1, stagger: 0.05, duration: 0.12, ease: 'none' }, 0)
     .from('#maniSub', { opacity: 0, y: 30, duration: 0.2 }, 0.62)
     .fromTo('#maniDuck', { x: function () { return -window.innerWidth; }, rotation: -8 }, { x: 0, rotation: 0, ease: 'power2.out', duration: 0.5 }, 0.35);

  /* ---------- OBJETIVOS: one continuous shot. Each objective is a world of colour with its word cut out;
     the camera dives into a letter and comes out in the next world ---------- */
  var ITEMS = [
    { t: 'Verse profesional', s: 'Una imagen cuidada en cada publicación, para que te elijan con confianza.' },
    { t: 'Ordenar tus redes', s: 'Un perfil claro, con un estilo propio y un calendario que se cumple.' },
    { t: 'Posicionar tu marca', s: 'Que te reconozcan en la calle, en el feed y en los medios.' },
    { t: 'Generar confianza', s: 'Mostrar quién está detrás, cómo trabajás y lo que dicen tus clientes.' },
    { t: 'Más consultas', s: 'Contenido pensado para que te escriban y te compren.' },
    { t: 'Difundir lo que hacés', s: 'Tus actividades, eventos y proyectos, contados como se merecen.' },
    { t: 'Crecer', s: 'Contenido constante y de calidad que acompaña tu crecimiento.' }
  ];
  // every world shows the next one through its letters: always a strong pair (night / paper / yellow)
  var A = { bg: '#121315', ink: '#FDFCFC' }, Pp = { bg: '#F3F1EE', ink: '#121315' }, Y = { bg: '#FFCC00', ink: '#121315' };
  var WORLDS = [A, Pp, A, Y, A, Pp, A];   // the stage behind the last world is yellow
  var SVGNS = 'http://www.w3.org/2000/svg';
  var world = document.getElementById('world'), tunStage = document.getElementById('tunStage'), tunHead = document.querySelector('.tun-head'), tunCount = document.querySelector('.tun-count');
  var layers = [];
  function lines(t, mob) {
    var w = t.toUpperCase().split(' ');
    if (!mob || t.length <= 11 || w.length < 2) return [w.join(' ')];
    var best = null; // two balanced lines
    for (var k = 1; k < w.length; k++) { var a = w.slice(0, k).join(' '), b = w.slice(k).join(' '), d = Math.abs(a.length - b.length); if (!best || d < best.d) best = { d: d, l: [a, b] }; }
    return best.l;
  }
  function buildTunnel() {
    var W = tunStage.clientWidth, H = tunStage.clientHeight, mob = W < 760;
    world.innerHTML = ''; layers = [];
    ITEMS.forEach(function (it, i) {
      var L = document.createElement('div'); L.className = 'zl'; L.style.zIndex = 50 - i;
      var svg = document.createElementNS(SVGNS, 'svg'); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('width', W); svg.setAttribute('height', H);
      var id = 'zm' + i;
      svg.innerHTML = '<defs><mask id="' + id + '" maskUnits="userSpaceOnUse" x="0" y="0" width="' + W + '" height="' + H + '"><rect width="' + W + '" height="' + H + '" fill="#fff"/><text class="zt" fill="#000" fill-opacity="0" text-anchor="middle"></text></mask></defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="' + WORLDS[i].bg + '" mask="url(#' + id + ')"/>';
      L.appendChild(svg);
      var sub = document.createElement('p'); sub.className = 'zs'; sub.style.color = WORLDS[i].ink; sub.textContent = it.s; L.appendChild(sub);
      world.appendChild(L);
      var tx = svg.querySelector('.zt'), ls = lines(it.t, mob), fs = 100;
      tx.setAttribute('font-size', fs);
      ls.forEach(function (ln) { var sp = document.createElementNS(SVGNS, 'tspan'); sp.textContent = ln; sp.setAttribute('x', W / 2); tx.appendChild(sp); });
      // fit: widest line to 90% of the width, block to 62% of the height
      var spans = tx.querySelectorAll('tspan'), wmax = 0;
      spans.forEach(function (sp) { wmax = Math.max(wmax, sp.getComputedTextLength()); });
      fs = Math.min(fs * (W * (mob ? 0.92 : 0.9)) / wmax, H * 0.62 / (ls.length * 0.9));
      tx.setAttribute('font-size', fs.toFixed(1));
      var lh = fs * 0.9, top = H / 2 - (ls.length * lh) / 2 + fs * 0.74 - (mob ? H * 0.04 : H * 0.03);
      spans.forEach(function (sp, k) { sp.setAttribute('y', (top + k * lh).toFixed(1)); });
      // the letter we dive into: an I if there is one, otherwise a letter with a straight stem
      var str = ls.join(''), idx = -1, frac = 0.5;
      for (var c = 0; c < str.length; c++) if (str[c] === 'I') { idx = c; break; }
      if (idx < 0) { for (c = 0; c < str.length; c++) if ('EDNLRPBFHMK'.indexOf(str[c]) > -1) { idx = c; frac = 0.2; break; } }
      var ex = tx.getExtentOfChar(Math.max(0, idx));
      var o = { x: ex.x + ex.width * frac, y: ex.y + ex.height * 0.56 };
      L.style.transformOrigin = o.x.toFixed(1) + 'px ' + o.y.toFixed(1) + 'px';
      layers.push({ el: L, tx: tx, sub: sub, last: i === ITEMS.length - 1 });
    });
  }
  var tunN = document.getElementById('tunN'), tunSeg = { p: 0 }, tunActive = -1;
  function ei(t) { return t * t * t * t; }
  function eo(t) { return 1 - Math.pow(1 - t, 3); }
  function cl(t) { return t < 0 ? 0 : t > 1 ? 1 : t; }
  function renderTunnel() {
    if (!layers.length) return;
    var n = layers.length, P = tunSeg.p * n, act = Math.min(n - 1, Math.floor(P));
    layers.forEach(function (Ly, i) {
      var p = P - i;
      if (p > 1 && !Ly.last) { Ly.el.style.visibility = 'hidden'; return; }   // already flown through
      if (p < -1.05) { Ly.el.style.visibility = 'hidden'; return; }           // too far behind to be seen
      Ly.el.style.visibility = 'visible';
      // the word is cut in as soon as we arrive in this world
      var w = i === 0 ? 1 : eo(cl(p / 0.14));
      Ly.tx.setAttribute('fill-opacity', w.toFixed(3));
      // dive: hold, then accelerate into the letter
      var z = Ly.last ? 0 : ei(cl((p - 0.5) / 0.5)), arrive = i === 0 ? 0 : (1 - eo(cl(p / 0.16))) * 0.18;
      var sc = 1 + arrive + z * 90;
      Ly.el.style.transform = 'scale(' + sc.toFixed(4) + ')';
      var so = cl((p - 0.12) / 0.1) * (Ly.last ? 1 : 1 - cl((p - 0.44) / 0.06));
      Ly.sub.style.opacity = so.toFixed(3);
      Ly.sub.style.transform = 'translate(-50%,' + ((1 - cl((p - 0.12) / 0.1)) * 18).toFixed(1) + 'px)';
    });
    if (act !== tunActive) {
      tunActive = act; tunN.textContent = String(act + 1).padStart(2, '0');
      tunCount.style.color = WORLDS[act].ink;
    }
    tunHead.style.opacity = (1 - cl((P - 0.3) / 0.15)).toFixed(3);
  }
  function tunInit() { buildTunnel(); renderTunnel(); }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { tunInit(); ScrollTrigger.refresh(); });
  gsap.to(tunSeg, { p: 1, ease: 'none', onUpdate: renderTunnel,
    scrollTrigger: { trigger: '.tunnel', start: 'top top', end: 'bottom bottom', scrub: 0.35, invalidateOnRefresh: true } });
  var tunW = 0;
  ScrollTrigger.addEventListener('refreshInit', function () { if (tunStage.clientWidth !== tunW || !layers.length) { tunW = tunStage.clientWidth; tunInit(); } });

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
  var etl = gsap.timeline({ scrollTrigger: { trigger: '#eqIntro', start: 'top top', end: 'bottom bottom', scrub: 0.35, invalidateOnRefresh: true } });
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
        function playV() {
      if (!vid) return;
      if (!vid.src && vid.dataset.src) { vid.src = vid.dataset.src; vid.addEventListener('error', function () { vid.removeAttribute('src'); vid = null; }, { once: true }); }
      if (vid) { var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {}); }
    }
    function setLbl2(photo) { lbl.textContent = photo ? 'Foto real' : 'Personaje crearte'; btn.textContent = photo ? 'Ver personaje' : 'Ver foto real'; shown = photo; }
    ScrollTrigger.create({ trigger: fr, start: 'top 85%', end: 'bottom 15%', onToggle: function (s) { if (s.isActive) playV(); else if (vid) vid.pause(); } });
    btn.addEventListener('click', function () {
      var photo = !shown;
      gsap.to(real, { clipPath: photo ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'power3.inOut' });
      setLbl2(photo);
    });
    gsap.from(p.querySelectorAll('.who h4 .ln>span'), { yPercent: 105, stagger: 0.08, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: p, start: 'top 70%' } });
    gsap.from(p.querySelectorAll('.who p, .who .chips li, .who .ig'), { y: 24, opacity: 0, stagger: 0.04, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: p, start: 'top 65%' } });
    gsap.fromTo(fr, { y: 60, rotation: p.id === 'pablo' ? 2 : -2 }, { y: -40, rotation: 0, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* ---------- MISIÓN / VISIÓN ---------- */
  /* ---------- VISIÓN: a title crawl. One line travels the screen with the scroll; the key words are marked as they cross the centre ---------- */
  var mvLine = document.getElementById('mvLine'), mvKeys = gsap.utils.toArray('#mvLine .k');
  var mvT = gsap.timeline({ scrollTrigger: { trigger: '.mv', start: 'top top', end: 'bottom bottom', scrub: 0.35, invalidateOnRefresh: true },
    onUpdate: function () {
      var mid = window.innerWidth * 0.58;
      mvKeys.forEach(function (k) {
        var r = k.getBoundingClientRect(), a = Math.max(0, Math.min(1, (mid - r.left) / (r.width * 0.9)));
        k.firstChild.style.transform = 'scaleX(' + a.toFixed(3) + ')';
        k.classList.toggle('on', a > 0.97);
      });
    } });
  mvT.fromTo(mvLine, { x: 0 }, { x: function () { return -(mvLine.scrollWidth - window.innerWidth * 0.35); }, ease: 'none', duration: 1 }, 0)
     .fromTo('#mvGhost', { xPercent: -38, scale: 1.08 }, { xPercent: -62, scale: 1, ease: 'none', duration: 1 }, 0)
     .fromTo('#mvBar', { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 1 }, 0);

  document.querySelectorAll('[data-lines]').forEach(function (el) {
    el.innerHTML = el.textContent.trim().split(/\s+/).map(function (w) { return '<span class="ln" style="display:inline-block"><span style="display:inline-block">' + w + '</span></span>'; }).join(' ');
    gsap.from(el.querySelectorAll('.ln>span'), { yPercent: 110, stagger: 0.025, duration: 0.9, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 78%' } });
  });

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

  /* ---------- ADICIONALES: each line is cut in, like a title card ---------- */
  gsap.utils.toArray('.ex-list li').forEach(function (li, i) {
    gsap.fromTo(li, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.9, ease: 'expo.out', delay: (i % 2) * 0.08,
      scrollTrigger: { trigger: li, start: 'top 90%' } });
    gsap.from(li.querySelector('span'), { yPercent: 110, duration: 0.9, ease: 'power4.out', delay: 0.1 + (i % 2) * 0.08, scrollTrigger: { trigger: li, start: 'top 90%' } });
  });
  gsap.from('.extra-head > *', { y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.extra', start: 'top 75%' } });

  /* ---------- CIERRE: tu marca en movimiento ---------- */
  // the city seen from above: a frame sequence that moves with the scroll, loaded only when the visitor gets close
  var CN = 120, cityCv = document.getElementById('cityCv'), ccx = cityCv.getContext('2d'), cityF = [], cityCur = null, cityWant = 0, cityLoaded = false;
  function citySrc(i) { return 'img/city/' + set + '/f' + String(i + 1).padStart(3, '0') + '.webp'; }
  function citySize() { var dpr = Math.min(window.devicePixelRatio || 1, 1.5); cityCv.width = Math.round(cityCv.clientWidth * dpr); cityCv.height = Math.round(cityCv.clientHeight * dpr); cityCur = null; cityDraw(cityWant); }
  function cityDraw(i) {
    i = Math.max(0, Math.min(CN - 1, Math.round(i)));
    var im = cityF[i];
    if (!im || !im.naturalWidth) { for (var d = 1; d < CN; d++) { var a = cityF[i - d], b = cityF[i + d]; if (a && a.naturalWidth) { im = a; break; } if (b && b.naturalWidth) { im = b; break; } } if (!im || !im.naturalWidth) return; }
    if (im === cityCur) return; cityCur = im;
    var W = cityCv.width, H = cityCv.height, sc = Math.max(W / im.naturalWidth, H / im.naturalHeight), dw = im.naturalWidth * sc, dh = im.naturalHeight * sc;
    ccx.drawImage(im, (W - dw) / 2, (H - dh) / 2, dw, dh);
  }
  function cityLoad() {
    if (cityLoaded) return; cityLoaded = true; var q = 0;
    function nx() { if (q >= CN) return; var i = q++, im = new Image(); cityF[i] = im; im.onload = im.onerror = function () { if (im.decode) im.decode().catch(function () {}); if (Math.abs(i - cityWant) < 3 || i === 0) { cityCur = null; cityDraw(cityWant); } nx(); }; im.src = citySrc(i); }
    for (var k = 0; k < 6; k++) nx();
  }
  citySize(); window.addEventListener('resize', citySize);
  ScrollTrigger.create({ trigger: '.close', start: 'top bottom+=2500', onEnter: cityLoad });
  var cityT = { f: 0 };
  gsap.to(cityT, { f: CN - 1, ease: 'none', onUpdate: function () { cityWant = cityT.f; cityDraw(cityWant); },
    scrollTrigger: { trigger: '.close', start: 'top bottom', end: 'bottom bottom', scrub: 0.35 } });
  var ctl = gsap.timeline({ scrollTrigger: { trigger: '.close', start: 'top top', end: 'bottom bottom', scrub: 0.35 } });
  ctl.fromTo('#cl1', { xPercent: 5 }, { xPercent: -45, ease: 'none', duration: 1 }, 0)
     .fromTo('#cl2', { xPercent: -50 }, { xPercent: 0, ease: 'none', duration: 1 }, 0)
     .fromTo('#rider', { x: function () { return -window.innerWidth * 0.25; }, yPercent: -50 }, { x: function () { return window.innerWidth * 1.05; }, ease: 'none', duration: 1 }, 0)
     .to('#rider', { y: -40, rotation: -10, duration: 0.08, yoyo: true, repeat: 7, ease: 'sine.inOut' }, 0.05)
     .from('.close .end > *', { y: 40, opacity: 0, stagger: 0.1, duration: 0.2 }, 0.35);

  /* the floating WhatsApp steps aside where the page has its own button */
  var fab = document.querySelector('.fab');
  ScrollTrigger.create({ trigger: '.close', start: 'top 60%', onEnter: function () { fab.classList.add('off'); }, onLeaveBack: function () { fab.classList.remove('off'); } });

  var heroEl = document.getElementById('hero');
  /* nav logo goes white over dark scenes */
  [['#hero', function () { return 'top+=' + Math.round((heroEl.offsetHeight - innerHeight) * 0.16) + ' top'; }, function () { return 'top+=' + Math.round((heroEl.offsetHeight - innerHeight) * 0.93) + ' top'; }], ['#eqIntro', function () { var el = document.getElementById('eqIntro'); return 'top+=' + Math.round((el.offsetHeight - innerHeight) * 0.79) + ' top'; }], ['.mv', 'bottom 40px'], ['.close', 'bottom 40px'], ['footer', 'bottom top']].forEach(function (d) {
    ScrollTrigger.create({ trigger: d[0], start: d.length > 2 ? d[1] : 'top 40px', end: d.length > 2 ? d[2] : d[1], invalidateOnRefresh: true, onToggle: function (s) { nav.classList.toggle('dark', s.isActive); } });
    
  });

  /* over yellow scenes the nav logo goes solid black so the duck never disappears */
  [['#hero', function () { return 'top+=' + Math.round((heroEl.offsetHeight - innerHeight) * 0.93) + ' top'; }, '.mani', 'bottom 40px']].forEach(function (d) {
    ScrollTrigger.create({ trigger: d[0], start: d[1], endTrigger: d[2], end: d[3], invalidateOnRefresh: true, onToggle: function (s) { nav.classList.toggle('yel', s.isActive); } });
  });

  ScrollTrigger.addEventListener('refresh', function () { nav.classList.toggle('dark', ScrollTrigger.getAll().some(function (t) { return t.vars.onToggle && t.vars.onToggle.toString().indexOf("'dark'") > -1 && t.isActive; })); });

  function buildTunnelStatic() {}
})();
