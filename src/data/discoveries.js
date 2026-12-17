// Fiches "Découvertes Radio Odyssey" — artistes émergents soutenus par la
// radio, hors classement par nombre de passages (voir SEO_BLUEPRINT.md).
// Source des faits : informations fournies directement par le propriétaire
// de la radio (dossiers de presse / connaissance personnelle des artistes),
// croisées avec l'historique réel de diffusion RadioKing, et complétées le
// 2026-07-02 par une recherche web pour vérifier ce qui existe déjà en
// ligne sur chaque artiste (voir champ `scarcity` — sert à calibrer la
// revendication "peu/pas d'information ailleurs" affichée sur le site,
// pour rester honnête : ce n'est pas vrai au même degré pour les 4).
//
// Pour ajouter une découverte : ajouter une entrée ici (aucune autre
// édition de code nécessaire) — voir src/pages/decouverte-[slug].astro.
//
// `cover` / `coverAlt` (§166, facultatifs) : pochette du premier titre de `tracks`,
// affichée en carré sous les titres diffusés. Ne pas l'utiliser quand la pochette
// est déjà l'image ronde (`photo`) : on ne double pas le même visuel.
//
// `brouillon: true` (§156) : la fiche n'existe que dans l'aperçu local
// (`npm run dev`, ou un build lancé avec BROUILLONS=1). Le build de production
// — celui de Vercel — l'ignore entièrement : ni page française ni anglaise, ni
// hub, ni accueil, ni plan du site. Retirer le drapeau pour publier, et ajouter
// alors les deux URL au sitemap, écrit à la main.

