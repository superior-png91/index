/* =====================================================================
   LES FOUS D'ÉTRÉCHY · période de l'habillage de Noël — chaque année
   Chargé dans le <head> des pages de Noël, avant tout le reste.
   Le décor s'affiche tous les ans du 15 décembre (0 h) au 6 janvier inclus
   (Épiphanie), heure de Paris, pour les fêtes 2026-2027 et 2027-2028 ;
   à partir du 7 janvier 2028, plus de décor (pour le prolonger : changer DERNIERE_ANNEE).
   En dehors de cette période, les pages restent exactement comme d'habitude
   (les styles et scripts de Noël ne s'appliquent qu'avec la classe « noel »).
   Pour changer la période : modifier JOUR_DEBUT (en décembre) et JOUR_FIN (en janvier).
   ===================================================================== */
(function(){
  var JOUR_DEBUT = 15;   // 15 décembre
  var JOUR_FIN   = 6;    // 6 janvier inclus (Épiphanie)
  var DERNIERE_ANNEE = 2027;   // dernier Noël décoré : décembre 2027 (fin le 6 janvier 2028)
  var m, j, a;
  try {
    var p = new Intl.DateTimeFormat("fr-FR", {timeZone: "Europe/Paris", year: "numeric", month: "numeric", day: "numeric"}).formatToParts(new Date());
    p.forEach(function(x){ if (x.type === "month") m = +x.value; if (x.type === "day") j = +x.value; if (x.type === "year") a = +x.value; });
  } catch (e) {}
  if (!m || !j || !a) { var d = new Date(); m = d.getMonth() + 1; j = d.getDate(); a = d.getFullYear(); }   // heure de l'appareil si besoin
  // année du Noël concerné : décembre de cette année, ou décembre de l'année d'avant pour les jours de janvier
  if (((m === 12 && j >= JOUR_DEBUT && a <= DERNIERE_ANNEE) || (m === 1 && j <= JOUR_FIN && a - 1 <= DERNIERE_ANNEE))) document.documentElement.classList.add("noel");
})();
