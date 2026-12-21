/*
  Ce fichier contient les 19 jeux, leurs fiches completes, la recherche, les filtres, le tri et l'affichage des cartes et des fiches.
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
// Il sert a DEUX pages, chargees dans cet ordre dans le HTML :
//   1) js/images-data.js (les illustrations), 2) CE fichier, 3) js/effets-globaux.js.
//   - html/index.html : l'accueil, avec la grille des 19 cartes de jeux.
//   - html/jeu.html : la fiche complete d'UN jeu (adresse du type jeu.html?id=ac2).
// Le fichier a deux grandes parties :
//   - D'ABORD LES DONNEES : la liste "histoires" (19 fiches) puis "RECITS".
//   - ENSUITE LA LOGIQUE qui affiche (recherche, filtres, tri, fiche, effets).
//   La frontiere entre les deux est marquee plus bas par un gros commentaire.
// [ ] = un tableau (une liste). { } = un objet (une fiche avec des champs nommes).
// Une fiche de jeu ressemble a ceci (une par jeu, 19 en tout) :
//   id = identifiant technique, sans accents ni espaces (ex. "ac1", "black-flag").
//        Il sert dans l'adresse jeu.html?id=... et pour retrouver l'image et le recit.
//   num = numero affiche ("01", "02"...). categorie = famille pour le filtre de l'accueil.
//   type = "principal" ou "spin-off" (pour le filtre et le badge SPIN-OFF).
//   titre, anneeSortie, heros, factionEnnemie, relique, citation, epoque,
//   antagonistes = les textes affiches sur la carte et dans la fiche.
//   image = la cle de l'illustration dans IMAGES_JEUX (fichier images-data.js).
//   couleurPrincipale / couleurSecondaire / couleurGlow = les couleurs du jeu
//        (codes couleur CSS, ex. "#38bdf8") : bordures, titres, halo lumineux.
//   presentation, contexte, intrigue, histoirePasse, histoirePresent, enjeux =
//        des listes [ ] de paragraphes : chaque texte entre guillemets = un paragraphe
//        d'une section numerotee de la fiche.
//   personnagesEtLieux = liste de petites fiches { nom, role } (cartes de la section 8).
//   jeuxLies = liste d'id d'autres jeux, pour les liens "Jeux Lies" en bas de fiche.
// Pas besoin d'un commentaire par fiche : elles ont toutes exactement la meme forme.
// ============================================================
// Les 19 jeux : 14 principaux + 5 spin-offs (Liberation, Freedom Cry, Chronicles).
const histoires = [
    {
        "id": "ac1",
        "num": "01",
        "categorie": "croisades-renaissance",
        "titre": "Assassin's Creed (2007)",
        "anneeSortie": "2007",
        "heros": "Altaïr Ibn-La'Ahad",
        "factionEnnemie": "Ordre des Templiers (en Terre Sainte)",
        "relique": "La Pomme d'Éden",
        "citation": "« Nous agissons dans l'ombre pour servir la lumière. »",
        "epoque": "1191 — Troisième Croisade (Terre Sainte : Masyaf, Jérusalem, Acre, Damas)",
        "image": "ac1",
        "couleurPrincipale": "#38bdf8",
        "couleurSecondaire": "#93c5fd",
        "couleurGlow": "rgba(56, 189, 248, 0.24)",
        "contexte": [
            "En 1191, la Troisième Croisade oppose les armées chrétiennes menées par Richard Cœur de Lion aux forces musulmanes dirigées par Saladin pour le contrôle de la Terre Sainte. Prise dans cet affrontement politique, militaire et religieux, la Confrérie des Assassins opère depuis la forteresse montagneuse de Masyaf sous la direction d'Al Mualim, un Mentor qui allie maîtrise du combat, ruse et manipulation.",
            "Dans l'ombre des belligérants, l'Ordre des Templiers cherche à mettre fin aux guerres non pas par la liberté des peuples, mais en soumettant durablement la volonté humaine grâce aux Fragments d'Éden, reliques technologiques laissées par la civilisation disparue des Isu."
        ],
        "histoirePasse": [
            "Altaïr Ibn-La'Ahad est l'Assassin le plus redoutable et le plus orgueilleux de Masyaf. Envoyé avec ses frères Malik et Kadar Al-Sayf pour récupérer un artefact ancien dans le Temple de Salomon à Jérusalem face au Templier Robert de Sablé, Altaïr agit avec arrogance : il se fait repérer, provoque la mort de Kadar, laisse Malik gravement blessé — ce dernier perdra un bras en tentant de ramener l'artefact à Masyaf — et transgresse les trois préceptes du Credo.",
            "Peu après cet échec, Robert de Sablé et ses hommes attaquent la forteresse de Masyaf. Une fois l'assaut repoussé, Al Mualim punit Altaïr en le rétrogradant au rang d'initiate et lui impose un parcours de rédemption : traquer et assassiner neuf figures influentes réparties entre Jérusalem, Acre et Damas afin de ramener l'ordre et de regagner son rang.",
            "Avant que chacune de ses neuf cibles ne succombe, Altaïr s'entretient avec elle dans ses derniers instants. Ces échanges révèlent progressivement la véritable nature du complot : les neuf hommes appartiennent tous à l'Ordre des Templiers, collaborent pour imposer une paix forcée et s'appuient sur la Pomme d'Éden, un Fragment d'Éden capable de projeter des illusions et d'influencer l'esprit humain.",
            "À Damas, Jérusalem et Acre, Altaïr élimine un à un ses cibles avant d'affronter Robert de Sablé près d'Arsouf. Dans ses derniers mots, Robert de Sablé laisse entendre qu'Al Mualim n'a pas dit toute la vérité sur ses propres motivations.",
            "De retour à Masyaf, Altaïr découvre que la population est sous l'emprise d'une illusion collective : Al Mualim lui-même était allié aux Templiers avant de les trahir pour conserver la Pomme d'Éden pour lui seul. Lors de leur duel final dans les jardins de Masyaf, Al Mualim utilise la Pomme pour projeter des doubles de lui-même et déformer la réalité, mais Altaïr perce l'illusion grâce à sa vision d'aigle et l'abat. Devenu le nouveau Mentor, il réforme la Confrérie pour privilégier la sagesse et le discernement, tout en consignant ses réflexions dans son Codex et en affrontant plus tard les ambitions d'Abbas Sofian."
        ],
        "histoirePresent": [
            "En septembre 2012, Desmond Miles — un ancien Assassin ayant fui la Confrérie pour devenir barman — est enlevé par Abstergo Industries, la façade moderne des Templiers, dans un laboratoire à Rome.",
            "Sous la supervision du Dr Warren Vidic et avec l'aide de la chercheuse Lucy Stillman, Desmond est placé dans l'Animus pour revivre les souvenirs génétiques de son ancêtre Altaïr afin de localiser la carte révélant la position d'autres Fragments d'Éden."
        ],
        "personnagesEtLieux": [
            {
                "nom": "Altaïr Ibn-La'Ahad",
                "role": "Assassin syrien d'exception devenu Mentor réformateur de la Confrérie et auteur du Codex."
            },
            {
                "nom": "Al Mualim",
                "role": "Mentor de Masyaf et maître d'Altaïr, trahi par son désir de contrôler la Pomme d'Éden."
            },
            {
                "nom": "Robert de Sablé",
                "role": "Grand Maître des Templiers en Terre Sainte et principal rival d'Altaïr durant sa quête de rédemption."
            },
            {
                "nom": "Malik Al-Sayf",
                "role": "Assassin de Masyaf grièvement blessé à Jérusalem, devenu un allié lucide et exigeant."
            },
            {
                "nom": "Masyaf, Jérusalem, Acre & Damas",
                "role": "Les cités et forteresses au cœur de la Troisième Croisade et de la traque des neuf cibles."
            }
        ],
        "type": "principal",
        "presentation": [
            "Premier opus sorti en 2007, Assassin's Creed pose les fondations de toute la saga : infiltration sociale, parkour sur les toits, lame secrète et assassinats ciblés préparés par l'observation. Le joueur alterne entre un laboratoire contemporain d'Abstergo et la Terre Sainte de 1191, où trois villes très différentes — Damas commerçante, Acre portuaire fortifiée, Jérusalem disputée — servent de terrains de chasse ouverts, reliés par un royaume à cheval.",
            "Son gameplay signature repose sur la discrétion dans la foule, l'escalade libre de presque chaque façade et les points de synchronisation qui dévoilent la carte. Plus austère et répétitif que ses suites, il conserve une ambiance unique : lumière crue, poussière, cloches et appels à la prière, et une tension philosophique permanente entre obéissance au Credo et liberté de jugement du héros déchu."
        ],
        "intrigue": [
            "Altaïr, maître assassin de Masyaf, compromet une mission au Temple de Salomon par orgueil : un frère meurt, Malik perd un bras et le trésor convoité par Robert de Sablé n'est sauvé que de justesse. Al Mualim le dégrade publiquement et lui impose de regagner chaque rang en supprimant neuf hommes de pouvoir répartis entre Damas, Acre et Jérusalem, après enquête auprès des bureaux locaux de la Confrérie.",
            "Chaque cible, interrogée dans l'agonie, ébranle ses certitudes : marchand, médecin, croisé ou régent, tous décrivent un même projet de paix imposée et dénoncent l'hypocrisie des puissants. Altaïr comprend peu à peu qu'ils formaient un réseau templier coordonné, utilisant la Pomme d'Éden dérobée pour manipuler esprits et foules, et que son maître lui a caché l'essentiel de cette conspiration.",
            "Le duel contre Robert de Sablé, au milieu des armées de Richard Cœur de Lion et de Saladin, révèle l'ultime tromperie : Al Mualim appartenait lui-même à ce cercle avant de trahir ses partenaires pour garder la Pomme. À Masyaf, les villageois et les assassins, hypnotisés, se retournent contre Altaïr, qui doit traverser les illusions de son ancien mentor grâce à sa Vision d'aigle.",
            "Il tue Al Mualim dans les jardins de la forteresse, refuse de détruire la Pomme malgré l'avertissement de Malik et découvre, projetée par l'artefact, une carte du monde parsemée d'autres Fragments. Dans le présent, Desmond, prisonnier de Vidic, voit cette même carte et comprend qu'Abstergo le garde en vie uniquement pour localiser ces reliques, tandis que Lucy laisse entrevoir sa véritable loyauté."
        ],
        "enjeux": [
            "Pour les Templiers, la Pomme promet une paix sans guerre obtenue en supprimant le libre arbitre : contrôler les dirigeants, puis les peuples, plutôt que les convaincre. Pour les Assassins, l'enjeu est inverse mais tout aussi dangereux, car l'artefact peut corrompre même un Mentor. La Confrérie doit donc empêcher quiconque, y compris dans ses propres rangs, de transformer une arme de domination en instrument de gouvernement.",
            "Pour Altaïr, la traque vaut rédemption personnelle et refondation morale : passer d'exécutant arrogant à chef capable de douter, d'écouter ses victimes et de réformer le Credo. Sa victoire ne règle rien définitivement ; elle lui transmet la charge de protéger un secret capable de remodeler le monde, charge qu'il consignera plus tard pour ses successeurs."
        ],
        "antagonistes": "Al Mualim, Mentor traître obsédé par la Pomme, Robert de Sablé, Grand Maître templier en Terre Sainte, et les huit autres cibles du réseau templier infiltré dans les deux camps de la Croisade.",
        "jeuxLies": [
            "revelations",
            "ac2",
            "mirage"
        ]
    },
    {
        "id": "ac2",
        "num": "02",
        "categorie": "croisades-renaissance",
        "titre": "Assassin's Creed II (2009)",
        "anneeSortie": "2009",
        "heros": "Ezio Auditore da Firenze",
        "factionEnnemie": "Famille Borgia & Templiers Italiens",
        "relique": "La Pomme d'Éden & Le Bâton Papal",
        "citation": "« Être sage commence par reconnaître que l'on est ignorant. »",
        "epoque": "1476–1499 — Renaissance Italienne (Florence, Monteriggioni, Toscane, Forlì, Venise, Rome)",
        "image": "ac2",
        "couleurPrincipale": "#e5a93c",
        "couleurSecondaire": "#f3c669",
        "couleurGlow": "rgba(229, 169, 60, 0.24)",
        "contexte": [
            "À la fin du XVe siècle, la Renaissance italienne fait rayonner les arts, les sciences et le commerce dans des cités-États prospères et rivales comme Florence, Venise et Rome, mais sous la surface brillante se nouent des complots politiques, des trahisons et des guerres d'influence.",
            "Derrière les rivalités entre les grandes familles et la papauté, l'Ordre des Templiers cherche à étendre sa domination sur l'Italie en s'emparant des Fragments d'Éden afin de contrôler les dirigeants et les foules."
        ],
        "histoirePasse": [
            "En 1476, à Florence, Ezio Auditore est un jeune noble insouciant, séducteur et bagarreur, qui ignore tout de l'appartenance secrète de sa famille à la Confrérie des Assassins. Son existence bascule lorsqu'il découvre que son père Giovanni Auditore et ses deux frères Federico et Petruccio ont été trahis et pendus sur ordre du gonfalonier Uberto Alberti, complice des Templiers.",
            "Après avoir vengé les siens en éliminant Uberto Alberti, Ezio quitte Florence avec sa mère Maria et sa sœur Claudia pour rejoindre son oncle Mario Auditore à la villa fortifiée de Monteriggioni, en Toscane. Mario lui révèle alors la véritable nature de l'héritage des Auditore, l'entraîne au combat et lui confie les pages du Codex d'Altaïr.",
            "Soutenu par le génie de la Renaissance Léonard de Vinci — qui répare la lame secrète, conçoit de nouvelles inventions et traduit les pages du Codex —, Ezio mène une traque qui s'étire sur plus de vingt ans. Il démantèle la conspiration des Pazzi à Florence, élimine les lieutenants de Rodrigo Borgia, protège des alliés comme Laurent de Médicis et Caterina Sforza à Forlì, et s'infiltre dans Venise pendant le Carnaval pour dérober la Pomme d'Éden.",
            "Au fil des années, l'emprise du prédicateur fanatique Jérôme Savonarole à Florence puis l'ascension de Rodrigo Borgia — devenu le pape Alexandre VI et Grand Maître des Templiers — transforment le jeune homme impulsif en un Assassin accompli, officiellement initié au sein de la Confrérie et entouré d'un réseau d'alliés.",
            "En 1499, Ezio affronte Rodrigo Borgia au cœur du palais du Vatican. Vaincu mais épargné, Borgia révèle l'existence d'un sanctuaire caché sous le Vatican. Ezio y pénètre avec la Pomme et le Bâton d'Éden et fait face à l'hologramme de Minerve, membre de la civilisation Isu, qui évoque une catastrophe céleste passée et s'adresse directement à travers Ezio à 'Desmond' dans l'avenir."
        ],
        "histoirePresent": [
            "Après avoir extrait les localisations recherchées des souvenirs d'Altaïr, Abstergo s'apprête à liquider Desmond Miles. Lucy Stillman, qui est en réalité un agent infiltré des Assassins modernes, l'aide à s'évader.",
            "Desmond rejoint alors un refuge d'Assassins dirigé par Rebecca Crane et Shaun Hastings, où il utilise une version perfectionnée de l'Animus (l'Animus 2.0) et bénéficie de l'effet de transfert pour maîtriser l'agilité et les techniques d'Ezio."
        ],
        "personnagesEtLieux": [
            {
                "nom": "Ezio Auditore da Firenze",
                "role": "Jeune noble florentin devenu un Assassin accompli et le futur Mentor de la Confrérie italienne."
            },
            {
                "nom": "Léonard de Vinci",
                "role": "Génie universel, inventeur et ami fidèle d'Ezio qui traduit le Codex et améliore son arsenal."
            },
            {
                "nom": "Mario Auditore",
                "role": "Oncle d'Ezio, seigneur de Monteriggioni et premier instructeur d'Ezio aux arts des Assassins."
            },
            {
                "nom": "Rodrigo Borgia (Alexandre VI)",
                "role": "Grand Maître des Templiers en Italie devenu pape, grand adversaire d'Ezio."
            },
            {
                "nom": "Florence, Venise, Monteriggioni & Le Vatican",
                "role": "Les cités et lieux symboliques de la Renaissance italienne traversés par Ezio."
            }
        ],
        "type": "principal",
        "presentation": [
            "Assassin's Creed II, sorti en 2009, transforme la formule en grande fresque d'aventure : un héros charismatique suivi de l'adolescence à la maturité, des cités italiennes somptueuses, une économie, des armes et armures à collectionner, des tombeaux secrets et des missions beaucoup plus variées. Florence, la Toscane, Forlì et Venise composent un terrain de jeu lumineux, pensé pour l'escalade, la natation et les courses sur les toits.",
            "Le ton change radicalement : humour, séduction, famille et amitié avec Léonard de Vinci contrebalancent la conspiration. C'est l'épisode qui installe Ezio comme visage durable de la saga, approfondit le Codex d'Altaïr, les glyphes du Sujet 16 et la mythologie des Isu, et fait de la Renaissance bien plus qu'un décor : un âge d'invention où l'Assassin apprend à penser par lui-même."
        ],
        "intrigue": [
            "Ezio Auditore, jeune noble florentin, assiste impuissant à la pendaison de son père Giovanni et de ses frères Federico et Petruccio, victimes d'un complot orchestré par Rodrigo Borgia et exécuté avec la complicité d'Uberto Alberti. Après avoir tué Alberti, il met sa mère Maria et sa sœur Claudia à l'abri chez son oncle Mario à Monteriggioni, où il découvre la lame secrète, le costume et les pages du Codex familial.",
            "Sa vengeance devient une guerre de plus de vingt ans. À Florence, il déjoue la conjuration des Pazzi contre les Médicis ; en Toscane et à Forlì, il protège alliés et cités ; à Venise, il s'infiltre au Carnaval, affronte les Barbarigo et récupère la Pomme d'Éden que les Templiers convoitaient. Léonard traduit le Codex, améliore son arsenal et devient son ami le plus fidèle, tandis que voleurs, courtisanes et mercenaires forment son réseau.",
            "De retour à Florence, Ezio affronte le fanatisme de Savonarole, qui a mis la main sur la Pomme et livré la ville à ses bûchers. Il le fait tomber, récupère l'artefact, puis est enfin initié officiellement par ses alliés, qui lui révèlent que Rodrigo Borgia, devenu pape Alexandre VI, cherche la Crypte sous le Vatican, accessible en réunissant Pomme et Bâton papal, autre Fragment d'Éden.",
            "En 1499, dans la chapelle Sixtine puis sous le Vatican, Ezio bat Rodrigo mais renonce à le tuer, comprenant que la vengeance ne lui rendra pas les siens. Dans la Crypte, l'hologramme de Minerve raconte la chute des Isu lors d'une catastrophe solaire et s'adresse, à travers Ezio stupéfait, à Desmond dans le futur, lui assignant la mission d'empêcher une nouvelle fin du monde. Dans le présent, Desmond s'évade d'Abstergo avec Lucy et rejoint Rebecca et Shaun."
        ],
        "enjeux": [
            "Les Borgia et les Templiers italiens veulent s'emparer de la Pomme et du Bâton pour ouvrir la Crypte, accéder au savoir des Isu et dominer l'Italie puis l'Europe depuis le trône pontifical. La Confrérie, presque anéantie à Florence, doit au contraire empêcher cette concentration de pouvoir tout en protégeant les pages du Codex, mémoire stratégique héritée d'Altaïr.",
            "Pour Ezio, l'enjeu dépasse la vendetta : il doit transformer un deuil en responsabilité, apprendre la patience et choisir d'épargner Rodrigo plutôt que de devenir l'image de ses ennemis. Sa quête fait de lui le messager involontaire entre les Isu, Altaïr et Desmond, maillon central d'une prophétie qui le dépasse."
        ],
        "antagonistes": "Rodrigo Borgia, Grand Maître templier devenu pape Alexandre VI, ses lieutenants Pazzi, Barbarigo et Orsi, le traître Uberto Alberti et le prédicateur Savonarole, détenteur éphémère de la Pomme.",
        "jeuxLies": [
            "brotherhood",
            "revelations",
            "ac1"
        ]
    },
    {
        "id": "brotherhood",
        "num": "03",
        "categorie": "croisades-renaissance",
        "titre": "Assassin's Creed: Brotherhood (2010)",
        "anneeSortie": "2010",
        "heros": "Ezio Auditore da Firenze",
        "factionEnnemie": "Cesare Borgia & Gardes Borgia",
        "relique": "La Pomme d'Éden",
        "citation": "« La vengeance est un fardeau ; bâtir l'avenir exige une confrérie. »",
        "epoque": "1500–1507 — Rome et Italie Centrale (Monteriggioni, Rome, Viana)",
        "image": "brotherhood",
        "couleurPrincipale": "#e11d48",
        "couleurSecondaire": "#f59e0b",
        "couleurGlow": "rgba(225, 29, 72, 0.24)",
        "contexte": [
            "Au début du XVIe siècle, Rome est sous la domination implacable de la famille Borgia. Sous l'autorité pontificale d'Alexandre VI et l'action militaire de son fils Cesare Borgia, la ville subit la corruption, la répression et la loi des mercenaires et gardes pontificaux.",
            "Pendant que Cesare cherche à imposer son pouvoir par la force et la terreur à travers l'Italie, la Confrérie des Assassins à Rome est affaiblie, dispersée et contrainte à la clandestinité."
        ],
        "histoirePasse": [
            "Aussitôt après sa confrontation au Vatican en 1499, Ezio quitte Rome convaincu que la vengeance n'apporte que de nouvelles chaînes. Mais en janvier 1500, Cesare Borgia assiège la villa des Auditore à Monteriggioni avec une puissante artillerie.",
            "La villa est détruite, Mario Auditore est abattu par Cesare et la Pomme d'Éden est reprise par les Borgia. Gravement blessé, Ezio parvient à s'échapper avec les survivants et gagne Rome afin de frapper l'ennemi au cœur de son pouvoir.",
            "Comprenant que la victoire exige plus qu'une lame isolée, Ezio entreprend de rebâtir la Confrérie au sein même de Rome. Il libère des citoyens opprimés, recrute de nouvelles recrues, les forme et les envoie en mission à travers l'Europe tout en investissant dans la restauration des monuments et des commerces de la ville.",
            "Soutenu par Nicolas Machiavel, Caterina Sforza, Léonard de Vinci et les guildes de voleurs, courtisanes et mercenaires, Ezio ruine systématiquement l'économie et l'influence de Cesare, élimine ses proches lieutenants (dont Juan Borgia et Micheletto Corella) et récupère la Pomme d'Éden.",
            "En 1507, après la chute de Cesare en Espagne lors du siège de Viana, Ezio cache définitivement la Pomme d'Éden dans un temple souterrain situé sous le Colisée de Rome, mettant un terme à l'emprise des Borgia en Italie."
        ],
        "histoirePresent": [
            "Desmond, Lucy, Shaun et Rebecca s'installent dans les ruines de Monteriggioni pour utiliser un sanctuaire souterrain abritant un ancien Animus, puis suivent la piste de la Pomme d'Éden jusqu'à Rome.",
            "Après avoir retrouvé la Pomme d'Éden dans le caveau sous le Colisée, Desmond est soumis à l'influence de l'Isu Junon, qui prend possession de son corps et le force à poignarder Lucy Stillman."
        ],
        "personnagesEtLieux": [
            {
                "nom": "Cesare Borgia",
                "role": "Fils ambitieux et brutal de Rodrigo Borgia, capitaine général des armées pontificales."
            },
            {
                "nom": "Nicolas Machiavel",
                "role": "Penseur politique florentin et allié clé d'Ezio dans la réorganisation de Rome."
            },
            {
                "nom": "Caterina Sforza",
                "role": "Comtesse de Forlì déterminée et alliée précieuse de la cause."
            },
            {
                "nom": "Rome & Monteriggioni",
                "role": "Le fief familial détruit en Toscane et la capitale pontificale reconstruite par la Confrérie."
            }
        ],
        "type": "principal",
        "presentation": [
            "Brotherhood, sorti en 2010, prolonge directement Assassin's Creed II et concentre l'action sur une seule ville immense : Rome, ses ruines antiques, ses quartiers populaires et le Vatican. Nouveauté signature, Ezio recrute, forme et envoie en mission ses propres assassins, qu'il peut appeler à la rescousse d'un geste ; le multijoueur fait aussi son apparition, fondé sur la traque discrète d'autres joueurs dans la foule.",
            "Le ton est celui d'un chef de guerre et d'un bâtisseur : libérer les tours Borgia, rouvrir boutiques et monuments, restaurer l'aqueduc et les guildes. Plus politique et urbain que son prédécesseur, l'épisode montre la Confrérie comme une organisation vivante, tout en gardant l'humour d'Ezio, ses liens avec Léonard, Machiavel et Caterina Sforza, et une Rome dorée mais opprimée. Le tout baigne dans une lumière romaine éclatante."
        ],
        "intrigue": [
            "À peine rentré du Vatican, Ezio voit Monteriggioni assiégée en janvier 1500 par Cesare Borgia, fils de Rodrigo et capitaine des armées pontificales. Mario Auditore est tué sous ses yeux, la villa tombe et la Pomme est reprise. Blessé, Ezio gagne Rome décidé à frapper les Borgia chez eux, mais Machiavel le convainc qu'un assassin seul ne renversera pas un régime : il faut reconstruire la Confrérie dans la capitale même.",
            "Il libère quartier après quartier, recrute des citoyens qu'il entraîne jusqu'au rang d'assassin, s'allie aux voleurs de La Volpe, aux courtisanes de Claudia et aux mercenaires de Bartolomeo, et sabote les machines de guerre conçues par Léonard sous contrainte. Il élimine les soutiens de Cesare, dont le banquier Juan Borgia et l'assassin Micheletto, déjoue les complots de Lucrèce et récupère enfin la Pomme.",
            "Rodrigo, lassé des ambitions de son fils, tente de l'empoisonner ; Cesare tue son père, perd le soutien du nouveau pape et est arrêté. Ezio le traque jusqu'en Espagne et, en 1507, au siège de Viana, le précipite du haut des remparts après un dernier duel. Il cache ensuite la Pomme dans un caveau sous le Colisée, où elle attendra cinq siècles.",
            "Dans le présent, Desmond, Lucy, Shaun et Rebecca s'installent dans les ruines de Monteriggioni, puis suivent la piste romaine jusqu'au caveau. Là, l'Isu Junon prend le contrôle du corps de Desmond et le force à poignarder Lucy, révélant que les Isu poursuivent leurs propres desseins. Desmond sombre dans le coma, hanté par des voix, pendant que ses compagnons le replongent dans l'Animus pour sauver son esprit."
        ],
        "enjeux": [
            "À Rome, les Templiers ne sont plus une société secrète mais le pouvoir en place : armée, finances, Église et gardes Borgia. Reprendre la Pomme ne suffit donc pas ; la Confrérie doit rendre la ville à ses habitants, restaurer son économie et former une relève, faute de quoi un autre Cesare remplacera le premier.",
            "Pour Ezio, devenu Mentor, l'enjeu est de passer du vengeur solitaire au chef qui délègue, protège et construit. Pour Desmond, la Pomme retrouvée devient un piège : Junon démontre que les Fragments d'Éden servent aussi les plans des Isu, et que Lucy, infiltrée de longue date pour les Templiers selon ce qui se révélera ensuite, devait mourir pour que ce plan avance."
        ],
        "antagonistes": "Cesare Borgia, chef militaire brutal et ambitieux, son père Rodrigo Borgia, sa sœur Lucrèce, le banquier Juan Borgia et l'assassin Micheletto Corella, avec Junon comme menace dans le présent.",
        "jeuxLies": [
            "ac2",
            "revelations",
            "ac3"
        ]
    },
    {
        "id": "revelations",
        "num": "04",
        "categorie": "croisades-renaissance",
        "titre": "Assassin's Creed: Revelations (2011)",
        "anneeSortie": "2011",
        "heros": "Ezio Auditore da Firenze & Altaïr Ibn-La'Ahad",
        "factionEnnemie": "Templiers Byzantins & Loyalistes d'Ahmed",
        "relique": "Les Clés de Masyaf & La Pomme d'Éden",
        "citation": "« Je n'ai été qu'un messager à travers le temps. »",
        "epoque": "1511–1512 — Constantinople et Masyaf (Empire Ottoman et Syrie)",
        "image": "revelations",
        "couleurPrincipale": "#f97316",
        "couleurSecondaire": "#fbbf24",
        "couleurGlow": "rgba(249, 115, 22, 0.24)",
        "contexte": [
            "En 1511, l'Empire ottoman brille à Constantinople, carrefour des routes commerciales et culturelles, mais une crise de succession oppose le prince Ahmed à son frère Sélim tandis que les Templiers byzantins cherchent à reprendre pied dans la région.",
            "De son côté, Ezio Auditore a dépassé la cinquantaine : il est le Mentor respecté de la Confrérie italienne, mais cherche encore à comprendre le sens profond de son rôle dans la prophétie destinée à Desmond."
        ],
        "histoirePasse": [
            "En quête de réponses sur l'histoire des Assassins et le message laissé par les Isu, Ezio se rend à Masyaf, l'ancienne forteresse d'Altaïr. Il découvre que le lieu est contrôlé par des Templiers byzantins qui convoitent cinq clés dissimulées à Constantinople pour ouvrir la bibliothèque secrète d'Altaïr.",
            "Ezio rejoint Constantinople, où il fait la connaissance de la libraire vénitienne Sofia Sartor — dont il s'éprend — et s'allie aux Assassins ottomans dirigés par Yusuf Tazim pour faire face aux intrigues du prince Ahmed, de son frère Sélim et des Templiers byzantins menés par Manuel Paléologue.",
            "En retrouvant les clés cachées dans la ville et en explorant les souvenirs d'Altaïr, Ezio revit en parallèle les derniers chapitres de la vie du grand Mentor syrien : son retour à Masyaf, les tensions et l'affrontement face à Abbas, la perte de son fils Darim et la décision d'Altaïr de se retirer dans sa bibliothèque avec une Pomme d'Éden.",
            "Après la mort tragique de Yusuf tué par les Templiers et la défaite d'Ahmed, Ezio et Sofia parviennent enfin à ouvrir la bibliothèque d'Altaïr à Masyaf. À l'intérieur, ils ne trouvent ni arme ni trésor matériel, mais la dépouille d'Altaïr et un artefact Isu.",
            "Face au squelette d'Altaïr, Ezio comprend qu'il n'a été qu'un maillon et un messager vers le futur ; il s'adresse directement à Desmond à travers le temps avant de déposer sa lame secrète et de commencer une vie paisible avec Sofia."
        ],
        "histoirePresent": [
            "Plongé dans le coma après le choc du Colisée et la mort de Lucy, l'esprit de Desmond est enfermé dans le noyau de l'Animus (la Chambre Noire).",
            "Il y rencontre le Sujet 16 (Clay Kaczmarek), un ancien cobaye d'Abstergo qui l'aide à démêler ses propres souvenirs de ceux d'Altaïr et d'Ezio afin de retrouver son intégrité mentale et sortir du coma."
        ],
        "personnagesEtLieux": [
            {
                "nom": "Sofia Sartor",
                "role": "Libraire cultivée à Constantinople qui aide Ezio dans sa quête des clés et devient son épouse."
            },
            {
                "nom": "Yusuf Tazim",
                "role": "Chef charismatique et chaleureux des Assassins de Constantinople."
            },
            {
                "nom": "Sujet 16 (Clay Kaczmarek)",
                "role": "Ancien sujet de l'Animus dont la conscience numérique guide Desmond dans le coma."
            },
            {
                "nom": "Constantinople & Masyaf",
                "role": "La capitale impériale ottomane et la forteresse historique d'Altaïr."
            }
        ],
        "type": "principal",
        "presentation": [
            "Revelations, sorti en 2011, clôt la trilogie d'Ezio et le cycle de Desmond commencé avec Altaïr. Constantinople, capitale ottomane de 1511, offre dômes, bazars, tours de Galata et ruelles en pente, traversés grâce à la lame crochet qui accélère escalade et tyroliennes. Bombes artisanales, défense de repaires et souvenirs jouables d'Altaïr complètent une formule plus dense, presque testamentaire. Le voyage y prend des allures de pèlerinage personnel et de bilan d'une vie entière.",
            "C'est l'épisode le plus mélancolique de la saga : Ezio a plus de cinquante ans, cherche des réponses plutôt que des cibles, et tombe amoureux de Sofia Sartor. Le jeu croise trois destins — Altaïr vieillissant, Ezio en quête de sens, Desmond enfermé dans l'Animus — et assume un rythme de transmission, où chaque clé retrouvée ouvre un chapitre de la vie du fondateur de Masyaf."
        ],
        "intrigue": [
            "Ezio se rend à Masyaf pour comprendre le message de Minerve et découvre la forteresse occupée par des Templiers byzantins. Ceux-ci cherchent cinq clés, cachées à Constantinople, qui ouvrent la bibliothèque secrète d'Altaïr, censée renfermer un savoir capable de décider du sort des deux ordres. Blessé et capturé, Ezio s'échappe et gagne la capitale ottomane.",
            "Accueilli par Yusuf Tazim, chef des Assassins ottomans, il s'allie aussi au prince Suleiman, futur Soliman le Magnifique, dans une crise de succession entre Ahmed et Sélim. Avec l'aide de la libraire Sofia Sartor, il retrouve les clés dans des citernes et des repaires byzantins, affronte Manuel Paléologue et découvre qu'Ahmed lui-même pactise avec les Templiers. Yusuf est tué en défendant Sofia, enlevée par Ahmed, qu'Ezio finit par éliminer avec l'appui de Sélim.",
            "Chaque clé lui fait revivre un moment d'Altaïr : la perte de Maria, l'usurpation d'Abbas, l'exil, la mort de son fils, puis le retour à Masyaf et la décision de s'enfermer dans sa bibliothèque avec une Pomme pour protéger son savoir. Altaïr y consigne ses réflexions et meurt seul, gardien d'un secret destiné à un descendant lointain.",
            "Ezio et Sofia ouvrent enfin la bibliothèque : aucun trésor, seulement le squelette d'Altaïr tenant un artefact Isu qui projette un message de Jupiter sur le Grand Temple et la catastrophe à venir. Ezio, comprenant qu'il n'était qu'un messager, s'adresse directement à Desmond, dépose sa lame et choisit une vie avec Sofia. Dans l'Animus, Desmond, aidé par la conscience du Sujet 16 qui se sacrifie pour lui, réconcilie ses mémoires et se réveille en sachant où aller : le Grand Temple, aux États-Unis."
        ],
        "enjeux": [
            "Les clés de Masyaf concentrent l'enjeu : les Templiers byzantins et Ahmed veulent le savoir d'Altaïr pour restaurer leur puissance, tandis que la Confrérie doit empêcher que cette mémoire tombe entre de mauvaises mains. Or la bibliothèque ne contient pas une arme, mais une transmission : la preuve que le combat des Assassins se joue sur la durée, d'une génération à l'autre.",
            "Pour Ezio, il s'agit de clore une vie de violence et d'accepter de n'être qu'un relais vers Desmond ; pour Desmond, de recoller une identité éclatée entre trois ancêtres avant l'échéance de 2012. Le sacrifice du Sujet 16 et le message de Jupiter transforment la quête personnelle en compte à rebours mondial."
        ],
        "antagonistes": "Le prince Ahmed, allié secret des Templiers, Manuel Paléologue, chef des Templiers byzantins, et, dans les souvenirs d'Altaïr, Abbas Sofian, usurpateur de Masyaf.",
        "jeuxLies": [
            "ac1",
            "brotherhood",
            "ac3"
        ]
    },
    {
        "id": "ac3",
        "num": "05",
        "categorie": "ameriques-europe",
        "titre": "Assassin's Creed III (2012)",
        "anneeSortie": "2012",
        "heros": "Ratonhnhaké:ton (Connor) & Haytham Kenway",
        "factionEnnemie": "Templiers Coloniaux & Armée Britannique",
        "relique": "Le Grand Temple Isu & La Clé",
        "citation": "« Personne ne doit être esclave de la volonté d'un autre. »",
        "epoque": "1754–1783 — Guerre d'Indépendance Américaine (Boston, New York, La Frontière)",
        "image": "ac3",
        "couleurPrincipale": "#3b82f6",
        "couleurSecondaire": "#93c5fd",
        "couleurGlow": "rgba(59, 130, 246, 0.24)",
        "contexte": [
            "Au milieu du XVIIIe siècle, les treize colonies britanniques d'Amérique du Nord entrent en friction croissante avec la couronne d'Angleterre, menant à la guerre d'Indépendance américaine (1775–1783).",
            "Dans l'ombre de ce conflit, Templiers et Assassins se disputent l'influence politique et le contrôle des territoires, tandis que les peuples autochtones — comme les Mohawks — voient leur mode de vie et leurs terres menacés par les tensions coloniales."
        ],
        "histoirePasse": [
            "Le récit débute en 1754 avec Haytham Kenway, un noble britannique brillant et méthodique qui arrive en Amérique pour implanter l'Ordre des Templiers colonial. Il s'allie à des chefs autochtones, s'unit à la Mohawk Kaniehtí:io et a un fils avec elle, Ratonhnhaké:ton, sans que la mère et l'enfant ne connaissent la véritable nature de l'Ordre de Haytham.",
            "Quelques années plus tard, le village de Ratonhnhaké:ton est attaqué et incendié sur ordre de Charles Lee, bras droit de Haytham. Guidé par une vision liée aux Isu, le jeune homme quitte sa communauté et se rend dans les colonies pour solliciter l'aide d'Achilles Davenport, un ancien Mentor Assassin retiré dans son domaine.",
            "Après avoir fait ses preuves, Ratonhnhaké:ton — qui prend le nom de 'Connor' — est formé par Achilles pour rebâtir la Confrérie coloniale. Persuadé que les révolutionnaires américains (comme George Washington) incarnent l'idéal de liberté, Connor s'engage activement aux côtés des Patriotes contre l'armée britannique.",
            "Au fil des années de guerre — de la bataille de Bunker Hill à la bataille de la Chesapeake —, Connor comprend que la réalité politique est bien plus complexe : les Templiers, y compris son père Haytham, agissent au nom d'une vision de l'ordre, tandis que les dirigeants américains ne garantissent pas l'indépendance ni la protection des terres des peuples autochtones.",
            "Connor doit affronter et éliminer les membres des Templiers coloniaux, dont son propre père Haytham, avant de traquer Charles Lee jusqu'à la fin de la guerre en 1783, dans une conclusion amère où la liberté conquise laisse encore des promesses non tenues."
        ],
        "histoirePresent": [
            "En décembre 2012, Desmond, son père William Miles, Shaun et Rebecca atteignent le Grand Temple Isu dans l'État de New York pour tenter d'éviter une nouvelle éruption solaire cataclysmique.",
            "Face au dilemme posé par Junon et Minerve, Desmond choisit de toucher le piédestal et sacrifie sa vie pour sauver la planète, libérant involontairement Junon dans le monde moderne."
        ],
        "personnagesEtLieux": [
            {
                "nom": "Ratonhnhaké:ton (Connor)",
                "role": "Guerrier mohawk devenu Assassin, attaché à la justice et à la protection de son peuple."
            },
            {
                "nom": "Haytham Kenway",
                "role": "Père de Connor et Grand Maître des Templiers en Amérique, complexe et redoutable."
            },
            {
                "nom": "Achilles Davenport",
                "role": "Mentor âgé et éprouvé qui forme Connor et l'initie aux secrets de la Confrérie."
            },
            {
                "nom": "Charles Lee",
                "role": "Officier et Templier lié à l'incendie du village de Connor, cible finale de sa traque."
            },
            {
                "nom": "Boston, New York & La Frontière",
                "role": "Les villes coloniales, champs de bataille et forêts sauvages où se joue l'Indépendance."
            }
        ],
        "type": "principal",
        "presentation": [
            "Assassin's Creed III, sorti en 2012, change d'échelle et de continent : Boston et New York coloniales, mais surtout la Frontière, immense forêt où l'on grimpe aux arbres, chasse, navigue et commande son propre navire, l'Aquila. Nouveau moteur, combat plus brutal au tomahawk et à l'arc, saisons, neige et batailles rangées de la guerre d'Indépendance donnent à l'épisode une ampleur inédite.",
            "Son audace narrative est de faire jouer longuement Haytham Kenway, élégant et redoutable, avant de révéler son appartenance templière, puis de suivre son fils métis Ratonhnhaké:ton, dit Connor. Le ton est plus grave et politique : la liberté promise par les Patriotes se heurte au sort des peuples autochtones et des esclaves, et le héros découvre que les deux camps de la guerre cachent des Templiers."
        ],
        "intrigue": [
            "En 1754, Haytham Kenway arrive en Amérique pour y fonder l'Ordre templier colonial, recrute ses lieutenants, s'unit à la Mohawk Kaniehtí:io et cherche le Grand Temple des Isu. Des années plus tard, le village de leur fils Ratonhnhaké:ton est incendié et sa mère meurt ; l'enfant accuse Charles Lee, bras droit de Haytham. Guidé par une vision de Junon, il quitte sa communauté et convainc Achilles Davenport, Mentor déchu et amer, de le former.",
            "Devenu Connor, il rebâtit le domaine Davenport, recrute des artisans et des assassins, et s'engage aux côtés des Patriotes : Boston Tea Party, Lexington, Bunker Hill, batailles navales. Il élimine un à un les Templiers coloniaux, mais découvre que George Washington a ordonné l'attaque de son village et que les terres mohawks seront vendues malgré ses sacrifices. Une alliance temporaire avec Haytham, son père, tourne à l'affrontement idéologique, puis mortel.",
            "Après Yorktown, Connor tue Haytham à Fort George, puis traque Charles Lee, dernier Templier, jusqu'à une taverne où il l'achève en 1783. Il enterre l'amulette-clé du Grand Temple là où, des siècles plus tard, Desmond la retrouvera, et assiste, désabusé, à une indépendance américaine qui ne tient pas ses promesses envers son peuple, contraint à l'exil.",
            "Dans le présent, en décembre 2012, Desmond, William, Shaun et Rebecca ouvrent le Grand Temple grâce à l'amulette et aux piles d'énergie récupérées, dont une arrachée à Abstergo après l'assassinat de Vidic. Minerve le prévient : activer le bouclier de Junon sauvera la Terre de l'éruption solaire mais libérera Junon. Desmond choisit malgré tout de toucher le piédestal, meurt en sauvant l'humanité et relâche l'Isu dans le monde moderne."
        ],
        "enjeux": [
            "Les Templiers coloniaux veulent façonner la jeune nation américaine selon leur vision d'ordre, en contrôlant ses dirigeants et en accédant au Grand Temple ; la Confrérie, réduite à Achilles puis Connor, tente de préserver un espace de liberté sans se faire l'instrument des Patriotes. L'amulette et le Temple relient directement ce conflit du XVIIIe siècle à la survie de l'humanité en 2012.",
            "Pour Connor, l'enjeu est intime autant que politique : venger sa mère, protéger son peuple et croire en une liberté qui finit par l'exclure. Pour Desmond, le sacrifice final clôt son arc commencé prisonnier d'Abstergo : il devient, comme Altaïr et Ezio avant lui, un maillon qui paie de sa vie la transmission du combat."
        ],
        "antagonistes": "Haytham Kenway, Grand Maître templier et père de Connor, Charles Lee, son bras droit responsable du drame du village, les autres Templiers coloniaux, et Junon dans le présent.",
        "jeuxLies": [
            "black-flag",
            "rogue",
            "revelations"
        ]
    },
    {
        "id": "liberation",
        "num": "S1",
        "categorie": "ameriques-europe",
        "titre": "Assassin's Creed III: Liberation (2012)",
        "anneeSortie": "2012",
        "heros": "Aveline de Grandpré",
        "factionEnnemie": "Ordre des Templiers (Louisiane)",
        "relique": "Le disque de prophétie maya",
        "citation": "« Je suis Aveline de Grandpré. Je suis un Assassin. »",
        "epoque": "1765–1777 — Fin de la Louisiane française et passage à l'Espagne (Nouvelle-Orléans, bayou, Chichén Itzá)",
        "image": "liberation",
        "couleurPrincipale": "#2f7d4f",
        "couleurSecondaire": "#d9b45b",
        "couleurGlow": "rgba(47, 125, 79, 0.24)",
        "contexte": [
            "En 1765, la Louisiane change de mains sans que ses habitants aient leur mot à dire : cédée par la France à l'Espagne après la guerre de Sept Ans, la colonie attend l'arrivée de son nouveau gouverneur pendant que les marchands de la Nouvelle-Orléans s'inquiètent pour leurs privilèges. Dans cette ville portuaire où se croisent Français, Espagnols, colons, esclaves africains et peuples amérindiens, la traite et le travail forcé structurent toute l'économie, et la liberté des uns repose ouvertement sur l'asservissement des autres.",
            "C'est dans ce monde de hiérarchies rigides qu'évolue Aveline de Grandpré, fille d'un riche marchand français et d'une ancienne esclave affranchie. Sa double origine lui ouvre les salons de la bonne société tout en la rendant suspecte à ses yeux, et c'est précisément cette position entre deux mondes que la Confrérie des Assassins va exploiter. Car derrière les trafics du port, l'Ordre des Templiers tisse en Louisiane un réseau dont l'esclavage n'est qu'un des instruments."
        ],
        "histoirePasse": [
            "Enfant, Aveline perd sa mère Jeanne, disparue un jour de marché à la Nouvelle-Orléans sans laisser de trace. Devenue adulte, elle a été formée en secret par Agaté, un Assassin fugitif réfugié dans le bayou, qui lui a enseigné l'art de tuer sans être vue. Sous ses ordres, elle traque un mystérieux « Company Man », un agent templier qui fait disparaître des esclaves en leur promettant la liberté, pour mieux les livrer à un destin inconnu. Aveline remonte la piste de ces enlèvements à travers la ville, les plantations et les marais.",
            "Son enquête la mène d'abord contre les relais du trafic : contrebandiers, officiers corrompus et intermédiaires qui vendent des hommes comme du bétail. Elle découvre que les esclaves disparus ne sont pas simplement revendus, mais expédiés loin de la Louisiane, vers des chantiers de fouilles où les Templiers cherchent quelque chose d'ancien. Pendant ce temps, son père Philippe, affaibli, voit sa maison de commerce menacée par la transition politique, et sa belle-mère Madeleine de L'Isle semble œuvrer pour protéger la famille et ses intérêts.",
            "La piste conduit Aveline jusqu'à Chichén Itzá, au Mexique, où des esclaves creusent les ruines mayas sous la surveillance des Templiers. Là, coup de théâtre : elle retrouve sa mère Jeanne, vivante, réduite en esclavage depuis des années sur le chantier. Jeanne lui révèle que les Templiers cherchent un disque de prophétie, un artefact lié à la civilisation des Isu, capable selon la légende de révéler des événements à venir. Aveline libère les prisonniers, affronte les gardes du site et s'empare d'une partie du disque avant de s'échapper.",
            "De retour en Louisiane, les certitudes d'Aveline s'effondrent. Agaté, rongé par la paranoïa, l'accuse de trahison et tente de la tuer ; blessé et persuadé d'avoir été trahi par sa propre élève, le Mentor se suicide plutôt que de vivre avec ce qu'il croit être son échec. Aveline comprend alors que la manipulation venait de plus haut : le « Company Man » n'était qu'un rouage, et la véritable cheffe des Templiers de Louisiane n'est autre que Madeleine de L'Isle, sa propre belle-mère, qui l'a élevée, protégée — et surveillée depuis l'enfance.",
            "Madeleine lui propose de rejoindre l'Ordre, au nom d'un monde ordonné où chacun resterait à sa place. Aveline refuse et tue la femme qui l'a élevée, mettant fin au réseau templier local et au trafic d'esclaves qu'il alimentait. Mais elle ne retourne pas vers une Confrérie dont le Mentor est mort en la maudissant : libérée à la fois des Templiers et de l'obéissance aveugle aux Assassins, Aveline choisit sa propre voie, celle d'une femme qui se battra pour la liberté des siens selon ses propres règles."
        ],
        "histoirePresent": [
            "Dans le présent, les souvenirs d'Aveline ne sont pas explorés par un héros moderne, mais vendus comme un produit de divertissement : Abstergo Entertainment, la filiale grand public d'Abstergo Industries, a transformé sa vie en expérience Animus commercialisée auprès du public. La version officielle est soigneusement édulcorée pour présenter les Templiers sous un jour favorable et gommer ce qui dérange. Mais un pirate informatique connu sous le nom d'Erudito s'introduit dans le programme et déverrouille, une à une, les séquences censurées, permettant de découvrir la vérité cachée derrière le récit d'Abstergo."
        ],
        "personnagesEtLieux": [
            {
                "nom": "Aveline de Grandpré",
                "role": "Héroïne, Assassin métisse de la Nouvelle-Orléans, fille d'un marchand français et d'une ancienne esclave"
            },
            {
                "nom": "Agaté",
                "role": "Mentor des Assassins de Louisiane, réfugié dans le bayou, maître d'Aveline rongé par la paranoïa"
            },
            {
                "nom": "Madeleine de L'Isle",
                "role": "Belle-mère d'Aveline et, en secret, cheffe des Templiers de Louisiane"
            },
            {
                "nom": "Jeanne",
                "role": "Mère d'Aveline, ancienne esclave disparue, retrouvée vivante sur les fouilles de Chichén Itzá"
            },
            {
                "nom": "La Nouvelle-Orléans et le bayou",
                "role": "Théâtre principal : ville portuaire, plantations et marais de Louisiane, entre monde colonial et refuges des fugitifs"
            }
        ],
        "presentation": [
            "Sorti en 2012 sur PlayStation Vita avant d'être porté sur consoles et PC en version HD, Assassin's Creed III: Liberation est le premier épisode de la saga à placer une femme au centre de son récit. Développé en parallèle d'Assassin's Creed III, dont il partage l'époque et le moteur, il déplace l'action de la guerre d'Indépendance américaine vers une Louisiane coloniale rarement montrée dans le jeu vidéo : une Nouvelle-Orléans de marchands et d'esclaves, un bayou hostile peuplé d'alligators que l'on traverse en canoë, et des ruines mayas au Mexique.",
            "Sa signature reste le système des trois personas : Aveline peut adopter l'apparence de la Dame, élégante et inoffensive dans les salons mais incapable de grimper ; celle de l'Esclave, qui passe inaperçue parmi les travailleurs mais attire l'attention des gardes dès qu'elle court ; et celle de l'Assassin, armée et redoutable, mais immédiatement suspecte. Changer de persona dans des vestiaires ou des recoins discrets devient le cœur de l'infiltration, une manière ludique de raconter comment une femme de son époque devait littéralement changer de peau pour exister dans chaque monde."
        ],
        "intrigue": [
            "Tout commence par une disparition : celle de Jeanne, la mère d'Aveline, évanouie dans la foule d'un marché de la Nouvelle-Orléans alors que sa fille n'est qu'une enfant. Des années plus tard, Aveline, devenue Assassin sous la tutelle d'Agaté, enquête sur des esclaves qui disparaissent à leur tour, attirés par les promesses d'un « Company Man » qui prétend les libérer. Chaque piste qu'elle remonte — un navire, un entrepôt, un officier espagnol, un contrebandier — révèle un maillon d'un réseau templier qui fait main basse sur des vies humaines pour alimenter un chantier secret.",
            "Le voyage à Chichén Itzá fait basculer le récit : les esclaves disparus creusent les ruines mayas à la recherche d'un disque de prophétie, et parmi eux se trouve Jeanne, vivante après toutes ces années. Aveline la libère, récupère une partie de l'artefact et échappe aux Templiers, mais cette victoire a un prix. À son retour, Agaté, persuadé qu'elle l'a trahi au profit de l'ennemi, l'attaque puis se donne la mort, laissant Aveline sans Mentor, sans Confrérie et sans certitudes sur ceux qui l'ont formée.",
            "La révélation finale reconfigure tout ce qui précède : Madeleine de L'Isle, la belle-mère aimante qui a élevé Aveline après la disparition de Jeanne, est la Grande Maîtresse des Templiers de Louisiane. C'est elle qui tirait les ficelles du trafic, elle qui a fait enlever Jeanne, et elle qui a laissé Aveline grandir sous son toit en espérant un jour la convertir à l'Ordre. Leur affrontement final n'est donc pas seulement un duel d'Assassin contre Templière, mais le règlement de comptes d'une fille avec la femme qui a détruit sa famille pour mieux la façonner.",
            "Aveline tue Madeleine et refuse l'héritage des deux camps : ni l'ordre templier qui assignait chacun à sa naissance, ni l'obéissance à un Mentor qui a préféré mourir plutôt que de lui faire confiance. Le disque de prophétie, dont les fragments réunis laissent entrevoir des visions du passé et de l'avenir, reste un mystère que la saga ne résoudra que par bribes. Liberation se referme ainsi sur une héroïne enfin libre — de son passé, de sa famille et de la Confrérie elle-même —, ce qui donne au titre du jeu tout son sens."
        ],
        "enjeux": [
            "Pour les Templiers de Louisiane, l'enjeu dépasse le trafic d'esclaves : les fouilles de Chichén Itzá visent un disque de prophétie lié aux Isu, une relique capable, selon les textes mayas, de montrer des événements passés ou futurs. Un tel artefact entre les mains de l'Ordre serait une arme stratégique immense, permettant d'anticiper les mouvements des Assassins et des puissances coloniales. La main-d'œuvre esclave n'est, dans ce plan, qu'un moyen jetable de creuser plus vite et plus loin, à l'abri des regards.",
            "Pour Aveline et la Confrérie, l'enjeu est d'abord humain : briser un réseau qui transforme des promesses de liberté en piège mortel, dans une colonie où l'esclavage est la norme et où les Assassins n'ont presque aucun relais. Mais le jeu pose aussi une question plus intime, qui traverse toute la saga : que vaut le Credo quand le Mentor devient un tyran paranoïaque, et que vaut la liberté défendue par les Assassins si elle exige une obéissance aveugle ? La réponse d'Aveline — choisir sa propre voie — est l'une des plus radicales de la série."
        ],
        "antagonistes": "Madeleine de L'Isle, Grande Maîtresse des Templiers de Louisiane et belle-mère d'Aveline ; le « Company Man » et ses relais, qui font disparaître les esclaves ; et, d'une certaine manière, Agaté lui-même, Mentor devenu paranoïaque.",
        "jeuxLies": [
            "ac3",
            "rogue",
            "freedom-cry"
        ],
        "type": "spin-off"
    },
    {
        "id": "black-flag",
        "num": "06",
        "categorie": "ameriques-europe",
        "titre": "Assassin's Creed IV: Black Flag (2013)",
        "anneeSortie": "2013",
        "heros": "Edward Kenway",
        "factionEnnemie": "Templiers des Caraïbes & Empire Britannique",
        "relique": "L'Observatoire Isu",
        "citation": "« Pour quoi je me bats ? Pour l'or, pour la liberté... ou pour un monde qui a du sens. »",
        "epoque": "1715–1722 — Âge d'Or de la Piraterie (Caraïbes, Nassau, La Havane, Kingston)",
        "image": "black-flag",
        "couleurPrincipale": "#14b8a6",
        "couleurSecondaire": "#fbbf24",
        "couleurGlow": "rgba(20, 184, 166, 0.24)",
        "contexte": [
            "Au début du XVIIIe siècle, les mers des Caraïbes sont traversées par les galions espagnols, les flottes coloniales et les corsaires. Autour de Nassau, des pirates tentent d'établir une république libre, loin des lois des empires européens.",
            "Dans ce contexte d'aventures maritimes et de commerce d'or, l'Ordre des Templiers cherche à localiser un site Isu légendaire, l'Observatoire, capable de surveiller n'importe quel individu sur Terre à partir d'un échantillon de sang."
        ],
        "histoirePasse": [
            "Edward Kenway est un jeune Gallois fougueux, marin et corsaire désargenté qui rêve de faire fortune rapidement pour offrir une vie meilleure à sa femme Caroline, restée en Angleterre. Devenu pirate à bord du Jackdaw, il écume les Caraïbes aux côtés de figures comme Edward Thatch (Barbe Noire), Benjamin Hornigold, Charles Vane et Mary Read.",
            "Lors d'une escarmouche près du cap Bonavista, Edward tue un Assassin nommé Duncan Walpole qui s'apprêtait à livrer des secrets aux Templiers à La Havane. Usurpant l'identité de Walpole, Edward rencontre le gouverneur Templier Laureano de Torres y Ayala et découvre l'existence de l'Observatoire.",
            "Pris dans l'engrenage entre Assassins et Templiers, Edward cherche d'abord à monnayer l'Observatoire au plus offrant, trahissant tour à tour les deux camps par ambition et soif de richesse. Mais cette voie a un prix élevé : ses amis pirates meurent les uns après les autres — Barbe Noire tombe face à la Royal Navy, Mary Read s'éteint en prison et Nassau retombe sous le contrôle britannique.",
            "Capturé, trahi par le Sage Bartholomew Roberts et confronté à la mort de sa femme survenue des années plus tôt, Edward comprend enfin la vanité de sa quête d'or et le sens profond du Credo.",
            "Il rejoint officiellement la Confrérie des Assassins, aide à protéger l'Observatoire de Torres y Ayala et rentre en Angleterre avec sa jeune fille Jennifer, posant les fondations de la lignée qui mènera à Connor."
        ],
        "histoirePresent": [
            "Après la mort de Desmond, un employé d'Abstergo Entertainment explore les mémoires génétiques d'Edward Kenway pour nourrir les projets de divertissement de la multinationale.",
            "Tout en avançant dans ces souvenirs, l'analyste est contacté par les Assassins modernes qui cherchent à percer les secrets de l'Observatoire et des Sages."
        ],
        "personnagesEtLieux": [
            {
                "nom": "Edward Kenway",
                "role": "Pirate gallois devenu Assassin lucide et père de Haytham Kenway."
            },
            {
                "nom": "Barbe Noire (Edward Thatch)",
                "role": "Pirate redoutable et compagnon de route d'Edward dans les Caraïbes."
            },
            {
                "nom": "Mary Read & Bartholomew Roberts",
                "role": "Figures majeures de la piraterie caribéenne liées aux secrets de l'Observatoire."
            },
            {
                "nom": "Nassau, La Havane, Kingston & L'Observatoire",
                "role": "Les ports, îles et installations Isu au cœur de l'âge d'or de la piraterie."
            }
        ],
        "type": "principal",
        "presentation": [
            "Quatrième épisode numéroté de la saga, Black Flag déplace le centre de gravité d'Assassin's Creed des toits des cités vers le pont d'un brick. Edward Kenway n'est au départ ni un initié ni un idéaliste, mais un corsaire gallois devenu pirate, et le jeu assume ce décalage : abordages, canonnades, chasses à la baleine, plongées sur épaves et exploration d'îles composent une boucle maritime qui reste la signature de l'opus. La carte des Caraïbes, ouverte et ensoleillée, tranche avec la gravité des épisodes précédents.",
            "Son ton est celui d'une aventure picaresque qui s'assombrit peu à peu. Derrière les tavernes, les chants de marins et la liberté affichée de Nassau se dessine le déclin d'un âge d'or : les empires reprennent la mer, les compagnons tombent et l'or ne suffit plus. Dans la chronologie de la saga, Black Flag fait aussi le pont entre les Kenway, puisqu'Edward est le père de Haytham et le grand-père de Connor, héros d'Assassin's Creed III."
        ],
        "intrigue": [
            "Edward a quitté le pays de Galles et sa femme Caroline avec une promesse simple : revenir riche. Corsaire puis pirate, il saisit une occasion en or lorsqu'il tue Duncan Walpole, un Assassin passé aux Templiers, et prend sa place à La Havane. Devant le gouverneur Laureano de Torres, il apprend l'existence de l'Observatoire, installation Isu capable d'épier quiconque dont on possède une goutte de sang. Edward y voit d'abord une marchandise à vendre au plus offrant.",
            "À Nassau, il fréquente Barbe Noire, Benjamin Hornigold, Charles Vane et Mary Read, qui rêve d'une république pirate affranchie des couronnes. Mais les désaccords, les blocus britanniques et l'offre d'amnistie du gouverneur Woodes Rogers fissurent ce rêve. Hornigold rallie les Templiers, Vane sombre dans la folie, Barbe Noire meurt au combat contre la Royal Navy et Mary Read, arrêtée, s'éteint en prison après avoir révélé son identité et confié son enfant. Chaque perte rapproche Edward d'une vérité qu'il fuyait.",
            "Le Sage Bartholomew Roberts, réincarnation d'Aita capable de guider vers l'Observatoire, manipule Edward, le trahit et le fait emprisonner. C'est en cellule, puis en apprenant que Caroline est morte des années plus tôt sans qu'il le sache, qu'Edward mesure le prix de son ambition. Libéré, il cesse de jouer les deux camps, rejoint les Assassins d'Ah Tabai et traque Roberts avant de l'éliminer, récupérant l'artefact crânien nécessaire au fonctionnement de l'Observatoire.",
            "Edward précède ensuite Torres jusqu'au site, situé dans la péninsule du Yucatán, et tue le Grand Maître templier avant qu'il ne s'empare du dispositif. Il confie la protection de l'Observatoire aux Assassins, renonce à la piraterie et rentre en Angleterre avec sa fille Jennifer, née de Caroline. Des années plus tard naîtra Haytham, fils de sa seconde épouse Tessa, ouvrant la lignée tragique que racontera Assassin's Creed III."
        ],
        "enjeux": [
            "L'Observatoire est l'arme de surveillance absolue dont rêvent les Templiers : savoir où se trouve et ce que voit n'importe quel individu, sans limite de distance. Entre leurs mains, il rendrait toute résistance impossible et transformerait leur projet d'ordre en contrôle total. Les Assassins, eux, veulent le soustraire à tous, y compris à eux-mêmes, fidèles à l'idée qu'aucun pouvoir de ce type ne doit décider du sort des hommes libres.",
            "Pour Edward, l'enjeu est plus intime : choisir entre la fortune immédiate et une cause qui le dépasse. Son parcours inverse celui des héros classiques de la saga, car il commence hors du Credo et ne l'embrasse qu'après avoir tout perdu. La Confrérie gagne ainsi un allié précieux dans les Caraïbes, mais l'histoire retiendra surtout qu'un pirate égoïste a fini par comprendre que la liberté sans responsabilité n'est qu'une autre forme de chaîne."
        ],
        "antagonistes": "Laureano de Torres, Grand Maître templier des Caraïbes en quête de l'Observatoire, Bartholomew Roberts, Sage manipulateur qui trahit Edward, et Woodes Rogers, gouverneur de Nassau chargé de briser la république pirate.",
        "jeuxLies": [
            "ac3",
            "rogue",
            "freedom-cry"
        ]
    },
    {
        "id": "freedom-cry",
        "num": "S2",
        "categorie": "ameriques-europe",
        "titre": "Assassin's Creed IV: Black Flag — Freedom Cry (2013)",
        "anneeSortie": "2013",
        "heros": "Adéwalé",
        "factionEnnemie": "Ordre des Templiers (Saint-Domingue) et esclavagistes",
        "relique": "Aucun Fragment d'Éden — la liberté des esclaves de Saint-Domingue",
        "citation": "« Je me battrai pour ceux qui ne peuvent pas se battre. »",
        "epoque": "1735 — Saint-Domingue, colonie sucrière française (Port-au-Prince, plantations, côtes des Caraïbes)",
        "image": "freedom-cry",
        "couleurPrincipale": "#0f766e",
        "couleurSecondaire": "#dc2626",
        "couleurGlow": "rgba(15, 118, 110, 0.24)",
        "contexte": [
            "En 1735, Saint-Domingue est la colonie la plus riche des Caraïbes et l'une des plus cruelles : ses plantations de sucre et de café, exploitées par des centaines de milliers d'esclaves africains, font la fortune des colons français et de la métropole. Port-au-Prince déborde de navires négriers, de marchands et de soldats, pendant que dans les mornes et les forêts de l'intérieur, les Marrons — esclaves fugitifs organisés en communautés libres — résistent aux expéditions punitives et préparent, sans le savoir encore, la future révolution haïtienne.",
            "Adéwalé connaît ce monde de l'intérieur : né en Afrique, déporté enfant vers les Caraïbes, il s'est libéré, est devenu pirate aux côtés d'Edward Kenway, puis a rejoint la Confrérie des Assassins. Quinze ans après les événements de Black Flag, il n'est plus le second d'un capitaine en quête de fortune, mais un Assassin expérimenté qui traque les Templiers à travers les mers. C'est un naufrage, et non une mission de la Confrérie, qui va le ramener au cœur de l'enfer esclavagiste qu'il avait fui."
        ],
        "histoirePasse": [
            "Chargé d'une mission pour les Assassins, Adéwalé fait naufrage sur les côtes de Saint-Domingue et se réveille parmi les débris de son navire, sans équipage ni ressources. Recueilli par des Marrons, il découvre l'ampleur de la répression qui s'abat sur l'île : le gouverneur Pierre de Fayet, Templier, entend briser toute résistance servile, et son contremaître Augustin Dieufort traque les fugitifs avec une brutalité exemplaire, destinée à terroriser ceux qui songeraient à fuir les plantations.",
            "Adéwalé rencontre Bastienne Josèphe, tenancière d'une maison close de Port-au-Prince et, en secret, l'une des têtes de la résistance marronne. Elle lui demande de l'aide pour libérer des esclaves et protéger les communautés fugitives ; lui, d'abord réticent, ne voit que sa mission pour la Confrérie. Mais chaque plantation qu'il traverse, chaque convoi d'esclaves qu'il croise sur les routes, lui rappelle sa propre enfance déportée. Peu à peu, la cause des Marrons cesse d'être un détour pour devenir l'essentiel.",
            "Désormais engagé, Adéwalé mène une guerre de libération à échelle humaine : il attaque des plantations pour ouvrir les cases des esclaves, intercepte des convois, prend d'assaut des navires négriers pour en libérer les captifs avant la vente, et protège les refuges marrons contre les milices coloniales. Chaque esclave libéré renforce la résistance, mais chaque action attire davantage l'attention de Dieufort et de Fayet, qui comprennent qu'un Assassin est à l'œuvre et resserrent l'étau sur Port-au-Prince et ses environs.",
            "Le point de rupture survient lorsqu'un navire négrier en perdition menace d'emporter ses captifs par le fond : Adéwalé doit choisir entre poursuivre Dieufort, à portée de lame, et plonger sauver les esclaves enchaînés dans la cale. Il choisit les vies plutôt que la vengeance, laissant échapper le contremaître. Ce choix définit le personnage : là où la Confrérie lui a appris à frapper les têtes de l'Ordre, son histoire lui commande de sauver d'abord ceux qui n'ont personne pour les défendre, même au prix de la mission.",
            "L'affrontement final l'oppose au gouverneur de Fayet, dont la mort ébranle l'autorité templière sur l'île sans pour autant abolir l'esclavage, qui durera encore des décennies à Saint-Domingue. Adéwalé sait qu'il ne peut pas, seul, renverser un système entier ; mais il refuse de repartir comme si de rien n'était. Il choisit de rester lié au combat des Marrons et de continuer à libérer les siens, assumant une fidélité qui dépasse la seule cause de la Confrérie : celle d'un homme qui fut esclave et qui ne détournera plus jamais les yeux."
        ],
        "histoirePresent": [
            "Comme Black Flag, Freedom Cry s'inscrit dans le cadre moderne d'Abstergo Entertainment, la filiale d'Abstergo Industries qui transforme les souvenirs génétiques en divertissement grand public. Les mémoires d'Adéwalé, récupérées par l'entreprise, sont exploitées comme un produit dérivé de l'expérience pirate d'Edward Kenway, sans que le joueur moderne — employé anonyme de la société — mesure d'abord ce qu'Abstergo cherche réellement dans ces souvenirs, ni pourquoi l'Ordre des Templiers s'intéresse de si près aux Assassins des Caraïbes."
        ],
        "personnagesEtLieux": [
            {
                "nom": "Adéwalé",
                "role": "Héros, ancien esclave devenu pirate puis Assassin, naufragé à Saint-Domingue"
            },
            {
                "nom": "Bastienne Josèphe",
                "role": "Tenancière à Port-au-Prince et figure de la résistance marronne, alliée d'Adéwalé"
            },
            {
                "nom": "Pierre de Fayet",
                "role": "Gouverneur de Saint-Domingue et Templier, principal antagoniste politique"
            },
            {
                "nom": "Augustin Dieufort",
                "role": "Contremaître brutal chargé de traquer les esclaves fugitifs pour le gouverneur"
            },
            {
                "nom": "Saint-Domingue et Port-au-Prince",
                "role": "Colonie sucrière française, ses plantations, ses ports négriers et ses refuges marrons"
            }
        ],
        "presentation": [
            "Paru fin 2013 comme extension d'Assassin's Creed IV: Black Flag, puis proposé en version autonome, Freedom Cry est une aventure courte et dense qui reprend la formule maritime de son aîné — navigation, abordages, combats navals — pour la mettre au service d'un récit beaucoup plus sombre. Le héros n'est plus un pirate en quête d'or, mais Adéwalé, le second d'Edward Kenway devenu Assassin, et le terrain de jeu n'est plus le paradis des flibustiers, mais Saint-Domingue, capitale mondiale du sucre et de l'esclavage.",
            "Son gameplay signature découle de ce propos : libérer des esclaves devient l'activité centrale, qu'il s'agisse d'ouvrir les enclos des plantations, de détourner des convois ou d'aborder des navires négriers. Chaque libération nourrit une jauge qui débloque armes et améliorations, liant mécaniquement la progression du joueur au nombre de vies sauvées. Armé d'une machette et d'un tromblon, Adéwalé se bat de manière plus directe et plus brutale qu'Edward, dans des affrontements où la discrétion cède souvent la place à l'urgence de sauver des prisonniers avant qu'ils ne soient exécutés ou vendus."
        ],
        "intrigue": [
            "L'histoire débute par un naufrage : en mission pour les Assassins, Adéwalé échoue sur les côtes de Saint-Domingue, sans navire et sans équipage, dans la colonie esclavagiste la plus prospère des Caraïbes. Sauvé par des Marrons, il découvre une île sous tension, où le gouverneur templier Pierre de Fayet et son contremaître Augustin Dieufort multiplient les expéditions punitives contre les fugitifs. Adéwalé ne songe d'abord qu'à repartir et à reprendre sa mission, mais la rencontre avec Bastienne Josèphe, figure clandestine de la résistance, va le confronter à ce qu'il fuit depuis sa propre libération : le spectacle de son peuple enchaîné.",
            "Il accepte d'aider les Marrons, d'abord pour obtenir un navire et des informations, puis par conviction. S'ensuit une campagne de libération méthodique : plantations attaquées à la tombée de la nuit, convois d'esclaves interceptés sur les routes, navires négriers abordés avant l'arrivée au port, refuges marrons défendus contre les milices. Bastienne coordonne la résistance depuis Port-au-Prince pendant qu'Adéwalé devient, pour les esclaves de l'île, une rumeur d'espoir — et pour les colons, une menace qu'il faut abattre à tout prix.",
            "Le récit culmine dans un dilemme qui résume le personnage : alors qu'un navire négrier sombre avec ses captifs enchaînés en cale, Adéwalé renonce à tuer Dieufort, enfin à sa portée, pour plonger sauver les esclaves. La Confrérie lui a enseigné que frapper les chefs templiers sert la liberté à long terme ; son passé lui crie que des vies concrètes, ici et maintenant, valent plus qu'une stratégie. En choisissant les captifs, il ne trahit pas les Assassins : il rappelle ce que leur combat est censé protéger, au risque de laisser vivre un monstre.",
            "L'affrontement avec le gouverneur de Fayet met fin à la menace templière immédiate, mais Freedom Cry refuse toute fin triomphale facile : l'esclavage à Saint-Domingue ne s'effondrera que des décennies plus tard, dans la révolution haïtienne. Adéwalé le sait, et c'est précisément ce qui rend sa décision finale forte : plutôt que de retourner à la seule guerre secrète de la Confrérie, il choisit de continuer le combat pour la liberté des siens, plantation après plantation, navire après navire. Le titre le dit : ce cri de liberté n'abolit rien à lui seul, mais il refuse le silence."
        ],
        "enjeux": [
            "À Saint-Domingue, l'enjeu templier n'est pas un Fragment d'Éden, mais le contrôle d'une colonie entière : en plaçant un gouverneur de l'Ordre à la tête de l'île la plus rentable des Caraïbes, les Templiers sécurisent à la fois des richesses immenses et un laboratoire de leur vision du monde, où chaque être humain occupe la place que la naissance et la force lui ont assignée. Briser les Marrons, c'est démontrer que toute révolte est vaine et que l'ordre colonial — leur ordre — est inévitable.",
            "Pour la Confrérie, et plus encore pour Adéwalé, l'enjeu est de savoir ce que « liberté » veut dire quand elle reste un principe abstrait. Les Assassins combattent la domination templière à l'échelle des siècles, mais pendant ce temps, des hommes et des femmes meurent enchaînés dans les cales et les champs de canne. Freedom Cry pose cette tension sans la résoudre par un discours : elle la tranche par les actes d'un héros qui décide que sauver des vies concrètes n'est pas une distraction de la mission, mais la mission elle-même."
        ],
        "antagonistes": "Pierre de Fayet, gouverneur templier de Saint-Domingue ; Augustin Dieufort, contremaître chargé de la traque des fugitifs ; et, au-delà d'eux, le système esclavagiste colonial tout entier.",
        "jeuxLies": [
            "black-flag",
            "rogue",
            "liberation"
        ],
        "type": "spin-off"
    },
    {
        "id": "rogue",
        "num": "07",
        "categorie": "ameriques-europe",
        "titre": "Assassin's Creed Rogue (2014)",
        "anneeSortie": "2014",
        "heros": "Shay Patrick Cormac",
        "factionEnnemie": "Confrérie Coloniale des Assassins",
        "relique": "Le Manuscrit & Les Sites Précurseurs",
        "citation": "« Je fais mon propre destin. »",
        "epoque": "1752–1760 — Guerre de Sept Ans (Atlantique Nord, Vallée de la rivière, New York)",
        "image": "rogue",
        "couleurPrincipale": "#ef4444",
        "couleurSecondaire": "#67e8f9",
        "couleurGlow": "rgba(239, 68, 68, 0.24)",
        "contexte": [
            "En pleine guerre de Sept Ans, les tensions entre les forces britanniques et françaises s'étendent de l'Atlantique Nord jusqu'aux rivières et forêts d'Amérique du Nord.",
            "Dans ce climat de guerre et d'incertitude, la Confrérie coloniale des Assassins dirigée par Achilles Davenport et l'Ordre des Templiers se disputent des sites et artefacts anciens sans toujours mesurer les conséquences de leurs actes."
        ],
        "histoirePasse": [
            "En 1752, Shay Patrick Cormac est un jeune Assassin brillant mais rebelle au sein de la Confrérie coloniale. Bien qu'il maîtrise le combat et la navigation à bord du Morrigan, il remet en question les méthodes de ses frères d'armes et s'interroge sur la portée réelle de leurs missions.",
            "Envoyé à Lisbonne en 1755 pour récupérer un Fragment d'Éden dans un temple précurseur, Shay déclenche par inadvertance le gigantesque tremblement de terre et le tsunami qui ravagent la ville et causent des dizaines de milliers de morts. Bouleversé par cette tragédie, il comprend que le site jouait un rôle d'équilibre géologique.",
            "De retour en Amérique, Shay confronte Achilles et découvre que les Assassins connaissaient le risque ou refusent d'interrompre leurs recherches sur d'autres sites similaires. Refusant de provoquer de nouveaux massacres au nom du Credo, Shay dérobe le manuscrit d'Achilles pour empêcher ses anciens camarades de poursuivre.",
            "Pourchassé par les Assassins et précipité du haut d'une falaise, Shay est recueilli et soigné par les Templiers, notamment le colonel George Monro. Convaincu que la discipline et la prudence des Templiers protègent davantage les innocents que l'aveuglement de ses anciens frères, Shay prête serment auprès de Haytham Kenway et devient un redoutable chasseur d'Assassins, affrontant un à un ses anciens alliés comme Liam O'Brien et Hope Jensen.",
            "En 1776, à Versailles, Shay accomplit une mission décisive en assassinant Charles Dorian, le père du futur Assassin Arno Dorian, reliant directement Rogue à l'histoire d'Unity."
        ],
        "histoirePresent": [
            "À l'époque moderne, un employé d'Abstergo Entertainment plonge dans les souvenirs de Shay Patrick Cormac pour aider l'entreprise à comprendre comment la Confrérie coloniale a été démantelée de l'intérieur.",
            "Les découvertes issues de ces mémoires révèlent l'ampleur des failles internes des Assassins et nourrissent la stratégie des Templiers modernes."
        ],
        "personnagesEtLieux": [
            {
                "nom": "Shay Patrick Cormac",
                "role": "Ancien Assassin devenu Templier convaincu après la catastrophe de Lisbonne."
            },
            {
                "nom": "Liam O'Brien",
                "role": "Ancien ami proche et frère d'armes de Shay au sein des Assassins coloniaux."
            },
            {
                "nom": "Colonel George Monro",
                "role": "Officier et Templier qui recueille Shay et l'aide à trouver une nouvelle voie."
            },
            {
                "nom": "L'Atlantique Nord, Lisbonne & La Vallée de la Rivière",
                "role": "Les mers glacées, la capitale portugaise et les territoires coloniaux du récit."
            }
        ],
        "type": "principal",
        "presentation": [
            "Rogue est l'épisode miroir de la saga : pour la première fois, le héros quitte la Confrérie et devient le chasseur d'Assassins que les autres jeux nous faisaient fuir. Sorti en 2014 en parallèle d'Unity, il reprend la navigation de Black Flag, transposée dans les eaux glacées de l'Atlantique Nord, et y ajoute des mécaniques de traque inversée, où les Assassins embusqués remplacent les gardes habituels. Son format plus resserré sert un récit de rupture, tendu et mélancolique.",
            "Le ton est celui d'un désenchantement. Shay Cormac ne trahit pas par ambition, mais par dégoût, après avoir vu ce que les certitudes de ses maîtres pouvaient coûter aux innocents. Dans la saga, Rogue occupe une place charnière : il explique la chute de la Confrérie coloniale avant Assassin's Creed III et se termine là où Unity commence, reliant l'Amérique de la guerre de Sept Ans au Paris de la Révolution."
        ],
        "intrigue": [
            "En 1752, Shay est un jeune Assassin de la Confrérie coloniale dirigée par Achilles Davenport, mentor du futur Connor. Brillant marin à bord du Morrigan, il reste indiscipliné et questionne des ordres qu'il juge aveugles, notamment la recherche de sites précurseurs liés aux Isu. Son ami Liam O'Brien tente de le contenir, sans y parvenir durablement.",
            "En 1755, Achilles l'envoie à Lisbonne récupérer un artefact dans un temple enfoui. Dès que Shay le retire de son socle, le sol tremble : le dispositif stabilisait la faille, et son retrait déclenche le séisme historique de Lisbonne, suivi d'un tsunami qui ravage la ville. Shay traverse les ruines en comprenant qu'il vient de causer la mort de dizaines de milliers de personnes. De retour en Amérique, il découvre qu'un site semblable avait déjà provoqué un désastre à Port-au-Prince et qu'Achilles refuse pourtant d'arrêter les recherches.",
            "Shay vole alors le manuscrit qui localise les autres sites, pour empêcher ses frères de recommencer. Traqué par les siens, il est abattu et précipité d'une falaise, puis recueilli par le colonel George Monro, officier templier qui le soigne sans exiger de contrepartie immédiate. Convaincu que l'Ordre, avec sa discipline et son souci de l'ordre, protège mieux les innocents, Shay prête serment devant Haytham Kenway et devient Templier.",
            "Commence alors la traque de ses anciens frères : il élimine notamment Hope Jensen à New York et affronte Liam dans l'Arctique, où Achilles est grièvement blessé et laissé en vie, condamné à voir sa Confrérie anéantie. En 1776, à Versailles, Shay assassine Charles Dorian et s'empare d'un coffret précieux, sous les yeux du jeune Arno, le fils de sa victime. La boucle est bouclée : le geste de Shay ouvre directement l'histoire d'Unity."
        ],
        "enjeux": [
            "Rogue renverse le rapport de force habituel : ce sont les Assassins qui, par orgueil et refus d'écouter, deviennent le danger, et les Templiers qui incarnent la retenue. Les sites précurseurs ne sont pas des trésors à conquérir mais des verrous géologiques dont le retrait tue des foules. L'enjeu dépasse donc la guerre des deux ordres : il s'agit de savoir qui, du Credo ou de l'Ordre, accepte de renoncer à un pouvoir qu'il ne comprend pas.",
            "Pour Shay, l'enjeu est moral avant d'être politique. Il ne cherche ni richesse ni vengeance, mais une manière de ne plus jamais revivre Lisbonne. Sa conversion coûte à la Confrérie coloniale son existence même et prépare le terrain d'Assassin's Creed III, où Connor devra tout rebâtir. La saga y gagne une question durable : un Assassin qui désobéit pour sauver des innocents trahit-il le Credo, ou l'accomplit-il mieux que ses maîtres ?"
        ],
        "antagonistes": "Achilles Davenport, mentor aveuglé par sa quête des sites précurseurs, Liam O'Brien, ancien frère d'armes devenu son poursuivant, et Hope Jensen, cheffe du réseau assassin de New York.",
        "jeuxLies": [
            "black-flag",
            "ac3",
            "unity"
        ]
    },
    {
        "id": "unity",
        "num": "08",
        "categorie": "ameriques-europe",
        "titre": "Assassin's Creed Unity (2014)",
        "anneeSortie": "2014",
        "heros": "Arno Victor Dorian",
        "factionEnnemie": "Faction Radicale des Templiers & Germain",
        "relique": "L'Épée d'Éden",
        "citation": "« Les idéaux sont des choses précieuses, mais le prix à payer est souvent le sang. »",
        "epoque": "1789–1794 — Révolution Française (Paris et Versailles)",
        "image": "unity",
        "couleurPrincipale": "#38bdf8",
        "couleurSecondaire": "#f43f5e",
        "couleurGlow": "rgba(56, 189, 248, 0.24)",
        "contexte": [
            "En 1789, la France bascule dans la Révolution française : la crise financière, la famine, les émeutes populaires et la chute progressive de la monarchie plongent Paris et Versailles dans le chaos.",
            "Dans l'ombre de cette tourmente sociale et politique, une faction radicale des Templiers cherche à manipuler la Révolution pour renverser l'ordre établi, tandis que la Confrérie parisienne des Assassins tente de maintenir une trêve fragile."
        ],
        "histoirePasse": [
            "Élevé à Versailles par François de la Serre, Grand Maître des Templiers français, après l'assassinat de son père biologique Charles Dorian, le jeune Arno Dorian ignore tout des sociétés secrètes de sa famille et vit insouciant aux côtés d'Élise de la Serre, la fille de son père adoptif dont il est amoureux.",
            "À la veille des États généraux en 1789, François de la Serre est assassiné dans la cour du palais de Versailles. Arrivé trop tard pour le prévenir, Arno est accusé à tort du meurtre et enfermé à la Bastille, où il rencontre l'Assassin Pierre Bellec qui l'aide à s'évader lors de la prise de la Bastille le 14 juillet 1789.",
            "Rejeté par Élise, Arno rejoint la Confrérie des Assassins de Paris sous l'autorité du Mentor Mirabeau afin de retrouver les vrais meurtriers de François de la Serre. Au fil de son enquête à travers Paris, il découvre que le complot est orchestré par François-Thomas Germain, un orfèvre et Sage (réincarnation de l'Isu Aita) qui a pris le contrôle d'une branche radicale des Templiers.",
            "Arno et Élise — devenue elle-même une Templière résolue — unissent leurs forces contre Germain malgré les tensions internes de leurs ordres respectifs, allant jusqu'à affronter Pierre Bellec lorsque ce dernier empoisonne Mirabeau par fanatisme.",
            "En 1794, après la chute de Robespierre, Arno et Élise affrontent Germain dans le caveau souterrain du Temple à Paris. Germain utilise l'Épée d'Éden pour les repousser ; dans l'assaut final, Élise se sacrifie pour porter le coup fatal, tuant Germain mais périssant dans l'explosion de l'artefact. Devenu Maître Assassin, Arno dépose la dépouille de Germain dans les Catacombes de Paris."
        ],
        "histoirePresent": [
            "À l'époque moderne, les Assassins (Bishop, Shaun et Rebecca) sollicitent l'utilisateur de la console Helix d'Abstergo pour explorer les souvenirs d'Arno Dorian.",
            "L'objectif est de localiser la dépouille du Sage François-Thomas Germain avant Abstergo afin d'empêcher les Templiers modernes d'exploiter son ADN Isu."
        ],
        "personnagesEtLieux": [
            {
                "nom": "Arno Victor Dorian",
                "role": "Jeune Français au destin marqué par la Révolution, guidé par la rédemption et le libre arbitre."
            },
            {
                "nom": "Élise de la Serre",
                "role": "Templière déterminée et amour d'enfance d'Arno, prête à tout pour venger son père."
            },
            {
                "nom": "François-Thomas Germain",
                "role": "Sage et Grand Maître radical des Templiers qui manipule la Révolution dans l'ombre."
            },
            {
                "nom": "Paris & Versailles",
                "role": "Les palais royaux, barricades, églises et catacombes de la Révolution française."
            }
        ],
        "type": "principal",
        "presentation": [
            "Unity est l'épisode de la Révolution française et le premier de la saga pensé pour une nouvelle génération de consoles. Paris y est recréé à une échelle inédite, avec sa cathédrale Notre-Dame entièrement escaladable, ses foules denses et ses intérieurs traversables. Le parkour, refondu, distingue montée et descente contrôlées, tandis que la personnalisation de l'équipement et la coopération à quatre joueurs marquent une rupture avec les formules précédentes. L'ensemble mise sur l'immersion urbaine plutôt que sur la navigation.",
            "Son ton mêle romance et tragédie politique. Arno Dorian, fils d'Assassin élevé par un Grand Maître templier, aime Élise de la Serre, héritière de l'Ordre ennemi : leur relation traverse la Révolution comme un fil rouge. Dans la saga, Unity prolonge Rogue, dont le meurtre final explique l'enfance d'Arno, et il interroge ce que deviennent les deux ordres quand le peuple, lui, prend l'histoire en main."
        ],
        "intrigue": [
            "En 1776, le jeune Arno perd son père Charles, assassiné à Versailles par Shay Cormac, et est recueilli par François de la Serre, Grand Maître des Templiers français, dont il ignore le rôle. Il grandit aux côtés d'Élise, la fille de son tuteur, et en tombe amoureux. En 1789, alors qu'il tente de prévenir François d'un complot, il arrive trop tard : le Grand Maître est assassiné, Arno est accusé du meurtre et emprisonné à la Bastille, où l'Assassin Pierre Bellec le recrute avant de s'évader avec lui lors de la prise du 14 juillet.",
            "Rejeté par Élise, qui le tient pour responsable, Arno rejoint la Confrérie parisienne du mentor Mirabeau pour retrouver les vrais coupables. Son enquête révèle une faction templière radicale menée par François-Thomas Germain, orfèvre et Sage réincarné d'Aita, qui a fait assassiner de la Serre pour prendre le pouvoir et manipule la Révolution afin de détruire l'ancien ordre, aristocratie comme Templiers modérés. Arno et Élise, chacun dans son camp, finissent par s'allier contre Germain.",
            "Cette alliance fragilise les deux ordres : Bellec, fanatique, empoisonne Mirabeau, qui prônait une trêve avec les Templiers, et Arno doit tuer son propre mentor d'armes. Exclu de la Confrérie pour avoir fait passer sa quête personnelle avant le Credo, Arno sombre, puis se relève aux côtés d'Élise pendant la Terreur, traquant les lieutenants de Germain jusqu'à Robespierre, dont la chute en 1794 prive le Sage de son instrument politique.",
            "Le dénouement se joue dans le caveau du Temple, où Germain brandit l'Épée d'Éden, artefact Isu projetant une énergie dévastatrice. Élise se jette dans l'affrontement pour porter le coup fatal : Germain meurt, mais l'explosion de l'épée la tue elle aussi, dans les bras d'Arno. Des années plus tard, devenu Maître Assassin, Arno dépose les restes de Germain dans les Catacombes, là où les Assassins modernes pourront les retrouver avant Abstergo."
        ],
        "enjeux": [
            "L'Épée d'Éden concentre l'enjeu matériel : entre les mains de Germain, elle fait de lui un tyran capable de foudroyer ses adversaires et de verrouiller sa prise de pouvoir sur l'Ordre comme sur la France. Mais l'enjeu profond est politique : les Templiers radicaux veulent utiliser la Révolution pour purger la société et la reconstruire sous leur contrôle, tandis que les Assassins parisiens, divisés, peinent à défendre une liberté que la Terreur dévore de l'intérieur.",
            "Pour Arno et Élise, l'enjeu est de prouver qu'Assassins et Templiers peuvent coopérer lorsque la cause dépasse leurs dogmes. Leur échec personnel, marqué par la mort d'Élise, laisse à Arno une leçon que la saga répète depuis Altaïr : les idéaux ne valent que par le prix qu'on accepte de payer pour eux, et la rédemption ne rend jamais ce qui a été perdu."
        ],
        "antagonistes": "François-Thomas Germain, Sage et chef des Templiers radicaux qui manipule la Révolution, Pierre Bellec, Assassin fanatique qui trahit son mentor, et les lieutenants de Germain infiltrés au cœur du pouvoir révolutionnaire.",
        "jeuxLies": [
            "rogue",
            "syndicate",
            "black-flag"
        ]
    },
    {
        "id": "syndicate",
        "num": "09",
        "categorie": "ameriques-europe",
        "titre": "Assassin's Creed Syndicate (2015)",
        "anneeSortie": "2015",
        "heros": "Jacob Frye & Evie Frye",
        "factionEnnemie": "Crawford Starrick & Les Blighters",
        "relique": "Le Suaire d'Éden",
        "citation": "« Londres n'appartient pas aux tyrans : elle appartient à ceux qui y travaillent et y vivent. »",
        "epoque": "1868 — Révolution Industrielle (Londres Victorien)",
        "image": "syndicate",
        "couleurPrincipale": "#10b981",
        "couleurSecondaire": "#d97706",
        "couleurGlow": "rgba(16, 185, 129, 0.24)",
        "contexte": [
            "En 1868, Londres est la capitale mondiale de la révolution industrielle sous le règne de la reine Victoria, mais la prospérité de l'Empire cache l'exploitation ouvrière, le travail des enfants et l'emprise totale des Templiers.",
            "Le Grand Maître Templier Crawford Starrick contrôle les transports, la finance, la médecine, la presse et les gangs de rue de Londres, réduisant la Confrérie britannique à l'impuissance."
        ],
        "histoirePasse": [
            "Formés en dehors de Londres par leur père Ethan Frye, les jumeaux Jacob et Evie Frye désobéissent aux ordres prudents du Conseil des Assassins et gagnent la capitale pour libérer la ville. Leurs tempéraments s'opposent : Jacob est impétueux et tourné vers l'action directe, tandis qu'Evie est méthodique, discrète et dédiée à la recherche des Fragments d'Éden.",
            "Avec l'aide de l'Assassin Henry Green, d'Alexander Graham Bell, de Charles Darwin et de Charles Dickens, Jacob fonde un gang de rue nommé les Rooks pour affronter les Blighters financés par Starrick et éliminer un à un ses lieutenants industriels et financiers.",
            "En parallèle, Evie suit la piste du Suaire d'Éden, un artefact Isu capable de régénérer les tissus humains et de guérir toute blessure, face à la Templière Lucy Thorne, tout en réparant les conséquences économiques parfois brutales des actions de Jacob.",
            "Convaincu que le Suaire d'Éden le rendra invincible, Crawford Starrick infiltre une réception au palais de Buckingham pour s'emparer de l'artefact caché dans un caveau souterrain.",
            "Réconciliés, Jacob et Evie unissent leurs forces sous Buckingham Palace, arrachent le Suaire d'Éden à Starrick et l'éliminent ensemble, avant d'être faits chevaliers par la reine Victoria."
        ],
        "histoirePresent": [
            "Dans le présent, Shaun Hastings, Rebecca Crane et Galina Voronina tentent de récupérer le Suaire d'Éden dans le caveau sous Londres avant les agents d'Abstergo.",
            "À l'issue d'un affrontement violent contre Juhani Otso Berg et Violet da Costa, Abstergo parvient à s'emparer du Suaire pour alimenter le Projet Phénix."
        ],
        "personnagesEtLieux": [
            {
                "nom": "Jacob & Evie Frye",
                "role": "Jumeaux Assassins complémentaires qui libèrent Londres quartier par quartier."
            },
            {
                "nom": "Crawford Starrick",
                "role": "Grand Maître Templier et magnat industriel qui règne sur Londres."
            },
            {
                "nom": "Henry Green",
                "role": "Chef de la Confrérie londonienne et allié proche des jumeaux Frye."
            },
            {
                "nom": "Londres Victorien",
                "role": "Les quartiers industriels, la Tamise, Big Ben et le palais de Buckingham."
            }
        ],
        "type": "principal",
        "presentation": [
            "Syndicate transporte la saga dans le Londres victorien de 1868, capitale de l'industrie, du charbon et des inégalités. Pour la première fois, deux héros jouables se partagent l'aventure : Jacob Frye, bagarreur et charismatique, et sa sœur Evie, méthodique et attachée aux artefacts. Le grappin, les calèches et les combats de gangs renouvellent les déplacements, tandis que la conquête des quartiers, un à un, structure la progression comme une guerre de territoire urbaine.",
            "Le ton est plus léger et plus social que celui d'Unity : humour des jumeaux, figures historiques comme Darwin, Dickens ou Alexander Graham Bell, et dénonciation du travail des enfants dans les usines. Dans la saga, Syndicate marque le moment où les Templiers ne règnent plus par l'épée mais par l'industrie, la finance et la presse, annonçant leur mutation moderne en multinationale Abstergo."
        ],
        "intrigue": [
            "Les jumeaux Frye, formés par leur père Ethan, désobéissent au Conseil des Assassins, qui juge Londres perdue, et rejoignent la capitale avec l'aide d'Henry Green, chef d'une Confrérie britannique exsangue. La ville est tenue par Crawford Starrick, Grand Maître templier qui contrôle chemins de fer, banques, hôpitaux, journaux et le gang des Blighters. Jacob fonde son propre gang, les Rooks, pour reprendre les quartiers rue par rue.",
            "Pendant que Jacob élimine les lieutenants de Starrick, de l'industriel Rupert Ferris au banquier Philip Twopenny, Evie suit la piste du Linceul d'Éden, artefact Isu capable de soigner les blessures et de prolonger la vie, que convoite aussi la Templière Lucy Thorne. Leurs méthodes s'opposent et leurs succès ont des effets secondaires : libérer un quartier ou tuer un financier déstabilise l'économie des plus pauvres, ce qu'Evie reproche à son frère.",
            "Starrick, sentant son empire vaciller, décide de s'emparer lui-même du Linceul, caché dans un caveau sous le palais de Buckingham. Il s'y introduit pendant un bal, revêt l'artefact et devient quasi invulnérable. Jacob, capturé, est libéré par Evie et Henry Green, et les jumeaux réconciliés affrontent Starrick ensemble : c'est en combinant leurs attaques qu'ils parviennent à lui arracher le Linceul et à le tuer.",
            "Londres libérée, Jacob et Evie sont faits chevaliers par la reine Victoria, qui leur confie la protection de la ville. Le Linceul reste scellé dans son caveau, jusqu'à ce que, dans le présent, Abstergo s'en empare pour son Projet Phénix, reliant l'épisode aux ambitions modernes des Templiers de recréer un corps Isu."
        ],
        "enjeux": [
            "Le Linceul d'Éden est l'artefact central : capable de régénérer les tissus, il promet à Starrick une quasi-immortalité et, à terme, aux Templiers modernes, la possibilité de ressusciter un Isu. Les Assassins doivent donc à la fois libérer Londres et empêcher que cette relique ne tombe entre les mains d'un homme qui possède déjà l'argent, les usines et les rues. L'enjeu dépasse la ville : c'est la première fois que le pouvoir templier est presque entièrement économique.",
            "Pour les jumeaux, l'enjeu est de grandir sans se perdre. Jacob doit apprendre que libérer un peuple exige plus que de gagner des bagarres, Evie que le Credo ne dispense pas d'agir. Leur victoire rend à la Confrérie britannique une existence réelle et démontre que la lutte contre les Templiers peut aussi se mener au grand jour, au milieu des ouvriers, plutôt que dans la seule ombre des toits."
        ],
        "antagonistes": "Crawford Starrick, Grand Maître templier et magnat qui tient Londres par l'industrie et la finance, Lucy Thorne, Templière en quête du Linceul d'Éden, et les lieutenants de Starrick qui verrouillent chaque secteur de la ville.",
        "jeuxLies": [
            "unity",
            "rogue",
            "ac3"
        ]
    },
    {
        "id": "chronicles-china",
        "num": "S3",
        "categorie": "chronicles",
        "titre": "Assassin's Creed Chronicles: China (2015)",
        "anneeSortie": "2015",
        "heros": "Shao Jun",
        "factionEnnemie": "Les Huit Tigres, eunuques templiers au service de l'empereur Jiajing",
        "relique": "La boîte mystérieuse confiée par Ezio Auditore, artefact lié aux Isu",
        "citation": "« Je suis la dernière, mais je ne serai pas la fin. »",
        "epoque": "1526 — Chine de la dynastie Ming (Macao, Nan'an, la Grande Muraille, la Cité interdite)",
        "image": "chronicles-china",
        "couleurPrincipale": "#b91c1c",
        "couleurSecondaire": "#e7e5e4",
        "couleurGlow": "rgba(185, 28, 28, 0.24)",
        "contexte": [
            "En 1526, la Chine de la dynastie Ming est un empire immense et raffiné, mais le pouvoir impérial est fragilisé par les intrigues de cour. L'empereur Jiajing s'appuie sur des eunuques tout-puissants qui contrôlent l'administration, la surveillance et la répression. Derrière leurs robes de fonctionnaires, les Huit Tigres forment en réalité un réseau templier déterminé à imposer un ordre absolu, où la peur et la délation remplacent la liberté des sujets.",
            "La Confrérie chinoise des Assassins a été presque entièrement anéantie par cette purge. Ses refuges ont été brûlés, ses membres traqués, et son savoir risque de disparaître avec sa dernière survivante. Shao Jun revient donc dans un pays devenu hostile, où chaque port, chaque forteresse et chaque palais peut cacher un guet-apens. Son combat n'est pas seulement une vengeance personnelle : il s'agit de décider si l'idéal des Assassins survivra en Chine."
        ],
        "histoirePasse": [
            "Shao Jun a survécu à la destruction de sa Confrérie en fuyant la Chine, avant de trouver refuge en Italie auprès d'Ezio Auditore, Mentor vieillissant retiré de la vie d'Assassin. Ezio reconnaît en elle une détermination rare, mais aussi une colère qui pourrait la consumer. Il achève sa formation, lui transmet l'esprit du Credo et lui confie une boîte mystérieuse, un artefact lié aux Isu dont il ne révèle pas tous les secrets, en l'avertissant de ne jamais laisser la vengeance décider à sa place.",
            "De retour en Chine en 1526, Shao Jun commence sa traque à Macao, où elle retrouve la trace des Huit Tigres et de leurs agents. Elle progresse dans l'ombre des entrepôts, des jonques et des garnisons, éliminant les serviteurs du régime qui ont participé à la purge. Chaque assassinat lui apprend un peu plus sur l'organisation des Tigres : ce ne sont pas de simples courtisans corrompus, mais les rouages d'une machine templière qui tient l'empereur, l'armée et les prisons sous sa coupe.",
            "Sa route la mène ensuite vers l'intérieur du pays, notamment à Nan'an et le long de la Grande Muraille, où elle affronte successivement plusieurs Tigres, dont Gao Feng, Yu Dayong, Wei Bin et Qiu Ju. Ces hommes commandent des troupes, des forteresses ou des réseaux d'espions, et chacun incarne une facette du pouvoir des eunuques : la force militaire, la torture, la surveillance et la manipulation. Shao Jun comprend que tuer sans reconstruire ne suffira pas, car le vide laissé par les Tigres pourrait être comblé par d'autres tyrans.",
            "Le cœur du complot se révèle à Pékin, dans l'ombre de la Cité interdite, où Zhang Yong, chef des Huit Tigres, cherche à consolider son emprise sur l'empereur Jiajing et à mettre la main sur les secrets que Shao Jun rapporte d'Italie. La boîte confiée par Ezio devient alors un enjeu majeur : les Templiers la convoitent sans en comprendre pleinement la nature, tandis que Shao Jun doit protéger à la fois l'artefact et la possibilité d'un avenir pour les Assassins chinois.",
            "Au terme de sa traque, Shao Jun affronte Zhang Yong et brise le pouvoir des Huit Tigres, mais sa victoire la plus importante est intérieure. Au lieu de ne laisser derrière elle que des cadavres, elle choisit de relever la Confrérie, de transmettre ce qu'Ezio lui a enseigné et de former une nouvelle génération d'Assassins en Chine. La dernière survivante devient ainsi une fondatrice : la lignée qu'elle relance portera son savoir bien au-delà de sa propre vie, jusqu'à des siècles plus tard."
        ],
        "histoirePresent": [
            "Dans le présent, les souvenirs de Shao Jun sont relus par des Assassins modernes qui cherchent à comprendre le destin de la boîte confiée par Ezio et les traces laissées par les Isu en Asie. Le récit de 1526 n'est donc pas seulement une page d'histoire : c'est une pièce d'un puzzle beaucoup plus vaste, dont l'autre extrémité se trouve en Russie, près de quatre siècles plus tard, lorsque le même artefact réapparaîtra entre les mains des Templiers.",
            "Pour la Confrérie moderne, Shao Jun incarne aussi une leçon de survie : une branche presque éteinte peut renaître si un seul Assassin conserve le Credo et accepte de le transmettre. Ses souvenirs rappellent que la guerre contre les Templiers ne se joue pas uniquement dans les grandes capitales européennes, mais partout où un pouvoir cherche à étouffer la liberté au nom de l'ordre."
        ],
        "personnagesEtLieux": [
            {
                "nom": "Shao Jun",
                "role": "Dernière Assassin de Chine, formée par Ezio Auditore, revenue venger les siens et reconstruire la Confrérie."
            },
            {
                "nom": "Ezio Auditore",
                "role": "Mentor italien vieillissant qui achève la formation de Shao Jun et lui confie la boîte mystérieuse."
            },
            {
                "nom": "Zhang Yong",
                "role": "Chef des Huit Tigres, eunuque templier qui tient la cour de l'empereur Jiajing sous son influence."
            },
            {
                "nom": "Les Huit Tigres",
                "role": "Eunuques templiers responsables de la purge des Assassins chinois, dont Gao Feng, Yu Dayong, Wei Bin et Qiu Ju."
            },
            {
                "nom": "Macao, la Grande Muraille & la Cité interdite",
                "role": "Les lieux emblématiques traversés par Shao Jun, du port marchand au cœur du pouvoir impérial Ming."
            }
        ],
        "presentation": [
            "Assassin's Creed Chronicles: China ouvre la trilogie Chronicles, une parenthèse en 2.5D à défilement latéral qui rompt avec les mondes ouverts habituels de la saga. Le joueur progresse dans des décors en couches successives, passe d'un plan à l'autre, se cache derrière des paravents, grimpe, rampe et frappe depuis l'ombre. L'infiltration y est reine : être repéré coûte cher, et chaque salle devient un petit casse-tête d'observation, de timing et de trajectoires de gardes à déjouer.",
            "Son identité visuelle est immédiatement reconnaissable : le jeu semble peint à l'encre de Chine, avec des lavis, des silhouettes, des touches de rouge impérial et des paysages qui évoquent les rouleaux traditionnels. Cette direction artistique sert le propos, car Shao Jun traverse un empire où l'art, le rituel et la répression cohabitent. Dans la saga, China prolonge directement l'héritage d'Ezio et donne enfin à Shao Jun, apparue dans le court-métrage Embers, le rôle principal qu'elle méritait."
        ],
        "intrigue": [
            "L'intrigue commence comme une histoire de vengeance : Shao Jun revient en Chine pour traquer un à un les Huit Tigres, les eunuques templiers qui ont exterminé sa Confrérie. Formée en Italie par Ezio Auditore, elle rapporte avec elle une boîte mystérieuse liée aux Isu, que son mentor lui a confiée sans tout lui expliquer. Dès son arrivée à Macao, elle comprend que ses ennemis l'attendent et que la purge n'était que la première étape d'un plan de contrôle total de l'empire Ming.",
            "De Nan'an à la Grande Muraille, Shao Jun élimine plusieurs Tigres, dont Gao Feng, Yu Dayong, Wei Bin et Qiu Ju, en déjouant leurs garnisons et leurs réseaux d'espions. Chaque cible révèle une pièce du dispositif templier : prisons, tortures, surveillance des fonctionnaires et manipulation de l'empereur Jiajing. Mais plus elle avance, plus la question se déplace : à quoi bon tuer les bourreaux si personne ne relève la Confrérie, et si sa propre colère finit par ressembler à celle de ses ennemis ?",
            "Le dénouement se joue à Pékin, autour de la Cité interdite, où Zhang Yong, chef des Tigres, tente de s'emparer des secrets de Shao Jun et de verrouiller son emprise sur la cour. L'affrontement final brise le pouvoir des Huit Tigres et met fin à la purge, mais Shao Jun refuse de s'arrêter à la vengeance. Elle protège la boîte, épargne l'avenir plutôt que de le sacrifier, et choisit de reconstruire la Confrérie chinoise pour transmettre le Credo à de nouveaux Assassins.",
            "La fin donne ainsi au jeu une portée qui dépasse 1526 : Shao Jun devient la fondatrice d'une lignée durable, et la boîte qu'elle conserve traversera les siècles. C'est ce fil rouge qui relie China à Chronicles: Russia, où l'artefact réapparaîtra en 1918 avec des conséquences inattendues. Le récit boucle donc à la fois l'héritage d'Ezio et le destin d'une Assassin qui a transformé une extermination annoncée en renaissance."
        ],
        "enjeux": [
            "L'enjeu central est la survie même de la Confrérie en Chine. Les Huit Tigres ne cherchent pas seulement à tuer des Assassins : en tant que Templiers placés au cœur du pouvoir Ming, ils veulent un empire où l'obéissance est totale et où toute pensée libre est étouffée avant de naître. Si Shao Jun échoue, il ne restera personne pour opposer le Credo à cette machine de contrôle, et la Chine basculera durablement du côté de l'Ordre.",
            "La boîte confiée par Ezio ajoute un second enjeu, plus mystérieux : artefact lié aux Isu, elle attire la convoitise des Templiers qui y voient une arme ou une clé de pouvoir. Shao Jun doit la protéger sans même en connaître tous les secrets, exactement comme Ezio le lui avait demandé. Protéger l'artefact et reconstruire la Confrérie sont les deux faces d'une même mission : empêcher que le passé des Isu serve à asservir l'avenir des hommes."
        ],
        "antagonistes": "Les antagonistes principaux sont les Huit Tigres, eunuques templiers de l'empereur Jiajing, menés par leur chef Zhang Yong et comptant notamment Gao Feng, Yu Dayong, Wei Bin et Qiu Ju.",
        "jeuxLies": [
            "revelations",
            "chronicles-russia",
            "ac2"
        ],
        "type": "spin-off"
    },
    {
        "id": "chronicles-india",
        "num": "S4",
        "categorie": "chronicles",
        "titre": "Assassin's Creed Chronicles: India (2016)",
        "anneeSortie": "2016",
        "heros": "Arbaaz Mir",
        "factionEnnemie": "L'Ordre des Templiers et les forces britanniques de la Compagnie des Indes",
        "relique": "Le diamant Koh-i-Noor, artefact central convoité par les Templiers",
        "citation": "« Protéger les miens vaut plus que toutes les pierres du monde. »",
        "epoque": "1841 — Inde du Pendjab (Amritsar, à la veille des guerres anglo-sikhes)",
        "image": "chronicles-india",
        "couleurPrincipale": "#ea580c",
        "couleurSecondaire": "#14b8a6",
        "couleurGlow": "rgba(234, 88, 12, 0.24)",
        "contexte": [
            "En 1841, l'Inde est partagée entre les royaumes qui résistent encore et l'expansion de la Compagnie britannique des Indes orientales, qui étend son influence par le commerce, la diplomatie armée et la guerre. Dans le Pendjab, l'empire sikh fondé par le maharaja Ranjit Singh reste une puissance redoutée, mais sa cour est traversée d'intrigues, et les Britanniques surveillent ses richesses comme ses faiblesses, en attendant l'occasion de s'imposer.",
            "C'est dans ce climat de convoitise que le diamant Koh-i-Noor, joyau légendaire associé au trésor sikh, devient bien plus qu'une pierre précieuse. Pour les Templiers infiltrés dans l'appareil colonial britannique, l'artefact lié au diamant pourrait devenir une arme de domination. Arbaaz Mir, Assassin au service du maharaja, doit donc protéger à la fois un trésor, une princesse et l'équilibre fragile d'un royaume que l'Empire britannique rêve d'absorber."
        ],
        "histoirePasse": [
            "Arbaaz Mir est un Assassin du Pendjab, formé à l'infiltration et au combat, qui sert la cour du maharaja Ranjit Singh tout en obéissant au Credo de sa Confrérie. Il est aussi épris de la princesse Pyara Kaur, ce qui rend sa mission dangereuse : ses sentiments le rapprochent du pouvoir sikh, mais l'exposent aux soupçons de la cour comme aux manœuvres des agents britanniques qui rôdent autour d'Amritsar et de ses palais.",
            "Le récit s'ouvre sur le vol du Koh-i-Noor par les Templiers, qui cherchent à s'emparer de l'artefact central lié au diamant. Arbaaz se lance à leur poursuite à travers Amritsar, ses temples, ses marchés et ses forteresses, en déjouant les patrouilles de la Compagnie des Indes. Il découvre que l'opération est dirigée par William Sleeman, officier britannique et Templier convaincu, qui voit dans le diamant un moyen d'étendre l'emprise de l'Ordre sur l'Inde tout entière.",
            "La traque se complique lorsque Pyara Kaur est menacée et enlevée dans le jeu des rivalités entre la cour sikhe, les Britanniques et les Templiers. Arbaaz doit choisir entre la mission que lui impose la Confrérie — récupérer l'artefact à tout prix — et la vie de celle qu'il aime. Ses affrontements avec les forces de la Compagnie des Indes et les agents de Sleeman le forcent à se battre à la fois comme Assassin, comme protecteur du Pendjab et comme homme qui refuse de sacrifier les siens.",
            "Au terme de l'affrontement, Arbaaz parvient à sauver Pyara Kaur et à briser le plan immédiat de Sleeman, mais le Koh-i-Noor finit malgré tout entre les mains britanniques, comme le destin historique du diamant le laissera ensuite apparaître. Cette issue amère rappelle que les Assassins ne gagnent pas toutes les batailles : l'expansion coloniale et templière continuera, et les guerres anglo-sikhes approchent, qui changeront durablement le sort du Pendjab et de ses trésors.",
            "Pourtant, la fin d'Arbaaz n'est pas celle d'un vaincu. En choisissant de protéger Pyara et de vivre plutôt que de se consumer dans la seule mission, il affirme une vérité que la saga répète souvent : le Credo n'a de sens que s'il sert la vie et la liberté des êtres concrets. Arbaaz et Pyara quittent l'ombre des palais avec la possibilité d'un avenir commun, tandis que le diamant, lui, poursuivra sa longue histoire de convoitises entre les empires."
        ],
        "histoirePresent": [
            "Dans le présent, les souvenirs d'Arbaaz Mir sont relus par des Assassins modernes qui suivent la piste des artefacts passés entre les mains des Templiers au XIXe siècle, à l'époque où l'Ordre s'appuyait sur les empires coloniaux. Le Koh-i-Noor y apparaît comme l'un de ces objets dont la valeur officielle — un joyau de couronne — masque une importance bien plus grande dans la guerre secrète entre Assassins et Templiers.",
            "Ces souvenirs servent aussi de contrepoint aux autres volets de Chronicles : là où Shao Jun reconstruisait une Confrérie anéantie et où Nikolaï Orelov chercherait à quitter la sienne, Arbaaz montre un Assassin partagé entre le devoir et l'amour. Pour les Assassins modernes, son histoire rappelle que la lutte contre l'Ordre s'est jouée sur tous les continents, y compris au cœur des conquêtes coloniales."
        ],
        "personnagesEtLieux": [
            {
                "nom": "Arbaaz Mir",
                "role": "Assassin du Pendjab au service du maharaja Ranjit Singh, protecteur du Koh-i-Noor et de Pyara Kaur."
            },
            {
                "nom": "Pyara Kaur",
                "role": "Princesse sikhe aimée d'Arbaaz, prise dans les intrigues de la cour et les manœuvres britanniques."
            },
            {
                "nom": "William Sleeman",
                "role": "Officier britannique et Templier qui convoite le Koh-i-Noor pour étendre l'emprise de l'Ordre en Inde."
            },
            {
                "nom": "Ranjit Singh",
                "role": "Maharaja fondateur de l'empire sikh, dont la cour et le trésor attisent toutes les convoitises."
            },
            {
                "nom": "Amritsar",
                "role": "Ville sainte du Pendjab, théâtre des infiltrations d'Arbaaz entre temples, palais et garnisons."
            }
        ],
        "presentation": [
            "Assassin's Creed Chronicles: India est le deuxième volet de la trilogie Chronicles et reprend sa formule en 2.5D à défilement latéral : infiltration entre plusieurs plans, cachettes, patrouilles à contourner, assassinats silencieux et fuites acrobatiques. Arbaaz dispose d'outils adaptés à son terrain, et le jeu mise davantage sur la fluidité et la vitesse, avec des séquences où il faut traverser des zones entières sans être vu, sous l'œil des soldats de la Compagnie des Indes.",
            "Visuellement, India est l'opposé de l'encre austère de China : couleurs vives, safran et turquoise, motifs indiens, dorures, tissus et architectures du Pendjab composent des tableaux éclatants, presque des miniatures animées. Ce contraste est la signature de la trilogie, chaque pays ayant son langage graphique. Dans la saga, le jeu éclaire une période rarement montrée, l'Inde de 1841 à la veille des guerres anglo-sikhes, et relie la colonisation britannique à l'expansion des Templiers."
        ],
        "intrigue": [
            "Tout commence par le vol du Koh-i-Noor, le diamant légendaire du trésor sikh, dérobé par les Templiers qui convoitent l'artefact qui lui est lié. Arbaaz Mir, Assassin au service du maharaja Ranjit Singh, est chargé de le récupérer avant que les Britanniques ne s'en servent. Sa traque le mène à travers Amritsar, entre temples, palais et positions de la Compagnie des Indes, sur la piste de William Sleeman, l'officier templier qui orchestre l'opération.",
            "L'intrigue se resserre lorsque la princesse Pyara Kaur, qu'Arbaaz aime en secret, est menacée puis prise en otage dans les rivalités entre la cour sikhe, les agents britanniques et l'Ordre. Le dilemme d'Arbaaz devient le cœur du récit : la Confrérie exige la récupération de l'artefact, mais chaque pas vers le diamant éloigne le sauvetage de Pyara. Ses mentors et ses ennemis le poussent chacun dans une direction, et il doit décider ce que le Credo signifie vraiment pour lui.",
            "Arbaaz affronte les forces de la Compagnie des Indes et les hommes de Sleeman dans une série d'infiltrations et de combats qui culminent avec le sauvetage de Pyara Kaur. Il déjoue le plan immédiat des Templiers et met la princesse à l'abri, mais il ne peut empêcher le Koh-i-Noor de finir entre les mains britanniques. Le diamant échappe donc aux Assassins, annonçant les guerres anglo-sikhes et la mainmise croissante de l'Empire britannique sur le Pendjab.",
            "La conclusion assume cette amertume : Arbaaz n'a pas sauvé le trésor, mais il a sauvé une vie et choisi l'amour plutôt que la seule mission. Avec Pyara, il s'éloigne des intrigues de cour pour construire un avenir, tandis que le Koh-i-Noor commence sa longue trajectoire d'objet de convoitise entre empires. C'est une fin à hauteur d'homme, fidèle à l'esprit de Chronicles, où les grandes luttes de la saga se racontent à travers des destins personnels."
        ],
        "enjeux": [
            "L'enjeu immédiat est le Koh-i-Noor, artefact central que les Templiers veulent arracher au Pendjab. Pour William Sleeman et l'Ordre, s'emparer du diamant et de ce qu'il recèle, c'est disposer d'un levier de pouvoir supplémentaire sur l'Inde, au moment même où la Compagnie des Indes prépare son expansion. Pour les Assassins, empêcher ce vol, c'est refuser que la conquête coloniale devienne aussi une conquête des esprits.",
            "L'enjeu de fond dépasse la pierre : il s'agit de savoir si le Pendjab sikh restera libre face à l'Empire britannique et à ses relais templiers. Arbaaz défend un royaume, une princesse et une idée de la liberté contre une machine coloniale qui avance par les traités, les garnisons et les vols de trésors. Même lorsque le diamant est perdu, son choix de protéger les vivants rappelle que la Confrérie se bat d'abord pour les personnes, pas pour les reliques."
        ],
        "antagonistes": "Les antagonistes principaux sont William Sleeman, officier britannique et Templier convoitant le Koh-i-Noor, ainsi que les agents de l'Ordre et les forces de la Compagnie des Indes qui le servent.",
        "jeuxLies": [
            "syndicate",
            "chronicles-china",
            "chronicles-russia"
        ],
        "type": "spin-off"
    },
    {
        "id": "chronicles-russia",
        "num": "S5",
        "categorie": "chronicles",
        "titre": "Assassin's Creed Chronicles: Russia (2016)",
        "anneeSortie": "2016",
        "heros": "Nikolaï Orelov",
        "factionEnnemie": "Les Templiers et les forces bolcheviques de la révolution d'Octobre",
        "relique": "La boîte mystérieuse de Shao Jun, artefact lié aux Isu",
        "citation": "« Je ne veux plus de cette guerre. Je veux une vie pour les miens. »",
        "epoque": "1918 — Russie révolutionnaire (Iekaterinbourg, Moscou, Kazan, la Sibérie)",
        "image": "chronicles-russia",
        "couleurPrincipale": "#dc2626",
        "couleurSecondaire": "#94a3b8",
        "couleurGlow": "rgba(220, 38, 38, 0.24)",
        "contexte": [
            "En 1918, la Russie s'effondre dans la révolution et la guerre civile. Après la révolution d'Octobre, les bolcheviks de Lénine tiennent les grandes villes, les armées blanches résistent, et la famille impériale Romanov est prisonnière à Iekaterinbourg. Dans ce chaos, les Templiers cherchent comme toujours à tirer profit du désordre pour imposer leur propre ordre, tandis que les Assassins russes, affaiblis et traqués, voient leur monde disparaître sous la neige et la propagande.",
            "Nikolaï Orelov, Assassin russe désabusé, ne croit plus guère aux grandes causes : il veut quitter la Confrérie et offrir une vie sûre à sa famille, loin de la guerre secrète. Mais sa dernière mission le rattrape au pire moment, car la boîte mystérieuse autrefois confiée à Shao Jun réapparaît entre les mains des Templiers. La voler, puis protéger la princesse Anastasia Romanov, va transformer son adieu à la Confrérie en l'épreuve la plus dangereuse de sa vie."
        ],
        "histoirePasse": [
            "Nikolaï Orelov est un Assassin expérimenté mais épuisé, qui a trop vu de camarades mourir pour une cause qu'il ne reconnaît plus. Il négocie son départ de la Confrérie russe en échange d'une dernière mission : infiltrer une place forte templière et y voler une boîte mystérieuse, l'artefact lié aux Isu que Shao Jun avait reçu d'Ezio près de quatre siècles plus tôt. Nikolaï accepte, convaincu que cette ultime tâche achètera la liberté de sa famille.",
            "Le vol tourne mal lorsque les bolcheviks et les Templiers se disputent l'artefact, et Nikolaï se retrouve traqué par tous les camps de la guerre civile. Sa route croise alors celle d'Anastasia Romanov, la jeune grande-duchesse qui a survécu au massacre de sa famille à Iekaterinbourg. Nikolaï la secourt et découvre qu'elle n'est pas une simple fugitive : au contact de la boîte, Anastasia porte en elle des souvenirs et une conscience liés à Shao Jun, comme si l'Assassin chinoise continuait de vivre à travers elle.",
            "Le duo traverse une Russie en feu, de Moscou à Kazan puis vers la Sibérie, poursuivi par les soldats bolcheviques, les agents templiers et les hommes qui veulent s'emparer de la boîte. Anastasia, guidée par les réflexes et la mémoire de Shao Jun, devient peu à peu capable de se défendre comme une Assassin, tandis que Nikolaï, qui voulait fuir la Confrérie, se retrouve à transmettre malgré lui ce qu'il sait à une héritière inattendue du Credo.",
            "Les Templiers finissent par capturer la boîte et par menacer directement la famille de Nikolaï, le forçant à choisir entre sa liberté promise et la vie d'Anastasia. Il comprend alors que l'artefact ne doit tomber ni aux mains de l'Ordre, qui s'en servirait pour dominer, ni être abandonné au chaos de la révolution. Son affrontement final contre les Templiers et leurs alliés du moment le laisse gravement éprouvé, mais il parvient à briser leur emprise sur Anastasia et sur la boîte.",
            "Au dénouement, Nikolaï se sacrifie presque pour offrir une vie libre à Anastasia et protéger les siens, renonçant au départ tranquille qu'il s'était promis. Anastasia, porteuse de l'héritage de Shao Jun, peut disparaître dans l'anonymat et choisir son destin, loin des Romanov, des bolcheviks et des Templiers. Nikolaï, lui, reste marqué par cette dernière mission : il voulait quitter la guerre secrète, mais c'est en la servant une dernière fois qu'il a donné un avenir à sa famille et à la princesse."
        ],
        "histoirePresent": [
            "Dans le présent, les souvenirs de Nikolaï Orelov intéressent directement Abstergo, la façade moderne des Templiers, et son projet Phoenix, qui cherche à exploiter les souvenirs génétiques et les artefacts des Isu pour ses propres fins. La boîte de Shao Jun et le cas d'Anastasia, conscience d'une Assassin du XVIe siècle transmise à une princesse de 1918, représentent pour Abstergo une piste scientifique et stratégique de premier ordre.",
            "Pour les Assassins modernes, relire ces souvenirs est donc une course contre la montre : comprendre ce que la boîte a fait à Anastasia avant qu'Abstergo ne transforme cette découverte en arme. Le récit de 1918 boucle ainsi la trilogie Chronicles, en reliant Shao Jun, Arbaaz Mir et Nikolaï Orelov dans une même guerre secrète dont les échos atteignent directement le présent."
        ],
        "personnagesEtLieux": [
            {
                "nom": "Nikolaï Orelov",
                "role": "Assassin russe désabusé qui veut quitter la Confrérie pour protéger sa famille, chargé d'une dernière mission."
            },
            {
                "nom": "Anastasia Romanov",
                "role": "Grande-duchesse survivante du massacre d'Iekaterinbourg, porteuse de souvenirs liés à Shao Jun via la boîte."
            },
            {
                "nom": "Shao Jun",
                "role": "Assassin chinoise du XVIe siècle dont la conscience et les souvenirs ressurgissent en Anastasia."
            },
            {
                "nom": "Les Templiers de Russie",
                "role": "Agents de l'Ordre qui convoitent la boîte et traquent Nikolaï et Anastasia dans le chaos révolutionnaire."
            },
            {
                "nom": "Iekaterinbourg, Moscou & Kazan",
                "role": "Les villes de la Russie de 1918 traversées par Nikolaï, entre révolution, guerre civile et neige."
            }
        ],
        "presentation": [
            "Assassin's Creed Chronicles: Russia conclut la trilogie Chronicles avec la même formule en 2.5D à défilement latéral, mais dans une tonalité plus sombre et plus tendue. Nikolaï dispose d'armes à feu, d'un grappin et d'outils adaptés à une Russie de 1918 où l'infiltration côtoie les fusillades, les trains blindés et les fuites sous les tirs. Le jeu alterne les phases d'ombre et les séquences de poursuite, et fait même incarner Anastasia, dont les capacités héritées de Shao Jun renouvellent la manière de jouer.",
            "Son style visuel est le plus radical des trois volets : rouge révolutionnaire, noir et blanc cassé, aplats de propagande soviétique, affiches et silhouettes tranchées sur la neige grise. Chaque décor semble tiré d'un placard de 1918, ce qui sert un récit de désillusion et de survie. Dans la saga, Russia boucle le fil de la boîte confiée par Ezio à Shao Jun et relie directement les Chronicles au présent, via Abstergo et son projet Phoenix."
        ],
        "intrigue": [
            "Nikolaï Orelov, Assassin russe désabusé, ne veut plus qu'une chose : quitter la Confrérie et mettre sa famille à l'abri de la révolution. On lui impose une dernière mission, voler aux Templiers une boîte mystérieuse, l'artefact lié aux Isu que Shao Jun avait reçu d'Ezio en 1526. Le vol réussit à peine que les bolcheviks, les Templiers et les factions de la guerre civile se lancent à ses trousses, et Nikolaï comprend que son adieu à la guerre secrète ne sera pas le départ tranquille espéré.",
            "Sa fuite le mène à Anastasia Romanov, survivante du massacre de sa famille à Iekaterinbourg, qu'il secourt et prend sous sa protection. Au contact de la boîte, la jeune princesse révèle des souvenirs et des réflexes qui ne sont pas les siens : la conscience de Shao Jun semble vivre en elle, quatre siècles après la Chine des Ming. Nikolaï, qui voulait abandonner le Credo, devient malgré lui le mentor d'une héritière improvisée, tandis qu'Anastasia apprend à se battre comme une Assassin.",
            "De Moscou à Kazan et vers la Sibérie, le duo échappe aux patrouilles bolcheviques et aux agents templiers qui veulent la boîte et la princesse. Les Templiers finissent par s'emparer de l'artefact et par menacer la famille de Nikolaï, le plaçant devant un choix impossible : sa liberté et les siens, ou la vie d'Anastasia et le secret de Shao Jun. C'est là que le récit bascule, car Nikolaï découvre que fuir la Confrérie ne suffit pas à échapper à ses responsabilités.",
            "Dans l'affrontement final, Nikolaï se sacrifie presque pour briser l'emprise des Templiers, protéger sa famille et offrir à Anastasia une vie libre, loin des Romanov et de la révolution. La princesse disparaît avec l'héritage de Shao Jun en elle, et la boîte échappe durablement à l'Ordre. Nikolaï n'obtient pas la retraite paisible rêvée, mais il gagne l'essentiel : un avenir pour les siens et la certitude d'avoir, une dernière fois, agi selon le Credo."
        ],
        "enjeux": [
            "L'enjeu central est la boîte de Shao Jun, artefact lié aux Isu capable de transmettre souvenirs et conscience d'une personne à une autre, comme le montre le cas d'Anastasia. Entre les mains des Templiers, un tel pouvoir servirait à dominer, à infiltrer ou à effacer des esprits au service de l'Ordre. Nikolaï doit donc empêcher cette capture tout en protégeant une jeune femme qui n'a rien demandé et qui porte en elle quatre siècles d'histoire des Assassins.",
            "L'autre enjeu est humain : Nikolaï veut quitter une Confrérie qui l'a usé, mais la Russie de 1918 ne laisse aucun refuge, ni aux Assassins ni aux Romanov ni aux familles ordinaires. Son parcours pose la question qui traverse toute la trilogie Chronicles : que reste-t-il du Credo quand les empires s'effondrent ? Sa réponse est concrète : protéger les vivants, transmettre ce qu'on sait et refuser que les Templiers profitent du chaos pour imposer leur ordre."
        ],
        "antagonistes": "Les antagonistes principaux sont les Templiers de Russie qui convoitent la boîte de Shao Jun, ainsi que les forces bolcheviques et les factions de la guerre civile qui traquent Nikolaï et Anastasia.",
        "jeuxLies": [
            "chronicles-china",
            "syndicate",
            "rogue"
        ],
        "type": "spin-off"
    },
    {
        "id": "origins",
        "num": "10",
        "categorie": "antiquite",
        "titre": "Assassin's Creed Origins (2017)",
        "anneeSortie": "2017",
        "heros": "Bayek de Siwa & Aya (Amunet)",
        "factionEnnemie": "L'Ordre des Anciens",
        "relique": "La Pomme d'Éden & Le Caveau de Siwa",
        "citation": "« Quand le sommeil prend fin, l'ombre veille. »",
        "epoque": "49–44 av. J.-C. — Égypte Ptolémaïque et Rome",
        "image": "origins",
        "couleurPrincipale": "#f59e0b",
        "couleurSecondaire": "#fde68a",
        "couleurGlow": "rgba(245, 158, 11, 0.25)",
        "contexte": [
            "En 49 av. J.-C., l'Égypte ptolémaïque est déchirée par la guerre civile entre le jeune pharaon Ptolémée XIII et sa sœur Cléopâtre, tandis que Rome étend son ombre sur la Méditerranée.",
            "Dans l'ombre du trône agit l'Ordre des Anciens, une société secrète cherchant à ouvrir les caveaux de la civilisation Isu et à utiliser les Fragments d'Éden pour asseoir son autorité."
        ],
        "histoirePasse": [
            "Bayek de Siwa est le dernier des Medjaÿ, les gardiens traditionnels chargés de protéger le peuple égyptien. Un an plus tôt, des hommes masqués de l'Ordre des Anciens ont enlevé Bayek et son fils Khemu pour forcer Bayek à ouvrir un caveau Isu sous le temple de Siwa ; dans la lutte, Khemu perd tragiquement la vie.",
            "Brisés par le deuil, Bayek et son épouse Aya entreprennent une traque implacable à travers toute l'Égypte — de Siwa à Alexandrie, Memphis et le Fayoum — pour éliminer chacun des membres masqués responsables de la mort de leur fils.",
            "En parallèle, Aya s'allie à Cléopâtre et Apollodorus afin de renverser Ptolémée XIII avec l'appui militaire de Jules César, espérant que Cléopâtre restaurera la justice en Égypte. Mais une fois sur le trône, Cléopâtre trahit ses alliés et s'associe à César et aux chefs de l'Ordre des Anciens (Flavius Metellus et Lucius Septimius), qui s'emparent des artefacts dans le tombeau d'Alexandre le Grand.",
            "Comprenant que le combat pour la liberté doit se mener dans l'ombre face à tous les tyrans, Bayek et Aya renoncent à leur vie de couple en 47 av. J.-C. pour fonder officiellement « Ceux qu'on ne voit pas » — l'ancêtre direct de la Confrérie des Assassins, dont l'emblème naît d'un crâne d'aigle imprimé dans le sable.",
            "Bayek élimine Flavius à Cyrène, tandis qu'Aya prend le nom d'Amunet, gagne Rome, tue Lucius Septimius et participe avec Brutus et Cassius à l'assassinat de Jules César au Sénat le 15 mars 44 av. J.-C."
        ],
        "histoirePresent": [
            "Dans le présent, Layla Hassan, chercheuse chez Abstergo, découvre les momies de Bayek et Aya en Égypte et utilise son Animus portable modifié pour revivre leurs mémoires génétiques.",
            "Prise pour cible par une équipe d'intervention d'Abstergo après sa découverte, Layla est secourue par William Miles et accepte de collaborer avec les Assassins modernes."
        ],
        "personnagesEtLieux": [
            {
                "nom": "Bayek de Siwa",
                "role": "Dernier Medjaÿ d'Égypte et cofondateur de « Ceux qu'on ne voit pas »."
            },
            {
                "nom": "Aya / Amunet",
                "role": "Stratège redoutable, cofondatrice de la Confrérie et figure légendaire à Rome."
            },
            {
                "nom": "Cléopâtre & Jules César",
                "role": "Souverains dont les alliances politiques bouleversent l'Égypte et Rome."
            },
            {
                "nom": "Siwa, Alexandrie, Memphis & Rome",
                "role": "Les déserts, pyramides, cités antiques et le Sénat romain au cœur de l'origine du Credo."
            }
        ],
        "type": "principal",
        "presentation": [
            "Origins est le redémarrage de la saga : après plusieurs épisodes annuels, Ubisoft prend une pause et reconstruit la formule autour d'un vaste monde ouvert, d'un système de combat plus exigeant et d'une progression de personnage assumée. L'Égypte ptolémaïque, du désert de Siwa aux pyramides de Gizeh et aux rues d'Alexandrie, devient un terrain d'exploration où le héros, Bayek, se déplace à cheval, en barque ou avec l'aide de son aigle Senu, qui remplace la vision d'aigle classique.",
            "Le ton est celui d'une tragédie fondatrice. Avant les Assassins et les Templiers, il y a un père et une mère en deuil, et un pays écartelé entre pharaon, Cléopâtre et Rome. Dans la saga, Origins raconte littéralement la naissance de la Confrérie : tout ce que les épisodes précédents tenaient pour acquis, le Credo, la lame secrète, l'emblème, y trouve son origine douloureuse."
        ],
        "intrigue": [
            "Bayek est le dernier Medjaÿ de Siwa, gardien traditionnel du peuple. Un an avant le début du récit, des hommes masqués de l'Ordre des Anciens l'ont enlevé avec son fils Khemu et contraint d'ouvrir un caveau Isu sous le temple de Siwa ; dans la lutte, Khemu est tué, en partie par la main involontaire de son père. Bayek et son épouse Aya se séparent pour traquer chacun les responsables, dont les masques d'animaux hantent leurs cauchemars.",
            "Leur vengeance les mène à travers l'Égypte, de Siwa à Alexandrie, Memphis et le Fayoum. Aya s'allie à Cléopâtre, chassée du trône par son frère Ptolémée XIII, et convainc Bayek de l'aider : en échange, la reine promet justice. Avec l'appui de Jules César, Cléopâtre reprend le pouvoir, mais elle trahit aussitôt ses alliés et s'associe aux chefs de l'Ordre, Flavius Metellus et Lucius Septimius, qui s'emparent d'une Pomme d'Éden dans le tombeau d'Alexandre le Grand.",
            "Bayek et Aya comprennent alors que leur ennemi n'est pas une poignée d'hommes masqués, mais un système : l'Ordre des Anciens, ancêtre des Templiers, qui corrompt tous les pouvoirs, égyptiens comme romains. Pour le combattre, il faut une organisation vouée à protéger le libre arbitre depuis l'ombre. En renonçant à leur vie commune, ils fondent « Ceux qu'on ne voit pas », dont l'emblème naît de l'empreinte d'un crâne d'aigle dans le sable, et posent les premiers préceptes du futur Credo.",
            "Bayek tue Flavius à Cyrène, tandis qu'Aya, devenue Amunet, gagne Rome. Elle y élimine Septimius, puis, le 15 mars 44 av. J.-C., participe avec Brutus et Cassius à l'assassinat de Jules César au Sénat, devenu dictateur et proche de l'Ordre. La Confrérie est née, mais au prix du couple qui l'a fondée, séparé pour toujours entre l'Égypte et Rome."
        ],
        "enjeux": [
            "L'Ordre des Anciens cherche les caveaux et les Fragments d'Éden, dont la Pomme, pour asseoir un contrôle durable sur l'Égypte puis sur Rome. Face à lui, il n'existe encore aucune Confrérie : l'enjeu est donc de savoir si une résistance peut naître avant que l'Ordre ne verrouille le monde antique. La réponse de Bayek et Aya, créer une fraternité de l'ombre dévouée au peuple plutôt qu'à un trône, structure toute la guerre qui traversera ensuite la saga.",
            "Pour Bayek, l'enjeu est de transformer un deuil en mission sans devenir le monstre qu'il traque ; pour Aya, de dépasser la vengeance pour penser en fondatrice. Leur sacrifice personnel, renoncer l'un à l'autre, donne au Credo sa dimension tragique originelle : protéger la liberté des autres exige de renoncer à une part de la sienne."
        ],
        "antagonistes": "L'Ordre des Anciens, mené par Flavius Metellus et Lucius Septimius, qui a fait tuer Khemu et corrompt l'Égypte comme Rome, avec Cléopâtre et Jules César en alliés politiques de circonstance.",
        "jeuxLies": [
            "odyssey",
            "valhalla",
            "mirage"
        ]
    },
    {
        "id": "odyssey",
        "num": "11",
        "categorie": "antiquite",
        "titre": "Assassin's Creed Odyssey (2018)",
        "anneeSortie": "2018",
        "heros": "Kassandra / Alexios",
        "factionEnnemie": "Le Culte de Kosmos",
        "relique": "La Lance Brisée de Léonidas & Le Bâton d'Hermès",
        "citation": "« Ce que l'on choisit d'être pèse plus lourd que le sang qui coule dans nos veines. »",
        "epoque": "431–422 av. J.-C. — Grèce Antique (Guerre du Péloponnèse)",
        "image": "odyssey",
        "couleurPrincipale": "#0ea5e9",
        "couleurSecondaire": "#f59e0b",
        "couleurGlow": "rgba(14, 165, 233, 0.25)",
        "contexte": [
            "En 431 av. J.-C., la Grèce antique est ravagée par la guerre du Péloponnèse opposant Athènes (Ligue de Délos) et Sparte (Ligue du Péloponnèse).",
            "Dans l'ombre de ce conflit, une organisation secrète et fanatique, le Culte de Kosmos, manipule les dirigeants, entretient la guerre et pourchasse les lignées possédant un fort héritage Isu."
        ],
        "histoirePasse": [
            "Dix-sept ans plus tôt à Sparte, l'enfant Kassandra (ou Alexios selon le choix du joueur) a été précipité du haut du mont Taygète par son père adoptif Nikolaus sur ordre de l'Oracle de Delphes manipulé par le Culte. Ayant survécu grâce à la Lance brisée de son grand-père Léonidas Ier, le héros grandit sur l'île de Céphalonie en devenant un misthios (mercenaire).",
            "Engagé pour éliminer Nikolaus, le misthios prend la mer sur son navire l'Adrestia à travers la mer Égée, croisant des figures célèbres telles qu'Hérodote, Périclès, Socrate, Alcibiade et Brasidas. Il découvre que le Culte de Kosmos a brisé sa famille et transformé son frère ou sa sœur survivant en arme vivante sous le nom de Deimos.",
            "Tout en démantelant les branches du Culte de Kosmos et en retrouvant sa mère Myrrine, le héros apprend la vérité sur sa naissance : son père biologique est le philosophe Pythagore, et son sang possède une concentration exceptionnelle d'ADN Isu.",
            "Pythagore le mène jusqu'à l'entrée de la cité engloutie de l'Atlantide et lui transmet le Bâton d'Hermès Trismégiste, un artefact Isu qui confère l'immortalité à son porteur tant qu'il le détient.",
            "Après avoir mis fin aux plans du Culte de Kosmos et scellé l'Atlantide, le héros traverse plus de deux millénaires d'histoire humaine grâce au Bâton d'Hermès jusqu'à l'époque contemporaine."
        ],
        "histoirePresent": [
            "Dans le présent, Layla Hassan — devenue membre des Assassins — retrouve l'entrée de l'Atlantide grâce aux mémoires du misthios.",
            "Le héros lui apparaît en personne à l'époque moderne et lui remet le Bâton d'Hermès Trismégiste afin qu'elle préserve l'équilibre entre l'ordre et le chaos avant de s'éteindre paisiblement."
        ],
        "personnagesEtLieux": [
            {
                "nom": "Kassandra / Alexios",
                "role": "Mercenaire spartiate porteur de la Lance de Léonidas et gardien millénaire du Bâton d'Hermès."
            },
            {
                "nom": "Deimos",
                "role": "Frère ou sœur du héros, façonné par le Culte de Kosmos pour devenir son champion."
            },
            {
                "nom": "Pythagore & Hérodote",
                "role": "Guides intellectuels et historiques qui accompagnent la quête du héros."
            },
            {
                "nom": "Céphalonie, Athènes, Sparte & L'Atlantide",
                "role": "La mer Égée, les cités-États grecques et la cité mythique des Isu."
            }
        ],
        "type": "principal",
        "presentation": [
            "Odyssey pousse la formule inaugurée par Origins jusqu’au jeu de rôle assumé : on incarne Kassandra ou Alexios, mercenaire spartiate surnommé le misthios, et l’on choisit ses répliques, ses alliances, ses romances et parfois le sort de personnages entiers. Combats aux capacités spectaculaires, niveaux, équipements, chasse aux mercenaires rivaux, batailles de conquête entre Athènes et Sparte et navigation à bord de l’Adrestia composent un immense terrain d’aventure, bien avant la naissance officielle de la Confrérie des Assassins.",
            "Son ton est le plus lumineux et le plus épique de la saga : mer Égée turquoise, îles ensoleillées, cités de marbre, humour des compagnons et rencontres avec Socrate, Alcibiade ou Hérodote. Sous cette carte postale antique, le jeu raconte pourtant une tragédie familiale et une guerre manipulée. C’est l’épisode le plus éloigné dans le passé, celui où mythes grecs, monstres légendaires et technologie des Isu se confondent presque complètement."
        ],
        "intrigue": [
            "Enfant d’une famille spartiate prestigieuse, Kassandra — héroïne canonique — est précipitée du mont Taygète après une prophétie de l’Oracle de Delphes : son frère nouveau-né serait appelé à détruire Sparte, et elle tente de le sauver. Elle survit grâce à la lance brisée de son grand-père Léonidas, grandit loin des siens à Céphalonie et devient mercenaire. Un contrat la charge d’assassiner Nikolaos, le père adoptif qui l’avait jetée du haut de la falaise, mais cette mission révèle surtout qu’une organisation secrète, le Culte de Kosmos, tire les fils de la guerre du Péloponnèse et cherche à éliminer sa lignée.",
            "De port en port, le misthios démantèle les branches du Culte, croise Périclès dans une Athènes frappée par la peste, sert tantôt Athènes tantôt Sparte et découvre que l’enfant tombé du Taygète a survécu : élevé par le Culte, il est devenu Deimos, son champion fanatique, persuadé que sa famille l’a abandonné. La recherche de leur mère Myrrine, devenue dirigeante à Naxos, transforme la vendetta en tentative de reconstruction familiale, tandis que le père biologique de Kassandra, Pythagore, l’attend près de l’Atlantide engloutie.",
            "Pythagore lui confie le Bâton d’Hermès Trismégiste, artefact Isu qui rend son porteur immortel, à charge de sceller l’Atlantide et de veiller sur l’équilibre entre ordre et chaos. Parallèlement, Kassandra démasque l’Ombre de Kosmos, la dirigeante suprême du Culte cachée au cœur du pouvoir athénien, et peut, selon les choix du joueur, sauver Deimos et réunir sa famille ou assister à sa disparition définitive. La guerre entre cités, elle, continue sans que les Grecs sachent qui l’a attisée.",
            "Des siècles plus tard, Kassandra traverse l’Histoire, toujours gardienne du Bâton, jusqu’à rencontrer Layla Hassan à l’entrée de l’Atlantide. Elle lui transmet l’artefact et sa mission, puis s’éteint enfin, libérée d’une vie de plus de deux mille ans. Le passage de relais relie directement Odyssey à la trilogie moderne de Layla et prépare les événements de Valhalla."
        ],
        "enjeux": [
            "Le Culte de Kosmos est l’ancêtre spirituel des Templiers : il ne cherche pas seulement la victoire d’Athènes ou de Sparte, mais le contrôle des cités grecques par la peur, les prophéties truquées et une guerre perpétuelle qui justifie son emprise. Il traque les descendants à forte concentration d’ADN Isu, capables d’utiliser les artefacts des Précurseurs, pour en faire des armes ou les éliminer. Kassandra, Deimos et Myrrine sont au centre de ce projet, bien avant que les mots Assassin et Templier n’existent.",
            "Pour l’héroïne, l’enjeu est double : empêcher le Culte de s’emparer de l’Atlantide et de ses secrets, et décider ce que vaut une famille brisée par le fanatisme. La lance de Léonidas fait d’elle une guerrière surhumaine, le Bâton d’Hermès une gardienne condamnée à survivre à tous ceux qu’elle aime. Sa victoire n’est donc pas seulement militaire : elle accepte une solitude millénaire pour que ni le Culte ni ses héritiers ne mettent la main sur le pouvoir des Isu."
        ],
        "antagonistes": "Le Culte de Kosmos et son Ombre cachée à Athènes, son champion Deimos, frère ou sœur du héros retourné contre sa famille, ainsi que ses agents Elpenor et Chrysis qui manipulent prophéties et dirigeants grecs.",
        "jeuxLies": [
            "origins",
            "valhalla"
        ]
    },
    {
        "id": "valhalla",
        "num": "12",
        "categorie": "vikings-bagdad",
        "titre": "Assassin's Creed Valhalla (2020)",
        "anneeSortie": "2020",
        "heros": "Eivor Varinsdottir",
        "factionEnnemie": "L'Ordre des Anciens & Rivalités Royales",
        "relique": "Le Temple d'Yggdrasil & La Pomme d'Éden",
        "citation": "« La gloire ne vaut rien si elle exige de trahir les siens. »",
        "epoque": "873–878 — Âge des Vikings (Norvège et Angleterre)",
        "image": "valhalla",
        "couleurPrincipale": "#34d399",
        "couleurSecondaire": "#60a5fa",
        "couleurGlow": "rgba(52, 211, 153, 0.24)",
        "contexte": [
            "À la fin du IXe siècle, les clans vikings quittent la Norvège pour explorer, piller et s'installer en Angleterre, alors morcelée entre plusieurs royaumes anglo-saxons (Wessex, Mercie, Est-Anglie, Northumbrie).",
            "Dans ce monde en mutation, « Ceux qu'on ne voit pas » traquent l'Ordre des Anciens qui infiltre les royaumes anglais, tandis que d'anciens souvenirs Isu refont surface sous forme de visions mythologiques nordiques."
        ],
        "histoirePasse": [
            "En Norvège, le jeune Eivor voit ses parents massacrés lors d'un raid mené par Kjotve le Cruel après que le roi Styrbjorn a choisi la paix. Recueilli par Styrbjorn, Eivor grandit aux côtés de son frère adoptif Sigurd au sein du clan du Grand Corbeau.",
            "En 873, après avoir vaincu Kjotve avec l'aide de Sigurd et de deux membres de « Ceux qu'on ne voit pas » — Basim Ibn Ishaq et Hytham —, Eivor et Sigurd refusent de se soumettre au roi Harald et conduisent leur clan en Angleterre, où ils fondent la colonie de Ravensthorpe.",
            "Tandis qu'Eivor forge des alliances à travers l'Angleterre et élimine les membres de l'Ordre des Anciens, Sigurd est capturé par la paladine Fulke et convaincu de son origine divine. Parallèlement, Eivor vit des visions d'Asgard et de Jötunheim révélant que les dieux nordiques étaient des Isu ayant réincarné leur conscience dans l'humanité : Eivor est la réincarnation d'Odin, Sigurd celle de Tyr et Basim celle de Loki.",
            "En Norvège, dans le temple d'Yggdrasil, Basim attaque Eivor et Sigurd pour venger son fils Fenrir ; Eivor et Sigurd parviennent à piéger Basim dans la machine Yggdrasil, et Eivor rejette définitivement l'emprise d'Odin.",
            "En Angleterre, après la bataille de Chippenham contre le roi Alfred le Grand du Wessex, Eivor découvre qu'Alfred était le Grand Maître secret qui a volontairement laissé Eivor détruire l'Ordre des Anciens corrompu pour fonder un nouvel ordre universel : les Templiers."
        ],
        "histoirePresent": [
            "Dans le présent, le champ magnétique terrestre s'emballe suite aux événements de 2012. Layla Hassan se rend en Norvège avec le Bâton d'Hermès et entre dans le réseau Yggdrasil.",
            "Layla y rejoint l'entité numérique de Desmond (« le Lecteur ») pour stabiliser la planète, mais laisse tomber le Bâton d'Hermès : Basim (Loki) le saisit, régénère son corps et revient à la vie à l'époque moderne."
        ],
        "personnagesEtLieux": [
            {
                "nom": "Eivor Varinsdottir",
                "role": "Guerrière viking du clan du Grand Corbeau et réincarnation d'Odin qui choisit son clan plutôt que son destin divin."
            },
            {
                "nom": "Sigurd Styrbjornsson",
                "role": "Frère adoptif d'Eivor et réincarnation de Tyr, obsédé par sa nature divine."
            },
            {
                "nom": "Basim Ibn Ishaq",
                "role": "Assassin mystérieux et réincarnation de Loki animé par la vengeance."
            },
            {
                "nom": "Alfred le Grand",
                "role": "Roi du Wessex et fondateur visionnaire de l'Ordre des Templiers."
            },
            {
                "nom": "Norvège, Ravensthorpe & L'Angleterre Anglo-Saxonne",
                "role": "Les fjords enneigés et les royaumes anglais du IXe siècle."
            }
        ],
        "type": "principal",
        "presentation": [
            "Valhalla fait d’Eivor, guerrière ou guerrier du clan du Grand Corbeau, le centre d’une conquête à construire : on fonde Ravensthorpe en Angleterre, on l’agrandit bâtiment après bâtiment, on mène des raids fluviaux pour la ravitailler et l’on scelle des alliances comté après comté, chaque région formant son propre arc narratif. Le combat, brutal et rapproché, mêle haches, boucliers et capacités, tandis que l’infiltration sociale et la lame secrète marquent un retour partiel aux racines de la série.",
            "C’est l’épisode le plus vaste et le plus mélancolique de la trilogie antique : fjords norvégiens, brumes anglaises, monastères pillés, poésie scaldique et visions d’Asgard où la mythologie nordique recouvre la vérité des Isu. Il conclut l’arc moderne de Layla Hassan commencé dans Origins et Odyssey, tout en racontant la naissance, presque accidentelle, de l’Ordre des Templiers tel qu’on le connaîtra ensuite."
        ],
        "intrigue": [
            "Enfant, Eivor voit ses parents tués par Kjotve le Cruel, puis grandit auprès de Sigurd, fils du roi Styrbjorn, comme sa sœur ou son frère de cœur. Devenue guerrière redoutée, elle venge enfin sa famille avec l’aide de Sigurd revenu de voyage accompagné de Basim et Hytham, deux membres de Ceux qu’on ne voit pas. Mais quand Harald unifie la Norvège et exige la soumission des clans, Sigurd et Eivor refusent de plier : ils embarquent leur peuple vers l’Angleterre et fondent Ravensthorpe sur les ruines d’un ancien camp.",
            "Eivor parcourt alors les royaumes anglo-saxons pour nouer des alliances, régler des successions et éliminer en secret les membres de l’Ordre des Anciens, ancêtre des Templiers infiltré dans les cours d’Angleterre. Sigurd, lui, s’éloigne : capturé et torturé par la paladine Fulke, il se persuade d’être un dieu réincarné. Les visions d’Eivor confirment une vérité vertigineuse : certains Isu ont encodé leur conscience pour renaître dans des humains — Eivor porte Odin, Sigurd porte Tyr, et Basim porte Loki, revenu pour venger son fils Fenrir.",
            "En Norvège, dans le temple d’Yggdrasil, la machine qui devait offrir l’immortalité aux Isu, Basim attaque Eivor et Sigurd ; ils parviennent à l’y emprisonner, et Eivor choisit définitivement son clan et sa vie humaine contre les promesses d’Odin. De retour en Angleterre, après l’affrontement avec le Wessex d’Alfred le Grand, elle découvre qu’Alfred était le Grand Maître de l’Ordre des Anciens : dégoûté par sa corruption, il l’a laissée le détruire pour fonder, à partir de ses cendres, un ordre nouveau et universel, celui des Templiers.",
            "Dans le présent, Layla Hassan, porteuse du Bâton d’Hermès transmis par Kassandra, entre dans le réseau d’Yggdrasil pour empêcher une catastrophe magnétique héritée de 2012. Elle y rejoint le Lecteur, conscience de Desmond Miles, et stabilise la planète au prix de sa vie terrestre. En lâchant le Bâton, elle permet à Basim, prisonnier de la machine depuis plus de mille ans, de régénérer son corps et de revenir dans le monde moderne, libre et toujours animé par la vengeance de Loki."
        ],
        "enjeux": [
            "L’Ordre des Anciens veut contrôler l’Angleterre morcelée en plaçant ses membres auprès des rois et des évêques ; Ceux qu’on ne voit pas, ancêtres des Assassins, le traquent sans encore porter le nom de Confrérie. Le paradoxe de Valhalla est que détruire l’Ordre sert le dessein de son propre Grand Maître : Alfred transforme une secte corrompue en Templiers, plus disciplinés et plus durables. La victoire d’Eivor prépare donc, malgré elle, l’ennemi des siècles suivants.",
            "L’autre enjeu est intérieur et cosmique : les réincarnations Isu menacent de dévorer l’identité de leurs hôtes. Odin veut reprendre le corps d’Eivor, Loki celui de Basim, et Yggdrasil offre une immortalité qui est une prison. Eivor gagne en refusant la divinité pour rester humaine, tandis que Layla se sacrifie pour l’équilibre du monde. Mais ce sacrifice libère Basim : le passé des Isu, loin d’être clos, entre de plain-pied dans le présent."
        ],
        "antagonistes": "Kjotve le Cruel, assassin des parents d’Eivor, la paladine Fulke qui brise Sigurd, les membres de l’Ordre des Anciens infiltrés en Angleterre, leur Grand Maître secret Alfred le Grand, et Basim, porteur de Loki venu accomplir sa vengeance.",
        "jeuxLies": [
            "odyssey",
            "mirage",
            "origins"
        ]
    },
    {
        "id": "mirage",
        "num": "13",
        "categorie": "vikings-bagdad",
        "titre": "Assassin's Creed Mirage (2023)",
        "anneeSortie": "2023",
        "heros": "Basim Ibn Ishaq",
        "factionEnnemie": "L'Ordre des Anciens à Bagdad",
        "relique": "Le Disque Mémoriel Isu d'Alamut",
        "citation": "« Dans le sable et l'ombre se cachent parfois les vérités que l'on redoute le plus. »",
        "epoque": "861 — Âge d'Or Islamique (Bagdad et Alamut)",
        "image": "mirage",
        "couleurPrincipale": "#fbbf24",
        "couleurSecondaire": "#38bdf8",
        "couleurGlow": "rgba(251, 191, 36, 0.25)",
        "contexte": [
            "En 861, douze ans avant les événements de Valhalla, Bagdad est au sommet de l'âge d'or islamique sous le califat abbasside : une métropole cosmopolite de sciences, de commerce et de savoir, mais rongée par la corruption politique et l'infiltration de l'Ordre des Anciens.",
            "Dans les montagnes de Perse se dresse la forteresse d'Alamut, quartier général discret de « Ceux qu'on ne voit pas »."
        ],
        "histoirePasse": [
            "Basim Ibn Ishaq est un jeune voleur agile des rues d'Anbar, près de Bagdad, accompagné de son amie d'enfance Nehal. Depuis des années, il est hanté par des cauchemars récurrents où un djinn monstrueux et enflammé le poursuit.",
            "Cherchant à prouver sa valeur auprès de « Ceux qu'on ne voit pas », Basim s'infiltre dans le palais d'hiver du calife al-Mutawakkil pour voler un coffre contenant un disque mémoriel Isu. Surpris par le calife, Basim voit Nehal tuer le souverain pour le sauver ; lors de la répression qui suit à Anbar, Basim est secouru par Roshan, une Maître Assassin.",
            "Roshan emmène Basim à la forteresse d'Alamut pour le former au parkour, à l'infiltration et aux préceptes du Credo. Devenu Assassin, Basim retourne à Bagdad pour traquer et éliminer les membres de l'Ordre des Anciens dissimulés dans les quatre quartiers de la capitale.",
            "Après avoir éliminé les chefs de l'Ordre jusqu'à la courtisane Qabiha — qui comprend la nature singulière de Basim avant d'être tuée par Roshan —, Basim retourne à Alamut malgré l'opposition de son mentor, qu'il vainc en duel.",
            "Dans le temple Isu enfoui sous Alamut, Basim découvre la vérité : Nehal n'a jamais existé en tant qu'être séparé mais était une projection de son esprit, et le djinn de ses cauchemars était le souvenir refoulé de sa vie antérieure d'Isu — Loki — emprisonné et torturé. En acceptant ses souvenirs de Loki, Basim fusionne avec sa véritable identité."
        ],
        "histoirePresent": [
            "Les souvenirs de Basim sont explorés à l'époque moderne afin de comprendre l'éveil progressif de Loki en lui et les événements qui ont façonné sa personnalité avant son arrivée en Norvège et en Angleterre."
        ],
        "personnagesEtLieux": [
            {
                "nom": "Basim Ibn Ishaq",
                "role": "Jeune voleur de Bagdad devenu Assassin puis réconcilié avec sa mémoire d'Isu Loki."
            },
            {
                "nom": "Roshan",
                "role": "Maître Assassin exigeante et protectrice qui forme Basim à Alamut."
            },
            {
                "nom": "Nehal",
                "role": "Compagne d'enfance de Basim, révélée comme une manifestation de sa propre conscience."
            },
            {
                "nom": "Bagdad & Alamut",
                "role": "La cité ronde abbasside et la forteresse montagneuse des Assassins."
            }
        ],
        "type": "principal",
        "presentation": [
            "Mirage est un retour délibéré aux sources : après trois immenses jeux de rôle, la série resserre son cadre sur Bagdad au IXe siècle et remet la furtivité, le parkour et l’assassinat ciblé au premier plan, dans l’esprit du premier Assassin’s Creed. Basim, jeune voleur devenu membre de Ceux qu’on ne voit pas, s’infiltre par les toits, se fond dans la foule, use d’outils variés et enchaîne les éliminations grâce à sa concentration d’Assassin, sans niveaux ni montagnes d’équipement à gérer.",
            "Plus court et plus dense, le jeu mise sur l’atmosphère : cité ronde abbasside en plein âge d’or, souks, palais, bibliothèques et quartiers contrastés, le tout porté par un récit intimiste d’apprentissage. C’est à la fois un hommage aux débuts de la saga et le portrait de jeunesse de Basim, personnage clé de Valhalla, dont on découvre ici les blessures, les cauchemars et le secret bien avant son arrivée en Angleterre."
        ],
        "intrigue": [
            "À Anbar, près de Bagdad, Basim survit de petits vols aux côtés de Nehal, son amie d’enfance, tout en rêvant de rejoindre Ceux qu’on ne voit pas. Hanté depuis toujours par des cauchemars où un djinn de flammes le poursuit, il s’infiltre dans le palais d’hiver du calife pour y dérober un coffre contenant un disque mémoriel Isu. L’expédition tourne au drame : le calife est tué, la répression s’abat sur Anbar et Basim, en fuite, est recueilli par Roshan, Maître Assassin qui l’emmène à la forteresse d’Alamut.",
            "Formé au Credo, au parkour et à l’assassinat, Basim revient à Bagdad pour démanteler l’Ordre des Anciens, qui a infiltré la capitale abbasside à travers ses administrations, ses marchés, sa garde et sa cour. Chaque cible éliminée lève un coin du voile sur un complot visant un artefact enfoui sous Alamut, mais aussi sur l’obsession de l’Ordre pour Basim lui-même. La courtisane Qabiha, l’une des dirigeantes de l’Ordre, semble en savoir plus long sur sa nature que ses propres mentors, et Roshan lui interdit de chercher plus loin.",
            "Refusant d’obéir, Basim retourne à Alamut, affronte Roshan en duel et pénètre dans le temple Isu scellé sous la forteresse. Il y découvre la vérité : Nehal n’a jamais été une personne distincte, mais une projection de son esprit, la part de lui-même qui cherchait à se souvenir. Le djinn de ses cauchemars est le souvenir refoulé de Loki, Isu emprisonné et torturé par les siens, dont la conscience a été encodée pour renaître en Basim. En acceptant ces souvenirs, il cesse de fuir ce qu’il est.",
            "Basim quitte alors Alamut réconcilié avec sa double nature, humain et réincarnation de Loki, décidé à retrouver ceux qui l’ont jadis enchaîné. Le jeune voleur idéaliste a disparu : c’est l’homme énigmatique et patient que l’on retrouvera, douze ans plus tard, aux côtés de Sigurd en Norvège, puis emprisonné dans Yggdrasil, puis libéré dans le monde moderne à la fin de Valhalla."
        ],
        "enjeux": [
            "À Bagdad, l’Ordre des Anciens, ancêtre des Templiers, cherche à s’emparer des secrets Isu enfouis sous Alamut et à étendre son contrôle sur le califat abbasside par la corruption et l’intimidation. Ceux qu’on ne voit pas défendent l’équilibre inverse : que ce savoir reste caché et que les hommes restent libres de leurs choix. La guerre se joue donc dans l’ombre d’une capitale de science et de commerce, où chaque assassinat de Basim affaiblit l’emprise de l’Ordre sur un quartier de la ville.",
            "Pour Basim, l’enjeu dépasse la mission : il veut prouver sa valeur, comprendre ses cauchemars et savoir pourquoi l’Ordre le traque. La réponse est un artefact vivant, lui-même. En embrassant la mémoire de Loki, il gagne une identité et une puissance nouvelles, mais perd l’innocence du Credo qu’on lui avait enseigné : sa quête personnelle de vengeance contre les Isu qui l’ont torturé passera désormais avant tout, avec les conséquences que Valhalla révélera."
        ],
        "antagonistes": "Les chefs de l’Ordre des Anciens à Bagdad, dont la courtisane Qabiha qui connaît le secret de Basim, et leurs agents infiltrés dans l’administration, le commerce et la garde du califat abbasside.",
        "jeuxLies": [
            "valhalla",
            "ac1",
            "origins"
        ]
    },
    {
        "id": "shadows",
        "num": "14",
        "categorie": "japon",
        "titre": "Assassin's Creed Shadows (2025)",
        "anneeSortie": "2025",
        "heros": "Fujibayashi Naoe & Yasuke",
        "factionEnnemie": "Le Shinbakufu & factions occultes",
        "relique": "Le Coffre Sacré d'Iga & Reliques Anciennes",
        "citation": "« L'ombre frappe sans bruit, mais la justice laisse une empreinte durable. »",
        "epoque": "1579–1582 — Japon Féodal / Fin de l'ère Sengoku (Iga, Kyoto, Osaka, Azuchi)",
        "image": "shadows",
        "couleurPrincipale": "#e11d48",
        "couleurSecondaire": "#fca5a5",
        "couleurGlow": "rgba(225, 29, 72, 0.28)",
        "contexte": [
            "À la fin du XVIe siècle, le Japon traverse la fin sanglante de la période Sengoku, marquée par les guerres civiles entre seigneurs féodaux (daimyos). Le puissant Oda Nobunaga mène une campagne militaire implacable pour unifier l'archipel.",
            "Dans l'ombre de cette guerre d'unification et de l'arrivée des commerçants et missionnaires européens, des factions occultes et l'Ordre des Templiers convoitent des reliques anciennes cachées au Japon."
        ],
        "histoirePasse": [
            "En 1581, les armées d'Oda Nobunaga envahissent et ravagent la province montagneuse d'Iga, berceau des clans shinobi. La jeune shinobi Fujibayashi Naoe, formée par son père Fujibayashi Nagato, voit son village détruit et son père mortellement blessé en protégeant un coffre mystérieux confié à leur lignée. Héritière d'une lame secrète et d'un grappin, Naoe jure de retrouver le coffre et d'éliminer les figures masquées responsables : le Shinbakufu.",
            "Parallèlement, Yasuke, un guerrier d'origine africaine arrivé au Japon aux côtés des jésuites portugais, attire l'attention d'Oda Nobunaga par sa stature, sa force et son esprit. Devenu samouraï au service direct de Nobunaga et formé aux arts martiaux japonais, Yasuke participe aux campagnes du seigneur tout en découvrant progressivement les complots occultes qui entourent les clans et les émissaires étrangers.",
            "D'abord opposés par la tragédie d'Iga et l'incident du temple Honnō-ji qui entraîne la chute d'Oda Nobunaga en 1582, Naoe et Yasuke comprennent qu'ils font face au même ennemi caché.",
            "Ils unissent leurs talents complémentaires : Naoe incarne la furtivité, l'infiltration nocturne et l'agilité des shinobi, tandis que Yasuke apporte la puissance frontale, la maîtrise des armes lourdes et le code d'honneur du samouraï.",
            "Ensemble, ils bâtissent un réseau d'alliés et d'éclaireurs à travers les provinces du Japon central, traquent un à un les membres du Shinbakufu et des Templiers et refondent la Confrérie des Assassins du Japon (Kakushiba Ikki) pour protéger l'équilibre du pays."
        ],
        "histoirePresent": [
            "Dans le présent, la plateforme Animus Hub permet d'explorer les séquences mémorielles et anomalies liées à cette époque charnière de l'histoire japonaise."
        ],
        "personnagesEtLieux": [
            {
                "nom": "Fujibayashi Naoe",
                "role": "Shinobi agile d'Iga équipée d'une lame secrète et d'un grappin, portée par sa promesse."
            },
            {
                "nom": "Yasuke",
                "role": "Samouraï puissant au service d'Oda Nobunaga qui rejoint le combat pour la justice."
            },
            {
                "nom": "Oda Nobunaga",
                "role": "Daimyo ambitieux dont la campagne d'unification bouleverse le Japon féodal."
            },
            {
                "nom": "Iga, Kyoto, Osaka & Azuchi",
                "role": "Les provinces montagneuses, temples, châteaux et cités du Japon de l'ère Sengoku."
            }
        ],
        "type": "principal",
        "presentation": [
            "Shadows transporte la saga dans le Japon de la fin de l’ère Sengoku et repose sur un duo complémentaire que l’on incarne en alternance : Fujibayashi Naoe, shinobi d’Iga experte en infiltration, escalade au grappin et assassinats silencieux, et Yasuke, samouraï d’origine africaine au service d’Oda Nobunaga, taillé pour le combat frontal et les armes lourdes. Éclaireurs, réseau d’alliés, cachette à aménager et provinces centrales à explorer structurent cette chasse aux cibles masquées.",
            "Le ton mêle drame historique et récit de vengeance : châteaux, temples et villages traversés par des saisons dynamiques qui modifient le paysage et les possibilités d’approche, de la neige hivernale aux pluies qui couvrent les pas. C’est l’épisode longtemps attendu au Japon, qui oppose deux visions du pays en train de s’unifier : celle, clandestine et libre, des clans d’Iga, et celle, hiérarchique et conquérante, des grands seigneurs de guerre."
        ],
        "intrigue": [
            "En 1579, Yasuke arrive au Japon avec des missionnaires jésuites portugais et attire l’attention d’Oda Nobunaga, le daimyo qui entreprend d’unifier l’archipel par le fer. Impressionné par sa stature et son esprit, Nobunaga le prend à son service et en fait un samouraï. Deux ans plus tard, ses armées envahissent la province d’Iga, berceau des clans shinobi : Naoe, formée par son père Fujibayashi Nagato, voit son village détruit et son père tué par des assaillants masqués, le Shinbakufu, venus voler un coffre mystérieux confié depuis des générations à sa lignée.",
            "Survivante, Naoe hérite de la lame secrète de son père et jure de retrouver le coffre et d’éliminer un à un les membres du Shinbakufu. Sa traque la mène à travers les provinces du centre du Japon, où elle se constitue un réseau d’alliés et d’éclaireurs. Yasuke, de son côté, sert Nobunaga jusqu’à la chute de celui-ci lors de l’incident du temple Honnō-ji en 1582, et découvre que des complots occultes, impliquant aussi des étrangers, se trament derrière les guerres des daimyos.",
            "D’abord ennemis — elle est la shinobi d’Iga, il est l’homme de Nobunaga qui a ravagé sa terre — Naoe et Yasuke finissent par comprendre qu’ils poursuivent le même adversaire caché. Leur alliance repose sur leurs différences : elle frappe depuis l’ombre et les toits, lui avance au grand jour, en armure, fidèle à un code d’honneur qu’il doit réinterpréter loin de son maître disparu. Ensemble, ils remontent la piste du Shinbakufu et comprennent que la vengeance de Naoe n’est qu’une partie d’un dessein plus vaste visant le contrôle du Japon.",
            "Au fil de leur campagne, le duo pose les fondations du Kakushiba Ikki, la Confrérie des Assassins du Japon, destinée à protéger l’équilibre du pays contre ceux qui veulent le dominer dans l’ombre. Le démantèlement du Shinbakufu ne referme pourtant pas toutes les questions : le coffre d’Iga, son lien avec les anciens artefacts et le sort de la famille de Naoe continuent de hanter les deux héros, dont le combat pour un Japon libre ne fait que commencer."
        ],
        "enjeux": [
            "Le Shinbakufu incarne, au Japon, la logique des Templiers : des figures masquées infiltrées parmi les puissants, prêtes à sacrifier villages et clans pour s’emparer d’une relique ancienne et orienter l’unification du pays à leur profit, en lien avec des intérêts étrangers. Face à eux, Naoe et Yasuke fondent une Confrérie japonaise fidèle à l’idéal assassin : empêcher qu’un pouvoir occulte confisque la liberté des hommes sous prétexte d’ordre et de paix.",
            "Pour Naoe, l’enjeu est de transformer une vengeance personnelle — venger son père et Iga — en cause plus grande qu’elle, sans renier sa promesse. Pour Yasuke, étranger devenu samouraï, il s’agit de trouver sa place et son honneur après la mort de Nobunaga, et de choisir qui il sert vraiment. Le coffre mystérieux, lié aux secrets des Isu, cristallise ces destins : entre de mauvaises mains, il peut devenir l’instrument d’une domination durable sur le Japon."
        ],
        "antagonistes": "Le Shinbakufu, groupe de figures masquées qui a tué le père de Naoe et volé le coffre d’Iga, ses alliés parmi les puissants et les étrangers, avec Oda Nobunaga en adversaire d’abord, avant sa chute à Honnō-ji.",
        "jeuxLies": [
            "mirage",
            "syndicate"
        ]
    }
];

// RECITS : un objet { } dont chaque cle est l'id d'un jeu ("ac1", "ac2"...)
// et dont la valeur est une liste de paragraphes : le recit raconte du jeu,
// affiche dans la section "4. Le Recit" de la fiche.
/* Récits racontés des 19 jeux : comme si on revivait chaque jeu, du début à la fin */
const RECITS = {
    "ac1": [
        "En 2012, Desmond Miles, barman qui a fui la Confrérie des Assassins, est enlevé par Abstergo et forcé de revivre, dans l'Animus, les souvenirs de son ancêtre Altaïr Ibn-La'Ahad. Nous sommes en 1191, pendant la troisième croisade, en Terre sainte. Altaïr est le meilleur Assassin de Masyaf, mais aussi le plus arrogant. Sous le Temple de Salomon, à Jérusalem, il brise les trois principes du Credo : il tue un innocent, il se fait repérer et il met la Confrérie en danger. Il voulait s'emparer seul d'un trésor gardé par les Templiers et affronter leur maître, Robert de Sable. L'échec est humiliant, un frère d'armes meurt, un autre est mutilé, et les Templiers attaquent Masyaf. Al Mualim, le mentor, punit Altaïr de la pire façon pour lui : il le rétrograde au rang de novice, lui retire ses armes et son honneur, et lui impose de repartir de zéro.",
        "Pour se racheter, Altaïr doit éliminer neuf hommes puissants répartis entre Damas, Acre et Jérusalem : marchands d'armes, esclavagiste, chef de garnison, médecin fou, régent, érudit, seigneur croisé, inquisiteur et, au sommet, Robert de Sable. Chaque ville est une plongée dans la guerre : rues bondées, gardes nerveux, appels à la prière, odeur de poussière et de sang. Altaïr observe, écoute, vole des informations, puis frappe en pleine lumière avant de disparaître sur les toits. Mais à mesure que les cibles tombent, leurs dernières paroles le troublent. Aucune ne se voit comme un monstre. Chacune prétend agir pour la paix, pour l'ordre, pour un monde meilleur. Altaïr commence à douter : et si Al Mualim ne lui disait pas tout ? Et si les Templiers et les Assassins poursuivaient, au fond, le même rêve par des moyens opposés ?",
        "Le doute devient certitude lorsque Altaïr traque enfin Robert de Sable. À Jérusalem, il affronte une silhouette en armure qui n'est pas Robert, mais Maria Thorpe, une Templière déguisée pour servir de leurre. Il l'épargne, contre ses habitudes, et comprend que le vrai Robert est parti négocier une alliance entre croisés et Sarrasins contre les Assassins. Altaïr se rend au camp du roi Richard Cœur de Lion, au milieu des armées, et y dénonce le complot. Le duel qui s'ensuit est brutal, public, presque chevaleresque. Robert, mourant, lâche la vérité qui brise Altaïr : le trésor du Temple, la Pomme d'Éden, n'a jamais été perdu. Al Mualim la possède depuis le début, et les neuf cibles étaient les seuls hommes au courant. Le mentor a utilisé son meilleur élève pour faire taire tous les témoins et garder pour lui seul un pouvoir capable de contrôler les esprits.",
        "Altaïr rentre à Masyaf le cœur en cendres. La forteresse est tombée sous l'emprise de la Pomme : ses frères, les yeux vides, l'attaquent comme des marionnettes. Al Mualim ne veut ni richesse ni gloire, il veut imposer la paix en supprimant le libre arbitre, en forçant l'humanité entière à penser d'une seule voix. Altaïr refuse ce paradis d'esclaves. Le combat contre son maître est le plus douloureux de sa vie, car chaque coup porté à Al Mualim détruit aussi l'homme qui l'a élevé. Quand le vieil homme s'effondre, la Pomme s'ouvre et projette une carte du monde parsemée de points lumineux : d'autres artefacts, d'autres fragments d'une civilisation disparue. Altaïr comprend que la guerre ne fait que commencer. Dans le présent, Desmond, lui, voit des symboles étranges sur les murs de sa cellule : l'effet de la synchronisation le transforme, et Abstergo le garde en vie pour la suite."
    ],
    "ac2": [
        "Florence, 1476. Ezio Auditore a dix-sept ans, il court sur les toits, se bat pour l'honneur de sa famille et tombe amoureux sans penser au lendemain. Son père Giovanni, banquier respecté, cache un secret : il est un Assassin, et il enquête sur un complot contre les Médicis. En une nuit, tout s'effondre. Giovanni et les deux frères d'Ezio sont arrêtés sur de fausses accusations, puis pendus en place publique sous les yeux du jeune homme, impuissant dans la foule. Ezio récupère l'équipement de son père, exécute le traître Uberto Alberti, puis fuit Florence avec sa mère et sa sœur, traqué par les gardes. À Monteriggioni, son oncle Mario lui révèle la vérité sur les Auditore et lui apprend à se battre, à grimper, à tuer sans se faire voir. Ezio ne veut pas d'une cause : il veut des noms, et il veut venger les siens.",
        "La vengeance le mène d'abord à Florence, où la conspiration des Pazzi éclate en pleine cathédrale : Giuliano de Médicis est assassiné, Lorenzo survit grâce à Ezio. Puis vient la Toscane, les tours à escalader, les pages de codex d'Altaïr à déchiffrer avec l'aide de Léonard de Vinci, devenu son ami le plus fidèle. Ezio grandit, il apprend la patience, il découvre que derrière chaque cible se cache la même main : Rodrigo Borgia, chef des Templiers en Italie, qui veut la Pomme d'Éden et le pouvoir absolu. À Venise, ville d'eau, de masques et de carnaval, Ezio se lie aux voleurs de Rosa, aux mercenaires, aux courtisanes, tout un peuple de l'ombre qui devient sa vraie famille. Il y affronte les Barbarigo, il y vole, il y aime, il y échoue aussi, et chaque année qui passe fait de l'adolescent furieux un Assassin accompli, sans jamais éteindre la douleur de la potence.",
        "Après des années de traque, Ezio découvre que les pages du codex forment une carte et que la Pomme, retrouvée à Venise, doit être protégée à tout prix. Il est enfin intronisé dans la Confrérie, aux côtés de Mario, de Machiavel et des autres Assassins d'Italie : la vengeance personnelle devient un serment. Mais Rodrigo Borgia, devenu le pape Alexandre VI, tient Rome et le Vatican. Ezio s'infiltre dans la Chapelle Sixtine, au cœur même du pouvoir religieux, et affronte son ennemi de toujours. Il pourrait le tuer, il a rêvé de ce moment pendant plus de vingt ans, et pourtant il s'arrête : la mort de Rodrigo ne lui rendra ni son père ni ses frères. Il le laisse vivre, brisé, et ouvre avec la Pomme et le Bâton papal la porte d'une crypte ancienne, la Chambre forte, construite par Ceux qui nous ont précédés.",
        "Dans la crypte, une femme de lumière apparaît : Minerve. Elle ne parle pas à Ezio, elle parle à travers lui, à Desmond, descendant lointain qui revit ces souvenirs dans l'Animus en 2012. Elle annonce une catastrophe à venir, un embrasement du Soleil qui a déjà détruit sa civilisation et qui menace de recommencer. Ezio, lui, ne comprend presque rien à ce message venu d'un autre âge, et c'est là sa grandeur : il a été le messager sans le savoir. Il ressort de la crypte en homme libre, sa vengeance achevée, son deuil enfin apaisé. Dans le présent, Desmond et les Assassins modernes, Lucy Stillman en tête, fuient Abstergo en sachant désormais que la fin du monde a une date, et qu'Ezio Auditore vient de leur donner le premier indice pour l'empêcher."
    ],
    "brotherhood": [
        "Ezio sort de la Chambre forte épuisé, mais vivant, et rentre à Monteriggioni retrouver les siens. Le répit dure une nuit. À l'aube, l'armée de Cesare Borgia, fils du pape, écrase la petite cité à coups de canon. Mario, l'oncle qui lui a tout appris, est assassiné sous ses yeux, la Pomme d'Éden est volée, et Ezio, blessé, s'effondre en fuyant. Il se réveille à Rome, capitale pourrie par la corruption des Borgia : quartiers en ruine, gardes qui rançonnent le peuple, tours de guet qui étouffent la ville. Machiavel lui explique la situation sans détour : tuer un homme ne suffit plus. Pour libérer Rome, il faut détruire l'emprise des Borgia pierre par pierre, et surtout reconstruire une Confrérie, car Ezio est presque seul. Le vengeur de Florence doit devenir un mentor.",
        "Alors Ezio fait ce qu'il n'a jamais fait : il recrute. Dans les rues de Rome, il sauve des citoyens harcelés par les gardes, et certains choisissent de le suivre. Il les forme, les envoie en mission dans toute l'Europe, les voit progresser, parfois mourir. Il brûle les tours Borgia, rouvre les boutiques, rend l'eau et les marchés aux habitants, et la ville respire à nouveau. Il s'allie aux voleurs de La Volpe, aux mercenaires de Bartolomeo, aux courtisanes de Claudia, sa propre sœur, devenue une femme redoutable. Il détruit aussi les machines de guerre que Léonard a été forcé de concevoir pour Cesare : chars, canons navals, bombardiers volants. Pendant ce temps, la famille Borgia se déchire : Rodrigo méprise son fils, Lucrèce intrigue, et Cesare, rongé par l'ambition et la maladie, veut l'Italie entière, puis le monde.",
        "Ezio frappe les soutiens de Cesare un à un, jusqu'à s'infiltrer dans le château Saint-Ange. Il y assiste, caché, à la scène qui scelle le destin des Borgia : Rodrigo, qui voulait empoisonner son fils devenu incontrôlable, meurt de son propre poison, et Cesare étrangle Lucrèce presque à mort avant de fuir. Sans le pape, Cesare perd sa protection. Le roi de France l'abandonne, ses troupes le lâchent, et Ezio le fait arrêter en pleine rue par les gardes du nouveau pape. Mais Cesare jure qu'il reviendra, qu'aucune prison ne le retiendra. Ezio récupère la Pomme et l'utilise pour briser les dernières forces borgiennes, au prix d'un effort qui le laisse tremblant : l'artefact montre des visions et exige beaucoup de celui qui le manie. Il la cache ensuite dans un temple souterrain, là où, des siècles plus tard, Desmond la retrouvera.",
        "Quatre ans plus tard, Cesare s'est évadé et assiège Viana, en Espagne. Ezio, qui pourrait enfin vivre en paix, fait le voyage pour en finir lui-même. Sur les remparts, au milieu de la bataille, le duel est bref et sans gloire : Ezio laisse tomber Cesare du haut des murailles, en lui disant que ni lui ni aucun homme ne peut le tuer, que ce sera le destin. Rome est libre, la Confrérie renaît, et Ezio est devenu le Mentor qu'Altaïr aurait respecté. Dans le présent, Desmond récupère la Pomme sous le Colisée, mais la déesse Junon prend le contrôle de son corps et le force à poignarder Lucy, son alliée, sa presque amie. Desmond s'effondre dans le coma pendant que ses compagnons le branchent à l'Animus pour sauver son esprit. La victoire d'Ezio laisse ainsi place à une tragédie moderne."
    ],
    "revelations": [
        "Ezio Auditore a plus de cinquante ans, la barbe grise, et une question qui le hante : que signifiait le message de Minerve, et qui était vraiment Altaïr ? Il voyage jusqu'à Masyaf, la forteresse des Assassins tombée aux mains des Templiers, et y découvre une immense bibliothèque scellée par Altaïr lui-même. Pour l'ouvrir, il faut cinq clés, dispersées jusqu'à Constantinople. Capturé puis évadé de justesse, Ezio laisse derrière lui le fantôme de son ancêtre et prend la mer vers l'Empire ottoman. Dans le présent, Desmond est dans le coma, son esprit coincé dans l'Animus, guidé par la voix de Clay Kaczmarek, le Sujet 16, qui lui explique qu'il doit revivre les souvenirs d'Ezio et d'Altaïr jusqu'au bout pour séparer leurs mémoires des siennes et se réveiller.",
        "Constantinople est un choc de couleurs et de cultures, entre bazars, minarets et la Corne d'Or. Yusuf Tazim, chef des Assassins ottomans, accueille Ezio comme une légende vivante et lui apprend la lame crochet, les bombes artisanales, l'art de se fondre dans cette ville immense. Ezio y rencontre aussi Sofia Sartor, libraire vénitienne cultivée et drôle, qui l'aide à retrouver les clés cachées dans les livres et les monuments. Pour la première fois depuis longtemps, le vieil Assassin rit, hésite, tombe amoureux comme un jeune homme. Mais la ville est un échiquier : le prince Suleiman, futur sultan, enquête sur une conspiration, les Templiers byzantins rêvent de restaurer leur empire, et chaque clé retrouvée ouvre un souvenir d'Altaïr, de son enfance à sa vieillesse, de son amour pour Maria à la trahison d'Abbas, qui lui a tout pris.",
        "Les souvenirs d'Altaïr sont le cœur du voyage. Ezio le voit jeune et arrogant, puis amoureux, puis père, puis vieillard endeuillé qui a vu mourir Maria et son fils aîné, exilé, patient, avant de revenir à Masyaf pour reprendre la Confrérie et sceller la Pomme dans sa bibliothèque. Les deux hommes se répondent à trois siècles de distance : même solitude, même fardeau, même refus de se prendre pour des dieux. Pendant ce temps, à Constantinople, la conspiration éclate : Ahmet, oncle de Suleiman et chef secret des Templiers, enlève Sofia pour forcer Ezio à lui remettre les clés. Yusuf est tué en la protégeant, et Ezio, fou de rage et de chagrin, poursuit Ahmet jusqu'en Cappadoce puis sur les toits de la ville, avant de le livrer à Selim, père de Suleiman et nouveau maître de l'Empire.",
        "Ezio et Sofia retournent à Masyaf et ouvrent enfin la bibliothèque. Il n'y a ni trésor ni arme : seulement le squelette d'Altaïr, assis, tenant la dernière clé, et la Pomme posée devant lui. Ezio comprend qu'il doit laisser l'artefact là, qu'il a assez porté le monde. Il retire sa lame cachée, renonce à sa vie d'Assassin et s'adresse directement à Desmond, à travers les siècles, en lui transmettant le flambeau. Un message de Jupiter, autre membre de la Première Civilisation, révèle à Desmond l'existence d'un Grand Temple capable de protéger la Terre de l'embrasement solaire. Desmond se réveille enfin de son coma, aux côtés de son père William, et prononce les mots qui lancent la dernière ligne droite : il sait ce qu'il faut faire. Ezio, lui, peut enfin vieillir en paix auprès de Sofia."
    ],
    "ac3": [
        "Tout commence par un homme que l'on prend pour un héros. Haytham Kenway, noble anglais envoyé en Amérique en 1754, libère des captifs, séduit Kaniehtí:io, une femme mohawk, et traque un artefact des Premiers. Puis le masque tombe : Haytham est un Templier, et le joueur vient de vivre ses souvenirs. Des années plus tard, son fils Ratonhnhaké:ton grandit dans son village mohawk, entre chasse, jeux et histoires des anciens. Un jour, des soldats brûlent le village. Le petit garçon voit sa mère mourir dans les flammes, incapable de la sauver. Cette image ne le quittera jamais. Devenu adolescent, guidé par un esprit en forme d'aigle et par une vision de Junon, il quitte les siens pour trouver Achilles Davenport, vieil Assassin retiré dans un manoir en ruine, et lui demander de le former.",
        "Achilles, d'abord réticent, finit par entraîner le jeune homme et lui donne un nom plus facile à porter dans le monde des colons : Connor. Connor découvre Boston, ses rues boueuses, ses soldats britanniques, et le massacre de Boston, où Charles Lee tire le premier coup de feu avant de disparaître. La révolution américaine commence, et Connor choisit le camp des patriotes, moins par idéal que parce que les Templiers soutiennent la Couronne et menacent les terres de son peuple. Il rencontre George Washington, Samuel Adams, Paul Revere, il participe aux grandes batailles, de Lexington à Bunker Hill, il commande même un navire, l'Aquila, dans des combats navals spectaculaires. Il reconstruit le domaine d'Achilles, accueille des artisans et des familles, et tente de croire qu'une Amérique libre laissera son peuple en paix. Chaque victoire, pourtant, lui apprend que les colons veulent la liberté pour eux, pas pour les Mohawks.",
        "Le cœur du récit est le face-à-face entre le père et le fils. Connor et Haytham, Assassin et Templier, sont forcés de collaborer contre un ennemi commun, et leurs échanges sont d'une tristesse rare : Haytham est charmant, lucide, presque tendre, mais il veut un monde contrôlé, sans chaos, quitte à écraser les libertés. Connor, lui, croit encore que les hommes peuvent être libres et justes. La rupture est totale lorsque Connor apprend que c'est Washington, son allié, qui a ordonné jadis l'incendie de son village. Trahi par les deux camps, il continue pourtant, car Charles Lee reste sa cible : Lee veut prendre la place de Washington et livrer l'Amérique aux Templiers. Connor tue Haytham dans un duel douloureux à Fort George, puis poursuit Lee jusqu'à une taverne, où il l'achève enfin, sans triomphe, presque en silence, comme on ferme une porte.",
        "La guerre est gagnée, les États-Unis naissent, mais Connor rentre chez lui pour découvrir son village vide : son peuple a été déplacé, ses terres vendues, sa promesse d'enfance brisée. Il a libéré un pays qui n'a pas de place pour les siens. Il enterre la hache de guerre et cache le médaillon qui ouvre le Grand Temple, là où, plus de deux siècles plus tard, Desmond le retrouvera. Dans le présent, en décembre 2012, Desmond, son père William et leurs alliés ouvrent ce temple pour activer un bouclier capable de protéger la Terre de l'embrasement solaire annoncé par Minerve. Junon, libérée par ce geste, révèle son vrai plan : elle veut régner sur l'humanité. Desmond choisit quand même de toucher le piédestal, sachant qu'il va mourir, car l'alternative est l'extinction. Le monde est sauvé, Junon est libre, et le sacrifice de Desmond, descendant d'Altaïr, d'Ezio et de Connor, clôt la première grande saga des Assassins."
    ],
    "liberation": [
        "La Nouvelle-Orléans bruisse de cloches, de chariots et de voix venues de tous les horizons, mais pour la petite Aveline de Grandpré, le monde bascule le jour où sa mère Jeanne disparaît dans la foule du marché. Fille de Philippe Olivier de Grandpré, riche marchand français, et d'une femme née dans l'esclavage, Aveline grandit entre deux univers qui se regardent sans jamais vraiment se toucher. Dans la belle demeure familiale, sa belle-mère Madeleine veille sur son éducation de demoiselle ; dehors, dans les rues boueuses et les marais du bayou, une autre vérité l'attend. C'est là qu'Agaté, mentor solitaire de la Confrérie des Assassins, lui apprend à grimper, à se fondre dans l'ombre et à manier la lame. Aveline devient alors une femme aux trois visages : dame respectée en robe de soie, esclave invisible aux yeux des puissants, et Assassin redoutée lorsque la nuit tombe sur la Louisiane.",
        "Lorsque l'Espagne prend possession de la Louisiane après la guerre de Sept Ans, la ville change de drapeau sans changer de chaînes. Des esclaves disparaissent, des convois sont détournés, et derrière ces crimes se dessine la main des Templiers, dirigés par un mystérieux « Company Man » que personne ne semble connaître. Aveline traverse les plantations, les entrepôts et les marécages, libère des captifs, écoute les murmures des opprimés et remonte la piste jusqu'au gouverneur Rafael Joaquín de Ferrer et au chef vaudou Baptiste, qui utilisent la peur et la superstition pour servir leurs maîtres. Chaque pas la rapproche aussi du secret de sa mère, dont la disparition n'a rien d'un simple accident. Mais plus elle avance, plus Agaté, rongé par la méfiance depuis sa propre jeunesse brisée, voit en elle une élève qui échappe à son contrôle, presque une traîtresse en puissance.",
        "La piste conduit Aveline loin de la Nouvelle-Orléans, jusqu'aux ruines de Chichén Itzá, au cœur du Yucatán, où les Templiers cherchent un artefact de la Première Civilisation : le Disque de la Prophétie. Dans la chaleur étouffante des temples de pierre, entre les camps d'esclaves et les soldats espagnols, elle comprend que ses ennemis ne veulent pas seulement dominer la Louisiane, mais mettre la main sur un savoir capable de changer le destin des hommes. Le disque révèle des images anciennes, presque irréelles, liées à une femme des origines du monde. Aveline s'en empare au péril de sa vie, puis rentre chez elle avec plus de questions que de réponses. À son retour, la rupture avec Agaté devient inévitable : le mentor qui l'a formée ne supporte plus ses choix, et leur confrontation dans le bayou laisse Aveline seule, libre mais orpheline une seconde fois.",
        "Il lui reste à démasquer le Company Man, et la vérité la frappe comme un coup de poignard : c'est Madeleine, sa propre belle-mère, qui tire les ficelles des Templiers en Louisiane, elle qui l'a élevée, protégée en apparence, tout en nourrissant en secret un projet de domination. Dans la cathédrale Saint-Louis, au milieu des cierges et du silence, Aveline affronte celle qui fut presque une mère. Madeleine tente de la convaincre que l'ordre vaut mieux que le chaos, que les hommes ont besoin d'être guidés, mais Aveline a vu les chaînes, les plantations et les vies volées : elle refuse. Sa lame met fin au règne de la Grande Maîtresse templière. Pourtant, aucune victoire ne lui rend Jeanne ni les années perdues. Aveline choisit alors sa propre voie, ni dame prisonnière des salons, ni ombre obéissante d'un mentor, mais femme libre qui continuera de se battre pour que d'autres le deviennent aussi."
    ],
    "black-flag": [
        "Edward Kenway n'est au départ qu'un jeune Gallois ambitieux, marin devenu corsaire, qui quitte sa femme Caroline en Angleterre avec une promesse simple : revenir riche, ou ne pas revenir du tout. La guerre terminée, les corsaires n'ont plus d'emploi, alors Edward se tourne vers la piraterie dans les Caraïbes, ce monde de rhum, de tempêtes et de fortunes rapides. Après un naufrage et un duel contre un Assassin renégat, Duncan Walpole, il prend l'identité du mort et se rend à La Havane pour vendre aux Templiers les secrets de la Confrérie. Il y entend parler de l'Observatoire, un lieu légendaire de la Première Civilisation capable de surveiller n'importe qui, n'importe où. Pour le gouverneur Laureano de Torres, c'est l'arme absolue du contrôle ; pour Edward, ce n'est d'abord qu'un trésor comme un autre, une clé vers l'or et la gloire dont il rêve depuis toujours.",
        "À Nassau, Edward rejoint la République des Pirates, ce rêve fou de liberté porté par Edward Thatch, dit Barbe Noire, Charles Vane, Benjamin Hornigold et le jeune James Kidd, qui cache en réalité Mary Read. Avec son fidèle quartier-maître Adéwalé, ancien esclave devenu son ami le plus loyal, Edward commande le Jackdaw et écume les mers, abordant navires espagnols et britanniques, amassant de quoi faire de Nassau une ville libre. Mais le rêve se fissure : les empires envoient leurs flottes, les pardons royaux divisent les capitaines, Hornigold trahit les siens pour chasser les pirates, et Barbe Noire tombe sous les balles des soldats. Edward, lui, continue de courir après l'Observatoire et après Bartholomew Roberts, le Sage, seul homme capable d'en ouvrir les portes, sans voir que chaque pièce d'or gagnée lui coûte un ami.",
        "La chute est lente et cruelle. Mary Read, arrêtée et emprisonnée à Port-Royal, meurt en prison après avoir accouché, laissant Edward face à ses regrets et à une vérité qu'il refusait d'entendre : il a passé sa vie à prendre, sans jamais construire. Adéwalé finit par le quitter pour rejoindre les Assassins, dont la cause lui semble enfin juste. Edward touche le fond, boit, erre, puis comprend que la liberté des pirates n'était pas seulement une question de butin, mais de choix et de responsabilités. Il rejoint alors la Confrérie, non par foi aveugle, mais parce qu'il a enfin quelque chose à protéger. Il traque Roberts, devenu ivre de pouvoir grâce à l'Observatoire, et le tue, puis affronte Torres à La Havane pour empêcher les Templiers de s'emparer du dispositif et de regarder le monde entier comme on surveille une prison.",
        "Edward scelle l'Observatoire et renonce au trésor qui l'a obsédé pendant des années. Lorsqu'il rentre enfin en Angleterre, la fortune est là, mais Caroline est morte, et il découvre une fille, Jennifer, qu'il n'a jamais connue. L'homme qui voulait acheter son bonheur comprend qu'il a manqué l'essentiel. Des années plus tard, dans un théâtre de Londres, Edward assiste à un opéra avec Jennifer et son jeune fils Haytham, sans savoir que ce garçon deviendra un jour le Grand Maître des Templiers d'Amérique, ni que sa propre histoire se terminera bientôt dans le sang. Pour l'instant, il sourit, apaisé, enfin rentré chez lui. Le pirate qui rêvait d'être riche est devenu, trop tard mais sincèrement, un homme libre."
    ],
    "freedom-cry": [
        "Adéwalé a connu les chaînes avant de connaître la mer. Né dans l'esclavage, il s'en est libéré, a navigué aux côtés d'Edward Kenway sur le Jackdaw, puis a trouvé dans la Confrérie des Assassins une cause plus grande que lui : se battre pour que plus personne ne vive ce qu'il a vécu. En 1735, alors qu'il pourchasse un navire templier dans les Caraïbes, une tempête brise son bâtiment et le jette sur les côtes de Saint-Domingue, la colonie française qui deviendra Haïti. Blessé, sans équipage et sans navire, il découvre Port-au-Prince, une ville de sucre, de café et de souffrance, où les plantations dévorent des vies africaines pour enrichir des maîtres lointains. Pour Adéwalé, ce n'est pas une mission comme les autres : chaque visage croisé dans les rues lui rappelle le sien, des années plus tôt.",
        "Il trouve refuge auprès de Bastienne Josèphe, tenancière d'une maison close qui connaît tous les secrets de la ville, et croise la route d'Augustin Dieufort, chef des marrons, ces esclaves fugitifs qui ont choisi les montagnes et la liberté plutôt que les fers. Entre les deux, Adéwalé hésite : la Confrérie lui a appris la patience et la discrétion, mais ici, chaque jour d'attente signifie des hommes et des femmes vendus, battus ou embarqués vers les plantations. Il commence alors à agir, libérant des captifs, sabotant les convois, frappant les marchands d'esclaves là où ça fait mal. Il récupère aussi un navire, l'Experto Crede, et reprend la mer pour intercepter les bâtiments négriers. Mais ses actions attirent l'attention du gouverneur de Fayet, Templier convaincu que l'esclavage est un pilier de l'ordre du monde, et prêt à tout pour briser la révolte naissante.",
        "La tension monte jusqu'à l'insupportable. Les représailles s'abattent sur les esclaves, les marrons sont traqués, et Adéwalé comprend que libérer quelques hommes ne suffit pas si le système, lui, reste intact. Il s'infiltre dans les plantations, écoute les chants étouffés des travailleurs, voit les punitions infligées à ceux qui osent rêver, et sa colère devient une détermination froide. Augustin lui reproche parfois d'agir en Assassin plutôt qu'en frère, Bastienne lui rappelle que la liberté se paie aussi en vies, et Adéwalé doit accepter une vérité difficile : il ne pourra pas sauver tout le monde. Pourtant, il refuse de détourner les yeux. Chaque esclave libéré qui rejoint les marrons, chaque navire négrier coulé, chaque maître terrifié est une brèche dans un monde que les Templiers croyaient éternel.",
        "L'affrontement final avec le gouverneur de Fayet se joue au cœur de son propre domaine, là où le pouvoir colonial étale sa richesse bâtie sur la douleur des autres. Adéwalé le tue, mais il sait que ce n'est pas la fin de l'esclavage à Saint-Domingue, seulement un coup porté à ceux qui le protègent. Il aide les derniers captifs à fuir, confie l'avenir des marrons à ceux qui resteront, et reprend la mer avec l'Experto Crede, le cœur lourd mais la conscience claire. Des décennies plus tard, Saint-Domingue se soulèvera et deviendra Haïti, première république noire libre, comme un écho lointain de ces nuits de 1735. Adéwalé, lui, continuera son combat aux côtés des Assassins, portant jusqu'au bout cette conviction née dans les chaînes : la liberté n'est pas un cadeau des puissants, c'est une conquête des opprimés."
    ],
    "rogue": [
        "Shay Patrick Cormac est un jeune Irlandais de New York, marin intrépide et tête brûlée, recruté par la Confrérie des Assassins d'Amérique du Nord. Sous l'autorité du mentor Achilles Davenport, il apprend le Credo, navigue sur le Morrigan aux côtés de son ami Liam O'Brien et se bat contre les Templiers pendant la guerre de Sept Ans. Shay croit sincèrement à la cause : protéger le libre arbitre des hommes contre ceux qui veulent les contrôler. Mais il pose des questions, beaucoup de questions, et Achilles n'aime pas qu'on remette ses ordres en doute. Lorsqu'on l'envoie à Lisbonne récupérer un artefact de la Première Civilisation, Shay obéit, pénètre dans le temple souterrain et touche l'objet convoité. Le sol se déchire alors sous ses pieds : un tremblement de terre dévastateur ravage la ville, des milliers d'innocents meurent, et Shay comprend avec horreur que c'est son geste qui a déclenché la catastrophe.",
        "De retour en Amérique, brisé par la culpabilité, Shay confronte Achilles et découvre que le mentor savait le danger, que d'autres sites ont déjà provoqué des désastres semblables, et qu'il compte pourtant continuer. Pour Shay, le Credo vient de se retourner contre lui-même : comment prétendre défendre les innocents en risquant de les massacrer ? Une nuit, il vole le manuscrit qui indique l'emplacement des temples et tente de fuir le domaine des Assassins. Ses anciens frères le poursuivent, Liam en tête, et Shay, acculé au bord d'une falaise, tombe sous les balles de ceux qu'il appelait sa famille. Il survit miraculeusement, recueilli par des Templiers qui le soignent sans lui demander de renier son passé. Le colonel George Monro lui montre un autre visage de l'Ordre : des hommes qui protègent les colons, distribuent des vivres et parlent d'ordre là où les Assassins ne lui ont laissé que des ruines et des morts.",
        "Shay bascule alors, lentement, lucidement. Il met son talent de chasseur au service des Templiers et devient le cauchemar de la Confrérie : il traque le chef Kesegowaase, affronte et tue Adéwalé, le vieux pirate devenu Assassin, élimine Hope Jensen, son ancienne amie, et le chevalier de la Vérendrye, jusqu'à ce qu'il ne reste presque plus rien de la branche américaine. Chaque cible lui coûte un morceau de lui-même, mais il se répète qu'il empêche de nouvelles catastrophes comme celle de Lisbonne. Haytham Kenway, Grand Maître des Templiers, le prend sous son aile et lui confie la mission finale : empêcher Achilles et Liam d'atteindre un dernier temple dans l'Arctique. Dans le froid glacial du Grand Nord, Shay affronte Liam, l'ami de toujours, et le tue dans la neige, le cœur serré. Puis il épargne Achilles, le laissant en vie mais brisé, afin que le mentor porte à jamais le poids de ses erreurs.",
        "Des années passent, et Shay, devenu un Templier accompli, poursuit sa traque jusqu'en Europe, à la recherche d'une boîte de la Première Civilisation capable de révéler d'autres sites. À Versailles, en 1776, il suit un homme dans les jardins du palais, un Assassin nommé Charles Dorian, et le tue d'un coup de lame, sans savoir que le petit garçon qui pleure près du corps, Arno, deviendra un jour l'Assassin qui fera trembler Paris. Shay repart avec la boîte, convaincu d'avoir encore protégé le monde d'un désastre. Mais son histoire reste celle d'un homme coincé entre deux serments : il n'a jamais cessé de croire qu'il sauvait des vies, même lorsque ses mains étaient couvertes du sang de ses frères. Assassin devenu Templier, héros pour les uns, traître pour les autres, Shay Cormac incarne cette vérité dérangeante : parfois, c'est en voulant empêcher le pire qu'on devient le monstre de l'histoire des autres."
    ],
    "unity": [
        "Arno Dorian a huit ans lorsque son père Charles est assassiné dans le palais de Versailles, un jour de fête qui se termine dans les larmes. Recueilli par François de la Serre, riche aristocrate et Grand Maître des Templiers de France, Arno grandit dans l'insouciance aux côtés d'Élise, la fille de la maison, dont il tombe éperdument amoureux. Mais en 1789, alors que la Révolution gronde, François est assassiné à son tour, et Arno, présent sur les lieux sans avoir pu le sauver, est accusé du meurtre et jeté à la Bastille. Dans sa cellule, il rencontre Pierre Bellec, un Assassin prisonnier qui lui révèle la vérité sur son père, sur la Confrérie et sur la guerre secrète qui déchire le monde depuis des siècles. Lorsque la foule prend la Bastille, Arno s'évade, rejoint les Assassins de Paris et jure de retrouver les assassins de François de la Serre, autant pour venger l'homme qui l'a élevé que pour reconquérir Élise, devenue Templière et bien décidée à mener sa propre vengeance.",
        "Paris est une poudrière : le peuple affamé réclame du pain et la tête des nobles, les rues résonnent de cris, de cloches et de coups de feu, et les Assassins tentent de guider la Révolution sans la laisser sombrer dans le chaos. Arno, guidé par le mentor Mirabeau, traque les Templiers qui manipulent la colère populaire, des marchands de vin véreux aux conspirateurs de l'ombre, tout en retrouvant Élise en secret, partagé entre son serment et son amour. Mais la Confrérie elle-même se déchire : Bellec, radical et puriste, assassine Mirabeau qu'il juge trop conciliant avec les Templiers, et Arno doit affronter et tuer son propre maître. Il découvre peu à peu que le véritable ennemi est François-Thomas Germain, un Sage de la Première Civilisation devenu Grand Maître templier, qui attise la Révolution pour détruire l'ancien ordre et imposer le sien sur les cendres de la monarchie.",
        "Les années passent et la Révolution dévore ses enfants : le roi Louis XVI monte à l'échafaudine, la Terreur s'installe, Robespierre fait régner la peur au nom de la vertu, et Arno, obsédé par sa vengeance et par Élise, néglige ses devoirs jusqu'à être exclu de la Confrérie. Perdu, il sombre dans l'alcool à Versailles, là où tout a commencé, avant qu'Élise ne vienne le relever et lui redonner une raison de se battre. Ensemble, ils reprennent la traque de Germain, infiltrent les fêtes révolutionnaires, déjouent les complots et se rapprochent enfin de leur cible, cachée au cœur du Temple de Paris. Arno comprend alors que sa quête n'est plus seulement une affaire de vengeance : il s'agit d'empêcher un homme de transformer la soif de liberté d'un peuple en instrument de domination, et de prouver qu'il peut encore choisir qui il veut être.",
        "Dans les profondeurs du Temple, Germain manie l'Épée d'Éden, une arme de la Première Civilisation dont la puissance foudroie tout sur son passage. Le combat est désespéré : Élise, refusant de fuir, se jette sur Germain et paie son courage de sa vie, mourant dans les bras d'Arno après un dernier échange d'une tendresse déchirante. Fou de douleur, Arno achève Germain et dépose son corps dans les catacombes, là où Paris enterre ses morts et ses secrets. Il ne lui reste que le deuil et une lettre à écrire à Élise, pour lui dire ce qu'il n'a jamais su formuler de son vivant : que la liberté vaut la peine d'être défendue, même lorsqu'elle coûte tout, et qu'il continuera de se battre pour elle. Arno redevient Assassin, marqué à jamais, témoin d'une Révolution qui a promis l'égalité et livré la Terreur, mais convaincu que l'espoir, comme l'amour, survit à ceux qui le portent."
    ],
    "syndicate": [
        "Londres, 1868. La capitale de l'Empire britannique fume sous les cheminées des usines, et presque tout y appartient, en secret, à Crawford Starrick, grand maître des Templiers, qui tient la ville par ses entreprises, ses banques, ses transports et ses gangs. C'est dans cette ville verrouillée que débarquent Jacob et Evie Frye, jumeaux Assassins aussi opposés que complémentaires. Jacob est impulsif et charmeur ; Evie est méthodique, patiente, obsédée par les artefacts des Précurseurs. Avant d'arriver, Jacob a éliminé un industriel templier, Evie un scientifique templier. À Londres, leur contact Henry Green leur apprend que la Confrérie y est presque éteinte. Jacob veut créer son propre gang, les Rooks, et arracher la ville rue par rue. Evie veut retrouver le Linceul d'Éden, un artefact capable de guérir, que les Templiers cherchent aussi. Dès le premier jour, les jumeaux avancent sur deux routes différentes, et leur désaccord grandit en silence.",
        "Jacob se lance dans la conquête des quartiers. Il libère des enfants exploités, aide des ouvriers écrasés et croise de grandes figures de l'époque. Ses Rooks grandissent, les gangs de Starrick reculent, et Jacob savoure chaque victoire. Mais chaque coup porté à l'empire de Starrick déstabilise un équilibre fragile : quand il s'attaque aux transports et aux banques qui font vivre Londres, les conséquences retombent parfois sur des innocents, et Evie le lui reproche durement. Elle suit pendant ce temps la piste du Linceul, déchiffre des indices anciens, affronte Lucy Thorne, l'érudite templière qui cherche l'artefact pour Starrick, et se rapproche de Henry Green, dont le calme contraste avec l'énergie de son frère. Jacob accuse Evie de ne penser qu'à son artefact, Evie accuse Jacob de ne penser qu'à sa gloire. Londres devient le théâtre de leur querelle autant que de leur guerre.",
        "Le tournant vient de Maxwell Roth, chef de gang charismatique et monstrueux, qui propose à Jacob une alliance contre Starrick. Flatté d'être enfin pris au sérieux, Jacob accepte, et leurs opérations communes sont spectaculaires. Mais Roth ne cherche ni liberté ni justice : il cherche le chaos, et il le prouve en mettant en danger des innocents pour le plaisir de voir brûler ce que Jacob voulait protéger. Quand Jacob comprend à qui il a prêté sa lame, la honte le frappe plus fort qu'un coup. Il traque Roth et le tue, avec un goût amer : il vient de voir ce qu'il risque de devenir s'il confond conquête et libération. De son côté, Evie élimine Lucy Thorne et découvre où se cache le Linceul : dans une crypte secrète sous le palais de Buckingham. Starrick, acculé par la chute de ses lieutenants, décide de s'en emparer lui-même, quitte à menacer la reine Victoria. Les jumeaux n'ont plus le choix : pour sauver Londres, ils doivent enfin se battre ensemble.",
        "La nuit du bal royal, Jacob et Evie s'infiltrent dans le palais pendant que Starrick descend vers la crypte. Le Linceul lui donne une force surnaturelle : les coups qui devraient l'abattre le laissent debout, et chaque jumeau, seul, serait incapable de le vaincre. C'est ensemble, en coordonnant leurs attaques et en se couvrant mutuellement, qu'ils l'épuisent puis le tuent, mettant fin au règne templier sur Londres. Au matin, la ville respire, les Rooks tiennent les rues, et la reine reconnaît, à sa manière discrète, le service rendu. Jacob et Evie se réconcilient sans grands discours : il a appris que libérer une ville demande plus que du courage, elle que les artefacts ne valent rien sans les gens à protéger. Evie reste aux côtés de Henry, Jacob veille sur son gang et sur Londres. La capitale n'appartient plus à un seul homme : les jumeaux regardent l'aube sur une ville libre."
    ],
    "chronicles-china": [
        "Chine, 1526. Shao Jun revient dans un pays qui n'est plus le sien. Quelques années plus tôt, elle a fui la purge qui a presque anéanti la Confrérie chinoise, traversé le monde jusqu'en Italie, et trouvé refuge auprès du vieil Ezio Auditore, qui l'a formée puis laissée repartir avec un étrange coffret des Précurseurs et un avertissement de prudence. À son retour, la dynastie Ming est aux mains d'un empereur replié sur lui-même et de conseillers templiers, les Huit Tigres, des eunuques puissants qui ont fait exécuter les Assassins et gouvernent dans l'ombre. Shao Jun apprend que son mentor Wang Yangming a été tué et qu'elle est presque la dernière Assassin de Chine. Elle n'a ni armée ni alliés : seulement sa formation, sa lame et une détermination froide. Son objectif est clair : éliminer les Huit Tigres un par un et empêcher les Templiers de mettre la main sur le coffret. Mais chaque pas la rappelle qu'elle avance en territoire ennemi.",
        "Shao Jun commence sa traque loin des palais : entrepôts, routes de montagne, prisons où l'on enferme ceux qui résistent encore. Elle libère des prisonniers, recueille des informations et frappe ses premières cibles avec la précision qu'Ezio lui a enseignée. Pourtant, à chaque Tigre éliminé, elle découvre l'étendue du réseau et les pièges tendus pour la capturer vivante, car les Templiers veulent le coffret plus que sa vie. Elle doit parfois fuir plutôt que combattre, disparaître dans la foule ou l'obscurité, et accepter que survivre compte autant que se venger. En chemin, elle croise les traces de l'ancienne Confrérie : refuges abandonnés, noms effacés, élèves dispersés. Elle comprend peu à peu que tuer les Huit Tigres ne suffira pas : si elle meurt, tout disparaîtra avec elle. Elle doit non seulement vaincre, mais transmettre, et cette responsabilité pèse plus lourd que sa colère.",
        "Sa traque la conduit jusqu'au cœur du pouvoir : la Cité interdite, à Pékin, où l'empereur vit isolé pendant que les Tigres tirent les ficelles. S'infiltrer dans ce palais immense, gardé à chaque porte et chaque cour, est son épreuve la plus dangereuse. Shao Jun avance sur les toits et dans l'ombre des galeries, le souffle retenu, consciente qu'une erreur signerait sa fin et celle de la Confrérie chinoise. Elle y découvre comment les Templiers manipulent l'empereur, entretiennent sa peur et son isolement pour régner à sa place. Ses cibles tombent, mais Zhang Yong, chef des Huit Tigres, reste le plus insaisissable : il connaît les Assassins, anticipe leurs méthodes et veut le coffret à tout prix. Leur affrontement final n'a rien d'un duel glorieux : c'est une lutte désespérée, seule contre tout un appareil de pouvoir, où Shao Jun puise dans tout ce qu'Ezio lui a transmis. Quand Zhang Yong tombe, ce n'est pas un triomphe éclatant, mais le silence d'une survivante.",
        "Après la chute des Huit Tigres, Shao Jun ne reste pas à Pékin. Elle sait que l'empire ne devient pas juste en une nuit et que les Templiers reviendront sous d'autres visages. Sa vraie victoire est ailleurs : elle choisit de reconstruire. Elle rassemble des élèves, transmet ce qu'elle a appris en Chine comme en Italie, et pose les fondations d'une nouvelle Confrérie, plus discrète et plus patiente. Le coffret, lui, doit être mis à l'abri, loin des mains qui voudraient s'en servir pour dominer. Shao Jun, revenue en exilée et en vengeresse, devient une fondatrice : la femme qui a refusé que l'histoire des Assassins de Chine s'arrête avec elle. Son voyage se termine sans célébration, mais avec un avenir. Dans l'ombre de la dynastie Ming, une nouvelle génération apprend à marcher sans bruit, et son nom survit comme celui qui a ramené la lumière là où tout semblait éteint."
    ],
    "chronicles-india": [
        "Inde, 1841. L'empire sikh du Pendjab vacille depuis la mort de son grand souverain, et les Britanniques de la Compagnie des Indes orientales avancent leurs pions, prêts à profiter de chaque faiblesse. Arbaaz Mir, Assassin au service de la Confrérie, y mène une vie double : serviteur discret le jour, ombre mortelle la nuit. Son mentor Hamid le charge d'une mission capitale : récupérer un coffret des Précurseurs et le Koh-i-Noor, diamant légendaire qui est en réalité un fragment d'Éden, avant que les Templiers ne s'en emparent. Arbaaz réussit à voler le coffret, mais le diamant reste hors de portée, et son audace attire l'attention de William Sleeman, officier britannique et templier convaincu. Arbaaz a aussi une raison personnelle de se battre : il aime Pyara Kaur, une princesse dont la position rend leur relation impossible aux yeux de la cour. Entre devoir et amour interdit, il avance sur un fil, conscient qu'un faux pas peut détruire sa mission et la femme qu'il aime.",
        "La traque s'intensifie. Sleeman et les Templiers utilisent la puissance de la Compagnie, ses soldats et ses espions, pour retrouver le coffret et capturer Arbaaz. Celui-ci traverse palais, forteresses et villes surveillées, déjoue des embuscades et doit parfois choisir entre fuir et protéger ceux qui l'aident. Hamid, son mentor et figure paternelle, est lui-même en danger, et Arbaaz découvre que les Templiers ne cherchent pas seulement un trésor : ils veulent l'artefact pour asseoir leur domination sur l'Inde entière. Capturé au cours de sa mission, il endure l'emprisonnement sans trahir la Confrérie, puis s'évade avec la détermination de ceux qui n'ont plus rien à perdre. Chaque étape le rapproche d'une vérité douloureuse : le diamant et le coffret attirent le malheur sur tous ceux qui les approchent, et sa présence met Pyara Kaur en danger. Pourtant, renoncer livrerait l'Inde aux Templiers. Arbaaz continue, porté par le devoir, l'amour et une colère contenue.",
        "Le dénouement se joue dans la confrontation avec Sleeman, au moment où le Koh-i-Noor risque de tomber entre les mains templières. Arbaaz affronte des soldats bien supérieurs en nombre, utilise les toits, les ombres et les passages secrets, et met sa vie en jeu pour empêcher l'artefact de devenir une arme de domination. La bataille est confuse et désespérée, et il n'en sort pas indemne : il a vu ce que le pouvoir colonial est prêt à faire, et ce que sa Confrérie exige de lui. Il parvient à mettre le coffret à l'abri et à frustrer les plans immédiats des Templiers, mais le diamant continue son chemin dans l'histoire des puissants, symbole de ce que l'Inde s'apprête à perdre. Hamid et la Confrérie survivent, au prix de sacrifices qui le marquent durablement. Arbaaz comprend que sa victoire est temporaire : les Britanniques reviendront, plus nombreux et plus déterminés. Cette lucidité, plutôt que le décourager, le rend plus résolu.",
        "Après ces événements, Arbaaz choisit de ne pas disparaître dans l'ombre. Il reste auprès de Pyara Kaur, assume leur lien malgré les conventions et fonde une famille, tout en continuant à servir la Confrérie. Leur fils Jayadeep grandira entre l'Inde et l'empire britannique et deviendra plus tard, sous le nom de Henry Green, un Assassin à Londres : le destin d'Arbaaz se prolonge ainsi bien au-delà de ses missions. Lui-même demeure un gardien discret, transmettant son savoir et protégeant les secrets des Précurseurs. Son histoire n'est pas celle d'un héros célébré par les foules, mais celle d'un homme qui a tenu tête, presque seul, à une machine coloniale immense, pour un diamant qu'il ne garderait jamais et un pays qu'il refusait de voir asservi. On se souvient de lui pour cette fidélité : aimer, protéger, transmettre, et se battre même quand l'histoire semble écrite par les autres."
    ],
    "chronicles-russia": [
        "Russie, 1918. L'empire des tsars s'est effondré, la révolution a balayé l'ancien monde, et le pays sombre dans la guerre civile, la faim et la terreur. Nikolaï Orelov, Assassin russe, n'a plus qu'un désir : partir. Il veut protéger sa femme Anna et sa fille Nadia, loin de ce pays qui dévore ses enfants. La Confrérie accepte de le laisser partir, à une condition : une dernière mission. Il doit s'emparer du sceptre impérial, un artefact des Précurseurs conservé par la famille du tsar, avant que les Templiers ou les bolcheviks ne mettent la main dessus. Nikolaï accepte, la mort dans l'âme, et s'infiltre là où l'ancienne famille impériale est retenue prisonnière. Il y découvre que les Romanov sont en danger de mort et que la jeune Anastasia est au centre de convoitises qu'elle ne comprend pas.",
        "La violence rattrape la famille impériale, et Nikolaï, au lieu de fuir avec le sceptre, se retrouve à protéger Anastasia, seule survivante qu'il arrache au massacre. La jeune fille est terrorisée, et elle porte en elle quelque chose d'étrange : au contact d'un coffret des Précurseurs, la conscience de Shao Jun, l'Assassin chinoise morte depuis des siècles, s'est mêlée à la sienne, lui donnant des souvenirs et des réflexes qui ne sont pas les siens. Anastasia devient à la fois une enfant à protéger et une cible pour tous ceux qui veulent exploiter ce phénomène. Templiers et bolcheviks la traquent, et Nikolaï traverse un pays en guerre avec une fugitive que tous veulent capturer. Pour un homme qui rêvait d'une vie tranquille, chaque jour de fuite est un rappel cruel : on ne quitte pas la Confrérie si facilement. Pourtant, en protégeant Anastasia, il retrouve une raison de se battre qui n'est plus l'obéissance, mais un choix presque paternel.",
        "La fuite les conduit à travers des villes dévastées, des trains surveillés et des contrôles où un seul papier peut condamner à mort. Nikolaï utilise tout son savoir : déguisements, routes détournées, combats rapides et silencieux. Anastasia apprend à vivre avec la présence de Shao Jun en elle ; ses gestes d'une précision impossible pour une adolescente effraient autant qu'ils aident. Nikolaï doit aussi affronter d'anciens alliés, car certains, dans la Confrérie même, voient Anastasia comme une arme ou une menace plutôt que comme une enfant. Le sceptre impérial devient presque secondaire face à cette question : que vaut un artefact comparé à une vie ? Nikolaï choisit la vie, et ce choix le met en danger face à tous les camps. Les affrontements finaux, contre les Templiers qui veulent l'artefact et la jeune fille, sont d'une violence désespérée : Nikolaï se bat comme un homme sans seconde chance, et Anastasia, guidée par les souvenirs de Shao Jun, se bat à ses côtés.",
        "Au bout de cette fuite, Nikolaï met Anastasia en sécurité et échappe à ceux qui les traquaient, mais il ne retrouve pas la vie simple dont il rêvait. Il rejoint Anna et Nadia, et la famille prend le chemin de l'exil, loin d'une Russie devenue inhabitable pour eux. Anastasia doit apprendre à vivre avec ce qu'elle porte en elle, loin des palais et des assassins, dans un anonymat qui est à la fois une perte et une délivrance. Son nom survit surtout dans la mémoire de la Confrérie et de ses descendants, dont l'histoire croisera à nouveau celle des Assassins des décennies plus tard. Son récit est celui d'un homme qui voulait seulement protéger les siens et qui a dû risquer tout ce qu'il aimait pour sauver une enfant que le monde voulait utiliser. Quand l'exil commence, il regarde disparaître à la fois un pays, sa vie d'Assassin, et le début fragile d'une vie d'homme libre."
    ],
    "origins": [
        "Égypte, 49 avant notre ère. Bayek est le medjaÿ de Siwa, gardien respecté d'une oasis perdue dans le désert, mari d'Aya et père du jeune Khemu. Sa vie est simple, enracinée dans les traditions, jusqu'au jour où des hommes masqués de l'Ordre des Anciens, ancêtre secret des Templiers, l'enlèvent avec son fils et les conduisent dans une tombe enfouie sous le temple de Siwa. Là, ils cherchent à forcer Bayek à révéler les secrets du lieu, et dans la lutte, la main de Bayek, guidée par celle de son agresseur, porte le coup qui tue Khemu. Bayek survit, laissé pour mort, mais il ne se relèvera jamais de cette nuit : il a vu son fils mourir de sa propre main. Un an plus tard, il a quitté Siwa et traque les hommes masqués à travers l'Égypte, porté uniquement par la vengeance. Aya mène sa propre enquête, avec la même douleur. Leur deuil les unit, mais commence aussi à les éloigner.",
        "La traque conduit Bayek jusqu'à Alexandrie, immense capitale où se croisent Égyptiens, Grecs et Romains. Il y retrouve Aya, devenue influente dans l'entourage de Cléopâtre, reine déchue qui veut reprendre son trône face à son frère Ptolémée. Bayek comprend peu à peu que l'Ordre n'est pas une simple bande de meurtriers : c'est un réseau qui manipule les puissants, contrôle des régions, exploite les paysans et prépare l'asservissement de l'Égypte. Chaque cible éliminée révèle un nouveau visage du complot et soulage brièvement sa colère, sans apaiser son deuil. Il aide aussi les gens ordinaires qu'il croise, car le medjaÿ en lui refuse de ne vivre que pour tuer. Avec son aigle Senu, qui voit le monde depuis le ciel, il parcourt un pays magnifique et déchiré, des pyramides de Gizeh aux marais du delta du Nil. Pendant ce temps, Pompée est assassiné, Jules César arrive en Égypte, et Cléopâtre joue sa survie entre empires.",
        "Bayek et Aya aident Cléopâtre à reprendre le pouvoir, persuadés qu'elle protégera l'Égypte contre l'Ordre. Ils déjouent des complots, éliminent des membres de l'Ordre infiltrés jusqu'à la cour et assistent à l'alliance entre la reine et César. Mais la victoire a un goût de trahison : une fois sur le trône, Cléopâtre et César s'accommodent de ceux que Bayek voulait détruire. Bayek découvre alors l'identité du chef de l'Ordre, Flavius, Romain proche de César et homme masqué qui a guidé sa main le jour du meurtre de Khemu. Il le traque jusqu'en Cyrénaïque et l'affronte, dans un duel où se mêlent la rage d'un père et le désespoir d'un homme qui sait que tuer Flavius ne ramènera pas son fils. Il l'élimine, mais comprend que la vengeance ne suffit pas : l'Ordre renaîtra tant que personne ne veillera dans l'ombre. Aya, de son côté, poursuit un membre de l'Ordre jusqu'à Rome et participe, des années plus tard, à l'assassinat de César.",
        "De cette douleur naît quelque chose de nouveau. Bayek et Aya fondent les Occultes, organisation qui deviendra la Confrérie des Assassins, avec ses règles et son serment : ne jamais tuer d'innocents, ne jamais compromettre la Confrérie, toujours agir depuis l'ombre. Pour que cette mission survive, ils doivent se séparer : Aya part pour Rome sous le nom d'Amunet, Bayek reste en Égypte pour bâtir le premier bureau et former les premières recrues. Leur adieu est déchirant, car ils s'aiment encore, mais leur fils mort et le monde à protéger passent avant leur bonheur. Bayek, gardien d'oasis brisé par le deuil, devient le fondateur d'une cause qui traversera les millénaires. Quand il regarde le Nil au coucher du soleil, il voit un peuple à protéger et la promesse tenue à Khemu : sa mort n'aura pas été vaine. Ainsi commence la longue histoire des Assassins."
    ],
    "odyssey": [
        "Tout commence par une chute. Enfant, Kassandra regarde son petit frère Alexios être jeté du haut du mont Taygète, à Sparte, parce qu'une prophétie le condamne. Sa mère Myrrine hurle, son beau-père Nikolaos obéit à la loi de la cité, et Kassandra, en tentant de sauver le bébé, pousse le prêtre qui le tenait. Alors Nikolaos la jette elle aussi dans le vide. Elle survit, seule, et grandit loin de Sparte, sur l'île de Céphalonie, où elle devient misthios, mercenaire qui vend sa lance au plus offrant. La lance brisée de son grand-père Léonidas ne la quitte jamais. Autour d'elle, il y a Markos, escroc attachant qui lui doit toujours de l'argent, et la petite Phoïbé, orpheline des rues qui la regarde comme une grande sœur. Kassandra rit, se bat, survit, mais le passé la rattrape le jour où un inconnu mystérieux lui propose une fortune pour tuer un général spartiate : le Loup, c'est-à-dire Nikolaos lui-même.",
        "Elle prend la mer avec Barnabas, capitaine excentrique, et son aigle Ikaros, à bord de l'Adrestia. La Grèce entière brûle : Athènes et Sparte se déchirent dans la guerre du Péloponnèse, et Kassandra navigue entre les deux camps, libre, sans maître. Mais derrière la guerre, une ombre tire les ficelles : le Culte de Kosmos, société secrète qui manipule cités, oracles et rois, et qui la traque depuis l'enfance. À Delphes, la Pythie, terrifiée, lui révèle que le Culte a ordonné la mort de sa famille. Kassandra découvre alors l'impensable : Alexios a survécu à sa chute. Le Culte l'a récupéré, brisé, élevé comme une arme vivante sous le nom de Deimos, le demi-dieu de la terreur. Quand ils se retrouvent face à face, le frère qu'elle pleurait depuis des années la regarde sans amour, seulement avec la rage qu'on lui a apprise.",
        "Alors Kassandra traverse la Grèce entière pour recoller les morceaux de sa famille. Elle retrouve Myrrine, devenue cheffe de l'île de Naxos, qui n'a jamais cessé de chercher ses enfants. Elle croise Périclès dans une Athènes frappée par la peste, voit mourir des amis, dont la jeune Phoïbé, assassinée par le Culte, et cette mort la hante. Elle se bat aux côtés de Brasidas, général spartiate loyal, affronte des bêtes légendaires, des mercenaires, des cultistes masqués tapis dans chaque cité. Peu à peu, elle démasque le chef du Culte : Aspasie, la compagne de Périclès, qui voulait contrôler la Grèce pour la « sauver » d'elle-même. Kassandra refuse ce monde où l'on décide à la place des hommes. Mais sa vraie bataille n'est pas politique : à chaque rencontre, elle tente de parler à Deimos, de lui rappeler qu'il n'est pas un monstre, qu'on lui a volé son enfance, comme on lui a volé la sienne.",
        "Le dénouement se joue là où tout a commencé, au sommet du Taygète. Deimos, abandonné par le Culte qui le jugeait incontrôlable, veut en finir avec elle. Kassandra pose les armes et lui parle, enfin, comme une sœur : elle refuse de le tuer, refuse que le Culte gagne une dernière fois. Alexios s'effondre, brisé, et choisit de vivre. La famille, miraculeusement, se retrouve autour d'une table, avec Myrrine, Nikolaos et même Stentor, le fils adoptif du Loup. Mais Kassandra ne peut pas rester : elle hérite du bâton d'Hermès, artefact des Isu qui la rend presque immortelle, et devient la gardienne silencieuse du monde pendant plus de deux mille ans. En 2018, à Atlantis, elle remet enfin le bâton à Layla Hassan, puis s'éteint doucement, libre, après une vie plus longue que les empires."
    ],
    "valhalla": [
        "En Norvège, la neige est rouge. Enfant, Eivor voit le clan de Kjotve le Cruel massacrer les siens et tuer ses parents sous ses yeux, alors qu'ils refusent de mourir l'arme à la main. Elle survit, recueillie par le roi Styrbjorn, et grandit aux côtés de Sigurd, son frère adoptif, qu'elle aime plus que sa propre vie. Devenue guerrière redoutée, Eivor ne rêve que de vengeance, et elle l'obtient en tuant Kjotve. Mais la Norvège change : le roi Harald veut unifier le pays, et Sigurd refuse de plier le genou. Alors le clan du Corbeau prend la mer vers l'Angleterre, terre riche et divisée entre royaumes saxons, où les Vikings cherchent fortune et un foyer. Sigurd revient d'un voyage lointain accompagné de deux étrangers mystérieux, Basim et Hytham, membres des Occultes, qui offrent à Eivor une lame secrète et parlent d'un ordre ennemi caché dans l'ombre.",
        "En Angleterre, Eivor fonde Ravensthorpe, un village qui grandit au fil des alliances qu'elle noue, hache à la main et parole donnée. Elle combat aux côtés des fils de Ragnar Lothbrok, aide des rois à garder ou prendre leur trône, voit des amis mourir, comme le jeune Ceolbert, tué dans une trahison qui la remplit de rage contre Ivarr le Désossé, qu'elle finit par affronter en duel. Partout, elle traque aussi l'Ordre des Anciens, ancêtre des Templiers, qui infiltre les cours saxonnes. Et toujours, une voix l'accompagne : celle d'Odin, le Père de Tout, qui lui murmure dans ses visions. Car Eivor est la réincarnation d'Odin lui-même, qui a fui la mort de son peuple, les Isu, en se projetant dans le futur. Sigurd, lui aussi, porte l'âme d'un dieu, Tyr, et cette certitude le rend peu à peu étranger, obsédé par une gloire et un destin que lui promet Basim.",
        "Le piège se referme lorsque Sigurd est capturé par Fulke, membre fanatique de l'Ordre, qui le torture pour éveiller le dieu en lui. Eivor traverse l'Angleterre en guerre pour le délivrer et découvre un frère mutilé, un bras en moins, l'esprit brisé. Sigurd ne veut plus de Ravensthorpe ni du clan : il veut partir vers le nord, vers le temple d'Yggdrasil, la machine des Isu qui promet le paradis des guerriers, le Valhalla. Eivor le suit, par amour, jusque dans une grotte de Norvège où les dieux endormis attendent. Là, Basim révèle son vrai visage : il est Loki, l'ennemi d'Odin, réincarné lui aussi, et il veut se venger de celui qui a enchaîné son fils. Le Valhalla n'est qu'une prison dorée, une illusion de batailles éternelles. Eivor comprend qu'Odin, en elle, ne cherche qu'à la posséder et à régner à nouveau.",
        "Alors Eivor fait le choix le plus dur de sa vie : elle refuse Odin. Elle arrache Sigurd à l'illusion, affronte Basim et le laisse prisonnier de la machine, condamné à attendre des siècles. De retour en Angleterre, elle découvre que le roi Alfred, son ennemi le plus redoutable, est en secret le chef de l'Ordre des Anciens, mais un homme las de la violence, qui lui laisse le champ libre en partant fonder un ordre nouveau. Sigurd, lui, renonce à son titre et confie le clan à Eivor avant de partir voyager. Elle devient la jarlskona de Ravensthorpe, non par destin divin, mais par les liens qu'elle a tissés. Des siècles plus tard, sa tombe sera retrouvée en Amérique du Nord par Layla Hassan : Eivor, qui a refusé d'être un dieu, a vécu et voyagé comme une femme libre."
    ],
    "mirage": [
        "Dans les rues de Bagdad, au neuvième siècle, Basim n'est qu'un voleur des bas-fonds, un jeune homme sans famille qui survit de petits larcins pour le compte de commanditaires inconnus. À ses côtés, toujours, il y a Nehal, son amie d'enfance, vive et moqueuse, la seule personne qui le comprenne. Mais la nuit, un djinn aux yeux de feu vient le hanter en cauchemar, et Basim sent qu'un secret terrible dort en lui. Il rêve d'autre chose : rejoindre les Occultes, ces assassins de l'ombre dont on murmure le nom. Le jour où il vole, dans un palais, un artefact étrange qui s'illumine à son contact, tout bascule. Le calife est assassiné cette même nuit, Basim est accusé, traqué, et Nehal disparaît dans la confusion. Blessé et désespéré, il est recueilli par Roshan, une Occulte venue de la forteresse d'Alamut, qui voit en lui quelque chose qu'elle ne s'explique pas.",
        "À Alamut, Basim renaît. Il apprend à grimper, à se fondre dans la foule, à frapper vite et disparaître. Il reçoit la lame secrète et prononce le serment des Occultes, ancêtres des Assassins. Puis Roshan le ramène à Bagdad, sa ville, devenue le terrain de chasse de l'Ordre des Anciens, qui contrôle le califat dans l'ombre. Basim traque les membres de l'Ordre un à un, dans les marchés parfumés, les bains, les palais et les prisons, libérant au passage des innocents et aidant Ali ibn Muhammad, chef de la révolte des Zanj. Chaque cible assassinée lui révèle un morceau du complot, mais aussi un morceau de lui-même : l'Ordre cherche un temple souterrain, une prison ancienne construite par les Isu, et semble le connaître, lui, mieux qu'il ne se connaît. Et Nehal réapparaît, insaisissable, toujours là quand il doute, le poussant à chercher la vérité plutôt qu'à obéir.",
        "Peu à peu, les certitudes de Basim se fissurent. Roshan lui cache des choses, les Occultes lui ordonnent de ne pas approcher du temple, et ses cauchemars deviennent plus précis : le djinn porte son visage. Quand l'Ordre enlève son mentor et attaque les siens, Basim désobéit aux ordres et descend seul dans les profondeurs, sous Bagdad, là où dort la prison des Isu. C'est là que la vérité éclate : Nehal n'existe pas. Elle n'a jamais existé. Elle est la voix de son passé, la part de lui-même qu'il a refoulée, car Basim est la réincarnation de Loki, le dieu rebelle des Isu, emprisonné autrefois dans ce lieu même. Le djinn de ses cauchemars, c'est lui. Toute sa vie, il a fui ce qu'il était, et Nehal n'était que son propre esprit qui le guidait vers la mémoire enfouie.",
        "Dans le temple, Basim fait son choix : au lieu de fuir, il accepte. Il fusionne avec les souvenirs de Loki, récupère une mémoire millénaire, la colère contre Odin qui l'avait enchaîné, et la connaissance des machines des Isu. Quand Roshan le retrouve, elle ne reconnaît plus son élève : l'homme devant elle est à la fois Basim et quelqu'un d'autre, infiniment plus vieux. Elle le laisse partir, incapable de le tuer, et quitte elle-même les Occultes, déçue par leurs mensonges. Basim, lui, remonte à la surface avec un sourire nouveau. Il rejoindra les Occultes, voyagera jusqu'en Norvège, s'approchera d'Eivor, la réincarnation d'Odin, et préparera sa vengeance pendant des siècles, jusqu'à se réveiller dans le monde moderne. Le voleur de Bagdad est devenu l'homme qui traverse le temps."
    ],
    "shadows": [
        "Le Japon de 1581 brûle sous les ambitions d'Oda Nobunaga, le seigneur de guerre qui veut unifier le pays par le fer. À Kyoto, il reçoit une délégation de jésuites portugais et remarque Diogo, un Africain réduit en esclavage, grand, curieux, qui apprend vite la langue et les usages. Nobunaga le prend à son service, le renomme Yasuke et fait de lui un samouraï, chose inouïe pour un étranger. Six mois plus tard, Yasuke marche avec l'armée de Nobunaga sur la province d'Iga, pays des shinobi, pour écraser l'Iga-ikki. Là vit Fujibayashi Naoe, jeune kunoichi formée par son père Nagato. Pendant l'invasion, Nagato lui confie sa lame cachée et l'envoie récupérer un coffret dissimulé dans un tombeau ancien, à protéger à tout prix. Mais des samouraïs masqués la prennent en embuscade, lui arrachent le coffret, et lorsque Nagato vient à son secours, ils le blessent mortellement. Avant de mourir, il ne lui laisse qu'une consigne : suivre la lame.",
        "Naoe survit, le cœur plein de rage. Recueillie par Tomiko, amie de sa famille, elle se lance sur la piste des hommes masqués, le Shinbakufu, et commence à les éliminer un à un. Akechi Mitsuhide, général de Nobunaga, lui désigne son propre maître comme le chef du groupe, et Naoe s'infiltre dans le temple Honnō-ji pour tuer le démon d'Iga. Mais Nobunaga, acculé par la trahison de Mitsuhide, lui révèle qu'il n'appartient pas au Shinbakufu, avant de se donner la mort avec l'aide de Yasuke. Devenu rōnin, sans maître ni but, Yasuke vient trouver Naoe et lui demande de le laisser l'aider : à Iga, il a tué Momochi Sandayu, chef des shinobi, qui l'avait supplié de protéger la jeune fille. Naoe refuse d'abord de pardonner à l'homme qui a participé au massacre des siens. C'est Junjirō, le jeune garçon qu'elle a recueilli, qui la fait changer : le samouraï masqué qu'elle a tué était son père à lui, et Junjirō a appris à lui pardonner.",
        "Ensemble, la shinobi de l'ombre et le samouraï à la force immense traquent le Shinbakufu à travers le Kansai, entre châteaux, rizières et villes en fête, au fil des saisons. Naoe découvre peu à peu qui étaient vraiment ses parents : sa mère Tsuyu appartenait aux Assassins, chargés par l'empereur de fonder une nouvelle Confrérie au Japon et de protéger les trois trésors sacrés impériaux, cachés chacun dans un coffret comme celui qu'on lui a volé. Avec Tomiko et Junjirō, Naoe et Yasuke fondent la Kakushiba-ikki, la Ligue de la Lame Cachée, et recrutent des alliés pour continuer cette mission. Pendant ce temps, Yasuke affronte son propre passé : les Templiers portugais qui l'avaient asservi soutiennent le Shinbakufu dans l'ombre, et leur chef, Nuno Caro, est l'homme qui a tué sa mère des années plus tôt.",
        "Le dénouement se joue à la bataille de Yamazaki, où Naoe et Yasuke rejoignent Hashiba Hideyoshi pour écraser Mitsuhide, réfugié au château de Shōryūji. Avant de mourir, Mitsuhide révèle le vrai chef du Shinbakufu : Ashikaga Yoshiaki, l'ancien shogun déchu, qui voulait reconquérir le pouvoir. Confronté, Yoshiaki échange sa vie contre le coffret volé et une information : une Assassin ressemblant à Tsuyu a été aperçue, sa mère est peut-être encore vivante. Naoe rapporte le coffret dans la cachette des Assassins et tient enfin la promesse faite à son père. Hattori Hanzō, qui avait trahi les siens par jalousie envers Nagato, lui remet un deuxième coffret et accepte de l'aider à retrouver Tsuyu. Yasuke, de son côté, élimine les Templiers du Japon, tue Nuno Caro et se proclame membre de la Ligue, déclarant la guerre à l'Ordre. La vengeance est accomplie, mais pour Naoe comme pour Yasuke, le vrai chemin commence : protéger le Japon, dans l'ombre, et retrouver une mère perdue."
    ]
};