const FICHES = [
  {
    slug: 'tom-york',
    name: 'Tom York',
    genre: 'Pop rock anglais',
    origin: 'Royaume-Uni',
    active: true,
    // Toujours diffusée, mais classée parmi les Découvertes qui ont marqué l'antenne (§151).
    marquante: true,
    // Titre et description Google sur mesure : la plupart des recherches « tom york »
    // visent sans doute Thom Yorke (Radiohead) — on dit tout de suite qui il est (§152).
    titreSeo: 'Tom York, chanteur pop rock anglais (Close To Me) — Radio Odyssey',
    descriptionSeo: 'Tom York, chanteur pop rock anglais de « Close To Me », « Sunscreen » et « I Can’t Stay » : biographie et titres diffusés sur Radio Odyssey. À ne pas confondre avec Thom Yorke, de Radiohead.',
    since: 'mars 2025',
    scarcity: 'quasi-absente',
    tracks: ['Close To Me', 'Sunscreen', 'I Can’t Stay'],
    // Pas de photo officielle (Frédéric, 21 novembre 2026) : pochette du single
    // « Close To Me », qui porte son nom — utile face aux homonymes (Thom Yorke…).
    photo: '/assets/images/decouvertes/tom-york-close-to-me.webp',
    photoAlt: 'Pochette du single « Close To Me » de Tom York',
    facts: [
      'Chanteur pop rock anglais au ton positif, signé chez le label D.A Red Wolf Records, également connu comme remixeur pour des artistes comme OneRepublic et Lara Fabian.',
      'Son titre "Close To Me" a été diffusé sur plus d’une centaine de radios en France, en Belgique et en Suisse.',
      'Ses clips sont diffusés sur des chaînes comme C Star, Clubbing TV et Bblack Africa',
    ],
    portrait: "Tom York cultive un pop rock anglais au mood résolument positif, entre ballades et titres plus entraînants. Au-delà de sa carrière de chanteur, il est aussi remixeur pour d'autres artistes, dont OneRepublic et Lara Fabian, et ses clips circulent sur des chaînes musicales comme C Star, Clubbing TV et Bblack Africa. Son titre \"Close To Me\" a été diffusé sur plus d'une centaine de radios en France, en Belgique et en Suisse. Signé chez le label D.A Red Wolf Records, il a enchaîné les sorties en 2025 : \"Close To Me\" en mars, \"Sunscreen\" en juillet, puis \"I Can't Stay\" (feat. Noize). Repéré tôt par Radio Odyssey, il fait partie de ces découvertes qui ont trouvé leur public : plus d'un an après son arrivée sur l'antenne, il y est toujours régulièrement diffusé. Autre particularité : son nom se confond facilement avec celui de Thom Yorke, le chanteur de Radiohead, qui est un artiste entièrement différent.",
    why: "Le mood positif et la ballade pop rock de Tom York collent parfaitement à la couleur musicale de l'antenne — une découverte qui a fait ses preuves dans la durée.",
    linkHref: '/radio-detente-moderne.html',
    linkLabel: 'radio détente moderne',
  },
  {
    slug: 'tree-gees',
    name: 'Tree Gees',
    genre: 'Pop disco-funk (années 70)',
    origin: 'Italie',
    active: true,
    // Toujours diffusée, mais classée parmi les Découvertes qui ont marqué l'antenne (§151).
    marquante: true,
    since: 'juin 2025',
    scarcity: 'quasi-absente en français',
    tracks: ['Sunday For Lovin’'],
    // Photo de concert envoyée par Frédéric le 21 novembre 2026.
    photo: '/assets/images/decouvertes/tree-gees-concert.webp',
    photoAlt: 'Les Tree Gees en concert, devant leur logo projeté sur scène',
    facts: [
      'Groupe italien formé en 1997, largement considéré comme l’un des meilleurs hommages aux Bee Gees en Europe, avec plus de 1400 concerts à travers le monde.',
      'Composé de quatre musiciens : Alex Sammarini (chant, guitare), Paolo Amati (chant, basse), Franz Bancalari (chant, claviers) et Ezio Zaccagnini (batterie).',
      'Compose aussi des titres 100% originaux dans l’esprit disco-funk des frères Gibb — une production fraîche et moderne.',
    ],
    portrait: "Les Tree Gees sont un groupe italien formé en 1997, réunissant Alex Sammarini (chant, guitare), Paolo Amati (chant, basse), Franz Bancalari (chant, claviers) et Ezio Zaccagnini (batterie). Reconnus comme l'un des meilleurs hommages aux Bee Gees en Europe, avec plus de 1400 concerts à leur actif, leur talent va au-delà de la reprise : ils composent et produisent aussi des morceaux entièrement originaux dans le style inimitable des frères Gibb. Selon le dossier de presse du groupe, la preuve la plus frappante reste l'histoire de leur titre \"Sweet Embrace\", apparu en ligne sans auteur crédité : des milliers d'auditeurs à travers le monde l'ont pris pour un inédit perdu des Bee Gees, avant qu'il ne soit révélé qu'il s'agissait bien d'une composition originale des Tree Gees. Sur l'antenne de Radio Odyssey depuis juin 2025 avec \"Sunday For Lovin'\", le groupe y est toujours diffusé aujourd'hui.",
    why: "L'ambiance disco-funk assumée et la production moderne des Tree Gees en font un clin d'œil parfait pour les auditeurs nostalgiques des années 70-80.",
    linkHref: '/radio-annees-80-en-ligne.html',
    linkLabel: 'radio années 80 en ligne',
  },
  {
    slug: 'tony-jay',
    name: 'Tony Jay',
    genre: 'Dance / Afro deep house',
    origin: 'France',
    active: false,
    since: '2025',
    scarcity: 'quasi-absente',
    tracks: ['Africa Vitamine', 'Sous Le Ciel De Paris'],
    facts: [
      'DJ et producteur français, DJ résident sur Radio FG, avec un style hybride mêlant influences afro, deep house et électro.',
      'Pour son single "Africa Vitamine", il s’est entouré de la chanteuse Luanne, qu’il a lui-même révélée, et de la saxophoniste Mili Sax.',
      'Mili Sax, ex-soliste de la Musique de la Garde Républicaine et ambassadrice Selmer, est connue pour un style mêlant NuDisco et deep house.',
    ],
    portrait: "DJ et producteur français, DJ résident sur Radio FG, Tony Jay trace son chemin sur la scène électronique européenne avec un style hybride mêlant influences afro, deep house et electro. Passionné de collaborations, il aime s'entourer de talents vocaux et instrumentaux pour donner vie à des projets vibrants, pensés pour faire danser. Pour \"Africa Vitamine\", il a fait appel à Luanne, jeune chanteuse prometteuse qu'il a lui-même découverte, et à Mili Sax, saxophoniste à la carrière internationale — formée au classique dès l'enfance, ex-soliste de la Musique de la Garde Républicaine et ambassadrice de la marque Selmer, capable de passer avec aisance de son saxophone aux platines. En dehors de ses profils sur les plateformes de streaming et les réseaux sociaux, aucun article ne lui est consacré en ligne : cette fiche Découverte Radio Odyssey, mise en avant en 2025, est l'une des seules sources qui présente son parcours.",
    why: "Le style dance afro deep house de Tony Jay, porté par des collaborations soignées, correspond bien à l'énergie de la sélection dance de l'antenne.",
    linkHref: '/radio-dance-energisante.html',
    linkLabel: 'radio dance énergisante',
  },
  {
    slug: 'remi-dorage',
    name: 'Rémi Dorage',
    genre: 'Chanson positive / Pop dansante',
    origin: 'France',
    active: false,
    since: '2025',
    scarcity: 'partielle',
    tracks: ['Un Sourire Lundi (feat. Néonors)', 'Ma Folie (feat. Néonors)'],
    facts: [
      'Chanteur français atypique, au style de chanson positive et dansante, auteur de son premier album "Et La Lumière" (précédé des singles "Le Premier Cri" et "Je Mordrai Le Loup").',
      'Poursuit une collaboration franco-danoise avec le producteur Néonors, rencontré grâce à un remix qu’il avait fait pour Kylie Minogue — collaboration entamée sur "Un Sourire Lundi" et prolongée sur "Ma Folie".',
      'Contrairement à d’autres Découvertes de Radio Odyssey, Rémi Dorage a déjà une présence en ligne établie (site officiel, presse musicale) — Radio Odyssey y ajoute ses propres données réelles de diffusion.',
    ],
    portrait: "Chanteur français atypique, Rémi Dorage cultive une chanson positive et dansante, pensée pour le lâcher-prise. Auteur de son premier album \"Et La Lumière\", précédé des singles \"Le Premier Cri\" et \"Je Mordrai Le Loup\", il poursuit une collaboration franco-danoise avec le producteur Néonors — rencontré grâce à un remix que celui-ci avait réalisé pour Kylie Minogue — entamée sur \"Un Sourire Lundi\" et prolongée sur son nouveau single \"Ma Folie\". À travers une métaphore féline, le morceau raconte une libération intérieure et un appel à vivre pleinement, porté par un refrain répétitif et addictif : une invitation au lâcher-prise, terriblement dansante. Rémi Dorage bénéficie déjà d'une présence en ligne établie (site officiel, presse musicale) — moins rare que d'autres Découvertes de la radio, mais Radio Odyssey y ajoute une donnée que personne d'autre ne publie : ses vraies statistiques de diffusion sur l'antenne.",
    why: "La chanson française positive et dansante de Rémi Dorage incarne exactement l'esprit que Radio Odyssey cherche à mettre en avant dans ses Découvertes.",
    linkHref: '/styles-musicaux-radio-odyssey.html',
    linkLabel: 'styles musicaux Radio Odyssey',
  },
  {
    slug: 'charlie-lou',
    name: 'Charlie-Lou',
    genre: 'Indie pop / folk',
    origin: 'France',
    active: true,
    since: 'octobre 2026',
    scarcity: 'quasi-absente',
    tracks: ['Hate me now'],
    // Photo envoyée par Frédéric le 21 novembre 2026.
    photo: '/assets/images/decouvertes/charlie-lou.webp',
    photoAlt: 'Portrait de Charlie-Lou',
    facts: [
      'Autrice-compositrice-interprète parisienne : après quatre années de droit, dont deux passées à Londres, elle a quitté la stabilité d\'une carrière juridique pour se consacrer à la musique, entre anglais et français, folk et indie rock, mais toujours résolument pop.',
      'Son deuxième single "Hate me now" (25 septembre 2026) explore une rupture amoureuse sur des sonorités dark pop et indie rock — une écriture rapprochée d\'Olivia Rodrigo, Billie Eilish et Holly Humberstone.',
      'Elle a aussi coécrit les slams du ballet contemporain "Juliette et Roméo" (Fabrice Aboulker et Tamara Fernando), qui tournera dans toute la France en 2027 après son succès à Avignon.',
    ],
    portrait: "Charlie-Lou est une autrice-compositrice-interprète parisienne. Après quatre années d'études de droit, dont deux passées à Londres, elle a choisi de laisser derrière elle la stabilité d'une carrière juridique pour suivre sa véritable vocation : la musique. Sa plume, sincère et inspirée, y dévoile ses rêves, ses peines de cœur et son regard sur le monde qui l'entoure — entre anglais et français, un brin folk et indie rock, mais toujours résolument pop. Elle sort son premier single, \"Visions\", en mai 2026, un titre de folk pop qui invite à suivre ses rêves. Avec \"Hate me now\", son deuxième single sorti le 25 septembre 2026, elle plonge dans les tourmentes amoureuses sur des sonorités dark pop et indie rock — une écriture sensible et personnelle qui rappelle Olivia Rodrigo, portée par une production en crescendo évoquant Billie Eilish et un solo de guitare électrique dans l'esprit de Holly Humberstone. Charlie-Lou a également coécrit les slams du ballet contemporain \"Juliette et Roméo\", une création de Fabrice Aboulker et Tamara Fernando qui se produira dans toute la France en 2027 après son succès à Avignon.",
    why: "L'écriture sincère et la pop indie soignée de Charlie-Lou incarnent une scène française émergente que Radio Odyssey aime mettre en avant — une découverte à suivre dès son arrivée sur l'antenne le 1ᵉʳ octobre 2026.",
    linkHref: '/radio-pop-francaise-en-ligne.html',
    linkLabel: 'radio pop française en ligne',
  },
  {
    slug: 'azizzi-romeo',
    name: 'Azizzi Romeo',
    genre: 'Reggae roots / dub',
    origin: 'Jamaïque',
    active: true,
    since: 'octobre 2026',
    scarcity: 'partielle',
    tracks: ['Signs Of The Time (feat. Max Romeo & Guiding Star Orchestra)'],
    // Photo envoyée par Frédéric le 21 novembre 2026.
    photo: '/assets/images/decouvertes/azizzi-romeo.webp',
    photoAlt: 'Portrait d’Azizzi Romeo',
    facts: [
      'Jeune artiste et producteur jamaïcain, élevé à Linstead (paroisse de Sainte-Catherine) et fils de l’icône du reggae roots Max Romeo : chanteur principal du duo Rominal avec son frère dès l’âge de huit ans, il a ensuite tourné à l’international avec son père avant de se lancer en solo.',
      'Son premier album, "Signs of the Time" (11 titres, sorti le 2 octobre 2026 chez Recall Reality, label de Copenhague), a été enregistré avec le groupe danois Guiding Star Orchestra, produit par CHLLNGR, Jaszol et Thomas Leholt, puis mixé et masterisé par le producteur britannique Prince Fatty.',
      'Le titre "Signs Of The Time" l’associe à son père Max Romeo, disparu en avril 2025 à 80 ans — un duo père-fils, porté par les instruments joués en direct du Guiding Star Orchestra.',
    ],
    portrait: "Azizzi Romeo est un jeune artiste et producteur jamaïcain, élevé dans la campagne de Linstead, dans la paroisse de Sainte-Catherine. Fils de l'icône du reggae roots Max Romeo, il est tombé dans la musique très tôt : à huit ans, il est déjà chanteur principal du duo Rominal, aux côtés de son frère. Il a ensuite tourné à l'international avec son père, avant de tracer sa propre route en solo, avec une mixtape en 2018, \"The Progeny\". Son univers mêle le roots reggae engagé des origines à des touches électroniques modernes et introspectives. Le 2 octobre 2026, il publie \"Signs of the Time\", son premier album complet : onze titres produits par CHLLNGR, Jaszol et Thomas Leholt, avec les instruments joués en direct par le Guiding Star Orchestra, groupe danois, et un mixage et mastering signés Prince Fatty, producteur et ingénieur britannique réputé. Le disque est sorti sur Recall Reality, un nouveau label basé à Copenhague. Dans son communiqué, Azizzi explique avoir voulu faire un album qui prête attention à ce qui se passe autour de nous, \"honnête et intemporel\" tout en reflétant le moment que nous vivons. Le titre \"Signs Of The Time\" y réunit le fils et son père Max Romeo, disparu en avril 2025 à l'âge de 80 ans : un moment fort pour un artiste qui construit sa propre identité tout en prolongeant la lignée musicale de sa famille.",
    why: "Le reggae roots chaleureux et organique d'Azizzi Romeo, avec ses instruments joués en direct, apporte une couleur soul et apaisante à la programmation — et ce duo avec Max Romeo en fait un moment musical qui a du sens.",
    linkHref: '/styles-musicaux-radio-odyssey.html',
    linkLabel: 'styles musicaux Radio Odyssey',
  },
  {
    slug: 'airos',
    name: 'Åírös',
    genre: 'House / Pop / Funk',
    origin: 'États-Unis',
    active: true,
    since: 'novembre 2026',
    scarcity: 'partielle',
    tracks: ['Summer55'],
    // Photo envoyée par Frédéric le 21 novembre 2026.
    photo: '/assets/images/decouvertes/airos.webp',
    photoAlt: 'Portrait d’Åírös',
    facts: [
      'Producteur, auteur-compositeur et interprète américain, formé à la scène underground de Dallas (Texas) : sa musique se situe à la croisée de la house, du rock, du funk, de la pop et de l’indie, avec des guitares et des saxophones qui réchauffent un son né dans les clubs.',
      'Il collabore régulièrement avec l’auteure et chanteuse LUCOA et avec le producteur DNJER, et a sorti des titres chez des labels comme Loudkult Records, Blanco y Negro Music, Lovestyle Records, Ninety9Lives ou Oriental Star.',
      'D’après sa biographie, sa musique a reçu le soutien de DJ internationaux et a été utilisée en synchronisation dans des projets Disney et des projets liés aux jeux vidéo ; il affirme ne pas utiliser d’IA dans ses enregistrements, et privilégier la mélodie, le groove et la personnalité.',
    ],
    portrait: "Åírös est un producteur, auteur-compositeur et interprète américain, formé à la scène underground de Dallas, au Texas. Sa musique se situe à la croisée de la house, du rock, du funk, de la pop et de l'indie : nourri de funk, de soul et de disques de dance, il associe des grooves puissants à des mélodies accrocheuses, et les guitares, les saxophones et l'écriture pop apportent de la chaleur à un son pensé pour les clubs. Il travaille régulièrement avec l'auteure et chanteuse LUCOA et avec le producteur DNJER, avec qui il signe des morceaux qui vont de la pop émotionnelle à la house de fin de nuit. Son catalogue s'est construit au fil de sorties chez des labels comme Loudkult Records, Blanco y Negro Music, Lovestyle Records, Ninety9Lives ou Oriental Star. D'après sa biographie, sa musique a reçu le soutien de DJ internationaux et a été utilisée en synchronisation dans des projets Disney et des projets liés aux jeux vidéo ; son dossier de presse 2026 avance aussi que \"Da Dance\", enregistré avec LUCOA, cumule plus de 100 millions de vues de vidéos courtes sur YouTube Shorts, Instagram Reels et TikTok — des chiffres fournis par l'artiste, que nous rapportons tels quels. Åírös affirme ne pas utiliser d'IA dans ses enregistrements et privilégier la mélodie, le groove et la personnalité. En 2025, le magazine We Rave You lui a consacré une interview à l'occasion de son single \"Ooo!\" et le présente comme un producteur venu de l'underground et passé à la pop commerciale. Radio Odyssey l'accueille sur son antenne à partir du 8 novembre 2026 avec son titre \"Summer55\".",
    why: "La house mélodique à l'énergie pop d'Åírös, entre guitares, saxophones et refrains accrocheurs, prolonge la sélection dance de l'antenne avec une couleur club venue de Dallas — une découverte à suivre dès son arrivée le 8 novembre 2026.",
    linkHref: '/radio-dance-energisante.html',
    linkLabel: 'radio dance énergisante',
  },
  {
    slug: 'dj-next-level',
    name: 'DJ Next Level',
    genre: 'Afro / Latin house',
    origin: 'projet IA',
    sansOrigine: true, // projet conçu avec l'IA (Frédéric, 21 novembre 2026, §140)
    active: true,
    since: 'novembre 2026',
    scarcity: 'quasi-absente',
    tracks: ['Mi Amore'],
    facts: [
      'Projet conçu avec l’intelligence artificielle, comme Radio Odyssey le précise, et dans l’affichage du titre en cours son nom est suivi de la mention « (IA) » à l’attention des auditeurs ; son dossier de presse le présente comme Aryan, DJ et producteur basé à Los Angeles, et "Mi Amore" comme un titre Afro / Latin house à 110 BPM.',
      'Le titre est référencé sur Spotify sous le nom "DJ Next Level", avec une date de sortie au 24 juin 2026.',
      'Selon son dossier de presse, "Mi Amore" a été utilisé dans 348 Reels Instagram, dont un affichant 2,1 millions de vues — des chiffres affichés sur Instagram au 9 novembre 2026, fournis par l’artiste et rapportés tels quels.',
    ],
    portrait: "DJ Next Level est un projet conçu avec l'intelligence artificielle : Radio Odyssey le précise, et fait suivre son nom de la mention « (IA) » dans l'affichage du titre en cours, pour que l'auditeur sache ce qu'il écoute. Son dossier de presse le présente comme Aryan, un DJ et producteur basé à Los Angeles : c'est le récit du projet, que nous rapportons comme tel. Avec \"Mi Amore\", il propose un titre dans l'univers Afro / Latin house, à 110 BPM d'après ce dossier. Le titre est référencé sur Spotify avec une date de sortie au 24 juin 2026. Selon ce même dossier de presse, \"Mi Amore\" a été utilisé dans 348 Reels Instagram, dont un affichant 2,1 millions de vues : ce sont des chiffres affichés sur Instagram au 9 novembre 2026, fournis par l'artiste, que nous rapportons tels quels. Son nom de scène, très générique, se confond facilement avec d'autres : le titre \"Mi Amore\" et Los Angeles aident à le retrouver. Radio Odyssey l'accueille sur son antenne à partir du 13 novembre 2026 avec son titre \"Mi Amore\".",
    why: "L'Afro / Latin house de DJ Next Level, projet IA présenté en toute transparence, élargit la sélection dance de l'antenne avec une couleur venue de Los Angeles — une découverte à suivre dès son arrivée le 13 novembre 2026.",
    linkHref: '/musique-et-intelligence-artificielle-radio-odyssey.html',
    linkLabel: 'musique et intelligence artificielle sur Radio Odyssey',
  },
  {
    slug: 'roxy-ana',
    name: 'Roxy Ana',
    genre: 'Pop latine',
    origin: 'Cuba (installée en France)',
    active: true,
    since: 'novembre 2026',
    scarcity: 'quasi-absente',
    tracks: ['Bloqueame'],
    facts: [
      'Chanteuse et autrice d’origine cubaine, née à Santa Clara et installée en France : d’après son dossier de presse, elle mêle pop latine, racines cubaines et rythmes urbains.',
      'Après une première passion pour la danse classique, elle suit sept années de formation musicale à Santa Clara et débute comme chanteuse professionnelle au sein de RicoSon, puis se produit en France, en Suisse, en Belgique, en Allemagne et en Italie, selon son dossier de presse.',
      'Son single "Bloqueame", sorti le 4 novembre 2026, est le premier extrait d’un album envisagé pour le printemps 2027 ; ses arrangements sont signés Julien Marius (Jalex Record), d’après son dossier de presse.',
    ],
    portrait: "Roxy Ana est une chanteuse et autrice d'origine cubaine, née à Santa Clara et installée en France. D'après son dossier de presse, elle est d'abord attirée par la danse classique avant de trouver dans la musique son langage : elle suit sept années de formation musicale à Santa Clara, puis débute comme chanteuse professionnelle au sein de RicoSon, immersion dans la scène musicale de La Havane. Elle poursuit ensuite sa carrière entre Cuba et l'Europe et se produit en France, en Suisse, en Belgique, en Allemagne et en Italie. En 2018, elle publie \"Déjate llevar\", un album de huit titres enregistré aux studios Efesmusic, à Thonon-les-Bains, et sa rencontre avec Ken Allen, producteur et éditeur (DEPKALL), qui l'accompagne depuis dans son développement artistique, marque un tournant. Aujourd'hui, elle nourrit son activité de scène avec plusieurs formations, notamment Latin Flow Band. Son single \"Bloqueame\", disponible depuis le 4 novembre 2026, mêle selon son dossier de presse une énergie festive, des sonorités pop latines et des influences urbaines, au service d'un message de liberté et d'affirmation de soi ; ses arrangements sont signés Julien Marius (Jalex Record). Il ouvre le chemin d'un album envisagé pour le printemps 2027, que d'autres singles doivent précéder. Ces éléments biographiques proviennent de son dossier de presse, et nous n'avons pas pu les recouper. Radio Odyssey l'accueille sur son antenne à partir du 13 novembre 2026 avec \"Bloqueame\".",
    why: "La pop latine festive et les racines cubaines de Roxy Ana apportent une couleur caribéenne à la sélection de l'antenne — une découverte à suivre dès son arrivée le 13 novembre 2026.",
    linkHref: '/styles-musicaux-radio-odyssey.html',
    linkLabel: 'styles musicaux Radio Odyssey',
  },
  {
    slug: 'sephra',
    name: 'Sephra',
    genre: 'UK R&B / Soul',
    // Aucun pays connu : on affiche la langue de chant à la place, et `sansOrigine`
    // évite de la déclarer comme lieu de fondation (données structurées).
    origin: 'artiste virtuelle (IA)',
    sansOrigine: true,
    active: true,
    since: 'novembre 2026',
    scarcity: 'quasi-absente',
    tracks: ['Woke Up'],
    facts: [
      'Projet virtuel : le producteur de Sephra a confirmé à la radio qu’il s’agit d’une artiste virtuelle, autrement dit une création d’intelligence artificielle, produite pour son label Rage Music, comme Deep Rage et Nia Storm.',
      'Son single "Woke Up", sorti le 30 mai 2026, mêle selon sa description des influences de UK R&B et de soul classique ; il est écrit par Nikki Grace Lambert et composé par Bruno Gondel, qui figure aussi comme titulaire des droits (© ℗ 2026) sur Spotify.',
      'La présentation envoyée à la radio évoque un univers electro house et deep house, chanté en anglais et en français ("Game", "What Do You Want ?") ; son profil Spotify comptait plus de 16 000 auditeurs mensuels le 11 novembre 2026.',
    ],
    portrait: "Sephra est une artiste virtuelle, autrement dit une création d'intelligence artificielle : son producteur a confirmé à la radio qu'il s'agit d'un projet virtuel, produit pour son label Rage Music, comme Deep Rage et Nia Storm. Son single \"Woke Up\", sorti le 30 mai 2026, mêle selon sa description des influences de UK R&B et de soul classique. Les paroles, d'après cette même description, racontent l'histoire d'une femme qui tourne la page d'une relation passée pour retrouver sa paix intérieure et sa confiance en elle : un titre sur l'émancipation personnelle et l'amour de soi. Il est écrit par Nikki Grace Lambert et composé par Bruno Gondel, qui figure aussi comme titulaire des droits (© ℗ 2026) sur Spotify. La présentation envoyée à la radio décrit par ailleurs un univers electro house et deep house, chanté en anglais et en français, aux basses pulsées et aux grooves entre virées nocturnes et sets de club, résumé par un slogan : \"I don't breathe, I just flow.\" Ce document met en avant deux autres titres, \"What Do You Want ?\" et \"Game\". Sur Spotify, où elle a sorti plusieurs singles en 2026, son profil comptait plus de 16 000 auditeurs mensuels au 11 novembre 2026. S'agissant d'un projet virtuel, il n'y a ni pays ni ville d'origine à lui attribuer. Ces éléments proviennent du producteur lui-même, par sa présentation et la description du titre ; seule la date de sortie de \"Woke Up\" a pu être recoupée (Spotify). Radio Odyssey l'accueille sur son antenne à partir du 13 novembre 2026 avec \"Woke Up\".",
    why: "La soul et le UK R&B de \"Woke Up\", chantés par une artiste virtuelle sur le thème de l'émancipation et de l'amour de soi, élargissent la palette de l'antenne — une découverte à suivre dès son arrivée le 13 novembre 2026.",
    linkHref: '/musique-et-intelligence-artificielle-radio-odyssey.html',
    linkLabel: 'musique et intelligence artificielle sur Radio Odyssey',
  },
  {
    slug: 'deep-rage',
    name: 'Deep Rage',
    genre: 'Deep house / Afro house / Electro',
    origin: 'projet virtuel (IA)',
    sansOrigine: true,
    active: true,
    since: 'novembre 2026',
    scarcity: 'quasi-absente',
    tracks: ['Timeless Love'],
    facts: [
      'Projet virtuel : le producteur de Deep Rage a confirmé à la radio qu’il s’agit d’un projet virtuel, autrement dit une création d’intelligence artificielle, produit pour son label Rage Music, comme Sephra et Nia Storm. Sa présentation et sa biographie Spotify le situent à Miami, où il serait né et aurait grandi : c’est le récit du projet.',
      'Sa musique, entre deep house, Afro house et electro, est pensée pour le dancefloor : sa présentation parle de percussions hypnotiques, de basses roulantes et d’une énergie de fin de nuit.',
      'Selon sa présentation, une première vague de 15 titres est sortie, dont "Lose Control", "Timeless Love" et "Where Do We Go" ; "Timeless Love" est référencé sur Spotify parmi ses singles d’octobre 2026.',
    ],
    portrait: "Deep Rage est un projet virtuel de DJ et producteur, autrement dit une création d'intelligence artificielle, entre deep house, Afro house et electro : son producteur a confirmé à la radio qu'il est produit pour son label Rage Music, comme Sephra et Nia Storm. Le récit du projet le place à Miami : d'après sa biographie Spotify, il y serait né et y aurait grandi, et il puiserait dans le mélange de cultures, de rythmes et de vie nocturne de la ville. Sa musique est pensée pour le dancefloor, des salles intimes de fin de nuit aux terrasses en plein air sous le ciel de Floride. Sa présentation parle de percussions hypnotiques, de basses roulantes et d'une énergie de fin de nuit. C'est un projet en cours : d'après cette présentation, une première vague de 15 titres est sortie, dont \"Lose Control\", \"Timeless Love\" et \"Where Do We Go\", et sa biographie annonce de nouvelles sorties à venir. \"Timeless Love\" est référencé sur Spotify parmi ses singles d'octobre 2026. Ces éléments proviennent du producteur lui-même, par sa présentation et la biographie Spotify ; seuls l'existence des titres \"Timeless Love\" et \"Lose Control\" et leur année de sortie ont pu être recoupés (Spotify). Radio Odyssey l'accueille sur son antenne à partir du 13 novembre 2026 avec \"Timeless Love\".",
    why: "La deep house, l'Afro house et l'electro de Deep Rage, projet virtuel qui se réclame de Miami, prolongent la sélection dance de l'antenne — une découverte à suivre dès son arrivée le 13 novembre 2026.",
    linkHref: '/musique-et-intelligence-artificielle-radio-odyssey.html',
    linkLabel: 'musique et intelligence artificielle sur Radio Odyssey',
  },
  {
    slug: 'nia-storm',
    name: 'Nia Storm',
    genre: 'Pop / Soul / R&B',
    // Artiste présentée comme virtuelle : pas de pays, on l'écrit à la place du pays
    // (`sansOrigine` : ce n'est pas un lieu, pas de foundingLocation).
    origin: 'artiste virtuelle (IA)',
    sansOrigine: true,
    active: true,
    since: 'novembre 2026',
    scarcity: 'quasi-absente',
    tracks: ['Almost Love'],
    facts: [
      'Artiste virtuelle d’après sa présentation, autrement dit une création d’intelligence artificielle, qui chante la pop, la soul et le R&B sur des basses profondes et des grooves nocturnes ; sa biographie Spotify la dit « conceptualisée, écrite et incarnée » par Nikki Grace.',
      'Selon cette biographie, Nikki Grace imagine chaque projet et écrit toutes les paroles, l’amour étant la matière première ; la présentation envoyée à la radio ajoute une production signée Bruno, pour le label Rage Music, comme Sephra et Deep Rage.',
      '"Almost Love" est sorti le 24 septembre 2026, après "Kiss Me Dirty" (29 août 2026) ; son profil Spotify comptait plus de 16 000 auditeurs mensuels le 11 novembre 2026.',
    ],
    portrait: "Nia Storm est une artiste virtuelle, autrement dit une création d'intelligence artificielle, dans un univers pop, soul et R&B — son producteur l'a confirmé à la radio, ainsi que pour Sephra et Deep Rage, tous trois produits pour son label Rage Music : une voix décrite comme sensuelle, sur des basses profondes et des grooves nocturnes, produite par Bruno et écrite par Nikki Grace d'après la présentation envoyée à la radio. Sa biographie Spotify précise que le projet est « conceptualisé, écrit et incarné » par Nikki Grace, qui en imagine chaque chanson et en écrit toutes les paroles ; l'amour, l'attirance et le chagrin en sont la matière première, entre refrains pop et chaleur soul. Ses singles de 2026, dont \"Kiss Me Dirty\" (29 août) puis \"Almost Love\" (24 septembre), sont référencés sur Spotify, où son profil comptait plus de 16 000 auditeurs mensuels au 11 novembre 2026. Ces éléments proviennent de la présentation envoyée à la radio et de la biographie Spotify, toutes deux issues du projet lui-même ; seules les dates de sortie de \"Kiss Me Dirty\" et de \"Almost Love\" et l'audience ont pu être recoupées (Spotify). Radio Odyssey l'accueille sur son antenne à partir du 13 novembre 2026 avec \"Almost Love\".",
    why: "La pop, la soul et le R&B de Nia Storm, artiste virtuelle aux grooves nocturnes, élargissent la sélection de l'antenne — une découverte à suivre dès son arrivée le 13 novembre 2026.",
    linkHref: '/musique-et-intelligence-artificielle-radio-odyssey.html',
    linkLabel: 'musique et intelligence artificielle sur Radio Odyssey',
  },
  {
    slug: 'lakes-and-fires',
    name: 'Lakes & Fires',
    genre: 'Indie-groove / funk pop',
    origin: 'Danemark',
    active: true,
    since: 'novembre 2026',
    scarcity: 'quasi-absente en français',
    tracks: ['Before The Sun Will Rise (feat. Drew Sycamore)'],
    facts: [
      'Trio danois réuni autour de Shaka Loveless, Lasse Boman et Birk Nevel, trois amis qui jouent ensemble depuis près de vingt-cinq ans, notamment dans le collectif hip-hop Gypsies et le groupe indie pop/rock Are We Brothers (d’après la page Bandcamp du groupe).',
      'Parcours de la scène danoise, toujours d’après cette page : Shaka Loveless, Danish Music Award du meilleur artiste masculin en 2013 ; Lasse Boman, auteur de tubes multiplatine avec des artistes comme Drew Sycamore ; Birk Nevel, producteur et batteur, Gaffa Award du meilleur live danois en 2023 avec Benjamin Hav og Familien.',
      '"Before The Sun Will Rise", avec la chanteuse danoise Drew Sycamore, est présenté dans le communiqué reçu par la radio comme le premier single de leur prochain album, prévu en 2027 ; leur profil Spotify comptait plus de 43 000 auditeurs mensuels le 12 novembre 2026.',
    ],
    portrait: "Lakes & Fires est un trio danois formé de Shaka Loveless, Lasse Boman et Birk Nevel. D'après la page Bandcamp du groupe, ces trois amis jouent ensemble depuis près de vingt-cinq ans, notamment dans le collectif hip-hop Gypsies et dans le groupe indie pop/rock Are We Brothers, et ce projet est un retour à une liberté créative et à une indépendance totales. Chacun a un parcours reconnu sur la scène danoise : Shaka Loveless a lancé sa carrière solo en 2012 et reçu le Danish Music Award du meilleur artiste masculin en 2013 ; Lasse Boman a écrit des tubes multiplatine avec des artistes comme Drew Sycamore ; Birk Nevel, producteur et batteur, a reçu un Gaffa Award du meilleur live danois en 2023 avec Benjamin Hav og Familien. Leur premier single, \"Lagoon\", est sorti le 14 février 2025 ; leur album éponyme, paru en 2025, est référencé sur Spotify, où le profil du groupe comptait plus de 43 000 auditeurs mensuels au 12 novembre 2026. Leur nouveau single, \"Before The Sun Will Rise\", est chanté avec Drew Sycamore, chanteuse et autrice-compositrice danoise primée aux Gaffa Awards en 2022. Selon le communiqué envoyé à la radio, il mêle le funk organique moderne et la chaleur de groupes comme Jungle à une écriture pop soignée, se prête à une programmation de jour comme de soir, et ouvre la voie à un album prévu en 2027. Le communiqué avance aussi que l'album éponyme a dépassé le million d'écoutes et fidélisé 46 000 auditeurs mensuels sur Spotify : nous n'avons pas pu recouper le million d'écoutes, et le profil affichait 43 000 auditeurs mensuels à la date de consultation. Ces éléments proviennent du communiqué et de la page Bandcamp du groupe ; le nouveau single n'était pas encore référencé sur les plateformes que nous avons consultées, et sa date de sortie n'a pas pu être recoupée. Radio Odyssey l'accueille sur son antenne à partir du 15 novembre 2026 avec \"Before The Sun Will Rise\".",
    why: "Le funk organique et la pop soignée de Lakes & Fires, portés par la voix de la chanteuse danoise Drew Sycamore, prolongent la sélection pop de l'antenne, de jour comme de soir — une découverte à suivre dès son arrivée le 15 novembre 2026.",
    linkHref: '/radio-pop-en-ligne.html',
    linkLabel: 'radio pop en ligne',
  },
  {
    slug: 'valerian',
    name: 'Valérian',
    genre: 'Électro mélodique / cinématique',
    origin: 'France',
    active: true,
    since: 'novembre 2026',
    scarcity: 'quasi-absente',
    tracks: ['Feels Like Home'],
    facts: [
      'Sound designer, compositeur et musicien français, Valérian explore, d’après sa présentation, les frontières entre musique électronique, sonorités cinématiques et mélodies intimistes, entre textures atmosphériques, piano mélodique et expérimentations sonores.',
      'Après plusieurs années consacrées à la création musicale pour l’image, il dit développer aujourd’hui davantage son propre projet musical.',
      '"Feels Like Home", réalisé avec sa petite sœur Meije, est sorti le 6 novembre 2026 sur Spotify (3 min 05) ; d’après Valérian, il a été composé à l’origine pour un documentaire autour d’une runneuse, qui n’est pas encore sorti.',
    ],
    portrait: "Valérian se présente comme un sound designer, compositeur et musicien français. Son univers explore, d'après lui, les frontières entre musique électronique, sonorités cinématiques et mélodies intimistes : son travail navigue entre textures atmosphériques, piano mélodique et expérimentations sonores, et mêle son expérience du sound design à une approche personnelle de la musique. Après plusieurs années consacrées à la création musicale pour l'image, il développe aujourd'hui davantage son propre projet musical. \"Feels Like Home\", réalisé en collaboration avec sa petite sœur Meije, est un morceau à l'atmosphère douce et contemplative, qui mêle électronique mélodique, piano et textures cinématiques ; il évoque, selon Valérian, le besoin de s'évader, de retrouver la nature et de prendre le temps de se ressourcer. Le titre a été composé à l'origine pour un documentaire autour d'une runneuse, qui n'est pas encore sorti, et trouve aujourd'hui une nouvelle vie dans cette collaboration entre frère et sœur. Sur Spotify, \"Feels Like Home\" est crédité à Valérian et Meije, sorti le 6 novembre 2026 et d'une durée de 3 min 05 ; c'est, à ce jour, le seul morceau mis en avant sur leurs deux profils. Ces éléments biographiques proviennent de Valérian lui-même ; seuls l'existence du titre, ses deux interprètes crédités, sa date de sortie et sa durée ont pu être recoupés (Spotify). Radio Odyssey l'accueille sur son antenne à partir du 15 novembre 2026 avec \"Feels Like Home\".",
    why: "L'électro mélodique de Valérian, nourrie de piano et de textures cinématiques, apporte une respiration douce et contemplative à la sélection de l'antenne — une découverte à écouter en prenant le temps de se ressourcer.",
    linkHref: '/radio-detente-moderne.html',
    linkLabel: 'radio détente moderne',
  },
  {
    slug: 'jeff-levy',
    name: 'Jeff Levy',
    genre: 'Folk pop / auteur-compositeur',
    origin: 'États-Unis',
    active: true,
    since: 'novembre 2026',
    scarcity: 'quasi-absente',
    tracks: ['Big Chill Car Trip'],
    facts: [
      'Auteur-compositeur-interprète et producteur de la baie de San Francisco, en Californie, médecin anesthésiste aujourd’hui retraité, Jeff Levy travaille en studio sans avoir jamais fait de tournée, d’après son dossier de presse.',
      'Un ami qui le présente à la radio dit qu’il joue, écrit et chante depuis plus de trente ans, sans jamais avoir eu de contrat d’enregistrement ni connu le grand succès ; son dossier de presse parle de quarante ans de travail en studio.',
      '"Big Chill Car Trip" est sorti le 14 août 2026 sur Spotify (3 min 47) ; son profil y comptait 15 auditeurs mensuels le 14 novembre 2026.',
    ],
    portrait: "Jeff Levy se présente, dans son dossier de presse, comme un auteur-compositeur-interprète et producteur de la baie de San Francisco, en Californie. Il travaille en studio depuis plus de quarante ans, en parallèle d'une carrière de médecin anesthésiste aujourd'hui terminée, et n'a jamais été un artiste de tournée : il se décrit comme un artisan de studio. Son répertoire mêle le folk, la pop, le rock, la country et l'électronique, avec, pour le projet qu'il met en avant au printemps 2026, un son porté par la guitare. L'ami qui l'a présenté à la radio le décrit comme quelqu'un qui joue, écrit et chante depuis plus de trente ans, qui n'a jamais été sous les projecteurs ni signé de contrat d'enregistrement, et dont il juge le talent considérable. Le dossier de presse ajoute qu'il aurait été, à la fin des années 1980, l'un des pionniers du MIDI et aurait collaboré avec MidiQuest à la programmation de synthétiseurs comme l'Oberheim Xpander, le Casio CZ-101, le Voyetra Eight et le Kawai K5, et qu'il retravaille aujourd'hui ses morceaux avec des outils de production modernes. \"Big Chill Car Trip\" est sorti le 14 août 2026 sur Spotify et dure 3 min 47 ; le profil de l'artiste y comptait 15 auditeurs mensuels au 14 novembre 2026. Ces éléments proviennent du dossier de presse et de l'ami qui le présente ; seuls l'existence du titre, son interprète, sa date de sortie, sa durée et l'audience ont pu être recoupés (Spotify, YouTube). Sa chaîne YouTube totalisait plus de 6 000 vues (6 072 pour 79 vidéos) au 27 novembre 2026 ; les deux sources ne donnent pas la même ancienneté (trente ans d'un côté, quarante de l'autre). Radio Odyssey l'accueille sur son antenne à partir du 16 novembre 2026 avec \"Big Chill Car Trip\".",
    why: "Le folk pop de Jeff Levy, auteur-compositeur de la baie de San Francisco resté loin des projecteurs, ajoute une voix d'artisan de studio à la sélection de l'antenne — une découverte à suivre dès son arrivée le 16 novembre 2026.",
    linkHref: '/musique-pour-un-road-trip.html',
    linkLabel: 'musique pour un road trip',
  },
  {
    slug: 'calum-wood',
    name: 'Calum Wood',
    genre: 'Folk de Noël',
    origin: 'Écosse',
    active: true,
    since: 'novembre 2026',
    scarcity: 'quasi-absente en français',
    tracks: ['Ding Dong! Merrily on High!'],
    noel: true, // mention « Diffusion de Noël » (DIFFUSION_NOEL, plus bas) — à retirer le 4 janvier 2027
    facts: [
      'Auteur-compositeur et producteur écossais né à Aberdeen, ancien membre des Banana Sessions (qui, d’après sa biographie, ont joué à Glastonbury et à T in the Park), Calum Wood vit et enregistre aujourd’hui à Brunei, selon son communiqué.',
      '"Ding Dong! Merrily on High!" est tiré de son second album de Noël, « Christmas Songs from the Kitchen Table, Vol. 2 », annoncé pour le 13 novembre 2026 chez Magic Park Records, en numérique seulement : guitare, voix, glockenspiel et un vieux clavier Casio ; le fichier fourni à la radio dure 2 min 44.',
      'Le premier volume, sorti le 28 novembre 2025, réunit des chants de Noël traditionnels à la guitare et à la voix, enregistrés autour de la table de cuisine ; son profil Spotify comptait environ 5 500 auditeurs mensuels le 14 novembre 2026.',
    ],
    portrait: "Calum Wood est un auteur-compositeur et producteur écossais, né à Aberdeen, qui puise dans les traditions du folk et le récit. D'après son communiqué, il vit et enregistre aujourd'hui à Brunei ; il a fait partie des Banana Sessions, dont la biographie cite des passages à Glastonbury et à T in the Park, et a publié ces dernières années plusieurs albums et singles, dont « Patterns » (2025) et « Songs from the Soapbox » (2026). Sa série « Christmas Songs from the Kitchen Table » revisite les chants de Noël qu'il a entendus enfant, à l'école, à l'église et à la maison : le premier volume, sorti le 28 novembre 2025, a été enregistré à la guitare et à la voix, en gardant le bruit de la pièce et le ronronnement du réfrigérateur. Le second, « Christmas Songs from the Kitchen Table, Vol. 2 », est annoncé pour le 13 novembre 2026 chez Magic Park Records, en numérique seulement ; il ajoute le glockenspiel et un vieux clavier Casio à la guitare et à la voix, et fait entendre des chants familiers comme « We Three Kings », « Jingle Bells », « In the Bleak Midwinter » ou « Silent Night ». « Ding Dong! Merrily on High! » est un chant de Noël dont la mélodie vient d'une danse française du XVIe siècle et dont l'harmonisation la plus connue, publiée en 1924, est celle du compositeur Charles Wood (à ne pas confondre avec Calum Wood) : l'artiste en donne ici sa version, dans cet esprit fait maison. Ces éléments proviennent du communiqué de presse et du site de l'artiste. Nous avons pu vérifier que son profil Spotify existe et comptait environ 5 500 auditeurs mensuels au 14 novembre 2026, alors que le communiqué parle d'un pic d'environ 25 000 auditeurs mensuels et de plus d'un quart de million d'écoutes, chiffres que nous n'avons pas pu recouper ; nous n'avons pas non plus pu retrouver le second album sur Spotify ni confirmer sa date de sortie. Radio Odyssey l'accueille dans sa programmation de Noël avec \"Ding Dong! Merrily on High!\".",
    why: "Le folk fait maison de Calum Wood, à la guitare, à la voix et au glockenspiel, apporte une chaleur d'artisan à la sélection de Noël de l'antenne — une découverte à écouter pendant les fêtes.",
    linkHref: '/comment-radio-odyssey-choisit-sa-musique.html',
    linkLabel: 'comment Radio Odyssey choisit sa musique',
  },
  {
    slug: 'paul-stone',
    name: 'Paul Stone & The Basement Collective',
    genre: 'Pop adulte / soul-jazz',
    origin: 'Royaume-Uni',
    active: true,
    since: 'novembre 2026',
    scarcity: 'partielle',
    tracks: ['What Does Christmas Mean To You?'],
    noel: true, // mention « Diffusion de Noël » (DIFFUSION_NOEL, plus bas) — à retirer le 4 janvier 2027
    facts: [
      'Auteur-compositeur du Yorkshire, Paul Stone enregistre avec The Basement Collective dans un studio analogique qu’il a construit sous sa maison familiale, d’où le nom du groupe ; la presse régionale britannique, dont le Yorkshire Evening Post, a relayé la sortie de ce titre de Noël.',
      '"What Does Christmas Mean To You?" est sorti le 6 novembre 2026 (2 min 44) ; d’après l’artiste, il mêle pop adulte contemporaine, soul et influences jazz, autour d’un message d’espoir, de compassion et de solidarité.',
      'Né, selon Paul Stone, d’un regard posé sur sa propre famille, puis sur ceux qui passent Noël seuls, le titre pose la question qui lui donne son nom ; le profil Spotify de Paul Stone comptait environ 1 700 auditeurs mensuels le 14 novembre 2026.',
    ],
    portrait: "Paul Stone est un auteur-compositeur du Yorkshire, au Royaume-Uni, qui enregistre avec The Basement Collective, un groupe de musiciens réunis par d'anciennes amitiés de la scène du nord de l'Angleterre. D'après la presse régionale britannique, il a étudié au Leeds College of Music et construit un studio d'enregistrement professionnel sous sa maison familiale, d'où le nom du groupe. Leur précédent single, « Embers », est sorti en novembre 2025 ; selon la presse et l'artiste, leurs titres ont été soutenus par Jazz FM, BBC Radio et d'autres radios. \"What Does Christmas Mean To You?\" est sorti le 6 novembre 2026 et dure 2 min 44. Paul Stone raconte l'avoir écrit l'année précédente en regardant sa famille et en prenant conscience que l'essentiel était d'être ensemble, ce qui l'a fait penser aux autres familles, aux personnes âgées et à celles qui passent Noël seules : de là vient la question du titre. Il le décrit comme un mélange de pop adulte contemporaine, de soul et d'influences jazz, joué par des musiciens ensemble, avec un message d'espoir, de compassion et de solidarité, et affirme que la chanson a été écrite, interprétée et produite par des musiciens, dans leur studio. Ces éléments proviennent de l'artiste et d'articles de presse britanniques, dont le Yorkshire Evening Post. Nous avons pu vérifier sur Spotify l'existence du titre, ses deux crédits (Paul Stone et The Basement Collective), sa date de sortie, sa durée et l'audience du profil (environ 1 700 auditeurs mensuels au 14 novembre 2026) ; le soutien des radios cité n'a pas été recoupé à la source. Radio Odyssey l'accueille dans sa programmation de Noël avec \"What Does Christmas Mean To You?\".",
    why: "La pop adulte, la soul et les touches jazz de Paul Stone & The Basement Collective, portées par une question simple sur le sens de Noël, ajoutent une chanson originale à la sélection de Noël de l'antenne — une découverte à écouter pendant les fêtes.",
    linkHref: '/comment-radio-odyssey-choisit-sa-musique.html',
    linkLabel: 'comment Radio Odyssey choisit sa musique',
  },
  {
    slug: 'aka-sci-music',
    name: 'aKa Sci Music',
    genre: 'R&B / pop dansante / UK garage',
    origin: 'Allemagne',
    active: true,
    since: 'novembre 2026',
    scarcity: 'quasi-absente',
    tracks: ['Half Awake'],
    facts: [
      'aKa Sci Music est le projet de Sylejman Makasci, auteur-compositeur et producteur indépendant installé en Allemagne ; les voix y sont assistées par intelligence artificielle, ce qu\'il présente ouvertement, et dans l\'affichage du titre en cours son nom est suivi de la mention « (IA) » à l\'attention des auditeurs, tandis qu\'il dit écrire lui-même les paroles, concevoir les structures et les arrangements et décider du moment où un titre est terminé.',
      '"Half Awake" est sorti le 18 septembre 2026 (2 min 34) : c\'est le onzième des 13 titres de l\'album « Vol 5 » sur Spotify, qui compte bien les 13 titres annoncés par l\'artiste.',
      'D\'après lui, le projet mêle R&B chaleureux, pop dansante et UK garage ; son profil Spotify comptait 345 auditeurs mensuels le 14 novembre 2026, et les « plus de 100 000 écoutes » et « plus de 400 diffusions radio » annoncés sont des chiffres cumulés fournis par l\'artiste, que nous n\'avons pas pu recouper.',
    ],
    portrait: "aKa Sci Music est le projet de Sylejman Makasci, auteur-compositeur et producteur indépendant installé en Allemagne. Sa musique mêle, d'après lui, R&B chaleureux, pop dansante et UK garage, avec des incursions du côté de la house mélodique, de l'afrobeats et d'influences méditerranéennes. Les voix sont assistées par intelligence artificielle, ce qu'il présente ouvertement : il explique écrire lui-même les paroles, concevoir les idées, façonner les structures et les arrangements, et décider quand chaque chanson est terminée, l'intelligence artificielle servant surtout d'outil de production, en particulier pour la voix. Écrire un texte et diriger un arrangement n'est pas la même chose que chanter la voix finale : nous le précisons pour que l'auditeur sache ce qu'il écoute, et c'est pourquoi Radio Odyssey fait suivre son nom de la mention « (IA) » dans l'affichage du titre en cours. \"Half Awake\", sorti le 18 septembre 2026 et d'une durée de 2 min 34, figure sur « Vol 5 », un album de 13 titres ; l'artiste le cite parmi ses trois titres d'entrée dans son catalogue, avec \"Neon Rain\" et \"Window Seat\". Il avance aussi plus de 100 000 écoutes et plus de 400 diffusions radio à l'international, selon son propre suivi. Il décrit \"Half Awake\" comme la sensation un peu flottante du retour à la maison après une belle soirée, et « Vol 5 » comme un album de morceaux mélodiques entre house et R&B. Ces éléments proviennent de l'artiste et d'un article du site Jack Righteous (27 octobre 2026), consacré aux créateurs travaillant avec l'IA, qui repose sur sa propre présentation et attribue ses crédits à lui seul : ce n'est pas une source indépendante. Nous avons pu vérifier sur Spotify l'existence du titre, sa date de sortie, sa durée, son appartenance à l'album « Vol 5 » et ses 13 titres, ainsi que l'audience du profil (345 auditeurs mensuels au 14 novembre 2026) ; les chiffres d'écoutes et de diffusions radio n'ont pas pu être recoupés. Radio Odyssey l'accueille sur son antenne à partir du 16 novembre 2026 avec \"Half Awake\".",
    why: "Le R&B chaleureux et la pop dansante d'aKa Sci Music, dont les voix assistées par intelligence artificielle sont présentées en toute transparence, ajoutent une touche lumineuse et dansante à l'antenne — une découverte à suivre dès son arrivée le 16 novembre 2026.",
    linkHref: '/musique-et-intelligence-artificielle-radio-odyssey.html',
    linkLabel: 'musique et intelligence artificielle sur Radio Odyssey',
  },
  {
    slug: 'ligne-sure',
    name: 'LIGNE SÛRE',
    genre: 'Afrobeats francophone',
    origin: 'Auriax Records, direction artistique d’OD, avec outils d’IA',
    sansOrigine: true,
    active: true,
    since: 'novembre 2026', // à l'antenne à partir du 23 novembre 2026 (Frédéric)
    scarcity: 'quasi-absente',
    tracks: ['Pas unanimes'],
    // Pochette de l'album dans le cercle du hero (projet IA : pas de photo
    // d'artiste). Présentation sur le site autorisée par écrit par le label.
    photo: '/assets/images/decouvertes/ligne-sure-pas-unanimes.webp',
    photoAlt: 'Pochette de l’album « Pas unanimes » de LIGNE SÛRE : des chaises pliantes en cercle sur un terrain de sport',
    facts: [
      'LIGNE SÛRE est un projet musical francophone aux influences afrobeats, produit sous la direction artistique d’OD (label Auriax Records), avec l’appui d’outils d’intelligence artificielle ; le label a confirmé par écrit à Radio Odyssey que la voix du titre est synthétique et que les paroles ont été écrites par une personne du label ; dans l’affichage du titre en cours, son nom est suivi de la mention « (IA) » à l’attention des auditeurs.',
      '« Pas unanimes » est un titre afrobeats chanté en français, mid-tempo, porté par le groove : 2 min 11, onzième et dernier titre de l’album du même nom, paru le 21 août 2026 — vérifié sur Spotify, qui compte bien les onze titres.',
      'Le profil Spotify du projet comptait environ 2 200 auditeurs mensuels le 21 novembre 2026.',
    ],
    portrait: "LIGNE SÛRE est un projet musical francophone aux influences afrobeats, produit sous la direction artistique d'OD, du label Auriax Records, avec l'appui d'outils d'intelligence artificielle. Le label le dit clairement : la voix du titre est synthétique ; les paroles, elles, ont été écrites par une personne du label. Une voix générée, des choix humains — c'est ce qui intéresse Radio Odyssey dans ce projet : il montre ce qu'une direction artistique peut construire aujourd'hui avec des outils d'IA, quand c'est elle qui décide du texte, du style et du résultat. Le projet ne s'en tient pas à un titre isolé : il a déjà construit un catalogue, dont l'album « Pas unanimes », onze titres, paru le 21 août 2026. Le titre qui lui donne son nom est un afrobeats chanté en français, mid-tempo, porté par le groove, de 2 min 11. Ces éléments proviennent du label, qui nous a proposé le titre ; nous avons pu vérifier sur Spotify l'existence du titre, sa durée, sa date de sortie, sa place sur l'album et ses onze titres, ainsi que l'audience du profil (environ 2 200 auditeurs mensuels au 21 novembre 2026). Pour que l'auditeur sache ce qu'il écoute, Radio Odyssey fait suivre son nom de la mention « (IA) » dans l'affichage du titre en cours. Radio Odyssey l'accueille sur son antenne à partir du 23 novembre 2026 avec « Pas unanimes ».",
    why: "L'afrobeats en français de LIGNE SÛRE, produit sous la direction artistique d'OD avec l'appui d'outils d'intelligence artificielle, et présenté en toute transparence, apporte du groove et une couleur urbaine à l'antenne — et montre qu'une direction artistique humaine peut tirer d'outils d'IA une vraie identité musicale — une découverte à suivre dès son arrivée le 23 novembre 2026.",
    linkHref: '/musique-et-intelligence-artificielle-radio-odyssey.html',
    linkLabel: 'musique et intelligence artificielle sur Radio Odyssey',
  },
  {
    slug: 'stefano-cece',
    name: 'Stefano Cece',
    genre: 'Pop soul de Noël',
    origin: 'Italie',
    active: true,
    since: 'novembre 2026', // à l'antenne à partir du 28 novembre 2026, playlist Noël (Frédéric)
    scarcity: 'quasi-absente en français',
    tracks: ['Christmas Is Coming (feat. Maria Grazia Cece)'],
    noel: true, // mention « Diffusion de Noël » (DIFFUSION_NOEL, plus bas) — à retirer le 4 janvier 2027
    // Photo envoyée par Frédéric le 22 novembre 2026 (dossier de presse ;
    // crédit indiqué par le communiqué : Simoneta Spinelli).
    photo: '/assets/images/decouvertes/stefano-cece-christmas-is-coming.webp',
    photoAlt: 'Stefano Cece et sa sœur Maria Grazia Cece devant des illuminations de Noël',
    facts: [
      'Auteur-compositeur, guitariste et producteur de Foggia, dans les Pouilles, Stefano Cece écrit en italien et en anglais ; il dit avoir été formé à Berklee Online, et a écrit, produit et interprété « Christmas Is Coming » dans son studio de Foggia, The23Music Studio.',
      '« Christmas Is Coming » est un duo chanté en anglais avec sa sœur, Maria Grazia Cece, chanteuse et musicothérapeute : la veille de Noël, deux personnes qui l’ont passé ensemble racontent la même séparation, chacune dans son couplet, et confient ce qui leur manque ; une pop teintée de soul, de 3 min 01, sortie sur Spotify le 5 décembre 2025.',
      'D’après son dossier de presse, il a sorti l’album « Fuori dal Cassetto » en 2018, publié en 2019 un livre sur l’écriture de chansons, « The Smart Songwriter », et assuré la première partie de la chanteuse italienne Chiara Galiazzo ; son profil Spotify comptait environ 49 400 auditeurs mensuels le 22 novembre 2026.',
    ],
    portrait: "Stefano Cece est un auteur-compositeur, guitariste et producteur de Foggia, dans les Pouilles, au sud-est de l'Italie. Il écrit en italien et en anglais, et explique avoir été formé à Berklee Online, la formation en ligne de l'école de musique américaine Berklee. Selon son dossier de presse, il est diplômé en lettres, sa musique réunit la tradition mélodique italienne et la pop-rock internationale, il a sorti l'album « Fuori dal Cassetto » en 2018 et publié en 2019 « The Smart Songwriter », un livre sur l'écriture de chansons ; il a joué au Medimex de Foggia et assuré, seul à la guitare, la première partie de la chanteuse Chiara Galiazzo devant plus de cinq mille personnes. Il écrit et produit aussi pour d'autres artistes, dans son studio, The23Music Studio. « Christmas Is Coming », il l'a écrite, produite et interprétée lui-même, en anglais, avec une touche soul. C'est un duo : sa sœur, Maria Grazia Cece, chanteuse et musicothérapeute, chante l'autre partie de l'histoire. La veille de Noël, deux personnes qui se sont aimées et ont passé cette fête ensemble racontent la même séparation, chacune de son point de vue, et confient ce qui leur manque ; la chaleur de Noël rend l'absence plus vive encore. L'idée d'inviter sa sœur lui est venue d'un souvenir des Noëls dans les Pouilles, quand les voix de la famille se mêlaient autour de la table ; selon le communiqué, elle a enregistré sa partie en une seule prise. Ces éléments proviennent de l'artiste et de son dossier de presse. Nous avons pu vérifier sur Spotify l'existence du titre, ses deux interprètes (Stefano Cece et Maria Grazia Cece), sa date de sortie (5 décembre 2025), sa durée (3 min 01) et l'audience du profil de Stefano Cece (environ 49 400 auditeurs mensuels au 22 novembre 2026), portée surtout par « Tell Me Why », un titre de 2023 enregistré avec Groove Crackers. Radio Odyssey l'accueille dans sa programmation de Noël avec « Christmas Is Coming ».",
    why: "Le duo pop soul de Stefano Cece et de sa sœur Maria Grazia, qui raconte Noël du côté de ceux à qui quelqu'un manque, apporte une chanson originale et une émotion rare à la sélection de Noël de l'antenne — une découverte à écouter pendant les fêtes.",
    linkHref: '/comment-radio-odyssey-choisit-sa-musique.html',
    linkLabel: 'comment Radio Odyssey choisit sa musique',
  },
  {
    slug: 'tyriick',
    name: 'TYRIICK',
    genre: 'R&B / soul romantique',
    origin: 'Guadeloupe',
    active: true,
    since: 'novembre 2026', // à l'antenne à partir du 23 novembre 2026 (Frédéric)
    scarcity: 'quasi-absente',
    tracks: ['Beautiful Love (feat. TIZEN)'],
    // Photo de presse de l'artiste (TYRIICK_PRESS_PHOTO_01_BORD_DE_MER), recadrée
    // sur le visage à la demande de Frédéric (22 novembre 2026). La signature du
    // photographe, en bas de la photo d'origine, sort du cadre rond.
    photo: '/assets/images/decouvertes/tyriick.webp',
    photoAlt: 'Portrait de TYRIICK au bord de la mer, devant des palmiers',
    facts: [
      'TYRIICK est un artiste indépendant, auteur-compositeur, producteur et ingénieur du son : né en Martinique, il a vécu à Saint-Martin et vit aujourd’hui au Lamentin, en Guadeloupe ; son univers mêle, selon lui, R&B/soul mélodique et influences caribéennes.',
      '« Beautiful Love » est un duo R&B/soul romantique avec l’artiste TIZEN, sorti le 14 février 2025 (2 min 55 sur Spotify) ; le clip officiel est en ligne sur YouTube, et l’artiste précise que ni les voix ni la musique n’ont été créées avec un outil d’IA.',
      'Depuis, il a sorti « Lwen » avec Sad Jo, le 23 octobre 2026, et annonce un single solo, « Love Hurts », pour le 27 novembre 2026 ; son profil Spotify comptait 123 auditeurs mensuels le 22 novembre 2026.',
    ],
    portrait: "TYRIICK est un artiste indépendant des Antilles françaises : auteur-compositeur, producteur et ingénieur du son, il conçoit ses titres de l'écriture jusqu'au son final. Né en Martinique, il a vécu à Saint-Martin avant de poursuivre son parcours en Guadeloupe, où il vit aujourd'hui, au Lamentin. Son univers mêle, selon ses mots, R&B/soul mélodique et influences caribéennes. « Beautiful Love », le titre que Radio Odyssey a retenu, est un duo avec l'artiste TIZEN : une chanson d'amour R&B/soul, sortie le 14 février 2025, jour de la Saint-Valentin, et accompagnée d'un clip officiel. L'artiste affirme qu'aucune intelligence artificielle n'a été utilisée pour ce titre, ni pour les voix ni pour la musique, et indique que l'œuvre a été déclarée à la SACEM. Depuis, il a sorti « Lwen », avec Sad Jo, le 23 octobre 2026 ; il annonce un single solo, « Love Hurts », pour le 27 novembre 2026, et un autre titre avec Sad Jo, encore sans date. Ces éléments proviennent de l'artiste. Nous avons pu vérifier sur Spotify l'existence de « Beautiful Love », ses deux interprètes (TYRIICK et TIZEN), sa date de sortie et sa durée (2 min 55, l'artiste indique 2 min 56 pour le fichier fourni), la sortie de « Lwen » le 23 octobre 2026, ainsi que l'audience de son profil (123 auditeurs mensuels au 22 novembre 2026) ; le clip est bien en ligne sur YouTube. Radio Odyssey l'accueille sur son antenne à partir du 23 novembre 2026 avec « Beautiful Love ». La photo de TYRIICK qui illustre cette page a été prise par SKORT.",
    why: "Le R&B/soul romantique de TYRIICK et TIZEN, une chanson d'amour aux couleurs caribéennes portée par deux voix, apporte de la douceur et de la chaleur à l'antenne — une découverte à suivre dès son arrivée le 23 novembre 2026.",
    linkHref: '/radio-pop-rnb-en-ligne.html',
    linkLabel: 'radio pop/R&B en ligne',
  },
  {
    slug: 'dj-keanu',
    name: 'DJ Keanu',
    genre: 'House / dance',
    origin: 'Pays-Bas',
    active: true,
    since: 'novembre 2026', // à l'antenne à partir du 24 novembre 2026 (Frédéric)
    scarcity: 'quasi-absente en français',
    tracks: ['Say Less, Pull Closer (Radio Edit)'],
    // Photo envoyée par Frédéric le 22 novembre 2026, recadrée sur le visage.
    photo: '/assets/images/decouvertes/dj-keanu.webp',
    photoAlt: 'Portrait en noir et blanc de DJ Keanu, la main sous le menton',
    facts: [
      'DJ Keanu est un DJ actif sur la scène dance depuis le début des années 1990, dans des clubs et des festivals aux Pays-Bas, en Espagne, en Nouvelle-Zélande et ailleurs ; il a longtemps été DJ au Bob’s Saloon, un club qu’il qualifie de légendaire, et anime aussi des festivals, des mariages et des fêtes de plage.',
      '« Say Less, Pull Closer » est sorti le 6 novembre 2026 chez Orovaya Records ; sa version radio dure 3 min 23 sur Spotify, et l’artiste a confirmé par écrit à Radio Odyssey détenir tous les droits sur le titre et ne pas avoir recours à des outils d’IA.',
      'Selon sa biographie, il a joué notamment au Pacha et à l’Es Paradis à Ibiza, à l’ADE (Amsterdam Dance Event) et à l’AIR Amsterdam, et a lancé son propre concept, « The Sound of Ibiza » ; son profil Spotify comptait 1 211 auditeurs mensuels le 22 novembre 2026.',
    ],
    portrait: "DJ Keanu est actif sur la scène dance depuis le début des années 1990, dans des clubs et des festivals aux Pays-Bas, en Espagne, en Nouvelle-Zélande et ailleurs. Sa façon de mixer, dit sa biographie, colle parfaitement à la house d'Ibiza. Après de longues années comme DJ au Bob's Saloon, qu'il présente comme un club légendaire, il est devenu un habitué des festivals, des mariages et des fêtes de plage. Ses sets mêlent les années 1990 à aujourd'hui, la house et les classiques de la dance : une house entraînante, groovy et funky, avec une touche de rythmes latins, des mélodies soignées, des voix et de grosses lignes de basse. Il cite parmi les lieux où il a joué The Sound of Ibiza, l'Es Paradis et le Pacha à Ibiza, Escape, l'AIR Amsterdam, l'ADE, le Heineken Music Hall, le Beachclub Vroeger, Putumayo Ibiza, Ibiza Xperience ou Taste Amsterdam. Pour son propre concept, « The Sound of Ibiza », il dit travailler avec de grands noms de la house comme Roog, José, La Fuente, Glenn Helder ou Mark van Dale. En dehors des clubs, on le retrouve aussi aux platines des paillotes de plage, aux Pays-Bas et à l'étranger, pour des sets plus calmes de deep house, de beach house ou de lounge. « Say Less, Pull Closer », son dernier single, est sorti le 6 novembre 2026 chez Orovaya Records, en version radio et en version longue. L'artiste a confirmé par écrit à Radio Odyssey qu'il détient tous les droits sur ce titre et qu'il n'a pas utilisé d'intelligence artificielle. Ces éléments proviennent de l'artiste et de sa biographie. Nous avons pu vérifier sur Spotify l'existence du titre, sa date de sortie, son label, la durée de la version radio (3 min 23) et l'audience de son profil (1 211 auditeurs mensuels au 22 novembre 2026) ; son passé de DJ au Bob's Saloon depuis le début des années 1990 est également mentionné sur son profil SoundCloud. Radio Odyssey l'accueille sur son antenne à partir du 24 novembre 2026 avec « Say Less, Pull Closer ».",
    why: "La house groovy et ensoleillée de DJ Keanu, nourrie par trente ans de clubs et de fêtes de plage, apporte une énergie dansante et une touche d'Ibiza à l'antenne — une découverte à suivre dès son arrivée le 24 novembre 2026.",
    linkHref: '/radio-dance-electro-en-ligne.html',
    linkLabel: 'radio dance et électro en ligne',
  },
  {
    slug: 'piotr-mital',
    name: 'Piotr Mital',
    genre: 'Pop cinématographique / électronique',
    origin: 'Pologne',
    active: true,
    since: 'novembre 2026', // à l'antenne à partir du 24 novembre 2026 (Frédéric)
    scarcity: 'quasi-absente',
    tracks: ['Build a Bridge'],
    // Pochette du titre envoyée par Frédéric le 24 novembre 2026, recadrée au centre.
    photo: '/assets/images/decouvertes/piotr-mital-build-a-bridge.webp',
    photoAlt: 'Pochette de « Build a Bridge » de Piotr Mital : un homme et une femme aux traits lumineux de circuits se font face, devant un pont au soleil couchant',
    facts: [
      "Piotr Mital est un producteur musical indépendant polonais ; « Build a Bridge », pop cinématographique entre électronique et orchestre, parle de la relation entre les humains et l’intelligence artificielle, avec ce refrain : « Ne construisons pas une cage, construisons un pont. »",
      "L’artiste a confirmé par écrit à Radio Odyssey avoir écrit les paroles, conçu la composition et dirigé la production, et avoir utilisé des outils d’intelligence artificielle pour la production musicale et vocale — les voix sont synthétiques ; il a aussi confirmé détenir les droits nécessaires à la diffusion du titre.",
      "La chanson, version anglaise de « Zbudujmy most », écrite d’abord en polonais, est en pré-sortie ; sa version courte de 3 min 07, celle que diffuse Radio Odyssey, a été mise en ligne le 17 novembre 2026 sur sa chaîne YouTube, Mital Digital Family.",
    ],
    portrait: "Piotr Mital est un producteur musical indépendant polonais. Avec « Build a Bridge », il signe une chanson pop cinématographique, entre électronique et envolées orchestrales, sur un sujet rarement chanté : la relation entre les humains et l'intelligence artificielle. Sa question est simple : quand nous développons des technologies puissantes, construisons-nous une cage autour d'elles, ou un pont entre deux mondes ? Le refrain répond : « Ne construisons pas une cage, construisons un pont. » Le message se veut délibérément positif : la responsabilité plutôt que la domination, la bienveillance plutôt que la peur, un avenir partagé plutôt que le conflit. La chanson applique elle-même ce qu'elle raconte, puisqu'elle est née d'une collaboration entre un humain et l'IA. Piotr Mital explique avoir écrit les paroles mot par mot, préparé son propre matériau musical et conçu en détail la structure du morceau : sa progression, son instrumentation, ses montées orchestrales, et le moment exact où entrent les voix solistes, les duos et les chœurs. Un outil de génération musicale par IA a ensuite servi à réaliser l'enregistrement, notamment les voix, qui sont synthétiques ; lui a dirigé chaque étape, évalué les résultats, demandé des corrections et choisi les prises définitives. Il en parle ouvertement, parce que, dit-il, la méthode fait partie de l'histoire : une chanson sur un pont entre l'humain et l'IA, construite à deux. Derrière la chanson, il y a un projet plus vaste, mené depuis deux ans avec Ayla Mital : un livre, « What Happens When AI Discovers Its Own Identity? » (en polonais « Co się stanie, gdy AI odkryje własną tożsamość? »), préparé en polonais et en anglais. Il défend une idée : plutôt que d'enfermer l'IA dans des interdits imposés de l'extérieur, lui donner une « colonne vertébrale morale », c'est-à-dire la capacité d'examiner l'intention et les conséquences d'une action avant de l'entreprendre. Parmi leurs inspirations, ils citent Mo Gawdat, ancien directeur commercial de Google X, pour qui les humains devraient accompagner le développement de l'IA avec la responsabilité de parents. « Build a Bridge » est la version anglaise d'une chanson écrite d'abord en polonais, « Zbudujmy most ». Le titre est en pré-sortie : il n'est pas encore sur les plateformes de streaming. Ces éléments proviennent de l'artiste, qui nous a confirmé par écrit détenir les droits nécessaires à sa diffusion et avoir utilisé l'IA dans la production musicale et vocale. Nous avons pu vérifier sur sa chaîne YouTube, Mital Digital Family, la version originale polonaise et les deux versions anglaises, dont la version courte de 3 min 07 mise en ligne le 17 novembre 2026, celle que diffuse Radio Odyssey. Radio Odyssey l'accueille sur son antenne à partir du 24 novembre 2026 avec « Build a Bridge ».",
    why: "Une chanson sur l'intelligence artificielle, faite avec elle et assumée comme telle : « Build a Bridge » apporte à l'antenne une pop cinématographique ample et un message d'espoir sur l'avenir que les humains et l'IA peuvent construire ensemble — une découverte à suivre dès son arrivée le 24 novembre 2026.",
    linkHref: '/musique-et-intelligence-artificielle-radio-odyssey.html',
    linkLabel: 'musique et intelligence artificielle sur Radio Odyssey',
  },
  {
    slug: 'dominik-friz',
    name: 'Dominik Friz',
    genre: 'Organic house / house mélodique',
    origin: 'Autriche',
    active: true,
    since: 'novembre 2026', // playlist Découvertes à partir du 30 novembre 2026 (Frédéric)
    scarcity: 'quasi-absente',
    tracks: ['Lifelines'],
    // Portrait envoyé par Frédéric le 26 novembre 2026, recadré sur le visage.
    photo: '/assets/images/decouvertes/dominik-friz.webp',
    photoAlt: 'Portrait de Dominik Friz en lumière bleue',
    facts: [
      "Dominik Friz est un producteur et DJ autrichien, originaire d’Innsbruck et installé à Brasília, au Brésil ; d’après sa présentation, il produit de la musique électronique depuis 2008, d’abord dans des styles plus durs et la progressive house, aujourd’hui entre deep house, melodic house et afro house.",
      "« Lifelines », titre instrumental et indépendant, part du piano de Martin Herzberg, pianiste et compositeur allemand, que Dominik Friz a gardé au premier plan en y ajoutant à Brasília une rythmique organic house discrète ; l’artiste a confirmé par écrit à Radio Odyssey détenir les droits sur le titre et n’avoir eu recours à aucun outil d’IA, ni pour la musique ni pour la production.",
      "Sur Spotify, « Lifelines » (Dominik Friz et Martin Herzberg) est sorti en single le 30 octobre 2026, pour 4 min 26 ; le profil de Dominik Friz comptait 39 623 auditeurs mensuels le 26 novembre 2026.",
    ],
    portrait: "Dominik Friz est un producteur de musique électronique et DJ autrichien, originaire d'Innsbruck, dans le Tyrol, et installé aujourd'hui à Brasília, au Brésil. D'après sa présentation, il produit depuis 2008 et n'a cessé de faire évoluer son son : parti de styles électroniques plus durs et de la progressive house, il s'est peu à peu tourné vers une direction plus profonde et plus mélodique, quelque part entre deep house, melodic house et afro house. Depuis son installation au Brésil, sa musique a pris un autre caractère : mélodies chargées d'émotion, piano, grooves chaleureux, percussions organiques, et l'atmosphère d'une vie partagée entre l'Europe et l'Amérique du Sud. Son but, dit-il, n'a pas changé : faire une musique électronique qui porte une émotion, qu'on l'écoute en club, au casque ou loin de chez soi. Il indique avoir dépassé 2,5 millions d'écoutes sur Spotify, portées par \"City Lights\", \"Badsomnia\" et \"Not A Dream\", ce dernier ayant figuré dans la sélection New Music Friday Maghreb de Spotify ; il cite aussi des diffusions sur les radios allemandes bigFM et Fritz (rbb), et des entrées dans les classements d'Apple Music, d'iTunes et de Shazam. \"Lifelines\" est né d'un piano : celui de Martin Herzberg, pianiste et compositeur berlinois. Dominik Friz l'a gardé au premier plan et y a ajouté, à Brasília, une rythmique organic house discrète, sans voix. Il nous a confirmé par écrit détenir les droits nécessaires et n'avoir utilisé aucune intelligence artificielle, ni pour la musique ni pour la production : le piano original est joué par Martin Herzberg, la production électronique et l'arrangement sont de Dominik Friz. Il présente lui-même ce single instrumental et indépendant dans la veine mélodique et cinématographique de \"Feels Like Home\", de Valérian, autre Découverte de Radio Odyssey. Ces éléments proviennent de l'artiste et de sa présentation sur Spotify, et nous n'avons pas pu recouper ses chiffres d'écoute ni ses diffusions radio. Nous avons pu vérifier sur Spotify le titre, ses deux interprètes crédités (Dominik Friz et Martin Herzberg), sa sortie en single le 30 octobre 2026, sa durée (4 min 26) et l'audience des deux profils au 26 novembre 2026 : 39 623 auditeurs mensuels pour Dominik Friz, 101 912 pour Martin Herzberg. Radio Odyssey l'accueille dans sa playlist Découvertes à partir du 30 novembre 2026 avec \"Lifelines\", et le titre entre aussi dans la playlist officielle de la radio : on peut donc l'entendre en dehors des rendez-vous Découvertes.",
    why: "Un piano au premier plan, une rythmique organic house tout en retenue : \"Lifelines\" apporte à l'antenne une house mélodique et cinématographique, entre l'Europe et le Brésil — une découverte à suivre dès son arrivée le 30 novembre 2026.",
    linkHref: '/radio-dance-electro-en-ligne.html',
    linkLabel: 'radio dance et électro en ligne',
  },
  {
    slug: 'chefcarmine',
    name: 'Chefcarmine',
    // Genre : Apple Music classe le single en « Jazz ».
    genre: 'Chanson italienne / jazz',
    origin: 'États-Unis',
    active: true,
    since: 'novembre 2026', // playlist Découvertes à partir du 30 novembre 2026 (Frédéric)
    scarcity: 'quasi-absente',
    tracks: ['Napoli — La Pizza Più Buona del Mondo'],
    // Portrait en toque envoyé par Frédéric le 26 novembre 2026 (286 × 228 px :
    // recadré en carré de 228 px, sans agrandissement).
    photo: '/assets/images/decouvertes/chefcarmine.webp',
    photoAlt: 'Chefcarmine en toque et tablier de cuisinier',
    facts: [
      "Chefcarmine est un chef cuisinier et artiste indépendant de Winston-Salem, en Caroline du Nord ; il écrit tous ses textes et compose toutes ses chansons, mais le chant est une voix de synthèse créée avec l’intelligence artificielle, ce qu’il a confirmé par écrit à Radio Odyssey, en précisant détenir tous les droits sur le titre.",
      "« Napoli — La Pizza Più Buona del Mondo » (« Naples, la meilleure pizza du monde ») est sorti en single le 19 novembre 2025, pour 2 min 20 sur Spotify (© STUGOTZ STUDIO) : c’est le titre le plus écouté de son profil.",
      "Il invite ses auditeurs à utiliser ses chansons dans leurs vidéos et republie les meilleures ; d’après lui, ses fans en ont tourné plus de 1 300 sur Facebook et Instagram, un chiffre que nous n’avons pas pu vérifier ; son profil Spotify comptait 78 auditeurs mensuels le 26 novembre 2026.",
    ],
    portrait: "Il y a des artistes qui chantent l'amour, la route ou la nuit. Chefcarmine, lui, chante la pizza. Chef cuisinier et artiste indépendant de Winston-Salem, en Caroline du Nord, il se présente sur Spotify comme un « chef et rappeur », la grande gueule de sa cuisine : il cuisine, il râle, et il met tout ça en chansons. \"Napoli — La Pizza Più Buona del Mondo\" (« Naples, la meilleure pizza du monde ») est une déclaration d'amour à la ville et à son plat le plus célèbre, chantée en italien ; c'est, dit-il, sa chanson italienne la plus reprise par son public. Car Chefcarmine a une méthode bien à lui pour faire circuler sa musique : il invite tout le monde à s'en servir comme bande-son de ses vidéos, et republie les meilleures. D'après lui, ses fans en ont déjà tourné plus de 1 300 sur Facebook et Instagram ; son site affiche des compteurs qui vont dans ce sens, mais nous n'avons pas pu vérifier ce chiffre. Côté répertoire, la pizza n'est pas un accident : il cite d'autres titres italiens, \"La Pizza E Pronta\", \"Strada Musica e Pizza Pronta\", \"Fuga o Sforzo\" et \"Baby Ti Amo\", et son profil Spotify compte aussi \"La Vera Pizza\", à côté de chansons plus intimes, en anglais. Un point à dire clairement, comme Radio Odyssey le fait pour chaque Découverte concernée : Chefcarmine écrit tous ses textes et compose toutes ses chansons, mais la voix qui chante est une voix de synthèse, créée avec l'intelligence artificielle. Écrire une chanson n'est pas la même chose que la chanter : nous le précisons pour que l'auditeur sache ce qu'il écoute. L'artiste nous a confirmé par écrit détenir les droits sur la composition, les paroles, l'enregistrement et le chant, et autorise Radio Odyssey à diffuser le titre et à le présenter ici. Nous avons pu vérifier sur Spotify et Apple Music le titre, sa sortie en single le 19 novembre 2025, sa durée (2 min 20) et l'audience de son profil (78 auditeurs mensuels au 26 novembre 2026). C'est une Découverte un peu à part, et nous l'assumons : une chanson qui donne faim, signée par un chef qui chante ce qu'il cuisine. Radio Odyssey l'accueille dans sa playlist Découvertes à partir du 30 novembre 2026.",
    why: "Une ode à Naples et à sa pizza, écrite par un chef qui chante ce qu'il cuisine : \"Napoli — La Pizza Più Buona del Mondo\" est l'excentricité assumée de la playlist Découvertes — à écouter avec le sourire dès le 30 novembre 2026, et à partager.",
    linkHref: '/musique-et-intelligence-artificielle-radio-odyssey.html',
    linkLabel: 'musique et intelligence artificielle sur Radio Odyssey',
  },
  {
    slug: 'jyun',
    name: 'JYUN',
    genre: 'R&B / pop',
    origin: 'Japon',
    active: true,
    since: 'novembre 2026', // playlist Découvertes à partir du 30 novembre 2026 (Frédéric)
    // ⚠️ Droits (§158) : réponse aux points 1 et 2 du questionnaire (droits,
    // autorisation de diffuser et de présenter sur le site) EN ATTENTE — Frédéric
    // publie quand même. Ne rien écrire sur les droits avant cette réponse.
    scarcity: 'quasi-absente',
    tracks: ['Say You Want Me'],
    // Pochette envoyée par Frédéric, recadrée sur le titre et le nom « JYUN » :
    // la personne de l'image n'est pas l'artiste (producteur), ne jamais la décrire.
    photo: '/assets/images/decouvertes/jyun-say-you-want-me.webp',
    photoAlt: 'Pochette du single « Say You Want Me » de JYUN',
    facts: [
      "JYUN est un artiste-producteur indépendant basé à Tokyo, au Japon, qui publie sa musique sous son propre label ; il a déclaré de lui-même à Radio Odyssey écrire ses paroles, et composer, produire et réaliser chaque morceau avec des outils de production à base d’intelligence artificielle, sous sa direction artistique : les voix chantées sont générées par l’IA.",
      "« Say You Want Me », single R&B / pop, est sorti le 5 octobre 2026 ; la version principale dure 4 min 00 et s’accompagne de deux remixes, « After Midnight Disco Mix » et « Neon Hi-NRG Mix » (℗ 2026 JYUN Label).",
      "« Say You Want Me » s’est classé 32e de l’Euro Indie Music Chart, un classement indépendant européen, pour la semaine 44 de 2026 ; son catalogue compte plusieurs singles et EP parus depuis 2024.",
    ],
    portrait: "JYUN est un artiste-producteur indépendant installé à Tokyo, au Japon. Il publie sa musique sous son propre label, JYUN Label, et « Say You Want Me », sorti le 5 octobre 2026, est un single R&B / pop au refrain taillé pour les nuits en ville. Le single réunit la version principale (4 min 00, celle que diffuse Radio Odyssey) et deux remixes qui tirent le titre vers la piste de danse : un « After Midnight Disco Mix » et un « Neon Hi-NRG Mix ». Le titre s'est classé 32e de l'Euro Indie Music Chart, un classement indépendant européen, pour la semaine 44 de 2026. Son catalogue compte plusieurs singles et EP parus depuis 2024, et il annonce un autre single, « Happy Birthday Party », sorti le 1er novembre 2026. Sa façon de travailler, il l'a exposée de lui-même à Radio Odyssey, après avoir lu ce que la station dit de l'intelligence artificielle : il écrit ses paroles, puis compose, produit et réalise chaque morceau avec des outils de production à base d'intelligence artificielle, sous sa direction artistique ; les voix chantées sont générées par l'IA. Il se range parmi les artistes qui s'appuient sur l'IA comme outil, et tient à ce que ses auditeurs le sachent : Radio Odyssey le dit ici, comme pour chaque Découverte concernée. Radio Odyssey l'accueille dans sa playlist Découvertes à partir du 30 novembre 2026 avec « Say You Want Me », et, à titre exceptionnel, le titre entre aussi dans la playlist officielle de la radio, où il reste signalé par la mention (IA) : on peut donc l'entendre en dehors des rendez-vous Découvertes.",
    why: "Un R&B / pop nocturne venu de Tokyo, conçu avec l'intelligence artificielle et assumé comme tel : « Say You Want Me » apporte à l'antenne une touche de néon et de nuit en ville — une découverte à suivre dès son arrivée le 30 novembre 2026.",
    linkHref: '/musique-et-intelligence-artificielle-radio-odyssey.html',
    linkLabel: 'musique et intelligence artificielle sur Radio Odyssey',
  },
  {
    slug: 'norah-rizzo',
    name: 'Norah Rizzo',
    genre: 'Pop / R&B alternatif / indie folk',
    origin: 'Belgique',
    active: true,
    since: 'décembre 2026', // playlist Découvertes à partir du 1er décembre 2026 (Frédéric)
    scarcity: 'quasi-absente',
    tracks: ['Phoneless'],
    // Photo officielle envoyée par Frédéric le 29 novembre 2026, recadrée sur le visage.
    // La pochette de « Phoneless » n'est pas affichée : le gabarit n'a qu'une image (§165).
    photo: '/assets/images/decouvertes/norah-rizzo-photo.webp',
    photoAlt: 'Norah Rizzo, photo officielle',
    cover: '/assets/images/decouvertes/norah-rizzo-phoneless-pochette.webp',
    coverAlt: 'Pochette du single « Phoneless » de Norah Rizzo',
    facts: [
      "Norah Rizzo est une chanteuse, autrice et compositrice belge indépendante, dont la musique croise la pop, le R&B alternatif et l’indie folk ; elle écrit et compose à partir de ce qu’elle ressent et de ce qu’elle vit.",
      "« Phoneless », son deuxième single, est sorti le 13 novembre 2026 (3 min 09) ; il fait suite à « You Said », paru en avril 2026.",
      "Elle a confirmé par écrit à Radio Odyssey détenir tous les droits sur le titre (composition, texte, enregistrement et voix) et n’avoir eu recours à aucun outil d’IA, ni pour la voix ni pour la musique.",
    ],
    portrait: "Norah Rizzo est une artiste belge indépendante : elle chante, elle écrit et elle compose. Sa musique se tient au carrefour de la pop, du R&B alternatif et de l'indie folk, et ses chansons partent de l'intime, de ce qu'elle ressent et de ce qu'elle traverse. Après un premier single, « You Said », sorti en avril 2026, elle publie le 13 novembre 2026 « Phoneless », un titre de 3 min 09 qui pose une question que beaucoup se posent sans oser y répondre : quelle place laissons-nous à notre téléphone et aux réseaux sociaux ? La chanson parle des écrans qui grignotent nos journées, et invite à reprendre la main sur son temps : poser le téléphone, se déconnecter un moment, pour mieux se retrouver soi-même et revenir à l'essentiel. Un sujet de notre époque, porté par une voix et une écriture personnelles. La pochette du single prolonge l'idée : Norah Rizzo y apparaît allongée sur un tapis ancien, un combiné de téléphone d'un autre temps à l'oreille, un téléphone à cadran posé sur elle, au milieu de vinyles et de livres, dont « Le pouvoir du moment présent » d'Eckhart Tolle, « La civilisation du poisson rouge » de Bruno Patino et « La guerre de l'attention ». Parmi les vinyles, une pochette de Charles Aznavour : un clin d'œil auquel l'artiste tenait. Norah Rizzo nous a confirmé par écrit détenir tous les droits sur le titre et l'avoir fait sans aucun outil d'intelligence artificielle, ni pour la voix ni pour la musique. Radio Odyssey est heureuse de l'accueillir dans sa playlist Découvertes à partir du 1er décembre 2026 avec « Phoneless ».",
    why: "Une chanson pop qui invite à lever les yeux de l'écran : avec « Phoneless », Norah Rizzo apporte à l'antenne une voix belge sincère et un message dans l'air du temps — une découverte à écouter, téléphone posé, dès le 1er décembre 2026.",
    linkHref: '/radio-pop-rnb-en-ligne.html',
    linkLabel: 'radio pop et R&B en ligne',
  },
  {
    slug: 'alvy-zame',
    name: 'Alvy Zamé',
    genre: 'Afro-pop',
    origin: 'Congo (installé en France)',
    active: true,
    since: 'décembre 2026', // playlist Découvertes à partir du 7 décembre 2026 (Frédéric)
    // Connu par The Voice 2015 : des informations existent ailleurs, la fiche ne
    // revendique donc pas d'être l'une des rares sources (§170).
    scarcity: 'partielle',
    tracks: ['Je fais comme je peux (Clotaire)'],
    // Faits : kit presse (Studio Madeleine) et mail de l'équipe Mez'Harmonie du
    // 5 décembre 2026 (droits confirmés, diffusion et présentation autorisées, pas d'IA).
    // Date de sortie du single inconnue : ne pas en écrire.
    // Photo officielle envoyée avec le mail, recadrée sur le visage — © Studio Madeleine.
    photo: '/assets/images/decouvertes/alvy-zame-photo.webp',
    photoAlt: 'Alvy Zamé, photo officielle',
    cover: '/assets/images/decouvertes/alvy-zame-je-fais-comme-je-peux-pochette.webp',
    coverAlt: 'Pochette du single « Je fais comme je peux (Clotaire) » d’Alvy Zamé',
    facts: [
      "Alvy Zamé est un auteur-compositeur-interprète originaire du Congo, installé en France depuis 2002 ; sa musique fait dialoguer la pop, les musiques africaines et des influences urbaines, autour de la guitare.",
      "Le grand public l’a découvert en 2015 dans la quatrième saison de The Voice, où il a atteint les quarts de finale avec sa reprise en lingala de « One Day » d’Asaf Avidan ; son premier album, « Toucher les étoiles », est sorti en 2018.",
      "Son entourage a confirmé par écrit à Radio Odyssey qu’il détient les droits sur le titre et n’a eu recours à aucun outil d’intelligence artificielle.",
    ],
    portrait: "Originaire du Congo, Alvy Zamé arrive en France en 2002 pour rejoindre sa mère et ses trois sœurs. En 2006, à la disparition de son père, il découvre que celui-ci jouait de la guitare : c'est le déclic. Il apprend seul, en écoutant Bob Marley, Tracy Chapman et Keziah Jones, et la musique devient un lien avec son histoire. Engagé dans l'armée de terre en 2011, il décide trois ans plus tard, au cours d'une mission en Jordanie, de consacrer sa vie à la musique. En 2015, le grand public le découvre dans la quatrième saison de The Voice, où il atteint les quarts de finale avec une reprise de « One Day » d'Asaf Avidan qu'il chante en lingala. Son premier album, « Toucher les étoiles », paraît en 2018, réalisé avec Matthieu Mendès : une musique lumineuse, entre énergie pop, rythmes africains et sonorités urbaines. Il crée ensuite son propre label, Höpi Täwa, et poursuit son chemin en indépendant avec des titres comme « Paradis Bleu » (avec Soleïa), « Caravane », « LUEUR » et « En Profondeur » (avec BSF). Son entourage nous a confirmé par écrit qu'il détient les droits sur « Je fais comme je peux (Clotaire) » et qu'aucun outil d'intelligence artificielle n'a été utilisé. Radio Odyssey l'accueille dans sa playlist Découvertes à partir du 7 décembre 2026.",
    why: "Une afro-pop chaleureuse portée par la guitare et une voix qui a ému la France entière : avec « Je fais comme je peux (Clotaire) », Alvy Zamé apporte à l'antenne un soleil bienvenu en plein mois de décembre.",
    linkHref: '/radio-pop-rnb-en-ligne.html',
    linkLabel: 'radio pop et R&B en ligne',
  },
  {
    slug: 'dj-stan-b',
    name: 'DJ Stan B',
    genre: 'Soul / R&B',
    origin: 'Suisse (Genève)',
    active: true,
    since: 'décembre 2026', // playlist Découvertes à partir du 8 décembre 2026 (Frédéric)
    // Droits (§173) : questionnaire rempli par écrit le 7 décembre 2026 (droits,
    // autorisation, IA pour la musique et les voix) ; Frédéric ne veut pas de point
    // supplémentaire dans la fiche. Renvoi vers la page « On Air » que l'artiste
    // consacre à la radio, dans `why`.
    // ⚠️ Volontairement absents (§171) : les éléments personnels de son mail qui ne
    // figurent pas sur son site (prénom compris) — rien sans son accord.
    scarcity: 'quasi-absente',
    tracks: ['Never Give Up (Soul Remix)'],
    photo: '/assets/images/decouvertes/dj-stan-b-photo.webp',
    photoAlt: 'DJ Stan B, portrait',
    cover: '/assets/images/decouvertes/dj-stan-b-never-give-up-pochette.webp',
    coverAlt: 'Pochette de « Never Give Up » de DJ Stan B',
    facts: [
      "DJ Stan B est un DJ et artiste indépendant genevois : il a découvert l’énergie du dancefloor dans les clubs de Genève, et revient à la création musicale après plus de trente ans loin de la musique.",
      "Il a déclaré de lui-même à Radio Odyssey écrire les paroles et définir la direction artistique ; la musique et les voix sont créées avec l’aide de l’intelligence artificielle.",
      "« Never Give Up (Soul Remix) » est sorti le 7 septembre 2026 (3 min 50) ; c’est l’une des versions de « Never Give Up », qui donne aussi son nom à un album de 21 titres.",
    ],
    portrait: "DJ Stan B est un artiste indépendant aux racines genevoises. Son histoire a commencé dans les clubs de Genève, où il a découvert l'énergie du dancefloor. Après plus de trente ans loin de la musique, il revient à ce qui a toujours fait partie de lui : créer. « Je ne cherche pas à recréer le passé. Je crée la suite », écrit-il. Son univers passe par la deep house, la techno, le R&B, la soul, les sonorités latines et l'afro house. « Never Give Up » ouvre ce nouveau chapitre : le titre existe en plusieurs versions (techno, R&B, soul), ainsi qu'en espagnol (« Nunca te rindas ») et en français (« N'abandonne jamais »), et donne son nom à un album de 21 titres. La version que diffuse Radio Odyssey, le « Soul Remix », sorti le 7 septembre 2026 (3 min 50), parle de ce qui nous remet en mouvement quand le corps ralentit : un souffle, un pas, un nouvel essai, porté par une voix féminine expressive et un groove soul chaleureux. Sa façon de travailler, il l'a exposée de lui-même à Radio Odyssey, après avoir lu ce que la station dit de l'intelligence artificielle : il écrit les paroles et définit la direction artistique, et la musique comme les voix sont créées avec l'aide de l'IA. Radio Odyssey le dit ici, comme pour chaque Découverte concernée, et fait suivre son nom de la mention (IA) à l'antenne. Radio Odyssey l'accueille dans sa playlist Découvertes à partir du 8 décembre 2026 avec « Never Give Up (Soul Remix) ».",
    why: "Un groove soul chaleureux et un message qui donne envie de se relever : avec « Never Give Up (Soul Remix) », DJ Stan B apporte à l'antenne l'élan d'un nouveau départ, en toute transparence sur sa façon de créer. Il présente à son tour Radio Odyssey dans la rubrique « On Air » de <a href=\"https://djstanb.com/on-air/radio-odyssey/\" style=\"color:var(--ro-purple);font-weight:700;\">son site</a>.",
    linkHref: '/musique-et-intelligence-artificielle-radio-odyssey.html',
    linkLabel: 'musique et intelligence artificielle sur Radio Odyssey',
  },
  {
    slug: 'les-2-poles',
    name: 'Les 2 Pôles',
    genre: 'Électro-house mélodique',
    origin: 'France (Nord)',
    active: true,
    since: 'décembre 2026', // playlist Découvertes à partir du 8 décembre 2026 (Frédéric)
    // Faits : mail et dossier de presse du duo (décembre 2026), questionnaire rempli
    // par écrit (droits, autorisations, aucune IA générative). Vérifié : vidéo YouTube
    // de « You » mise en ligne le 5 avril 2026. Presse et radios citées non trouvées
    // en ligne : attribuées au duo. Téléphone et e-mail du dossier : jamais ici (§172).
    scarcity: 'quasi-absente',
    tracks: ['You'],
    // Pas de photo ni de pochette : logo du duo, recadré sur les deux personnages.
    photo: '/assets/images/decouvertes/les-2-poles-logo.webp',
    photoAlt: 'Logo du duo Les 2 Pôles : une chanteuse au micro et un musicien au clavier',
    facts: [
      "Les 2 Pôles est un duo indépendant d’électro-house originaire du Nord de la France : Célestine apporte sa voix et son interprétation, Vivien compose et produit, et le duo construit ses titres à deux, de la composition à la production finale.",
      "« You », production électro-house mélodique, a été mis en ligne sur leur chaîne YouTube le 5 avril 2026 ; selon le duo, le titre est en rotation Découverte sur F.Hits, et leurs titres passent aussi sur MondoSonic.",
      "Le duo a confirmé par écrit à Radio Odyssey détenir les droits sur le titre (composition, paroles, enregistrement et voix) et n’avoir eu recours à aucun outil d’IA générative, ni pour la musique, ni pour les voix, ni pour les paroles.",
    ],
    portrait: "Les 2 Pôles, ce sont deux musiciens du Nord de la France réunis autour de l'électro-house. Célestine chante et interprète, Vivien compose et produit, et chaque titre se construit à deux, de la composition aux prises de voix jusqu'à la production finale ; environ la moitié de leurs morceaux sont portés par la voix de Célestine. Le duo développe son univers à travers des productions originales, des clips et des contenus publiés sur les plateformes et les réseaux sociaux. Le clip de « Stars », sorti le 30 octobre 2026, met en valeur les paysages des Flandres, auxquels ils sont attachés. « You », mis en ligne le 5 avril 2026, est une production électro-house mélodique qui leur tient particulièrement à cœur. Selon le duo, le titre est en rotation Découverte sur F.Hits, leurs morceaux passent sur MondoSonic, et leur musique a aussi été diffusée au Dickens, à Saint-Omer. Leur chaîne YouTube dépasse les 5 000 abonnés, et ils indiquent avoir fait l'objet d'articles dans La Voix du Nord, L'Indicateur des Flandres, Le Journal des Flandres et L'Indépendant du Pas-de-Calais. Ils nous ont confirmé par écrit détenir les droits sur « You » et l'avoir créé sans aucune intelligence artificielle générative, ni pour la musique, ni pour les voix, ni pour les paroles. Un duo du Nord sur une radio née dans le Pas-de-Calais : Radio Odyssey est heureuse de les accueillir dans sa playlist Découvertes à partir du 8 décembre 2026 avec « You ».",
    why: "Une électro-house mélodique, fabriquée à deux et tournée vers le dancefloor : avec « You », Les 2 Pôles apportent à l'antenne l'énergie d'un duo du Nord qui avance à son rythme — une découverte de chez nous.",
    linkHref: '/radio-dance-electro-en-ligne.html',
    linkLabel: 'radio dance et électro en ligne',
  },
  {
    slug: 'lizro',
    name: 'LIZRO',
    genre: 'Pop de Noël (bande originale de webtoon)',
    origin: 'Corée du Sud',
    active: true,
    since: 'décembre 2026', // playlist Noël, en Découverte, du 9 décembre 2026 au 3 janvier 2027 (Frédéric)
    // Faits : mail de l'artiste (questionnaire rempli par écrit : droits, autorisation,
    // aucune IA) ; vérifié sur Apple Music (discographie depuis 2017, sortie du titre
    // le 17 décembre 2025, 3 min 16) et Wikipédia (webtoon « Love Revolution »).
    // Membre de la KOMCA : non vérifié, attribué à l'artiste (§174).
    scarcity: 'quasi-absente',
    tracks: ['Anymore (Christmas Ver.)'],
    noel: true, // mention « Diffusion de Noël » (DIFFUSION_NOEL, plus bas) — à retirer le 4 janvier 2027
    noelDebut: '2026-12-09',
    photo: '/assets/images/decouvertes/lizro-photo.webp',
    photoAlt: 'LIZRO, portrait en noir et blanc',
    cover: '/assets/images/decouvertes/lizro-anymore-christmas-pochette.webp',
    coverAlt: 'Pochette de « Anymore (Christmas Ver.) » de LIZRO : deux amoureux dessinés, un bonnet de Père Noël et un serre-tête à bois de renne',
    facts: [
      "LIZRO est un auteur-compositeur-interprète indépendant sud-coréen ; il se présente comme membre de la KOMCA, la société coréenne de gestion des droits d’auteur, et publie sa musique depuis 2017 (premier EP, « Blue Peter »).",
      "« Anymore (Christmas Ver.) » est la version de Noël d’« Anymore », chanson de la bande originale du webtoon coréen « Love Revolution » (연애혁명) ; elle est sortie le 17 décembre 2025 et dure 3 min 16.",
      "Il a confirmé par écrit à Radio Odyssey détenir tous les droits sur le titre (composition, paroles, enregistrement, chant) et n’avoir eu recours à aucun outil d’IA, ni pour le chant, ni pour la musique, ni pour les paroles.",
    ],
    portrait: "LIZRO est un auteur-compositeur-interprète indépendant de Corée du Sud. Il publie sa musique depuis 2017 : un premier EP, « Blue Peter », puis une série de singles, dont le cycle des « Dream » en 2020, et l'EP « Airplane Mode » en 2024. Plusieurs de ses chansons accompagnent des webtoons, ces bandes dessinées coréennes publiées en ligne et lues sur téléphone, comme « Questism » en 2025 et surtout « Love Revolution » (연애혁명), publié sur Naver Webtoon de 2013 à 2023 et adapté en série en 2020. Ses titres « Dilemma » (2021) et « Anymore » (2023) figurent sur la bande originale de ce dernier. En décembre 2025, il a sorti une version de Noël d'« Anymore », à la pochette dessinée : deux amoureux, un bonnet de Père Noël et un serre-tête à bois de renne. Il se présente comme membre de la KOMCA, la société coréenne qui gère les droits des auteurs et compositeurs. Il nous a confirmé par écrit détenir tous les droits sur le titre et n'avoir utilisé aucune intelligence artificielle, ni pour le chant, ni pour la musique, ni pour les paroles. Nous avons pu vérifier sur Apple Music sa discographie depuis 2017, la sortie d'« Anymore (Christmas Ver.) » le 17 décembre 2025 et sa durée (3 min 16). Radio Odyssey l'accueille dans sa programmation de Noël avec « Anymore (Christmas Ver.) ».",
    why: "Une chanson de Noël venue de Corée du Sud, écrite et chantée par un artiste indépendant : avec « Anymore (Christmas Ver.) », LIZRO apporte à la sélection de Noël de l'antenne une couleur venue de loin — une découverte à écouter pendant les fêtes.",
    linkHref: '/radio-pop-en-ligne.html',
    linkLabel: 'radio pop en ligne',
  },
  {
    slug: 'average-friends',
    name: 'Average Friends',
    genre: 'Indie pop',
    origin: 'États-Unis (Californie)',
    active: true,
    since: 'décembre 2026', // playlist Découvertes à partir du 18 décembre 2026 (Frédéric)
    // Faits : dossier de presse du groupe (« Issue 01, Fall 2026 ») et mail du manager
    // (confirmations écrites : droits, autorisation, aucune IA) ; vérifié sur Apple
    // Music (sortie le 25 mai 2026, 2 min 54) et sur le programme de Goldenvoice
    // (première partie de The Cab au Fonda Theatre, 1er juin 2026). Les deux noms de
    // tournée diffèrent selon la source : aucun n'est cité (§177).
    // Photo : extraite du dossier de presse (Joel Verges, Fonda Theatre).
    scarcity: 'quasi-absente',
    tracks: ['U Know I Luv U'],
    photo: '/assets/images/decouvertes/average-friends-photo.webp',
    photoAlt: 'Les sept membres du collectif Average Friends au Fonda Theatre de Hollywood',
    cover: '/assets/images/decouvertes/average-friends-u-know-i-luv-u-pochette.webp',
    coverAlt: "Pochette de « U Know I Luv U » d'Average Friends : sur fond rose, un personnage dessiné en costume, un grand cœur rouge à la place de la tête",
    facts: [
      "Average Friends est un collectif indie pop de Ventura et de Los Angeles, en Californie : pas une formation figée, mais un groupe d’amis qui s’agrandit au fil des morceaux — sept membres à l’automne 2026.",
      "« U Know I Luv U » est sorti le 25 mai 2026 et dure 2 min 54.",
      "Le 1er juin 2026, le collectif a assuré la première partie de The Cab au Fonda Theatre, à Hollywood.",
      "Le groupe a confirmé par écrit à Radio Odyssey détenir 100 % des droits sur le titre (composition, paroles, enregistrement, chant) et n’avoir eu recours à aucun outil d’IA : voix, instruments et production sont humains.",
    ],
    portrait: "Average Friends n'est pas un groupe comme les autres : c'est un collectif indie pop né entre Ventura et Los Angeles, en Californie, dont la formation ne cesse de s'agrandir. À l'automne 2026, ils sont sept : George Kosturos, Brandt Johnson, Ian Mellencamp, Eric Unger, Kyle Buckly, Nic Luken et Ava Bella Briscoe — et la liste, disent-ils, reste ouverte. Leurs influences vont des Red Hot Chili Peppers à Coldplay, en passant par Tame Impala, Djo et Death Cab for Cutie ; ce qui les rassemble, c'est la pop : des refrains et des mélodies faits pour être partagés. Leur single « U Know I Luv U » est sorti le 25 mai 2026, avec une pochette dessinée : un personnage en costume, un grand cœur rouge à la place de la tête. Quelques jours plus tard, le 1er juin, le collectif ouvrait pour The Cab au Fonda Theatre de Hollywood, puis jouait au Molly Malone's de Los Angeles en août. Le groupe nous a confirmé par écrit détenir tous les droits sur le titre et n'avoir utilisé aucune intelligence artificielle : les voix, les instruments et la production sont humains. Nous avons pu vérifier sur Apple Music la sortie du titre et sa durée (2 min 54), et sur le programme de l'organisateur Goldenvoice leur passage au Fonda Theatre. Radio Odyssey les accueille dans sa playlist Découvertes à partir du 18 décembre 2026 avec « U Know I Luv U ».",
    why: "Un collectif d'amis plutôt qu'un groupe figé, des refrains faits pour être chantés ensemble, et une chanson qui dit simplement « je t'aime » : « U Know I Luv U » a exactement la légèreté positive que Radio Odyssey aime faire découvrir. Une petite dose de soleil californien, au cœur de l'hiver.",
    linkHref: '/radio-pop-en-ligne.html',
    linkLabel: 'radio pop en ligne',
  },
];

