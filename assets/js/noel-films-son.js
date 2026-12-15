/* Pages des films, pendant les fêtes seulement (classe html.noel) : coupe tout le son dès que l'on a dépassé la fin du film (partie « À vous de jouer » en bas de page).
   Filet de sécurité : la page coupe déjà le son à la fin de la vidéo, mais certains navigateurs (tablettes Android)
   le laissaient continuer. Quand on remonte dans le film, la page relance elle-même le son. */
(function(){
  var ctxs = [], AC = window.AudioContext || window.webkitAudioContext;
  if (AC) {
    var Orig = AC;
    var Wrap = function(a){ var c = a ? new Orig(a) : new Orig(); ctxs.push(c); return c; };
    Wrap.prototype = Orig.prototype;
    if (window.AudioContext) window.AudioContext = Wrap; else window.webkitAudioContext = Wrap;
  }
  var coupe = false;
  function verifie(){
    if (!document.documentElement.classList.contains("noel")) return;
    var o = document.getElementById("outro"); if (!o) return;
    var passe = o.getBoundingClientRect().top < innerHeight * .9;
    if (passe && !coupe) {
      coupe = true;
      [].forEach.call(document.querySelectorAll("audio"), function(a){ try { a.pause(); } catch (e) {} });
      ctxs.forEach(function(c){ try { if (c.state === "running") c.suspend(); } catch (e) {} });
    } else if (!passe) coupe = false;
  }
  addEventListener("scroll", verifie, {passive: true});
  setInterval(verifie, 400);
})();
