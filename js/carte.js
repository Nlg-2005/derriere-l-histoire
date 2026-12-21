/*
  Ce fichier dessine la carte du monde, gere le zoom, les clics sur les villes et leurs presentations.
*/
/*
  GUIDE DE LECTURE POUR NICOLAS
  const  = une boite dont le contenu ne change pas apres sa creation.
  let    = une boite dont le contenu peut changer pendant que la page vit.
  function = un bloc d'ordres reutilisable : on l'ecrit une fois, on l'appelle quand on veut.
  return = la fonction rend un resultat a celui qui l'a appelee.
  if / else = si la condition est vraie fais ceci, sinon fais cela.
  forEach = repete la meme action pour chaque element d'une liste.
  map = transforme chaque element d'une liste en autre chose, souvent en morceau de page.
  filter = garde seulement les elements qui passent le test.
  document.getElementById = va chercher dans la page l'element qui porte cet identifiant.
  addEventListener = ecoute un evenement, par exemple un clic, puis lance une fonction.
  innerHTML = le contenu HTML a l'interieur d'un element ; le changer redessine cette partie.
  textContent = le texte simple a l'interieur d'un element.
  classList = la liste des classes CSS d'un element, pour l'afficher, le cacher ou le colorer.
  => = une fonction courte, meme role que function mais ecrite en une ligne.
  === = compare deux valeurs pour savoir si elles sont exactement egales.
  ! = le contraire : !vrai vaut faux.
  && = et : les deux conditions doivent etre vraies.  || = ou : une seule suffit.
*/
/* Carte du monde vivante — Derrière l'Histoire
   Règles : positions exactes, rien ne se chevauche,
   un clic présente la ville (les 3 villes d'Odyssey ensemble). */
// const = boîte qui ne change pas. NOMS_JEUX_CARTE est un objet {} : il traduit le code court d'un jeu
// (ex. origins) en vrai nom affiché dans les pastilles .pastille-jeu sous chaque ville.
const NOMS_JEUX_CARTE = {
  "ac1": "Assassin's Creed", "ac2": "Assassin's Creed II", "brotherhood": "Brotherhood",
  "revelations": "Revelations", "ac3": "Assassin's Creed III", "liberation": "Liberation",
  "black-flag": "Black Flag", "freedom-cry": "Freedom Cry", "rogue": "Rogue", "unity": "Unity",
  "syndicate": "Syndicate", "chronicles-china": "Chronicles: China",
  "chronicles-india": "Chronicles: India", "chronicles-russia": "Chronicles: Russia",
  "origins": "Origins", "odyssey": "Odyssey", "valhalla": "Valhalla", "mirage": "Mirage", "shadows": "Shadows"
};
/* Les villes d'Odyssey sont très proches : présentées ensemble. */
// GROUPE_ODYSSEY : tableau [] des 3 villes d'Odyssey très proches sur la carte ;
// cliquer l'une d'elles présentera les trois ensemble dans #detail-lieu.
const GROUPE_ODYSSEY = ["athenes", "sparte", "delphes"];
/* Où placer le nom par rapport au point : [ancre, dx, dy] en pixels écran. */
// ETIQUETTES : objet {} qui dit où placer le nom .nom-lieu par rapport à son point, ville par ville :
// [ancre, décalage x, décalage y] en pixels écran ("start" = nom à droite du point, "end" = à gauche).
const ETIQUETTES = {
  "versailles": ["end", -8, 12], "paris": ["start", 8, -8], "londres": ["end", -8, -6],
  "ravensthorpe": ["end", -8, 12], "jorvik": ["start", 8, -8],
  "florence": ["end", -8, -6], "monteriggioni": ["end", -8, 14], "rome": ["start", 8, 14],
  "venise": ["start", 8, -8], "forli": ["start", 8, 12],
  "jerusalem": ["start", 8, 14], "acre": ["end", -8, -6], "damas": ["start", 8, -8],
  "masyaf": ["end", -8, -8], "alexandrie": ["end", -8, -6], "gizeh": ["end", -8, 14],
  "memphis": ["start", 8, 14], "athenes": ["start", 8, 4], "sparte": ["end", -8, 12],
  "delphes": ["end", -8, -8], "kyoto": ["end", -8, -6], "osaka": ["end", -8, 14],
  "iga": ["start", 8, 4], "boston": ["start", 8, -6], "new-york": ["end", -8, 14],
  "constantinople": ["middle", 0, -12], "cappadoce": ["start", 8, 12],
  "bagdad": ["start", 8, 4], "alamut": ["start", 8, -8], "fornburg": ["start", 8, -8]
};
// parId : objet {} vide au départ, rempli par forEach (répète pour chaque lieu de la liste LIEUX,
// qui vient du fichier de données des lieux) pour retrouver vite un lieu par son id, ex. parId["paris"].
const parId = {};
LIEUX.forEach(function (l) { parId[l.id] = l; });
// function = bloc réutilisable. projeter reçoit une latitude/longitude et rend (return) un tableau []
// [x, y] : la position du point dans le dessin SVG de la carte (1000 x 500).
function projeter(lat, lon) { return [(lon + 180) * 2.7778, (90 - lat) * 2.7778]; }

