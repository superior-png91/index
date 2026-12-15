/* =====================================================================
   LES FOUS D'ÉTRÉCHY · habillage de Noël commun à toutes les pages
   Chargé par toutes les pages de Noël (accueil compris), avant noel.js sur l'accueil.
   - les dégradés et dessins partagés (flocon doré, bonnet de Père Noël) ;
   La période d'affichage est réglée dans noel-dates.js (classe « noel » posée sur <html>).
   - le bandeau du haut : neige posée sur son bord, bonnet sur « Nous rejoindre »,
     guirlande LED en festons et boules de Noël qui se balancent ;
   - la neige qui tombe et virevolte, sur toutes les pages (moteur NX_NEIGE, repris par noel.js) ;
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
  var NS = "http://www.w3.org/2000/svg", FOND = "assets/img/noel-fond.webp?v=5";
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
    ["#ffd36b", "#ff4d5e", "#8dffb0", "#7fd3ff", "#fff1cf", "#ff9f43"].map(function(c, i){
      return '<radialGradient id="nxLed' + i + '"><stop offset="0" stop-color="' + c + '" stop-opacity=".9"/><stop offset=".45" stop-color="' + c + '" stop-opacity=".35"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient>'; }).join("") +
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

  /* =====================================================================
     LA GUIRLANDE LED ET LES BOULES DE NOËL DU BANDEAU
     - une guirlande en festons le long du bas du bandeau : des LED de couleur qui scintillent
       en vague, comme une vraie guirlande à programme ;
     - des boules de Noël suspendues dans les espaces libres du bandeau (jamais sur le texte
       ni sur les boutons) : elles se balancent doucement, et plus fort quand la souris les frôle
       ou quand on fait défiler la page.
     Rien de tout cela ne capte les clics.
     ===================================================================== */
  /* =====================================================================
     LE PROGRAMMATEUR DES GUIRLANDES LED
     Comme une vraie guirlande à programmes : toutes les 6 à 14 secondes, un nouveau jeu de lumière
     est tiré au hasard (jamais deux fois le même de suite), avec une vitesse et un sens au hasard :
     scintillement, vague, respiration, étincelles, chenillard, une couleur à la fois, ou tout allumé.
     Chaque guirlande a son propre programmateur : celle du bandeau et celle de l'échiquier ne sont pas en phase.
     ===================================================================== */
  var programmes = [], ledAvant = 0, ledLance = false;
  var JEUX = ["scintille", "vague", "respire", "etincelles", "chenillard", "couleurs", "fixe"];
  function hasard(a, b){ return a + Math.random() * (b - a); }
  function NX_LED(liste, p){
    p = p || {mode: null, fin: 0, prm: {}};
    p.b = [].slice.call(liste).map(function(el, i){ return {el: el, i: i, c: +el.getAttribute("data-c") || 0, l: 1, cible: 1, fin: 0, ecrit: -1}; });
    if (programmes.indexOf(p) < 0) programmes.push(p);
    if (!reduce && !ledLance) { ledLance = true; requestAnimationFrame(boucleLed); }
    return p;
  }
  function choisirJeu(p, t){
    var choix = JEUX.filter(function(j){ return j !== p.mode && !(j === "fixe" && p.mode === null); });
    var m = choix[Math.random() * choix.length | 0], P = {};
    if (m === "scintille") { P.on = hasard(.45, .75); P.dmin = hasard(.08, .25); P.dmax = hasard(.4, 1.3); P.k = 16; }
    else if (m === "vague") { P.lg = hasard(5, 16); P.v = (Math.random() < .5 ? -1 : 1) * hasard(.35, 1.3); P.p = hasard(1.5, 4); P.k = 12; }
    else if (m === "respire") { P.w = hasard(.9, 2.4); P.dc = hasard(.6, 2.2); P.k = 6; }
    else if (m === "etincelles") { P.pf = hasard(.12, .3); P.k = 24; }
    else if (m === "chenillard") { P.g = 2 + (Math.random() * 3 | 0); P.per = hasard(.18, .7); P.sens = Math.random() < .5 ? -1 : 1; P.k = 14; }
    else if (m === "couleurs") { P.per = hasard(.5, 1.6); P.k = 8; }
    else P.k = 4;
    p.mode = m; p.prm = P; p.fin = t + (m === "fixe" ? hasard(3, 6) : hasard(6, 14));
  }
  function boucleLed(now){
    requestAnimationFrame(boucleLed);
    var t = now / 1000;
    if (document.hidden || t - ledAvant < 1 / 24) return;            // 24 images par seconde suffisent
    var dt = ledAvant ? Math.min(.1, t - ledAvant) : .04; ledAvant = t;
    programmes.forEach(function(p){
      if (!p.b.length || !p.b[0].el.isConnected) return;
      if (t > p.fin) choisirJeu(p, t);
      var P = p.prm, m = p.mode, n = p.b.length;
      p.b.forEach(function(b){
        var c = 1;
        if (m === "scintille") { if (t > b.fin) { b.cible = Math.random() < P.on ? hasard(.75, 1) : hasard(.06, .25); b.fin = t + hasard(P.dmin, P.dmax); } c = b.cible; }
        else if (m === "vague") { var w = .5 + .5 * Math.cos((b.i / P.lg - t * P.v) * 6.2832); c = .1 + .9 * Math.pow(w, P.p); }
        else if (m === "respire") c = .2 + .8 * (.5 + .5 * Math.sin(t * P.w + b.c * P.dc));
        else if (m === "etincelles") { if (t > b.fin) { var f = Math.random() < P.pf; b.cible = f ? .05 : hasard(.8, 1); b.fin = t + (f ? hasard(.05, .16) : hasard(.25, 1.8)); } c = b.cible; }
        else if (m === "chenillard") c = ((b.i + P.sens * Math.floor(t / P.per)) % P.g + P.g) % P.g === 0 ? 1 : .1;
        else if (m === "couleurs") c = (b.c + Math.floor(t / P.per)) % 3 === 0 ? 1 : .14;
        b.l += (c - b.l) * Math.min(1, dt * P.k);
        if (Math.abs(b.l - b.ecrit) > .01) { b.ecrit = b.l; b.el.style.setProperty("--l", b.l.toFixed(3)); }
      });
    });
  }
  window.NX_LED = NX_LED;

  function guirlande(nav, deco){
    var COUL = ["#ffd36b", "#ff4d5e", "#8dffb0", "#7fd3ff", "#fff1cf", "#ff9f43"];
    var led = document.createElementNS(NS, "svg"); led.setAttribute("class", "nx-led"); led.setAttribute("aria-hidden", "true"); led.setAttribute("focusable", "false");
    deco.appendChild(led);
    var boules = document.createElement("div"); boules.className = "nx-boules"; boules.setAttribute("aria-hidden", "true");
    deco.insertBefore(boules, deco.firstChild);           // les fils passent derrière la neige du bandeau
    var liste = [], creux = [], sagG = 0, progNav = null;

    function construireLed(){
      var w = nav.clientWidth; if (!w) return;
      var mob = w < 761, seg0 = mob ? 120 : 180, sag = mob ? 9 : 14, n = Math.max(2, Math.round(w / seg0)), seg = w / n;
      var fil = "", bulbes = "", k = 0, par = mob ? 5 : 7;
      creux = []; sagG = sag;
      for (var i = 0; i < n; i++) {
        var x0 = i * seg, x1 = x0 + seg, cxq = x0 + seg / 2, cy = 2 * sag;
        fil += (i ? "" : "M0 0") + "Q" + cxq.toFixed(1) + " " + cy + " " + x1.toFixed(1) + " 0";
        creux.push(cxq);
        for (var j = 0; j < par; j++) {
          var t = (j + .5) / par, u = 1 - t;
          var x = u * u * x0 + 2 * u * t * cxq + t * t * x1, y = 2 * u * t * cy;
          var dx = 2 * u * (cxq - x0) + 2 * t * (x1 - cxq), dy = 2 * u * cy - 2 * t * cy;
          var a = Math.atan2(dy, dx) * 180 / Math.PI + 90, c = COUL[k % COUL.length];
          // l'allumage de chaque LED est piloté par le programmateur (jeux de lumière au hasard)
          bulbes += '<g class="nx-bulbe" data-c="' + (k % COUL.length) + '" style="--c:' + c + '" transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + a.toFixed(1) + ')">' +
            '<circle class="h" cx="0" cy="8" r="12.5" fill="url(#nxLed' + (k % COUL.length) + ')"/>' +
            '<rect x="-2.2" y="-1" width="4.4" height="4" rx="1" fill="#1d2a1d"/>' +
            '<path class="b" d="M0 2.6c3.1 0 3.4 3.6 3.4 6 0 2.8-1.6 4.9-3.4 4.9S-3.4 11.4-3.4 8.6c0-2.4.3-6 3.4-6z"/>' +
            '<ellipse cx="-1.1" cy="6.4" rx=".9" ry="1.8" fill="#fff" opacity=".55"/></g>';
          k++;
        }
      }
      led.setAttribute("viewBox", "0 -4 " + w.toFixed(1) + " " + (2 * sag + 22));
      led.setAttribute("style", "width:" + w + "px;height:" + (2 * sag + 22) + "px");
      led.innerHTML = '<path d="' + fil + '" fill="none" stroke="#15301f" stroke-width="1.6"/><path d="' + fil + '" fill="none" stroke="#3b6b45" stroke-width=".6" opacity=".6"/>' + bulbes;
      progNav = NX_LED(led.querySelectorAll(".nx-bulbe"), progNav);
    }

    // une boule de Noël (dessin vectoriel) : rouge à bande dorée, or à pois rouges, bleu glacé à flocons, vert sapin à paillettes.
    // Les motifs (« mot ») sont placés en longitude sur la sphère : en faisant varier l'angle de la boule, ils défilent
    // d'un bord à l'autre, se resserrent près des bords et passent derrière ; le reflet de lumière, lui, reste fixe.
    var MOTIFS = {
      // rouge : des losanges rouges sur la bande dorée, et deux petites étincelles
      r: [0, 1, 2, 3, 4, 5].map(function(i){ return [i * 1.0472, "bande", '<path d="M0-2.5 1.8 0 0 2.5-1.8 0z" fill="#a50d24"/>']; })
         .concat([[.6, -9, '<circle r=".9" fill="#fff" opacity=".8"/>'], [3.5, 8, '<circle r=".8" fill="#fff" opacity=".7"/>']]),
      // or : des pois rouges à différentes hauteurs
      o: [[0, -6, 2.3], [.9, 4, 2.1], [1.8, -2, 2.4], [2.7, 8, 1.8], [3.6, -9, 1.9], [4.5, 1, 2.3], [5.4, -4, 2], [1.3, 10, 1.4], [3.1, 2, 1.6], [5, 9, 1.5]]
         .map(function(d){ return [d[0], d[1], '<circle r="' + d[2] + '" fill="#c8102e"/>']; }),
      // bleu glacé : deux flocons blancs de part et d'autre, et des points de givre
      b: [[0, 0, 7], [3.1416, 0, 7], [1.57, -9, 2.6], [4.71, 9, 2.6]].map(function(d){
           return [d[0], d[1], '<g stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".92">' + [0, 60, 120].map(function(a){
             return '<path transform="rotate(' + a + ') scale(' + (d[2] / 8).toFixed(2) + ')" d="M0-8V8M-2.5-6 0-4 2.5-6M-2.5 6 0 4 2.5 6"/>'; }).join("") + '</g>']; }),
      // vert sapin : des paillettes dorées
      v: [[0, -7, .9], [.7, 6, .8], [1.4, -11, .7], [2.1, 9, .9], [2.8, -4, .8], [3.5, 11, .7], [4.2, -9, .9], [4.9, 5, .8], [5.6, -2, .7], [1, 1, .6], [3.9, -1, .6]]
         .map(function(d){ return [d[0], d[1], '<circle r="' + d[2] + '" fill="#fff6d8"/>']; })
    };
    function dessinBoule(v){
      var g = {r: ["#ff8a8a", "#d3152f", "#6a0614"], o: ["#fff2c4", "#e2b04f", "#8a5a18"], b: ["#e6f6ff", "#6fb6e6", "#1d4f86"], v: ["#9be3a9", "#1f7a3d", "#0b3a1c"]}[v];
      var id = "nxb" + Math.random().toString(36).slice(2, 7);
      var fond = {
        r: '<path d="M-15.6-3.5Q0-.5 15.6-3.5L15.9 2.5Q0 5.5-15.9 2.5z" fill="#ecc97f"/><path d="M-15.6-3.5Q0-.5 15.6-3.5" stroke="#fff3c8" stroke-width=".7" fill="none" opacity=".8"/>',
        o: '', b: '',
        v: '<path d="M-16 0Q0 4 16 0" stroke="#ecc97f" stroke-width="2.2" fill="none"/>'
      }[v];
      var mots = MOTIFS[v].map(function(m){ return '<g class="mot" data-lon="' + m[0].toFixed(3) + '" data-y="' + m[1] + '">' + m[2] + '</g>'; }).join("");
      return '<svg viewBox="-20 -27 40 47" aria-hidden="true" focusable="false"><defs><radialGradient id="' + id + '" cx=".35" cy=".3" r=".8">' +
        '<stop offset="0" stop-color="' + g[0] + '"/><stop offset=".45" stop-color="' + g[1] + '"/><stop offset="1" stop-color="' + g[2] + '"/></radialGradient>' +
        '<clipPath id="' + id + 'c"><circle r="15.6"/></clipPath>' +
        '<radialGradient id="' + id + 'o" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient></defs>' +
        '<rect x="-4.5" y="-24" width="9" height="7" rx="1.5" fill="url(#nxGold)"/><path d="M-4.5-20.5h9" stroke="#8a5a18" stroke-width=".8"/>' +
        '<circle r="16" fill="url(#' + id + ')"/>' + fond +
        '<g clip-path="url(#' + id + 'c)">' + mots + '</g>' +
        '<circle r="16" fill="url(#' + id + 'o)"/>' +                         // l'ombre du bord, par-dessus les motifs : effet de volume
        '<ellipse cx="-6" cy="-8" rx="4.5" ry="2.6" transform="rotate(-35 -6 -8)" fill="#fff" opacity=".7"/><circle cx="-10" cy="-2" r="1.2" fill="#fff" opacity=".5"/>' +
        '<circle r="16" fill="none" stroke="#000" stroke-opacity=".18"/></svg>';
    }
    // place les motifs d'une boule pour l'angle de rotation « th » (en radians)
    function tourner(b){
      var R = 15.2;
      for (var i = 0; i < b.mots.length; i++) {
        var m = b.mots[i], phi = m.lon + b.th, c = Math.cos(phi);
        if (c <= .04) { if (m.vis) { m.el.setAttribute("opacity", "0"); m.vis = false; } continue; }
        var y = m.bande ? -.5 + 1.5 * (1 - Math.pow(Math.sin(phi) * R / 15.7, 2)) : m.y;
        var ry = Math.sqrt(Math.max(0, R * R - y * y)), x = ry * Math.sin(phi);
        m.el.setAttribute("transform", "translate(" + x.toFixed(2) + " " + y.toFixed(2) + ") scale(" + c.toFixed(3) + " 1)");
        m.el.setAttribute("opacity", (.35 + .65 * c).toFixed(2)); m.vis = true;
      }
    }

    // les espaces libres du bandeau : à gauche du logo, entre le nom du club et les rubriques, après le dernier bouton
    function espaces(){
      var r = nav.getBoundingClientRect(), out = [];
      function vis(el){ if (!el) return null; var b = el.getBoundingClientRect(); return b.width && b.height ? b : null; }
      var brand = vis(nav.querySelector(".sn-brand")), g = vis(nav.querySelector(".sn-gnav")), burg = vis(nav.querySelector(".sn-burger"));
      var droite = g || burg, items = [].slice.call(nav.querySelectorAll(".sn-gnav > *, .sn-burger")).map(vis).filter(Boolean);
      var fin = items.reduce(function(m, b){ return Math.max(m, b.right); }, droite ? droite.right : r.right);
      if (brand) out.push([r.left + 6, brand.left - 8]);
      if (brand && droite) out.push([brand.right + 14, droite.left - 14]);
      out.push([fin + 10, r.right - 6]);
      return out.map(function(a){ return [a[0] - r.left, a[1] - r.left]; }).filter(function(a){ return a[1] - a[0] >= 30; });
    }

    var VAR = ["r", "o", "b", "v"], top0 = 0, aRefaire = false;
    // une boule : accrochée en (x, haut) dans le repère du bandeau, au bout d'un fil de longueur « fil »
    function boule(x, haut, fil, d, k, ySouris, sous){
      var b = document.createElement("div"); b.className = "nx-boule" + (sous ? " sous" : "");
      b.style.left = x.toFixed(1) + "px"; b.style.top = haut.toFixed(1) + "px";
      b.style.setProperty("--fil", fil.toFixed(1) + "px"); b.style.setProperty("--d", d + "px");
      b.innerHTML = '<div class="nx-boule-in"><i class="fil"></i>' + dessinBoule(VAR[k % 4]) + '</div>';
      boules.appendChild(b);
      // un pendule : plus le fil est long, plus la boule se balance lentement ; chacune a son rythme et sa position de départ
      var T = 1.35 + fil / 55 + hasard(-.15, .15);
      var mots = [].slice.call(b.querySelectorAll(".mot")).map(function(el){
        var y = el.getAttribute("data-y"); return {el: el, lon: +el.getAttribute("data-lon"), y: +y || 0, bande: y === "bande", vis: true}; });
      // la vrille : le fil se tord d'un côté puis de l'autre (oscillation lente, 7 à 14 s), autour d'un angle de repos qui dérive au hasard
      var o = {el: b, x: x, y: ySouris, a: hasard(-.05, .05), w: hasard(-.08, .08), w0: 6.2832 / T, n: 0, nc: 0, nf: 0, vl: 0, lag: hasard(.2, 1.2),
        mots: mots, th: hasard(0, 6.28), om: hasard(-.5, .5), th0: 0, kt: Math.pow(6.2832 / hasard(7, 14), 2), tf: 0, tc: 0};
      o.th0 = o.th; tourner(o);
      liste.push(o);
    }
    // sous la guirlande, une zone est libre si aucun texte, bouton ou image ne s'y trouve (au chargement de la page)
    var INLINE = /^(A|BUTTON|IMG|INPUT|SELECT|TEXTAREA|VIDEO|PICTURE|LABEL)$/, BLOC = /^(P|H[1-6]|LI|SPAN|EM|B|STRONG|SMALL|FIGURE|DD|DT|BLOCKQUOTE)$/;
    // pendant le test, tous les éléments répondent au pointeur (certains textes l'ignorent d'habitude)
    function zoneLibre(x0, y0, x1, y1){
      var h = document.documentElement; h.classList.add("nx-sonde");
      try { return sonde(x0, y0, x1, y1); } finally { h.classList.remove("nx-sonde"); }
    }
    function touche(r, x0, y0, x1, y1){ return r.width && r.height && r.right > x0 - 14 && r.left < x1 + 14 && r.bottom > y0 - 8 && r.top < y1 + 8; }
    var BLOCS_PLEINS = ".op-board, .op-card, .fi-skip, .ticker, .nx-board-back, .op-wrap, #moA";
    function sonde(x0, y0, x1, y1){
      var vus = [];
      for (var i = 0; i <= 2; i++) for (var j = 0; j <= 3; j++) {
        var px = x0 + (x1 - x0) * i / 2, py = y0 + (y1 - y0) * j / 3;
        if (px < 0 || px > innerWidth || py > innerHeight) return false;
        document.elementsFromPoint(px, py).forEach(function(el){ if (vus.indexOf(el) < 0) vus.push(el); });
      }
      var pleins = document.querySelectorAll(BLOCS_PLEINS);
      for (var z = 0; z < pleins.length; z++) if (!pleins[z].closest('[aria-hidden="true"]') || pleins[z].matches(".nx-board-back")) { if (touche(pleins[z].getBoundingClientRect(), x0, y0, x1, y1)) return false; }
      for (var e = 0; e < vus.length; e++) {
        var el = vus[e];
        if (el.matches && el.matches(BLOCS_PLEINS) && touche(el.getBoundingClientRect(), x0, y0, x1, y1)) return false;   // échiquier, carte, bandeau des dates…
        if (nav.contains(el) || (el.closest && el.closest('#intro, .intro, .site-menu, [aria-hidden="true"]'))) continue;   // l'intro, le menu et les décors ne comptent pas
        if (INLINE.test(el.tagName)) return false;
        if (BLOC.test(el.tagName)) {
          // un paragraphe peut être bien plus large que son texte : on regarde le texte lui-même
          var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n, rg = document.createRange();
          while ((n = tw.nextNode())) {
            if (!/\S/.test(n.nodeValue)) continue;
            rg.selectNodeContents(n);
            var rs = rg.getClientRects();
            for (var q = 0; q < rs.length; q++) if (touche(rs[q], x0, y0, x1, y1)) return false;
          }
          var cs = el.querySelectorAll("span, img, a, b, i");   // pastilles et icônes dans la ligne (ex. « a1 »)
          for (var c = 0; c < cs.length; c++) if (touche(cs[c].getBoundingClientRect(), x0, y0, x1, y1)) return false;
        }
      }
      return true;
    }
    function construireBoules(){
      boules.innerHTML = ""; liste = [];
      var r = nav.getBoundingClientRect(), mob = nav.clientWidth < 761, d = mob ? 21 : 32, hb = nav.offsetHeight, k = 0;
      top0 = r.top;                                         // les fils partent du haut de l'écran
      // 1. dans les espaces libres du bandeau
      espaces().forEach(function(a){
        var w = a[1] - a[0], nb = Math.min(mob ? 2 : 3, Math.floor(w / (d + 14)));
        for (var i = 0; i < nb; i++) {
          var x = a[0] + w * (i + .5) / nb, fil = top0 + hb * (.12 + .2 * (k % 3) / 2);
          fil = Math.min(fil, top0 + hb - d * 1.05 - 4);
          boule(x, -top0, fil, d, k, fil + d * .6);
          k++;
        }
      });
      // 2. accrochées aux festons de la guirlande, sous le bandeau (sur ordinateur, et seulement là où rien n'est dessous)
      aRefaire = scrollY > 60;                              // page déjà descendue : on placera ces boules en revenant en haut
      if (mob || aRefaire) return;
      var d2 = 36, pris = [], L = [10, 24, 16, 30];
      creux.forEach(function(x, i){
        if (pris.length >= 4) return;
        if (pris.length && x - pris[pris.length - 1] < 300) return;
        var fil = L[(i + k) % L.length], yb = r.top + hb + sagG - 2;
        if (!zoneLibre(r.left + x - d2 * .6, yb, r.left + x + d2 * .6, yb + fil + d2 * 1.2 + 8)) return;
        pris.push(x);
        boule(x, hb + sagG - 2, fil, d2, k + i, yb + fil + d2 * .6, true);
      });
    }

    function tout(){ construireLed(); construireBoules(); boules.classList.toggle("replie", scrollY > 60); }
    // les boules accrochées sous le bandeau s'effacent dès qu'on descend dans la page (elles ne gênent pas la lecture)
    addEventListener("scroll", function(){
      boules.classList.toggle("replie", scrollY > 60);
      if (aRefaire && scrollY <= 60) construireBoules();
    }, {passive: true});
    tout();
    var rt; addEventListener("resize", function(){ clearTimeout(rt); rt = setTimeout(tout, 150); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(tout);
    addEventListener("load", tout);
    if (reduce) return;

    // le balancement : chaque boule est un petit pendule, poussé par de petits souffles d'air tirés au hasard
    // (qui changent toutes les 0,6 à 3 secondes, parfois plus forts), par les rafales qui font tourbillonner la neige,
    // par la souris qui la frôle et par le défilement de la page
    var prev = 0;
    function pousser(i, v, tour){ var b = liste[i]; if (!b) return; b.w = Math.max(-6, Math.min(6, b.w + v)); if (tour) b.om = Math.max(-4, Math.min(4, b.om + tour)); }
    function pas(now){
      requestAnimationFrame(pas);
      if (document.hidden) { prev = 0; return; }
      var t = now / 1000, dt = prev ? Math.min(.05, t - prev) : .016; prev = t;
      liste.forEach(function(b){
        if (t > b.nf) { b.nc = hasard(-1, 1) * (Math.random() < .18 ? 2.4 : 1); b.nf = t + hasard(.6, 3); }
        b.n += (b.nc - b.n) * Math.min(1, dt * hasard(.8, 2.2));
        b.vl += ((vent.a || 0) - b.vl) * Math.min(1, dt / b.lag);           // la rafale arrive sur chaque boule avec un petit retard
        var k2 = b.w0 * b.w0, F = k2 * (.045 * b.n + .0035 * b.vl);
        b.w += (F - k2 * b.a - .55 * b.w) * dt; b.a += b.w * dt;
        if (b.a > .9) { b.a = .9; b.w *= -.4; } else if (b.a < -.9) { b.a = -.9; b.w *= -.4; }
        b.el.style.transform = "rotate(" + (b.a * 57.3).toFixed(2) + "deg)";
        // la rotation sur elle-même : retour lent vers l'angle de repos du fil, qui change au hasard (parfois d'un demi-tour ou plus)
        if (t > b.tf) { b.th0 = b.th + hasard(-1, 1) * (Math.random() < .3 ? hasard(2.5, 5) : hasard(.6, 2)); b.tf = t + hasard(4, 12); }
        b.om += (-b.kt * (b.th - b.th0) - .22 * b.om + .25 * b.n * b.kt) * dt;
        b.om = Math.max(-4, Math.min(4, b.om)); b.th += b.om * dt;
        tourner(b);
      });
    }
    requestAnimationFrame(pas);
    var px = null, pt = 0;
    addEventListener("pointermove", function(e){
      var now = performance.now(), vx = 0;
      if (px !== null && now > pt) vx = (e.clientX - px) / (now - pt);      // pixels par milliseconde
      px = e.clientX; pt = now;
      if (!liste.length || e.clientY > liste.reduce(function(m, b){ return Math.max(m, b.y); }, 0) + 40) return;
      var r = nav.getBoundingClientRect();
      liste.forEach(function(b, i){
        var dx = e.clientX - (r.left + b.x), dy = e.clientY - (b.y);
        if (Math.abs(dx) < 28 && Math.abs(dy) < 30) pousser(i, Math.max(-3, Math.min(3, vx * 2.2)) || (dx < 0 ? .8 : -.8), Math.max(-1.2, Math.min(1.2, vx * 1.4)));
      });
    }, {passive: true});
    var sy = scrollY;
    addEventListener("scroll", function(){
      var d = scrollY - sy; sy = scrollY; if (!d) return;
      var v = Math.max(-1.2, Math.min(1.2, d * .012));
      liste.forEach(function(b, i){ pousser(i, v * (.7 + .3 * ((i % 3) / 2))); });
    }, {passive: true});
  }

  /* =====================================================================
     LA NEIGE POSÉE SUR UNE VAGUE DORÉE
     Un manteau de neige au bord irrégulier, posé juste au-dessus du filet doré de la vague
     (la vague est étirée à la largeur de l'écran : l'épaisseur est recalculée en pixels à chaque redimensionnement).
     ===================================================================== */
  function neigeSurVague(sv){ neigeSurLigne(sv, sv.querySelector(".wave-line")); }
  // même manteau de neige posé sur n'importe quel filet doré d'un SVG étiré (vague, diagonale du fou…)
  function neigeSurLigne(sv, ligne, ep0, epv){
    ep0 = ep0 || 6; epv = epv || 5;
    var g = document.createElementNS(NS, "g");
    g.setAttribute("class", "nx-vague-neige"); sv.appendChild(g);
    var vb = (sv.getAttribute("viewBox") || "0 0 1440 120").split(/[\s,]+/).map(Number), L = ligne.getTotalLength();
    var N = 160, base = [], bruit = [];
    for (var i = 0; i <= N; i++) { var q = ligne.getPointAtLength(L * i / N); base.push([q.x, q.y]); }
    for (var j = 0; j <= N; j++) bruit.push(.55 + .45 * Math.sin(j * .83) * Math.sin(j * .37 + 1.7) + .25 * Math.sin(j * 2.9));
    function trace(){
      var hpx = sv.getBoundingClientRect().height || 100, u = vb[3] / hpx;           // unités de la vague pour 1 pixel
      var bas = 1.4 * u, haut = [], d = "";
      for (var i = 0; i <= N; i++) {
        var ep = (ep0 + epv * Math.max(0, bruit[i])) * u;                               // 6 à 11 px d'épaisseur par défaut
        haut.push([base[i][0], base[i][1] - bas - ep]);
      }
      d = "M" + base[0][0] + " " + (base[0][1] - bas);
      haut.forEach(function(p){ d += "L" + p[0].toFixed(1) + " " + p[1].toFixed(2); });
      for (var k = N; k >= 0; k--) d += "L" + base[k][0].toFixed(1) + " " + (base[k][1] - bas).toFixed(2);
      g.innerHTML = '<path d="' + d + 'Z" fill="url(#nxSnow)"/>' +
        '<path d="' + d + 'Z" fill="none" stroke="#ffffff" stroke-opacity=".9" stroke-width="1" vector-effect="non-scaling-stroke"/>';
    }
    trace();
    var rt; addEventListener("resize", function(){ clearTimeout(rt); rt = setTimeout(trace, 120); });
  }

  /* la croûte de neige des autres en-têtes, découpée en fines bandes verticales décalées pour épouser une courbe
     (filet doré ondulé du pied de page) : même texture et même épaisseur, sa base posée sur le filet */
  function crouteSurCourbe(box, sv, ligne){
    var hote = document.createElement("div"); hote.className = "nx-croute-courbe"; hote.setAttribute("aria-hidden", "true");
    box.insertBefore(hote, sv.nextSibling);
    var vb = (sv.getAttribute("viewBox") || "0 0 1440 60").split(/[\s,]+/).map(Number), L = ligne.getTotalLength(), pts = [];
    for (var i = 0; i <= 200; i++) { var q = ligne.getPointAtLength(L * i / 200); pts.push([q.x, q.y]); }
    function yA(x){ for (var i = 1; i < pts.length; i++) if (pts[i][0] >= x) { var a = pts[i - 1], b = pts[i], t = (x - a[0]) / ((b[0] - a[0]) || 1); return a[1] + (b[1] - a[1]) * t; } return pts[pts.length - 1][1]; }
    function pose(){
      var W = sv.clientWidth || box.clientWidth, H = sv.clientHeight || box.clientHeight; if (!W) return;
      var k = parseFloat(getComputedStyle(hote).getPropertyValue("--k")) || .9, base = 77 * k, n = Math.max(24, Math.round(W / 14)), lw = W / n, html = "";
      for (var i = 0; i < n; i++) {
        var x = i * lw, y = yA((x + lw / 2) / W * vb[2]) / vb[3] * H;
        html += '<i style="left:' + x.toFixed(1) + 'px;width:' + (lw + 1).toFixed(1) + 'px;top:' + (y - base).toFixed(1) + 'px;background-position:' + (-x).toFixed(1) + 'px 0"></i>';
      }
      hote.innerHTML = html;
    }
    pose(); var rt; addEventListener("resize", function(){ clearTimeout(rt); rt = setTimeout(pose, 120); });
  }

  /* la même croûte de neige que sous les autres en-têtes (même épaisseur), inclinée pour suivre la diagonale dorée :
     sa base repose sur le filet doré, ses pointes de glace débordent un peu dessous ; le fou reste devant */
  function crouteSurDiagonale(box){
    var c = document.createElement("div"); c.className = "nx-croute nx-croute-diag"; c.setAttribute("aria-hidden", "true");
    box.insertBefore(c, box.querySelector(".diag-fou"));
    function pose(){
      var W = box.clientWidth, h = box.clientHeight, k = parseFloat(getComputedStyle(c).getPropertyValue("--k")) || .9, base = 77 * k;
      c.style.width = Math.hypot(W, h).toFixed(1) + "px";
      c.style.top = (h - base).toFixed(1) + "px";
      c.style.transformOrigin = "0 " + base.toFixed(1) + "px";
      c.style.transform = "rotate(" + (-Math.atan2(h, W)).toFixed(5) + "rad)";
    }
    pose();
    var rt; addEventListener("resize", function(){ clearTimeout(rt); rt = setTimeout(pose, 100); });
  }

  /* =====================================================================
     LA NEIGE QUI TOMBE ET VIREVOLTE
     - des flocons ronds et doux, près ou loin, et des cristaux qui tournoient sur eux-mêmes en tombant ;
     - un vent qui change doucement, des rafales de temps en temps, et des tourbillons
       (un courant tournant qui ne pousse jamais tout dans le même sens) ;
     - la souris ou le doigt font tourbillonner les flocons proches ;
     - quand on fait défiler la page, les flocons glissent selon leur distance (effet de profondeur).
     Une seule boucle d'animation pour toutes les couches ; elle s'arrête quand l'onglet est caché.
     Avec « réduire les animations », la neige reste immobile.
     ===================================================================== */
  var elanNeige = {f: 1, t0: 0, d: 1};                         // élan de départ (voir NX_NEIGE.elan)
  var couches = [], vent = {t: 0, a: 0, cible: 0, fin: 0, proch: 5 + Math.random() * 5, turb: 0}, souris = {x: -9999, y: -9999, vx: 0, vy: 0, t: 0};
  function sprite(n, dessin){ var c = document.createElement("canvas"); c.width = c.height = n; dessin(c.getContext("2d"), n); return c; }
  var ROND = sprite(64, function(g){ var r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(.35, "rgba(240,246,255,.78)"); r.addColorStop(1, "rgba(220,232,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  var FLOU = sprite(64, function(g){ var r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, "rgba(255,255,255,.75)"); r.addColorStop(.6, "rgba(235,244,255,.35)"); r.addColorStop(1, "rgba(220,232,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  function cristal(v){
    return sprite(96, function(g){
      g.translate(48, 48); g.strokeStyle = "rgba(255,255,255,.96)"; g.lineCap = "round"; g.lineJoin = "round";
      g.shadowColor = "rgba(190,220,255,.95)"; g.shadowBlur = 5;
      var br = [[[-15, 9], [-27, 7]], [[-11, 10], [-21, 9], [-30, 6]], [[-19, 13]]][v];
      for (var i = 0; i < 6; i++) {
        g.save(); g.rotate(i * Math.PI / 3); g.lineWidth = v === 2 ? 4 : 3.2;
        g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -38);
        br.forEach(function(b){ g.moveTo(0, b[0]); g.lineTo(-b[1] * .85, b[0] - b[1]); g.moveTo(0, b[0]); g.lineTo(b[1] * .85, b[0] - b[1]); });
        g.stroke(); g.restore();
      }
      if (v === 2) { g.beginPath(); for (var j = 0; j < 6; j++) { var a = j * Math.PI / 3; g.lineTo(Math.sin(a) * 9, -Math.cos(a) * 9); } g.closePath(); g.lineWidth = 2.4; g.stroke(); }
      g.beginPath(); g.arc(0, 0, 3.6, 0, 6.3); g.fillStyle = "#fff"; g.fill();
    });
  }
  var CRIST = [cristal(0), cristal(1), cristal(2)];

  // le tourbillon : un courant sans « source » ni « puits » (dérivé d'une fonction de courant), qui forme des remous
  function remous(x, y, t, o){
    var f = 1 + .7 * vent.turb, k1 = 1 / 300, k2 = 1 / 380, k3 = 1 / 250;
    var a = x * k1 + t * .11, b = y * k2 - t * .08, c = (x - y) * k3 + t * .14, U1 = 11 * f, U2 = 6 * f;
    o.u = U1 * Math.sin(a) * Math.cos(b) - U2 * Math.cos(c);
    o.v = -U1 * (k1 / k2) * Math.cos(a) * Math.sin(b) - U2 * Math.cos(c);
  }

  function NX_NEIGE(cv, o){
    o = o || {};
    var cx = cv.getContext && cv.getContext("2d"); if (!cx) return null;
    var c = {cv: cv, cx: cx, host: o.host || null, zMin: o.zMin == null ? 0 : o.zMin, zMax: o.zMax == null ? 1 : o.zMax,
             dens: o.densite || 1, defile: o.defile !== false, W: 0, H: 0, fl: [], vis: true, dpr: Math.min(2, window.devicePixelRatio || 1)};
    function mk(p, debut){
      var z = c.zMin + (c.zMax - c.zMin) * Math.pow(Math.random(), 1.5), r = Math.random();
      p = p || {};
      p.z = z; p.type = 0;
      if (z > .55 && r < .3) { p.type = 1 + (Math.random() * 3 | 0); p.s = 8 + z * 15 + Math.random() * 6; }   // cristal qui tournoie
      else if (z > .88 && r > .8) { p.type = -1; p.s = 13 + Math.random() * 15; }                                // gros flocon flou, tout près
      else p.s = 1.3 + z * 5.2 + Math.random() * 1.6;
      p.x = Math.random() * c.W; p.y = debut ? Math.random() * c.H : -20 - Math.random() * 60;
      p.vx = 0; p.vy = 0; p.chute = 13 + z * 36 + Math.random() * 9;
      p.bal = .35 + Math.random() * .7; p.ph = Math.random() * 6.28;
      p.rot = Math.random() * 6.28; p.spin = (Math.random() < .5 ? -1 : 1) * (.15 + Math.random() * .6);
      p.flip = Math.random() * 6.28; p.flipV = .25 + Math.random() * .7;
      p.o = p.type === -1 ? .2 + Math.random() * .2 : .42 + z * .48;
      return p;
    }
    c.taille = function(){
      var W = c.host ? c.host.clientWidth : innerWidth, H = c.host ? c.host.clientHeight : innerHeight;
      if (!W || !H) return;
      if (c.W && c.fl.length) c.fl.forEach(function(p){ p.x *= W / c.W; p.y *= H / c.H; });
      c.W = W; c.H = H;
      cv.width = Math.round(W * c.dpr); cv.height = Math.round(H * c.dpr);
      var n = Math.round(Math.min(230, W * H / (c.host ? 8500 : 6200)) * c.dens);
      while (c.fl.length < n) c.fl.push(mk(null, true));
      if (c.fl.length > n) c.fl.length = n;
      c.fl.sort(function(a, b){ return a.z - b.z; });
      c.dessin();
    };
    var R = {u: 0, v: 0};
    c.pas = function(dt, t, dy){
      // élan de départ : la neige tombe plus vite au début, puis ralentit en douceur jusqu'au rythme calme
      var el = 1, age = t - elanNeige.t0;
      if (age >= 0 && age < elanNeige.d) { var u = age / elanNeige.d; el = 1 + (elanNeige.f - 1) * (1 - u) * (1 - u); }
      var W = c.W, H = c.H, ox = 0, oy = 0;
      if (c.host) { var hr = c.host.getBoundingClientRect(); ox = hr.left; oy = hr.top; }
      var wv = 7 * Math.sin(t * .05) + 4 * Math.sin(t * .13 + 1.3) + vent.a, k = Math.min(1, dt * 1.3);
      var msp = Math.min(1400, Math.sqrt(souris.vx * souris.vx + souris.vy * souris.vy));
      var mx = souris.x - ox, my = souris.y - oy, mfr = t - souris.t < .25 && msp > 40;
      for (var i = 0; i < c.fl.length; i++) {
        var p = c.fl[i], pz = .45 + p.z;
        if (dy && c.defile) { p.y -= dy * (.25 + .75 * p.z); p.vy -= Math.max(-70, Math.min(70, dy * 1.1)) * p.z * .4; }
        remous(p.x, p.y, t, R);
        var tx = wv * (.35 + .65 * p.z) + R.u * pz + Math.sin(t * p.bal + p.ph) * (4 + 6 * p.z);
        var ty = p.chute * el + R.v * pz * .75;
        p.vx += (tx - p.vx) * k; p.vy += (ty - p.vy) * k;
        if (mfr) {                                            // la souris fait tourbillonner les flocons proches
          var ddx = p.x - mx, ddy = p.y - my, d2 = ddx * ddx + ddy * ddy;
          if (d2 < 25600) {
            var d = Math.sqrt(d2) + .01, f = (1 - d / 160), s = msp * f * f * dt * 2.6 * (.4 + p.z);
            p.vx += (-ddy / d * .9 + ddx / d * .5) * s * (souris.vx >= 0 ? 1 : -1) + souris.vx * f * dt * 2;
            p.vy += (ddx / d * .9 + ddy / d * .5) * s * (souris.vx >= 0 ? 1 : -1) + souris.vy * f * dt * 2;
          }
        }
        p.x += p.vx * dt; p.y += p.vy * dt;
        var tour = 1 + Math.min(.8, Math.abs(p.vx - wv * .5) / 80);
        p.rot += p.spin * dt * tour; p.flip += p.flipV * dt * tour;
        if (p.y > H + 40) mk(p, false);
        else if (p.y < -90) { p.y = H + 30; p.x = Math.random() * W; }
        if (p.x > W + 40) p.x = -30; else if (p.x < -40) p.x = W + 30;
      }
    };
    c.dessin = function(){
      var g = c.cx, dp = c.dpr;
      g.setTransform(dp, 0, 0, dp, 0, 0); g.clearRect(0, 0, c.W, c.H);
      for (var i = 0; i < c.fl.length; i++) {
        var p = c.fl[i]; g.globalAlpha = p.o;
        if (p.type <= 0) { g.drawImage(p.type ? FLOU : ROND, p.x - p.s / 2, p.y - p.s / 2, p.s, p.s); continue; }
        var co = Math.cos(p.rot), si = Math.sin(p.rot), kx = .22 + .78 * Math.abs(Math.cos(p.flip));   // le cristal tourne et bascule
        g.setTransform(dp * co * kx, dp * si * kx, -dp * si, dp * co, dp * p.x, dp * p.y);
        g.drawImage(CRIST[p.type - 1], -p.s / 2, -p.s / 2, p.s, p.s);
        g.setTransform(dp, 0, 0, dp, 0, 0);
      }
      g.globalAlpha = 1;
    };
    if (c.host && "IntersectionObserver" in window) new IntersectionObserver(function(en){ c.vis = en[0].isIntersecting; }).observe(c.host);
    couches.push(c); c.taille();
    demarrer();
    return c;
  }
  window.NX_NEIGE = NX_NEIGE;
  // NX_NEIGE.elan(f, d) : la neige tombe « f » fois plus vite, puis revient à son rythme en « d » secondes
  NX_NEIGE.elan = function(f, d){
    elanNeige = {f: f, t0: performance.now() / 1000, d: d};
    couches.forEach(function(c){ c.fl.forEach(function(p){ p.vy = p.chute * f; }); });
  };

  var lance = false, avant = 0, sy0 = window.scrollY, rz;
  function demarrer(){
    if (lance) return; lance = true;
    addEventListener("resize", function(){ clearTimeout(rz); rz = setTimeout(function(){ couches.forEach(function(c){ c.taille(); }); }, 120); });
    if (reduce) return;
    addEventListener("pointermove", function(e){
      var now = performance.now() / 1000, dt = Math.max(.008, now - (souris.t || now - .016));
      if (souris.x > -9000) { souris.vx = souris.vx * .5 + .5 * (e.clientX - souris.x) / dt; souris.vy = souris.vy * .5 + .5 * (e.clientY - souris.y) / dt; }
      souris.x = e.clientX; souris.y = e.clientY; souris.t = now;
    }, {passive: true});
    requestAnimationFrame(function boucle(now){
      requestAnimationFrame(boucle);
      if (document.hidden) { avant = 0; return; }
      var t = now / 1000, dt = avant ? Math.min(.05, t - avant) : .016; avant = t;
      // rafales : de temps en temps, le vent forcit d'un côté puis retombe, et les tourbillons s'emballent
      if (t > vent.proch) { vent.cible = (Math.random() < .5 ? -1 : 1) * (12 + Math.random() * 18); vent.fin = t + 2.5 + Math.random() * 3; vent.proch = t + 16 + Math.random() * 14; }
      if (t > vent.fin) vent.cible = 0;
      vent.a += (vent.cible - vent.a) * Math.min(1, dt * (vent.cible ? .9 : .4)); vent.turb = Math.min(1, Math.abs(vent.a) / 30);
      var sy = window.scrollY, dy = sy - sy0; sy0 = sy;
      if (Math.abs(dy) > 400) dy = 0;                           // saut d'ancre : on ne fait pas voler la neige
      souris.vx *= .9; souris.vy *= .9;
      couches.forEach(function(c){ if (c.vis && c.W) { c.pas(dt, t, dy); c.dessin(); } });
    });
  }



  /* ---------- le bandeau du haut ---------- */
  var nav = document.querySelector(".site-nav");
  if (nav) {
    var deco = document.createElement("div"); deco.className = "nx-navdeco";
    var nsn = document.createElement("div"); nsn.className = "nx-navsnow"; deco.appendChild(nsn);   // croûte de neige (assets/img/noel-neige.png)
    nav.insertBefore(deco, nav.firstChild);
    var cta = nav.querySelector(".sn-cta");
    if (cta) cta.appendChild(svg("nx-hat-cta", "0 0 124 100", '<use href="#nx-hat"/>'));
    guirlande(nav, deco);                                                     // guirlande LED et boules de Noël
  }
  // la bande au-dessus du bandeau montre toujours le haut du décor : on ne voit jamais la page défiler derrière
  var band = document.createElement("div"); band.className = "nx-topband"; band.setAttribute("aria-hidden", "true");
  band.style.backgroundImage = "url(" + FOND + ")"; document.body.appendChild(band);

  /* ---------- fonds qui changent au défilement : les bruns deviennent bleu nuit ---------- */
  var BLEU = {"#120d0a": "#070c20", "#1d140f": "#0b1430", "#291c14": "#111d42", "#33190f": "#15224d"};
  [].slice.call(document.querySelectorAll("[data-bg]")).forEach(function(el){
    var c = (el.getAttribute("data-bg") || "").toLowerCase(); if (BLEU[c]) el.setAttribute("data-bg", BLEU[c]);
  });

  /* ---------- la neige qui tombe et virevolte, sur toute la page (accueil compris) ---------- */
  var neige = document.createElement("canvas"); neige.className = "nx-neige-tombe"; neige.setAttribute("aria-hidden", "true"); document.body.appendChild(neige);
  NX_NEIGE(neige, {});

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
    // si l'en-tête est suivi d'une vague dorée (Goodies, Bourse aux livres), la neige se pose sur la vague ;
    // s'il finit en diagonale dorée (Le club), sur la diagonale ; sinon, un bourrelet de neige souligne le bas de l'en-tête
    var apres = hero.nextElementSibling, vague = apres && apres.matches(".has-wave") ? apres.querySelector("svg.wave") : null;
    // en-tête qui se termine en diagonale dorée avec le fou (page « Le club ») : la neige se pose sur la diagonale
    var diag = hero.querySelector(".diag > svg:first-child"), diagLigne = diag && diag.querySelector(".diag-line");
    if (vague && vague.querySelector(".wave-line")) { hero.classList.add("nx-hero-vague"); neigeSurVague(vague); }
    else if (diagLigne) { hero.classList.add("nx-hero-diag"); crouteSurDiagonale(diag.parentNode); }
    else { var hc = document.createElement("div"); hc.className = "nx-croute nx-croute-bas"; hc.setAttribute("aria-hidden", "true"); hero.appendChild(hc); }
    // quelques flocons dorés
    [[86, 22, 34, 30, 0], [93, 58, 22, 24, -1.4], [74, 78, 18, 26, -2.2], [62, 16, 16, 22, -.8]].forEach(function(p){
      var s = svg("nx-flake", "-50 -50 100 100", '<use href="#nx-flake"/>');
      s.setAttribute("style", "left:" + p[0] + "%;top:" + p[1] + "%;--s:" + p[2] + "px;--d:" + p[3] + "s;--p:" + p[4] + "s");
      hero.appendChild(s);
    });
  }
  // de la neige posée sur le haut du pied de page
  var foot = document.querySelector("footer");
  // pied de page avec un filet doré ondulé (page « Le club ») : la neige se pose sur le filet, le roi couché repose dessus ;
  // sinon, la croûte de neige horizontale en haut du pied de page
  var fw = foot && foot.querySelector(".foot-wave > svg:first-child"), fwl = fw && fw.querySelector(".fw-line");
  if (fwl) { foot.classList.add("nx-foot-vague"); crouteSurCourbe(fw.parentNode, fw, fwl); }
  else if (foot) { var fc = document.createElement("div"); fc.className = "nx-croute nx-croute-haut"; fc.setAttribute("aria-hidden", "true"); foot.insertBefore(fc, foot.firstChild); }

})();
