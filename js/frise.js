/*
  Ce fichier contient les 146 evenements, les filtres par epoque, la recherche et les images qui changent toutes les 20 secondes.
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
// ============================================================
// COMMENT LIRE CE FICHIER (en complement du guide ci-dessus)
// Il sert a html/frise.html, charge dans cet ordre dans le HTML :
//   1) js/images-frise-data.js (les illustrations), 2) CE fichier,
//   3) js/effets-globaux.js.
// Le fichier a deux parties : d'abord les DONNEES (jeux, eres, 146 evenements),
// ensuite la LOGIQUE qui affiche (recherche, filtres par ere, defilement, images).
// La frontiere est marquee plus bas par un gros commentaire.
// [ ] = un tableau (une liste). { } = un objet (une fiche avec des champs nommes).
// ============================================================
// Frise chronologique vivante : tous les événements de la saga, des Isu a aujourd'hui.
// JEUX_FRISE : dictionnaire id de jeu -> { titre, couleur }.
// Il sert a colorer chaque evenement selon son jeu et a ecrire le lien vers sa fiche.
const JEUX_FRISE = {
 "ac1": {
  "titre": "Assassin's Creed (2007)",
  "couleur": "#38bdf8"
 },
 "ac2": {
  "titre": "Assassin's Creed II (2009)",
  "couleur": "#e5a93c"
 },
 "brotherhood": {
  "titre": "Assassin's Creed: Brotherhood (2010)",
  "couleur": "#e11d48"
 },
 "revelations": {
  "titre": "Assassin's Creed: Revelations (2011)",
  "couleur": "#f97316"
 },
 "ac3": {
  "titre": "Assassin's Creed III (2012)",
  "couleur": "#3b82f6"
 },
 "liberation": {
  "titre": "Assassin's Creed III: Liberation (2012)",
  "couleur": "#2f7d4f"
 },
 "black-flag": {
  "titre": "Assassin's Creed IV: Black Flag (2013)",
  "couleur": "#14b8a6"
 },
 "freedom-cry": {
  "titre": "Assassin's Creed IV: Black Flag — Freedom Cry (2013)",
  "couleur": "#0f766e"
 },
 "rogue": {
  "titre": "Assassin's Creed Rogue (2014)",
  "couleur": "#ef4444"
 },
 "unity": {
  "titre": "Assassin's Creed Unity (2014)",
  "couleur": "#38bdf8"
 },
 "syndicate": {
  "titre": "Assassin's Creed Syndicate (2015)",
  "couleur": "#10b981"
 },
 "chronicles-china": {
  "titre": "Assassin's Creed Chronicles: China (2015)",
  "couleur": "#b91c1c"
 },
 "chronicles-india": {
  "titre": "Assassin's Creed Chronicles: India (2016)",
  "couleur": "#ea580c"
 },
 "chronicles-russia": {
  "titre": "Assassin's Creed Chronicles: Russia (2016)",
  "couleur": "#dc2626"
 },
 "origins": {
  "titre": "Assassin's Creed Origins (2017)",
  "couleur": "#f59e0b"
 },
 "odyssey": {
  "titre": "Assassin's Creed Odyssey (2018)",
  "couleur": "#0ea5e9"
 },
 "valhalla": {
  "titre": "Assassin's Creed Valhalla (2020)",
  "couleur": "#34d399"
 },
 "mirage": {
  "titre": "Assassin's Creed Mirage (2023)",
  "couleur": "#fbbf24"
 },
 "shadows": {
  "titre": "Assassin's Creed Shadows (2025)",
  "couleur": "#e11d48"
 }
};
// ERES : les 7 grandes eres (origines, antiquite, moyen-age...) avec leur nom
// affiche et leur couleur. La cle ("pirates") est l'id technique sans accents.
const ERES = {
    "origines": { nom: "Origines Isu", couleur: "#e2e8f0" },
    "antiquite": { nom: "Antiquité", couleur: "#d97706" },
    "moyen-age": { nom: "Moyen Âge", couleur: "#38bdf8" },
    "renaissance": { nom: "Renaissance", couleur: "#c79e4e" },
    "pirates": { nom: "Ère des pirates", couleur: "#0284c7" },
    "revolutions": { nom: "Révolutions", couleur: "#e11d48" },
    "moderne": { nom: "Ère moderne", couleur: "#94a3b8" }
};
// EVENEMENTS : la liste des 146 evenements de la frise, deja ranges du plus ancien
// au plus recent. Une fiche d'evenement ressemble a ceci :
//   id = identifiant technique sans accents. titre = titre affiche sur la carte.
//   annee = l'annee affichee en texte (ex. "avant 75 000 av. J.-C.").
//   tri = le nombre qui sert a ranger (negatif = avant J.-C.) ; les decimales
//         (ex. 2026.2) permettent de placer plusieurs evenements la meme annee.
//   ere = l'id de l'ere (voir ERES ci-dessus), pour le filtre et la couleur.
//   jeu = l'id du jeu concerne, ou null (rien) pour les evenements du present/Isu.
//   lieu = ou ca se passe. texte = le paragraphe raconte sur la carte.
// Pas besoin d'un commentaire par evenement : ils ont tous la meme forme.
const EVENEMENTS = [
 {
  "annee": "avant 75 000 av. J.-C.",
  "ere": "origines",
  "id": "regne-isu-creation-humanite",
  "jeu": null,
  "lieu": "Terre, cités des Isu",
  "texte": "Bien avant les premières civilisations humaines, une espèce avancée règne sur la Terre : les Isu, que les générations suivantes prendront pour des dieux. Pour servir leurs cités et leurs travaux, ils façonnent une nouvelle espèce à leur image, l'humanité. Mais leurs créatures ne sont pas de simples outils : elles pensent, ressentent et, un jour, commenceront à se demander pourquoi elles obéissent.",
  "titre": "Les Isu créent l'humanité",
  "tri": -82000
 },
 {
  "annee": "avant 75 000 av. J.-C.",
  "ere": "origines",
  "id": "pommes-controle-humains",
  "jeu": null,
  "lieu": "Terre, cités des Isu",
  "texte": "Pour garder leurs serviteurs dociles, les Isu conçoivent des artefacts capables d'influencer l'esprit humain, parmi lesquels les Pommes d'Éden. Ces objets exploitent une sensibilité particulière de l'humanité, héritée de sa création, et transforment la volonté en obéissance. Pourtant, tous les humains n'y réagissent pas de la même façon : chez certains, un héritage génétique plus proche des Isu laisse naître la résistance.",
  "titre": "Des Pommes pour tenir les esprits",
  "tri": -80000
 },
 {
  "annee": "vers 75 000 av. J.-C.",
  "ere": "origines",
  "id": "adam-eve-vol-pomme",
  "jeu": null,
  "lieu": "Éden, cité des Isu",
  "texte": "Deux humains, Adam et Ève, accomplissent l'impensable : ils dérobent une Pomme d'Éden et s'enfuient de la cité qui les retenait. Leur geste n'est pas un simple vol, mais le premier acte de rébellion contre les créateurs. En découvrant qu'ils peuvent désobéir, les humains entrevoient une liberté nouvelle, et l'ordre ancien commence à se fissurer de toutes parts, irrémédiablement et pour toujours.",
  "titre": "Adam et Ève volent une Pomme",
  "tri": -75800
 },
 {
  "annee": "vers 75 000 av. J.-C.",
  "ere": "origines",
  "id": "guerre-isu-humains",
  "jeu": null,
  "lieu": "Terre, cités des Isu",
  "texte": "La rébellion d'Adam et Ève embrase le monde : les humains se soulèvent contre les Isu, et une guerre terrible oppose les créateurs à leurs créatures. Les Isu possèdent une technologie écrasante, mais ils sont peu nombreux face à une humanité innombrable et déterminée. Le conflit s'enlise, affaiblissant les deux camps, alors qu'une menace bien plus grande approche depuis le Soleil.",
  "titre": "La guerre des créatures contre leurs créateurs",
  "tri": -75600
 },
 {
  "annee": "vers 75 000 av. J.-C.",
  "ere": "origines",
  "id": "catastrophe-solaire",
  "jeu": null,
  "lieu": "Terre entière",
  "texte": "Une éruption solaire d'une violence inimaginable frappe la Terre et met fin brutalement à la guerre. Les cités des Isu sont détruites, leur civilisation s'effondre et la quasi-totalité des deux espèces disparaît. Ceux qui survivent errent dans un monde en ruines, où le savoir des anciens maîtres devient peu à peu légende, puis mythe, puis souvenir confus de dieux disparus.",
  "titre": "Le Soleil ravage la Terre",
  "tri": -75000
 },
 {
  "annee": "après 75 000 av. J.-C.",
  "ere": "origines",
  "id": "temples-survie-isu",
  "jeu": null,
  "lieu": "Temples cachés sous la Terre",
  "texte": "Avant et après la catastrophe, quelques Isu cherchent un moyen de survivre à l'extinction de leur espèce. Jupiter, Minerve et Junon, parmi les plus déterminés, travaillent dans des temples souterrains à des solutions extrêmes. Leurs recherches mêlent technologie, calculs et désespoir : il ne s'agit plus de régner sur le monde, mais d'empêcher leur peuple de disparaître à jamais, sans laisser de trace derrière lui.",
  "titre": "Les temples, derniers refuges des Isu",
  "tri": -74900
 },
 {
  "annee": "après 75 000 av. J.-C.",
  "ere": "origines",
  "id": "consciences-numeriques-isu",
  "jeu": null,
  "lieu": "Le Grand Temple",
  "texte": "Faute de pouvoir sauver leurs corps, certains Isu transfèrent leur conscience dans les systèmes de leurs temples, espérant traverser les millénaires sous forme numérique. Junon, jugée dangereuse par les siens, y est enfermée plutôt que libérée, tant sa haine des humains inquiète Jupiter et Minerve. Ces esprits endormis attendront des dizaines de milliers d'années avant de parler de nouveau aux vivants.",
  "titre": "Des esprits conservés dans les machines",
  "tri": -74800
 },
 {
  "annee": "après 75 000 av. J.-C.",
  "ere": "origines",
  "id": "projet-renaissance-humaine",
  "jeu": null,
  "lieu": "Terre entière",
  "texte": "Les Isu survivants comprennent que l'avenir de la Terre appartiendra aux humains, bien plus nombreux et résistants. Ils préparent alors la renaissance de l'humanité, tout en laissant derrière eux des temples, des artefacts et des messages destinés à un lointain futur. Leur but est double : aider les humains à reconstruire, et les avertir qu'une nouvelle catastrophe solaire pourrait un jour revenir.",
  "titre": "Le projet de renaissance humaine",
  "tri": -74000
 },
 {
  "annee": "vers 10 000 av. J.-C.",
  "ere": "origines",
  "id": "humains-mythes-dieux",
  "jeu": null,
  "lieu": "Premières civilisations",
  "texte": "Les millénaires passent, les humains repeuplent la Terre et fondent leurs premières civilisations, sans presque rien savoir de leurs créateurs. Les fragments de mémoire des Isu se transforment en récits de dieux, de héros et d'objets merveilleux aux pouvoirs surnaturels. Sous les temples et les tombes, pourtant, les artefacts des anciens maîtres attendent toujours, prêts à réveiller les ambitions de ceux qui les retrouveront.",
  "titre": "Les dieux naissent dans les mythes",
  "tri": -10000
 },
 {
  "annee": "vers 5 000 av. J.-C.",
  "ere": "origines",
  "id": "fragments-eden-disperses",
  "jeu": null,
  "lieu": "Bassin méditerranéen et au-delà",
  "texte": "Pommes, bâtons, lances et autres Fragments d'Éden circulent désormais entre les mains des humains, souvent sans que leurs détenteurs comprennent leur véritable origine. Certains inspirent des cultes, d'autres attirent les conquérants et les sociétés secrètes en quête de pouvoir. Dès l'Antiquité, une question traverse l'histoire en silence : qui doit posséder ces objets capables de plier les esprits et les royaumes ?",
  "titre": "Les Fragments d'Éden se dispersent",
  "tri": -5000
 },
 {
  "annee": "vers 446 av. J.-C.",
  "ere": "antiquite",
  "id": "chute-taygete-kassandra",
  "jeu": "odyssey",
  "lieu": "Mont Taygète, Grèce",
  "texte": "À Sparte, la petite Kassandra, descendante du roi Léonidas, voit sa famille se briser une nuit terrible sur le mont Taygète. Son frère nouveau-né, Alexios, est précipité dans le vide sur ordre des éphores, et Kassandra, qui a tenté de le sauver, est jetée à son tour par son père Nikolaos. Tous la croient morte, mais l'enfant survit et grandira loin des siens, en exil.",
  "titre": "La chute du mont Taygète",
  "tri": -446
 },
 {
  "annee": "431 av. J.-C.",
  "ere": "antiquite",
  "id": "kassandra-mercenaire-cephalonie",
  "jeu": "odyssey",
  "lieu": "Céphalonie, Grèce",
  "texte": "Devenue adulte, Kassandra vit comme misthios, mercenaire à louer, sur l'île de Céphalonie, avec pour seul trésor la lance brisée de Léonidas. Un contrat mystérieux la charge de tuer un général spartiate, le Loup, qui n'est autre que son propre père. Ce premier pas hors de son île la lance sur les routes d'une Grèce déchirée, à la recherche de sa famille perdue.",
  "titre": "Une misthios sur Céphalonie",
  "tri": -431.2
 },
 {
  "annee": "431 av. J.-C.",
  "ere": "antiquite",
  "id": "guerre-peloponnese",
  "jeu": "odyssey",
  "lieu": "Grèce entière",
  "texte": "Athènes et Sparte, les deux grandes puissances grecques, entrent dans une guerre longue et dévastatrice qui entraînera cités, îles et royaumes voisins. Kassandra traverse les champs de bataille des deux camps, tantôt alliée des uns, tantôt des autres, au gré de ses contrats et de ses choix. Derrière les armées, une force plus discrète tire déjà les ficelles du conflit pour son propre profit.",
  "titre": "La guerre du Péloponnèse éclate",
  "tri": -431.1
 },
 {
  "annee": "vers 430 av. J.-C.",
  "ere": "antiquite",
  "id": "culte-de-kosmos",
  "jeu": "odyssey",
  "lieu": "Delphes, Grèce",
  "texte": "En suivant les traces de ceux qui ont brisé sa famille, Kassandra découvre l'existence du Culte de Kosmos, une société secrète infiltrée dans toutes les sphères du pouvoir grec. Ses membres masqués manipulent la guerre, les oracles et les dirigeants pour étendre leur emprise. Pour Kassandra, le combat devient personnel : démanteler le Culte, membre après membre, est le seul moyen de protéger les siens.",
  "titre": "Le Culte de Kosmos se révèle",
  "tri": -430.2
 },
 {
  "annee": "430 av. J.-C.",
  "ere": "antiquite",
  "id": "peste-athenes-pericles",
  "jeu": "odyssey",
  "lieu": "Athènes, Grèce",
  "texte": "Alors que la guerre fait rage, une terrible épidémie s'abat sur Athènes, entassée derrière ses murs avec les réfugiés de l'Attique. Kassandra y croise Périclès, le grand stratège athénien, dont l'autorité s'effrite face à la maladie et aux manœuvres du Culte. La cité des philosophes et des artistes montre son visage le plus fragile, et nul, pas même les puissants, n'échappe au chaos.",
  "titre": "Athènes frappée par la peste",
  "tri": -430.1
 },
 {
  "annee": "vers 429 av. J.-C.",
  "ere": "antiquite",
  "id": "deimos-frere-perdu",
  "jeu": "odyssey",
  "lieu": "Grèce",
  "texte": "Le champion du Culte de Kosmos, Deimos, se révèle être Alexios, le frère que Kassandra croyait mort au Taygète. Recueilli et brisé par le Culte dès l'enfance, il a été façonné en arme vivante, convaincu que sa famille l'avait abandonné. Kassandra refuse de le considérer comme un monstre : derrière la cruauté de Deimos, elle cherche encore le frère qu'elle n'a jamais pu connaître.",
  "titre": "Deimos, le frère devenu arme",
  "tri": -429
 },
 {
  "annee": "vers 428 av. J.-C.",
  "ere": "antiquite",
  "id": "myrrine-retrouvee",
  "jeu": "odyssey",
  "lieu": "Naxos, Grèce",
  "texte": "Après des années de recherches, Kassandra retrouve enfin sa mère Myrrine, devenue dirigeante de l'île de Naxos sous un autre nom. Les retrouvailles sont émouvantes mais douloureuses : chacune a survécu à sa manière à la nuit du Taygète. Ensemble, mère et fille décident de rassembler leur famille dispersée et d'affronter le Culte qui les a séparées, coûte que coûte.",
  "titre": "Myrrine retrouvée",
  "tri": -428
 },
 {
  "annee": "vers 426 av. J.-C.",
  "ere": "antiquite",
  "id": "atlantis-baton-hermes",
  "jeu": "odyssey",
  "lieu": "Atlantis, sous la mer Égée",
  "texte": "Guidée par Pythagore, son véritable père, Kassandra découvre Atlantis, une cité des Isu engloutie où reposent d'immenses savoirs anciens. Pour en sceller les secrets et les protéger des mains avides, elle reçoit le bâton d'Hermès Trismégiste, un artefact qui prolonge la vie de son porteur. Ce don est aussi un fardeau : veiller sur l'héritage des Isu, loin des ambitions humaines.",
  "titre": "Atlantis et le bâton d'Hermès",
  "tri": -426
 },
 {
  "annee": "422 av. J.-C.",
  "ere": "antiquite",
  "id": "famille-reunie-kassandra",
  "jeu": "odyssey",
  "lieu": "Sparte, Grèce",
  "texte": "Au terme de sa lutte contre le Culte de Kosmos, Kassandra parvient à arracher Alexios à l'emprise de ceux qui l'avaient brisé, et choisit de l'épargner plutôt que de le tuer. La famille dispersée par la chute du Taygète se retrouve enfin autour d'une même table, après des années de guerre et de deuil. Rien n'effacera le passé, mais les survivants peuvent enfin regarder vers l'avenir ensemble.",
  "titre": "La famille réunie",
  "tri": -422.2
 },
 {
  "annee": "après 422 av. J.-C.",
  "ere": "antiquite",
  "id": "kassandra-gardienne-baton",
  "jeu": "odyssey",
  "lieu": "Grèce, puis le monde",
  "texte": "La guerre du Péloponnèse se poursuit sans elle, mais Kassandra a une autre mission : garder le bâton d'Hermès et les secrets d'Atlantis, hors de portée des puissants. Grâce à l'artefact, sa vie s'étire bien au-delà de celle des mortels ordinaires, témoin silencieux des siècles qui passent. Elle attendra le moment de transmettre ce fardeau à celle qui, un jour, saura en faire bon usage.",
  "titre": "Kassandra, gardienne du bâton",
  "tri": -422.1
 },
 {
  "annee": "49 av. J.-C.",
  "ere": "antiquite",
  "id": "mort-khemu-siwa",
  "jeu": "origins",
  "lieu": "Siwa, Égypte",
  "texte": "À Siwa, oasis sacrée de l'Égypte ptolémaïque, le medjay Bayek est contraint par des hommes masqués d'ouvrir un ancien temple des Isu. Dans la lutte qui s'ensuit, son jeune fils Khemu est tué, et Bayek, brisé, quitte son foyer en jurant de venger l'enfant. Sa femme Aya partage ce deuil et cette colère : leur quête de vengeance va changer leur destin et celui de l'Égypte.",
  "titre": "La mort de Khemu à Siwa",
  "tri": -49.1
 },
 {
  "annee": "48 av. J.-C.",
  "ere": "antiquite",
  "id": "vengeance-ordre-anciens",
  "jeu": "origins",
  "lieu": "Égypte",
  "texte": "Bayek parcourt l'Égypte pour retrouver un à un les hommes masqués responsables de la mort de Khemu, membres d'une organisation secrète : l'Ordre des Anciens. Derrière leurs masques d'animaux, ces puissants tirent les ficelles du royaume et cherchent les artefacts des Isu. Chaque assassinat rapproche Bayek de la vérité, mais révèle aussi un complot bien plus vaste qu'une simple vengeance personnelle.",
  "titre": "La traque de l'Ordre des Anciens",
  "tri": -48.2
 },
 {
  "annee": "48 av. J.-C.",
  "ere": "antiquite",
  "id": "aya-alexandrie-cleopatre",
  "jeu": "origins",
  "lieu": "Alexandrie, Égypte",
  "texte": "Pendant que Bayek traque l'Ordre à travers le pays, Aya agit à Alexandrie, la capitale, où elle sert la cause de Cléopâtre, reine déchue en lutte contre son frère Ptolémée. Espionne, messagère et combattante, Aya comprend vite que l'Ordre des Anciens manipule aussi la cour. Le couple mène le même combat sur deux fronts, entre les rues d'Alexandrie et les déserts de Haute-Égypte.",
  "titre": "Aya, l'ombre d'Alexandrie",
  "tri": -48.1
 },
 {
  "annee": "47 av. J.-C.",
  "ere": "antiquite",
  "id": "cleopatre-cesar-alliance",
  "jeu": "origins",
  "lieu": "Alexandrie, Égypte",
  "texte": "Jules César, maître de Rome, arrive en Égypte et Cléopâtre saisit l'occasion de reconquérir son trône avec l'appui des légions romaines. Bayek et Aya soutiennent cette alliance, espérant qu'une reine reconnaissante les aidera à détruire l'Ordre des Anciens. Mais les puissants ont leurs propres calculs, et les deux Égyptiens découvriront bientôt que la gratitude des rois et des généraux a ses limites.",
  "titre": "Cléopâtre s'allie à César",
  "tri": -47.2
 },
 {
  "annee": "47 av. J.-C.",
  "ere": "antiquite",
  "id": "ordre-anciens-artefacts",
  "jeu": "origins",
  "lieu": "Égypte",
  "texte": "Au fil de sa traque, Bayek comprend ce que cherche réellement l'Ordre des Anciens : les artefacts des Isu, dont une Pomme d'Éden capable de soumettre les esprits. Ces objets, enfouis sous les temples et les pyramides, promettent à leurs détenteurs un pouvoir sans limite sur les foules. Pour Bayek et Aya, il ne s'agit plus seulement de venger Khemu, mais d'empêcher un nouvel esclavage de l'humanité.",
  "titre": "L'Ordre convoite les artefacts",
  "tri": -47.1
 },
 {
  "annee": "vers 46 av. J.-C.",
  "ere": "antiquite",
  "id": "trahison-cleopatre",
  "jeu": "origins",
  "lieu": "Alexandrie, Égypte",
  "texte": "Cléopâtre, une fois son trône assuré, se détourne de Bayek et Aya et s'accommode des hommes de l'Ordre qui servent ses intérêts. César, de son côté, regarde l'Égypte comme une pièce de son propre jeu de pouvoir romain. Cette double trahison brise les illusions du couple : ni les reines ni les généraux ne protégeront le peuple, il faudra créer autre chose, dans l'ombre.",
  "titre": "La trahison des puissants",
  "tri": -46.2
 },
 {
  "annee": "vers 46 av. J.-C.",
  "ere": "antiquite",
  "id": "fondation-des-caches",
  "jeu": "origins",
  "lieu": "Égypte",
  "texte": "Bayek et Aya fondent alors une confrérie secrète, les Cachés, Ceux qu'on ne voit pas, vouée à combattre l'Ordre des Anciens et à protéger les innocents sans chercher la gloire. Ses membres agiront depuis l'ombre, là où les armées et les cours ne peuvent ou ne veulent pas aller. Sans le savoir encore, ils viennent de poser la première pierre de ce qui deviendra, des siècles plus tard, la Confrérie des Assassins.",
  "titre": "La naissance des Cachés",
  "tri": -46.1
 },
 {
  "annee": "vers 45 av. J.-C.",
  "ere": "antiquite",
  "id": "separation-bayek-aya",
  "jeu": "origins",
  "lieu": "Égypte et Rome",
  "texte": "La vengeance accomplie et la confrérie fondée, Bayek et Aya comprennent que leur amour ne survivra pas à tout ce qu'ils ont traversé. Ils se séparent sans haine, chacun prenant en charge un front du combat : Bayek restera en Égypte pour y faire grandir les Cachés, tandis qu'Aya partira pour Rome, au cœur même du pouvoir de l'Ordre. Leur mission commune survit à leur couple.",
  "titre": "Bayek et Aya se séparent",
  "tri": -45
 },
 {
  "annee": "44 av. J.-C.",
  "ere": "antiquite",
  "id": "assassinat-cesar",
  "jeu": "origins",
  "lieu": "Rome, Italie",
  "texte": "Le 15 mars 44 avant notre ère, Jules César est poignardé en plein Sénat par des conjurés romains, et Aya participe à l'opération dans l'ombre des événements. Pour les Cachés, César n'était pas seulement un conquérant : il était devenu un allié et un instrument de l'Ordre des Anciens. Sa mort ébranle Rome entière et prouve que même l'homme le plus puissant du monde peut tomber.",
  "titre": "L'assassinat de Jules César",
  "tri": -44
 },
 {
  "annee": "vers 43 av. J.-C.",
  "ere": "antiquite",
  "id": "aya-devient-amunet",
  "jeu": "origins",
  "lieu": "Rome, Italie",
  "texte": "À Rome, Aya abandonne son ancien nom et devient Amunet, fondatrice du bureau romain des Cachés, redoutée jusque dans les coulisses du pouvoir impérial naissant. De son côté, Bayek organise la confrérie en Égypte, formant de nouvelles recrues à protéger le peuple depuis l'ombre. Séparés par la Méditerranée, les deux fondateurs donnent à leur création les moyens de leur survivre longtemps.",
  "titre": "Aya devient Amunet",
  "tri": -43
 },
 {
  "annee": "30 av. J.-C.",
  "ere": "antiquite",
  "id": "egypte-province-romaine",
  "jeu": null,
  "lieu": "Alexandrie, Égypte",
  "texte": "Après la défaite d'Antoine et la mort de Cléopâtre, l'Égypte ptolémaïque disparaît et devient une province de l'Empire romain naissant. Le pays des pharaons, déjà affaibli par des décennies de luttes de palais, passe sous l'administration des conquérants. Dans cette Égypte nouvelle, les Cachés poursuivent leur travail discret, surveillant les agents de l'Ordre désormais mêlés aux rouages du pouvoir romain.",
  "titre": "L'Égypte tombe sous Rome",
  "tri": -30
 },
 {
  "annee": "vers le Ier siècle",
  "ere": "antiquite",
  "id": "expansion-caches-empire",
  "jeu": null,
  "lieu": "Empire romain",
  "texte": "Au fil des décennies, les Cachés essaiment bien au-delà de l'Égypte et de Rome, ouvrant des bureaux dans les grandes cités de l'Empire romain. Leur organisation reste volontairement discrète : de petites cellules, des relais, des informateurs, et une même mission transmise de génération en génération. Face à eux, l'Ordre des Anciens se transforme lui aussi, cherchant à contrôler l'Empire de l'intérieur plutôt qu'à le combattre de front.",
  "titre": "Les Cachés s'étendent dans l'Empire",
  "tri": 50
 },
 {
  "annee": "vers les Ier-IIe siècles",
  "ere": "antiquite",
  "id": "assassinats-dirigeants-romains",
  "jeu": null,
  "lieu": "Rome, Italie",
  "texte": "L'histoire officielle de Rome est jalonnée de dirigeants assassinés, de complots de palais et de morts soudaines que les chroniqueurs peinent à expliquer. Derrière certains de ces événements, la tradition des Cachés revendique la main de ses agents, frappant les tyrans liés à l'Ordre des Anciens. Entre faits établis et légendes de la confrérie, la frontière reste volontairement floue : c'est aussi ainsi que les Cachés protègent leur secret.",
  "titre": "Des empereurs tombent dans l'ombre",
  "tri": 120
 },
 {
  "annee": "vers les IIIe-IVe siècles",
  "ere": "antiquite",
  "id": "caches-ordre-affrontement-durable",
  "jeu": null,
  "lieu": "Empire romain",
  "texte": "Tandis que l'Empire romain se transforme, se divise et affronte crises et invasions, la lutte entre les Cachés et l'Ordre des Anciens se poursuit loin des regards. Chaque génération transmet ses archives, ses cibles et ses serments à la suivante, sans que le monde ordinaire soupçonne cette guerre parallèle. Les artefacts des Isu restent l'enjeu central : les uns veulent les soustraire au pouvoir, les autres s'en servir pour régner.",
  "titre": "Une guerre secrète qui traverse les siècles",
  "tri": 320
 },
 {
  "annee": "vers 500",
  "ere": "antiquite",
  "id": "vers-500-caches-discrets",
  "jeu": null,
  "lieu": "Ancien Empire romain d'Occident",
  "texte": "Vers l'an 500, l'Empire romain d'Occident a disparu et de nouveaux royaumes se partagent l'Europe, tandis que l'Orient poursuit sa propre histoire. Les Cachés, toujours dans l'ombre, s'adaptent à ces pouvoirs nouveaux comme ils l'avaient fait à Rome, et leur confrérie continue de grandir en silence. Bientôt, leur nom et leurs méthodes prendront une forme nouvelle, appelée à marquer tout le Moyen Âge.",
  "titre": "À l'aube d'un monde nouveau",
  "tri": 500
 },
 {
  "annee": "861",
  "ere": "moyen-age",
  "id": "mirage-vol-disque-isu",
  "jeu": "mirage",
  "lieu": "Bagdad, califat abbasside",
  "texte": "À Bagdad, le jeune voleur Basim survit dans les rues et rêve d'une vie plus grande que les petits larcins. Engagé pour dérober un mystérieux disque dans un palais, il touche un artefact lié aux Isu et voit surgir une silhouette terrifiante qu'il nomme le Jinni. Le vol tourne mal, les gardes le poursuivent et son ancienne existence s'effondre en une seule nuit. Basim comprend que l'objet volé vaut bien plus que de l'or.",
  "titre": "Le vol qui change un destin",
  "tri": 861
 },
 {
  "annee": "861",
  "ere": "moyen-age",
  "id": "mirage-entree-caches-alamut",
  "jeu": "mirage",
  "lieu": "Alamut, Perse",
  "texte": "Recueilli par Roshan, une membre des Cachés, Basim quitte Bagdad pour la forteresse d'Alamut. Il y apprend la discrétion, le combat et les règles d'une confrérie qui agit dans l'ombre pour protéger le libre arbitre. Son initiation fait de lui bien plus qu'un voleur repenti : elle lui donne une cause, une famille d'armes et une nouvelle identité. Mais ses visions du Jinni continuent de le hanter, même au milieu des siens.",
  "titre": "Basim rejoint les Cachés",
  "tri": 861.1
 },
 {
  "annee": "861",
  "ere": "moyen-age",
  "id": "mirage-chute-ordre-bagdad",
  "jeu": "mirage",
  "lieu": "Bagdad, califat abbasside",
  "texte": "De retour à Bagdad, Basim traque les membres de l'Ordre des Anciens infiltrés dans l'administration, le commerce et les cercles du pouvoir. Chaque cible éliminée révèle un réseau plus vaste, décidé à contrôler la population et à s'emparer des secrets des Isu. La ville devient un échiquier où Basim avance masqué, aidé par ses alliés et par sa connaissance des rues. Peu à peu, l'étau de l'Ordre sur Bagdad se desserre.",
  "titre": "L'Ordre des Anciens vacille à Bagdad",
  "tri": 861.2
 },
 {
  "annee": "861",
  "ere": "moyen-age",
  "id": "mirage-revelation-loki",
  "jeu": "mirage",
  "lieu": "Temple Isu, près de Bagdad",
  "texte": "Guidé par ses visions jusqu'à un temple Isu enfoui, Basim découvre enfin la vérité sur le Jinni qui le poursuit depuis l'enfance. Cette présence n'est pas un démon extérieur : elle est liée à Loki, un Isu dont la conscience et les souvenirs se sont réincarnés en lui. En acceptant cette part de lui-même, Basim cesse de fuir son passé et embrasse une identité double. Le jeune Caché devient alors un homme capable de traverser les siècles.",
  "titre": "Basim face au Jinni",
  "tri": 861.3
 },
 {
  "annee": "vers 873",
  "ere": "moyen-age",
  "id": "valhalla-vengeance-kjotve",
  "jeu": "valhalla",
  "lieu": "Fornburg, Norvège",
  "texte": "Enfant, Eivor a vu ses parents mourir sous les coups du clan de Kjotve le Cruel, et cette nuit a marqué toute sa vie. Devenue une guerrière redoutée du clan du Corbeau, elle traque enfin le responsable de son malheur dans les fjords de Norvège. Sa vengeance referme une blessure ancienne, mais elle ne lui rend ni sa famille ni son innocence. Eivor comprend alors que son avenir ne se trouve plus seulement sur les terres de ses ancêtres.",
  "titre": "Eivor venge ses parents",
  "tri": 873
 },
 {
  "annee": "873",
  "ere": "moyen-age",
  "id": "valhalla-fondation-ravensthorpe",
  "jeu": "valhalla",
  "lieu": "Ravensthorpe, Angleterre",
  "texte": "Refusant de voir son clan absorbé par un roi en Norvège, Sigurd entraîne Eivor et les siens vers l'Angleterre, terre de richesses et de promesses. Après une traversée périlleuse, ils fondent Ravensthorpe au bord d'une rivière, entre ruines romaines et champs à défricher. Le village devient le cœur de leur nouvelle vie : on y construit, on y célèbre et on y accueille des alliés. Pour Eivor, protéger ce foyer devient une mission aussi importante que la gloire.",
  "titre": "Le clan du Corbeau s'installe en Angleterre",
  "tri": 873.1
 },
 {
  "annee": "873-878",
  "ere": "moyen-age",
  "id": "valhalla-alliances-angleterre",
  "jeu": "valhalla",
  "lieu": "Angleterre",
  "texte": "Pour assurer la survie de Ravensthorpe, Eivor parcourt une Angleterre morcelée entre royaumes saxons et armées vikings. Elle négocie avec les fils de Ragnar, soutient ou renverse des rois locaux et affronte l'Ordre des Anciens, infiltré jusque dans les cours chrétiennes. Même Alfred de Wessex, ennemi redoutable des Danois, se révèle plus complexe qu'il n'y paraît. Chaque alliance gagnée renforce le clan, mais chaque serment prêté engage Eivor un peu plus dans les affaires du pays.",
  "titre": "Alliances dans une Angleterre divisée",
  "tri": 874
 },
 {
  "annee": "vers 878",
  "ere": "moyen-age",
  "id": "valhalla-refus-odin",
  "jeu": "valhalla",
  "lieu": "Yggdrasil, Norvège",
  "texte": "Comme Basim porte Loki en lui, Eivor est liée à la conscience d'Odin, qui murmure à son oreille et nourrit sa soif de gloire. Au terme d'un voyage aux limites du réel, dans les profondeurs d'Yggdrasil, elle affronte cette part d'elle-même qui voudrait la dominer. Eivor choisit alors sa propre voie : celle de sa famille, de son clan et d'une vie qu'elle aura décidée elle-même. Elle ressort de l'épreuve libérée, mais marquée à jamais.",
  "titre": "Eivor refuse la voix d'Odin",
  "tri": 878
 },
 {
  "annee": "vers 878",
  "ere": "moyen-age",
  "id": "valhalla-basim-prisonnier-yggdrasil",
  "jeu": "valhalla",
  "lieu": "Yggdrasil, Norvège",
  "texte": "Basim, lui aussi, a suivi Eivor et Sigurd jusqu'au temple d'Yggdrasil, avec ses propres desseins hérités de Loki. La confrontation tourne à son désavantage : il se retrouve piégé dans le dispositif Isu, suspendu entre vie et mort, pendant que les autres repartent. Pour lui commence une très longue attente, immobile, avec ses souvenirs pour seule compagnie. Son histoire n'est pas terminée, mais elle devra patienter plus de mille ans avant de reprendre.",
  "titre": "Basim, prisonnier de l'arbre-monde",
  "tri": 878.1
 },
 {
  "annee": "vers 878",
  "ere": "moyen-age",
  "id": "valhalla-sigurd-cede-clan",
  "jeu": "valhalla",
  "lieu": "Ravensthorpe, Angleterre",
  "texte": "Revenu brisé de ses épreuves, Sigurd reconnaît qu'il n'est plus l'homme capable de guider le clan du Corbeau. Devant les siens, il cède sa place à Eivor, celle qui a bâti les alliances, défendu Ravensthorpe et tenu le village debout pendant son absence. Le geste est douloureux pour les deux amis, presque frère et sœur, mais il est juste. Eivor devient alors pleinement la cheffe de son peuple, en Angleterre comme dans les cœurs.",
  "titre": "Sigurd passe le flambeau",
  "tri": 878.2
 },
 {
  "annee": "1191",
  "ere": "moyen-age",
  "id": "ac1-echec-temple-salomon",
  "jeu": "ac1",
  "lieu": "Jérusalem, Terre sainte",
  "texte": "À Jérusalem, sous le Temple de Salomon, Altaïr mène une mission qui devrait rester discrète, mais son orgueil le pousse à briser les règles de la Confrérie. L'opération tourne au désastre : un compagnon meurt, un autre est grièvement blessé et l'ennemi s'échappe avec son secret. De retour à Masyaf, Altaïr est déchu de son rang et dépouillé de ses armes. Pour regagner sa place, il devra prouver qu'il a compris ses fautes.",
  "titre": "L'arrogance d'Altaïr le perd",
  "tri": 1191
 },
 {
  "annee": "1191",
  "ere": "moyen-age",
  "id": "ac1-neuf-cibles",
  "jeu": "ac1",
  "lieu": "Damas, Acre et Jérusalem",
  "texte": "Al Mualim, maître de Masyaf, confie à Altaïr une liste de neuf cibles à éliminer pour racheter son honneur. De Damas à Acre et jusqu'à Jérusalem, l'Assassin enquête, écoute et frappe des marchands d'armes, des dirigeants et des hommes de guerre liés aux Templiers. Chaque assassinat lui rend un peu de son rang, mais soulève aussi des questions troublantes sur les raisons de ces morts. Peu à peu, Altaïr cesse d'obéir aveuglément et commence à penser par lui-même.",
  "titre": "Neuf noms, trois villes",
  "tri": 1191.1
 },
 {
  "annee": "1191",
  "ere": "moyen-age",
  "id": "ac1-trahison-al-mualim",
  "jeu": "ac1",
  "lieu": "Masyaf, Syrie",
  "texte": "Au fil de ses missions, Altaïr découvre que les neuf cibles partageaient un secret commun et que son propre maître lui a caché l'essentiel. Al Mualim, obsédé par le pouvoir de la Pomme d'Éden, a manipulé son disciple et ensorcelé les habitants de Masyaf pour les soumettre à sa volonté. Le retour d'Altaïr dans la forteresse devient une révolte contre celui qui l'a formé. L'élève doit affronter le maître pour libérer la Confrérie de son emprise.",
  "titre": "Le maître trahit les siens",
  "tri": 1191.2
 },
 {
  "annee": "1191",
  "ere": "moyen-age",
  "id": "ac1-pomme-eden",
  "jeu": "ac1",
  "lieu": "Masyaf, Syrie",
  "texte": "L'artefact au cœur de la trahison est une Pomme d'Éden, un objet Isu capable d'illusionner les esprits et de plier les volontés. Entre les mains d'Al Mualim, elle a transformé Masyaf en un lieu de silence et d'obéissance aveugle. Altaïr parvient à la lui arracher et aperçoit, dans ses reflets, une carte de lieux mystérieux répartis sur le monde. Il comprend que la Pomme est à la fois un trésor de savoir et un danger immense pour l'humanité.",
  "titre": "La Pomme d'Éden se révèle",
  "tri": 1191.3
 },
 {
  "annee": "1191",
  "ere": "moyen-age",
  "id": "ac1-altair-maitre-masyaf",
  "jeu": "ac1",
  "lieu": "Masyaf, Syrie",
  "texte": "Après la chute d'Al Mualim, Altaïr prend la tête de la Confrérie des Assassins de Masyaf. L'homme arrogant du Temple de Salomon a laissé place à un chef qui veut réformer l'Ordre, ouvrir son esprit et mieux comprendre le monde plutôt que le contrôler. Il étudie la Pomme, consigne ses réflexions et prépare la Confrérie à affronter les Templiers au-delà de la Terre sainte. Son règne va durer des décennies et transformer durablement les Assassins.",
  "titre": "Altaïr, nouveau maître de Masyaf",
  "tri": 1191.4
 },
 {
  "annee": "1257",
  "ere": "moyen-age",
  "id": "chute-masyaf-mort-altair",
  "jeu": null,
  "lieu": "Masyaf, Syrie",
  "texte": "Bien des années plus tard, alors que les Mongols menacent la région et que Masyaf n'est plus que l'ombre d'elle-même, le vieil Altaïr accomplit un dernier geste. Il fait évacuer la forteresse, puis scelle sa bibliothèque secrète, où reposent son savoir et un artefact précieux, avant de s'y endormir pour toujours. La Confrérie se disperse et le lieu tombe dans l'oubli. Il faudra attendre plus de deux siècles pour qu'un autre Assassin vienne rouvrir cette porte.",
  "titre": "La bibliothèque scellée d'Altaïr",
  "tri": 1257
 },
 {
  "annee": "1476",
  "ere": "renaissance",
  "id": "ac2-pendaison-auditore",
  "jeu": "ac2",
  "lieu": "Florence, Italie",
  "texte": "Ezio Auditore n'est encore qu'un jeune noble insouciant de Florence lorsque son père et ses frères sont arrêtés sur de fausses accusations. Malgré ses efforts pour prouver leur innocence, il assiste, impuissant, à leur pendaison publique, orchestrée par des ennemis tapis dans l'ombre. En une journée, Ezio perd sa famille, son nom et sa vie dorée. Il ne lui reste que sa mère, sa sœur, une lame cachée héritée de son père et une soif de vengeance.",
  "titre": "Florence brise la famille Auditore",
  "tri": 1476
 },
 {
  "annee": "1476-1478",
  "ere": "renaissance",
  "id": "ac2-formation-monteriggioni",
  "jeu": "ac2",
  "lieu": "Monteriggioni, Italie",
  "texte": "Réfugié chez son oncle Mario à Monteriggioni, Ezio découvre que son père appartenait à la Confrérie des Assassins. Mario l'entraîne au combat, à l'escalade et à la discrétion, tout en lui racontant la guerre secrète contre les Templiers. La petite ville fortifiée devient son nouveau foyer et le point de départ de sa quête de justice. Ezio comprend que venger les siens demandera bien plus qu'une épée : il lui faudra de la patience et des alliés.",
  "titre": "Ezio apprend à devenir un Assassin",
  "tri": 1477
 },
 {
  "annee": "1478",
  "ere": "renaissance",
  "id": "ac2-conspiration-pazzi",
  "jeu": "ac2",
  "lieu": "Florence, Italie",
  "texte": "À Florence, la famille Pazzi tente de renverser les Médicis dans un complot sanglant qui vise le cœur du pouvoir toscan. Ezio, qui traque les responsables de la mort des siens, se retrouve au milieu de l'attentat et protège Laurent de Médicis. Sa vengeance contre les Pazzi révèle peu à peu l'ampleur du réseau templier en Italie. Florence échappe au chaos, mais Ezio sait désormais que ses ennemis se comptent dans toutes les grandes cités de la péninsule.",
  "titre": "La conspiration des Pazzi",
  "tri": 1478
 },
 {
  "annee": "1485-1488",
  "ere": "renaissance",
  "id": "ac2-venise-rodrigo-borgia",
  "jeu": "ac2",
  "lieu": "Venise, Italie",
  "texte": "À Venise, Ezio s'allie aux voleurs des toits et aux esprits libres de la Sérénissime pour déjouer les manœuvres des Templiers. Derrière les masques du carnaval et les intrigues du palais des Doges se profile la figure de Rodrigo Borgia, le chef secret de l'Ordre en Italie. Ezio l'affronte sans parvenir à l'éliminer, et comprend que son ennemi vise bien plus que Venise. La Pomme d'Éden, elle aussi, refait surface dans cette lutte pour le pouvoir.",
  "titre": "Venise, entre carnaval et complot",
  "tri": 1486
 },
 {
  "annee": "1499",
  "ere": "renaissance",
  "id": "ac2-vatican-minerve",
  "jeu": "ac2",
  "lieu": "Rome, Italie",
  "texte": "Après des années de traque, Ezio affronte Rodrigo Borgia, devenu pape, jusque dans les profondeurs du Vatican. Là, une chambre secrète des Isu s'ouvre et une présence ancienne, Minerve, délivre un message d'avertissement destiné à un homme d'un lointain avenir. Ezio, stupéfait, comprend qu'il n'est qu'un maillon d'une histoire bien plus vaste que sa vengeance. Il épargne Rodrigo, persuadé que le tuer ne changerait plus rien, et ressort changé de cette rencontre impossible.",
  "titre": "Sous le Vatican, la voix de Minerve",
  "tri": 1499
 },
 {
  "annee": "1500",
  "ere": "renaissance",
  "id": "brotherhood-chute-monteriggioni",
  "jeu": "brotherhood",
  "lieu": "Monteriggioni, Italie",
  "texte": "À peine revenu de Rome, Ezio voit les troupes de César Borgia assiéger Monteriggioni, la ville qui l'avait accueilli et formé. Malgré une défense héroïque, la cité tombe, la Pomme d'Éden est dérobée et son oncle Mario est tué sous ses yeux. Ezio, blessé, doit fuir le foyer qu'il croyait imprenable. Cette défaite marque la fin de son insouciance : la guerre contre les Borgia se jouera désormais à Rome même.",
  "titre": "Monteriggioni tombe, Mario meurt",
  "tri": 1500
 },
 {
  "annee": "1500-1503",
  "ere": "renaissance",
  "id": "brotherhood-rome-borgia",
  "jeu": "brotherhood",
  "lieu": "Rome, Italie",
  "texte": "Ezio arrive dans une Rome écrasée par la famille Borgia : tours de garde, taxes injustes et peur règnent sur les quartiers. Rodrigo tient le trône pontifical pendant que son fils César conquiert l'Italie centrale avec son armée. Pour libérer la ville, Ezio brûle les tours des capitaines borgia et rend peu à peu ses rues aux habitants. Chaque quartier repris est une promesse faite aux Romains : la tyrannie n'est pas éternelle.",
  "titre": "Rome sous la botte des Borgia",
  "tri": 1501
 },
 {
  "annee": "1500-1503",
  "ere": "renaissance",
  "id": "brotherhood-reconstruction-confrerie",
  "jeu": "brotherhood",
  "lieu": "Rome, Italie",
  "texte": "Seul contre les Borgia, Ezio comprend qu'il ne suffit plus d'être un assassin solitaire. Il recrute des citoyens de Rome, les forme dans le secret de l'île Tibérine et en fait une nouvelle génération d'Assassins. Voleurs, courtisanes et mercenaires deviennent ses yeux et ses lames dans toute la ville. La Confrérie italienne renaît ainsi de ses cendres, plus forte et plus enracinée dans le peuple qu'elle protège.",
  "titre": "Ezio rebâtit la Confrérie",
  "tri": 1502
 },
 {
  "annee": "1503-1507",
  "ere": "renaissance",
  "id": "brotherhood-chute-cesar-borgia",
  "jeu": "brotherhood",
  "lieu": "Rome et Viana, Italie et Espagne",
  "texte": "Après la mort de Rodrigo Borgia, la puissance de César s'effondre : privé de son père et de ses appuis, il est arrêté puis exilé loin de Rome. Ezio, qui a récupéré la Pomme d'Éden, refuse de laisser son ennemi préparer un retour et le traque jusqu'en Espagne. Leur affrontement final, des années après la chute de Monteriggioni, met un terme à l'ambition des Borgia. Rome peut enfin respirer, et Ezio aussi.",
  "titre": "La chute de César Borgia",
  "tri": 1504
 },
 {
  "annee": "vers 1507",
  "ere": "renaissance",
  "id": "brotherhood-pomme-cachee-rome",
  "jeu": "brotherhood",
  "lieu": "Rome, Italie",
  "texte": "Conscient du danger que représente la Pomme d'Éden, Ezio décide de la soustraire aux convoitises des hommes. Selon ce que l'on en sait, il la cache dans un lieu secret lié aux Isu, profondément enfoui sous Rome, dans les environs du Colisée. L'artefact y dormira des siècles, à l'abri des Templiers comme des Assassins. Ezio choisit ainsi la prudence plutôt que le pouvoir, fidèle à la leçon apprise sous le Vatican.",
  "titre": "La Pomme disparaît sous Rome",
  "tri": 1507
 },
 {
  "annee": "1511",
  "ere": "renaissance",
  "id": "revelations-constantinople",
  "jeu": "revelations",
  "lieu": "Constantinople, Empire ottoman",
  "texte": "À plus de cinquante ans, Ezio voyage jusqu'à Constantinople, capitale ottomane aux mille coupoles, sur les traces d'Altaïr. Il y trouve une Confrérie locale dynamique, des Templiers byzantins qui complotent dans l'ombre et une ville partagée entre traditions et ambitions. Malgré son âge, sa lame reste sûre et son esprit vif. Mais Ezio cherche surtout des réponses : que contenait la bibliothèque de Masyaf, et quel héritage Altaïr a-t-il voulu transmettre ?",
  "titre": "Ezio, vieil Assassin à Constantinople",
  "tri": 1511
 },
 {
  "annee": "1511-1512",
  "ere": "renaissance",
  "id": "revelations-cles-masyaf",
  "jeu": "revelations",
  "lieu": "Constantinople, Empire ottoman",
  "texte": "Pour ouvrir la bibliothèque scellée d'Altaïr, Ezio doit retrouver les clés que le maître de Masyaf avait dispersées. Ces disques étranges, cachés dans les entrailles de Constantinople, contiennent aussi des souvenirs d'Altaïr lui-même. À chaque clé retrouvée, Ezio revit un fragment de la vie de son lointain prédécesseur, ses joies, ses pertes et ses doutes. Les Templiers, eux aussi, convoitent ces clés, et la course contre eux devient une lutte pour la mémoire de la Confrérie.",
  "titre": "Les clés de Masyaf",
  "tri": 1511.1
 },
 {
  "annee": "1511-1512",
  "ere": "renaissance",
  "id": "revelations-rencontre-sofia",
  "jeu": "revelations",
  "lieu": "Constantinople, Empire ottoman",
  "texte": "Dans une librairie de Constantinople, Ezio rencontre Sofia Sartor, une femme cultivée, curieuse et pleine d'esprit, qui l'aide dans ses recherches sans connaître tous ses secrets. Entre les livres anciens et les promenades dans la ville, une tendresse naît chez le vieil Assassin, habitué aux adieux. Sofia lui rappelle qu'une vie peut exister en dehors de la Confrérie et des lames. Cette rencontre va peser lourd dans les choix qu'Ezio fera une fois sa quête achevée.",
  "titre": "Sofia, la libraire de Constantinople",
  "tri": 1511.2
 },
 {
  "annee": "1512",
  "ere": "renaissance",
  "id": "revelations-bibliotheque-altair",
  "jeu": "revelations",
  "lieu": "Masyaf, Syrie",
  "texte": "Après tant d'épreuves, Ezio retourne à Masyaf et ouvre enfin la bibliothèque scellée par Altaïr plus de deux siècles plus tôt. Il n'y trouve ni trésor ni arme, mais le corps du vieux maître et, surtout, un message transmis à travers le temps. Ezio comprend que le savoir des Isu ne doit pas être poursuivi sans fin, et il renonce à l'artefact qui reposait là. Le passé lui parle, et il choisit d'écouter plutôt que de s'emparer.",
  "titre": "Ezio ouvre la bibliothèque d'Altaïr",
  "tri": 1512
 },
 {
  "annee": "1512",
  "ere": "renaissance",
  "id": "revelations-retraite-ezio",
  "jeu": "revelations",
  "lieu": "Masyaf, Syrie",
  "texte": "Devant la bibliothèque d'Altaïr, Ezio prend la décision la plus difficile de sa vie : quitter la Confrérie et cesser de se battre. Il a donné sa jeunesse, sa famille et des décennies entières à une guerre qui ne finira jamais vraiment. À Sofia, qui l'attend, il offre désormais ce qu'il lui reste de temps. Le plus célèbre des Assassins de la Renaissance devient un homme ordinaire, et c'est peut-être sa plus grande victoire.",
  "titre": "Ezio dépose les armes",
  "tri": 1512.1
 },
 {
  "annee": "vers 1524",
  "ere": "renaissance",
  "id": "chronicles-china-purge-huit-tigres",
  "jeu": "chronicles-china",
  "lieu": "Chine des Ming",
  "texte": "En Chine, la Confrérie des Assassins est presque anéantie par les Huit Tigres, un groupe de hauts fonctionnaires eunuques au service de l'empereur, alliés des Templiers. Traqués, trahis et massacrés, les Assassins chinois disparaissent en quelques années de répression. Shao Jun, jeune membre de la Confrérie, échappe de justesse à la purge et doit fuir son pays. Elle emporte avec elle le souvenir de ses frères tombés et la volonté de ne pas laisser leur cause mourir.",
  "titre": "La purge des Huit Tigres",
  "tri": 1524
 },
 {
  "annee": "vers 1524-1526",
  "ere": "renaissance",
  "id": "chronicles-china-rencontre-ezio",
  "jeu": "chronicles-china",
  "lieu": "Toscane, Italie",
  "texte": "En exil en Europe, Shao Jun cherche l'aide de la Confrérie italienne et rencontre, vers le milieu des années 1520, un Ezio Auditore âgé et retiré des combats. Le vieil Assassin lui transmet ce qu'il a appris en une vie : la patience, le doute, et l'idée qu'une Confrérie se reconstruit d'abord dans les esprits. Il lui confie aussi un objet mystérieux à n'ouvrir qu'en cas de grand danger. Shao Jun repart vers la Chine avec un enseignement plus précieux qu'une arme.",
  "titre": "Shao Jun rencontre le vieil Ezio",
  "tri": 1524.5
 },
 {
  "annee": "1526",
  "ere": "renaissance",
  "id": "chronicles-china-retour-shao-jun",
  "jeu": "chronicles-china",
  "lieu": "Chine des Ming",
  "texte": "En 1526, Shao Jun revient en Chine, déterminée à venger ses frères et à relever la Confrérie de ses cendres. Elle traverse un empire où les Huit Tigres tiennent la cour et où chaque faux pas peut lui coûter la vie. Son arme de prédilection, une lame dissimulée dans sa chaussure, devient la signature de ses assassinats discrets. Seule contre un pouvoir immense, elle avance avec la patience que le vieil Ezio lui a enseignée.",
  "titre": "Le retour de Shao Jun",
  "tri": 1526
 },
 {
  "annee": "1526",
  "ere": "renaissance",
  "id": "chronicles-china-vengeance-reconstruction",
  "jeu": "chronicles-china",
  "lieu": "Chine des Ming",
  "texte": "Un à un, Shao Jun traque les Huit Tigres responsables de la destruction de sa Confrérie, déjouant leurs pièges et leurs gardes. Sa vengeance n'est pas seulement personnelle : chaque Tigre éliminé affaiblit l'emprise templière sur la cour impériale. Au terme de sa quête, elle peut enfin envisager de reconstruire une Confrérie chinoise, plus prudente et plus discrète qu'autrefois. L'héritage d'Ezio et celui de ses frères tombés continuent ainsi de vivre à l'autre bout du monde.",
  "titre": "Vengeance et renaissance en Chine",
  "tri": 1526.1
 },
 {
  "annee": "1579-1581",
  "ere": "renaissance",
  "id": "shadows-yasuke-nobunaga",
  "jeu": "shadows",
  "lieu": "Japon",
  "texte": "Arrivé au Japon avec des missionnaires portugais, Yasuke, homme d'origine africaine au passé douloureux, attire l'attention du puissant seigneur Oda Nobunaga. Impressionné par sa force et sa loyauté, Nobunaga le prend à son service et en fait un samouraï, honneur presque inédit pour un étranger. Yasuke trouve enfin une place et un maître à servir dans un pays en pleine guerre civile. Mais servir un conquérant, c'est aussi porter le poids de ses campagnes les plus sombres.",
  "titre": "Yasuke, le samouraï venu d'ailleurs",
  "tri": 1580
 },
 {
  "annee": "1581",
  "ere": "renaissance",
  "id": "shadows-destruction-iga",
  "jeu": "shadows",
  "lieu": "Province d'Iga, Japon",
  "texte": "En 1581, Oda Nobunaga lance ses armées contre la province d'Iga, bastion des shinobi qui refusent de se soumettre à son autorité. Villages incendiés, familles dispersées : la destruction d'Iga est un traumatisme pour tout un peuple de l'ombre. Naoe, jeune shinobi formée par son père, survit au désastre mais perd presque tout ce qu'elle aimait. De ce brasier naît sa détermination à retrouver ceux qui ont orchestré la chute de sa province.",
  "titre": "Iga brûle sous les troupes de Nobunaga",
  "tri": 1581
 },
 {
  "annee": "1581-1582",
  "ere": "renaissance",
  "id": "shadows-naoe-boite-shinbakufu",
  "jeu": "shadows",
  "lieu": "Japon",
  "texte": "Avant de mourir, le père de Naoe lui a confié la garde d'une boîte mystérieuse, convoitée par un groupe secret appelé le Shinbakufu. Masqués et influents, ses membres tirent les ficelles des guerres entre seigneurs et cherchent à contrôler l'avenir du Japon. Naoe traque ces hommes un à un, tout en cherchant des traces de sa mère Tsuyu, disparue depuis longtemps. Chaque réponse obtenue soulève de nouvelles questions sur sa famille et sur le contenu de la boîte.",
  "titre": "Naoe, la boîte et le Shinbakufu",
  "tri": 1581.5
 },
 {
  "annee": "1582",
  "ere": "renaissance",
  "id": "shadows-mort-nobunaga-honno-ji",
  "jeu": "shadows",
  "lieu": "Kyoto, Japon",
  "texte": "En 1582, Oda Nobunaga, l'homme qui s'apprêtait à unifier le Japon, est trahi par l'un de ses généraux, Akechi Mitsuhide. Assiégé dans le temple Honnō-ji à Kyoto, il meurt dans les flammes, et son rêve d'unification s'effondre en une seule nuit. Yasuke, qui servait son seigneur avec loyauté, se retrouve sans maître dans un pays de nouveau livré aux ambitions des clans. Le Japon entre dans une période d'incertitude où tout reste à jouer.",
  "titre": "La nuit du temple Honnō-ji",
  "tri": 1582
 },
 {
  "annee": "1582",
  "ere": "renaissance",
  "id": "shadows-alliance-naoe-yasuke",
  "jeu": "shadows",
  "lieu": "Japon",
  "texte": "Naoe, qui a perdu sa province à cause de Nobunaga, et Yasuke, qui a tout perdu avec sa mort, auraient pu rester ennemis. Pourtant, face au Shinbakufu et aux manipulations qui déchirent le Japon, ils apprennent à combattre côte à côte, elle dans l'ombre, lui au grand jour. Leur alliance, née de la méfiance puis du respect, devient une force nouvelle dans un pays en mutation. Le sort de Tsuyu, lui, reste encore enveloppé de mystère.",
  "titre": "La shinobi et le samouraï",
  "tri": 1582.1
 },
 {
  "annee": "1715",
  "ere": "pirates",
  "id": "naufrage-edward-walpole",
  "jeu": "black-flag",
  "lieu": "Cap Bonavista, Caraïbes",
  "texte": "Edward Kenway, corsaire gallois devenu pirate, survit à un combat naval qui l’échoue sur une île avec Duncan Walpole, un Assassin renégat. Après avoir tué Walpole, Edward prend son identité et ses vêtements pour toucher la récompense promise à La Havane. Ce mensonge l’entraîne malgré lui dans la guerre secrète entre Assassins et Templiers, dont il ignore encore presque tout.",
  "titre": "Le naufrage qui change tout",
  "tri": 1715
 },
 {
  "annee": "1715",
  "ere": "pirates",
  "id": "jackdaw-et-cap-sur-nassau",
  "jeu": "black-flag",
  "lieu": "Nassau, Bahamas",
  "texte": "Échappé de La Havane, Edward s’empare d’un brigantin qu’il rebaptise Jackdaw et recrute Adéwalé comme quartier-maître. Il met le cap sur Nassau, port libre où les pirates rêvent d’échapper aux couronnes européennes. Pour Edward, l’objectif reste simple : amasser assez d’or pour rentrer riche auprès de sa femme, sans se soucier des causes des autres. La liberté promise par Nassau a déjà un parfum de poudre.",
  "titre": "Un navire, un équipage, un cap",
  "tri": 1715.5
 },
 {
  "annee": "vers 1716",
  "ere": "pirates",
  "id": "republique-pirates-nassau",
  "jeu": "black-flag",
  "lieu": "Nassau, Bahamas",
  "texte": "À Nassau, Benjamin Hornigold, Barbe Noire et leurs compagnons tentent de faire vivre une république de pirates, sans roi ni maître. Mais la ville manque de vivres, de remèdes et d’ordre, et les ambitions de chacun fissurent le rêve commun. Edward y voit surtout une base pour piller, tandis que l’Empire britannique prépare déjà la reprise en main des Bahamas.",
  "titre": "La République des pirates",
  "tri": 1716
 },
 {
  "annee": "vers 1717",
  "ere": "pirates",
  "id": "observatoire-et-sage",
  "jeu": "black-flag",
  "lieu": "Caraïbes",
  "texte": "Les Templiers de Laureano de Torres cherchent l’Observatoire, un lieu des Précurseurs qui permettrait de surveiller n’importe qui à distance. Pour l’ouvrir, il leur faut le Sage, un homme aux souvenirs d’une vie ancienne, incarné alors par Bartholomew Roberts. Edward convoite ce trésor comme une fortune, sans mesurer qu’un tel pouvoir entre de mauvaises mains asservirait le monde entier. Le Sage, lui, joue sa propre partie entre les deux camps.",
  "titre": "L’Observatoire et le Sage",
  "tri": 1717
 },
 {
  "annee": "1718",
  "ere": "pirates",
  "id": "mort-barbe-noire-1718",
  "jeu": "black-flag",
  "lieu": "Ocracoke, Caroline du Nord",
  "texte": "Le pardon royal divise les pirates : Hornigold accepte de chasser ses anciens frères, Nassau retombe sous contrôle britannique et les capitaines libres sont traqués un à un. En 1718, Barbe Noire meurt au combat face à la marine royale, symbole d’une époque qui s’achève. Edward, lui, perd peu à peu amis, navire et illusions sur la vie de pirate.",
  "titre": "La chute des pirates",
  "tri": 1718
 },
 {
  "annee": "vers 1721",
  "ere": "pirates",
  "id": "edward-choisit-les-assassins",
  "jeu": "black-flag",
  "lieu": "Tulum, Yucatán",
  "texte": "Après des années de pertes, Edward comprend que sa quête d’or a coûté la vie à presque tous ceux qu’il aimait. Il aide les Assassins d’Ah Tabai, traque Roberts puis les Templiers qui veulent l’Observatoire, et accepte enfin de se battre pour autre chose que lui-même. Ce n’est pas une conversion soudaine, mais le lent réveil d’un homme fatigué de fuir.",
  "titre": "Edward change de cap",
  "tri": 1721
 },
 {
  "annee": "1722",
  "ere": "pirates",
  "id": "depart-edward-pour-londres",
  "jeu": "black-flag",
  "lieu": "La Havane, Cuba",
  "texte": "Edward élimine Torres et scelle l’Observatoire pour que personne ne puisse s’en servir. Il découvre aussi qu’il a une fille, Jenny, venue le rejoindre après la mort de sa mère. En 1722, il quitte les Caraïbes pour Londres, non plus en pirate en quête de butin, mais en père et en Assassin décidé à construire une autre vie. Derrière lui, l’âge d’or de la piraterie appartient déjà au passé.",
  "titre": "Cap sur Londres",
  "tri": 1722
 },
 {
  "annee": "vers 1735",
  "ere": "pirates",
  "id": "naufrage-adewale-saint-domingue",
  "jeu": "freedom-cry",
  "lieu": "Port-au-Prince, Saint-Domingue",
  "texte": "Des années après Edward, Adéwalé est devenu Assassin et capitaine de son propre navire. Une tempête et un combat le jettent sur les côtes de Saint-Domingue, colonie française où l’esclavage fait tourner les plantations de sucre. Lui qui a connu les chaînes avant la piraterie découvre une souffrance immense, et son naufrage devient le début d’une autre mission. Ce qu’il y verra changera durablement sa façon de servir la Confrérie.",
  "titre": "Adéwalé échoue à Saint-Domingue",
  "tri": 1735
 },
 {
  "annee": "vers 1735",
  "ere": "pirates",
  "id": "adewale-aide-les-marrons",
  "jeu": "freedom-cry",
  "lieu": "Saint-Domingue",
  "texte": "Adéwalé rejoint les esclaves marrons qui ont fui les plantations et survivent cachés dans les collines. Il libère des captifs, sabote des convois et aide la communauté à se défendre contre les chasseurs d’esclaves. Chaque action compte, mais le système colonial est vaste, et Adéwalé comprend vite qu’il ne pourra pas sauver tout le monde à lui seul. Sa présence redonne pourtant courage à ceux qui n’osaient plus espérer.",
  "titre": "Aux côtés des marrons",
  "tri": 1735.1
 },
 {
  "annee": "vers 1735",
  "ere": "pirates",
  "id": "affrontement-adewale-de-fayet",
  "jeu": "freedom-cry",
  "lieu": "Port-au-Prince, Saint-Domingue",
  "texte": "Le gouverneur de Fayet, lié aux Templiers, veut briser la résistance des marrons et reprendre le contrôle de la colonie par la peur. Adéwalé s’oppose à ses hommes et à ses plans, au risque de révéler sa présence aux autorités. Leur affrontement dépasse une simple rivalité : il oppose un ordre fondé sur l’exploitation à ceux qui refusent de rester enchaînés.",
  "titre": "Face au gouverneur de Fayet",
  "tri": 1735.2
 },
 {
  "annee": "vers 1735",
  "ere": "pirates",
  "id": "liberte-des-autres-adewale",
  "jeu": "freedom-cry",
  "lieu": "Saint-Domingue",
  "texte": "Adéwalé aurait pu repartir dès son navire réparé, mais il choisit de rester jusqu’au bout pour protéger ceux qu’il a aidés. Il accepte que la liberté ne se garde pas pour soi : elle se défend pour les autres, même quand la victoire reste fragile. Il reprend ensuite la mer, laissant derrière lui une communauté debout et une colonie ébranlée.",
  "titre": "La liberté des autres",
  "tri": 1735.3
 },
 {
  "annee": "1752",
  "ere": "revolutions",
  "id": "shay-debute-chez-les-assassins",
  "jeu": "rogue",
  "lieu": "Domaine Davenport, Amérique du Nord",
  "texte": "Shay Cormac, jeune Irlandais des colonies, sert les Assassins d’Achilles Davenport aux côtés de son ami Liam. Il navigue, combat et obéit, tout en doutant parfois des ordres qu’on lui donne. Sa mission suivante le conduit vers un artefact des Précurseurs que la Confrérie veut retrouver avant les Templiers, sans savoir le danger qu’il représente vraiment. Rien ne le prépare encore au choix impossible qui l’attend bientôt.",
  "titre": "Shay, Assassin des colonies",
  "tri": 1752
 },
 {
  "annee": "1754",
  "ere": "revolutions",
  "id": "haytham-arrive-en-amerique",
  "jeu": "ac3",
  "lieu": "Boston, Amérique du Nord",
  "texte": "Haytham Kenway, fils d’Edward, arrive en Amérique en 1754 pour y fonder l’ordre templier colonial. Élégant, méthodique et impitoyable, il recrute des alliés comme Charles Lee et cherche un temple des Précurseurs. Sa rencontre avec Kaniehtí:io, de la nation kanien’kehá:ka, mêle pourtant calcul politique et sentiment sincère, avec des conséquences qu’aucun des deux ne mesure encore. L’Amérique coloniale devient ainsi le nouveau front de leur guerre secrète.",
  "titre": "Haytham débarque en Amérique",
  "tri": 1754
 },
 {
  "annee": "1755",
  "ere": "revolutions",
  "id": "lisbonne-tremblement-de-terre-1755",
  "jeu": "rogue",
  "lieu": "Lisbonne, Portugal",
  "texte": "Envoyé à Lisbonne, Shay retire un artefact des Précurseurs de son socle, persuadé de servir la Confrérie. Aussitôt, la terre tremble et la ville s’effondre autour de lui, tuant des milliers d’innocents. Shay survit de justesse, hanté par une certitude terrible : les Assassins jouent avec des forces capables de détruire des cités entières, et Achilles refuse de l’entendre. Le séisme de 1755 reste l’une des grandes cicatrices de son histoire.",
  "titre": "Lisbonne tremble",
  "tri": 1755
 },
 {
  "annee": "vers 1755",
  "ere": "revolutions",
  "id": "chute-de-shay",
  "jeu": "rogue",
  "lieu": "Domaine Davenport, Amérique du Nord",
  "texte": "De retour au domaine, Shay accuse Achilles et veut empêcher d’autres catastrophes en volant le manuscrit qui localise les artefacts. Poursuivi par ses anciens frères, il est blessé puis tombe d’une falaise dans le vide, laissé pour mort. Recueilli par des colons, il se relève avec une conviction nouvelle : la Confrérie qu’il servait est devenue un danger. Sa chute marque la naissance du plus redouté des chasseurs d’Assassins.",
  "titre": "La trahison et la chute",
  "tri": 1755.5
 },
 {
  "annee": "vers 1756",
  "ere": "revolutions",
  "id": "naissance-de-connor",
  "jeu": "ac3",
  "lieu": "Kanatahséton, Amérique du Nord",
  "texte": "Kaniehtí:io donne naissance à Ratonhnhaké:ton, fils de Haytham, que le monde connaîtra plus tard sous le nom de Connor. L’enfant grandit dans le village de Kanatahséton, entre les traditions de son peuple et la menace croissante des colons. Il ignore tout de son père, templier, et du rôle que la guerre secrète lui réserve déjà malgré lui. Son destin croisera bientôt celui d’Achilles, le mentor déchu des colonies.",
  "titre": "La naissance de Connor",
  "tri": 1756
 },
 {
  "annee": "vers 1757",
  "ere": "revolutions",
  "id": "shay-rejoint-les-templiers",
  "jeu": "rogue",
  "lieu": "New York, Amérique du Nord",
  "texte": "Le colonel George Monro, templier, tend la main à Shay et lui montre un ordre qui prétend protéger les innocents plutôt que les sacrifier. Après la mort de Monro, Shay prête serment aux Templiers et retourne ses talents contre ses anciens frères. Pour lui, ce n’est pas une trahison par ambition, mais le seul moyen d’empêcher de nouveaux Lisbonne. Haytham Kenway devient alors son nouveau supérieur, froid et redoutablement efficace.",
  "titre": "Shay choisit les Templiers",
  "tri": 1757
 },
 {
  "annee": "1760",
  "ere": "revolutions",
  "id": "village-de-connor-brule",
  "jeu": "ac3",
  "lieu": "Kanatahséton, Amérique du Nord",
  "texte": "En 1760, le jeune Ratonhnhaké:ton croise Charles Lee et ses hommes, qui le brutalisent avant de le laisser inconscient. Il se réveille devant son village en feu et ne peut sauver sa mère, prisonnière des flammes. Ce traumatisme fonde sa haine des Templiers et sa volonté de protéger son peuple, même si les coupables exacts de l’incendie resteront longtemps flous pour lui.",
  "titre": "Le village en flammes",
  "tri": 1760
 },
 {
  "annee": "vers 1760",
  "ere": "revolutions",
  "id": "shay-traque-les-assassins",
  "jeu": "rogue",
  "lieu": "Amérique du Nord",
  "texte": "Devenu le bras armé des Templiers coloniaux, Shay traque les Assassins un à un, de Liam à Kesegowaase, et brise presque entièrement la Confrérie d’Amérique du Nord. Il épargne pourtant Achilles, blessé, pour qu’il vive avec le poids de ses erreurs. La Confrérie survit donc à peine, réduite à un vieil homme amer dans un domaine en ruine. Pour les survivants, son nom devient synonyme de trahison et de mort.",
  "titre": "La traque des Assassins",
  "tri": 1760.5
 },
 {
  "annee": "1765",
  "ere": "revolutions",
  "id": "nouvelle-orleans-espagnole-aveline",
  "jeu": "liberation",
  "lieu": "Nouvelle-Orléans, Louisiane",
  "texte": "En 1765, la Louisiane passe sous domination espagnole et la Nouvelle-Orléans vit au rythme du commerce, des plantations et de l’esclavage. Aveline de Grandpré, fille d’un riche marchand français et d’une mère autrefois esclave, y mène une double vie d’Assassin. Elle protège les opprimés dans l’ombre, tout en cherchant qui tire les fils du pouvoir dans la colonie. La ville entière semble vivre sous un masque de fête et de peur.",
  "titre": "Aveline dans la Nouvelle-Orléans espagnole",
  "tri": 1765
 },
 {
  "annee": "vers 1766",
  "ere": "revolutions",
  "id": "trois-personas-aveline",
  "jeu": "liberation",
  "lieu": "Nouvelle-Orléans, Louisiane",
  "texte": "Aveline change d’apparence selon sa mission : dame élégante qui charme et écoute, esclave discrète qui passe inaperçue, ou Assassin armée qui frappe dans la nuit. Ces trois personas lui ouvrent des portes fermées aux autres, mais elles racontent aussi une identité éclatée entre deux mondes. Chacun de ses visages révèle une facette de la société coloniale qui l’entoure. Elle seule sait ce que chaque rôle lui coûte vraiment chaque jour.",
  "titre": "Les trois visages d’Aveline",
  "tri": 1766
 },
 {
  "annee": "vers 1769",
  "ere": "revolutions",
  "id": "agate-et-jeanne-bayou",
  "jeu": "liberation",
  "lieu": "Bayou, Louisiane",
  "texte": "Dans le bayou, Aveline retrouve son mentor Agaté, Assassin farouchement indépendant qui se méfie de tout le monde, y compris d’elle. Le nom de Jeanne, sa mère disparue, revient sans cesse dans les rumeurs et les souvenirs, sans qu’Aveline sache ce qu’elle est devenue. Ces zones d’ombre nourrissent son doute : on lui cache une part essentielle de sa propre histoire.",
  "titre": "Agaté, Jeanne et les secrets du bayou",
  "tri": 1769
 },
 {
  "annee": "1770",
  "ere": "revolutions",
  "id": "massacre-de-boston-1770",
  "jeu": "ac3",
  "lieu": "Boston, Amérique du Nord",
  "texte": "À Boston, la tension entre colons et soldats britanniques explose en 1770 : des coups de feu tuent plusieurs civils et enflamment la colonie. Le jeu suggère que le premier tir serait venu de Charles Lee, templier désireux de pousser les colons à la révolte. Connor, venu chercher un mentor, comprend que les Templiers attisent la colère du peuple pour mieux la contrôler.",
  "titre": "Le massacre de Boston",
  "tri": 1770
 },
 {
  "annee": "vers 1775",
  "ere": "revolutions",
  "id": "guerre-independance-connor",
  "jeu": "ac3",
  "lieu": "Lexington et Boston, Amérique du Nord",
  "texte": "Formé par Achilles, Connor prend le nom que son mentor lui donne et rejoint la lutte des patriotes contre la Couronne britannique. Il espère qu’une Amérique libre protégera aussi les terres de son peuple. De Lexington à Bunker Hill, il croise George Washington et découvre que la liberté promise ne vaudra pas forcément pour les nations autochtones. Son idéal de liberté se heurte déjà aux intérêts des colons.",
  "titre": "Connor dans la guerre d’Indépendance",
  "tri": 1775
 },
 {
  "annee": "1776",
  "ere": "revolutions",
  "id": "shay-versailles-boite-precurseurs",
  "jeu": "rogue",
  "lieu": "Versailles, France",
  "texte": "Des années après sa traque en Amérique, Shay poursuit en France la boîte des Précurseurs, un artefact capable de révéler d’anciens secrets. À Versailles, il retrouve l’Assassin Charles Dorian qui détient l’objet et l’élimine avant de s’en emparer. Shay croit encore protéger le monde, mais son geste laisse derrière lui un enfant témoin, marqué à vie. La boîte, elle, poursuivra son voyage entre des mains toujours convoiteuses.",
  "titre": "Shay à Versailles",
  "tri": 1776
 },
 {
  "annee": "1776",
  "ere": "revolutions",
  "id": "mort-pere-arno-versailles",
  "jeu": "unity",
  "lieu": "Versailles, France",
  "texte": "Le petit Arno Dorian attend son père dans le palais de Versailles, une montre à la main, sans savoir qu’il vient d’être assassiné non loin de là. L’enfant ignore tout des Assassins, des Templiers et de la boîte des Précurseurs au cœur du drame. Cette journée de 1776 décide pourtant de toute sa vie : orphelin, il grandira loin de la vérité.",
  "titre": "Un enfant seul à Versailles",
  "tri": 1776.1
 },
 {
  "annee": "vers 1776",
  "ere": "revolutions",
  "id": "arno-adopte-de-la-serre",
  "jeu": "unity",
  "lieu": "Versailles, France",
  "texte": "François de la Serre, grand maître templier de France, recueille Arno et l’élève comme son fils, aux côtés de sa fille Élise. Arno grandit donc dans la maison même de l’ordre ennemi de son père, sans le savoir. Entre Élise et lui naît un lien profond, fait de jeux d’enfants puis d’amour, que la guerre secrète viendra déchirer. Le secret de sa naissance attendra des années avant d’éclater enfin.",
  "titre": "Adopté par les de la Serre",
  "tri": 1776.5
 },
 {
  "annee": "1777",
  "ere": "revolutions",
  "id": "verite-mere-madeleine-aveline",
  "jeu": "liberation",
  "lieu": "Chichen Itza, Yucatán",
  "texte": "En suivant la piste des esclaves disparus jusqu’au Yucatán, Aveline découvre une vérité douloureuse sur sa mère Jeanne, vivante mais brisée par ce qu’elle a subi. Elle comprend aussi que Madeleine, sa belle-mère respectée, dirige en secret les Templiers de Louisiane. Tout ce qu’Aveline croyait de sa famille s’effondre, et sa quête devient personnelle autant que politique. Elle devra choisir entre la famille qu’elle aimait et la vérité.",
  "titre": "La vérité sur Jeanne et Madeleine",
  "tri": 1777
 },
 {
  "annee": "1777",
  "ere": "revolutions",
  "id": "liberation-nouvelle-orleans-aveline",
  "jeu": "liberation",
  "lieu": "Nouvelle-Orléans, Louisiane",
  "texte": "Aveline affronte Madeleine et déjoue son projet de contrôler la colonie par un réseau d’esclaves et de fidèles dévoués. Elle libère ceux qu’elle peut et refuse de devenir l’instrument de qui que ce soit, Assassin ou Templier. À la Nouvelle-Orléans, sa victoire reste discrète, mais elle prouve qu’une femme seule peut fissurer un système bâti sur l’oppression. Son nom circulera ensuite comme une rumeur d’espoir dans les plantations.",
  "titre": "Libération à la Nouvelle-Orléans",
  "tri": 1777.5
 },
 {
  "annee": "1781",
  "ere": "revolutions",
  "id": "mort-de-haytham",
  "jeu": "ac3",
  "lieu": "Fort George, New York",
  "texte": "Après une trêve fragile puis une rupture définitive, Connor affronte Haytham au fort George, à New York. Le père et le fils se battent pour deux visions du monde : l’ordre imposé des Templiers contre la liberté défendue par les Assassins. Connor tue Haytham en 1781, sans triomphe, conscient que leur famille n’aura jamais eu de chance de se réparer.",
  "titre": "Le père et le fils",
  "tri": 1781
 },
 {
  "annee": "1783",
  "ere": "revolutions",
  "id": "connor-enterre-amulette",
  "jeu": "ac3",
  "lieu": "Domaine Davenport, Amérique du Nord",
  "texte": "La guerre d’Indépendance s’achève, mais le village de Connor a été vendu et son peuple chassé vers l’ouest : la liberté américaine n’a pas tenu ses promesses. Connor enterre l’amulette des Précurseurs pour la soustraire aux convoitises, puis relève le domaine Davenport. Il y accueille artisans et voyageurs, posant les fondations d’une Confrérie américaine à reconstruire presque de zéro. L’avenir des Assassins américains commence dans cette patience obstinée et silencieuse.",
  "titre": "L’amulette enterrée, l’avenir à reconstruire",
  "tri": 1783
 },
 {
  "annee": "1789",
  "ere": "revolutions",
  "id": "prise-de-la-bastille-arno",
  "jeu": "unity",
  "lieu": "Paris, France",
  "texte": "Arno, accusé à tort du meurtre de François de la Serre, croupit à la Bastille lorsqu’éclate la Révolution française. Il s’évade le 14 juillet 1789 au milieu de la foule qui prend la forteresse, puis rejoint les Assassins pour retrouver les vrais coupables. Paris devient son terrain de chasse : une capitale en fièvre où chaque faction veut écrire l’avenir.",
  "titre": "La Bastille tombe",
  "tri": 1789
 },
 {
  "annee": "vers 1792",
  "ere": "revolutions",
  "id": "revolution-terreur-germain",
  "jeu": "unity",
  "lieu": "Paris, France",
  "texte": "Arno traque les Templiers qui manipulent la Révolution, pendant qu’Élise, devenue templière, poursuit sa propre vengeance contre le grand maître Germain. Leur amour survit mal à leurs serments contraires et aux excès de la Terreur qui approche. Arno comprend peu à peu que Germain veut purger son propre ordre pour le refonder, au prix d’un bain de sang parisien. Paris, elle, s’enfonce chaque mois davantage dans la violence et la suspicion.",
  "titre": "La Révolution dévore ses enfants",
  "tri": 1792
 },
 {
  "annee": "1794",
  "ere": "revolutions",
  "id": "mort-elise-temple",
  "jeu": "unity",
  "lieu": "Paris, France",
  "texte": "En 1794, Arno et Élise affrontent Germain dans le Temple, où une épée des Précurseurs déchaîne une énergie dévastatrice. Élise meurt dans ce combat, après avoir choisi sa vengeance jusqu’au bout malgré les supplications d’Arno. Il la porte hors des ruines, brisé, ayant perdu la personne qui comptait le plus et le sens même de sa quête. Leur histoire d’amour s’achève ainsi au cœur même de la Révolution.",
  "titre": "La mort d’Élise",
  "tri": 1794
 },
 {
  "annee": "vers 1794",
  "ere": "revolutions",
  "id": "arno-gardien-de-la-memoire",
  "jeu": "unity",
  "lieu": "Paris, France",
  "texte": "Après la mort d’Élise, Arno s’éloigne un temps de la Confrérie, rongé par la culpabilité et le vin. Il finit par revenir, non pour la gloire, mais pour veiller sur les traces du passé et empêcher que les artefacts des Précurseurs ne retombent entre de mauvaises mains. Sa rédemption est discrète : continuer à protéger Paris, et garder vivante la mémoire d’Élise.",
  "titre": "Arno, gardien de la mémoire",
  "tri": 1794.5
 },
 {
  "annee": "1841",
  "ere": "revolutions",
  "id": "arbaaz-amritsar-1841",
  "jeu": "chronicles-india",
  "lieu": "Amritsar, Inde",
  "texte": "En 1841, Arbaaz Mir, Assassin du Pendjab, veille sur Amritsar alors que l’Empire sikh vacille et que les Britanniques avancent leurs pions. Agile et discret, il traverse temples, marchés et palais en évitant les gardes. Sa mission le dépasse vite : derrière les tensions politiques, les Templiers cherchent un artefact ancien caché dans la région. Chaque toit d’Amritsar peut cacher un guet-apens ou une voie de fuite.",
  "titre": "Arbaaz Mir à Amritsar",
  "tri": 1841
 },
 {
  "annee": "1841",
  "ere": "revolutions",
  "id": "koh-i-noor-arbaaz",
  "jeu": "chronicles-india",
  "lieu": "Amritsar, Inde",
  "texte": "Le Koh-i-Noor, diamant légendaire du trésor sikh, attire toutes les convoitises, et le récit le présente prudemment comme bien plus qu’une simple pierre précieuse. Les Templiers veulent s’en emparer pour leur guerre secrète, tandis qu’Arbaaz doit les en empêcher. Entre mythe et artefact des Précurseurs, le diamant devient le cœur dangereux de sa mission. Qui le possède croit tenir un pouvoir que nul ne maîtrise vraiment.",
  "titre": "L’ombre du Koh-i-Noor",
  "tri": 1841.1
 },
 {
  "annee": "1841",
  "ere": "revolutions",
  "id": "compagnie-des-indes-arbaaz",
  "jeu": "chronicles-india",
  "lieu": "Pendjab, Inde",
  "texte": "La Compagnie britannique des Indes orientales étend son influence sur le Pendjab, par la diplomatie, l’argent et les armes. Parmi ses agents se cachent des Templiers, comme le général Sleeman, qui mêlent conquête coloniale et quête d’artefacts. Arbaaz doit déjouer leurs manœuvres sans exposer la Confrérie, dans un pays que l’Empire s’apprête à absorber. La colonisation avance ainsi masquée, derrière les contrats et les uniformes.",
  "titre": "La Compagnie des Indes avance",
  "tri": 1841.2
 },
 {
  "annee": "1841",
  "ere": "revolutions",
  "id": "protection-pyara-kaur",
  "jeu": "chronicles-india",
  "lieu": "Amritsar, Inde",
  "texte": "Arbaaz protège Pyara Kaur, la femme qu’il aime, prise dans les intrigues de la cour et les menaces des Templiers. Son combat n’est donc pas seulement celui de la Confrérie : il défend aussi une vie personnelle qu’il refuse de sacrifier. En déjouant le complot autour du Koh-i-Noor, il préserve Amritsar et gagne le droit d’espérer un avenir avec elle.",
  "titre": "Protéger Pyara Kaur",
  "tri": 1841.3
 },
 {
  "annee": "1868",
  "ere": "revolutions",
  "id": "arrivee-frye-londres-1868",
  "jeu": "syndicate",
  "lieu": "Londres, Angleterre",
  "texte": "En 1868, Jacob et Evie Frye, jumeaux Assassins élevés à Crawley, arrivent à Londres contre l’avis de leur Confrérie. La capitale de l’Empire britannique est tenue par les Templiers, qui contrôlent usines, banques et rues. Jacob veut libérer la ville par la force, Evie cherche l’artefact caché : leurs méthodes opposées feront leur force et leurs disputes. Londres industrielle, enfumée et immense, devient leur plus grand terrain de jeu.",
  "titre": "Les jumeaux Frye débarquent à Londres",
  "tri": 1868
 },
 {
  "annee": "1868",
  "ere": "revolutions",
  "id": "rooks-contre-blighters",
  "jeu": "syndicate",
  "lieu": "Londres, Angleterre",
  "texte": "Jacob fonde les Rooks, un gang de rue chargé de reprendre Londres quartier par quartier aux Blighters, les hommes de main des Templiers. Batailles de gangs, usines libérées et enfants arrachés au travail forcé rythment leur avancée. Mais diriger une armée des rues a un prix, et Jacob doit apprendre que libérer une ville ne se résume pas à cogner plus fort.",
  "titre": "Les Rooks contre les Blighters",
  "tri": 1868.1
 },
 {
  "annee": "1868",
  "ere": "revolutions",
  "id": "crawford-starrick-londres",
  "jeu": "syndicate",
  "lieu": "Londres, Angleterre",
  "texte": "Crawford Starrick, grand maître templier, tient Londres par l’industrie, la finance et la corruption des institutions. Les Frye démontent son réseau pièce par pièce, aidés par des alliés comme Alexander Graham Bell ou Charles Dickens. Chaque victoire rapproche Evie de l’artefact que Starrick convoite, et Jacob d’un affrontement direct avec l’homme qui se croit propriétaire de la capitale. Son empire tient autant par la peur que par l’argent des usines.",
  "titre": "Crawford Starrick, maître de Londres",
  "tri": 1868.2
 },
 {
  "annee": "1868",
  "ere": "revolutions",
  "id": "suaire-eden-buckingham",
  "jeu": "syndicate",
  "lieu": "Palais de Buckingham, Londres",
  "texte": "Le Suaire d’Éden, artefact des Précurseurs aux pouvoirs de guérison redoutables, repose dans une crypte sous le palais de Buckingham. Starrick tente de s’en emparer pendant un bal royal, et les jumeaux doivent l’arrêter sans provoquer un massacre. Ensemble, enfin coordonnés, Jacob et Evie déjouent son plan et mettent l’artefact à l’abri des Templiers. Le bal continue au-dessus, ignorant tout du drame qui vient de se jouer.",
  "titre": "Le Suaire d’Éden sous Buckingham",
  "tri": 1868.3
 },
 {
  "annee": "1868",
  "ere": "revolutions",
  "id": "adoubement-frye-victoria",
  "jeu": "syndicate",
  "lieu": "Londres, Angleterre",
  "texte": "Après la chute de Starrick, les jumeaux Frye reçoivent, dit-on, une reconnaissance exceptionnelle de la reine Victoria elle-même pour services rendus à la Couronne. L’honneur reste discret, presque secret, à l’image de leur guerre invisible. Londres respire un peu mieux, et Jacob et Evie, réconciliés, peuvent enfin regarder leur ville libérée depuis les toits. Peu de héros londoniens auront été aussi jeunes, ni aussi insaisissables.",
  "titre": "Reconnus par la Couronne",
  "tri": 1868.4
 },
 {
  "annee": "1918",
  "ere": "moderne",
  "id": "russie-revolution-tcheka-1918",
  "jeu": "chronicles-russia",
  "lieu": "Moscou, Russie",
  "texte": "La révolution a renversé l'ancien ordre et la guerre civile déchire le pays, tandis que la Tchéka, police politique du nouveau pouvoir, traque ses ennemis sans relâche. Dans ce chaos, l'Assassin Nikolaï Orelov continue de servir une Confrérie affaiblie, partagé entre son devoir et le désir de protéger les siens. Chaque mission peut devenir un piège, car les rues surveillées ne pardonnent ni l'hésitation ni la compassion.",
  "titre": "La Russie bascule, l'ombre veille",
  "tri": 1918
 },
 {
  "annee": "1918",
  "ere": "moderne",
  "id": "boite-precurseurs-russie-1918",
  "jeu": "chronicles-russia",
  "lieu": "Iekaterinbourg, Russie",
  "texte": "Nikolaï est envoyé récupérer un artefact ancien, une boîte liée aux Précurseurs, tombée entre les mains de la famille impériale déchue. L'objet attire toutes les convoitises, car il semble garder la trace de mémoires et de savoirs qui dépassent l'entendement humain. Pour les Assassins comme pour leurs ennemis, le laisser circuler librement reviendrait à offrir une arme silencieuse à qui saurait l'ouvrir.",
  "titre": "La boîte des Précurseurs",
  "tri": 1918.2
 },
 {
  "annee": "1918",
  "ere": "moderne",
  "id": "anastasia-sauvee-1918",
  "jeu": "chronicles-russia",
  "lieu": "Iekaterinbourg, Russie",
  "texte": "Au milieu du drame qui frappe les Romanov, Nikolaï croise le destin d'Anastasia, jeune survivante que d'autres voudraient utiliser pour ce qu'elle a vu ou touché. Il choisit de la protéger plutôt que de la traiter comme une simple clé vivante vers l'artefact. Ce geste humain complique sa mission, mais il rappelle que la Confrérie défend d'abord des vies, pas seulement des secrets.",
  "titre": "Anastasia, l'enfant des ruines",
  "tri": 1918.4
 },
 {
  "annee": "1918",
  "ere": "moderne",
  "id": "fuite-nikolai-orelov-1918",
  "jeu": "chronicles-russia",
  "lieu": "Russie, vers l'exil",
  "texte": "Poursuivi par des forces qui veulent l'artefact autant que le silence des témoins, Nikolaï doit fuir et accepter des pertes douloureuses pour mettre les survivants à l'abri. Son histoire se referme loin de la gloire, dans l'amertume d'un homme qui a trop donné à une cause secrète. Elle laisse pourtant une trace durable : même brisé, un Assassin peut encore choisir qui il refuse d'abandonner.",
  "titre": "La fuite et le prix du devoir",
  "tri": 1918.6
 },
 {
  "annee": "vers 1937",
  "ere": "moderne",
  "id": "fondation-abstergo-1937",
  "jeu": null,
  "lieu": "États-Unis",
  "texte": "Au XXe siècle, les Templiers comprennent que le pouvoir ne se prend plus seulement par les armes ou les couronnes, mais aussi par l'industrie, la recherche et l'image publique. Abstergo Industries naît dans ce contexte comme leur façade moderne, présentable et respectable aux yeux du monde. Derrière les laboratoires et les bureaux, l'ancien objectif demeure : guider l'humanité, qu'elle le veuille ou non, vers un ordre contrôlé.",
  "titre": "Abstergo, le nouveau visage",
  "tri": 1937
 },
 {
  "annee": "seconde moitié du XXe siècle",
  "ere": "moderne",
  "id": "templiers-ere-corporate",
  "jeu": null,
  "lieu": "Monde entier",
  "texte": "Pendant des décennies, l'influence templière se diffuse dans les entreprises, les technologies et les sphères de décision, loin des champs de bataille d'autrefois. Les Assassins, eux, survivent en cellules discrètes, affaiblis mais jamais totalement effacés. La guerre secrète change de forme : il ne s'agit plus seulement de tuer un tyran, mais d'empêcher qu'un système entier décide à la place des peuples.",
  "titre": "L'empire discret des Templiers",
  "tri": 1960
 },
 {
  "annee": "1987",
  "ere": "moderne",
  "id": "naissance-desmond-miles-1987",
  "jeu": null,
  "lieu": "États-Unis",
  "texte": "Desmond Miles naît au sein d'une communauté d'Assassins vivant à l'écart du monde, élevée dans la méfiance envers Abstergo et dans le souvenir des ancêtres. Son enfance est faite d'entraînement, de règles strictes et d'histoires de guerre secrète qu'il peine à prendre au sérieux. Sans le savoir, il porte en lui un héritage génétique exceptionnel, convoité par ceux qui cherchent les secrets des Précurseurs.",
  "titre": "Un enfant de la Confrérie",
  "tri": 1987
 },
 {
  "annee": "années 2000",
  "ere": "moderne",
  "id": "animus-developpement-annees-2000",
  "jeu": null,
  "lieu": "Laboratoires Abstergo",
  "texte": "Abstergo développe l'Animus, une machine capable de relire les souvenirs inscrits dans l'ADN d'un sujet et de les revivre à travers ses ancêtres. Présentée comme un outil de recherche, elle devient vite un instrument d'interrogatoire et de chasse aux artefacts anciens. En transformant le passé en territoire explorable, les Templiers obtiennent une avance terrible, mais aussi une dépendance dangereuse envers des mémoires qu'ils ne maîtrisent pas entièrement.",
  "titre": "L'Animus ouvre les mémoires",
  "tri": 2005
 },
 {
  "annee": "années 2000",
  "ere": "moderne",
  "id": "desmond-fuite-barman",
  "jeu": null,
  "lieu": "New York, États-Unis",
  "texte": "Adolescent, Desmond fuit la communauté qui l'a élevé et tente de mener une vie ordinaire, loin des serments et des entraînements. Il devient barman, multiplie les petits boulots et les fausses pistes pour ne pas être retrouvé, par les Assassins comme par Abstergo. Cette liberté fragile repose sur un mensonge : on ne quitte pas facilement une guerre qui coule déjà dans son sang.",
  "titre": "Le barman qui voulait oublier",
  "tri": 2006
 },
 {
  "annee": "2012",
  "ere": "moderne",
  "id": "capture-desmond-abstergo-2012",
  "jeu": null,
  "lieu": "Laboratoire Abstergo",
  "texte": "En 2012, Abstergo retrouve Desmond et l'enlève pour le placer dans l'Animus, à la recherche des souvenirs de son ancêtre Altaïr et d'objets des Précurseurs. Prisonnier dans un laboratoire aseptisé, il découvre que les histoires de son enfance étaient vraies, et bien plus proches qu'il ne l'imaginait. Chaque plongée dans le passé le rapproche d'une vérité que ses ravisseurs veulent s'approprier avant la fin du monde annoncée.",
  "titre": "Capturé par Abstergo",
  "tri": 2012
 },
 {
  "annee": "2012",
  "ere": "moderne",
  "id": "evasion-lucy-effet-saignement-2012",
  "jeu": null,
  "lieu": "Italie",
  "texte": "Lucy Stillman, infiltrée chez Abstergo, aide Desmond à s'échapper et le conduit auprès d'une petite cellule d'Assassins modernes. Là, il retourne volontairement dans l'Animus pour revivre la vie d'Ezio et apprendre en quelques jours ce qu'une formation prend des années à transmettre. Mais l'effet de saignement brouille les frontières : gestes, réflexes et visions du passé commencent à envahir son présent.",
  "titre": "L'évasion et l'effet de saignement",
  "tri": 2012.3
 },
 {
  "annee": "2012",
  "ere": "moderne",
  "id": "mort-lucy-junon-2012",
  "jeu": null,
  "lieu": "Rome, Italie",
  "texte": "Sous un temple ancien, Desmond touche un artefact et Junon, entité des Précurseurs, prend brièvement le contrôle de son corps. Impuissant, il est contraint de frapper Lucy, son alliée et amie, qui meurt sans qu'il ait pu choisir. Ce moment brise quelque chose en lui : les Isu ne sont pas de simples ruines, et leur volonté peut encore écraser celle des humains.",
  "titre": "La main forcée de Junon",
  "tri": 2012.6
 },
 {
  "annee": "décembre 2012",
  "ere": "moderne",
  "id": "temple-new-york-2012",
  "jeu": null,
  "lieu": "New York, États-Unis",
  "texte": "Guidés par les souvenirs de Connor et par les indices laissés par les Précurseurs, Desmond et ses compagnons atteignent un immense temple caché près de New York. L'endroit abrite un dispositif censé protéger la Terre d'une éruption solaire imminente, comme celle qui avait jadis anéanti la civilisation des Isu. Mais chaque porte ouverte révèle aussi la prison d'une volonté ancienne qui attendait son heure.",
  "titre": "Le temple sous New York",
  "tri": 2012.85
 },
 {
  "annee": "21 décembre 2012",
  "ere": "moderne",
  "id": "sacrifice-desmond-21-decembre-2012",
  "jeu": null,
  "lieu": "New York, États-Unis",
  "texte": "Le 21 décembre 2012, face à l'éruption solaire qui menace la planète, Desmond accepte le choix que Junon lui impose : activer le dispositif au prix de sa propre vie. Il sauve ainsi des milliards d'inconnus, lui qui avait fui toute sa jeunesse le destin qu'on lui avait préparé. Son sacrifice met fin à la menace immédiate, mais il ouvre une ère nouvelle, plus incertaine encore.",
  "titre": "Le sacrifice de Desmond",
  "tri": 2012.9
 },
 {
  "annee": "21 décembre 2012",
  "ere": "moderne",
  "id": "junon-liberee-2012",
  "jeu": null,
  "lieu": "New York, États-Unis",
  "texte": "En activant le temple, Desmond libère aussi Junon, dont la conscience avait survécu enfermée dans les machines des Précurseurs. Libre de circuler dans les réseaux et de chercher un nouveau corps, elle devient une menace d'un genre inédit, ni tout à fait vivante ni vraiment morte. Assassins et Templiers comprennent alors qu'ils ne sont plus seuls à jouer la partie pour l'avenir de l'humanité.",
  "titre": "Junon libérée",
  "tri": 2012.95
 },
 {
  "annee": "2013",
  "ere": "moderne",
  "id": "abstergo-entertainment-2013",
  "jeu": null,
  "lieu": "Montréal, Canada",
  "texte": "Après la mort de Desmond, Abstergo exploite ses souvenirs génétiques à travers sa branche divertissement, qui transforme les vies d'ancêtres en expériences vendables au grand public. Derrière les jeux et les films, l'entreprise continue de fouiller le passé à la recherche d'artefacts et d'informations utiles. Le passé devient un marché, et chaque nouvel utilisateur de l'Animus peut, sans le savoir, travailler pour les Templiers.",
  "titre": "Les mémoires deviennent un produit",
  "tri": 2013
 },
 {
  "annee": "2013 et après",
  "ere": "moderne",
  "id": "sages-aita-reincarnations",
  "jeu": null,
  "lieu": "Monde entier",
  "texte": "On découvre peu à peu que certains humains, surnommés les Sages, portent en eux des fragments de la mémoire d'Aita, un Précurseur lié à Junon. Ces réincarnations imparfaites naissent à différentes époques, parfois sans comprendre les voix et les souvenirs qui les hantent. Pour Abstergo comme pour les fidèles de Junon, retrouver un Sage peut rapprocher le retour complet d'une conscience ancienne dans un corps humain.",
  "titre": "Les Sages, échos d'Aita",
  "tri": 2013.3
 },
 {
  "annee": "2013 et après",
  "ere": "moderne",
  "id": "erudito-resistance-numerique",
  "jeu": null,
  "lieu": "Réseaux numériques",
  "texte": "Face à la machine Abstergo, une résistance numérique se manifeste sous le nom d'Erudito, collectif mystérieux qui pirate, fuit des informations et avertit ceux qui veulent bien écouter. Ses messages rappellent que les employés, les joueurs et les sujets de l'Animus ne sont pas de simples rouages consentants. Dans un monde de surveillance, la vérité circule désormais par des failles, des copies et des pseudonymes.",
  "titre": "Erudito, la voix dans les réseaux",
  "tri": 2013.6
 },
 {
  "annee": "années 2010",
  "ere": "moderne",
  "id": "instruments-premiere-volonte",
  "jeu": null,
  "lieu": "Monde entier",
  "texte": "La libération de Junon inspire un culte discret, les Instruments de la Première Volonté, qui voient en elle une déesse revenue guider l'humanité. Certains de ses fidèles infiltrent même les rangs templiers, brouillant encore les frontières entre les camps. Leur rêve est radical : rendre aux Isu la place qu'ils occupaient jadis, au prix de la liberté humaine que les Assassins prétendent défendre.",
  "titre": "Les Instruments de la Première Volonté",
  "tri": 2014
 },
 {
  "annee": "2017",
  "ere": "moderne",
  "id": "layla-egypte-bayek-2017",
  "jeu": "origins",
  "lieu": "Égypte",
  "texte": "Layla Hassan, ancienne employée d'Abstergo devenue fugitive, mène une expédition clandestine en Égypte à la recherche de traces anciennes. Elle y découvre les restes de Bayek de Siwa et revit, grâce à un Animus modifié, la naissance de ceux qui deviendront les Assassins. Cette rencontre avec les origines change sa vie : de chercheuse en fuite, elle devient une alliée précieuse, mais traquée, de la Confrérie moderne.",
  "titre": "Layla découvre Bayek",
  "tri": 2017
 },
 {
  "annee": "2018",
  "ere": "moderne",
  "id": "layla-baton-hermes-atlantis-2018",
  "jeu": "odyssey",
  "lieu": "Grèce",
  "texte": "En suivant la piste de Kassandra, la porteuse d'aigle de la Grèce antique, Layla retrouve le bâton d'Hermès, artefact des Précurseurs aux pouvoirs troublants, lié aux secrets d'Atlantis. L'objet prolonge la vie, aiguise l'esprit, mais semble aussi user celle qui le porte et l'isoler de ses proches. Layla s'enfonce dans les mystères des Isu, au risque de perdre pied dans le présent.",
  "titre": "Le bâton d'Hermès et Atlantis",
  "tri": 2018
 },
 {
  "annee": "2018",
  "ere": "moderne",
  "id": "mort-victoria-2018",
  "jeu": "odyssey",
  "lieu": "Grèce",
  "texte": "L'obsession de Layla pour l'artefact et les visions d'Atlantis tend ses relations avec Victoria, son amie et soutien le plus proche. Leur confrontation tourne au drame, et Victoria meurt dans des circonstances qui laissent Layla rongée par la culpabilité. Ce deuil marque un tournant sombre : chercher la vérité des Précurseurs peut coûter exactement ce qui rendait la quête humaine.",
  "titre": "La perte de Victoria",
  "tri": 2018.5
 },
 {
  "annee": "2020",
  "ere": "moderne",
  "id": "liberation-basim-2020",
  "jeu": "valhalla",
  "lieu": "Temple des Précurseurs",
  "texte": "En explorant les souvenirs d'Eivor, Layla atteint un temple des Précurseurs où repose, depuis des siècles, le corps de Basim Ibn Ishaq. Le dispositif qui le maintenait entre vie et mort s'ouvre, et Basim revient dans le monde moderne avec ses souvenirs, ses rancunes et ses plans. Un homme du IXe siècle, porteur d'un héritage bien plus ancien, marche désormais parmi nous.",
  "titre": "Basim revient dans le monde",
  "tri": 2020
 },
 {
  "annee": "2020",
  "ere": "moderne",
  "id": "layla-desmond-lecteur-2020",
  "jeu": "valhalla",
  "lieu": "Temple des Précurseurs",
  "texte": "Layla choisit de rester liée au temple et à ses calculs immenses, chargés de prévoir et d'équilibrer les catastrophes à venir. Dans cet espace hors du temps, elle rejoint une présence familière, celle de Desmond, devenu une sorte de Lecteur veillant lui aussi sur les fils du possible. Leur veille silencieuse protège le monde, mais les éloigne définitivement de la vie qu'ils auraient pu mener.",
  "titre": "Les gardiens des calculs",
  "tri": 2020.5
 },
 {
  "annee": "aujourd'hui",
  "ere": "moderne",
  "id": "basim-libre-monde-moderne",
  "jeu": null,
  "lieu": "Monde moderne",
  "texte": "Basim évolue désormais librement dans le monde moderne, en contact avec des Assassins qui ignorent encore l'ampleur de ce qu'il cherche vraiment. Il connaît les anciennes guerres, les secrets des Isu et les faiblesses des deux camps, ce qui en fait un allié précieux autant qu'un danger. Son retour prouve que le passé ne reste jamais enterré lorsqu'il a appris à attendre.",
  "titre": "Basim libre, intention inconnue",
  "tri": 2026
 },
 {
  "annee": "aujourd'hui",
  "ere": "moderne",
  "id": "guerre-secrete-toujours-en-cours",
  "jeu": null,
  "lieu": "Monde entier",
  "texte": "Assassins et Templiers poursuivent leur affrontement dans l'ombre des entreprises, des réseaux et des gouvernements, sans que le grand public en soupçonne l'existence. Les artefacts des Précurseurs restent recherchés, les mémoires génétiques exploitées, et chaque camp recrute de nouvelles générations. Rien n'est réglé : la question posée depuis des millénaires, liberté ou contrôle, continue de décider du sort des humains.",
  "titre": "La guerre secrète continue",
  "tri": 2026.1
 },
 {
  "annee": "aujourd'hui",
  "ere": "moderne",
  "id": "equilibre-fragile-assassins-templiers-isu",
  "jeu": null,
  "lieu": "Monde entier",
  "texte": "Aujourd'hui, trois forces se font face sans qu'aucune ne l'emporte durablement : les Assassins et leur défense du libre arbitre, les Templiers et leur rêve d'ordre, et l'héritage des Isu, toujours capable de ressurgir. Junon, Basim, les Sages et les artefacts épars rappellent que les anciens dieux n'ont peut-être jamais vraiment disparu. L'équilibre tient, fragile, tant que quelqu'un accepte encore de veiller dans l'ombre.",
  "titre": "Un équilibre fragile",
  "tri": 2026.2
 }
];

// ===== A partir d'ici, ce n'est plus des donnees : c'est la logique qui affiche =====
// On va chercher les elements de la page par leur id : #frise-evenements
// (la zone des cartes), #compteur-frise (le texte "X / 146 evenements"),
// #recherche-frise (le champ de recherche).
// let ereActive = l'ere choisie par les boutons de filtre ; elle change au clic.
const zoneFrise = document.getElementById("frise-evenements");
const compteurFrise = document.getElementById("compteur-frise");
const rechercheFrise = document.getElementById("recherche-frise");
let ereActive = "toutes";

// Petite fonction outil : enleve les accents et passe en minuscules,
// pour que la recherche trouve "Égypte" quand on tape "egypte".
// return = elle rend le texte nettoye a celui qui l'a appelee.
function sansAccents(texte) {
    return texte.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

// La couleur d'un evenement : celle de son jeu s'il en a un, sinon celle de son ere.
// if = si la condition est vraie ; && = les deux conditions doivent etre vraies.
function couleurEvenement(evt) {
    if (evt.jeu && JEUX_FRISE[evt.jeu]) return JEUX_FRISE[evt.jeu].couleur;
    return ERES[evt.ere].couleur;
}

// LA fonction centrale : elle recalcule les evenements visibles (filtre par ere
// + recherche), puis redessine toute la frise dans #frise-evenements.
// Appelee au chargement, a chaque clic de filtre et a chaque lettre tapee.
function afficherFrise() {
//    Le mot cherche, nettoye (sans accents, sans espaces autour : trim).
    const mot = sansAccents(rechercheFrise.value.trim());
//    filter = garde seulement les evenements qui passent les tests :
//    bonne ere (ou "toutes"), et mot present dans le titre, le texte, le lieu,
//    l'annee ou le nom du jeu. !== = different de ; !mot = aucun mot tape.
    const visibles = EVENEMENTS.filter(evt => {
        if (ereActive !== "toutes" && evt.ere !== ereActive) return false;
        if (!mot) return true;
        const jeuNom = evt.jeu ? JEUX_FRISE[evt.jeu].titre : "";
        return sansAccents(evt.titre + " " + evt.texte + " " + evt.lieu + " " + evt.annee + " " + jeuNom).includes(mot);
    });
//    On met a jour le compteur affiche. textContent = on remplace juste le texte.
    compteurFrise.textContent = visibles.length + " / " + EVENEMENTS.length + " événements";
//    On prepare le HTML a afficher dans une boite let qui grossit morceau par
//    morceau (html += ... veut dire "ajoute a la suite"). ereCourante retient
//    l'ere en cours pour savoir quand inserer un titre d'ere ; compteurImages
//    compte les images deja placees.
    let html = "";
    let ereCourante = "";
    let compteurImages = 0;
//    Pour chaque evenement visible (forEach, avec son numero index) :
//    - tous les 4 evenements, une illustration de son ere (IMAGES_FRISE, charge
//      avant ce fichier), alternee gauche/droite ;
//    - quand l'ere change, un bandeau avec le nom de l'ere (.frise-ere) ;
//    - la carte de l'evenement (.frise-carte), alternee gauche/droite,
//      avec annee, titre, lieu, texte et lien vers le jeu (ou "Memoire du present").
//    Le ? : veut dire "si... alors... sinon..." ; % donne le reste d'une division
//    (index % 2 === 0 = index pair). data-ere / data-rang rangent des infos
//    dans le HTML pour la rotation des images plus bas (lus avec dataset).
    visibles.forEach((evt, index) => {
        // Une image generee tous les 4 evenements, alternee gauche / droite,
        // dans le flux de la frise : on la decouvre en descendant.
        if (index > 0 && index % 4 === 0) {
            const coteImage = compteurImages % 2 === 0 ? "gauche" : "droite";
            const pool = IMAGES_FRISE.filter(img => img.ere === evt.ere);
            const premiere = pool[compteurImages % pool.length];
            html += '<figure class="frise-image ' + coteImage + '" data-ere="' + evt.ere + '" data-rang="' + compteurImages + '" style="--evt:' + ERES[evt.ere].couleur + '">'
                + '<div class="frise-point"></div>'
                + '<img src="' + premiere.image + '" alt="' + premiere.titre + '">'
                + '<figcaption>' + ERES[evt.ere].nom + ' — ' + premiere.titre + '</figcaption>'
                + '</figure>';
            compteurImages++;
        }
        if (evt.ere !== ereCourante) {
            ereCourante = evt.ere;
            html += '<div class="frise-ere" style="--evt:' + ERES[evt.ere].couleur + '"><span>' + ERES[evt.ere].nom + '</span></div>';
        }
        const cote = index % 2 === 0 ? "gauche" : "droite";
        const lienJeu = evt.jeu
            ? '<a class="frise-jeu" href="jeu.html?id=' + evt.jeu + '">' + JEUX_FRISE[evt.jeu].titre + ' \u2192</a>'
            : '<span class="frise-jeu frise-jeu-rien">Mémoire du présent</span>';
        html += '<article class="frise-carte ' + cote + '" style="--evt:' + couleurEvenement(evt) + '">'
            + '<div class="frise-point"></div>'
            + '<p class="frise-annee">' + evt.annee + '</p>'
            + '<h3>' + evt.titre + '</h3>'
            + '<p class="frise-lieu">' + evt.lieu + '</p>'
            + '<p class="frise-texte">' + evt.texte + '</p>'
            + lienJeu
            + '</article>';
    });
//    On pose tout le HTML fabrique dans la page d'un coup (innerHTML),
//    ou un message si aucun evenement ne correspond (|| = ou bien).
//    Puis on relance l'observation des cartes et la rotation des images.
    zoneFrise.innerHTML = html || '<p class="frise-vide">Aucun événement trouvé dans les archives.</p>';
    observerCartes();
    if (typeof lancerRotationImages === 'function') lancerRotationImages();
}

// Apparition douce au defilement : chaque carte recoit la classe "visible"
// quand elle entre dans l'ecran (IntersectionObserver = guetteur de visibilite).
// Si le navigateur ne connait pas cet outil, on montre tout d'un coup.
// querySelectorAll cherche par classe CSS ; classList.add ajoute une classe.
function observerCartes() {
    const cartes = zoneFrise.querySelectorAll(".frise-carte, .frise-ere, .frise-image");
    if (!("IntersectionObserver" in window)) {
        cartes.forEach(c => c.classList.add("visible"));
        return;
    }
    const observateur = new IntersectionObserver(entrees => {
        entrees.forEach(entree => {
            if (entree.isIntersecting) {
                entree.target.classList.add("visible");
                observateur.unobserve(entree.target);
            }
        });
    }, { threshold: 0.12 });
    cartes.forEach(c => observateur.observe(c));
}

// Clic sur un bouton d'ere (.filtre-ere) : on enleve "actif" de tous les boutons,
// on le met sur celui clique, on retient son ere (data-ere, lu avec dataset.ere),
// puis on reaffiche la frise. addEventListener = ecouter le clic.
document.querySelectorAll(".filtre-ere").forEach(bouton => {
    bouton.addEventListener("click", () => {
        document.querySelectorAll(".filtre-ere").forEach(b => b.classList.remove("actif"));
        bouton.classList.add("actif");
        ereActive = bouton.dataset.ere;
        afficherFrise();
    });
});
// A chaque lettre tapee dans la recherche (evenement "input"), on reaffiche.
rechercheFrise.addEventListener("input", afficherFrise);

// La ligne centrale de la frise (#frise-remplissage) se remplit en rouge et or
// au fur et a mesure qu'on descend dans #frise-zone : on calcule la part
// deja defilee (entre 0 et 1) et on regle la hauteur en pourcentage.
// On ecoute le defilement (scroll) et le redimensionnement (resize) de la fenetre.
// La ligne centrale se remplit en rouge et or au fil du defilement.
const remplissage = document.getElementById("frise-remplissage");
function majRemplissage() {
    const zone = document.getElementById("frise-zone");
    const rect = zone.getBoundingClientRect();
    const hauteurEcran = window.innerHeight;
    const avance = Math.min(1, Math.max(0, (hauteurEcran * 0.65 - rect.top) / rect.height));
    remplissage.style.height = (avance * 100) + "%";
}
window.addEventListener("scroll", majRemplissage, { passive: true });
window.addEventListener("resize", majRemplissage);


// Rotation des illustrations : chaque image .frise-image change toutes les
// 20 secondes environ, en fondu (classe "fondu"), decalee selon sa place
// pour ne pas tout changer en meme temps. setInterval = repeter toutes les
// X millisecondes ; setTimeout = faire une fois apres X millisecondes.
// Les anciens minuteurs sont arretes (clearInterval) avant d'en relancer,
// car la frise est redessinee a chaque recherche/filtre.
// Chaque image de la frise change toutes les 20 secondes, en fondu,
// decalee selon sa place pour ne pas tout changer en meme temps.
const minuteursImages = [];
function lancerRotationImages() {
    minuteursImages.forEach(m => clearInterval(m));
    minuteursImages.length = 0;
    zoneFrise.querySelectorAll(".frise-image").forEach(slot => {
        const pool = IMAGES_FRISE.filter(img => img.ere === slot.dataset.ere);
        if (pool.length < 2) return;
        let rang = parseInt(slot.dataset.rang, 10) % pool.length;
        const img = slot.querySelector("img");
        const legende = slot.querySelector("figcaption");
        const minuteur = setInterval(() => {
            rang = (rang + 1) % pool.length;
            img.classList.add("fondu");
            setTimeout(() => {
                img.src = pool[rang].image;
                img.alt = pool[rang].titre;
                legende.textContent = ERES[slot.dataset.ere].nom + ' — ' + pool[rang].titre;
                img.classList.remove("fondu");
            }, 900);
        }, 20000 + (parseInt(slot.dataset.rang, 10) % 5) * 1700);
        minuteursImages.push(minuteur);
    });
}

// Demarrage de la page : premier affichage de la frise, lancement de la
// rotation des images, et premier calcul du remplissage de la ligne.
afficherFrise();
lancerRotationImages();
majRemplissage();