// On retrouve dans le HTML le dessin de la carte #carte-svg et le groupe #monde qui contient tout ce qui zoome.
// let vue = l'état du zoom qui change pendant que la page vit : x, y = décalage, k = niveau de zoom (1 = normal).
const svg = document.getElementById("carte-svg");
const monde = document.getElementById("monde");
let vue = { x: 0, y: 0, k: 1 };

// Empêche de zoomer/déplacer trop loin : Math.min/Math.max bornent k entre 1 et 10 et gardent
// la carte dans son cadre, pour ne jamais perdre le monde hors de l'écran.
function bornerVue() {
  vue.k = Math.min(10, Math.max(1, vue.k));
  vue.x = Math.min(0, Math.max(1000 - 1000 * vue.k, vue.x));
  vue.y = Math.min(0, Math.max(500 - 500 * vue.k, vue.y));
}
// Applique la vue actuelle au groupe #monde (transform translate + scale = déplacer + zoomer le dessin),
// puis réajuste tailles et positions pour que points et noms restent lisibles à tous les zooms.
function appliquerVue() {
  bornerVue();
  monde.setAttribute("transform", "translate(" + vue.x + " " + vue.y + ") scale(" + vue.k + ")");
  const k = vue.k;
  // querySelectorAll(".nom-lieu") retrouve tous les noms de villes ; forEach répète pour chacun :
  // dataset.id relit le data-id du nom, || donne un placement par défaut si la ville n'est pas dans ETIQUETTES,
  // et le nom n'est visible (opacity 1) que si on a assez zoomé OU si sa ville est la ville active (.actif).
  document.querySelectorAll(".nom-lieu").forEach(function (t) {
    const lieu = parId[t.dataset.id];
    const et = ETIQUETTES[lieu.id] || ["start", 8, -8];
    const xy = projeter(lieu.lat, lieu.lon);
    t.setAttribute("x", xy[0] + et[1] / k);
    t.setAttribute("y", xy[1] + et[2] / k);
    t.setAttribute("font-size", 11 / k);
    t.setAttribute("stroke-width", 3.4 / k);
    t.style.opacity = (k > 2.4 || t.closest(".lieu").classList.contains("actif")) ? 1 : 0;
  });
  // Même idée pour les points .point-lieu, halos .halo-lieu, zones de clic invisibles .zone-clic,
  // contours .continent et trajets .trajet : on divise leur taille par le zoom k pour qu'ils ne grossissent pas.
  document.querySelectorAll(".point-lieu").forEach(function (c) { c.setAttribute("r", 4 / k); });
  document.querySelectorAll(".halo-lieu").forEach(function (c) { c.setAttribute("r", 10 / k); });
  document.querySelectorAll(".zone-clic").forEach(function (c) { c.setAttribute("r", 16 / k); });
  document.querySelectorAll(".continent").forEach(function (p) { p.style.strokeWidth = 1.1 / k; });
  document.querySelectorAll(".trajet").forEach(function (p) { p.style.strokeWidth = 1.4 / k; });
}
// Zoome d'un facteur autour d'un centre (cx, cy) : le point visé reste sous le curseur/doigt.
// === undefined veut dire « aucun centre donné » : dans ce cas le ? : choisit le centre de la carte (500, 250).
function zoomer(facteur, cx, cy) {
  cx = cx === undefined ? 500 : cx;
  cy = cy === undefined ? 250 : cy;
  const k2 = Math.min(10, Math.max(1, vue.k * facteur));
  vue.x = cx - (cx - vue.x) * (k2 / vue.k);
  vue.y = cy - (cy - vue.y) * (k2 / vue.k);
  vue.k = k2;
  appliquerVue();
}
// Boutons de zoom du HTML : addEventListener("click", ...) écoute chaque clic.
// #zoom-plus zoome x1,5, #zoom-moins dézoome, #zoom-centrer remet la vue à zéro (vue = {x:0, y:0, k:1}).
document.getElementById("zoom-plus").addEventListener("click", function () { zoomer(1.5); });
document.getElementById("zoom-moins").addEventListener("click", function () { zoomer(1 / 1.5); });
document.getElementById("zoom-centrer").addEventListener("click", function () {
  vue = { x: 0, y: 0, k: 1 }; appliquerVue();
});
// Bouton #plein-ecran : if / else = si on est déjà en plein écran on en sort, sinon on met
// le cadre .cadre-carte (querySelector = premier élément avec cette classe) en plein écran.
document.getElementById("plein-ecran").addEventListener("click", function () {
  const cadre = document.querySelector(".cadre-carte");
  if (document.fullscreenElement) { document.exitFullscreen(); }
  else if (cadre.requestFullscreen) { cadre.requestFullscreen(); }
});
// Convertit la position du curseur/doigt à l'écran en position dans le dessin SVG (1000 x 500),
// et rend ce point [x, y] (return). Sert au zoom molette, double-clic et pincement.
function pointSvg(e) {
  const r = svg.getBoundingClientRect();
  return [(e.clientX - r.left) / r.width * 1000, (e.clientY - r.top) / r.height * 500];
}
/* Deux doigts sur le pavé tactile = descendre la page, comme partout.
   Zoom molette seulement avec Ctrl maintenu. */