// ===== A partir d'ici, ce n'est plus des donnees : c'est la logique qui affiche =====
// forEach = repete pour chaque jeu : on range son recit DANS sa fiche (jeu.recit),
// pour pouvoir l'afficher facilement plus bas. || [] veut dire : si un jeu n'avait
// pas de recit, on met une liste vide au lieu de planter.
histoires.forEach(function (jeu) { jeu.recit = RECITS[jeu.id] || []; });

// ==================================================
// 1. RECHERCHE, FILTRES, COMPTEUR & 19 CARTES (index.html)
// ==================================================
// On va chercher dans la page les elements de l'accueil, par leur id ou leur classe :
// #grille-14-jeux (la grille des cartes), .filtre-btn (boutons de categorie),
// #recherche-jeu (le champ de recherche), #compteur-jeux (le texte "X / 19 opus").
// getElementById cherche par id unique ; querySelectorAll cherche par classe CSS
// et rend une liste. Sur jeu.html ces elements n'existent pas : les boites vaudront
// null (rien), et le code plus bas verifie toujours avant de s'en servir.
const grilleJeux = document.getElementById("grille-14-jeux");
const boutonsFiltres = document.querySelectorAll(".filtre-btn");
const champRecherche = document.getElementById("recherche-jeu");
const compteurJeux = document.getElementById("compteur-jeux");

