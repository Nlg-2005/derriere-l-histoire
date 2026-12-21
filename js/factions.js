/*
  Ce fichier contient les 31 factions, leurs combattants et l'affichage de chaque faction au clic.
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
// Il sert a html/factions.html, charge dans cet ordre dans le HTML :
//   1) js/images-factions-data.js (les illustrations), 2) CE fichier,
//   3) js/effets-globaux.js.
// Le fichier a deux parties : d'abord les DONNEES (les 31 factions),
// ensuite la LOGIQUE qui affiche (boutons + fiche d'une faction).
// La frontiere est marquee plus bas par un gros commentaire.
// [ ] = un tableau (une liste). { } = un objet (une fiche avec des champs nommes).
// Une fiche de faction ressemble a ceci (une par faction, 31 en tout) :
//   id = identifiant technique sans accents (ex. "confrerie-assassins") :
//        il sert a retrouver l'illustration dans IMAGES_FACTIONS.
//   nom = le nom affiche. devise = la phrase de la faction, affichee sur l'image.
//   deviseFormulee = true/false (vrai/faux) : la devise est-elle une vraie citation
//        formulee dans les jeux ? (information rangee dans la fiche).
//   couleur / couleurSecondaire = les couleurs de la faction (codes CSS "#...").
//   presentation / histoire = listes [ ] de paragraphes (un texte = un paragraphe).
//   organisation = un texte decrivant comment la faction est organisee.
//   jeux = liste d'id de jeux ou on croise cette faction (liens vers jeu.html?id=...).
//   soldats = liste des combattants/membres : chacun est une petite fiche
//        { nom, role, description } affichee en carte dans "Combattants et membres".
// Pas besoin d'un commentaire par faction : elles ont toutes la meme forme.
// ============================================================
/* Page Factions — Derrière l'Histoire */
const FACTIONS = [
 {
  "couleur": "#c8102e",
  "couleurSecondaire": "#f2ede4",
  "devise": "Rien n’est vrai, tout est permis",
  "deviseFormulee": false,
  "histoire": [
   "Bien avant de porter ce nom, leurs ancêtres spirituels formaient les Ceux qu’on ne voit pas, nés en Égypte antique pour traquer l’Ordre des Anciens qui étouffait le pays. De Bagdad à Masyaf, puis de Florence à Londres, la Confrérie s’est réinventée à chaque siècle : forteresses de montagne, bureaux cachés dans les capitales, réseaux de recrues formées par des mentors comme Altaïr Ibn-La’Ahad ou Ezio Auditore. Chaque époque a laissé sa marque, ses héros et ses erreurs, parfois très lourdes.",
   "À l’époque moderne, la Confrérie a été presque anéantie par la purge menée par Abstergo, qui a traqué ses cellules dans le monde entier. Il n’en reste que de petits groupes dispersés, aidés par des alliés et par des descendants capables de revivre les souvenirs de leurs ancêtres grâce à l’Animus. Affaiblis, sans grande base ni armée, les Assassins d’aujourd’hui continuent pourtant le même combat : empêcher que les artefacts des anciennes civilisations, les Fragments d’Éden, ne tombent entre des mains prêtes à asservir l’humanité entière. Chaque génération doit donc réapprendre les mêmes leçons, souvent dans la douleur, sans jamais renoncer à l’idée que la liberté vaut ce prix."
  ],
  "id": "confrerie-assassins",
  "jeux": [
   "ac1",
   "ac2",
   "brotherhood",
   "revelations",
   "ac3",
   "liberation",
   "black-flag",
   "freedom-cry",
   "rogue",
   "unity",
   "syndicate",
   "chronicles-china",
   "chronicles-india",
   "chronicles-russia",
   "origins",
   "valhalla",
   "mirage"
  ],
  "nom": "Confrérie des Assassins",
  "organisation": "Chaque branche est dirigée par un Mentor, entouré de Maîtres Assassins qui forment les recrues et choisissent les cibles. Les novices apprennent d’abord la patience, l’escalade, la discrétion et le maniement des armes avant de recevoir leur lame secrète. La Confrérie recrute des orphelins, des révoltés, des artisans ou des nobles déçus : ce qui compte, c’est la conviction, pas la naissance. Ses méthodes privilégient l’infiltration, l’espionnage et l’assassinat ciblé plutôt que les batailles rangées, qu’elle perdrait presque toujours. Cette souplesse explique leur survie : même réduite à quelques personnes, une cellule peut recommencer presque de zéro.",
  "presentation": [
   "La Confrérie des Assassins rassemble des hommes et des femmes qui ont choisi de défendre la liberté des peuples contre toute domination, qu’elle vienne d’un tyran, d’une armée ou d’une idée imposée par la force. Dissimulés dans la foule, vêtus de blanc et de rouge selon les époques, ils frappent rarement au hasard : leur cible est presque toujours une personne dont le pouvoir écrase les autres. Leur lame secrète, cachée sous l’avant-bras, est devenue le symbole de cette guerre silencieuse menée dans l’ombre des villes.",
   "Leur credo repose sur trois règles simples : ne pas verser le sang d’innocents, rester discret, et ne jamais compromettre la Confrérie. Derrière ces règles se cache une conviction profonde : aucun ordre durable ne peut naître de la peur, et chaque être humain doit pouvoir choisir sa vie. Cette vision les oppose depuis des siècles à l’Ordre des Templiers, qui rêve au contraire d’un monde guidé et contrôlé. Les Assassins ne cherchent ni trônes ni richesses ; ils acceptent d’être oubliés, pourvu que les autres restent libres. C’est ce choix, répété génération après génération, qui fait leur force et leur solitude."
  ],
  "soldats": [
   {
    "description": "Le novice porte une tenue simple, souvent une tunique claire et une capuche qui masque son visage, sans les ornements des Assassins confirmés. Il s’entraîne à l’épée courte, aux couteaux de lancer et surtout à courir sur les toits sans se faire repérer. En combat, il reste prudent, cherche à fuir plutôt qu’à tenir tête à un soldat entraîné, car sa première leçon est de survivre pour apprendre.",
    "nom": "Novice",
    "role": "Recrue en formation, encore tenue à l’écart des missions les plus dangereuses."
   },
   {
    "description": "Reconnaissable à sa capuche pointue, sa ceinture rouge et sa lame secrète au poignet, l’Assassin confirmé se fond dans la foule avant de frapper. Il manie aussi bien l’épée que la dague, les bombes fumigènes ou l’arbalète selon l’époque. Sa façon de combattre repose sur la surprise : une cible éliminée en silence, puis une fuite rapide par les toits, comme Ezio Auditore dans les rues de Florence.",
    "nom": "Assassin confirmé",
    "role": "Agent de terrain chargé des infiltrations et des assassinats ciblés."
   },
   {
    "description": "Le Maître Assassin porte souvent une armure légère renforcée, des protections de cuir ou de métal et plusieurs armes visibles, signe qu’il n’a plus besoin de se cacher autant. Expérimenté, il peut affronter plusieurs gardes à la fois grâce à des contres précis et à une lecture parfaite du terrain. Altaïr Ibn-La’Ahad, devenu Maître puis Mentor, illustre ce rang : redouté au combat, mais aussi chargé de transmettre le credo.",
    "nom": "Maître Assassin",
    "role": "Vétéran qui commande une cellule locale et forme les nouvelles recrues."
   },
   {
    "description": "Le Mentor n’est pas toujours le meilleur combattant, mais c’est lui qui décide des cibles, des alliances et des sacrifices nécessaires. Sa tenue reflète souvent la culture de sa région, du manteau de Masyaf aux habits discrets des mentors modernes. En cas d’attaque, il défend les siens avec l’expérience de toute une vie, mais sa vraie arme reste le jugement : savoir quand frapper, et surtout quand s’abstenir.",
    "nom": "Mentor",
    "role": "Chef d’une branche de la Confrérie, gardien de son credo et de ses secrets."
   },
   {
    "description": "L’infiltré abandonne la capuche et le blanc des Assassins pour des habits ordinaires : serviteur, marchand, soldat ou courtisan selon sa couverture. Il ne porte qu’une arme dissimulée, parfois la seule lame secrète, et évite tout combat qui révélerait son identité. Son travail consiste à écouter, voler des documents et ouvrir les portes de l’intérieur, parfois pendant des années, au risque d’être découvert et exécuté.",
    "nom": "Assassin infiltré",
    "role": "Espion vivant sous une fausse identité au cœur du camp adverse."
   }
  ]
 },
 {
  "couleur": "#c79e4e",
  "couleurSecondaire": "#8c1d2f",
  "devise": "Que le Père de la Compréhension nous guide",
  "deviseFormulee": true,
  "histoire": [
   "L’Ordre plonge ses racines dans l’Ordre des Anciens, avant de prendre sa forme templière au Moyen Âge, au temps des croisades en Terre sainte. De Jérusalem à Rome, ses Grands Maîtres ont infiltré les cours, les banques et les armées pour orienter l’histoire sans jamais apparaître au grand jour. Rodrigo Borgia, devenu pape, ou Haytham Kenway dans les colonies américaines montrent jusqu’où leur influence a pu monter, parfois au sommet même des États.",
   "Malgré les défaites, les purges et la chute de plusieurs Grands Maîtres, l’Ordre ne disparaît jamais vraiment : il change de visage. Au vingtième siècle, il se réorganise derrière des entreprises modernes, dont Abstergo Industries devient le bras le plus visible. Aujourd’hui, les Templiers disposent de laboratoires, de satellites et d’armées privées, mais leur objectif n’a pas bougé d’un pouce : guider l’humanité, de gré ou de force, vers l’ordre qu’ils ont choisi pour elle. Leur patience est leur arme la plus redoutable : là où un roi tombe en une nuit, l’Ordre, lui, prépare ses plans sur plusieurs générations sans jamais perdre son objectif final de vue."
  ],
  "id": "ordre-templiers",
  "jeux": [
   "ac1",
   "ac2",
   "brotherhood",
   "revelations",
   "ac3",
   "liberation",
   "black-flag",
   "freedom-cry",
   "rogue",
   "unity",
   "syndicate"
  ],
  "nom": "Ordre des Templiers",
  "organisation": "L’Ordre est très hiérarchisé : un Grand Maître dirige chaque rite régional, entouré de conseillers et de membres infiltrés dans la politique, l’armée ou les affaires. Le recrutement vise les personnes de pouvoir ou de talent, séduites par la promesse d’un monde stable et par les avantages d’un réseau mondial. Ses méthodes mêlent corruption, chantage, propagande et violence ciblée. Contrairement aux Assassins, les Templiers aiment les structures durables : une banque, un parti ou une entreprise leur sert plus qu’une lame. La discipline y est stricte, et trahir l’Ordre expose à une vengeance aussi méthodique que ses complots.",
  "presentation": [
   "L’Ordre des Templiers est l’ennemi juré de la Confrérie des Assassins, mais il ne se voit pas comme un camp de méchants : il se croit le seul capable de sauver l’humanité d’elle-même. Pour ses membres, les hommes livrés à leur liberté se déchirent, font la guerre et répètent les mêmes erreurs. La solution, selon eux, est un monde ordonné, guidé par une élite éclairée qui décide à la place des autres, au besoin sans leur demander leur avis.",
   "Leur symbole, la croix rouge sur fond clair, traverse les siècles : chevaliers en armure pendant les croisades, banquiers et nobles à la Renaissance, industriels et politiciens à l’époque moderne. Les Templiers cherchent depuis toujours les Fragments d’Éden, ces artefacts d’une civilisation disparue capables de contrôler les esprits. Avec eux, ils espèrent imposer une paix définitive. Les Assassins y voient au contraire la pire des prisons : un monde calme, mais où plus personne ne serait libre de penser. Cette promesse de paix attire des esprits sincères, fatigués des guerres et du désordre, ce qui rend l’Ordre plus dangereux qu’une simple bande de conspirateurs avides de pouvoir."
  ],
  "soldats": [
   {
    "description": "Le soldat templier porte une armure de mailles ou de plates selon l’époque, marquée de la croix rouge sur le torse ou le bouclier. Équipé d’une épée, d’une lance ou d’une arbalète, il combat en formation, en tenant les portes et les rues plutôt qu’en poursuivant un ennemi agile. Individuellement, un Assassin expérimenté le surpasse, mais en nombre, ces soldats transforment une place forte en piège difficile à traverser.",
    "nom": "Soldat templier",
    "role": "Fantassin de base gardant les forteresses et les convois de l’Ordre."
   },
   {
    "description": "Le chevalier templier arbore une armure, un heaume et un tabard blanc à croix rouge qui le rend impossible à confondre. Il manie la grande épée, la hache ou la masse avec une force qui brise les gardes adverses. Au combat, il avance lentement mais sûrement, encaisse les coups et punit la moindre erreur. Plusieurs de ces chevaliers servaient de gardes du corps aux Grands Maîtres pendant les croisades.",
    "nom": "Chevalier templier",
    "role": "Combattant d’élite chargé des missions importantes et des duels."
   },
   {
    "description": "Le capitaine porte une armure plus richement décorée, parfois dorée, et une cape aux couleurs de l’Ordre pour être reconnu par ses hommes. Il combine épée et pistolet aux siècles plus tardifs, et sait surtout coordonner ses troupes : archers sur les toits, patrouilles dans les rues, pièges aux entrées. Le tuer en premier désorganise souvent toute une garnison, ce qui en fait une cible privilégiée des Assassins en mission.",
    "nom": "Capitaine de l’Ordre",
    "role": "Officier qui commande une garnison, un navire ou une opération locale."
   },
   {
    "description": "L’agent infiltré ne porte ni armure ni croix visible : ses habits sont ceux d’un noble, d’un prêtre, d’un marchand ou d’un fonctionnaire respectable. Son arme principale est l’information, qu’il transmet à l’Ordre pour faire chanter, ruiner ou éliminer ses adversaires. S’il doit se battre, il utilise une dague discrète et compte sur ses gardes. Certains ont passé leur vie entière sans que leur entourage soupçonne leur véritable allégeance.",
    "nom": "Agent infiltré",
    "role": "Membre secret placé dans une cour, une banque ou une administration."
   },
   {
    "description": "Le Grand Maître peut porter l’armure cérémonielle de l’Ordre ou les habits luxueux du pouvoir, selon qu’il règne sur une forteresse ou sur une cour. Haytham Kenway, Grand Maître en Amérique coloniale, combattait à l’épée avec une redoutable élégance. Mais la vraie force d’un Grand Maître est son réseau : ministres, généraux et banquiers lui obéissent, et sa mort ne fait souvent que libérer la place pour un successeur.",
    "nom": "Grand Maître",
    "role": "Chef suprême d’un rite templier, stratège plus que soldat."
   }
  ]
 },
 {
  "couleur": "#64748b",
  "couleurSecondaire": "#1e293b",
  "devise": "Nous façonnons l’avenir",
  "deviseFormulee": true,
  "histoire": [
   "Abstergo naît au vingtième siècle, lorsque les Templiers comprennent que le pouvoir moderne ne se prend plus avec des châteaux, mais avec des entreprises, des brevets et des médias. L’entreprise grandit dans la pharmacie et les technologies, tout en menant en secret la purge qui a presque anéanti la Confrérie des Assassins. Ses dirigeants, membres du cercle intérieur de l’Ordre, ont fait enlever des descendants d’Assassins, comme Desmond Miles, pour explorer leurs souvenirs de force.",
   "Après la mort de Desmond, Abstergo a changé de stratégie : plutôt que d’enlever, elle recrute. Sa branche divertissement embauche des analystes qui explorent des souvenirs d’ancêtres sans toujours savoir ce qu’ils cherchent vraiment. L’entreprise reste pourtant traquée par les derniers Assassins et fragilisée par ses propres rivalités internes. Malgré les scandales étouffés et les laboratoires détruits, Abstergo demeure immense, riche et dangereusement bien implantée dans la vie quotidienne de millions de personnes. Sa force tient aussi à sa capacité à absorber les échecs : un laboratoire fermé, un dirigeant remplacé, et la machine repart, plus discrète et mieux protégée qu’auparavant, comme si de rien n’était."
  ],
  "id": "abstergo",
  "jeux": [
   "ac1",
   "ac2",
   "brotherhood",
   "revelations",
   "ac3",
   "black-flag",
   "rogue",
   "unity",
   "syndicate",
   "origins",
   "odyssey",
   "valhalla"
  ],
  "nom": "Abstergo Industries",
  "organisation": "Abstergo fonctionne comme une grande entreprise : un conseil d’administration, des filiales spécialisées et des milliers d’employés qui ignorent tout de l’Ordre des Templiers. Au sommet, un cercle restreint de dirigeants templiers fixe les vraies priorités. Le recrutement mélange talents scientifiques, cadres ambitieux et anciens militaires pour la sécurité. Ses méthodes sont celles du monde moderne : surveillance numérique, contrats contraignants, opérations clandestines et communication soigneusement contrôlée pour que rien ne paraisse jamais anormal. Les employés ordinaires ne voient que des objectifs commerciaux, des délais et des promotions, jamais le dessein templier qui guide leurs dirigeants depuis l’ombre.",
  "presentation": [
   "Abstergo Industries est, en apparence, une multinationale moderne comme les autres : laboratoires pharmaceutiques, technologies de pointe, jeux vidéo et divertissement grand public. Ses bureaux vitrés et son logo épuré inspirent confiance aux investisseurs comme aux employés. Mais derrière cette façade, l’entreprise est le principal visage contemporain de l’Ordre des Templiers, qui s’en sert pour poursuivre, avec des moyens industriels, le même objectif vieux de plusieurs siècles : contrôler l’humanité.",
   "Sa technologie la plus célèbre est l’Animus, une machine capable de lire la mémoire génétique d’une personne et de lui faire revivre les souvenirs de ses ancêtres. Officiellement, elle sert à la recherche et au divertissement ; en réalité, Abstergo l’utilise pour retrouver la trace des Fragments d’Éden et surveiller ses ennemis. L’entreprise excelle à transformer une arme de domination en produit commercial, vendu au public avec un sourire et une campagne de communication impeccable. Pour le grand public, Abstergo reste pourtant synonyme d’innovation et d’emplois, une réputation soigneusement entretenue qui protège ses activités secrètes bien mieux qu’une armée de gardes armés. Peu de gens imaginent ce qui se cache derrière ses murs."
  ],
  "soldats": [
   {
    "description": "L’agent de sécurité porte un uniforme sombre, un gilet pare-balles et une casquette ou un casque de communication. Il est équipé d’une matraque électrique, parfois d’une arme à feu, et patrouille avec des caméras et des badges d’accès. En combat, il cherche à maîtriser l’intrus et à donner l’alerte plutôt qu’à le tuer, car un scandale coûte cher. En nombre, ces agents rendent les sites d’Abstergo difficiles à infiltrer.",
    "nom": "Agent de sécurité",
    "role": "Garde des laboratoires, bureaux et sites sensibles de l’entreprise."
   },
   {
    "description": "L’analyste ne porte pas d’armure : un casque ou un fauteuil Animus, des écrans et une tenue de bureau suffisent à son travail. Il revit la vie d’un ancêtre, note les lieux, les visages et les artefacts aperçus, sans comprendre leur importance. Sans entraînement au combat, il est vulnérable, mais ses découvertes peuvent déclencher une opération militaire. Certains analystes, en découvrant la vérité, ont fini par aider les Assassins.",
    "nom": "Analyste Animus",
    "role": "Employé qui explore des souvenirs génétiques pour la recherche ou le divertissement."
   },
   {
    "description": "Le chercheur d’Abstergo porte la blouse blanche et le badge d’accès des zones protégées des laboratoires. Ses armes sont les machines : séquenceurs, serveurs et prototypes capables de lire ou de manipuler la mémoire. Il ne combat pas, mais ses inventions servent les plans des Templiers. Le docteur Warren Vidic, figure des débuts du projet Animus, incarne ce profil : froid et prêt à tout sacrifier au nom du progrès.",
    "nom": "Chercheur",
    "role": "Scientifique travaillant sur l’Animus, la génétique ou les Fragments d’Éden."
   },
   {
    "description": "Ces soldats portent un équipement tactique : casque, visière, gilet renforcé et fusil d’assaut, sans aucun logo qui relierait l’opération à Abstergo. Entraînés comme des forces spéciales, ils attaquent vite, en équipe, avec des grenades incapacitantes et des communications cryptées. Leur mission type consiste à capturer un descendant d’Assassin ou à récupérer un artefact avant leurs rivaux, puis à disparaître en laissant le moins de traces possible derrière eux.",
    "nom": "Soldat d’intervention",
    "role": "Membre des équipes spéciales chargées des captures et des opérations clandestines."
   },
   {
    "description": "Le directeur du cercle intérieur porte le costume des réunions, mais ses décisions engagent des budgets colossaux et parfois des vies humaines. Il ne se bat jamais lui-même : sa protection est assurée par des gardes, des avocats et des secrets gardés. Son pouvoir consiste à choisir quelles recherches financer, quels ennemis surveiller et quels scandales enterrer. Pour les Assassins, l’atteindre demande de traverser toutes les couches de l’entreprise.",
    "nom": "Directeur du cercle intérieur",
    "role": "Dirigeant templier qui oriente en secret la stratégie de l’entreprise."
   }
  ]
 },
 {
  "couleur": "#7c3aed",
  "couleurSecondaire": "#d4af37",
  "devise": "L’ordre avant la liberté",
  "deviseFormulee": true,
  "histoire": [
   "En Égypte, sous les derniers pharaons, l’Ordre a infiltré la cour et le clergé, provoquant la naissance des Ceux qu’on ne voit pas, fondés par Bayek et Aya pour venger leur fils et libérer le pays. En Grèce, une branche de l’Ordre, le Culte de Kosmos, a attisé la guerre entre Athènes et Sparte pour régner sur les cités épuisées. Partout, la même méthode : semer le chaos, puis se présenter comme le seul remède possible.",
   "Des siècles plus tard, l’Ordre est toujours présent dans l’Angleterre des Vikings et dans le Bagdad des califes, où ses membres manipulent rois et gouverneurs. À force de défaites, il finira par se transformer, donnant naissance à l’Ordre des Templiers, plus structuré et plus durable. L’Ordre des Anciens disparaît donc comme nom, mais pas comme idée : son rêve d’un monde contrôlé par une élite secrète survit dans toutes les organisations qui lui succèdent. Cette continuité explique pourquoi les Assassins, à chaque époque, ont l’impression de combattre le même ennemi sous un nouveau masque, avec les mêmes ambitions et les mêmes méthodes patientes et secrètes."
  ],
  "id": "ordre-anciens",
  "jeux": [
   "origins",
   "odyssey",
   "valhalla",
   "mirage"
  ],
  "nom": "Ordre des Anciens",
  "organisation": "L’Ordre est organisé en branches régionales, chacune dirigée par des membres influents et coiffée par une figure appelée Père ou Mère de la Compréhension. Le recrutement cible les prêtres, les généraux, les scribes et les nobles, c’est-à-dire tous ceux qui approchent déjà le pouvoir. Les initiés portent des masques lors des réunions pour protéger leur identité. Leurs méthodes combinent assassinats politiques, corruption, manipulation des croyances et recherche obsessionnelle des artefacts Isu, source de leur autorité. Cette structure cloisonnée protège l’ensemble : un membre capturé ne peut révéler que sa propre branche, jamais le visage de ceux qui commandent réellement.",
  "presentation": [
   "L’Ordre des Anciens est l’ancêtre commun des Templiers : une société secrète très ancienne, convaincue que l’humanité doit être guidée par ceux qui savent. Ses membres se cachent derrière les trônes, les temples et les armées des grandes civilisations antiques, de l’Égypte des pharaons à la Grèce des cités rivales, puis jusqu’aux royaumes de l’Angleterre médiévale. Ils ne cherchent pas la gloire publique, mais le contrôle discret des décisions qui façonnent le monde.",
   "Leurs masques, leurs rituels et leur goût du secret les rendent particulièrement inquiétants : un membre peut être un prêtre respecté le jour et conspirer la nuit. L’Ordre traque les artefacts des Isu, la civilisation disparue qui a précédé l’humanité, car ces objets offrent un pouvoir presque divin. Face à eux se dressent les Ceux qu’on ne voit pas, ancêtres des Assassins. Cette guerre de l’ombre, commencée dans l’Antiquité, est la racine de tout le conflit qui suivra pendant des millénaires. Leur influence est d’autant plus efficace qu’elle reste invisible : quand un roi change soudain de politique, peu de gens soupçonnent la main qui a guidé sa décision."
  ],
  "soldats": [
   {
    "description": "L’initié porte un masque doré ou sculpté, une robe sombre et les insignes de sa branche. Le masque protège son identité, car beaucoup d’initiés occupent des postes respectables dans la société. Il manie une dague rituelle et se bat rarement en première ligne, préférant les embuscades et les poisons. En Égypte, ces silhouettes masquées réunies dans des cryptes secrètes sont devenues l’image la plus terrifiante de l’Ordre des Anciens.",
    "nom": "Initié masqué",
    "role": "Membre de rang inférieur assistant aux rituels et aux complots de l’Ordre."
   },
   {
    "description": "Le soldat de l’Ordre porte l’armure de son époque et de son pays : cuirasse égyptienne, armure de bronze grecque ou cotte de mailles saxonne. Équipé d’une lance, d’un bouclier et d’une épée courte, il combat en formation autour des lieux que l’Ordre veut garder secrets. Il ignore souvent pour qui il se bat, obéissant à un prêtre ou à un général qui sert des maîtres qu’il ne verra.",
    "nom": "Soldat de l’Ordre",
    "role": "Garde armé protégeant les temples, les convois et les réunions secrètes."
   },
   {
    "description": "Le cultiste grec cache son visage sous un masque et une capuche, et porte des vêtements sombres. Il utilise la dague, le poison et parfois des mercenaires pour éliminer les politiciens ou les généraux qui gênent le Culte. En combat, il est moins redoutable qu’un soldat entraîné, mais il ne se déplace jamais sans gardes. Kassandra, la misthios, a traqué ces cultistes un par un à travers la Grèce.",
    "nom": "Cultiste",
    "role": "Membre du Culte de Kosmos infiltré dans les cités grecques en guerre."
   },
   {
    "description": "Le commandant de branche possède souvent une fonction prestigieuse : général, grand prêtre ou conseiller du roi. Son armure ou ses habits de cérémonie affichent cette autorité, tandis que son masque d’Ordre reste caché. Il sait combattre, mais sa vraie force est de mobiliser des armées sans révéler ses intentions. Le tuer exige de traverser ses gardes, puis d’affronter les conséquences politiques de sa mort, parfois plus dangereuses que lui.",
    "nom": "Commandant de branche",
    "role": "Chef régional qui coordonne les complots et les forces de l’Ordre."
   },
   {
    "description": "Le Père de la Compréhension, ou la Mère selon les branches, est le membre le plus secret de l’Ordre. Il porte les insignes les plus riches, masque et étoffes précieuses, mais ne se montre qu’aux initiés de confiance. S’il doit se battre, il s’appuie sur des gardes d’élite et sur des artefacts Isu aux effets dévastateurs. Sa chute désorganise toute une région de l’Ordre, au moins pour un temps.",
    "nom": "Père de la Compréhension",
    "role": "Figure suprême d’une branche, gardien de ses secrets et de ses artefacts."
   }
  ]
 },
 {
  "couleur": "#b45309",
  "couleurSecondaire": "#78350f",
  "devise": "Kosmos voit, Kosmos ordonne, le monde obéit.",
  "deviseFormulee": true,
  "histoire": [
   "Le Culte naît dans l'ombre des cités grecques, en se présentant comme le gardien d'un ordre supérieur nommé Kosmos. Il recrute parmi les élites, les officiers, les prêtres et les riches, puis étend ses branches à la politique, à la guerre, à la mer, à l'argent et au sang. Pendant la guerre du Péloponnèse, il attise les rivalités, soutient tour à tour les camps, élimine les gêneurs et traque la famille du misthios, dont la lignée l'obsède. L'enfant enlevé, Deimos, devient son arme la plus redoutée, élevée pour servir le Culte avant de pouvoir choisir son destin.",
   "La traque menée par Kassandra ou Alexios démantèle progressivement les branches, expose les Sages et force le Fantôme de Kosmos à sortir de l'anonymat : Aspasia, figure influente d'Athènes, cherchait à remodeler la Grèce par la manipulation plutôt que par la seule violence. Selon les choix du misthios, le Culte peut être brisé, ses chefs tués et son influence ruinée. Mais son idée survit comme un avertissement : quand une organisation promet l'ordre absolu en secret, elle finit presque toujours par exiger le sacrifice de la liberté, puis celui des innocents."
  ],
  "id": "culte-kosmos",
  "jeux": [
   "odyssey"
  ],
  "nom": "Culte de Kosmos",
  "organisation": "Le Fantôme de Kosmos dirige l'ensemble sans montrer son visage, tandis que chaque branche est supervisée par un Sage qui connaît ses agents, ses fonds et ses cibles. Le recrutement vise les personnes utiles : notables, soldats, prêtres, espions, armateurs et tueurs. Les membres portent des masques lors des rituels, communiquent par intermédiaires et ne connaissent souvent qu'une partie du réseau. Chantage, pots-de-vin, prophéties arrangées et assassinats ciblés sont leurs méthodes favorites, car le Culte préfère faire agir les cités elles-mêmes plutôt que régner ouvertement. Cette prudence explique pourquoi tant de Grecs le croient partout, même lorsqu'il n'est pas directement responsable d'un malheur.",
  "presentation": [
   "Dans la Grèce déchirée par la guerre du Péloponnèse, le Culte de Kosmos avance masqué derrière les assemblées, les temples et les champs de bataille. Ses membres ne cherchent pas seulement à gagner une guerre entre Athènes et Sparte : ils veulent décider qui gouverne, qui s'enrichit, qui hérite du sang des héros et qui disparaît sans laisser de trace. Leur force vient de cette invisibilité. Un magistrat respecté, un prêtre écouté, un général victorieux ou un marchand prospère peuvent, la nuit venue, revêtir le masque du Culte et obéir à une autre loi.",
   "Le Culte parle d'ordre, de destin et d'un monde enfin débarrassé du chaos des cités libres. En réalité, il nourrit le conflit, achète les consciences, fait chanter les familles et transforme la peur en instrument de gouvernement. Sa fascination pour les lignées anciennes et pour les artefacts des Isu le rend plus dangereux encore : il ne veut pas seulement contrôler les hommes, il veut s'approprier une puissance qui les dépasse. Face à Kassandra ou Alexios, cette machine secrète révèle peu à peu ses visages, ses branches et son chef caché, le Fantôme de Kosmos."
  ],
  "soldats": [
   {
    "description": "Le Fantôme ne se distingue pas par une armure, mais par un masque, une voix calme et une identité effacée. Sous cette fonction se cache Aspasia, habillée en femme influente d'Athènes plutôt qu'en guerrière. Son arme est l'information : secrets, dettes et ambitions. Elle combat rarement elle-même, préférant déplacer les pions jusqu'à ce que la Grèce semble choisir le destin qu'elle lui a préparé.",
    "nom": "Le Fantôme de Kosmos",
    "role": "Chef secret qui oriente toutes les branches sans apparaître au grand jour."
   },
   {
    "description": "Le Sage porte le masque rituel du Culte et des vêtements riches adaptés à sa couverture, parfois une armure légère en voyage. Il peut manier épée, lance ou dague, mais son pouvoir vient surtout de ses agents et de ses ordres sans preuve. Kleon ou Pausanias montrent comment un Sage peut peser publiquement sur une cité tout en servant secrètement Kosmos.",
    "nom": "Sage de branche",
    "role": "Responsable d'un domaine du Culte, comme la guerre, la mer ou l'argent."
   },
   {
    "description": "Le garde cultiste porte une armure grecque sombre, un casque ou un masque, et un bouclier aux couleurs du Culte. Il combat à l'épée, à la lance ou à l'arc selon son poste, en gardant portes, grottes, sanctuaires et convois. Moins célèbre que les Sages, il est essentiel : sans ces soldats disciplinés, réunions secrètes et trésors seraient vite exposés.",
    "nom": "Garde cultiste",
    "role": "Soldat chargé de protéger les lieux, les rituels et les membres importants."
   },
   {
    "description": "Le traqueur voyage léger, avec cape, armure de cuir ou de bronze, dagues, arc ou lame courte facile à dissimuler. Il observe les routes, interroge les témoins, suit les familles et frappe lorsque la cible est isolée. Sa méthode repose sur l'embuscade plutôt que sur le duel honorable. Quand un misthios devient trop dangereux, ces agents préparent souvent le piège avant l'affrontement.",
    "nom": "Traqueur du Culte",
    "role": "Agent envoyé pour retrouver, surveiller ou éliminer une cible gênante."
   },
   {
    "description": "Deimos porte une armure imposante, sombre et dorée, pensée pour protéger autant que pour terroriser. Élevé loin de sa famille et nourri de mensonges, il manie l'épée avec une violence presque surnaturelle, liée à son héritage et à son artefact. Il combat comme une tempête dirigée contre une cible. Kassandra ou Alexios peut le tuer ou tenter de le ramener vers les siens.",
    "nom": "Deimos, l'arme du Culte",
    "role": "Champion élevé par le Culte pour terroriser ses ennemis et briser les résistances."
   }
  ]
 },
 {
  "couleur": "#0f766e",
  "couleurSecondaire": "#134e4a",
  "devise": "Nous travaillons dans l'ombre pour servir la lumière.",
  "deviseFormulee": false,
  "histoire": [
   "Tout commence avec Bayek, Medjay de Siwa, et son épouse Aya, après la mort de leur fils Khemu aux mains de l'Ordre des Anciens. Leur vengeance devient peu à peu une cause plus vaste : protéger ceux que les puissants écrasent et empêcher l'Ordre de contrôler l'Égypte par les rois, les prêtres et les artefacts Isu. À la fin d'Origins, Bayek fonde les bases du groupe en Égypte pendant qu'Aya, devenue Amunet, porte la lutte jusqu'à Rome. Leur sacrifice personnel donne naissance à une organisation destinée à survivre à ses fondateurs.",
   "Des siècles plus tard, à Bagdad, les Occultes sont déjà une confrérie structurée, avec des mentors, des bureaux et des recrues comme Basim Ibn Ishaq. Dans Mirage, Basim apprend le prix de cette vie : obéir, douter, tuer, puis découvrir que son passé est lié à des secrets plus anciens que la Confrérie. Dans Valhalla, Hytham et Basim montrent que les Occultes cherchent aussi à s'implanter en Angleterre. Avec le temps, ils deviendront les Assassins, mais leur question demeure : comment défendre la liberté sans devenir ce que l'on combat ?"
  ],
  "id": "ceux-quon-ne-voit-pas",
  "jeux": [
   "origins",
   "mirage",
   "valhalla"
  ],
  "nom": "Ceux qu'on ne voit pas",
  "organisation": "Un mentor guide la confrérie locale, tandis que des rafiqs ou responsables de bureau accueillent les agents, transmettent les contrats et protègent les planques. Les recrues sont observées, formées au combat, à l'infiltration, au parkour et à la discrétion avant de recevoir pleinement la lame cachée. Le recrutement cherche moins la force brute que la conviction, la patience et la capacité à renoncer à une vie normale. Leurs méthodes reposent sur l'information, les alliés dans la population, les assassinats ciblés et la fuite rapide, jamais sur l'occupation ouverte d'une ville. Leur discrétion protège aussi les habitants qui les aident.",
  "presentation": [
   "Ceux qu'on ne voit pas, appelés Hidden Ones en anglais, sont les ancêtres directs de la Confrérie des Assassins. Nés en Égypte antique après les drames vécus par Bayek et Aya, ils refusent de laisser les tyrans, les prêtres corrompus et les empires décider seuls du sort des peuples. Leur nom dit leur méthode : frapper sans être vus, disparaître avant que les gardes comprennent, puis laisser derrière eux une question plutôt qu'un trône. Ils ne cherchent pas à gouverner à la place des puissants, mais à empêcher que le pouvoir devienne une prison.",
   "Leur symbole, d'abord lié à l'amulette de Bayek, annonce déjà l'emblème futur des Assassins. Leur lame cachée, leur capuche, leurs bureaux secrets et leur discipline formeront le cœur d'une tradition qui traversera les siècles. De Memphis à Bagdad, de l'Égypte des pharaons tardifs à l'âge d'or abbasside, ils protègent les opprimés tout en luttant contre l'Ordre des Anciens, ancêtre des Templiers. Mais leur combat n'est jamais simple : chaque assassinat peut libérer une ville, ou créer un vide qu'un autre tyran remplira. Leur force n'est donc pas le nombre, mais la confiance des quartiers qu'ils protègent et la peur durable qu'ils inspirent aux oppresseurs."
  ],
  "soldats": [
   {
    "description": "Le mentor porte des vêtements sobres, une capuche et peu de signes de rang, car son autorité doit rester discrète. Il connaît bureaux, agents et dangers, et peut encore combattre à la lame cachée, à l'épée ou à l'arc. Roshan, mentor de Basim à Bagdad, incarne cette figure exigeante : elle enseigne patience, doute et sacrifice, tout en cachant ses propres blessures.",
    "nom": "Mentor des Occultes",
    "role": "Guide spirituel et stratégique qui décide des cibles et protège la doctrine."
   },
   {
    "description": "Le rafiq vit au milieu de la ville, déguisé en marchand, érudit ou simple habitant, avec une tenue qui n'attire aucun regard. Son bureau contient cartes, lettres, armes, remèdes et passages de fuite. Il combat rarement en première ligne, mais sait défendre sa planque à la dague. Sans lui, l'assassin serait aveugle : le rafiq transforme les rumeurs de la rue en mission précise.",
    "nom": "Rafiq de bureau",
    "role": "Responsable d'une planque qui informe, ravitaille et oriente les assassins."
   },
   {
    "description": "L'assassin confirmé porte tunique à capuche, ceinture d'outils, bottes souples et lame cachée au poignet, parfois une épée courte, des couteaux ou des fumigènes. Il grimpe, se fond dans la foule, observe les rondes et frappe quand la cible se croit protégée. Bayek, Aya puis Basim ont des styles différents, mais partagent la même règle : une frappe juste vaut mieux qu'un massacre.",
    "nom": "Assassin confirmé",
    "role": "Agent de terrain chargé des infiltrations et des assassinats ciblés."
   },
   {
    "description": "Le novice porte une tenue simple, sans les ornements des assassins confirmés, et s'entraîne avant de manier pleinement la lame cachée. Il apprend à courir sur les toits, écouter sans être remarqué, retenir les visages et contrôler sa colère. Basim au début de Mirage illustre cette étape : habile et courageux, mais impatient, il doit comprendre pourquoi une cible doit mourir.",
    "nom": "Novice ou initié",
    "role": "Recrue en formation qui apprend la discrétion avant de recevoir une mission seule."
   },
   {
    "description": "Le veilleur ne porte presque jamais d'uniforme : vêtements de porteur, serviteur, mendiant ou commerçant selon le quartier observé. Ses armes sont la mémoire, les codes, les rendez-vous secrets et parfois une petite dague sous la ceinture. Il évite le combat, car sa valeur disparaît dès qu'on le remarque. Grâce à lui, les Occultes savent où passera un convoi et quelle porte restera ouverte.",
    "nom": "Veilleur et informateur",
    "role": "Œil discret de la confrérie dans les marchés, les ports et les palais."
   }
  ]
 },
 {
  "couleur": "#0284c7",
  "couleurSecondaire": "#0c4a6e",
  "devise": "Libres sur la mer, maîtres de notre destin.",
  "deviseFormulee": true,
  "histoire": [
   "L'âge d'or de la piraterie naît des guerres européennes, des marins licenciés, des corsaires devenus encombrants et des colonies riches mal protégées. Nassau devient un symbole : une ville tenue par des pirates qui veulent échapper aux gouverneurs et aux compagnies. Edward Kenway y arrive en cherchant un trésor facile, puis découvre que les Templiers utilisent l'ordre colonial pour traquer l'Observatoire et contrôler les hommes. Les Assassins, eux, tentent de protéger les secrets Isu sans toujours comprendre l'appel de liberté des équipages.",
   "Peu à peu, les empires reprennent la main : blocus, pardons royaux, potences, trahisons et batailles navales brisent la république pirate. Barbe Noire meurt, Vane et Rackham tombent, Anne Bonny survit dans l'ombre, et Edward comprend que la liberté sans responsabilité devient une autre prison. Dans Freedom Cry, Adéwalé montre une autre voie en luttant contre l'esclavage à Saint-Domingue. La piraterie caraïbe s'éteint comme puissance, mais son mythe demeure : celui d'hommes et de femmes qui ont préféré la mer aux maîtres. Les survivants se dispersent, se cachent ou changent de vie, tandis que les récits transforment déjà leurs équipages en légendes plus libres qu'ils ne l'ont vraiment été."
  ],
  "id": "pirates-caraibes",
  "jeux": [
   "black-flag",
   "freedom-cry",
   "rogue"
  ],
  "nom": "Pirates des Caraïbes",
  "organisation": "Chaque navire est une petite république armée : le capitaine commande au combat, mais l'équipage peut voter, contester et parfois déposer celui qui le met en danger. Le quartier-maître répartit le butin, surveille la discipline et représente les marins. Le recrutement se fait dans les ports, parmi d'anciens corsaires, des esclaves libérés, des déserteurs et des aventuriers. Leurs méthodes combinent navigation, abordage, intimidation, canonnades ciblées et fuite dans les hauts-fonds. Un pavillon noir bien connu peut parfois éviter le combat, car la peur rapporte plus qu'une coque trouée. Cette démocratie de bord reste fragile, car la faim, la peur et l'appât du gain peuvent vite la briser.",
  "presentation": [
   "Au début du XVIIIe siècle, les Caraïbes sont un carrefour d'empires, de colonies, de sucre, d'esclaves, d'or et de navires de guerre. Les pirates y forment moins une armée qu'une constellation d'équipages libres, de capitaines charismatiques et de ports où l'on répare les coques autant que les réputations. À Nassau, dans les tavernes, les criques et les îles oubliées, ils rêvent d'une république de marins où aucun roi ne déciderait de leur vie. Mais ce rêve se nourrit de pillage, de violence et de trahisons.",
   "Dans Assassin's Creed, cette liberté croise la guerre secrète entre Assassins et Templiers. Edward Kenway, d'abord corsaire devenu pirate, cherche la fortune et l'Observatoire, un lieu Isu capable de surveiller quiconque. Autour de lui, Barbe Noire, Anne Bonny, Calico Jack, Charles Vane ou Mary Read incarnent chacun une façon de vivre libre ou de se perdre. Les pirates ne sont ni de simples héros ni de simples criminels : ils refusent les chaînes des empires, mais beaucoup acceptent celles de l'argent, de la gloire ou de la peur. Leur pavillon noir promet à la fois la liberté, la fortune et une mort souvent rapide, loin des lois des rois."
  ],
  "soldats": [
   {
    "description": "Le capitaine porte manteau voyant, chapeau, pistolets à la ceinture, sabre d'abordage et parfois une longue-vue précieuse. Il combat à la tête de ses hommes, mais doit aussi négocier, fuir ou partager le butin pour garder son autorité. Edward Kenway, Barbe Noire et Charles Vane montrent trois styles : l'ambitieux qui apprend, le terrifiant légendaire et le rebelle incapable de plier.",
    "nom": "Capitaine pirate",
    "role": "Chef d'équipage qui choisit les proies, les routes et les risques à prendre."
   },
   {
    "description": "Le quartier-maître porte des vêtements pratiques de marin, un sabre, un pistolet et souvent les clés des coffres. Il distribue les parts, règle les disputes, organise les vivres et peut mener un groupe d'abordage. Adéwalé, aux côtés d'Edward Kenway, incarne cette fonction avec gravité : ancien esclave devenu marin libre, il rappelle que la piraterie doit aussi briser les chaînes des autres.",
    "nom": "Quartier-maître",
    "role": "Second du capitaine, gardien du butin et voix de l'équipage."
   },
   {
    "description": "Le canonnier travaille en chemise trempée de sueur, un foulard sur la tête contre les étincelles et la poudre. Il charge, vise et tire en rythme, avec boulets chaînés pour déchirer les voiles ou mitraille pour balayer le pont ennemi. Une salve coordonnée peut immobiliser un navire marchand avant l'abordage, tandis qu'un tir précipité peut condamner tout l'équipage.",
    "nom": "Canonnier",
    "role": "Spécialiste des pièces d'artillerie pendant les combats navals."
   },
   {
    "description": "L'abordeur porte bottes, ceinture large, sabre court, hache ou pistolets chargés pour les premiers instants du choc. Il saute d'un bastingage à l'autre, coupe les cordages, pousse les défenseurs et protège ceux qui descendent vers les cales. Anne Bonny et Mary Read rappellent que les équipages comptaient aussi des femmes combattantes, souvent effacées par les récits officiels.",
    "nom": "Abordeur",
    "role": "Combattant de pont chargé de prendre le navire ennemi au corps à corps."
   },
   {
    "description": "La vigie grimpe dans les cordages avec des vêtements légers, un couteau à la ceinture et parfois une longue-vue. Depuis le nid-de-pie, elle distingue un navire marchand d'une frégate, signale les récifs et aide le capitaine à choisir entre chasse et fuite. En combat, elle peut tirer au mousquet. Sans elle, même le capitaine le plus audacieux navigue à moitié aveugle.",
    "nom": "Vigie et éclaireur",
    "role": "Marin posté en hauteur pour repérer voiles, récifs, forts et tempêtes."
   }
  ]
 },
 {
  "couleur": "#38bdf8",
  "couleurSecondaire": "#1e3a5f",
  "devise": "Le corbeau vole avant la tempête.",
  "deviseFormulee": true,
  "histoire": [
   "Le clan naît dans les fjords de Norvège, au sein du clan du Corbeau dirigé par Styrbjorn, père de Sigurd. Eivor y grandit après la mort de ses parents, avec une cicatrice, une réputation de guerrier et des visions liées à Odin. Lorsque Harald à la Belle Chevelure unifie la Norvège et demande l'allégeance des jarls, Sigurd refuse de plier et entraîne les siens vers l'Angleterre. Ce départ n'est pas seulement une conquête : c'est un exil choisi pour préserver l'honneur et inventer un foyer loin d'un roi trop puissant.",
   "En Angleterre, le clan s'installe à Ravensthorpe et tisse des alliances dans le Mercie, l'Est-Anglie, le Northumbrie et le Wessex, tout en affrontant l'Ordre des Anciens. Sigurd, attiré par des révélations sur les Isu et par sa propre destinée, s'éloigne peu à peu, laissant Eivor porter les décisions difficiles. Dag, Randvi, Basim et Hytham rappellent que le clan est traversé par l'amitié, l'amour, la jalousie et les secrets. À la fin, Ravensthorpe survit moins par les raids que par les liens qu'Eivor a su créer. Son avenir dépend alors moins des trésors rapportés que des enfants, des fermes et des serments qui l'enracinent en Angleterre."
  ],
  "id": "clan-corbeau",
  "jeux": [
   "valhalla"
  ],
  "nom": "Clan du Corbeau",
  "organisation": "Le jarl ou chef de clan décide des expéditions, mais son autorité repose sur la confiance, les dons, les festins et les victoires partagées. Randvi organise la vie du village, les cartes, les alliances et les besoins des habitants pendant qu'Eivor part en raid ou en mission. Le recrutement se fait par naissance, mariage, adoption, serment et réputation : un bon rameur, un forgeron ou un scalde peut valoir autant qu'un guerrier. Leurs méthodes mêlent drakkars rapides, attaques surprises, négociations fermes et construction patiente d'un foyer durable. Cette solidarité explique sa force : chacun sait que le clan peut le nourrir, le venger ou l'enterrer avec honneur.",
  "presentation": [
   "Le Clan du Corbeau est une famille viking partie de Norvège pour chercher en Angleterre une terre où vivre librement. Guidé par Sigurd Styrbjornsson, puis porté au quotidien par Eivor Varinsdottir ou Varinsson selon le choix du joueur, le clan fonde Ravensthorpe, un village qui grandit au rythme des alliances, des raids et des retours de drakkars. Le corbeau n'est pas qu'un emblème : il annonce la guerre, surveille les champs de bataille et relie le clan aux dieux, aux morts et aux présages.",
   "Ces Vikings ne sont pas seulement des pillards. Ils construisent, négocient, marient, commercent, se disputent et tentent de tenir ensemble des loyautés parfois contraires : famille, honneur, survie, foi païenne et avenir en terre chrétienne. Eivor, lié à Odin par des visions troublantes, doit décider ce que le clan deviendra lorsque la conquête ne suffira plus. Autour de Ravensthorpe, chaque alliance avec un royaume saxon, chaque monastère pillé et chaque promesse tenue ou brisée façonne une nouvelle Angleterre où les Nordiques cherchent leur place. Le clan doit donc apprendre à durer sans renier ce qui l'a fait partir : l'honneur, la parenté et le refus de vivre courbé."
  ],
  "soldats": [
   {
    "description": "Le chef porte armure de cuir et de métal, cape de fourrure, bracelets d'honneur et armes visibles : hache, épée ou bouclier rond peint aux couleurs du clan. Il combat devant ses hommes pour prouver que son autorité n'est pas un simple titre. Sigurd incarne l'élan fondateur, tandis qu'Eivor devient le pilier de Ravensthorpe, entre gloire du raid et responsabilité du foyer.",
    "nom": "Jarl et chef de guerre",
    "role": "Autorité du clan qui mène les raids et arbitre les conflits internes."
   },
   {
    "description": "Le huscarl porte cotte de mailles ou armure renforcée, casque, grand bouclier et souvent une hache danoise capable de briser une ligne. Il protège le chef, tient les portes, monte à l'abordage et couvre les retraites. Sa valeur vient autant de sa loyauté que de sa force : trahir son serment serait pire que mourir. Il forme le mur derrière lequel les pillards emportent le butin.",
    "nom": "Huscarl",
    "role": "Guerrier d'élite lié par serment à la maison du chef."
   },
   {
    "description": "Le drengr porte tunique épaisse, parfois armure de cuir, bouclier rond et hache, lance ou épée selon sa richesse. Il rame, débarque dans la boue, force les palissades et rapporte argent, vivres et objets précieux au drakkar. Son combat est rapide et brutal, car un raid doit repartir avant les renforts. Au retour, il aide aussi à bâtir et nourrir Ravensthorpe.",
    "nom": "Drengr du drakkar",
    "role": "Combattant et rameur qui participe aux raids fluviaux et côtiers."
   },
   {
    "description": "Le chasseur porte vêtements de laine et de cuir aux couleurs de la forêt, cape, arc, flèches et couteau de chasse. Il repère sentiers, gués, patrouilles saxonnes et animaux qui nourriront le clan. En bataille, il tire depuis les arbres, les toits ou la rive pendant que les drengr avancent au bouclier. Sa patience évite au clan de tomber dans une embuscade.",
    "nom": "Chasseur et archer",
    "role": "Éclaireur des forêts et tireur chargé de couvrir les raids."
   },
   {
    "description": "Le skald porte des vêtements plus soignés que ceux des rameurs, parfois un instrument, des bracelets et une courte lame pour la route. Il compose les chants qui transforment une bataille en légende, rappelle les généalogies et peut adoucir une négociation. Il combat rarement en première ligne, mais un clan sans mémoire perd son honneur, et un exploit non raconté finit par disparaître.",
    "nom": "Skald et messager",
    "role": "Poète, mémoire du clan et porteur de nouvelles entre alliés."
   }
  ]
 },
 {
  "couleur": "#e2e8f0",
  "couleurSecondaire": "#94a3b8",
  "devise": "Nous étions là avant l'aube.",
  "deviseFormulee": true,
  "histoire": [
   "À leur apogée, il y a plus de soixante-quinze mille ans, les Isu régnaient sur la planète et avaient créé l'humanité à leur image, comme une main-d'œuvre docile contrôlée par les Fragments d'Éden. Mais Adam et Ève, deux hybrides nés de l'union des deux espèces, volèrent une Pomme et menèrent la révolte des hommes. La guerre qui s'ensuivit affaiblit les deux camps au pire moment : une éruption solaire d'une violence inouïe frappa la Terre et anéantit presque toute vie. Les Isu survivants, trop peu nombreux pour rebâtir leur civilisation, aidèrent les humains à se relever avant de s'éteindre peu à peu.",
   "Certains, pourtant, refusèrent de disparaître. Minerva, Junon et Tinia construisirent des temples et des chambres secrètes pour avertir les générations futures d'une nouvelle catastrophe solaire, laissant des messages codés que seuls des descendants d'hybrides pourraient entendre. D'autres, comme Junon, cherchèrent à revenir parmi les vivants par des moyens bien plus sombres, tandis qu'Aita tenta de se réincarner à travers les âges sous la forme des Sages. Aujourd'hui, il ne reste des Isu que des ruines, des artefacts et des échos — mais ces échos suffisent encore à faire trembler le monde moderne."
  ],
  "id": "isu",
  "jeux": [
   "ac2",
   "brotherhood",
   "revelations",
   "ac3",
   "black-flag",
   "rogue",
   "origins",
   "odyssey",
   "valhalla"
  ],
  "nom": "Les Isu, Première Civilisation",
  "organisation": "La société isu reposait sur des cités-États et de grandes maisons, chacune avec ses savants, ses architectes et ses chefs, sans qu'un seul empereur gouverne l'ensemble. La Triade capitoline — Minerva, Junon et Tinia — occupait une place centrale dans les décisions majeures, notamment les recherches pour échapper à la catastrophe solaire. Les humains, eux, formaient la base servile de cet ordre, maintenus sous contrôle par les Fragments d'Éden. Leurs méthodes mêlaient science et mise en scène : hologrammes, temples-machines et messages gravés dans le temps pour guider, ou manipuler, leurs héritiers.",
  "presentation": [
   "Bien avant les pyramides, les temples grecs ou les premières cités humaines, une autre humanité marchait déjà sur Terre : les Isu, que les Assassins appellent la Première Civilisation. Plus grands, plus robustes et dotés de sens que nous ne possédons plus, ils ont bâti des cités de pierre, de métal et de lumière dont les ruines dorment encore sous les déserts, les océans et les montagnes. Leur science dépassait de loin la nôtre : ils manipulaient l'énergie, la matière et même l'esprit grâce à des artefacts devenus, pour les hommes, des objets de légende.",
   "Car les Isu ne sont pas seulement des ancêtres disparus : ils sont à l'origine des mythes humains. Leurs noms ont traversé les âges sous d'autres visages — Minerva, Junon, Tinia — et leurs inventions, les Fragments d'Éden, continuent de décider du sort du monde des millénaires après leur chute. Pommes capables de soumettre les volontés, bâtons, épées et boucliers aux pouvoirs terrifiants : chaque artefact retrouvé relance la guerre entre Assassins et Templiers. Comprendre les Isu, c'est donc comprendre pourquoi cette guerre existe, et ce qu'elle risque de réveiller."
  ],
  "soldats": [
   {
    "description": "Grande silhouette drapée de blanc et d'or, casque ailé et traits sévères, Minerva n'apparaît presque jamais en chair : ce sont ses hologrammes, projetés dans les temples enfouis, que croisent Ezio Auditore puis Desmond Miles. Elle ne combat pas à l'épée, mais par le savoir : calculs, prophéties et avertissements transmis à travers le temps pour empêcher une nouvelle éruption solaire de détruire l'humanité.",
    "nom": "Minerva",
    "role": "Savante de la Triade capitoline, voix qui guide Ezio et Desmond à travers les siècles."
   },
   {
    "description": "Junon se présente sous les traits d'une femme majestueuse aux robes sombres et au regard, entourée d'une lumière froide. Là où Minerva avertit, Junon manipule : elle pousse Desmond à sacrifier sa vie pour la libérer de sa prison numérique, puis cherche un corps à habiter à l'époque moderne. Son arme n'est ni lame ni artefact, mais la patience d'une déesse déchue qui n'a jamais accepté l'extinction des siens.",
    "nom": "Junon",
    "role": "Membre de la Triade, déterminée à revenir d'entre les morts pour régner sur les hommes."
   },
   {
    "description": "Barbu, imposant, portant armure et manteau aux allures de dieu du ciel, Tinia incarne la puissance tranquille de la Première Civilisation, celle que les Romains retiendront sous le nom de Jupiter. On le voit surtout aux côtés de Minerva et Junon dans les chambres secrètes, lorsqu'ils préparent leurs plans face à la catastrophe annoncée. Il représente l'ordre ancien : fort, sûr de lui, et pourtant impuissant devant le Soleil.",
    "nom": "Tinia",
    "role": "Troisième membre de la Triade, père de Minerva et figure d'autorité des Isu."
   },
   {
    "description": "Scientifique isu au visage marqué, Aita a tenté l'expérience la plus folle de son peuple : transférer sa conscience pour renaître encore et encore dans des corps humains, les Sages, reconnaissables à leurs yeux vairons. Bartholomew Roberts, le pirate, en fut l'incarnation la plus célèbre. Chaque Sage hérite de fragments de sa mémoire et de son obsession pour les artefacts, faisant d'Aita un ennemi qui ne meurt jamais vraiment.",
    "nom": "Aita",
    "role": "Époux de Junon, dont l'esprit se réincarne à travers les âges dans les Sages."
   },
   {
    "description": "Ces gardiens, figures de pierre, de métal et de lumière, veillent sur les temples d'Égypte, de Grèce ou d'ailleurs, là où dorment les Fragments d'Éden. Silhouettes aux armures géométriques, ils ne se battent pas comme des soldats : ce sont des mécanismes de défense, épreuves et pièges conçus pour ne laisser passer que les descendants capables de lire le langage des Isu. Les affronter, c'est d'abord résoudre l'énigme qu'ils incarnent.",
    "nom": "Gardien de temple",
    "role": "Protecteur des chambres secrètes et des artefacts laissés par la Première Civilisation."
   }
  ]
 },
 {
  "couleur": "#16a34a",
  "couleurSecondaire": "#14532d",
  "devise": "Londres nous appartient, rue par rue.",
  "deviseFormulee": true,
  "histoire": [
   "Les Rooks naissent presque par accident : à peine arrivés à Londres, Jacob et Evie décident de s'attaquer à l'emprise templière non par les salons, mais par la rue. En libérant Whitechapel de son chef blighter, ils rallient les premiers membres, puis étendent leur influence en recrutant dans les tavernes, les docks et les ateliers. Chaque quartier conquis rapporte hommes, argent et informations, pendant qu'Evie traque de son côté le Linceul d'Éden convoité par Starrick.",
   "La guerre des gangs culmine dans les affrontements ouverts contre les Blighters et la chute de Starrick lui-même, tué par les jumeaux au terme de leur campagne londonienne. Les Rooks survivent à cette victoire et deviennent une force durable des bas-fonds, moins un gang de conquête qu'une milice de quartier. Leur histoire reste celle d'une idée simple et contagieuse : une ville ne se libère pas seulement dans l'ombre, elle se libère aussi au grand jour, poing levé. On raconte encore dans les tavernes comment le vert a remplacé le rouge sur les murs, les calèches et les casquettes, sans que personne ait jamais eu besoin de signer un traité de paix."
  ],
  "id": "rooks",
  "jeux": [
   "syndicate"
  ],
  "nom": "Les Rooks",
  "organisation": "À leur tête, Jacob Frye joue le chef de guerre charismatique, tandis qu'Evie apporte la rigueur de l'Assassin : infiltration, renseignement et objectifs précis. Le recrutement se fait dans la rue, parmi les ouvriers, les cochers et les enfants des quartiers pauvres, à qui le gang offre protection et salaire. Les Rooks tiennent des planques, patrouillent en groupe, escortent des convois et s'emparent des points stratégiques. Leur force n'est pas la discipline militaire, mais le nombre, la connaissance du terrain et une loyauté farouche envers les jumeaux. Les enfants des rues, yeux et oreilles du gang, complètent ce réseau d'alerte permanente.",
  "presentation": [
   "Dans le Londres de 1868, capitale fumante d'un empire en pleine révolution industrielle, les rues appartiennent à ceux qui osent les prendre. Les Rooks sont le gang fondé par Jacob et Evie Frye, jumeaux Assassins fraîchement arrivés de Crawley, pour arracher la ville des mains des Blighters et de leur maître templier, Crawford Starrick. Leur couleur est le vert, porté fièrement sur les vestes, les foulards et les calèches, et leur territoire grandit quartier après quartier, de Whitechapel aux quais de la Tamise.",
   "Mais les Rooks ne sont pas de simples voyous : sous la gouaille et les coups de poing, ils protègent les ouvriers, libèrent les enfants des usines et rendent aux quartiers populaires un peu de dignité. Jacob y voit une armée et une famille, Evie un outil au service de la Confrérie, et cette différence nourrira leurs plus belles disputes. Pour les Londoniens des bas-fonds, en revanche, le vert des Rooks signifie une chose simple : enfin quelqu'un tient tête aux puissants. Leur train, leur planque mobile sur rails, symbolise cette conquête : Londres défile, et chaque gare devient un avant-poste du vert."
  ],
  "soldats": [
   {
    "description": "Chapeau haut-de-forme, manteau sombre, canne-épée et gantelet à lame secrète : Jacob a l'allure d'un gentleman autant que d'un bagarreur de taverne. Il combat au corps à corps avec un style brutal et spectaculaire, poings américains, revolver et coups de pied bien placés. Impulsif, charmeur et allergique aux ordres, il mène ses Rooks de front, persuadé qu'une bonne bagarre vaut tous les plans.",
    "nom": "Jacob Frye",
    "role": "Cofondateur des Rooks et chef de guerre du gang, Assassin de la Confrérie."
   },
   {
    "description": "Silhouette élégante en manteau long et capuche, Evie manie la canne-épée, les couteaux de lancer et la lame secrète avec une précision chirurgicale. Là où Jacob fonce, elle observe, infiltre et frappe une seule fois, au bon endroit. C'est elle qui traque le Linceul d'Éden pendant que son frère conquiert les rues, rappelant sans cesse que les Rooks doivent servir la Confrérie, et non l'inverse.",
    "nom": "Evie Frye",
    "role": "Cofondatrice des Rooks, Assassin méthodique et cerveau stratégique des jumeaux."
   },
   {
    "description": "Veste verte, casquette plate et foulard aux couleurs du gang, le Rook de rue est un ouvrier ou un ancien petit voyou devenu soldat de quartier. Armé d'un couteau, d'une matraque ou d'un pistolet, il se bat en groupe, profitant du nombre plutôt que de la technique. On le croise aux coins des rues libérées, fier comme un coq, prêt à défendre son trottoir contre tout Blighter égaré.",
    "nom": "Rook de rue",
    "role": "Fantassin du gang, chargé de tenir les quartiers conquis et de patrouiller."
   },
   {
    "description": "Épaules larges, bras tatoués et veste verte tendue sur un torse de docker, le costaud des Rooks est l'homme qu'on envoie quand la discussion tourne mal. Il encaisse les coups, brise les lignes adverses à coups de poing et de gourdin, et sert de mur autour de Jacob lors des grandes mêlées. Son style n'a rien de subtil, mais dans une ruelle de Whitechapel, la subtilité ne paie pas toujours.",
    "nom": "Rook costaud",
    "role": "Brute du gang, spécialiste des affrontements directs et des convois à protéger."
   },
   {
    "description": "Perché sur le siège de sa calèche aux couleurs vertes, fouet en main et revolver à portée, le conducteur rook connaît chaque pavé, chaque impasse et chaque pont de Londres. Il transporte les jumeaux, ravitaille les planques et sert de bélier roulant lors des embuscades contre les convois blighters. Dans une ville où tout se joue à la vitesse des chevaux, son habileté vaut celle d'un soldat.",
    "nom": "Conducteur de calèche",
    "role": "Cochier et coursier du gang, maître des rues et des poursuites londoniennes."
   }
  ]
 },
 {
  "couleur": "#991b1b",
  "couleurSecondaire": "#450a0a",
  "devise": "La peur tient les rues.",
  "deviseFormulee": true,
  "histoire": [
   "Les Blighters prospèrent dans l'ombre de Starrick, qui a méthodiquement éliminé ou acheté tous ses rivaux pour devenir le maître occulte de Londres : banque, transports, presse et gangs lui obéissent. Les Blighters lui servent de bras armé dans la rue, dirigés sur le terrain par des chefs de quartier, pendant que l'imprévisible Maxwell Roth règne sur le crime et le théâtre macabre. Tant que le rouge domine les trottoirs, aucun Assassin ne peut approcher Starrick.",
   "L'arrivée des Frye change la donne : quartier après quartier, les Rooks grignotent le territoire blighter, libèrent les usines et brisent les réseaux de Starrick, jusqu'à sa mort aux mains des jumeaux. Privés de leur protecteur et de leurs chefs, les Blighters perdent leur emprise sur la capitale et se dispersent en bandes rivales. Leur chute marque la fin d'un règne fondé sur la peur, et prouve que même le gang le plus redouté ne tient que par l'homme qui le paie. Pourtant, leur souvenir continue de hanter les ruelles : un foulard rouge aperçu au loin suffit encore à rappeler aux Londoniens le prix de la liberté retrouvée et la fragilité de la paix des rues."
  ],
  "id": "blighters",
  "jeux": [
   "syndicate"
  ],
  "nom": "Les Blighters",
  "organisation": "Les Blighters fonctionnent comme une armée de rue hiérarchisée : Starrick donne les ordres depuis ses salons, des lieutenants les traduisent en opérations, et des chefs de quartier tiennent chaque territoire avec leurs hommes. Le recrutement puise dans la misère londonienne, attirant les désespérés par l'argent et la protection du gang. Leurs méthodes sont celles de la terreur organisée : racket des commerçants, intimidation des ouvriers, convois armés et représailles exemplaires contre quiconque ose défier le rouge. L'argent du racket remonte ainsi, échelon par échelon, jusqu'aux coffres de Starrick, qui finance en retour armes, hommes et impunité.",
  "presentation": [
   "Avant l'arrivée des jumeaux Frye, une seule couleur régnait sur les bas-fonds de Londres : le rouge des Blighters. Gang le plus puissant de la capitale en 1868, ils contrôlent les quartiers populaires, les docks, les usines et les réseaux de contrebande, imposant leur loi par la terreur. Derrière eux se tient Crawford Starrick, magnat templier qui a fait de Londres son empire personnel, et qui utilise les Blighters comme une armée privée pour écraser toute opposition, ouvrière ou assassin.",
   "Leur nom dit tout : blight, la flétrissure, la maladie qui ronge. Là où les Rooks promettent protection, les Blighters promettent la punition : rackets, enfants enchaînés aux machines, syndicalistes roués de coups et témoins réduits au silence. Ils sont le visage brutal du Londres victorien, celui des fortunes bâties sur la misère. Les affronter, pour Jacob et Evie, ce n'est pas seulement gagner une guerre de gangs : c'est arracher la ville à un système entier. Leur simple présence suffit à faire fermer les boutiques, baisser les yeux et taire les conversations, car chacun sait que le rouge ne pardonne ni les dettes ni les insultes."
  ],
  "soldats": [
   {
    "description": "Élégant, théâtral et profondément inquiétant, Maxwell Roth dirige ses affaires depuis un théâtre, entouré de décors et de cadavres mis en scène. Il ne combat guère lui-même : son arme est le spectacle de la cruauté, incendies, pièges et trahisons savamment orchestrées. Fasciné par Jacob Frye, il joue avec lui comme avec un partenaire de scène, jusqu'à ce que le jeu tourne au drame, comme toujours chez Roth.",
    "nom": "Maxwell Roth",
    "role": "Figure criminelle de l'empire de Starrick, allié instable et imprévisible dans la guerre des gangs."
   },
   {
    "description": "Veste rouge sombre, casquette et regard mauvais, le Blighter de rue est le visage quotidien de la terreur londonienne. Armé d'un couteau, d'une matraque ou d'un pistolet, il prélève sa dîme sur les commerçants et surveille les allées pour le compte de son chef de quartier. En groupe, il se sent invincible ; isolé face à un Rook déterminé, il découvre vite que la peur change parfois de camp.",
    "nom": "Blighter de rue",
    "role": "Fantassin du gang, chargé du racket et de la surveillance des quartiers rouges."
   },
   {
    "description": "Colosse aux bras nus malgré le froid londonien, la brute blighter est recrutée pour une seule raison : faire mal. Poings, gourdin ou barre de fer, il charge sans finesse et encaisse les coups qui coucheraient un homme ordinaire. Starrick les déploie contre les ouvriers en grève et les convois rooks, car rien ne rappelle mieux qui commande qu'un géant rouge au milieu de la rue.",
    "nom": "Brute blighter",
    "role": "Homme de main massif, employé pour briser les grèves et les résistances."
   },
   {
    "description": "Fusil à l'épaule et manteau rouge passé sur des vêtements sombres, le tireur blighter couvre ses camarades depuis les toits, les grues et les passerelles. Il vise les meneurs, les conducteurs de calèche et tout Assassin assez imprudent pour traverser une cour à découvert. Sa présence transforme chaque affrontement de rue en piège, obligeant les Rooks à lever les yeux autant qu'à regarder devant eux.",
    "nom": "Tireur blighter",
    "role": "Franc-tireur du gang, posté sur les toits et les passerelles des usines."
   },
   {
    "description": "Mieux habillé que ses hommes, revolver à la ceinture et chapeau melon vissé sur la tête, le chef de quartier blighter gère le racket, les planques et les informateurs de son secteur. Il combat entouré de sa garde, fuyant rarement avant d'avoir épuisé ses hommes. C'est en tombant un à un, de Whitechapel à Lambeth, que ces chefs livrent Londres aux Rooks, rue après rue.",
    "nom": "Chef de quartier",
    "role": "Lieutenant local du gang, maître d'un territoire et de ses trafics."
   }
  ]
 },
 {
  "couleur": "#f472b6",
  "couleurSecondaire": "#831843",
  "devise": "Invisible jusqu'au dernier souffle.",
  "deviseFormulee": true,
  "histoire": [
   "Pendant des générations, Iga échappe au contrôle des grands clans : ses villages de shinobi s'organisent en ligue, élisent leurs chefs et vendent leurs services au plus offrant, tout en gardant leurs secrets jalousement. Cette indépendance finit par agacer Oda Nobunaga, l'homme qui unifie le Japon par le fer. En 1581, son fils Nobukatsu lance l'invasion d'Iga avec une armée écrasante ; les shinobi résistent par la guérilla, les pièges et les assassinats, mais la province finit submergée et ses villages brûlés.",
   "La chute d'Iga disperse ses shinobi aux quatre vents : certains entrent au service de Tokugawa Ieyasu, comme le célèbre Hattori Hanzō, d'autres deviennent ronin de l'ombre ou se cachent parmi le peuple. Pour Naoe, survivante de l'invasion, commence une quête de vengeance contre les hommes masqués responsables de la mort de son père, qui la mènera à croiser le chemin du samouraï Yasuke. L'Iga des villages libres a disparu, mais ses techniques, elles, survivront dans tout le Japon. Aujourd'hui encore, le nom d'Iga évoque au Japon le berceau du ninjutsu, et les ruines de ses villages rappellent le prix payé pour avoir défié l'unificateur du pays."
  ],
  "id": "shinobi-iga",
  "jeux": [
   "shadows"
  ],
  "nom": "Shinobi d'Iga",
  "organisation": "Iga n'a ni château ni daimyō : ses villages shinobi forment une ligue où les familles de maîtres, comme les Fujibayashi et les Momochi, enseignent l'art dès l'enfance. L'entraînement mêle escalade, natation, déguisement, poisons, explosifs et maniement d'armes courtes adaptées aux espaces étroits. En mission, le shinobi agit seul ou en petite équipe, privilégie l'information à l'affrontement et disparaît avant l'alerte. Leur loyauté première va à Iga et à leur famille ; les contrats extérieurs ne viennent qu'ensuite. Les femmes y reçoivent aussi une formation, car une servante ou une musicienne peut approcher des cibles interdites aux hommes.",
  "presentation": [
   "Dans les montagnes brumeuses de la province d'Iga, au cœur du Japon féodal, des villages entiers vivent d'un art que les samouraïs méprisent et redoutent : l'espionnage, l'infiltration et l'assassinat silencieux. Les shinobi d'Iga ne servent pas un seul seigneur ; ils louent leurs talents aux daimyō qui les paient, tout en protégeant farouchement l'indépendance de leur terre natale. Leur réputation est telle que les plus grands noms du pays, de Tokugawa Ieyasu à Oda Nobunaga, doivent compter avec eux.",
   "C'est de ce monde que vient Naoe, jeune shinobi formée par son père Fujibayashi Nagato, dont le destin bascule lorsque l'invasion d'Iga par les forces de Nobunaga ravage sa province en 1581. À travers elle, c'est toute une culture de l'ombre qui se révèle : techniques de dissimulation, armes cachées, connaissance intime des forêts et des toits. Les shinobi d'Iga ne cherchent ni gloire ni honneur de samouraï ; leur fierté est de rentrer vivants, mission accomplie, sans que personne sache leur nom. Leurs villages, perdus entre rizières et forêts, semblent paisibles au voyageur de passage, mais chaque paysan y cache peut-être un maître de l'infiltration."
  ],
  "soldats": [
   {
    "description": "Petite, agile et d'une rapidité redoutable, Naoe porte la tenue sombre des shinobi, grapple d'escalade au poignet et lame secrète dissimulée sous l'avant-bras. Elle manie le tantō, le kusarigama et les shuriken, se faufile dans l'herbe haute, éteint les lanternes et frappe depuis les toits. Formée par son père Nagato, elle incarne l'Iga libre : discrète, tenace, et bien plus dangereuse qu'elle n'en a l'air.",
    "nom": "Naoe",
    "role": "Jeune shinobi d'Iga, héroïne en quête de vengeance après l'invasion de sa province."
   },
   {
    "description": "Vétéran respecté des villages d'Iga, Nagato porte l'allure sobre des maîtres shinobi : vêtements sombres, katana au côté et regard qui évalue tout. Il a formé sa fille aux techniques de l'ombre tout en lui cachant une partie de son passé et l'existence d'objets que des hommes puissants recherchent. Sa mort lors de l'invasion d'Iga est l'étincelle qui transforme Naoe en vengeresse.",
    "nom": "Fujibayashi Nagato",
    "role": "Maître shinobi d'Iga et père de Naoe, gardien d'un secret convoité."
   },
   {
    "description": "Sandayū est l'un des noms les plus célèbres de l'Iga historique, chef de la puissante famille Momochi et maître parmi les maîtres. Dans l'ombre de sa demeure fortifiée, il forme des générations de shinobi et arbitre les affaires de la ligue. Sa force n'est pas seulement martiale : c'est celle d'un homme qui connaît tous les secrets, tous les passages et tous les prix du Japon féodal.",
    "nom": "Momochi Sandayū",
    "role": "Grand maître shinobi d'Iga, figure légendaire de la ligue des villages."
   },
   {
    "description": "Originaire d'Iga, Hanzō met ses talents au service de Tokugawa Ieyasu, qu'il escorte et protège au péril de sa vie, notamment lors de la fuite périlleuse après l'assassinat de Nobunaga. Samouraï autant que shinobi, il commande des hommes d'Iga au sein des forces Tokugawa. Son nom deviendra synonyme de loyauté absolue, prouvant qu'un homme de l'ombre peut aussi tenir la lumière.",
    "nom": "Hattori Hanzō",
    "role": "Shinobi d'Iga devenu le plus fidèle serviteur de Tokugawa Ieyasu."
   },
   {
    "description": "Déguisé en marchand, moine ou serviteur, le shinobi infiltré entre dans les châteaux par les cuisines et les égouts plutôt que par les portes. Tenue sombre sous ses vêtements ordinaires, tantō caché, poudre aveuglante et outils de crochetage à la ceinture, il écoute, vole des plans, empoisonne ou incendie, puis s'évanouit dans la nuit. Son arme principale reste l'information, et sa meilleure armure, de n'exister pour personne.",
    "nom": "Shinobi infiltré",
    "role": "Espion et saboteur type des villages d'Iga, loué aux seigneurs en guerre."
   }
  ]
 },
 {
  "id": "instruments-premiere-volonte",
  "nom": "Instruments de la Première Volonté",
  "couleur": "#a21caf",
  "couleurSecondaire": "#3b0764",
  "devise": "La Première Volonté reviendra, et nous serons prêts.",
  "deviseFormulee": true,
  "presentation": [
   "Les Instruments de la Première Volonté forment un culte discret, presque invisible, qui ne cherche ni trône ni fortune. Ses membres vénèrent une volonté ancienne, antérieure aux Assassins comme aux Templiers : celle des Isu, la civilisation disparue qui a précédé l'humanité. Au centre de leur foi se trouvent les Sages, des individus rares qui portent en eux des souvenirs et une part d'un être ancien, et Junon, figure isu dont ils espèrent le retour. Pour le culte, l'histoire humaine n'est qu'une longue attente avant cette renaissance.",
   "Cette croyance rend les Instruments imprévisibles pour les deux camps de la guerre secrète. Ils peuvent servir les Templiers, infiltrer leurs rangs ou les trahir sans remords, car leur loyauté ne va ni à l'Ordre ni à la Confrérie, mais à leur propre prophétie. Un Sage peut ainsi apparaître comme un pirate, un révolutionnaire ou un employé modèle, puis tout faire basculer en quelques instants. Là où Assassins et Templiers se disputent le sort des hommes, les Instruments préparent le retour de maîtres bien plus anciens qu'eux. Leur discrétion les rend d'autant plus inquiétants qu'on les découvre souvent trop tard, lorsque le Sage a déjà agi."
  ],
  "histoire": [
   "Le culte reste longtemps une rumeur, car il agit surtout à travers les Sages, qui réapparaissent à différentes époques sans toujours comprendre ce qu'ils sont. Dans les Caraïbes de l'âge d'or de la piraterie, un Sage attire l'attention des Templiers comme des Assassins, tant son savoir sur les lieux anciens semble dépasser celui d'un homme ordinaire. À Paris, pendant la Révolution, un autre Sage manipule les événements depuis l'ombre, au cœur même des tensions entre Confrérie et Ordre. Chaque apparition laisse des morts et des questions.",
   "À l'époque moderne, le culte profite des failles d'Abstergo : un Sage infiltré parmi ses employés tente de faire avancer le retour de Junon, au risque de détruire l'équilibre que Templiers et Assassins croyaient maîtriser. Les Instruments n'ont pas besoin d'armée ni de territoire ; il leur suffit d'attendre le bon Sage, le bon artefact et le bon moment. Leur histoire est donc faite de longs silences entrecoupés de crises brèves et violentes. Tant qu'un Sage peut naître quelque part, leur prophétie reste vivante, et aucun camp ne peut vraiment les effacer. C'est cette endurance silencieuse, plus que leur nombre, qui en fait une menace durable pour l'équilibre du monde."
  ],
  "organisation": "Le culte fonctionne en petites cellules cloisonnées, réunies par la foi plus que par une hiérarchie visible. Les Sages y occupent une place à part : on les protège, on les écoute et parfois on les guide, sans toujours pouvoir les contrôler. Autour d'eux gravitent des adeptes recrutés pour leur dévotion, leur position utile ou leur fascination pour les Isu. Les Instruments infiltrent volontiers d'autres organisations, y compris les Templiers, afin d'approcher les artefacts et les informations qui servent leur cause. Leur force est la patience ; leur faiblesse, la dépendance à des êtres imprévisibles.",
  "soldats": [
   {
    "description": "Le Sage n'a pas d'uniforme : il peut porter l'habit d'un pirate des Caraïbes, d'un notable parisien ou d'un employé moderne, selon l'époque où il réapparaît. Bartholomew Roberts dans Black Flag et François-Thomas Germain dans Unity illustrent ce profil troublant. Il agit souvent seul, avec une assurance presque prophétique, et son savoir sur les artefacts isu le rend précieux autant que dangereux pour tous les camps.",
    "nom": "Le Sage",
    "role": "Figure centrale du culte, porteuse de souvenirs anciens et de la prophétie."
   },
   {
    "description": "L'adepte porte des vêtements sobres, parfois une capuche ou un signe discret aux tons sombres et violets lors des réunions secrètes. Il manie au besoin une lame courte ou une arme à feu selon son époque, mais préfère observer, transmettre et préparer le terrain. Sa façon d'agir est celle d'un fidèle patient : il accepte d'attendre des années, puis d'obéir sans discuter quand le moment annoncé semble enfin venu.",
    "nom": "Adepte du culte",
    "role": "Croyant dévoué qui sert la prophétie et protège les Sages."
   },
   {
    "description": "L'émissaire se fond dans son milieu : costume d'employé, habit de cour ou tenue de marin, rien ne doit trahir sa vraie allégeance. Son arme principale est l'accès, aux dossiers, aux artefacts ou aux dirigeants qu'il approche de près. Il transmet ce qu'il apprend, détourne parfois une mission de l'intérieur, puis disparaît avant que ses employeurs comprennent qu'ils servaient, sans le savoir, une volonté bien plus ancienne.",
    "nom": "Émissaire infiltré",
    "role": "Agent placé dans une autre organisation pour y servir le culte en secret."
   },
   {
    "description": "Le gardien veille sur des salles cachées, des artefacts ou des documents que le culte ne veut voir tomber ni chez les Assassins ni chez les Templiers. Tenue sombre, arme discrète à la ceinture et connaissance parfaite des passages secrets font sa force. Il combat rarement en terrain ouvert : il piège, retarde et égare les intrus, car gagner du temps suffit souvent à sauver ce qu'il protège.",
    "nom": "Gardien des reliques",
    "role": "Protecteur des lieux, objets et secrets liés aux Isu."
   },
   {
    "description": "Le veilleur voyage léger, habillé comme n'importe quel voyageur, marchand ou fonctionnaire de son époque. Il écoute les rumeurs, suit les individus au comportement étrange et note les rêves, les visions ou les savoirs impossibles qui pourraient annoncer un Sage. Sans arme voyante, il évite le combat et disparaît dans la foule. Son rapport, parfois attendu pendant des années, peut réveiller tout le culte d'un coup.",
    "nom": "Veilleur de la prophétie",
    "role": "Observateur chargé de repérer les signes et les futurs Sages."
   }
  ],
  "jeux": [
   "black-flag",
   "rogue",
   "unity",
   "syndicate"
  ]
 },
 {
  "couleur": "#65a30d",
  "couleurSecondaire": "#bef264",
  "devise": "Protéger sans régner, veiller sans être vus.",
  "deviseFormulee": true,
  "histoire": [
   "L'histoire de la Ligue se confond avec celle d'un Japon en pleine tourmente, à la fin du XVIe siècle, lorsque l'unification du pays se joue par le fer, les alliances et les trahisons. Dans ce contexte, des shinobi et des guerriers liés à la cause des Assassins se regroupent pour empêcher que des artefacts et des secrets anciens ne deviennent des armes entre les mains de factions avides de domination. Leur combat reste discret, loin des grandes batailles qui font les chroniques officielles. Chaque refuge, chaque alliance locale et chaque secret gardé y compte autant qu'une victoire les armes à la main.",
   "Au fil des épreuves, la Ligue accueille de nouveaux visages, dont la shinobi Naoe et le samouraï Yasuke, dont les parcours très différents finissent par se rejoindre dans la même lutte. Chacun apporte ses blessures, ses loyautés et ses doutes, et la Ligue devient aussi un lieu où l'on apprend à dépasser la vengeance pour défendre plus grand que soi. Affaiblie par les pertes et les secrets qu'elle porte, elle demeure pourtant l'un des derniers remparts entre le Japon et ceux qui voudraient le gouverner depuis l'ombre, masqués et sans pitié. Leur héritage tient dans cette idée simple : protéger les gens avant de prétendre diriger leur destin."
  ],
  "id": "kakushiba-ikki",
  "jeux": [
   "shadows"
  ],
  "nom": "Ligue Kakushiba Ikki",
  "organisation": "La Ligue fonctionne comme un réseau souple plutôt que comme une hiérarchie rigide : des maîtres expérimentés orientent les missions, des éclaireurs shinobi recueillent l'information, et des samouraïs alliés assurent la protection des villages et des convois. Le recrutement repose sur la confiance et les actes, non sur la naissance : un paysan courageux ou un guerrier repenti peut y trouver sa place. Ses méthodes privilégient la discrétion, les refuges cachés, les messages codés et les frappes ciblées, car la Ligue sait qu'une bataille ouverte contre un seigneur puissant lui serait presque toujours fatale.",
  "presentation": [
   "Dans le Japon féodal d'Assassin's Creed Shadows, déchiré par les guerres entre seigneurs, la Ligue Kakushiba Ikki avance à contre-courant : là où les armées cherchent des territoires, elle cherche à préserver des vies, des villages et un équilibre fragile. Shinobi, samouraïs et alliés discrets y partagent une même conviction, proche de celle des Assassins : aucun pouvoir ne devrait écraser les gens ordinaires au nom de l'ordre, de la gloire ou d'un destin imposé par la force. Cette discrétion n'est pas de la faiblesse : c'est une façon de durer quand les puissants se déchirent.",
   "La Ligue n'est ni une armée ni une cour : c'est un réseau de veilleurs enracinés dans le pays, qui connaissent les routes, les forêts, les temples et les rumeurs des marchés. Des figures comme Hattori Hanzō ou Tsuyu incarnent cette alliance entre l'art du shinobi et l'honneur du sabre. Face aux ambitions qui menacent le Japon, et notamment aux manœuvres des Onmoraki-gumi, la Ligue protège ce qui peut encore l'être, parfois au prix de lourds sacrifices personnels. Son nom circule à voix basse, entre gratitude et prudence, car ceux qu'elle aide savent rarement qui les a vraiment sauvés. On la reconnaît moins à un emblème qu'à ses actes."
  ],
  "soldats": [
   {
    "description": "Vêtu de tissus sombres aux reflets verts, l'éclaireur se déplace en silence sur les toits, dans les bambous et le long des rivières. Il manie le tantō, les shuriken et le grappin, mais son arme principale reste l'observation : compter les gardes, repérer un convoi, écouter une conversation. S'il est découvert, il préfère disparaître dans la brume plutôt que risquer un combat qui révélerait la Ligue.",
    "nom": "Éclaireur shinobi",
    "role": "Œil de la Ligue sur les routes, les toits et les camps ennemis."
   },
   {
    "description": "Le samouraï allié porte une armure lamellaire sombre relevée de vert, et le katana à la ceinture selon son rang. Contrairement au shinobi, il peut se montrer au grand jour : escorter des paysans, tenir un pont, dissuader des pillards. Son honneur le pousse à protéger plutôt qu'à conquérir, ce qui le rapproche de la Ligue, même lorsque ses anciens maîtres voient cette loyauté d'un mauvais œil.",
    "nom": "Samouraï allié",
    "role": "Guerrier d'honneur qui protège ouvertement les villages et les alliés de la Ligue."
   },
   {
    "description": "Souvent un ancien soldat, un chasseur ou un artisan respecté, le gardien vit au milieu des habitants qu'il protège. Il connaît chaque sentier, chaque famille et chaque étranger de passage. En cas d'alerte, il cache les enfants, barricade les entrées et envoie un messager. Son combat est celui de la défense : gagner du temps, jamais chercher la gloire, jusqu'à l'arrivée des renforts de la Ligue.",
    "nom": "Gardien de village",
    "role": "Veilleur enraciné qui défend un hameau et prévient la Ligue du danger."
   },
   {
    "description": "Le messager voyage léger, déguisé en marchand, en pèlerin ou en simple paysan, avec des lettres cachées dans un manche d'outil ou une doublure. Il mémorise aussi des messages entiers pour ne rien laisser à l'ennemi en cas de capture. Rapide à pied comme à cheval, il évite les grandes routes surveillées et connaît les auberges sûres où la Ligue laisse parfois des signes discrets.",
    "nom": "Messager de la Ligue",
    "role": "Liaison discrète entre les refuges, les alliés et les maîtres de la Ligue."
   },
   {
    "description": "Le maître, à l'image de figures comme Hattori Hanzō ou Tsuyu, combine l'expérience du combat et le poids des décisions difficiles. Sa tenue reste sobre, car son autorité vient de la confiance, non des ornements. Il choisit quand frapper, quand patienter et quand renoncer, tout en formant les nouveaux venus. Sa plus grande crainte n'est pas la mort, mais de voir la Ligue devenir ce qu'elle combat.",
    "nom": "Maître de la Ligue",
    "role": "Guide expérimenté qui décide des missions et transmet l'esprit de la Ligue."
   }
  ]
 },
 {
  "couleur": "#1e293b",
  "couleurSecondaire": "#cbd5e1",
  "devise": "Derrière le masque, le Japon obéira.",
  "deviseFormulee": true,
  "histoire": [
   "Les Onmoraki-gumi naissent dans l'ombre des luttes de pouvoir qui déchirent le Japon de la fin du XVIe siècle. Alors que les grands seigneurs s'affrontent pour unifier le pays, ce cercle secret rassemble des ambitieux convaincus que le Japon doit être guidé par une main ferme, la leur. Plutôt que de lever une armée sous leur nom, ils infiltrent les cours, les temples et les réseaux d'influence, et font agir des intermédiaires qui ignorent souvent pour qui ils travaillent vraiment. Cette patience les rend difficiles à repérer, car leurs décisions semblent venir de partout et de nulle part à la fois, sans signature claire.",
   "Leur quête de la boîte et des regalia les conduit à semer la violence sur leur passage, jusqu'à provoquer la vengeance et la résistance de ceux qu'ils ont brisés. Naoe et Yasuke, en remontant leur piste, dévoilent peu à peu des visages, des trahisons et des alliances inattendues. Mais chaque masque arraché en révèle un autre, et le groupe montre une capacité inquiétante à survivre à ses pertes. Leur histoire est celle d'une ambition qui se croit nécessaire, et qui accepte tous les crimes au nom de l'ordre futur. C'est aussi ce qui les rend si dangereux pour un pays déjà fragilisé par la guerre civile.",
   "Leur ombre plane sur les drames qui ouvrent l'histoire de Shadows : attaques de villages, convois interceptés, familles brisées pour une boîte dont presque personne ne connaît le vrai contenu. À mesure que Naoe et Yasuke remontent la piste, le Shinbakufu se révèle moins uni qu'il n'y paraît : ambitions personnelles, rancunes anciennes et visions opposées de l'avenir du Japon fissurent le cercle de l'intérieur. Certains masques tombent, d'autres choisissent de fuir ou de négocier, et le groupe survit en sacrifiant ses membres exposés. Cette capacité à se régénérer fait du Shinbakufu un ennemi durable, dont la défaite complète demanderait bien plus qu'une seule bataille."
  ],
  "id": "onmoraki-gumi",
  "jeux": [
   "shadows"
  ],
  "nom": "Onmoraki-gumi, le Shinbakufu",
  "organisation": "Les Onmoraki-gumi forment un cercle restreint et cloisonné : chaque membre masqué connaît une partie du plan, dispose de ses propres réseaux et peut mobiliser soldats, espions ou assassins sans exposer l'ensemble. Le recrutement vise les personnes déjà proches du pouvoir, séduites par la promesse de peser sur l'avenir du Japon. Leurs méthodes mêlent chantage, corruption, embuscades et assassinats déguisés en accidents ou en actes de guerre. Le secret est leur armure principale : tant que personne ne peut nommer leurs visages, personne ne peut vraiment les accuser. Chacun surveille aussi les autres, car la trahison interne est leur hantise permanente.",
  "presentation": [
   "Dans Assassin's Creed Shadows, les Onmoraki-gumi, aussi appelés Shinbakufu, sont l'ennemi masqué qui tire les ficelles derrière les drames du Japon féodal. Derrière leurs masques inquiétants se cachent des personnages influents, réunis par une même ambition : s'emparer d'un pouvoir capable de décider du destin du pays. Ils ne règnent pas ouvertement ; ils manipulent, menacent et éliminent, laissant les autres porter la responsabilité de leurs crimes. Leur nom même, associé aux démons du folklore, entretient volontairement la crainte autour de leurs réunions secrètes et de leurs ordres sans visage.",
   "Leur traque d'une boîte mystérieuse, liée aux regalia et à des secrets anciens, met en mouvement toute l'histoire de Naoe et de Yasuke. Pour les Onmoraki-gumi, cet objet n'est pas un trésor ordinaire : c'est une clé vers une autorité que personne ne pourrait contester. Face à eux, la Ligue Kakushiba Ikki tente de protéger le Japon d'un avenir écrit par des visages cachés. Le masque devient alors leur symbole parfait : il efface l'homme, ne laisse que la peur, et permet à chacun de nier ce qu'il a fait. Pour leurs victimes, il ne reste souvent qu'un souvenir confus : une silhouette sombre, un masque pâle, puis le silence retombé sur des maisons endeuillées.",
   "Ce qui rend le Shinbakufu si inquiétant, c'est qu'il ne ressemble à aucune armée : pas de château à son nom, pas de bannière levée sur un champ de bataille, seulement des réunions de masques dans des lieux retirés et des ordres qui circulent sans signature. Chacun de ses membres vit une double vie, respectable le jour, conspirateur la nuit, et c'est cette façade qui protège le cercle. Pour Naoe et Yasuke, le combat n'est donc pas seulement une affaire de lames : il faut d'abord découvrir qui se cache derrière chaque masque, puis prouver ce que ces visages ont fait, dans un pays où accuser un puissant peut coûter la vie à l'accusateur."
  ],
  "soldats": [
   {
    "description": "Le masqué porte une armure sombre ou des vêtements de cour selon sa couverture, mais le masque, aux traits inquiétants, ne le quitte pas lors des réunions du groupe. Il peut manier le katana avec compétence, sans être un grand guerrier : sa force vient de ses réseaux et de ses secrets. Le démasquer vaut souvent plus que le tuer, car son nom peut ébranler tout le cercle.",
    "nom": "Masqué des Onmoraki-gumi",
    "role": "Membre du cercle secret, dont l'identité réelle reste cachée même des alliés."
   },
   {
    "description": "Le traqueur voyage avec une petite escorte, interroge les villages, suit les rumeurs et remonte les pistes que d'autres auraient abandonnées. Vêtu de noir, le visage couvert, il utilise la peur comme un outil : un témoin terrorisé parle plus vite. En combat, il coordonne ses hommes plutôt que de chercher le duel, car sa mission compte plus que son honneur, et l'échec se paie très cher.",
    "nom": "Traqueur masqué",
    "role": "Chasseur envoyé sur la piste de la boîte, des témoins et des fugitifs."
   },
   {
    "description": "Le garde porte une armure lamellaire noire, un casque sobre et un katana ou une lance selon son poste. Il tient les portes, escorte les coffres et surveille les abords des lieux où les masqués se rencontrent. Beaucoup ignorent l'identité de leurs maîtres, obéissant à un capitaine bien payé. Discipliné et nombreux, ces gardes transforment un temple paisible ou un relais de route en forteresse silencieuse.",
    "nom": "Garde en armure noire",
    "role": "Soldat chargé de protéger les convois, les temples et les réunions secrètes."
   },
   {
    "description": "L'espion ne porte ni masque ni armure : serviteur, scribe, marchand ou courtisan, il se fond dans la vie quotidienne des puissants. Il copie des lettres, retient des conversations et signale les faiblesses à exploiter, dettes, jalousies ou ambitions secrètes. S'il est découvert, il compte sur ses protecteurs masqués pour le faire disparaître avant qu'il ne parle, ou pour faire taire ceux qui l'ont démasqué.",
    "nom": "Espion de cour",
    "role": "Oreille des Onmoraki-gumi dans les châteaux, les temples et les maisons influentes."
   },
   {
    "description": "Le stratège apparaît rarement en première ligne : il reçoit les rapports, compare les rumeurs, choisit les cibles et décide quel masqué agira, et où. Sa tenue, souvent riche mais sans emblème reconnaissable, rappelle qu'il fréquente les cercles du pouvoir. Son arme est la patience : il prépare pendant des mois une chute politique qui semblera naturelle. Le neutraliser désorganise le groupe, au moins pour un temps.",
    "nom": "Stratège du Shinbakufu",
    "role": "Esprit organisateur qui coordonne les plans et répartit les missions du cercle."
   },
   {
    "nom": "Porteur de la boîte",
    "role": "Gardien chargé de transporter et de protéger le coffret convoité par le cercle.",
    "description": "Le porteur voyage sous escorte, souvent de nuit, le coffret laqué serré contre lui ou caché dans un palanquin banal. Il ne connaît pas toujours ce qu'il transporte, seulement l'ordre de mourir plutôt que de le lâcher. Vêtu sombrement, katana au côté, il évite les grandes routes et change d'itinéraire au moindre doute. Pour le Shinbakufu, perdre la boîte serait pire que perdre un château entier."
   },
   {
    "nom": "Ronin à la solde des masqués",
    "role": "Sabreur sans maître, engagé pour les embuscades et les basses besognes.",
    "description": "Le ronin engagé par les masqués a perdu son seigneur ou sa réputation, et vend son katana au plus offrant sans poser de questions. Armure usée, regard dur, il excelle dans les embuscades de route et les attaques de villages où aucun témoin ne doit survivre. Le Shinbakufu l'apprécie pour une raison simple : si le ronin est capturé ou tué, rien ne remonte jusqu'aux visages cachés qui l'ont payé."
   },
   {
    "nom": "Prêtre ou moine infiltré",
    "role": "Religieux complice qui offre aux masqués des refuges et une couverture respectable.",
    "description": "Sous ses robes de prêtre ou de moine, l'infiltré accueille les réunions secrètes dans son temple, cache des coffrets dans les réserves et écoute les confessions des visiteurs importants. Son autorité spirituelle le met à l'abri des soupçons : qui accuserait un homme de prière ? Il transmet les ordres déguisés en pèlerinages et signale les étrangers trop curieux, faisant du lieu sacré une forteresse invisible du Shinbakufu."
   }
  ]
 },
 {
  "id": "erudito",
  "nom": "Erudito, le Collectif",
  "couleur": "#22d3ee",
  "couleurSecondaire": "#164e63",
  "devise": "La vérité ne s'achète pas : elle se libère.",
  "deviseFormulee": true,
  "presentation": [
   "Erudito est le nom que se donne un collectif de hackers anonymes du monde moderne, décidé à exposer les secrets d'Abstergo et, derrière l'entreprise, ceux de l'Ordre des Templiers. Pas de visage, pas de chef connu, pas de quartier général à prendre d'assaut : seulement des pseudonymes, des messages chiffrés et des fuites soigneusement préparées. Pour ses membres, une multinationale qui fouille la mémoire génétique des gens et surveille ses ennemis ne doit jamais pouvoir agir sans témoins. Leur arme n'est pas la lame, mais l'information rendue publique.",
   "Le Collectif se situe en marge de la guerre entre Assassins et Templiers. Il peut aider les uns en révélant les plans des autres, tout en gardant ses distances et ses propres méthodes. Ses membres se méfient de toutes les organisations secrètes, même de celles qui prétendent défendre la liberté. Cette indépendance fait sa force et son mystère : on ne sait jamais exactement qui parle au nom d'Erudito, combien ils sont, ni jusqu'où ils sont prêts à aller. Une seule certitude demeure : quand Abstergo cache quelque chose, quelqu'un, quelque part, essaie de le montrer."
  ],
  "histoire": [
   "Erudito apparaît dans le présent moderne, à l'ère des serveurs, des caméras et des données personnelles devenues une richesse. Pendant qu'Abstergo développe l'Animus et transforme les souvenirs des ancêtres en produits, le Collectif s'infiltre dans ses réseaux, copie des documents et laisse des messages là où les employés et les analystes finiront par les trouver. Ces fuites entretiennent le doute au sein même de l'entreprise : chacun peut découvrir que son travail sert un dessein bien plus sombre qu'annoncé. Chaque message laissé derrière eux est aussi une invitation à douter, adressée à ceux qui travaillent sans savoir pour qui.",
   "Au fil des années, malgré les traques et les mesures de sécurité d'Abstergo, le Collectif continue de refaire surface, sous la même signature ou des formes voisines. Ses révélations accompagnent les grandes étapes du présent moderne, des recherches sur les Fragments d'Éden aux opérations clandestines de l'entreprise. Erudito ne gagne jamais de bataille rangée, et c'est bien le principe : une copie de fichier survit à toutes les descentes. Tant qu'il restera un réseau à pénétrer et un secret à publier, le Collectif pourra renaître ailleurs, avec d'autres mains sur le clavier."
  ],
  "organisation": "Erudito fonctionne comme un réseau horizontal : des cellules et des individus qui ne se connaissent pas forcément, reliés par des canaux chiffrés et une signature commune. Le recrutement se fait par la réputation et la confiance, jamais par des bureaux ou des uniformes. Chacun apporte une compétence, intrusion, analyse, diffusion ou protection des sources. Le Collectif privilégie les fuites vérifiées et mises en scène pour frapper l'opinion, plutôt que les attaques aveugles. Cette structure diffuse le rend presque impossible à démanteler d'un seul coup, mais elle rend aussi ses décisions lentes et parfois imprévisibles.",
  "soldats": [
   {
    "description": "Le hacker travaille de nuit, capuche relevée ou visage dans l'ombre d'un écran, loin de tout uniforme. Ses armes sont un clavier, des programmes d'intrusion et une patience redoutable face aux pare-feu d'Abstergo. Il ne cherche pas l'affrontement physique : il entre, copie, efface ses traces et ressort avant l'alerte. Si la sécurité réagit, il coupe la connexion et disparaît, laissant l'entreprise face à ses propres journaux vides.",
    "nom": "Hacker du Collectif",
    "role": "Membre anonyme qui pénètre les réseaux d'Abstergo et en extrait les secrets."
   },
   {
    "description": "L'analyste passe des heures devant plusieurs écrans, casque sur les oreilles, à comparer des courriels, des rapports et des enregistrements dérobés. Sa tenue est celle de n'importe quel noctambule, mais son travail est méthodique : dater, recouper, retirer ce qui exposerait une source. Il transforme une masse de fichiers bruts en révélation lisible par le public. Sans lui, une fuite spectaculaire risquerait de n'être qu'un bruit vite oublié.",
    "nom": "Analyste des fuites",
    "role": "Membre qui trie, vérifie et met en forme les documents volés avant publication."
   },
   {
    "description": "La taupe porte le badge, le costume ou l'uniforme de son poste, et rien ne la distingue de ses collègues. Elle observe les réunions, les accès refusés et les projets dont on ne parle qu'à voix basse, puis transmet par des canaux prudents. Elle ne pirate pas toujours elle-même : parfois, un mot de passe aperçu ou un horaire suffit. Découverte, elle risque son emploi et sa liberté.",
    "nom": "Taupe infiltrée",
    "role": "Source placée à l'intérieur ou près d'Abstergo, qui transmet ce qu'elle voit."
   },
   {
    "description": "Le passeur change souvent de lieu, de compte et d'apparence, avec des vêtements ordinaires choisis pour ne pas attirer l'œil. Il dépose une clé chiffrée, relaie un message, prête un serveur ou une planque le temps d'une opération. Son arme est la discrétion : il ne connaît qu'un maillon de la chaîne, jamais toute l'opération. Si un relais tombe, les autres continuent, et la fuite finit quand même par sortir.",
    "nom": "Passeur et relais",
    "role": "Intermédiaire qui fait circuler messages, fichiers et matériel sans laisser de trace directe."
   },
   {
    "description": "La voix du Collectif n'a ni visage ni nom : un texte, parfois une voix déformée, et une signature que les initiés reconnaissent. Elle choisit le moment et le ton de chaque révélation, entre avertissement, ironie et accusation documentée. Son but n'est pas de convaincre Abstergo, mais de briser son image publique et de prévenir ceux qu'elle exploite. Derrière cette voix unique peuvent se cacher plusieurs membres.",
    "nom": "Voix du Collectif",
    "role": "Porte-parole anonyme qui signe les messages publics d'Erudito."
   }
  ],
  "jeux": [
   "ac3",
   "black-flag",
   "rogue",
   "unity",
   "syndicate"
  ]
 },
 {
  "couleur": "#84cc16",
  "couleurSecondaire": "#14532d",
  "devise": "La lune nous guide, la forêt nous garde.",
  "deviseFormulee": true,
  "histoire": [
   "Les Filles d'Artémis tirent leur identité des cultes anciens dédiés à la déesse, protectrice des jeunes filles, des accouchements et des animaux sauvages. Dans Assassin's Creed Odyssey, elles forment une communauté de chasseresses installée dans les régions boisées de la Grèce, notamment autour de leurs sanctuaires et de leurs camps de chasse. Leur cheffe la plus connue, Daphnae, veille sur ses sœurs et sur les épreuves de chasse qu'elle impose, au nom de la déesse, à celles et ceux qui veulent prouver leur valeur face aux bêtes les plus redoutées du pays.",
   "Ces épreuves consistent à traquer des bêtes légendaires, des animaux immenses et agressifs qui terrorisent les environs : sangliers monstrueux, lions, ours ou loups d'une taille surnaturelle. Le misthios qui les affronte gagne le respect des Filles, mais aussi un dilemme, car Daphnae demande parfois de choisir entre la gloire de la chasse et la vie d'une créature que la déesse protège. Cette tension résume leur histoire : défendre l'équilibre de la nature, même contre les héros, et rappeler que toute chasse a un prix, surtout lorsque la proie est sacrée. Les chasseresses, elles, continuent de veiller en silence sur les forêts grecques, indifférentes aux guerres des cités comme aux ambitions des rois."
  ],
  "id": "filles-artemis",
  "jeux": [
   "odyssey"
  ],
  "nom": "Filles d'Artémis",
  "organisation": "La communauté est dirigée par une cheffe expérimentée, comme Daphnae, qui attribue les territoires de chasse, organise les rituels et juge les fautes contre la déesse. Les chasseresses vivent en petits groupes autour d'un sanctuaire ou d'un camp forestier, partagent la nourriture, les peaux et les flèches, et s'entraînent dès l'enfance au tir à l'arc, au pistage et à la survie. Le recrutement se fait parmi les jeunes femmes qui choisissent cette vie libre, loin des cités. Leur discipline est simple : respecter la forêt, ne jamais chasser par vanité et protéger ses sœurs avant tout.",
  "presentation": [
   "Dans les forêts de la Grèce antique, loin des assemblées et des champs de bataille, vivent les Filles d'Artémis, des chasseresses qui ont voué leur vie à la déesse de la chasse et de la lune. Elles portent des peaux de bêtes, manient l'arc avec une précision redoutable et connaissent chaque sentier, chaque source et chaque tanière de leur territoire. Pour les villageois, ce sont des figures à la fois rassurantes et inquiétantes : elles protègent les bois et les voyageurs égarés, mais malheur à celui qui chasse sans respect ou qui profane un sanctuaire.",
   "Leur monde est celui de la nature sauvage, qu'elles considèrent comme un temple à ciel ouvert. Elles traquent les bêtes dangereuses, veillent sur les animaux sacrés et transmettent leurs savoirs de femme en femme, à l'écart des cités en guerre. Face au misthios Kassandra ou Alexios, elles se montrent méfiantes, parfois hostiles, car un étranger armé n'est jamais innocent à leurs yeux. Pourtant, lorsqu'une menace dépasse les forces d'une seule chasseresse, elles savent reconnaître une alliée capable de respecter leurs règles et la déesse qu'elles servent."
  ],
  "soldats": [
   {
    "description": "Daphnae porte des peaux de bêtes, un arc finement travaillé et les marques de sa dévotion à Artémis. Chasseresse hors pair, elle connaît les bêtes légendaires mieux que personne et décide qui peut les traquer. Au combat, elle reste à distance, décoche des flèches précises et protège ses sœurs. Sa parole fait loi dans les camps, car elle parle au nom de la déesse autant qu'en son nom propre.",
    "nom": "Daphnae, cheffe des chasseresses",
    "role": "Dirigeante spirituelle et militaire des Filles d'Artémis dans sa région."
   },
   {
    "description": "La chasseresse porte une tunique courte, des peaux de cerf ou de loup et un carquois toujours plein. Elle se déplace sans bruit entre les arbres, grimpe aux rochers et tire depuis les hauteurs avant que l'ennemi comprenne d'où vient la flèche. En combat rapproché, elle utilise une dague ou une lance courte, mais préfère fuir dans les bois pour reprendre l'avantage à distance.",
    "nom": "Chasseresse à l'arc",
    "role": "Combattante de base chargée de défendre le territoire et les sanctuaires."
   },
   {
    "description": "La traqueuse lit les empreintes, les branches cassées et les odeurs portées par le vent comme d'autres lisent des lettres. Équipée d'un arc puissant, de pièges et de flèches empoisonnées ou enflammées selon la proie, elle prépare le terrain avant l'affrontement. Face à un sanglier monstrueux ou à un lion immense, son sang-froid fait la différence entre une chasse réussie et un massacre.",
    "nom": "Traqueuse de bêtes",
    "role": "Spécialiste du pistage des animaux dangereux et des bêtes légendaires."
   },
   {
    "description": "La gardienne veille sur les autels, les statues et les bois sacrés où nul ne doit verser le sang sans permission. Elle porte une lance, un arc et souvent une couronne de feuillage ou un diadème en forme de croissant de lune. Son rôle n'est pas seulement militaire : elle accueille les voyageuses, soigne les blessées et rappelle aux imprudents que la déesse punit ceux qui méprisent ses lois.",
    "nom": "Gardienne du sanctuaire",
    "role": "Protectrice des lieux sacrés, des offrandes et des animaux consacrés à Artémis."
   },
   {
    "description": "La novice porte des vêtements simples de cuir et de lin, un petit arc d'entraînement et une dague à la ceinture. Elle apprend à suivre une piste, à dépecer un gibier, à reconnaître les plantes utiles et à tirer sans trembler. Ses aînées la surveillent, car une erreur peut coûter une vie. Si elle prouve son courage et son respect de la nature, elle deviendra chasseresse.",
    "nom": "Jeune sœur novice",
    "role": "Recrue en formation qui apprend la chasse, les rituels et la vie en forêt."
   }
  ]
 },
 {
  "couleur": "#d97706",
  "couleurSecondaire": "#7c2d12",
  "devise": "Protéger l'Égypte, du Nil au désert.",
  "deviseFormulee": true,
  "histoire": [
   "À l'origine, le nom de Medjaÿ désignait des populations du désert oriental et de Nubie, réputées pour leur connaissance des pistes, leur endurance et leur habileté d'archers. Au fil des siècles, des Medjaÿ ont été recrutés comme éclaireurs, gardes et policiers du désert, protégeant les caravanes, les mines d'or et les frontières de l'Égypte. Leur réputation de gardiens fiables s'est construite sur cette vie rude, entre sable, rochers et fleuve, loin des palais et de leurs intrigues. Cette tradition ancienne explique le respect presque sacré qui entoure encore leur nom dans les villages les plus reculés du pays.",
   "Dans Origins, l'Égypte de Bayek est celle des derniers pharaons, dominée par Cléopâtre, Ptolémée et l'influence grandissante de Rome. Les anciens repères s'effondrent, et la fonction de Medjaÿ, autrefois respectée, ne survit plus qu'à travers quelques familles comme celle de Bayek, qui l'a reçue de son père Sabu. Après la mort de son fils Khemu, tué par l'Ordre des Anciens, Bayek transforme son devoir de protecteur en quête de vengeance, puis en fondation de Ceux qu'on ne voit pas, ancêtres des Assassins. Le dernier Medjaÿ devient ainsi le premier d'une nouvelle confrérie."
  ],
  "id": "medjay",
  "jeux": [
   "origins"
  ],
  "nom": "Les Medjaÿ",
  "organisation": "Les Medjaÿ ne forment pas une grande armée hiérarchisée : chacun veille sur un territoire, un village ou une oasis, souvent en transmettant la charge au sein de sa famille, comme Bayek l'a reçue de son père. Le Medjaÿ connaît les habitants, les pistes, les points d'eau et les dangers de sa région, et il agit seul ou avec l'aide de volontaires locaux. Son recrutement repose sur la confiance et l'exemple plutôt que sur un examen. Ses méthodes sont directes : patrouiller, enquêter, protéger les convois et affronter bandits ou soldats abusifs lorsque la parole ne suffit plus.",
  "presentation": [
   "Les Medjaÿ sont les protecteurs traditionnels de l'Égypte antique, des gardiens chargés de veiller sur les villages, les routes du désert, les temples et les nécropoles. Ni soldats d'une armée régulière ni prêtres, ils occupent une place à part : on les appelle quand un village est menacé, quand des bandits rôdent, quand une tombe est profanée ou quand les autorités sont trop loin, trop lentes ou trop corrompues pour agir. Leur autorité vient de la confiance des habitants autant que de leurs armes. On les reconnaît à leur bouclier, à leur arc et à cette réputation d'hommes justes qui ne servent aucun maître ambitieux.",
   "Dans Assassin's Creed Origins, cette fonction est devenue rare, presque éteinte. Bayek, Medjaÿ de l'oasis de Siwa, est présenté comme le dernier de son ordre, héritier d'une charge transmise dans sa famille. Il parcourt l'Égypte de son époque, entre le Nil, les pyramides, Alexandrie et les déserts, pour aider les gens ordinaires écrasés par les puissants. À travers lui, le jeu montre ce que les Medjaÿ représentaient : un bouclier pour les faibles, dans un pays déchiré par les ambitions des pharaons, des prêtres et de l'Ordre des Anciens."
  ],
  "soldats": [
   {
    "description": "Bayek porte les vêtements de Siwa, un bouclier, un arc et des armes variées. Accompagné de son aigle Senu, il observe ses ennemis depuis le ciel avant de frapper. Combattant complet, il sait aussi bien tirer à l'arc, se battre au corps à corps que se faufiler en silence. Sa force vient de son devoir : protéger les siens, même au prix de sa vie.",
    "nom": "Bayek, dernier Medjaÿ",
    "role": "Protecteur de Siwa devenu fondateur de Ceux qu'on ne voit pas."
   },
   {
    "description": "Le protecteur de village porte une tunique de lin, un bouclier de bois et de cuir, une lance ou une épée courte et un arc pour les alertes lointaines. Il connaît chaque famille, chaque champ et chaque puits de son territoire. En cas d'attaque de bandits ou de bêtes sauvages, il organise la défense, met les enfants à l'abri et se bat en première ligne pour donner l'exemple.",
    "nom": "Protecteur de village",
    "role": "Gardien local chargé de la sécurité des habitants et de leurs biens."
   },
   {
    "description": "L'éclaireur voyage léger, avec une outre d'eau, un arc, des flèches et un bouclier accroché dans le dos. Il suit les caravanes, repère les traces de pillards, surveille les points d'eau et guide les voyageurs égarés. Sa connaissance du désert est son arme principale : il sait où trouver l'ombre, éviter les tempêtes de sable et tendre une embuscade là où l'ennemi ne voit que des dunes.",
    "nom": "Éclaireur du désert",
    "role": "Patrouilleur des pistes, des oasis et des frontières sableuses de l'Égypte."
   },
   {
    "description": "Le garde des nécropoles patrouille entre les pyramides, les mastabas et les temples funéraires, une lance et une torche à la main la nuit. Il traque les pilleurs de tombes, qui risquent de lourdes peines pour avoir profané les morts. Son travail est solitaire et dangereux, entre couloirs piégés, bêtes sauvages et voleurs armés, mais il protège la mémoire des ancêtres et la paix des défunts.",
    "nom": "Garde des nécropoles",
    "role": "Veilleur des tombes, des temples et des trésors sacrés des morts."
   },
   {
    "description": "Le patrouilleur du Nil se déplace en barque entre les villages riverains, armé d'un arc, d'une lance et d'un bouclier. Il escorte les bateaux de grain, surveille les crocodiles et les hippopotames qui menacent les pêcheurs, et intervient contre les pirates du fleuve. Le Nil étant la route principale de l'Égypte, sa vigilance protège le commerce, les récoltes et la nourriture de tout un pays.",
    "nom": "Patrouilleur du Nil",
    "role": "Gardien des quais, des barques et des villages le long du fleuve."
   }
  ]
 },
 {
  "id": "borgia",
  "nom": "Famille Borgia",
  "couleur": "#7f1d1d",
  "couleurSecondaire": "#e9c979",
  "devise": "Rome nous appartient, et l'Italie suivra.",
  "deviseFormulee": true,
  "presentation": [
   "Les Borgia ne sont pas un ordre secret comme les Assassins ou les Templiers : c'est une famille, mais une famille qui a transformé la papauté en instrument de pouvoir. Originaires d'Espagne, installés en Italie, Rodrigo Borgia devient le pape Alexandre VI et place ses enfants, Cesare et Lucrèce, au cœur de ses ambitions. Dans Assassin's Creed II et Brotherhood, leur cour de Rome mêle faste, corruption, mariages arrangés et éliminations discrètes, le tout sous les couleurs rouge et or qui signalent partout leur présence.",
   "Leur force tient à ce mélange unique : l'autorité religieuse du Vatican, l'argent des terres et des charges vendues au plus offrant, et l'armée que Cesare lève pour conquérir la Romagne et tenir Rome. Là où les Templiers agissent dans l'ombre depuis des siècles, les Borgia avancent au grand jour, persuadés que personne n'osera toucher à la famille du pape. C'est précisément cette arrogance qui fait d'eux la cible d'Ezio Auditore, venu à Rome pour libérer la ville de leur emprise."
  ],
  "histoire": [
   "L'ascension commence avec Rodrigo, cardinal ambitieux devenu pape Alexandre VI en 1492, dans des conditions que ses ennemis jugent déjà douteuses. Il fait de son fils Cesare un cardinal, puis un chef de guerre, et marie sa fille Lucrèce au gré des alliances utiles. En Italie, les Borgia écrasent ou achètent les familles rivales, s'emparent de villes et placent leurs fidèles aux postes clés de l'Église. Rodrigo, lié de longue date aux Templiers, cherche aussi les Fragments d'Éden, convaincu qu'ils lui donneront un pouvoir sans limite sur les hommes.",
   "La chute vient de Rome même : Ezio, soutenu par les Assassins et par le peuple romain lassé des taxes et des soldats, démantèle peu à peu leur réseau, tour après tour, quartier après quartier. Cesare, privé de ses appuis et de son argent, finit trahi par les siens et exilé loin d'Italie, tandis que la mort de Rodrigo met fin au règne de la famille sur le Vatican. Les Borgia laissent derrière eux une réputation de poison, de débauche et d'ambition dévorante, que l'Histoire n'a jamais vraiment effacée."
  ],
  "organisation": "Les Borgia fonctionnent comme une cour autant que comme une armée : le pape décide, Cesare commande les troupes et la peur, Lucrèce sert les alliances, et une foule de capitaines, d'espions, de banquiers et de gardes exécutent. Les charges religieuses et les terres se vendent pour financer les campagnes, les tours de garde surveillent Rome, et les opposants disparaissent ou sont ruinés. Tout repose sur la loyauté achetée plutôt que sur une conviction : quand l'argent et la peur faiblissent, l'édifice entier commence à craquer.",
  "soldats": [
   {
    "nom": "Garde du Vatican",
    "role": "Soldat chargé de protéger le pape, ses palais et les cérémonies officielles.",
    "description": "Le garde du Vatican porte une armure soignée aux couleurs rouge et or, une hallebarde ou une épée, et tient les portes des palais pontificaux. Choisi pour sa prestance autant que pour son bras, il impressionne les visiteurs avant même de combattre. En cas d'alerte, ces gardes se regroupent vite autour de la famille, formant un mur de lances entre les Borgia et leurs ennemis."
   },
   {
    "nom": "Soldat Borgia",
    "role": "Fantassin des troupes qui occupent Rome et tiennent les quartiers de la ville.",
    "description": "Le soldat Borgia patrouille les rues de Rome en armure rouge, épée au côté, parfois une arbalète ou une arquebuse pour les postes en hauteur. Payé par la famille, il fait régner l'ordre à coups de taxes forcées et d'arrestations, ce qui le rend détesté du peuple. En groupe, il est dangereux ; isolé sur un toit, il devient une proie facile pour un Assassin patient."
   },
   {
    "nom": "Capitaine Borgia",
    "role": "Officier qui commande une tour, un quartier ou une troupe de la famille.",
    "description": "Le capitaine Borgia tient une tour de garde ou un secteur de Rome, avec une armure plus riche, une cape rouge et des ordres directs de Cesare. Il organise les patrouilles, encaisse les taxes et signale toute agitation au palais. Tant qu'il vit, son quartier reste verrouillé ; sa mort, souvent suivie de l'incendie de sa tour, libère les habitants et rend le secteur aux Assassins."
   },
   {
    "nom": "Espion et courrier Borgia",
    "role": "Messager et informateur qui relie le Vatican aux alliés et aux garnisons.",
    "description": "L'espion Borgia voyage léger, en habits discrets de marchand ou de clerc, une dague cachée sous le manteau et des lettres scellées dans sa sacoche. Il écoute dans les tavernes, suit les suspects et rapporte au palais les noms des mécontents. Intercepter un courrier permet parfois aux Assassins de connaître les plans de Cesare avant même ses propres capitaines, un avantage précieux dans la guerre des rues."
   },
   {
    "nom": "Assassin à gages",
    "role": "Tueur payé par la famille pour éliminer un gêneur sans salir ses mains.",
    "description": "L'assassin à gages n'a ni uniforme ni bannière : il reçoit un nom, une bourse et une date, puis disparaît dans la foule de Rome. Dague, poison ou chute arrangée, il choisit la méthode la plus discrète et ne connaît souvent que l'intermédiaire qui l'a engagé. Les Borgia s'en servent contre les témoins gênants, mais un tueur acheté peut toujours être acheté par un autre, ou retourner sa lame."
   }
  ],
  "jeux": [
   "ac2",
   "brotherhood"
  ]
 },
 {
  "id": "huit-tigres",
  "nom": "Les Huit Tigres",
  "couleur": "#b91c1c",
  "couleurSecondaire": "#e7e5e4",
  "devise": "Le palais nous appartient, l’Empire nous obéit",
  "deviseFormulee": true,
  "presentation": [
   "Dans la Chine des Ming, en 1526, les Huit Tigres règnent moins depuis un trône que depuis les couloirs du palais impérial. Ce cercle d’eunuques influents entoure l’empereur, contrôle l’accès à sa personne, filtre les informations et place ses fidèles aux postes qui comptent. Pour Shao Jun, Assassin revenue d’Italie après sa formation auprès d’Ezio Auditore, ils sont l’ennemi à abattre : ce sont eux qui ont presque anéanti la Confrérie chinoise et transformé la cour en piège permanent.",
   "Leur force ne tient pas seulement aux gardes et aux lames. Elle tient à la peur, aux dossiers, aux faveurs accordées ou retirées, et à des liens discrets avec l’Ordre des Templiers, dont ils partagent le goût du contrôle. Sous leurs robes de cour et leurs sourires mesurés, les Tigres veulent un Empire docile, administré par quelques mains sûres. Shao Jun, porteuse d’une mystérieuse boîte héritée du passé, devient pour eux une menace à éliminer avant qu’elle ne rallume la flamme des Assassins. Leur nom même, celui de prédateurs patients, dit leur méthode : attendre dans l’ombre du trône, puis frapper quand la proie ne peut plus fuir ni appeler à l’aide."
  ],
  "histoire": [
   "Le groupe tire son nom d’un cercle d’eunuques puissants de la cour Ming, mais dans le récit de Shao Jun, il a survécu et s’est reformé autour de figures comme Zhang Yong. À mesure que l’empereur Jiajing se retire des affaires et cherche l’immortalité, les Tigres occupent le vide : ils écartent les fonctionnaires gênants, surveillent les lettrés, punissent les opposants et font de la Cité interdite une forteresse où chaque porte peut se refermer sur un intrus.",
   "Leur purge contre les Assassins de Chine a laissé Shao Jun presque seule, contrainte de fuir, d’apprendre loin de chez elle, puis de revenir en secret. Sa vengeance est aussi une reconquête : éliminer les Tigres un à un, libérer ceux qu’ils tiennent, et empêcher que leurs alliés templiers ne mettent la main sur les secrets qu’elle protège. Chaque assassinat fissure leur réseau, mais révèle aussi à quel point le palais, les prisons et les routes de l’Empire sont déjà entre leurs griffes. De retour en Chine, elle avance donc de ville en ville, de prison en résidence surveillée, en apprenant à chaque étape l’ampleur du réseau qu’elle doit défaire seule, sans armée ni refuge sûr."
  ],
  "organisation": "Au sommet, les Tigres eux-mêmes décident en petit comité, puis leurs ordres descendent par les eunuques de confiance, les officiers de palais et les gardes impériaux jusqu’aux patrouilles des rues et des prisons. Chacun surveille l’échelon inférieur, rapporte les rumeurs et peut dénoncer un collègue pour avancer. Les faveurs, les promotions et les punitions entretiennent cette chaîne de loyauté intéressée. Officiellement, tout sert l’empereur ; en réalité, l’information remonte vers les Tigres, qui choisissent ce que le souverain verra, entendra et signera, transformant l’administration en instrument de leur pouvoir personnel. Rien n’est laissé au hasard, car la loyauté, ici, se paie, se surveille et se punit chaque jour.",
  "soldats": [
   {
    "nom": "Garde du palais",
    "role": "Soldat chargé de tenir les portes, les cours et les couloirs de la résidence impériale.",
    "description": "Casque ou chapeau officiel, armure lamellaire sur une tunique aux couleurs de la garde, le garde du palais porte lance, sabre courbe et parfois un bouclier. Il patrouille en groupe, contrôle les laissez-passer et donne l’alerte au moindre visage inconnu. Dans les couloirs étroits, il avance prudemment, lance en avant, pour repousser Shao Jun vers ses camarades plutôt que la poursuivre seul."
   },
   {
    "nom": "Arbalétrier impérial",
    "role": "Tireur posté sur les toits, les tours et les galeries pour couvrir les patrouilles.",
    "description": "Vêtu plus légèrement que les gardes de porte, avec une tunique sombre et une protection de cuir, l’arbalétrier manie une arbalète puissante et garde une courte lame à la ceinture. Il préfère les positions hautes, d’où il vise les intrus qui traversent les cours. Son tir lent mais précis oblige Shao Jun à courir d’abri en abri, pendant que les patrouilles ferment les sorties."
   },
   {
    "nom": "Lancier de patrouille",
    "role": "Fantassin des rues, des prisons et des abords des bâtiments officiels.",
    "description": "Le lancier porte une armure simple, un casque rond et une longue lance à la pointe effilée, complétée par un sabre. En formation, ses camarades et lui bloquent une ruelle ou une porte en présentant leurs pointes, rendant l’approche frontale très dangereuse. Il connaît les quartiers qu’il surveille, interroge les passants et n’hésite pas à sonner l’alerte dès qu’une silhouette voilée disparaît sur un toit."
   },
   {
    "nom": "Agent eunuque",
    "role": "Informateur et homme de main infiltré dans les services du palais.",
    "description": "Robe de fonctionnaire, chapeau noir et démarche discrète : l’agent eunuque se fond parmi les serviteurs et les scribes, une dague cachée dans sa manche. Il écoute aux portes, transmet les ordres des Tigres, désigne les suspects aux gardes et peut faire disparaître un document gênant. Il évite le combat ouvert, mais son vrai danger est ailleurs : il sait qui fréquente qui, et à qui le rapporter."
   },
   {
    "nom": "Officier des Tigres",
    "role": "Commandant local qui coordonne gardes, prisons et pièges tendus à Shao Jun.",
    "description": "Armure plus ornée, cape ou insignes de rang et sabre de qualité signalent l’officier qui parle au nom des Tigres, comme les lieutenants de Zhang Yong. Il ne patrouille pas : il place ses hommes, ferme les issues, fait fouiller les bâtiments et ordonne les exécutions. Au combat, il reste entouré de gardes, frappe avec assurance et cherche à encercler son adversaire plutôt qu’à risquer un duel loyal."
   }
  ],
  "jeux": [
   "chronicles-china"
  ]
 },
 {
  "id": "compagnie-indes",
  "nom": "Compagnie des Indes orientales",
  "couleur": "#92400e",
  "couleurSecondaire": "#fbbf24",
  "devise": "Le commerce d’abord, l’Empire toujours",
  "deviseFormulee": true,
  "presentation": [
   "En 1841, la Compagnie des Indes orientales n’est plus seulement une entreprise de marchands : c’est une puissance qui lève des armées, administre des territoires et négocie d’égal à égal avec les princes indiens. Depuis ses comptoirs et ses garnisons, elle étend l’influence britannique, surveille le Pendjab encore indépendant et convoite ses richesses. Pour Arbaaz Mir, Assassin d’Amritsar, elle incarne une domination qui avance sous couvert de commerce, de traités et de protection. Ses drapeaux, ses forts et ses registres dessinent une carte où le profit et la conquête se confondent presque toujours, au détriment des populations prises entre les deux.",
   "Derrière les uniformes et les registres se cache aussi une ambition plus secrète. Des hommes liés aux Templiers, comme le capitaine William Sleeman, cherchent le Koh-i-Noor, diamant légendaire du trésor sikh, dont la valeur dépasse de loin celle d’une pierre précieuse. La Compagnie fournit à cette quête soldats, espions, convois et prisons. Arbaaz doit donc protéger à la fois les siens, la femme qu’il aime et un artefact que trop de mains veulent saisir. Dans les rues d’Amritsar, cette menace prend des visages ordinaires : une patrouille qui s’arrête, une porte qu’on enfonce, un nom qu’on cherche."
  ],
  "histoire": [
   "Née comme compagnie commerciale anglaise, l’organisation a grandi au fil des conquêtes, des alliances et des dettes imposées aux dirigeants locaux. Au XIXe siècle, elle gouverne de vastes régions de l’Inde, entretient une armée immense composée en grande partie de soldats indiens encadrés par des officiers britanniques, et regarde vers les frontières du nord-ouest. La mort du maharaja Ranjit Singh, en 1839, a fragilisé l’Empire sikh et attisé toutes les convoitises autour du Pendjab. Elle sait aussi jouer des rivalités entre princes, offrir sa protection aux uns pour mieux isoler les autres, puis transformer une aide militaire en tutelle durable et coûteuse.",
   "C’est dans ce climat tendu qu’Arbaaz Mir croise la route de Sleeman et de ses hommes. Vols, poursuites, infiltrations de palais et de camps militaires rythment leur affrontement, tandis que la Compagnie resserre son étau sur Amritsar. Quelques années plus tard, la guerre puis l’annexion du Pendjab montreront jusqu’où cette logique d’expansion pouvait aller, avant que la révolte de 1857 ne mette fin au règne direct de la Compagnie sur l’Inde britannique. Pour Arbaaz, défendre le Pendjab ne signifie donc pas seulement vaincre un capitaine ambitieux : il faut retarder une machine bien plus vaste que lui."
  ],
  "organisation": "À Londres, les directeurs fixent les grandes orientations, puis le gouverneur général et les présidences locales les traduisent en ordres, en impôts et en campagnes militaires. En dessous, officiers britanniques, administrateurs, collecteurs et intermédiaires indiens font fonctionner la machine, tandis que les régiments de cipayes assurent la présence armée sur le terrain. Cette chaîne mélange profit et gouvernement : chaque comptoir doit rapporter, chaque territoire doit obéir, et les agents de la Compagnie surveillent aussi bien les marchés que les cours princières et les routes stratégiques. Même les marchands, les banquiers et les espions participent à cette chaîne, car l’information vaut parfois autant qu’un régiment entier sur une frontière disputée.",
  "soldats": [
   {
    "nom": "Cipaye",
    "role": "Soldat indien recruté par la Compagnie, pilier de son armée en Inde.",
    "description": "Tunique rouge ou sombre selon le régiment, turban ou coiffe réglementaire, cartouchière en bandoulière : le cipaye porte un fusil à baïonnette et un sabre court. Il garde les portes, escorte les convois et tient les positions en formation serrée. Beaucoup servent loin de chez eux, pour la solde et la discipline, et se retrouvent face à Arbaaz sans toujours savoir quels secrets leurs officiers poursuivent."
   },
   {
    "nom": "Officier britannique",
    "role": "Commandant et représentant de la Compagnie auprès des troupes et des notables.",
    "description": "Uniforme écarlate ou bleu foncé, épaulettes, sabre au côté et pistolet à la ceinture : l’officier affiche son rang jusque dans sa posture. Il donne les ordres, interroge les prisonniers et négocie avec les autorités locales, parfois avec une politesse glaciale. Au combat, il reste près de ses hommes pour les rallier, mais préfère faire tirer ses fusiliers plutôt que s’exposer seul face à un Assassin."
   },
   {
    "nom": "Fusilier de garnison",
    "role": "Fantassin chargé des postes de garde, des prisons et des patrouilles urbaines.",
    "description": "Coiffé d’un shako ou d’un casque léger, le fusilier porte une tunique boutonnée, un havresac et un long fusil qu’il recharge lentement après chaque tir. Posté sur un rempart ou à un carrefour, il surveille les toits et les ruelles, puis donne l’alerte en criant ou en tirant. Sa force est le nombre : plusieurs fusils braqués sur une cour laissent peu de place à la fuite."
   },
   {
    "nom": "Cavalier léger",
    "role": "Éclaireur et poursuivant rapide sur les routes et aux abords des villes.",
    "description": "Tunique ajustée, turban ou casque, lance ou sabre courbe et carabine en bandoulière : le cavalier léger patrouille vite et loin. Il escorte les courriers, traque les fugitifs dans la poussière et peut couper la retraite d’Arbaaz avant l’arrivée des fantassins. À cheval, il charge en groupe pour disperser une foule ; à pied, il devient un soldat ordinaire, moins à l’aise dans les ruelles étroites."
   },
   {
    "nom": "Agent de la Compagnie",
    "role": "Espion, interprète ou intermédiaire qui renseigne les officiers et prépare les arrestations.",
    "description": "Habillé comme un marchand, un scribe ou un serviteur selon sa couverture, l’agent ne porte qu’une dague ou un pistolet dissimulé. Il écoute dans les bazars, achète des informations, suit les suspects et indique aux patrouilles quelle maison fouiller. Des hommes comme ceux de Sleeman s’appuient sur ce réseau discret : sans tirer un coup de feu, l’agent peut livrer un Assassin, un trésor ou une famille entière."
   }
  ],
  "jeux": [
   "chronicles-india"
  ]
 },
 {
  "id": "tcheka",
  "nom": "La Tchéka",
  "couleur": "#dc2626",
  "couleurSecondaire": "#94a3b8",
  "devise": "Surveiller, démasquer, frapper",
  "deviseFormulee": true,
  "presentation": [
   "En 1918, alors que la Russie s’enfonce dans la guerre civile, la Tchéka est l’œil et le poing du nouveau pouvoir bolchevique. Cette police politique traque les opposants réels ou supposés, fouille les appartements, arrête la nuit et fait régner la peur dans les villes qu’elle contrôle. Pour Nikolaï Orelov, Assassin épuisé qui veut quitter le pays avec sa famille, elle transforme chaque gare, chaque rue et chaque contrôle de papiers en danger mortel. Son nom seul, murmuré dans un escalier ou sur un quai, suffit à faire taire une conversation et à disperser une file d’attente en quelques secondes.",
   "Son affrontement avec la Tchéka dépasse pourtant la seule politique. Une jeune survivante de la famille impériale, Anastasia, et des artefacts anciens attirent l’attention de forces qui veulent s’en servir, dans une ombre qui se prolongera bien plus tard, à l’époque moderne, autour de recherches comme le projet Phoenix. Nikolaï, pris entre les ordres de la Confrérie, les agents du régime et ses propres promesses, doit choisir ce qu’il protège vraiment : une mission, une enfant, ou les siens. Dans ce monde de dénonciations et de papiers tamponnés, la discrétion d’un Assassin devient presque un luxe, et la confiance une denrée rare."
  ],
  "histoire": [
   "La Tchéka naît fin 1917, peu après la révolution d’Octobre, comme commission extraordinaire chargée de combattre la contre-révolution et le sabotage. Sous la direction de Félix Dzerjinski, elle obtient vite des pouvoirs immenses : surveillance, arrestations, détention et exécutions, souvent sans procès véritable. En 1918, la Terreur rouge fait d’elle l’instrument redouté du régime, dans un pays déchiré entre Rouges, Blancs, armées étrangères et populations affamées. Les prisons se remplissent, les otages deviennent une monnaie d’échange, et la frontière entre ennemi du régime et simple malchanceux s’efface dangereusement vite pour beaucoup de familles.",
   "C’est dans ce chaos que Nikolaï Orelov reçoit une dernière mission liée à Anastasia et aux secrets que plusieurs camps convoitent. Les agents de la Tchéka, les gardes rouges et les patrouilles ferment les villes, inspectent les trains et poursuivent les fugitifs jusque dans les gares et les usines. Leur histoire ne s’arrête pas en 1918 : l’organisation changera de nom et de forme, mais sa logique de surveillance politique marquera durablement l’État soviétique et ses services de sécurité. Nikolaï le comprend à chaque contrôle : fuir la Tchéka ne suffit pas, il faut aussi échapper au pays entier qu’elle est en train de quadriller."
  ],
  "organisation": "Au sommet, la direction de la Tchéka reçoit les orientations du parti bolchevique, puis les transmet aux commissions locales qui couvrent villes, provinces, armée et chemins de fer. En dessous, enquêteurs, agents en civil, gardes et informateurs collectent dénonciations, listes de suspects et rapports de surveillance, qui remontent vers les chefs avant de redescendre en ordres d’arrestation. Cette chaîne rapide et peu contrôlée permet de frapper partout, mais elle encourage aussi l’arbitraire : un nom sur une liste peut suffire à détruire une vie. Les chemins de fer, les télégraphes et les usines font l’objet d’une attention particulière, car qui tient les trains et les messages tient les fuites possibles.",
  "soldats": [
   {
    "nom": "Agent tchekiste",
    "role": "Enquêteur en civil qui surveille, interroge et désigne les suspects à arrêter.",
    "description": "Manteau sombre, casquette ou chapeau, écharpe et revolver Nagant glissé sous le bras : l’agent tchekiste se fond dans la foule des gares et des marchés. Il suit les suspects, écoute les conversations, vérifie les papiers et fait signe aux gardes quand il faut saisir quelqu’un. Il évite les duels, mais son carnet de noms et ses dénonciateurs le rendent plus dangereux qu’un fusil."
   },
   {
    "nom": "Garde rouge",
    "role": "Milicien révolutionnaire chargé des patrouilles, des barrages et des bâtiments officiels.",
    "description": "Casquette, brassard rouge, manteau usé et fusil Mosin-Nagant à baïonnette : le garde rouge tient les carrefours, contrôle les laissez-passer et fouille les passants. Souvent ouvrier ou ancien soldat, il agit en groupe, crie ses ordres et tire vite quand la panique le gagne. Pour Nikolaï, ces patrouilles imprévisibles sont un obstacle constant, surtout près des gares, des ponts et des dépôts de vivres."
   },
   {
    "nom": "Fusilier de l’Armée rouge",
    "role": "Soldat régulier affecté aux convois, aux prisons et aux positions défensives.",
    "description": "Uniforme kaki ou gris, casquette à étoile, cartouchières et long fusil : le fusilier garde les trains, les entrepôts et les prisonniers que la Tchéka lui confie. Il obéit aux ordres, tient sa position et tire en salve sur les fuyards découverts à découvert. Moins impliqué dans les enquêtes que les agents, il fournit la force brute qui permet aux arrestations de se faire sans résistance ouverte."
   },
   {
    "nom": "Commissaire politique",
    "role": "Cadre du parti qui surveille les troupes et décide du sort des prisonniers importants.",
    "description": "Veste de cuir, casquette, ceinturon et pistolet au côté : le commissaire affiche l’autorité du nouveau régime jusque dans sa silhouette. Il harangue les soldats, signe les ordres, assiste aux interrogatoires et peut ordonner une exécution d’un geste. Il combat rarement en première ligne, préférant envoyer gardes et fusiliers, mais sa présence suffit à durcir une patrouille et à fermer toute possibilité de négociation."
   },
   {
    "nom": "Tireur posté",
    "role": "Soldat placé sur un toit, un wagon ou une fenêtre pour couvrir une rue ou une gare.",
    "description": "Manteau épais, bonnet ou casquette et fusil à lunette ou simple fusil de précision : le tireur posté attend immobile au-dessus des quais et des avenues. Il vise les fugitifs qui traversent à découvert et force Nikolaï à avancer d’abri en abri, parfois sous les balles d’une mitrailleuse voisine. Sa patience est son arme : il ne poursuit personne, mais rend chaque traversée de rue potentiellement mortelle."
   }
  ],
  "jeux": [
   "chronicles-russia"
  ]
 },
 {
  "couleur": "#1d4ed8",
  "couleurSecondaire": "#e2e8f0",
  "devise": "Tenir les mers pour la Couronne",
  "deviseFormulee": true,
  "histoire": [
   "Née de siècles de rivalités maritimes européennes, la Royal Navy devient au XVIIIe siècle l'une des forces navales les plus puissantes du monde. La guerre de Succession d'Espagne, puis les conflits contre la France, l'obligent à patrouiller sans relâche l'Atlantique et les Caraïbes. Après les traités de paix, beaucoup de marins et de corsaires se retrouvent sans emploi, nourrissant la piraterie que la Navy doit ensuite traquer, notamment autour de Nassau et des Bahamas. Ses chantiers navals, ses arsenaux et ses ports coloniaux forment alors un réseau immense qui relie Londres à presque toutes les côtes connues.",
   "Quelques décennies plus tard, pendant la guerre d'indépendance américaine, ses navires bloquent les ports, transportent les troupes britanniques et bombardent les positions rebelles. Dans Assassin's Creed III, Connor croise cette puissance à Boston et sur les mers, tandis que dans Rogue et Liberation, elle reste la présence officielle qui surveille les colonies. Son histoire dans la série est celle d'un empire qui veut garder le contrôle des océans, alors même que de nouveaux mondes lui échappent peu à peu. Chaque patrouille rappelle donc aux héros de la série que la liberté des mers reste surveillée, taxée et parfois confisquée par un empire."
  ],
  "id": "royal-navy",
  "jeux": [
   "ac3",
   "black-flag",
   "rogue",
   "liberation",
   "freedom-cry"
  ],
  "nom": "Royal Navy",
  "organisation": "La Royal Navy fonctionne comme une chaîne de commandement très stricte qui descend de l'Amirauté de Londres vers les amiraux des escadres, puis vers les capitaines de chaque navire, maîtres absolus à bord, avant de passer par les lieutenants, les maîtres d'équipage et les officiers subalternes jusqu'aux simples matelots et fusiliers marins, chacun ayant un poste précis, un supérieur à qui obéir et des punitions prévues en cas de désobéissance, ce qui rend l'ensemble lent à improviser mais redoutablement coordonné en bataille navale comme dans les ports coloniaux surveillés. Cette chaîne s'étend aussi au recrutement forcé de marins et aux conseils de guerre qui jugent les fautes graves.",
  "presentation": [
   "Au XVIIIe siècle, la Royal Navy est le bras armé de la Grande-Bretagne sur toutes les mers du globe. Ses vaisseaux de ligne, ses frégates rapides et ses équipages disciplinés protègent les routes commerciales, escortent les convois et projettent la puissance de Londres jusque dans les Caraïbes, en Amérique du Nord et au-delà. Dans les jeux, elle incarne un ordre officiel, visible et parfois écrasant : drapeaux, uniformes, canons alignés et officiers sûrs de leur autorité. Un simple pavillon britannique à l'horizon suffit souvent à faire fuir les contrebandiers, les pirates prudents et les capitaines sans escorte suffisante.",
   "Pour les pirates d'Edward Kenway comme pour les Assassins d'Amérique, elle est à la fois un adversaire redoutable et un outil que d'autres manipulent. Des gouverneurs, des officiers ambitieux ou des Templiers infiltrés peuvent orienter ses patrouilles vers leurs propres objectifs. La Royal Navy n'est donc ni simplement héroïque ni simplement tyrannique : elle défend un empire, ses colonies et ses intérêts, avec les moyens d'une machine militaire immense, mais aussi avec des hommes ordinaires pris dans une discipline très dure. Cette ambiguïté la rend particulièrement intéressante à croiser, car l'ennemi d'aujourd'hui peut devenir, demain, un allié de circonstance très utile."
  ],
  "soldats": [
   {
    "description": "Le matelot porte des vêtements de travail simples, souvent une veste, un pantalon de toile et un foulard ou un bonnet pour se protéger du vent et du soleil. Il grimpe dans les haubans, tire sur les cordages et sert les canons en équipe, armé seulement d'un couteau ou d'un sabre court lors d'un abordage. Endurant mais mal payé, il obéit aux ordres sous peine de punition.",
    "nom": "Matelot",
    "role": "Marin de base chargé des voiles, des cordages et des manœuvres du navire."
   },
   {
    "description": "Reconnaissable à son uniforme plus soigné que celui des matelots, souvent rouge ou bleu selon les périodes et les postes, le fusilier marin garde les ponts, les ports et les bâtiments officiels. Il manie le mousquet à baïonnette et tire en salves depuis les haubans ou le bastingage. À terre, comme dans les rues de Boston, il avance en formation et fait respecter l'autorité de la Couronne.",
    "nom": "Fusilier marin",
    "role": "Soldat embarqué chargé de la garde, des débarquements et des tirs depuis le navire."
   },
   {
    "description": "Le canonnier travaille dans la fumée et le vacarme des batteries, torse parfois dénudé ou chemise retroussée pour supporter la chaleur. Il charge la poudre et les boulets, vise avec l'aide de son équipe et tire au commandement de l'officier. Son adresse peut décider d'un combat naval en quelques bordées. En abordage, il abandonne sa pièce pour un sabre, une hache ou un pistolet.",
    "nom": "Canonnier",
    "role": "Spécialiste des pièces d'artillerie du bord, du chargement au tir coordonné."
   },
   {
    "description": "Le lieutenant porte l'uniforme bleu et blanc des officiers, un sabre au côté et parfois un pistolet, signes visibles de son rang. Il transmet les ordres, surveille la discipline et mène les chaloupes lors des poursuites ou des abordages. Le lieutenant Robert Maynard, qui traque Barbe Noire dans Black Flag, illustre ce profil : déterminé, méthodique et prêt à risquer sa vie pour sa mission.",
    "nom": "Lieutenant de vaisseau",
    "role": "Officier qui seconde le capitaine et commande les hommes au quotidien."
   },
   {
    "description": "Le capitaine porte un uniforme d'officier soigné, chapeau bordé, épée et parfois une longue-vue, et sa cabine reflète son autorité presque absolue à bord. Il choisit les routes, décide d'engager ou de fuir le combat et rend des comptes à l'Amirauté. Ambitieux ou loyal, il peut protéger les colonies comme servir les desseins de gouverneurs et de réseaux d'influence cachés.",
    "nom": "Capitaine de navire",
    "role": "Commandant d'un vaisseau, responsable de son équipage et de sa mission."
   }
  ]
 },
 {
  "couleur": "#2563eb",
  "couleurSecondaire": "#facc15",
  "devise": "Tenir la ligne pour une nation à naître",
  "deviseFormulee": true,
  "histoire": [
   "Créée en 1775 par le Congrès continental, au début des affrontements de Lexington, Concord et Bunker Hill, l'Armée continentale doit d'abord transformer des milices locales en une force capable de tenir face à l'armée britannique. Washington impose peu à peu une discipline commune, malgré les désertions, le manque de poudre et les rivalités entre colonies. Les défaites de New York montrent ses limites, mais les victoires de Trenton et Princeton relancent l'espoir des insurgés. Ces premiers mois forgent une armée qui n'a ni les moyens ni les certitudes de son adversaire, mais qui refuse de disparaître après une défaite.",
   "Dans le jeu, Connor assiste à plusieurs moments clés de cette guerre et aide parfois les patriotes, tout en découvrant que des Templiers comme Charles Lee cherchent à influencer le camp américain de l'intérieur. Les hivers rigoureux, comme celui de Valley Forge, éprouvent les soldats autant que les batailles. À la fin du conflit, l'armée victorieuse est largement démobilisée : la jeune république se méfie déjà d'une armée permanente trop puissante pour ses libertés nouvelles. Beaucoup de vétérans repartent alors vers leurs fermes et leurs métiers, emportant le souvenir d'une guerre qui a changé leur pays et leurs vies."
  ],
  "id": "armee-continentale",
  "jeux": [
   "ac3"
  ],
  "nom": "Armée continentale",
  "organisation": "L'Armée continentale dépend du Congrès continental, qui vote les fonds et nomme les généraux, puis de George Washington, commandant en chef, entouré d'officiers supérieurs et d'aides de camp qui transmettent ses ordres aux régiments levés par chaque colonie, eux-mêmes divisés en compagnies dirigées par des capitaines souvent élus ou respectés localement, tandis que les milices voisines viennent renforcer les lignes pour une bataille ou une saison avant de repartir chez elles, ce qui donne à l'ensemble une souplesse réelle mais une cohésion toujours fragile. Les officiers du génie, de l'artillerie et de l'intendance relient ces échelons en cherchant poudre, vivres, chevaux et routes praticables pour chaque campagne.",
  "presentation": [
   "L'Armée continentale est l'armée levée par les colonies américaines révoltées contre la Grande-Bretagne pendant la guerre d'indépendance. Commandée par George Washington, elle rassemble des volontaires, des miliciens et des soldats de métier venus de colonies très différentes, souvent mal équipés, mal payés et pourtant déterminés. Dans Assassin's Creed III, Connor la côtoie à plusieurs reprises, sans jamais s'y fondre complètement, car son combat pour la liberté de son peuple ne recoupe pas toujours celui des colons. Beaucoup de ses soldats ont quitté une ferme, un atelier ou un comptoir, en laissant derrière eux une famille qui attend leur retour incertain.",
   "Elle incarne une naissance difficile : celle d'un pays qui n'existe pas encore vraiment. Ses uniformes bleus, quand ils existent, côtoient des vêtements civils, des chapeaux de feutre et des armes disparates. Face aux troupes britanniques professionnelles, elle apprend la guerre en la faisant, perd souvent, puis tient bon assez longtemps pour que l'alliance française et l'épuisement de Londres changent l'issue du conflit. Son héroïsme reste donc fragile, humain et profondément incertain. Même ses victoires laissent donc un goût de fatigue, de deuil et de promesses que la future république devra encore apprendre à tenir."
  ],
  "soldats": [
   {
    "description": "Le milicien porte le plus souvent ses vêtements civils, chapeau de feutre, veste de toile et besace, avec un mousquet personnel et parfois une hache ou un couteau de chasse. Il connaît le terrain, les bois et les chemins, ce qui le rend utile en embuscade. En bataille rangée, en revanche, son manque d'entraînement peut le faire reculer face aux salves britanniques bien coordonnées.",
    "nom": "Milicien",
    "role": "Citoyen-soldat appelé pour défendre sa colonie lors des alertes et des batailles proches."
   },
   {
    "description": "Quand l'équipement le permet, le fantassin porte l'habit bleu à parements clairs associé aux continentaux, tricorne, cartouchière et mousquet à baïonnette. Il apprend à marcher en rang, à tirer en salve et à tenir sa position sous le feu. Mal nourri et parfois sans chaussures correctes, il endure les marches et les hivers qui font de cette armée une épreuve autant qu'un symbole.",
    "nom": "Fantassin continental",
    "role": "Soldat régulier de l'armée de Washington, engagé pour plusieurs campagnes."
   },
   {
    "description": "L'éclaireur privilégie des vêtements discrets de chasseur ou de fermier, parfois inspirés des tenues de la frontière, et une arme longue plus précise qu'un mousquet ordinaire. Il avance dans les bois, observe les colonnes britanniques, tire sur les officiers ou les éclaireurs adverses, puis disparaît avant la riposte. Connor, allié occasionnel des patriotes, agit souvent dans cet esprit, sans être un soldat continental.",
    "nom": "Tireur et éclaireur",
    "role": "Soldat mobile chargé de harceler l'ennemi et de renseigner les officiers."
   },
   {
    "description": "L'officier se distingue par un habit plus soigné, une épée, parfois un pistolet et des galons ou une écharpe indiquant son rang. Il doit convaincre autant qu'ordonner, car ses hommes sont des volontaires sensibles à l'honneur et aux promesses non tenues. Le marquis de La Fayette, jeune noble français venu servir la cause américaine, montre l'idéalisme que certains officiers apportent à cette armée.",
    "nom": "Officier continental",
    "role": "Cadre qui commande une compagnie ou un régiment et maintient la discipline."
   },
   {
    "description": "Le général porte l'uniforme bleu des continentaux avec des distinctions dorées, monte à cheval et s'entoure d'aides de camp qui galopent porter ses instructions entre les lignes. George Washington incarne cette fonction : patient, prudent, soucieux de préserver son armée plutôt que de chercher une gloire immédiate. À l'inverse, Charles Lee illustre les ambitions et les divisions qui menacent le commandement patriote.",
    "nom": "Général et aide de camp",
    "role": "Commandement supérieur qui décide des campagnes et transmet les ordres sur le terrain."
   }
  ]
 },
 {
  "couleur": "#6d28d9",
  "couleurSecondaire": "#c4b5fd",
  "devise": "Le savoir voilé garde ses portes",
  "deviseFormulee": true,
  "histoire": [
   "Leur histoire reste volontairement fragmentaire et il serait imprudent d'en affirmer chaque détail. On peut seulement la replacer dans le contexte des récits atlantes d'Odyssey, où les souvenirs, les simulations et les héritages des Isu brouillent la frontière entre passé réel et reconstruction. Les cultistes y apparaissent comme des héritiers ou des gardiens d'un savoir qu'ils estiment trop important pour être abandonné, mais aussi trop dangereux pour être partagé librement avec tous. Les joueurs doivent ainsi distinguer ce qui est montré, ce qui est suggéré et ce qui relève seulement de l'interprétation prudente des indices laissés.",
   "Cette prudence fait partie de leur identité dans la série : là où d'autres factions laissent des armées, des forteresses et des chroniques, eux laissent surtout des traces, des symboles et des questions. Leur lien supposé aux artefacts et aux lieux isus les place dans la longue lutte autour de l'héritage des anciens dieux. Que leur but soit de protéger l'humanité, de la guider ou de se réserver un pouvoir immense, le doute demeure, et c'est précisément ce qui les rend inquiétants. Cette part d'ombre explique pourquoi leurs soldats, dans cette fiche, sont des archétypes prudents et non des classes officielles présentées comme certaines."
  ],
  "id": "cultistes-hermes",
  "jeux": [
   "odyssey"
  ],
  "nom": "Cultistes d'Hermès Trismégiste",
  "organisation": "On ne connaît pas leur organisation avec la certitude d'une armée ou d'un ordre public, mais on peut la décrire prudemment comme une chaîne de cercles discrets où des initiés de confiance transmettent des enseignements à des adeptes éprouvés, qui protègent à leur tour des lieux, des textes ou des objets liés aux Isu, tandis que des émissaires relient ces cercles sans révéler l'ensemble du réseau, de sorte que la capture ou la trahison d'un membre ne suffise pas, en principe, à exposer tout le culte. Cette prudence rend le culte difficile à cartographier, mais elle le rend aussi fragile si ses passeurs de savoir viennent à disparaître.",
  "presentation": [
   "Les Cultistes d'Hermès Trismégiste appartiennent aux récits les plus secrets d'Assassin's Creed Odyssey, notamment ceux liés au contenu additionnel du Sort de l'Atlantide. Il faut donc les aborder avec prudence : le jeu les présente de façon voilée, entre philosophie, religion et quête de connaissances interdites. Leur nom renvoie à Hermès Trismégiste, figure de sagesse ancienne associée aux savoirs cachés, ce qui dit déjà leur ambition : comprendre ce que le commun des mortels ne devrait pas approcher. Leur simple nom suffit à évoquer des bibliothèques fermées, des rites discrets et des vérités que seuls quelques initiés prétendent pouvoir supporter sans danger.",
   "Contrairement au Culte de Kosmos, qui cherche ouvertement le pouvoir sur la Grèce, ces cultistes semblent davantage tournés vers les mystères des Isu, la civilisation disparue à l'origine des artefacts. Leur danger ne tient pas seulement aux armes, mais à ce qu'ils pourraient apprendre, réveiller ou transmettre. Dans une série où le savoir ancien peut asservir autant que libérer, un groupe discret obsédé par les secrets d'Atlantide ne peut jamais être regardé comme anodin. Il faut donc les lire comme un mystère assumé du jeu, plutôt que comme une faction dont chaque règle serait déjà parfaitement connue."
  ],
  "soldats": [
   {
    "description": "L'adepte peut être imaginé en tenue sombre aux reflets violets, capuche ou voile léger, avec un symbole discret plutôt qu'un uniforme éclatant. Il porte une dague ou un bâton court, mais sa première défense reste la fuite et le silence. Il copie des textes, surveille des visiteurs et apprend lentement quelles connaissances peuvent être dites, et lesquelles doivent rester voilées.",
    "nom": "Adepte",
    "role": "Membre initié qui apprend les enseignements du culte et sert ses cercles discrets."
   },
   {
    "description": "Le gardien des archives porte des vêtements amples propices au travail d'étude, ceinture chargée de clés, de rouleaux ou de tablettes, et rarement une armure. Son arme principale est la mémoire : il sait où chaque fragment est rangé et qui a le droit de le consulter. En cas d'intrusion, il cherchera d'abord à sceller, déplacer ou détruire ce qui ne doit pas tomber aux mains des profanes.",
    "nom": "Gardien des archives",
    "role": "Conservateur de textes, de cartes et de récits liés aux mystères anciens."
   },
   {
    "description": "Le veilleur se fond dans l'ombre des ruines ou des sanctuaires, manteau sombre, visage partiellement couvert et lance ou arc à portée de main. Il observe plus qu'il ne combat, signale les intrus et guide les siens par des chemins connus d'eux seuls. Face à un guerrier comme Kassandra ou Alexios, son rôle prudent serait d'alerter, de retarder, puis de disparaître.",
    "nom": "Veilleur",
    "role": "Sentinelle chargée de surveiller les approches des lieux secrets du culte."
   },
   {
    "description": "L'émissaire voyage en habits ordinaires de marchand, de pèlerin ou de lettré, afin de ne pas attirer l'attention sur les routes grecques. Il cache ses messages dans des formules, des objets ou des souvenirs appris par cœur, et ne porte qu'une arme courte de défense. Sa valeur tient à ce qu'il relie sans tout savoir : chaque cercle ne connaît de lui que le nécessaire.",
    "nom": "Émissaire",
    "role": "Messager qui relie les cercles du culte sans exposer tout le réseau."
   },
   {
    "description": "Le maître des rites peut porter une tenue plus solennelle, étoffes violettes et claires, bijoux symboliques et bâton cérémoniel, sans que cela fasse de lui un roi ou un prêtre public. Il parle peu, choisit les initiés et tranche les questions de savoir interdit. Son pouvoir supposé repose sur la confiance des adeptes et sur des connaissances que les autres ne possèdent pas encore.",
    "nom": "Maître des rites",
    "role": "Figure d'autorité spirituelle qui préside aux initiations et aux décisions secrètes."
   }
  ]
 },
 {
  "couleur": "#e5e7eb",
  "couleurSecondaire": "#b91c1c",
  "devise": "La croix devant, la peur derrière.",
  "deviseFormulee": true,
  "histoire": [
   "À la fin du douzième siècle, la troisième croisade oppose notamment Richard Cœur de Lion aux forces de Saladin. Dans Assassin’s Creed, Altaïr traverse ce monde en guerre, où chaque camp accuse l’autre de barbarie tout en comptant ses propres intrigues. Les Croisés tiennent des ports, des routes et des places fortes, protègent les convois de pèlerins et cherchent à reprendre les lieux saints. Derrière les discours de foi, la soif de terres, de butin et de prestige nourrit aussi bien des rivalités entre seigneurs chrétiens.",
   "Avec le temps, les grandes expéditions s’essoufflent, mais les ordres militaires survivent en se réorganisant ailleurs, dans des îles, des ports ou des frontières nouvelles. Les Hospitaliers deviennent notamment une puissance maritime, et les Teutoniques poursuivent leur expansion loin de Jérusalem. Dans Revelations, leur héritage croise encore les luttes de Constantinople, où les anciennes croisades ont laissé des blessures durables. Les Croisés ne forment donc pas un bloc uni : ce sont des hommes d’époques, d’ordres et de motivations différentes, réunis par un symbole commun, mais souvent divisés par l’ambition, la peur et la fatigue d’une guerre sans fin."
  ],
  "id": "croises",
  "jeux": [
   "ac1",
   "revelations"
  ],
  "nom": "Les Croisés",
  "organisation": "Chaque ordre possède sa règle, ses maîtres, ses commanderies et ses frères chevaliers, sergents ou servants. Les Hospitaliers ajoutent à cette structure des infirmiers et des médecins chargés des malades, tandis que les Teutoniques administrent aussi des territoires conquis. Hors des ordres, les armées croisées dépendent de rois, de barons et de contingents venus de régions différentes, parfois difficiles à faire obéir ensemble. Leur force repose sur les forteresses, la cavalerie lourde, les arbalétriers et les lignes de ravitaillement. Leur faiblesse vient des rivalités internes, de la chaleur, des maladies et des distances qui séparent les places fortes.",
  "presentation": [
   "Les Croisés rassemblent les chevaliers, soldats et pèlerins armés venus d’Europe pour combattre en Terre sainte, notamment autour de Jérusalem, Acre et Damas. Parmi eux, les Hospitaliers soignent les blessés tout en tenant des forteresses, tandis que les chevaliers teutoniques forment un ordre militaire surtout lié aux terres germaniques. Leurs manteaux clairs, leurs croix cousues sur la poitrine et leurs bannières les rendent visibles de loin : ils revendiquent publiquement leur foi, leur rang et leur mission, bien loin des conspirations secrètes qui agitent pourtant les cours et les camps.",
   "Il ne faut pas les confondre avec l’Ordre secret des Templiers d’Assassin’s Creed. Les Croisés appartiennent à des armées et à des ordres religieux connus de tous, obéissent à des chefs identifiables et poursuivent des objectifs militaires ou spirituels affichés. Les Templiers de la saga, eux, forment un réseau caché qui manipule rois, banquiers et généraux pour contrôler l’humanité. Un croisé peut donc être brave, brutal, sincère ou fanatique sans appartenir à cette conspiration. Pour Altaïr, ils restent des adversaires dangereux, car leurs patrouilles, leurs forteresses et leurs chefs de guerre verrouillent les villes qu’il doit traverser."
  ],
  "soldats": [
   {
    "description": "Il porte une cotte de mailles, un heaume ou un casque, et un manteau sombre ou clair marqué de la croix blanche des Hospitaliers. Épée, lance, bouclier et parfois masse d’armes composent son équipement. À cheval, il charge en groupe pour briser une ligne ; à pied, il tient une porte ou un rempart avec discipline, sans abandonner facilement les blessés placés sous sa protection.",
    "nom": "Chevalier hospitalier",
    "role": "Frère chevalier chargé de défendre les malades, les pèlerins et les forteresses de l’ordre."
   },
   {
    "description": "Son manteau blanc porte une croix noire bien visible, au-dessus d’une armure de mailles renforcée de plaques selon l’époque. Il manie l’épée longue, la lance et un grand bouclier, souvent en formation serrée avec ses frères. Son combat est méthodique : avancer, tenir le terrain, protéger les convois, puis administrer les lieux conquis plutôt que poursuivre l’ennemi au hasard.",
    "nom": "Chevalier teutonique",
    "role": "Membre d’un ordre militaire germanique, soldat et administrateur des terres tenues par les siens."
   },
   {
    "description": "Moins richement équipé qu’un chevalier, le frère sergent porte une armure de mailles ou de cuir durci, un casque ouvert et les couleurs de son ordre. Il utilise l’épée, la lance, l’arbalète ou une arme d’hast selon son poste. Il combat en groupe, monte la garde, escorte les vivres et bouche les brèches, travail ingrat mais indispensable à la survie d’une forteresse.",
    "nom": "Frère sergent",
    "role": "Combattant de rang inférieur qui soutient les chevaliers et garde les places fortes."
   },
   {
    "description": "Protégé par un casque, une tunique rembourrée et parfois une cotte de mailles, l’arbalétrier se place derrière un grand bouclier ou une meurtrière. Son arbalète tire lentement, mais ses carreaux percent les armures à courte distance. Il choisit ses cibles avec patience, vise les chefs, les chevaux ou les servants d’engins, puis se met à l’abri pendant le rechargement.",
    "nom": "Arbalétrier croisé",
    "role": "Tireur qui défend les remparts et couvre l’avance des chevaliers et des fantassins."
   },
   {
    "description": "Le pèlerin armé porte des vêtements de voyage usés, une croix cousue sur l’épaule, parfois un casque emprunté ou une armure incomplète. Bâton ferré, épée courte, hache ou lance de fortune lui servent d’armes. Il combat avec plus de ferveur que de technique, en masse autour des bannières, ce qui le rend courageux mais vulnérable face à des soldats entraînés.",
    "nom": "Pèlerin armé",
    "role": "Voyageur venu pour la foi, devenu combattant improvisé dans les convois et les sièges."
   }
  ]
 },
 {
  "couleur": "#57534e",
  "couleurSecondaire": "#a8a29e",
  "devise": "Rome nous a oubliés, le loup se souvient.",
  "deviseFormulee": true,
  "histoire": [
   "Le culte prétend descendre des premiers Romains, nourris selon la légende par la louve qui aurait allaité Romulus et Rémus. Cette origine mythique nourrit leurs rites, leurs peaux de loup et leur mépris pour l’Église comme pour les familles nobles qui se disputent Rome. En réalité, dans Brotherhood, leur organisation reste entourée de mystère : on sait surtout qu’ils occupent plusieurs repaires cachés dans les monuments antiques et qu’ils protègent des parchemins liés à un trésor ancien.",
   "Ezio découvre leurs tanières en explorant la ville et en suivant les traces laissées par leurs attaques. Chaque repaire le mène plus profondément dans les ruines, entre statues brisées, passages secrets et salles transformées en sanctuaires. En récupérant les parchemins de Romulus, il finit par ouvrir la voie vers une récompense gardée depuis longtemps. Les Adeptes, eux, ne cherchent pas à gouverner Rome au grand jour : ils veulent préserver leur monde souterrain et punir les intrus. Leur défaite ne supprime pas la légende qui les a créés, car Rome continuera toujours à produire des cultes, des rumeurs et des peurs dans ses profondeurs."
  ],
  "id": "adeptes-romulus",
  "jeux": [
   "brotherhood"
  ],
  "nom": "Adeptes de Romulus",
  "organisation": "Les Adeptes vivent en petites meutes réparties entre plusieurs repaires, chacun installé dans une ruine ou un passage souterrain difficile d’accès. Des chefs locaux, plus expérimentés et mieux équipés, dirigent les embuscades et gardent les objets sacrés ou les trésors du culte. Le recrutement semble attirer des marginaux, des fanatiques et des hommes rejetés par la Rome des palais, séduits par une identité forte et une vie hors des lois. Leurs méthodes reposent sur la surprise : surgir d’une ombre, attaquer en nombre, puis disparaître dans un couloir que seuls les initiés connaissent vraiment.",
  "presentation": [
   "Dans la Rome de la Renaissance, les Adeptes de Romulus forment un culte souterrain qui vénère le fondateur légendaire de la ville comme un dieu sauvage. Vêtus de peaux de loup, de fourrures et de vêtements sombres, ils se cachent dans les ruines antiques, les égouts, les cryptes et les passages oubliés sous les collines. Leur apparence cherche à effrayer : silhouettes voûtées, cris de bêtes, griffes ou lames courtes, ils veulent passer pour les héritiers d’une Rome primitive, antérieure aux papes et aux princes.",
   "Leur pouvoir ne vient ni d’une armée ni d’un palais, mais de la connaissance des lieux que les Romains ordinaires évitent. Ils gardent des repaires, des trésors et des secrets anciens, et attaquent ceux qui s’aventurent trop loin sous la ville. Pour Ezio Auditore, les affronter signifie descendre dans un autre monde, fait de temples effondrés, de salles inondées et de pièges. Les Adeptes incarnent une Rome qui refuse de mourir : païenne, violente et persuadée que la vraie force de la cité dort encore sous ses pierres. Cette peur ancienne sert aussi leur réputation et décourage bien des curieux."
  ],
  "soldats": [
   {
    "description": "Il porte une peau de loup sur les épaules, des fourrures grossières et des vêtements sombres qui le confondent avec les pierres des ruines. Ses armes sont de courtes lames, parfois prolongées comme des griffes, adaptées aux couloirs étroits. Il combat en bondissant, en tournant autour de sa proie et en frappant vite, davantage comme une bête de meute que comme un soldat.",
    "nom": "Adepte en peau de loup",
    "role": "Combattant de base du culte, chargé de garder les repaires et d’attaquer les intrus."
   },
   {
    "description": "Caché sous une cape de fourrure, le visage souvent masqué par l’ombre d’une capuche, le guetteur observe les escaliers, les puits et les galeries. Il porte une dague, parfois un arc court, et connaît les signaux pour prévenir sa meute. En combat, il préfère tirer ou frapper par surprise, puis reculer vers un passage piégé plutôt que tenir seul une position.",
    "nom": "Guetteur des ruines",
    "role": "Sentinelle postée près des entrées secrètes pour repérer les visiteurs et donner l’alerte."
   },
   {
    "description": "Léger et silencieux, il porte des bottes souples, des bandes de cuir et une peau de loup plus courte pour courir sans s’accrocher aux pierres. Dagues, lames courtes et parfois filets ou pièges composent son attirail. Il connaît les raccourcis, les salles inondées et les chutes cachées ; son combat consiste à épuiser sa proie, la séparer des autres, puis l’attaquer de côté.",
    "nom": "Chasseur souterrain",
    "role": "Traqueur qui poursuit les intrus dans les égouts, les cryptes et les temples effondrés."
   },
   {
    "description": "Plus massif que les autres adeptes, il porte des pièces d’armure récupérées, une épaisse fourrure et un masque ou une tête de loup qui renforce son aspect rituel. Épée courte, hache ou masse lui permettent de tenir un passage étroit. Il ne poursuit pas loin les fuyards : son rôle est de rester devant la porte sacrée et de rendre chaque pas très coûteux.",
    "nom": "Garde du sanctuaire",
    "role": "Défenseur des salles sacrées, des parchemins et des trésors confiés au culte."
   },
   {
    "description": "Le chef de meute se distingue par une peau de loup plus complète, des ornements d’os ou de métal et des armes mieux entretenues que celles des simples adeptes. Il manie l’épée ou de longues lames et combat au milieu des siens, en donnant des ordres par cris et gestes. Sa force vient autant de sa férocité que de sa connaissance du repaire et de ses pièges.",
    "nom": "Chef de meute",
    "role": "Responsable d’un repaire, il organise les rites, les gardes et les embuscades."
   }
  ]
 },
 {
  "couleur": "#713f12",
  "couleurSecondaire": "#ca8a04",
  "devise": "Cent yeux ouverts, aucune bourse fermée.",
  "deviseFormulee": true,
  "histoire": [
   "Dans Brotherhood, Rome est écrasée par la famille Borgia, qui contrôle le Vatican, les gardes et une partie des richesses de la ville. Les Cento Occhi profitent de ce désordre : protégés ou tolérés lorsqu’ils servent les bonnes personnes, ils s’en prennent aux voyageurs, aux marchands et aux réseaux rivaux. Leurs vols ne sont pas seulement des crimes de rue ; ils peuvent affaiblir les alliés d’Ezio, notamment les voleurs qui reconstruisent leur guilde contre l’emprise des Borgia.",
   "Ezio croise leur route lors de missions où il faut récupérer des biens volés, protéger des courriers ou punir des chefs de bande trop audacieux. Chaque affrontement révèle la même logique : les Cento Occhi ne croient ni en Romulus ni en un grand dessein pour l’humanité, seulement en l’argent, en la protection des puissants et en la peur qu’ils inspirent. Quand les Borgia reculent, leur réseau perd une partie de son bouclier. Mais une bande de ce type ne disparaît pas facilement : tant que Rome aura des ruelles sombres, des gardes corrompus et des riches à dépouiller, de nouveaux « yeux » s’ouvriront dans l’ombre."
  ],
  "id": "cento-occhi",
  "jeux": [
   "brotherhood"
  ],
  "nom": "Cento Occhi",
  "organisation": "Les Cento Occhi fonctionnent comme un réseau de petites bandes plutôt que comme une armée régulière. Des chefs de quartier répartissent les cibles, reçoivent une part du butin et entretiennent les contacts avec les gardes ou les agents des Borgia. Les guetteurs signalent les convois, les voleurs s’infiltrent, les coupe-jarrets protègent la fuite et des receleurs revendent les objets volés. Le recrutement se fait parmi les déserteurs, les orphelins des rues, les mercenaires sans solde et les criminels cherchant une protection. Leur discipline tient surtout à la peur des représailles et au partage des gains.",
  "presentation": [
   "Les Cento Occhi, les « Cent Yeux », sont une bande de voleurs, de coupe-jarrets et de mercenaires qui rôde dans la Rome des Borgia. Leur nom dit leur méthode : partout où une bourse se remplit, où un convoi passe ou où un secret se murmure, l’un d’eux serait déjà en train de regarder. Contrairement aux voleurs qui aident parfois Ezio, les Cento Occhi servent les puissants qui les paient, en particulier les intérêts des Borgia, et n’hésitent pas à voler, intimider ou tuer pour garder leur place.",
   "Ils connaissent les toits, les ruelles, les marchés et les portes de service aussi bien que les gardes connaissent les palais. Cette connaissance fait d’eux des informateurs utiles et des ennemis pénibles : ils disparaissent dans la foule, frappent un messager, vident un coffre, puis revendent l’information au plus offrant. Pour la Confrérie, les Cento Occhi représentent le crime organisé de Rome, moins noble que les grandes conspirations templières, mais capable de blesser les alliés des Assassins, de voler leurs ressources et de semer la peur dans les quartiers. Leur réputation suffit parfois à faire payer un marchand sans même sortir une lame."
  ],
  "soldats": [
   {
    "description": "Il porte des vêtements ordinaires de Romain pauvre, une capuche discrète et des poches cousues pour cacher son butin. Une dague courte suffit à le défendre, car son vrai talent est de disparaître avant qu’on remarque le vol. Poursuivi, il grimpe aux étals, traverse les cours, bouscule les passants et cherche les toits ou les ruelles que les gardes connaissent mal.",
    "nom": "Voleur des Cent Yeux",
    "role": "Pickpocket et cambrioleur qui dérobe bourses, lettres et objets de valeur dans la foule."
   },
   {
    "description": "Plus trapu que les voleurs, il porte une veste de cuir épais, parfois une protection de métal récupérée, et garde toujours une lame visible à la ceinture. Épée courte, dague et poings renforcés lui servent dans les ruelles étroites. Il combat sans élégance : pousser contre un mur, frapper vite, créer une diversion, puis s’enfuir avant l’arrivée d’une patrouille trop nombreuse.",
    "nom": "Coupe-jarret",
    "role": "Brute de la bande, chargée d’intimider les marchands et de protéger les voleurs en fuite."
   },
   {
    "description": "Vêtu de couleurs ternes, avec une cape courte et des chaussures souples, le guetteur se déplace sur les toits et les balcons sans attirer l’attention. Il porte une dague et parfois une petite arbalète ou des pierres pour ralentir un poursuivant. Son combat est rare : signaler, fuir, changer de toit, puis guider les autres vers une proie ou loin d’un danger.",
    "nom": "Guetteur de toit",
    "role": "Observateur qui surveille les rues, les convois et les patrouilles pour prévenir la bande."
   },
   {
    "description": "Il porte une armure légère de cuir et de métal, des vêtements plus propres que ceux des voleurs et parfois les couleurs d’un employeur qu’il préfère ne pas nommer. Épée, dague et bouclier léger composent son équipement. Entraîné comme un soldat, il tient mieux le combat que les coupe-jarrets, mais reste fidèle à la solde plutôt qu’à une cause.",
    "nom": "Mercenaire des Borgia",
    "role": "Combattant payé pour escorter les agents des Borgia et punir leurs ennemis dans la rue."
   },
   {
    "description": "Le chef de bande porte des habits plus riches, bijoux volés ou manteau de bonne coupe, tout en gardant des bottes faites pour courir. Il manie une épée de qualité et une dague, et combat entouré de ses hommes plutôt qu’en duel loyal. Sa vraie arme reste son carnet de contacts : receleurs, gardes corrompus, informateurs et agents des Borgia prêts à fermer les yeux.",
    "nom": "Chef de bande",
    "role": "Organisateur local qui choisit les cibles, partage le butin et négocie avec les protecteurs."
   }
  ]
 },
 {
  "couleur": "#15803d",
  "couleurSecondaire": "#14532d",
  "devise": "Le sultan commande, nous tenons la porte.",
  "deviseFormulee": true,
  "histoire": [
   "Le corps des janissaires naît au XIVe siècle, lorsque les sultans ottomans veulent une infanterie permanente, fidèle et distincte des forces tribales ou féodales. Le devchirmé, levée périodique d'enfants surtout chrétiens des Balkans et d'Anatolie, alimente ensuite leurs rangs : convertis, instruits et formés au service de l'État, ces garçons deviennent soldats, gardes ou administrateurs. Cette origine forcée fait leur force et leur singularité : coupés de leurs racines, ils appartiennent entièrement au sultan et à leur corps, leur nouvelle famille.",
   "Au fil des conquêtes, les janissaires deviennent l'infanterie centrale des campagnes ottomanes, notamment grâce à leur adoption précoce des armes à feu, mousquets puis arquebuses, combinées aux sabres et à une discipline rare pour l'époque. À Constantinople, capitale prise en 1453, ils gardent le palais et les points sensibles de la ville. Dans le jeu, cette puissance se voit dans leur rôle au milieu des rivalités entre les fils du sultan Bayezid II. Leur histoire ultérieure, faite de privilèges croissants et de révoltes, dépasse le cadre du récit, mais déjà leur poids politique inquiète. Cette réputation explique pourquoi princes, vizirs et espions étrangers surveillent leurs casernes comme on surveille une poudrière."
  ],
  "id": "janissaires",
  "jeux": [
   "revelations"
  ],
  "nom": "Janissaires ottomans",
  "organisation": "Le corps est organisé en compagnies, les ortas, commandées par des officiers et coiffées par l'agha des janissaires, proche du sultan. La vie en caserne, les repas en commun et les symboles liés à la marmite de la compagnie soudent les hommes. L'avancement récompense le service et la discipline, même si les protections de cour comptent aussi. En campagne, ils combattent en formations serrées, tirent au mousquet puis chargent au sabre. En ville, ils gardent palais, portes et arsenaux, patrouillent et interviennent lors des troubles, toujours sous les ordres du pouvoir impérial.",
  "presentation": [
   "À Constantinople, au début du XVIe siècle, les janissaires forment la garde d'élite du sultan et le visage le plus redouté de l'armée ottomane. Recrutés enfants, élevés loin de leur famille et entraînés pendant des années, ils ne doivent leur rang ni à la naissance ni à la fortune, mais à une discipline de fer. Dans les rues de la capitale, leur présence suffit à rappeler qui détient le pouvoir : derrière leurs rangs serrés se trouvent le palais, les arsenaux et la volonté d'un empire immense.",
   "Dans Revelations, Ezio Auditore les croise au cœur d'une ville partagée entre factions, complots et ambitions rivales. Les janissaires y apparaissent comme des soldats redoutables, à la fois gardes, policiers et instruments politiques entre les mains de princes qui se disputent la succession. Leur loyauté va d'abord au sultan, mais dans une cour où chacun manœuvre, même une troupe aussi disciplinée peut devenir l'enjeu d'une lutte de pouvoir. Pour un Assassin, les affronter de front est rarement une bonne idée : mieux vaut les éviter, les distraire ou frapper avant qu'ils ne se regroupent."
  ],
  "soldats": [
   {
    "description": "Il porte le grand bonnet de feutre caractéristique, une longue tunique ceinturée et des bottes souples adaptées aux marches. Son mousquet, manié avec une lenteur méthodique, fait des ravages lorsqu'il tire en rang avec ses compagnons. Une fois la salve partie, il dégaine son sabre courbe et avance sans rompre la ligne. Sa force n'est pas l'exploit individuel, mais la précision collective d'hommes entraînés depuis l'enfance.",
    "nom": "Janissaire mousquetaire",
    "role": "Fantassin d'élite tirant en formation avant la charge au sabre."
   },
   {
    "description": "Reconnaissable à sa tunique ample, son bonnet distinctif et son sabre courbe à la ceinture, il garde souvent les entrées du palais ou les rues sensibles de Constantinople. Il peut porter un petit bouclier et une dague de secours. Au combat, il bloque, contre et frappe vite, en restant proche de ses camarades. Isolé, il reste dangereux ; en groupe, il transforme un passage étroit en mur d'acier.",
    "nom": "Janissaire sabreur",
    "role": "Combattant au corps à corps protégeant les tireurs et les portes."
   },
   {
    "description": "Son uniforme plus riche, ses insignes et parfois un turban orné signalent son rang sans le couper de ses hommes. Il porte sabre et pistolet ou mousquet selon la mission, et se place là où il peut voir toute sa compagnie. Sa voix règle les tirs, les replis et les charges. Dans une ville en tension, il décide aussi qui contrôler, qui arrêter et quelles portes fermer.",
    "nom": "Officier d'orta",
    "role": "Commandant d'une compagnie, responsable de sa discipline et de ses ordres."
   },
   {
    "description": "Posté aux portes du palais, il porte une tenue impeccable, bonnet de feutre, tunique aux couleurs du corps et sabre au côté. Son immobilité fait partie du cérémonial, mais son regard suit chaque visiteur, chaque serviteur et chaque ombre sur les toits. Si un intrus passe, il donne l'alerte et bloque le couloir avec ses compagnons. Pour Ezio, ces gardes imposent détours, distractions et escalades prudentes.",
    "nom": "Garde du palais",
    "role": "Sentinelle des appartements et des accès du sultan à Constantinople."
   },
   {
    "description": "L'agha porte des étoffes précieuses, un turban imposant et les insignes de sa charge, loin de la tenue de campagne des simples soldats. Il commande rarement sabre en main : son arme est l'obéissance de milliers d'hommes disciplinés. Une parole de lui déplace des compagnies entières dans la capitale. Dans les luttes de succession, son soutien ou sa neutralité peuvent peser presque autant qu'une armée.",
    "nom": "Agha des janissaires",
    "role": "Chef du corps, interlocuteur direct du sultan et figure politique majeure."
   }
  ]
 },
 {
  "couleur": "#b45309",
  "couleurSecondaire": "#1d4ed8",
  "devise": "Aucune taxe sans notre voix.",
  "deviseFormulee": true,
  "histoire": [
   "Le mouvement prend forme au milieu des années 1760, lorsque le Parlement britannique impose de nouvelles taxes aux colonies, comme le Stamp Act, pour faire payer les dettes de la guerre contre la France. Dans plusieurs villes, des groupes se forment pour protester, faire pression sur les percepteurs et organiser le boycott des produits britanniques. À Boston, Samuel Adams et ses alliés entretiennent cette mobilisation par des comités, des lettres et une propagande très efficace contre les abus du pouvoir colonial.",
   "La tension monte avec l'arrivée de troupes britanniques, les affrontements de rue et des événements comme le massacre de Boston en 1770, puis la Boston Tea Party en 1773, où des cargaisons de thé sont jetées dans le port. Le jeu place Connor au cœur de cette escalade, entre les discours des patriotes et les manipulations des Templiers. Historiquement, ces réseaux de résistance préparent le terrain des congrès continentaux et des milices de 1775. Les Fils de la Liberté ne gagnent pas seuls l'indépendance, mais ils apprennent aux colonies à agir ensemble. Leur nom devient ainsi le symbole d'une résistance qui apprend à durer au-delà des émeutes."
  ],
  "id": "fils-liberte",
  "jeux": [
   "ac3"
  ],
  "nom": "Fils de la Liberté",
  "organisation": "Il n'existe pas un chef unique ni une armée formelle : chaque ville a ses comités, ses meneurs et ses réseaux de taverne, d'atelier et de port. À Boston, des figures comme Samuel Adams coordonnent discours, pamphlets, boycotts et manifestations, tandis que des hommes de main protègent les réunions ou intimident les loyalistes. Le recrutement se fait par conviction, par métier et par voisinage. Leurs méthodes mêlent politique publique et actions clandestines : réunions secrètes, déguisements, destructions ciblées de marchandises taxées et pression constante sur les représentants du roi, sans jamais dépendre d'un seul chef.",
  "presentation": [
   "Les Fils de la Liberté, Sons of Liberty en anglais, rassemblent des colons américains qui refusent les taxes et les décisions imposées par Londres sans représentation. À Boston, dans les années qui précèdent la guerre d'Indépendance, ils organisent réunions, pamphlets, boycotts et actions spectaculaires contre les marchandises britanniques taxées. Ce ne sont pas encore des soldats d'une armée régulière : ce sont des artisans, des marchands, des marins et des orateurs qui apprennent à transformer la colère des rues en mouvement politique durable.",
   "Dans Assassin's Creed III, Connor les côtoie à travers Samuel Adams, figure centrale de la résistance bostonienne. Le jeu les montre aux côtés des Assassins sans les confondre avec eux : leur combat est public, patriotique et parfois turbulent, là où la Confrérie agit dans l'ombre. Leur cause attire parce qu'elle parle de droits et de liberté, mais elle avance aussi par la pression de la foule et des coups d'éclat. Ils incarnent le moment où une protestation contre des taxes devient, peu à peu, une révolution. Leur drapeau n'existe pas encore, mais leurs idées circulent déjà plus vite que les ordres du gouverneur."
  ],
  "soldats": [
   {
    "description": "Il porte les habits d'un bourgeois ou d'un artisan aisé, sans uniforme, avec parfois des pamphlets pliés sous le bras. Samuel Adams incarne ce profil dans le jeu : peu porté sur le duel, il combat par les discours, les comités et les lettres qui circulent de ville en ville. Sa force est de donner des mots simples à la colère. Une foule convaincue vaut, pour lui, plusieurs fusils.",
    "nom": "Orateur patriote",
    "role": "Voix publique qui transforme la colère fiscale en cause politique."
   },
   {
    "description": "Vêtu de laine simple, tablier ou veste de marin, il vient des ateliers et des quais de Boston. Il peut brandir un gourdin, des pierres ou une hache d'outil plutôt qu'une arme militaire. En groupe, il crie, bloque les rues, escorte les orateurs et fait reculer les percepteurs. Sa colère est réelle mais instable : bien guidée, elle fait pression ; mal contenue, elle dégénère vite.",
    "nom": "Homme de la foule bostonienne",
    "role": "Artisan ou marin mobilisé pour les manifestations et les coups d'éclat."
   },
   {
    "description": "Les mains tachées d'encre, il travaille dans un atelier discret où les presses tournent parfois la nuit. Il ne porte guère d'arme, sinon un couteau d'atelier, car son combat passe par le papier : dénoncer une taxe, annoncer une réunion, ridiculiser un gouverneur. Ses textes voyagent plus loin qu'une patrouille. Si les soldats britanniques ferment son atelier, c'est souvent le signe que ses mots ont touché juste.",
    "nom": "Imprimeur et pamphlétaire",
    "role": "Diffuseur des idées patriotes par affiches, journaux et tracts."
   },
   {
    "description": "Il connaît les quais, les entrepôts et les heures où les douaniers regardent ailleurs. Vêtu comme un marin ou un charretier, il cache thé, poudre, lettres ou pamphlets sous des cargaisons ordinaires. Il évite l'affrontement, préfère la fuite, les ruelles et les complicités du port. Sans ces passeurs, les boycotts tiendraient mal et les comités des différentes colonies resteraient isolés les uns des autres.",
    "nom": "Contrebandier patriote",
    "role": "Passeur qui fait circuler marchandises, lettres et nouvelles hors des contrôles."
   },
   {
    "description": "Il porte ses vêtements de tous les jours, un fusil de chasse ou un mousquet, une poire à poudre et parfois un tomahawk à la ceinture. Il s'entraîne avec ses voisins, apprend les signaux et les chemins autour de Boston. Au combat, il mise sur les embuscades, les murets et la connaissance du terrain plutôt que sur les batailles rangées. La milice naît de la rue.",
    "nom": "Milicien en devenir",
    "role": "Colon armé qui passe de la protestation à la défense des siens."
   }
  ]
 },
 {
  "couleur": "#a5f3fc",
  "couleurSecondaire": "#164e63",
  "devise": "La brume garde ce que la terre a promis.",
  "deviseFormulee": true,
  "histoire": [
   "Leur histoire est volontairement fragmentaire. Le nom de Lerion renvoie à une figure ancienne et obscure, et les femmes qui s'en réclament semblent liées à des lieux précis d'Angleterre, où la mémoire locale se mêle à la superstition. Plutôt qu'une chronique suivie, le jeu laisse des traces : rumeurs, lieux hantés, affrontements et objets associés à leur légende. Cette rareté fait partie de leur identité ; combler les vides par des certitudes serait trahir ce que le récit choisit de taire.",
   "Dans le parcours d'Eivor, elles forment une série de défis optionnels mais marquants, dispersés dans le pays, dont l'issue renvoie à un lieu et à un héritage particuliers. On peut y lire, avec prudence, le souvenir de cultes ou de serments anciens, sans que le jeu transforme cette lecture en explication officielle. Leur rôle est donc double : tester la valeur du guerrier qui ose les chercher, et suggérer que certains serments survivent aux royaumes. Après leur défaite, la brume se lève, mais le mystère, lui, demeure presque entier. C'est précisément ce silence qui les rend si mémorables pour les joueurs qui les affrontent."
  ],
  "id": "femmes-brume",
  "jeux": [
   "valhalla"
  ],
  "nom": "Femmes de la Brume",
  "organisation": "On ne connaît ni leur nombre exact, ni une hiérarchie claire, ni des règles écrites. Elles semblent agir séparément, chacune attachée à un lieu, plutôt qu'en armée ou en confrérie visible. Si un lien les unit, il tient au nom de Lerion, à des serments anciens et à une manière commune de combattre, rapide et déroutante. Elles ne recrutent pas au grand jour et ne tiennent ni ville ni forteresse connue. Cette discrétion les rend difficiles à décrire : ce sont moins une faction organisée qu'une présence dispersée, redoutée localement.",
  "presentation": [
   "Les Femmes de la Brume, appelées Daughters of Lerion ou Women of the Mist en anglais, comptent parmi les rencontres les plus mystérieuses de l'Angleterre de Valhalla. Guerrières liées au nom de Lerion, elles apparaissent dans des lieux isolés, souvent associés à la brume, aux ruines et aux vieilles pierres. On sait peu de choses certaines sur leurs origines : le jeu les présente surtout comme des adversaires redoutables, presque légendaires, que les habitants évoquent avec crainte plutôt qu'avec des explications claires.",
   "Pour Eivor, les affronter relève moins de la bataille ordinaire que de l'épreuve. Elles se battent avec une rapidité et des effets troublants qui dépassent l'escrime commune, comme si un pouvoir ancien les accompagnait. Il vaut mieux rester prudent sur ce qu'elles sont vraiment : ni simples bandites, ni déesses, elles gardent une part d'ombre que le récit ne dissipe pas entièrement. Leur présence rappelle que l'Angleterre du jeu recèle des forces plus vieilles que les royaumes saxons et les clans vikings qui s'y disputent la terre. Les voyageurs prudents détournent leur route plutôt que de vérifier si les rumeurs disent vrai."
  ],
  "soldats": [
   {
    "description": "Sa silhouette émerge de la brume, vêtements sombres et voiles légers contrastant avec des armes bien réelles, souvent des lames courtes ou une épée. Elle se déplace avec une vivacité déconcertante, enchaîne les attaques et semble parfois échapper au regard. Il ne faut pas chercher chez elle l'équipement d'une soldate ordinaire : tout, dans sa tenue comme dans ses gestes, entretient l'impression d'un rite autant que d'un combat.",
    "nom": "Fille de Lerion",
    "role": "Guerrière mystérieuse liée à Lerion, rencontrée dans un lieu isolé."
   },
   {
    "description": "Postée près de ruines ou de pierres dressées, elle porte des étoffes ternes, des ornements discrets et des lames prêtes à l'emploi. Elle observe longtemps avant de frapper, comme si le lieu lui-même l'avertissait des pas étrangers. Au combat, elle tourne autour de son adversaire, frappe, recule et réapparaît sous un autre angle. La battre demande patience et lecture du terrain autant que force brute.",
    "nom": "Gardienne des vieilles pierres",
    "role": "Veilleuse d'un lieu ancien, hostile aux intrus qui s'en approchent."
   },
   {
    "description": "Légèrement vêtue pour ne pas gêner ses mouvements, elle manie des armes courtes et rapides, adaptées aux enchaînements rapprochés. Elle laisse l'adversaire frapper dans le vide, puis punit l'erreur par une série de coups précis. Les effets étranges qui accompagnent parfois ses attaques renforcent la peur qu'elle inspire. Contre elle, les grands coups lents sont dangereux : mieux vaut attendre, parer et riposter brièvement.",
    "nom": "Dueliste de la brume",
    "role": "Combattante rapide qui mise sur l'esquive et les contre-attaques."
   },
   {
    "description": "On la devine d'abord à un mouvement dans le brouillard, puis à l'éclat d'une lame. Ses vêtements, sombres et adaptés aux lieux humides, la fondent dans le paysage des marais et des rives. Elle connaît les passages sûrs et les fondrières, et attire l'imprudent là où ses pas glissent. Son combat est celui de l'embuscade et du terrain : la brume fait la moitié du travail.",
    "nom": "Veilleuse des marais",
    "role": "Présence redoutée des zones humides et des chemins perdus."
   },
   {
    "description": "Archétype prudent plutôt que titre attesté : elle incarne ce que les rumeurs prêtent à ces femmes, un serment hérité et gardé au prix de l'isolement. Sa tenue mêle étoffes de voyage et signes discrets, ses armes restent entretenues comme des objets de rite. Elle combat sans chercher la gloire, avec la détermination de quelqu'un qui défend plus qu'un lieu. Son vrai rang, si elle en a un, reste inconnu.",
    "nom": "Héritière du serment",
    "role": "Figure supposée porteuse d'un engagement ancien, aux contours incertains."
   }
  ]
 }
];

