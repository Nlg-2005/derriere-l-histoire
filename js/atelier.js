/* Atelier — Crée ton Assassin, dessiné en code, aperçu en direct */
const CHOIX = {
  capuche: [
    ["pointe", "Pointue d'Altaïr"], ["bec", "Bec d'aigle"], ["large", "Large d'Ezio"],
    ["turban", "Voile de Bagdad"], ["aucune", "Sans capuche"]
  ],
  tenue: [
    ["confrerie", "Tunique de la Confrérie"], ["cuir", "Armure de cuir"], ["manteau", "Long manteau"],
    ["pirate", "Tenue de pirate"], ["viking", "Fourrure viking"], ["shinobi", "Tenue shinobi"]
  ],
  palette: [
    ["altair", "Blanc et rouge", "#e8e2d4", "#c8102e", "#8a8f98"],
    ["arno", "Bleu d'Arno", "#1d3a6e", "#c8102e", "#c79e4e"],
    ["noir-or", "Noir et or", "#15161f", "#c79e4e", "#e9c979"],
    ["bayek", "Sable de Bayek", "#c9a86a", "#0f766e", "#7c4a21"],
    ["kassandra", "Bronze grec", "#7c4a21", "#b91c1c", "#d97706"],
    ["eivor", "Gris du Corbeau", "#334155", "#38bdf8", "#94a3b8"],
    ["naoe", "Indigo d'Iga", "#1e2a5a", "#f472b6", "#c0c6d4"],
    ["templier", "Or des Templiers", "#f3e5c3", "#c79e4e", "#8a6d2f"]
  ],
  lame: [
    ["classique", "Lame secrète classique"], ["double", "Double lame"], ["crochet", "Lame crochet"],
    ["fantome", "Lame fantôme"], ["poison", "Lame empoisonnée"]
  ],
  arme: [
    ["epee", "Épée"], ["tomahawk", "Tomahawk"], ["katana", "Katana"],
    ["hache", "Hache viking"], ["lance", "Lance de Léonidas"], ["pistolets", "Pistolets"]
  ],
  symbole: [
    ["assassins", "Assassins"], ["templiers", "Templiers"], ["corbeau", "Clan du Corbeau"],
    ["iga", "Shinobi d'Iga"], ["aucun", "Aucun"]
  ]
};
const etat = { capuche: "bec", tenue: "confrerie", palette: "altair", lame: "classique",
  arme: "epee", symbole: "assassins", lameSortie: false };
const svg = document.getElementById("assassin-svg");

function palette() { return CHOIX.palette.find(function (p) { return p[0] === etat.palette; }); }