// L'etat actuel des filtres de l'accueil. let = ces boites CHANGENT quand on clique :
// filtreActif = categorie choisie, triActif = ordre de tri, typeActif = principal/spin-off.
let filtreActif = "tous";
let triActif = "sortie";
let typeActif = "tous";
// Petit dictionnaire id du jeu -> annee ou commence son histoire (negatif = avant J.-C.),
// utilise uniquement pour le tri "historique" (du plus ancien au plus recent).
// Année de début de l'histoire de chaque jeu, pour le tri historique.
const ANNEES_HISTORIQUES = { "odyssey": -431, "origins": -49, "mirage": 861, "valhalla": 873,
  "ac1": 1191, "ac2": 1476, "brotherhood": 1499, "revelations": 1511,
  "chronicles-china": 1526, "shadows": 1579, "black-flag": 1715, "freedom-cry": 1735,
  "rogue": 1752, "ac3": 1754, "liberation": 1765, "unity": 1789, "syndicate": 1868,
  "chronicles-india": 1841, "chronicles-russia": 1918 };
// Le texte tape dans la recherche, mis a jour a chaque lettre (voir plus bas).
let termeRecherche = "";

// LA fonction centrale de l'accueil : elle recalcule quelles cartes montrer
// (filtres + recherche + tri) puis redessine la grille #grille-14-jeux.
// Elle est appelee au chargement, puis a chaque clic de filtre et chaque lettre tapee.
function mettreAJourAffichageJeux() {
//    Si on n'est pas sur l'accueil (pas de grille), on s'arrete tout de suite :
//    return = sortir de la fonction. !grilleJeux veut dire "grilleJeux est vide".
    if (!grilleJeux) return;
    grilleJeux.innerHTML = "";

//    Petite fonction courte (=>) qui enleve les accents et passe en minuscules,
//    pour que taper "ezio" ou "Ézio" trouve la meme chose.
    const sansAccents = (texte) => texte.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const rechercheNettoyee = sansAccents(termeRecherche.trim());

//    filter = garde seulement les jeux qui passent les trois tests :
//    bonne categorie, bon type, et le texte cherche present quelque part
//    (titre, heros, epoque, relique, citation, personnages...).
//    === compare exactement ; || veut dire "ou" ; && veut dire "et".
//    Les `...${...}` sont des gabarits de texte : on insere des valeurs dans du texte.
    const listeFiltree = histoires.filter((jeu) => {
        const correspondCategorie = filtreActif === "tous" || jeu.categorie === filtreActif;
        const correspondType = typeActif === "tous" || jeu.type === typeActif;
        const texteComplet = sansAccents(`${jeu.titre} ${jeu.heros} ${jeu.epoque} ${jeu.factionEnnemie} ${jeu.relique} ${jeu.anneeSortie} ${jeu.citation} ${jeu.antagonistes} ${jeu.personnagesEtLieux.map(x => x.nom).join(" ")}`);
        const correspondRecherche = !rechercheNettoyee || texteComplet.includes(rechercheNettoyee);
        return correspondCategorie && correspondType && correspondRecherche;
    });

//    Le tri de la liste gardee : par annee historique, par titre (A-Z),
//    ou par annee de sortie (le cas par defaut, else).
    if (triActif === "historique") {
        listeFiltree.sort((a, b) => (ANNEES_HISTORIQUES[a.id] || 0) - (ANNEES_HISTORIQUES[b.id] || 0));
    } else if (triActif === "titre") {
        listeFiltree.sort((a, b) => a.titre.localeCompare(b.titre, "fr"));
    } else {
        listeFiltree.sort((a, b) => a.anneeSortie - b.anneeSortie);
    }

//    On met a jour le compteur affiche, par exemple "7 / 19 opus affiches".
//    textContent = on remplace juste le texte de l'element.
    if (compteurJeux) {
        compteurJeux.textContent = `${listeFiltree.length} / ${histoires.length} opus affichés`;
    }

//    Si aucun jeu ne passe les filtres, on affiche un message vide a la place
//    des cartes, et on s'arrete (return). innerHTML = on remplace le HTML interieur.
    if (listeFiltree.length === 0) {
        grilleJeux.innerHTML = `<div class="message-vide">Aucun jeu ne correspond à votre recherche ou au filtre sélectionné.</div>`;
        return;
    }

//    Pour chaque jeu garde, on fabrique sa carte cliquable : un lien <a> vers
//    jeu.html?id=..., avec l'illustration en fond (IMAGES_JEUX, charge avant ce fichier),
//    sa couleur, son numero, son titre et son epoque. appendChild = on ajoute
//    la carte dans la grille. Le ? : dans le gabarit veut dire "si... alors... sinon".
    listeFiltree.forEach((jeu) => {
        const carteBtn = document.createElement("a");
        carteBtn.href = `jeu.html?id=${jeu.id}`;
        carteBtn.className = "bouton-jeu";
        carteBtn.style.backgroundImage = `url('${IMAGES_JEUX[jeu.image]}')`;
        carteBtn.style.setProperty("--btn-accent", jeu.couleurPrincipale);

        carteBtn.innerHTML = `
            ${jeu.type === "spin-off" ? `<span class="bouton-type">Spin-off</span>` : ""}
            <div class="bouton-contenu">
                <div class="bouton-num">${jeu.type === "spin-off" ? "SPIN-OFF" : "OPUS " + jeu.num} • ${jeu.anneeSortie}</div>
                <div class="bouton-titre">${jeu.titre}</div>
                <div class="bouton-epoque">${jeu.epoque}</div>
                <div class="bouton-ouvrir">Ouvrir le dossier complet →</div>
            </div>
        `;

        grilleJeux.appendChild(carteBtn);
    });
}