// ===== A partir d'ici, ce n'est plus des donnees : c'est la logique qui affiche =====
// Petit dictionnaire id de jeu -> nom court affiche sur les pastilles de jeux
// (ex. "ac1" devient "Assassin's Creed"). { } = objet, on lit NOMS_JEUX[id].
const NOMS_JEUX = {
  "ac1":"Assassin's Creed","ac2":"Assassin's Creed II","brotherhood":"Brotherhood",
  "revelations":"Revelations","ac3":"Assassin's Creed III","liberation":"Liberation",
  "black-flag":"Black Flag","freedom-cry":"Freedom Cry","rogue":"Rogue","unity":"Unity",
  "syndicate":"Syndicate","chronicles-china":"Chronicles: China",
  "chronicles-india":"Chronicles: India","chronicles-russia":"Chronicles: Russia",
  "origins":"Origins","odyssey":"Odyssey","valhalla":"Valhalla","mirage":"Mirage","shadows":"Shadows"
};

// Petite fonction outil : transforme une liste de textes en paragraphes HTML.
// map = un morceau "<p>...</p>" par texte ; join("") = on colle tout en un texte ;
// return = on rend le resultat a celui qui a appele la fonction.
function paragraphes(liste) {
  return liste.map(p => "<p>" + p + "</p>").join("");
}