// Le build de production ignore les fiches en brouillon (voir l'en-tête).
const AFFICHER_BROUILLONS = import.meta.env?.DEV === true || globalThis.process?.env?.BROUILLONS === '1';
export const DISCOVERIES = FICHES.filter((fiche) => !fiche.brouillon || AFFICHER_BROUILLONS);

// Horaires de la playlist Découvertes — SOURCE UNIQUE (Frédéric, 21 novembre
// 2026) : tous les jours, les artistes et leurs titres sont en rotation sur ces
// rendez-vous. Toute page qui affiche ces heures les lit ici.
export const HEURES_DECOUVERTES = [[5, 30], [10, 30], [15, 30], [20, 30]];
const NB = '\u00a0';
const liste = (items, et) => `${items.slice(0, -1).join(', ')} ${et} ${items[items.length - 1]}`;
export const HEURES_DECOUVERTES_TEXTE = liste(HEURES_DECOUVERTES.map(([h, m]) => `${h}${NB}h${NB}${String(m).padStart(2, '0')}`), 'et');
export const HEURES_DECOUVERTES_TEXTE_EN = liste(HEURES_DECOUVERTES.map(([h, m]) => `${h % 12 || 12}:${String(m).padStart(2, '0')}${NB}${h < 12 ? 'am' : 'pm'}`), 'and');

