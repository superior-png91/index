/* =====================================================================
   LES FOUS D'ÉTRÉCHY · habillage de Noël de la page d'accueil
   Chargé uniquement par index.html, après site.js et noel-commun.js.
   Sur l'ouverture (la partie de l'Opéra sur l'échiquier) :
   - le décor peint (village enneigé, lanterne, roi et cavalier en bois, cadeaux) avec « ÉTRÉCHY → » sur le panneau ;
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
  // boules LED de couleur qui clignotent : sur ordinateur (souris, écran large), sur le sapin à côté de la lanterne ;
  // sur tablette et téléphone, sur le sapin illuminé devant les maisons (chacun son image, peinte avec les boules éteintes)
  var ORDI = matchMedia("(hover:hover) and (pointer:fine) and (min-width:1041px)").matches;
  var FOND = sec.getAttribute("data-noel-fond") || (ORDI ? "assets/img/noel-fond-sapin.webp?v=1" : "assets/img/noel-fond-mobile.webp?v=1");

  function svg(cls, vb, inner){
    var s = document.createElementNS(NS, "svg");
    s.setAttribute("class", cls); s.setAttribute("viewBox", vb); s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false");
    s.innerHTML = inner; return s;
  }

  /* ---------- 1. le décor peint, avec le mot écrit sur le panneau de bois de l'image ---------- */
  var ph = document.createElement("div"); ph.className = "nx-photo"; ph.setAttribute("aria-hidden", "true");
  ph.innerHTML = '<div class="nx-plate"><span class="nx-flamme lampadaire"><i class="halo"></i><i class="coeur"></i></span><span class="nx-flamme lanterne"><i class="halo"></i><i class="coeur"></i></span><span class="nx-panneau">ÉTRÉCHY <b>→</b></span></div>';
  ph.firstChild.style.backgroundImage = "url(" + FOND + ")";
  stage.insertBefore(ph, stage.firstChild);
  sec.classList.add("nx-avec-fond");

  // les boules LED de couleur du sapin illuminé à côté de la lanterne (peintes en couleur dans l'image) :
  // un halo de la même couleur s'allume et s'éteint doucement sur chacune, chacune à son rythme
  var LEDS_SAPIN = [[94.618,52.083,"#ff5fd7"],[93.924,57.176,"#46eb6e"],[91.406,56.481,"#50a0ff"],[95.964,59.336,"#ff5fd7"],[90.885,61.728,"#5aebff"],[89.844,67.593,"#ff4646"],[90.234,59.182,"#ffbe3c"],[89.106,60.185,"#5aebff"],[87.326,65.895,"#ff4646"],[92.882,50.926,"#ffbe3c"],[93.186,61.343,"#46eb6e"],[90.278,52.546,"#ff5fd7"],[91.58,46.296,"#50a0ff"],[92.318,43.056,"#50a0ff"],[93.142,46.065,"#ff4646"],[89.28,56.944,"#46eb6e"],[90.148,54.784,"#46eb6e"],[92.144,52.932,"#ff4646"],[93.62,48.38,"#ff4646"],[95.182,61.96,"#5aebff"],[88.325,65.741,"#ff5fd7"],[89.366,58.333,"#ffbe3c"],[88.064,63.272,"#ff4646"],[90.842,47.299,"#46eb6e"],[93.012,54.475,"#ffbe3c"],[91.884,59.028,"#ffbe3c"],[90.234,49.306,"#5aebff"],[87.587,66.667,"#46eb6e"],[88.325,68.056,"#50a0ff"],[95.139,56.713,"#ff4646"],[90.668,54.784,"#ff5fd7"],[91.493,49.769,"#ffbe3c"],[91.97,47.377,"#50a0ff"],[87.196,69.059,"#46eb6e"],[94.792,63.426,"#50a0ff"],[91.97,44.907,"#5aebff"],[96.007,61.96,"#ffbe3c"],[89.062,64.969,"#ff4646"],[89.497,54.475,"#5aebff"],[93.707,61.188,"#5aebff"],[92.535,48.534,"#ff5fd7"],[90.061,63.812,"#46eb6e"],[92.839,55.556,"#ff5fd7"],[88.802,67.052,"#50a0ff"]];
  var plate = ph.firstChild, frag = document.createDocumentFragment();
  var LEDS_SAPIN_MOBILE = [[33.941,55.247,"#ffbe3c"],[33.55,62.114,"#ff4646"],[34.852,72.608,"#ff5fd7"],[35.894,58.951,"#50a0ff"],[33.681,68.21,"#46eb6e"],[34.809,64.815,"#ff5fd7"],[36.936,72.068,"#46eb6e"],[36.719,68.981,"#ff4646"],[36.849,65.278,"#50a0ff"],[32.769,65.741,"#ff5fd7"],[31.988,76.08,"#ff4646"],[33.073,76.003,"#46eb6e"],[34.635,60.417,"#5aebff"],[35.417,59.182,"#50a0ff"],[36.024,76.389,"#5aebff"],[34.766,54.012,"#46eb6e"],[32.205,68.133,"#ffbe3c"],[35.503,56.636,"#ff5fd7"],[31.901,72.531,"#50a0ff"],[35.634,67.824,"#50a0ff"],[35.894,62.886,"#46eb6e"],[37.457,67.824,"#5aebff"],[32.335,63.503,"#50a0ff"],[36.024,65.201,"#50a0ff"],[38.672,75.694,"#ff4646"],[37.283,74.383,"#5aebff"],[35.069,57.022,"#ffbe3c"],[31.467,69.83,"#50a0ff"],[34.635,75.926,"#46eb6e"],[35.2,71.065,"#ff5fd7"],[36.285,61.265,"#46eb6e"],[33.42,70.525,"#ff4646"],[31.033,72.531,"#ffbe3c"],[36.806,64.043,"#ff4646"],[34.375,58.796,"#ff4646"],[33.724,63.117,"#ff4646"],[35.113,76.312,"#ff4646"],[33.16,73.765,"#ffbe3c"],[33.724,58.796,"#46eb6e"],[38.455,73.534,"#5aebff"],[33.16,60.108,"#ff5fd7"],[33.03,59.182,"#5aebff"],[30.642,76.157,"#ff5fd7"],[34.722,70.293,"#ffbe3c"],[33.681,73.997,"#46eb6e"],[33.941,65.278,"#ff5fd7"],[30.512,74.691,"#ffbe3c"],[33.42,55.941,"#50a0ff"],[34.679,52.701,"#5aebff"],[34.288,61.343,"#ffbe3c"],[32.118,71.373,"#5aebff"],[34.635,51.157,"#ff5fd7"]];
  (ORDI ? LEDS_SAPIN : LEDS_SAPIN_MOBILE).forEach(function(l){
    var e = document.createElement("i"); e.className = "nx-led-sapin";
    e.style.cssText = "left:" + l[0] + "%;top:" + l[1] + "%;--c:" + l[2] + ";--d:" + (1.4 + Math.random() * 2).toFixed(2) + "s;--p:-" + (Math.random() * 3.4).toFixed(2) + "s";
    frag.appendChild(e);
  });
  plate.appendChild(frag);

  // si la carte de la partie passe devant le panneau (selon la taille de l'écran), le mot est masqué plutôt que coupé
  var pan = ph.querySelector(".nx-panneau"), card = document.getElementById("opCard");
  function checkPan(){
    if (!pan || !card) return;
    // si l'écran coupe le début du mot, on le décale un peu vers la droite (il reste sur la planche du panneau)
    pan.style.marginLeft = "0px";
    var a = pan.getBoundingClientRect();
    if (a.left < 6 && a.left > -22) { pan.style.marginLeft = (6 - a.left).toFixed(1) + "px"; a = pan.getBoundingClientRect(); }
    // masqué seulement si la carte recouvre vraiment les lettres : le mot est penché (9,6°) et vu en perspective,
    // on teste donc des points le long du bas réel des lettres, pas le rectangle qui l'englobe
    var b = card.getBoundingClientRect(), fs = parseFloat(getComputedStyle(pan).fontSize) || 20;
    var th = 9.6 * Math.PI / 180, w = pan.offsetWidth * Math.cos(23 * Math.PI / 180), cx = (a.left + a.right) / 2, cy = (a.top + a.bottom) / 2, hit = false;
    for (var k = 0; k <= 6; k++) {
      // bas des capitales (≈ 0,35 em sous le milieu) ; la flèche, au bout, est centrée sur la ligne : son bas est plus haut
      var u = k / 6 - .5, bas = u > .3 ? .15 : .35, x = cx + u * w * Math.cos(th), y = cy + u * w * Math.sin(th) + fs * bas * Math.cos(th);
      if (x > b.left && x < b.right && y > b.top + 3 && y < b.bottom) hit = true;
    }
    pan.classList.toggle("cache", hit || a.left < 0 || a.right > innerWidth);   // masqué aussi s'il sort de l'écran
  }
  addEventListener("resize", checkPan); addEventListener("load", checkPan); setTimeout(checkPan, 50); setTimeout(checkPan, 1500);
  if ("ResizeObserver" in window && card) new ResizeObserver(checkPan).observe(card);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(checkPan);

  /* ---------- 2. la neige de fond (derrière l'échiquier et la carte) ---------- */
  // (la neige est une seule couche, celle de toute la page, posée par noel-commun.js : c'est bien plus léger)

  /* ---------- 3. les flocons dorés, dans les coins laissés libres ---------- */
  var fg = document.createElement("div"); fg.className = "nx-fg"; fg.setAttribute("aria-hidden", "true");
  [[9, 27, 46, 30, 0], [24, 37, 30, 22, -1.2], [4, 46, 26, 26, -2], [33, 90, 36, 34, -.6], [14, 86, 26, 24, -2.4], [96, 52, 32, 32, -1.6], [43, 21, 26, 20, -3]].forEach(function(p){
    var s = svg("nx-flake", "-50 -50 100 100", '<circle r="46" fill="url(#nxHalo)" opacity=".5"/><use href="#nx-flake"/>');
    s.setAttribute("style", "left:" + p[0] + "%;top:" + p[1] + "%;--s:" + p[2] + "px;--d:" + p[3] + "s;--p:" + p[4] + "s");
    fg.appendChild(s);
  });
  stage.insertBefore(fg, ph.nextSibling);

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
            '<circle class="h" cx="0" cy="7" r="11.5" fill="url(#nxLed' + (k % COUL.length) + ')"/><rect x="-2" y="-1" width="4" height="3.4" rx="1" fill="#1d2a1d"/>' +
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

  /* ---------- 6. les flammes du lampadaire (à gauche) et de la lanterne (à droite) qui scintillent ----------
     Comme des bougies : un tremblement rapide, une ondulation lente, et de temps en temps
     une petite baisse brusque (un courant d'air), tirés au hasard ; chaque flamme a son propre caractère.
     Le halo éclaire le verre et la neige autour. */
  (function(){
    var flammes = [].slice.call(ph.querySelectorAll(".nx-flamme")).map(function(fl){
      return {halo: fl.children[0], coeur: fl.children[1], n1: 0, n2: 0, creux: 0, nerf: .8 + Math.random() * .5};
    });
    if (!flammes.length || reduce) return;
    var av = 0, vu = true;
    if ("IntersectionObserver" in window) new IntersectionObserver(function(en){ vu = en[0].isIntersecting; }).observe(sec);
    (function bouge(now){
      requestAnimationFrame(bouge);
      if (!vu || document.hidden || now - av < 33) return;              // une trentaine d'images par seconde suffisent
      var dt = av ? Math.min(.1, (now - av) / 1000) : .033; av = now;
      flammes.forEach(function(f){
        f.n1 = f.n1 * Math.pow(.02, dt) + (Math.random() * 2 - 1) * 1.6 * f.nerf * Math.sqrt(dt);   // tremblement rapide
        f.n2 = f.n2 * Math.pow(.4, dt) + (Math.random() * 2 - 1) * .5 * Math.sqrt(dt);              // ondulation lente
        f.creux *= Math.pow(.015, dt);
        if (Math.random() < dt * .35) f.creux = .3 + Math.random() * .35;                            // courant d'air
        var v = Math.max(.15, Math.min(1, .72 + .32 * f.n1 + .3 * f.n2 - f.creux));
        f.halo.style.opacity = v.toFixed(3);
        f.halo.style.transform = "scale(" + (.9 + .14 * v).toFixed(3) + ")";
        f.coeur.style.opacity = (.45 + .55 * v).toFixed(3);
        f.coeur.style.transform = "scale(" + (.85 + .2 * v).toFixed(3) + "," + (.78 + .35 * v).toFixed(3) + ") skewX(" + (f.n1 * 5).toFixed(2) + "deg)";
      });
    })(0);
  })();

  /* ---------- 6 bis. au démarrage, la neige tombe plus vite, puis se calme (dès que l'intro est finie) ---------- */
  (function attendre(){
    var intro = document.getElementById("intro");
    if (document.documentElement.classList.contains("intro-on") || (intro && !intro.hidden)) return setTimeout(attendre, 150);
    if (window.NX_NEIGE && window.NX_NEIGE.elan && !reduce) window.NX_NEIGE.elan(2, 10);
  })();

  /* ---------- 7. le halo lumineux du titre, dessiné une fois pour toutes ----------
     Le contour doré de « d'Étréchy » qui luit et l'ombre du titre sont des filtres que le navigateur recalcule
     à chaque image dès que quelque chose bouge à l'écran (ici la neige) : très coûteux sur un grand écran.
     On les dessine donc une seule fois, à l'identique, dans une image fixe placée derrière les lettres,
     puis on retire les filtres. On redessine si la taille de l'écran change. */
  (function(){
    var titre = sec.querySelector(".tz-title"); if (!titre || !document.createElement("canvas").toBlob) return;
    // le dessin se fait dans un canevas hors page, puis devient une simple image intégrée au titre (rien à recalculer ensuite)
    var cv = document.createElement("canvas"), img = document.createElement("img");
    img.className = "nx-halo-titre"; img.alt = ""; img.setAttribute("aria-hidden", "true"); img.decoding = "sync";
    titre.insertBefore(img, titre.firstChild);
    var url = null;
    var essais = 0, rt;
    // prêt quand : la page et les polices sont chargées, l'intro est terminée et les lettres ont fini d'apparaître
    var charge = document.readyState === "complete", polices = !(document.fonts && document.fonts.status !== "loaded");
    addEventListener("load", function(){ charge = true; });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ polices = true; });
    function pret(){
      if (!charge || !polices) return false;
      var intro = document.getElementById("intro");
      if (document.documentElement.classList.contains("intro-on") || (intro && !intro.hidden)) return false;
      if (!titre.offsetWidth) return false;
      if (titre.getAnimations && titre.getAnimations({subtree: true}).some(function(a){ return a.playState !== "finished"; })) return false;
      return true;
    }
    function dessiner(){
      // (les mesures se font sur la mise en page, que l'image ne modifie pas)
      var W = titre.offsetWidth, H = titre.offsetHeight; if (!W || !H) return;
      // un halo est flou par nature : une définition normale suffit, même sur un écran haute définition
      var fs = parseFloat(getComputedStyle(titre).fontSize), pad = Math.max(70, fs * .3), dpr = 1;
      img.style.left = -pad + "px"; img.style.top = -pad + "px"; img.style.width = (W + 2 * pad) + "px"; img.style.height = (H + 2 * pad) + "px";
      cv.width = Math.round((W + 2 * pad) * dpr); cv.height = Math.round((H + 2 * pad) * dpr);
      var g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W + 2 * pad, H + 2 * pad);
      var lettres = [].slice.call(titre.querySelectorAll(".l1 .ch, .l2 .ch"));
      if (!lettres.length) return;
      // place exacte de chaque lettre (position dans la page, sans tenir compte des effets de défilement)
      var L = lettres.map(function(ch){
        var x = 0, y = 0, el = ch; while (el && el !== titre) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; }
        var cs = getComputedStyle(ch), deux = !!ch.closest(".l2");
        var font = cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
        g.font = font; var m = g.measureText(ch.textContent || " ");
        var A = m.fontBoundingBoxAscent, D = m.fontBoundingBoxDescent, lh = parseFloat(cs.lineHeight) || ch.offsetHeight;
        return {t: ch.textContent, font: font, x: x + pad, y: y + pad + (lh - (A + D)) / 2 + A, deux: deux, sw: parseFloat(cs.webkitTextStrokeWidth) || 2.4};
      });
      // comme sur la page, chaque ligne du titre est coupée à sa boîte (l'accent du É dépasse et n'apparaît pas) :
      // on dessine donc d'abord les lettres coupées à leur ligne, dans des calques à part, puis on en tire les ombres
      function calque(sel, trait){
        var c = document.createElement("canvas"); c.width = cv.width; c.height = cv.height;
        var x = c.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0);
        var ligne = titre.querySelector(sel); if (!ligne) return c;
        var lx = 0, ly = 0, el = ligne; while (el && el !== titre) { lx += el.offsetLeft; ly += el.offsetTop; el = el.offsetParent; }
        x.beginPath(); x.rect(lx + pad, ly + pad, ligne.offsetWidth, ligne.offsetHeight); x.clip();
        L.forEach(function(l){
          if (l.deux !== trait) return;
          x.font = l.font;
          if (trait) { x.lineWidth = l.sw; x.strokeStyle = "#000"; x.lineJoin = "round"; x.strokeText(l.t, l.x, l.y); }
          else { x.fillStyle = "#000"; x.fillText(l.t, l.x, l.y); }
        });
        return c;
      }
      var C1 = calque(".l1", false), C2 = calque(".l2", true);
      function ombre(couleur, flou, dx, dy, calques){
        var OFF = 20000;                                           // on pose les calques hors du cadre : seule leur ombre y arrive
        g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
        g.shadowColor = couleur; g.shadowBlur = flou * dpr; g.shadowOffsetX = OFF + dx * dpr; g.shadowOffsetY = dy * dpr;
        calques.forEach(function(c){ g.drawImage(c, -OFF, 0); });
        g.restore();
      }
      // les mêmes valeurs que les filtres d'origine (le flou d'une ombre de canevas vaut le rayon du filtre CSS)
      ombre("rgba(0,0,0,.75)", 28, 0, 6, [C1, C2]);                                // l'ombre d'origine du titre
      ombre("rgba(0,0,0,.6)", 10, 0, 4, [C2]);                                      // « d'Étréchy » : ombre portée
      ombre("rgba(255,170,60,.6)", fs * .12, 0, 0, [C2]);                           // halo orangé
      ombre("rgba(255,214,140,.9)", 2, 0, 0, [C2]);                                 // lueur dorée serrée
      cv.toBlob(function(b){
        if (!b) return;
        if (url) URL.revokeObjectURL(url);
        url = URL.createObjectURL(b);
        img.onload = function(){ titre.classList.add("nx-halo-fige"); };     // les filtres ne sont retirés qu'une fois l'image prête
        img.src = url;
      }, "image/png");
    }
    function quand(){
      if (pret()) { dessiner(); return; }
      if (++essais < 80) setTimeout(quand, 400);                // on réessaie pendant une trentaine de secondes
    }
    setTimeout(quand, 600);
    // si la taille change : les filtres reprennent le temps de redessiner l'image à la nouvelle taille
    addEventListener("resize", function(){ titre.classList.remove("nx-halo-fige"); clearTimeout(rt); rt = setTimeout(function(){ essais = 0; quand(); }, 250); });
  })();

})();