// LA fonction d'affichage : elle remplit #detail-faction avec la fiche complete
// de la faction recue (image, devise, presentation, histoire, organisation,
// combattants, jeux). Elle est appelee au chargement (premiere faction)
// puis a chaque clic sur un bouton de faction.
function afficherFaction(faction) {
//    On va chercher la zone d'affichage par son id, et on lui donne les couleurs
//    de la faction (variables CSS --faction-couleur) : bordures et titres suivent.
  const zone = document.getElementById("detail-faction");
  zone.style.setProperty("--faction-couleur", faction.couleur);
  zone.style.setProperty("--faction-couleur-2", faction.couleurSecondaire);
//    On fabrique les cartes des combattants : map transforme chaque soldat
//    en morceau de HTML (gabarit `...${...}` = texte avec des valeurs inserees),
//    join("") colle toutes les cartes en un seul texte.
  const soldats = faction.soldats.map(s => `
    <article class="carte-soldat">
      <h4>${s.nom}</h4>
      <p class="soldat-role">${s.role}</p>
      <p>${s.description}</p>
    </article>`).join("");
//    On fabrique les pastilles de jeux : un lien vers jeu.html?id=... par jeu,
//    avec le nom court de NOMS_JEUX (|| id = si le nom est inconnu, on montre l'id).
  const jeux = faction.jeux.map(id =>
    `<a class="pastille-jeu" href="jeu.html?id=${id}">${NOMS_JEUX[id] || id}</a>`).join("");
//    On ecrit toute la fiche d'un coup dans la page (innerHTML) : en-tete avec
//    l'illustration IMAGES_FACTIONS[faction.id] en fond, puis les sections.
//    Ne pas inserer de commentaire au milieu de ce gabarit : c'est du texte affiche.
  zone.innerHTML = `
    <div class="faction-entete" style="background-image: linear-gradient(180deg, rgba(5,6,8,.15), rgba(5,6,8,.92)), url('${IMAGES_FACTIONS[faction.id]}')">
      <p class="faction-devise">« ${faction.devise} »</p>
      <h2>${faction.nom}</h2>
    </div>
    <section class="bloc-faction"><h3>Présentation</h3>${paragraphes(faction.presentation)}</section>
    <section class="bloc-faction"><h3>Histoire</h3>${paragraphes(faction.histoire)}</section>
    <section class="bloc-faction"><h3>Organisation</h3><p>${faction.organisation}</p></section>
    <section class="bloc-faction"><h3>Combattants et membres</h3>
      <div class="grille-soldats">${soldats}</div></section>
    <section class="bloc-faction"><h3>Jeux où on les croise</h3>
      <div class="pastilles-jeux">${jeux}</div></section>
    <div class="retour-factions">
      <button type="button" class="btn-retour-factions" onclick="document.getElementById('boutons-factions').scrollIntoView({ behavior: 'smooth' })">↑ Revenir aux factions</button>
    </div>`;
//    On met en surbrillance le bouton de la faction affichee : classList.toggle
//    ajoute la classe "actif" si c'est le bon bouton, l'enleve sinon.
//    dataset.id = l'id range dans le HTML du bouton avec data-id="...".
//    === veut dire "exactement egal".
  document.querySelectorAll(".bouton-faction").forEach(b =>
    b.classList.toggle("actif", b.dataset.id === faction.id));
}