function symboleSvg() {
  const c = palette()[3];
  if (etat.symbole === "assassins") return '<path d="M200 318 L228 356 L214 356 L200 338 L186 356 L172 356 Z" fill="' + c + '"/>';
  if (etat.symbole === "templiers") return '<path d="M192 316 h16 v14 h14 v16 h-14 v22 h-16 v-22 h-14 v-16 h14 Z" fill="' + c + '"/>';
  if (etat.symbole === "corbeau") return '<path d="M172 330 Q200 306 228 330 Q212 330 200 344 Q188 330 172 330 Z" fill="' + c + '"/>';
  if (etat.symbole === "iga") return '<circle cx="200" cy="338" r="17" fill="none" stroke="' + c + '" stroke-width="5"/><circle cx="200" cy="338" r="5" fill="' + c + '"/>';
  return "";
}
function capucheSvg() {
  const p = palette(), main = p[2], sec = p[3];
  if (etat.capuche === "aucune") return '<circle cx="200" cy="118" r="34" fill="#c99b76"/><path d="M166 112 Q200 72 234 112 Q200 92 166 112Z" fill="#2b2118"/>';
  const formes = {
    pointe: "M200 34 L252 128 Q252 176 200 190 Q148 176 148 128 Z",
    bec: "M200 40 Q258 78 254 140 L200 196 L146 140 Q142 78 200 40 Z",
    large: "M200 46 Q268 84 262 156 Q200 196 138 156 Q132 84 200 46 Z",
    turban: "M146 118 Q146 58 200 54 Q254 58 254 118 Q254 160 200 178 Q146 160 146 118 Z"
  };
  return '<path d="' + formes[etat.capuche] + '" fill="url(#tissu)" stroke="' + sec + '" stroke-width="4"/>'
    + '<ellipse cx="200" cy="128" rx="33" ry="42" fill="url(#visage)"/>'
    + '<path d="M178 150 Q200 166 222 150 Q214 176 200 178 Q186 176 178 150Z" fill="rgba(0,0,0,.35)"/>'
    + '<path d="M176 122 Q188 114 198 122 M202 122 Q212 114 224 122" stroke="#e9c979" stroke-width="3" fill="none" stroke-linecap="round"/>'
    + (etat.capuche === "turban" ? '<path d="M150 104 Q200 84 250 104" stroke="' + sec + '" stroke-width="9" fill="none"/>' : "");
}
function tenueSvg() {
  const p = palette(), main = p[2], sec = p[3], metal = p[4];
  let extra = "";
  if (etat.tenue === "cuir") extra = '<path d="M158 210 L242 300 M242 210 L158 300" stroke="' + sec + '" stroke-width="13"/>';
  if (etat.tenue === "manteau") extra = '<path d="M138 200 L118 470 L168 470 L176 260 Z M262 200 L282 470 L232 470 L224 260 Z" fill="' + main + '" opacity=".92"/>';
  if (etat.tenue === "pirate") extra = '<path d="M150 286 Q200 306 250 286 L250 322 Q200 342 150 322Z" fill="' + sec + '"/><circle cx="200" cy="252" r="13" fill="' + metal + '"/>';
  if (etat.tenue === "viking") extra = '<path d="M142 196 Q200 168 258 196 L250 238 Q200 214 150 238Z" fill="#5b4632"/><path d="M160 240 L240 240" stroke="' + metal + '" stroke-width="7"/>';
  if (etat.tenue === "shinobi") extra = '<path d="M150 220 L250 320 M250 220 L150 320" stroke="' + sec + '" stroke-width="9" opacity=".85"/>';
  return '<path d="M200 178 L262 206 L276 360 L244 470 L214 470 L200 386 L186 470 L156 470 L124 360 L138 206 Z" fill="url(#tissu)" stroke="rgba(0,0,0,.5)" stroke-width="3"/>'
    + '<path d="M138 206 L96 330 L126 344 L156 250 Z M262 206 L304 330 L274 344 L244 250 Z" fill="url(#tissu)" stroke="rgba(0,0,0,.5)" stroke-width="3"/>'
    + '<path d="M168 214 Q178 300 170 392 M232 214 Q222 300 230 392 M200 196 L200 326" stroke="rgba(0,0,0,.28)" stroke-width="5" fill="none"/>'
    + '<path d="M150 222 Q200 246 250 222 L244 258 Q200 280 156 258Z" fill="rgba(0,0,0,.18)"/>'
    + '<ellipse cx="140" cy="212" rx="30" ry="18" fill="url(#metal)"/><ellipse cx="260" cy="212" rx="30" ry="18" fill="url(#metal)"/>'
    + '<path d="M104 322 L132 336 L126 366 L98 350Z M296 322 L268 336 L274 366 L302 350Z" fill="#2a2118"/>'
    + extra
    + '<rect x="146" y="326" width="108" height="34" rx="8" fill="#241a12" stroke="' + metal + '" stroke-width="3"/>'
    + symboleSvg()
    + '<path d="M168 470 L164 512 L196 512 L198 470 Z M232 470 L236 512 L204 512 L202 470Z" fill="#1c1d26"/>';
}
function lameSvg() {
  if (!etat.lameSortie) return '<rect x="104" y="322" width="30" height="18" rx="5" fill="#3a3f4a"/>';
  const p = palette();
  const formes = {
    classique: '<path d="M112 340 L104 424 L122 340Z" fill="#dfe6ee"/>',
    double: '<path d="M112 340 L104 424 L122 340Z M288 340 L296 424 L278 340Z" fill="#dfe6ee"/>',
    crochet: '<path d="M112 340 Q96 404 128 428 Q104 392 124 340Z" fill="#dfe6ee"/>',
    fantome: '<path d="M112 340 L104 424 L122 340Z" fill="#a5f3fc" opacity=".75"/>',
    poison: '<path d="M112 340 L104 424 L122 340Z" fill="#86efac"/>'
  };
  return '<rect x="104" y="322" width="30" height="18" rx="5" fill="' + p[4] + '"/>' + formes[etat.lame];
}
function armeSvg() {
  const p = palette(), metal = p[4];
  const formes = {
    epee: '<path d="M306 330 L356 452 L368 448 L326 326Z" fill="#dfe6ee"/><rect x="296" y="318" width="38" height="9" rx="4" fill="' + metal + '" transform="rotate(24 315 322)"/>',
    tomahawk: '<rect x="306" y="322" width="10" height="104" rx="5" fill="#6b4423" transform="rotate(14 311 374)"/><path d="M318 326 Q356 330 352 366 Q330 352 316 352Z" fill="#dfe6ee"/>',
    katana: '<path d="M304 334 Q356 398 372 462 L360 466 Q338 402 292 344Z" fill="#eef2f7"/><rect x="292" y="320" width="34" height="10" rx="5" fill="#1c1d26" transform="rotate(28 309 325)"/>',
    hache: '<rect x="306" y="318" width="11" height="118" rx="5" fill="#5b4632" transform="rotate(12 311 377)"/><path d="M316 320 Q364 330 356 380 Q332 356 314 358Z" fill="#cbd5e1"/>',
    lance: '<rect x="322" y="238" width="8" height="238" rx="4" fill="#8a6d2f" transform="rotate(10 326 357)"/><path d="M338 196 L356 246 L324 240Z" fill="#e9c979"/>',
    pistolets: '<path d="M296 330 h44 l-6 16 h-24 l4 34 h-18Z" fill="#2b2f3a"/><rect x="330" y="326" width="26" height="9" fill="' + metal + '"/>'
  };
  return formes[etat.arme];
}
function dessiner() {
  const p = palette();
  const particules = Array.from({length: 26}, function (_, i) {
    const x = (i * 67) % 390 + 5, y = (i * 113) % 520 + 10;
    return '<circle class="particule" cx="' + x + '" cy="' + y + '" r="' + (1 + i % 3) + '" fill="' + p[3] + '" style="animation-delay:' + (i * .37) + 's"/>';
  }).join("");
  svg.innerHTML =
    '<defs>'
    + '<radialGradient id="halo" cx="50%" cy="38%"><stop offset="0%" stop-color="' + p[3] + '" stop-opacity=".42"/><stop offset="100%" stop-color="#07090f" stop-opacity="0"/></radialGradient>'
    + '<linearGradient id="tissu" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="' + p[2] + '"/><stop offset="48%" stop-color="#ffffff" stop-opacity=".55"/><stop offset="52%" stop-color="' + p[2] + '"/><stop offset="100%" stop-color="#000000" stop-opacity=".55"/></linearGradient>'
    + '<radialGradient id="visage" cx="50%" cy="34%"><stop offset="0%" stop-color="#8a6a4e"/><stop offset="58%" stop-color="#3a2b20"/><stop offset="100%" stop-color="#07080d"/></radialGradient>'
    + '<linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8fafc"/><stop offset="45%" stop-color="' + p[4] + '"/><stop offset="100%" stop-color="#1f2430"/></linearGradient>'
    + '</defs>'
    + '<rect width="400" height="540" fill="#07090f"/><rect width="400" height="540" fill="url(#halo)"/>'
    + particules
    + '<circle class="anneau-animus" cx="200" cy="270" r="188" fill="none" stroke="' + p[3] + '" stroke-opacity=".4" stroke-width="2" stroke-dasharray="4 9"/>'
    + '<ellipse cx="200" cy="522" rx="104" ry="12" fill="#000" opacity=".55"/>'
    + '<g class="assassin-vivant">' + tenueSvg() + capucheSvg() + armeSvg()
    + '<g class="' + (etat.lameSortie ? "lame-deployee" : "") + '">' + lameSvg() + "</g></g>";
  majFiche();
}
function libelle(groupe, id) {
  const t = CHOIX[groupe].find(function (c) { return c[0] === id; });
  return t ? t[1] : id;
}
function majFiche() {
  const nom = document.getElementById("nom-assassin").value.trim() || "Assassin sans nom";
  const ville = document.getElementById("ville-assassin").value.trim() || "une ville tenue secrète";
  const epoque = document.getElementById("epoque-assassin").value.trim() || "une époque troublée";
  document.getElementById("fiche-assassin").innerHTML =
    "<h3>" + nom + "</h3>"
    + '<p class="lieu-epoque">' + epoque + " · " + ville + "</p>"
    + "<p>Formé dans l'ombre de " + ville + ", " + nom + " porte une " + libelle("tenue", etat.tenue).toLowerCase()
    + " aux couleurs « " + libelle("palette", etat.palette) + " ». Sa " + libelle("lame", etat.lame).toLowerCase()
    + " et son arme de prédilection, " + libelle("arme", etat.arme).toLowerCase()
    + ", font de lui une lame que les Templiers apprennent à craindre sans jamais la voir venir.</p>"
    + '<p class="lieu-evenement">◆ Devise : « Rien n\'est vrai, tout est permis. »</p>';
}
function construireChoix() {
  Object.keys(CHOIX).forEach(function (groupe) {
    const zone = document.getElementById("choix-" + groupe);
    CHOIX[groupe].forEach(function (c) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "choix-atelier" + (etat[groupe] === c[0] ? " actif" : "");
      b.textContent = c[1];
      if (groupe === "palette") {
        b.style.background = "linear-gradient(120deg," + c[2] + " 55%," + c[3] + ")";
        b.style.color = "#111";
        b.style.textShadow = "0 1px 0 rgba(255,255,255,.65)";
      }
      b.addEventListener("click", function () {
        etat[groupe] = c[0];
        zone.querySelectorAll(".choix-atelier").forEach(function (x) { x.classList.remove("actif"); });
        b.classList.add("actif");
        dessiner();
      });
      zone.appendChild(b);
    });
  });
}
document.getElementById("btn-lame").addEventListener("click", function () {
  etat.lameSortie = !etat.lameSortie;
  this.textContent = etat.lameSortie ? "Rétracter la lame" : "Déployer la lame";
  dessiner();
});
document.getElementById("btn-hasard").addEventListener("click", function () {
  Object.keys(CHOIX).forEach(function (groupe) {
    const liste = CHOIX[groupe];
    etat[groupe] = liste[Math.floor(Math.random() * liste.length)][0];
    const zone = document.getElementById("choix-" + groupe);
    zone.querySelectorAll(".choix-atelier").forEach(function (b, i) {
      b.classList.toggle("actif", liste[i][0] === etat[groupe]);
    });
  });
  dessiner();
});
document.getElementById("btn-telecharger").addEventListener("click", function () {
  const texte = new XMLSerializer().serializeToString(svg);
  const img = new Image();
  img.onload = function () {
    const canvas = document.createElement("canvas");
    canvas.width = 800; canvas.height = 1080;
    canvas.getContext("2d").drawImage(img, 0, 0, 800, 1080);
    const a = document.createElement("a");
    a.download = "mon-assassin.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
  };
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(texte);
});
["nom-assassin", "ville-assassin", "epoque-assassin"].forEach(function (id) {
  document.getElementById(id).addEventListener("input", majFiche);
});
construireChoix();
dessiner();
