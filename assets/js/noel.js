/* =====================================================================
   LES FOUS D'ÉTRÉCHY · habillage de Noël de la page d'accueil
   Chargé uniquement par index.html, après site.js et noel-commun.js.
   Sur l'ouverture (la partie de l'Opéra sur l'échiquier) :
   - le décor peint (village enneigé, lanterne, roi et cavalier en bois, cadeaux) avec « ÉTRÉCHY → » sur le panneau ;
   - la neige qui tombe : petits flocons derrière l'échiquier, gros flocons flous devant le titre ;
   - des flocons dorés, le filet doré sous « a1 », le bonnet sur le « o » de « Fous ».
   Le menu (neige, bonnet sur « Nous rejoindre ») et la bande du haut sont gérés par noel-commun.js.
   Le décor ne capte aucun clic. Avec « réduire les animations », tout reste immobile.
   ===================================================================== */
(function(){
  "use strict";
  // hors de la période de Noël (voir noel-dates.js), on ne fait rien
  if (!document.documentElement.classList.contains("noel")) return;
  var NS = "http://www.w3.org/2000/svg";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var sec = document.querySelector("#ouverture.op");
  var stage = sec && sec.querySelector(".op-stage");
  if (!stage) return;
  var FOND = sec.getAttribute("data-noel-fond") || "assets/img/noel-fond.webp";

  function svg(cls, vb, inner){
    var s = document.createElementNS(NS, "svg");
    s.setAttribute("class", cls); s.setAttribute("viewBox", vb); s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false");
    s.innerHTML = inner; return s;
  }

  /* ---------- 1. le décor peint, avec le mot écrit sur le panneau de bois de l'image ---------- */
  var ph = document.createElement("div"); ph.className = "nx-photo"; ph.setAttribute("aria-hidden", "true");
  ph.innerHTML = '<div class="nx-plate"><span class="nx-panneau">ÉTRÉCHY <b>→</b></span></div>';
  ph.firstChild.style.backgroundImage = "url(" + FOND + ")";
  stage.insertBefore(ph, stage.firstChild);
  sec.classList.add("nx-avec-fond");

  // si la carte de la partie passe devant le panneau (selon la taille de l'écran), le mot est masqué plutôt que coupé
  var pan = ph.querySelector(".nx-panneau"), card = document.getElementById("opCard");
  function checkPan(){
    if (!pan || !card) return;
    var a = pan.getBoundingClientRect(), b = card.getBoundingClientRect(), m = 10;
    var hit = a.right > b.left - m && a.left < b.right + m && a.bottom > b.top - m && a.top < b.bottom + m;
    pan.classList.toggle("cache", hit);
  }
  addEventListener("resize", checkPan); addEventListener("load", checkPan); setTimeout(checkPan, 50); setTimeout(checkPan, 1500);
  if ("ResizeObserver" in window && card) new ResizeObserver(checkPan).observe(card);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(checkPan);

  /* ---------- 2. la neige de fond (derrière l'échiquier et la carte) ---------- */
  var back = document.createElement("canvas"); back.className = "nx-snow back"; back.setAttribute("aria-hidden", "true");
  stage.insertBefore(back, ph.nextSibling);

  /* ---------- 3. les flocons dorés, dans les coins laissés libres ---------- */
  var fg = document.createElement("div"); fg.className = "nx-fg"; fg.setAttribute("aria-hidden", "true");
  [[9, 27, 46, 30, 0], [24, 37, 30, 22, -1.2], [4, 46, 26, 26, -2], [33, 90, 36, 34, -.6], [14, 86, 26, 24, -2.4], [96, 52, 32, 32, -1.6], [43, 21, 26, 20, -3]].forEach(function(p){
    var s = svg("nx-flake", "-50 -50 100 100", '<use href="#nx-flake"/>');
    s.setAttribute("style", "left:" + p[0] + "%;top:" + p[1] + "%;--s:" + p[2] + "px;--d:" + p[3] + "s;--p:" + p[4] + "s");
    fg.appendChild(s);
  });
  stage.insertBefore(fg, back.nextSibling);

  /* ---------- 4. le filet doré avec son flocon, sous « a1 · Club d'échecs de loisirs » ---------- */
  stage.appendChild(svg("nx-rule", "0 0 470 20",
    '<path d="M10 10H212" stroke="url(#nxRuleL)" stroke-width="1.5"/><path d="M258 10H460" stroke="url(#nxRuleR)" stroke-width="1.5"/>' +
    '<path d="M206 10l4-4 4 4-4 4zM256 10l4-4 4 4-4 4z" fill="#ecc97f"/>' +
    '<use href="#nx-flake" x="223" y="-2" width="24" height="24"/>'));

  /* ---------- 4 bis. derrière l'échiquier : fond bleu nuit, cadre et neige (voir noel.css) ---------- */
  // il est posé dans .op-in, à côté de la colonne de l'échiquier (et non dedans) : il ne pâlit pas quand celle-ci s'estompe
  var board = document.getElementById("opBoard"), opIn = document.getElementById("opIn");
  if (board && opIn) {
    var bb = document.createElement("div"); bb.className = "nx-board-back"; bb.setAttribute("aria-hidden", "true");
    opIn.insertBefore(bb, opIn.firstChild);
    var syncBoard = function(){
      var a = board.getBoundingClientRect(), b = opIn.getBoundingClientRect();
      bb.style.left = (a.left - b.left) + "px"; bb.style.top = (a.top - b.top) + "px";
      bb.style.width = a.width + "px"; bb.style.height = a.height + "px";
    };
    syncBoard(); addEventListener("resize", syncBoard); addEventListener("load", syncBoard);
    if ("ResizeObserver" in window) { var ro = new ResizeObserver(syncBoard); ro.observe(board); ro.observe(opIn); }
  }

  /* ---------- 5. le bonnet sur le « o » de « Fous » ---------- */
  var title = sec.querySelector(".tz-title"), o = null;
  if (title) [].slice.call(title.querySelectorAll(".l1 .ch")).forEach(function(c){ if (!o && c.textContent === "o") o = c; });
  if (o) {
    var hat = svg("nx-hat-o", "0 0 124 100", '<use href="#nx-hat"/>');
    title.appendChild(hat);
    var placeHat = function(){
      // position du « o » dans le titre (offsetLeft / offsetTop ignorent l'animation des lettres)
      var fs = parseFloat(getComputedStyle(title).fontSize), x = 0, y = 0, el = o;
      while (el && el !== title) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; }
      title.style.setProperty("--hx", (x + o.offsetWidth * .5 - fs * .6 * .44) + "px");
      title.style.setProperty("--hy", (y + o.offsetHeight * .5 - fs * .58) + "px");
    };
    placeHat(); addEventListener("resize", placeHat);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeHat);
  }

  /* ---------- 6. la neige qui tombe ---------- */
  var front = document.createElement("canvas"); front.className = "nx-snow front"; front.setAttribute("aria-hidden", "true");
  stage.appendChild(front);
  if (!back.getContext) return;
  var bx = back.getContext("2d"), fx = front.getContext("2d"), W = 0, H = 0, flakes = [], big = [], mx = .5, vis = true, last = 0;
  var dpr = Math.min(2, window.devicePixelRatio || 1);
  var spr = document.createElement("canvas"); spr.width = spr.height = 64;
  (function(){ var g = spr.getContext("2d"), rg = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    rg.addColorStop(0, "rgba(255,255,255,1)"); rg.addColorStop(.35, "rgba(240,246,255,.75)"); rg.addColorStop(1, "rgba(220,232,255,0)"); g.fillStyle = rg; g.fillRect(0, 0, 64, 64); })();
  function mk(isBig){ return {x: Math.random() * W, y: Math.random() * H, s: isBig ? 8 + Math.random() * 14 : 1.6 + Math.random() * 4.2, v: isBig ? 1.1 + Math.random() * 1.3 : .35 + Math.random() * .9, a: Math.random() * 6.28, o: isBig ? .3 + Math.random() * .35 : .45 + Math.random() * .5}; }
  function size(){
    W = stage.clientWidth; H = stage.clientHeight;
    [back, front].forEach(function(c){ c.width = W * dpr; c.height = H * dpr; c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0); });
    flakes = []; big = [];
    for (var q = Math.min(300, Math.round(W * H / 6087)); q--;) flakes.push(mk(false));
    for (var b2 = Math.min(26, Math.round(W * H / 70000)); b2--;) big.push(mk(true));
    draw();
  }
  function step(list, ctx){
    ctx.clearRect(0, 0, W, H);
    var wind = (mx - .5) * .9;
    list.forEach(function(p){
      if (!reduce) { p.a += .015; p.y += p.v; p.x += Math.sin(p.a) * .45 + wind * p.v; }
      if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
      if (p.x > W + 20) p.x = -20; else if (p.x < -20) p.x = W + 20;
      ctx.globalAlpha = p.o; ctx.drawImage(spr, p.x - p.s / 2, p.y - p.s / 2, p.s, p.s);
    });
    ctx.globalAlpha = 1;
  }
  function draw(){ step(flakes, bx); step(big, fx); }
  size(); addEventListener("resize", size);
  stage.addEventListener("pointermove", function(e){ var rc = stage.getBoundingClientRect(); mx = (e.clientX - rc.left) / rc.width; });
  if ("IntersectionObserver" in window) new IntersectionObserver(function(en){ vis = en[0].isIntersecting; }).observe(sec);
  if (reduce) return;
  (function loop(now){
    requestAnimationFrame(loop);
    if (!vis || document.hidden || !W || now - last < 30) return;
    last = now; draw();
  })(0);
})();
