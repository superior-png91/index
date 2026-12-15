/* =====================================================================
   LES FOUS D'ÉTRÉCHY · habillage de Noël de la page d'accueil
   Chargé uniquement par index.html, après site.js et noel-commun.js.
   Sur l'ouverture (la partie de l'Opéra sur l'échiquier) :
   - le décor peint (village enneigé, lanterne, roi et cavalier en bois, cadeaux) avec « ÉTRÉCHY → » sur le panneau ;
   - la neige lointaine derrière l'échiquier (la neige de devant est celle de toute la page) ;
   - une guirlande LED autour du cadre de l'échiquier ;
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
  var FOND = sec.getAttribute("data-noel-fond") || "assets/img/noel-fond.webp?v=2";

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
    pan.classList.toggle("cache", hit || a.left < 4);          // masqué aussi s'il sort de l'écran à gauche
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
    // une guirlande LED tout autour du cadre doré (sous la neige en haut)
    var leds = document.createElementNS(NS, "svg"); leds.setAttribute("class", "nx-led-cadre"); leds.setAttribute("aria-hidden", "true"); leds.setAttribute("focusable", "false");
    bb.appendChild(leds);
    var COUL = ["#ffd36b", "#ff4d5e", "#8dffb0", "#7fd3ff", "#fff1cf", "#ff9f43"], lw = 0, lh = 0, progCadre = null;
    var ledsCadre = function(w, h){
      if (Math.abs(w - lw) < 1 && Math.abs(h - lh) < 1) return; lw = w; lh = h;
      var f = parseFloat(getComputedStyle(bb).getPropertyValue("--f")) || 15, m = f - 1.5, X0 = -m, Y0 = -m, X1 = w + m, Y1 = h + m;
      // sur un écran étroit, l'échiquier touche presque les bords : les LED sont couchées le long du cadre
      var etroit = innerWidth < 700, pas = w < 420 ? 22 : 27, out = "", k = 0;
      // le tour du cadre : haut (gauche → droite), droite, bas (droite → gauche), gauche ; chaque LED pointe vers l'extérieur
      [[X0, Y0, X1, Y0, -90], [X1, Y0, X1, Y1, 0], [X1, Y1, X0, Y1, 90], [X0, Y1, X0, Y0, 180]].forEach(function(c){
        var L = Math.hypot(c[2] - c[0], c[3] - c[1]), n = Math.max(2, Math.round(L / pas));
        for (var i = 0; i < n; i++) {
          var t = (i + .5) / n, x = c[0] + (c[2] - c[0]) * t, y = c[1] + (c[3] - c[1]) * t;
          out += '<g class="nx-bulbe" data-c="' + (k % COUL.length) + '" style="--c:' + COUL[k % COUL.length] + '" transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + (etroit ? c[4] + (k % 2 ? 0 : 180) : c[4] - 90) + ')">' +
            '<circle class="h" cx="0" cy="7" r="9"/><rect x="-2" y="-1" width="4" height="3.4" rx="1" fill="#1d2a1d"/>' +
            '<path class="b" d="M0 2.2c2.8 0 3.1 3.2 3.1 5.4 0 2.5-1.4 4.4-3.1 4.4S-3.1 10.1-3.1 7.6c0-2.2.3-5.4 3.1-5.4z"/>' +
            '<ellipse cx="-1" cy="5.6" rx=".8" ry="1.6" fill="#fff" opacity=".55"/></g>';
          k++;
        }
      });
      leds.setAttribute("viewBox", (-f - 16) + " " + (-f - 16) + " " + (w + 2 * f + 32) + " " + (h + 2 * f + 32));
      leds.style.left = (-f - 16) + "px"; leds.style.top = (-f - 16) + "px";
      leds.style.width = (w + 2 * f + 32) + "px"; leds.style.height = (h + 2 * f + 32) + "px";
      leds.innerHTML = '<rect x="' + X0 + '" y="' + Y0 + '" width="' + (X1 - X0) + '" height="' + (Y1 - Y0) + '" fill="none" stroke="#15301f" stroke-width="1.2" opacity=".8"/>' + out;
      if (window.NX_LED) progCadre = window.NX_LED(leds.querySelectorAll(".nx-bulbe"), progCadre);   // jeux de lumière au hasard, indépendants du bandeau
    };
    var syncBoard = function(){
      var a = board.getBoundingClientRect(), b = opIn.getBoundingClientRect();
      bb.style.left = (a.left - b.left) + "px"; bb.style.top = (a.top - b.top) + "px";
      bb.style.width = a.width + "px"; bb.style.height = a.height + "px";
      ledsCadre(a.width, a.height);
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

  /* ---------- 6. la neige derrière l'échiquier : des flocons lointains, avec le même vent et les mêmes tourbillons
     que la neige de toute la page (moteur NX_NEIGE de noel-commun.js) ---------- */
  if (window.NX_NEIGE) window.NX_NEIGE(back, {host: stage, zMin: 0, zMax: .5, defile: false});
})();
