
// Strategie de la Confrerie : coordonner des assassinats, traquer des complots.
(function () {
  const zone = document.getElementById("strategie-zone");
  const epoques = [
    { id:"croisades", nom:"Croisades", annee:"1191", ville:"Jérusalem", couleur:"#38bdf8",
      assassins:[["Yusuf",8,6],["Mariam",7,9],["Karim",9,5],["Layla",6,8]],
      cibles:[["Capitaine templier",5],["Marchand d'armes",6],["Prédicateur du complot",7],["Maître de la citadelle",9]] },
    { id:"renaissance", nom:"Renaissance", annee:"1476", ville:"Florence", couleur:"#c79e4e",
      assassins:[["Ezio l'Apprenti",8,7],["Bianca",7,9],["Marco",9,5],["Sofia",6,9]],
      cibles:[["Banquier templier",5],["Capitaine des gardes",6],["Conseiller corrompu",7],["Grand Maître de Florence",9]] },
    { id:"revolution", nom:"Révolution", annee:"1789", ville:"Paris", couleur:"#e11d48",
      assassins:[["Arno l'Ombre",8,7],["Élise la Renégate",7,8],["Bellec le Mentor",9,4],["Camille",6,9]],
      cibles:[["Baron des affiches",5],["Officier de la garde",6],["Imprimeur du complot",7],["Grand Maître de Paris",9]] },
    { id:"japon", nom:"Japon féodal", annee:"1579", ville:"Kyoto", couleur:"#f472b6",
      assassins:[["Naoe la Shinobi",7,10],["Yasuke le Samouraï",10,5],["Junjiro",6,8],["Katsuhime",8,7]],
      cibles:[["Seigneur de guerre",6],["Espion du Shinbakufu",7],["Prêtre masqué",8],["Chef du Shinbakufu",10]] }
  ];
  let etat = null;
  function esc(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;");}
  function ecranChoix() {
    zone.innerHTML = "<h2>Choisis ton époque</h2><div class='grille-jeux-hub'>"
      + epoques.map(function (e,i) {
          return "<button type='button' class='carte-jeu-hub choix-epoque' data-i='"+i+"' style='border-color:"+e.couleur+"'>"
            + "<h2 style='color:"+e.couleur+"'>"+esc(e.nom)+"</h2><p>"+esc(e.ville)+", "+esc(e.annee)+"<br>"
            + e.assassins.length+" Assassins · "+e.cibles.length+" cibles templières</p><span>Prendre le commandement →</span></button>";
        }).join("") + "</div>";
    zone.querySelectorAll(".choix-epoque").forEach(function (b) {
      b.addEventListener("click", function () { demarrer(epoques[Number(b.dataset.i)]); });
    });
  }
  function demarrer(epoque) {
    etat = {
      epoque: epoque, tour: 1, or: 60, renseignement: 30, notoriete: 10,
      assassins: epoque.assassins.map(function (a) { return {nom:a[0], combat:a[1], discretion:a[2], etat:"prêt", fatigue:0}; }),
      cibles: epoque.cibles.map(function (c,i) { return {nom:c[0], puissance:c[1], traque:0, eliminee:false, complot: 20 + i*15}; }),
      journal: ["Tu prends le commandement du bureau de " + epoque.ville + ", " + epoque.annee + ". Traque les complots, élimine les cibles, garde la Confrérie dans l'ombre."],
      fini: false
    };
    afficher();
  }
  function chance(a, c, action) {
    let base = action === "traquer" ? 45 + a.discretion*4 - c.puissance*2
      : action === "assassiner" ? 25 + a.combat*4 + c.traque*0.45 - c.puissance*3
      : 55 + a.discretion*3;
    base -= a.fatigue*6 + etat.notoriete*0.25;
    return Math.max(5, Math.min(95, Math.round(base)));
  }
  function afficher() {
    const e = etat.epoque;
    let html = "<div class='barre-jeu'><span id='niveau-jeu'>" + esc(e.nom) + " — " + esc(e.ville) + " " + esc(e.annee) + "</span>"
      + "<span>Tour " + etat.tour + " · Or " + etat.or + " · Renseignement " + etat.renseignement + " · Notoriété " + etat.notoriete + "%</span></div>";
    html += "<h2>Tes Assassins</h2><div class='grille-strategie'>";
    etat.assassins.forEach(function (a,i) {
      html += "<article class='bloc-conseil'><h3>" + esc(a.nom) + "</h3>"
        + "<p>Combat " + a.combat + "/10 · Discrétion " + a.discretion + "/10<br>État : " + esc(a.etat)
        + (a.fatigue ? " · Fatigue " + a.fatigue : "") + "</p>"
        + "<label>Cible <select id='cible-" + i + "'>"
        + etat.cibles.map(function (c,j) { return c.eliminee ? "" : "<option value='" + j + "'>" + esc(c.nom) + " (traque " + c.traque + "%)</option>"; }).join("")
        + "</select></label><div class='actions-strategie'>"
        + "<button type='button' class='filtre-btn action-assassin' data-i='" + i + "' data-action='traquer'" + (a.etat!=="prêt"||etat.fini?" disabled":"") + ">Traquer</button>"
        + "<button type='button' class='filtre-btn action-assassin' data-i='" + i + "' data-action='assassiner'" + (a.etat!=="prêt"||etat.fini?" disabled":"") + ">Assassiner</button>"
        + "<button type='button' class='filtre-btn action-assassin' data-i='" + i + "' data-action='recruter'" + (a.etat!=="prêt"||etat.fini?" disabled":"") + ">Recruter / Or</button>"
        + "</div></article>";
    });
    html += "</div><h2>Cibles templières et complots</h2><div class='grille-strategie'>";
    etat.cibles.forEach(function (c) {
      html += "<article class='bloc-conseil' style='border-left:4px solid " + (c.eliminee ? "#22c55e" : "#c8102e") + "'><h3>"
        + esc(c.nom) + (c.eliminee ? " — éliminée" : "") + "</h3>"
        + "<p>Puissance " + c.puissance + "/10 · Traque " + c.traque + "% · Complot " + Math.min(100,c.complot) + "%</p>"
        + "<div class='jauge-barre'><div style='width:" + Math.min(100,c.complot) + "%'></div></div></article>";
    });
    html += "</div>";
    if (!etat.fini) html += "<p><button type='button' class='btn-rouge' id='tour-suivant'>Terminer le tour →</button></p>";
    else html += "<p><button type='button' class='btn-rouge' id='rejouer-strategie'>Nouvelle campagne</button></p>";
    html += "<h2>Journal du bureau</h2><div class='bloc-conseil journal-strategie'>"
      + etat.journal.slice().reverse().map(function (l) { return "<p>" + esc(l) + "</p>"; }).join("") + "</div>";
    zone.innerHTML = html;
    zone.querySelectorAll(".action-assassin").forEach(function (b) {
      b.addEventListener("click", function () { agir(Number(b.dataset.i), b.dataset.action); });
    });
    const ts = document.getElementById("tour-suivant");
    if (ts) ts.addEventListener("click", tourSuivant);
    const rj = document.getElementById("rejouer-strategie");
    if (rj) rj.addEventListener("click", ecranChoix);
  }
  function agir(i, action) {
    const a = etat.assassins[i];
    const select = document.getElementById("cible-" + i);
    const c = select ? etat.cibles[Number(select.value)] : null;
    const tirage = Math.random()*100;
    if (action === "recruter") {
      const gain = 12 + a.discretion*2;
      etat.or += gain;
      etat.journal.push(a.nom + " recrute des informateurs et rapporte " + gain + " pièces d'or.");
    } else if (c && action === "traquer") {
      if (tirage < chance(a,c,action)) {
        c.traque = Math.min(100, c.traque + 28 + a.discretion*2);
        etat.renseignement += 6;
        etat.journal.push(a.nom + " traque " + c.nom + " : ses habitudes sont connues à " + c.traque + "%.");
      } else {
        etat.notoriete += 6;
        etat.journal.push(a.nom + " est repéré en filature. La notoriété monte.");
      }
    } else if (c && action === "assassiner") {
      if (c.traque < 30) {
        etat.journal.push("Trop tôt : traque d'abord " + c.nom + " (au moins 30%) avant de frapper.");
        afficher(); return;
      }
      if (tirage < chance(a,c,action)) {
        c.eliminee = true; c.complot = 0;
        etat.or += 25; etat.notoriete += 4;
        etat.journal.push(a.nom + " élimine " + c.nom + ". Le complot s'effondre, la ville respire.");
      } else {
        a.etat = "blessé"; a.fatigue += 2; etat.notoriete += 12;
        etat.journal.push(a.nom + " échoue contre " + c.nom + " et revient blessé. Les Templiers cherchent la Confrérie.");
      }
    }
    a.etat = a.etat === "blessé" ? "blessé" : "en mission";
    a.fatigue += action === "assassiner" ? 1 : 0;
    verifierFin();
    afficher();
  }
  function tourSuivant() {
    etat.tour += 1;
    etat.or += 10;
    etat.notoriete = Math.max(0, etat.notoriete - 4);
    etat.assassins.forEach(function (a) {
      if (a.etat === "blessé" && Math.random() < 0.6) { a.etat = "prêt"; etat.journal.push(a.nom + " est guéri et prêt."); }
      else if (a.etat !== "blessé") a.etat = "prêt";
      a.fatigue = Math.max(0, a.fatigue - 1);
    });
    etat.cibles.forEach(function (c) {
      if (!c.eliminee) c.complot += 7 + c.puissance;
    });
    etat.journal.push("Tour " + etat.tour + " : les complots avancent, les informateurs rapportent 10 pièces d'or.");
    verifierFin();
    afficher();
  }
  function verifierFin() {
    if (etat.cibles.every(c => c.eliminee)) {
      etat.fini = true;
      etat.journal.push("VICTOIRE : toutes les cibles sont éliminées. " + etat.epoque.ville + " est libre, la Confrérie reste dans l'ombre.");
    } else if (etat.cibles.some(c => !c.eliminee && c.complot >= 100)) {
      etat.fini = true;
      etat.journal.push("DÉFAITE : un complot templier a abouti. La ville tombe sous leur contrôle.");
    } else if (etat.notoriete >= 100) {
      etat.fini = true;
      etat.journal.push("DÉFAITE : la notoriété est totale, le bureau est découvert et brûlé.");
    }
  }
  ecranChoix();
})();