// Molette sur la carte #carte-svg : !e.ctrlKey = Ctrl n'est pas maintenu, alors return = on laisse
// la page défiler normalement. Avec Ctrl, preventDefault bloque le zoom du navigateur et on zoome la carte.
svg.addEventListener("wheel", function (e) {
  if (!e.ctrlKey) return;
  e.preventDefault();
  const p = pointSvg(e);
  zoomer(e.deltaY < 0 ? 1.18 : 1 / 1.18, p[0], p[1]);
}, { passive: false });
// Double-clic sur la carte : zoom x1,7 centré sur l'endroit cliqué.
svg.addEventListener("dblclick", function (e) {
  const p = pointSvg(e);
  zoomer(1.7, p[0], p[1]);
});
/* Glisser pour déplacer, pincement pour zoomer.
   Un vrai glissement ne doit pas déclencher le clic sur une ville. */
// État du glisser/pincer : pointeurs = Map (liste des doigts/curseurs posés, par numéro),
// dernierPincement = distance précédente entre deux doigts, deplacement = distance glissée
// (sert à ne pas confondre un glissement avec un clic sur une ville). let car tout cela change sans arrêt.
const pointeurs = new Map();
let dernierPincement = 0;
let deplacement = 0;
// Doigt/curseur posé sur la carte (pointerdown) : on mémorise sa position et on remet le déplacement à zéro.
svg.addEventListener("pointerdown", function (e) {
  pointeurs.set(e.pointerId, [e.clientX, e.clientY]);
  deplacement = 0;
});
// Doigt/curseur qui bouge (pointermove) : si un seul pointeur (size === 1, === = exactement égal),
// on déplace la vue (glisser) ; else if deux pointeurs, on zoome selon l'écartement des doigts (pincement).
svg.addEventListener("pointermove", function (e) {
  if (!pointeurs.has(e.pointerId)) return;
  const avant = pointeurs.get(e.pointerId);
  pointeurs.set(e.pointerId, [e.clientX, e.clientY]);
  const r = svg.getBoundingClientRect();
  if (pointeurs.size === 1) {
    deplacement += Math.abs(e.clientX - avant[0]) + Math.abs(e.clientY - avant[1]);
    if (deplacement > 4) {
      vue.x += (e.clientX - avant[0]) / r.width * 1000;
      vue.y += (e.clientY - avant[1]) / r.height * 500;
      appliquerVue();
    }
  } else if (pointeurs.size === 2) {
    deplacement = 99;
    const pts = Array.from(pointeurs.values());
    const d = Math.hypot(pts[0][0] - pts[1][0], pts[0][1] - pts[1][1]);
    if (dernierPincement) {
      zoomer(d / dernierPincement,
        ((pts[0][0] + pts[1][0]) / 2 - r.left) / r.width * 1000,
        ((pts[0][1] + pts[1][1]) / 2 - r.top) / r.height * 500);
    }
    dernierPincement = d;
  }
});
// Doigt levé ou geste annulé : le tableau [] des deux noms d'événements est parcouru par forEach
// pour brancher le même nettoyage : oublier ce pointeur et réinitialiser le pincement.
["pointerup", "pointercancel"].forEach(function (ev) {
  svg.addEventListener(ev, function (e) {
    pointeurs.delete(e.pointerId);
    dernierPincement = 0;
  });
});

