/*
  Ce fichier gere les effets de tout le site : menu telephone, fleche retour en haut, couleurs vivantes et apparition douce au defilement.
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
// Effets globaux du site, comme sur la page d'accueil :
// couleurs vivantes (5 s stable, 2,5 s de passage progressif), révélation au
// scroll, menu téléphone, flèche de retour et bouton jeu aléatoire.
// (function () { ... })() = une fonction qui se lance toute seule, tout de suite, au chargement de chaque page :
// elle installe tous les effets partagés du site (couleurs, révélations, menu téléphone, flèche, hasard).
(function () {
  // const = boîte qui ne change pas. palette est un tableau [] des couleurs vives
  // dans lesquelles on pioche au hasard pour colorer cartes, titres et étiquettes.
  const palette = ["#c8102e", "#c79e4e", "#2f7d4f", "#0284c7", "#7c3aed", "#ea580c",
    "#0f766e", "#b91c1c", "#38bdf8", "#f472b6", "#65a30d", "#d97706", "#e11d48", "#22d3ee"];
  // function = bloc réutilisable. couleurHasard rend (return) une couleur tirée au hasard dans palette
  // (Math.random = nombre au hasard, Math.floor = arrondir en dessous pour obtenir un numéro de case).
  function couleurHasard() {
    return palette[Math.floor(Math.random() * palette.length)];
  }

  // Couleurs vivantes sur les cartes, fiches, titres et étiquettes.
  // Recolore en douceur les éléments visés par leur classe (.titre-factions, .tag-animus, .carte-perso,
  // .fiche-perso-carte, .citation-vivante) : querySelectorAll les retrouve tous, forEach répète pour chacun,
  // avec un petit décalage (setTimeout selon le numéro) pour que les couleurs changent en vague.
  function appliquerCouleurs() {
    document.querySelectorAll(".titre-factions, .tag-animus, .carte-perso, .fiche-perso-carte, .citation-vivante")
      .forEach(function (element, index) {
        setTimeout(function () {
          element.style.setProperty("--perso-couleur", couleurHasard());
          element.style.setProperty("--couleur-vivante", couleurHasard());
        }, index % 12 * 140);
      });
  }
  // if (!...matches) = si l'utilisateur n'a pas demandé moins d'animations : on colore tout de suite,
  // puis cycle se relance tout seul : 5 secondes de couleurs stables, nouveau tirage, 2,5 secondes de passage.
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    appliquerCouleurs();
    (function cycle() {
      setTimeout(function () {
        appliquerCouleurs();
        setTimeout(cycle, 2500);
      }, 5000);
    })();
  }

  // Révélation douce des blocs quand on descend.
  // observateur surveille l'arrivée des blocs à l'écran (IntersectionObserver) : forEach regarde chaque
  // bloc signalé, et if (entree.isIntersecting) = s'il devient visible, on lui ajoute la classe CSS
  // visible (classList.add) pour l'apparition douce, puis on cesse de le surveiller (une seule fois).
  const observateur = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (entree) {
      if (entree.isIntersecting) {
        entree.target.classList.add("visible");
        observateur.unobserve(entree.target);
      }
    });
  }, { threshold: 0.08 });
  // Prépare un élément à la révélation : si (!) il n'a pas déjà la classe a-reveler, on la lui ajoute
  // (classList.add / contains = contient déjà ?) et on demande à l'observateur de le surveiller.
  function surveillerRevelation(element) {
    if (!element.classList.contains("a-reveler")) {
      element.classList.add("a-reveler");
      observateur.observe(element);
    }
  }
  // Au chargement, on prépare tous les blocs déjà présents dans la page (.reveler, .carte-perso,
  // .bloc-faction, .ville-presentee, .frise-carte) : forEach applique surveillerRevelation à chacun.
  document.querySelectorAll(".reveler, .carte-perso, .bloc-faction, .ville-presentee, .frise-carte")
    .forEach(surveillerRevelation);

  // Les grilles catalogue sont recréées à chaque filtre : on les suit.
  // Les grilles #grille-persos et #grille-cat sont redessinées à chaque filtre/recherche :
  // MutationObserver surveille leurs changements pour recolorer et préparer les nouvelles cartes .carte-perso.
  // if (!grille) return; = si la grille n'existe pas sur cette page, on ne fait rien pour elle.
  ["grille-persos", "grille-cat"].forEach(function (id) {
    const grille = document.getElementById(id);
    if (!grille) return;
    new MutationObserver(function () {
      grille.querySelectorAll(".carte-perso").forEach(function (carte) {
        carte.style.setProperty("--perso-couleur", couleurHasard());
        surveillerRevelation(carte);
      });
    }).observe(grille, { childList: true });
  });

  // Menu téléphone : bouton trois barres qui devient une croix.
  // Menu téléphone : on retrouve la barre du haut .topbar et le menu normal .nav-links par leur classe
  // (querySelector = premier élément avec cette classe). Le if vérifie avec && (et) que les deux existent
  // et qu'il n'y a pas déjà un bouton menu (! = contraire), pour ne jamais le créer deux fois.
  const barreHaut = document.querySelector(".topbar");
  const menu = document.querySelector(".nav-links");
  if (barreHaut && menu && !document.querySelector(".bouton-menu")) {
    // Crée le bouton trois barres .bouton-menu (createElement, innerHTML = ses trois traits)
    // et l'ajoute dans la barre du haut .topbar (appendChild).
    const boutonMenu = document.createElement("button");
    boutonMenu.type = "button";
    boutonMenu.className = "bouton-menu";
    boutonMenu.setAttribute("aria-label", "Ouvrir le menu");
    boutonMenu.innerHTML = "<span></span><span></span><span></span>";
    barreHaut.appendChild(boutonMenu);
    // Crée le panneau .panneau-menu-tel en copiant les liens du menu normal (innerHTML = menu.innerHTML),
    // le cache au départ (display: "none") et le place juste après la barre du haut (after).
    const panneau = document.createElement("nav");
    panneau.className = "panneau-menu-tel";
    panneau.innerHTML = menu.innerHTML;
    panneau.style.display = "none";
    barreHaut.after(panneau);
    // addEventListener("click", ...) écoute le clic sur le bouton menu : !== veut dire « différent de »,
    // donc ouvert = le panneau n'est pas affiché en flex ; le ? : choisit flex (montrer) ou none (cacher),
    // classList.toggle("croix", ouvert) transforme les trois barres en croix quand le menu est ouvert.
    boutonMenu.addEventListener("click", function () {
      const ouvert = panneau.style.display !== "flex";
      panneau.style.display = ouvert ? "flex" : "none";
      boutonMenu.classList.toggle("croix", ouvert);
      boutonMenu.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
    });
  }

  // Flèche rouge de retour en haut, visible après un bon défilement.
  // Crée la flèche de retour en haut .fleche-retour : textContent = son texte simple « ↑ »,
  // puis on l'ajoute à la page (appendChild dans body). Elle est cachée au départ par le CSS.
  const fleche = document.createElement("button");
  fleche.type = "button";
  fleche.className = "fleche-retour";
  fleche.textContent = "↑";
  fleche.setAttribute("aria-label", "Revenir en haut");
  document.body.appendChild(fleche);
  // Clic sur la flèche : window.scrollTo remonte tout en haut de la page en douceur (behavior: "smooth").
  fleche.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  // Écoute le défilement de la fenêtre ("scroll") : classList.toggle("visible", ...) montre la flèche
  // seulement quand on a descendu de plus de 700 pixels (window.scrollY > 700).
  window.addEventListener("scroll", function () {
    fleche.classList.toggle("visible", window.scrollY > 700);
  }, { passive: true });

  // Bouton jeu aléatoire sur l'accueil, une seule fois.
  // Bouton jeu aléatoire, seulement sur l'accueil : on retrouve la grille #grille-14-jeux et les filtres
  // #filtres-epoques par leur id ; le if exige les deux (&&), la liste des jeux histoires
  // (typeof ... !== "undefined" = elle existe) et pas de bouton hasard déjà présent (!).
  const grilleJeux = document.getElementById("grille-14-jeux");
  const filtres = document.getElementById("filtres-epoques");
  if (grilleJeux && filtres && typeof histoires !== "undefined"
      && !filtres.querySelector(".bouton-hasard")) {
    // Crée le bouton « 🎲 Jeu au hasard » (createElement, textContent = son libellé)
    // et l'ajoute dans la zone des filtres #filtres-epoques (appendChild).
    const boutonAleatoire = document.createElement("button");
    boutonAleatoire.type = "button";
    boutonAleatoire.className = "filtre-btn bouton-hasard";
    boutonAleatoire.textContent = "🎲 Jeu au hasard";
    filtres.appendChild(boutonAleatoire);
    // Clic sur ce bouton : on tire un jeu au hasard dans histoires et on envoie le visiteur
    // sur sa page jeu.html?id=... (window.location.href = changer d'adresse).
    boutonAleatoire.addEventListener("click", function () {
      const jeu = histoires[Math.floor(Math.random() * histoires.length)];
      window.location.href = "jeu.html?id=" + jeu.id;
    });
  }
})();