// Demarrage : on fabrique un bouton par faction dans #boutons-factions.
// forEach = on repete la meme fabrication pour chacune des 31 factions.
const boutons = document.getElementById("boutons-factions");
FACTIONS.forEach(faction => {
//    createElement("button") fabrique un vrai bouton ; on lui donne sa classe,
//    son data-id (dataset.id), son texte visible (textContent = le nom),
//    et sa couleur, puis on le branche au clic.
  const b = document.createElement("button");
  b.type = "button";
  b.className = "bouton-faction";
  b.dataset.id = faction.id;
  b.textContent = faction.nom;
  b.style.setProperty("--faction-couleur", faction.couleur);
//    Au clic : on affiche cette faction, puis on fait defiler la page en douceur
//    jusqu'a la fiche (scrollIntoView). addEventListener = ecouter le clic.
  b.addEventListener("click", () => {
    afficherFaction(faction);
    document.getElementById("detail-faction").scrollIntoView({ behavior: "smooth" });
  });
//    appendChild = on ajoute le bouton fabrique dans la zone des boutons.
  boutons.appendChild(b);
});
// Au chargement de la page, on affiche d'office la premiere faction de la liste
// (FACTIONS[0] = le premier element, la numerotation commence a 0).
afficherFaction(FACTIONS[0]);
