/* =====================================================================
   LES FOUS D'ÉTRÉCHY · habillage de Noël commun à toutes les pages
   Chargé par toutes les pages de Noël (accueil compris), avant noel.js sur l'accueil.
   - les dégradés et dessins partagés (flocon doré, bonnet de Père Noël) ;
   La période d'affichage est réglée dans noel-dates.js (classe « noel » posée sur <html>).
   - le bandeau du haut : neige posée sur son bord, bonnet sur « Nous rejoindre » ;
   - la bande au-dessus du bandeau : le haut du décor peint, toujours visible ;
   - les couleurs « bleu nuit » pour les fonds qui changent au défilement (data-bg) ;
   - sur les autres pages : décor peint en tête de page, neige qui tombe, flocons dorés,
     neige posée sur le bas de l'en-tête et sur le haut du pied de page.
   Le décor ne capte aucun clic. Avec « réduire les animations », tout reste immobile.
   ===================================================================== */
(function(){
  "use strict";
  // hors de la période de Noël (voir noel-dates.js), on ne fait rien
  if (!document.documentElement.classList.contains("noel")) return;
  var NS = "http://www.w3.org/2000/svg", FOND = "assets/img/noel-fond.webp";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var accueil = !!document.querySelector("#ouverture.op, #ouverture.live");
  function svg(cls, vb, inner, par){
    var s = document.createElementNS(NS, "svg");
    s.setAttribute("class", cls); s.setAttribute("viewBox", vb); s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false");
    if (par) s.setAttribute("preserveAspectRatio", par);
    s.innerHTML = inner; return s;
  }

  /* ---------- les dégradés et motifs communs ---------- */
  var defs = svg("", "0 0 1 1",
    '<defs>' +
    '<filter id="nxGlow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
    '<filter id="nxWin" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
    '<radialGradient id="nxLight"><stop offset="0" stop-color="#fffbe6"/><stop offset=".45" stop-color="#ffd877"/><stop offset="1" stop-color="#ff9d2e"/></radialGradient>' +
    '<radialGradient id="nxHalo"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset=".35" stop-color="#ff9c35" stop-opacity=".28"/><stop offset="1" stop-color="#ff8a20" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="nxFlameGlow"><stop offset="0" stop-color="#fff6c8"/><stop offset=".5" stop-color="#ffc85a" stop-opacity=".7"/><stop offset="1" stop-color="#ff9a2a" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="nxGold" gradientUnits="userSpaceOnUse" x1="-50" y1="-50" x2="50" y2="50"><stop offset="0" stop-color="#fff3cc"/><stop offset=".45" stop-color="#ecc97f"/><stop offset="1" stop-color="#b8812f"/></linearGradient>' +
    '<linearGradient id="nxRuleL" gradientUnits="userSpaceOnUse" x1="10" x2="212"><stop offset="0" stop-color="#d3a24a" stop-opacity="0"/><stop offset="1" stop-color="#ecc97f"/></linearGradient>' +
    '<linearGradient id="nxRuleR" gradientUnits="userSpaceOnUse" x1="258" x2="460"><stop offset="0" stop-color="#ecc97f"/><stop offset="1" stop-color="#d3a24a" stop-opacity="0"/></linearGradient>' +
    '<linearGradient id="nxWood" x1="0" x2="1"><stop offset="0" stop-color="#3a1f0e"/><stop offset=".3" stop-color="#8a5630"/><stop offset=".48" stop-color="#d9a066"/><stop offset=".62" stop-color="#9a6236"/><stop offset="1" stop-color="#2e180a"/></linearGradient>' +
    '<linearGradient id="nxSign" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4c2a"/><stop offset=".5" stop-color="#5a361c"/><stop offset="1" stop-color="#3e2411"/></linearGradient>' +
    '<linearGradient id="nxIron" x1="0" x2="1"><stop offset="0" stop-color="#14110e"/><stop offset=".45" stop-color="#4a4038"/><stop offset="1" stop-color="#110e0b"/></linearGradient>' +
    '<radialGradient id="nxGlass" cx=".5" cy=".55"><stop offset="0" stop-color="#fff2c2"/><stop offset=".55" stop-color="#ffc463"/><stop offset="1" stop-color="#c8661b"/></radialGradient>' +
    '<linearGradient id="nxSnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#eef3fc"/><stop offset="1" stop-color="#c9d6ee"/></linearGradient>' +
    '<linearGradient id="nxGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f9ff"/><stop offset=".35" stop-color="#d4def2"/><stop offset="1" stop-color="#7f90bd"/></linearGradient>' +
    '<radialGradient id="nxRed" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#ff7a7a"/><stop offset=".4" stop-color="#d3152f"/><stop offset="1" stop-color="#5c0411"/></radialGradient>' +
    '<linearGradient id="nxHatRed" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ef2b45"/><stop offset=".6" stop-color="#c10f2b"/><stop offset="1" stop-color="#7a0716"/></linearGradient>' +
    '<linearGradient id="nxFur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d5dce8"/></linearGradient>' +
    '<linearGradient id="nxRibbon" x1="0" x2="1"><stop offset="0" stop-color="#8e0a1c"/><stop offset=".45" stop-color="#e3233d"/><stop offset="1" stop-color="#8e0a1c"/></linearGradient>' +
    '<linearGradient id="nxKraft" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecd0a4"/><stop offset="1" stop-color="#b98a58"/></linearGradient>' +
    '<linearGradient id="nxCone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5703e"/><stop offset="1" stop-color="#4f2c13"/></linearGradient>' +
    '<linearGradient id="nxFir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6b3d"/><stop offset="1" stop-color="#143a22"/></linearGradient>' +
    '<pattern id="nxStars" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M10 4l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L2.8 9.3l5-.7z" fill="#c4182f" opacity=".85"/><path d="M27 21l1.4 2.9 3.2.5-2.3 2.2.5 3.2-2.8-1.5-2.8 1.5.5-3.2-2.3-2.2 3.2-.5z" fill="#c4182f" opacity=".7"/></pattern>' +
    '<pattern id="nxDots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2.2" fill="#fff" opacity=".85"/><circle cx="16" cy="16" r="1.6" fill="#fff" opacity=".7"/></pattern>' +
    // flocon doré
    '<symbol id="nx-flake" viewBox="-50 -50 100 100"><g stroke="url(#nxGold)" stroke-width="4" stroke-linecap="round" fill="none">' +
      [0, 60, 120, 180, 240, 300].map(function(a){ return '<g transform="rotate(' + a + ')"><path d="M0 0V-45M0-17l-10-10M0-17l10-10M0-31l-8-8M0-31l8-8"/></g>'; }).join("") +
    '</g><circle r="5" fill="#ecc97f"/></symbol>' +
    // bonnet de Père Noël
    '<symbol id="nx-hat" viewBox="0 0 124 100">' +
      '<path d="M14 72C19 38 44 10 76 10c22 0 37 18 38 46l-11 3c-2-15-10-24-20-23 4 12 10 25 16 36z" fill="url(#nxHatRed)"/>' +
      '<path d="M76 10c22 0 37 18 38 46l-11 3c-2-15-10-24-20-23-1-9-3-18-7-26z" fill="#000" opacity=".18"/>' +
      '<path d="M24 64c4-22 20-40 42-46" stroke="#fff" stroke-opacity=".28" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      '<rect x="6" y="60" width="102" height="26" rx="13" fill="url(#nxFur)"/>' +
      '<g fill="#fff" opacity=".75"><circle cx="16" cy="66" r="6"/><circle cx="34" cy="64" r="7"/><circle cx="54" cy="65" r="6"/><circle cx="74" cy="64" r="7"/><circle cx="94" cy="66" r="6"/></g>' +
      '<g fill="#b9c3d4" opacity=".55"><circle cx="24" cy="81" r="5"/><circle cx="46" cy="82" r="5"/><circle cx="68" cy="82" r="5"/><circle cx="90" cy="81" r="5"/></g>' +
      '<circle cx="110" cy="62" r="13" fill="url(#nxFur)"/><circle cx="106" cy="57" r="5" fill="#fff"/>' +
    '</symbol>' +
    '</defs>');
  defs.setAttribute("style", "position:absolute;width:0;height:0");
  document.body.appendChild(defs);


  /* ---------- le bandeau du haut ---------- */
  var nav = document.querySelector(".site-nav");
  if (nav) {
    var deco = document.createElement("div"); deco.className = "nx-navdeco";
    var nsn = document.createElement("div"); nsn.className = "nx-navsnow"; deco.appendChild(nsn);   // croûte de neige (assets/img/noel-neige.png)
    nav.insertBefore(deco, nav.firstChild);
    var cta = nav.querySelector(".sn-cta");
    if (cta) cta.appendChild(svg("nx-hat-cta", "0 0 124 100", '<use href="#nx-hat"/>'));
  }
  // la bande au-dessus du bandeau montre toujours le haut du décor : on ne voit jamais la page défiler derrière
  var band = document.createElement("div"); band.className = "nx-topband"; band.setAttribute("aria-hidden", "true");
  band.style.backgroundImage = "url(" + FOND + ")"; document.body.appendChild(band);

  /* ---------- fonds qui changent au défilement : les bruns deviennent bleu nuit ---------- */
  var BLEU = {"#120d0a": "#070c20", "#1d140f": "#0b1430", "#291c14": "#111d42", "#33190f": "#15224d"};
  [].slice.call(document.querySelectorAll("[data-bg]")).forEach(function(el){
    var c = (el.getAttribute("data-bg") || "").toLowerCase(); if (BLEU[c]) el.setAttribute("data-bg", BLEU[c]);
  });

  if (accueil) return;   // l'accueil a son propre décor (noel.js)

  /* ---------- en-tête de la page : le décor peint, assombri pour que le texte reste lisible ---------- */
  var hero = document.querySelector("header#hero, header.lhero, main > section:first-of-type");
  // la salle de projection du Cours du samedi est déjà une image : on la laisse telle quelle
  if (hero && hero.matches(".cs-hero")) hero = null;
  if (hero) {
    hero.classList.add("nx-hero");
    var hb = document.createElement("div"); hb.className = "nx-hero-fond"; hb.setAttribute("aria-hidden", "true");
    hb.style.backgroundImage = "url(" + FOND + ")";
    hero.insertBefore(hb, hero.firstChild);
    var hc = document.createElement("div"); hc.className = "nx-croute nx-croute-bas"; hc.setAttribute("aria-hidden", "true"); hero.appendChild(hc);
    // quelques flocons dorés
    [[86, 22, 34, 30, 0], [93, 58, 22, 24, -1.4], [74, 78, 18, 26, -2.2], [62, 16, 16, 22, -.8]].forEach(function(p){
      var s = svg("nx-flake", "-50 -50 100 100", '<use href="#nx-flake"/>');
      s.setAttribute("style", "left:" + p[0] + "%;top:" + p[1] + "%;--s:" + p[2] + "px;--d:" + p[3] + "s;--p:" + p[4] + "s");
      hero.appendChild(s);
    });
  }
  // de la neige posée sur le haut du pied de page
  var foot = document.querySelector("footer");
  if (foot) { var fc = document.createElement("div"); fc.className = "nx-croute nx-croute-haut"; fc.setAttribute("aria-hidden", "true"); foot.insertBefore(fc, foot.firstChild); }

  /* ---------- la neige qui tombe, sur toute la page ---------- */
  var cv = document.createElement("canvas"); cv.className = "nx-neige-tombe"; cv.setAttribute("aria-hidden", "true"); document.body.appendChild(cv);
  if (!cv.getContext) return;
  var cx = cv.getContext("2d"), W = 0, H = 0, flakes = [], last = 0, dpr = Math.min(2, devicePixelRatio || 1);
  var spr = document.createElement("canvas"); spr.width = spr.height = 64;
  (function(){ var g = spr.getContext("2d"), rg = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    rg.addColorStop(0, "rgba(255,255,255,1)"); rg.addColorStop(.35, "rgba(240,246,255,.75)"); rg.addColorStop(1, "rgba(220,232,255,0)"); g.fillStyle = rg; g.fillRect(0, 0, 64, 64); })();
  function mk(){ var big = Math.random() < .08; return {x: Math.random() * W, y: Math.random() * H, s: big ? 7 + Math.random() * 9 : 1.5 + Math.random() * 3.6, v: big ? .9 + Math.random() * 1.1 : .3 + Math.random() * .8, a: Math.random() * 6.28, o: big ? .3 + Math.random() * .3 : .4 + Math.random() * .5}; }
  function size(){
    W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    flakes = []; for (var q = Math.min(170, Math.round(W * H / 9000)); q--;) flakes.push(mk());
    draw();
  }
  function draw(){
    cx.clearRect(0, 0, W, H);
    flakes.forEach(function(p){
      if (!reduce) { p.a += .015; p.y += p.v; p.x += Math.sin(p.a) * .45; }
      if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
      cx.globalAlpha = p.o; cx.drawImage(spr, p.x - p.s / 2, p.y - p.s / 2, p.s, p.s);
    });
    cx.globalAlpha = 1;
  }
  size(); addEventListener("resize", size);
  if (reduce) return;
  (function loop(now){ requestAnimationFrame(loop); if (document.hidden || now - last < 30) return; last = now; draw(); })(0);
})();
