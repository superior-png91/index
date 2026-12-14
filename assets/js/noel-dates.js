/* =====================================================================
   LES FOUS D'ÉTRÉCHY · période de l'habillage de Noël
   Chargé dans le <head> des pages de Noël, avant tout le reste.
   Le décor s'affiche du DÉBUT (inclus) à la FIN (exclue), heure de Paris.
   En dehors de cette période, les pages restent exactement comme d'habitude
   (les styles et scripts de Noël ne s'appliquent qu'avec la classe « noel »).
   Pour une autre année : changer seulement ces deux dates.
   ===================================================================== */
(function(){
  var DEBUT = "2026-12-15T00:00:00+01:00";   // mardi 15 décembre 2026, 0 h
  var FIN   = "2027-01-07T00:00:00+01:00";   // fin le mercredi 6 janvier 2027 (Épiphanie) à minuit
  var t = Date.now();
  if (t >= Date.parse(DEBUT) && t < Date.parse(FIN)) document.documentElement.classList.add("noel");
})();