// Demarrage de l'accueil (seulement si la grille existe, donc sur index.html) :
// premier affichage, puis on branche les clics.
if (grilleJeux) {
    mettreAJourAffichageJeux();

//    Clic sur un bouton de categorie (.filtre-btn) : on enleve la classe "actif"
//    de tous les boutons (classList.remove), on la met sur celui clique (classList.add),
//    on retient son choix lu dans data-filtre (dataset.filtre), puis on reaffiche.
    boutonsFiltres.forEach((btn) => {
        btn.addEventListener("click", () => {
            boutonsFiltres.forEach(b => b.classList.remove("actif"));
            btn.classList.add("actif");
            filtreActif = btn.dataset.filtre;
            mettreAJourAffichageJeux();
        });
    });

//    Meme principe pour les boutons de tri (.tri-btn, choix lu dans data-tri).
    document.querySelectorAll(".tri-btn[data-tri]").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".tri-btn[data-tri]").forEach(b => b.classList.remove("actif"));
            btn.classList.add("actif");
            triActif = btn.dataset.tri;
            mettreAJourAffichageJeux();
        });
    });

//    Meme principe pour les boutons principal / spin-off (.type-btn, data-type).
    document.querySelectorAll(".type-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".type-btn").forEach(b => b.classList.remove("actif"));
            btn.classList.add("actif");
            typeActif = btn.dataset.type;
            mettreAJourAffichageJeux();
        });
    });

