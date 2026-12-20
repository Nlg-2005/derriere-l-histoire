// Effets globaux du site, comme sur la page d'accueil :
// couleurs vivantes (5 s stable, 2,5 s de passage progressif), révélation au
// scroll, menu téléphone, flèche de retour et bouton jeu aléatoire.
(function () {
  const palette = ["#c8102e", "#c79e4e", "#2f7d4f", "#0284c7", "#7c3aed", "#ea580c",
    "#0f766e", "#b91c1c", "#38bdf8", "#f472b6", "#65a30d", "#d97706", "#e11d48", "#22d3ee"];
  function couleurHasard() {
    return palette[Math.floor(Math.random() * palette.length)];
  }

  // Couleurs vivantes sur les cartes, fiches, titres et étiquettes.
  function appliquerCouleurs() {
    document.querySelectorAll(".titre-factions, .tag-animus, .carte-perso, .fiche-perso-carte, .citation-vivante")
      .forEach(function (element, index) {
        setTimeout(function () {
          element.style.setProperty("--perso-couleur", couleurHasard());
          element.style.setProperty("--couleur-vivante", couleurHasard());
        }, index % 12 * 140);
      });
  }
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
  const observateur = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (entree) {
      if (entree.isIntersecting) {
        entree.target.classList.add("visible");
        observateur.unobserve(entree.target);
      }
    });
  }, { threshold: 0.08 });
  function surveillerRevelation(element) {
    if (!element.classList.contains("a-reveler")) {
      element.classList.add("a-reveler");
      observateur.observe(element);
    }
  }
  document.querySelectorAll(".reveler, .carte-perso, .bloc-faction, .ville-presentee, .frise-carte")
    .forEach(surveillerRevelation);

  // Les grilles catalogue sont recréées à chaque filtre : on les suit.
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
  const barreHaut = document.querySelector(".topbar");
  const menu = document.querySelector(".nav-links");
  if (barreHaut && menu && !document.querySelector(".bouton-menu")) {
    const boutonMenu = document.createElement("button");
    boutonMenu.type = "button";
    boutonMenu.className = "bouton-menu";
    boutonMenu.setAttribute("aria-label", "Ouvrir le menu");
    boutonMenu.innerHTML = "<span></span><span></span><span></span>";
    barreHaut.appendChild(boutonMenu);
    const panneau = document.createElement("nav");
    panneau.className = "panneau-menu-tel";
    panneau.innerHTML = menu.innerHTML;
    panneau.style.display = "none";
    barreHaut.after(panneau);
    boutonMenu.addEventListener("click", function () {
      const ouvert = panneau.style.display !== "flex";
      panneau.style.display = ouvert ? "flex" : "none";
      boutonMenu.classList.toggle("croix", ouvert);
      boutonMenu.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
    });
  }

  // Flèche rouge de retour en haut, visible après un bon défilement.
  const fleche = document.createElement("button");
  fleche.type = "button";
  fleche.className = "fleche-retour";
  fleche.textContent = "↑";
  fleche.setAttribute("aria-label", "Revenir en haut");
  document.body.appendChild(fleche);
  fleche.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  window.addEventListener("scroll", function () {
    fleche.classList.toggle("visible", window.scrollY > 700);
  }, { passive: true });

  // Bouton jeu aléatoire sur l'accueil, une seule fois.
  const grilleJeux = document.getElementById("grille-14-jeux");
  const filtres = document.getElementById("filtres-epoques");
  if (grilleJeux && filtres && typeof histoires !== "undefined"
      && !filtres.querySelector(".bouton-hasard")) {
    const boutonAleatoire = document.createElement("button");
    boutonAleatoire.type = "button";
    boutonAleatoire.className = "filtre-btn bouton-hasard";
    boutonAleatoire.textContent = "🎲 Jeu au hasard";
    filtres.appendChild(boutonAleatoire);
    boutonAleatoire.addEventListener("click", function () {
      const jeu = histoires[Math.floor(Math.random() * histoires.length)];
      window.location.href = "jeu.html?id=" + jeu.id;
    });
  }
})();
