/* Noël sur les pages des films : de la neige posée sur le haut du cadre doré et une guirlande de sapin
   (pommes de pin, baies, petites lumières qui scintillent) accrochée en festons sous la neige.
   Actif seulement pendant la période de Noël (classe html.noel posée par noel-dates.js). */
(function(){
  var html = document.documentElement;
  if (!html.classList.contains("noel")) return;
  /* « Tempête sur l'échiquier » : le cadre doré est remplacé par son cadre de Noël (guirlande de sapin, neige sur le haut,
     boules LED de couleur peintes éteintes) ; un halo de couleur allume chaque LED à son rythme */
  var CADRE = {src: "assets/img/noel-cadre-tempete.webp?v=2", o: [23.744,23.512,75.893,72.619], leds: [[66.685,83.78,"#50e6ff"],[15.234,37.748,"#ffbe32"],[50.67,4.911,"#ff5ad2"],[88.951,83.78,"#4696ff"],[16.629,25.794,"#3ce664"],[22.433,15.377,"#4696ff"],[40.848,5.208,"#3ce664"],[18.025,50.992,"#50e6ff"],[82.394,69.147,"#50e6ff"],[35.128,86.21,"#ff3c3c"],[33.426,12.798,"#3ce664"],[71.01,79.464,"#50e6ff"],[18.722,75.099,"#ffbe32"],[54.576,90.079,"#ff3c3c"],[23.968,84.177,"#ff5ad2"],[80.05,33.383,"#ff3c3c"],[14.481,5.853,"#4696ff"],[66.044,18.7,"#ff3c3c"],[85.742,48.462,"#50e6ff"],[13.672,67.014,"#ffbe32"],[44.838,88.542,"#ff5ad2"],[16.574,10.268,"#ffbe32"],[80.441,91.915,"#ff5ad2"],[38.058,95.188,"#ff3c3c"],[84.71,36.359,"#ffbe32"],[70.089,18.552,"#ff5ad2"],[11.077,7.49,"#50e6ff"],[76.283,93.75,"#3ce664"],[74.693,87.252,"#4696ff"],[11.189,57.044,"#4696ff"],[92.634,46.726,"#3ce664"],[59.877,80.506,"#ff3c3c"],[31.473,87.45,"#ffbe32"],[15.234,19.94,"#4696ff"],[13.588,78.423,"#3ce664"],[86.161,62.55,"#ff3c3c"],[39.844,7.292,"#ff5ad2"],[88.867,54.911,"#3ce664"]]};
  // miroir : sur les trois autres films, le même cadre de Noël, retourné de gauche à droite
  var COUL = ["#ff3c3c", "#3ce664", "#4696ff", "#ff5ad2", "#50e6ff", "#ffbe32"];
  function cadreNoel(hote, miroir){
    html.classList.add("nx-cadre-noel"); if (miroir) html.classList.add("nx-cadre-miroir");
    var box = document.createElement("div"); box.className = "nx-cadre"; box.setAttribute("aria-hidden", "true");
    var im = document.createElement("img"); im.src = CADRE.src; im.alt = ""; im.draggable = false; box.appendChild(im);
    CADRE.leds.forEach(function(l){
      var e = document.createElement("i"); e.className = "nx-cadre-led";
      var c2 = COUL[(COUL.indexOf(l[2]) + 1 + Math.floor(Math.random() * (COUL.length - 1))) % COUL.length];
      e.style.cssText = "left:" + (miroir ? 100 - l[0] : l[0]).toFixed(3) + "%;top:" + l[1] + "%;--c:" + l[2] + ";--c2:" + c2 + ";--d:" + (1.8 + Math.random() * 2.2).toFixed(2) + "s;--p:-" + (Math.random() * 4).toFixed(2) + "s";
      box.appendChild(e);
    });
    hote.appendChild(box);
    return box;
    // place et taille : voir noel-films.css (la vidéo est réduite pour tenir dans l'ouverture du cadre de Noël)
  }
  function go(){
    var pic = document.getElementById("pic"), poster = document.getElementById("poster"), camIn = document.getElementById("camIn");
    if (pic) { cadreNoel(pic, !/Tableautempete/i.test(location.pathname)); return; }
    if (!camIn || !poster) return;
    // Le Tableau des Fous : le cadre doré fait partie de l'image du tableau ; le tableau est réduit
    // et le cadre de Noël est posé autour, son ouverture calée sur la largeur du tableau
    html.classList.add("nx-renaissance");
    var box = cadreNoel(camIn, true), o = CADRE.o, ow = (o[2] - o[0]) / 100, oh = (o[3] - o[1]) / 100, oL = (100 - o[2]) / 100, oT = o[1] / 100;
    function place(){
      var iw = poster.naturalWidth, ih = poster.naturalHeight, cw = poster.offsetWidth, ch = poster.offsetHeight;
      if (!iw || !ih || !cw || !ch) return;
      var s = Math.min(cw / iw, ch / ih), w = iw * s, h = ih * s, x = poster.offsetLeft + (cw - w) / 2, y = poster.offsetTop + (ch - h) / 2;
      var W = w / ow, H = W * 1152 / 2048;
      box.style.cssText = "left:" + (x - oL * W).toFixed(1) + "px;top:" + (y + (h - oh * H) / 2 - oT * H).toFixed(1) + "px;width:" + W.toFixed(1) + "px;height:" + H.toFixed(1) + "px";
    }
    if (poster.complete) place(); else poster.addEventListener("load", place);
    var rt; addEventListener("resize", function(){ clearTimeout(rt); rt = setTimeout(place, 120); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