/* Continents */
// Dessine les continents : pour chaque forme de la liste CONTINENTS (fichier de données), on crée
// un chemin SVG .continent (createElementNS = créer un élément de dessin) et on l'ajoute dans #continents.
const gCont = document.getElementById("continents");
CONTINENTS.forEach(function (d) {
  const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", d);
  p.setAttribute("class", "continent");
  gCont.appendChild(p);
});
/* Trajets animés permanents */
// TRAJETS : tableau [] de paires [ville de départ, ville d'arrivée] entre lesquelles on dessine
// une ligne courbe animée sur la carte.
const TRAJETS = [["jerusalem", "florence"], ["florence", "rome"], ["rome", "constantinople"],
  ["constantinople", "bagdad"], ["bagdad", "alamut"], ["athenes", "alexandrie"],
  ["alexandrie", "gizeh"], ["londres", "paris"], ["boston", "new-york"],
  ["new-york", "nassau"], ["nassau", "la-havane"], ["la-nouvelle-orleans", "port-au-prince"],
  ["quebec", "atlantique-nord"], ["moscou", "saint-petersbourg"],
  ["grande-muraille", "macao"], ["kyoto", "osaka"], ["ravensthorpe", "jorvik"],
  ["amritsar", "moscou"], ["fornburg", "ravensthorpe"]];
// Dessine chaque trajet dans le groupe #trajets : on retrouve les deux villes dans parId,
// if (!a || !b) return; = si une ville est introuvable on saute ce trajet ; la courbe passe par un point
// relevé au milieu (mx, my), et animationDelay décale le départ de l'animation de chaque ligne.
const gTrajets = document.getElementById("trajets");
TRAJETS.forEach(function (paire, i) {
  const a = parId[paire[0]], b = parId[paire[1]];
  if (!a || !b) return;
  const p1 = projeter(a.lat, a.lon), p2 = projeter(b.lat, b.lon);
  const mx = (p1[0] + p2[0]) / 2;
  const my = Math.min(p1[1], p2[1]) - Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) * 0.18 - 6;
  const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M" + p1[0] + " " + p1[1] + " Q" + mx + " " + my + " " + p2[0] + " " + p2[1]);
  p.setAttribute("class", "trajet");
  p.style.animationDelay = (i * 0.7) + "s";
  gTrajets.appendChild(p);
});
/* Points des lieux : halo, point, grande zone de clic invisible, nom */
// Dessine chaque lieu de LIEUX dans le groupe #lieux : un groupe .lieu contenant un halo .halo-lieu,
// le point .point-lieu, une grande zone de clic invisible .zone-clic et le nom .nom-lieu.
// innerHTML construit ce petit dessin d'un coup ; dataset.id mémorise l'id de la ville sur le groupe.
const gLieux = document.getElementById("lieux");
LIEUX.forEach(function (lieu) {
  const xy = projeter(lieu.lat, lieu.lon);
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.setAttribute("class", "lieu");
  g.dataset.id = lieu.id;
  const et = ETIQUETTES[lieu.id] || ["start", 8, -8];
  g.innerHTML =
    '<circle class="halo-lieu" cx="' + xy[0] + '" cy="' + xy[1] + '" r="10" fill="' + lieu.couleur + '"></circle>'
    + '<circle class="point-lieu" cx="' + xy[0] + '" cy="' + xy[1] + '" r="4" fill="' + lieu.couleur + '"></circle>'
    + '<circle class="zone-clic" cx="' + xy[0] + '" cy="' + xy[1] + '" r="16" fill="transparent"></circle>'
    + '<text class="nom-lieu" data-id="' + lieu.id + '" text-anchor="' + et[0] + '" x="' + xy[0] + '" y="' + xy[1] + '">' + lieu.nom + "</text>";
  // Clic sur une ville : si on vient de glisser la carte (deplacement > 6) ce n'était pas un vrai clic,
  // on ignore ; sinon afficherLieu présente la ville et fait défiler jusqu'à sa présentation.
  g.addEventListener("click", function () {
    if (deplacement > 6) return;
    afficherLieu(lieu, true);
  });
  gLieux.appendChild(g);
});

