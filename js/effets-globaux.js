// Effets globaux du site, comme sur la page d'accueil :
// couleurs vivantes (5 s stable, 2,5 s de passage progressif) et révélation au scroll.
(function () {
  const palette = ["#c8102e", "#c79e4e", "#2f7d4f", "#0284c7", "#7c3aed", "#ea580c",
    "#0f766e", "#b91c1c", "#38bdf8", "#f472b6", "#65a30d", "#d97706", "#e11d48", "#22d3ee"];
  function couleurHasard() {
    return palette[Math.floor(Math.random() * palette.length)];
  }
  // Éléments qui vivent en couleur sur toutes les pages.
  const cibles = document.querySelectorAll(
    ".titre-factions, .tag-animus, .carte-perso, .fiche-perso-carte, .citation-vivante"
  );
  function appliquerCouleurs() {
    cibles.forEach(function (element, index) {
      setTimeout(function () {
        element.style.setProperty("--perso-couleur", couleurHasard());
        element.style.setProperty("--couleur-vivante", couleurHasard());
      }, index % 12 * 140);
    });
  }
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && cibles.length) {
    appliquerCouleurs();
    (function cycle() {
      setTimeout(function () {
        appliquerCouleurs();
        setTimeout(cycle, 2500);
      }, 5000);
    
  // Les cartes personnages sont recréées à chaque filtre : on les suit.
  const grillePersos = document.getElementById("grille-persos");
  if (grillePersos) {
    new MutationObserver(function () {
      grillePersos.querySelectorAll(".carte-perso").forEach(function (carte) {
        carte.style.setProperty("--perso-couleur", couleurHasard());
        if (!carte.classList.contains("a-reveler")) {
          carte.classList.add("a-reveler");
          observateur.observe(carte);
        }
      });
    }).observe(grillePersos, { childList: true });
  }
})();
  }
  // Révélation douce des blocs quand on descend.
  const observateur = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (entree) {
      if (entree.isIntersecting) {
        entree.target.classList.add("visible");
        observateur.unobserve(entree.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll(".reveler, .carte-perso, .bloc-faction, .ville-presentee, .frise-carte")
    .forEach(function (element) {
      element.classList.add("a-reveler");
      observateur.observe(element);
    });

  // Les cartes personnages sont recréées à chaque filtre : on les suit.
  const grillePersos = document.getElementById("grille-persos");
  if (grillePersos) {
    new MutationObserver(function () {
      grillePersos.querySelectorAll(".carte-perso").forEach(function (carte) {
        carte.style.setProperty("--perso-couleur", couleurHasard());
        if (!carte.classList.contains("a-reveler")) {
          carte.classList.add("a-reveler");
          observateur.observe(carte);
        }
      });
    }).observe(grillePersos, { childList: true });
  }
})();