//    A chaque lettre tapee dans #recherche-jeu (evenement "input"), on retient
//    le texte et on reaffiche la grille. addEventListener = ecouter un evenement.
    if (champRecherche) {
        champRecherche.addEventListener("input", (e) => {
            termeRecherche = e.target.value;
            mettreAJourAffichageJeux();
        });
    }
}

// ==================================================
// 2. PAGE DÉTAILLÉE + COULEURS DA + DONNÉES D'ARCHIVE (jeu.html)
// ==================================================
// On cherche #detail-jeu : il n'existe que sur jeu.html. S'il est absent,
// tout le bloc suivant est saute (on est sur l'accueil).
const zoneDetail = document.getElementById("detail-jeu");

// ===== Fiche d'un jeu (jeu.html) : on construit toute la page du jeu demande =====
if (zoneDetail) {
//    On lit l'adresse de la page : dans jeu.html?id=ac2, params.get("id") donne "ac2".
    const params = new URLSearchParams(window.location.search);
    const idDemande = params.get("id");

//    On cherche la place du jeu demande dans la liste (findIndex = numero de la
//    premiere fiche qui correspond). -1 veut dire "pas trouve".
    const indexJeu = histoires.findIndex(j => j.id === idDemande);
//    Id inconnu : on affiche "Archive introuvable" et un lien de retour.
    if (indexJeu === -1) {
        document.title = "Archive introuvable — Derrière l'Histoire";
        zoneDetail.innerHTML =
            '<div class="archive-introuvable">' +
            '<p class="tag-animus">SYNCHRONISATION PERDUE</p>' +
            '<h2>Archive introuvable</h2>' +
            '<p>Cette mémoire génétique n\'existe pas dans les archives. Le lien est peut-être mal copié.</p>' +
            '<a class="btn-rouge" href="index.html#jeux-14">Retour aux 19 jeux</a></div>';
    }
//    Le jeu a afficher : celui demande, ou le premier de la liste par securite.
//    !== veut dire "different de". La forme "condition ? A : B" = si vrai A, sinon B.
    const jeu = indexJeu !== -1 ? histoires[indexJeu] : histoires[0];

//    On donne a toute la page les couleurs du jeu (variables CSS --accent...) :
//    bordures, titres et halos prennent la couleur de l'opus.
    document.documentElement.style.setProperty("--accent", jeu.couleurPrincipale);
    document.documentElement.style.setProperty("--accent-secondaire", jeu.couleurSecondaire);
    document.documentElement.style.setProperty("--accent-glow", jeu.couleurGlow);

//    Le titre de l'onglet du navigateur devient le titre du jeu.
    document.title = `${jeu.titre} — Archives de l'Animus`;

//    On compte les mots des sections pour estimer le temps de lecture
//    (environ 180 mots par minute), affiche dans le badge "Lecture : environ X min".
    const motsFiche = [jeu.presentation, jeu.contexte, jeu.intrigue, jeu.histoirePasse, jeu.histoirePresent, jeu.enjeux]
        .flat().join(" ").split(/\s+/).length;
    const minutesLecture = Math.max(1, Math.round(motsFiche / 180));
//    On transforme les id de jeuxLies en vraies fiches (map + find), en enlevant
//    les id introuvables (filter(Boolean) = garde seulement ce qui existe).
    const jeuxLies = jeu.jeuxLies.map(id => histoires.find(j => j.id === id)).filter(Boolean);

//    Le jeu precedent et le jeu suivant dans la liste, pour les boutons
//    "← jeu precedent / jeu suivant →" en bas de fiche (null = aucun, aux extremites).
    const precedent = indexJeu > 0 ? histoires[indexJeu - 1] : null;
    const suivant = indexJeu < histoires.length - 1 ? histoires[indexJeu + 1] : null;

//    Les couleurs du jeu sont aussi posees sur la zone de la fiche elle-meme.
    zoneDetail.style.setProperty("--accent-jeu", jeu.couleurPrincipale);
    zoneDetail.style.setProperty("--accent-jeu-2", jeu.couleurSecondaire);
//    LE gros morceau : on ecrit tout le HTML de la fiche d'un coup dans #detail-jeu.
//    C'est un gabarit `...` : les ${...} inserent les valeurs de la fiche
//    (titre, heros, image de fond, sections 1 a 8...). Chaque liste de paragraphes
//    est transformee en <p>...</p> par map(...).join("") : map fabrique un morceau
//    par paragraphe, join les colle en un seul texte.
//    Ne pas inserer de commentaire au milieu de ce gabarit : c'est du texte affiche.
    if (indexJeu !== -1) zoneDetail.innerHTML = `
        <header class="entete-dossier" style="background-image: url('${IMAGES_JEUX[jeu.image]}');">
            <div class="entete-dossier-contenu">
                <p class="tag-animus">ARCHIVE MÉMOIRE #${jeu.num} // SORTIE ${jeu.anneeSortie}</p>
                <h1>${jeu.titre}</h1>
                <div class="badges-infos">
                    <span><strong>Protagoniste(s) :</strong> ${jeu.heros}</span>
                    <span><strong>Époque & Lieux :</strong> ${jeu.epoque}</span>
                    <span class="badge-lecture"><strong>Lecture :</strong> environ ${minutesLecture} min</span>
                </div>
            </div>
        </header>

        <section class="bloc-chapitre">
            <div class="grille-archive">
                <div class="boite-archive">
                    <small>Année de sortie</small>
                    <strong>${jeu.anneeSortie}</strong>
                </div>
                <div class="boite-archive">
                    <small>Faction adverse</small>
                    <strong>${jeu.factionEnnemie}</strong>
                </div>
                <div class="boite-archive">
                    <small>Artefact / Relique clé</small>
                    <strong>${jeu.relique}</strong>
                </div>
                <div class="boite-archive">
                    <small>Antagonistes</small>
                    <strong>${jeu.antagonistes}</strong>
                </div>
            </div>
            <blockquote class="citation-opus">${jeu.citation}</blockquote>
        </section>

        <nav class="barre-ancres">
            <a href="#sec-presentation" class="ancre-btn">1. Présentation</a>
            <a href="#sec-contexte" class="ancre-btn">2. Contexte & Époque</a>
            <a href="#sec-intrigue" class="ancre-btn">3. Intrigue Complète</a>
            <a href="#sec-recit" class="ancre-btn">4. Le Récit</a>
            <a href="#sec-histoire" class="ancre-btn">5. Histoire du Passé</a>
            <a href="#sec-present" class="ancre-btn">6. Présent & Isu</a>
            <a href="#sec-enjeux" class="ancre-btn">7. Enjeux</a>
            <a href="#sec-persos" class="ancre-btn">8. Personnages & Lieux</a>
        </nav>

        <section id="sec-presentation" class="bloc-chapitre bloc-presentation">
            <h2>1. Présentation du Jeu</h2>
            ${jeu.presentation.map(p => `<p>${p}</p>`).join("")}
        </section>

        <section id="sec-contexte" class="bloc-chapitre">
            <h2>2. Contexte Historique</h2>
            ${jeu.contexte.map(p => `<p>${p}</p>`).join("")}
        </section>

        <section id="sec-intrigue" class="bloc-chapitre bloc-intrigue">
            <h2>3. Intrigue Complète — Tout ce qui se passe</h2>
            ${jeu.intrigue.map(p => `<p>${p}</p>`).join("")}
        </section>

        <section id="sec-recit" class="bloc-chapitre bloc-recit">
            <h2>4. Le Récit — Comme si tu revivais le jeu</h2>
            ${jeu.recit.map(p => `<p>${p}</p>`).join("")}
        </section>

        <section id="sec-histoire" class="bloc-chapitre">
            <h2>5. Histoire du Passé (Récit Intégral)</h2>
            ${jeu.histoirePasse.map(p => `<p>${p}</p>`).join("")}
        </section>

        <section id="sec-present" class="bloc-chapitre">
            <h2>6. Intrigue du Présent, Animus & Civilisation Isu</h2>
            ${jeu.histoirePresent.map(p => `<p>${p}</p>`).join("")}
        </section>

        <section id="sec-enjeux" class="bloc-chapitre bloc-enjeux">
            <h2>7. Enjeux — Assassins contre Templiers</h2>
            ${jeu.enjeux.map(p => `<p>${p}</p>`).join("")}
        </section>

        <section id="sec-persos" class="bloc-chapitre">
            <h2>8. Personnages Clés & Lieux Emblématiques</h2>
            <div class="grille-persos">
                ${jeu.personnagesEtLieux.map(item => `
                    <div class="carte-perso">
                        <strong>${item.nom}</strong>
                        <span>${item.role}</span>
                    </div>
                `).join("")}
            </div>
        </section>

        <section class="bloc-chapitre bloc-presentation">
            <h2>Jeux Liés</h2>
            <div class="jeux-lies">
                ${jeuxLies.map(j => `<a href="jeu.html?id=${j.id}" class="lien-jeu-lie">${j.titre}</a>`).join("")}
            </div>
        </section>

        <div class="nav-opus">
            ${precedent ? `<a href="jeu.html?id=${precedent.id}" class="btn-opus">← ${precedent.titre}</a>` : `<span></span>`}
            <a href="index.html#jeux-14" class="btn-opus">Tous les 19 jeux</a>
            ${suivant ? `<a href="jeu.html?id=${suivant.id}" class="btn-opus">${suivant.titre} →</a>` : `<span></span>`}
        </div>
    `;
}
// ===== Effets visuels (accueil et fiches) =====
// (function effetsVisuels() { ... })(); = une fonction qui se lance toute seule
// tout de suite ; son contenu reste prive, il ne melange pas les autres fichiers.
/* Effets visuels : inclinaison 3D des cartes + apparition des sections */
(function effetsVisuels() {
//    On respecte le reglage "reduire les animations" du systeme du visiteur.
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* Les sections apparaissent en montant quand on descend la page */
//    Apparition douce : les blocs .section-bloc et .carte-lore recoivent la classe
//    "reveler", puis "visible" quand ils entrent dans l'ecran (IntersectionObserver
//    = un guetteur qui previent quand un element devient visible au defilement).
    const sections = document.querySelectorAll(".section-bloc, .carte-lore");
    if ("IntersectionObserver" in window && !reduit) {
        const observateur = new IntersectionObserver(function (entrees) {
            entrees.forEach(function (entree) {
                if (entree.isIntersecting) {
                    entree.target.classList.add("visible");
                    observateur.unobserve(entree.target);
                }
            });
        }, { threshold: 0.12 });
        sections.forEach(function (section) {
            section.classList.add("reveler");
            observateur.observe(section);
        });
    }

    /* Inclinaison 3D : la carte suit légèrement la souris (ordinateur seulement) */
//    Inclinaison 3D des cartes .bouton-jeu : seulement si la souris peut survoler
//    (pas sur telephone) et si les animations sont autorisees, sinon on sort (return).
    if (reduit || !window.matchMedia("(hover: hover)").matches) return;
//    A chaque mouvement de souris, la carte sous le curseur penche legerement
//    vers lui (rotateX / rotateY), et les autres reviennent a plat.
    document.addEventListener("pointermove", function (evenement) {
        const carte = evenement.target.closest(".bouton-jeu");
        document.querySelectorAll(".bouton-jeu").forEach(function (autre) {
            if (autre !== carte) autre.style.transform = "";
        });
        if (!carte) return;
        const zone = carte.getBoundingClientRect();
        const x = (evenement.clientX - zone.left) / zone.width - 0.5;
        const y = (evenement.clientY - zone.top) / zone.height - 0.5;
        carte.style.transform =
            "translateY(-8px) rotateX(" + (-y * 9).toFixed(2) + "deg) rotateY(" + (x * 11).toFixed(2) + "deg)";
    });
})();

