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
  "organisation": [
   "Chaque branche est dirigée par un Mentor, entouré de Maîtres Assassins qui forment les recrues et choisissent les cibles. Les novices apprennent d’abord la patience, l’escalade, la discrétion et le maniement des armes avant de recevoir leur lame secrète. La Confrérie recrute des orphelins, des révoltés, des artisans ou des nobles déçus : ce qui compte, c’est la conviction, pas la naissance. Ses méthodes privilégient l’infiltration, l’espionnage et l’assassinat ciblé plutôt que les batailles rangées, qu’elle perdrait presque toujours. Cette souplesse explique leur survie : même réduite à quelques personnes, une cellule peut recommencer presque de zéro."
  ],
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
  "organisation": [
   "L’Ordre est très hiérarchisé : un Grand Maître dirige chaque rite régional, entouré de conseillers et de membres infiltrés dans la politique, l’armée ou les affaires. Le recrutement vise les personnes de pouvoir ou de talent, séduites par la promesse d’un monde stable et par les avantages d’un réseau mondial. Ses méthodes mêlent corruption, chantage, propagande et violence ciblée. Contrairement aux Assassins, les Templiers aiment les structures durables : une banque, un parti ou une entreprise leur sert plus qu’une lame. La discipline y est stricte, et trahir l’Ordre expose à une vengeance aussi méthodique que ses complots."
  ],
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
  "organisation": [
   "Abstergo fonctionne comme une grande entreprise : un conseil d’administration, des filiales spécialisées et des milliers d’employés qui ignorent tout de l’Ordre des Templiers. Au sommet, un cercle restreint de dirigeants templiers fixe les vraies priorités. Le recrutement mélange talents scientifiques, cadres ambitieux et anciens militaires pour la sécurité. Ses méthodes sont celles du monde moderne : surveillance numérique, contrats contraignants, opérations clandestines et communication soigneusement contrôlée pour que rien ne paraisse jamais anormal. Les employés ordinaires ne voient que des objectifs commerciaux, des délais et des promotions, jamais le dessein templier qui guide leurs dirigeants depuis l’ombre."
  ],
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
  "organisation": [
   "L’Ordre est organisé en branches régionales, chacune dirigée par des membres influents et coiffée par une figure appelée Père ou Mère de la Compréhension. Le recrutement cible les prêtres, les généraux, les scribes et les nobles, c’est-à-dire tous ceux qui approchent déjà le pouvoir. Les initiés portent des masques lors des réunions pour protéger leur identité. Leurs méthodes combinent assassinats politiques, corruption, manipulation des croyances et recherche obsessionnelle des artefacts Isu, source de leur autorité. Cette structure cloisonnée protège l’ensemble : un membre capturé ne peut révéler que sa propre branche, jamais le visage de ceux qui commandent réellement."
  ],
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
  "organisation": [
   "Le Fantôme de Kosmos dirige l'ensemble sans montrer son visage, tandis que chaque branche est supervisée par un Sage qui connaît ses agents, ses fonds et ses cibles. Le recrutement vise les personnes utiles : notables, soldats, prêtres, espions, armateurs et tueurs. Les membres portent des masques lors des rituels, communiquent par intermédiaires et ne connaissent souvent qu'une partie du réseau. Chantage, pots-de-vin, prophéties arrangées et assassinats ciblés sont leurs méthodes favorites, car le Culte préfère faire agir les cités elles-mêmes plutôt que régner ouvertement. Cette prudence explique pourquoi tant de Grecs le croient partout, même lorsqu'il n'est pas directement responsable d'un malheur."
  ],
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
  "organisation": [
   "Un mentor guide la confrérie locale, tandis que des rafiqs ou responsables de bureau accueillent les agents, transmettent les contrats et protègent les planques. Les recrues sont observées, formées au combat, à l'infiltration, au parkour et à la discrétion avant de recevoir pleinement la lame cachée. Le recrutement cherche moins la force brute que la conviction, la patience et la capacité à renoncer à une vie normale. Leurs méthodes reposent sur l'information, les alliés dans la population, les assassinats ciblés et la fuite rapide, jamais sur l'occupation ouverte d'une ville. Leur discrétion protège aussi les habitants qui les aident."
  ],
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
  "organisation": [
   "Chaque navire est une petite république armée : le capitaine commande au combat, mais l'équipage peut voter, contester et parfois déposer celui qui le met en danger. Le quartier-maître répartit le butin, surveille la discipline et représente les marins. Le recrutement se fait dans les ports, parmi d'anciens corsaires, des esclaves libérés, des déserteurs et des aventuriers. Leurs méthodes combinent navigation, abordage, intimidation, canonnades ciblées et fuite dans les hauts-fonds. Un pavillon noir bien connu peut parfois éviter le combat, car la peur rapporte plus qu'une coque trouée. Cette démocratie de bord reste fragile, car la faim, la peur et l'appât du gain peuvent vite la briser."
  ],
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
  "organisation": [
   "Le jarl ou chef de clan décide des expéditions, mais son autorité repose sur la confiance, les dons, les festins et les victoires partagées. Randvi organise la vie du village, les cartes, les alliances et les besoins des habitants pendant qu'Eivor part en raid ou en mission. Le recrutement se fait par naissance, mariage, adoption, serment et réputation : un bon rameur, un forgeron ou un scalde peut valoir autant qu'un guerrier. Leurs méthodes mêlent drakkars rapides, attaques surprises, négociations fermes et construction patiente d'un foyer durable. Cette solidarité explique sa force : chacun sait que le clan peut le nourrir, le venger ou l'enterrer avec honneur."
  ],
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
  "organisation": [
   "La société isu reposait sur des cités-États et de grandes maisons, chacune avec ses savants, ses architectes et ses chefs, sans qu'un seul empereur gouverne l'ensemble. La Triade capitoline — Minerva, Junon et Tinia — occupait une place centrale dans les décisions majeures, notamment les recherches pour échapper à la catastrophe solaire. Les humains, eux, formaient la base servile de cet ordre, maintenus sous contrôle par les Fragments d'Éden. Leurs méthodes mêlaient science et mise en scène : hologrammes, temples-machines et messages gravés dans le temps pour guider, ou manipuler, leurs héritiers."
  ],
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
  "organisation": [
   "À leur tête, Jacob Frye joue le chef de guerre charismatique, tandis qu'Evie apporte la rigueur de l'Assassin : infiltration, renseignement et objectifs précis. Le recrutement se fait dans la rue, parmi les ouvriers, les cochers et les enfants des quartiers pauvres, à qui le gang offre protection et salaire. Les Rooks tiennent des planques, patrouillent en groupe, escortent des convois et s'emparent des points stratégiques. Leur force n'est pas la discipline militaire, mais le nombre, la connaissance du terrain et une loyauté farouche envers les jumeaux. Les enfants des rues, yeux et oreilles du gang, complètent ce réseau d'alerte permanente."
  ],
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
  "organisation": [
   "Les Blighters fonctionnent comme une armée de rue hiérarchisée : Starrick donne les ordres depuis ses salons, des lieutenants les traduisent en opérations, et des chefs de quartier tiennent chaque territoire avec leurs hommes. Le recrutement puise dans la misère londonienne, attirant les désespérés par l'argent et la protection du gang. Leurs méthodes sont celles de la terreur organisée : racket des commerçants, intimidation des ouvriers, convois armés et représailles exemplaires contre quiconque ose défier le rouge. L'argent du racket remonte ainsi, échelon par échelon, jusqu'aux coffres de Starrick, qui finance en retour armes, hommes et impunité."
  ],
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
  "organisation": [
   "Iga n'a ni château ni daimyō : ses villages shinobi forment une ligue où les familles de maîtres, comme les Fujibayashi et les Momochi, enseignent l'art dès l'enfance. L'entraînement mêle escalade, natation, déguisement, poisons, explosifs et maniement d'armes courtes adaptées aux espaces étroits. En mission, le shinobi agit seul ou en petite équipe, privilégie l'information à l'affrontement et disparaît avant l'alerte. Leur loyauté première va à Iga et à leur famille ; les contrats extérieurs ne viennent qu'ensuite. Les femmes y reçoivent aussi une formation, car une servante ou une musicienne peut approcher des cibles interdites aux hommes."
  ],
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
 }
];

