
// Strategie de la Confrerie : coordonner des assassinats, traquer des complots.
(function () {
  const zone = document.getElementById("strategie-zone");
  const epoques = [
    { id:"croisades", nom:"Croisades", annee:"1191", ville:"Jérusalem", couleur:"#38bdf8",
      assassins:[["Yusuf",8,6],["Mariam",7,9],["Karim",9,5],["Layla",6,8]],
      cibles:[["Capitaine templier",5],["Marchand d'armes",6],["Prédicateur du complot",7],["Maître de la citadelle",9]], lieux:[["Masyaf",62,38],["Jérusalem",66,48],["Damas",70,42],["Saint-Jean-d'Acre",63,45]] },
    { id:"renaissance", nom:"Renaissance", annee:"1476", ville:"Florence", couleur:"#c79e4e",
      assassins:[["Ezio l'Apprenti",8,7],["Bianca",7,9],["Marco",9,5],["Sofia",6,9]],
      cibles:[["Banquier templier",5],["Capitaine des gardes",6],["Conseiller corrompu",7],["Grand Maître de Florence",9]], lieux:[["Florence",50,36],["Venise",53,32],["Rome",50,42],["Monteriggioni",49,39]] },
    { id:"revolution", nom:"Révolution", annee:"1789", ville:"Paris", couleur:"#e11d48",
      assassins:[["Arno l'Ombre",8,7],["Élise la Renégate",7,8],["Bellec le Mentor",9,4],["Camille",6,9]],
      cibles:[["Baron des affiches",5],["Officier de la garde",6],["Imprimeur du complot",7],["Grand Maître de Paris",9]], lieux:[["Paris",47,30],["Versailles",46,31],["Lyon",48,36],["Bordeaux",44,38]] },
    { id:"japon", nom:"Japon féodal", annee:"1579", ville:"Kyoto", couleur:"#f472b6",
      assassins:[["Naoe la Shinobi",7,10],["Yasuke le Samouraï",10,5],["Junjiro",6,8],["Katsuhime",8,7]],
      cibles:[["Seigneur de guerre",6],["Espion du Shinbakufu",7],["Prêtre masqué",8],["Chef du Shinbakufu",10]], lieux:[["Kyoto",86,42],["Osaka",85,44],["Iga",87,44],["Edo",89,41]] }    ,
    { id:"grece", nom:"Grèce antique", annee:"431 av. J.-C.", ville:"Athènes", couleur:"#d97706",
      assassins:[["Kassandra la Misthios",9,7],["Brasidas",8,6],["Hérodote l'Espion",5,10],["Phoibé",6,8]],
      cibles:[["Membre du Culte de Kosmos",6],["Général corrompu",7],["Oracle manipulée",6],["Chef du Culte de Kosmos",10]],
      lieux:[["Athènes",56,40],["Sparte",54,44],["Delphes",54,38],["Lesbos",60,39]] },
    { id:"egypte", nom:"Égypte ancienne", annee:"49 av. J.-C.", ville:"Alexandrie", couleur:"#eab308",
      assassins:[["Bayek le Medjaÿ",9,7],["Aya l'Ombre",8,9],["Hepzefa",6,8],["Tahira",7,7]],
      cibles:[["Scribe de l'Ordre des Anciens",6],["Commandant de garnison",7],["Prêtre du Serpent",8],["Chef de l'Ordre des Anciens",10]],
      lieux:[["Alexandrie",60,38],["Gizeh",61,42],["Memphis",61,44],["Cyrène",55,38]] },
    { id:"vikings", nom:"Vikings", annee:"873", ville:"Ravensthorpe", couleur:"#38bdf8",
      assassins:[["Eivor du Corbeau",9,6],["Sigurd",8,5],["Hytham",6,9],["Randvi",6,8]],
      cibles:[["Chef de l'Ordre des Anciens",7],["Seigneur saxon",6],["Évêque comploteur",7],["Le Père de l'Ordre",10]],
      lieux:[["Fornburg",48,18],["Ravensthorpe",45,24],["Jorvik",45,21],["Lunden",46,26]] },
    { id:"bagdad", nom:"Bagdad", annee:"861", ville:"Bagdad", couleur:"#14b8a6",
      assassins:[["Basim l'Ombre",7,10],["Nehal",6,9],["Roshan la Mentor",8,8],["Ali ibn Muhammad",8,6]],
      cibles:[["Espion de l'Ordre",6],["Gouverneur corrompu",7],["Maître des espions",8],["Chef de l'Ordre à Bagdad",10]],
      lieux:[["Bagdad",68,40],["Alamut",72,36],["Damas",64,42],["Le Caire",60,44]] },
    { id:"pirates", nom:"Pirates des Caraïbes", annee:"1715", ville:"Nassau", couleur:"#0284c7",
      assassins:[["Edward le Corsaire",8,7],["Mary Read",8,8],["Adéwalé",9,6],["Anne Bonny",7,7]],
      cibles:[["Gouverneur templier",6],["Capitaine de la Royal Navy",7],["Marchand d'esclaves",8],["Grand Maître des Caraïbes",10]],
      lieux:[["Nassau",24,36],["La Havane",22,38],["Kingston",23,42],["Tulum",19,42]] },
    { id:"amerique", nom:"Révolution américaine", annee:"1775", ville:"Boston", couleur:"#2563eb",
      assassins:[["Connor le Chasseur",9,7],["Achilles le Mentor",7,8],["Aveline de Grandpré",8,8],["Stephane Chapheau",6,7]],
      cibles:[["Officier britannique",6],["Marchand templier",6],["Charles Lee",8],["Grand Maître d'Amérique",10]],
      lieux:[["Boston",28,28],["New York",27,31],["La Nouvelle-Orléans",24,38],["Québec",29,24]] },
    { id:"londres", nom:"Londres victorien", annee:"1868", ville:"Londres", couleur:"#16a34a",
      assassins:[["Jacob Frye",8,6],["Evie Frye",8,9],["Henry Green",6,9],["Ned Wynert",5,8]],
      cibles:[["Chef des Blighters",6],["Banquier templier",7],["Docteur fou",8],["Grand Maître de Londres",10]],
      lieux:[["Londres",46,26],["Whitechapel",47,26],["La Tamise",46,28],["Crawley",45,29]] },
    { id:"russie", nom:"Russie révolutionnaire", annee:"1918", ville:"Moscou", couleur:"#dc2626",
      assassins:[["Nikolaï Orelov",8,8],["Anastasia",6,9],["Shao Jun l'Héritière",8,8],["Dmitri",7,6]],
      cibles:[["Officier de la Tchéka",6],["Espion templier",7],["Commissaire corrompu",8],["Chef de la Tchéka",10]],
      lieux:[["Moscou",62,20],["Saint-Pétersbourg",58,16],["Kiev",58,26],["Ekaterinbourg",72,20]] }

  ];
  const villesMonde = [
    ["Jérusalem",598,162],
    ["Damas",601,157],
    ["Constantinople",581,136],
    ["Florence",531,128],
    ["Venise",534,124],
    ["Rome",535,134],
    ["Paris",507,114],
    ["Londres",500,107],
    ["Bagdad",623,157],
    ["Le Caire",587,167],
    ["Alexandrie",583,163],
    ["Athènes",566,145],
    ["Kyoto",877,153],
    ["Osaka",876,154],
    ["Moscou",605,95],
    ["Boston",303,132],
    ["New York",294,137],
    ["La Havane",271,186],
    ["Nassau",285,180],
    ["Kingston",287,200],
    ["Amritsar",708,162],
    ["Macao",815,188],
    ["Jorvik",497,100],
    ["Ravensthorpe",497,104]
  ];
  const typesAlerte = [
    ["Complot templier", "Un complot templier se prépare"],
    ["Assassinat à empêcher", "Un allié de la Confrérie va être assassiné"],
    ["Convoi d'armes", "Un convoi d'armes templier traverse la ville"],
    ["Espion à éliminer", "Un espion templier vend nos refuges"],
    ["Trésor à récupérer", "Un trésor de l'Ordre dort dans un coffre"],
    ["Prisonnier à libérer", "Un Assassin capturé attend son exécution"]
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
      assassins: epoque.assassins.concat([["Ombre inventée du bureau",6,7],["Lame silencieuse",7,6]]).map(function (a,i) { return {nom:a[0], combat:a[1], discretion:a[2], etat:"prêt", fatigue:0, niveau:1, xp:0, lieu:i % epoque.lieux.length, mission:null, retour:0}; }),
      cibles: epoque.cibles.map(function (c,i) { return {nom:c[0], puissance:c[1], traque:0, eliminee:false, complot: 20 + i*15}; }),
      recrues: 0, missions: [], compteurMission: 0, journal: ["Tu prends le commandement du bureau de " + epoque.ville + ", " + epoque.annee + ". Traque les complots, élimine les cibles, garde la Confrérie dans l'ombre."],
      fini: false
    };
    nouvelleAlerte(); nouvelleAlerte();
    afficher();
  }
  function nouvelleAlerte() {
    const ville = villesMonde[Math.floor(Math.random()*villesMonde.length)];
    const type = typesAlerte[Math.floor(Math.random()*typesAlerte.length)];
    const niveauRequis = 1 + Math.floor(Math.random()*4);
    etat.compteurMission += 1;
    etat.missions.push({ id: etat.compteurMission, ville: ville, type: type[0], texte: type[1],
      niveauRequis: niveauRequis, duree: 1 + Math.floor(Math.random()*3), recompense: 25 + niveauRequis*20,
      xp: 25 + niveauRequis*18, expire: etat.tour + 3 + Math.floor(Math.random()*3), assassin: null });
    etat.journal.push('ALERTE à ' + ville[0] + ' : ' + type[1].toLowerCase() + '. Niveau ' + niveauRequis + ' conseillé, mission de ' + etat.missions[etat.missions.length-1].duree + ' tour(s).');
  }
  function chance(a, c, action) {
    const surPlace = etat.cibles.indexOf(c) % etat.epoque.lieux.length === a.lieu;
    let base = action === "traquer" ? 45 + a.discretion*4 - c.puissance*2
      : action === "assassiner" ? 25 + a.combat*4 + c.traque*0.45 - c.puissance*3
      : 55 + a.discretion*3;
    base += surPlace ? 14 : -8;
    base += (a.niveau - 1) * 4;
    base -= a.fatigue*6 + etat.notoriete*0.25;
    return Math.max(5, Math.min(95, Math.round(base)));
  }
  function afficher() {
    const e = etat.epoque;
    let html = "<div class='barre-jeu'><span id='niveau-jeu'>" + esc(e.nom) + " — " + esc(e.ville) + " " + esc(e.annee) + "</span>"
      + "<span>Tour " + etat.tour + " · Or " + etat.or + " · Renseignement " + etat.renseignement + " · Notoriété " + etat.notoriete + "%</span></div>";
    html += "<h2>Carte du monde — alertes de complots templiers</h2>"
      + '<div class="carte-strategie"><svg viewBox="0 0 1000 500" role="img" aria-label="Carte du monde">'
      + '<rect width="1000" height="500" fill="#0a1424"/>'
      + (typeof CONTINENTS !== "undefined" ? CONTINENTS.map(function (poly) {
          return '<polygon points="' + poly + '" fill="#1e3a2f" stroke="rgba(233,201,121,.45)" stroke-width="1"/>';
        }).join("") : "")
      + villesMonde.map(function (l) {
          const alerte = etat.missions.find(m => m.ville[0] === l[0]);
          const enMission = etat.assassins.some(a => a.mission && a.mission.ville[0] === l[0]);
          return "<circle cx='"+l[1]+"' cy='"+l[2]+"' r='"+(alerte ? 11 : 5)+"' fill='"+(alerte ? "#c8102e" : enMission ? "#e9c979" : "rgba(243,234,210,.6)")+"' stroke='#e9c979' stroke-width='2'>"
            + (alerte ? "<animate attributeName='r' values='8;14;8' dur='1.4s' repeatCount='indefinite'/>" : "") + "</circle>"
            + (alerte ? "<text x='"+l[1]+"' y='"+(l[2]-18)+"' fill='#fff' font-size='21' text-anchor='middle' font-weight='800' stroke='#000' stroke-width='4' paint-order='stroke'>"+esc(l[0])+" !</text>" : "");
        }).join("")
      + '</svg><p>Point rouge qui pulse : alerte de complot templier. Point doré : un de tes Assassins est en mission là-bas. Les alertes apparaissent partout dans le monde, pas forcément dans ton pays.</p></div>';
    html += "<h2>Alertes et missions dans le monde</h2><div class='grille-strategie'>";
    if (!etat.missions.length) html += "<article class='bloc-conseil'><p>Aucune alerte pour le moment. Termine le tour, les Templiers ne dorment jamais.</p></article>";
    etat.missions.forEach(function (m) {
      html += "<article class='bloc-conseil' style='border-left:4px solid #c8102e'><h3>" + esc(m.type) + " — " + esc(m.ville[0]) + "</h3>"
        + "<p>" + esc(m.texte) + ".<br>Niveau conseillé : " + m.niveauRequis + " · Durée : " + m.duree + " tour(s)<br>"
        + "Récompense : " + m.recompense + " pièces d'or · " + m.xp + " XP<br>Expire au tour " + m.expire + "</p>"
        + "<label>Assassin <select id='mission-assassin-" + m.id + "'>"
        + etat.assassins.map(function (a,i) { return a.etat === "prêt" ? "<option value='" + i + "'>" + esc(a.nom) + " (niveau " + a.niveau + ")</option>" : ""; }).join("")
        + "</select></label><div class='actions-strategie'>"
        + "<button type='button' class='filtre-btn envoyer-mission' data-id='" + m.id + "'" + (etat.fini ? " disabled" : "") + ">Envoyer en mission</button></div></article>";
    });
    html += "</div>";
    html += "<p><button type='button' class='btn-rouge' id='recruter-assassin'" + (etat.or < 40 || etat.fini ? " disabled" : "") + ">Recruter un Assassin — 40 pièces d'or</button></p>";
    html += "<h2>Tes Assassins</h2><div class='grille-strategie'>";
    etat.assassins.forEach(function (a,i) {
      html += "<article class='bloc-conseil'><h3>" + esc(a.nom) + "</h3>"
        + "<p>Niveau " + a.niveau + " · XP " + a.xp + "/100<br>Combat " + a.combat + "/10 · Discrétion " + a.discretion + "/10<br>Lieu : " + esc(e.lieux[a.lieu][0]) + " · État : " + esc(a.etat)
        + (a.fatigue ? " · Fatigue " + a.fatigue : "") + "</p>"
        + "<label>Cible <select id='cible-" + i + "'>"
        + etat.cibles.map(function (c,j) { return c.eliminee ? "" : "<option value='" + j + "'>" + esc(c.nom) + " (traque " + c.traque + "%)</option>"; }).join("")
        + "</select></label><div class='actions-strategie'>"
        + "<button type='button' class='filtre-btn action-assassin' data-i='" + i + "' data-action='traquer'" + (a.etat!=="prêt"||etat.fini?" disabled":"") + ">Traquer</button>"
        + "<button type='button' class='filtre-btn action-assassin' data-i='" + i + "' data-action='assassiner'" + (a.etat!=="prêt"||etat.fini?" disabled":"") + ">Assassiner</button>"
        + "<button type='button' class='filtre-btn envoyer-assassin' data-i='" + i + "'" + (a.etat!=="prêt"||etat.fini?" disabled":"") + ">Envoyer sur le lieu de la cible</button>"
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
    zone.querySelectorAll(".envoyer-assassin").forEach(function (b) {
      b.addEventListener("click", function () {
        const i = Number(b.dataset.i);
        const select = document.getElementById("cible-" + i);
        if (!select) return;
        const j = Number(select.value);
        etat.assassins[i].lieu = j % etat.epoque.lieux.length;
        etat.journal.push(etat.assassins[i].nom + " part pour " + etat.epoque.lieux[etat.assassins[i].lieu][0] + ", sur les traces de " + etat.cibles[j].nom + ".");
        afficher();
      });
    });
    zone.querySelectorAll(".envoyer-mission").forEach(function (b) {
      b.addEventListener("click", function () {
        const m = etat.missions.find(x => x.id === Number(b.dataset.id));
        const select = document.getElementById("mission-assassin-" + m.id);
        if (!m || !select || select.value === "") return;
        const a = etat.assassins[Number(select.value)];
        a.etat = "en mission"; a.mission = m; a.retour = etat.tour + m.duree;
        etat.missions = etat.missions.filter(x => x.id !== m.id);
        etat.journal.push(a.nom + " part pour " + m.ville[0] + " : " + m.type.toLowerCase() + ". Retour prévu au tour " + a.retour + ".");
        afficher();
      });
    });
    const rec = document.getElementById("recruter-assassin");
    if (rec) rec.addEventListener("click", recruterAssassin);
    const ts = document.getElementById("tour-suivant");
    if (ts) ts.addEventListener("click", tourSuivant);
    const rj = document.getElementById("rejouer-strategie");
    if (rj) rj.addEventListener("click", ecranChoix);
  }
  function gagnerXp(a, xp) {
    a.xp += xp;
    while (a.xp >= 100) {
      a.xp -= 100; a.niveau += 1;
      if (a.combat <= a.discretion && a.combat < 12) a.combat += 1;
      else if (a.discretion < 12) a.discretion += 1;
      etat.journal.push(a.nom + " monte au niveau " + a.niveau + " ! Combat " + a.combat + ", Discrétion " + a.discretion + ".");
    }
  }
  function recruterAssassin() {
    if (etat.or < 40) return;
    etat.or -= 40; etat.recrues += 1;
    const noms = ["Recrue de l'ombre","Novice du bureau","Apprenti de la lame","Veilleur de nuit","Messager de la Confrérie","Éclaireur des toits"];
    const recrue = { nom: noms[(etat.recrues-1) % noms.length] + " " + etat.recrues,
      combat: 4 + Math.floor(Math.random()*3), discretion: 4 + Math.floor(Math.random()*3),
      etat: "prêt", fatigue: 0, niveau: 1, xp: 0, lieu: 0 };
    etat.assassins.push(recrue);
    etat.journal.push(recrue.nom + " rejoint la Confrérie. Combat " + recrue.combat + ", Discrétion " + recrue.discretion + ". Envoie-le en mission pour le faire monter en niveau.");
    afficher();
  }
  function agir(i, action) {
    const a = etat.assassins[i];
    const select = document.getElementById("cible-" + i);
    const c = select ? etat.cibles[Number(select.value)] : null;
    const tirage = Math.random()*100;
    if (action === "recruter") {
      const gain = 12 + a.discretion*2;
      etat.or += gain;
      etat.journal.push(a.nom + " recrute des informateurs et rapporte " + gain + " pièces d'or."); gagnerXp(a, 18);
    } else if (c && action === "traquer") {
      if (tirage < chance(a,c,action)) {
        c.traque = Math.min(100, c.traque + 28 + a.discretion*2);
        etat.renseignement += 6;
        etat.journal.push(a.nom + " traque " + c.nom + " : ses habitudes sont connues à " + c.traque + "%."); gagnerXp(a, 30);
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
        etat.journal.push(a.nom + " élimine " + c.nom + ". Le complot s'effondre, la ville respire."); gagnerXp(a, 65);
      } else {
        a.etat = "blessé"; a.fatigue += 2; etat.notoriete += 12;
        etat.journal.push(a.nom + " échoue contre " + c.nom + " et revient blessé. Les Templiers cherchent la Confrérie."); gagnerXp(a, 12);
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
      if (a.mission && etat.tour >= a.retour) {
        const m = a.mission;
        const chanceMission = 45 + a.niveau*12 + a.combat*2 + a.discretion*2 - m.niveauRequis*16;
        if (Math.random()*100 < Math.max(10, Math.min(96, chanceMission))) {
          etat.or += m.recompense;
          etat.journal.push(a.nom + " réussit la mission à " + m.ville[0] + " et rapporte " + m.recompense + " pièces d'or.");
          gagnerXp(a, m.xp);
        } else {
          a.etat = "blessé"; etat.notoriete += 8;
          etat.journal.push(a.nom + " échoue à " + m.ville[0] + " et revient blessé. Le complot avance.");
        }
        a.mission = null;
        if (a.etat !== "blessé") a.etat = "prêt";
      } else if (a.mission) {
        etat.journal.push(a.nom + " est toujours en mission à " + a.mission.ville[0] + ", retour au tour " + a.retour + ".");
      } else if (a.etat === "blessé" && Math.random() < 0.6) { a.etat = "prêt"; etat.journal.push(a.nom + " est guéri et prêt."); }
      else if (a.etat !== "blessé") a.etat = "prêt";
      a.fatigue = Math.max(0, a.fatigue - 1);
    });
    etat.missions = etat.missions.filter(function (m) {
      if (etat.tour > m.expire) {
        etat.notoriete += 7;
        etat.cibles.forEach(c => { if (!c.eliminee) c.complot += 6; });
        etat.journal.push("Trop tard à " + m.ville[0] + " : le complot templier a réussi, la notoriété monte.");
        return false;
      }
      return true;
    });
    nouvelleAlerte();
    if (Math.random() < 0.55) nouvelleAlerte();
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
