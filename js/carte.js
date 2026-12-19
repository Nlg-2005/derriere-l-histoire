/* Carte du monde vivante — Derrière l'Histoire */
const NOMS_JEUX_CARTE = {
  "ac1": "Assassin's Creed", "ac2": "Assassin's Creed II", "brotherhood": "Brotherhood",
  "revelations": "Revelations", "ac3": "Assassin's Creed III", "liberation": "Liberation",
  "black-flag": "Black Flag", "freedom-cry": "Freedom Cry", "rogue": "Rogue", "unity": "Unity",
  "syndicate": "Syndicate", "chronicles-china": "Chronicles: China",
  "chronicles-india": "Chronicles: India", "chronicles-russia": "Chronicles: Russia",
  "origins": "Origins", "odyssey": "Odyssey", "valhalla": "Valhalla", "mirage": "Mirage", "shadows": "Shadows"
};
function projeter(lat, lon) { return [(lon + 180) * 2.7778, (90 - lat) * 2.7778]; }

const svg = document.getElementById("carte-svg");
const monde = document.getElementById("monde");
let vue = { x: 0, y: 0, k: 1 };
function appliquerVue() {
  monde.setAttribute("transform", "translate(" + vue.x + " " + vue.y + ") scale(" + vue.k + ")");
  document.querySelectorAll(".nom-lieu").forEach(function (t) {
    t.style.opacity = vue.k > 2.1 ? 1 : 0;
    t.setAttribute("font-size", 10.5 / vue.k);
    t.setAttribute("stroke-width", 3.2 / vue.k);
  });
  document.querySelectorAll(".point-lieu").forEach(function (c) {
    c.setAttribute("r", 3.2 / vue.k + 0.9);
  });
  document.querySelectorAll(".halo-lieu").forEach(function (c) {
    c.setAttribute("r", 7 / vue.k + 1.5);
  });
}
function zoomer(facteur, cx, cy) {
  cx = cx === undefined ? 500 : cx;
  cy = cy === undefined ? 250 : cy;
  const k2 = Math.min(9, Math.max(1, vue.k * facteur));
  vue.x = cx - (cx - vue.x) * (k2 / vue.k);
  vue.y = cy - (cy - vue.y) * (k2 / vue.k);
  vue.k = k2;
  if (vue.k === 1) { vue.x = 0; vue.y = 0; }
  appliquerVue();
}
document.getElementById("zoom-plus").addEventListener("click", function () { zoomer(1.45); });
document.getElementById("zoom-moins").addEventListener("click", function () { zoomer(1 / 1.45); });
document.getElementById("zoom-centrer").addEventListener("click", function () {
  vue = { x: 0, y: 0, k: 1 }; appliquerVue();
});
svg.addEventListener("wheel", function (e) {
  e.preventDefault();
  const r = svg.getBoundingClientRect();
  zoomer(e.deltaY < 0 ? 1.18 : 1 / 1.18,
    (e.clientX - r.left) / r.width * 1000, (e.clientY - r.top) / r.height * 500);
}, { passive: false });
svg.addEventListener("dblclick", function (e) {
  const r = svg.getBoundingClientRect();
  zoomer(1.7, (e.clientX - r.left) / r.width * 1000, (e.clientY - r.top) / r.height * 500);
});
const pointeurs = new Map();
let dernierPincement = 0;
svg.addEventListener("pointerdown", function (e) {
  pointeurs.set(e.pointerId, [e.clientX, e.clientY]);
  svg.setPointerCapture(e.pointerId);
});
svg.addEventListener("pointermove", function (e) {
  if (!pointeurs.has(e.pointerId)) return;
  const avant = pointeurs.get(e.pointerId);
  pointeurs.set(e.pointerId, [e.clientX, e.clientY]);
  const r = svg.getBoundingClientRect();
  if (pointeurs.size === 1) {
    vue.x += (e.clientX - avant[0]) / r.width * 1000;
    vue.y += (e.clientY - avant[1]) / r.height * 500;
    appliquerVue();
  } else if (pointeurs.size === 2) {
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
    pointeurs.delete(e.pointerId); dernierPincement = 0;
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
  ["alexandrie", "gizeh"], ["londres", "paris"], ["paris", "versailles"],
  ["boston", "new-york"], ["new-york", "nassau"], ["nassau", "la-havane"],
  ["la-nouvelle-orleans", "port-au-prince"], ["quebec", "atlantique-nord"],
  ["moscou", "saint-petersbourg"], ["grande-muraille", "macao"], ["kyoto", "osaka"],
  ["ravensthorpe", "jorvik"], ["londres", "ravensthorpe"], ["amritsar", "moscou"]];
const parId = {};
LIEUX.forEach(function (l) { parId[l.id] = l; });
const gTrajets = document.getElementById("trajets");
TRAJETS.forEach(function (paire, i) {
  const a = parId[paire[0]], b = parId[paire[1]];
  if (!a || !b) return;
  const p1 = projeter(a.lat, a.lon), p2 = projeter(b.lat, b.lon);
  const mx = (p1[0] + p2[0]) / 2;
  const my = Math.min(p1[1], p2[1]) - Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) * 0.22 - 8;
  const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M" + p1[0] + " " + p1[1] + " Q" + mx + " " + my + " " + p2[0] + " " + p2[1]);
  p.setAttribute("class", "trajet");
  p.style.animationDelay = (i * 0.7) + "s";
  gTrajets.appendChild(p);
});
/* Points des lieux */
const ETIQUETTES = {
  "versailles": ["end", -6, 10], "paris": ["start", 6, -6], "londres": ["end", -6, -4],
  "ravensthorpe": ["end", -6, 8], "jorvik": ["start", 6, -6],
  "florence": ["end", -6, -4], "monteriggioni": ["end", -6, 10], "rome": ["start", 6, 10],
  "venise": ["start", 6, -6], "forli": ["start", 6, 8],
  "jerusalem": ["start", 6, 10], "acre": ["end", -6, -4], "damas": ["start", 6, -6], "masyaf": ["end", -6, -6],
  "alexandrie": ["end", -6, -4], "gizeh": ["end", -6, 10], "memphis": ["start", 6, 10],
  "athenes": ["start", 6, 4], "sparte": ["end", -6, 8], "delphes": ["end", -6, -6],
  "kyoto": ["end", -6, -4], "osaka": ["end", -6, 10], "iga": ["start", 6, 4],
  "boston": ["start", 6, -4], "new-york": ["end", -6, 10],
  "constantinople": ["middle", 0, -10], "cappadoce": ["start", 6, 8],
  "bagdad": ["start", 6, 4], "alamut": ["start", 6, -6]
};
const gLieux = document.getElementById("lieux");
LIEUX.forEach(function (lieu) {
  const xy = projeter(lieu.lat, lieu.lon);
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.setAttribute("class", "lieu");
  g.dataset.id = lieu.id;
  const et = ETIQUETTES[lieu.id] || ["start", 6, -6];
  g.innerHTML = '<circle class="halo-lieu" cx="' + xy[0] + '" cy="' + xy[1] + '" r="7" fill="' + lieu.couleur + '"></circle>'
    + '<circle class="point-lieu" cx="' + xy[0] + '" cy="' + xy[1] + '" r="3" fill="' + lieu.couleur + '"></circle>'
    + '<text class="nom-lieu" text-anchor="' + et[0] + '" x="' + (xy[0] + et[1]) + '" y="' + (xy[1] + et[2]) + '">' + lieu.nom + "</text>";
  g.addEventListener("click", function () { afficherLieu(lieu); });
  gLieux.appendChild(g);
});
function afficherLieu(lieu) {
  const zone = document.getElementById("detail-lieu");
  zone.style.setProperty("--lieu-couleur", lieu.couleur);
  zone.style.setProperty("--faction-couleur", lieu.couleur);
  const jeux = lieu.jeux.map(function (id) {
    return '<a class="pastille-jeu" href="jeu.html?id=' + id + '">' + (NOMS_JEUX_CARTE[id] || id) + "</a>";
  }).join("");
  zone.innerHTML = '<p class="lieu-epoque">' + lieu.epoque + " · " + lieu.pays + "</p>"
    + "<h3>" + lieu.nom + "</h3>"
    + "<p>" + lieu.presentation + "</p>"
    + '<p class="lieu-evenement">◆ ' + lieu.evenement + "</p>"
    + '<div class="pastilles-jeux">' + jeux + "</div>";
  document.querySelectorAll(".lieu").forEach(function (g) {
    g.classList.toggle("actif", g.dataset.id === lieu.id);
  });
}
/* Événements temporaires enchaînés */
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
afficherLieu(parId["jerusalem"] || LIEUX[0]);