/* Présentation : une ville, sauf Odyssey = ses 3 villes d'un coup */
// Construit le HTML de présentation d'UNE ville (bloc .ville-presentee) et le rend (return) :
// époque, pays, nom, présentation, et seulement s'ils existent (le ? :) les paragraphes Dans le jeu / À retenir,
// l'événement, puis les pastilles de jeux créées par map (transforme chaque code en lien).
function blocLieu(lieu) {
  const jeux = lieu.jeux.map(function (id) {
    return '<a class="pastille-jeu" href="jeu.html?id=' + id + '">' + (NOMS_JEUX_CARTE[id] || id) + "</a>";
  }).join("");
  return '<div class="ville-presentee" style="--lieu-couleur:' + lieu.couleur + '">'
    + '<p class="lieu-epoque">' + lieu.epoque + " · " + lieu.pays + "</p>"
    + "<h3>" + lieu.nom + "</h3>"
    + "<p>" + lieu.presentation + "</p>"
    + (lieu.dansLeJeu ? "<h4>Dans le jeu</h4><p>" + lieu.dansLeJeu + "</p>" : "")
    + (lieu.aRetenir ? "<h4>À retenir</h4><p>" + lieu.aRetenir + "</p>" : "")
    + '<p class="lieu-evenement">◆ ' + lieu.evenement + "</p>"
    + '<div class="pastilles-jeux">' + jeux + "</div></div>";
}
// Affiche la présentation dans #detail-lieu : une ville seule, ou les 3 villes d'Odyssey ensemble
// si la ville cliquée fait partie de GROUPE_ODYSSEY (indexOf(...) !== -1 = elle est dans la liste).
function afficherLieu(lieu, defiler) {
  const zone = document.getElementById("detail-lieu");
  const groupe = GROUPE_ODYSSEY.indexOf(lieu.id) !== -1;
  const villes = groupe ? GROUPE_ODYSSEY.map(function (id) { return parId[id]; }) : [lieu];
  // innerHTML redessine l'intérieur de #detail-lieu : titre du groupe Odyssey si besoin,
  // les blocs de villes (map + join) et le bouton .btn-retour-carte.
  zone.innerHTML = (groupe
    ? '<p class="lieu-epoque groupe-odyssey">Odyssey · les trois cités grecques</p>' : "")
    + villes.map(blocLieu).join("")
    + '<button type="button" class="btn-retour-carte">↑ Revenir à la carte</button>';
  // Clic sur « Revenir à la carte » : fait défiler en douceur jusqu'au cadre .cadre-carte.
  zone.querySelector(".btn-retour-carte").addEventListener("click", function () {
    document.querySelector(".cadre-carte").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  // Marque la ou les villes présentées : classList.toggle("actif", ...) ajoute la classe CSS actif
  // aux groupes .lieu concernés (dataset.id === id d'une ville affichée) et l'enlève aux autres,
  // puis appliquerVue rend leur nom visible même sans zoom.
  document.querySelectorAll(".lieu").forEach(function (g) {
    g.classList.toggle("actif", villes.some(function (v) { return v.id === g.dataset.id; }));
  });
  appliquerVue();
  // if (defiler) : seulement si on l'a demandé, on fait défiler la page jusqu'à la présentation.
  if (defiler) {
    zone.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
/* Événement en cours, enchaîné toutes les 4,2 secondes */
// let indexEvenement : numéro du lieu dont l'événement est mis en avant ; il avance tout seul (voir ci-dessous).
let indexEvenement = 0;
// Passe à l'événement suivant : met la classe CSS evenement sur le lieu concerné (classList.toggle)
// et écrit son texte en texte simple (textContent) dans la légende #legende-evenement.
// Le % fait boucler la liste : après le dernier lieu, on repart du premier.
function evenementSuivant() {
  const lieu = LIEUX[indexEvenement % LIEUX.length];
  indexEvenement++;
  document.querySelectorAll(".lieu").forEach(function (g) {
    g.classList.toggle("evenement", g.dataset.id === lieu.id);
  });
  document.getElementById("legende-evenement").textContent =
    "Événement : " + lieu.nom + " — " + lieu.evenement;
}
// Animation automatique toutes les 4,2 secondes (setInterval), sauf si l'utilisateur a demandé
// moins d'animations dans son système (!...matches = ce réglage n'est pas actif).
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  evenementSuivant();
  setInterval(evenementSuivant, 4200);
}
// Démarrage au chargement de la page : on applique la vue de départ, puis on présente Jérusalem
// par défaut dans #detail-lieu, sans faire défiler la page (false).
appliquerVue();
afficherLieu(parId["jerusalem"] || LIEUX[0], false);
