/* Lieux de la carte du monde */
const LIEUX = [
 {
  "couleur": "#c8a24a",
  "epoque": "1191",
  "evenement": "Altaïr y mène une de ses missions d'assassinat les plus exposées, au cœur d'une ville sous haute surveillance.",
  "id": "jerusalem",
  "jeux": [
   "ac1"
  ],
  "lat": 31.78,
  "lon": 35.22,
  "nom": "Jérusalem",
  "pays": "Terre Sainte",
  "presentation": "Jérusalem est une ville disputée, dense et lumineuse, où Altaïr avance entre marchés, toits et lieux saints sous le regard des gardes. Dans le jeu, ses quartiers servent de terrain d'enquête: écouter, suivre, dérober des informations, puis frapper une cible importante avant de disparaître dans la foule. L'ambiance mêle ferveur religieuse, tension politique et poussière dorée. Chaque ruelle semble surveillée, et la verticalité des monuments rappelle que la ville est à la fois sacrée, fragile et dangereuse pour un Assassin seul."
 },
 {
  "couleur": "#b45309",
  "epoque": "1191",
  "evenement": "Altaïr y traque une cible puissante en se fondant dans l'agitation des marchés.",
  "id": "damas",
  "jeux": [
   "ac1"
  ],
  "lat": 33.51,
  "lon": 36.29,
  "nom": "Damas",
  "pays": "Syrie",
  "presentation": "Damas apparaît comme une grande cité marchande, animée par ses souks, ses cours ombragées et ses toits serrés les uns contre les autres. Altaïr y observe la vie quotidienne pour préparer ses assassinats, en profitant de la foule comme d'un camouflage naturel. Le jeu y oppose la richesse visible des puissants à la peur diffuse des habitants. L'atmosphère est chaude, bruyante et oppressante, avec des gardes partout et le sentiment constant qu'une dénonciation peut surgir d'une simple conversation entendue au marché."
 },
 {
  "couleur": "#64748b",
  "epoque": "1191",
  "evenement": "Altaïr y affronte l'atmosphère d'un port de guerre tenu par les forces croisées.",
  "id": "acre",
  "jeux": [
   "ac1"
  ],
  "lat": 32.79,
  "lon": 35.07,
  "nom": "Saint-Jean-d'Acre",
  "pays": "Terre Sainte",
  "presentation": "Saint-Jean-d'Acre est un port fortifié, plus militaire et plus rude que les autres villes visitées par Altaïr. Ses quais, ses entrepôts et ses rues étroites racontent une cité tournée vers la guerre et le ravitaillement des armées croisées. Dans le jeu, on y ressent une présence armée constante, qui rend les déplacements discrets plus délicats. L'ambiance est grise, salée par la mer, presque étouffante. Acre donne l'impression d'une place tenue par la force, où chaque assassinat risque de déclencher une alerte immédiate."
 },
 {
  "couleur": "#991b1b",
  "epoque": "1191",
  "evenement": "Altaïr y est jugé et rétrogradé après une mission qui a mal tourné.",
  "id": "masyaf",
  "jeux": [
   "ac1"
  ],
  "lat": 35.07,
  "lon": 36.34,
  "nom": "Masyaf",
  "pays": "Syrie",
  "presentation": "Masyaf est le refuge des Assassins, une forteresse perchée au-dessus d'un village, loin de l'agitation des grandes villes. C'est là qu'Altaïr reçoit ses ordres, rend compte de ses missions et affronte les conséquences de ses erreurs. Le lieu fonctionne comme un foyer austère, organisé autour de la discipline et de l'obéissance au maître de l'Ordre. L'ambiance y est calme en apparence, mais lourde de secrets. Entre les tours et les jardins, Masyaf incarne à la fois la protection, le jugement et le doute."
 },
 {
  "couleur": "#d97706",
  "epoque": "1476-1499",
  "evenement": "Ezio y voit sa famille frappée par un complot qui change sa vie à jamais.",
  "id": "florence",
  "jeux": [
   "ac2"
  ],
  "lat": 43.77,
  "lon": 11.25,
  "nom": "Florence",
  "pays": "Italie",
  "presentation": "Florence est le berceau d'Ezio Auditore, une cité d'art, de banques et de rivalités familiales où la beauté côtoie le complot. Le jeu la montre éclatante, avec ses palais, ses églises et ses places où la foule commente la vie publique. Ezio y grandit, y perd sa famille, puis y revient en Assassin pour venger les siens. L'ambiance mêle fêtes, rumeurs et surveillance des gardes. Chaque toit offre une échappatoire, mais chaque rue rappelle aussi ce que la ville lui a pris."
 },
 {
  "couleur": "#0e7490",
  "epoque": "1481-1488",
  "evenement": "Ezio y utilise le carnaval et la foule masquée pour approcher ses cibles.",
  "id": "venise",
  "jeux": [
   "ac2"
  ],
  "lat": 45.44,
  "lon": 12.34,
  "nom": "Venise",
  "pays": "Italie",
  "presentation": "Venise transforme la traque en jeu d'eau, de ponts et de toits glissants au-dessus des canaux. Ezio y découvre une ville de marchands, de masques et de secrets, où les déplacements se font autant en gondole qu'en escaladant les façades. Le jeu y déploie une ambiance festive et trompeuse: derrière le carnaval et les palais, les complots politiques avancent en silence. La lumière sur l'eau rend la cité magnifique, mais ses ruelles étroites et ses gardes rappellent qu'elle reste un piège élégant."
 },
 {
  "couleur": "#65a30d",
  "epoque": "1476-1507",
  "evenement": "La villa Auditore y est attaquée, forçant Ezio à fuir et à repartir de zéro.",
  "id": "monteriggioni",
  "jeux": [
   "ac2",
   "brotherhood"
  ],
  "lat": 43.39,
  "lon": 11.22,
  "nom": "Monteriggioni",
  "pays": "Italie",
  "presentation": "Monteriggioni est une petite cité fortifiée de Toscane qui devient le refuge de la famille Auditore. Ezio peut y investir, y faire revivre les boutiques et y retrouver un semblant de foyer entre deux missions. Le jeu en fait un lieu de respiration, plus intime que Florence ou Venise, où les murs protègent autant qu'ils rappellent la fragilité du clan. L'ambiance y est rurale, chaleureuse et mélancolique. C'est une maison à reconstruire, mais aussi une cible que les ennemis des Assassins finiront par menacer."
 },
 {
  "couleur": "#7c2d12",
  "epoque": "1488",
  "evenement": "Ezio y défend la ville aux côtés de Caterina Sforza face à ses ennemis.",
  "id": "forli",
  "jeux": [
   "ac2"
  ],
  "lat": 44.22,
  "lon": 12.04,
  "nom": "Forlì",
  "pays": "Italie",
  "presentation": "Forlì est une ville de Romagne marquée par les luttes de pouvoir entre seigneurs italiens. Ezio y vient aider une alliée assiégée, dans un contexte où la politique se règle par les armes autant que par les alliances. Le jeu y montre des marais, des remparts et une cité sous pression, moins éclatante que Florence mais plus âpre. L'ambiance est tendue, presque guerrière, avec le sentiment que chaque aide a un prix. Forlì rappelle que l'Italie de la Renaissance est aussi un échiquier violent."
 },
 {
  "couleur": "#b91c1c",
  "epoque": "1500-1507",
  "evenement": "Ezio y fonde une nouvelle Confrérie pour reprendre la ville aux Borgia.",
  "id": "rome",
  "jeux": [
   "brotherhood"
  ],
  "lat": 41.9,
  "lon": 12.49,
  "nom": "Rome",
  "pays": "Italie",
  "presentation": "Rome est une capitale immense et fatiguée, où les ruines antiques côtoient le pouvoir de la papauté et l'emprise des Borgia. Ezio y arrive pour reconstruire la Confrérie, libérer les quartiers et rallier des recrues à sa cause. Le jeu fait de la ville un territoire à reconquérir tour après tour, boutique après boutique. L'ambiance mêle grandeur passée, corruption présente et espoir de renouveau. Gravir le Colisée ou traverser le Tibre donne le sentiment de marcher dans une histoire plus vaste que soi."
 },
 {
  "couleur": "#0f766e",
  "epoque": "1511-1512",
  "evenement": "Ezio y suit la piste des clés laissées par Altaïr des siècles plus tôt.",
  "id": "constantinople",
  "jeux": [
   "revelations"
  ],
  "lat": 41.01,
  "lon": 28.98,
  "nom": "Constantinople",
  "pays": "Empire ottoman",
  "presentation": "Constantinople accueille un Ezio vieillissant, venu chercher les traces d'Altaïr et les secrets laissés par les Assassins d'autrefois. La ville, carrefour entre continents, déploie ses dômes, ses bazars et ses toits face à la mer. Le jeu y oppose la splendeur ottomane aux intrigues de palais et aux restes d'un ordre templier caché. L'ambiance est mélancolique, presque crépusculaire pour un héros qui sent le temps passer. Chaque quartier semble contenir une mémoire ancienne, et chaque poursuite rappelle que la cité ne se laisse jamais vraiment posséder."
 },
 {
  "couleur": "#92400e",
  "epoque": "1512",
  "evenement": "Ezio y infiltre une cité souterraine tenue par ses ennemis avant de s'en échapper.",
  "id": "cappadoce",
  "jeux": [
   "revelations"
  ],
  "lat": 38.64,
  "lon": 34.83,
  "nom": "Cappadoce",
  "pays": "Anatolie",
  "presentation": "La Cappadoce offre un décor souterrain et étrange, fait de galeries creusées dans la roche et de refuges cachés loin du ciel. Ezio y pénètre une cité enfouie où des ennemis préparent leurs plans à l'abri des regards. Le jeu change alors de rythme: moins de toits, plus d'infiltration, de poudre et de passages étroits. L'ambiance est oppressante, poussiéreuse, presque irréelle, comme si le passé avait été enterré vivant. Remonter vers la lumière donne un vrai sentiment d'évasion après cette plongée dans les profondeurs."
 },
 {
  "couleur": "#2563eb",
  "epoque": "1773-1775",
  "evenement": "La contestation coloniale y dégénère autour du thé jeté dans le port.",
  "id": "boston",
  "jeux": [
   "ac3"
  ],
  "lat": 42.36,
  "lon": -71.06,
  "nom": "Boston",
  "pays": "Amérique britannique",
  "presentation": "Boston est une ville portuaire en ébullition, où la colère contre les taxes britanniques grandit dans les tavernes et sur les quais. Connor y découvre une société coloniale divisée, entre loyalistes, patriotes et soldats en uniforme rouge. Le jeu y montre des rues boueuses, des navires marchands et une tension qui ne demande qu'à éclater. L'ambiance est hivernale, politique et électrique. Pour un Assassin venu de la Frontière, Boston incarne un monde nouveau, plein de promesses de liberté mais déjà traversé par la violence."
 },
 {
  "couleur": "#1d4ed8",
  "epoque": "1776-1781",
  "evenement": "Connor y poursuit ses cibles dans une ville occupée pendant la guerre d'indépendance.",
  "id": "new-york",
  "jeux": [
   "ac3",
   "rogue"
  ],
  "lat": 40.71,
  "lon": -74.01,
  "nom": "New York",
  "pays": "Amérique",
  "presentation": "New York apparaît comme une ville occupée et meurtrie par la guerre d'indépendance, avec des quartiers marqués par les incendies et la présence militaire. Connor y traque ses ennemis entre entrepôts, églises et rues surveillées, tandis que le port rappelle l'enjeu stratégique de la cité. Le jeu y déploie une ambiance sombre, presque étouffée, loin de l'image triomphale de la future métropole. C'est une ville en suspens, où la liberté promise semble encore lointaine et où chaque alliance peut basculer selon le vent de la guerre."
 },
 {
  "couleur": "#166534",
  "epoque": "1769-1783",
  "evenement": "Connor y grandit avant de voir son village et son peuple menacés par les colons.",
  "id": "vallee-mohawk",
  "jeux": [
   "ac3"
  ],
  "lat": 43.1,
  "lon": -74.9,
  "nom": "Vallée de la Mohawk (Frontière)",
  "pays": "Amérique",
  "presentation": "La vallée de la Mohawk, au cœur de la Frontière, est le territoire d'enfance de Connor et le décor le plus sauvage du jeu. Forêts, rivières, falaises et villages y composent un monde où l'on chasse, grimpe aux arbres et suit des pistes dans la neige. Le jeu oppose cette nature immense à l'avancée des colons et aux ambitions des puissants. L'ambiance est libre, silencieuse et mélancolique. C'est un lieu à protéger, mais aussi un monde déjà menacé par l'histoire qui avance sans attendre."
 },
 {
  "couleur": "#2f7d4f",
  "epoque": "1765-1777",
  "evenement": "Aveline y traque les réseaux templiers cachés derrière le commerce colonial et les disparitions d'esclaves.",
  "id": "nouvelle-orleans",
  "jeux": [
   "liberation"
  ],
  "lat": 29.95,
  "lon": -90.07,
  "nom": "La Nouvelle-Orléans",
  "pays": "Louisiane",
  "presentation": "Dans Liberation, La Nouvelle-Orléans est le cœur vivant de l'aventure d'Aveline, entre port fluvial, rues boueuses et grandes demeures coloniales. La ville change de mains entre Français et Espagnols, et chaque quartier raconte une tension différente : marchés bruyants, docks surveillés, marais proches et fêtes masquées. Aveline y circule sous plusieurs identités, écoute, espionne et frappe sans être vue. L'ambiance mêle chaleur humide, musique, esclavage et résistance discrète, faisant de la cité un personnage à part entière."
 },
 {
  "couleur": "#365314",
  "epoque": "1765-1777",
  "evenement": "Aveline traverse le marais pour retrouver des esclaves en fuite et remonter la piste de leurs ravisseurs.",
  "id": "bayou",
  "jeux": [
   "liberation"
  ],
  "lat": 30.2,
  "lon": -91.5,
  "nom": "Bayou de Louisiane",
  "pays": "Louisiane",
  "presentation": "Le bayou entoure La Nouvelle-Orléans d'un labyrinthe d'eau sombre, d'arbres couverts de mousse et de brume épaisse. Dans Liberation, Aveline s'y déplace en pirogue, grimpe aux branches et contourne les patrouilles loin des rues de la ville. On y croise des camps isolés, des contrebandiers, des alligators et des traces de rituels anciens. L'ambiance y est silencieuse, presque inquiétante : chaque craquement peut annoncer un danger, mais le marais offre aussi un refuge précieux aux fugitifs et aux résistants."
 },
 {
  "couleur": "#0284c7",
  "epoque": "1715-1722",
  "evenement": "Edward y rejoint les capitaines pirates qui rêvent de faire de Nassau une république libre.",
  "id": "nassau",
  "jeux": [
   "black-flag"
  ],
  "lat": 25.04,
  "lon": -77.35,
  "nom": "Nassau",
  "pays": "Bahamas",
  "presentation": "Nassau est, dans Black Flag, la capitale rêvée des pirates des Caraïbes : un port libre où Edward Kenway boit, recrute son équipage et prépare ses abordages. Tavernes pleines, quais encombrés de tonneaux, épaves échouées et fortin dominant la baie composent un décor coloré et bruyant. Les grandes figures de la piraterie y débattent de leur république idéale, loin des couronnes européennes. Mais sous la fête permanente, les maladies, les rivalités et la menace britannique fragilisent peu à peu ce paradis fragile."
 },
 {
  "couleur": "#ea580c",
  "epoque": "1715",
  "evenement": "Edward y vend ses informations aux Templiers en se faisant passer pour un Assassin.",
  "id": "havane",
  "jeux": [
   "black-flag"
  ],
  "lat": 23.11,
  "lon": -82.37,
  "nom": "La Havane",
  "pays": "Cuba",
  "presentation": "La Havane ouvre l'aventure de Black Flag comme une grande ville espagnole ensoleillée, protégée par ses forts et ses canons tournés vers la mer. Edward y découvre les Assassins, les Templiers et la valeur du mystérieux Observatoire dont tout le monde parle. Ses rues pavées, ses places animées, ses églises et ses toits offrent un terrain parfait pour apprendre à grimper, se cacher et fuir. L'ambiance y mêle richesse coloniale, surveillance militaire et promesse d'un trésor capable de changer une vie."
 },
 {
  "couleur": "#16a34a",
  "epoque": "1715-1722",
  "evenement": "Edward y infiltre une plantation pour approcher un Templier lié au commerce de l'île.",
  "id": "kingston",
  "jeux": [
   "black-flag"
  ],
  "lat": 17.97,
  "lon": -76.79,
  "nom": "Kingston",
  "pays": "Jamaïque",
  "presentation": "Kingston, port britannique de Jamaïque, est dans Black Flag une ville de plantations, d'entrepôts et de navires marchands sous haute surveillance. Edward y vient chercher des informations, de l'argent et parfois des alliés, entre tavernes, marchés et grandes propriétés sucrières. L'esclavage y est partout, dans les champs comme sur les quais, et rappelle le prix humain du commerce colonial. L'ambiance est plus tendue qu'à Nassau : ici, l'ordre impérial règne, les soldats patrouillent et chaque erreur peut coûter très cher."
 },
 {
  "couleur": "#0d9488",
  "epoque": "1715-1722",
  "evenement": "Edward y est accueilli par les Assassins et découvre ce qu'ils cherchent vraiment à protéger.",
  "id": "tulum",
  "jeux": [
   "black-flag"
  ],
  "lat": 20.21,
  "lon": -87.43,
  "nom": "Tulum",
  "pays": "Mexique",
  "presentation": "Tulum, ancienne cité maya face à la mer des Caraïbes, abrite dans Black Flag un refuge secret des Assassins au milieu de la jungle. Ses temples de pierre, ses falaises blanches et son eau turquoise contrastent avec les ports coloniaux du jeu. Edward y apprend une autre vision du monde, loin de sa seule soif d'or, auprès de ceux qui protègent l'Observatoire. L'ambiance y est calme, presque sacrée : le vent, les oiseaux et les ruines donnent l'impression d'un lieu hors du temps."
 },
 {
  "couleur": "#0f766e",
  "epoque": "1735",
  "evenement": "Adéwalé y organise des libérations d'esclaves et devient une légende pour les opprimés de la colonie.",
  "id": "port-au-prince",
  "jeux": [
   "freedom-cry"
  ],
  "lat": 18.54,
  "lon": -72.34,
  "nom": "Port-au-Prince",
  "pays": "Saint-Domingue",
  "presentation": "Port-au-Prince est le centre de Freedom Cry, où Adéwalé, ancien esclave devenu Assassin, revient dans les Caraïbes après un naufrage. La ville coloniale française vit du sucre et du commerce, mais son luxe repose sur la violence faite aux esclaves. Adéwalé y libère des captifs, sabote les convois et sème la peur chez les planteurs. Entre port animé, rues poussiéreuses et plantations proches, l'ambiance est lourde : chaque libération compte, mais le système esclavagiste semble immense et profondément enraciné."
 },
 {
  "couleur": "#dc2626",
  "epoque": "1735",
  "evenement": "Adéwalé y frappe les réseaux esclavagistes pour venger les captifs et encourager la résistance.",
  "id": "cap-haitien",
  "jeux": [
   "freedom-cry"
  ],
  "lat": 19.76,
  "lon": -72.2,
  "nom": "Cap-Haïtien",
  "pays": "Saint-Domingue",
  "presentation": "Le Cap, aujourd'hui Cap-Haïtien, représente dans Freedom Cry l'autre visage de Saint-Domingue : une ville portuaire riche, tournée vers les plantations et l'exportation du sucre. Adéwalé y poursuit les responsables des trafics et des châtiments qui terrorisent les esclaves de la colonie. Ses quais, ses entrepôts et ses grandes maisons racontent la prospérité des colons, tandis que les chaînes racontent l'envers du décor. L'ambiance y est électrique, car la révolte gronde et chaque action d'Adéwalé nourrit l'espoir d'une liberté possible."
 },
 {
  "couleur": "#38bdf8",
  "epoque": "1756-1760",
  "evenement": "Shay y participe aux affrontements qui scellent le sort de la Nouvelle-France face aux Britanniques.",
  "id": "quebec",
  "jeux": [
   "rogue"
  ],
  "lat": 46.81,
  "lon": -71.21,
  "nom": "Québec",
  "pays": "Canada",
  "presentation": "Québec, dans Rogue, est une ville fortifiée au bord du fleuve Saint-Laurent, disputée entre Français et Britanniques pendant la guerre de Sept Ans. Shay Cormac y navigue entre neige, glace, navires de guerre et ruelles pentues dominées par les remparts. La cité sert de porte vers l'Atlantique Nord et ses routes maritimes glacées. L'ambiance y est froide et tendue : les uniformes, les canons et les cloches rappellent que la Nouvelle-France joue ici une partie décisive de son avenir."
 },
 {
  "couleur": "#155e75",
  "epoque": "1756-1760",
  "evenement": "Shay y traque ses anciens frères Assassins entre icebergs, forts côtiers et navires ennemis.",
  "id": "atlantique-nord",
  "jeux": [
   "rogue"
  ],
  "lat": 47.5,
  "lon": -52.7,
  "nom": "Atlantique Nord",
  "pays": "Océan",
  "presentation": "L'Atlantique Nord est le grand terrain de navigation de Rogue : une mer glacée parsemée d'icebergs, d'épaves, de villages de pêcheurs et de forts isolés. Shay y commande son navire entre tempêtes, brouillard et eaux qui peuvent tuer en quelques minutes si l'on tombe à la mer. Les abordages y sont plus rudes que dans les Caraïbes, et chaque île semble abandonnée au vent. L'ambiance, bleue et silencieuse, donne une vraie sensation de bout du monde hostile et magnifique."
 },
 {
  "couleur": "#2563eb",
  "epoque": "1789-1794",
  "evenement": "Arno y assiste aux grandes journées révolutionnaires tout en traquant les Templiers infiltrés dans le pouvoir.",
  "id": "paris",
  "jeux": [
   "unity"
  ],
  "lat": 48.86,
  "lon": 2.35,
  "nom": "Paris",
  "pays": "France",
  "presentation": "Paris est la star d'Unity : une capitale immense, reproduite quartier par quartier, de Notre-Dame aux toits serrés de la vieille ville, en pleine Révolution française. Arno y grimpe partout, traverse les foules, entre dans les palais et se perd dans des rues pleines de cris, de barricades et de rumeurs. La ville change selon les années, entre fêtes, émeutes et Terreur. L'ambiance mêle beauté des monuments, misère des faubourgs et violence politique, faisant de chaque toit une échappatoire et de chaque place un danger."
 },
 {
  "couleur": "#c79e4e",
  "epoque": "1789",
  "evenement": "Arno y vit le drame qui le pousse vers les Assassins, au cœur du palais royal.",
  "id": "versailles",
  "jeux": [
   "unity"
  ],
  "lat": 48.8,
  "lon": 2.13,
  "nom": "Versailles",
  "pays": "France",
  "presentation": "Versailles ouvre Unity avec le faste de l'Ancien Régime : château immense, jardins dessinés au cordeau, fontaines, statues et courtisans en habits brodés. Le jeune Arno y grandit dans l'ombre de cette splendeur, avant que la Révolution ne vienne tout bousculer. Le lieu sert de contraste parfait avec le Paris populaire et agité du reste du jeu. L'ambiance y est dorée mais fragile : derrière les dorures et les bals, on sent déjà monter la colère d'un peuple qui n'en peut plus."
 },
 {
  "couleur": "#16a34a",
  "epoque": "1868 (aussi 873)",
  "evenement": "Les jumeaux Frye y renversent quartier par quartier le réseau templier qui contrôle la capitale.",
  "id": "londres",
  "jeux": [
   "syndicate",
   "valhalla"
  ],
  "lat": 51.51,
  "lon": -0.13,
  "nom": "Londres",
  "pays": "Angleterre",
  "presentation": "Londres apparaît deux fois dans la saga : ville viking en 873 dans Valhalla, puis capitale industrielle géante en 1868 dans Syndicate. Jacob et Evie Frye y grimpent sur les usines, traversent la Tamise, prennent des trains et libèrent les quartiers de l'emprise templière. Brouillard, fumée des cheminées, omnibus et usines forment une ambiance unique, à la fois sale et fascinante. Neuf siècles plus tôt, la même ville n'était qu'un port fortifié au bord du fleuve, déjà convoité par tous."
 },
 {
  "couleur": "#b91c1c",
  "epoque": "1526",
  "evenement": "Shao Jun y affronte les gardes impériaux lors de son retour en Chine pour traquer les Templiers.",
  "id": "grande-muraille",
  "jeux": [
   "chronicles-china"
  ],
  "lat": 40.43,
  "lon": 116.57,
  "nom": "Grande Muraille",
  "pays": "Chine Ming",
  "presentation": "La Grande Muraille sert de décor spectaculaire à Chronicles: China, où Shao Jun, dernière Assassin de Chine, revient venger ses frères tombés. Le jeu, en vue latérale, transforme les remparts, les tours de guet et les montagnes brumeuses en un parcours d'infiltration tendu et élégant. Gardes impériaux, lanternes et toits courbes composent une ambiance de peinture à l'encre, sobre et poétique. Chaque pas sur la muraille rappelle l'immensité de l'empire Ming et la solitude de celle qui le défie."
 },
 {
  "id": "macao",
  "nom": "Macao",
  "pays": "Chine Ming",
  "lat": 22.2,
  "lon": 113.54,
  "epoque": "1526",
  "jeux": [
   "chronicles-china"
  ],
  "couleur": "#e7e5e4",
  "presentation": "Port de retour de Shao Jun après son voyage en Europe, Macao ouvre Chronicles China sous une lumière pâle, entre jonques, quais de bois et entrepôts gardés par les soldats des Tigres. La jeune Assassin y retrouve une Chine Ming méfiante, où chaque toit, chaque corde et chaque ombre peut servir de passage ou de piège. L'ambiance mêle brume marine, lanternes et surveillance constante : avancer sans être vue devient déjà une question de survie.",
  "evenement": "Shao Jun débarque à Macao et échappe aux gardes qui surveillent le port."
 },
 {
  "id": "amritsar",
  "nom": "Amritsar",
  "pays": "Inde",
  "lat": 31.63,
  "lon": 74.87,
  "epoque": "1841",
  "jeux": [
   "chronicles-india"
  ],
  "couleur": "#ea580c",
  "presentation": "Dans Chronicles India, Amritsar rayonne autour de son temple et de ses bassins sacrés, mais la ville d'Arbaaz Mir est aussi traversée par les tensions entre l'Empire sikh et la Compagnie britannique des Indes orientales. Toits, cours, marchés et passages étroits forment un décor chaud, coloré et très surveillé. Le jeu y oppose la beauté lumineuse des lieux saints à la violence des conspirations templières, dans une atmosphère de fête menacée par la guerre qui approche.",
  "evenement": "Arbaaz protège le Koh-i-Noor alors que les Templiers cherchent à s'en emparer."
 },
 {
  "id": "moscou",
  "nom": "Moscou",
  "pays": "Russie",
  "lat": 55.76,
  "lon": 37.62,
  "epoque": "1918",
  "jeux": [
   "chronicles-russia"
  ],
  "couleur": "#dc2626",
  "presentation": "Moscou est le cœur sombre de Chronicles Russia : une capitale enneigée, quadrillée par les patrouilles bolcheviques, où Nikolaï Orelov cherche à fuir le pays avec sa famille. Toits glissants, trains, usines et rues rouges de propagande composent un parcours tendu, presque en noir, blanc et rouge. Le jeu transforme la ville révolutionnaire en labyrinthe politique, où chaque assassinat compte, mais où sauver une enfant devient peu à peu plus important que servir la Confrérie.",
  "evenement": "Nikolaï traverse Moscou en protégeant la princesse Anastasia des Templiers et des soldats."
 },
 {
  "id": "saint-petersbourg",
  "nom": "Saint-Pétersbourg",
  "pays": "Russie",
  "lat": 59.93,
  "lon": 30.33,
  "epoque": "1918",
  "jeux": [
   "chronicles-russia"
  ],
  "couleur": "#94a3b8",
  "presentation": "Ancienne capitale impériale, Saint-Pétersbourg reste surtout en arrière-plan de Chronicles Russia, dont l'action se concentre principalement à Moscou. Son ombre suffit pourtant à rappeler le monde qui s'effondre : palais, canaux, aristocratie déchue et famille Romanov emportée par la révolution. Dans le récit de Nikolaï, cette Russie des tsars n'existe plus que comme un souvenir fragile, tandis que le nouveau pouvoir impose sa loi par la peur, les armes et la propagande dans tout le pays.",
  "evenement": "La chute de la famille impériale plane sur le destin d'Anastasia, protégée par Nikolaï."
 },
 {
  "id": "alexandrie",
  "nom": "Alexandrie",
  "pays": "Égypte",
  "lat": 31.2,
  "lon": 29.92,
  "epoque": "49-47 av. J.-C.",
  "jeux": [
   "origins"
  ],
  "couleur": "#d97706",
  "presentation": "Grande cité grecque d'Égypte, Alexandrie éblouit Bayek par son phare, sa bibliothèque, ses temples et ses quartiers cosmopolites ouverts sur la Méditerranée. Dans Origins, elle concentre les intrigues de Cléopâtre, les ambitions romaines et les manœuvres de l'Ordre des Anciens. Marchands, prêtres, soldats et philosophes s'y croisent dans une lumière dorée, mais sous les marbres et les voiles blanches, la ville est un échiquier où chaque alliance peut coûter une vie.",
  "evenement": "Bayek y rencontre Cléopâtre et entre dans le jeu politique entre Égypte et Rome."
 },
 {
  "id": "gizeh",
  "nom": "Gizeh",
  "pays": "Égypte",
  "lat": 29.98,
  "lon": 31.13,
  "epoque": "49-47 av. J.-C.",
  "jeux": [
   "origins"
  ],
  "couleur": "#eab308",
  "presentation": "À Gizeh, les pyramides de Khéops, Khéphren et Mykérinos dominent le désert comme des montagnes construites par les hommes. Origins en fait un lieu d'exploration immense : escalader les pierres, entrer dans des chambres anciennes, observer le Nil au loin et sentir le poids de millénaires d'histoire. Le Sphinx veille en silence pendant que Bayek cherche des réponses sur les secrets enfouis. Ici, l'ambiance est moins urbaine que mystique, écrasante et profondément solitaire.",
  "evenement": "Bayek explore les pyramides et leurs chambres secrètes héritées d'un passé très ancien."
 },
 {
  "id": "memphis",
  "nom": "Memphis",
  "pays": "Égypte",
  "lat": 29.85,
  "lon": 31.25,
  "epoque": "49-47 av. J.-C.",
  "jeux": [
   "origins"
  ],
  "couleur": "#a16207",
  "presentation": "Ancienne capitale du royaume, Memphis garde dans Origins le prestige des pharaons, avec le temple de Ptah, ses avenues de statues et ses ateliers d'artisans. Bayek y enquête sur des malédictions, des prêtres menacés et les manipulations de l'Ordre, dans une ville où la religion structure la vie quotidienne. Entre Nil fertile, palmeraies et pierre ocre, l'ambiance mêle dévotion sincère et peur organisée : même les dieux semblent utilisés comme instruments de pouvoir.",
  "evenement": "Bayek aide les prêtres de Ptah et démasque ceux qui exploitent la peur du peuple."
 },
 {
  "id": "athenes",
  "nom": "Athènes",
  "pays": "Grèce",
  "lat": 37.98,
  "lon": 23.73,
  "epoque": "431-422 av. J.-C.",
  "jeux": [
   "odyssey"
  ],
  "couleur": "#0284c7",
  "presentation": "Athènes est, dans Odyssey, la cité brillante de la démocratie, de la philosophie et du théâtre, dominée par l'Acropole et le Parthénon en marbre clair. Kassandra ou Alexios y croise Périclès, Socrate et les orateurs qui débattent pendant que la guerre du Péloponnèse menace tout. Mais derrière les discours, le Culte de Kosmos tire des fils invisibles. L'ambiance est lumineuse, bruyante et intellectuelle, toujours prête à basculer dans la peste, la trahison ou la bataille.",
  "evenement": "Le héros assiste aux débats athéniens pendant que la peste et la guerre fragilisent la cité."
 },
 {
  "id": "sparte",
  "nom": "Sparte",
  "pays": "Grèce",
  "lat": 37.07,
  "lon": 22.43,
  "epoque": "431-422 av. J.-C.",
  "jeux": [
   "odyssey"
  ],
  "couleur": "#991b1b",
  "presentation": "Sparte est l'autre visage de la Grèce dans Odyssey : une cité de soldats, sobre, dure et obsédée par la discipline, aux antipodes d'Athènes. Pour Kassandra ou Alexios, revenir en Laconie signifie affronter l'héritage familial, les rois, les éphores et le souvenir de l'enfance brisée au mont Taygète. Les maisons simples, les terrains d'entraînement et les capes rouges créent une ambiance austère, où l'honneur se prouve par le sang, la tenue et l'obéissance.",
  "evenement": "Le héros retrouve sa mère Myrrine et affronte le passé spartiate de sa famille."
 },
 {
  "id": "delphes",
  "nom": "Delphes",
  "pays": "Grèce",
  "lat": 38.48,
  "lon": 22.5,
  "epoque": "431 av. J.-C.",
  "jeux": [
   "odyssey"
  ],
  "couleur": "#7c3aed",
  "presentation": "Accroché aux pentes du mont Parnasse, Delphes est le sanctuaire d'Apollon et le siège de la Pythie, dont les prophéties orientent les puissants de la Grèce. Dans Odyssey, le lieu est magnifique et inquiétant : temples, trésors des cités, fumées rituelles et prêtres qui parlent au nom du dieu. Le héros y découvre que même l'oracle peut être manipulé par le Culte de Kosmos, transformant la foi des Grecs en arme politique redoutable.",
  "evenement": "La Pythie révèle au héros que le Culte de Kosmos contrôle aussi les prophéties."
 },
 {
  "id": "ravensthorpe",
  "nom": "Ravensthorpe",
  "pays": "Angleterre (Mercie)",
  "lat": 52.6,
  "lon": -1.2,
  "epoque": "873",
  "jeux": [
   "valhalla"
  ],
  "couleur": "#38bdf8",
  "presentation": "Ravensthorpe est le village fictif fondé par Eivor et le clan du Corbeau dans les Midlands, au bord d'une rivière anglaise. Dans Valhalla, on y construit la maison longue, la forge, les étables et les bâtiments qui font grandir la colonie au fil des alliances. C'est le cœur chaleureux du jeu : fêtes, enfants, artisans et compagnons revenus de raids s'y retrouvent, loin des champs de bataille, avec le sentiment fragile d'un foyer à défendre.",
  "evenement": "Eivor fonde Ravensthorpe et en fait la base du clan du Corbeau en Angleterre."
 },
 {
  "id": "jorvik",
  "nom": "Jorvik (York)",
  "pays": "Angleterre",
  "lat": 53.96,
  "lon": -1.08,
  "epoque": "873",
  "jeux": [
   "valhalla"
  ],
  "couleur": "#0369a1",
  "presentation": "Jorvik, l'York viking de Valhalla, est une grande ville du nord tenue par les Danois, entre rivière, marchés, égouts romains et ruines antiques réutilisées. Eivor y enquête sur l'Ordre des Anciens, entre notables, marchands et conspirateurs cachés dans la foule. L'ambiance est plus urbaine et trouble que dans les villages saxons : brouillard, cloches, étals et intrigues s'y mélangent, montrant une Angleterre déjà profondément transformée par l'installation durable et ancienne des Scandinaves dans le Nord.",
  "evenement": "Eivor démasque les membres de l'Ordre qui manipulent Jorvik depuis l'ombre."
 },
 {
  "id": "bagdad",
  "nom": "Bagdad",
  "pays": "Califat abbasside",
  "lat": 33.31,
  "lon": 44.36,
  "epoque": "861",
  "jeux": [
   "mirage"
  ],
  "couleur": "#0d9488",
  "presentation": "Bagdad, capitale du califat abbasside, est dans Mirage une ville immense et raffinée, partagée entre quartiers riches, marchés, ports fluviaux et ruelles de voleurs. Basim y apprend le métier d'Occulte au service de Roshan, traquant l'Ordre des Anciens dans les palais, les bains et les bibliothèques. Coupoles turquoise, jardins, poètes et gardes califaux composent une ambiance lumineuse mais oppressante, où la beauté de la cité cache une lutte pour son âme.",
  "evenement": "Basim traque les membres de l'Ordre qui contrôlent Bagdad en secret."
 },
 {
  "id": "alamut",
  "nom": "Alamut",
  "pays": "Perse",
  "lat": 36.44,
  "lon": 50.59,
  "epoque": "861",
  "jeux": [
   "mirage",
   "ac1"
  ],
  "couleur": "#57534e",
  "presentation": "Perchée dans les montagnes de Perse, Alamut est la forteresse des Occultes dans Mirage, le lieu où Basim reçoit son entraînement et apprend la discipline du Credo. Le château, ses jardins, ses terrasses et ses passages secrets offrent un calme presque irréel après le bruit de Bagdad. Pour les Assassins des siècles suivants, Alamut deviendra aussi un symbole majeur de la Confrérie, entre refuge, école et place forte presque imprenable dominant les vallées arides.",
  "evenement": "Basim y est formé comme Occulte avant de partir en mission à Bagdad."
 },
 {
  "id": "kyoto",
  "nom": "Kyoto",
  "pays": "Japon",
  "lat": 35.01,
  "lon": 135.77,
  "epoque": "1579-1582",
  "jeux": [
   "shadows"
  ],
  "couleur": "#f472b6",
  "presentation": "Kyoto, capitale impériale du Japon, déploie dans Shadows ses temples, ses jardins, ses rues de marchands et ses cerisiers en fleurs au cœur de l'époque Sengoku. Naoe et Yasuke y évoluent entre cour, sanctuaires et quartiers d'artisans, pendant que les seigneurs de guerre redessinent le pays. La ville paraît paisible, presque hors du temps, mais les complots du Shinbakufu et les ambitions d'Oda Nobunaga y rendent chaque cérémonie du thé potentiellement dangereuse.",
  "evenement": "Naoe et Yasuke y traquent les membres du Shinbakufu au milieu des temples et des fêtes."
 },
 {
  "id": "osaka",
  "nom": "Osaka",
  "pays": "Japon",
  "lat": 34.69,
  "lon": 135.5,
  "epoque": "1579-1582",
  "jeux": [
   "shadows"
  ],
  "couleur": "#db2777",
  "presentation": "Osaka est dans Shadows une ville de canaux, de marchés et de chantiers, tournée vers le commerce et déjà marquée par les grandes ambitions militaires du moment. Entre le temple Hongan-ji, les entrepôts et les quartiers populaires, Naoe et Yasuke y cherchent des alliés et des cibles du Shinbakufu. L'ambiance y est plus bruyante et marchande qu'à Kyoto, avec des toits serrés, des bateaux et une énergie de ville qui grandit malgré la guerre civile.",
  "evenement": "Les deux héros y affrontent les réseaux du Shinbakufu entre canaux et marchés."
 },
 {
  "id": "iga",
  "nom": "Iga",
  "pays": "Japon",
  "lat": 34.77,
  "lon": 136.14,
  "epoque": "1579-1581",
  "jeux": [
   "shadows"
  ],
  "couleur": "#65a30d",
  "presentation": "Iga est la province montagneuse des shinobi, patrie de Naoe et de son père Fujibayashi Nagato, au début de Shadows. Villages cachés, forêts denses, rizières et sentiers escarpés y forment un monde fier de son indépendance, menacé par l'invasion des troupes d'Oda Nobunaga. L'ambiance est intime et tragique : on y apprend les gestes de l'ombre, la valeur de la communauté, puis la douleur de voir ce foyer attaqué et presque détruit.",
  "evenement": "L'invasion d'Iga par Nobunaga brise la vie de Naoe et lance sa quête de vengeance."
 }
];