// Boutons "Lire la suite / Reduire" des cartes lore de l'accueil (.btn-lire-suite) :
// un clic montre ou cache le texte .lore-suite de la meme carte, et change le libelle.
/* Cartes lore de l'accueil : bouton Lire la suite / Réduire */
document.querySelectorAll(".btn-lire-suite").forEach(function (bouton) {
    bouton.addEventListener("click", function () {
        const suite = bouton.parentElement.querySelector(".lore-suite");
        const ouvert = !suite.hidden;
        suite.hidden = ouvert;
        bouton.textContent = ouvert ? "Lire la suite ↓" : "Réduire ↑";
    });
});

// ===== Couleurs vivantes : les accents changent tout seuls, en douceur =====
// Meme principe de fonction auto-lancee. Si les animations sont reduites, on sort.
/* Couleurs vivantes des cartes : toutes les 5 secondes, chaque carte
   prend au hasard la couleur d'un des 19 jeux (vert, jaune, rouge,
   orange, bleu...), en fondu doux, sans jamais s'arrêter. */
(function couleursVivantes() {
    /* marche sur l'accueil (cartes + lore) et dans les fiches */
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
//    La palette = la couleur principale de chacun des 19 jeux (map).
    const palette = histoires.map(function (jeu) { return jeu.couleurPrincipale; });
//    Un tour de changement : chaque carte de jeu, carte lore, citation et fiche
//    recoit une couleur tiree au hasard dans la palette, avec un petit decalage
//    dans le temps (setTimeout) pour que tout ne change pas d'un coup.
    function changerCouleurs() {
        document.querySelectorAll(".bouton-jeu").forEach(function (carte, index) {
            setTimeout(function () {
                const couleur = palette[Math.floor(Math.random() * palette.length)];
                carte.style.setProperty("--btn-accent", couleur);
            }, index * 140);
        });
        /* Les deux cartes lore aussi, chacune sa couleur au hasard */
        document.querySelectorAll(".carte-lore").forEach(function (carte, index) {
            setTimeout(function () {
                const couleur = palette[Math.floor(Math.random() * palette.length)];
                carte.style.setProperty("--lore-accent", couleur);
            }, index * 700);
        });
        /* Et dans une fiche : bordures, titres et lettrine suivent */
        const titreLore = document.querySelector("#lore h2");
        if (titreLore) titreLore.style.setProperty("--lore-accent", palette[Math.floor(Math.random() * palette.length)]);
        /* Citations des deux camps dans le pied de page : même principe */
        document.querySelectorAll(".citation-vivante").forEach(function (citation, index) {
            setTimeout(function () {
                citation.style.setProperty("--lore-accent", palette[Math.floor(Math.random() * palette.length)]);
            }, index * 700);
        });
        const fiche = document.getElementById("detail-jeu") || document.querySelector(".zone-detail");
        if (fiche) {
            const jeu = histoires[Math.floor(Math.random() * histoires.length)];
            fiche.style.setProperty("--accent-jeu", jeu.couleurPrincipale);
            fiche.style.setProperty("--accent-jeu-2", jeu.couleurSecondaire);
        }
    }
    /* Rythme : 5 secondes de couleur stable, puis 2,5 secondes de passage
       progressif vers la suivante (le passage ne compte pas dans les 5) */
//    Le rythme : on attend 5 secondes, on change les couleurs, on attend 2,5 secondes
//    (le fondu), puis on recommence. setTimeout = "fais ceci apres X millisecondes".
    function cycleCouleurs() {
        setTimeout(function () {
            changerCouleurs();
            setTimeout(cycleCouleurs, 2500);
        }, 5000);
    }
    /* Couleurs de départ tirées au hasard dès l'ouverture de la page */
//    Couleurs de depart posees tout de suite a l'ouverture, puis le cycle demarre.
    document.querySelectorAll(".carte-lore").forEach(function (carte) {
        carte.style.setProperty("--lore-accent", palette[Math.floor(Math.random() * palette.length)]);
    });
    const titreLore = document.querySelector("#lore h2");
    if (titreLore) titreLore.style.setProperty("--lore-accent", palette[Math.floor(Math.random() * palette.length)]);
    document.querySelectorAll(".citation-vivante").forEach(function (citation) {
        citation.style.setProperty("--lore-accent", palette[Math.floor(Math.random() * palette.length)]);
    });
    cycleCouleurs();
})();