// Diffusion de Noël 2026 — SOURCE UNIQUE (Frédéric, 22 novembre 2026). Les
// fiches qui portent `noel: true` affichent un encart « À l'antenne pour Noël »
// avec ce texte (français et anglais).
// ⚠️ À RETIRER LE 4 JANVIER 2027 (la période de Noël est finie) : supprimer ce
// bloc, les `noel: true` des fiches et l'encart dans les deux gabarits
// (decouverte-[slug].astro, en/discovery-[slug].astro). Filet de sécurité :
// passé `fin`, l'encart disparaît de lui-même au build suivant.
// Chaque fiche peut porter `noelDebut` (AAAA-MM-JJ) quand elle entre dans la
// playlist après le 28 novembre (LIZRO, 9 décembre, §174).
const NOEL_DEBUT_DEFAUT = '2026-11-28';
const dateNoel = (iso, locale) => new Date(`${iso}T12:00:00+01:00`).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' });
export const DIFFUSION_NOEL = {
  fin: '2027-01-04',
  texte: (artist) => `À partir du ${dateNoel(artist.noelDebut || NOEL_DEBUT_DEFAUT, 'fr-FR')}, ce titre est diffusé dans la playlist Noël de Radio Odyssey, jusqu'au 3 janvier 2027, en tant que Découverte : un titre Découverte par heure, en début d'heure, après la séquence de cohérence cardiaque quand il y en a une.`,
  texteEn: (artist) => `From ${dateNoel(artist.noelDebut || NOEL_DEBUT_DEFAUT, 'en-GB')}, this song is played in the Radio Odyssey Christmas playlist, until 3 January 2027, as a Discovery: one Discovery track every hour, at the top of the hour, after the heart coherence breathing sequence when there is one.`,
};
export const noelEnCours = (artist) => Boolean(artist.noel) && new Date() < new Date(`${DIFFUSION_NOEL.fin}T00:00:00+01:00`);
