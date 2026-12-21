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
const NOMS_JEUX_CARTE = {
  "ac1": "Assassin's Creed", "ac2": "Assassin's Creed II", "brotherhood": "Brotherhood",
  "revelations": "Revelations", "ac3": "Assassin's Creed III", "liberation": "Liberation",
  "black-flag": "Black Flag", "freedom-cry": "Freedom Cry", "rogue": "Rogue", "unity": "Unity",
  "syndicate": "Syndicate", "chronicles-china": "Chronicles: China",
  "chronicles-india": "Chronicles: India", "chronicles-russia": "Chronicles: Russia",
  "origins": "Origins", "odyssey": "Odyssey", "valhalla": "Valhalla", "mirage": "Mirage", "shadows": "Shadows"
};
/* Les villes d'Odyssey sont très proches : présentées ensemble. */
const GROUPE_ODYSSEY = ["athenes", "sparte", "delphes"];
/* Où placer le nom par rapport au point : [ancre, dx, dy] en pixels écran. */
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
const parId = {};
LIEUX.forEach(function (l) { parId[l.id] = l; });
function projeter(lat, lon) { return [(lon + 180) * 2.7778, (90 - lat) * 2.7778]; }

const svg = document.getElementById("carte-svg");
const monde = document.getElementById("monde");
let vue = { x: 0, y: 0, k: 1 };

function bornerVue() {
  vue.k = Math.min(10, Math.max(1, vue.k));
  vue.x = Math.min(0, Math.max(1000 - 1000 * vue.k, vue.x));
  vue.y = Math.min(0, Math.max(500 - 500 * vue.k, vue.y));
}
function appliquerVue() {
  bornerVue();
  monde.setAttribute("transform", "translate(" + vue.x + " " + vue.y + ") scale(" + vue.k + ")");
  const k = vue.k;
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
  document.querySelectorAll(".point-lieu").forEach(function (c) { c.setAttribute("r", 4 / k); });
  document.querySelectorAll(".halo-lieu").forEach(function (c) { c.setAttribute("r", 10 / k); });
  document.querySelectorAll(".zone-clic").forEach(function (c) { c.setAttribute("r", 16 / k); });
  document.querySelectorAll(".continent").forEach(function (p) { p.style.strokeWidth = 1.1 / k; });
  document.querySelectorAll(".trajet").forEach(function (p) { p.style.strokeWidth = 1.4 / k; });
}
function zoomer(facteur, cx, cy) {
  cx = cx === undefined ? 500 : cx;
  cy = cy === undefined ? 250 : cy;
  const k2 = Math.min(10, Math.max(1, vue.k * facteur));
  vue.x = cx - (cx - vue.x) * (k2 / vue.k);
  vue.y = cy - (cy - vue.y) * (k2 / vue.k);
  vue.k = k2;
  appliquerVue();
}
document.getElementById("zoom-plus").addEventListener("click", function () { zoomer(1.5); });
document.getElementById("zoom-moins").addEventListener("click", function () { zoomer(1 / 1.5); });
document.getElementById("zoom-centrer").addEventListener("click", function () {
  vue = { x: 0, y: 0, k: 1 }; appliquerVue();
});
document.getElementById("plein-ecran").addEventListener("click", function () {
  const cadre = document.querySelector(".cadre-carte");
  if (document.fullscreenElement) { document.exitFullscreen(); }
  else if (cadre.requestFullscreen) { cadre.requestFullscreen(); }
});
function pointSvg(e) {
  const r = svg.getBoundingClientRect();
  return [(e.clientX - r.left) / r.width * 1000, (e.clientY - r.top) / r.height * 500];
}
/* Deux doigts sur le pavé tactile = descendre la page, comme partout.
   Zoom molette seulement avec Ctrl maintenu. */
svg.addEventListener("wheel", function (e) {
  if (!e.ctrlKey) return;
  e.preventDefault();
  const p = pointSvg(e);
  zoomer(e.deltaY < 0 ? 1.18 : 1 / 1.18, p[0], p[1]);
}, { passive: false });
svg.addEventListener("dblclick", function (e) {
  const p = pointSvg(e);
  zoomer(1.7, p[0], p[1]);
});
/* Glisser pour déplacer, pincement pour zoomer.
   Un vrai glissement ne doit pas déclencher le clic sur une ville. */
const pointeurs = new Map();
let dernierPincement = 0;
let deplacement = 0;
svg.addEventListener("pointerdown", function (e) {
  pointeurs.set(e.pointerId, [e.clientX, e.clientY]);
  deplacement = 0;
});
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
["pointerup", "pointercancel"].forEach(function (ev) {
  svg.addEventListener(ev, function (e) {
    pointeurs.delete(e.pointerId);
    dernierPincement = 0;
  });
});

/* Continents */
const gCont = document.getElementById("continents");
CONTINENTS.forEach(function (d) {
  const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", d);
  p.setAttribute("class", "continent");
  gCont.appendChild(p);
});
/* Trajets animés permanents */
const TRAJETS = [["jerusalem", "florence"], ["florence", "rome"], ["rome", "constantinople"],
  ["constantinople", "bagdad"], ["bagdad", "alamut"], ["athenes", "alexandrie"],
  ["alexandrie", "gizeh"], ["londres", "paris"], ["boston", "new-york"],
  ["new-york", "nassau"], ["nassau", "la-havane"], ["la-nouvelle-orleans", "port-au-prince"],
  ["quebec", "atlantique-nord"], ["moscou", "saint-petersbourg"],
  ["grande-muraille", "macao"], ["kyoto", "osaka"], ["ravensthorpe", "jorvik"],
  ["amritsar", "moscou"], ["fornburg", "ravensthorpe"]];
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
  g.addEventListener("click", function () {
    if (deplacement > 6) return;
    afficherLieu(lieu, true);
  });
  gLieux.appendChild(g);
});

/* Présentation : une ville, sauf Odyssey = ses 3 villes d'un coup */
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
function afficherLieu(lieu, defiler) {
  const zone = document.getElementById("detail-lieu");
  const groupe = GROUPE_ODYSSEY.indexOf(lieu.id) !== -1;
  const villes = groupe ? GROUPE_ODYSSEY.map(function (id) { return parId[id]; }) : [lieu];
  zone.innerHTML = (groupe
    ? '<p class="lieu-epoque groupe-odyssey">Odyssey · les trois cités grecques</p>' : "")
    + villes.map(blocLieu).join("")
    + '<button type="button" class="btn-retour-carte">↑ Revenir à la carte</button>';
  zone.querySelector(".btn-retour-carte").addEventListener("click", function () {
    document.querySelector(".cadre-carte").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  document.querySelectorAll(".lieu").forEach(function (g) {
    g.classList.toggle("actif", villes.some(function (v) { return v.id === g.dataset.id; }));
  });
  appliquerVue();
  if (defiler) {
    zone.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
/* Événement en cours, enchaîné toutes les 4,2 secondes */
let indexEvenement = 0;
function evenementSuivant() {
  const lieu = LIEUX[indexEvenement % LIEUX.length];
  indexEvenement++;
  document.querySelectorAll(".lieu").forEach(function (g) {
    g.classList.toggle("evenement", g.dataset.id === lieu.id);
  });
  document.getElementById("legende-evenement").textContent =
    "Événement : " + lieu.nom + " — " + lieu.evenement;
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  evenementSuivant();
  setInterval(evenementSuivant, 4200);
}
appliquerVue();
afficherLieu(parId["jerusalem"] || LIEUX[0], false);