const NOMS_JEUX = {
  "ac1":"Assassin's Creed","ac2":"Assassin's Creed II","brotherhood":"Brotherhood",
  "revelations":"Revelations","ac3":"Assassin's Creed III","liberation":"Liberation",
  "black-flag":"Black Flag","freedom-cry":"Freedom Cry","rogue":"Rogue","unity":"Unity",
  "syndicate":"Syndicate","chronicles-china":"Chronicles: China",
  "chronicles-india":"Chronicles: India","chronicles-russia":"Chronicles: Russia",
  "origins":"Origins","odyssey":"Odyssey","valhalla":"Valhalla","mirage":"Mirage","shadows":"Shadows"
};

function paragraphes(liste) {
  return liste.map(p => "<p>" + p + "</p>").join("");
}

function afficherFaction(faction) {
  const zone = document.getElementById("detail-faction");
  zone.style.setProperty("--faction-couleur", faction.couleur);
  zone.style.setProperty("--faction-couleur-2", faction.couleurSecondaire);
  const soldats = faction.soldats.map(s => `
    <article class="carte-soldat">
      <h4>${s.nom}</h4>
      <p class="soldat-role">${s.role}</p>
      <p>${s.description}</p>
    </article>`).join("");
  const jeux = faction.jeux.map(id =>
    `<a class="pastille-jeu" href="jeu.html?id=${id}">${NOMS_JEUX[id] || id}</a>`).join("");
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
      <div class="pastilles-jeux">${jeux}</div></section>`;
  document.querySelectorAll(".bouton-faction").forEach(b =>
    b.classList.toggle("actif", b.dataset.id === faction.id));
}

const boutons = document.getElementById("boutons-factions");
FACTIONS.forEach(faction => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "bouton-faction";
  b.dataset.id = faction.id;
  b.textContent = faction.nom;
  b.style.setProperty("--faction-couleur", faction.couleur);
  b.addEventListener("click", () => {
    afficherFaction(faction);
    document.getElementById("detail-faction").scrollIntoView({ behavior: "smooth" });
  });
  boutons.appendChild(b);
});
afficherFaction(FACTIONS[0]);
