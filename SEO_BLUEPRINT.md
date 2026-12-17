# Radio Odyssey — SEO Blueprint

**Document maître vivant.** Mis à jour à chaque lot de contenu créé. Objectif : éviter les doublons, la cannibalisation et les pages orphelines à mesure que le site grandit vers ~100 pages thématiques + ~100 fiches artistes.

À lire avant toute création de contenu, avec CLAUDE.md (contraintes techniques/SEO globales) et PROJET_RADIO_ODYSSEY.md (référence produit).

---

## 1. Objectif & philosophie

Attirer des internautes qui ne cherchent pas "Radio Odyssey" directement, via des contenus utiles sur le bien-être, la santé mentale positive, la cohérence cardiaque et la musique — pour ensuite les convertir en auditeurs réguliers.

**Principe directeur : le long traîne défendable plutôt que le volume générique.**

Radio Odyssey est un petit acteur. Sur des requêtes génériques et très concurrentielles ("bienfaits de la musique", "musique relaxante"), il n'a aucune chance face aux sites d'autorité (presse santé, applications de méditation). La stratégie qui fonctionne : des pages ancrées sur ce que le site a d'unique et vérifiable —
- la programmation réelle (données RadioKing, cf. §6)
- les séquences de cohérence cardiaque à heures fixes, intégrées à l'antenne
- le positionnement 100% gratuit, sans publicité
- les 6 cocons déjà en place (moments de la journée, artistes, styles, conseils d'écoute)

Chaque nouvelle page doit répondre à une intention de recherche **réellement gagnable** et **non couverte** par une page existante.

---

## 2. Règles anti-cannibalisation (obligatoires avant toute création)

1. **Vérifier le registre (§4) avant de proposer une URL ou un mot-clé.** Si un sujet proche existe déjà, soit on enrichit la page existante, soit on choisit un angle clairement distinct.
2. **Un mot-clé cible = une seule page.** Deux pages ne doivent jamais viser la même intention de recherche.
3. **Aucune promesse produit non vérifiée.** Ex. : la nuit (21h-6h) sur Radio Odyssey est le fil "Good Feeling", positif et non-stop — **pas** une programmation calme/sommeil. Ne jamais créer de contenu qui laisse entendre le contraire sans revalidation avec le propriétaire.
4. **Un pilier par cocon, pas de pilier concurrent.** Chaque cocon a une page hub unique (générée depuis `src/data/navigation.js` + `CategoryHub.astro`). Ne pas créer de seconde page "chapeau" pour un cocon existant.
5. **Pas de page orpheline.** Toute nouvelle page doit être ajoutée à `src/data/navigation.js` (menu, footer, sidebar, hub, sitemap en découlent automatiquement) et recevoir/émettre au moins un lien contextuel depuis une page existante du même cocon.

---

## 3. Architecture des cocons

| Cocon | Hub | Pages live | Pages prévues (non créées) |
|---|---|---|---|
| Bien-être & Santé | `/bien-etre-et-sante.html` | 13 | — |
| Musique & Énergie | `/musique-et-energie.html` | 13 | — |
| Playlists du Jour | `/playlists-du-jour.html` | 6 | — |
| Artistes & Styles | `/artistes-et-styles.html` | 104 (2 hubs + 100 fiches artistes + 4 fiches Découvertes) | — (objectif 100 fiches atteint, §6) |
| Conseils d'Écoute | `/conseils-ecoute.html` | 3 | — |
| Les Coulisses | `/coulisses-de-radio-odyssey.html` | 4 | Série complète des 3 sujets identifiés par le propriétaire — voir §8 pour idée en réserve (fins de titres retravaillées) |
| International (EN) | `/international.html` | 8 | — |

Total live à ce jour : 156 pages (voir `git log` pour la valeur exacte, ce nombre évolue vite — ne pas se fier à ce total sans revérifier).

---

## 4. Registre des pages

### Bien-être & Santé
| URL | Mot-clé cible | Statut |
|---|---|---|
| `/radio-coherence-cardiaque.html` | radio cohérence cardiaque | Live |
| `/radio-bien-etre-en-ligne.html` | radio bien-être en ligne | Live |
| `/radio-anti-stress-gratuite.html` | radio anti-stress gratuite | Live |
| `/musique-pour-respiration-guidee.html` | musique respiration guidée | Live |
| `/radio-detente-moderne.html` | radio détente moderne | Live |
| `/comment-pratiquer-la-coherence-cardiaque.html` | comment pratiquer la cohérence cardiaque | Lot 002 |
| `/bienfaits-coherence-cardiaque.html` | bienfaits cohérence cardiaque | Lot 002 |
| `/radio-sans-publicite.html` | radio sans publicité | Lot 002 |
| `/coherence-cardiaque-au-bureau.html` | cohérence cardiaque au bureau | Lot 002 |
| `/musique-sans-parole-pour-se-concentrer.html` | musique sans parole pour se concentrer | Lot 002 |
| `/difference-musicotherapie-radio-bien-etre.html` | musicothérapie vs radio bien-être | Lot 002 |
| `/avis-radio-odyssey-bien-etre.html` | avis radio odyssey bien-être | Lot 002 |
| `/elisabeth-belot-grimaud-radio-odyssey.html` | elisabeth bélot-grimaud | Lot 003 |

### Musique & Énergie
| URL | Mot-clé cible | Statut |
|---|---|---|
| `/radio-annees-80-en-ligne.html` | radio années 80 en ligne | Live |
| `/radio-dance-energisante.html` | radio dance énergisante | Live |
| `/musique-pour-se-concentrer.html` | musique pour se concentrer | Live |
| `/radio-pour-travailler.html` | radio pour travailler | Live |
| `/musique-pour-faire-du-sport.html` | musique pour faire du sport | Lot 001 |
| `/musique-pour-courir.html` | musique pour courir | Lot 001 |
| `/musique-pour-une-soiree-entre-amis.html` | musique pour une soirée entre amis | Lot 001 |
| `/les-tubes-dance-incontournables.html` | tubes dance incontournables | Lot 001 |
| `/musique-pour-les-enfants.html` | musique pour les enfants | Lot 001 |
| `/musique-pour-etudier.html` | musique pour étudier | Lot 001 |
| `/musique-odyssey-pour-aller-mieux.html` | musique pour aller mieux | Lot 001 |
| `/musique-odyssey-en-vacances.html` | musique pour les vacances | Lot 001 |
| `/musique-pour-faire-le-menage.html` | musique pour faire le ménage | Lot 004 |

### Playlists du Jour
| URL | Mot-clé cible | Statut |
|---|---|---|
| `/musique-pour-le-reveil.html` | musique pour le réveil | Live |
| `/playlist-pour-la-matinee.html` | playlist pour la matinée | Live |
| `/musique-pour-la-pause-dejeuner.html` | musique pause déjeuner | Live |
| `/musique-pour-lapres-midi.html` | musique pour l'après-midi | Live |
| `/musique-pour-laperitif.html` | musique pour l'apéritif | Live |
| `/musique-pour-la-nuit.html` | musique pour la nuit | Live |

### Artistes & Styles
| URL | Mot-clé cible | Statut |
|---|---|---|
| `/artistes-diffuses-radio-odyssey.html` | artistes diffusés radio odyssey | Live |
| `/styles-musicaux-radio-odyssey.html` | styles musicaux radio odyssey | Live |
| `/decouvertes-radio-odyssey.html` | découvertes radio odyssey | Live (voir §6bis) |
| `/decouverte-tom-york.html` | tom york radio odyssey | Live |
| `/decouverte-tree-gees.html` | tree gees radio odyssey | Live |
| `/decouverte-tony-jay.html` | tony jay radio odyssey | Live |
| `/decouverte-remi-dorage.html` | remi dorage radio odyssey | Live |
| `/artiste-madonna.html` | madonna radio odyssey | Live (Lot 1) |
| `/artiste-shakira.html` | shakira radio odyssey | Live (Lot 1) |
| `/artiste-michael-jackson.html` | michael jackson radio odyssey | Live (Lot 1) |
| `/artiste-ed-sheeran.html` | ed sheeran radio odyssey | Live (Lot 1) |
| `/artiste-mika.html` | mika radio odyssey | Live (Lot 1) |
| `/artiste-daft-punk.html` | daft punk radio odyssey | Live (Lot 1) |
| `/artiste-david-guetta.html` | david guetta radio odyssey | Live (Lot 1) |
| `/artiste-u2.html` | u2 radio odyssey | Live (Lot 1) |
| `/artiste-queen.html` | queen radio odyssey | Live (Lot 1) |
| `/artiste-gims.html` | gims radio odyssey | Live (Lot 1) |
| `/artiste-bruno-mars.html` | bruno mars radio odyssey | Live (Lot 1) |
| `/artiste-lady-gaga.html` | lady gaga radio odyssey | Live (Lot 1) |
| `/artiste-teddy-swims.html` | teddy swims radio odyssey | Live (Lot 1) |
| `/artiste-mylene-farmer.html` | mylène farmer radio odyssey | Live (Lot 1) |
| `/artiste-angele.html` | angèle radio odyssey | Live (Lot 1) |
| `/artiste-aya-nakamura.html` | aya nakamura radio odyssey | Live (Lot 1, ajout hors classement passages — artiste incontournable signalée par le propriétaire) |
| `/artiste-jennifer-lopez.html` | jennifer lopez radio odyssey | Live (Lot 2) |
| `/artiste-taylor-swift.html` | taylor swift radio odyssey | Live (Lot 2) |
| `/artiste-zazie.html` | zazie radio odyssey | Live (Lot 2) |
| `/artiste-pascal-obispo.html` | pascal obispo radio odyssey | Live (Lot 2) |
| `/artiste-justin-bieber.html` | justin bieber radio odyssey | Live (Lot 2) |
| `/artiste-indochine.html` | indochine radio odyssey | Live (Lot 2) |
| `/artiste-bebe-rexha.html` | bebe rexha radio odyssey | Live (Lot 2) |
| `/artiste-ariana-grande.html` | ariana grande radio odyssey | Live (Lot 2) |
| `/artiste-coldplay.html` | coldplay radio odyssey | Live (Lot 2) |
| `/artiste-calvin-harris.html` | calvin harris radio odyssey | Live (Lot 2) |
| `/artiste-alicia-keys.html` | alicia keys radio odyssey | Live (Lot 2) |
| `/artiste-dua-lipa.html` | dua lipa radio odyssey | Live (Lot 2) |
| `/artiste-the-weeknd.html` | the weeknd radio odyssey | Live (Lot 2) |
| `/artiste-harry-styles.html` | harry styles radio odyssey | Live (Lot 2) |
| `/artiste-sia.html` | sia radio odyssey | Live (Lot 2) |
| `/artiste-sting.html` | sting radio odyssey | Live (Lot 3) |
| `/artiste-sabrina-carpenter.html` | sabrina carpenter radio odyssey | Live (Lot 3) |
| `/artiste-katy-perry.html` | katy perry radio odyssey | Live (Lot 3) |
| `/artiste-miley-cyrus.html` | miley cyrus radio odyssey | Live (Lot 3) |
| `/artiste-celine-dion.html` | céline dion radio odyssey | Live (Lot 3) |
| `/artiste-simple-minds.html` | simple minds radio odyssey | Live (Lot 3) |
| `/artiste-maroon-5.html` | maroon 5 radio odyssey | Live (Lot 3) |
| `/artiste-phil-collins.html` | phil collins radio odyssey | Live (Lot 3) |
| `/artiste-robbie-williams.html` | robbie williams radio odyssey | Live (Lot 3) |
| `/artiste-wham.html` | wham radio odyssey | Live (Lot 3) |
| `/artiste-karol-g.html` | karol g radio odyssey | Live (Lot 3) |
| `/artiste-vanessa-paradis.html` | vanessa paradis radio odyssey | Live (Lot 3) |
| `/artiste-jean-jacques-goldman.html` | jean-jacques goldman radio odyssey | Live (Lot 3) |
| `/artiste-stromae.html` | stromae radio odyssey | Live (Lot 3) |
| `/artiste-elton-john.html` | elton john radio odyssey | Live (Lot 3) |
| `/artiste-tame-impala.html` | tame impala radio odyssey | Live (Lot 4) |
| `/artiste-alex-warren.html` | alex warren radio odyssey | Live (Lot 4) |
| `/artiste-jeremy-frerot.html` | jérémy frérot radio odyssey | Live (Lot 4) |
| `/artiste-sound-of-legend.html` | sound of legend radio odyssey | Live (Lot 4) |
| `/artiste-ofenbach.html` | ofenbach radio odyssey | Live (Lot 4) |
| `/artiste-djo.html` | djo radio odyssey | Live (Lot 4) |
| `/artiste-christophe-willem.html` | christophe willem radio odyssey | Live (Lot 4) |
| `/artiste-christophe-mae.html` | christophe maé radio odyssey | Live (Lot 4) |
| `/artiste-tove-lo.html` | tove lo radio odyssey | Live (Lot 4) |
| `/artiste-zaho.html` | zaho radio odyssey | Live (Lot 4) |
| `/artiste-bananarama.html` | bananarama radio odyssey | Live (Lot 4) |
| `/artiste-clara-luciani.html` | clara luciani radio odyssey | Live (Lot 4) |
| `/artiste-amy-macdonald.html` | amy macdonald radio odyssey | Live (Lot 4) |
| `/artiste-sade.html` | sade radio odyssey | Live (Lot 4) |
| `/artiste-soprano.html` | soprano radio odyssey | Live (Lot 4) |
| `/artiste-clean-bandit.html` | clean bandit radio odyssey | Live (Lot 5) |
| `/artiste-charlotte-cardin.html` | charlotte cardin radio odyssey | Live (Lot 5) |
| `/artiste-r3hab.html` | r3hab radio odyssey | Live (Lot 5) |
| `/artiste-simply-red.html` | simply red radio odyssey | Live (Lot 5) |
| `/artiste-damiano-david.html` | damiano david radio odyssey | Live (Lot 5) |
| `/artiste-ava-max.html` | ava max radio odyssey | Live (Lot 5) |
| `/artiste-m-pokora.html` | m pokora radio odyssey | Live (Lot 5) |
| `/artiste-benson-boone.html` | benson boone radio odyssey | Live (Lot 5) |
| `/artiste-kungs.html` | kungs radio odyssey | Live (Lot 5) |
| `/artiste-earth-wind-and-fire.html` | earth wind and fire radio odyssey | Live (Lot 5) |
| `/artiste-charlie-winston.html` | charlie winston radio odyssey | Live (Lot 5) |
| `/artiste-amir.html` | amir radio odyssey | Live (Lot 5) |
| `/artiste-lost-frequencies.html` | lost frequencies radio odyssey | Live (Lot 5) |
| `/artiste-robin-schulz.html` | robin schulz radio odyssey | Live (Lot 5) |
| `/artiste-rihanna.html` | rihanna radio odyssey | Live (Lot 5) |
| `/artiste-ridsa.html` | ridsa radio odyssey | Live (Lot 6) |
| `/artiste-doja-cat.html` | doja cat radio odyssey | Live (Lot 6) |
| `/artiste-adele.html` | adele radio odyssey | Live (Lot 6) |
| `/artiste-avicii.html` | avicii radio odyssey | Live (Lot 6) |
| `/artiste-christina-aguilera.html` | christina aguilera radio odyssey | Live (Lot 6) |
| `/artiste-jamiroquai.html` | jamiroquai radio odyssey | Live (Lot 6) |
| `/artiste-lizzo.html` | lizzo radio odyssey | Live (Lot 6) |
| `/artiste-the-black-eyed-peas.html` | black eyed peas radio odyssey | Live (Lot 6) |
| `/artiste-bob-sinclar.html` | bob sinclar radio odyssey | Live (Lot 6) |
| `/artiste-kylie-minogue.html` | kylie minogue radio odyssey | Live (Lot 6) |
| `/artiste-moby.html` | moby radio odyssey | Live (Lot 6) |
| `/artiste-laurent-voulzy.html` | laurent voulzy radio odyssey | Live (Lot 6) |
| `/artiste-dj-snake.html` | dj snake radio odyssey | Live (Lot 6) |
| `/artiste-pierre-garnier.html` | pierre garnier radio odyssey | Live (Lot 6) |
| `/artiste-dario-g.html` | dario g radio odyssey | Live (Lot 6) |
| `/artiste-jain.html` | jain radio odyssey | Live (Lot 7) |
| `/artiste-lewis-capaldi.html` | lewis capaldi radio odyssey | Live (Lot 7) |
| `/artiste-beyonce.html` | beyoncé radio odyssey | Live (Lot 7) |
| `/artiste-amy-winehouse.html` | amy winehouse radio odyssey | Live (Lot 7) |
| `/artiste-julien-dore.html` | julien doré radio odyssey | Live (Lot 7) |
| `/artiste-craig-david.html` | craig david radio odyssey | Live (Lot 7) |
| `/artiste-the-avener.html` | the avener radio odyssey | Live (Lot 7) |
| `/artiste-shawn-mendes.html` | shawn mendes radio odyssey | Live (Lot 7) |
| `/artiste-bob-marley.html` | bob marley radio odyssey | Live (Lot 7) |

### Conseils d'Écoute
| URL | Mot-clé cible | Statut |
|---|---|---|
| `/ecouter-radio-odyssey-sur-mobile.html` | écouter radio odyssey mobile | Live |
| `/ecouter-radio-odyssey-en-voiture.html` | écouter radio odyssey voiture | Live |
| `/ecouter-radio-odyssey-enceinte-connectee.html` | écouter radio odyssey enceinte connectée | Live |

### Les Coulisses (nouveau cocon, créé le 2026-07-02)
| URL | Mot-clé cible | Statut |
|---|---|---|
| `/coulisses-de-radio-odyssey.html` | coulisses radio odyssey | Live (hub) |
| `/comment-radio-odyssey-choisit-sa-musique.html` | comment radio odyssey choisit sa musique | Live (déplacé depuis Playlists du Jour) |
| `/comment-radio-odyssey-fabrique-ses-jingles.html` | comment radio odyssey fabrique ses jingles | Live (publié le 2026-07-06) |
| `/comment-radio-odyssey-programme-ses-titres-surprises.html` | titres surprises radio odyssey | Live (publié le 2026-07-11) |

### International
| URL | Mot-clé cible | Statut |
|---|---|---|
| `/positive-european-music-station.html` | positive european music station | Live |
| `/european-chill-radio.html` | european chill radio | Live |
| `/feel-good-music-radio.html` | feel good music radio | Live |
| `/keep-listening-radio-odyssey.html` | keep listening radio odyssey | Live |
| `/heart-coherence-breathing-radio.html` | heart coherence breathing | Lot 005 |
| `/80s-throwback-radio-online.html` | 80s throwback radio online | Lot 005 |
| `/music-for-a-better-mood.html` | music for a better mood | Lot 005 |
| `/listen-on-tunein.html` | listen to radio on tunein | Lot 005 |

---

## 5. Lot 002 — Cocon Bien-être (7 pages)

Remplace le blueprint générique initial ("Lot 001") qui dupliquait des pages existantes et visait des mots-clés trop concurrentiels (voir décision du 2026-07-02). Chaque page ci-dessous a un angle vérifié comme distinct des 5 pages Bien-être déjà live et des 6 autres pages de ce lot.

| # | URL | Angle | Intention Google | Renvoie vers (existant) |
|---|---|---|---|---|
| 1 | `comment-pratiquer-la-coherence-cardiaque.html` | Guide pratique pas-à-pas | Informationnelle ("comment faire") | `radio-coherence-cardiaque.html` |
| 2 | `bienfaits-coherence-cardiaque.html` | Science de la cohérence cardiaque (pas "la musique" en général) | Informationnelle, niche défendable | `radio-coherence-cardiaque.html`, `musique-pour-respiration-guidee.html` |
| 3 | `radio-sans-publicite.html` | USP concret (0 pub, gratuit à vie) | Transactionnelle, peu disputée | Page d'accueil, hub bien-être |
| 4 | `coherence-cardiaque-au-bureau.html` | Bien-être en entreprise, horaires pendant la journée de travail | Croisement travail × bien-être | `radio-pour-travailler.html`, `radio-coherence-cardiaque.html` |
| 5 | `musique-sans-parole-pour-se-concentrer.html` | Format instrumental spécifique | Informationnelle précise | `musique-pour-se-concentrer.html` |
| 6 | `difference-musicotherapie-radio-bien-etre.html` | Clarifie ce que Radio Odyssey est / n'est pas | Comparative, honnête | Hub bien-être |
| 7 | `avis-radio-odyssey-bien-etre.html` | Témoignages détaillés, preuve sociale | Navigationnelle/réassurance | Toutes les pages bien-être |

Statut de construction : voir tâches de session. Une fois live, ce tableau passe en "Live" dans le registre (§4).

---

## 6. Fiches artistes — méthodologie

**Source de vérité :** export de programmation RadioKing (CSV `Artist,Album,Track,...,Start date,End date,Duration`), pas de supposition. Voir mémoire `reference-radioking-programming-export` pour comment le régénérer.

**Priorisation : par nombre de passages réels sur un mois donné**, pas au hasard. Top 30 (export juin 2026, pour référence — se périmera, refaire l'extraction avant un nouveau lot) :

Shakira (105), Madonna (100), David Guetta (97), Gims (96), Ed Sheeran (92), Bruno Mars (90), Tame Impala (88), Helena (87), Lady Gaga (87), Teddy Swims (87), Mylène Farmer (86), Angèle (86), Jennifer Lopez (86), Taylor Swift (86), Zazie (85), Pascal Obispo (85), Alex Warren (85), Jérémy Frérot (85), Justin Bieber (83), Sound Of Legend (81), K-Pop Demon Hunters (80), Indochine (77), Ofenbach (76), Bebe Rexha (74), Marine (72), Ariana Grande (72), The Second Voice (68), Djo (65), Coldplay (63), Calvin Harris (62).

**Template de fiche (evergreen, pas d'actualité volatile non vérifiable) :**
- Genre musical / époque
- Titres phares diffusés sur l'antenne (réels, tirés du CSV)
- Pourquoi cet artiste est diffusé sur Radio Odyssey (lien vers le style/cocon concerné)
- "3 choses essentielles à savoir" — faits publics stables (formation, période d'activité, style), pas de "dernière actu" que je ne peux pas garantir fraîche/exacte à l'échelle de 100 fiches
- Lien vers `/artistes-diffuses-radio-odyssey.html` et vers le style concerné sur `/styles-musicaux-radio-odyssey.html`

**Rollout : par lots de 15-20**, en commençant par le haut du classement ci-dessus. Pas de génération des 100 en une passe (risque qualité/exactitude à cette échelle).

**URL pattern retenu et implémenté :** `/artiste-[slug].html`, plat, cohérent avec le reste du site. Techniquement : route dynamique Astro `src/pages/artiste-[slug].astro` avec `getStaticPaths()` lisant `src/data/artists.js` — ajouter un artiste = ajouter une entrée dans ce fichier, aucune autre édition de code nécessaire. Chaque fiche a son propre schema.org `MusicGroup`, une FAQ courte générée à partir des données (3 questions depuis le 2026-07-02, voir ci-dessous), et des liens vers 3 autres fiches artistes + les deux pages hub (`artistes-diffuses-radio-odyssey.html`, `styles-musicaux-radio-odyssey.html`). Les fiches ne sont pas listées individuellement dans le méga-menu (deviendrait ingérable à 100) — la découverte se fait via la page `artistes-diffuses-radio-odyssey.html` (qui pointe vers chaque fiche créée) et le sitemap.

**⚠️ Pivot de ciblage mots-clés (2026-07-02), avant passage en Google Search Console :** le propriétaire a fait remarquer, à raison, que le titre/description initiaux ("{Artiste} sur Radio Odyssey — Titres Diffusés & Infos") ne ciblaient que des requêtes de marque ("madonna radio odyssey"), c'est-à-dire des internautes qui connaissent déjà la radio — zéro potentiel d'acquisition de nouveaux auditeurs cherchant juste le nom d'un artiste (impossible à gagner face à Wikipédia/Spotify de toute façon). **Décision : ne pas changer les URLs** (déjà propres, cohérentes avec le reste du site, aucun intérêt SEO à les modifier) mais retravailler `<title>`, meta description, sous-titre H1 (PageHero `text`) et FAQ pour couvrir des requêtes non-marque réalistes et gagnables : angle "remix" (différenciateur réel de l'antenne), "radio gratuite", "sans pub", "mobile". Comme ces champs sont générés depuis un seul template (`src/pages/artiste-[slug].astro`), la modification s'applique instantanément aux 100 fiches. Nouveau format :
- `title` : `{Artiste} : Remix & Titres en Radio Gratuite — Radio Odyssey`
- `description` : `{Artiste} ({genre}) sur Radio Odyssey : remix diffusés sur l'antenne, titres réellement joués, et une radio 100% gratuite, sans pub, à écouter en direct sur mobile ou ordinateur.`
- PageHero `text` (sous-titre H1) : `{genre} — {origine}. Écoutez les titres et remix de {Artiste} sur une radio gratuite, sans pub, disponible sur mobile.`
- 3e question FAQ ajoutée : "Peut-on écouter {Artiste} gratuitement sur une radio en ligne ?" — formulée pour capter les requêtes vocales/mobiles en langage naturel, et pour éviter le piège grammatical (accord porté sur "les artistes réguliers de la programmation", jamais sur le nom de l'artiste).

**À faire si l'occasion se présente :** le même diagnostic s'applique probablement aux fiches Découvertes (`src/data/discoveries.js` / `decouverte-[slug].astro`) — titre actuel `"{Artiste} — Découverte Radio Odyssey"` est encore plus pure marque. Pas retravaillé le 2026-07-02 (pas demandé explicitement), mais bon candidat pour un futur pivot similaire.

**Lot 1 (16 fiches) livré le 2026-07-02** : les 9 artistes "phares" déjà mis en avant (Madonna, Shakira, Michael Jackson, Ed Sheeran, Mika, Daft Punk, David Guetta, U2, Queen) + les 6 suivants par nombre de passages réels (Gims, Bruno Mars, Lady Gaga, Teddy Swims, Mylène Farmer, Angèle) + Aya Nakamura (ajoutée hors classement, sur demande explicite — artiste incontournable de la scène française malgré l'absence de rap urbain dans la programmation générale).

**Lot 2 (15 fiches) livré le 2026-07-02** : Jennifer Lopez, Taylor Swift, Zazie, Pascal Obispo, Justin Bieber, Indochine, Bebe Rexha, Ariana Grande, Coldplay, Calvin Harris, Alicia Keys, Dua Lipa, The Weeknd, Harry Styles, Sia — par nombre de passages réels, poursuite directe du classement. À partir de ce lot, la page `artistes-diffuses-radio-odyssey.html` ne garde en grandes cartes que les 9 premiers artistes ; les suivants passent en pastilles cliquables (`moreWithPage`) pour que la page reste gérable à l'échelle de 100 fiches.

**Lot 3 (15 fiches) livré le 2026-07-02** : Sting, Sabrina Carpenter, Katy Perry, Miley Cyrus, Céline Dion, Simple Minds, Maroon 5, Phil Collins, Robbie Williams, Wham!, Karol G, Vanessa Paradis, Jean-Jacques Goldman, Stromae, Elton John — noms qui étaient déjà annoncés (fiches à venir) sur la page hub, désormais tous dotés d'une fiche réelle. Le bloc "Ils sont aussi très présents sur l'antenne" (liste à plat, non cliquable) est retiré de la page hub puisqu'il est vide pour l'instant ; il sera réintroduit au prochain lot avec les 15 noms suivants.

**Lot 4 (15 fiches) livré le 2026-07-02** : Tame Impala, Alex Warren, Jérémy Frérot, Sound Of Legend, Ofenbach, Djo, Christophe Willem, Christophe Maé, Tove Lo, Zaho, Bananarama, Clara Luciani, Amy Macdonald, Sade, Soprano — classement réel recalculé sur le même export CSV juin 2026. **5 entrées du classement ont été écartées** faute d'identité suffisamment vérifiable pour un contenu factuel fiable à ce stade : "Helena" (87 passages), "Marine" (72), "K-Pop Demon Hunters" (80 — bande originale d'un film d'animation, pas un artiste au sens propre), "The Second Voice" (68), "Jeck & Carla" (53). À revisiter si une identification fiable est possible plus tard (voir §8).

**Lot 5 (15 fiches) livré le 2026-07-02** : Clean Bandit, Charlotte Cardin, R3HAB, Simply Red, Damiano David, Ava Max, M. Pokora, Benson Boone, Kungs, Earth Wind & Fire, Charlie Winston, Amir, Lost Frequencies, Robin Schulz, Rihanna. Les 5 noms ambigus du Lot 4 restent écartés (toujours pas d'identité vérifiable). Un nom "Tom York" (37 passages, titre "Sunscreen") a aussi été écarté — probable graphie erronée dans l'export CSV, identité non confirmée, à ne pas confondre avec Thom Yorke (Radiohead) sans certitude. **Anomalie de données repérée** : le CSV contient une entrée "Jean‐Jacques Goldman" (37 passages) avec un tiret typographique différent (U+2010) de la fiche déjà publiée "Jean-Jacques Goldman" (tiret standard, 18 passages) — même artiste, deux graphies. Pas de nouvelle fiche créée (déjà couvert), mais le total réel de passages de Jean-Jacques Goldman est donc ~55, pas 18 — à corriger dans sa fiche existante si l'exactitude du chiffre affiché devient importante.

**Lot 6 (15 fiches) livré le 2026-07-02** : Ridsa, Doja Cat, Adele, Avicii, Christina Aguilera, Jamiroquai, Lizzo, The Black Eyed Peas, Bob Sinclar, Kylie Minogue, Moby, Laurent Voulzy, DJ Snake, Pierre Garnier, Dario G — classement réel poursuivi, mêmes règles d'écartement des identités ambiguës (Santa, Styleto, "Justé, Jaxstyle, Jon" écartés ce tour-ci pour la même raison).

**Lot 7 (9 fiches) livré le 2026-07-02** : Jain, Lewis Capaldi, Beyoncé, Amy Winehouse, Julien Doré, Craig David, The Avener, Shawn Mendes, Bob Marley. **Ce lot boucle le lot initial de 69 fiches annoncé par le propriétaire** — total cocon Artistes : **100 fiches exactement** (16 + 15 + 15 + 15 + 15 + 15 + 9 = 100 ; les identités écartées comme Helena/Marine/Tom York n'ont jamais été comptées dans ce total puisqu'elles n'ont pas été publiées). ⚠️ Correction : un précédent message de session avait annoncé "84 fiches" par erreur de calcul — c'est faux, le compte exact (vérifié par `grep -c` sur `artists.js`) est 100. **L'objectif des 100 fiches artistes est donc déjà atteint, aucune fiche supplémentaire n'est nécessaire pour l'instant.**

**⚠️ Piège grammatical à éviter sur toutes les futures fiches :** ne jamais accorder un adjectif/participe passé ("diffusé/diffusée") directement sur le nom de l'artiste dans un template générique — un artiste peut être un homme, une femme ou un groupe, et le genre n'est pas dans les données. Toujours formuler pour que l'accord se fasse sur "Radio Odyssey" (féminin, invariable dans le contexte) plutôt que sur l'artiste, ex. "Radio Odyssey diffuse-t-elle souvent [Artiste] ?" plutôt que "[Artiste] est-il/elle diffusé(e) ?". Bug repéré et corrigé le 2026-07-02 par le propriétaire du site sur la fiche Madonna.

### 6bis. Méthodologie de programmation — expertise du propriétaire (2026-07-02)

Le propriétaire a expliqué son métier de programmateur radio, contexte important pour toute future page qui parlerait de "comment fonctionne la programmation" :

- **RadioKing est un hébergeur, pas un logiciel de programmation pro** (type Selector) — le propriétaire n'a pas accès à des réglages avancés de rotation. Il a construit manuellement des **tranches de programmation par horaire**, qu'il mélange et réordonne à sa convenance pour renouveler l'écoute tout en gardant la couleur de l'antenne.
- **Cycle de vie d'un titre** : un titre est d'abord une **"nouveauté"** (rotation ~3 diffusions/jour). S'il est puissant, il bascule ensuite dans la catégorie **"récurrents"** — d'anciennes nouveautés qui reviennent avec une stratégie de programmation pensée pour garder une couleur actuelle. Ce n'est donc pas un simple vieillissement : c'est une decision éditoriale.
- **Conséquence pour l'extraction CSV** : un export sur 1 mois surreprésente les nouveautés du moment (forte rotation temporaire) ; un export sur 6 mois (voir fichier `Radio odyssey report musique et chroniques -from-2026-01-01-to-2026-06-30.csv`, format différent — une ligne par titre avec un champ `Play frequency` déjà agrégé, pas un log brut par diffusion) lisse ce biais et reflète mieux le fonds récurrent réel de l'antenne.
- **Vérification faite avec le fichier 6 mois** : le top 20 par cumul de `Play frequency` sur la période recoupe très largement les artistes déjà publiés (David Guetta, Taylor Swift, Gims, Shakira, Bruno Mars, Ed Sheeran, Madonna, Harry Styles, Mika, Katy Perry, R3HAB, Miley Cyrus, Pascal Obispo, Lady Gaga, Ofenbach, Angèle, Alex Warren, Vanessa Paradis) — la sélection en 7 lots basée sur l'export d'un seul mois (juin 2026) était donc solide, pas besoin de tout refaire.
- **"Tom York"** (écarté du Lot 6 par prudence) apparaît de façon stable sur 6 mois : 285 passages cumulés sur 3 titres différents — ce n'est pas un artefact d'un seul mois. ✅ Identité clarifiée par le propriétaire le 2026-07-02 : c'est un artiste "Découverte Radio Odyssey" (voir §6ter), fiche créée sous `/decouverte-tom-york.html`.
- ✅ **Article publié le 2026-07-02** : `/comment-radio-odyssey-choisit-sa-musique.html`. Contenu construit à partir des réponses détaillées du propriétaire aux questions d'interview (7 tranches horaires en rotation, catégorie "remix années 80" limitée à 2-3 tranches, tranches matinales alternées, tranche 18h-minuit plus rythmée, limite du réglage global RadioKing vs Selector, cycle nouveauté→récurrent/fin de diffusion, méthode des auditoriums et son regard critique dessus, traitement des Découvertes avec jingle dédié, exemple de la programmation de Noël). **Deux points explicitement gardés confidentiels par le propriétaire** ("mais chut…", "encore un secret de fabrication…") : l'alternative aux auditoriums coûteux, et les critères précis de sélection des titres de Noël — mentionnés sur la page comme du "savoir-faire maison" sans être détaillés. Rappel : le terme interne "Frigo" (voir §6ter) ne doit jamais apparaître sur le site — règle qui s'applique à tout contenu futur sur ce sujet.
- **Réorganisation du 2026-07-02** : le propriétaire a demandé de sortir cet article de "Playlists du Jour" pour créer un cocon dédié, **"Les Coulisses de Radio Odyssey"** (nouvel onglet du méga-menu, positionné entre "Conseils d'Écoute" et "International"), avec l'intention explicite d'y ajouter plus tard d'autres contenus coulisses (ex. la mécanique de fabrication des jingles et leur rôle dans le flux musical). Hub : `/coulisses-de-radio-odyssey.html`.

✅ **Deuxième article publié le 2026-07-06** : `/comment-radio-odyssey-fabrique-ses-jingles.html`, construit en interview comme le précédent. Contenu réel du propriétaire : mélodie de base créée puis déclinée en ~50 jingles chantés, famille de jingles courts (<5s, acapella ou "virgule musicale") enregistrés avec sa propre voix et celle d'Elisabeth Bélot-Grimaud (solo ou duo), cinq familles de jingles qui s'alternent pour ne pas lasser et introduire certaines catégories (nouveautés, Découvertes, Noël, séquences de cohérence cardiaque), mise à jour annuelle (objectif : que les auditeurs les fredonnent), positionnement éditorial contre les jingles trop longs (années 80) ou trop courts (tendance récente) au profit de jingles chantés d'environ 15 secondes. **Point de confidentialité tranché avec le propriétaire** : les jingles chantés sont en réalité composés avec un outil IA (nom retiré du journal le 2026-11-14, le dépôt étant public) — décision explicite de rester vague dans l'article public (ni le nom de l'outil, ni le mot "IA" n'apparaissent ; formulé comme "produits en studio"). À retenir pour tout contenu futur sur la fabrication des jingles. L'article tease aussi le prochain sujet (jingle Top Horaire) sans lien, la page n'existant pas encore.
- Trois sujets "coulisses" au total notés par le propriétaire (2026-07-06), **tous publiés le 2026-07-11** : fabrication des jingles (✅), la programmation des titres "surprises" (✅), et le jingle Top Horaire, "véritable identité d'une radio" (✅ — voir article ci-dessous). Note technique : le libellé complet "Les Coulisses de Radio Odyssey" est utilisé comme titre de page/H1, mais l'onglet du méga-menu affiche la forme courte "Les Coulisses" (cohérent avec la longueur des autres onglets et pour éviter que la barre de navigation ne passe à la ligne sur les résolutions d'ordinateur portable ~1280-1366px).

✅ **Quatrième et dernier article publié le 2026-07-11** : `/le-jingle-top-horaire-de-radio-odyssey.html`. Contenu réel du propriétaire : signature sonore obligatoire (nom de la radio), chantée en chœurs sans batterie pour un ton solennel, mélodie de ~4 notes/~10 secondes pensée pour se fredonner, diffusion à l'heure pile via les "interruptions de programme" RadioKing (marge de quelques secondes pour ne jamais couper un titre), évolution discrète dans le temps ("toujours le même, sans être le même", exemples RTL/Europe 1/NRJ), rôle de modèle pour les autres familles de jingles (même refrain + instruments ajoutés), anecdote sur les auditeurs qui le chantent en le reconnaissant. **Point de vérification factuelle** : le propriétaire a lui-même flagué un doute sur "inventé aux USA" plutôt que de laisser passer une affirmation non sourcée — recherche web faite avant publication (PAMS, Dallas, fin des années 1940, industrialisation des jingles musicaux ; FCC 47 CFR § 73.1201 pour l'obligation légale d'identification horaire), formulation finale nuancée en conséquence. Bon réflexe à reproduire : vérifier toute affirmation historique/factuelle avant publication plutôt que d'assumer.

✅ **Troisième article publié le 2026-07-11** : `/comment-radio-odyssey-programme-ses-titres-surprises.html`. Contenu réel du propriétaire : titre "surprise" = morceau à forte notoriété (B.O. de film/série, indicatif culte, classique remixé) diffusé de façon homéopathique (1-2 tranches horaires sur une dizaine), sans jingle dédié pour un effet de surprise total, choisi par curation personnelle du programmateur (différenciateur vs radios formatées), avec deux exemples concrets (thème Harry Potter, "Louxor J'Adore" de Katerine) et le concept de "platooning" (rotation périodique des titres dans la catégorie). **Point stratégique soulevé par le propriétaire, à retenir pour la suite** : ce type de page "coulisses" ne capte pas de trafic sur son propre titre (personne ne cherche "titres surprises radio odyssey") — son rôle est de construire l'autorité globale du site, utile pour Google ET pour la citation par les IA génératives. Ajustement appliqué : FAQ enrichie de questions à intention de recherche réelle que le contenu répond déjà ("pourquoi les radios repassent toujours les mêmes chansons", "qu'est-ce que le platooning", "musiques de films/séries à la radio") — à reproduire sur les futurs articles Coulisses, dont le Top Horaire.

### 6ter. Cocon "Découvertes Radio Odyssey" (créé le 2026-07-02)

Nouvelle sous-thématique dans "Artistes & Styles", distincte du cocon Artistes principal (§6) : des artistes émergents que le propriétaire choisit personnellement de soutenir (sollicitations de maisons de disques/labels), **pas classés par volume de diffusion**. Fichier source : `src/data/discoveries.js` ; route dynamique : `src/pages/decouverte-[slug].astro` ; page hub : `/decouvertes-radio-odyssey.html`.

**Ton éditorial demandé par le propriétaire** : mettre en avant le fait que Radio Odyssey soutient les artistes et la scène musicale émergente, et que les maisons de disques/artistes peuvent proposer leur musique à `odysseylaradio@gmail.com`. Radio Odyssey se positionne comme "à l'affût" de talents qui correspondent à la couleur et à l'univers de l'antenne.

**⚠️ Terminologie strictement interne, jamais à publier sur le site :** le propriétaire distingue en interne les "nouveautés" qui deviennent soit **récurrentes** (diffusion maintenue car le titre est fort), soit mises au **"Frigo"** (plus diffusées du tout) — ce dernier terme est un secret de fabrication explicitement demandé de ne jamais apparaître publiquement ("ne précise pas la notion de frigo, c'est interne, entre nous", 2026-07-02). Sur le site, cette distinction se traduit uniquement par un choix de temps verbal (présent pour un artiste toujours diffusé, passé pour un artiste qui a marqué l'antenne à un moment donné), jamais par une explication du mécanisme. Champ `active: true/false` dans `discoveries.js` pilote ce choix de temps dans le template — ne jamais ajouter de texte qui nommerait ou décrirait la catégorie "Frigo".

**Fiches créées (lot 1, 4 artistes)** — statut déterminé par recoupement de l'historique de diffusion complet (fichiers couvrant janvier 2025 à juillet 2026, voir mémoire `reference-radioking-programming-export`), pas par supposition :
- **Tom York** (`active: true`) — en rotation depuis mars 2025, toujours diffusé. Chanteur pop rock anglais, également remixeur pour OneRepublic et Lara Fabian.
- **Tree Gees** (`active: true`) — en rotation depuis juin 2025, toujours diffusé. Groupe italien, hommage aux Bee Gees + compositions originales dans leur style (anecdote "Sweet Embrace").
- **Tony Jay** (`active: false`) — diffusé avril-novembre 2025. DJ/producteur français, style afro/deep house/electro, single "Africa Vitamine" avec la chanteuse Luanne et la saxophoniste Mili Sax.
- **Rémi Dorage** (`active: false`) — diffusé septembre-novembre 2025 (+ reliquat léger début 2026). Chanteur français, chanson positive/dansante, collaboration franco-danoise avec le producteur Néonors ("Un Sourire Lundi", "Ma Folie").

Bios fournies directement par le propriétaire (dossiers de presse / connaissance personnelle) — ne pas réutiliser telles quelles ailleurs sans vérifier qu'elles restent à jour (nouveaux singles, nouveaux statuts actif/inactif) si de nouvelles Découvertes sont ajoutées plus tard.

**Pivot SEO du 2026-07-02 : positionnement "l'information introuvable ailleurs".** Le propriétaire a fait une observation clé : en cherchant lui-même sur Google, il n'a trouvé quasiment rien sur Tom York en dehors des dossiers de presse qu'il avait reçus. Contrairement au cocon Artistes principal (stars mondiales, impossible de rivaliser avec Wikipédia/Spotify), les Découvertes sont par nature peu médiatisées — un vrai boulevard SEO si le contenu est structuré autour de l'intention "qui est [artiste]" plutôt que la marque seule.

**Vérification effectuée avant d'écrire quoi que ce soit** (recherche web réelle, pas une supposition) — résultat très inégal selon l'artiste, d'où le champ `scarcity` ajouté dans `discoveries.js` (`'quasi-absente'`, `'quasi-absente en français'`, `'partielle'`) qui pilote le degré de la revendication affichée :
- **Tom York** : quasiment aucune biographie en français, seulement des fiches de plateformes de streaming, et une confusion fréquente avec Thom Yorke (Radiohead). Cas le plus favorable — fait confirmé, un article trouvé (just-music.fr) donnant un fait réutilisable (titre "Close To Me" diffusé sur 100+ radios FR/BE/CH).
- **Tony Jay** : idem, uniquement des profils plateformes/réseaux sociaux, aucun article de fond. Fait vérifié ajouté : DJ résident sur Radio FG.
- **Tree Gees** : une certaine couverture internationale (site du groupe, billetterie belge, une critique d'album italienne) mais rien en français malgré une vraie carrière (formé en 1997, plus de 1400 concerts, 4 membres nommés) — faits vérifiés intégrés à la biographie.
- **Rémi Dorage** : cas différent, il a déjà un site officiel et une couverture presse française (laparisiennelife.com). Revendication d'exclusivité **volontairement nuancée** pour lui — l'angle différenciant devient "les vraies données de diffusion", pas "personne n'en parle".

**Changements appliqués** (template `decouverte-[slug].astro` + hub `decouvertes-radio-odyssey.astro`) :
- `title` : `{Artiste} : Biographie, Titres et Actualité — Radio Odyssey` (priorité à l'intention "biographie"/"qui est", plus à la marque seule)
- `description` et sous-titre H1 conditionnés par `scarcity` (variante "une des rares sources" vs variante nuancée pour Rémi Dorage)
- Nouvelle FAQ n°1 : "Qui est {Artiste} ?" — cible directement les requêtes en langage naturel/vocal
- Encart de rareté (`scarcityNote`) ajouté sur chaque fiche, sous l'encart "Découvertes" existant
- Nouveau bloc explicite sur le hub : "Une information que vous ne trouverez pas ailleurs"
- H2 "Portrait" renommé "Biographie de {Artiste}" pour renforcer le signal de pertinence

**Règle pour toute future Découverte ajoutée** : vérifier par une vraie recherche web ce qui existe déjà avant d'écrire le champ `scarcity` — ne jamais affirmer "aucune source ailleurs" sans l'avoir vérifié (cf. le cas Rémi Dorage, où l'affirmation aurait été fausse).

---

## 7. Maillage interne — règles

- Chaque page satellite d'un cocon renvoie vers son hub ET vers au moins une page connexe d'un autre cocon quand c'est pertinent (ex. une page bien-être renvoie vers la page travail concernée).
- Chaque nouvelle page ajoutée à `src/data/navigation.js` apparaît automatiquement dans : méga-menu desktop, offcanvas mobile, footer (colonne du cocon), sidebar (lien vers le hub), page hub, sitemap.xml.
- Blocs additionnels recommandés sur les pages de contenu profond (satellites) : "Vous aimerez aussi" (2-3 pages du même cocon) et "Pages associées" (1-2 pages d'un cocon connexe).

---

## 8. Évolutions futures (non cadrées)

- Articles de type magazine (nombre et cadence à définir — mentionné une fois, pas encore priorisé)
- Extension du cocon Artistes & Styles au-delà de 100 fiches
- Sous-cocon dédié entreprise/bien-être au travail si `coherence-cardiaque-au-bureau.html` performe bien
- Série "Les Coulisses" des 3 sujets identifiés par le propriétaire : ✅ complète le 2026-07-11 (jingles, titres "surprises", Top Horaire — voir §6bis suite). Idée en réserve non encore cadrée : fins de titres retravaillées pour un mixage fluide (voir mémoire "programming methodology").

---

## 9. Benchmark externe du 2026-07-02 (claude.ai / Fable 5) — vérifié et trié

Le propriétaire a fait auditer le site par claude.ai avant de poursuivre l'enrichissement. Une bonne partie du rapport décrivait l'ancien site pré-migration (33 pages HTML dupliquées, pas de composants) — **obsolète, ignoré**. La suggestion de déplacer les 4 pages EN sous `/en/` a aussi été écartée : ça violerait la règle de stabilité des URLs (voir §2) sans décision explicite + redirections 301.

**Ce qui a été vérifié comme réel et corrigé le 2026-07-02 :**
- `/mentions-legales.html` créé — Radio Odyssey, association loi 1901. **Adresse volontairement non publiée** sur demande explicite du propriétaire — ne jamais publier cette adresse (ni sur le site, ni dans ce dépôt Git, ni dans aucun fichier versionné) ; disponible uniquement via la mémoire privée de session si besoin de la retrouver.
- `/politique-de-confidentialite.html` créé — reflète l'état réel (pas de cookies, pas d'analytics, pas de formulaire hormis mailto, services tiers listés honnêtement).
- Schema `RadioStation`/`Organization` sitewide dans `Layout.astro` (avec `sameAs` vers les réseaux sociaux réels). `BreadcrumbList` volontairement pas ajouté — demanderait de tracker le chemin de navigation par page, pas encore fait.
- `twitter:card` passé en `summary_large_image` (l'image reste `logo.png`, carrée — un vrai visuel 1200×630 par catégorie reste à faire, nécessite du travail graphique).
- Les 13 titres `<title>` des pages pré-migration (marque en double, >90 caractères) nettoyés, FR et EN.
- Allégation "baisse du cortisol dès 5 min" (non sourcée, sur 3 pages) corrigée : citation du Dr David O'Hare / méthode 3-6-5 ajoutée sur `bienfaits-coherence-cardiaque.html`, formulation adoucie ailleurs.
- Liens internes `/index.html` normalisés vers `/` dans les composants partagés.
- **Emojis retirés du méga-menu, de l'offcanvas mobile, de la sidebar et des cartes de hub** — remplacés par des icônes Bootstrap Icons monochromes (déjà chargées sitewide), choisies au cas par cas pour matcher le sujet de chaque page (ex. `bi-activity` pour cohérence cardiaque, `bi-lungs` pour respiration guidée, `bi-peace` pour anti-stress). Demande du propriétaire : "c'est vrai que les emojis ce n'est pas top... que ça fasse classe."

**Non traité, hors périmètre technique de Claude Code :** iframe RadioKing sans `loading="lazy"` (risque UX sur le "écouter en direct" si mal fait — à discuter avant d'y toucher).

**Analytics : fait le 2026-07-02, mais pas Plausible.** Le propriétaire a refusé Plausible et choisi **Google Analytics** (GA4, id `G-6CXEFXNH97`, propriété créée dans un compte GA existant du propriétaire — plusieurs sites peuvent cohabiter dans un même compte GA sans conflit). Voir §12 pour le détail de l'implémentation (bandeau de consentement obligatoire, GA ne charge qu'après accord).

---

## 10. Refonte de la hiérarchie de la page d'accueil (2026-07-02)

Suite au benchmark (§9), le propriétaire a confirmé que les témoignages homepage sont **illustratifs** (pas de vrais retours auditeurs), et a demandé : les rendre plus discrets plutôt que les retirer ("psychologiquement ça donne confiance même si l'internaute se doute que c'est retravaillé"), et repenser la hiérarchie générale — le scroll était jugé trop long, pas clair sur ce qui doit être vu immédiatement vs. relégué au menu/onglets.

**Proposition validée et implémentée** (`src/pages/index.astro`, 13 sections → 10, -357/+86 lignes) :
- **Palier 1 (immédiat)** : Hero + widget "en cours de lecture" juste en dessous — inchangés, c'est la preuve de vie de l'antenne.
- **Palier 2 (différenciation)** : bloc "Pourquoi nous écouter" (4 cartes) **supprimé** — redondant avec la grille "Toutes nos thématiques" juste en dessous, qui devient la section d'exploration principale. Cohérence Cardiaque réduite à un bandeau compact une ligne (au lieu d'une section 2 colonnes avec tableau de 13 horaires) — reste visible mais n'occupe plus tout un écran, renvoie vers la page dédiée pour le détail.
- **Palier 3 (preuve sociale, plus bas et condensé)** : grille des programmes condensée en pilules horaires + lien vers Playlists du Jour (au lieu de 6 grandes cartes avec description). Témoignages réduits à 3 petites cartes discrètes (au lieu de 6), **rôles fictifs retirés** (ex. "Créative Énergique") — juste prénom + initiale, plus bas dans la page. Plateformes + app mobile **fusionnées en une seule section** : 13 pastilles de plateformes réduites à 7 (les plus connues), étapes d'installation iPhone/Android retirées de l'accueil (déjà présentes sur `ecouter-radio-odyssey-sur-mobile.html`, remplacées par un lien).
- **Supprimé entièrement** : section "Restez connectés" (Facebook/Instagram/X/YouTube) — doublon exact des icônes déjà dans le footer, présent sur chaque page.
- **Inchangés** : partenaire EBG, FAQ (accordéon, coût de scroll nul replié), CTA final.

Widget "en cours de lecture", partenaire EBG et FAQ non retouchés : aucune régression fonctionnelle attendue, uniquement une réorganisation/condensation de contenu déjà existant.

---

## 11. Changement de partenaire + reste de la liste post-audit (2026-07-02)

**Partenaire officiel remplacé** : le bloc "Ils soutiennent Radio Odyssey" (homepage, `#partenaire`) pointe désormais vers **santementalepositive.fr** (et non plus elisabeth.academy), nouveau logo, mention explicite "Partenariat exclusif", crédite **Elisabeth Bélot-Grimaud — Docteure en psychologie**. Lien "Partenaire" ajouté dans le footer (`/#partenaire`) — demande explicite du propriétaire, "il y a des gens qui cherchent ce genre d'infos en bas des sites". Ancienne image `partenaire-ebg.jpg` supprimée du dépôt (plus référencée nulle part).

**Reste de la liste "Tier 1" (items faisables sans arbitrage du propriétaire) — tous livrés le 2026-07-02 :**
- **hreflang** : implémenté en auto-référencement (`hreflang={lang}` + `hreflang="x-default"` vers la home) plutôt qu'en paires FR/EN, car les 4 pages EN sont du contenu autonome, pas des traductions 1:1 des pages FR — une vraie paire hreflang aurait été fausse.
- **Logo optimisé** : 1024×1024 / 1,2 Mo → 512×512 / ~290 Ko (aucune perte visible, la taille d'affichage max sur le site est 300px). Original conservé hors dépôt (scratchpad de session) en cas de besoin futur d'un export plus grand.
- **Schema BreadcrumbList** : ajouté sans toucher aux pages individuelles — dérivé automatiquement du `<title>` de chaque page (suffixe "| Radio Odyssey" / "— Radio Odyssey" retiré), avec fallback silencieux sur la home (pas de fil d'Ariane pour la racine). Ce qui semblait nécessiter de la "plomberie" à l'audit (§9) s'est révélé faisable via une regex simple sur une donnée déjà là.

**Reste de la liste "Tier 2/3" (nécessitent le propriétaire) — toujours en attente, non traités :**
- ✅ **Sous-domaine `app.radio-odyssey.com` : fait le 2026-07-02.** Registrar : IONOS. Propriétaire guidé pas à pas (CNAME `app` → `2d6b90a171aae715.vercel-dns-017.com.` côté IONOS, domaine ajouté dans Vercel). Vérifié fonctionnel (`curl -I https://app.radio-odyssey.com/` → HTTP 200, certificat SSL valide). Les 12 occurrences de `radio-odyssey-v8b.vercel.app` dans le code ont été remplacées par `app.radio-odyssey.com` (commit `c0edd62`).
- Analytics respectueux de la vie privée (Matomo/Plausible) — choix de l'outil à faire avec le propriétaire.
- Lazy-loading de l'iframe RadioKing — tradeoff UX à trancher avant d'y toucher.
- Vraies images de partage social (1200×630 par catégorie) — nécessite du travail graphique.
- Google Search Console — **le propriétaire s'en charge lui-même** (2026-07-02), sitemap déjà prêt côté code.
- Extension du cocon "Les Coulisses" : ✅ complète le 2026-07-11 (jingles, titres "surprises", Top Horaire). Prochaine idée possible : fins de titres retravaillées pour un mixage fluide.
- Témoignages homepage toujours illustratifs (rendus discrets le 2026-07-02, §10) — à remplacer par de vrais avis au fil du temps si le propriétaire en reçoit.

---

## 12. Google Analytics + bandeau de consentement (2026-07-02)

Le propriétaire a créé une propriété GA4 (compte Google existant, plusieurs sites dans le même compte — pas de conflit) et fourni l'identifiant `G-6CXEFXNH97`. Implémentation :

- **`src/components/CookieConsent.astro`** : bandeau affiché au premier chargement, tant qu'aucun choix n'est enregistré. Le script `gtag.js` fourni par Google **n'est jamais collé tel quel dans `Layout.astro`** — il n'est injecté dans le DOM que via JS, uniquement après clic sur "Accepter". Choix mémorisé dans `localStorage` (`ro-cookie-consent` = `accepted`/`declined`), donc pas de re-demande à chaque page tant que le choix n'est pas changé.
- **Équité visuelle des boutons** : "Refuser" et "Accepter" ont exactement le même gabarit (taille, police, padding), seule la couleur change — exigence CNIL contre les designs qui biaisent le choix (bouton "accepter" en évidence, "refuser" en petit lien discret).
- **Lien "Gérer les cookies"** ajouté dans le footer (`window.roOpenCookiePreferences()`) pour permettre de revenir sur son choix à tout moment.
- **Politique de confidentialité réécrite** (section "Cookies et mesure d'audience") : décrit honnêtement l'usage de GA, les données collectées, le transfert vers Google LLC (États-Unis), et le droit de retrait — l'ancienne version affirmait "aucun cookie, aucun analytics", ce qui serait devenu faux sans cette mise à jour.
- **Bug rencontré et corrigé pendant l'implémentation** : le script attachait les listeners des boutons via `document.addEventListener('DOMContentLoaded', ...)`, qui ne se déclenche jamais si l'événement a déjà eu lieu avant l'exécution du script (le cas ici, puisque le composant est en fin de `<body>`). Corrigé en attachant les listeners directement, sans attendre cet événement.
- **Vérifié de bout en bout** : GA absent du DOM avant consentement, se charge et envoie un vrai hit `page_view` vers `region1.google-analytics.com` après "Accepter", reste absent après "Refuser".

**Rejeté par le propriétaire au préalable :** Plausible (proposé initialement comme alternative respectueuse de la vie privée sans bandeau cookie nécessaire) — le propriétaire a explicitement demandé Google Analytics à la place.

---

## 13. Lot 001 — Extension du cocon Musique & Énergie (2026-07-03)

Le cocon ne comptait que 4 pages (années 80, dance énergisante, concentration, travailler), contre 12 pour Bien-être & Santé. Extension demandée par le propriétaire, sur le même principe que le Lot 002 Bien-être : des angles ancrés sur de vraies intentions de recherche non couvertes, avec exigence explicite du propriétaire que **les URLs et le contenu attirent des internautes qui ne connaissent pas encore Radio Odyssey** (mots-clés génériques d'intention, la marque arrive comme réponse dans le contenu, jamais dans l'URL).

Proposition initiale rejetée en partie par le propriétaire : "musique pour faire le ménage" jugée peu qualitative pour l'image de la radio. Remplacée par ses propres pistes (famille/enfants, étudiants, émotions positives, vacances), avec fusion de deux pistes trop proches ("aller mieux" et "bonnes émotions") en une seule page pour éviter le contenu redondant.

| # | URL | Angle | Distinction / anti-cannibalisation |
|---|---|---|---|
| 1 | `musique-pour-faire-du-sport.html` | Muscu, cardio, échauffement | Distinct de "courir" (contexte salle vs extérieur) |
| 2 | `musique-pour-courir.html` | Running, playlist rythmée | Distinct de "sport" (allure/tempo course, conseils sécurité extérieur) |
| 3 | `musique-pour-une-soiree-entre-amis.html` | Ambiance festive, apéro, soirée | Angle social, aucune page existante ne le couvre |
| 4 | `les-tubes-dance-incontournables.html` | Classement "best of" dance basé sur les vraies données de programmation (`src/data/artists.js`, tri par `playCount`) | Format liste inédit, gros maillage vers les fiches artistes déjà live |
| 5 | `musique-pour-les-enfants.html` | Écoute en famille (voiture, week-end) | Honnête : pas de créneau jeunesse réel, positionné comme radio généraliste positive adaptée en famille, avec rappel d'accompagnement parental |
| 6 | `musique-pour-etudier.html` | Étudiants, révisions, examens | Distinct de `musique-pour-se-concentrer.html` (contexte bureau/télétravail) — renvoie vers `musique-sans-parole-pour-se-concentrer.html` pour la mémorisation |
| 7 | `musique-odyssey-pour-aller-mieux.html` | Musique positive Odyssey, bonnes émotions, coup de moins bien | Volontairement centré sur l'identité "La Positive Radio" (demande du propriétaire), sans allégation santé — mention explicite que ce n'est pas un substitut à un accompagnement professionnel |
| 8 | `musique-odyssey-en-vacances.html` | Trajet de départ + écoute sur place | Renvoie vers les pages voiture/enceinte connectée existantes plutôt que de dupliquer leur contenu |

Statut : Live, ajoutées à `src/data/navigation.js` (menu, footer, sidebar, hub), `public/sitemap.xml`, et au registre (§4).

---

## 14. Lot 003 — Page partenaire Elisabeth Bélot-Grimaud (2026-07-03)

Le propriétaire a confirmé qu'Elisabeth Bélot-Grimaud (santementalepositive.fr) accepte de partager des éléments de son site avec Radio Odyssey. Vérification préalable de son site réel (via WebFetch) avant toute rédaction, pour ne pas inventer de crédentials :

- **Crédentials réelles trouvées** : Docteure en psychologie cognitive, chercheuse et enseignante en psychologie, présidente de l'AFfPP (Association Française et francophone de Psychologie Positive), 2 DU micronutrition et prévention santé, DU méditation et pratiques respiratoires, autrice de *« Programmez votre cerveau pour le bonheur »*, conférencière TEDx (x2), podcast *« L'instant Beau Bien Bon »*. Nettement plus fort que le texte précédent ("Créatrice de programmes en ligne de bien-être") — mis à jour partout.
- **Fait exclusif exploité** : le propriétaire a précisé que les séquences de cohérence cardiaque diffusées à l'antenne ont été produites avec elle, et que c'est sa voix qui guide les auditeurs. Cette information n'existe nulle part ailleurs (ni sur son site, ni publiée avant ce lot) — c'est le meilleur actif SEO du lot : personne d'autre ne peut publier ce fait.
- **Principe anti-duplication** (demande explicite du propriétaire) : on ne republie jamais ses fiches ou méthodes propriétaires (D.O.S.E.®, ENCÉFAL®, Beau Bien-Bon®, questionnaire bien-être) — on résume en une phrase et on renvoie systématiquement vers santementalepositive.fr en lien externe (`target="_blank" rel="noopener"`).

**Pages créées/modifiées :**
| Page | Changement |
|---|---|
| `/elisabeth-belot-grimaud-radio-odyssey.html` | Nouvelle page dédiée : bio complète, fait exclusif (voix/co-production), lien vers son site, schema.org `Person` |
| `index.astro` (bloc partenaire homepage) | Crédentials réelles + lien vers la nouvelle page dédiée |
| `radio-coherence-cardiaque.html` | Encart "Conçues avec une véritable experte" |
| `bienfaits-coherence-cardiaque.html` | Encart "Ce qu'en dit notre partenaire", citation réelle de son site |
| `comment-pratiquer-la-coherence-cardiaque.html` | Encart "La voix qui vous guide" |
| `coherence-cardiaque-au-bureau.html` | Encart "Une voix experte, pas un enregistrement générique" |

Ajoutée au cocon Bien-être & Santé (13e page) dans `src/data/navigation.js`, au sitemap, et au registre (§4).

---

## 15. Retours d'Elisabeth Bélot-Grimaud sur la page partenaire (2026-07-03)

Elle a vu la page en ligne et fait trois retours au propriétaire :

1. **"Peut-être dire que Odyssey a choisi de mettre une voix humaine"** — ajouté sur la page partenaire : Radio Odyssey a délibérément choisi une voix humaine plutôt qu'une voix de synthèse pour les séquences de cohérence cardiaque.
2. **Badge du hero peu visible** — le badge de confiance (§ précédent) réutilisait le style `.hero-eyebrow`, identique au badge "EN DIRECT · LIVE NOW" juste au-dessus, donc il se fondait dans le décor. Recoloré en doré (`var(--ro-gold)`, texte foncé, icône violette) pour se démarquer.
3. **"AFfPP ne parle à personne"** — retour d'Elisabeth elle-même. Toute mention de l'AFfPP (Association Française et francophone de Psychologie Positive) remplacée par "spécialisée en santé mentale positive", plus lisible pour un public grand public qui ne connaît pas le sigle. Fait réel toujours vrai (elle en est présidente), simplement pas mis en avant dans la copie publique — retiré aussi du schema.org `Person` (champ `affiliation` supprimé, remplacé par `knowsAbout`).

**Demande complémentaire du propriétaire** : la page partenaire est désormais en tête de liste du cocon Bien-être & Santé dans `src/data/navigation.js` (menu, offcanvas, footer, hub) — "c'est notre caution scientifique", elle doit être la plus visible du cocon plutôt que la dernière.

---

## 16. Chantier "site plus pro" (2026-07-03) — faux avis, performance, images sociales

Le propriétaire a demandé, en tant que challenge, comment rendre le site plus attractif/professionnel. Punch list proposée (5 points), traitée dans l'ordre de priorité :

1. **Faux témoignages retirés** — voir commit `698fbc4`. Remplacés par une invitation honnête à partager de vrais avis (homepage + `/avis-radio-odyssey-bien-etre.html`).
2. **Audit de performance réel (Lighthouse)** — API PageSpeed Insights indisponible (quota), Lighthouse lancé en local via Chrome headless contre le site en production. Résultat initial : 30/100 mobile, dû à 3 feuilles de style bloquantes chargées depuis des CDN externes (Bootstrap, Google Fonts, Bootstrap Icons — cette dernière avec `font-display: block`, jusqu'à 3s perdues). Corrigé en auto-hébergeant polices/Bootstrap/icônes (`7a412e3`), testé sur branche séparée avant fusion. **Résultat mesuré en production : 30 → 52/100**, LCP 8,4s → 5,1s. Un facteur plus lourd (travail de rendu/mise en page) reste non traité — chantier distinct, pas couvert ici.
3. **Images de partage social (OG)** — voir commit `6b83006`. 8 visuels 1200×630 générés via un template HTML rendu par Chrome headless (pas de dépendance à un outil de design externe), pour la homepage et les 7 hubs de cocon. Le reste des pages garde un visuel par défaut cohérent (`og/home.jpg`) plutôt que le logo carré brut utilisé partout avant.
4. **Présence multi-plateforme mise en avant** — voir commit `d5f4710`. Section "Écoutez où vous voulez" reformulée en signal de confiance ("radio indépendante référencée sur les plus grandes plateformes... pas seulement sur son propre site").
5. **Audit du maillage interne** — voir commit `d5f4710`. Script maison (comptage des liens entrants sur les 156 pages du build). A révélé que les 100 fiches artistes recommandaient des "artistes similaires" au hasard (décalage séquentiel dans `ARTISTS`, pas par genre — ex. Daft Punk → U2/Queen). Corrigé par un matching sur le genre réel (tokens extraits de `artist.genre`), départagé par rotation d'index (pas par `playCount`, qui concentrait les liens sur 2-3 grosses fiches par genre — 55 fiches se retrouvaient sans aucun lien entrant d'une autre fiche artiste). Après correctif : seulement 10 fiches sans lien entrant d'une autre fiche (contre 55 avec le premier essai), le reste réparti entre 1 et 7.

---

## 17. Lot 004 — Retour sur "musique et ménage" (2026-07-04)

L'angle "musique pour faire le ménage" avait été écarté par le propriétaire lors du Lot 001 (§13), jugé peu qualitatif pour l'image de la radio. Revalidé et créé suite à deux éléments nouveaux apportés par le propriétaire :
- **L'avis de la partenaire scientifique** : consultée directement, Elisabeth Bélot-Grimaud confirme que la musique positive peut rendre une tâche perçue comme corvée plus agréable — cité en toutes lettres sur la page, avec lien vers sa fiche.
- **Une intention de recherche réelle côté professionnels** : agents d'entretien et aides à domicile cherchent activement ce type de contenu, pas seulement le grand public du week-end.

Page créée : `/musique-pour-faire-le-menage.html`, ajoutée au cocon Musique & Énergie (13e page), à `src/data/navigation.js`, au sitemap et au registre (§4).

---

## 155. Article d'annonce de Radio Odyssey Relax relu (2026-11-25)

Relu par Frédéric : « séquence de respiration guidée » (au lieu de « séquence guidée »), rythmes 4/6 et 4/8 cités, description Google « à chaque heure ronde, de 7 h à 23 h » (bornes ajoutées). « Née en 1994 » confirmé. Toujours invisible jusqu'à `RELAX_LANCEE = true`.

*Dernière mise à jour : 2026-12-10, Radio Global Tune dans « Écouter sur » (§175) ; précédemment 2026-11-25, article d'annonce de Relax relu (§155) ; précédemment 2026-07-04, retour sur "musique et ménage" avec validation partenaire (§17).*

---

## 18. Lot 005 — Extension du cocon International (2026-07-04)

Le propriétaire a demandé d'étoffer le cocon International (EN), jusque-là limité à 4 pages assez génériques, en s'inspirant du cœur du site français (bien-être, cohérence cardiaque, musique) — **explicitement sans faire de simples traductions**. Rappel du canal réel de diffusion à l'international : TuneIn.

Quatre pages créées, chacune avec un angle de recherche anglophone distinct, pas la traduction d'une page française :

| # | URL | Angle | Pourquoi ce n'est pas une traduction |
|---|---|---|---|
| 1 | `heart-coherence-breathing-radio.html` | "Heart coherence breathing" — le concept anglophone existe déjà (HeartMath Institute aux États-Unis), avec sa propre terminologie et son propre volume de recherche, distinct de la "cohérence cardiaque" française | Rédigé sur cette terminologie propre, avec mention de la voix humaine (Elisabeth Bélot-Grimaud) — pas un calque du texte français |
| 2 | `80s-throwback-radio-online.html` | "80s radio online" — recherche massive dans les pays anglophones (nostalgie US/UK), angle absent du cocon EN jusqu'ici alors que c'est l'identité de marque du site | Contenu neuf sur le remix vs. original, pas de page française "années 80" traduite |
| 3 | `music-for-a-better-mood.html` | Angle mood/positive psychology, drainant sur "La Positive Radio" et la caution scientifique de la partenaire | Ton et structure réécrits pour un public anglophone, pas une traduction de `musique-odyssey-pour-aller-mieux.html` |
| 4 | `listen-on-tunein.html` | Guide pratique dédié à TuneIn, le vrai canal d'écoute international confirmé par le propriétaire | Pas d'équivalent français direct (les pages françaises "conseils d'écoute" couvrent mobile/voiture/enceinte, pas TuneIn spécifiquement) |

Ajoutées à `src/data/navigation.js` (cocon International, 4 → 8 pages), au sitemap, et au registre (§4).

---

*Dernière mise à jour : 2026-07-04, extension du cocon International avec 4 pages non-traduites (§18).*

---

## 19. Vidéo YouTube de la partenaire (2026-07-04)

Elisabeth Bélot-Grimaud a publié sur sa chaîne YouTube une séance de cohérence cardiaque en musique — le même exercice que celui diffusé sur l'antenne. Vérifié via l'API oEmbed YouTube avant intégration (titre exact, chaîne, thumbnail).

- **Intégration principale** : `elisabeth-belot-grimaud-radio-odyssey.html`, iframe `loading="lazy"` (pour ne pas régresser les gains de performance du §16) + schema.org `VideoObject`.
- **Pas de deuxième intégration redondante** : `radio-coherence-cardiaque.html` renvoie vers l'ancre `#video` de la page partenaire plutôt que de dupliquer l'iframe.

---

## 20. Benchmark externe du 2026-07-17 (Grok) — vérifié et trié

Même démarche qu'au §9 : le propriétaire a fait auditer le site par une autre IA (Grok) avant de poursuivre. Le rapport décrivait un site sous Mobirise, sans schema.org, sans canonical, sans GA4, avec un sitemap de ~1000 URLs et des témoignages non sourcés — **entièrement obsolète, ignoré** : tout ça a déjà été traité aux §9-19 (le site est sur Astro depuis début juillet, schema `Organization`/`WebSite`/`RadioStation`/`BreadcrumbList`/`FAQPage`/`Article` en place, canonical + hreflang partout, GA4 actif depuis le §12, sitemap réel à 164 URLs, `llms.txt` déjà créé au §12bis/AEO, faux témoignages déjà retirés au §16).

**Ce qui restait réel et traité le 2026-07-17 :**
- **Images converties en WebP** avec fallback `<picture>` (navigateurs anciens non affectés) : `logo.png` (297 Ko → 19 Ko, 6 usages : barre sticky, offcanvas mobile, footer, accueil ×3) et `partenaire-sante-mentale-positive.png` (390 Ko → 14 Ko — était servie en 1920×2280 px pour un affichage à 200 px de large, recadrée à la bonne taille en plus du changement de format). Fichiers touchés : `Header.astro`, `Footer.astro`, `index.astro`. Images de partage social (`og/*.jpg`) et favicon/apple-touch-icon volontairement laissés en JPG/PNG — compatibilité des crawlers sociaux (WhatsApp, LinkedIn, iMessage) et d'iOS pour les icônes pas garantie en WebP.
- `hero-visual.jpg` (181 Ko) repéré comme fichier orphelin dans `public/assets/images/` — non référencé nulle part dans le code, à supprimer si le propriétaire confirme.

**Étudié et volontairement pas appliqué :** `loading="lazy"` sur l'iframe RadioKing (suggéré aux §9 et par l'audit Grok). Vérification faite : il n'y a qu'une seule iframe RadioKing sur le site, celle de la barre sticky en haut de chaque page — toujours visible immédiatement au chargement. Le lazy-loading ne sert qu'à différer des éléments hors écran ; sur un élément déjà visible, ça n'apporte aucun gain et risque de retarder le lecteur qui doit prouver l'antenne en direct instantanément. Point fermé, pas un report.

**Hors périmètre code, à faire par le propriétaire :**
- **Google Business Profile** déjà créé et vérifié (267 vues) — deux améliorations repérées sur la capture fournie : le repère sur la carte pointe en pleine mer près du Venezuela (aucune adresse précise renseignée, ce qui est le bon choix vu la confidentialité de l'adresse — mais mieux vaut configurer la fiche en "zone de service" pour ne pas avoir de repère du tout, plutôt qu'un pin qui semble aléatoire) ; catégorie actuelle "Producteur de musique", à vérifier s'il existe une catégorie "Station de radio" plus pertinente.
- **Backlinks / annuaires radio** — reconnu comme le vrai chantier manquant, entièrement à la main du propriétaire (les annuaires n'attendent pas une petite structure associative).

**Vérification directe dans Google Search Console (accès du propriétaire, compte `dactarus@gmail.com`, déjà connecté dans Chrome — pas besoin de partage d'onglet) :**
- Les "22 pages non indexées" signalées par l'outil ne sont pas un vrai problème : 3 sont les variantes `http://`/`https://`/sans-`www.` du domaine qui redirigent normalement vers le canonique, 1 est une page avec balise canonique correcte vers ailleurs (normal), et **18 sont des fantômes de l'ancien sitemap cassé d'avant la migration** — des URLs du type `radio-odyssey.com/sitemap.xml/radio-coherence-cardiaque.html` (le mot "sitemap.xml" collé dans le chemin, domaine sans `www.`), jamais réellement explorées par Google ("sans objet"), correspondant aux 14 anciennes pages HTML plates. Elles s'effaceront d'elles-mêmes avec le temps, rien à corriger côté site actuel.
- **Le vrai signal** : 16 clics pour 185 impressions sur 3 mois, position moyenne 11,3, et sur les 7 requêtes qui génèrent ces impressions, la quasi-totalité est de la recherche de marque ("radio odyssey", "odyssey radio") — presque rien sur "cohérence cardiaque", "bien-être" ou "années 80", les thématiques du contenu construit aux §5-18. Le graphique d'indexation montre que la montée en charge n'a vraiment démarré que mi-juin 2026 — Google n'a donc que quelques semaines de recul sur ce contenu, ce n'est pas alarmant. Ça confirme le point le plus juste de l'audit Grok : la partie technique est saine, il manque du temps + de l'autorité externe (backlinks) pour que les pages thématiques sortent sur autre chose que le nom de la radio.

---

## 21. Core Web Vitals — audit réel et premiers correctifs (2026-07-17)

Suite au §20, chantier annoncé comme prioritaire : mesure réelle via Lighthouse (PageSpeed Insights, mobile, 4G lente) sur la homepage en production plutôt que des suppositions.

**Résultat mesuré avant correctifs :** Performances 68/100, Accessibilité 94/100, Bonnes pratiques 100/100, SEO 100/100. LCP 5,7 s (le vrai problème, cible < 2,5 s), FCP 3,6 s, Speed Index 5,3 s, CLS 0, TBT 40 ms.

**Cause racine identifiée dans le code** (`Layout.astro`) : 5 feuilles de style chargées de façon bloquante dans le `<head>` avant le premier rendu (`fonts.css`, `bootstrap.min.css`, `bootstrap-icons.min.css`, `style.css`, CSS généré par Astro) — correspond aux "830 ms de requêtes bloquantes" relevés par Lighthouse. Le poste le plus disproportionné, quantifié précisément : **`bootstrap-icons.min.css` (86 Ko) + sa police woff2 (130 Ko) = 216 Ko chargés pour 27 icônes réellement utilisées sur tout le site**, sur les 1800+ que contient la bibliothèque.

**Corrigé dans ce lot (faible risque, déjà publié) :**
- **`vercel.json` créé** — cache longue durée (`Cache-Control: public, max-age=31536000, immutable`) sur `/assets/*` (CSS/JS vendor, polices, images), qui n'avait aucun en-tête explicite jusqu'ici. Répond au signal Lighthouse "durées de mise en cache" (142 Ko estimés sur navigation répétée).
- **`width`/`height` explicites** ajoutés aux 4 usages `<img>` du logo et de l'image partenaire (déjà passés en WebP au §20) — prévention du décalage visuel (CLS), qui était déjà à 0 mais sans garantie pour l'avenir.
- **Ordre des titres corrigé** sur l'accueil : deux `<h4>` qui suivaient directement un `<h2>` (sans `<h3>` intermédiaire) passés en `<h3>` — "Toutes nos thématiques" (grille de catégories) et "Ils soutiennent Radio Odyssey" (bloc partenaire). Vérifié qu'aucune règle CSS ne différencie `h3`/`h4` (une seule règle commune `h1,h2,h3,h4,h5,h6`), donc aucun changement visuel.

**Non corrigé, à faire dans un lot séparé (diff plus large, plus risqué) :**
- **Remplacement des 27 icônes Bootstrap Icons par du SVG inline**, pour supprimer entièrement les 216 Ko de CSS/police — le plus gros levier restant, mais touche potentiellement des dizaines de fichiers `.astro`, donc à traiter et vérifier comme son propre commit.
- **Contraste de couleur** (seul point manquant des 94/100 en accessibilité) — non identifié avec certitude : le rapport Lighthouse en ligne est resté bloqué en re-chargement lors de la tentative d'obtenir le sélecteur exact. Une vérification par script maison (couleurs de texte vs. fond uni) n'a trouvé aucune violation réelle, ce qui pointe vers un élément à fond dégradé (non testable simplement en JS) — a priori un texte blanc semi-transparent quelque part sur le dégradé du hero. À revérifier avec les DevTools Chrome (onglet Accessibilité) plutôt qu'en devinant un correctif.
- Signal Lighthouse "477 Ko d'images à améliorer" — probablement la pochette d'album chargée *dans* l'iframe RadioKing (contenu tiers, hors de notre contrôle), à confirmer si le score ne bouge pas après ce lot.

**Re-mesure après déploiement du lot ci-dessus :** Performances 68 → 74-79/100 (deux mesures, l'écart est normal). Mais un CLS de 0,107 est apparu, identique sur deux mesures indépendantes — donc pas du bruit de mesure. Vérifié que ce n'est pas causé par ce lot (les attributs `width`/`height` respectent le ratio réel des images, les en-têtes de cache n'ont aucun effet sur un premier chargement à froid) : c'est un problème préexistant révélé par la mesure, dû à `font-display: swap` sur Nunito/Inter (`fonts.css`) — le texte s'affiche d'abord avec la police système de secours puis "saute" légèrement au chargement de la vraie police, un phénomène classique même avec `preload` en place.

**Corrigé :** passage de `font-display: swap` à `font-display: optional` sur les deux polices. Avec le `preload` déjà en place et le cache longue durée tout juste ajouté sur `/assets/*`, la police a largement le temps de charger avant le rendu dès la 2e page vue par un même visiteur ; en `optional`, le navigateur n'échange plus la police après le premier rendu s'il ne l'a pas reçue à temps, ce qui supprime le saut visuel au prix (rare) de garder la police de secours pour cette page vue si la connexion est vraiment très lente. Re-mesuré après déploiement : CLS revenu exactement à 0, "Navigation agentique" repassé à 3/3.

**Remplacement des icônes Bootstrap par du SVG inline (même session).** Le vrai périmètre était plus large que prévu : 27 icônes utilisées directement en dur dans les `.astro`, mais 49 de plus référencées dynamiquement via le champ `bi:` de `navigation.js` (menu, sidebar, planning horaire) — 70 icônes uniques au total, sur les 62 fichiers du site.

- Extraites du paquet officiel `bootstrap-icons` (installé temporairement en local avec `--no-save`, juste pour copier le SVG exact de chaque icône, puis désinstallé — jamais une dépendance du projet) vers `src/data/icons.js`, un objet `{ nom: { viewBox, svg } }` généré par script pour éviter toute erreur de recopie manuelle.
- Nouveau composant `src/components/Icon.astro` : rend le SVG inline correspondant, avec une classe `.ico` par défaut (`width/height: 1em`, `vertical-align: -0.125em`) qui reproduit exactement le comportement de l'ancienne police d'icônes (taille = taille de police du contexte parent) — donc aucun changement visuel, et les surcharges de taille déjà en place (`.pg-icon svg`, `.footer-social a`, styles inline) continuent de s'appliquer normalement.
- 143 remplacements statiques faits par script (`<i class="bi bi-X extra" style="...">` → `<Icon name="X" class="extra" style="..." />`, import ajouté automatiquement) + 8 remplacements dynamiques faits à la main dans les 5 composants qui pilotent une icône depuis une donnée (`Header`, `MegaNav`, `CategoryHub`, `Sidebar`, `DayScheduleNav`).
- `bootstrap-icons.min.css` (86 Ko) et sa police woff2/woff (130 Ko) supprimés de `public/assets/vendor/`, plus leur `<link>` dans `Layout.astro` — élimine deux requêtes bloquantes du `<head>` sur les 164 pages. À la place, chaque page n'embarque que le SVG des icônes qu'elle utilise réellement (quelques centaines d'octets à ~2 Ko sur la plupart des pages ; l'accueil, qui pré-rend tout le méga-menu même fermé, monte à 91 Ko non compressés — mais ça reste du texte HTML déjà en cours de transfert, pas une requête bloquante séparée).
- Vérifié : build sans erreur (164 pages), aucune icône introuvable, tailles correctes en conditions réelles (méga-menu ouvert au clic, menu mobile offcanvas, breadcrumb, footer) — les lectures à 0×0 rencontrées pendant les tests venaient uniquement de menus fermés/non affichés, pas d'un bug.
- `public/console.html` (l'ancien outil d'édition, obsolète et non indexé) référence encore Bootstrap Icons via un CDN externe — non touché, hors périmètre du site public.

**Bug corrigé le jour même : cache trop agressif sur les fichiers CSS/JS.** Repéré grâce à un rapport PageSpeed obtenu directement par le propriétaire (le nôtre restait bloqué par un quota d'API) : le CLS était remonté à 0,107, exactement sur l'icône "Cohérence cardiaque..." du hero, mesurée à 204 px de haut au lieu de 13 px. Cause identifiée en inspectant les feuilles de style réellement chargées par le navigateur : la règle `svg.ico { width:1em; ... }` du §21 (premier lot) était absente de la version de `style.css` servie — le `vercel.json` du même lot avait mis `style.css` en cache **immutable pendant un an**, alors que ce fichier est justement modifié en place à chaque session (pas de renommage comme pour les images). Tout navigateur ayant chargé la page entre les deux déploiements gardait donc l'ancienne version indéfiniment, sans jamais revoir la mise à jour.

**Corrigé :** le cache longue durée immuable est désormais réservé à `/assets/images`, `/assets/fonts` et `/assets/vendor` (fichiers versionnés par renommage ou bibliothèques figées, jamais modifiés en place). `/assets/css` et `/assets/js` passent à 1h de cache avec revalidation obligatoire (`must-revalidate`) — toujours un vrai gain sur la navigation entre les ~160 pages d'une même visite, mais sans risque de servir une version obsolète pendant un an à chaque futur changement de style.css ou main.js.

**Leçon pour la suite :** ne jamais appliquer de cache `immutable` longue durée à un fichier modifié en place (CSS/JS de ce projet) sans mécanisme de renommage/hash — uniquement aux fichiers dont le nom change quand le contenu change.

**Dernier point d'accessibilité corrigé : contraste du footer.** Le propriétaire a fourni un deuxième rapport PageSpeed (vue Bureau, même audit) montrant 95/100 en accessibilité. Élément exact retrouvé en lisant le JSON Lighthouse embarqué dans la page (`window.__LIGHTHOUSE_DESKTOP_JSON__`, audit `color-contrast`) plutôt qu'en devinant : `.footer-bottom` (la ligne de copyright et ses 3 liens — mentions légales, confidentialité, cookies) en `rgba(255,255,255,.32)` sur fond `#0b1c2d`, soit un ratio réel de 2,88:1 — sous le seuil WCAG AA de 4,5:1. Calcul fait pour choisir la valeur : passage à `rgba(255,255,255,.5)` → 5,15:1, marge confortable sans rendre ce texte de bas de page trop visible par rapport à l'intention de design (texte discret).

Avec ce correctif, tous les points identifiés dans l'audit Grok du §20 et l'audit Lighthouse du §21 sont traités : Performances 79/100 (mobile) et 98/100 (bureau), Accessibilité en passe d'être parfaite, Bonnes pratiques 96/100, SEO 100/100.

**Rebondissement le même jour : le correctif de cache n'a pas suffi.** Le propriétaire a signalé, capture d'écran à l'appui (mobile ET bureau), le logo et l'image partenaire visiblement étirés/déformés, et des icônes toujours géantes sur l'ensemble des pages — *après* avoir vidé le cache de son téléphone et de son ordinateur. Ça a écarté la première explication (cache navigateur) : ça voulait dire que le CDN de Vercel lui-même avait mis en cache l'ancienne version de `style.css` à un moment où l'en-tête disait encore "immutable" — vider son propre cache ne peut rien faire contre une copie périmée détenue *par le CDN*, entre le site et l'internaute.

**Corrigé :** ajout d'un paramètre `?v=...` sur `style.css` et `fonts.css` dans `Layout.astro`, à incrémenter à chaque modification future de ces deux fichiers. Une nouvelle URL force une vraie relecture depuis l'origine, aussi bien pour le navigateur que pour le CDN — plus fiable que d'attendre l'expiration d'un cache qui a été empoisonné avec la mauvaise consigne.

**Deuxième bug trouvé au passage, réel et indépendant du cache :** le logo et l'image partenaire étaient bien déformés en vrai, sur toutes les pages en mobile — pas un problème d'affichage lié au cache. Cause : les attributs `width="512" height="512"` ajoutés au §21 (pour éviter le CLS) donnent au navigateur un ratio de référence, mais seulement si le CSS ne fixe qu'*une* dimension et laisse l'autre sur `auto`. Or `.hero-logo-img` et le style inline de l'image partenaire ne fixaient que `width` (`min(300px,86%)` et `max-width:200px`), sans jamais écrire `height:auto` — le navigateur gardait alors la hauteur brute de l'attribut HTML (512 px, 480 px) au lieu de la recalculer, écrasant le ratio. Corrigé en ajoutant `height:auto` aux deux endroits. Vérifié : ratio 1:1 et 0,842 (le vrai ratio du fichier) retrouvés.

**Leçon supplémentaire :** un attribut `width`/`height` HTML ne suffit à préserver le ratio que si le CSS laisse l'autre dimension sur `auto` — si le CSS fixe une seule dimension explicitement (comme ici `width: min(...)`), il faut écrire `height: auto` à la main, sans compter sur le calcul automatique du navigateur.

**Dernier point du plan initial du §20 : `hero-visual.jpg` supprimé** (confirmé par le propriétaire) — fichier orphelin de 181 Ko jamais référencé dans le code, repéré lors du benchmark Grok. Avec ça, tout ce qui restait dans le plan initial et qui dépendait du code est traité ; ne restent que les deux points côté propriétaire (Google Business Profile, backlinks).

---

## 22. Investigation des 18 URLs fantômes "sitemap.xml/..." (2026-07-20)

Le propriétaire a demandé une investigation précise (pas de correctif à l'aveugle) sur les 18 URLs malformées repérées dans Search Console au §20, du type `radio-odyssey.com/sitemap.xml/european-chill-radio.html`.

**Cause racine confirmée :** un ancien `sitemap.xml` (avant la migration Astro) contenait des chemins **relatifs** au lieu d'absolus. Un lecteur de sitemap résout une URL relative par rapport à l'emplacement du fichier sitemap.xml lui-même — ce qui donne exactement ce motif fautif. Google a mémorisé ces références un jour sans jamais réussir à les explorer (confirmé au §20 : statut "sans objet" sur les 18).

**Vérifié dans le code actuel** — le bug est déjà corrigé, aucune régression possible par ce mécanisme précis :
- Pas de dépendance `@astrojs/sitemap` ; `public/sitemap.xml` est géré à la main par `admin-console/lib/sitemap.mjs` (`addSitemapUrl`), qui construit systématiquement une URL absolue (`https://www.radio-odyssey.com/${slug}`).
- Les 164 entrées actuelles du sitemap sont 100% absolues (vérifié par script), zéro occurrence du motif `sitemap.xml/`.
- 13 des 18 slugs correspondent à de vraies pages actuelles, présentes une seule fois, sans doublon.
- Les 5 autres (`index`, `listen-to-radio-odyssey-on-alexa`, `page1`, `plan-du-site`, `radio-remix-annees-80`) n'ont jamais existé dans ce dépôt (vérifié via `git log --all --diff-filter=A`, aucune trace) — reliquats de l'ancien site pré-migration.

**Corrigé :** ajout d'un bloc `redirects` dans `vercel.json` — 5 redirections précises (`index`/`page1`/`plan-du-site` → accueil ; `radio-remix-annees-80` → `radio-annees-80-en-ligne.html`, équivalent thématique ; `listen-to-radio-odyssey-on-alexa` → `ecouter-radio-odyssey-enceinte-connectee.html`, qui couvre Alexa explicitement) **+ une redirection générique** `/sitemap.xml/:slug.html → /:slug.html` qui couvre automatiquement les 13 pages réelles et sert de filet de sécurité si ce motif malformé réapparaissait un jour pour une page non listée ici. Aucun fichier supprimé.

---

## 23. Chantier "radio bien-être" — données structurées et maillage interne (2026-07-27)

Contexte donné par le propriétaire : le site se classe bien sur "radio cohérence cardiaque" mais mal sur "radio bien-être", malgré un soin éditorial comparable sur les deux pages. Diagnostic déjà établi par le propriétaire (hors périmètre de ce chantier) : un ancien site Mobirise, non lié à ce dépôt, cannibalise le terme "radio bien-être" — **à corriger par le propriétaire directement dans l'interface Mobirise** (noindex ou canonical vers le site actuel), pas quelque chose que ce dépôt peut résoudre. Mission confiée sur ce dépôt : traiter tout ce qui est du côté du code, sans conclure que ça réglera le problème de classement à lui seul.

**Vérifié avant d'écrire quoi que ce soit (Google Search Central, syntaxe à jour au 2026-07-27) :** les résultats enrichis **HowTo** ont été retirés de la recherche Google en septembre 2023, et les résultats enrichis **FAQPage** ont été totalement retirés en juin 2026 (ils étaient déjà restreints depuis septembre 2023 aux sites gouvernementaux/santé reconnus). Les deux types restent valides pour schema.org et "sans impact négatif" selon Google — mais n'apportent plus aucun gain de visibilité *dans Google* aujourd'hui. Implémentés malgré tout pour la cohérence avec le reste du site (qui utilise déjà `FAQPage` sur 8 pages du cluster) et pour les autres moteurs/IA qui peuvent encore s'en servir.

**Audit du JSON-LD existant (avant toute modification) :**
- `Organization` + `WebSite` + `RadioStation` + `BreadcrumbList` + `Article` : déjà présents et corrects dans `Layout.astro`, appliqués aux 164 pages — rien à dupliquer.
- `FAQPage` : déjà présent sur 8 des 13 pages du cluster Bien-être & Santé via le composant partagé `FAQBlock.astro` (génère à la fois l'accordéon visible et le balisage). 4 pages n'ont simplement aucun bloc question/réponse dans leur contenu (rien à baliser, normal). 1 page (`musique-pour-respiration-guidee.html`) avait un FAQ en HTML brut, non balisé.
- `HowTo` : absent partout, alors que `radio-bien-etre-en-ligne.html` et `radio-coherence-cardiaque.html` contiennent chacune un bloc "Comment pratiquer" en 4 étapes numérotées.

**Ajouté :**
- `HowTo` sur les 2 pages ci-dessus (`howToSchema` + `<script type="application/ld+json">` dans `<Fragment slot="head">`), reprenant exactement les 4 étapes déjà publiées dans chaque page — nom, description et `HowToStep` par étape.
- `FAQPage` sur `musique-pour-respiration-guidee.html` : les 4 questions/réponses existantes migrées vers `<FAQBlock items={faq} idPrefix="mprg" />`, pour obtenir à la fois le même rendu visuel que les 8 autres pages et le balisage automatique.
- Validité JSON-LD des 3 pages modifiées vérifiée après build (`JSON.parse` sur chaque script généré) — aucune erreur de syntaxe.

**Maillage interne renforcé sur les 13 pages du cluster Bien-être & Santé :** 2 à 3 liens contextuels ajoutés dans le corps de texte de chaque page (`avis-radio-odyssey-bien-etre`, `bienfaits-coherence-cardiaque`, `coherence-cardiaque-au-bureau`, `comment-pratiquer-la-coherence-cardiaque`, `difference-musicotherapie-radio-bien-etre`, `elisabeth-belot-grimaud-radio-odyssey`, `musique-pour-respiration-guidee`, `musique-sans-parole-pour-se-concentrer`, `radio-anti-stress-gratuite`, `radio-bien-etre-en-ligne`, `radio-coherence-cardiaque`, `radio-detente-moderne`, `radio-sans-publicite`), avec des ancres variées contenant naturellement "radio bien-être" ("radio bien-être en ligne", "cette radio bien-être", "radio bien-être" tout court) qui pointent vers `/radio-bien-etre-en-ligne.html` — objectif : en faire le pivot d'ancrage clair de l'expression pour Google, `radio-bien-etre-en-ligne.html` elle-même ne pouvant pas se lier à elle-même et recevant donc des liens entrants plutôt qu'en émettant vers sa propre URL.

**Sitemap et robots.txt :** `<lastmod>` des 13 URLs du cluster mis à jour à la date de ce lot dans `public/sitemap.xml` (164 URLs au total, confirmé égal au nombre de pages construites par Astro). `robots.txt` vérifié : seule `/console.html` est bloquée, aucune exclusion accidentelle du cluster, la ligne `Sitemap:` reste correcte. Le sitemap n'est pas généré par un plugin Astro — il est géré à la main par `admin-console/lib/sitemap.mjs` (déjà vérifié au §22).

**Attributs alt :** rien à corriger sur `radio-bien-etre-en-ligne.html` — la page ne contient aucune balise `<img>` propre (uniquement des SVG décoratifs inline et le logo du `Layout`, déjà correctement balisé ailleurs).

**Comparaison Lighthouse (PageSpeed Insights, mobile, 4G lente, production) :** deux mesures indépendantes sur chaque page pour distinguer un vrai écart du bruit de mesure habituel d'un rapport lab unique.
- `radio-coherence-cardiaque.html` : Performances 94/100, Accessibilité 95/100, **Bonnes pratiques 77/100**, SEO 100/100. LCP 2,9 s.
- `radio-bien-etre-en-ligne.html` : première mesure Performances 84/100 (LCP 3,9 s), deuxième mesure quelques minutes plus tard **95/100 (LCP 2,9 s)** — l'écart de la première mesure était du bruit de réseau lab, pas un problème réel du code (même CSS/JS bloquant partagé par les deux pages via `Layout.astro`, même absence de décalage de mise en page CLS=0 sur toutes les mesures).
- **Aucun écart significatif et reproductible trouvé** entre les deux pages une fois le bruit écarté — rien à corriger côté Core Web Vitals pour cette page précise.
- Le seul écart réel et constant est inversé par rapport à l'hypothèse de départ : `radio-coherence-cardiaque.html` est à 77/100 en "Bonnes pratiques" (cookies tiers) à cause de la vidéo YouTube intégrée (`PartnerVideo.astro`), absente de `radio-bien-etre-en-ligne.html` qui reste donc à 100/100 sur ce point — pas une correction à faire, juste une différence de contenu entre les deux pages.

**Ce que ce chantier ne prouve pas :** aucune de ces actions ne garantit un meilleur classement sur "radio bien-être" — seule une nouvelle vérification de position dans Search Console, plusieurs semaines après la mise en ligne, pourra le confirmer. Le facteur le plus probable identifié par le propriétaire (l'ancien site Mobirise) reste entièrement hors du périmètre de ce dépôt et à traiter séparément.

---

## 24. 5 pages de genre musical, croisées avec les fiches artistes (2026-07-27)

Le propriétaire a fait remarquer que l'objectif "~100 pages" du projet initial ne comptait pas les 100 fiches artistes (`artiste-[slug].astro`) ni les 4 fiches découvertes — le site a donc en réalité 62 pages de contenu thématique, pas 164. Proposition retenue : exploiter les fiches artistes existantes pour créer des pages de genre musical, avec un vrai croisement de données plutôt que du texte générique.

**Approche :** plutôt que de recopier des listes d'artistes à la main (risque de dérive avec le temps, déjà constaté sur les listes figées de `styles-musicaux-radio-odyssey.astro`, qui citent des artistes absents du catalogue réel comme Duran Duran ou Kygo), les 5 nouvelles pages filtrent dynamiquement le champ `genre` réel des 100 fiches artistes (`src/data/genres.js`, source unique) :
- **Radio Pop en Ligne** — 22 artistes (genre exact `Pop`)
- **Radio Pop Française** — 14 artistes (`Pop française`, `Variété française`, `Pop / R&B français`)
- **Radio Dance & Électro** — 17 artistes (`Dance / Électro`, `Électro`, `Dance / House`, `Deep house`...)
- **Radio Pop/Rock** — 14 artistes (`Pop / Rock`, `Rock / Pop`, `Rock`...)
- **Radio Pop/R&B** — 14 artistes (`Pop / R&B`, `R&B / Pop`, `Pop urbaine`...)

81 des 100 artistes sont couverts. Les 19 restants (reggae, deep house à un seul représentant, soul/jazz isolé...) n'ont pas de famille dédiée — volontairement laissés hors de ces pages plutôt que forcés dans un regroupement incohérent ; ils restent visibles sur la page hub `styles-musicaux-radio-odyssey.html` et sur leur propre fiche.

**Maillage croisé dans les deux sens** (l'objectif explicite du propriétaire) :
- Chaque page de genre liste ses artistes réels avec un lien direct vers `/artiste-{slug}.html`.
- Chaque fiche artiste concernée (81/100, vérifié) reçoit en retour un lien vers sa page de genre, dans le corps de texte et dans les "Pages associées" (`familyForArtist()` dans `genres.js`).
- La page hub `styles-musicaux-radio-odyssey.html` a été enrichie : liens ajoutés vers les nouvelles pages depuis ses blocs "Dance & Électro" et "Pop Française" existants, plus un nouveau bloc listant les 5 pages.

**Structure de chaque page :** identique aux pages du cluster Bien-être & Santé (PageHero, grille d'artistes en `tag-pill` cliquables triés par fréquence de passage réelle, `ContentIllustration`, `FAQBlock` avec 3 questions distinctes par page, `RelatedPages` vers les autres pages de genre et les pages hub). JSON-LD : `FAQPage` auto-généré par `FAQBlock` (même caveat qu'au §23 sur la dépréciation Google), en plus des blocs `Organization`/`WebSite`/`RadioStation`/`BreadcrumbList` déjà présents sur toutes les pages via `Layout.astro`.

**Vérifié après build (169 pages, aucune erreur) :**
- JSON-LD valide sur les 5 pages (5 blocs chacune, `json.loads` sans erreur).
- Aucun lien cassé vers une fiche artiste inexistante.
- 81/100 fiches artistes pointent bien vers leur page de genre (vérifié par script sur le HTML généré, pas juste sur le code source).
- Rendu vérifié dans le navigateur : contenu, grille d'artistes cliquable, FAQ, aller-retour Madonna ↔ Radio Pop en Ligne fonctionnel des deux côtés.
- Les 5 pages apparaissent automatiquement dans le menu, le hub "Artistes & Styles" et le compteur de pages de l'accueil (tout est piloté par `navigation.js`, rien à modifier ailleurs).

**Ajouté au sitemap :** 5 nouvelles URLs (`priority: 0.8`, `lastmod: 2026-07-27`), plus rafraîchissement du `lastmod` de la page hub `styles-musicaux-radio-odyssey.html`.

**Non traité, signalé mais hors périmètre de ce lot :** les listes d'artistes codées en dur dans `styles-musicaux-radio-odyssey.astro` (buckets "Synthpop & Années 80", "Ballades & Voix Puissantes", "Funk & Disco") citent plusieurs artistes absents des 100 fiches réelles (Duran Duran, Eurythmics, Kygo, Whitney Houston, Chic...) — une dérive antérieure à ce lot, non corrigée ici pour ne pas mélanger deux chantiers différents dans le même commit.

---

## 25. 3 pages au cluster Bien-être : sommeil, sport, enfants/ados (2026-07-27)

Deuxième proposition retenue après les pages de genre (§24) : trois angles de la cohérence cardiaque encore absents du cluster Bien-être & Santé (13 pages) — le sommeil, le sport, et une version enfants/ados. Slugs choisis pour prolonger la même sous-famille que `coherence-cardiaque-au-bureau.html` (contexte d'application de la même méthode plutôt que nouveau sujet).

**Point de vigilance factuel vérifié avant d'écrire** : `musique-pour-la-nuit.astro` précise explicitement qu'aucune séquence de cohérence cardiaque n'est diffusée à l'antenne entre 21h et 6h (dernière séquence à 19h, détaillée sur `comment-pratiquer-la-coherence-cardiaque.html`). La nouvelle page sommeil devait donc rester honnête sur ce point plutôt que de laisser croire à une diffusion nocturne inexistante.

- **`coherence-cardiaque-pour-dormir.html`** — dit clairement qu'aucune séquence n'est diffusée la nuit, et propose le composant `CoherenceExercise` (outil interactif déjà utilisé sur `comment-pratiquer-la-coherence-cardiaque.html`) pour pratiquer au moment précis du coucher, sans dépendre d'un horaire de diffusion. Pas de JSON-LD `HowTo` ajouté ici (les mêmes 5 étapes existent déjà en `HowTo` sur la page guide — éviter la donnée structurée dupliquée).
- **`coherence-cardiaque-et-sport.html`** — deux moments distincts : avant l'effort pour canaliser le stress de compétition, après pour accompagner la récupération du rythme cardiaque. Différencié de `musique-pour-faire-du-sport.html` (énergie pendant l'effort) plutôt que redondant avec elle.
- **`coherence-cardiaque-enfants-ados.html`** — même positionnement honnête que `musique-pour-les-enfants.html` : Radio Odyssey n'a pas de programmation jeunesse dédiée, mais la technique elle-même (même outil interactif, présenté de façon plus ludique) est praticable en famille. FAQ avec un repère d'âge (7-8 ans) et un rappel explicite qu'un accompagnement professionnel reste la démarche à privilégier en cas de trouble installé, pas juste une réponse ponctuelle.

**Maillage croisé dans les deux sens**, comme pour le §24 : chaque nouvelle page renvoie vers la page existante dont elle se différencie, et les 3 pages existantes (`musique-pour-les-enfants.html`, `musique-pour-faire-du-sport.html`, `musique-pour-la-nuit.html`) ont reçu en retour un lien vers la nouvelle page correspondante — vérifié présent dans le HTML généré.

**Vérifié après build (172 pages, aucune erreur) :** JSON-LD valide sur les 3 pages (`FAQPage` auto-généré par `FAQBlock`, plus les blocs habituels du `Layout`), rendu et outil interactif testés dans le navigateur, hub `bien-etre-et-sante.html` listant automatiquement les 3 nouvelles pages (cluster désormais à 16 pages). `navigation.js` et `sitemap.xml` mis à jour (`priority: 0.75`, cohérent avec `coherence-cardiaque-au-bureau.html`).

---

## 26. 3 guides d'écoute (TV/PC/montre) et FAQ transverse (2026-07-27)

Troisième et dernier axe de la liste de propositions du 2026-07-27 (après §24 et §25) : compléter le cocon Conseils d'Écoute, qui n'avait que 3 pages (mobile, voiture, enceinte connectée) alors que 3 supports courants n'étaient couverts nulle part sur le site (vérifié par recherche texte avant d'écrire : aucune mention de Chromecast, Apple TV, Fire TV, Android TV, Apple Watch, Wear OS, ni de guide dédié à l'écoute sur ordinateur). Ajout aussi d'une FAQ générale, absente sous forme de page indexable — seul un mini-FAQ existait, en dur dans `index.astro`, sans balisage `FAQPage` ni URL propre.

- **`ecouter-radio-odyssey-sur-tv.html`** — Chromecast/Google TV, Apple TV (AirPlay), Fire TV et Android TV (app TuneIn).
- **`ecouter-radio-odyssey-sur-ordinateur.html`** — écoute navigateur au bureau, astuce "épingler l'onglet", croisée avec `coherence-cardiaque-au-bureau.html` et `radio-pour-travailler.html`.
- **`ecouter-radio-odyssey-montre-connectee.html`** — reste honnête sur l'absence d'application dédiée Apple Watch/Wear OS (pas de survente), mais décrit l'usage réel via les commandes multimédias au poignet ; croisée avec `musique-pour-courir.html` et `coherence-cardiaque-et-sport.html` (§25).
- **`faq-radio-odyssey.html`** — 9 questions avec `FAQPage` (balisage automatique via `FAQBlock`), volontairement différentes du mini-FAQ de l'accueil (gratuité et statut associatif, écoute à l'étranger, différence avec une playlist Spotify, comment contacter/soutenir) pour éviter tout contenu dupliqué entre les deux. Contient aussi un bloc qui consolide les liens vers les 6 pages du cocon Conseils d'Écoute — un point d'entrée unique vers "où écouter".

**Sur le statut associatif mentionné dans la FAQ :** reste au niveau déjà utilisé dans le JSON-LD `Organization` existant ("association loi 1901 à but non lucratif", `addressCountry: FR` uniquement) — aucune adresse précise, conformément à la consigne de confidentialité déjà en place sur ce projet.

**Maillage croisé dans les deux sens**, même principe qu'aux §24-25 : `ecouter-radio-odyssey-enceinte-connectee.html`, `coherence-cardiaque-au-bureau.html`, `musique-pour-courir.html` et `ecouter-radio-odyssey-sur-mobile.html` ont chacune reçu un lien vers la page correspondante, vérifié présent dans le HTML généré. Le `hubIntro` de la catégorie Conseils d'Écoute (`navigation.js`) a aussi été mis à jour — il ne citait que les 3 anciens supports.

**Vérifié après build (176 pages, aucune erreur) :** JSON-LD valide sur les 4 pages, rendu testé dans le navigateur (FAQ et hub Conseils d'Écoute), `navigation.js` et `sitemap.xml` mis à jour.

---

## 27. 3 pages au cocon International (EN) + correctif de langue FAQBlock/RelatedPages (2026-07-27)

Dernier axe du 2026-07-27 : enrichir le cocon International (8 pages en anglais) plutôt que traduire le site en arabe pour l'Algérie — décision prise après l'analyse Umami/Meta Ads du même jour (voir mémoire de session) qui a montré que le trafic algérien vient d'une campagne payante, convertit aussi mal que le trafic francophone, et ne justifie donc pas un chantier RTL/traduction. Le propriétaire a demandé trois nouvelles pages EN sur l'attrait de la musique positive, du bien-être et de la cohérence cardiaque pour un public anglophone.

**Audit préalable des 8 pages EN existantes** pour ne pas dupliquer : `heart-coherence-breathing-radio.html` couvre déjà le principe général de la cohérence cardiaque (avec HowTo), `music-for-a-better-mood.html` et `feel-good-music-radio.html` couvrent déjà "pourquoi une musique positive", `positive-european-music-station.html`/`european-chill-radio.html`/`80s-throwback-radio-online.html` couvrent l'angle nostalgie/euro-dance, et `keep-listening-radio-odyssey.html`/`listen-on-tunein.html` sont des guides d'appareils.

**3 pages ajoutées, un angle par thème demandé, chacun absent des 8 existantes :**
- **`why-positive-radio-is-trending.html`** (musique positive) — angle culturel : lassitude du doomscroll et backlash contre les "sad girl playlists", pourquoi le format "positive radio" séduit maintenant. Les pages existantes décrivent la station ; celle-ci explique la tendance derrière l'intérêt.
- **`radio-odyssey-vs-meditation-apps.html`** (bien-être) — comparaison avec Calm/Headspace plutôt qu'avec la "musicothérapie" (équivalent anglais du distinguo `difference-musicotherapie-radio-bien-etre.html`, mais avec un point de comparaison culturellement plus parlant pour ce public).
- **`heart-coherence-breathing-at-work.html`** (cohérence cardiaque) — usage au bureau, équivalent anglais de `coherence-cardiaque-au-bureau.html`. Pas de nouveau JSON-LD `HowTo` : les mêmes 4 étapes existent déjà en `HowTo` sur `heart-coherence-breathing-radio.html`, cette page s'y lie plutôt que de dupliquer le balisage (même principe qu'au §25 pour `coherence-cardiaque-pour-dormir.html`).

**Bug de langue trouvé et corrigé au passage** (préexistant, pas causé par ce lot, mais touchait déjà les 2 pages EN qui utilisaient `FAQBlock`/`RelatedPages` avant aujourd'hui) : ces deux composants partagés affichaient leurs titres ("Questions fréquentes", "Vous aimerez aussi", "Pages associées") toujours en français, y compris sur les pages `lang="en"`. Corrigé en ajoutant un prop `lang` optionnel à chaque composant (`'fr' | 'en'`, défaut `'fr'` — donc aucun changement sur les ~60 pages françaises), puis en passant `lang="en"` sur les 7 pages anglaises qui utilisent l'un des deux composants (`80s-throwback-radio-online`, `listen-on-tunein`, `heart-coherence-breathing-radio`, `music-for-a-better-mood`, et les 3 nouvelles pages).

**Maillage croisé dans les deux sens** : les 3 nouvelles pages se renvoient mutuellement et vers `heart-coherence-breathing-radio.html`/`music-for-a-better-mood.html`, qui reçoivent en retour un lien vers les nouvelles pages — vérifié présent dans le HTML généré.

**Vérifié après build (179 pages, aucune erreur) :** JSON-LD valide sur les 3 nouvelles pages (`FAQPage` + les blocs habituels), `lang="en"` et `hreflang="en"` corrects, les 7 pages anglaises affichent désormais leurs titres de section en anglais, un échantillon de pages françaises confirmé inchangé. `navigation.js` et `sitemap.xml` mis à jour (cocon International : 8 → 11 pages).

---

## 28. Coulisses : comment Radio Odyssey traite le son (2026-07-27)

Nouvel article du cocon Les Coulisses (4 → 5 pages), suggéré par Claude puis rédigé à partir des réponses directes du propriétaire (programmateur radio) à une série de questions ciblées — même méthode que les articles jingles/programmation déjà en ligne.

**Contenu, tiré des réponses du propriétaire :**
- Deux familles de traitement du son : logiciel (StereoTool cité en exemple générique) vs matériel dédié (Optimod FM Orban) — et pourquoi le matériel physique reste préférable en FM (latence du "retour antenne" pour un animateur), une contrainte qui ne s'applique pas à une web radio diffusant des titres pré-enregistrés.
- Le choix de Radio Odyssey : traiter chaque titre **en amont**, dès l'upload sur la plateforme, avec sa propre chaîne de traitement — plutôt que de dépendre du traitement générique (souvent payant) fourni par l'hébergeur.
- La difficulté propre à Radio Odyssey : harmoniser des titres des années 80 à aujourd'hui, chaque époque ayant sa propre signature sonore — résolu via la compression multibande (graves/médiums/aigus traités séparément), avec l'IA citée comme prochaine étape du secteur.
- Un compromis assumé sur la "guerre du volume" : trop de compression fatigue l'oreille et devient contre-productif ("de la bouillie", dans les mots du propriétaire) — d'autant plus incohérent pour une radio qui prône le bien-être.
- Traitement différencié pendant les séquences de cohérence cardiaque : musique volontairement plus basse que la voix d'Elisabeth Bélot-Grimaud, mais la voix reste traitée avec le même "son Radio Odyssey" pour éviter toute rupture auditive avec le reste de l'antenne.
- Recette (logiciels/plugins exacts) explicitement non dévoilée — décision du propriétaire, respectée dans l'article, par analogie avec le "son NRJ"/"son Skyrock" reconnaissable à l'oreille sans être documenté publiquement.
- Anecdote sur les titres récalcitrants : retravaillés individuellement en production plutôt que de reconfigurer toute la chaîne, ou déprogrammés si aucun réglage ne fonctionne.

**Teaser en fin d'article** (thème fourni par le propriétaire) : un futur article sur les rudiments du traitement — normalisation, égalisation, compression d'un titre avant diffusion — même mécanique que le teaser du Jingle Top Horaire dans l'article sur les jingles (§ antérieur), qui avait effectivement débouché sur sa propre page par la suite.

**Maillage croisé** : liens ajoutés dans les deux sens avec `comment-radio-odyssey-choisit-sa-musique.html` et `comment-radio-odyssey-fabrique-ses-jingles.html`.

**Vérifié après build (180 pages, aucune erreur) :** JSON-LD valide (`Article` daté via `articleDatePublished`, `FAQPage` via `FAQBlock`), rendu testé dans le navigateur, `navigation.js` et `sitemap.xml` mis à jour.

---

## 29. Coulisses : les rudiments du traitement de son (2026-07-27)

Suite directe du §28, annoncée en teaser dans cet article. Même méthode : questions ciblées au propriétaire (programmateur radio), réponses détaillées, mise en forme éditoriale en préservant le sens et une formule marquante fournie telle quelle : *"Les pros contrôlent, ajustent ; les amateurs laissent le hasard choisir."*

**Contenu, tiré des réponses du propriétaire :**
- **Normalisation** : remise à niveau par rapport à 0 dB en crête, sur l'ensemble du titre — mais elle ne répare pas : un son trop fort est irrécupérable sans altération (écrêtage), un son trop faible ne peut être remonté sans augmenter le bruit de fond (rapport signal/bruit). Ne doit jamais changer la dynamique ou la qualité d'origine.
- **Égalisation** : contrainte physique propre à la FM (pré-accentuation des fréquences atténuées par la diffusion, coupe des très basses fréquences pour ne pas déstabiliser la porteuse, normes internationales) vs liberté bien plus grande pour une web radio comme Radio Odyssey, dans la limite des contraintes techniques du streaming.
- **Compression** : explication simple (niveaux bas remontés, niveaux forts abaissés, densité du son) puis les deux paramètres clés (seuil de déclenchement, temps de maintien) et le risque de dénaturer le son si mal réglés. Appliquée en fin de chaîne chez Radio Odyssey, avec un nombre de bandes non dévoilé.
- **Ordre des opérations chez Radio Odyssey** : normalisation → image stéréo → égalisation → compression → réverbération finale si besoin. La normalisation en premier car elle offre "une base saine" ; l'ordre choisi affecte le résultat car certains effets peuvent masquer des éléments dont d'autres ont besoin.
- **Exemple concret** : remise à niveau d'un titre années 80 (privilégier une version remastérisée, ajuster pour compenser les techniques d'époque — synthétiseurs, mixage analogique fait à la main), avec les plugins modernes à analyse IA cités comme aide (proposition de réglages, acceptés ou non).
- **Erreur de débutant** : vouloir copier le son des grosses radios plutôt que construire sa propre identité, et pousser les réglages trop loin plutôt que chercher un juste milieu entre la limite basse et la limite haute de l'effet désiré.

**Teaser en fin d'article** (thème fourni par le propriétaire) : un futur article sur les enchaînements — titres, jingles, chroniques — et les bases à respecter pour réussir l'antenne avec peu de moyens.

**Maillage croisé** : lien ajouté dans les deux sens avec `comment-radio-odyssey-traite-le-son.html` (qui pointait déjà vers cet article en teaser).

**Vérifié après build (181 pages, aucune erreur) :** JSON-LD valide (`Article` + `FAQPage`), la citation préservée telle que fournie, rendu testé dans le navigateur, `navigation.js` et `sitemap.xml` mis à jour (Les Coulisses : 5 → 6 pages).

---

## 30. Coulisses : les enchaînements + correctif "directeur des programmes" (2026-07-27)

Suite directe du §29. Le propriétaire a aussi signalé, en répondant aux questions, une erreur factuelle répétée depuis le début du cocon Coulisses : sa fonction est **directeur des programmes**, pas "programmateur" comme rédigé jusqu'ici. Corrigé partout où le terme apparaissait : les 6 articles Coulisses existants, `navigation.js` (menu) et `public/llms.txt`.

**Contenu du nouvel article, tiré des réponses du propriétaire :**
- Les 3 types de fin de titre (shunt, cut, réso) et pourquoi le titre suivant doit s'y adapter — un chevauchement ne fonctionne que si les deux titres sont mixés au même tempo (BPM), un vrai travail de DJ que les radios musicales pratiquent rarement.
- Le rôle des jingles : fabriquer beaucoup de variantes pour éviter la lassitude, les alterner, et au-delà, choisir un jingle en fonction de la texture du titre qu'il encadre ou pour transitionner entre deux niveaux d'énergie différents.
- **Absence volontaire de chroniques parlées** : radio positive, pas d'actualités anxiogènes. Seule exception, le module 7h-9h05 (Top Horaire, météo, horoscope, séquence de cohérence cardiaque), produit par des pigistes RadioKing, toujours positif, placé en début d'heure pour ne jamais interférer avec la suite — et devenir un repère d'écoute.
- Astuces à petit budget : une fin en cut suivie d'une réverbération bien dosée comme valeur sûre, un début de titre "pêchu" pour éviter le "trou d'air" d'un début faible après une fin forte.
- Pourquoi une erreur d'enchaînement ne devrait jamais arriver avec un logiciel de programmation bien paramétré et une base musicale cohérente avec la stratégie éditoriale — le seul vrai risque venant d'un changement de titre en direct dans l'urgence.
- **Anecdote concrète et récente** : le mixage des séquences de cohérence cardiaque a été retravaillé après une écoute répétée de l'antenne — la musique support démarre désormais sous la fin du propos explicatif d'Elisabeth Bélot-Grimaud, avant les injonctions "Inspire/Expire", pour mettre l'auditeur en condition plus tôt.

**Teaser en fin d'article** (thème fourni par le propriétaire) : un futur article sur les titres remixés et leurs bons usages.

**Maillage croisé** : lien ajouté dans les deux sens avec `les-rudiments-du-traitement-de-son.html` (qui pointait déjà vers cet article en teaser), plus liens vers `comment-radio-odyssey-fabrique-ses-jingles.html` et `comment-radio-odyssey-choisit-sa-musique.html`.

**Vérifié après build (182 pages, aucune erreur) :** JSON-LD valide (`Article` + `FAQPage`), meta description sous 160 caractères, plus aucune occurrence de "programmateur" dans tout le site généré (vérifié par recherche sur `dist/`), rendu testé dans le navigateur, `navigation.js` et `sitemap.xml` mis à jour (Les Coulisses : 6 → 7 pages).

---

## 31. Le manifeste "Pourquoi Radio Odyssey est différente" (2026-07-27)

Avant de construire l'article teasé sur les remix, le propriétaire a proposé une page "Pourquoi Radio Odyssey est différente des autres radios ?" avec 5 sections (mission, cohérence cardiaque, programmation positive, sélection des titres, bénéfices auditeur).

**Analyse faite avant de construire** : 4 des 5 sections recoupaient presque exactement des pages déjà en place et qui se classent bien (`radio-coherence-cardiaque.html`, `bienfaits-coherence-cardiaque.html`, `music-for-a-better-mood.html`, `comment-radio-odyssey-choisit-sa-musique.html`, `avis-radio-odyssey-bien-etre.html`) — un vrai risque de cannibalisation si la nouvelle page les redéveloppait en profondeur. Vérifié aussi qu'il n'existe pas de page "à propos" actuelle sur le site (`/a-propos.html` renvoie une 404 en prod, reliquat de l'ancien site pré-migration).

**Décision retenue avec le propriétaire** : construire un **manifeste court** plutôt qu'un article de fond — chaque section en 1-2 paragraphes qui résume la réponse, puis renvoie vers la page complète existante pour "en savoir plus". Objectif explicite du propriétaire : que les visiteurs comprennent la différence et l'apport de Radio Odyssey en quelques minutes, sans dupliquer le contenu déjà en place.

**Page créée** : `pourquoi-radio-odyssey-est-differente.html`, placée en tête du hub Les Coulisses (Les Coulisses : 7 → 8 pages) — pièce maîtresse plutôt qu'article chronologique parmi les autres. FAQ volontairement distincte de `faq-radio-odyssey.html` (aucune question dupliquée), avec une question meta assumant explicitement le rôle de la page : "Cette page remplace-t-elle les articles plus détaillés du site ? Non, elle les résume."

**Maillage** : lien ajouté depuis `comment-radio-odyssey-choisit-sa-musique.html` ; la nouvelle page pointe elle-même vers `radio-sans-publicite.html`, `radio-coherence-cardiaque.html`, `comment-pratiquer-la-coherence-cardiaque.html`, `music-for-a-better-mood.html`, `comment-radio-odyssey-choisit-sa-musique.html`, `bienfaits-coherence-cardiaque.html` et `avis-radio-odyssey-bien-etre.html`.

**Vérifié après build (183 pages, aucune erreur) :** JSON-LD valide (`Article` + `FAQPage`), meta description à 136 caractères, rendu testé dans le navigateur (page + hub Coulisses), `navigation.js` et `sitemap.xml` mis à jour.

---

## 32. "Suivez le Guide" — parcours de découverte par intention (2026-07-27)

Le propriétaire a proposé un article "Suivez le guide" pour tout comprendre de Radio Odyssey en quelques minutes. Réflexion faite en amont (angle marketing/créatif, sans construire tout de suite) : un simple récapitulatif exhaustif ferait doublon avec le hub Les Coulisses et le mega-menu. La proposition retenue : un parcours organisé **par intention du visiteur plutôt que par catégorie du site** — le seul format qui traverse plusieurs univers du site en une seule page, ce qu'aucune page existante ne fait (chaque hub de catégorie ne couvre que sa propre catégorie).

**6 profils choisis, chacun avec 3 liens qui croisent volontairement plusieurs cocons** :
- 🌅 Calmer son rythme, du réveil au coucher — Playlists du Jour + Bien-être
- 🕺 Nostalgique et envie de danser — Musique & Énergie + Artistes & Styles
- 💪 De l'énergie pour bouger — Musique & Énergie + Bien-être
- 💻 Se concentrer, au travail ou en révisant — Musique & Énergie + Bien-être + Conseils d'Écoute
- 🎤 Curieux de ce qui passe à l'antenne — Artistes & Styles + Coulisses
- 🎧 Écouter partout, sur n'importe quel appareil — Conseils d'Écoute

**Positionnement par rapport au manifeste du §31** : le manifeste répond à "pourquoi nous choisir" (mission, conviction) ; ce guide répond à "par où commencer selon mon envie du moment" (orientation, découverte) — les deux se complètent sans se dupliquer, explicité dans une question de FAQ dédiée sur chacune des deux pages, avec lien croisé dans les deux sens.

**Vérifié après build (184 pages, aucune erreur)** : JSON-LD valide (`Article` + `FAQPage`), meta description à 142 caractères, les 18 liens de profils vérifiés un par un contre les pages réellement générées (aucun lien cassé), rendu testé dans le navigateur. `navigation.js` et `sitemap.xml` mis à jour (Les Coulisses : 8 → 9 pages).

---

## 33. Mise en avant du manifeste sur l'accueil (2026-07-27)

Le propriétaire a trouvé dommage que le manifeste du §31 ne soit visible que dans Les Coulisses, et a proposé un encart sur `index.astro`, entre les "4 derniers titres diffusés" et le bandeau cohérence cardiaque — position validée : ça respecte la narration de la page (preuve concrète de ce qui joue → pourquoi nous choisir → fonctionnalité phare → explorer).

**Implémentation** : réutilise la classe `.coherence-banner` déjà existante (dégradé, coins arrondis, cercle décoratif) pour rester cohérent visuellement avec le reste de la page, mais avec un dégradé distinct (violet → or, repris de la page cible) pour ne pas se confondre avec le bandeau cohérence cardiaque juste en dessous, qui utilise le même composant visuel avec un dégradé bleu → violet.

**Vérification** : la capture d'écran du navigateur a connu un incident d'affichage ponctuel (rendu vide) pendant la vérification — contourné en inspectant directement le DOM généré (`getComputedStyle`, `getBoundingClientRect`, `outerHTML`) : dégradé, position, opacité et texte tous confirmés corrects. Bug de l'outil de capture, pas du code.

---

## 34. "Comment Radio Odyssey utilise les remix" (2026-07-27)

Dernier volet de la mini-série Coulisses sur la fabrication de l'antenne (après choix musical, jingles, traitement du son, enchaînements) : le teaser laissé en fin de l'article §30 sur les enchaînements est honoré avec un article sur les critères de diffusion des titres remixés. Contrainte explicite du propriétaire pour cet article : pas de teaser de fin vers un thème précis, faute d'idée pour la suite à ce stade.

**Contenu, tiré directement des réponses détaillées du propriétaire (directeur des programmes)** :
- Le critère central : un remix diffusé doit être "meilleur" que l'original, créer un effet "wahou", avec une qualité sonore professionnelle non négociable.
- La règle de dosage : si l'original reste plus fort que sa version remixée, c'est l'original qui passe. Sinon, alternance des deux versions (une forme de *platooning*), en plus de la catégorie à part "Remix années 70-80".
- Les types acceptés/refusés : couleur d'antenne stricte (pas trop dance/techno) ; mashups tolérés si "évidence à l'écoute", avec deux exemples exclusifs cités ("Feel Good" de Charlotte Cardin, "Get Lucky Vs Fresh" de Daft Punk) ; versions extended généralement trop longues.
- Droits d'auteur : chaque remix diffusé est crédité (nom du remixeur + nom du remix) dans sa fiche, même si étiqueté "libre de droits" par son auteur — qui ne prime jamais sur les droits d'auteur du titre original.
- Sourcing : YouTube, Spotify, labels et artistes.
- L'erreur à éviter : la radio est un média d'habitude d'écoute, le remix n'en fait pas partie par défaut ; mention du genre "Slowed + Reverb" comme exemple de remix difficile à diffuser.

**Maillage** : lien ajouté dans les deux sens avec `comment-radio-odyssey-enchaine-ses-titres.html` (dont le teaser de fin pointe maintenant vers ce nouvel article plutôt que vers un "à venir"), plus liens vers `comment-radio-odyssey-choisit-sa-musique.html`, `radio-annees-80-en-ligne.html` (catégorie remix années 70-80) et `comment-radio-odyssey-traite-le-son.html`.

**Vérifié après build (185 pages, aucune erreur)** : JSON-LD valide (`Article` + `FAQPage`), meta description ramenée de 167 à 136 caractères après une première version trop longue, rendu testé dans le navigateur (aucune erreur console, aucun teaser de fin — conforme à la demande), `navigation.js` et `sitemap.xml` mis à jour (Les Coulisses : 9 → 10 pages).

---

## 35. Sept nouvelles pages vers l'objectif des 100 (2026-08-06)

Le propriétaire a demandé un état des lieux vers l'objectif des ~100 pages thématiques du projet initial (hors fiches artistes/Découvertes). Compte exact vérifié à cette date : **81 pages thématiques live**, donc 19 restantes pour atteindre 100.

**12 idées proposées, cocon par cocon, après vérification anti-cannibalisation** (registre §4 + relecture des pages existantes) — le propriétaire en a retenu 9, écartant explicitement "Comment Radio Odyssey gère les demandes des auditeurs" (aucune matière concrète pour l'instant), l'idée volontairement absurde "historique des jingles publicitaires" (la radio n'a pas de pub) et "Playlist du Week-end" (angle jugé pas assez distinct des 6 tranches horaires déjà en place). Parmi les 9 retenues, **8 ont été construites dans ce lot** ; la 9ᵉ, "L'histoire de Radio Odyssey", nécessite une interview avec le propriétaire (comme les articles Coulisses) et reste en attente.

**Pivot fait pendant la construction** : l'idée initiale "Top 20 des artistes les plus diffusés" a été abandonnée en cours de route — vérification faite sur `artistes-diffuses-radio-odyssey.astro`, qui affiche déjà les 10 premiers artistes du tableau `ARTISTS` (trié par `playCount`) comme "artistes phares". Un vrai top 20 aurait donc dupliqué cette section existante. Remplacé par un angle réellement distinct : un classement par **titre** (pas par artiste), tous styles confondus — aucune page ne classait jusqu'ici au niveau du titre en dehors du style dance.

**Les 8 pages construites** :
1. `musique-pour-cuisiner.html` (Musique & Énergie) — playlist funk/feel-good (Jamiroquai, Earth Wind & Fire, Stromae, Craig David, Soprano, Kungs, Robin Schulz, Sade), maillée avec la page ménage déjà existante.
2. `musique-pour-un-road-trip.html` (Musique & Énergie) — playlist énergique et variée (Coldplay, U2, Harry Styles, Ofenbach, Sound Of Legend, Avicii, Kylie Minogue, Indochine), avec conseils pratiques (réseau, Bluetooth), maillée avec `ecouter-radio-odyssey-en-voiture.html`.
3. `titres-les-plus-diffuses-sur-radio-odyssey.html` (Musique & Énergie) — top 15 réel des titres, calculé directement à partir de l'export RadioKing janvier-juin 2026 (`Radio odyssey report musique et chroniques -from-2026-01-01-to-2026-06-30.csv`, agrégation par `Play frequency`) — voir méthodologie en mémoire `reference-radioking-programming-export`. Seuls les titres dont l'artiste dispose d'une fiche sont cliquables ; les autres (ex. le titre TikTok trend en tête de classement, ou "Les Enfoirés") restent affichés tels quels, par souci d'exactitude plutôt que de tout filtrer sur ce qui est cliquable.
4. `coherence-cardiaque-pour-seniors.html` (Bien-être & Santé) — angle démographique non couvert jusqu'ici, avec rappel explicite que la méthode ne remplace pas un suivi médical (population plus susceptible d'avoir une pathologie cardiaque/respiratoire).
5. `musique-positive-et-bonne-humeur.html` (Bien-être & Santé) — pendant FR de la page EN `music-for-a-better-mood.html`, jamais traduite jusqu'ici ; lien croisé ajouté dans les deux sens entre les deux langues.
6. `radio-for-focus-and-productivity.html` (International, EN) — équivalent anglophone de `musique-pour-se-concentrer.html` / `radio-pour-travailler.html`, maillé avec `heart-coherence-breathing-at-work.html`.
7. `free-radio-no-ads-no-sign-up.html` (International, EN) — équivalent anglophone de `radio-sans-publicite.html`, maillé avec `why-positive-radio-is-trending.html`.

**Maillage systématique** : chaque nouvelle page reçoit un lien depuis la page existante la plus proche de son cocon (règle §2.5) — ajouté dans `musique-pour-faire-le-menage.astro`, `ecouter-radio-odyssey-en-voiture.astro`, `les-tubes-dance-incontournables.astro`, `comment-pratiquer-la-coherence-cardiaque.astro`, `radio-bien-etre-en-ligne.astro`, `heart-coherence-breathing-at-work.astro` et `why-positive-radio-is-trending.astro`.

**Vérifié après build (192 pages, aucune erreur)** : meta descriptions toutes sous 160 caractères, canonical correct sur les 7 pages, `FAQPage` présent sur chacune, tous les liens vers les fiches artistes vérifiés contre les fichiers réellement générés (aucun lien cassé), rendu testé dans le navigateur sans erreur console sur un échantillon (classement titres, cohérence cardiaque seniors, page EN sans pub). `navigation.js` et `sitemap.xml` mis à jour (Musique & Énergie : 13 → 16 pages ; Bien-être & Santé : 16 → 18 pages ; International : 11 → 13 pages).

Total après ce lot : **89 pages thématiques**, 11 restantes pour atteindre 100 (dont "L'histoire de Radio Odyssey", en attente d'interview).

---

## 36. L'histoire de Radio Odyssey (2026-08-06)

Dernière des 9 idées retenues au §35 : "L'histoire de Radio Odyssey" nécessitait une interview avec le propriétaire (comme les autres articles Coulisses), contrairement aux 8 pages déjà construites qui ne demandaient pas de matière personnelle nouvelle. 6 questions posées (origine, nom, débuts techniques, évolution, partenariat Elisabeth Bélot-Grimaud, fierté) ; réponses détaillées reçues et restructurées en article, en préservant les faits exacts.

**Faits marquants révélés, jamais documentés sur le site jusqu'ici** :
- Radio Odyssey n'est pas née en 2025 : l'association existe depuis le **12 août 1994**, fondée dans le Pas-de-Calais par deux passionnés de radio (technique HF et radio), qui ont obtenu une fréquence FM temporaire pour une quinzaine commerciale, avant une mise en sommeil de plus de 25 ans pour raisons de carrière professionnelle.
- Le nom vient du groupe américain **Odyssey** et de son titre *"Going Back to My Roots"* (années 80).
- Détails techniques d'époque : Winamp pour les mp3, logiciel de programmation **Raduga** (avec insertion d'écrans publicitaires, utile pour la période FM commerciale de 1994 — un modèle radicalement différent du positionnement "100% sans pub" d'aujourd'hui, bien précisé comme relevant d'une autre époque pour ne pas contredire `radio-sans-publicite.html`).
- Le retour du 19 janvier 2025 n'est pas un hasard : il découle directement d'une rencontre antérieure avec Elisabeth Bélot-Grimaud et d'une discussion sur la cohérence cardiaque — "Et si on s'associait pour faire une radio avec de la cohérence cardiaque ?"
- Dès les années 90, la programmation était déjà positive, avant que ce positionnement ne devienne une tendance (lien avec l'article EN `why-positive-radio-is-trending.html`).

**Maillage** : lien ajouté dans les deux sens avec `elisabeth-belot-grimaud-radio-odyssey.html` et `pourquoi-radio-odyssey-est-differente.html` (dont la section "Notre mission" renvoie maintenant vers cette page pour la genèse), plus liens vers `comment-radio-odyssey-choisit-sa-musique.html`, `radio-coherence-cardiaque.html`, `radio-sans-publicite.html` et `suivez-le-guide-radio-odyssey.html`. Placée en tête de la liste Les Coulisses, avant "Suivez le Guide".

**Vérifié après build (193 pages, aucune erreur)** : JSON-LD valide (`Article` + `FAQPage`), meta description à 151 caractères, aucun lien cassé, rendu testé dans le navigateur sans erreur console. `navigation.js` et `sitemap.xml` mis à jour (Les Coulisses : 10 → 11 pages).

Total après ce lot : **90 pages thématiques**, 10 restantes pour atteindre 100.

---

## 37. 20 URLs fantômes "Détectée, non indexée" — diagnostic et robots.txt (2026-08-07)

Le propriétaire a signalé 20 pages en "Détectée, actuellement non indexée" dans Google Search Console (validation en cours depuis le 09/07/2026, sans amélioration jusqu'au 05/08/2026). Inspection directe de l'onglet Search Console ouvert par le propriétaire (via Claude in Chrome, sa session Google déjà connectée).

**Diagnostic** : les 20 URLs suivent toutes le même motif `https://radio-odyssey.com/sitemap.xml/<page>.html` (ex. `plan-du-site.html`, `page1.html`, `page18.html`, `listen-to-radio-odyssey-on-alexa.html`, `radio-remix-annees-80.html`) — un `/sitemap.xml/` au milieu de l'URL, avec des noms de pages qui n'ont jamais existé sur le site Astro actuel. Les noms génériques `page1.html`/`page18.html` sont la signature typique d'un export **Mobirise** (voir [[project_radio_bien_etre_ranking]] pour le contexte Mobirise déjà documenté) — ces URLs sont un résidu d'une version très ancienne du site, dont le `sitemap.xml` devait contenir des chemins relatifs mal formés ; Google les a autrefois résolus en les concaténant après l'URL du fichier sitemap lui-même.

**Vérifications faites avant toute action** :
- `curl -I https://www.radio-odyssey.com/sitemap.xml/plan-du-site.html` → redirection 308 propre vers `/` (pas d'erreur, pas de contenu dupliqué réellement servi)
- `sitemap.xml` actuel : uniquement des URLs absolues `https://www.radio-odyssey.com/...html`, aucune trace du bug
- Aucun fichier du code source ou du build (`src/`, `public/`, `dist/`) ne génère de lien vers ce format
- Conclusion : **aucune des 90 pages thématiques réelles n'est concernée** — pur résidu historique, sans impact sur le contenu actuel.

**Action appliquée** : ajout de `Disallow: /sitemap.xml/` dans `robots.txt` (sous la règle générale `User-agent: *`, avant les règles des robots IA), pour indiquer explicitement à Google de ne plus explorer ce chemin fantôme et accélérer sa sortie de la file d'attente. Vérifié après déploiement : `curl https://www.radio-odyssey.com/robots.txt` confirme la ligne en production.

---

## 38. Musique pour les plantes et les animaux (2026-08-08)

Deux idées proposées par le propriétaire : "cohérence cardiaque à partir de quel âge" et "musique pour les plantes/animaux, mais quelle musique ?".

**Cannibalisation détectée sur la première idée** : la question "à partir de quel âge un enfant peut-il pratiquer la cohérence cardiaque ?" existe déjà, mot pour mot, dans la FAQ de `coherence-cardiaque-enfants-ados.html` (créée en amont de ce projet). Une page dédiée aurait dupliqué une intention de recherche déjà couverte, en violation de la règle §2.2. **Décision** : pas de nouvelle page — la question a plutôt été élargie et déplacée sur le guide de référence `comment-pratiquer-la-coherence-cardiaque.html` ("à tout âge, sans effort physique"), avec liens vers `coherence-cardiaque-enfants-ados.html` *et* `coherence-cardiaque-pour-seniors.html`, pour couvrir les deux extrêmes d'âge depuis la page la plus généraliste.

**Deux nouvelles pages construites** pour la seconde idée (Musique & Énergie) :
- `musique-pour-les-plantes.html` — sujet volontairement traité avec prudence : pas de consensus scientifique (les études des années 1970 les plus citées sont aujourd'hui jugées méthodologiquement fragiles), aucune promesse de résultat, argumentaire recentré sur le fait qu'un flux calme et continu est "sans inconvénient" plutôt que "efficace".
- `musique-pour-les-animaux.html` — sujet mieux documenté : études réelles citées (Kogan et al. en refuge pour les chiens — musique calme préférée au silence/à l'agressif ; Charlton & Snowdon pour la sensibilité différente des chats), avec rappel explicite que ça ne remplace pas un avis vétérinaire en cas de trouble sévère.

Les deux pages se renvoient l'une vers l'autre et reçoivent un lien depuis `radio-detente-moderne.html`.

**Vérifié après build (195 pages, aucune erreur)** : meta descriptions sous 160 caractères (144 et 152), canonical correct, `FAQPage` présent, aucun lien cassé, rendu testé dans le navigateur sans erreur console. `navigation.js` et `sitemap.xml` mis à jour (Musique & Énergie : 16 → 18 pages).

Total après ce lot : **92 pages thématiques**, 8 restantes pour atteindre 100.

---

*Dernière mise à jour : 2026-08-08, musique pour les plantes et les animaux (§38).*

---

## 39. Artistes féminines et espace d'écoute dédié (2026-08-08)

Deux idées proposées par le propriétaire : une page "artistes féminines" dans Artistes & Styles, et un guide "créer un espace d'écoute dédié chez soi" dans Conseils d'Écoute. Aucune cannibalisation détectée sur les deux (aucune page existante ne couvre ces angles).

**`artistes-feminines-radio-odyssey.html`** — la liste a été établie en repartant du texte `facts[0]` déjà écrit pour chacune des 100 fiches artistes (`src/data/artists.js`), pas de mémoire générale, pour limiter le risque d'erreur sur l'identification de personnes réelles. **35 artistes féminines solo** identifiées explicitement (mention "Chanteuse..." ou biographie sans ambiguïté), + **Bananarama** comme seul groupe entièrement féminin ("l'un des groupes féminins les plus vendus des années 1980", texte de sa propre fiche). Exclusion volontaire des groupes mixtes ou menés par un chanteur, y compris les cas limites : **Sade** a été écartée bien que la chanteuse Sade Adu en soit la voix, car sa propre fiche la présente explicitement comme un "groupe britannique mené par..." — cohérent avec le critère annoncé au propriétaire avant construction. FAQ avec une précision explicite : "Radio Odyssey diffuse-t-il plus d'artistes féminines que masculins ? Non, la programmation ne suit aucune logique de quota par genre."

**`comment-creer-un-espace-decoute-chez-soi.html`** — guide distinct de `ecouter-radio-odyssey-enceinte-connectee.html` (qui répond à "comment brancher une seule enceinte", pas "comment monter une vraie installation") : choix des enceintes stéréo, rôle de l'ampli, filaire vs sans fil, bases d'acoustique de la pièce, budget. Point traité avec honnêteté plutôt que survente : le son 5.1/home cinéma n'apporte rien pour une source stéréo comme une web radio — expliqué clairement en FAQ plutôt que de laisser croire l'inverse.

**Maillage** : lien ajouté depuis `ecouter-radio-odyssey-enceinte-connectee.html` vers le nouveau guide ; la page féminines reçoit un lien nav direct et pointe vers `artistes-diffuses-radio-odyssey.html`, `styles-musicaux-radio-odyssey.html` et `titres-les-plus-diffuses-sur-radio-odyssey.html`.

**Vérifié après build (197 pages, aucune erreur)** : meta descriptions sous 160 caractères, canonical correct, `FAQPage` présent, les 36 liens vers les fiches artistes vérifiés un par un contre les fichiers réellement générés (aucun lien cassé), rendu testé dans le navigateur sans erreur console. `navigation.js` et `sitemap.xml` mis à jour (Artistes & Styles : 8 → 9 pages ; Conseils d'Écoute : 6 → 7 pages).

Total après ce lot : **94 pages thématiques**, 6 restantes pour atteindre 100.

---

*Dernière mise à jour : 2026-08-08, artistes féminines et espace d'écoute dédié (§39).*

---

## 40. Correction : le 5.1 comme expérience immersive, pas un rejet (2026-08-08)

Le §39 présentait le son 5.1 comme sans intérêt pour une web radio en stéréo. Le propriétaire a corrigé ce point : de nombreux systèmes 5.1 savent "upmixer" intelligemment une source stéréo pour reconstituer une image sonore immersive et enveloppante — un effet qu'il qualifie lui-même de "bluffant". Contenu et FAQ de `comment-creer-un-espace-decoute-chez-soi.html` réécrits en conséquence : le 5.1 y est désormais présenté comme une vraie option à considérer pour l'écoute quotidienne, pas un gadget réservé aux films.

À retenir pour tout futur contenu technique audio : le propriétaire a une vraie expertise (voir §28/§29 sur le traitement du son) — éviter d'affirmer qu'une technologie audio "ne sert à rien" sans vérifier avec lui au préalable.

---

*Dernière mise à jour : 2026-08-08, correction sur le 5.1 comme expérience immersive (§40).*

---

## 41. Musique pour les arts plastiques (2026-08-08)

Idée proposée par le propriétaire : une page musique pour la peinture, le dessin, la sculpture. Aucune page existante ne couvre cet angle (le plus proche, `musique-sans-parole-pour-se-concentrer.html`, traite un besoin auditif précis — pas d'un contexte créatif) — pas de cannibalisation, construite comme complément plutôt que doublon.

**`musique-pour-les-arts-plastiques.html`** (Musique & Énergie) — distingue deux besoins : un travail de précision (modèle vivant, calligraphie), pour lequel la page renvoie vers `musique-sans-parole-pour-se-concentrer.html` plutôt que de dupliquer l'argumentaire instrumental ; et une pratique plus expressive/gestuelle (sculpture, peinture abstraite), pour laquelle une énergie plus marquée est présentée comme un vrai atout. Playlist de 8 artistes réels mêlant les deux registres (The Avener, Moby, Charlie Winston côté calme ; Angèle, Kungs, Ofenbach, Christophe Willem, Damiano David côté énergique). Point additionnel sur la pause cohérence cardiaque entre deux séances, pour le blocage créatif / la fatigue visuelle.

**Maillage** : lien réciproque ajouté avec `musique-sans-parole-pour-se-concentrer.html` (section "Tâches créatives").

**Vérifié après build (198 pages, aucune erreur)** : meta description à 137 caractères, canonical correct, `FAQPage` présent, les 8 liens artistes vérifiés contre les fichiers réellement générés (aucun lien cassé), rendu testé dans le navigateur sans erreur console. `navigation.js` et `sitemap.xml` mis à jour (Musique & Énergie : 18 → 19 pages).

Total après ce lot : **95 pages thématiques**, 5 restantes pour atteindre 100.

---

*Dernière mise à jour : 2026-08-08, musique pour les arts plastiques (§41).*

---

## 42. Quel style de musique pour la cohérence cardiaque (2026-08-08)

Idée proposée par le propriétaire, explicitement pour le cocon **Artistes & Styles** plutôt que Les Coulisses : une page sur le style musical des séquences de cohérence cardiaque elles-mêmes — distinct des 5 pages de style déjà en place, qui couvrent les genres du catalogue diffusé (pop, dance, etc.), jamais la musique spécifique composée pour cet usage précis. Aucune cannibalisation détectée.

**Interview menée comme pour les articles Coulisses** (6 questions posées, réponses détaillées reçues). **Point de confidentialité revalidé avant rédaction** : le propriétaire a confirmé que ces musiques sont créées avec l'appui de l'IA — même décision que pour les jingles chantés ([[project_radio_odyssey_programming_methodology]] §jingles) : **ne jamais mentionner l'IA dans le contenu public**, formulé comme "composées spécifiquement pour Radio Odyssey, selon un cahier des charges précis". Vérifié après build : aucune occurrence de "IA"/"intelligence artificielle" ni du nom de l'outil dans le HTML généré (état de juillet 2026, renversé au §130).

**Contenu réel, tiré des réponses du propriétaire** :
- Style **chill** : piano, harpe, **duduk**, violon, notes longues et enveloppantes.
- Un rythme trop élevé serait "incohérent" avec l'exercice — mot du propriétaire, repris tel quel comme angle FAQ.
- Tempo aligné autant que possible sur la respiration (5s/5s), mais l'efficacité réelle vient surtout de la concentration sur la voix d'Elisabeth Bélot-Grimaud, pas d'une synchronisation parfaite.
- Séquences longues (3 min) et courtes (1 min) : mêmes musiques ou versions spécifiques, choix éditorial.
- Conseil pour qui veut choisir sa propre musique de cohérence cardiaque hors Radio Odyssey : éviter l'énergique, préférer un instrument dominant plutôt qu'un habillage chargé (exemple donné : le duduk).

**Maillage** : liens ajoutés depuis `radio-coherence-cardiaque.html` et `styles-musicaux-radio-odyssey.html` ; la nouvelle page pointe vers ces deux pages plus `comment-pratiquer-la-coherence-cardiaque.html`, `elisabeth-belot-grimaud-radio-odyssey.html`, `comment-radio-odyssey-traite-le-son.html` et `bienfaits-coherence-cardiaque.html`.

**Vérifié après build (199 pages, aucune erreur)** : JSON-LD valide (`Article` + `FAQPage`), meta description à 146 caractères, aucune fuite du terme IA, aucun lien cassé, rendu testé dans le navigateur sans erreur console. `navigation.js` et `sitemap.xml` mis à jour (Artistes & Styles : 9 → 10 pages).

Total après ce lot : **96 pages thématiques**, 4 restantes pour atteindre 100.

---

*Dernière mise à jour : 2026-08-08, style musical de la cohérence cardiaque (§42).*

---

## 43. Clarifier "Artistes & Styles" sur la page d'accueil (2026-08-08)

Le propriétaire a trouvé le libellé "Artistes & Styles" trop vague, "Styles" seul ne faisant pas comprendre qu'il s'agit d'informations musicales. Discussion en plusieurs temps :
1. Renommer en "Artistes & Musiques" ou "Artistes & Styles Musicaux" ? Recommandation retenue : **"Artistes & Styles Musicaux"**, cohérent avec le terme déjà utilisé sur `styles-musicaux-radio-odyssey.html`.
2. Séparer en deux catégories "Artistes" et "Styles" ? Écarté : "Artistes" seul n'aurait eu que 3 pages hub (`artistes-diffusés`, `découvertes`, `artistes-féminines`, les 100 fiches étant hors menu), et ça aurait fait passer le mega-menu de 7 à 8 entrées — déjà sous contrainte de largeur (cf. le précédent "Les Coulisses").
3. Vérification faite : le `hubTitle` de cette catégorie était déjà "Artistes & Styles Musicaux" (titre de `artistes-et-styles.html`) — donc rien à changer côté page hub elle-même.
4. Le propriétaire a précisé que le vrai problème visible se situe sur la **tuile catégorie de l'accueil**, pas le menu — c'est là que "Styles" seul se lit sans contexte suffisant.

**Solution implémentée** : nouveau champ optionnel `tileLabel` dans `src/data/navigation.js` (retombe sur `label` si absent), utilisé uniquement par la tuile catégorie de `index.astro`. Le menu méga desktop et l'offcanvas mobile partagent le même champ `label` (espace contraint dans les deux cas, pas de distinction possible sans ce nouveau champ) et gardent "Artistes & Styles" ; seule la tuile accueil affiche désormais "Artistes & Styles Musicaux".

**Vérifié après build** : `document.querySelectorAll('.page-card h3')` confirme la tuile accueil à "Artistes & Styles Musicaux" (les 6 autres tuiles inchangées) ; `.ro-mega-nav-toggle` (desktop) et `.nav-cat` (mobile) confirment tous les deux "Artistes & Styles" inchangé.

---

*Dernière mise à jour : 2026-08-08, clarification de la tuile Artistes & Styles sur l'accueil (§43).*

---

## 44. Écouter de la musique sous l'eau (2026-08-08)

Idée volontairement "farfelue" du propriétaire, traitée sérieusement plutôt qu'écartée. Aucune page existante ne couvre cet angle dans Conseils d'Écoute — pas de cannibalisation.

**Choix éditorial important : honnêteté plutôt que survente.** Contrairement à la correction sur le 5.1 (§40, où la technologie apportait vraiment quelque chose), la réponse technique honnête ici est négative pour l'usage le plus littéral : l'eau bloque les ondes Bluetooth/Wi-Fi en quelques centimètres, donc **aucun streaming en direct ne fonctionne réellement tête sous l'eau**, Radio Odyssey ou n'importe quel autre service. La page l'assume clairement plutôt que de prétendre le contraire (cohérent avec la règle §2.3 "aucune promesse produit non vérifiée").

**Contenu, avec la nuance qui rend la page utile plutôt que juste négative** :
- Comment les nageurs font vraiment : lecteur MP3 étanche autonome, fichiers téléchargés à l'avance, restitution par conduction osseuse — pas un flux en direct, donc structurellement incompatible avec Radio Odyssey qui ne propose pas de fichiers téléchargeables.
- Ce qui fonctionne très bien en pratique : une enceinte flottante/étanche à la surface (piscine, douche, bain) — le vrai besoin derrière la plupart des recherches sur ce sujet, redirigé vers `ecouter-radio-odyssey-enceinte-connectee.html`.

**Maillage** : lien ajouté depuis `ecouter-radio-odyssey-enceinte-connectee.html`.

**Vérifié après build (200 pages, aucune erreur)** : meta description ramenée de 162 à 148 caractères après une première version trop longue, canonical correct, `FAQPage` présent, aucun lien cassé, rendu testé dans le navigateur sans erreur console. `navigation.js` et `sitemap.xml` mis à jour (Conseils d'Écoute : 7 → 8 pages).

Total après ce lot : **97 pages thématiques**, 3 restantes pour atteindre 100.

---

*Dernière mise à jour : 2026-08-08, écouter de la musique sous l'eau (§44).*

---

## 45. Quiz musical années 80 (2026-08-08)

Le propriétaire a fait remarquer que les quiz musicaux sont très populaires, et que les années 80 y sont particulièrement plébiscitées. Angle retenu : plutôt qu'un quiz générique, s'appuyer sur les vrais artistes/titres années 80 déjà présents dans le catalogue de programmation (cohérent avec la philosophie §1 "le long traîne défendable" — données réelles et vérifiables plutôt que trivia générique).

**`quiz-musical-annees-80.html`** (Musique & Énergie) — premier contenu **interactif** du site hors outil de cohérence cardiaque. 10 questions "qui chante ce titre", chacune avec 4 choix réels du catalogue (Simple Minds, Queen, Wham!, Madonna, Phil Collins, Bananarama, Vanessa Paradis, Jean-Jacques Goldman, Michael Jackson, Kylie Minogue, plus des distracteurs de la même époque). Chaque titre/artiste vérifié individuellement pour son exactitude historique (année de sortie réellement années 80) avant inclusion — plusieurs titres du catalogue écartés du quiz car hors-période malgré l'artiste "années 80" (ex. Michael Jackson "Don't Stop 'Til You Get Enough" est 1979, pas retenu ; Sting "Fields of Gold" est un remix d'un titre 1993, pas retenu comme titre correct).

**Implémentation technique** : JS vanille autonome (`<script is:inline>`, IIFE), pas de dépendance externe ni de framework. Flux question par question avec bouton "Question suivante", feedback visuel immédiat (vert/rouge), score et verdict personnalisé à la fin, bouton "Recommencer" (rechargement de page).

**Vérification approfondie, au-delà du build habituel** : les 17 slugs d'artistes référencés dans le quiz (corrects + distracteurs) vérifiés un par un contre les fiches réellement générées. Logique JS testée en conditions réelles dans le navigateur via exécution de script : parcours complet des 10 questions avec réponses correctes → score 10/10 et bon message de verdict affichés ; test d'une réponse fausse → bouton rouge sur le choix erroné, vert sur le bon choix, tous les boutons désactivés, bouton suivant révélé. Les deux chemins fonctionnent comme attendu.

**Maillage** : lien réciproque avec `radio-annees-80-en-ligne.html`.

**Vérifié après build (201 pages, aucune erreur)** : meta description à 147 caractères, canonical correct, `FAQPage` présent, aucun lien cassé. `navigation.js` et `sitemap.xml` mis à jour (Musique & Énergie : 19 → 20 pages).

Total après ce lot : **98 pages thématiques**, 2 restantes pour atteindre 100.

---

*Dernière mise à jour : 2026-08-08, quiz musical années 80 (§45).*

---

## 46. Correction du quiz années 80 + chansons les plus écoutées au monde (2026-08-08)

**Bug signalé sur le quiz (§45)** : le propriétaire a testé la page et signalé qu'un clic sur une réponse à la question 1 ne semblait rien déclencher. Diagnostic : le code fonctionnait correctement (vérifié par exécution de script dans le navigateur — clic direct sur un bouton déclenche bien le changement de classe, la désactivation des boutons et l'affichage du bouton suivant), mais le seul retour visuel était une bordure/fond qui change de couleur, facilement manqué, sans avancée automatique — il fallait remarquer et cliquer un second bouton "Question suivante" apparu discrètement. Cause la plus probable : un problème de perception plutôt qu'un vrai bug JS.

**Corrections apportées, qu'il s'agisse d'un vrai bug ou d'un problème de perception** :
- Icône ✅/❌ + phrase de retour explicite ("Bonne réponse !" / "Raté, la bonne réponse était surlignée en vert.") sur chaque réponse, impossible à manquer.
- Avancée automatique après 1,6 seconde (le bouton "Question suivante" reste disponible pour ne pas attendre, et annule bien le minuteur s'il est cliqué avant).
- Script protégé par un `DOMContentLoaded` (garde-fou supplémentaire, coût nul).
- **Amélioration demandée en même temps** : ordre des 10 questions mélangé aléatoirement à chaque chargement de la page (Fisher-Yates côté client), plutôt que toujours dans le même ordre.

**Vérification approfondie avant republication** : parcours complet des 10 questions par exécution de script asynchrone (attente du délai d'avancée automatique entre chaque clic) → score 10/10 et verdict correct affichés ; test du bouton "suivant" manuel qui annule bien le minuteur (pas de double avancée) ; 3 rechargements successifs confirmant un ordre différent à chaque fois.

---

**Nouvelle page proposée par le propriétaire, capture d'écran à l'appui** : "les 10 chansons les plus écoutées au monde" apparaît en tête des résultats Google pour "musique" (Aperçu IA) — une vraie requête à fort volume. Angle retenu : ne pas se contenter de copier les chiffres de la capture fournie, mais les **vérifier indépendamment** par recherche web avant publication (3 recherches croisées : Wikipédia/liste des records Spotify, ChartMasters/RouteNote, VisualCapitalist — les trois sources convergent exactement sur le même top 8 et les mêmes chiffres, donnée fiable au 1er juin 2026).

**`chansons-les-plus-ecoutees-au-monde.html`** (Musique & Énergie) — publie un **Top 8 confirmé** plutôt qu'un top 10 forcé : les positions 9-10 n'ont pas pu être vérifiées de façon fiable (classement trop volatile après la 8e place selon les sources), donc volontairement omises plutôt qu'inventées. Point fort de la page, vérifié titre par titre contre `src/data/artists.js` : **4 des 8 titres du classement mondial sont réellement diffusés sur Radio Odyssey** — Shape of You (Ed Sheeran), Starboy (The Weeknd), As It Was (Harry Styles), Someone You Loved (Lewis Capaldi), tous confirmés par correspondance exacte dans le tableau `tracks` de la fiche artiste correspondante. Note : The Weeknd est bien dans le catalogue mais son titre le plus streamé au monde ("Blinding Lights") n'y figure pas — seul "Starboy" y est présent ; la page ne prétend donc pas que "Blinding Lights" passe sur l'antenne.

**Maillage** : lien réciproque avec `titres-les-plus-diffuses-sur-radio-odyssey.html` (classement mondial vs classement réel sur l'antenne, bien distingués).

**Vérifié après build (202 pages, aucune erreur)** : meta description à 134 caractères, canonical correct, `Article` + `FAQPage` présents, aucun lien cassé, rendu testé dans le navigateur sans erreur console. `navigation.js` et `sitemap.xml` mis à jour (Musique & Énergie : 20 → 21 pages).

Total après ce lot : **99 pages thématiques**, 1 restante pour atteindre 100.

---

*Dernière mise à jour : 2026-08-08, correction du quiz + chansons les plus écoutées au monde (§46).*

---

## 47. Round bonus du quiz + correction Blinding Lights (2026-08-08)

**Round bonus demandé par le propriétaire** : un score parfait de 10/10 sur le quiz années 80 (§45-46) débloque désormais 10 questions bonus, pour un score final possible sur 20. 10 nouveaux titres réels ajoutés, vérifiés individuellement pour leur exactitude historique (même rigueur que le round principal) : Indochine "La Belle et la Bête" (1986), Simple Minds "Alive And Kicking" (1985), Michael Jackson "The Way You Make Me Feel" (1987), Queen "Radio Ga Ga" (1984) et "A Kind Of Magic" (1986), Wham! "Everything She Wants" (1984), Bananarama "Shy Boy" (1982) et "Na Na Hey Hey" (1983), Sade "The Sweetest Taboo" (1985), Phil Collins "You Can't Hurry Love" (1982). Plusieurs titres candidats écartés pour manque de rigueur historique (Earth Wind & Fire "September" est 1978, pas 80s ; Jamiroquai "Virtual Insanity" est 1996 malgré le groupe formé en 1990 ; "Invisible Touch" est crédité Genesis, pas Phil Collins solo — évité pour ne pas introduire une question discutable).

**Logique implémentée** : à la fin des 10 premières questions, si score = 10/10 exactement → écran "🎉 Score parfait !" avec deux boutons ("Tenter le bonus" / "Voir mon score") ; sinon → résultats directs sur 10 comme avant. Le round bonus utilise son propre ordre aléatoire (indépendant du round principal). Verdicts différenciés selon le score final est sur 10 ou sur 20.

**Testé de bout en bout dans le navigateur (3 scénarios)** : round imparfait (9/10) → pas de proposition de bonus, résultats directs ; round parfait + bonus accepté + 1 erreur en bonus → 19/20, bon verdict ; round parfait + bonus refusé → 10/10 avec message dédié ("vous auriez pu tenter le bonus").

---

**Correction factuelle signalée par le propriétaire** : "Blinding Lights" (The Weeknd) est bien diffusée sur Radio Odyssey — la fiche artiste ne le mentionnait pas (seuls "Can't Feel My Face", "Starboy", "I Feel It Coming", "Sacrifice" y figuraient). Ajouté à `src/data/artists.js` (source unique) et corrigé sur `chansons-les-plus-ecoutees-au-monde.html` (§46) : 5 titres du classement mondial sur 8 sont désormais confirmés diffusés sur l'antenne, au lieu de 4.

**Vérifié après build (202 pages, aucune erreur)** : tous les slugs d'artistes du quiz (19 au total, rounds principal + bonus) vérifiés contre les fiches réellement générées, comptage `data-correct` cohérent (20 vrai + 60 faux sur 20 questions × 4 choix), aucun lien cassé sur les deux pages modifiées.

---

*Dernière mise à jour : 2026-08-08, round bonus du quiz + correction Blinding Lights (§47).*

---

## 48. Quiz : un artiste = une question, dates entièrement revérifiées (2026-08-08)

Le propriétaire a signalé deux problèmes sur le quiz du §47 : (1) Queen, Bananarama et Simple Minds revenaient trop souvent comme bonne réponse à travers les deux rounds ; (2) plus grave, "La Belle et la Bête" d'Indochine n'est **pas** un titre des années 80 — recherche web effectuée, confirmé : c'est un single sorti le 6 décembre 2024, extrait de l'album *Babel Babel* (composé par Nicola Sirkis et Olivier Gérard). Une vraie erreur factuelle, pas une approximation.

**Réaction : revérification complète plutôt que correction ponctuelle.** Plutôt que de ne corriger que l'erreur signalée, chacun des 18 autres titres du quiz (rounds principal + bonus du §47) a été revérifié individuellement par recherche web (Wikipédia, Discogs, IMDb, Songfacts) : dates de sortie confirmées exactes pour Simple Minds, Queen (I Want To Break Free/Radio Ga Ga/A Kind Of Magic), Wham! (Wake Me Up Before You Go-Go/Everything She Wants), Madonna, Phil Collins (Two Hearts/You Can't Hurry Love), Bananarama (Cruel Summer/Shy Boy/Na Na Hey Hey), Vanessa Paradis, Jean-Jacques Goldman, Michael Jackson (Billie Jean/The Way You Make Me Feel), Kylie Minogue, Sade. Seul Indochine était faux.

**Conséquence assumée sur la taille du quiz** : en appliquant strictement "un artiste = une question" (demande du propriétaire) sur les catalogues vérifiés 80s réels, le nombre d'artistes distincts disponibles dans les 100 fiches du site tombe à **11**, pas 20. Plutôt que de forcer un chiffre rond avec des répétitions ou en réintroduisant une date approximative, le quiz est passé de 20 à **11 questions** (6 en round principal + 5 en round bonus, débloqué sur score parfait). La FAQ explique ce choix explicitement et annonce que le quiz s'enrichira à mesure que le catalogue d'artistes années 80 grandira.

**Vérifié après build (202 pages, aucune erreur)** : comptage des `data-correct="true"` par `data-slug` confirmant qu'aucun artiste n'apparaît deux fois (11 occurrences, 11 slugs distincts) ; parcours complet testé dans le navigateur pour le cas imparfait (5/6, pas de bonus proposé) et le cas parfait (bonus débloqué, 11/11 final) ; aucun lien cassé.

---

*Dernière mise à jour : 2026-08-08, quiz corrigé — un artiste par question, dates revérifiées (§48).*

---

## 49. 9 fiches artistes années 80 supplémentaires, quiz restauré à 10+10 (2026-08-08)

Le §48 avait réduit le quiz à 11 questions, faute d'assez d'artistes années 80 vérifiés dans le catalogue de 100 fiches pour respecter la règle "un artiste = une question". Le propriétaire (expert radio) a fourni 9 artistes/titres supplémentaires réellement diffusés sur l'antenne, en précisant que certains sont "plus difficiles à trouver" — matière idéale pour le round bonus.

**Vérification systématique avant intégration** (même rigueur qu'au §48, après l'erreur Indochine) : les 9 titres ont été vérifiés un par un par recherche web (Wikipédia, Discogs, IMDb) avant toute création de fiche. Tous confirmés authentiquement années 80 :
- Muriel Dacq — *Tropique* (1986, chanteuse belge, disque d'argent en France)
- Élégance — *Vacances j'oublie tout* (1982, plus d'un million d'exemplaires vendus)
- Baltimora — *Tarzan Boy* (1985, italo-disco, chanteur Jimmy McShane)
- Fun Fun — *Colour My Love* (1984, duo italo-disco italien)
- Modern Talking — *You're My Heart, You're My Soul* (1984, duo allemand)
- Kim Wilde — *Cambodia* (1981, Royaume-Uni — orthographe correcte "Kim", pas "Kym" comme suggéré)
- Scotch — *Take Me Up* (1985, italo-disco)
- A-ha — *Take On Me* (1984/85, Norvège)
- Shalamar — *A Night To Remember* (1982, funk/R&B américain)

**9 nouvelles fiches créées dans `src/data/artists.js`** (source unique) — génèrent automatiquement 9 pages `/artiste-X.html` via la route dynamique `artiste-[slug].astro` existante, sans autre code à toucher. `sitemap.xml` mis à jour en conséquence (+9 URLs).

**Quiz restauré à sa taille prévue** : avec ces 9 nouveaux artistes + les 11 déjà vérifiés au §48, le catalogue compte maintenant 20 artistes années 80 distincts vérifiés — le quiz repasse à **10 questions en round principal** (tubes très connus internationalement : Michael Jackson, Queen, Wham!, Madonna, A-ha, Modern Talking, Kim Wilde, Bananarama, Kylie Minogue, Simple Minds) **+ 10 questions bonus** (titres plus difficiles à trouver : Phil Collins, Vanessa Paradis, Jean-Jacques Goldman, Sade, Muriel Dacq, Élégance, Baltimora, Fun Fun, Scotch, Shalamar), toujours strictement une question par artiste sur l'ensemble.

**Vérifié après build (211 pages, +9 vs §48, aucune erreur)** : les 9 nouvelles fiches artistes générées et vérifiées individuellement ; comptage des 20 `data-correct="true"` par `data-slug` confirmant zéro doublon ; aucun lien cassé sur la page quiz ; parcours complet testé dans le navigateur en deux temps (contrainte de timeout du test) — round principal 10/10 → offre de bonus affichée → round bonus 10/10 → score final 20/20 avec le verdict "Score absolument parfait, sur les deux rounds !".

---

*Dernière mise à jour : 2026-08-08, 9 fiches artistes années 80 + quiz restauré à 10+10 (§49).*

---

## 50. Quiz musical années 90 (2026-08-09)

Le propriétaire a demandé un second quiz sur le même modèle que celui des années 80 (§45-49), cette fois sur les années 90, en proposant de croiser "les 20 artistes marquants des années 90" avec le catalogue réel de Radio Odyssey.

**Méthode appliquée, identique au processus validé pour les années 80** : passage en revue systématique des tracks déjà présents dans `src/data/artists.js` pour repérer des titres plausiblement 90s, puis **vérification individuelle par recherche web de chaque candidat avant toute inclusion** (leçon tirée de l'erreur Indochine du §48). Plusieurs pistes prometteuses écartées après vérification : "Je te donne" de Jean-Jacques Goldman est en réalité de 1985 (pas 1990), "I Heard a Rumour" de Bananarama est de 1987, tout le catalogue Craig David et Bob Sinclar disponible est des années 2000, "Bouquet Final" de Vanessa Paradis est un titre de 2025, et les autres titres d'Indochine listés sont tous très récents (2024-2026).

**16 artistes trouvés et vérifiés dans le catalogue existant** ; le propriétaire a complété les 4 derniers avec Robert Miles (*Children*, 1995), Gala (*Freed From Desire*, 1996), M People (*Moving On Up*, 1993) et Corona (*The Rhythm Of The Night*, 1993) — les 4 également vérifiés par recherche web avant intégration.

**Structure identique au quiz années 80** : `quiz-musical-annees-90.html` (Musique & Énergie), 10 questions en round principal (tubes très connus internationalement : Michael Jackson, Céline Dion, U2, Daft Punk, Elton John, Corona, Robert Miles, Christina Aguilera, Jennifer Lopez, Jamiroquai) + 10 questions bonus débloquées sur score parfait (titres plus difficiles à trouver : Mylène Farmer, Simply Red, Sade, Zazie, Sting, Moby, Robbie Williams, Dario G, Gala, M People) — toujours une seule question par artiste sur l'ensemble des 20. Note technique : pour Elton John et Sting, le catalogue ne crédite qu'une version remixée récente du titre (respectivement "Can You Feel The Love Tonight (Remix)" et "Fields Of Gold (Andrew Cerrone Remix)") — l'année vérifiée est celle de la composition originale par le même artiste, cohérent avec le traitement déjà appliqué à Phil Collins au §48.

**4 nouvelles fiches artistes créées** (Robert Miles, Gala, M People, Corona) dans `src/data/artists.js`, générant automatiquement leurs pages `/artiste-X.html`. Lien réciproque ajouté avec `quiz-musical-annees-80.html`.

**Vérifié après build (216 pages, +5 vs §49, aucune erreur)** : les 4 nouvelles fiches générées et vérifiées ; comptage des 20 `data-correct="true"` par `data-slug` confirmant zéro doublon ; aucun lien cassé ; parcours complet testé dans le navigateur en trois temps (contrainte de timeout) — round principal 10/10 → bonus proposé → round bonus 10/10 → score final 20/20, verdict "Score absolument parfait, sur les deux rounds !". `navigation.js` et `sitemap.xml` mis à jour (Musique & Énergie : +1 page).

---

*Dernière mise à jour : 2026-08-09, quiz musical années 90 (§50).*

---

## 51. Quiz musical années 2000, et série complète prévue jusqu'aux années 2020 (2026-08-09)

Le propriétaire a proposé d'étendre la série de quiz à toutes les décennies restantes (2000, 2010, 2020), en la présentant explicitement comme un jeu gratuit sans enjeu ("juste pour jouer, pas de gain à part l'amusement"), cohérent avec l'esprit bien-être de la radio. Plan retenu : une décennie à la fois, même méthode de vérification systématique que pour les années 80/90.

**Même méthode, même rigueur** : passage en revue du catalogue pour repérer des titres plausiblement sortis dans les années 2000, vérification individuelle par recherche web de chaque candidat. Pistes écartées après vérification : "Reflet" de M. Pokora et "Me Enamore" de Ridsa sont tous deux de 2025, "Some Kind Of Kiss" de Sound Of Legend est de 2023, "Paris-Seychelles" de Julien Doré est en réalité de 2013 (candidat noté pour le futur quiz années 2010).

**18 artistes trouvés et vérifiés dans le catalogue existant** ; le propriétaire a complété les 2 derniers avec Anastacia (*I'm Outta Love*, 2000) et Modjo (*Lady (Hear Me Tonight)*, 2000) — également vérifiés par recherche web.

**Structure identique aux deux quiz précédents** : `quiz-musical-annees-2000.html` (Musique & Énergie), 10 questions en round principal (tubes très connus internationalement : Beyoncé, Rihanna, Lady Gaga, Christina Aguilera, Shakira, Alicia Keys, Amy Winehouse, The Black Eyed Peas, Kylie Minogue, Maroon 5) + 10 questions bonus débloquées sur score parfait (titres plus difficiles à trouver : Craig David, Robbie Williams, Sting, Amy Macdonald, Charlie Winston, Christophe Willem, Moby, Bob Sinclar, Anastacia, Modjo) — toujours une seule question par artiste sur l'ensemble des 20.

**2 nouvelles fiches artistes créées** (Anastacia, Modjo) dans `src/data/artists.js`. Lien réciproque ajouté avec `quiz-musical-annees-90.html`.

**Fausse alerte pendant la vérification** : le script de contrôle "aucun artiste ne revient deux fois" signalait 19 slugs au lieu de 20 — cause : la regex de vérification (`[a-z-]+`) excluait les chiffres, ratant "maroon-5". Corrigé (`[a-z0-9-]+`), confirmé 20 slugs distincts. Bug de la vérification elle-même, pas du quiz — noté pour éviter de le reproduire sur les prochains quiz de la série.

**Vérifié après build (219 pages, +3 vs §50, aucune erreur)** : meta description ramenée de 162 à 148 caractères, aucun lien cassé, parcours complet testé dans le navigateur en trois temps — score final 20/20 confirmé.

---

*Dernière mise à jour : 2026-08-09, quiz musical années 2000 (§51).*

---

## 52. Quiz musical années 2010 (2026-08-09)

Troisième quiz de la série. Cette fois, **les 20 artistes existaient déjà dans le catalogue** — aucune nouvelle fiche artiste nécessaire, contrairement aux trois quiz précédents.

**Piège évité par la vérification systématique** : "As It Was" de Harry Styles semblait un candidat naturel pour ce quiz (l'artiste et sa fiche sont bien dans le catalogue), mais la recherche web a montré que le titre est sorti le 1ᵃᵉʳ avril **2022** — réservé au futur quiz années 2020, pas utilisé ici.

**20 artistes trouvés et vérifiés directement dans le catalogue existant**, sans besoin de solliciter le propriétaire cette fois. Round principal (tubes très connus internationalement) : Ed Sheeran (Shape of You, 2017), Sia (Chandelier, 2014), Rihanna (We Found Love, 2011), David Guetta (Titanium, 2011), Taylor Swift (Cruel Summer, 2019), Dua Lipa (Don't Start Now, 2019), Calvin Harris (This Is What You Came For, 2016), Avicii (Wake Me Up, 2013), Shawn Mendes (There's Nothing Holdin' Me Back, 2017), Lewis Capaldi (Someone You Loved, 2018). Round bonus (scène dance/électro franco-belge, plus discrète) : Robin Schulz (Sugar, 2015), Stromae (Papaoutai, 2013), Ofenbach (Be Mine, 2016), Kungs (This Girl, 2016), Jain (Makeba, 2015), The Avener (Fade Out Lines, 2014), Clean Bandit (Rockabye, 2016), Ava Max (Sweet But Psycho, 2018), Lost Frequencies (Are You With Me, 2014), DJ Snake (Loco Contigo, 2019).

**Maillage** : lien réciproque ajouté avec `quiz-musical-annees-2000.html`.

**Vérifié après build (220 pages, +1 vs §51, aucune erreur)** : comptage des 20 `data-correct="true"` par `data-slug` (regex corrigée) confirmant zéro doublon, tous les slugs vérifiés contre les fiches réellement générées, aucun lien cassé, parcours complet testé dans le navigateur — score final 20/20 confirmé.

---

*Dernière mise à jour : 2026-08-09, quiz musical années 2010 (§52).*

---

## 53. Quiz musical années 2020 — série des 5 décennies complète (2026-08-09)

Cinquième et dernier quiz de la série (proposée par le propriétaire comme jeu gratuit sans enjeu, cohérent avec l'esprit bien-être de la radio — voir §51). Avec ce quiz, la série couvre désormais les années 80, 90, 2000, 2010 et 2020, soit 100 questions vérifiées au total (5 × 20).

**Piège confirmé, symétrique à celui du §52** : "As It Was" de Harry Styles, écarté du quiz années 2010 après vérification (sorti en 2022), trouve ici sa place naturelle.

**20 artistes vérifiés, tous déjà présents dans le catalogue** — aucune nouvelle fiche nécessaire. Point notable : plusieurs titres écartés des quiz précédents pour être "trop récents" (M. Pokora *Reflet*, Ridsa *Me Enamore*, R3HAB *In My Head*, tous 2025 ; Sound Of Legend *Some Kind Of Kiss*, 2023) retrouvent ici un usage légitime, la décennie 2020 étant justement en cours.

Round principal (tubes très connus internationalement) : Harry Styles (As It Was, 2022), Sabrina Carpenter (Espresso, 2024), Teddy Swims (Lose Control, 2023), Miley Cyrus (Flowers, 2023), Bruno Mars (Die With A Smile, 2024), The Weeknd (Sacrifice, 2022), Doja Cat (Paint The Town Red, 2023), Benson Boone (In The Stars, 2022), Karol G (Si Antes Te Hubiera Conocido, 2024), Ed Sheeran (Azizam, 2025). Round bonus (nouveautés francophones et scène dance/électro, plus discrètes) : Ava Max (Kings & Queens, 2020), Damiano David (The First Time, 2025), Djo (End Of Beginning, 2022/2024), Aya Nakamura (Baddies, 2025), Angèle (Bruxelles je t'aime, 2021), Alex Warren (Ordinary, 2025), M. Pokora (Reflet, 2025), Ridsa (Me Enamore, 2025), R3HAB (In My Head, 2025), Sound Of Legend (Some Kind Of Kiss, 2023).

**Maillage** : lien réciproque ajouté avec `quiz-musical-annees-2010.html`, complétant la chaîne de navigation 80 → 90 → 2000 → 2010 → 2020.

**Vérifié après build (221 pages, +1 vs §52, aucune erreur)** : comptage des 20 `data-correct="true"` par `data-slug` confirmant zéro doublon, tous les slugs vérifiés contre les fiches réellement générées, aucun lien cassé, parcours complet testé dans le navigateur — score final 20/20 confirmé.

**Bilan de la série (§45-53)** : 5 quiz, 100 questions vérifiées individuellement par recherche web (2 erreurs détectées et corrigées en cours de route : Indochine "La Belle et la Bête" à tort daté années 80 alors que sorti en 2024 ; Bananarama "I Heard A Rumour" initialement daté 1991 alors que sorti en 1987), 13 nouvelles fiches artistes créées au total sur l'ensemble de la série (Baltimora, Fun Fun, Modern Talking, Kim Wilde, Scotch, A-ha, Shalamar, Muriel Dacq, Élégance, Robert Miles, Gala, M People, Corona, Anastacia, Modjo — soit 15 noms, dont 2 doublons de comptage : Muriel Dacq et Élégance appartiennent au même lot que Baltimora etc. au §49).

---

## 54. Correction d'un bug général sur les 5 quiz : la bonne réponse revenait toujours à la même position (2026-08-09)

Le propriétaire a signalé que, dans le round bonus du quiz années 90, la bonne réponse était systématiquement la 4ᵉ proposition — et a demandé de vérifier les autres quiz (80, 2010).

**Diagnostic** : le bug touchait bien les 5 quiz de la série, pas seulement celui signalé. Cause — le script mélange aléatoirement (Fisher-Yates) l'**ordre des questions** à chaque chargement, mais jamais l'ordre des 4 réponses *à l'intérieur* d'une question ; or les fiches `mainQuestions`/`bonusQuestions` ont quasi systématiquement été rédigées avec la bonne réponse écrite en dernier dans le tableau `choices`. Vérification par script sur les 5 fichiers : le round bonus est à **100% en position 4** sur les 5 quiz (80, 90, 2000, 2010, 2020) ; le round principal est également biaisé, moins uniformément (ex. années 80 : 2,4,4,1,4,4,4,4,4,4).

**Correctif appliqué identiquement sur les 5 fichiers** (`quiz-musical-annees-80/90/2000/2010/2020.astro`) : une fonction `shuffleChoices(qEl)` mélange désormais l'ordre des boutons de réponse dans le DOM (Fisher-Yates, ré-append en ordre mélangé) au moment où chaque question est câblée (`wireQuestion`), donc à chaque chargement de page, indépendamment du mélange déjà existant sur l'ordre des questions. Le clic reste basé sur l'attribut `data-correct` de chaque bouton, donc totalement indépendant de sa position — aucun autre changement de logique nécessaire.

**Vérifié après build (221 pages, aucune erreur)** : script de contrôle sur le quiz années 90 confirmant une distribution variée des positions à chaque rechargement (ex. bonus : 3,4,3,1,4,2,4,4,3,3 sur un rechargement, 1,1,4,2,4,1,1,4,3,2 sur un autre) ; parcours réel testé dans le navigateur (build statique servi localement) — clic sur la bonne réponse en position 4 déclenche bien l'avancée automatique avec le bon retour visuel, clic sur une mauvaise réponse déclenche bien le retour rouge + surlignage vert de la bonne réponse, quelle que soit sa position.

---

## 55. Audit externe à 360°, et le lot de corrections qui en découle (2026-08-09)

Le propriétaire a demandé un audit complet du dispositif (site, PWA, réseaux, distribution) sous forme de comité d'experts — marketing, community management, design, SEO senior, médias. Rapport livré en deux versions : une première établie par mesure externe, une seconde corrigée après lecture du code source et réception des données d'audience.

**Quatre constats de la v1 se sont révélés faux** et méritent d'être consignés, parce qu'ils illustrent des pièges de méthode :

- « GA4 chargé sans consentement » — **faux**. `CookieConsent.astro` ne charge `gtag.js` qu'après acceptation explicite, avec « Refuser » à parité visuelle. L'erreur venait d'une mesure faite dans un navigateur où le consentement était déjà mémorisé, doublée d'une confusion entre la *définition* de la fonction `gtag` dans le source et son *exécution*.
- « Page Facebook = profil personnel » — **faux**. L'URL en `profile.php?id=` est aussi celle des Pages professionnelles depuis la « nouvelle expérience Pages » de Meta.
- « `sameAs` absent » — **faux**, il existait sur `RadioStation` ; il manquait seulement sur `Organization`.
- « Aucun événement mesuré » — **faux**, `play_click`, `play_started` et `play_error` existaient déjà.

**Deux préconisations irrecevables**, signalées par le propriétaire : Radioplayer France est réservé aux radios professionnelles disposant d'une fréquence FM ; Radio Garden ne répond plus depuis des mois. Remplacées par **Radio Browser** (`api.radio-browser.info`), base communautaire libre qui alimente des dizaines d'applications tierces — inscription faite le jour même. Un doublon a été créé au passage (la base ne dédoublonne pas par URL de flux, contrairement à l'hypothèse retenue) : un ticket GitLab demande la suppression de `ad2349a3-eaec-4065-a624-0845e03f48e9`, la fiche à conserver étant `c3d37147-cc64-4f54-b8b3-b7b6b8b099f5`.

**Migration Mobirise achevée.** L'ancien site `radio-odyssey.mobirisesite.com` était toujours en ligne, sa page d'accueil en `index, follow` avec un canonical auto-référent, et occupait la position n°1 sur « radio cohérence cardiaque en ligne gratuite » — devant le vrai site. Elle contenait aussi six faux témoignages (dont un nommé « Perferendis Animi », du lorem ipsum resté en place), du texte de gabarit Mobirise, et une date de création erronée (2024 au lieu de 2025). La version gratuite de Mobirise n'autorisant pas les redirections 301, la solution retenue est un `meta refresh` instantané doublé d'un `canonical` pointant vers la page équivalente — traité par Google quasiment comme une 301, à condition de **ne pas y ajouter de `noindex`**, qui annulerait le transfert de signaux. **15 URL sur 16 redirigent** ; la seizième (`/Radio-annees-80-en-ligne.html`, avec un R majuscule) est un fichier orphelin devenu inaccessible dans l'éditeur.

**Corrections de code appliquées** (commit `f314a64`) :

- **Titles des 115 fiches artistes** : le gabarit `« [Artiste] : Remix Gratuit — Radio Odyssey »` promettait un téléchargement inexistant, sur des artistes comme Zazie ou Teddy Swims. Remplacé par `« [Artiste] : les titres diffusés — Radio Odyssey »`.
- **Lecteur RadioKing en charte** : `c=%231e7fcb` (bleu hérité de Mobirise) → `c=%237B2FBE`.
- **`sameAs` factorisé** dans une constante partagée, porté sur `Organization` en plus de `RadioStation`, et complété de 6 à 11 profils (ajout de Deezer, Orange, RadioLine, WeLoveRadio, MyTuner).
- **Grille horaire alignée sur 7 h** en sept endroits : le site annonçait « 6–9H La Matinale » et « 21H–6H Nuit », l'application « 7H–9H » et « 21H–7H ». Le site a été aligné sur l'application (`index.astro`, `navigation.js`, `DayScheduleNav.astro`, `musique-pour-le-reveil.astro`, `musique-pour-la-nuit.astro`).
- **4 redirections héritées** ajoutées à `vercel.json` : `/radio-bien-etre.html` (404 depuis des mois, pointée par l'ancien site), la variante à R majuscule, `/radio-remix-annees-80.html`, `/plan-du-site.html`.

**Données d'écoute obtenues** (RadioKing, 11 juillet – 9 août 2026) — elles manquaient totalement au pilotage jusqu'ici :

| Indicateur | Valeur |
|---|---|
| Durée totale | 725 h (− 36 % vs 30 j précédents) |
| Écoutes | 3 782 (− 26 %) |
| Durée moyenne | 11,5 min |
| Écoutes < 30 s | **35 %** — 58 % durent moins de 2 min |
| Par plateforme | site 8 min · appli **16 min** · Alexa 12 min · TuneIn 23 min · Welove 32 min |
| Supports | 60 % mobile · 10 % enceinte · 4 % bureau · **0 % voiture** |
| Fidélité | Algérie 5,8 écoutes/auditeur · France 2,6 · États-Unis 1,5 |

Le recul s'explique par la fin de campagnes Facebook (l'audience web s'effondre le 26 juillet). Umami montre par ailleurs que Google envoie 436 visiteurs sur 30 jours, mais que **toutes les pages éditoriales cumulées en reçoivent une vingtaine** — le trafic de recherche est un trafic de marque qui atterrit sur l'accueil. Les 221 pages n'ont pas encore commencé à travailler.

**Vérifié en production** : titles des fiches artistes, couleur du lecteur, `sameAs` à 11 profils, grille à 7 h, et redirection effective des 15 URL Mobirise, contrôlées une par une dans le navigateur.

---

## 56. Le site devient installable : service worker, hors-ligne, manifeste (2026-08-09)

Constat de l'audit : `www.radio-odyssey.com` n'enregistrait **aucun service worker**. Les trois conditions d'installabilité sont le manifeste, les icônes et un service worker — les deux premières étaient réunies, pas la troisième. Conséquence : un visiteur arrivé par Google sur une page thématique ne pouvait pas installer l'application ; il devait repérer un lien et changer de domaine. D'où l'écart entre 593 auditeurs sur le site et 81 sur l'appli.

**Fichiers créés** (commit `7008d53`) :

- **`public/sw.js`** — stratégies délibérément conservatrices. *Network-first* sur le HTML : la console d'édition publie souvent, une page en cache qui primerait sur la version en ligne serait un bug, pas une optimisation ; le cache ne sert que de filet. *Cache-first* sur les ressources à empreinte (`/_astro/`, polices, images) dont le nom change à chaque modification. *Stale-while-revalidate* sur le reste. **Aucune interception du cross-origin** : flux RadioKing, lecteur, Umami et GTM passent directement — les toucher ne pourrait que casser la lecture ou fausser la mesure. `CACHE_VERSION` à incrémenter manuellement.
- **`public/hors-ligne.html`** — page de repli entièrement autonome : CSS en ligne, aucune police ni image externe, pour s'afficher sans le moindre réseau. Se recharge seule au retour de la connexion.
- **`icon-192-maskable.png` / `icon-512-maskable.png`** — générées depuis le logo, replacé dans la zone de sécurité Android de 78 %, sur un fond dérivé du logo lui-même (agrandi puis flouté) pour éviter une bordure sombre disgracieuse.

**Fichiers modifiés** : `manifest.json` (ajout de `scope`, `display_override`, catégories, icônes maskables, 3 raccourcis) ; `Layout.astro` (enregistrement après l'événement `load`, pour ne pas concurrencer le démarrage du lecteur — avec 35 % d'écoutes sous 30 secondes, rien ne doit s'ajouter au chemin critique) ; `vercel.json` (`sw.js` en `max-age=0`, sinon une nouvelle version du worker ne parviendrait jamais aux navigateurs déjà installés) ; `robots.txt`.

**Vérifié en production** : service worker actif depuis une page profonde (`/radio-coherence-cardiaque.html`) et non seulement depuis l'accueil, cache `ro-v1-static` créé, page de repli en cache et lisible, lecteur et exercice de cohérence cardiaque intacts. **Testé sur iPhone** par le propriétaire : lancement en plein écran sans barre Safari, et page de repli affichée en mode avion avec wifi coupé.

**Limite connue** : la page de repli est plus pauvre que celle de `app.radio-odyssey.com`, qui garde l'exercice de cohérence cardiaque et le programme accessibles hors ligne. À rattraper avant la fusion.

---

## 57. Lecteur audio natif avec Media Session, en remplacement de l'iframe RadioKing (2026-08-09)

Le chantier identifié par l'audit comme le vrai déblocage d'audience. Deux raisons, dont une découverte en lisant le code.

**Une iframe ne peut pas déclarer de MediaSession.** C'est un document tiers : aucune commande sur l'écran verrouillé, en voiture via Bluetooth ou CarPlay, ni sur montre connectée. Pour une radio dont 60 % de l'écoute est mobile, c'est la fonction la plus structurante qui manquait.

**Et sur mobile, le site ne diffusait aucun son.** `roPlayNow` détectait le mobile et faisait `window.open('https://link.radioking.com/radio-odyssey')` : l'auditeur **quittait le site** pour une page RadioKing externe. Il ne lisait plus les pages, ne voyait plus le menu, ne pouvait plus être invité à installer quoi que ce soit.

**Créé** : `src/components/RadioPlayer.astro` — balise `<audio>` sur le flux direct (`listen.radioking.com/radio/706859/stream/772319`), bouton lecture/pause unifié mobile et ordinateur, titre en cours affiché **même à l'arrêt** (la barre annonce ce qui passe, ce qui est en soi une invitation), Media Session avec pochette, réinterrogation de l'API calée sur la fin réelle du morceau plutôt qu'à intervalle fixe. L'égaliseur décoratif ne s'anime plus que pendant la lecture — une onde qui bouge alors que rien ne joue était un mensonge visuel.

**Garde-fou indispensable** : `roPlayNow(event)` est appelée en `onclick` depuis **95 pages** et depuis `Sidebar.astro`. Son nom et sa signature sont donc conservés à l'identique ; seul le moteur change, la fonction déléguant à `window.roPlayerToggle`. Si le composant ne s'initialise pas, elle retombe sur l'ancien comportement plutôt que de laisser l'auditeur sans rien. De même, si la lecture native échoue (navigateurs intégrés Facebook et Instagram), le lecteur passe en mode secours et le clic suivant ouvre `link.radioking.com` — sans tentative d'ouverture immédiate, qu'un bloqueur de pop-up refuserait puisque le rejet arrive après le geste.

**Trois effets de bord corrigés dans le même lot** :

- `index.astro` et `PageHero.astro` réservaient **190 px** en haut de page pour compenser le débordement de l'iframe (35 px de `margin-top` + 145 px de hauteur réelle, contre 105 px déclarés). Sans iframe, cela aurait laissé un vide de 85 px sous la barre. Passés à `calc(var(--bar-h) + 20px)`.
- `WebviewBanner.astro` calculait sa position en mesurant l'iframe. Le code se dégradait correctement sans elle, mais son commentaire mentait : simplifié.
- Le script tiers `player.radioking.io/scripts/iframe.bundle.js` est supprimé — une dépendance de moins sur le chemin de rendu.

**Corrigé au passage** (commit `959e08a`, séparé) : la couleur du lecteur avait été mise en charte dans `Header.astro` au §55, mais pas dans l'URL de rechargement de `Footer.astro`. Le lecteur s'affichait en violet, puis **repassait au bleu dès le premier clic** sur ordinateur. La vérification du §55 regardait la page au repos, pas après interaction.

**Bilan de code** : 92 lignes supprimées pour 44 ajoutées, hors nouveau composant.

**Vérifié avant livraison** : syntaxe des trois scripts modifiés validée par `node --check`, aucune référence orpheline à l'iframe dans `src/`, cohérence CSS aux deux points de rupture. Le flux accepte un paramètre anti-cache et renvoie bien `audio/mpeg` ; l'API des titres est appelable depuis le domaine. La lecture réelle n'est pas testable en automatisation — elle exige un geste utilisateur authentique — d'où un test manuel indispensable après déploiement, et un `git revert` possible en une minute.

---

## 58. Première analyse d'audience horaire : deux publics, et le creux de midi expliqué (2026-08-09)

Premier travail d'analyse mené sur les données d'écoute réelles plutôt que sur le site. Point de départ : la question restée sans réponse depuis dix-neuf mois — **les séquences de cohérence cardiaque font-elles fuir les auditeurs ?** Dix-huit pages du site et toute la différenciation de la radio reposent sur l'hypothèse inverse, jamais vérifiée.

**Matière analysée** : 26 journées heure par heure (4 juillet – 8 août 2026), relevées sur les graphiques RadioKing, précision ±1 à 2 auditeurs. Les exports CSV de RadioKing ne descendent qu'au jour ; la granularité horaire n'est disponible qu'à l'écran, sur une journée à la fois.

### Ce que l'analyse ne pouvait pas prouver

Le premier croisement — heures avec séquence de 3 min contre heures avec séquence de 1 min contre heures sans — s'est révélé inexploitable : les trois groupes correspondent à des moments de journée différents (matin, après-midi, nuit), le confondant est total. Les comparaisons d'heures voisines montraient bien un motif (11h → 12h : −36 % ; 17h → 18h : −30 %), mais 12h et 18h sont les heures de repas, et trois minutes de séquence se diluent à 95 % dans un seau de soixante minutes.

### Ce qui a tranché : la comparaison semaine / week-end

Hypothèse proposée par le propriétaire : **les auditeurs écoutent au travail**. Testable, et testée en séparant les 15 jours ouvrés des 11 jours de week-end (médianes, robustes aux journées exceptionnelles comme le samedi 8 août et ses 63 auditeurs à 15h).

| | Semaine | Week-end |
|---|---|---|
| **Creux de midi** (11h+14h vs 12h+13h) | **+44 %** | **−12 %** |
| Matin 7h–8h | 3,5 | 2,5 |
| Midi 12h–13h | 5 | 9 |
| Après-midi 14h–17h | 9,2 | 6,5 |
| Soirée 18h–23h | 4,2 | 5 |

**Le creux de midi n'existe qu'en semaine — il s'inverse en pic le week-end.** Or les séquences tournent à l'identique sept jours sur sept. Si elles provoquaient ce creux, il apparaîtrait aussi le samedi.

**Conclusion : le creux de 12h–13h est la pause déjeuner, pas les séquences de cohérence cardiaque.** Cela ne démontre pas qu'elles sont sans effet, mais cela retire la seule pièce à conviction qui le suggérait. L'hypothèse du propriétaire est validée sur le matin (7h–8h nettement plus fort en semaine : rythme de trajet et de prise de poste) et sur le dimanche, plus mauvais jour de la semaine à 9,1 min par session contre 13,0 le samedi.

**Deux profils, deux publics.** En semaine : arrivée au bureau vers 8h, montée jusqu'à 11h, décrochage au déjeuner, longue plage d'après-midi jusqu'à 17h — le vrai pic —, chute à 18h au moment de rentrer. Le week-end : réveil tardif, midi en pic parce qu'on est chez soi, après-midi plus plat, soirée nettement plus soutenue. Écoute domestique, de fond.

### Le vendredi soir se comporte comme un week-end

Le propriétaire a précisé que la tranche **18h–minuit du vendredi, samedi et dimanche** suit déjà une grille distincte : rythme plus soutenu, suppression de la catégorie « Ça s'écoute » (easy listening), base de nouveautés renforcée avec d'anciennes nouveautés des décennies précédentes et des récurrents (nouveautés d'il y a quelques mois). Le vendredi était rangé en « semaine » dans le premier découpage, ce qui masquait l'effet.

| | Soirée 18h–minuit | Après-midi 14h–17h | Ratio soirée/après-midi |
|---|---|---|---|
| Lundi–jeudi (grille standard) | 3,8 | 9,6 | **0,40** |
| Vendredi (grille musclée) | 5,2 | 7,8 | **0,67** |
| Samedi–dimanche (grille musclée) | 5,0 | 6,5 | **0,77** |

Le ratio neutralise le niveau général de la journée. Le vendredi se place à mi-chemin, très loin des lundi-jeudi. **Deux explications indiscernables en l'état** : soit la grille musclée retient mieux, soit le vendredi soir est culturellement un soir de week-end quoi qu'on diffuse. Trois vendredis seulement dans l'échantillon — prudence.

### Trois enseignements pour la programmation

1. **La Matinale est mal calée.** Elle démarre à 7h (3 auditeurs) alors que l'audience de bureau arrive à 8h–9h et culmine à 11h (10 auditeurs). Météo, horoscope et trois séquences de 3 minutes sont investis sur l'heure la plus creuse de la journée éveillée.
2. **Le trou éditorial est à 15h–17h en semaine** — 9 à 11 auditeurs, le socle, et aucun rendez-vous nommé. Créer un format là plutôt que le matin toucherait cinq fois plus de monde pour le même travail.
3. **Le week-end mérite une grille complète, pas seulement le soir.** Midi y est le meilleur moment (9 contre 5 en semaine) et reçoit la programmation standard.

### Deux expériences proposées

- **Grille musclée le jeudi soir pendant un mois.** Si le ratio soirée/après-midi du jeudi passe de 0,40 vers 0,67, c'est la programmation qui agit ; s'il ne bouge pas, c'est le jour. Une seule variable change.
- **Retrait de la séquence de 13h pendant trois semaines**, en comparant l'évolution de 13h à celle de 14h restée inchangée. Seule méthode qui neutralise l'heure du repas, la saison et le jour de la semaine.

**Livrables** : `Radio-Odyssey-Note-Audience-2026-08-09.pdf` (note deux pages), deux graphiques PNG 200 dpi, et le CSV des 26 journées heure par heure avec les médianes — conservés hors dépôt, dans le dossier de travail du propriétaire.

**Limite assumée** : les valeurs horaires proviennent de relevés visuels sur les graphiques RadioKing. Les médianes sur 26 journées absorbent l'essentiel de l'imprécision, mais aucune conclusion ne doit reposer sur un écart de moins de deux auditeurs.

---

## 59. Correctifs de suivi : lecteur iOS, VideoObject, llms.txt, page de série des quiz (2026-08-10 au 12)

Série de correctifs courts, issus soit d'un signalement du propriétaire, soit d'une alerte Search Console.

**Bug du lecteur sur iPhone.** Après un arrêt puis une relance, le lecteur basculait en mode secours et ouvrait l'ancien player RadioKing ; il fallait quitter l'application pour retrouver un fonctionnement normal — signature d'un état en mémoire non réinitialisé. Cause : le démontage du flux (`removeAttribute('src')` + `load()`) émet un événement d'erreur différé, et iOS interrompt la relance avec une `AbortError`. Or `echec()` traitait **toute** erreur comme définitive. Cinq garde-fous ajoutés : `AbortError` ignorée, drapeau `enArret` pour neutraliser l'erreur du démontage, `modeSecours` annulé dès qu'une lecture aboutit, expiration du mode secours après 60 s, et minuteur de 12 s qui revient au repos avec « Connexion trop lente — réessayer » plutôt que de basculer vers RadioKing. Nouvel événement Umami `play_timeout`. **Confirmé corrigé par le propriétaire.**

**`VideoObject` sans `uploadDate`.** La Search Console signalait « 1 élément non valide » sur `radio-coherence-cardiaque.html`. La date a été relevée sur la fiche YouTube de la vidéo (29 juin 2026, 05:34:44) plutôt qu'inventée. Ajout de `uploadDate`, `duration` (PT3M21S), `contentUrl` et `inLanguage` dans `PartnerVideo.astro` — donc correction simultanée sur les trois pages qui utilisent ce composant. La page restait indexée : seul le résultat enrichi vidéo était bloqué.

**Première citation dans un Aperçu IA de Google.** Sur « web radio quiz années 80 », Radio Odyssey est cité aux côtés de Maxi 80 et Nostalgie, avec une description exacte (« quiz musical interactif de 10 questions »). Sur « web radio quiz années 90 », en revanche, pas de citation dans l'Aperçu mais **première position organique**. Différence analysée : sur les années 80 l'IA disposait d'une phrase autonome décrivant l'offre ; sur les années 90 elle a structuré sa réponse en « webradios » d'un côté et « quiz » de l'autre, et la position hybride de Radio Odyssey — une webradio *qui propose* un quiz — n'entrait dans aucune des deux cases.

**`llms.txt` enrichi** de 20 à 28 URL : les cinq quiz, absents alors que ce sont eux qui font citer le site, et les trois pages de classement d'antenne (données de première main). Précision consignée : `llms.txt` n'est pas un standard utilisé par Google — il sert ChatGPT, Claude et Perplexity, pas l'Aperçu IA.

**Page de série des quiz** — `/quiz-musicaux-radio-odyssey.html`, 752 mots. Elle répond à « quels quiz existent ? », question qu'aucune des cinq pages ne traitait, chacune répondant plutôt à « teste-moi ». Balisage `ItemList` de 5 éléments pour décrire explicitement la collection. Maillage réciproque : entrée au menu, sitemap, `llms.txt`, et lien retour depuis les cinq quiz.

**Côté application** (dépôt séparé, déployé par `npx vercel --prod`, sans remote git) : Umami basculé de `cloud.umami.is` vers `eu.umami.is` pour partager le point d'entrée du site, `canonical` vers `app.radio-odyssey.com`, URL Facebook personnalisée. Une tentative de redirection des URL `.vercel.app` via `vercel.json` a échoué deux fois — la condition `has: host` ne s'est pas déclenchée, ni en égalité stricte ni en expression régulière. Fichier retiré. **La voie fiable est le réglage Deployment Protection de l'interface Vercel**, pas une règle écrite à l'aveugle depuis un environnement qui n'a accès ni aux journaux ni à la configuration.

---

## 60. Réduction des menus : 41 % de HTML en moins, ratio de contenu unique multiplié par 1,65 (2026-08-13)

Le chantier identifié comme le plus lourd de l'audit (§55). Jusqu'ici, `MegaNav.astro` (desktop) et le panneau latéral de `Header.astro` (mobile) rendaient chacun **l'intégralité des 91 pages** de `NAV_CATEGORIES`, soit 182 entrées de menu par page HTML.

**Modification** : les deux menus n'affichent plus que les `MENU_APERCU` premières pages de chaque catégorie (constante fixée à 5 dans `navigation.js`), suivies d'un lien « Voir les N pages de la catégorie → » qui annonce explicitement le volume. Pour changer les pages mises en avant, il suffit de réordonner le tableau `pages` de la catégorie — aucun champ supplémentaire à maintenir.

**Contrepartie indispensable** : création de `/plan-du-site.html`, qui liste l'exhaustivité — les 91 pages thématiques par catégorie, les 115 fiches artistes triées alphabétiquement, les fiches découvertes, les pages légales. Lié une seule fois, depuis le pied de page présent sur les 223 pages. C'est le seul endroit du site où les fiches artistes sont listées exhaustivement.

**Gains mesurés** (build complet avant/après, 225 fichiers HTML comparés) :

| | Avant | Après | |
|---|---|---|---|
| Poids HTML moyen | 234 Ko | **138 Ko** | − 41 % |
| Liens par page | 274 | **161** | − 41 % |
| Mots de gabarit | 1 759 | **879** | − 50 % |
| Ratio de contenu unique | 18,7 % | **30,9 %** | **× 1,65** |
| Poids total du site | 51,3 Mo | **30,1 Mo** | − 21,1 Mo |

L'effet est le plus net sur les pages les plus fines : `ecouter-radio-odyssey-en-voiture.html` passe de 13,6 % à 24,1 % de contenu unique, `artiste-madonna.html` de 16,4 % à 28,3 %.

**Vérifications** — build compilé dans une copie isolée du projet avec dépendances Linux, pour ne pas altérer le `node_modules` macOS du propriétaire : 223 pages, aucune erreur. Analyse exhaustive des liens internes du `dist` : **aucun lien cassé**, deux pages sans lien entrant (`console.html` et `hors-ligne.html`, ce qui est voulu), et surtout **aucune page ne dépend uniquement du plan du site** — chacune conserve des liens entrants depuis son hub de catégorie et les blocs « Pages associées ». Ce dernier point était le vrai risque du chantier.

**Détails** : classe `.nav-link-hub` ajoutée au CSS pour distinguer le lien de catégorie dans le panneau mobile ; paramètre de version de `style.css` incrémenté en `?v=20260813a` afin de forcer le rafraîchissement des caches navigateur et CDN.

**Reste à faire sur ce sujet** : la navigation pèse encore 71 Ko sur une page de 155 Ko, soit 46 %, essentiellement à cause des icônes SVG rendues en ligne à chaque entrée. Les remplacer par des symboles `<use>` référençant un sprite unique diviserait encore ce poids — chantier non entrepris.

---

## 61. Silo artistes : désindexation ciblée, croisement avec les quiz, classement réel (2026-08-13)

Dernier des trois chantiers lourds de l'audit (§55). Le plan initial — « enrichir 25 fiches, `noindex` sur les 90 autres, créer des pages d'agrégation » — a été **révisé après examen des données**, sur trois points.

**Les pages d'agrégation existaient déjà.** Six pages couvrent le sujet : artistes diffusés, artistes féminines, styles musicaux, tubes dance, titres les plus diffusés, découvertes. Rien à créer.

**Le critère « les 25 qui font du trafic » était inapplicable.** Aucune fiche artiste ne reçoit de trafic organique (le site entier plafonne à ~15 visiteurs par semaine, §58), et la Search Console ne permet donc aucun classement utile.

**Et la distribution des passages ne sépare rien.** Les 115 fiches vont de 18 à 105 passages, médiane 35 : il n'existe pas de queue d'artistes marginaux. Découper à 25 aurait été arbitraire.

### Le vrai signal de pauvreté : le nombre de titres connus

Une fiche vaut par sa donnée exclusive — la liste des titres réellement diffusés. Le reste (3 `facts`, 1 `why`) suit un gabarit identique partout.

| Titres connus | Fiches | Passages médians |
|---|---|---|
| 1 | **23** | 24 |
| 2 | 15 | 26 |
| 3 | 43 | 34 |
| 4 | 32 | 46 |
| 5 | 2 | 46 |

La corrélation est nette : moins de titres, moins de diffusion. Les 23 fiches à un seul titre n'apportent qu'une ligne d'information propre noyée dans ~350 mots de gabarit — c'est exactement le profil visé par la politique « contenu produit à l'échelle » de Google.

**Décision** : constante `SEUIL_INDEXATION_TITRES = 2` dans `artists.js`. Les fiches sous ce seuil passent en `noindex, follow` — retirées de l'index, mais leurs liens continuent de transmettre leur valeur, et elles restent accessibles depuis `/plan-du-site.html` et les pages d'agrégation. **23 fiches désindexées, 92 conservées.** Passer le seuil à 3 en désindexerait 38, à 1 aucune. Les 23 URL ont été retirées de `public/sitemap.xml` (223 → 200 URL) : une page en `noindex` n'a rien à faire dans un sitemap. **⚠️ Ces deux réglages doivent rester cohérents en cas de changement de seuil.**

### Croisement quiz ↔ artistes

Les cinq quiz désignent leur bonne réponse par le `slug` d'une fiche artiste. On peut donc calculer, pour chaque artiste, dans quel quiz il apparaît et sur quel titre : **90 des 115 fiches sont concernées**, 10 d'entre elles figurant dans deux quiz.

Nouveau module `src/data/quiz-artistes.js` : la correspondance est extraite du **code source des quiz au moment du build** via `import.meta.glob(..., { query: '?raw' })`, jamais recopiée à la main — elle ne peut pas se désynchroniser. Si le format des questions changeait et que l'extraction ne trouvait plus rien, la fonction renverrait un tableau vide et le bloc disparaîtrait simplement des fiches : aucun risque de casse.

Intérêt : c'est une donnée **réelle, différente pour chaque fiche**, et elle relie le silo le plus faible du site au contenu qui lui a valu sa première citation dans un Aperçu IA (§59). Les quiz gagnent 24 à 29 liens entrants chacun.

### Rang de diffusion sur chaque fiche

Chaque fiche indique désormais le nombre de passages de l'artiste et son rang parmi les 115 — donnée propre à Radio Odyssey, qu'aucun autre site ne peut publier. Le schéma `MusicGroup` est complété d'un tableau `track` listant les `MusicRecording` réellement diffusés.

### Correction sur la page d'ensemble

`artistes-diffuses-radio-odyssey.html` présentait ses « artistes phares » en prenant les 10 premiers **de l'ordre du fichier**, pas de l'ordre de diffusion — Shakira, artiste la plus diffusée avec 105 passages, n'y figurait pas. La page affiche maintenant un vrai classement par passages réels, avec le décompte visible et le total (5 109 passages recensés).

### Vérifications

Build compilé dans une copie isolée : 223 pages, aucune erreur. Concordance exacte entre le seuil déclaré et les 23 fiches effectivement en `noindex`. Cohérence sitemap ↔ `noindex` : aucune incohérence dans un sens ni dans l'autre. Aucun lien interne cassé. **Les 23 fiches désindexées restent atteignables** — Baltimora, par exemple, est liée depuis 5 pages. Classement de la page d'ensemble contrôlé ligne à ligne contre les données source.

### Ce qui n'a pas été fait, et pourquoi

**Aucune fiche n'a été enrichie en prose.** Écrire 800 mots sur 25 artistes réels sans vérification produirait exactement le remplissage générique que ce chantier vise à supprimer, avec en prime un risque d'erreurs factuelles qui ruinerait la crédibilité bâtie par les quiz (dont les 100 dates ont été vérifiées une par une, §53). Si ce travail est entrepris, il demande une recherche par artiste — pas une génération.

**Le levier le plus simple reste inexploité** : ajouter des titres dans `artists.js`. Une fiche passant de 1 à 3 titres gagne de la donnée exclusive, sort du seuil de désindexation, et devient éligible aux quiz. C'est une saisie, pas une rédaction — et c'est l'export RadioKing qui la fournit.

> La question de fond — *une fiche vaut-elle mieux qu'un gabarit ?* — est traitée au §62.

---

## 62. Fiches artistes : remplacer le gabarit par de la donnée calculée (2026-08-13)

Le §61 a retiré de l'index les 23 fiches les plus pauvres. Restait la question de fond, valable pour les 92 autres : **une fiche artiste vaut-elle mieux qu'un gabarit dans lequel on a changé le nom ?**

### Ce que la mesure disait

Analyse par empreintes de 6 mots consécutifs sur le HTML construit, corps de page uniquement (hors barre latérale et navigation), sur les 115 fiches. Un segment est dit *singulier* s'il n'apparaît sur aucune autre fiche.

| | HEAD (dernière version publiée) |
|---|---|
| Mots par fiche | 289 |
| Segments singuliers, total | 15 553 |
| Part de contenu singulier | 47,8 % |
| Liens vers d'autres fiches | 3,0 par fiche |

Autrement dit : sur 289 mots, un peu plus de la moitié était rigoureusement identique d'une fiche à l'autre. Les trois `facts` et le `why` sont bien du texte rédigé, mais tout ce qui les entoure — titres de section, phrases d'amorce, questions fréquentes — était strictement recopié 115 fois.

### Le principe retenu

Ne rien écrire qui ne soit **calculé à partir des passages réellement relevés**. Aucune prose ajoutée, aucun fait inventé, aucune variation de formulation destinée à tromper la détection de gabarit. Si une information n'est pas dérivable de `artists.js`, `genres.js` ou du code source des pages de classement, elle n'apparaît pas.

Deux modules nouveaux :

- **`src/data/artist-stats.js`** — rang général, part d'antenne en pourcentage, fréquence hebdomadaire, écart à la moyenne, rang dans la famille de genre, voisins de classement, ex æquo. Source unique : `ARTISTS`. Si un `playCount` change, tout suit.
- **`src/data/top-titres.js`** — croisement avec le top 15 des titres les plus diffusés, extrait du code source de la page **au moment du build** (`import.meta.glob(..., { query: '?raw' })`), sur le modèle de `quiz-artistes.js` (§61). Dix fiches y figurent ; les autres n'affichent rien plutôt qu'une phrase vide.

### Ce qui apparaît maintenant sur une fiche

Un bandeau de quatre indicateurs chiffrés (passages, part d'antenne, rang général, rang dans le registre), puis une phrase de mise en perspective citant l'artiste juste au-dessus, celui juste en dessous, les ex æquo et deux artistes comparables du même registre — **quatre à six liens internes différents sur chaque fiche**. Le bandeau remplace un paragraphe de texte : même donnée, quatre fois moins de mots de liaison.

Deux erreurs de rédaction corrigées au passage :

- Le gabarit écrivait « ce qui **le** place au N<sup>e</sup> rang » sur les 115 fiches, artistes féminines comprises. Plus aucun pronom de genre n'est généré.
- Les ex æquo sont nombreux en bas de classement (cinq artistes à 24 passages). Comparer par position de tableau produisait « juste derrière Shawn Mendes (24) et juste devant Baltimora (24) » pour un artiste à 24 passages : trois fois le même chiffre présenté comme un écart. Le tri distingue désormais strictement au-dessus / à égalité / strictement en dessous, et les ex æquo sont cités **par rotation** — les cinq fiches à 24 passages ne se renvoient plus les deux mêmes noms.

### Ce qui a été retiré

- La phrase d'amorce « Extrait réel de la programmation de Radio Odyssey : », recopiée 115 fois : le titre de section indique déjà combien de titres suivent.
- La phrase « Voir aussi les titres les plus diffusés », recopiée sur 105 fiches : le lien est repris dans le bloc de liens de bas de page, même maillage sans le texte identique.
- La troisième question fréquente, dont la réponse générique était identique partout, porte maintenant une donnée : « X y revient environ 5,6 fois par semaine d'après notre dernier relevé, en deçà de la moyenne du catalogue (10,4). »

### Résultat mesuré

| | HEAD | Après §61 + §62 | |
|---|---|---|---|
| Mots par fiche | 289 | **405** | +40 % |
| Segments singuliers, total | 15 553 | **21 983** | **+41 %** |
| Part de contenu singulier | 47,8 % | **48,0 %** | stable |
| Liens vers d'autres fiches | 3,0 | **7,1** | ×2,4 |

Le point important est la troisième ligne : le volume de contenu propre augmente de 41 %, **sans diluer la densité**. Ajouter du texte fait normalement chuter ce ratio ; ici il ne bouge pas, parce que rien de ce qui a été ajouté n'est recopié d'une fiche à l'autre.

### Vérifications

Build isolé : 225 pages, aucune erreur. 14 209 liens internes vérifiés, **aucune cible introuvable**. Les 200 URL du sitemap existent toutes dans le build et **aucune n'est marquée `noindex`**. Les 115 fiches JSON-LD sont syntaxiquement valides. Toujours exactement 23 fiches en `noindex, follow`, conformément au seuil du §61. Cas limites contrôlés à la main : rang 1 (Shakira, pas de voisin au-dessus), artistes sans famille de genre (bandeau à trois indicateurs), groupe des ex æquo à 24 passages.

### Correction du lecteur : les séquences de cohérence cardiaque

Signalée par les copies d'écran envoyées avant la publication du §61. RadioKing remonte les séquences de respiration sous leur nom de fichier interne — *« Elisabeth Bélot-Grimaud — CC 3 min 5 inspire / 5 expire Nov05bis »*. Ce libellé s'affichait dans la barre du lecteur, mais aussi, via Media Session, sur les écrans verrouillés et les écrans de voiture.

`RadioPlayer.astro` détecte désormais ces séquences (voix de la partenaire, titre commençant par « CC », ou mention inspire/expire) et affiche **« Cohérence cardiaque — Respiration guidée · séquence de 3 min »**, la durée étant lue dans le libellé d'origine. La normalisation s'applique aux trois points d'affichage : barre du lecteur, affichage initial avant lecture, et métadonnées Media Session. Détection vérifiée sur six cas réels, dont trois titres musicaux qui ne doivent pas être capturés.

### Mise à jour de la documentation

Passe de cohérence sur les trois fichiers `.md`, à partir des chiffres relevés dans le build et non de mémoire. Corrigé dans `CLAUDE.md` : « 223 URL au sitemap » (il y en a 200, pour 223 pages générées), `vercel.json` annoncé à 11 règles alors qu'il en compte 10 depuis le retrait de la redirection du §60, `roPlayNow` annoncée sur 95 pages alors qu'elle est appelée depuis 223, et sept composants absents du tableau. Ajouté : les trois modules dérivés du silo artistes, la répartition des fiches par nombre de titres, et une liste de vérifications avant publication — chacune de ses lignes correspond à une régression réellement survenue sur ce projet.

`PROJET_RADIO_ODYSSEY.md` reste le document de référence pour la charte graphique et les horaires de cohérence cardiaque, mais décrit par ailleurs une architecture disparue. Son en-tête porte maintenant un tableau section par section (à jour / périmé), et chaque section périmée un bandeau en propre : une recherche plein texte ne peut plus tomber sur l'ancienne configuration du lecteur ou l'ancien `padding-top` sans voir l'avertissement.

### Ce qui reste

Le levier du §61 est intact et inchangé : **ajouter des titres dans `artists.js` depuis l'export RadioKing**. Une fiche passant de 1 à 3 titres sort du seuil de désindexation et gagne de la donnée exclusive. C'est une saisie, pas une rédaction, et rien de ce qui précède ne la remplace.

---

---

## 63. Le rapport de diffusion contredit le §61 — et ouvre autre chose (2026-08-13)

Trois exports RadioKing couvrant le 1er juillet 2025 → 13 août 2026 : **170 655 passages, 1 180 artistes, 1 828 titres distincts.** C'est la première fois que le site s'appuie sur la programmation complète plutôt que sur un relevé partiel.

### Ce que je répétais depuis le §61 était faux

Aux §61 et §62, et dans `CLAUDE.md`, la même phrase revenait : *« le levier restant est une saisie, pas une rédaction — ajouter des titres depuis l'export RadioKing fait sortir une fiche du seuil »*. Le rapport dit le contraire.

**Dix-sept des vingt-trois fiches désindexées n'ont réellement qu'un titre à l'antenne.**

| artiste | passages | titres distincts |
|---|---:|---:|
| Amy Macdonald | 436 | 1 — *This Is The Life* |
| Djo | 392 | 1 — *End Of Beginning* |
| Bebe Rexha | 322 | 1 — *New Religion* |
| Tame Impala | 272 | 1 — *Dracula* |

Ce n'était pas une lacune de saisie, c'était la programmation. Sur les 38 fiches à un ou deux titres, **12 seulement** gagnent quelque chose. Le seuil du §61 était le bon choix, mais la justification que j'en donnais était erronée, et la première ligne des « prochaines étapes » de `CLAUDE.md` promettait un gain qui n'existait pas.

### Ce que les chiffres du site valaient

Contrôle avant de toucher à quoi que ce soit : les `playCount` en place corrélaient à **0,959** avec les passages réels de juin 2026, à quelques unités près sur tout le haut du classement. Les chiffres publiés depuis le §61 étaient justes.

### Le vrai gisement était ailleurs

Les fiches **riches** étaient sous-documentées. 320 titres saisis, alors que ces mêmes 115 artistes ont réellement diffusé **520 titres distincts**. Dua Lipa : 4 titres sur sa fiche, 11 à l'antenne. Madonna : 4 saisis, 21 diffusés.

### Méthode de dépouillement

Deux règles, appliquées à 170 655 lignes :

- **Une collaboration officielle compte pour chacun des artistes crédités.** *Shaggy feat. Sting* est un vrai disque : il compte pour Sting comme pour Shaggy.
- **Un mashup ne compte pour personne.** *« Dj Allan X Michael Jackson Vs. Tiesto »* n'est le disque d'aucun des deux. Marqueurs retenus : `vs`, `versus`, `X` entre deux noms, ou un DJ en tête d'affiche. 106 lignes écartées sur 170 655.

Un piège évité au passage : couper les noms sur « and » cassait les groupes — *Earth, Wind & Fire* devenait *earth wind* et sortait du catalogue. La coupure ne se fait que sur les marqueurs explicites de featuring.

### Fenêtre de comptage : trois mois, et pourquoi pas douze

Premier essai sur douze mois glissants. Résultat rejeté : **Tame Impala, 6e artiste le plus diffusé aujourd'hui, ressortait 92e sur 115.** Exact sur douze mois, faux comme description de l'antenne — un artiste entré en rotation récemment est écrasé par ceux qui tournent depuis un an. L'écart de rang médian entre les deux fenêtres est de 8 places, mais la queue va jusqu'à 86.

Retenu : **trois mois glissants, du 14 mai au 13 août 2026**, 14 117 passages. Presque autant de titres que sur douze mois (439 contre 466), aucune fiche à zéro, et un classement fidèle au direct. La période est désormais **affichée sur chaque fiche** : un chiffre sans sa fenêtre de mesure n'est pas vérifiable.

### Une erreur de données corrigée

**Kim Wilde — « Cambodia »** figurait sur sa fiche et n'a **jamais été diffusé** en 13,5 mois. Seul titre du fichier dans ce cas. Remplacé par les deux titres réels, ce qui fait au passage repasser la fiche au-dessus du seuil.

À signaler également : **Baltimora (2 passages) et Scotch (7)** ont quasiment quitté l'antenne — leurs fiches annonçaient 24 et 18 passages mensuels.

### Résultat mesuré

| | §62 publié | §63 | |
|---|---|---|---|
| Titres saisis | 320 | **439** | +37 % |
| Mots par fiche | 289 | **427** | +48 % |
| Segments singuliers (6 mots) | 15 553 | **23 843** | **+53 %** |
| Part de contenu singulier | 47,8 % | **49,4 %** | +1,6 pt |
| Fiches désindexées | 23 | **18** | −5 |
| URL au sitemap | 200 | **205** | +5 |

La densité **monte** alors que le volume augmente de moitié : ce qui a été ajouté est de la donnée, pas du texte de liaison.

### Vérifications

Build isolé : 225 pages, aucune erreur. 205 URL au sitemap, toutes présentes dans le build, **aucune en `noindex`**, et aucune fiche indexable absente du sitemap — vérifié dans les deux sens après le double mouvement (6 fiches ajoutées, Gala retirée en repassant sous le seuil). Liens internes : aucun cassé. 115 JSON-LD valides. `lastmod` porté à la date du jour sur les 97 fiches concernées. Aucune mention résiduelle de l'ancienne fenêtre « sur un mois ».

### Ce qui reste, et qui est maintenant chiffré

**50 artistes diffusés n'ont aucune fiche alors qu'ils ont 3 titres distincts ou plus à l'antenne** : Jimmy Somerville (6 titres, 386 passages), Tears For Fears (5), Donna Summer (6), The Cure (4), Eurythmics (4), Lisa Stansfield (4), Tina Turner, Whitney Houston, Supertramp, The Corrs… Chacun ferait une fiche plus solide que les 18 désindexées.

C'est le prochain chantier du silo artistes — et cette fois c'est bien de la rédaction : 3 faits vérifiés et un « pourquoi » par artiste. Pas de génération.

Point secondaire : `titres-les-plus-diffuses-sur-radio-odyssey.astro` annonce toujours un relevé « de janvier à juin 2026 », saisi à la main. Le rapport permettrait de le recalculer sur la même fenêtre de trois mois que les fiches.

---

---

## 64. Douze fiches ouvertes sur les artistes que l'antenne diffusait sans les documenter (2026-08-13)

Suite directe du §63, qui avait chiffré le gisement : des artistes bien installés dans la programmation, sans aucune page sur le site.

### Le chiffre corrigé, d'abord

Le §63 annonçait **50 artistes** à 3 titres distincts ou plus. Ce comptage portait sur 13,5 mois. Recalculé sur **la même fenêtre de trois mois que les fiches** — la seule comparaison honnête — le total tombe à **33**. La cohérence de fenêtre n'est pas un détail : un artiste peut avoir 3 titres sur un an et un seul sur le trimestre en cours.

### Les douze retenues

Choisies sur la profondeur de leur présence à l'antenne, et parce que leurs faits se vérifient :

| artiste | passages | titres | registre |
|---|---:|---:|---|
| R.E.M. | 74 | 3 | Rock |
| Jimmy Somerville | 72 | 6 | Dance / Pop |
| Lisa Stansfield | 70 | 4 | Pop / R&B |
| The Cure | 69 | 4 | Rock |
| The Corrs | 65 | 3 | Pop / Rock |
| Tears For Fears | 64 | 5 | Synthpop / Rock |
| Supertramp | 64 | 3 | Pop / Rock |
| Eurythmics | 60 | 4 | Synthpop / Rock |
| Tina Turner | 58 | 3 | Pop / Rock |
| Donna Summer | 52 | 4 | Dance |
| Duran Duran | 48 | 3 | Synthpop / Rock |
| Abba | 18 | 6 | Pop |

Jimmy Somerville et Abba arrivent avec **six titres chacun** : plus que 111 des 115 fiches existantes.

### Vérification des faits

Aucun fait écrit de mémoire sans contrôle. Les affirmations chiffrées ont été vérifiées une par une avant rédaction :

- *A View To A Kill* (Duran Duran, 1985) est bien **le seul générique de James Bond arrivé n°1 du Billboard Hot 100** — le 13 juillet 1985.
- La reprise de *Don't Leave Me This Way* par les Communards a bien été **le single le plus vendu au Royaume-Uni en 1986**, à 768 500 exemplaires.
- *There Must Be an Angel* est bien **l'unique n°1 britannique** d'Eurythmics, avec le solo d'harmonica de Stevie Wonder.
- Tina Turner a remporté **huit Grammy Awards en compétition** — le chiffre de « douze » qui circule inclut trois entrées au Hall of Fame et un prix de carrière. La fiche dit les deux.
- *Breathless* (The Corrs, 2000) est bien leur **seul n°1 britannique**, coécrit et produit par Mutt Lange.
- *All Around the World* (Lisa Stansfield, 1989) : **n°1 au Royaume-Uni, 3e du Billboard Hot 100**.
- *Last Dance* : l'Oscar de la meilleure chanson originale est allé à **Paul Jabara, son auteur** — pas à Donna Summer, qui l'interprétait. La fiche le formule correctement.

Deux précisions factuelles que le gabarit aurait laissé passer : *Cannonball* n'est pas de l'album *Breakfast in America* mais de 1985, après le départ de Roger Hodgson ; et Robert Smith est le seul membre de The Cure présent sur tous les albums.

### Ce que ça change

| | §63 | §64 |
|---|---|---|
| Fiches artistes | 115 | **127** |
| Fiches indexées | 97 | **109** |
| Pages générées | 223 | **235** |
| URL au sitemap | 205 | **217** |
| Titres à l'antenne documentés | 439 | **487** |

Les nouvelles fiches s'insèrent **sans une ligne de code** : la route dynamique, le classement, les voisins, le rang par famille de genre et le plan du site les prennent en charge automatiquement. Elles se lient d'ailleurs entre elles dès le premier build — la fiche Tears For Fears cite Supertramp comme ex æquo, The Corrs au-dessus, The Cure et Eurythmics dans le même registre.

### Vérifications

Build isolé : 237 pages, aucune erreur. 217 URL au sitemap, aucun doublon, toutes présentes dans le build, **aucune en `noindex`**, aucune fiche indexable absente du sitemap. Aucun lien interne cassé. 127 JSON-LD valides. Les 12 nouveaux genres tombent tous dans une famille existante de `genres.js` — sans quoi le rang par registre serait resté vide.

### Ce qui reste

**21 artistes** du même gisement attendent leur fiche. Par ordre de diffusion : Helena (242 passages), Marine (172), Tom York (105), Imagination, Santa, Imagine Dragons, Fine Young Cannibals, Ellie Goulding, Emmanuel Moire, Joe Cocker, Chris Rea, Level 42, Valerie Dore, Texas, Zaz, Real McCoy, Rod Stewart, The Beatles, Delegation, Rick Astley, Kool & The Gang.

⚠️ Huit d'entre eux sont des artistes actuels — Helena, Marine, Tom York, Santa, Emmanuel Moire, Zaz, Ellie Goulding, Imagine Dragons. **Leurs faits demandent une vérification en ligne, pas une rédaction de mémoire.** C'est précisément le cas où une fiche fausse coûterait plus cher que pas de fiche du tout.

---

---

## 65. Les vingt fiches restantes, et deux choses qu'on ne pouvait pas voir avant (2026-08-13, nuit)

Achèvement du gisement ouvert au §63. Sur les 21 artistes restants, **20 ont désormais une fiche**. Le vingt-et-unième est traité plus bas — il ne s'agit pas d'un oubli.

### Treize fiches au répertoire installé

Imagination, Fine Young Cannibals, Joe Cocker, Chris Rea, Level 42, Valerie Dore, Texas, Real McCoy, Rod Stewart, The Beatles, Delegation, Rick Astley, Kool & The Gang.

Même méthode qu'au §64 : chaque affirmation chiffrée vérifiée avant rédaction. Ce que la vérification a rapporté :

- **Valerie Dore** est le nom de scène de Monica Stucchi, mais sur les premiers disques du projet — dont *The Night* (1984) — **la voix entendue est celle de Dora Carofiglio**. Stucchi en était le visage avant d'en devenir la chanteuse. Une fiche écrite de mémoire aurait attribué le chant à la mauvaise personne.
- **Delegation** : *Oh Honey* est monté 6e au classement R&B du Billboard, pas au Hot 100 général.
- **Level 42** : *Lessons in Love* est leur meilleur classement britannique, 3e — et non un numéro 1, comme on pourrait le supposer d'un titre aussi connu.
- **Real McCoy** : *Another Night* sort en Europe en 1993 mais n'atteint la 3e place américaine qu'après sa sortie aux États-Unis en 1994, où il reste plus de quarante-cinq semaines au classement.
- **Texas** doit son nom au film *Paris, Texas* de Wim Wenders ; le groupe se forme en 1986 mais son premier single ne sort qu'en janvier 1989.

### Sept fiches d'artistes actuels

Helena, Marine, Santa, Imagine Dragons, Ellie Goulding, Zaz, Emmanuel Moire. Ceux-là ont demandé une recherche en ligne artiste par artiste — aucun fait écrit de mémoire.

**Helena entre directement au 12e rang des 147 fiches**, avec 242 passages. C'était le plus gros trou du catalogue : la douzième artiste de l'antenne n'avait pas de page.

### Une erreur d'étiquetage dans la médiathèque

Le rapport crédite **Emmanuel Moire** de *« L'assasymphonie »*. Vérification faite : ce titre est de **Florent Mothe**, tiré de *Mozart, l'opéra rock* (2009). Emmanuel Moire, lui, vient du *Roi Soleil*. Les deux comédies musicales sont contemporaines, la confusion est banale — mais elle est dans les métadonnées du fichier, donc elle s'affiche à l'antenne, sur le lecteur et sur les écrans de voiture.

La fiche ne retient que ses deux titres réels, ce qui la fait passer de 3 à 2 titres. **Le fichier est à corriger dans le manager RadioKing** ; tant qu'il ne l'est pas, chaque nouveau dépouillement réintroduira l'erreur.

Portée du problème : 1 828 titres distincts ont été dépouillés, aucune vérification systématique des attributions n'est possible à cette échelle. Celle-ci n'a été repérée que parce qu'un fait connu contredisait la donnée. **Il y en a probablement d'autres.**

### Une fiche volontairement non écrite : Tom York

105 passages, trois titres — *Sunscreen*, *I Can't Stay*, *Close To Me*. Les sources disponibles se limitent à des pages de plateformes : un artiste basé à Paris, des singles sortis en 2025, un album *Close to Me* en 2024. Rien qui permette d'écrire trois faits vérifiés.

S'y ajoute un risque propre : **« Tom York » est à une lettre de « Thom Yorke », le chanteur de Radiohead.** Une fiche mal étayée sur ce nom attirerait des visiteurs cherchant l'autre, et publierait des affirmations invérifiables sur un artiste vivant. Les deux sont à éviter.

La question est renvoyée à Frédéric, qui connaît peut-être l'artiste — auquel cas les *Découvertes Radio Odyssey* seraient un meilleur cadre qu'une fiche du catalogue.

### Résultat

| | §64 | §65 | |
|---|---|---|---|
| Fiches artistes | 127 | **147** | +20 |
| Fiches indexées | 109 | **129** | +20 |
| Pages générées | 235 | **255** | +20 |
| URL au sitemap | 217 | **237** | +20 |
| Titres documentés | 487 | **549** | +62 |

Les 18 fiches désindexées n'ont pas bougé : les nouvelles arrivent toutes avec au moins deux titres.

### Vérifications

Build isolé : 257 pages, aucune erreur. 237 URL au sitemap, aucun doublon, toutes présentes dans le build, aucune en `noindex`, aucune fiche indexable absente du sitemap. Aucun lien interne cassé. 147 JSON-LD valides. Un genre corrigé avant publication : Ellie Goulding avait été saisie en « Pop / Électro », libellé que `genres.js` ne connaît pas — la fiche serait sortie sans rang de registre. C'est « Électro / Pop » qu'il fallait écrire.

### Piste ouverte par Frédéric : des quiz sur l'univers de la radio

Idée soumise le soir même : des quiz construits non plus sur les décennies, mais sur ce que le site publie de sa propre antenne. Faisabilité étudiée dans la foulée, à partir des seules données existantes.

La matière est là, et elle est **déjà structurée** :

| Type de question | Volume disponible |
|---|---|
| « De quel pays vient X ? » | 147 questions, 27 pays comme distracteurs |
| « Lequel de ces titres passe réellement à l'antenne ? » | 549 titres réels |
| « Quel artiste est le plus diffusé ? » | classement recalculé à chaque build |
| « Combien de titres de X ? » | 113 fiches assez fournies |

L'intérêt est double. D'abord, **aucune rédaction** : les questions se génèrent depuis `artists.js`, comme `quiz-artistes.js` le fait déjà en sens inverse. Ensuite, et surtout, ce serait le premier contenu du site dont **Radio Odyssey est le sujet** — un quiz auquel personne d'autre au monde ne peut répondre, et qui ramène vers les 147 fiches.

Deux réserves à examiner avant de construire : un quiz dont les réponses changent à chaque build ne peut pas être partagé (« j'ai eu 8/10 » ne veut plus rien dire la semaine suivante), et les cinq quiz par décennie existants sont déjà ce qui a valu au site sa première citation dans un Aperçu IA — il faudrait vérifier qu'un sixième format ne les cannibalise pas.

---

---

## 66. Préciser les faits pour rendre les fiches interrogeables — lot 1 (2026-08-14)

Décision de Frédéric : avant de construire les quiz sur l'univers de la radio, remplir le réservoir. Les quiz ne sont pas un contenu à côté des fiches, ils en sont le sous-produit — mais seulement si les faits sont **datés et vérifiables**.

### Ce que la mesure disait

Sur 441 faits rédigés, seuls **133 portaient une information exploitable comme réponse** : une année précise, un nom propre, une récompense. Et la répartition était très inégale.

| | 0 fait datable | 1 | 2 | 3 |
|---|---:|---:|---:|---:|
| les 115 fiches d'origine | **52** | 59 | 4 | 0 |
| les 32 fiches des §64-65 | 0 | 5 | 20 | 7 |

Les fiches d'origine disaient *« active depuis le début des années 1980 »*, *« révélée à la fin des années 2010 »*, *« carrière lancée dans les années 1990 »*. Vrai, mais sans prise : aucune question ne peut en sortir, et aucun lecteur n'y apprend rien.

Deuxième défaut, plus gênant : sur la plupart de ces fiches, **le troisième fait parlait de Radio Odyssey** — *« un des artistes les plus diffusés sur l'antenne »*. Depuis le §62, cette information figure déjà dans le bandeau de chiffres, calculée et datée. La répéter en prose consommait un tiers de l'espace éditorial pour redire ce que la page affiche deux blocs plus bas.

### Lot 1 : les vingt fiches les plus diffusées

David Guetta, Madonna, Shakira, Gims, Bruno Mars, Tame Impala, Teddy Swims, Alex Warren, Justin Bieber, Mylène Farmer, Zazie, Ed Sheeran, Ariana Grande, Lady Gaga, Sound Of Legend, Pascal Obispo, Taylor Swift, Jennifer Lopez, Sting, Jérémy Frérot.

Soixante faits réécrits, chacun vérifié avant d'être posé.

**Une erreur corrigée :** la fiche Alex Warren datait *« Ordinary »* de **2024**. Le titre est sorti le **7 février 2025**, et il est resté dix semaines en tête du Billboard Hot 100. C'est la deuxième erreur factuelle trouvée dans les fiches d'origine, après *« Cambodia »* de Kim Wilde, jamais diffusé (§63).

**Ce que la vérification a rapporté**, et qui fera de bonnes questions :

- Le nom de scène de **Teddy Swims** est un acronyme : *Someone Who Isn't Me, Sometimes*. Et *« Lose Control »* détient le record de longévité au Billboard Hot 100, avec **112 semaines** de présence.
- Le surnom de **Sting** vient d'un pull rayé jaune et noir qui le faisait ressembler à une abeille.
- Le premier album de **Jennifer Lopez**, *On the 6* (1999), doit son nom à la ligne de métro qu'elle prenait pour rejoindre Manhattan.
- Les albums d'**Ed Sheeran** portent tous un symbole mathématique : +, ×, ÷, = puis −.
- **Zazie** a été mannequin une dizaine d'années avant la musique, et a reçu la Victoire de la révélation féminine en 1993.
- **Mylène Farmer** est née au Québec, à Pierrefonds, et non en France.
- **Jérémy Frérot** est passé par la troisième saison de The Voice avant de former Fréro Delavega, dont le premier album fut numéro 1 en 2014.

### Résultat du lot

| | avant | après |
|---|---:|---:|
| Faits datables, toutes fiches | 133 | **175** |
| Fiches sans aucun fait datable | 52 | **38** |

Les vingt fiches du lot passent de 0,2 à 2,7 faits datables en moyenne. Il reste **95 fiches d'origine** à reprendre, par lots de vingt.

### Vérifications

Build isolé : 257 pages, aucune erreur. 237 URL au sitemap, aucune absente du build, aucune en `noindex`, aucune fiche indexable hors sitemap. Aucun lien interne cassé. 147 JSON-LD valides. Toujours 18 fiches désindexées — le lot ne touche qu'aux `facts`, ni aux titres ni aux passages.

---

---

## 67. Précision des faits — lot 2 (2026-08-14)

Fiches classées 21e à 40e par diffusion : Angèle, Tove Lo, Christophe Willem, Indochine, Soprano, Ofenbach, Calvin Harris, Alicia Keys, Dua Lipa, Coldplay, Bebe Rexha, The Weeknd, Jean-Jacques Goldman, Mika, Katy Perry, Michael Jackson, Harry Styles, Miley Cyrus, Christophe Maé, Djo.

### Une troisième erreur factuelle

La fiche **Ofenbach** présentait le duo comme formé de « Louis Slipper et César Denis Bernard ». Les deux membres sont **Dorian Lauduique et César de Rummel**. Le second prénom était juste, le reste inventé de bout en bout — c'est le profil typique d'une donnée hallucinée, et elle était en ligne depuis la création de la fiche.

Récapitulatif des erreurs trouvées dans les 115 fiches d'origine depuis le §63 :

| fiche | erreur | §  |
|---|---|---|
| Kim Wilde | « Cambodia » listé, jamais diffusé en 13,5 mois | 63 |
| Alex Warren | « Ordinary » daté de 2024 au lieu de 2025 | 66 |
| Ofenbach | membres du duo inventés | 67 |

Trois erreurs sur quarante fiches vérifiées. **Le taux est trop élevé pour considérer les 75 fiches non encore reprises comme fiables.**

### Ce que la vérification a rapporté

Deux faits se répondent d'une fiche à l'autre, ce qui n'était pas cherché :

- **Tove Lo** a coécrit *« Love Me Like You Do »* pour **Ellie Goulding** — deux fiches du site, dont la seconde a été créée au §65.
- **Katy Perry** est la seule artiste, avec **Michael Jackson**, à avoir placé cinq singles d'un même album en tête du Billboard Hot 100. Elle avec *Teenage Dream* (2010), lui avec *Bad* (1987). Personne depuis.

Ce type de croisement fera de meilleures questions qu'une date isolée, et il relie les fiches entre elles.

Autres trouvailles utilisables : *« Bleta »*, le prénom de naissance de **Bebe Rexha**, signifie « abeille » en albanais ; **Calvin Harris** a placé huit singles du seul album *18 Months* dans le top 10 britannique ; **Christophe Willem** doit son surnom de « tortue » à sa tessiture de contre-ténor ; *« End of Beginning »* de **Djo** est sorti en 2022 et n'est devenu un succès qu'au début de 2024.

### Résultat cumulé

| | avant lot 1 | après lot 1 | après lot 2 |
|---|---:|---:|---:|
| Faits datables | 133 | 175 | **217** |
| Fiches sans aucun fait datable | 52 | 38 | **27** |

Il reste **75 fiches d'origine** à reprendre, soit environ quatre lots.

### Vérifications

Build isolé : 257 pages, aucune erreur. 237 URL au sitemap, aucune absente, aucune en `noindex`, aucune fiche indexable hors sitemap. Aucun lien interne cassé. 147 JSON-LD valides. 18 fiches désindexées, inchangé — le lot ne touche qu'aux `facts`.

---

---

## 68. Précision des faits — lots 3 à 5, chantier terminé (2026-08-14)

Reprise des 75 fiches restantes, en trois lots : 41-60, 61-80, puis les 35 dernières. **Les 147 fiches du catalogue portent désormais des faits vérifiés.**

### Une quatrième erreur

La fiche **Bananarama** datait la formation du trio de 1981. Sara Dallin, Keren Woodward et Siobhan Fahey se sont réunies en **1979**. Bilan des erreurs trouvées dans les 115 fiches d'origine :

| fiche | erreur | § |
|---|---|---|
| Kim Wilde | « Cambodia » listé, jamais diffusé | 63 |
| Alex Warren | « Ordinary » daté de 2024 au lieu de 2025 | 66 |
| Ofenbach | membres du duo inventés | 67 |
| Bananarama | formation datée de 1981 au lieu de 1979 | 68 |

Quatre erreurs sur 115 fiches. Aucune n'était détectable sans vérification pièce par pièce.

### Ce que le chantier a mis au jour

Trois faits corrigent une attribution que le public tient pour acquise, et feront d'excellentes questions :

- La voix de *« Tarzan Boy »* (**Baltimora**) n'est pas celle de Jimmy McShane, qui apparaît dans le clip, mais celle de **Maurizio Bassi**, producteur du morceau.
- Sur l'enregistrement original de *« The Rhythm of the Night »* (**Corona**), c'est **Giovanna Bersola** qui chante, pas Olga Souza, présentée comme l'interprète.
- **Jeffrey Daniel**, membre de **Shalamar**, a popularisé le *backslide* dont Michael Jackson tirera le moonwalk — les deux artistes ont une fiche sur le site.

Trois autres, sur l'intention derrière un morceau :

- *« Children »* de **Robert Miles** a été écrit dans un but précis : donner aux DJ un morceau apaisant à jouer en fin de soirée, pour réduire les accidents de la route au retour.
- *« September »* d'**Earth, Wind & Fire** s'ouvre sur le 21 septembre, date choisie uniquement parce qu'elle sonnait bien.
- Les dix-huit morceaux de *Play*, de **Moby**, ont tous été cédés à la publicité ou au cinéma — une première à cette échelle.

Et quelques origines de noms : **Bob Sinclar** vient d'un personnage du *Magnifique* ; **Stromae** est le verlan de « maestro » ; **Avicii** désigne le plus bas niveau de l'enfer bouddhiste ; **Dario G** porte le nom de l'entraîneur du club de football de Crewe.

### Résultat du chantier complet

| | départ | lot 1 | lot 2 | lots 3-5 |
|---|---:|---:|---:|---:|
| Faits datables | 133 | 175 | 217 | **341** |
| Fiches sans aucun fait datable | 52 | 38 | 27 | **1** |
| Faits auto-référents (« diffusé sur l'antenne ») | ~100 | — | — | **0** |

Une seule fiche reste sans fait daté : **Sound Of Legend**, projet dance italien dont aucune source fiable ne donne ni date de formation ni discographie établie. Rien n'a été inventé pour combler la case.

Effet secondaire notable : la disparition des faits auto-référents. Sur la plupart des fiches d'origine, le troisième fait redisait en prose ce que le bandeau de chiffres affiche depuis le §62 — un tiers de l'espace éditorial consacré à une redite.

### Le réservoir pour les quiz

341 faits datés, 147 fiches, dont plusieurs se répondent d'une fiche à l'autre — Tove Lo et Ellie Goulding, Katy Perry et Michael Jackson, Shalamar et Michael Jackson. De quoi construire **trois à quatre quiz de dix questions**, sur le modèle des cinq quiz par décennie existants, avec des réponses immuables : une date, un nom, un lieu.

C'est le chantier suivant.

### Vérifications

Build isolé : 257 pages, aucune erreur. 237 URL au sitemap, aucune absente, aucune en `noindex`, aucune fiche indexable hors sitemap. Aucun lien interne cassé. 147 JSON-LD valides. 18 fiches désindexées, inchangé — les lots ne touchent qu'aux `facts`.

---

---

## 69. Trois quiz sur l'univers de la radio (2026-08-14)

Idée de Frédéric, posée le 13 au soir : exploiter la matière des fiches autrement, avec des **réponses immuables** — une date, un nom, un événement terminé. Le §68 avait rempli le réservoir ; il restait à le verser.

### La contrainte qui a tout décidé

Ma première étude (§65) partait des statistiques : *« quel artiste est le plus diffusé ? »*, *« combien de titres de X ? »*. Frédéric a corrigé le tir, et il avait raison : un quiz dont les réponses changent à chaque build **ne se partage pas**. Dire « j'ai eu 8/10 » ne veut plus rien dire la semaine suivante, et un moteur qui cite la page risque de citer une réponse périmée.

Les trois quiz ne contiennent donc **aucune donnée de programmation**. Uniquement des faits acquis.

### Un moteur, au lieu de cinq copies

Les cinq quiz par décennie embarquent chacun leur propre copie du même JavaScript — environ 180 lignes, avec le préfixe d'identifiant écrit en dur (`quiz80Init`, `quiz90Init`…). Une correction de comportement demandait cinq modifications à la main.

Le moteur est désormais isolé dans **`src/components/QuizBlock.astro`** : mélange des questions et des réponses, round bonus débloqué au sans-faute, verdicts paramétrables. Il se repère par `data-quiz` sur le conteneur, donc plusieurs quiz pourraient coexister sur une page.

**Les cinq pages existantes n'ont pas été touchées.** Elles fonctionnent ; les réécrire ferait courir un risque pour un gain nul. Le composant sert aux quiz créés à partir d'aujourd'hui.

### Les trois quiz

| page | thème | exemple de question |
|---|---|---|
| `/quiz-noms-artistes-radio-odyssey.html` | l'origine des noms de scène | *Quel chanteur doit son surnom à un pull rayé jaune et noir qui le faisait ressembler à une abeille ?* |
| `/quiz-records-radio-odyssey.html` | records et premières fois | *Quel groupe signe le seul générique de James Bond arrivé n°1 du Billboard Hot 100 ?* |
| `/quiz-coulisses-artistes-radio-odyssey.html` | les coulisses des titres | *De quel projet italien la voix du disque n'est-elle pas celle de l'homme qui apparaît dans le clip ?* |

10 questions + 10 bonus chacun, soit **60 questions**. Chaque artiste n'est bonne réponse qu'une fois par quiz — 20 artistes distincts par page, 60 fiches sollicitées au total.

### Le croisement se fait tout seul

`data/quiz-artistes.js` a été étendu pour reconnaître les deux formats : `track:` pour les quiz par décennie, `enonce:` pour les nouveaux. Les trois quiz sont donc apparus **sans aucune saisie** sur les fiches des artistes concernés, qui passent de 90 à **100 fiches** portant un bloc quiz.

Sur la fiche Michael Jackson, par exemple, on lit maintenant les trois d'un coup : *« Billie Jean »* pour les années 80, *« Earth Song »* pour les années 90, et *« Quel artiste signe l'album le plus vendu de tous les temps ? »* pour le quiz records.

### Un piège rencontré, et le garde-fou posé

La génération automatique des trois pages a produit `correct: "slug"` avec des guillemets doubles, là où le projet utilise des apostrophes. L'expression d'extraction ne trouvait plus rien : **le bloc quiz disparaissait des 147 fiches sans le moindre message d'erreur.** Le build passait, la page s'affichait, seul le croisement était mort.

Deux corrections : les fichiers repassés à la convention du projet, et l'expression rendue tolérante aux deux écritures. Une extraction silencieuse est un mauvais point de rupture — mieux vaut qu'elle accepte large.

### Ce que ça change

| | avant | après |
|---|---:|---:|
| Quiz sur le site | 5 | **8** |
| Questions au total | 100 | **160** |
| Fiches artistes portant un bloc quiz | 90 | **100** |
| Pages générées | 255 | **258** |
| URL au sitemap | 237 | **240** |

La page hub `/quiz-musicaux-radio-odyssey.html` présente désormais les deux familles séparément, et son balisage `ItemList` couvre les huit.

### Pourquoi ça compte

C'est le premier contenu du site **dont Radio Odyssey est le sujet**, et non le diffuseur. Les cinq quiz par décennie interrogent la culture musicale générale ; ceux-là interrogent ce que le site a établi lui-même, fiche par fiche. Aucun autre site ne peut produire les mêmes questions, parce que personne d'autre n'a fait le travail de vérification des §64 à §68.

### Vérifications

Build isolé : 260 pages, aucune erreur. 240 URL au sitemap, aucun doublon, aucune absente du build, aucune en `noindex`. Aucun lien interne cassé. JSON-LD valides sur l'ensemble du site. Les trois pages rendent bien 20 questions, 20 bonnes réponses et 100 propositions chacune. Une icône inexistante (`patch-question`) a été rattrapée par le contrôle de `Icon.astro`, qui échoue au build plutôt que d'afficher un trou.

---

### Correction du lendemain : titres, sous-titres, et un bug d'attributs

Deux retours de Frédéric, tous deux justifiés.

**Les titres ne disaient pas la règle du jeu.** « D'où viennent leurs noms ? », « Records et premières fois », « Les coulisses des titres » : jolis, mais on ne sait pas ce qu'on doit faire. Les cinq quiz par décennie, eux, respectaient le principe — « Quiz Musical Années 80 » se comprend seul. Les trois pages deviennent :

- **Quiz des noms de scène : à qui appartient ce surnom ?**
- **Quiz des records : qui détient cet exploit ?**
- **Quiz des coulisses : qui se cache derrière ce titre ?**

Le mot « quiz » ouvre, le thème suit, la question pose la règle : on cherche un artiste.

**Le sous-titre parlait au concepteur, pas au joueur.** « Des réponses qui ne changeront pas : une date, un nom, un record acquis » répondait à un risque de conception — un quiz bâti sur des chiffres d'écoute donnerait un score incomparable d'un mois à l'autre. Vrai, mais personne n'arrive sur un jeu en se demandant si les réponses vont bouger. Remplacé par un aperçu du contenu : « Un pull rayé, un roman du XIXᵉ siècle, un entraîneur de football : 20 noms de scène à attribuer. »

**Et un bug que ce retour a mis au jour.** Le gabarit de génération posait quatre attributs sans guillemets : `title=Quiz : d'où viennent les noms d'artistes ?`. Astro tronquait la valeur au premier espace. Les trois pages étaient donc **en ligne avec `<title>` = « Quiz » et `<h1>` = « D'où »**. Le build passait, aucun avertissement. Corrigé sur les trois pages.

Leçon reprise dans les vérifications avant publication : **contrôler qu'aucun `<title>` du build ne fait moins de trois mots**. C'est un test à une ligne qui aurait attrapé la régression.

---

---

## 70. La base d'abonnés push n'existe pas — la fusion de l'appli est débloquée (2026-08-14)

Un courriel d'Upstash signale que la base `radio-odyssey-push` n'a reçu aucun trafic depuis des semaines et sera archivée.

### Ce que cette base contient

Les abonnements aux notifications push de `app.radio-odyssey.com`, stockés dans un ensemble Redis sous la clé `push_subscriptions`. Deux endpoints s'en servent : `api/subscribe.js` (enregistre à l'acceptation) et `api/send.js` (envoi groupé depuis `admin.html`). Le site `www` n'y touche pas.

### Le chiffre

`SCARD push_subscriptions` → **1**.

Un abonné. Selon toute vraisemblance, le téléphone de Frédéric le jour du test.

### Ce que ça change

Depuis le §57, `CLAUDE.md` justifiait le maintien de deux PWA distinctes par cette base : les abonnements push sont liés à une origine et ne se transfèrent pas d'un domaine à l'autre. C'est exact techniquement. Sauf qu'on protégeait un abonné.

**La fusion de l'appli vers `www` n'a plus d'obstacle.** Elle reste au programme (point 9), l'exécution est simplement reportée.

Décisions prises :

- **Ne pas payer, ne pas maintenir la base en vie.** L'archivage sauvegarde les données et permet de les restaurer ; il n'y a rien à sauver. À noter pour plus tard : chez Upstash, un `PING` ne compte pas comme activité — seule une opération de données réinitialise le compteur d'inactivité de quatorze jours.
- **Si des notifications push reviennent un jour, ce sera sur `www`**, et seulement avec un programme éditorial défini.

### Le vrai enseignement

La fonction est en place depuis des mois et n'a recruté personne. Ce n'est pas un problème de plateforme, c'est un problème de proposition : soit le bouton d'abonnement est invisible, soit ce qu'il promet n'intéresse pas. Reconstruire le même dispositif ailleurs sans répondre à cette question donnerait le même résultat.

C'est aussi une leçon de méthode. Une contrainte structurante — « on ne peut pas fusionner à cause des abonnés push » — a orienté l'architecture du projet pendant des mois sans que personne n'aille compter les abonnés. La vérification a pris dix secondes.

---

---

## 71. Les quiz étaient invisibles depuis le site (2026-08-14)

Remarque de Frédéric sur l'ordre d'apparition des jeux. Vérification faite sur le build : **la page d'accueil ne contenait aucun lien vers un quiz.** Aucun. 111 pages du site pointaient vers le hub — les fiches artistes surtout — mais pas l'accueil.

Pire, dans le méga-menu les huit quiz occupaient les positions 17 à 25 sur 29 dans « Musique & Énergie ». Le menu n'affichant que les cinq premières entrées depuis le §60, **ils étaient invisibles depuis n'importe quelle page**. Seuls chemins restants : Google, ou le plan du site.

D'où un paradoxe qu'on n'avait pas vu : `/quiz-musical-annees-80.html` est la 3ᵉ page la plus consultée du site alors qu'aucun lien interne ne la met en avant. Elle ne vit que du référencement.

### Deux corrections

**Un bandeau sur l'accueil**, placé après celui de la cohérence cardiaque, listant les huit quiz en pastilles cliquables. Traitement volontairement sobre — fond blanc, bordure fine, une ligne de titre — parce que les deux encarts qui précèdent sont déjà des bandeaux à dégradé pleine largeur : un troisième aurait fait mur. L'accueil passe de **0 à 9 liens** vers les quiz.

**« Tous nos Quiz Musicaux » passe de la 17ᵉ à la 5ᵉ place** de « Musique & Énergie », donc dans les entrées visibles du menu. « Pour Faire du Sport » recule d'un rang et reste accessible par le hub.

Le hub plutôt que le quiz années 80 en direct : même coût — une place de menu — mais l'entrée ouvre sur les huit au lieu d'un seul.

### Résultat

| | avant | après |
|---|---:|---:|
| Liens vers un quiz depuis l'accueil | 0 | **9** |
| Pages liant vers le hub des quiz | 111 | **258** sur 260 |

Le hub est désormais lié depuis presque tout le site, puisqu'il est dans le méga-menu présent sur chaque page.

### Vérifications

Build isolé : 260 pages, aucune erreur, aucun lien cassé, JSON-LD valides, aucun titre tronqué. Accueil à 162 Ko, contre 155 avant — le bandeau coûte 7 Ko, dont l'essentiel en CSS mutualisé.

---

*Dernière mise à jour : 2026-08-14, mise en avant des quiz (§71).*

---

## 72. E-E-A-T sur les 18 pages bien-être, et instrumentation des événements manquants (2026-08-16)

Deux chantiers du même lot, tous deux tirés des « Prochaines étapes » de CLAUDE.md.

### E-E-A-T (zone YMYL)

Avant ce lot, les 18 pages « Bien-être & Santé » avançaient des effets (stress, sommeil, concentration) sans auteur nommé, sans date de révision et sans source externe — trois signaux que Google cite explicitement dans ses Quality Rater Guidelines pour juger la fiabilité d'une page de santé.

**Décision d'attribution** (validée avec le propriétaire avant d'écrire quoi que ce soit) : Elisabeth Bélot-Grimaud, Docteure en psychologie cognitive et partenaire de la radio, n'est créditée comme relectrice que sur les pages où elle est réellement impliquée. Lui prêter une relecture qu'elle n'a pas faite sur des pages plus générales aurait été à la fois malhonnête et risqué pour une personne réelle nommée.

- **11 pages « Elisabeth »** — les pages consacrées à la cohérence cardiaque (radio-coherence-cardiaque, comment-pratiquer-la-coherence-cardiaque, bienfaits-coherence-cardiaque, radio-bien-etre-en-ligne, coherence-cardiaque-au-bureau, coherence-cardiaque-enfants-ados, musique-pour-respiration-guidee, coherence-cardiaque-pour-dormir, coherence-cardiaque-et-sport, coherence-cardiaque-pour-seniors) et musique-positive-et-bonne-humeur, qui crédite explicitement sa contribution au positionnement « radio positive ».
- **4 pages « Rédaction Radio Odyssey »** — radio-anti-stress-gratuite, radio-detente-moderne, musique-sans-parole-pour-se-concentrer, difference-musicotherapie-radio-bien-etre : la cohérence cardiaque y est mentionnée mais pas au point de justifier une caution individuelle.
- **3 pages non touchées** — radio-sans-publicite et avis-radio-odyssey-bien-etre (pas de revendication de santé), elisabeth-belot-grimaud-radio-odyssey (déjà pourvue d'un schema Person, page qui parle d'elle plutôt que relue par elle).

**Composants créés** :
- `AuthorReview.astro` — bandeau en haut de page : « Relu par [nom], [titre] » ou « Rédigé par la rédaction de Radio Odyssey », plus la date de vérification et une mention de non-substitution à un avis médical.
- `SourcesBlock.astro` — bloc « Sources et références » en bas de page, avant la FAQ.
- `src/data/reviewer.js` — source unique pour l'objet relecteur, la date de révision et quatre jeux de sources externes, chacune vérifiée individuellement avant citation (jamais une référence de mémoire, même règle que pour les fiches artistes) :
  - Cohérence cardiaque : Inserm (Canal Détox) + Goessl, Curtiss & Hofmann (2017, *Psychological Medicine*), méta-analyse HRV biofeedback.
  - Musicothérapie : Fédération Française des Musicothérapeutes.
  - Musique et humeur : Salimpoor et al. (2011, *Nature Neuroscience*), dopamine et plaisir musical.
  - Musique et concentration : Kämpfe, Sedlmeier & Renkewitz (2011, *Psychology of Music*), méta-analyse musique de fond.

**Layout.astro** : `articleDateModified` ajouté en prop distincte de `articleDatePublished` — la date de publication réelle (retrouvée par `git log --follow --diff-filter=A`, jamais inventée) reste dans `datePublished`, la date de vérification du 16 août dans `dateModified`. Le schema Article utilise déjà `articleAuthorName` pour distinguer Person (Elisabeth) et Organization (Radio Odyssey) — mécanisme existant depuis les pages « Coulisses », jusqu'ici jamais utilisé pour un auteur nommé.

### Instrumentation des événements manquants

Le point 8 des « Prochaines étapes » listait cinq événements absents : installation PWA, opt-in push, quiz, exercice, sorties plateformes. L'audit a montré que le suivi des écoutes (`play_click`, `play_error`, `play_started`, `play_stalled`...) existait déjà via `roUmamiTrack()`, défini dans `Footer.astro` et appelé depuis `RadioPlayer.astro` et `Header.astro` — seuls les cinq événements listés manquaient réellement. L'opt-in push n'existe pas sur `www` (seulement sur l'appli, fusion différée, §70) : rien à instrumenter pour l'instant.

- **`quiz_complete`** — ajouté dans `QuizBlock.astro` (les 3 quiz thématiques) et individuellement dans les 5 pages de quiz par décennie, qui gardent leur propre copie du moteur (§69) : `{ quiz, round, score, max }`.
- **`exercise_start` / `exercise_complete`** — ajoutés dans `CoherenceExercise.astro` : `start` au clic sur « Commencer », `complete` uniquement à l'issue d'un cycle complet (pas à l'arrêt manuel).
- **`pwa_installed`** — écouteur sur l'événement standard `appinstalled` du navigateur, ajouté dans `Footer.astro`. Capte l'installation quelle que soit son origine (icône native ou menu navigateur), sans dépendre d'un bouton dédié qui n'existe pas dans l'interface actuelle.
- **`app_download_click` / `external_platform_click`** — plutôt que d'ajouter un `onclick` sur chaque lien « Télécharger l'application » (une trentaine de pages) et chaque lien d'écoute externe, un seul écouteur délégué au clic dans `Footer.astro` (présent sur les 258 pages) couvre l'ensemble du site, présent et futur. La liste `PLATEFORMES` (RadioKing, TuneIn, Deezer, WeLoveRadio, Orange, Radioline, myTuner) doit rester alignée avec `SAME_AS` dans `Layout.astro`.

### Vérifications

Build isolé : 258 pages, aucune erreur, sitemap et `dist/` cohérents (240 URL, 0 manquante, 0 `noindex` en sitemap), aucun lien interne cassé, aucun `<title>` tronqué. Schema Article vérifié sur un échantillon : `dateModified` distinct de `datePublished`, auteur Person sur les pages Elisabeth, Organization ailleurs. Les 15 pages traitées affichent bien le bandeau et le bloc sources dans le HTML construit ; les 8 pages de quiz émettent toutes `quiz_complete`.

---

*Dernière mise à jour : 2026-08-16, E-E-A-T bien-être et instrumentation Umami (§72).*

---

## 73. Deployment Protection Vercel : déjà en place (2026-08-16)

Le point 3 des « Prochaines étapes » demandait de protéger les déploiements dans l'interface Vercel (Settings → Deployment Protection), après l'échec de deux tentatives de redirection par `vercel.json` (§59) — le contexte précis est expliqué à l'utilisateur avant toute action : le domaine généré automatiquement (`radio-odyssey-v8b.vercel.app`) sert le même contenu que le domaine personnalisé et représentait 2,2 % des écoutes mesurées.

**Vérification faite dans le tableau de bord Vercel** (navigation via Claude in Chrome, connecté au compte du propriétaire) sur les deux projets :

- `radio-odyssey` (radio-odyssey.vercel.app)
- `radio-odyssey-v8b` (app.radio-odyssey.com)

Les deux ont déjà **Vercel Authentication** activée en scope **Standard Protection** — enregistré, bouton « Save » inactif, confirmé après rechargement complet de la page. Aucune action n'était donc nécessaire : cette protection avait déjà été mise en place (probablement au moment de la connexion du domaine personnalisé), simplement jamais consignée dans CLAUDE.md.

⚠️ Standard Protection protège les URLs générées (`*.vercel.app`) mais laisse le domaine personnalisé public — c'est le comportement recherché. Un visiteur sans session Vercel qui arrive sur `radio-odyssey-v8b.vercel.app` doit désormais rencontrer un mur de connexion Vercel plutôt que le site ; ça n'a pas pu être testé en navigation déconnectée dans cette session (le navigateur utilisé était déjà authentifié), à vérifier à l'occasion en navigation privée.

---

*Dernière mise à jour : 2026-08-16, vérification Deployment Protection (§73).*

---

## 74. Liste e-mail — version minimale (2026-08-16)

Point 7 des « Prochaines étapes ». Position initiale (sessions précédentes) : superflu tant que le site ne recevait que ~15 visiteurs organiques par semaine. Reconsidérée à la demande du propriétaire à la lumière de ce qui a changé depuis : le §72 a créé deux moments de forte intention mesurables (fin de quiz, fin d'exercice de cohérence cardiaque) là où il n'y en avait aucun, et la fragilité n°1 du site reste que 35 % des écoutes durent moins de 30 secondes — un canal possédé (l'e-mail) est précisément ce qui peut faire revenir un visiteur qu'un pic d'audience Facebook ne retient qu'une fois. Décision : pas de programme éditorial (aucun contenu récurrent à produire, aucune promesse de fréquence), seulement un point de collecte minimal aux deux moments identifiés.

**Prestataire retenu : Brevo** (ex-Sendinblue, hébergement UE) — cohérent avec la sensibilité RGPD déjà présente sur le projet (bandeau de consentement, double opt-in par défaut).

**Créé dans le compte Brevo du propriétaire** (via Claude in Chrome, le propriétaire étant déjà connecté) :
- Liste dédiée « Newsletter Radio Odyssey » (la liste par défaut « Votre première liste », qui contenait déjà 1 contact, n'a pas été réutilisée).
- Formulaire « Newsletter site web », finalisé, ciblant cette liste, avec confirmation en **double opt-in** (case cochée par défaut dans Brevo, recommandée RGPD — la preuve de consentement est le clic dans l'e-mail de confirmation, pas une case côté site).
- Tentative d'ajout du bloc RGPD natif de Brevo (glisser-déposer « Champ RGPD ») : n'a pas abouti après deux essais (le dépôt ne se validait jamais). Abandonné au profit d'une case à cocher écrite directement dans le composant du site — voir plus bas.

**Composant créé : `src/components/NewsletterCapture.astro`** — formulaire natif au style du site (pas d'iframe ni de script Brevo), posté vers l'URL d'action Brevo extraite du formulaire (`https://74fb5591.sibforms.com/serve/...`), champs `EMAIL`, `email_address_check` (piège à robots, doit rester vide, caché en CSS et non en `display:none` pour ne pas être ignoré par les anti-spam les plus simples), `locale=fr`. Soumission dans une **iframe cachée** (`target` sur le formulaire) pour ne pas quitter la page ; cette iframe étant cross-origin, sa réponse est illisible en JavaScript, donc le message de succès affiché après l'envoi est optimiste (pas de confirmation serveur lue). Une case à cocher RGPD, requise avant envoi, renvoie vers `/politique-de-confidentialite.html` — elle n'est pas transmise à Brevo (pas de champ dédié côté formulaire) mais formalise le geste de consentement avant l'envoi ; la preuve légale reste la confirmation double opt-in.

Événement Umami ajouté à la même convention que le §72 : `email_signup`, avec `{ context: 'quiz' | 'exercise' }`.

**Intégration** :
- `QuizBlock.astro` (3 quiz thématiques) — dans l'écran de résultats, après le bouton « Recommencer ».
- Les 5 pages de quiz par décennie, qui gardent leur propre copie du moteur (§69) — même emplacement, ajouté individuellement dans chacune.
- `CoherenceExercise.astro` (8 pages) — bloc caché par défaut (`display:none`), révélé par JavaScript uniquement à l'issue d'un cycle complet (même condition que `exercise_complete`, §72), et qui reste affiché même après le `reset()` automatique de l'exercice (le `reset()` ne touche pas à ce bloc).

Soit **16 pages** au total : les 8 pages de quiz existantes et les 8 pages intégrant l'exercice de cohérence cardiaque.

### Vérifications

Build isolé : 258 pages, aucune erreur. `ro-newsletter` présent sur exactement 16 pages, la liste correspondant exactement aux 8 quiz + 8 pages d'exercice attendues. Champs `email_address_check` et `locale=fr` bien rendus. `/politique-de-confidentialite.html` existe dans `dist/`. Sitemap toujours cohérent avec `dist/` (240 URL, 0 manquante) — ce lot ne touche à aucune URL ni à la navigation.

---

*Dernière mise à jour : 2026-08-16, capture e-mail minimale (§74).*

---

## 75. Fusion appli → site : décision annulée (2026-08-16)

Le point 9 des « Prochaines étapes » avait acté au §70 la fusion de `app.radio-odyssey.com` dans `www` : page hors ligne enrichie, masquage du bouton « App Mobile » en mode autonome, puis redirection de `app.` vers `www`. L'argument qui justifiait de les garder séparées (la base d'abonnés aux notifications push, non transférable entre origines) était tombé — vérifiée quasi vide dans Upstash (`SCARD push_subscriptions` = 1).

Le propriétaire a fait remarquer que ce raisonnement ne tenait pas compte de ce que l'appli apporte réellement : une navigation par onglets, le sentiment d'une vraie application plutôt que d'un site, et le fait que, comme la plupart des auditeurs de radio, il ouvre l'appli plutôt que le site quand il veut écouter — comportement que les chiffres d'audience confirment (durée moyenne 16 min sur l'appli contre 8 min sur le site, voir Contexte d'audience de CLAUDE.md).

**Vérification faite avant de trancher** : lecture du code de `Appli Radio Odyssey V8/index.html`. Ce n'est pas un miroir du site : c'est une interface à un seul écran avec une barre de navigation à 5 onglets (Écouter, Programme, À propos, Bien-être, Réseaux), commutés en JavaScript sans rechargement de page, avec visualisation waveform animée et fond étoilé — une expérience construite pour l'écoute répétée en un geste, pas pour le contenu à parcourir. Le site `www`, à l'inverse, est un site de 258 pages avec mega-menu, construit pour être trouvé sur les moteurs de recherche. Rediriger `app.` vers `www` aurait remplacé la première expérience par la seconde, supprimant précisément ce qui explique sa meilleure rétention.

**Décision révisée** : l'appli et le site restent deux produits distincts, chacun avec son rôle (l'appli pour l'écoute récurrente, le site pour l'acquisition et le contenu). Seule la partie de l'ancien plan qui ne concernait pas l'expérience reste valide : la base Upstash et les deux endpoints `api/subscribe.js`/`api/send.js`, inutilisés, pourront être débranchés un jour sans toucher au domaine ni à l'interface — mais ce n'est pas urgent (pas de coût, Upstash archive les bases inactives sans les supprimer).

Aucun changement de code dans ce lot — uniquement une correction de plan, consignée pour ne pas revenir sur une fausse bonne idée une seconde fois.

---

*Dernière mise à jour : 2026-08-16, annulation de la fusion appli/site (§75).*

---

## 80. Performance mobile : bootstrap.bundle.min.js remplacé, retard du bandeau cookies corrigé (2026-08-16)

Suite à un score PageSpeed Insights mobile mitigé (73-83 selon les passages, contre 98-100 sur bureau), diagnostic détaillé du rapport (métriques, répartition du LCP, tables de ressources JS/CSS/images inutilisées).

**Constat** : le LCP (4,1 s, "à améliorer") ne venait pas des images — 371 des 399 Kio d'images signalés sont les pochettes du morceau en cours servies par `image.radioking.io` (tiers, hors de notre contrôle). Deux causes propres au site :

1. **`bootstrap.bundle.min.js`** (~20 Kio) chargé sur les 258 pages pour trois comportements seulement — accordéon FAQ (`FAQBlock.astro`, `index.astro`), méga-menu déroulant (`MegaNav.astro`), panneau mobile (`Header.astro`) — jamais ses modales/carrousels/tooltips. Remplacé par un script maison d'une centaine de lignes dans `Footer.astro`, qui reproduit ces trois comportements (délégation d'événements sur `data-bs-toggle="collapse|dropdown|offcanvas"` et `data-bs-dismiss="offcanvas"`) en s'appuyant sur les classes et transitions déjà fournies par `bootstrap.min.css` (`.collapse`/`.show`, `.dropdown-menu`/`.show`, `.offcanvas`/`.show`, `.offcanvas-backdrop`) — seul le déclenchement change, pas l'habillage visuel. ⚠️ **`bootstrap.min.css` reste chargé** : ses classes de grille (`row`, `col-`, `container`) structurent 110+ fichiers `.astro`, une purge complète n'est pas envisageable sans migration lourde — écarté de ce lot.
2. **Retard du bandeau cookies** : `CookieConsent.astro` est la dernière chose insérée dans `<body>` (après tout le contenu de page), et son bandeau démarrait avec l'attribut `hidden`, retiré seulement quand ce script de fin de page s'exécutait — donc après le HTML entier de la page. Lighthouse a identifié ce texte comme élément LCP, avec ~1,3 s de retard d'affichage. Corrigé en inversant la logique : le bandeau est désormais **visible par défaut** dans le HTML (rapide à peindre pour un premier visiteur, le cas mesuré par Lighthouse), et un petit script bloquant ajouté en tête de `Layout.astro` masque immédiatement le bandeau, avant peinture, **si et seulement si** un choix est déjà en `localStorage` (`html.ro-cookie-decided .ro-cookie-banner{display:none}`) — aucun clignotement pour un visiteur qui a déjà répondu.

**Écarté de ce lot, pour plus tard si besoin** : purge complète de `bootstrap.min.css` (migration de grille, risqué) et proxy de redimensionnement pour les pochettes RadioKing (complexité et gain incertains face à un contenu tiers).

### Vérifications

Build isolé : 258 pages, aucune erreur, sitemap cohérent (240 URL, 0 manquante), aucun `<title>` tronqué. Confirmé sur le HTML construit : plus aucune balise `<script src=".../bootstrap.bundle.min.js">` sur les 258 pages ; `bootstrap.min.css` toujours chargé ; bandeau cookies sans attribut `hidden` ; règle CSS `html.ro-cookie-decided .ro-cookie-banner{display:none}` présente dans le CSS compilé (`_astro/Layout.*.css`). Logique JS vérifiée dynamiquement (jsdom, faute de pouvoir installer un navigateur complet dans le bac à sable) : accordéon FAQ (ouverture/fermeture, `aria-expanded`), méga-menu (ouverture, fermeture au clic extérieur), panneau mobile (ouverture, verrouillage du défilement, fond assombri, fermeture par le fond ou le bouton de fermeture) — tous les comportements se comportent comme avec le bundle Bootstrap complet. Le repli automatique du méga-menu en bord d'écran (remplaçant Popper) n'a pas pu être vérifié en conditions réelles (nécessite un vrai moteur de mise en page) ; sa logique reste simple (comparaison de largeur) et son échec resterait sans conséquence grave (menu aligné à gauche, comme le comportement Bootstrap par défaut sans Popper).

---

*Dernière mise à jour : 2026-08-16, performance mobile — bootstrap.bundle.min.js et retard du bandeau cookies (§80).*

---

## 76. Appli V8 — quatre défauts de fiabilité corrigés (2026-08-16)

Premier lot d'un audit du code de `Appli Radio Odyssey V8/`, mené après le §75. L'appli n'avait jamais été relue en tant que telle : le §75 s'y était plongé uniquement pour trancher la question de la fusion. Ce lot ne traite que ce qui **faisait perdre de l'écoute**. Rien d'ajouté, rien de redessiné.

### 76.1 La pause depuis l'écran verrouillé ne tenait pas

Le gestionnaire Media Session appelait `player.pause()` sans poser `userPaused = true`. Or l'écouteur `pause` traite toute pause dont ce drapeau est faux comme une **interruption système** et programme une reprise 1,2 s plus tard (`scheduleResume`). Conséquence : une pause depuis l'écran verrouillé, un écran de voiture, un casque Bluetooth ou le Centre de contrôle était **annulée par l'appli elle-même**. Seul le bouton pause de l'interface fonctionnait.

C'est le geste que fait un auditeur quand quelqu'un lui parle. Ne pas pouvoir couper le son est le genre de défaut qui fait désinstaller.

Les commandes `play`, `pause` et `stop` passent désormais par la même logique d'intention que les boutons de l'appli. `play` distingue les deux cas qu'il confondait : reprise après interruption (l'intention « en lecture » n'a jamais changé, on ne repasse pas par `togglePlay` qui mettrait en pause) et démarrage à froid. Il réinitialise aussi `resyncMuting`, sans quoi un play depuis l'écran verrouillé pouvait relancer la lecture **sans son** si une reconnexion s'était bloquée.

### 76.2 L'appli ne s'ouvrait pas hors ligne depuis l'écran d'accueil

`manifest.json` déclare `start_url: "/?source=pwa"`. Le service worker préchargeait `'./'` et interrogeait le cache par `caches.match(req)` **sans `ignoreSearch`** : la chaîne de requête compte, `/?source=pwa` ne correspondait donc à aucune entrée. Réseau absent → `.catch(() => cached)` rendait `undefined` → `event.respondWith(undefined)` → **page d'erreur du navigateur**. Il n'existait par ailleurs aucun repli de navigation, contrairement au site et à son `hors-ligne.html`.

Le bandeau hors ligne de l'appli promet pourtant que « la cohérence cardiaque et le programme restent dispo ». C'était faux exactement là où ça comptait : métro, avion, sous-sol.

Les navigations sont désormais traitées à part, servies depuis `./index.html` en cache avec `ignoreSearch`, rafraîchies en tâche de fond pour la prochaine ouverture — même stratégie que le reste de la coquille. `CACHE_VERSION` passé à `v16`.

### 76.3 Deux écouteurs `pause` qui se contredisaient

Un second écouteur `pause`, indépendant, remettait l'analyse BPM/énergie à zéro et vidait les barres du spectre — y compris sur les interruptions système que l'appli rattrape toute seule. Après un appel téléphonique, l'interface se vidait alors que la lecture reprenait une seconde plus tard. Fusionné en un écouteur unique ; la remise à zéro (`resetTrackAnalysis`) n'a plus lieu que sur une pause voulue.

### 76.4 Le curseur de volume mentait

Le volume était bien enregistré et restauré sur le lecteur, mais **pas sur le curseur**, figé à 80. Un auditeur qui avait baissé à 20 % rouvrait l'appli sur une interface en désaccord avec ce qu'il entendait. Restauré, avec `parseFloat` et validation de l'intervalle : une valeur corrompue en stockage levait jusqu'ici une exception non rattrapée qui **cassait tout le script en aval**. Le curseur étant absent sur iOS (remplacé par une note, le réglage par script y étant bloqué), la restauration est gardée.

### Vérifications

Les deux défauts principaux ont été reproduits **avant** correction, puis vérifiés après, sur Chromium piloté par Playwright, avec l'élément `<audio>` neutralisé et les appels à `play()` comptés :

| Vérification | Code d'origine | Après correction |
|---|---|---|
| Pause depuis l'écran verrouillé | 1 reprise automatique, `playing` reste à `true` | 0 reprise, `playing` passe à `false`, le bouton réaffiche « lecture » |
| Interruption système (non-régression) | reprise automatique | reprise automatique — comportement conservé |
| Ouverture hors ligne sur `/?source=pwa` | `net::ERR_FAILED` | page servie, 5 onglets présents |
| Curseur de volume après réouverture | — | curseur à 23 pour un volume de 0,23 |
| Valeur de volume corrompue en stockage | — | aucune exception levée |

Syntaxe des deux blocs `<script>` et du service worker validée par `node --check`. Aucune modification d'interface, de contenu ni d'URL.

### Reste à faire (par ordre d'effet décroissant)

1. **Afficher le titre en cours dès l'ouverture** — `fetchNow()` n'est appelée que dans le `.then()` de `togglePlay`, donc l'appli affiche « Radio Odyssey / Positive radio ✨ » tant qu'on n'a pas appuyé sur play. C'est l'information qui décide d'écouter, et le levier le plus direct sur les 35 % d'écoutes de moins de 30 s.
2. **Instrumenter l'appli** — un seul événement Umami aujourd'hui (les changements d'onglet), contre une dizaine sur le site depuis le §72. La surface qui retient deux fois mieux est celle sur laquelle on ne sait rien.
3. Sondage du titre aligné sur la fin réelle du morceau (comme `RadioPlayer.astro`) plutôt que toutes les 10 s, y compris écran éteint ; palier progressif sur les reconnexions (aujourd'hui : toutes les 5 s, indéfiniment).
4. Polices auto-hébergées (perdues hors ligne, et transfert d'IP vers Google sans consentement) ; **mentions légales et politique de confidentialité absentes de `app.radio-odyssey.com`**.
5. Grille du week-end et du vendredi soir (l'onglet Programme est statique 7 j/7 alors que le §58 a établi une grille distincte) ; `.sched-item.current` est stylé mais n'est appliqué par aucune ligne de JavaScript.
6. Dépôt GitHub pour l'appli — aucun dépôt distant aujourd'hui, publication manuelle par `npx vercel --prod`, donc pas de sauvegarde hors machine ni de retour arrière simple.
7. Contraste : `--muted` (#7878a8) donne 3,11:1 sur les cartes, sous le seuil AA de 4,5:1, alors qu'il porte l'artiste du titre en cours et tout l'historique.

---

*Dernière mise à jour : 2026-08-16, correctifs de fiabilité de l'appli V8 (§76).*

---

## 77. Appli V8 — ce qui a tenu, ce qui n'a pas tenu (2026-08-16)

⚠️ **Ce paragraphe corrige le §76.** Le §76 annonçait quatre correctifs de fiabilité, tous validés au banc d'essai. Testés sur un vrai iPhone dans la foulée, **le premier s'est révélé faux et a été annulé** ; les trois autres tiennent. Le §76 reste tel quel pour l'histoire, mais c'est ici qu'est l'état réel.

### 77.1 La pause depuis l'écran verrouillé réveille l'app Musique — limite d'iOS, non contournable

Faire « tenir » la pause depuis l'écran verrouillé (§76.1) produit un effet bien pire que le défaut qu'il corrigeait : **une seconde après la pause, l'iPhone lance la lecture de l'app Musique.** En relâchant la session audio, iOS considère terminée l'« interruption » que Radio Odyssey lui avait causée et reprend la lecture de l'application interrompue. Cela se produirait chez tout auditeur ayant Musique en pause.

**Trois contournements ont été écrits, publiés et testés sur iPhone. Aucun ne marche.**

| Tentative | Résultat |
|---|---|
| Poser `userPaused` pour que la pause tienne (§76.1) | Musique démarre |
| Ne pas recharger le flux depuis l'arrière-plan et rattraper le direct au déverrouillage | Musique démarre |
| Couper le son sans arrêter le flux (« pause silencieuse »), vrai arrêt différé au retour au premier plan | Musique démarre quand même — iOS met l'élément en pause de son côté, quoi que fasse le gestionnaire |

⚠️ **Ce n'est pas une régression.** Le comportement est antérieur au 2026-08-16, et le lecteur du site (`RadioPlayer.astro`) l'a aussi : son `arreter()` est branché sur les actions Media Session `pause` et `stop`, et fait un démontage encore plus franc (`audio.pause()` puis `removeAttribute('src')`). Le défaut existe donc sur `www` depuis le §55 (passage au lecteur natif, 2026-08-09). Il n'avait jamais été rencontré parce que la pause de l'écran verrouillé, se relançant toute seule au bout de 1,2 s, ne servait à rien.

**Décision** : on s'en tient au comportement par défaut. Un avertissement détaillé est écrit dans `index.html`, au-dessus des deux `setActionHandler`, listant les trois tentatives et pourquoi chacune échoue — pour que personne ne reparte dans cette impasse. Le contournement théorique restant (ne jamais mettre en pause, garder le flux ouvert en permanence) a été écarté : il ferait compter par RadioKing du temps d'écoute qui n'en est pas, et fausserait la durée d'écoute moyenne, sur laquelle tout le reste est arbitré.

Seconde limite relevée au passage : iOS libère la session audio ~30 s après une pause, si bien qu'une reprise depuis l'écran verrouillé est ensuite muette jusqu'au retour de l'appli au premier plan. Sources : forum développeurs Apple, fil 762582 ; bug WebKit 261858, ouvert depuis 2023, propre au mode « ajouté à l'écran d'accueil ».

### 77.2 Ce qui a tenu du §76

- **Lancement hors ligne depuis l'écran d'accueil** — validé sur iPhone en mode Avion, Wi-Fi coupé : l'appli s'ouvre avec son bandeau, là où elle affichait la page d'erreur du navigateur. La `start_url` du manifeste (`/?source=pwa`) ne correspondait à aucune entrée du cache, faute d'`ignoreSearch` et de repli de navigation.
- **Curseur de volume restauré**, avec validation de la valeur — une donnée corrompue en stockage levait une exception qui cassait tout le script en aval. Invisible sur iPhone : Apple interdit le réglage du volume par script, la ligne y est remplacée par une note.
- **Un seul écouteur `pause`** : la remise à zéro de l'analyse n'a plus lieu sur les interruptions système que l'appli rattrape toute seule.
- **`.vercelignore`** : `admin.html` — console d'envoi de notifications, accessible publiquement sans authentification, vérifiée en ligne — et les documents de travail ne sont plus publiés. ⚠️ Dès qu'un `.vercelignore` existe, Vercel cesse de se référer au `.gitignore` : tout ce qui doit rester hors ligne y est répété.

### 77.3 Lot 2 — visibilité, sobriété, mesure

- **Le titre en cours s'affiche dès l'ouverture**, avant tout appui sur play. `fetchNow()` n'était appelée que dans le `.then()` de `togglePlay` : l'appli affichait « Radio Odyssey / Positive radio ✨ » tant qu'on n'avait rien lancé. C'est l'information qui décide d'écouter — levier le plus direct sur les 35 % d'écoutes de moins de 30 s (§55).
- **Relevé calé sur la fin réelle du morceau** (`next_track` de l'API RadioKing), comme le fait déjà `RadioPlayer.astro`, au lieu d'un rythme fixe de 10 s qui tournait même écran éteint. Mesuré : **1 requête au lieu de 16** pour un morceau de 2 min 40, et le titre change à l'écran à la seconde où il change à l'antenne. À l'arrêt, plus de sondage en boucle : un relevé à l'ouverture, un au retour au premier plan.
- **Palier progressif sur les reconnexions** : 5 s → 10 s → 30 s → 60 s au lieu de 5 s indéfiniment, avec un message explicite à partir du troisième échec au lieu d'un « Reconnexion… » perpétuel.
- **Instrumentation** : l'appli n'envoyait qu'un seul type d'événement à Umami (les changements d'onglet), contre une dizaine sur le site depuis le §72 — la surface qui retient deux fois mieux était celle sur laquelle on ne savait rien. Treize événements désormais, au **nommage strictement identique à celui du site** (`roUmamiTrack` repris de `Footer.astro`), chacun portant `surface: 'appli'`. ⚠️ Ne jamais renommer un événement d'un côté sans l'autre. ⚠️ La table `PLATEFORMES` doit rester alignée avec celle de `Footer.astro` et avec `SAME_AS` de `Layout.astro`.

### Vérifications

Tout a été vérifié sur Chromium piloté par Playwright, élément `<audio>` neutralisé et API RadioKing simulée : ouverture hors ligne sur `/?source=pwa`, restauration du curseur de volume, valeur de stockage corrompue sans exception, affichage du titre sans lecture, absence de sondage à l'arrêt, un seul relevé supplémentaire à la fin du morceau, numérotation des tentatives de reconnexion, et départ effectif des treize événements. Syntaxe des deux blocs `<script>` et du service worker validée par `node --check`.

⚠️ **Leçon de la journée, la plus utile** : le banc d'essai ne voit pas la session audio d'iOS. Les quatre correctifs du §76 y passaient tous. Trois publications ont été nécessaires pour découvrir que le premier était nuisible. **Pour tout ce qui touche à la lecture, à la pause ou à la reconnexion, un test sur un vrai iPhone est obligatoire avant publication** — `npx vercel` sans `--prod` crée une préversion installable sur l'écran d'accueil, à supprimer après le test. `CACHE_VERSION` sert désormais de repère de version vérifiable en ligne (`app.radio-odyssey.com/service-worker.js`) : l'incrémenter à chaque publication, sans quoi on teste sans savoir quelle version tourne — ce qui est arrivé deux fois aujourd'hui.

### Reste à faire, par ordre d'effet décroissant

1. **Porter les mêmes correctifs au lecteur du site** — `RadioPlayer.astro` a la même limite iOS (77.1), et son relevé de titre est déjà calé sur `end_at`, mais l'avertissement sur la session audio doit y figurer aussi.
2. **Lire les nouveaux événements** après quelques jours : part des écoutes courtes qui sont des échecs techniques, conversion du bandeau d'installation, taux de lancement de l'exercice de respiration.
3. Polices auto-hébergées : perdues hors ligne (le service worker ne met en cache que le même domaine), et transfert d'IP vers Google sans consentement. **Mentions légales et politique de confidentialité absentes de `app.radio-odyssey.com`** — deux liens à ajouter dans l'onglet « À propos ».
4. Grille du week-end et du vendredi soir : l'onglet Programme est statique 7 j/7 alors que le §58 a établi une grille distincte. `.sched-item.current` est stylé mais n'est appliqué par aucune ligne de JavaScript — l'émission en cours n'est jamais mise en avant.
5. Dépôt GitHub pour l'appli : aucun dépôt distant, publication manuelle, donc pas de sauvegarde hors machine.
6. Contraste : `--muted` (#7878a8) donne 3,11:1 sur les cartes, sous le seuil AA de 4,5:1, alors qu'il porte l'artiste du titre en cours et tout l'historique.
7. Débrancher les endpoints push inutilisés (§75) : `admin.html` n'est plus publié, mais `api/subscribe.js` et `api/send.js` restent en ligne.

---

*Dernière mise à jour : 2026-08-16, correctifs et limites de l'appli V8 (§77).*

---

## 78. Appli V8 — conformité, polices, et un transfert dans l'autre sens (2026-08-16)

Points 1 et 3 du « reste à faire » du §77. En allant pour porter les correctifs de l'appli vers le lecteur du site, il s'est avéré que **le site était déjà en avance** : il affiche le titre avant lecture, se cale déjà sur `end_at`, est instrumenté depuis le §72, et auto-héberge ses polices depuis longtemps (`public/assets/fonts/`). Le transfert utile allait donc dans l'autre sens.

### 78.1 Séquences de cohérence cardiaque : l'appli ne les traitait pas

Le §62 avait réglé le problème côté site : RadioKing remonte ces séquences sous leur nom de fichier interne (« CC 3 min 5 inspire / 5 expire Nov05bis »), et `estSequenceRespiration()` / `libelleSequence()` le remplacent par un intitulé lisible. **L'appli n'avait jamais reçu ce traitement** : le nom de fichier s'affichait tel quel — dans l'appli, mais aussi sur l'écran verrouillé et sur les écrans de voiture via Media Session, sept fois par jour minimum (7h, 8h, 9h, 12h, 13h, 18h, 19h pour les séquences longues).

Les deux fonctions sont reprises à l'identique, expression régulière comprise. ⚠️ **Si un nouveau format de nommage apparaît dans RadioKing, il faut désormais élargir la regex des deux côtés** : `RadioPlayer.astro` et `Appli Radio Odyssey V8/index.html`.

### 78.2 Polices auto-hébergées dans l'appli

L'appli chargeait Nunito et Inter depuis `fonts.googleapis.com`. Trois défauts en un :

- **Hors ligne, la typographie disparaissait.** Le service worker ne met en cache que le même domaine (`res.type === 'basic'`) : l'appli retombait en police système au moment précis où son bandeau annonçait qu'elle restait utilisable — soit le cas d'usage même du §76.2.
- **Deux résolutions DNS et deux poignées de main TLS** avant le premier rendu. Le `preconnect` ne couvrait même pas `fonts.gstatic.com`, d'où venaient réellement les fichiers : il était à moitié inutile.
- **L'adresse IP de chaque auditeur partait chez Google** avant tout consentement.

Fichiers variables, sous-ensemble latin, servis depuis notre domaine et ajoutés à la coquille du service worker : une requête par famille au lieu d'une par graisse, et la typographie survit au mode hors ligne. ⚠️ Le sous-ensemble latin a été vérifié pour `U+0152-0153` (Œ/œ), employé par « Cœur en cohérence ». Licences OFL dans `fonts/`. Contrepartie assumée : 88 Ko ajoutés à la coquille, mis en cache une fois pour toutes.

### 78.3 Mentions légales

`app.radio-odyssey.com` n'en portait aucune, alors qu'elles sont obligatoires en France (LCEN) pour tout service de communication au public en ligne, sous-domaine compris. Deux liens ajoutés dans l'onglet « À propos », vers les pages du site plutôt qu'un texte dupliqué qui divergerait, plus une phrase sur l'absence de cookie et de traceur publicitaire. La mesure Umami étant sans cookie, et les polices n'étant plus tierces, il n'y a plus rien à faire consentir.

### 78.4 Avertissement porté dans le lecteur du site

`RadioPlayer.astro` reçoit, au-dessus de ses `setActionHandler`, le même avertissement détaillé que l'appli sur la limite iOS du §77.1 : symptôme, trois contournements testés et pourquoi chacun échoue, contournement théorique écarté et sa raison, et l'obligation de tester sur un vrai iPhone. Commentaire uniquement — aucun changement de comportement, le rendu du site est identique.

### Vérifications

Sur Chromium piloté : aucune requête vers `googleapis`/`gstatic`, les deux `woff2` servis par notre domaine, `document.fonts.check()` positif pour Nunito 800 et Inter 500, libellé de séquence correct à l'écran **et** dans les métadonnées Media Session, présence des deux liens légaux, les deux polices dans la coquille du service worker, et ouverture hors ligne avec la typographie intacte. Les tests des §76-77 rejoués sans régression. `CACHE_VERSION` en `v20`, vérifiée en ligne après publication.

### Reste à faire

Inchangé par rapport au §77, moins les points traités ici : lecture des nouveaux événements après quelques jours, grille du week-end et émission en cours dans l'onglet Programme (`.sched-item.current` est stylé mais n'est appliqué par aucune ligne de JavaScript), dépôt GitHub pour l'appli, contraste de `--muted` (3,11:1, sous le seuil AA), et débranchement des endpoints push inutilisés. À noter aussi : `public/console.html` du site, outil obsolète mais toujours accessible en ligne, charge encore des polices Google — même exposition qu'au 78.2, sur une page que plus personne n'utilise.

---

*Dernière mise à jour : 2026-08-16, conformité et polices de l'appli V8 (§78).*

---

## 79. Suppression de l'ancienne console d'édition (2026-08-16)

`public/console.html` — l'outil d'édition de HTML brut d'avant la migration Astro — était obsolète depuis le §0 mais restait servi en ligne. Relevé au §78 en traitant les polices de l'appli : **cette page chargeait encore Nunito, Inter et JetBrains Mono depuis `fonts.googleapis.com`**, et transmettait donc l'adresse IP de tout visiteur à Google, sans consentement, pour un outil que plus personne n'utilise et qui ne pouvait plus rien faire d'utile (le HTML final étant regénéré à chaque build, toute édition directe aurait été écrasée).

La supprimer règle la question sans écrire une ligne de code, et retire 37 Ko du déploiement.

**Vérifications faites avant de supprimer** : aucune page du site n'y renvoie (`grep` sur `src/`), l'URL n'est pas au sitemap, et aucune règle de `vercel.json` ne la concerne. Le seul point d'attache était `robots.txt`.

⚠️ **La ligne `Disallow: /console.html` a été retirée de `robots.txt` en même temps.** C'est délibéré et c'est le bon ordre : une URL interdite au crawl ne peut pas être constatée disparue. En laissant les moteurs y accéder, ils reçoivent un 404 et retirent l'URL de leurs index. La garder aurait figé une adresse morte dans les résultats. Même raisonnement que pour toute page supprimée : laisser voir le 404 plutôt que le masquer.

Reste dans `robots.txt` : les interdictions sur `/sitemap.xml/` et `/hors-ligne.html`, toujours justifiées. ⚠️ *Jugement erroné pour `/sitemap.xml/` — le raisonnement du paragraphe précédent lui était applicable et n'a pas été appliqué. Corrigé au §93.*

---

*Dernière mise à jour : 2026-08-16, suppression de la console d'édition (§79).*

---

## 81. Version anglaise — lot 1 : les 13 pages passent sous `/en/` (2026-08-16)

Le point 11 des « Prochaines étapes » posait le choix depuis des semaines : `/en/` complet, ou repli assumé. **Décision : ni l'un ni l'autre au sens strict.** Traduire les 255 pages n'a aucun sens — le site reçoit ~15 visiteurs par semaine hors campagne, et un site anglais de 255 pages sans audience anglophone ne serait qu'un doublon à maintenir. Ce qui est retenu : une **sélection assumée de portes d'entrée**, pensées pour un public froid (qui arrive sans connaître la marque), messages courts et orientés bénéfice.

Périmètre du chantier, en cinq lots : (1) regrouper les 13 pages anglaises existantes sous `/en/`, (2) créer une vraie page d'accueil anglaise et traduire trois pages de fond, (3) porter le bloc E-E-A-T du §72 sur les deux pages anglaises de cohérence cardiaque, (4) traduire le gabarit de fiche artiste — le plus gros levier, il débloque n'importe quelle fiche à coût marginal quasi nul —, (5) traduire un ou deux quiz. **Ce paragraphe ne couvre que le lot 1.**

### Pourquoi commencer par les URLs, et pas par le contenu

L'ordre naturel aurait été de commencer par le lot 3 (composants déjà prêts, effet immédiat). Il a été inversé pour une raison mécanique : traiter le contenu d'abord aurait fait retoucher deux fois les mêmes fichiers, et surtout aurait produit des fiches artistes anglaises pointant vers des URLs sur le point de changer. Déplacer d'abord, écrire ensuite.

### `/en.html` et non `/en/`

Le préfixe visé était `/en/`. Il ne peut pas exister tel quel : avec `build.format: 'file'` et `trailingSlash: 'never'`, Astro écrit `src/pages/en/index.astro` dans `dist/en.html` — vérifié par un projet Astro 7 isolé reproduisant la configuration, plutôt que supposé. Le schéma retenu est donc :

| | |
|---|---|
| Accueil anglais | `/en.html` (lot 2, pas encore créé) |
| Les 13 pages | `/en/<slug>.html` |

C'est cohérent avec le reste du site, où **toutes** les URLs se terminent par `.html`. ⚠️ Ne pas « corriger » cela en passant `build.format` à `'directory'` : les 240 URLs du sitemap y perdraient leur `.html` d'un coup, ce que la contrainte SEO n°1 du projet interdit.

### Les 301, et le piège du §60 vérifié avant

Treize redirections permanentes ajoutées à `vercel.json` (10 règles → 23). Le contrôle imposé par le §60 — *aucune règle héritée ne doit porter l'URL d'une page réelle* — a été fait dans les deux sens et automatisé dans le script de vérification : aucune des 23 sources ne correspond à un fichier existant de `dist/`, et toutes les destinations existent.

Deux règles héritées pointaient vers `/listen-on-tunein.html`. Elles ont été **réécrites vers la nouvelle URL** plutôt que laissées en place : sinon `/listen-to-radio-odyssey-on-alexa.html` aurait produit deux sauts au lieu d'un. Il ne reste aucune chaîne de redirection.

### Le `hreflang` était faux sur les 258 pages

En allant poser les balises, le mécanisme existant s'est révélé inutilisable : `Layout.astro` émettait sur **chaque** page un `hreflang` auto-référent (sans valeur seul, un groupe d'équivalence a besoin d'au moins deux membres) et un `x-default` codé en dur vers l'accueil français — **y compris sur les 13 pages anglaises, qui renvoyaient donc l'anglophone vers du français.**

Remplacé par une prop `altLangs={{ fr: '…', en: '…' }}` : les deux balises ne sont émises que dans un vrai groupe, et `x-default` désigne la version française, langue par défaut du site.

⚠️ **Une paire ne se déclare qu'entre deux pages traitant réellement du même sujet.** Cinq paires ont été retenues, chacune après comparaison du titre et de la description des deux pages — pas sur la ressemblance du slug :

| Français | Anglais |
|---|---|
| `/radio-coherence-cardiaque.html` | `/en/heart-coherence-breathing-radio.html` |
| `/coherence-cardiaque-au-bureau.html` | `/en/heart-coherence-breathing-at-work.html` |
| `/musique-positive-et-bonne-humeur.html` | `/en/music-for-a-better-mood.html` |
| `/radio-sans-publicite.html` | `/en/free-radio-no-ads-no-sign-up.html` |
| `/radio-annees-80-en-ligne.html` | `/en/80s-throwback-radio-online.html` |

Les huit autres pages anglaises (`positive-european-music-station`, `european-chill-radio`, `feel-good-music-radio`, `keep-listening-radio-odyssey`, `radio-odyssey-vs-meditation-apps`, `why-positive-radio-is-trending`, `listen-on-tunein`, `radio-for-focus-and-productivity`) n'ont **pas** d'équivalent français : ce sont des pages anglaises d'origine, pas des traductions. Leur en inventer un aurait fait perdre le bénéfice du groupe entier. Elles n'émettent donc aucun `hreflang`, ce qui est le comportement correct.

### Vérifications

⚠️ **`npm run build` ne peut pas tourner sur le dossier monté** : `node_modules` est installé pour `darwin-arm64` et le pont de fichiers expose un VM `linux-arm64`, d'où un `Cannot find native binding` sur Rolldown. La vérification a été refaite dans un conteneur séparé, sur la même version d'Astro, à partir d'une archive des sources.

Build : **258 pages, aucune erreur** (nombre inchangé — déplacement, pas création). Sur `dist/` : 13 fichiers dans `en/`, 240 URLs au sitemap toutes présentes et aucune en `noindex`, **39 819 liens internes vérifiés, zéro cible absente**, aucun `<title>` de moins de trois mots, 19 pages en `noindex` (18 fiches artistes sous le seuil + `hors-ligne.html`, conforme). Les dix pages des cinq paires déclarent un groupe `hreflang` réciproque et symétrique — contrôle automatisé dans les deux sens, une déclaration unilatérale étant ignorée par Google.

### Reste à faire sur ce chantier

Lots 2 à 5, dans cet ordre : accueil anglais `/en.html` + traduction de `histoire-de-radio-odyssey`, `pourquoi-radio-odyssey-est-differente` et `faq-radio-odyssey` ; bloc E-E-A-T sur les deux pages anglaises de cohérence cardiaque ; gabarit de fiche artiste anglais ; un ou deux quiz.

⚠️ **`AuthorReview.astro` et `SourcesBlock.astro` ont leurs libellés en dur en français** (« Relu par… », « Dernière vérification », le rappel de non-substitution à un avis médical, « Sources et références »), et les `label` de `data/reviewer.js` aussi. Le lot 3 n'est donc pas un simple ajout d'import : il demande une prop de langue sur les deux composants et un jeu de libellés de sources en anglais. Les deux sources de cohérence cardiaque (Inserm, Goessl 2017) restent citables telles quelles.

⚠️ **Décision de maillage prise pour toute la suite** : sur une page anglaise, un lien interne n'est affiché que si sa cible existe en anglais. Pas de renvoi vers le français, même signalé. Cela concerne surtout le gabarit de fiche artiste du lot 4, dont `linkHref`, le bloc quiz, les voisins de classement et `RelatedPages` pointent tous vers des pages françaises.

⚠️ La navigation (`Header.astro`, `MegaNav.astro`, `Footer.astro`, `Sidebar.astro`) reste **entièrement en français sur les 13 pages anglaises**. Non traité au lot 1, et c'est le premier point du lot 2 : un visiteur froid qui arrive sur `/en/feel-good-music-radio.html` voit un menu qu'il ne peut pas lire.

---

*Dernière mise à jour : 2026-08-16, version anglaise lot 1 — les 13 pages sous `/en/` (§81).*

---

## 82. Version anglaise — lot 2 : une vraie porte d'entrée anglophone (2026-08-16)

Suite du §81. Le lot 1 avait déplacé les URLs ; celui-ci rend le site réellement lisible en anglais. Trois chantiers dans un seul lot, parce qu'ils n'ont aucun sens séparés : une page d'accueil anglaise entourée d'un menu français n'aurait rien réglé.

### 1. L'interface était écrite en dur en français

C'est le point qui a occupé le plus de temps, et il n'était pas au périmètre initial — il est apparu en regardant les composants. `Header`, `MegaNav`, `Footer`, `Sidebar`, `SearchModal`, `CookieConsent`, `WebviewBanner` et `RadioPlayer` portaient tous leurs libellés en dur. Sur les 13 pages anglaises, cela donnait : « EN DIRECT » dans la barre, « Appuyer pour écouter » sous le lecteur, un méga-menu de 7 catégories françaises, « Voir tout → », « Gérer les cookies », « Rechercher sur le site ». Le contenu était en anglais, tout ce qui l'entoure ne l'était pas.

Nouveau fichier `src/data/i18n.js` : source unique des libellés d'interface, `UI.fr` / `UI.en`, plus un helper `t(lang)`. Les huit composants prennent une prop `lang` et `Layout.astro` la leur transmet. Les scripts en ligne (lecteur, bandeau navigateur) reçoivent leurs chaînes par `define:vars` plutôt que de les porter en dur.

⚠️ **`#topRadioBar` et le bandeau navigateur portent `transition:persist`** : ils survivent aux navigations client-side d'Astro, script compris. Leurs libellés sont donc figés dans la langue de la **première** page chargée. Passer de l'accueil français à l'accueil anglais sans rechargement laisse le lecteur en français. Cas de bord assumé — les deux versions ne se croisent qu'à cet endroit, et un rechargement complet remet tout d'aplomb.

### 2. La navigation anglaise n'est pas le menu français traduit

Traduire les 7 catégories aurait produit un menu anglais pointant vers 108 pages françaises. `EN_NAV_CATEGORIES` est donc une structure propre, sur les seules pages anglaises, en trois groupes correspondant à l'ordre dans lequel un visiteur froid se pose les questions : **Listen** (6), **Calm & Focus** (5), **About** (6). Pas de page de hub par groupe : ils tiennent en 5 ou 6 entrées, toutes affichées, donc `MENU_APERCU` ne s'y applique pas.

⚠️ **Règle de maillage, valable pour toute la suite du chantier** : sur une page anglaise, un lien interne n'est affiché que si sa cible existe en anglais. Deux exceptions, et seulement deux :

- **Mentions légales et politique de confidentialité** restent liées, libellé en anglais, vers les pages françaises. Ce sont des obligations légales, et ce sont les seuls documents qui font foi — les retirer d'une page publique serait pire qu'un lien dans la mauvaise langue.
- **L'accueil français**, depuis la seule barre latérale de `/en.html` (« Vous cherchez la version française ? »), en français dans le texte pour être compris de celui à qui il s'adresse.

Le plan du site et le bloc partenaire du pied de page, purement éditoriaux et sans équivalent anglais, sont retirés côté anglais.

### 3. Cinq pages, dont une non prévue

| Page | URL |
|---|---|
| Accueil anglais | `/en.html` |
| L'histoire de la radio | `/en/the-story-of-radio-odyssey.html` |
| Ce qui la différencie | `/en/what-makes-radio-odyssey-different.html` |
| FAQ | `/en/radio-odyssey-faq.html` |
| Elisabeth Bélot-Grimaud | `/en/elisabeth-belot-grimaud-radio-odyssey.html` |

**L'accueil** est écrit pour quelqu'un qui n'a jamais entendu parler de la station : ce que c'est, pourquoi on resterait, comment on écoute — dans cet ordre. Pas d'historique en tête de page, il est à un clic pour qui veut. Le bouton d'écoute apparaît trois fois, dont une dès le premier bloc.

**Les deux pages de fond ne sont pas des traductions ligne à ligne, et c'est délibéré.** Les versions françaises fonctionnent comme des sommaires : chaque section résume un sujet puis renvoie vers l'article complet (comment la musique est choisie, les bienfaits, les avis…). Aucun de ces articles n'existe en anglais. Les sections anglaises portent donc la substance elles-mêmes au lieu de la déléguer — sans quoi la page aurait été une suite de promesses sans destination.

**La page d'Elisabeth Bélot-Grimaud n'était pas au périmètre.** Elle s'est imposée en trouvant que cinq pages anglaises la liaient déjà — huit liens vers une page entièrement française. Sur une zone santé, un lecteur qui ne peut pas vérifier qui est la personne citée perd tout le bénéfice de la citer. Elle débloque aussi le lot 3, où le bloc « Relu par » a besoin d'une destination. ⚠️ **Personne réelle et nommée** : chaque ligne de la version anglaise est la traduction d'un fait déjà présent en français, titres d'ouvrage, de podcast et noms de modèles laissés en français puisque ce sont des noms propres. Même règle qu'au §72 — ne jamais l'enrichir de mémoire.

### 4. Le fil d'Ariane pointait vers l'accueil français

`PageHero` liait « 🏠 Home » vers `/`, et le schema `BreadcrumbList` de `Layout.astro` posait « Accueil » → `/` sur les pages anglaises. Deux nouvelles props (`homeHref`, `breadcrumb`) et un calcul par langue dans `Layout` corrigent les deux. `/en.html` est reconnu comme racine : pas de fil d'Ariane, pas de schema, comme l'accueil français.

### 5. Recherche interne

⚠️ **Pagefind construit un index par langue** à partir de l'attribut `lang` de `<html>`, et sert celui de la page courante. Vérifié après build : `fr` = 245 pages, `en` = 18. Une recherche depuis une page anglaise ne remonte donc que des pages anglaises — c'est le comportement voulu, mais il rend l'index anglais très petit. Si la recherche paraît vide côté anglais, c'est cela, pas une panne.

### Vérifications

Build : **263 pages** (258 + 5), aucune erreur. Contrôles automatisés sur `dist/` :

| Contrôle | Résultat |
|---|---|
| Pages anglaises construites | 18 (`/en.html` + 17) |
| Sitemap | 245 URL, 0 absente de `dist/`, 0 en `noindex` |
| Liens internes | **38 720 vérifiés, 0 cible absente** |
| Libellés français visibles sur une page anglaise | 0 (hors la phrase française assumée de la barre latérale) |
| Liens vers du français depuis une page anglaise | 0 (hors les deux exceptions ci-dessus) |
| `hreflang` | 20 pages = 10 paires, réciprocité et symétrie vérifiées dans les deux sens |
| `<title>` de moins de trois mots | 0 |
| Pages en `noindex` | 19 (18 fiches + `hors-ligne.html`) |
| Règles `vercel.json` masquant une page réelle | 0 |
| `<html lang="en">` | 18 / 18 |

⚠️ Rappel du §81 : `npm run build` ne peut pas tourner sur le dossier monté par le pont de fichiers (`node_modules` en `darwin-arm64`, VM en `linux-arm64`). Ces vérifications ont été faites dans un conteneur séparé, sur la même version d'Astro.

### Relevé au passage, non traité

⚠️ **`src/data/artists.js`, fiche Mika** : `linkHref` pointe vers `/en/feel-good-music-radio.html` avec le libellé français « feel good music radio ». Un lecteur français y est donc envoyé sur une page entièrement anglaise. L'équivalent français existe (`/musique-positive-et-bonne-humeur.html`). Non modifié : les fiches artistes sont de la donnée éditoriale du propriétaire. Le même défaut sur `pourquoi-radio-odyssey-est-differente.astro`, lui, a été corrigé — la phrase promettait « notre philosophie de radio positive » et la page française du même nom existe.

### Reste à faire sur ce chantier

Lot 3 (bloc E-E-A-T sur les deux pages anglaises de cohérence cardiaque — ⚠️ `AuthorReview.astro` et `SourcesBlock.astro` ont toujours leurs libellés en dur en français, et les `label` de `data/reviewer.js` aussi), lot 4 (gabarit de fiche artiste anglais), lot 5 (un ou deux quiz).

---

*Dernière mise à jour : 2026-08-16, version anglaise lot 2 — accueil, interface et pages de fond (§82).*

---

## 83. Version anglaise — lot 3 : E-E-A-T sur les deux pages anglaises de cohérence cardiaque (2026-08-16)

Le §72 avait posé le bloc auteur/relecteur et les sources externes sur 15 des 18 pages bien-être. Les deux pages **anglaises** de cohérence cardiaque n'y figuraient pas : elles avançaient les mêmes effets que leurs équivalentes françaises — respiration, stress, variabilité cardiaque — sans auteur nommé, sans date de vérification et sans source. Sur une zone YMYL, c'est précisément la différence que les Quality Rater Guidelines demandent aux évaluateurs de regarder.

### Ce n'était pas un simple ajout d'import

`AuthorReview.astro`, `SourcesBlock.astro` et `data/reviewer.js` portaient leurs libellés en dur en français : « Relu par », « Dernière vérification », le rappel de non-substitution à un avis médical, « Sources et références », et l'intitulé de chaque source. Les trois sont désormais bilingues, sur le même principe que les composants de mise en page du §82 : une prop `lang`, et des libellés séparés.

Côté données, `reviewer.js` gagne `ELISABETH_REVIEWER_EN`, `DATE_REVISION_BIEN_ETRE_LABEL_EN` et `SOURCES_COHERENCE_CARDIAQUE_EN`. Deux points qui ne sont pas cosmétiques :

- ⚠️ **`href` pointe vers la page anglaise d'Elisabeth Bélot-Grimaud**, créée au §82. Un bloc « Reviewed by » qui renverrait vers sa fiche française enverrait le lecteur venu vérifier la relecture sur une page qu'il ne peut pas lire — c'est-à-dire exactement l'inverse de ce que le bloc est censé produire. C'est la raison pour laquelle cette page a été ajoutée au lot 2.
- ⚠️ **Les URLs des sources sont les mêmes** dans les deux langues : ce sont les mêmes travaux, vérifiés une fois au §72. Seul l'intitulé est traduit. La source Inserm est explicitement signalée **« (in French) »** — le lecteur doit savoir avant de cliquer qu'il arrive sur un document français.

### Dates d'article

`articleDatePublished` a été relevée par `git log --follow --diff-filter=A` sur chaque fichier, comme au §72, jamais inventée : **2026-07-04** pour `heart-coherence-breathing-radio`, **2026-07-27** pour `heart-coherence-breathing-at-work`. `articleDateModified` porte la date de vérification du 16 août, et `articleAuthorName` fait basculer le schema Article de `Organization` à `Person`.

### Attribution

Elisabeth Bélot-Grimaud est créditée sur ces deux pages, et sur elles seules côté anglais. La règle du §72 est inchangée : elle n'est nommée que là où elle est réellement impliquée — ici les séquences de cohérence cardiaque qu'elle a conçues et qu'elle voix. ⚠️ **Ne pas étendre son nom aux autres pages anglaises** (`radio-for-focus-and-productivity`, `music-for-a-better-mood`, `radio-odyssey-vs-meditation-apps`) : elles mentionnent la respiration sans justifier une caution individuelle, exactement comme leurs cousines françaises portent « Rédaction Radio Odyssey ».

### Vérifications

Build : 263 pages, aucune erreur. Sur `dist/` :

| Contrôle | Résultat |
|---|---|
| Bandeaux « Relu par » / « Reviewed by » | **11 en français, 2 en anglais** — comptes attendus, aucune page n'en a gagné ou perdu |
| Lien du relecteur | `/en/…` sur les pages anglaises, `/elisabeth-…` sur les françaises, vérifié séparément dans les deux sens |
| Bloc sources | 2 entrées sur chaque page anglaise, mention « in French » présente sur l'Inserm |
| Schema Article | `author` = Person « Elisabeth Bélot-Grimaud », `datePublished` ≠ `dateModified` sur les deux pages |
| Non-régression française | les 2 pages françaises de référence gardent bandeau, sources et lien français intacts |

Et la batterie complète du chantier, rejouée : 18 pages anglaises, 245 URL au sitemap toutes présentes, **38 722 liens internes vérifiés sans une cible absente**, 0 libellé français visible sur une page anglaise, 0 lien vers du français hors les deux exceptions, 20 pages en `hreflang` réciproques, 0 titre tronqué, 19 `noindex`, 0 règle `vercel.json` masquant une page.

⚠️ **Piège rencontré en vérifiant** : le premier contrôle a conclu à l'absence du bandeau sur les deux pages anglaises. C'était faux — la chaîne `ro-author-review` apparaît d'abord dans le CSS en ligne d'Astro, et l'extraction lisait la feuille de style au lieu du balisage. ⚠️ Une vérification automatisée sur `dist/` doit chercher `<div class="ro-author-review"`, pas la classe seule. Le même piège guette tout contrôle de présence par nom de classe.

⚠️ **Second piège, plus vicieux** : une archive de sources fraîchement copiée dans le conteneur de vérification s'est extraite dans sa version précédente (cache du montage), et le build a validé un état périmé sans rien signaler. **Vérifier après extraction qu'un marqueur du dernier changement est bien présent dans la source** avant de tirer la moindre conclusion d'un build.

### Ce lot clôt le socle publiable

Lots 1 à 3 forment un ensemble qui se tient : 18 pages anglaises, un accueil, une interface entièrement anglaise, et la caution E-E-A-T sur les pages santé. Les lots 4 (gabarit de fiche artiste anglais) et 5 (un ou deux quiz) ajoutent du contenu sans rien restructurer : ils peuvent partir dans un second temps.

⚠️ **Avant publication, un test manuel est indispensable, et il ne porte pas sur l'anglais.** Le §82 a modifié `Layout.astro`, `Header`, `Footer`, `PageHero`, `RadioPlayer`, `CookieConsent`, `SearchModal` et `WebviewBanner` — donc les **263 pages, dont les 245 françaises**. Un build ne voit ni un menu qui ne s'ouvre plus, ni un lecteur qui ne démarre pas. Et la consigne de `CLAUDE.md` s'applique en plein : test iPhone obligatoire dès qu'on touche à la lecture, à la pause ou à la reconnexion — les libellés envoyés à Media Session ont changé.

---

*Dernière mise à jour : 2026-08-16, version anglaise lot 3 — E-E-A-T anglais (§83).*

---

## 84. Le test manuel trouve un défaut en ligne depuis des mois — et le chaînon manquant entre les deux langues (2026-08-16)

La vérification avant publication des lots 1 à 3 a remonté trois anomalies. **Deux ne venaient pas de ce chantier : elles sont en production aujourd'hui.** La troisième était une conséquence directe d'une règle du §82.

### 1 et 2. La recherche et le bandeau cookies cessaient de répondre après un changement de page

Symptôme rapporté : la loupe n'ouvre rien, et les boutons « Accepter »/« Refuser » ne font rien — sur certaines pages seulement, sans logique apparente.

Reproduit sur navigateur piloté : **tout fonctionne au chargement direct d'une page, et plus rien après la première navigation client-side.** Aucune erreur en console, ce qui explique que le défaut soit passé inaperçu si longtemps.

**Cause.** `ClientRouter` remplace le corps du document sans réexécuter un script en ligne dont le contenu n'a pas changé — comportement normal et voulu : le script est censé avoir posé des effets durables. Or `SearchModal.astro` et `CookieConsent.astro` posaient leurs écouteurs **directement sur des éléments** (`.ro-search-trigger`, `#ro-search-close`, `#ro-cookie-accept`…). Après un échange de document, ces éléments sont neufs, sans écouteur, et le script qui les aurait rebranchés ne tourne plus.

**Depuis quand.** Depuis l'arrivée de `ClientRouter` (commit `04a55a6`, « lecture persistante entre pages »), donc bien avant ce chantier. Vérifié en construisant le commit `7d4943d` (§80) et en rejouant le même scénario : identique. Le §60 avait déjà traité ce problème pour les menus — en remplaçant `bootstrap.bundle.min.js` par un écouteur **délégué** sur `document` — mais sans que personne remarque que la recherche et le bandeau cookies souffraient du même mal.

⚠️ **Le §80 a rendu visible un défaut jusque-là silencieux, sans le créer.** Avant lui, le bandeau cookies portait `hidden` par défaut et n'était affiché que par son script : après une navigation, le script ne tournant pas, le bandeau restait simplement invisible. Le §80 l'a rendu visible par défaut pour la performance — le bandeau apparaissait alors, et ne répondait pas. C'est exactement le genre d'enchaînement qu'un correctif de performance peut produire sans que rien ne le signale.

**Correctif**, aligné sur ce que le §60 avait fait pour les menus :

- Écouteurs **délégués sur `document`**, posés une seule fois (`window.__roSearchBound`, `window.__roCookieBound`). `document` n'est pas remplacé par `ClientRouter`.
- Les éléments sont **relus à chaque usage**, jamais mémorisés dans une variable au chargement.
- L'interface Pagefind est réinstanciée si le conteneur de la page courante est vide, sans recharger le script (`window.PagefindUI` reste en mémoire).
- ⚠️ Le choix cookies est marqué par la classe `ro-cookie-decided` sur `<html>` plutôt que par l'attribut `hidden` du bandeau — mais **`ClientRouter` recopie les attributs du `<html>` entrant à chaque navigation**, ce qui efface la classe. L'état est donc réappliqué sur `astro:after-swap`, déclenché avant peinture, donc sans clignotement. Sans cela, le bandeau revenait à chaque page alors que le consentement était bien enregistré.

⚠️ **Règle générale à retenir pour ce projet** : sur ce site, **tout écouteur d'événement doit être délégué à `document`**, et tout état visuel qui doit survivre à une navigation doit être réappliqué sur `astro:after-swap`. Un écouteur posé sur un élément précis ne survit pas à la première navigation, et cela ne produit **aucune erreur** — donc aucun signal.

### 3. Aucun chemin de retour du français vers l'anglais, ni l'inverse

La règle du §82 — sur une page anglaise, un lien interne n'est affiché que si sa cible existe en anglais — avait supprimé le seul chemin de retour existant : l'ancien menu français affiché sur les pages anglaises. Résultat : un lecteur arrivé sur `/en/…` ne pouvait plus revenir au site français, et l'accueil français n'offrait aucune entrée vers l'anglais.

**Un sélecteur de langue est précisément le cas où le lien inter-langues est le sujet, pas un accident.** Ajouté à trois endroits : barre de menu (ordinateur), panneau latéral (mobile) et pied de page. Il pointe vers la **page équivalente** quand le couple existe (`altLangs`, transmis par `Layout.astro` à `Header` et `Footer`), sinon vers l'accueil de l'autre langue — 8 des 18 pages anglaises ont ainsi une cible précise, les 10 autres renvoient à l'accueil français.

⚠️ **Ces liens portent `data-astro-reload`**, et ce n'est pas optionnel : `#topRadioBar` est en `transition:persist`, donc une navigation client-side conserverait la barre du lecteur avec les libellés de la langue précédente. C'est ce que le §82 avait consigné comme « cas de bord assumé » — le sélecteur en faisait un passage normal, il fallait donc le traiter. Un chargement complet est la seule façon de reconstruire la barre dans la bonne langue.

### Au passage : `define:vars` retiré des composants de mise en page

`RadioPlayer`, `SearchModal` et `WebviewBanner` recevaient leurs libellés par `define:vars`, qui génère un `const` en tête de script. Le contenu du script différait donc d'une langue à l'autre — et un script au contenu différent **est** réexécuté par `ClientRouter`, ce qui aurait levé une `SyntaxError` de redéclaration au passage français → anglais, emportant tout le lecteur. Les libellés passent désormais par des attributs `data-` lus au moment utile : le script redevient identique sur les 263 pages, donc jamais réexécuté, et les libellés suivent la langue de la page réellement affichée.

### Vérifications

Comparaison avant/après sur navigateur piloté, même scénario, après une navigation client-side sur une page française :

| | avant (§80, état en ligne) | après |
|---|---|---|
| Recherche (loupe) | **KO** | OK |
| Boutons cookies | **KO** | OK |
| Choix cookies retenu d'une page à l'autre | **KO** | OK |

Parcours complet sans une seule erreur JavaScript. Sélecteur de langue : présent sur les 18 pages anglaises, cible correcte (page équivalente pour 8 d'entre elles), et le passage FR → EN reconstruit bien la barre en anglais (« ON AIR », « Tap to listen »).

Batterie du chantier rejouée : 263 pages, 18 anglaises, 245 URL au sitemap toutes présentes, **39 511 liens internes vérifiés sans une cible absente**, 0 libellé français visible côté anglais, 0 lien vers du français hors le sélecteur et les deux exceptions légales, 20 pages en `hreflang` réciproques, 0 titre tronqué, 19 `noindex`, 0 règle `vercel.json` masquante.

### Ce que cet épisode dit de la méthode

Les trois lots précédents avaient passé tous les contrôles automatisés : build sans erreur, 38 722 liens vérifiés, `hreflang` réciproques, aucun libellé français côté anglais. **Aucun de ces contrôles ne pouvait voir un bouton qui ne répond plus** — il est présent dans le HTML, correctement libellé, correctement lié. Il ne manque qu'un écouteur, et le HTML construit n'en dit rien.

⚠️ Le test manuel avant publication n'est pas une formalité de fin de chantier : ici, il a trouvé un défaut vieux de plusieurs mois que personne n'avait vu, et qui touche la recherche interne de **toutes** les pages du site.

---

*Dernière mise à jour : 2026-08-16, écouteurs délégués et sélecteur de langue (§84).*

---

## 85. Le panneau des titres diffusés passe en composant, et deux corrections de poids (2026-08-16, nuit)

Trois demandes du propriétaire, plus ce qu'elles ont fait apparaître.

### 1. Une fiche artiste renvoyait un lecteur français vers une page anglaise

Relevé au §82, tranché ici : **le français doit pointer vers le français, l'anglais vers l'anglais.** La fiche Mika portait `linkHref: '/en/feel-good-music-radio.html'` avec un libellé français ; elle pointe désormais vers `/musique-positive-et-bonne-humeur.html`, qui est l'équivalent français exact du sujet annoncé par sa phrase `why` (« l'ambiance feel good recherchée sur l'antenne »). Vérification faite sur les 147 fiches : c'était la seule.

### 2. Le panneau « 4 derniers titres » devient un composant, et arrive sur l'accueil anglais

*« C'est une radio »* — l'accueil anglais montrait ce que la station est, pas ce qu'elle passe. Le panneau des quatre dernières pochettes est désormais entre « One station, one promise » et « Three reasons people stay ».

Il vivait en dur dans `src/pages/index.astro` : le balisage dans le corps de la page, et **259 lignes de CSS** dans son bloc `<style is:global>`. Le recopier pour l'anglais aurait garanti la divergence au premier changement de balisage chez RadioKing. Nouveau composant `NowPlaying.astro`, deux formes :

- `variante="section"` — bandeau pleine largeur avec vagues de transition, tel quel sur l'accueil français ;
- `variante="carte"` — même contenu au gabarit d'une `.content-card`, pour s'insérer dans une colonne. ⚠️ Les vagues n'auraient aucun sens dans une colonne : elles servent à raccorder deux bandeaux pleine largeur.

Effet de bord favorable : le CSS du widget, jusque-là propre à l'accueil, devient un fichier partagé par les deux accueils, et le reste du CSS de la page passe sous le seuil d'incorporation d'Astro — l'accueil français a donc une requête de moins.

⚠️ `#rk-played-tracks-widget` est le seul contenu tiers de l'accueil. Il n'est pas intercepté par le service worker (origine externe) : si RadioKing est indisponible, la zone reste vide et le reste de la page fonctionne.

### 3. Le chantier avait pris 11 Ko par page — la moitié était évitable

Mesure faite en comparant le HTML construit à celui du §80 : l'accueil était passé de 174 809 à 186 161 octets. Sur un site dont le §60 a passé un chantier entier à retirer du HTML, c'est trop pour ce qui avait été ajouté. Deux postes, tous deux corrigés :

- **Les commentaires du §84 étaient servis au navigateur.** Placés dans des `<script>` en ligne, ils partaient sur les 263 pages : 2 339 octets d'explications par page. Ils sont remontés dans le frontmatter des composants, retiré au build. ⚠️ **Règle générale : une explication va dans le frontmatter, jamais dans un `<script>` en ligne.** Le savoir reste dans le fichier, le navigateur ne le télécharge pas.
- **L'icône `globe` du sélecteur de langue pesait 1 098 octets**, rendue trois fois (deux fois dans le panneau mobile, une fois dans la barre). Supprimée : « English » / « Français » se suffit comme repère.

Reste **+5 507 octets sur l'accueil** (+3,2 %) et **+3 074 en moyenne** par rapport au §80, pour l'ensemble des lots 1 à 5 : balises `hreflang`, sélecteur de langue à trois emplacements, attribut `data-libelles` du lecteur, et écouteurs délégués. C'est le prix assumé de ce qui a été ajouté.

### Le piège qui a failli passer

⚠️ **Un `---` de soulignement dans un commentaire est indiscernable du délimiteur de frontmatter.** Le script qui remontait les commentaires cherchait le `---` fermant par `index('---\n')` — et l'a trouvé au milieu de la ligne `  ---------------------------` du commentaire d'en-tête de `RadioPlayer.astro`, coupant le fichier en deux. Erreur de compilation nette au build, mais **le build n'était plus possible** : le pont de fichiers vers la machine du propriétaire venait de refuser les transferts (session expirée), et `npm run build` ne tourne pas sur le dossier monté (§81).

Solution employée : **cloner le dépôt public depuis GitHub dans le conteneur de vérification**, y rejouer les mêmes modifications par script, et y construire. L'erreur est apparue là, à l'abri. La correction — insérer juste après le `---` ouvrant, position sans ambiguïté — a ensuite été rejouée sur la machine, et les **neuf fichiers touchés ont des empreintes MD5 identiques des deux côtés** : l'état vérifié et l'état livré sont le même octet pour octet.

⚠️ À retenir : quand le pont de fichiers tombe, le dépôt GitHub reste une voie de vérification, à condition que les modifications soient rejouables par script plutôt que faites à la main.

### Vérifications

Build : 263 pages, aucune erreur, 2 langues indexées par Pagefind. Sur `dist/` : 18 pages anglaises, 245 URL au sitemap toutes présentes, **39 511 liens internes vérifiés sans une cible absente**, 20 pages en `hreflang` réciproques, 0 titre tronqué, 19 `noindex`, panneau des titres présent sur les deux accueils avec le bon libellé de langue, et aucune fiche artiste ne renvoie plus vers l'autre langue.

### Reste à faire

Le **lot 4** (gabarit de fiche artiste anglais) et le **lot 5** (un ou deux quiz) n'ont pas été entamés. ⚠️ Le lot 4 est le plus gros du chantier — 349 lignes de gabarit et une quinzaine de fiches à traduire — et il ne devrait pas être écrit sans boucle de vérification complète. Le passage par le clone GitHub fonctionne, mais il oblige à rejouer chaque modification des deux côtés : praticable pour huit fichiers, hasardeux pour un lot de cette taille. **À reprendre quand le pont de fichiers est rétabli.**

---

*Dernière mise à jour : 2026-08-16, panneau des titres en composant et allègement du HTML (§85).*

---

## 86. Version anglaise — lot 4 : les fiches artistes, et le rang qui disait autre chose que ce qu'il mesurait (2026-08-17)

Le gabarit `artiste-[slug].astro` assemble des données calculées dans des phrases toutes faites : le traduire une fois débloque une fiche anglaise pour n'importe quel artiste, sans coût par fiche. C'était le plus gros levier du chantier. Il a aussi obligé à regarder de près ce que ces phrases racontent.

### Le rang mesure la grille, pas l'artiste

La sélection d'artistes avait d'abord été proposée sur un critère de notoriété **croisée avec le volume de diffusion**, au motif qu'une fiche annonçant « 137ᵉ des 147 artistes » desservirait le nom qu'elle porte. Le propriétaire a corrigé le raisonnement, et la correction déplace le problème là où il est :

> *« Les rotations c'est de la stratégie radio, donc nombre de passage. En revanche la notoriété d'un artiste est indépendante dans les recherches des personnes. Un groupe comme ABBA, immense groupe, ne peut pas être relégué dans les profondeurs du classement — je parle bien de fiche, et non de la diffusion réelle. »*

Le défaut n'était pas dans la sélection mais dans **la formulation du gabarit**. Le rang est une conséquence de choix de programmation ; affiché sur une fiche consultée par quelqu'un qui cherche « ABBA radio » et ne connaît pas la station, il ne se lit pas « notre grille tourne peu ABBA » mais « ABBA est un petit artiste ». Le chiffre est exact, la lecture qu'il induit est fausse, et elle dessert précisément les noms qui devraient servir de porte d'entrée.

**Le gabarit anglais n'affiche donc aucun rang.** Les quatre tuiles deviennent :

| Français | Anglais |
|---|---|
| passages sur trois mois | plays over three months |
| % de l'antenne | of our airtime |
| **Nᵉ sur 147 artistes** | **titres en rotation** |
| **Nᵉ des M artistes `<genre>`** | **fréquence hebdomadaire** |

Sont écartés pour la même raison : la phrase de quartile (« parmi les présences les plus occasionnelles »), l'écart à la moyenne du catalogue, et la formulation « au-dessus / en dessous » des voisins, devenue « **also in similar rotation** ». Rien n'est perdu en vérifiabilité : tout reste calculé à partir du rapport de diffusion, la fenêtre de mesure est affichée, et la règle du §62 — ne jamais écrire de prose générée sur une fiche — tient inchangée.

Le résultat, sur les deux extrêmes du catalogue :

- **ABBA** : *18 plays over three months · 0.11 % of our airtime · 6 tracks in rotation · 1.4× per week*
- **Madonna** : *312 plays · 1.93 % · 8 tracks in rotation · 23.7× per week*

Aucune des deux fiches ne prétend classer l'artiste. La différence de volume reste visible pour qui lit les chiffres, ce qui est honnête ; elle n'est simplement plus présentée comme un palmarès.

⚠️ **Les 129 fiches françaises indexées gardent le rang**, décidé aux §61-§63. Le propriétaire a choisi de voir d'abord le résultat en anglais avant de décider d'y toucher — modifier 129 pages indexées dans le même lot que la création des anglaises aurait fait deux choses à vérifier au lieu d'une.

### Comment une fiche anglaise existe

Nouveau fichier `src/data/artists-en.js`, séparé de `artists.js` **volontairement** : ce dernier est la source unique des passages et des titres, réécrite à chaque dépouillement du rapport RadioKing (§63) : y mêler des traductions les exposerait à être écrasées.

⚠️ **La présence d'un slug dans `ARTISTS_EN` est ce qui décide qu'une fiche anglaise existe.** `getStaticPaths` ne génère que ces pages. Ajouter une entrée suffit à créer la fiche — le reste (passages, part d'antenne, titres, voisins, indexation) est calculé. C'est exactement l'économie recherchée : le coût par artiste retombe aux seuls textes écrits à la main.

**20 fiches** pour ce premier lot, dont les six citées par le propriétaire : Madonna, Michael Jackson, Queen, Abba, The Beatles, Elton John, Phil Collins, Wham!, Eurythmics, Duran Duran, Rick Astley, Tears For Fears, Simple Minds, A-ha, Sade, Simply Red, Ed Sheeran, Coldplay, Dua Lipa, Imagine Dragons.

⚠️ Les `facts` sont des **traductions** de la version française, pas des textes nouveaux : ne jamais y ajouter un fait absent côté français, et répercuter ici toute correction faite là-bas. Même règle qu'aux §66-§68, où quatre erreurs factuelles avaient été trouvées dans les fiches d'origine.

### Maillage

- **Un artiste voisin n'est lié que s'il a lui-même une fiche anglaise** ; sinon son nom reste en texte simple. L'information factuelle est conservée, le lien vers du français évité (§82). Sur la fiche Madonna, `David Guetta (333 plays)` apparaît ainsi en gras sans lien.
- **Le bloc quiz est masqué** : les 8 quiz n'existent qu'en français. Il reviendra de lui-même quand un quiz anglais existera (lot 5).
- Le renvoi thématique de bas de fiche pointe vers une page anglaise, choisie par artiste dans `artists-en.js` : `80s throwback radio`, `European chill radio` ou `feel-good music radio`.
- ⚠️ La paire `hreflang` n'est posée **que** pour les artistes réellement traduits, des deux côtés. Une fiche française sans équivalent anglais n'émet aucun `hreflang` — vérifié : `artiste-shakira.html` n'en porte aucun.

### Vérifications

Build : **283 pages** (263 + 20), aucune erreur, 2 langues indexées. Sur `dist/` :

| Contrôle | Résultat |
|---|---|
| Fiches artistes anglaises | 20 |
| Mention d'un classement de station sur une fiche anglaise | **0** (recherche sur `of 147`, `catalogue average`, `above`, `below`, `quartile`) |
| Liens vers du français depuis une fiche anglaise | 0 |
| Liens internes | **41 004 vérifiés, 0 cible absente** |
| URL du sitemap absentes de `dist/` | 0 (265 URL) |
| Pages en `hreflang` | 60 = 30 paires, réciprocité et symétrie vérifiées |
| `<title>` de moins de trois mots | 0 |
| Pages en `noindex` | 19, inchangé |

⚠️ Un contrôle automatique cherchant `rank ` a d'abord signalé trois fiches. Les trois étaient des faux positifs : « They **rank** among the best-selling recording artists » (fait sur ABBA), « Igor F**rank** Remix » (nom de piste), « the p**rank** of redirecting » (rickrolling). **Un contrôle par mot-clé sur du texte libre doit être relu avant d'être cru** — la recherche ciblée sur les formulations de classement de la station, elle, ne remonte rien.

### Reste à faire

- **Lot 5** : traduire un ou deux quiz, ce qui fera réapparaître le bloc quiz sur les fiches anglaises.
- **Décision en attente** : appliquer ou non la même reformulation aux 129 fiches françaises.
- Les 127 autres artistes internationaux du catalogue peuvent recevoir une fiche anglaise à tout moment — une entrée dans `artists-en.js` suffit.

---

*Dernière mise à jour : 2026-08-17, fiches artistes anglaises et reformulation des chiffres de diffusion (§86).*

---

## 87. Les vingt fiches anglaises n'avaient aucune porte d'entrée, et le service worker faussait tous les essais en local (2026-08-17)

Deux défauts relevés par le propriétaire en testant le §86, tous deux plus importants qu'ils n'en avaient l'air.

### 1. Vingt pages qu'on ne pouvait atteindre que par la recherche

*« Je ne vois pas où se trouve artistes en anglais, mais quand je fais une recherche je tombe sur les fiches. »*

Exact, et ce n'était pas un problème d'ergonomie mais de maillage. Les 20 fiches du §86 étaient au sitemap et liées entre elles — et à rien d'autre. Vingt pages qui ne reçoivent de liens que d'elles-mêmes forment un îlot : un lecteur ne les trouve pas, un robot leur attribue le poids que leur donnent leurs liens entrants, c'est-à-dire presque rien. Le §61 avait fait tout l'inverse côté français.

Deux corrections :

- **Une page de regroupement**, `/en/artists-on-radio-odyssey.html`, qui présente les 20 fiches avec genre, origine et nombre de titres en rotation.
- **Un quatrième groupe « Artists » dans la navigation anglaise**, contenant la page de regroupement et cinq fiches en accès direct. Le menu anglais compte désormais Listen · Calm & Focus · Artists · About.

⚠️ **La page de regroupement classe par époque, jamais par nombre de passages.** Trier cette liste par volume de diffusion réintroduirait exactement le palmarès retiré des fiches au §86 — au niveau supérieur, et de façon encore plus visible. Deux sections : « The classics we keep playing » (16) et « On today's playlist » (4), l'appartenance étant portée par un champ `ere` dans `artists-en.js` plutôt que déduite d'un chiffre.

Effet mesuré sur le HTML construit : les fiches reçoivent désormais **de 2 à 40 liens entrants** chacune, aucune n'en reçoit un seul ou zéro.

### 2. Le service worker faussait tous les essais en local

Le propriétaire est tombé sur la page « Pas de connexion » en aperçu local, avec une navigation erratique et des fiches invisibles — alors que son `dist/` contenait bien les 20 pages, construites après le commit.

**C'était le service worker.** Enregistré sur `localhost` comme sur la production, il s'intercalait entre le navigateur et le serveur d'aperçu : cache de l'ancienne structure du site, page hors ligne servie dès que l'aperçu redémarre, et correctif qu'on croit inopérant alors qu'il est simplement invisible.

⚠️ **Ce n'était pas la première fois : c'est le troisième diagnostic faux qu'il provoque.** Au §84, la recherche paraissait cassée en anglais alors qu'elle était réparée. Au §86, les fiches semblaient absentes alors qu'elles étaient construites. À chaque fois, du temps perdu à chercher un défaut inexistant dans le code.

**Le service worker ne s'enregistre plus que sur `www.radio-odyssey.com`** (une condition sur `location.hostname` dans `Layout.astro`). En production, rien ne change : même installation sur l'écran d'accueil, même fonctionnement hors ligne, même stratégie de cache. En local et sur les préversions Vercel, il disparaît — **ce que montre l'aperçu redevient exactement ce que le build a produit.**

⚠️ Conséquence à connaître : le mode hors ligne et l'installation PWA ne sont donc plus testables en local. Ils ne l'étaient déjà pas utilement — le cache local mentait plus qu'il n'informait. Pour les vérifier, c'est en production, ou sur `app.radio-odyssey.com` pour l'application, qui a son propre service worker et n'est pas concernée par ce changement.

### Vérifications

Build : **284 pages**, aucune erreur, 2 langues indexées. Sur `dist/` : 39 pages anglaises (17 éditoriales + 20 fiches + 1 regroupement + l'accueil), **41 843 liens internes vérifiés sans une cible absente**, 266 URL au sitemap toutes présentes, aucune fiche artiste anglaise en dessous de 2 liens entrants, et la condition `surLaProd` bien présente dans le HTML construit.

### Reste à faire

Lot 5 (un ou deux quiz traduits, ce qui fera réapparaître le bloc quiz sur les fiches), et la décision en attente sur la reformulation des 129 fiches françaises.

---

*Dernière mise à jour : 2026-08-17, page de regroupement des artistes anglais et service worker limité à la production (§87).*

---

## 88. La pause depuis l'écran verrouillé ne tenait pas — et le correctif était déjà dans le dépôt, retiré pour la mauvaise raison (2026-08-17)

Signalé par le propriétaire en testant l'appli installée après le déploiement : *« si je n'appuie pas sur play, et que j'ouvre l'iPhone, au bout de 3 ou 4 secondes, la diffusion de l'appli reprend. »* Précision décisive apportée ensuite : **la reprise ne se produit qu'après déverrouillage**, jamais téléphone verrouillé.

Cette précision élimine iOS comme cause. Si le système rendait la session audio de lui-même, la musique repartirait sans qu'on touche à rien. Ce qui déclenche, c'est le retour de l'appli au premier plan — donc du code, donc réparable.

### L'enchaînement

1. Pause depuis l'écran verrouillé → le gestionnaire Media Session appelait `player.pause()`, **sans marquer que la pause venait de l'auditeur**.
2. L'événement `pause` remonté par l'élément devenait alors indiscernable d'une **interruption système** (appel, Siri, Bluetooth). Le gestionnaire d'interruption faisait son travail : garder `playing = true` pour reprendre plus tard. Comportement voulu, et juste — dans ce cas-là.
3. Téléphone verrouillé, la tentative de reprise échouait : iOS avait donné la session à l'app Musique.
4. Au déverrouillage, l'écouteur `visibilitychange` voyait `playing === true` et `player.paused === true`, et relançait la lecture. Avec la temporisation de 1,2 s et la mise en mémoire : les trois à quatre secondes observées.

### Le correctif existait, et son retrait avait coûté ce défaut

Le commentaire du §77.1, en tête du bloc Media Session, listait comme contournement raté n°1 : *« Poser `userPaused` pour que la pause tienne : Musique démarre. »*

⚠️ **C'est exact, et c'était mal classé.** Ce contournement avait été évalué sur sa capacité à empêcher l'app Musique de démarrer — il échoue, c'est établi et ça n'est pas remis en cause. Mais il ne servait pas qu'à ça : il empêchait aussi la lecture de repartir seule au déverrouillage. En le retirant, on n'a réglé aucun problème et on en a rouvert un. **Deux symptômes distincts avaient été confondus sous un seul verdict.**

Rétabli, pour cette raison-là uniquement :

```js
navigator.mediaSession.setActionHandler('pause', () => { userPaused = true; player.pause(); });
```

Le commentaire du §77.1 a été réécrit en conséquence : le point n°1 porte désormais un avertissement explicite pour qu'il ne soit pas re-supprimé un jour comme un contournement inopérant.

**Ce qui change** : la pause tient. La lecture ne repart plus au déverrouillage, et RadioKing cesse de compter comme temps d'écoute une lecture que personne n'a demandée — ce qui n'est pas anodin quand on arbitre sur les 35 % d'écoutes de moins de 30 secondes et sur l'écart de durée moyenne entre le site et l'appli.

**Ce qui ne change pas** : l'app Musique démarre toujours. ⚠️ Le §77.1 reste vrai dans son ensemble, l'impasse n'est pas rouverte.

**Ce qui est préservé** : une vraie interruption ne passe pas par ce gestionnaire — la reprise automatique continue donc de jouer son rôle là où elle sert.

### Relevé au passage

⚠️ La copie de sauvegarde faite avant modification (`index.html.avant-…`, ce dépôt n'ayant pas de dépôt distant) **aurait été publiée et lisible publiquement** : `npx vercel --prod` envoie le dossier entier, et `.vercelignore` prévient explicitement de ce piège en tête de fichier. Trois règles y ont été ajoutées (`*.avant-*`, `*.backup`, `*.bak`).

`CACHE_VERSION` passée de `v20` à `v21`, comme l'impose `CLAUDE.md` à chaque publication.

### À vérifier avant publication

Test iPhone obligatoire, sur l'appli **installée depuis son icône**, pas dans Safari : lancer la lecture, verrouiller, mettre en pause depuis l'écran verrouillé, déverrouiller, et **attendre dix secondes sans rien toucher**. La lecture ne doit pas repartir. Puis vérifier qu'un appui sur play la relance normalement.

### Le dépôt de l'appli est enfin sauvegardé

En attente depuis le §76, fait dans la foulée : `github.com/dactarus/radio-odyssey-app`, **dépôt privé**, 26 commits, historique complet. Le code de l'appli n'existait jusque-là que sur une seule machine.

⚠️ **Privé, et pas par principe.** Le dépôt du site est public sans inconvénient — c'est du contenu. Celui-ci contient `admin.html` et `api/send.js`, dont `.vercelignore` décrit lui-même la faiblesse : mot de passe comparé en clair, sans limitation du nombre de tentatives. Publier la description d'un point faible de son propre service revient à en offrir la moitié du travail. Et un dépôt privé peut être ouvert plus tard ; l'inverse n'existe pas.

Vérifications avant envoi : aucun secret en dur dans les fichiers **ni dans les 25 commits d'historique** — tout passe par les variables d'environnement Vercel. Vérification après envoi, depuis l'extérieur et sans être authentifié : l'adresse renvoie un 404, la confidentialité est donc effective.

⚠️ **Le dépôt n'est pas rattaché au projet Vercel, et ne doit pas l'être sans décision explicite.** La publication reste `npx vercel --prod`. Un rattachement ferait de chaque `git push` un déploiement — un commit de travail partirait en production.

---

*Dernière mise à jour : 2026-08-17, pause de l'écran verrouillé qui tient enfin (§88).*

---

## 89. Version anglaise — lot 5 : le quiz des années 80, et la fin du chantier (2026-08-17)

Dernier lot. Le choix du quiz à traduire s'est fait sur les données plutôt qu'à l'instinct : pour chacun des huit quiz, combien de bonnes réponses sont des artistes internationaux, et combien ont déjà une fiche anglaise.

| Quiz | Réponses internationales | Dont une fiche anglaise |
|---|---|---|
| **années 80** | 17 / 20 | **8** |
| records | 19 / 20 | 5 |
| années 90 | 17 / 20 | 4 |
| années 2000 | 17 / 20 | 0 |

Le quiz des années 80 l'emporte largement : c'est l'identité de la station, et ses bonnes réponses recoupent huit des vingt fiches traduites au §86 — donc huit fiches qui regagnent leur bloc quiz du même coup.

### Les questions ne se traduisent pas

C'est la découverte qui a rendu ce lot rapide : les questions sont des **titres de morceaux et des noms d'artistes**. « Billie Jean », « Take On Me », Michael Jackson, A-ha — rien de tout cela n'a de version française. Les vingt questions sont donc reprises à l'identique, et seuls l'habillage et le moteur ont été traduits.

⚠️ **Conséquence à connaître : c'est le seul endroit où les deux pages peuvent diverger.** Si une question est corrigée d'un côté, il faut la corriger de l'autre. Un contrôle automatique compare désormais les vingt intitulés des deux pages construites.

Le moteur est une copie, comme pour les cinq quiz français par décennie (§69). Assumé : le mutualiser obligerait à refondre six pages pour un gain nul aujourd'hui.

### Le bloc quiz revient tout seul sur les fiches

Nouveau module `data/quiz-artistes-en.js`, jumeau de `quiz-artistes.js` avec une différence de périmètre : il ne lit que `src/pages/en/*quiz*.astro`. Une fiche anglaise ne peut donc jamais renvoyer vers un quiz français (§82).

Le §86 avait masqué ce bloc faute de quiz anglais. Il n'a pas fallu le rallumer : la condition existait déjà, et le bloc est réapparu de lui-même **sur exactement les huit fiches attendues** — Michael Jackson, Queen, Wham!, Madonna, A-ha, Simple Minds, Phil Collins, Sade. Traduire un second quiz l'étendra sans toucher au gabarit.

⚠️ Comme côté français, si l'extraction ne trouve plus rien, le bloc disparaît **sans erreur au build** — c'est arrivé au §69. Le contrôle de non-régression est donc explicite : après build, comparer la liste des fiches portant le bloc à celle des bonnes réponses du quiz.

`NewsletterCapture.astro` est devenu bilingue au passage : le formulaire apparaît sur les pages de quiz, il aurait été en français au milieu d'une page anglaise. La liste Brevo et le double opt-in sont inchangés. ⚠️ Le champ `EMAIL` et le piège à robots `email_address_check` sont imposés par Brevo (§74) — ne pas les renommer.

### Vérifications

Build : **285 pages**, aucune erreur, 2 langues indexées. Sur `dist/` : **42 067 liens internes vérifiés sans une cible absente**, 267 URL au sitemap toutes présentes, 62 pages en `hreflang` réciproques, aucun libellé français visible sur le quiz anglais, aucun lien vers du français depuis lui, et les 20 questions identiques des deux côtés.

⚠️ **Un quiz est interactif : aucun contrôle statique ne dit s'il fonctionne.** Vérifié sur navigateur piloté — la première réponse affiche « ✅ Correct! », les dix questions s'enchaînent, l'écran « Perfect score! » débloque le round bonus, zéro erreur JavaScript. C'est le même principe qu'au §84 : le HTML construit peut être parfait et le comportement mort.

### Le chantier anglais est terminé

Cinq lots, du §81 au §89 :

| Lot | Résultat |
|---|---|
| 1 (§81) | 13 pages sous `/en/`, 13 redirections 301, `hreflang` corrigé sur les 258 pages |
| 2 (§82) | Accueil `/en.html`, interface entièrement bilingue, 5 pages traduites |
| 3 (§83) | Bloc E-E-A-T sur les deux pages anglaises de cohérence cardiaque |
| 4 (§86-§87) | 20 fiches artistes, page de regroupement, groupe « Artists » au menu |
| 5 (§89) | Quiz des années 80, bloc quiz rebranché sur 8 fiches |

**40 pages anglaises** au total, contre 13 pages sans accueil ni navigation lisible au départ.

Trois défauts trouvés en chemin n'avaient rien à voir avec l'anglais et étaient **en production depuis des mois** : le `hreflang` auto-référent des 258 pages (§81), la recherche interne et le bandeau cookies morts après toute navigation interne (§84), et le service worker qui faussait chaque essai en local (§87). Aucun n'aurait été trouvé sans le test manuel du propriétaire.

### Reste ouvert

- **Décision en attente** : appliquer ou non aux 129 fiches françaises la reformulation des chiffres de diffusion du §86.
- Un second quiz anglais (le quiz « records », 19 réponses internationales sur 20) étendrait le bloc quiz à cinq fiches de plus.
- Les 127 autres artistes internationaux du catalogue : une entrée dans `artists-en.js` suffit pour chacun.

---

*Dernière mise à jour : 2026-08-17, quiz anglais des années 80 — le chantier anglais est terminé (§89).*

---

## 90. Les cinq quiz en anglais, une vraie question devant chaque titre, et un mot français qui avait échappé à tout (2026-08-17)

Trois retours du propriétaire après publication du §89, tous les trois justes.

### 1. « Tenter le bonus » était resté en français

Après dix bonnes réponses, le bouton du round bonus s'affichait en français sur le quiz anglais. Corrigé — mais c'est la manière dont il a échappé aux contrôles qui mérite d'être retenue.

⚠️ **Ma détection de français résiduel cherchait des accents et une liste de mots courants** (`les`, `des`, `votre`, `réponse`, `années`…). « Tenter le bonus » n'a ni accent ni aucun de ces mots. Le contrôle a donc affiché « 0 chaîne française restante » sur une page qui en contenait une, bien visible, sur un écran que tout joueur atteint en réussissant.

**Une détection par mots-clés sur du texte libre ne prouve rien.** Elle avait déjà produit trois faux positifs au §86 (« They **rank** among… », « Igor F**rank** Remix », « the p**rank** of… ») ; elle produit ici un faux négatif, plus coûteux. Le contrôle fiable est comparatif : lister toutes les chaînes lisibles de la page anglaise et de la française, et examiner celles qui sont identiques sans être des noms propres.

### 2. La question posait un titre, sans poser de question

*« Devant chaque titre dans la question, il faut mettre "Qui chante… et le titre". Ce serait plus convivial. »*

L'affichage montrait `🎵 "Billie Jean"` — un titre nu, à charge pour le joueur de deviner ce qu'on lui demande. Il montre désormais **`🎵 Qui chante « Billie Jean » ?`** et, côté anglais, **`🎵 Who sings "Billie Jean"?`**. Appliqué aux cinq quiz français et aux cinq anglais.

⚠️ **Seul l'affichage a changé, jamais la donnée.** Le champ `track` reste le titre nu, parce que `data/quiz-artistes.js` l'extrait au build pour alimenter le bloc « dans nos quiz » des fiches artistes. Y écrire « Qui chante… » aurait fait apparaître la question entière sur les fiches — et surtout, une modification du format d'extraction casse ce croisement **sans erreur au build** (constaté au §69).

### 3. « Pour la version anglaise le quiz est caché »

Exact : il était rangé dans le groupe « Artists » du menu, donc introuvable pour qui cherche un jeu. Deux corrections, et l'occasion de traduire les quatre décennies restantes.

- **Les cinq quiz anglais existent** : 80s, 90s, 2000s, 2010s, 2020s.
- **Une page de regroupement** `/en/music-quizzes.html` — cinq décennies, 100 questions.
- **Un groupe « Quizzes » à part entière** dans le menu anglais, qui en compte désormais cinq : Listen · Calm & Focus · Artists · Quizzes · About.

**Méthode employée pour les quatre nouveaux** : ils n'ont pas été traduits depuis le français, mais **fabriqués à partir du quiz anglais déjà vérifié**, en n'y injectant que les questions de la décennie visée et en renommant les identifiants. Aucun français ne pouvait donc réapparaître — la base n'en contenait plus. Les libellés propres aux années 80 (page de catégorie, mentions « italo-disco ») ont été remplacés par des formulations valables pour toutes les décennies, faute de page de catégorie anglaise pour les autres.

Effet secondaire utile : le bloc quiz des fiches artistes anglaises est passé de **8 à 12 fiches**, sans toucher au gabarit — `quiz-artistes-en.js` lit tous les quiz anglais présents.

### Vérifications

Build : **290 pages**, aucune erreur, 2 langues indexées. Sur `dist/` : **43 291 liens internes vérifiés sans une cible absente**, 272 URL au sitemap toutes présentes, 70 pages en `hreflang` réciproques, aucun libellé français visible sur les six pages de quiz anglaises.

⚠️ **Le renommage des identifiants était le vrai risque de ce lot.** Passer `quiz80-` à `quiz90-`, `quiz2000-`… touche à la fois le balisage, le CSS et le JavaScript qui les cherche par `getElementById`. Un seul identifiant oublié et le moteur reste muet — sans erreur en console, puisqu'il ne trouverait simplement rien. Les cinq quiz ont donc été essayés sur navigateur piloté : question affichée, réponse cliquée, retour « ✅ Correct! » obtenu, zéro erreur JavaScript. **C'est le seul contrôle qui pouvait le dire.**

### Reste ouvert

- Décision en attente sur la reformulation des chiffres des 129 fiches françaises (§86).
- Les trois quiz thématiques français (records, noms de scène, coulisses) ne sont pas traduits ; celui sur les records a 19 réponses internationales sur 20.

---

*Dernière mise à jour : 2026-08-17, cinq quiz anglais, question reformulée dans les deux langues (§90).*

---

## 91. L'invitation aux quiz arrive sur l'accueil anglais, et la règle des fiches françaises est actée (2026-08-17)

### L'accueil anglais n'invitait pas à jouer

Relevé par le propriétaire : *« je ne sais pas si tu mets les quiz sur la page d'accueil anglaise comme pour la version française. »* Non — l'accueil français porte cette invitation depuis le §71, l'anglais ne l'avait pas, alors que les cinq quiz existaient désormais.

⚠️ **Le piège du §85 s'est représenté, et il a failli passer.** Recopier le balisage sur l'accueil anglais aurait produit un bloc **sans habillage** : ses 61 lignes de CSS vivaient dans un `<style is:global>` déclaré dans `src/pages/index.astro`, et un style déclaré dans une page n'est servi qu'avec cette page — « global » qualifie sa portée dans le document, pas les pages qui le reçoivent. C'est exactement ce qui avait obligé à extraire `NowPlaying.astro`.

D'où `QuizInvite.astro`, commun aux deux accueils : huit pastilles côté français, cinq côté anglais, un seul CSS.

⚠️ Une balise fermante en trop est restée lors de l'extraction du bloc hors de `index.astro`. Le build l'a signalée immédiatement (`Closing tag '</div>' has no matching opening tag`) — sur **l'accueil**, la page la plus consultée du site. Rappel de ce que le §85 avait déjà montré : une extraction de balisage se vérifie par un build, jamais à l'œil.

### La règle des fiches artistes est arrêtée

Le §86 laissait une décision en attente : appliquer ou non aux 129 fiches françaises la reformulation des chiffres de diffusion. **Tranchée, et dans le sens du non.** Les mots du propriétaire :

> *« Pour les artistes français je n'y toucherai pas, ça reflète la radio. Ce qui était important c'est qu'à l'international on est en recherche de notoriété de l'artiste dans sa recherche ; on ratisse plus large à l'international avec des très gros artistes. Mais pour la version française, ça fait les deux. »*

⚠️ **Ce n'est pas une incohérence entre les deux langues, c'est une différence d'intention de recherche** — et c'est la raison pour laquelle il ne faut pas « harmoniser » un jour les deux gabarits en croyant bien faire :

- **En français**, le lecteur connaît la station ou vient la découvrir. La fiche fait les deux métiers à la fois : informer sur l'artiste et rendre compte de la programmation. Le rang y est une information sur *nous*, et il est lu comme tel.
- **En anglais**, la recherche porte sur la notoriété de l'artiste, pas sur une station inconnue du visiteur. Sur de très gros noms — ABBA, The Beatles, Queen —, « 137ᵉ sur 147 » ne se lit pas « notre grille tourne peu cet artiste » mais « cet artiste est mineur ».

La consigne est reportée dans `CLAUDE.md`, à sa place : les points de vigilance du silo artistes, là où quelqu'un qui s'apprête à modifier un gabarit la trouvera.

### Vérifications

Build : **291 pages**, aucune erreur. Les deux accueils portent le bloc avec **le CSS effectivement servi** (vérifié dans la feuille construite, pas seulement dans le balisage), huit pastilles côté français, cinq côté anglais, accroche dans la bonne langue. **43 297 liens internes vérifiés sans une cible absente.**

Et un point de méthode : les trois fichiers touchés ont des **empreintes MD5 identiques** entre le conteneur où le build a été vérifié et la machine du propriétaire — la correction validée est bien celle qui est livrée.

### Au passage

Le propriétaire ne voyait qu'un seul quiz en anglais. Vérification faite depuis l'extérieur : les cinq étaient bien en ligne, page de regroupement et menu compris. Son `dist/` local datait d'avant les §89 et §90, et son navigateur gardait l'ancienne page. ⚠️ Réflexe à garder : avant de chercher un défaut, vérifier **ce qui est réellement servi** — c'est la troisième fois de la journée que la question se pose (§86, §87, §91).

---

*Dernière mise à jour : 2026-08-17, invitation aux quiz sur l'accueil anglais et règle des fiches artistes actée (§91).*

---

## 92. « Where to start » : une liste à la Prévert devient cinq cartes (2026-08-17)

Remarque du propriétaire sur l'accueil anglais : *« le panneau "Where to start" est super long en scroll, ça fait bizarre par rapport au reste de la page, ce n'est pas du tout équilibré, ça fait une liste à la Prévert. »*

Il avait raison, et le chiffre le dit mieux que l'impression : le bloc affichait les **29 pages du menu anglais les unes sous les autres**, chacune en carte de deux lignes avec sa flèche. Il occupait à lui seul près de la moitié de la hauteur de la page, au milieu de sections courtes — un déséquilibre de rythme, pas seulement de longueur.

⚠️ Défaut de conception dès l'origine, aggravé mécaniquement : la section parcourait `EN_NAV_CATEGORIES`, donc **chaque page ajoutée au menu l'allongeait**. Elle est passée de 15 à 29 entrées entre le §82 et le §90 sans que personne y regarde. Une section qui grandit toute seule doit être conçue pour ça dès le départ.

Elle tient désormais en **cinq cartes de groupe** sur deux colonnes, chacune avec son icône, une phrase d'orientation et ses pages en pastilles. La dernière carte s'étend sur toute la largeur quand le nombre de groupes est impair, sinon elle laisse un vide qui déséquilibre la grille à son tour.

Une phrase d'orientation par groupe a été ajoutée à `EN_NAV_CATEGORIES` (`intro`) : sans elle, la carte n'est qu'un tas de pastilles.

Au passage, l'accroche annonçait *« Fifteen pages in English »* — vrai au §82, faux depuis. Elle ne compte plus.

### Vérifications

Build : 291 pages, aucune erreur. Mesuré sur navigateur piloté, à 1280 px : le bloc fait **679 px de haut, soit 13 % de la page**, contre près de la moitié auparavant. Cinq cartes, deux colonnes, 29 pastilles — la même information, sans une seule page perdue.

⚠️ **Deuxième extraction de balisage de la journée, deuxième balise orpheline.** Le découpage a laissé la queue de l'ancien bloc (`</>`, `))}`, un `</div>`), et le build a refusé de compiler. Comme au §91 : une extraction se vérifie par un build, jamais à l'œil. Correction appliquée dans le conteneur de vérification puis rejouée sur la machine du propriétaire, **empreintes MD5 identiques des deux côtés**.

---

*Dernière mise à jour : 2026-08-17, resserrement du bloc « Where to start » (§92).*

---

## 93. Search Console : 135 pages non indexées, deux familles, une seule à corriger (2026-08-17)

Le propriétaire relève dans la Search Console **139 pages non indexées pour 112 indexées** (données au 14/08/2026). Un tel écart mérite d'être ouvert avant de conclure quoi que ce soit : la répartition par motif dit presque tout.

| Motif | Pages |
|---|---|
| Détectée, actuellement non indexée | **135** |
| Page avec redirection | 3 |
| Autre page avec balise canonique correcte | 1 |
| Explorée, actuellement non indexée | **0** |

⚠️ **Le zéro est le chiffre important.** « Explorée, actuellement non indexée » signifie *Google a lu la page et l'a jugée sans intérêt* — c'est le seul motif qui porte un jugement de qualité. Il est à zéro. « Détectée » signifie seulement *connue, pas encore visitée* : c'est une file d'attente, pas un verdict. Confondre les deux fait corriger un problème qui n'existe pas.

Lecture des 135 URLs : elles se répartissent en deux familles qui n'ont rien à voir.

### Famille 1 — une centaine de fiches artistes en attente de crawl

Une centaine de `www.radio-odyssey.com/artiste-*.html`, publiées entre le 11 et le 14/08. **147 pages apparues en trois jours sur un site qui en comptait 110** : le budget de crawl ne suit pas, et c'est normal. Aucune action. Le sitemap les déclare, IndexNow les a signalées, elles entreront par vagues. Y toucher serait s'agiter.

### Famille 2 — une vingtaine d'URLs fantômes que Google ne pourra jamais retirer

Une vingtaine de `radio-odyssey.com/sitemap.xml/<slug>.html` — **sans `www`**, héritage de l'ancien site Mobirise, où le plan du site était un dossier. `vercel.json` les traite depuis longtemps : cinq règles nommées, plus le fourre-tout `/sitemap.xml/:slug.html` → `/:slug.html`, toutes en 301.

Ces redirections n'ont jamais été vues. `robots.txt` portait `Disallow: /sitemap.xml/` : **une URL interdite au crawl ne peut pas être constatée redirigée.** Google la connaît, ne peut pas la visiter, ne peut donc pas apprendre qu'elle a déménagé — et la garde indéfiniment en « détectée ». Le robots.txt, censé faire le ménage, était exactement ce qui empêchait le ménage de se faire.

C'est **mot pour mot le raisonnement du §79**, écrit la veille pour `/console.html` : *« une URL interdite au crawl ne peut pas être constatée disparue »*. La ligne voisine, dans le même fichier, relevait du même traitement — et le §79 la déclare explicitement « toujours justifiée ». La leçon avait été tirée sans être appliquée au cas d'à côté.

**Ligne retirée.** `Disallow: /hors-ligne.html` reste : c'est la page de repli du service worker, sans contenu propre, et rien ne redirige depuis elle.

Aucun effet sur le sitemap lui-même : la directive visait `/sitemap.xml/` **avec barre finale**, donc le dossier fantôme, jamais le fichier `/sitemap.xml`. La ligne `Sitemap:` est intacte.

### À retenir

Une règle de `robots.txt` et une règle de redirection qui portent sur la même adresse **se neutralisent** : la première gagne toujours, et elle gagne en silence. Avant d'ajouter un `Disallow`, vérifier qu'aucune redirection ne concerne le chemin visé. ⚠️ Deux occurrences en deux jours dans un fichier de quatre lignes.

---

*Dernière mise à jour : 2026-08-17, retrait du blocage qui empêchait les 301 du plan de site fantôme d'être vues (§93).*

---

## 94. Le premier quiz thématique en anglais, et un moteur qui parle deux langues (2026-08-17)

Les cinq quiz par décennie traduits aux §89-§90 avaient un privilège dont personne n'avait mesuré la portée : **il n'y avait rien à traduire dedans**. Une question y est un titre et quatre noms d'artistes. Le quiz des records est le premier où chaque énoncé est une phrase — et une phrase ne se traduit pas seulement, elle **se réévalue**.

### Le moteur parlait français en dur

`QuizBlock.astro` — le moteur partagé par les trois quiz thématiques français — portait **onze chaînes écrites en dur** : « Question suivante », « Tenter le bonus », « Votre score », « Recommencer », et surtout quatre chaînes produites à l'exécution par le script (« ✅ Bonne réponse ! », « ❌ Raté — la bonne réponse est surlignée en vert. », le compteur de progression, le verdict du sans-faute sans bonus).

C'est exactement le défaut relevé par le propriétaire au §90 sur les quiz par décennie : *« on a "tentez le bonus" (en français donc) »*. Les cinq copies du moteur avaient été traduites une par une ; le moteur partagé, lui, n'avait jamais servi qu'en français, donc personne ne l'avait regardé.

Les libellés sont désormais dans `QUIZ_UI` (`data/i18n.js`), avec une prop `lang` sur le composant. ⚠️ **Les quatre chaînes du script transitent par des attributs `data-`**, pas par `define:vars` : le contenu du script changerait d'une langue à l'autre, il serait réexécuté à chaque navigation client-side, et le `const` généré lèverait une SyntaxError de redéclaration (§85).

`QUIZ_UI` est volontairement séparé d'`UI` : `UI` est chargé par les composants de mise en page, donc par les 291 pages. Ces libellés-ci ne servent qu'à sept d'entre elles.

### Preuve que le français n'a pas bougé

Trois quiz français en production utilisent ce moteur. Le contrôle n'a pas été « ça a l'air pareil » : le HTML construit de `/quiz-records-radio-odyssey.html` a été **comparé fragment par fragment entre la version d'avant et celle d'après**. Six fragments diffèrent — le conteneur (qui gagne cinq attributs `data-`) et le corps du script. **Aucun texte visible n'a changé d'un octet.**

### Deux écarts assumés dans la traduction

Le quiz anglais n'est pas un décalque, et c'est le point de méthode de ce lot.

- **La question sur Amir** (6ᵉ à l'Eurovision 2016 pour la France) est remplacée par le record de fréquentation de la tournée de Coldplay. Amir, M. Pokora, Christophe Willem et Soprano forment un quatuor illisible pour un lecteur anglophone : la question ne se joue pas, elle se subit. ⚠️ Le fait qui la remplace n'est **pas nouveau** — il est déjà publié et vérifié dans les deux langues (`artists.js` et `artists-en.js`). Règle du §86 tenue : on ne crée pas de fait à l'occasion d'une traduction.
- **Les distracteurs de la question « Eurovision 1988 pour la Suisse »** passent de Vanessa Paradis / Mylène Farmer / Zazie à Kim Wilde / Kylie Minogue / Tina Turner. La bonne réponse — Céline Dion — ne bouge pas ; ce sont les fausses pistes qui étaient devenues des non-réponses.

Les 18 autres questions sont identiques des deux côtés. ⚠️ Une correction d'un côté doit être répercutée de l'autre.

⚠️ **Ce constat vaut pour la suite du chantier.** Les deux quiz thématiques restants (noms de scène, coulisses) demanderont le même travail d'arbitrage, question par question — pas une traduction. Le quiz des noms de scène est le plus favorable : Sting, Avicii, Daft Punk, Texas, Stromae y sont tous internationaux.

### Branchement

Le croisement quiz ↔ fiches anglaises s'est fait **sans une ligne de code** : `data/quiz-artistes-en.js` accepte déjà le format `enonce:` en plus de `track:`, et lit tout `src/pages/en/*quiz*.astro`. Seule une entrée dans sa table `LIBELLES` était nécessaire. ⚠️ Le nom du fichier doit contenir « quiz » — c'est le glob qui décide.

La page de regroupement passe à **deux groupes**, « by decade » et « by theme » : une liste plate aurait rangé un quiz de records au milieu des décennies, ce qu'il n'est pas. Le second groupe est fait pour accueillir les deux autres si leur traduction est décidée.

### Vérifications

Build : **291 pages**, aucune erreur, **46 177 liens internes sans une cible absente**. 273 URL au sitemap, toutes présentes dans `dist/`, aucune en `noindex`. 19 pages en `noindex` — les 18 fiches sous seuil plus `hors-ligne.html`, chiffre attendu. Aucun `<title>` de moins de trois mots. Aucune règle de `vercel.json` ne porte la nouvelle URL.

Sur la page anglaise : `lang="en"`, `hreflang` fr/en/x-default cohérents avec la page française, 20 questions rendues, les onze libellés du moteur en anglais. **Le bloc « in our quizzes » apparaît sur exactement six fiches anglaises** — duran-duran, michael-jackson, elton-john, wham, phil-collins, coldplay —, c'est-à-dire les six bonnes réponses qui ont une fiche anglaise, et sur aucune autre. C'est le contrôle de non-régression explicitement demandé par l'en-tête de `quiz-artistes-en.js`, celui qui manquait au §69.

---

*Dernière mise à jour : 2026-08-17, quiz des records en anglais et moteur de quiz bilingue (§94).*

---

## 95. Un mégaoctet de commentaires français partait chez les visiteurs (2026-08-17)

Trouvé en cherchant autre chose : le contrôle de français résiduel sur les 46 pages anglaises les a **toutes** signalées, avec exactement le même jeu de mots. Un tel uniformisme ne désigne pas une traduction oubliée, il désigne un composant commun.

C'étaient des **commentaires HTML**. `<!-- §80 : lu et appliqué avant tout le reste… -->`, `<!-- Service worker : rend le site installable… -->`, `<!-- ============ MEGA-MENU (desktop) ============ -->`. Des explications justes, utiles, écrites pour la personne qui ouvrira le fichier — et **téléchargées par chaque visiteur de chaque page**, en français, y compris sur les pages anglaises.

Répartition : `Layout.astro` 1 642 o, `Header.astro` 935 o, `Footer.astro` 664 o, `CookieConsent.astro` 362 o. Soit **3 603 octets sur les 291 pages**, plus 2 839 o sur le seul accueil français et 49 o sur les huit pages d'exercice.

⚠️ **C'est le §85 qui se répète sous une autre forme.** Là-bas, des commentaires placés dans un `<script>` partaient dans le navigateur ; la règle inscrite dans `CLAUDE.md` disait « jamais dans un script en ligne ». Elle était trop étroite : **un commentaire HTML part aussi**. La bonne formulation est qu'un commentaire ne doit jamais se trouver dans une zone que le build recopie telle quelle.

La correction est mécanique : `<!-- … -->` devient `{/* … */}`, la forme JSX qu'Astro retire à la construction. Le savoir reste au même endroit dans le fichier, à la même ligne, à un signe près.

### Vérifications

31 commentaires convertis dans six fichiers. La preuve est un **diff du site construit avant et après, commentaires neutralisés des deux côtés** : sur les 291 pages, **zéro différence de contenu**. Le seul commentaire HTML subsistant est celui de `public/hors-ligne.html`, fichier statique autonome où il est à sa place.

**HTML total livré : 45 058 Ko → 44 010 Ko, soit 1 048 Ko de moins** sans qu'une ligne de contenu bouge.

---

*Dernière mise à jour : 2026-08-17, commentaires HTML sortis du site livré (§95).*

---

## 96. Le quiz des noms de scène en anglais : quand un cinquième du quiz ne se joue pas (2026-08-17)

Deuxième quiz thématique traduit, même méthode qu'au §94 — et une confirmation utile : **la part de questions à remplacer augmente avec la charge culturelle du quiz.** Un record se lit partout ; un nom de scène est une histoire locale.

**Quatre questions sur vingt** ont été remplacées, contre une au §94 :

| Question française | Pourquoi elle ne se joue pas en anglais | Remplacée par |
|---|---|---|
| Bob Sinclar, pseudonyme tiré du film *Le Magnifique* | Le film est inconnu ; les distracteurs The Avener et Kungs aussi | **Djo** — le nom de scène de Joe Keery, l'acteur de *Stranger Things* |
| Aya Nakamura, nom pris dans une série | Jain, Zaho, Clara Luciani : quatre noms sur quatre inconnus | **Sade** — un nom de groupe avant d'être celui d'une personne |
| M. Pokora et le procès de Matt Houston | Entièrement franco-français | **Rick Astley** — le nom devenu une plaisanterie d'Internet |
| Angèle, fille de Marka et Laurence Bibot | Idem, plus Helena et Santa en distracteurs | **Tears for Fears** — nom tiré de la thérapie primale d'Arthur Janov |

⚠️ **Les quatre faits de remplacement étaient déjà publiés et vérifiés dans `artists.js`.** Aucun n'a été écrit pour l'occasion. C'est la règle du §86, et c'est ce qui distingue un arbitrage éditorial d'une invention.

Effet secondaire heureux : trois des quatre nouveaux — Sade, Rick Astley, Tears for Fears — ont une fiche anglaise, là où aucun des quatre remplacés n'en avait. Le quiz s'accroche donc mieux au reste du silo qu'il ne l'aurait fait par simple traduction.

### Une question reformulée sans changer de réponse

*« Quel artiste belge a pris pour nom le verlan de "maestro" ? »* — le verlan n'existe pas en anglais, et « back slang » ne recouvre pas la même mécanique. La question devient *« the word maestro with its two syllables swapped »* : même fait, même réponse, énoncé jouable. Ce n'est pas une traduction littérale, et c'est volontaire.

⚠️ Les quinze autres questions sont communes aux deux langues : **une correction d'un côté doit être répercutée de l'autre.**

### Vérifications

Build : **293 pages**, aucune erreur, **46 450 liens internes sans une cible absente**. 274 URL au sitemap, toutes présentes dans `dist/`, aucune en `noindex`. Aucun `<title>` de moins de trois mots.

Contrôles propres au quiz, faits par script sur le code source : **20 bonnes réponses, 20 slugs distincts** (règle « un artiste bonne réponse une seule fois »), **aucun slug inconnu d'`artists.js`**, et **aucune question dont la bonne réponse manque à ses propres propositions** — trois erreurs qu'un build ne verrait jamais.

Le bloc « in our quizzes » apparaît sur exactement cinq fiches anglaises : a-ha, rick-astley, sade, simply-red, tears-for-fears — les cinq bonnes réponses qui ont une fiche anglaise, et aucune autre.

⚠️ Effet non prévu mais correct, vérifié au diff : sur la page **française**, le sélecteur de langue ne pointe plus vers l'accueil anglais mais vers `/en/stage-names-quiz.html`. C'est le comportement de `cibleAutreLangue` dès qu'un couple `altLangs` existe (§84). L'accueil français, lui, est **rigoureusement identique** — zéro fragment de différence sur le HTML construit.

### Reste à faire, et ce qu'on en sait

Le troisième quiz thématique — les coulisses — a été relevé : **quatre questions sur vingt** y sont franco-belges (Jain et « Makeba », Jean-Jacques Goldman et l'album *D'eux*, Léopold Nord & Vous, La Femme). Même ratio qu'ici, donc même travail. Les seize autres sont internationales : Sia, Moby, Robert Miles, Earth Wind & Fire, Modern Talking, Bob Marley, Phil Collins, Simple Minds.

---

*Dernière mise à jour : 2026-08-17, quiz des noms de scène en anglais (§96).*

---

## 97. Le quiz des coulisses, et un arbitrage qui revient au propriétaire (2026-08-17)

Troisième et dernier quiz thématique traduit. **Les huit quiz anglais sont désormais au complet** : cinq décennies, records, noms de scène, coulisses.

### Le tri que je n'aurais pas fait correctement

En annonçant ce lot, j'avais relevé **quatre** questions franco-belges sur vingt. Le propriétaire en a corrigé une, sans détour : *« Jain est connu à l'international, pas les 3 autres. »*

Il avait raison, et l'erreur est instructive : j'avais classé par **nationalité de l'artiste**, lui a classé par **notoriété réelle hors de France**. Ce ne sont pas les mêmes critères, et c'est le second qui compte. « Makeba » est un succès mondial porté par les réseaux sociaux six ans après sa sortie ; l'artiste est française, la chanson ne l'est pas.

⚠️ **À retenir pour la suite du chantier anglais : « artiste français » n'est pas synonyme de « inconnu à l'international ».** Le critère est la notoriété de l'œuvre chez le lecteur visé, pas le passeport. C'est exactement la logique que le propriétaire avait déjà posée pour les fiches artistes (§91) — je ne l'avais pas transposée aux quiz.

Trois questions remplacées, donc :

| Retirée | Remplacée par | Fait, déjà publié en français |
|---|---|---|
| Jean-Jacques Goldman, auteur de l'album *D'eux* | **Queen** | « Bohemian Rhapsody » dure 5 min 55, durée jugée impossible pour la radio à l'époque |
| Muriel Dacq, productrice de Léopold Nord & Vous | **Eurythmics** | Le solo d'harmonica de « There Must Be an Angel » est de Stevie Wonder |
| Clara Luciani, ex-guitariste de La Femme | **The Beatles** | Le catalogue récent est remixé depuis les bandes d'origine par le fils de leur producteur |

⚠️ Les trois faits sont **déjà publiés et vérifiés dans `artists.js`** (lignes 219, 2041, 2270). Règle du §86 tenue pour la troisième fois : aucun fait n'est créé à l'occasion d'une traduction.

Effet cherché et obtenu : les trois remplaçants sont de très gros noms **avec fiche anglaise**, là où les trois retirés n'en avaient aucune. C'est la cible du chantier telle que le propriétaire l'a définie — *« à l'international on ratisse plus large avec des très gros artistes »*.

### Bilan des trois traductions thématiques

| Quiz | Questions communes | Réarbitrées | Pourquoi |
|---|---|---|---|
| Records (§94) | 19/20 | 1 | Un record se lit partout |
| Noms de scène (§96) | 16/20 | 4 | Un nom de scène est une histoire locale |
| Coulisses (§97) | 17/20 | 3 | Une histoire de studio voyage bien |

⚠️ La conclusion tient en une ligne : **un quiz thématique ne se traduit pas, il se réévalue question par question** — et le taux de remplacement dépend de la charge culturelle du thème, pas de la langue.

### Vérifications

Build : **294 pages**, aucune erreur. Liens internes vérifiés sans une cible absente. 275 URL au sitemap, toutes présentes dans `dist/`, aucune en `noindex`.

Trois contrôles par script sur la page, qu'aucun build ne fait : **20 bonnes réponses toutes distinctes**, aucun slug inconnu d'`artists.js`, et chaque bonne réponse présente dans ses propres propositions.

Le maillage entre les trois quiz thématiques a été refait dans la foulée : chacun renvoie désormais aux deux autres et au regroupement, au lieu de pointer vers le quiz des années 80 par héritage.

---

*Dernière mise à jour : 2026-08-17, quiz des coulisses en anglais — les trois quiz thématiques sont traduits (§97).*

---

## 98. Neuvième quiz, et premier d'un genre différent : « Cette année-là » (2026-09-03)

Le propriétaire a proposé un nouveau format de quiz : au lieu de deviner l'artiste (les huit quiz existants), l'artiste est donné dans l'énoncé — « En quelle année {artiste} chantait « {titre} » ? » — et c'est l'**année de sortie** qu'il faut trouver, parmi **3 propositions** (et non 4, comme les huit autres). Toujours construit sur les vrais titres diffusés, toujours maillé vers les fiches artistes.

**Source des dates : deux voies, jamais de mémoire.** Sur les 20 titres retenus, 10 réutilisent des dates déjà vérifiées et publiées dans la série par décennie (§47, §52, §53) — pas de nouvelle vérification nécessaire, ce sont des faits acquis du projet. Les 10 autres (Michael Jackson *Billie Jean*, Beyoncé *Crazy In Love*, Shakira *Whenever, Wherever*, Christina Aguilera *Genie In A Bottle*, Sting *Fields Of Gold*, Zazie *J'envoie valser*, Robbie Williams *Angels*, Craig David *Fill Me In*, Christophe Willem *Double Je*) ont été vérifiées individuellement par recherche web avant d'être retenues. Une correction utile en cours de route : *Double Je* de Christophe Willem est daté à tort de 2006 dans la mémoire courante (année de sa victoire à la Nouvelle Star) — la recherche confirme que le single est sorti en **2007**, un an plus tard.

**Choix du panel de 20** : les 20 artistes, chacun n'apparaissant qu'une fois (même règle que les huit autres quiz), ont été choisis pour que les **20 années correctes soient toutes distinctes** — de 1983 (Michael Jackson) à 2025 (Aya Nakamura), aucune décennie n'est concentrée sur une seule question. Un choix délibéré : un joueur qui retient une réponse d'une question ne peut pas s'en servir comme indice sur une autre.

**Distracteurs** : pour chaque question, les deux propositions fausses ont été choisies à la main (jamais par un décalage fixe, pour éviter qu'un joueur attentif reconnaisse un motif), et systématiquement vérifiées pour ne **jamais reprendre l'année correcte d'une autre question du même quiz** — un distracteur qui serait la bonne réponse ailleurs dans le quiz créerait une contradiction perçue par un joueur qui aurait déjà répondu à cette question-là.

**Maillage vers les fiches artistes, à deux niveaux** :
- Un lien direct « → Découvrir {artiste} sur Radio Odyssey » apparaît sous chaque question, vers `/artiste-{slug}.html` — visible immédiatement, pas seulement après avoir répondu, puisque l'artiste est déjà nommé dans l'énoncé.
- Croisement automatique via `data/quiz-artistes.js` (§69) : le fichier suit la convention `{ track: "…", correct: 'slug' }` en tête de chaque objet (le champ `correct` porte le slug, pas l'année — le jeu compare la réponse cliquée au champ `year` séparé), ce qui permet à l'extraction au build de fonctionner sans changement. ⚠️ Comme ce quiz n'est ni un quiz par décennie ni déjà répertorié dans `THEMATIQUES`, il aurait été ignoré silencieusement par `construire()` sans l'ajout explicite d'une entrée `'quiz-cette-annee-la-radio-odyssey': 'dates de sortie'` — vérifié après coup sur la fiche Christina Aguilera, qui affiche bien « quiz des dates de sortie ».

**Page de série mise à jour** (`quiz-musicaux-radio-odyssey.astro`) : une troisième famille ajoutée à côté des « cinq quiz par décennie » et des « trois quiz sur l'univers de la radio », avec sa propre section, sa propre carte, et son entrée dans le schéma `ItemList`. Toutes les occurrences de « huit »/« cinq »/« 100 »/« 160 » dans les paragraphes ont été revues une par une plutôt que de risquer un remplacement global — dont la phrase sur les « quatre propositions » mélangées à chaque partie, désormais correcte pour huit quiz sur neuf seulement.

**Vérifié après build (294 pages, +1, aucune erreur)** : script de contrôle confirmant les 20 slugs distincts, les 20 années correctes distinctes, et la présence de l'année correcte dans ses propres propositions pour chacune des 20 questions ; parcours réel testé dans le navigateur (build statique servi localement) — mélange des propositions à chaque rechargement, clic sur la bonne réponse déclenchant l'avancée automatique, lien vers la fiche artiste fonctionnel ; croisement automatique vérifié sur une fiche artiste réelle.

⚠️ **Réconciliation de comptage faite au passage** : le total de pages éditoriales que portait `CLAUDE.md` (113, détaillé par catégorie) n'était plus à jour — la recompte réelle de `navigation.js` au moment de ce lot donnait déjà 29 pages en Musique & Énergie, pas 26. Écart antérieur à ce lot, pas causé par lui. Les totaux globaux (sitemap, pages générées) ont été recalés sur les chiffres réels (`sitemap.xml`, sortie de build) plutôt que sur un total additionné à la main ; le détail par catégorie reste à recompter entièrement une prochaine fois.

---

*Dernière mise à jour : 2026-09-03, quiz « Cette année-là » — neuvième quiz, premier à trois propositions (§98).*

---

## 99. Dixième quiz : « Artiste ou groupe original », et une chasse aux reprises menée à quatre mains (2026-09-03)

Le propriétaire a proposé un dixième quiz d'un genre encore différent : Radio Odyssey diffuse parfois une **reprise** sans le préciser — l'artiste qu'on entend n'est pas celui qui a créé le titre. Question posée : « Quel artiste ou groupe original avait chanté ce titre ? » L'artiste diffusé est donné dans l'énoncé (ce n'est jamais la bonne réponse), 4 propositions, comme les huit premiers quiz.

**Méthode** : passage en revue des 522 titres réels du catalogue (`artists.js`, tous artistes confondus, pas seulement ceux déjà croisés dans un quiz), repérage des candidats plausibles à une recherche par connaissance générale, puis **vérification individuelle par recherche web de chaque candidat avant toute inclusion** — même rigueur que pour la série par décennie. Plusieurs pistes plausibles écartées faute de preuve : "I Feel For You" de Bob Sinclar n'a aucun rapport avec le standard de Prince/Chaka Khan malgré le titre identique ; "Take Me To Your Heart" de Rick Astley et "Put A Little Love On Me" de Delegation sont bien des originaux, pas des reprises ; "Coco Câline" de Julien Doré, un temps suspectée d'être une reprise de Lio, est bien un original (2017).

**Un quiz construit à quatre mains.** Le propriétaire a fourni cinq des douze pistes en cours de rédaction, chacune vérifiée avant intégration comme les autres : "Comme Caroline" de Zaho reprend "Caroline" de MC Solaar (1991) ; "Toutes les femmes de ta vie" de Julien Doré — qu'on aurait pu croire originale — reprend en réalité le tube 2001 du groupe L5, extrait de son album de reprises "Imposteur" (2024) ; "San Francisco" de Sound Of Legend (2026) reprend le classique hippie de Scott McKenzie (1967) ; "Paradise" de DJ Snake (2025) reprend "Another Day In Paradise" de Phil Collins (1989) ; "Forever Young" de David Guetta reprend le tube 1984 du groupe allemand Alphaville.

**Cas particulier de "Forever Young"** : ce titre n'apparaît pas dans les `tracks` de la fiche David Guetta — la fenêtre de l'export RadioKing qui alimente ce champ n'est pas à jour dessus. Le propriétaire, en tant que programmateur réel de l'antenne, a confirmé sa diffusion effective. Décision prise : utiliser le fait dans le quiz (contenu édité, comme les fiches Découvertes), mais **ne pas l'ajouter à la main dans `tracks`** — ce champ ne se saisit qu'au rapport de diffusion, jamais manuellement (règle rappelée en tête d'`artists.js`), pour ne pas casser la garantie qu'il reste ré-extractible à l'identique à chaque rafraîchissement.

**Conséquence assumée sur la taille du quiz** : le réservoir de reprises identifiables avec certitude dans le catalogue est nettement plus mince que pour les autres formats. Plutôt que de forcer 20 questions avec des pistes fragiles (leçon du §48 : mieux vaut un quiz plus court que des faits approximatifs), ce premier lot s'arrête à **12 questions vérifiées, sans round bonus**. Il grandira si de nouvelles reprises rejoignent la programmation. Un artiste diffusé n'apparaît qu'une fois, à l'exception assumée de Jimmy Somerville (deux reprises distinctes — Harold Melvin & The Blue Notes et Sylvester —, aucun conflit possible puisque les bonnes réponses sont différentes).

**Maillage** : chaque question renvoie vers la fiche de l'artiste réellement diffusé (« → Découvrir X sur Radio Odyssey »), pas vers les artistes originaux — la plupart d'entre eux (Shocking Blue, les Valentine Brothers, Harold Melvin & The Blue Notes...) ne sont pas diffusés sur Radio Odyssey et n'ont donc pas de fiche. ⚠️ **Ce quiz n'est volontairement pas branché sur le croisement automatique `data/quiz-artistes.js`** : son champ `correct` porte le nom de l'artiste *original* (la bonne réponse), pas un slug de fiche RO — l'inverse de la convention des neuf autres quiz, où `correct` désigne toujours l'artiste diffusé. Brancher ce quiz sur le système existant afficherait donc, à tort, l'artiste diffusé comme "bonne réponse" sur sa propre fiche. Le fichier utilise `titre` au lieu de `track`/`enonce` précisément pour ne pas matcher la regex d'extraction. Piste pour un lot futur : étendre `quiz-artistes.js` pour reconnaître ce second type de relation (« artiste diffusé, sujet de la question ») plutôt que de l'ignorer.

**Page de série mise à jour** : la troisième famille (ouverte au §55) devient plurielle — `QUIZ_ANNEE` renommé `QUIZ_TRANSVERSAUX`, nouvelle section "Les quiz transversaux", fiche `meta` par carte plutôt qu'un texte "10 questions + round bonus" commun (qui aurait été faux pour ce quiz à 12 questions sans bonus). `QuizInvite.astro` (accueil) a reçu une prop `totalQuestions` explicite : l'ancien calcul `boutonNombre * 20` supposait silencieusement que chaque quiz compte 20 questions, ce qui n'est plus vrai depuis ce lot — corrigé avant que l'erreur ne s'affiche en production (192 questions réelles contre 200 calculées).

**Vérifié après build (295 pages, +1, aucune erreur)** : script de contrôle confirmant les 12 bonnes réponses (les originaux) toutes distinctes, la bonne réponse présente dans ses 4 propositions à chaque question, les 11 slugs d'artistes diffusés tous vérifiés contre `artists.js` ; parcours complet testé dans le navigateur (build statique servi localement) — score final 12/12 confirmé, lien vers chaque fiche artiste fonctionnel.

---

*Dernière mise à jour : 2026-09-03, quiz « Artiste ou groupe original » — dixième quiz, une chasse aux reprises (§99).*

---

## 99bis. Le catalogue `artists.js` n'était qu'un dixième du vrai catalogue diffusé (2026-09-03)

En construisant le §99, la recherche s'est limitée aux 522 titres présents dans `artists.js`
(8 par fiche au plus, sur la fenêtre de trois mois qui alimente les 147 fiches). Le
propriétaire a signalé que le vrai total dépasse largement les 1000 titres — et il avait
raison : les exports RadioKing bruts disponibles en local (`~/Downloads`, six fichiers,
couvrant janvier 2025 à mi-2026 avec quelques trous) recensent **2016 couples (artiste,
titre) distincts**, soit près de quatre fois plus.

**Nouveau fichier de travail** : `programmation/catalogue-titres-radioking.csv` (racine du
dépôt, **hors `src/`/`public/`, jamais buildé ni déployé, et volontairement hors dépôt git**
— voir `.gitignore` et `programmation/README.md` pour la méthode complète et les fenêtres
couvertes). Fusionne six exports RadioKing différents (trois "détail", un passage par ligne ;
trois "fréquence", déjà agrégés), avec une règle simple pour ne jamais gonfler un chiffre :
somme des fenêtres qui ne se recoupent pas, maximum entre exports qui couvrent la même
période. Le `Plays_observes` qui en résulte est une reconstitution défendable, pas un
compteur RadioKing officiel — le README le précise explicitement.

**Pourquoi cette différence d'échelle ne remet pas en cause `artists.js`** : les deux fichiers
répondent à des besoins différents. `artists.js` sert les 147 fiches et l'affichage de rang/
part d'antenne — un plafond à 8 titres et une fenêtre courte, glissante et documentée sont ce
qui le rend fiable et comparable dans le temps (§63 tient toujours). Le catalogue élargi sert
la recherche éditoriale ponctuelle (repérer une reprise, vérifier qu'un titre a bien tourné,
retrouver un artiste jamais fiché) — un usage où l'exhaustivité prime sur la fraîcheur d'une
fenêtre glissante.

**Cas concret qui a motivé sa création** : "Forever Young" (David Guetta) n'apparaît pas dans
`artists.js` mais confirmé diffusé par le propriétaire — retrouvé dans le catalogue élargi
avec 188 passages sur la période couverte, largement au-dessus du bruit.

**Conséquence pour la suite du quiz "Artiste ou groupe original"** : le réservoir de reprises
n'est probablement pas épuisé après seulement 12 questions vérifiées sur un dixième du vrai
catalogue. Un candidat déjà repéré et vérifié pour un futur lot : "Santa Baby" de Robbie
Williams (avec Helene Fischer), reprise du standard de Noël d'Eartha Kitt (1953) — non
intégré au §99 car Robbie Williams y porte déjà une question ("Somethin' Stupid"), et une
deuxième exception à la règle "un artiste diffusé, une fois" (après Jimmy Somerville) aurait
été de trop pour un même lot.

---

*Dernière mise à jour : 2026-09-03, le vrai catalogue fait 2016 titres, pas 522 (§99bis).*

---

## 99ter. Treizième question du quiz reprises, et un lien de fiche désormais conditionnel

Le propriétaire a fourni une sixième piste en cours de route : "Barbra Streisand" de Duck
Sauce (2010) échantillonne "Gotta Go Home" de Boney M. (1979), qui reprend elle-même "Hallo
Bimmelbahn" de Nighttrain (1973, Allemagne) — une chaîne à deux maillons, confirmée par
plusieurs sources concordantes (Wikipedia, Songfacts, WhoSampled, b-sting.com). La bonne
réponse retenue est le maillon le plus ancien, Nighttrain — Boney M. sert de piège plausible
dans les propositions, puisque c'est le lien le plus connu mais pas l'original.

**Un fait corrigé au passage** : le propriétaire décrivait "Hallo Bimmelbahn" comme un
instrumental. La recherche montre que Heinz Huth, chanteur et leader de Nighttrain, y chante
bel et bien — une histoire de train et de romance. Sans incidence sur la question (la formule
« quel artiste avait chanté ce titre » reste juste), mais à ne pas répéter de mémoire ailleurs.

**Premier cas d'un artiste diffusé sans fiche sur le site** : Duck Sauce ne fait pas partie des
147 fiches. Le lien « → Découvrir X sur Radio Odyssey », jusqu'ici affiché sans condition sur
chaque question, est devenu conditionnel (`{q.artiste && (...)}`, avec `artiste: null` pour
Duck Sauce) plutôt que de générer un lien mort. Précédent utile : les 1899 artistes du
catalogue élargi (§99bis) dépassent largement les 147 fiches, d'autres cas de ce genre sont à
attendre dans les prochains lots.

**Quiz porté à 13 questions** (193 questions sur les dix quiz du site, page de série et
accueil mis à jour en conséquence). Toujours sans round bonus — voir §99, la règle n'a pas
changé : mieux vaut treize questions vérifiées que forcer un compte rond.

**Vérifié après build (295 pages, aucune erreur)** : script de contrôle confirmant les 13
originaux tous distincts, la bonne réponse présente dans ses 4 propositions ; parcours complet
testé dans le navigateur (build statique servi localement) — score final 13/13 confirmé, et
vérification spécifique que le paragraphe de lien vers la fiche ne s'affiche pas pour la
question Duck Sauce (`artiste: null`).

---

## 100. Nouvelle page Coulisses : atténuer la luminosité d'une horloge à LED (2026-09-20)

Première page du site à partir d'une astuce personnelle du propriétaire, avec ses propres
photos. Horloge Lunartec achetée sur Amazon, trop lumineuse la nuit ; un film autocollant
teinté (également acheté sur Amazon), collé **à l'intérieur du boîtier** plutôt que sur la
vitre extérieure (« ça serait vu »), règle le problème pour environ 8 €. Page publiée sous
`/attenuer-luminosite-horloge-led.html`, catégorie Les Coulisses (13e page de la catégorie).

**Pourquoi cette page** : requête à fort volume de recherche générique (« horloge LED trop
lumineuse », toutes marques confondues), sans rapport direct avec le nom de la radio — exactement
le type de porte d'entrée visée par l'objectif du site (attirer des internautes qui ne
cherchent pas Radio Odyssey). Cinq photos fournies par le propriétaire, dans leur ordre de
numérotation, illustrant le pas-à-pas.

**Photos** : récupérées dans `~/Downloads/1.jpeg` à `5.jpeg` (pièces jointes du chat, retrouvées
par recherche sur date de modification récente). Chacune retaillée (largeur max 900 px),
compressée en WebP (qualité 82), et **tatouée du logo Radio Odyssey** — badge circulaire semi-
transparent (~85 % opacité) avec ombre portée douce, composité en bas à droite via Pillow.
Image OG dédiée (1200×630, recadrage centré sur les chiffres lumineux de la photo « après »,
même badge agrandi à 130 px) — cinq itérations de cadrage avant un centrage vertical correct
(`cy = h × 0.62`).

**Lien avec l'identité Coulisses, ajouté à la demande du propriétaire** : le modèle d'horloge
utilisé reprend les codes visuels des horloges professionnelles de studio — cadran rond,
secondes en couronne de points lumineux, chiffres rouges. La référence du genre, **Gorgy
Timing**, a conçu sa première horloge à LED en 1974 pour la Maison de la Radio et équipe
encore des stations comme Sud Radio aujourd'hui ; un modèle comparable de leur gamme LEDI se
facture autour de 550 € HT, contre une trentaine d'euros pour la version grand public utilisée
ici (faits vérifiés par recherche avant rédaction, comme toute fiche/page du site). Ce
rapprochement, absent de la première version de la page, a été ajouté en tête de page et dans
le FAQBlock sur demande explicite : *« le modèle d'horloge que j'ai utilisé est celui que
toutes les radios professionnelles utilisent mais avec la marque Gorgy... c'est aussi pourquoi
on a mis cette page dans les coulisses de la radio, ça a du sens »*.

**Contenu** : intro, section Gorgy Timing, problème (horloges pensées pour être vues de loin),
solutions habituelles et leurs limites, l'astuce à 8 €, pas-à-pas en photos (grille `.ro-steps`
2 colonnes pour les 4 premières, photo « résultat » centrée en pleine largeur), modèles
compatibles. `FAQBlock` à 6 questions (Gorgy Timing en premier, puis luminosité nocturne,
pourquoi coller à l'intérieur, compatibilité, garantie, où trouver le film). `RelatedPages`
vers cohérence cardiaque, radio détente, Coulisses de Radio Odyssey. Pas de lien Amazon direct
dans le texte (formulation générique « en droguerie... ou en ligne »).

**Avant publication** : aperçu demandé explicitement par le propriétaire (*« avant de publier,
je veux voir le résultat »*) — validé (*« c'est parfait »*) avant tout commit. Build vérifié
(296 pages, aucune erreur), page testée au navigateur (ordinateur et mobile), `navigation.js` et
`sitemap.xml` mis à jour.

## 101. Entrée « Groupe Radio Odyssey » vers Radio Odyssey Relax (2026-09-25)

Radio Odyssey Relax, seconde station du groupe, est en ligne depuis le 2026-09-25 sur
`relax.radio-odyssey.com` (dépôt séparé `dactarus/radio-odyssey-relax`, voie A : aucun code
partagé), en mode « Prochainement » jusqu'au lancement public du 17 novembre 2026. La décision
d'architecture prévoyait **une seule modification côté Odyssey** pour faire exister le groupe :
une entrée « Groupe Radio Odyssey » dans la navigation — jamais en pied de page seul.

**Ce qui a changé** :
- Nouveau `src/data/groupe.js` : libellés et lien de la station sœur, et un drapeau
  `RELAX_LANCEE` (faux) qui fait afficher « Nouvelle station — lancement le 17 novembre 2026 ».
  ⚠️ À passer à `true` le jour du lancement public.
- `MegaNav.astro` (ordinateur) : menu déroulant « Groupe Radio Odyssey », poussé à droite (la
  marge automatique passe du lien « English » au groupe), aligné à droite
  (`dropdown-menu-end`). Deux lignes : Radio Odyssey « Vous y êtes » (non cliquable), et Radio
  Odyssey Relax →.
- `Header.astro` (panneau mobile) : même entrée, placée **juste sous l'accueil** — en bas d'une
  liste d'une quarantaine de liens, elle serait passée inaperçue.
- Pages françaises seulement (`lang === 'fr'`) : Relax n'a pas de pages anglaises.
- Événement Umami `groupe_click` (`cible: 'relax'`, `source: 'mega-nav' | 'offcanvas-menu'`)
  pour mesurer ce que le lien apporte à Relax.

Le jumeau existe côté Relax (`src/data/groupe.js`, rôles inversés) : changer une formulation
d'un côté = la changer de l'autre.

**Vérifié** : build complet sans erreur ; menu testé au navigateur à 1280 px (une ligne), 1024 px
(le menu passait déjà sur deux lignes avant l'ajout — le groupe se range à droite de la seconde),
et sur mobile.

**Correctif du 2026-09-26 (décision D18 du journal commun de Relax)** : le libellé prévu pour
l'après-lancement (`RELAX_LANCEE = true`) disait « respiration 4/6 chaque heure » — faux, la grille
des séquences suit la journée et n'est pas arrêtée. Remplacé par « à heure ronde ». Rien de visible
aujourd'hui (le drapeau est à `false`).

---

*Dernière mise à jour : 2026-09-26, correctif D18 sur le libellé Relax de `groupe.js` (§101).*

---

## 102. Nouvelle Découverte : Charlie-Lou (2026-09-29)

Cinquième fiche « Découverte » : Charlie-Lou, autrice-compositrice-interprète parisienne
(ex-juriste, deux ans à Londres), en rotation sur l'antenne à partir du **jeudi 1ᵉʳ octobre
2026**. Deux titres en rotation : « Visions » (premier single, mai 2026, folk pop) et « Hate me
now » (deuxième single, sorti le 25 septembre 2026, dark pop/indie rock).

**Source des faits** : dossier de presse et biographie courte fournis par le propriétaire
(`Charlie-lou/` — PDF presskit, bio courte, cover du single), comme pour les quatre précédentes
Découvertes. Recherche web de vérification faite avant publication (§ règle « jamais un fait de
mémoire ») : présence en ligne confirmée quasi-absente — seul un Linktree et les plateformes de
streaming, aucune biographie existante en français. `scarcity: 'quasi-absente'`, cohérent avec
Tom York et Tree Gees.

**Ajout mécanique, sans nouveau fichier de page** : comme prévu par le commentaire en tête de
`discoveries.js`, une seule entrée ajoutée au tableau `DISCOVERIES` suffit — la route dynamique
`decouverte-[slug].astro` génère `/decouverte-charlie-lou.html` automatiquement. URL ajoutée à
`sitemap.xml` (le seul geste manuel restant, ces fiches n'étant pas dans `navigation.js`).

Lien de rebond choisi : `/radio-pop-francaise-en-ligne.html` (chanson française, voix actuelles)
— cohérent avec son écriture en français/anglais, contrairement à Tom York ou Tree Gees.

**Vérifié après build (297 pages, aucune erreur)** : `/decouverte-charlie-lou.html` généré,
apparaît sur `decouvertes-radio-odyssey.html` (section « Actuellement sur l'antenne »), aucun
lien interne cassé.

---

*Dernière mise à jour : 2026-09-29, cinquième Découverte — Charlie-Lou (§102).*

---

## 103. Nouvelle Découverte : Azizzi Romeo (2026-10-23)

Sixième fiche « Découverte » : Azizzi Romeo, artiste et producteur jamaïcain (reggae roots / dub),
fils de Max Romeo. Titre en rotation : « Signs Of The Time » (feat. Max Romeo & Guiding Star
Orchestra), extrait de son premier album du même nom, sorti le 2 octobre 2026 chez Recall
Reality (Copenhague).

**Source des faits** : communiqué du label transmis par e-mail (United Music Society) et page
Bandcamp de l'album, recoupés par recherche web avant publication (règle « jamais un fait de
mémoire ») : tracklist de 11 titres, date de sortie, producteurs (CHLLNGR, Jaszol, Thomas
Leholt), Prince Fatty au mix et au mastering. Décès de Max Romeo (11 avril 2025, 80 ans)
confirmé par plusieurs médias.

**`scarcity: 'partielle'`, contrairement à Tom York, Tree Gees ou Charlie-Lou** : la presse reggae
spécialisée (Reggae Vibes, Reggaeville, DancehallMag) couvre déjà l'artiste et l'album. La fiche
affiche donc la note « présence en ligne établie, Radio Odyssey y ajoute ses données de
diffusion », comme pour Rémi Dorage — pas la revendication « l'une des rares sources ».

**Deux points laissés de côté volontairement** : (1) Reggae Vibes crédite Morten McCoy du mixage,
quand le label et Bandcamp créditent Prince Fatty — la fiche suit le label, source primaire ;
(2) « l'une de ses dernières apparitions vocales » (Max Romeo) ne repose que sur Reggae Vibes,
donc non repris.

Ajout mécanique dans `discoveries.js`, URL au sitemap, lien de rebond vers « Styles musicaux »
(aucune page reggae dédiée sur le site).

**Vérifié après build (298 pages, aucune erreur)** : `/decouverte-azizzi-romeo.html` généré,
présent sur la page hub, sans `noindex`, sitemap cohérent avec `dist/`.

---

*Dernière mise à jour : 2026-10-23, sixième Découverte — Azizzi Romeo (§103).*

---

## 104. Version anglaise de la fiche Azizzi Romeo — première Découverte traduite (2026-10-23)

Demande du propriétaire : la fiche Azizzi Romeo (§103) doit exister en anglais — artiste jamaïcain,
presse spécialisée anglophone, public naturel hors France. C'est la **première** Découverte
traduite : aucune des cinq précédentes n'a de version anglaise.

**Mécanique, calquée sur les fiches artistes anglaises (§86)** :
- `src/data/discoveries-en.js` : textes écrits à la main (genre, origine, faits, biographie,
  « pourquoi ») ; la présence d'un slug décide qu'une page anglaise existe.
- `src/pages/en/discovery-[slug].astro` : jumeau de `decouverte-[slug].astro`, mêmes blocs,
  source unique (nom, titres, statut, rareté) toujours `discoveries.js`.
- `decouverte-[slug].astro` déclare désormais le `hreflang` français ↔ anglais, mais **uniquement**
  pour les slugs listés dans `discoveries-en.js` — un `hreflang` vers une page absente est une
  erreur Search Console. Les cinq autres fiches françaises restent sans `hreflang`, ce qui est correct.

**Traduction, pas création** : les textes anglais reprennent la fiche française sans fait nouveau
(règle du §86). Les titres de morceaux ne se traduisent pas.

**Règle du §82 respectée** : aucun lien vers du français depuis la page anglaise, hors sélecteur
de langue et pages légales (exceptions déjà prévues). Le hub « Découvertes » n'existant qu'en
français, la page anglaise ne le lie pas, et renvoie vers `/en/feel-good-music-radio.html`.

**Limite assumée** : pas de hub « Discoveries » en anglais. La page est atteignable par le
sélecteur de langue depuis la fiche française, le sitemap et `hreflang`, mais aucun lien
interne anglais n'y mène. À créer si d'autres Découvertes sont traduites.

**Vérifié après build (299 pages, aucune erreur)** : `/en/discovery-azizzi-romeo.html` générée,
`hreflang` réciproque fr/en/x-default sur les deux pages, `lang="en"`, canonical correct,
sitemap cohérent (281 URL).

---

*Dernière mise à jour : 2026-10-23, version anglaise de la Découverte Azizzi Romeo (§104).*

---

## 105. Version anglaise de la fiche Tom York (2026-10-24)

Deuxième Découverte traduite, choisie parce que l'artiste est anglophone : Tom York, pop rock
anglais. Même mécanique qu'au §104 — entrée dans `discoveries-en.js`, la page
`/en/discovery-tom-york.html` se génère seule, `hreflang` réciproque fr/en/x-default.

**Traduction fidèle, avec une adaptation documentée** : la fiche française se termine par
« il n'existe quasiment aucune biographie complète à son sujet **en français** ». Cette
affirmation ne dit rien d'un lecteur anglophone, et elle est elle-même fragile : une recherche
du 2026-10-24 trouve une interview française (La Parisienne Life, novembre 2024) en plus des
profils Bandcamp, Deezer et Apple Music. Deux conséquences :
- la clause « en français » est retirée du troisième fait anglais (rien d'ajouté, une clause en moins) ;
- nouveau champ facultatif `scarcityNote` dans `discoveries-en.js`, qui remplace la phrase de
  rareté calculée. Pour Tom York : « Outside streaming platforms, Bandcamp and the odd
  interview, very little is written about Tom York online ». Vérifiable, sans « l'une des rares
  sources » qui promettrait plus que ce qu'on a contrôlé.

**À reprendre côté français (non fait, décision du propriétaire)** : la fiche française de Tom
York affirme toujours « quasiment aucune biographie complète en français » alors qu'une interview
française existe. Écart de formulation à arbitrer, pas une erreur avérée : une interview n'est pas
une biographie complète.

**Écarté volontairement de ce lot** : Tree Gees (groupe italien), Charlie-Lou (Parisienne qui
chante en anglais et en français) et les deux artistes français ne sont pas anglophones au sens
de la demande ; non traduits sans nouvel accord.

**Vérifié après build (300 pages, aucune erreur)** : page générée, `hreflang` réciproque, aucun
lien vers le français hors sélecteur de langue et pages légales, titres de morceaux intacts,
sitemap cohérent (282 URL).

---

## 106. Cinq renvois vers Radio Odyssey Relax, et lancement décalé au 28 novembre (2026-11-04)

**Décalage de la date.** RadioKing a annoncé une offre à −50 % sur un nouvel abonnement webradio
pour le Black Friday (vendredi 27 novembre). Le propriétaire reporte donc le lancement public de
Radio Odyssey Relax au **samedi 28 novembre 2026** (au lieu du mardi 17 novembre) : l'économie
justifie l'attente. La date étant publique, elle est corrigée dans `src/data/groupe.js`
(« Nouvelle station — lancement le 28 novembre 2026 ») et dans le `CLAUDE.md`. Les §101 et
précédents gardent « 17 novembre » : c'était la date en vigueur à l'époque.
⚠️ Conséquence à ne pas perdre de vue : l'abonnement ne sera pris que le 27 novembre, donc le
rodage à l'antenne et la validation des annuaires (deux à quatre semaines avec un flux actif)
ne précéderont plus le lancement public.

**Les cinq renvois.** Nouveau composant `src/components/RenvoiRelax.astro`, paramétré par un titre
et un texte, rendu **seulement si `RELAX_LANCEE` est vrai** — le jour J, ils apparaissent tous avec
la station. Placés en fin de contenu, juste avant la barre d'appel (jamais en bandeau, jamais au
milieu du texte, un seul par page), dans le dégradé adouci de Relax (charte Relax §03) : encart
nacré, barre dégradée à gauche, texte en encre, lien en lavande.

| Page | Titre du renvoi |
|---|---|
| `coherence-cardiaque-pour-dormir` | Une séquence du soir, à l'antenne |
| `musique-pour-la-nuit` | Huit heures sans une parole — lien vers `relax.radio-odyssey.com/la-nuit.html` |
| `radio-anti-stress-gratuite` | Aller plus loin |
| `radio-bien-etre-en-ligne` | Deux stations, un même groupe |
| `radio-detente-moderne` | La station dédiée |

Textes validés par le propriétaire le 4 novembre, avec trois écarts par rapport au brief initial :
« du réveil jusqu'à la nuit » (4.4 : Relax diffuse dès 7 h, pas seulement le soir), « préconisées
par » Elisabeth Bélot-Grimaud (4.3) et « de 7 h à 23 h » à la place de « à heure ronde » seul (4.5).
Le propriétaire a gardé « aucune coupure » et « aucun message parlé » : le jargon est connu des
auditeurs. ⚠️ Le nom d'Elisabeth apparaît sur `radio-anti-stress-gratuite`, qui est signée
« Rédaction Radio Odyssey » : décision du propriétaire, qui précise qu'elle suit et vérifie
régulièrement.

**Le lien de `musique-pour-la-nuit`** — d'abord laissé vide faute de page —, pointe depuis le
4 novembre vers `https://relax.radio-odyssey.com/la-nuit.html`. Adresse validée par Frédéric, page
en ligne côté Relax (vérifiée en HTTP 200 avant de renseigner le lien) ; le renvoi reste invisible
tant que `RELAX_LANCEE` est faux.

**Mesure.** Le clic sur un renvoi déclenche l'événement Umami `relax_renvoi_click` (`Footer.astro`,
écouteur délégué existant), distinct du lien de menu : c'est ce qui dira lesquels des cinq sont
cliqués avant d'en ajouter d'autres.

**Vérifié après build (300 pages, aucune erreur)** : drapeau faux → aucun bloc dans `dist/` ;
drapeau vrai → un bloc sur chacune des cinq pages, avant la barre d'appel, sans lien sur la page
Nuit. Drapeau remis à `false`.

---

## 107. Exercice de cohérence cardiaque : le « 5/5 » tournait à 6/6 (2026-11-04)

**Constat.** En chronométrant l'exercice jumeau côté Radio Odyssey Relax, on a vu que le décompte de
`CoherenceExercise.astro` comptait `IN, IN-1, …, 1, 0` : **IN + 1 ticks d'une seconde par phase**.
Avec `IN = OUT = 5`, chaque phase durait 6 s, le cycle 12 s, soit 5 respirations par minute — alors
que les 8 pages qui l'incluent annoncent 5 s d'inspiration, 5 s d'expiration et six respirations
par minute. Le texte éditorial était juste, c'est l'exercice qui ne le respectait pas.

**Correction (script seul, aucun texte éditorial touché).** Dans `tick()` : les deux tests
`if(cnt<0)` deviennent `if(cnt<1)` (la phase s'arrête quand le compteur atteint 0, sans l'afficher),
et la progression du disque devient `(IN-cnt+1)/IN` à l'inspiration, `(OUT-cnt+1)/OUT` à
l'expiration — sans quoi le disque n'atteindrait jamais sa taille maximale/minimale. Même correctif
que côté Relax.

**Mesuré dans le navigateur** (aperçu local, page `comment-pratiquer-la-coherence-cardiaque`, un
exercice complet) : phases INSPIREZ/EXPIREZ à 0, 5, 10, … 55 s, soit **5,0 s chacune** ; 60 ticks ;
disque de 110 à 180 px (extrêmes atteints) ; les cinq pastilles s'allument dans l'ordre ;
`exercise_start` à 0 s puis `exercise_complete` une seule fois à la fin ; le bloc newsletter
s'affiche ; le bouton redevient « Recommencer ».
⚠️ Le retour à l'état « PRÊT » survient à **59 s**, pas à 60 s : le dernier tick affiche « 1 » et
remet aussitôt l'exercice à zéro dans la même seconde, si bien que la dernière seconde du dernier
souffle n'est jamais montrée. Défaut cosmétique (le rythme, lui, est exact), repris tel quel pour
rester identique à Relax ; à traiter des deux côtés ensemble si on y touche.

**Vérifié après build** (300 pages, aucune erreur) : 282 URL au sitemap toutes présentes dans
`dist/`, aucune en `noindex` ; 18 fiches artistes en `noindex` (attendu) ; aucun `<title>` de moins
de trois mots ; 48 698 liens internes, aucun cassé ; `robots.txt` inchangé ; les 8 pages
portent le correctif et aucune ne contient plus `if(cnt<0)`. `sw.js` non modifié, donc
`CACHE_VERSION` inchangé (le HTML est de toute façon servi *network-first*).

---

## 108. Politique de confidentialité : Umami enfin mentionné, sur Odyssey et sur Relax (2026-11-04)

**Constat.** Le site et l'application d'Odyssey envoient des événements à Umami depuis le §72 (août
2026), et Relax le fait depuis le 4 novembre avec le **même identifiant** (décision de Frédéric : la
formule gratuite n'autorise qu'une propriété, les sites se lisent par le filtre « Host »). Or les
deux politiques de confidentialité ne citaient que Google Analytics.

**Ajouté** à « Cookies et mesure d'audience », sur les deux sites : un paragraphe « Mesure des
usages, sans cookie ». Il est écrit d'après les documents **officiels** d'Umami (pas d'après des
comparatifs tiers, qui se contredisaient) :
- le traceur n'utilise **aucun cookie** (FAQ de la documentation) ;
- l'adresse IP **n'est pas conservée** dans les données d'analyse mais **traitée de façon
  transitoire** (identifiant de visiteur, localisation approximative), et peut figurer dans des
  journaux d'exploitation (politique de confidentialité d'Umami) ;
- le sous-traitant est **Umami Software, Inc., San Francisco** ; son infrastructure mêle des
  prestataires de l'**UE** (Hetzner) et des **États-Unis** (AWS, Cloudflare, Axiom, Vercel…) ; les
  transferts sont encadrés par les **clauses contractuelles types** de l'accord de traitement.

⚠️ **Deux formulations écartées** : « hébergé dans l'Union européenne » (faux : prestataires
américains) et « ne collecte aucune donnée d'identification » (trop fort : l'IP est traitée).
La mention de l'application sur Odyssey vient de ce que la même propriété mesure
`app.radio-odyssey.com`, dont les mentions légales renvoient vers les pages du site.

**Non tranché, volontairement** : la ligne n'affirme pas que la mesure est dispensée de
consentement. Les dispositions applicables dépendent de la configuration et de l'usage ; à valider
par Frédéric si besoin (CNIL).

**Corrigé le même jour, à la demande de Frédéric** : la politique décrivait le lecteur comme un
« player intégré (iframe) » de RadioKing, alors qu'il est natif depuis le 9 août. Elle dit désormais,
comme celle de Relax, « le flux audio est fourni par RadioKing ».

---

## 109. Faire exister Radio Odyssey Relax dans le référencement (brief du 4 novembre, 2026-11-05)

Brief : `Brief Odyssey - faire exister Relax dans le referencement.md` (dossier Relax). Principe : **on
ne transmet pas des mots-clés, on transmet de l'autorité et une identité de marque.** Aucun ajout de
mot-clé de détente aux pages d'Odyssey, aucune URL de Relax dans `SAME_AS`, aucune canonique d'un
site vers l'autre.

### 3.1 — Lien de groupe réciproque (fait, en ligne)

Avant : Relax déclarait appartenir à Radio Odyssey (`isPartOf`, `publisher`), Odyssey ne disait rien
de Relax. Ajouts dans `Layout.astro`, **sans drapeau `RELAX_LANCEE`** (les données structurées sont
lues par les robots, et Google met des semaines à relier deux entités) :

- sur l'`Organization` (l'association) : `subOrganization` = ses deux stations, par `@id` ;
- sur la `RadioStation` d'Odyssey : `subOrganization` vers la `RadioStation` de Relax ;
- côté Relax (dépôt `radio-odyssey-relax`) : `parentOrganization` vers la station d'Odyssey, en plus
  de l'`isPartOf` existant.

⚠️ **Écart avec le brief, volontaire.** Le brief demandait `hasPart` sur la `RadioStation`. Or
`hasPart` (comme `isPartOf`) n'existe que sur `CreativeWork` dans schema.org (vérifié sur
schema.org/hasPart le 5 novembre 2026) : sur une organisation il serait ignoré, voire signalé. Entre
deux **organisations**, la paire valide est `subOrganization` / `parentOrganization`. L'intention du
brief (déclaration réciproque) est tenue avec les bonnes propriétés.

Vérifié après build : trois blocs JSON-LD valides, `subOrganization` présent sur 251 des 252 pages
(l'exception est la page de repli hors ligne, sans données structurées), et **aucune** URL de Relax
dans `sameAs`.

### 3.6 — Search Console : la propriété de domaine existe déjà (vérifié le 5 novembre)

Rien à déclarer : la propriété **`sc-domain:radio-odyssey.com`** (compte `dactarus@gmail.com`) couvre
déjà le site mère et tous ses sous-domaines, dont Relax. Trois plans du site y sont déclarés :
`radio-odyssey.com/sitemap.xml` (282 pages découvertes), `www.radio-odyssey.com/sitemap.xml` (282) et
`relax.radio-odyssey.com/sitemap.xml` (7 pages, lu le 4 novembre — la page Nuit y est). Le plan du site
sans `www` fait doublon avec celui en `www` : sans conséquence, à nettoyer un jour.

**État de départ (3 août → 2 novembre 2026, tout le domaine)** : 332 clics, 9,72 k impressions, CTR
3,4 %, position moyenne 8,3. Requêtes principales : « radio odyssey » (79 clics, 278 impressions),
« cohérence cardiaque gratuite musicale » (15 clics, 1 754 impressions), « odyssey radio » (10). **Aucune
requête « relax » dans le haut du classement** : la marque n'existe pas encore pour Google.

**Protocole mensuel** (le brief : « c'est le seul moyen de repérer les requêtes sur lesquelles les deux
sites apparaissent en même temps ») :
1. *Performances → Requêtes*, 28 jours. Filtre **Page contient** `relax.radio-odyssey.com`, noter les
   requêtes ; puis **Page contient** `www.radio-odyssey.com`. Toute requête présente dans les deux
   listes est une alerte : l'un des deux sites est en trop.
2. Requête exacte **« radio odyssey relax »** → onglet *Pages* : c'est **l'accueil de Relax** qui doit
   arriver en tête, pas la page de groupe d'Odyssey. Si c'est l'inverse, alléger l'optimisation de la
   page de groupe.
3. **Part du trafic de Relax qui vient d'Odyssey** : ce n'est pas la Search Console qui la mesure mais
   **Umami** (identifiant partagé, §108) : filtre Host = `relax.radio-odyssey.com`, rubrique Sources.

### 3.5 — Audit du contenu dupliqué : liste produite, rien réécrit

Détail dans **`AUDIT-CONTENU-DUPLIQUE-RELAX.md`** (à transmettre à la session de `radio-odyssey-relax`).
Méthode : texte visible des pages construites (301 pages d'Odyssey contre 7 de Relax), comparaison de
blocs identiques, de phrases identiques et de recouvrement par séquences de 5 mots. Résultat :
**aucun** paragraphe d'accueil, de pied de page ni de « qui sommes-nous » dupliqué ; **aucun titre ni
aucune description** identique ; **trois passages à réécrire** côté Relax, tous sur la page pro et la
page respiration (fiche d'Elisabeth, introduction de la vidéo partenaire, un paragraphe sur le rythme
de six cycles). Le reste est du texte commun volontaire (avertissement santé, attribution, deux
références) ou de l'interface (alerte navigateur, bandeau cookies), ou des pages légales exclues.

**Transmission à la session de Relax (5 novembre)** : brief **`BRIEF-RELAX-REECRITURES-DOUBLONS.md`**
(les trois passages, plus une phrase d'attribution à faible enjeu, avec texte actuel, piste de réécriture
et garde-fous — dont la relecture d'Elisabeth avant publication). L'audit est **rejouable** :
`python3 -I scripts/audit-doublons.py` (les deux sites construits ; il sépare le texte à revoir, le texte
volontairement commun et l'interface). Attendu après réécriture : A1 à A3 disparus de la liste.

**Réécritures publiées (5 novembre, relues et validées par Elisabeth Bélot-Grimaud)** : `radio-odyssey-relax`,
commit `15c985b` — fiche d'Elisabeth sur `/pro` (résumée, avec renvoi vers sa fiche chez Odyssey),
introduction de la vidéo partenaire, paragraphe sur les six cycles de `/respiration-4-6` (raccourci,
renvoi vers « les bienfaits de la cohérence cardiaque »), phrase d'attribution de l'accueil et de la page
respiration. **L'audit rejoué donne 0 bloc à revoir.** Vérifié en ligne : nouveaux textes servis, anciens retirés,
pages en 200, `lastmod` du sitemap à jour. Point 3.5 **terminé**.

### 3.2 — La page du groupe : `/le-groupe-radio-odyssey.html` (texte validé par Frédéric le 5 novembre)

Texte proposé puis validé, adresse figée. Contenu : une association loi 1901, deux stations (Radio
Odyssey porte l'énergie, Radio Odyssey Relax porte le calme), une présentation courte de chacune avec
son lien, trois dates (12 août 1994, 19 janvier 2025, ouverture de Relax), la partenaire commune
(Elisabeth Bélot-Grimaud), deux questions. Faits repris de pages déjà publiées.

- **Aucun mot-clé de détente** : contrôlé par script sur le titre, la description et le texte
  (« relaxation », « détente », « dormir », « cohérence cardiaque », « respiration », « bien-être »,
  « sommeil »… : aucun). Seul le menu latéral, commun à toutes les pages, porte « Bien-être & Santé ».
- **Ancres variées contenant le nom** : « Découvrir Radio Odyssey Relax », « La station Radio Odyssey
  Relax » ; jamais « Relax » seul.
- **Le verbe suit `RELAX_LANCEE`** (« ouvre le 28 novembre 2026 » → « a ouvert… ») et la date vient
  de `DATE_LANCEMENT_RELAX` (`groupe.js`), nouvelle source unique côté Odyssey.
- **Données structurées** : une `AboutPage` qui pointe vers l'`Organization` existante par son `@id`,
  plus la `FAQPage`. Pas de nouvelle entité.
- **Points d'entrée** : entrée « Le groupe Radio Odyssey » dans le menu « Groupe Radio Odyssey »
  (bureau et panneau mobile, événement Umami `groupe_click` / `page-groupe`), plan du site, sitemap
  (283 URL).
- ⚠️ **À surveiller** (brief 3.6) : sur la requête « radio odyssey relax », **l'accueil de Relax** doit
  arriver en tête, pas cette page. Sinon, alléger son optimisation.

### 3.4 — Mentions de la marque dans les pages existantes (première série, 2026-11-05)

Règles du brief : nom **complet** « Radio Odyssey Relax » (jamais « Relax » seul) ; **jamais forcé**
(« si la phrase n'avait pas besoin du nom, on ne le met pas ») ; **ancres variées** qui contiennent le
nom ; **aucun mot-clé de détente** ajouté. Série limitée aux pages d'identité, où la phrase est
naturelle et vraie :

| Page | Ajout | Ancre |
|---|---|---|
| `faq-radio-odyssey` | Nouvelle question « Radio Odyssey a-t-elle d'autres stations ? » (et sa réponse dans la `FAQPage`), avec un lien vers la page du groupe | « Radio Odyssey Relax » |
| `histoire-de-radio-odyssey` | Carte « Une seconde station pour le groupe » : la suite de l'histoire | « la station Radio Odyssey Relax » |
| `elisabeth-belot-grimaud-radio-odyssey` | Une phrase : sa voix guide aussi les séquences de la seconde station | « découvrir Radio Odyssey Relax » |
| `mentions-legales` | L'association édite aussi le site de Relax (information légale, utile aux deux sites) | « relax.radio-odyssey.com » |
| `llms.txt` | Phrase sur le groupe et le site de Relax, sans date (donc sans risque de péremption) | — |

Le verbe (« ouvre » / « a ouvert », « guidera » / « guide ») suit `RELAX_LANCEE`, la date suit
`DATE_LANCEMENT_RELAX` : un report du lancement ne demande qu'un changement. Un seul lien vers Relax
par page.

**Encart du groupe sur l'accueil (ajouté le même jour, à la demande de Frédéric).** Section « Le groupe —
Deux stations, une même association » entre le partenaire et la FAQ : deux cartes (Radio Odyssey,
Radio Odyssey Relax), un lien vers la page du groupe, **un seul lien vers Relax** (« En savoir plus sur
Radio Odyssey Relax », « Écouter Radio Odyssey Relax » après le lancement), événements Umami
`groupe_click` / `accueil-encart`.

**Décision : l'encart est SANS DATE** (« arrive prochainement »). Question posée par Frédéric : attendre
la date définitive, ou communiquer l'existence de la station quitte à changer la date ? Réponse retenue :
**on communique sans attendre**, car Google met des semaines à apprendre une marque et le jour exact lui
importe peu ; mais la page la plus vue ne porte pas de jour tant que le lancement n'est pas certain
(report possible au 5 décembre). Le jour précis reste sur les pages pilotées par `DATE_LANCEMENT_RELAX`.
**À reprendre** : une fois la date confirmée par RadioKing (abonnement pris), ajouter la date à l'encart si
Frédéric le souhaite ; sinon, le verbe suit `RELAX_LANCEE` (« est ouverte »).

**Pas encore fait, volontairement** (« progressivement, au fil des pages qu'on touche ») : `radio-sans-publicite`, `avis-radio-odyssey-bien-etre`, les pages d'écoute (mobile,
voiture, enceinte), `suivez-le-guide`, `pourquoi-radio-odyssey-est-differente`. Chacune est une décision
éditoriale : le brief préfère peu de mentions justes à beaucoup de mentions forcées.

**À vérifier un jour** : la fiche d'Elisabeth dit toujours qu'elle est « la partenaire **exclusive** de
Radio Odyssey » (question fréquente et chapô), alors qu'elle est aussi la partenaire santé du groupe, donc
de Relax. Non modifié : à arbitrer avec elle.

### 3.3 — L'article d'annonce du lancement : prêt, invisible jusqu'au jour J (2026-11-05)

Page `src/pages/ouverture-de-radio-odyssey-[station].astro` → **`/ouverture-de-radio-odyssey-relax.html`** (adresse validée par Frédéric le 5 novembre, figée).
« À publier le jour du lancement, pas avant » : c'est une **route dynamique dont `getStaticPaths` ne renvoie
aucun chemin tant que `RELAX_LANCEE` est faux**. Avant le lancement, la page n'existe ni dans le build ni
en ligne ; elle naît avec le même geste qui fait apparaître le menu, les renvois et la page du groupe.
Vérifié dans les deux états : drapeau faux → aucune page, aucun lien, aucun avertissement de build ;
drapeau vrai → page, `Article` (`datePublished` ISO), lien depuis la page du groupe.

- **Texte au passé** (« a ouvert le samedi 28 novembre 2026 ») : il sera lu bien après le jour J. Contenu :
  une seconde antenne pour le groupe ; ce qu'on y trouve (gratuite et sans publicité, une séquence guidée
  à chaque heure ronde de 7 h à 20 h puis à 21 h, 22 h, 23 h — avec la voix d'Elisabeth Bélot-Grimaud —,
  une nuit sans message parlé de 23 h 10 à 7 h) ; où l'écouter (site de Relax et application).
- **Marque et règles du brief** : « Radio Odyssey Relax » en entier ; aucun mot de détente ; ancres variées
  (« la nuit sur Radio Odyssey Relax », « la grille de Radio Odyssey Relax », « relax.radio-odyssey.com »,
  « Écouter Radio Odyssey Relax »).
- **La date devient dérivée** : `groupe.js` ne porte plus qu'une source, `DATE_LANCEMENT_RELAX_ISO`
  (`2026-11-28`) ; « 28 novembre 2026 » et « samedi 28 novembre 2026 » en sont calculés, avec un garde-fou
  de build si l'environnement n'a pas les données de langue française. **Un report au 5 décembre ne change
  que cette ligne** (côté Odyssey).

**Jour du lancement, côté Odyssey** (voir aussi `BRANCHEMENT-FLUX.md` dans `radio-odyssey-relax`) :
1. `RELAX_LANCEE = true` dans `src/data/groupe.js` (et la date ISO si elle a glissé).
2. **Ajouter l'article au `sitemap.xml`** (écrit à la main) : `<loc>https://www.radio-odyssey.com/ouverture-de-radio-odyssey-relax.html</loc>`,
   `lastmod` = la date ISO, `monthly`, `0.8`.
3. `npm run build`, contrôles de publication (dont « toutes les URL du sitemap existent dans `dist/` »), push.
4. Vérifier en ligne : l'article répond 200, la page du groupe dit « a ouvert », l'accueil dit « est ouverte »,
   les cinq renvois sont visibles.
5. Search Console : *Inspection de l'URL* sur l'article, puis *Demander l'indexation*.

---

### Décision du 5 novembre : les profils de Relax quittent l'entité « association »

Le Layout de Relax redéclarait l'`Organization` d'Odyssey (même `@id`) avec **les profils de Relax**
(Facebook, Instagram, YouTube) en `sameAs`. C'était mélanger les deux marques sur l'entité légale, ce
que le brief interdit côté Odyssey. **Retirés** de l'association ; ils restent sur la `RadioStation` de
Relax, qui est leur place.

### Information sur le calendrier (Frédéric, 5 novembre)

Si RadioKing ne permet pas d'ouvrir la radio gratuitement avant le 28 novembre, le lancement serait
**reporté au samedi 5 décembre 2026**. **Mise à jour le même jour (D45) : RadioKing accorde le code Black Friday pour le 16 novembre** (pas d'offre gratuite : une première annonce, D43, a été annulée par D44). Frédéric souscrit et crée la radio le 16 ; **le lancement reste le 28 novembre**, avec environ douze jours de rodage ; le repli ci-dessous n'est plus qu'un filet de sécurité. *Texte d'origine :* **Pour le moment, on garde le 28 novembre.** Le scénario est inscrit au journal des décisions de Relax sous **D42** (ouverture technique le 28 novembre, lancement public le 5 décembre ; décision conditionnelle). Pour qu'un report soit
rapide, la date d'Odyssey est désormais dans une seule constante ; elle vit encore sur trois autres
supports (site Relax, appli, documents) — voir `groupe.js`.

### Signalement Bing sur Relax (5 novembre) : trois corrections côté `radio-odyssey-relax`

Bing Webmaster Tools a signalé « 1 problème SEO/GEO » sur `relax.radio-odyssey.com` : **une image sans texte
alternatif descriptif**. C'était le logo du halo de respiration de l'accueil (`alt=""`), la seule des sept
pages concernée. Corrigé (commit `3751023`), puis deux écarts relevés au passage (commit `e726200`) :

- **`isPartOf` retiré** de la `RadioStation` de Relax. Cette propriété n'est définie que pour les œuvres
  (même règle qu'au point 3.1 côté Odyssey) ; `parentOrganization` reste, c'est la propriété valide entre
  organisations.
- **`public/llms.txt` créé** côté Relax (il répondait 404, Odyssey en a un). Contenu : station, deux rythmes
  avec leurs bornes (4/6 de 7 h à 20 h, 4/8 à 21 h, 22 h, 23 h, rien après), éditeur, lien vers la page du
  groupe, pages de contenu, mentions. **Volontairement sans date de lancement**, comme celui d'Odyssey.

Contrôlés **en ligne** après déploiement : `alt=""` = 0, `isPartOf` = 0, `/llms.txt` = 200. ⚠️ Deux pièges
rencontrés : (1) l'alerte Bing ne disparaît qu'à la prochaine exploration (ou par une demande de
réindexation dans l'inspection d'URL) ; (2) le jour du déploiement, Vercel a eu un incident de builds
retardés (déploiement « Initializing » pendant ~17 min au lieu de ~10 s) et mes requêtes `curl` répétées ont
déclenché son écran anti-robots : **vérifier en ligne avec un vrai navigateur, pas en boucle avec `curl`.**
Le code collé depuis Bing montrait une version antérieure de l'accueil de Relax (« 17 novembre »,
identifiants factices) : c'est l'état exploré avant les corrections du 4-5 novembre, pas la version en ligne.
Même constat pour une affirmation de « Brave » disant qu'Odyssey affichait encore le 17 novembre : aucune
occurrence visible côté Odyssey, Relax ou appli (seuls des commentaires de code rappellent le décalage).

### Lien permanent vers l'autre station dans la barre du haut (5 novembre)

Demande de Frédéric : pouvoir passer d'une station à l'autre **depuis n'importe quelle page**. Un bouton
arrondi (logo + nom de l'autre station) est posé à l'extrême droite de la barre `#topRadioBar`, des deux côtés
(commits `b38f63f` Odyssey, `25cf063` Relax) : **« Radio Odyssey Relax » chez Odyssey, « Radio Odyssey » chez
Relax.** La barre portant `transition:persist`, le lien est rendu une fois et vaut pour toutes les pages.

- **Ordinateur** : logo + nom. **Mobile (≤ 991 px)** : logo seul, à gauche du menu — le nom est masqué pour ne pas
  écraser le lecteur. ⚠️ À 375 px, le texte du lecteur de Relax est plus tronqué (« Prochainemen… » avant
  lancement) : le logo prend 43 px. Si cela gêne, réduire le logo avant de retirer le lien.
- **Pages françaises seulement chez Odyssey** (comme le menu « Groupe ») : Relax n'a pas de pages anglaises.
- **Visible dès maintenant chez Odyssey, avant le lancement** (comme l'entrée de menu, qui porte déjà la date).
  Pour ne l'afficher qu'à partir du 28 novembre : une condition sur `RELAX_LANCEE` autour du lien dans
  `Header.astro`. L'infobulle (`title`) reprend `GROUPE.soeur.desc`, donc la date suit `groupe.js`.
- **Texte alternatif de l'image = nom de la station** (jamais `alt=""` : c'est ce que Bing venait de signaler,
  voir le bloc ci-dessus). Le nom visible est en `aria-hidden` pour ne pas être lu deux fois.
- **Mesure** : événement Umami existant `groupe_click`, avec `cible` (`relax` / `odyssey`) et **`source: 'barre'`**.
  À lire après quelques jours : c'est la réponse à « les visiteurs passent-ils d'une station à l'autre ? ».
- **Fichiers** : `src/components/Header.astro` (balisage + `<style is:global>`, jumeaux des deux côtés) et un
  logo de 72 px en webp (~2 Ko) dans chaque dépôt — `logo-relax-72.webp` chez Odyssey, `logo-odyssey-72.webp`
  chez Relax. Les images sont **copiées**, pas appelées sur l'autre domaine.
- **Référencement** : lien de gabarit (nom de la station en ancre, sur toutes les pages), qui s'ajoute au lien du
  menu « Groupe ». Pas de `nofollow` ; aucune canonique ni `SAME_AS` touchés. Il ne contredit pas la règle
  « un seul lien vers Relax par page » du point 3.4, qui vise les liens **dans le texte**.
- ⚠️ **Si la barre change**, les deux `Header.astro` doivent rester d'accord : même classe `bar-groupe`, même
  gabarit, mêmes mesures.

### Décision du 5 novembre : pas de version anglaise de Relax avant le lancement

Question de Frédéric, par souci de cohérence avec les pages anglaises d'Odyssey : Relax devrait-il aussi exister
en anglais ? **Réponse : pas avant le 28 novembre.** Aucun code touché.

- **Les séquences guidées sont dites en français** (confirmé par Frédéric). Un auditeur anglophone entendrait la
  voix sans la comprendre ; ne resteraient que le rythme et la musique. Promesse plus faible que sur le site
  français, avec un risque sur la durée d'écoute, mesure sur laquelle tout le reste est arbitré.
- **L'asymétrie actuelle est voulue, pas un oubli** : une page anglaise d'Odyssey n'affiche un lien que si sa cible
  existe en anglais, donc le bouton de la barre (ci-dessus) n'y figure pas. Le §81 a retenu une *sélection* de
  portes d'entrée anglophones, pas une traduction du site ; Odyssey en a déjà deux sur le thème de Relax
  (*heart-coherence-breathing-radio*, *heart-coherence-breathing-at-work*) et *european-chill-radio*.
- **Le code de Relax est prêt** (`lang`, `hreflang`, `UI.en` minimal dans `i18n.js`) : le coût serait l'écriture et
  la relecture, pas la technique.
- **À reprendre après le lancement**, avec les données d'Umami et de la Search Console : y a-t-il des visiteurs
  anglophones sur Relax ? Si oui, **une seule page anglaise** (accueil), qui **dit clairement que les séquences
  sont en français**, renvoie vers les pages anglaises d'Odyssey sur la respiration, avec `hreflang` ; le bouton
  de la barre réapparaîtrait alors sur les pages anglaises d'Odyssey. **Aucune traduction complète.**

---

## 110. Nouvelle Découverte : Åírös (2026-11-07)

Septième fiche « Découverte » : **Åírös**, producteur, auteur-compositeur et interprète américain
(scène underground de Dallas, Texas), house / pop / funk. Titre en rotation à partir du **dimanche
8 novembre 2026** : « Summer55 ». Adresse : `/decouverte-airos.html` (slug sans diacritiques).

**Sources des faits** : dossier de presse « Modern EPK 2026 » (lien Google Drive transmis par Frédéric)
et biographie courte envoyée par Frédéric le jour même (soutien de DJ internationaux, synchronisations
Disney et jeux vidéo, pas d'IA dans les enregistrements). Recoupement web avant publication :
profil SoundCloud (« music placements on hulu », labels cités), Linktree, interview de We Rave You
(6 septembre 2025, single « Ooo! »). **Les chiffres du dossier de presse (plus de 100 millions de vues
de vidéos courtes sur « Da Dance », « Every Other One » dans une production Disney sur Hulu) n'ont pas
pu être vérifiés de façon indépendante** : la fiche les attribue à l'artiste (« selon son dossier de
presse », « chiffres fournis par l'artiste, rapportés tels quels »). Même précaution pour
« n'utilise pas d'IA » : formulé comme **une affirmation de l'artiste**, jamais comme un fait établi.

**Points laissés de côté volontairement** : le soutien de DJ nommés (Don Diablo, Fish56Octagon) et la
citation de presse du dossier (non vérifiables, et la seconde porte sur un titre au nom grossier) ;
les années de sortie des labels (le dossier précise lui-même que « les dates peuvent renvoyer à des
éditions antérieures »).

**« Summer55 » ne figure ni dans le dossier de presse ni sur le web** (aucun résultat à la date de
la fiche) : titre à venir côté artiste. La fiche ne le décrit pas (ni style, ni date de sortie) et se
contente de dire qu'il entre à l'antenne le 8 novembre. Orthographe retenue : « Summer55 » (à confirmer
sur la pochette).

**`scarcity: 'partielle'`** : présence en ligne établie (SoundCloud, plateformes, interview, dossier de
presse). Je n'ai pas cherché de biographie française : la revendication « l'une des rares sources en
français » n'est donc pas faite. Lien de rebond : `/radio-dance-energisante.html`.

**Correction de gabarit au passage** : `decouverte-[slug].astro` écrivait « présente depuis… » pour
toutes les fiches actives (accord au féminin, faux pour Tom York, Tree Gees, Azizzi Romeo et Åírös) ;
remplacé par « depuis… », neutre.

Ajout mécanique dans `discoveries.js` + URL au `sitemap.xml`. **Vérifié après build (302 pages, aucune
erreur)** : page générée, sans `noindex`, présente sur la page hub, liée depuis les autres fiches, les
284 URL du sitemap existent dans `dist/`.

---

## 111. Version anglaise de la fiche Åírös (2026-11-07)

Troisième Découverte traduite, à la demande de Frédéric : artiste américain, public naturel
anglophone, fiche française publiée le jour même (§110). Même mécanique qu'aux §104-105 : entrée
`airos` dans `discoveries-en.js`, la page `/en/discovery-airos.html` se génère seule, `hreflang`
réciproque fr / en / x-default, URL au sitemap.

**Traduction fidèle, aucun fait nouveau** (règle du §86) : les trois faits, la biographie et le
« pourquoi » reprennent la version française. Les **précautions d'attribution sont conservées
telles quelles** : « according to his biography » (soutien de DJ, synchronisations Disney et jeux
vidéo), « his 2026 press kit also claims » (100 millions de vues, « figures supplied by the artist,
reported here as they are »), « he states that he does not use AI » (affirmation de l'artiste).
Si la phrase sur l'IA est retirée un jour, **la retirer des deux versions ensemble**.

**Pas de `scarcityNote` propre** : la phrase calculée par le gabarit (« présence en ligne établie »)
convient, la fiche étant en `scarcity: 'partielle'`. Lien de rebond :
`/en/feel-good-music-radio.html` (aucune page anglaise sur la dance).

**Vérifié après build (303 pages, aucune erreur)** : page générée, `lang="en"`, sans `noindex`,
canonical correct, `hreflang` réciproque sur les deux pages, seul lien vers le français = sélecteur
de langue (plus les deux pages légales, exceptions prévues), 285 URL au sitemap toutes présentes
dans `dist/`, 51 pages anglaises.

---

## 112. Les Découvertes enfin visibles : menu, puis accueil (2026-11-07)

Constat de Frédéric (responsable de la radio) : impossible de trouver les pages Découvertes depuis
l'accueil. Vérifié : `/decouvertes-radio-odyssey.html` n'était liée **ni depuis l'accueil, ni depuis le
menu** (8ᵉ page sur 10 de « Artistes & Styles », et le menu n'affiche que les 5 premières, §60) ;
16 pages seulement y renvoyaient, surtout des fiches artistes et des articles Coulisses. Accès réel :
tuile « Artistes & Styles » → page de catégorie → 8ᵉ ligne.

**Lot 1 — menu (publié)** : « Découvertes Radio Odyssey » passe en 3ᵉ position de « Artistes & Styles »
(`navigation.js`), donc dans l'aperçu du menu bureau et mobile, sur toutes les pages. Contrepartie :
**« Radio Pop en Ligne » sort de l'aperçu** (elle passe de la 3ᵉ à la 6ᵉ place) ; elle reste sur la page
de catégorie, le plan du site et les fiches. Choisie plutôt que « Radio Dance & Électro » (cœur de
l'antenne) ou « Radio Pop Française ». ⚠️ **Si Radio Pop en Ligne est une page de capture importante
dans la Search Console, la remonter et sortir une autre page** : le maillage du menu lui donnait un lien
sur chaque page du site.

**Lot 2 — bandeau sur l'accueil (publié après validation du texte par Frédéric)** : composant
`DecouvertesAccueil.astro`, placé sous les tuiles de thématiques. Il montre les **trois Découvertes
les plus récentes encore en rotation** (`active`, lues dans l'ordre de `discoveries.js`, la dernière
entrée d'abord) : nom, genre — origine, premier titre diffusé (coupé à la première parenthèse, la
fiche donne le titre complet), avec « Voir toutes les Découvertes » et « Artiste, label ou maison de
disques ? Proposez-nous un titre » vers le hub. **Aucune maintenance** : ajouter une entrée à
`discoveries.js` suffit à la faire apparaître, la plus ancienne sort du bandeau (elle reste sur le hub).
Accueil français seulement (pas de hub anglais, §82). Pas de CSS global : `page-card` et
`section-eyebrow` existent déjà, le reste est en ligne. Vérifié : 3 cartes, aucun débordement
horizontal à 375 px. Åírös y figure dès la publication (7 novembre), un jour avant son entrée à
l'antenne (8 novembre), comme sa fiche qui annonce déjà la date.

---

## 113. Les Découvertes visibles aussi en anglais : page d'ensemble, menu, accueil (2026-11-07)

Suite du §112, à la demande de Frédéric : même difficulté à trouver les artistes mis en avant sur le
site anglais. **Pied de page français : rien à faire** — « Découvertes Radio Odyssey » y figurait déjà,
le pied de page affichant les 4 premières pages de chaque catégorie et le §112 l'avait remontée en 3ᵉ.

Côté anglais, **il n'existait pas de page d'ensemble** (la limite signalée au §104). Créée :
`/en/discoveries.html`, jumelle de `decouvertes-radio-odyssey.astro`, qui ne liste que les fiches
réellement traduites (`discoveries-en.js` : Åírös, Azizzi Romeo, Tom York), la plus récente d'abord.
`hreflang` réciproque fr / en / x-default (le hub français déclare désormais son jumeau).

**Une phrase adaptée, pas traduite** : la page française affirme « il n'existe parfois aucune biographie
complète en français », ce qui ne dit rien d'un lecteur anglophone et n'est pas vérifié artiste par
artiste (cf. §105). Le bloc anglais devient « A page for each artist » et ne décrit que la méthode
(informations de première main, données de diffusion réelles). Le reste est traduit fidèlement ; texte
validé par Frédéric avant publication.

**Autres changements** :
- entrée « Discoveries » dans le groupe « Artists » de `EN_NAV_CATEGORIES` (`i18n.js`), en 2ᵉ position :
  le menu et le pied de page anglais affichent **toutes** les pages d'un groupe (`apercu = 99`), donc
  aucune page n'est sortie du menu — contrairement au français (§112) ;
- `DecouvertesAccueil.astro` devient bilingue : props `lang` et `variante` (`section` pleine largeur en
  français, `carte` dans la colonne de l'accueil anglais), comme `NowPlaying.astro`. Côté anglais, il ne
  montre que les fiches traduites, avec les libellés de genre et d'origine anglais ;
- chaque fiche anglaise renvoie vers le hub anglais (le commentaire du gabarit, qui disait le hub
  inexistant en anglais, est corrigé) ;
- URL au `sitemap.xml`.

**Limite assumée** : les quatre autres Découvertes (Charlie-Lou, Tree Gees, Tony Jay, Rémi Dorage) n'ont
pas de version anglaise et n'apparaissent donc pas côté anglais. Tree Gees (groupe italien disco-funk)
serait le candidat naturel si Frédéric veut en traduire une de plus (même règle qu'aux §104-105 : une
traduction, jamais un fait nouveau).

**Vérifié après build (304 pages, aucune erreur)** : hub anglais généré, `lang="en"`, sans `noindex`,
canonical correct, `hreflang` réciproque sur les deux hubs, seuls liens hors `/en` = sélecteur de langue et
pages légales (exceptions prévues §82), bandeau présent sur `/en.html`, 286 URL au sitemap toutes
présentes dans `dist/`.

---

## 114. Nouvelle Découverte : DJ Next Level, « Mi Amore » — en français et en anglais (2026-11-11)

Huitième fiche « Découverte », publiée d'emblée dans les deux langues à la demande de Frédéric :
**DJ Next Level** (Aryan), DJ et producteur basé à Los Angeles, Afro / Latin house. Titre en rotation :
« Mi Amore ». Adresses : `/decouverte-dj-next-level.html` et `/en/discovery-dj-next-level.html`
(hreflang réciproque, deux URL au sitemap). Ajout mécanique dans `discoveries.js` et
`discoveries-en.js` : le hub français, le hub anglais et les deux bandeaux d'accueil la listent d'eux-mêmes.

**Source unique : le dossier de presse envoyé par l'artiste** (PDF d'une page, version anglaise et
française, `Downloads/DJ-Next-Level-Mi-Amore-Press-Kit.pdf`). **Un seul fait recoupé en ligne** : le titre
« Mi Amore » existe sur Spotify, crédité « DJ Next Level », daté du 24 juin 2026 (lien Spotify tiré du PDF,
métadonnées de la page). Recherches web sur le nom, Los Angeles et Aryan : **aucun résultat** — nom de
scène très générique, plusieurs DJ homonymes ; aucun n'a pu être rattaché à celui-ci.

**Tout le reste est attribué à l'artiste** : Los Angeles, Afro / Latin house, 110 BPM, prénom « Aryan »
(« selon son dossier de presse »), et les chiffres Instagram (348 Reels, dont un à 2,1 millions de vues,
« affichés au 9 novembre 2026, fournis par l'artiste, rapportés tels quels »). Aucune formulation ne
décrit le son du titre au-delà de ce que dit le dossier, aucune carrière ni label inventés.

**`scarcity: 'quasi-absente'`** : hors Spotify et Instagram, rien trouvé. Côté anglais, `scarcityNote`
reformulée sur ce qui a été constaté (« Outside Spotify and Instagram, very little is published online »),
pas la phrase par défaut. Phrase ajoutée à la biographie : le nom de scène, très générique, se confond
facilement avec d'autres DJ ; « Mi Amore » et Los Angeles aident à le retrouver.

**Volontairement absent** : l'adresse e-mail de contact du dossier de presse (publique pour la presse,
pas pour le site). **Entrée à l'antenne : vendredi 13 novembre 2026** (précisée par Frédéric après la
première publication, qui disait seulement « novembre 2026 ») ; `since` reste « novembre 2026 », comme
pour Åírös.

**Vérifié après build (306 pages, aucune erreur)** : deux pages générées, `lang` correct, sans `noindex`,
hreflang et canonical corrects, aucun courriel publié, seuls liens hors `/en` côté anglais = sélecteur de
langue et pages légales, présente sur les deux hubs et les deux accueils (elle prend la place de la plus
ancienne dans les bandeaux), 288 URL au sitemap toutes présentes dans `dist/`, 53 pages anglaises.

---

## 115. Version anglaise de la fiche Tree Gees (2026-11-11)

Quatrième Découverte traduite, à la demande de Frédéric (groupe italien, public naturel : les amateurs de
Bee Gees, partout dans le monde). Même mécanique qu'aux §104-105 : entrée `tree-gees` dans
`discoveries-en.js`, `/en/discovery-tree-gees.html` générée seule, hreflang réciproque, URL au sitemap
(289 URL). Lien de rebond : `/en/80s-throwback-radio-online.html`.

**Recoupement avant publication (fiche lue par un public qui connaît bien les Bee Gees)** :
- **confirmé** : formé en 1997 (plusieurs fiches de salles), plus de 1 400 concerts (billetterie française,
  chiffre du groupe lui-même), Ezio Zaccagnini à la batterie (sa propre biographie), musique originale en
  plus des reprises (Partyflock : single « Love Plan », chanson de Noël avec Bruno Zambrini) ;
- **non retrouvé** : l'histoire de « Sweet Embrace » (titre prétendument pris pour un inédit des Bee Gees) —
  aucune source fiable en ligne, seulement du contenu opportuniste sur de faux « inédits » ; et les noms de
  trois des quatre musiciens (Sammarini, Amati, Bancalari), que cette recherche n'a pas rattachés au groupe.
  Ces éléments viennent du dossier de presse transmis par Frédéric (§ de la fiche française).

**Deux adaptations, pas de fait nouveau** :
1. **Anecdote « Sweet Embrace » attribuée** côté anglais : « *According to the band's press materials*, the
   most striking proof is… ». Ajout d'une attribution, pas d'un fait. **Même attribution ajoutée côté français
   le jour même, sur accord de Frédéric** (« Selon le dossier de presse du groupe, la preuve la plus frappante
   reste l'histoire de leur titre… ») : les deux versions disent la même chose.
2. **Rareté** : la fiche française dit « quasi-absente en français » (`scarcity`), ce qui ne vaut pas pour un
   lecteur anglophone — Tree Gees est très présent sur les sites de billetterie européens. Nouveau champ
   facultatif **`scarcity` dans `discoveries-en.js`**, qui remplace celui de `discoveries.js` côté anglais
   (gabarit `discovery-[slug].astro`) et pilote le titre, la description et la FAQ, pas seulement la note de
   rareté : Tree Gees y passe en `'partielle'` (« présence en ligne établie, Radio Odyssey y ajoute ses
   données de diffusion »). Et, comme pour Tom York (§105), la clause « aucune biographie en français » du
   troisième fait est retirée (une clause en moins, rien d'ajouté).

**Vérifié après build (307 pages, aucune erreur)** : page générée, `lang="en"`, sans `noindex`, canonical et
hreflang corrects, plus aucune formule « one of the few sources », seuls liens hors `/en` = sélecteur de
langue et pages légales, présente sur le hub anglais, 289 URL au sitemap toutes présentes dans `dist/`,
54 pages anglaises. Non-régression : Tom York et DJ Next Level gardent leur formulation de rareté,
Azizzi Romeo et Åírös aussi.

---

## 116. Nouvelle Découverte : Roxy Ana, « Bloqueame » (2026-11-11)

Neuvième fiche « Découverte » : **Roxy Ana**, chanteuse et autrice d'origine cubaine (née à Santa Clara,
installée en France), pop latine. Titre en rotation à partir du **vendredi 13 novembre 2026** :
« Bloqueame » (graphie du single, sans accent). Adresse : `/decouverte-roxy-ana.html`. **Français
d'abord** : artiste francophone, dossier de presse en français ; la version anglaise a été demandée par
Frédéric dans la foulée (§117).

**Source unique : le « book presse » de l'artiste** (PDF de neuf pages, `Downloads/ROXY_ANA_BLOQUEAME_Book_
Presse_Radios_TV.pdf`, production DEPKALL). **Un seul fait recoupé en ligne** : le single « Bloqueame »
existe sur Spotify, crédité Roxy Ana, daté du 4 novembre 2026 (lien Spotify tiré du PDF), et la page de
distribution LANDR existe. Recherches web sur son nom, l'album « Déjate llevar », RicoSon, Latin Flow Band,
Ken Allen / DEPKALL : **aucun résultat**.

**Tout le reste est attribué à l'artiste** (« d'après son dossier de presse », « selon son dossier de
presse ») : formation à Santa Clara, débuts avec RicoSon, concerts en France, Suisse, Belgique, Allemagne
et Italie, album de 2018 (huit titres, studios Efesmusic à Thonon-les-Bains), rencontre avec Ken Allen
(producteur et éditeur), Latin Flow Band, arrangements de Julien Marius (Jalex Record), album envisagé
pour le printemps 2027. La biographie le dit elle-même : « ces éléments proviennent de son dossier de
presse (…) nous n'avons pas pu les recouper ».

**Volontairement absent** : coordonnées de Ken Allen (courriel, téléphone) ; **année de naissance** (le
dossier la donne, la fiche non : inutile à la compréhension, donnée personnelle) ; **détails sur la famille**
(mère danseuse du Ballet national de Cuba, père militaire : personnes privées, non vérifiables) ; **extrait
du refrain** (paroles) ; photographies (le dossier précise lui-même « crédits photographiques à confirmer
avant diffusion »).

**`scarcity: 'quasi-absente'`** : hors Spotify et LANDR, rien trouvé. Lien de rebond : `/styles-musicaux-
radio-odyssey.html` (aucune page dédiée à la pop latine sur le site).

**Vérifié après build (308 pages, aucune erreur)** : page générée, `lang="fr"`, sans `noindex`, canonical
correct, aucune coordonnée ni année de naissance publiées, présente sur le hub, le plan du site et
l'accueil (elle prend la place de la plus ancienne dans le bandeau), 290 URL au sitemap toutes présentes
dans `dist/`. Accueil anglais et hub anglais inchangés.

---

## 117. Version anglaise de la fiche Roxy Ana (2026-11-11)

Cinquième Découverte traduite après Azizzi Romeo, Tom York, Åírös, DJ Next Level et Tree Gees (six avec
elle), à la demande de Frédéric, quelques heures après la fiche française (§116). Même mécanique : entrée
`roxy-ana` dans `discoveries-en.js`, `/en/discovery-roxy-ana.html` générée seule, hreflang réciproque avec
la fiche française (qui n'en avait pas jusque-là), URL au sitemap (291 URL). Lien de rebond :
`/en/feel-good-music-radio.html`.

**Traduction fidèle, sans fait nouveau** : mêmes attributions que le français (« according to her press
kit »), même phrase finale (« we have not been able to cross-check them »). Les titres (« Bloqueame »,
« Déjate llevar ») et les noms propres ne se traduisent pas ; origine rendue « Cuba (based in France) ».

**Rareté** : `scarcityNote` propre (« Outside streaming platforms, very little is published online about
Roxy Ana ») plutôt que la phrase par défaut — la rareté constatée en français (§116) l'a aussi été en
anglais : mêmes recherches, aucun résultat hors Spotify et LANDR. Contrairement à Tree Gees (§115), pas
besoin de surcharger `scarcity`.

**Toujours absents** (comme en français) : coordonnées de Ken Allen, année de naissance, détails sur la
famille, extrait du refrain, photographies.

**Vérifié après build (309 pages, aucune erreur)** : page générée, `lang="en"`, sans `noindex`, canonical
et hreflang corrects, aucune coordonnée ni année de naissance, seuls liens hors `/en` = sélecteur de
langue et pages légales, présente sur le hub anglais et en tête du bandeau de l'accueil anglais, 291 URL
au sitemap toutes présentes dans `dist/`, 55 pages anglaises.

---

## 118. Nouvelle Découverte : Sephra, « Woke Up » — en français et en anglais (2026-11-11)

Dixième fiche « Découverte », publiée d'emblée dans les deux langues (validé par Frédéric) : **Sephra**,
electro house / deep house, chant en anglais et en français. Titre en rotation à partir du **vendredi
13 novembre 2026** : « Woke Up ». Adresses : `/decouverte-sephra.html` et `/en/discovery-sephra.html`
(hreflang réciproque, deux URL au sitemap, 293 au total).

**Source : un texte de présentation transmis par Frédéric** (genre, langues, « produite par Bruno, paroles
de Nikki Grace », slogan « I don't breathe, I just flow », « plus de 18 000 auditeurs mensuels », deux titres
à découvrir : « What Do You Want » et « Game »), sans autre information.

**Vérifications, qui ont conduit à des écarts assumés** (le lien Spotify fourni pointe bien vers le bon
profil — « Woke Up », « Game » et « What Do You Want ? » y figurent, singles de 2026) :
- **Audience : 16 602 auditeurs mensuels** sur Spotify le 11 novembre 2026, pas « plus de 18 000 ». La
  fiche publie le chiffre vérifié, **daté** (« plus de 16 000 … au 11 novembre 2026 »), jamais le 18 000.
- **⚠️ Contradiction non résolue sur le genre** : la biographie du profil Spotify décrit « Cinematic Gospel,
  Deep Soul, Spiritual Blues » (chœurs de basses, trombone basse), à l'opposé de l'electro house de la
  présentation ; le catalogue est hétéroclite (un « Feel Me » electronic, un « Yeah Yeah Yeah » signé Nia
  Storm, des titres nommés « eMastered_Eagle Flight copie_HD copie (mp3cut.net) »). Frédéric, qui a écouté
  « Woke Up », a tranché pour la description de la présentation : **le genre est donc attribué à « sa
  présentation »** et la biographie Spotify n'est pas citée. À revoir si le profil Spotify est corrigé.
- Bruno, Nikki Grace et le slogan : aucun résultat en ligne ; attribués à la présentation, sans détail
  (Bruno n'a pas de nom de famille).

**Pas d'origine géographique connue** : le champ affiché « genre — pays » reçoit « chant en anglais et en
français » (« sung in English and French »). **Nouveau champ `sansOrigine: true`** dans `discoveries.js` :
les deux gabarits n'émettent alors pas `foundingLocation` dans les données structurées (l'origine affichée
n'est pas un lieu). Non-régression vérifiée : les autres fiches gardent leur `foundingLocation`.

**`scarcity: 'quasi-absente'`** (hors Spotify, rien trouvé), `scarcityNote` anglaise sur ce constat.
Nom écrit « Sephra » (casse du profil Spotify), pas « SEPHRA ».

**Vérifié après build (311 pages, aucune erreur)** : deux pages générées, `lang` corrects, sans `noindex`,
hreflang et canonical corrects, aucune mention de 18 000, seuls liens hors `/en` côté anglais = sélecteur
de langue et pages légales, présente sur les deux hubs, les deux accueils (en tête des bandeaux) et le plan
du site, 293 URL au sitemap toutes présentes dans `dist/`, 56 pages anglaises.

---

## 119. Sephra : le genre de « Woke Up » corrigé après de nouvelles informations (2026-11-11)

Frédéric a transmis, après la publication du §118, une description de « Woke Up » (texte collé, qui a
l'allure d'un résumé généré par un moteur de recherche) : **single sorti le 30 mai 2026, UK R&B et soul
classique**, thème de l'émancipation et de l'amour de soi (une femme tourne la page d'une relation pour
retrouver sa paix intérieure), « écrit par Nikki Grace Lambert, composé par Bruno Gondel » ; origine
géographique **non confirmée** (« très discrète »).

**Ce qui a pu être recoupé** (page Spotify de l'album « Woke Up ») : **date de sortie 2026-05-30**, et
**« © ℗ 2026 Bruno Gondel »** (titulaire des droits). **Non recoupé** : le genre du titre, le thème, le crédit
d'écriture de Nikki Grace Lambert, la mention « composé par ». La fiche les attribue à « la description du
titre » et le dit : « seule la date de sortie de "Woke Up" a pu être recoupée (Spotify) ». Les phrases de
conjecture du texte (« ce qui suggère des connexions avec les scènes musicales européennes et
britanniques ») **ne sont pas reprises** : « UK R&B » est un nom de style, pas une origine.

**Réconciliation des deux sources** : la présentation d'origine (§118) décrit l'artiste comme electro house /
deep house, la description de « Woke Up » comme UK R&B / soul, et la biographie Spotify comme gospel /
deep soul (§118). La fiche retient **le genre du titre diffusé** (`genre: 'UK R&B / Soul'`, ce qui s'affiche
sur les cartes et dans les données structurées) et **garde l'univers electro house / deep house en
attribution** (« sa présentation décrit par ailleurs… »), avec les titres « Game » et « What Do You
Want ? ». Lien de rebond : `/radio-pop-rnb-en-ligne.html` (français) ; anglais inchangé.

**Toujours absents** : le chiffre de 18 000 auditeurs, toute origine géographique (le champ `sansOrigine` du
§118 reste en place), toute coordonnée. Mise à jour faite sur les deux langues en même temps.

**Vérifié après build (311 pages, aucune erreur)** : fiches FR/EN régénérées, genre cohérent partout (cartes,
hubs, accueils, données structurées), aucune coordonnée d'artiste, 293 URL au sitemap toutes présentes.

**Précision de Frédéric, le même jour : la première description (electro house / deep house, « produite par
Bruno, paroles de Nikki Grace », slogan, 18 000 auditeurs) a été envoyée par le management de l'artiste.**
C'est une source de première main, plus solide qu'un texte anonyme : les fiches la nomment désormais
(« la présentation envoyée par son management » / « the presentation sent by her management »), au lieu
de « sa présentation ». La description de « Woke Up » (UK R&B / soul, thème, crédits) reste attribuée à
« une description du titre ». **Les deux se concilient** : le catalogue Spotify mêle des titres electronic
(« Feel Me ») et des titres soul, « Woke Up » étant du second type ; le genre des cartes reste celui du titre
diffusé. Le chiffre de 18 000 reste exclu (Spotify : 16 602), mais c'est une **revendication du management**,
pas une erreur de Frédéric.

---

## 120. Nouvelle Découverte : Deep Rage, « Timeless Love » — en français et en anglais (2026-11-11)

Onzième fiche « Découverte », publiée d'emblée dans les deux langues : **Deep Rage**, DJ et producteur
basé à Miami, deep house / Afro house / electro. Titre en rotation à partir du **vendredi 13 novembre 2026** :
« Timeless Love ». Adresses : `/decouverte-deep-rage.html` et `/en/discovery-deep-rage.html` (hreflang
réciproque, deux URL au sitemap, 295 au total). Origine : « États-Unis (Miami) » / « United States (Miami) ».

**Source : le texte de présentation transmis par Frédéric, rédigé à la première personne par l'artiste**
(« mon propre projet »), **recoupé avec la biographie du profil Spotify**, qui dit la même chose (Miami, trois
genres) et que l'artiste signe lui-même. Les deux sources viennent donc de lui : la fiche l'écrit.

**Recoupé sur Spotify** : le profil « Deep Rage » existe ; « Timeless Love » existe (trois fiches de single, dont
deux du 9 octobre et une du 17 octobre 2026) et « Lose Control » (2026) ; un 5ᵉ titre listé n'est pas nécessaire.
**Non recoupé** : « Where Do We Go » (non cherché), et surtout **le chiffre de « 15 titres »** — la page de
discographie du profil n'en affichait que cinq (EMI avec Nia Storm, Fall For You, Sunset Love, Black Light,
Gravity), aucun des trois titres cités ; la fiche écrit « selon sa présentation ».

**Volontairement absent** : l'**audience** (5 auditeurs mensuels le 11 novembre 2026, profil très récent —
non publiée, rien ne l'exige) ; l'identifiant TikTok de la biographie Spotify (il contient le nom d'une
personne) ; « Rage Music » (titulaire des droits d'une partie des singles).

**⚠️ À signaler à Frédéric (fait, non reproché)** : **mêmes noms que Sephra (§118-119)**. « Timeless Love » est
crédité © 2026 Bruno Gondel sur l'une de ses trois fiches Spotify (et © 2026 Rage Music sur les deux autres) —
Bruno Gondel est aussi titulaire des droits de « Woke Up » de Sephra ; l'identifiant TikTok de la biographie
Spotify contient « nikkigrace » (Nikki Grace est le parolier crédité de Sephra) ; Nia Storm figure sur les
deux profils. Ce sont des recoupements de **noms**, sans plus : on ne peut pas en conclure qui est qui. Mais
deux « Découvertes » présentées comme indépendantes semblent sortir du même cercle de production, et le
hub dit « les artistes que la radio a choisi de soutenir » : décision éditoriale de Frédéric, pas de la
mienne. Les fiches ne disent rien de ce lien (non vérifié).

**`scarcity: 'quasi-absente'`** (rien hors Spotify) et `scarcityNote` anglaise. Lien de rebond français :
`/radio-dance-electro-en-ligne.html`.

**Vérifié après build (313 pages, aucune erreur)** : deux pages générées, `lang` corrects, sans `noindex`,
hreflang et canonical corrects, aucune coordonnée ni identifiant de réseau de l'artiste, seuls liens hors
`/en` côté anglais = sélecteur de langue et pages légales, présente sur les deux hubs, les deux accueils et
le plan du site, 295 URL au sitemap toutes présentes dans `dist/`, 57 pages anglaises.

---

## 121. Nouvelle Découverte : Nia Storm, « Almost Love » — artiste virtuelle, en français et en anglais (2026-11-11)

Douzième fiche « Découverte », dans les deux langues : **Nia Storm**, pop / soul / R&B, **présentée comme une
artiste virtuelle**. Titre en rotation à partir du **vendredi 13 novembre 2026** : « Almost Love ». Adresses :
`/decouverte-nia-storm.html` et `/en/discovery-nia-storm.html` (hreflang réciproque, 297 URL au sitemap).

**La fiche dit « artiste virtuelle »** (mot du texte de présentation transmis par Frédéric) et, d'après la
biographie Spotify, que le projet est « conceptualisé, écrit et incarné » par Nikki Grace. Présenter ce
projet comme une chanteuse sans le dire aurait été trompeur ; le champ « origine » affiche donc « artiste
virtuelle » / « virtual artist » (`sansOrigine: true`, pas de lieu de fondation dans les données structurées).
Le mot « IA » n'est pas employé : la fiche reprend la formulation de la source, rien de plus.

**Recoupé sur Spotify** : « Kiss Me Dirty » du **29 août 2026** et « Almost Love » du **24 septembre 2026**
(deux fiches de single chacun) ; **16 800 auditeurs mensuels** (donc « plus de 16 000 », daté du 11 novembre,
et non « plus de 18 000 » — même écart que pour Sephra, §118). Biographie : Nikki Grace est « the voice, the
pen, and the architect ». **Non recoupé** : « produite par Bruno » (attribué à la présentation).

**⚠️ Le cercle de noms se confirme et devient central** (voir §120) : Nikki Grace, Bruno Gondel (© 2026 sur
une des deux fiches de chaque single) et « Rage Music » (© sur l'autre) apparaissent sur **Sephra, Deep Rage
et Nia Storm** ; Nia Storm figure sur deux singles de Deep Rage (« EMI », « Love Me ») et la pochette « Yeah
Yeah Yeah » du profil Sephra porte son nom. Le texte de Deep Rage est écrit à la première personne
(« mon propre projet ») avec un identifiant TikTok contenant « nikkigrace ». **Conséquence éditoriale, à
trancher par Frédéric** : si Nia Storm est un projet virtuel de Nikki Grace, les fiches **Sephra** (« une
artiste… ») et **Deep Rage** (« né et a grandi à Miami ») pourraient présenter comme des personnes des
projets de même nature. Les fiches actuelles n'affirment rien de faux sur chaque source citée, mais elles
n'indiquent pas la nature des projets. À vérifier auprès de l'expéditeur avant toute modification.

**Volontairement absent** : le compte Instagram de la biographie Spotify (contient un nom de personne),
aucune coordonnée, le chiffre de 18 000.

**Vérifié après build (315 pages, aucune erreur)** : deux pages générées, `lang` corrects, sans `noindex`, hreflang
et canonical corrects, « virtuelle » présent sur les deux, présentes sur les deux hubs et les deux accueils,
297 URL au sitemap toutes présentes dans `dist/`, 58 pages anglaises.

## 122. Sephra, Deep Rage, Nia Storm : la nature virtuelle (IA) est dite sur les trois fiches (2026-11-11)

**Réponse de l'expéditeur** (question posée au §121) : « Sephra and Deep Rage are also virtual projects, like Nia
Storm. All three are produced by me for my label, Rage Music. » Le cercle de noms relevé aux §120-121 était donc
bien un seul producteur, un seul label.

**Décision de Frédéric** : il faut le préciser, **et dire que c'est de l'IA**. Les trois fiches (français et
anglais, six pages) portent désormais « artiste virtuelle / projet virtuel (IA) » dans le libellé d'origine —
donc aussi sur les deux hubs et les deux accueils —, et « autrement dit une création d'intelligence artificielle »
dans le premier fait et dans le portrait, avec l'attribution : c'est le **producteur** qui a confirmé le caractère
virtuel et le label Rage Music.
⚠️ L'expéditeur a écrit « virtual », pas « AI » : « IA » est la lecture éditoriale de la radio, assumée par
Frédéric. Si un doute subsiste, le demander explicitement au producteur.

**Sephra** : origine « artiste virtuelle (IA) » (genre « UK R&B / Soul » inchangé, voulu par Frédéric) ; plus de
« management » ni de « pays inconnu » : un projet virtuel n'a pas d'origine à attribuer. **Deep Rage** : origine
« projet virtuel (IA) », `sansOrigine` ; « né et a grandi à Miami » est devenu *le récit du projet*, plus une
biographie ; Miami reste mentionnée comme ancrage revendiqué. **Nia Storm** : portrait et fait n°2 alignés
(producteur + label), mêmes mots. Aucune date de confirmation n'est écrite dans les pages.

**Toujours absents** : coordonnées, identifiant TikTok/Instagram, le chiffre de 18 000 auditeurs.

## 123. Treizième Découverte : Lakes & Fires, « Before The Sun Will Rise », en français et en anglais (2026-11-12)

Fiche créée sur demande de Frédéric à partir d'un communiqué reçu par la radio (titre diffusé **à partir du 15
novembre 2026**), publiée d'emblée dans les deux langues : `/decouverte-lakes-and-fires.html` et
`/en/discovery-lakes-and-fires.html` (`hreflang` posé, hub FR et EN, accueils, sitemap : 299 URL, 317 pages,
59 pages anglaises). Genre « Indie-groove / funk pop », origine Danemark, rareté « quasi-absente en français »
(côté anglais : `scarcity: 'partielle'`, car le groupe a une présence en anglais). Lien : `radio-pop-en-ligne` /
`positive-european-music-station`.

**Vérifié** (sources indépendantes) : trio danois Shaka Loveless, Lasse Boman, Birk Nevel, « près de 25 ans »
ensemble, collectif Gypsies et groupe Are We Brothers, prix cités (Danish Music Award 2013, Gaffa Award 2023),
« Lagoon » sorti le 14 février 2025 — le tout sur la page **Bandcamp** du groupe ; album éponyme 2025 et profil
**Spotify** (43,1 K auditeurs mensuels le 12 novembre) ; Drew Sycamore, chanteuse danoise primée aux Gaffa
Awards 2022 (Wikipédia).

**Non recoupé, donc attribué au communiqué** : « Before The Sun Will Rise » (**pas encore sur Spotify** ni
ailleurs : date de sortie inconnue), l'album 2027, la comparaison avec Jungle, « plus d'un million d'écoutes »,
« 46 000 auditeurs mensuels » (le profil en affichait **43 100** : la fiche donne « plus de 43 000 » et signale
l'écart). **Volontairement omis** : la mention X Factor (non confirmée pour Lasse Boman), le nom de l'A&R
signataire du mail, toute coordonnée, et la date de formation « 2024 » d'une page de festival (en contradiction
avec Bandcamp).

⚠️ À contrôler après le 15 novembre : si le single est sorti, ajouter sa date de sortie vérifiée sur Spotify
dans les deux langues et retirer la phrase « n'était pas encore référencé ».

## 124. Quatorzième Découverte : Valérian, « Feels Like Home », en français et en anglais (2026-11-13)

Fiche créée sur demande de Frédéric à partir de la présentation envoyée par l'artiste lui-même, publiée dans les
deux langues : `/decouverte-valerian.html` et `/en/discovery-valerian.html` (`hreflang`, hubs, accueils,
sitemap : 301 URL, 319 pages, 60 pages anglaises). Genre « Électro mélodique / cinématique », origine France,
rareté « quasi-absente », liens `radio-detente-moderne` / `european-chill-radio`.

**Vérifié (Spotify)** : le titre, ses deux interprètes crédités (Valérian et Meije), sa sortie le **6 novembre
2026**, sa durée (3 min 05), et que c'est le seul morceau mis en avant sur les deux profils. **Attribué à
Valérian, non recoupable** : tout le reste (sound designer/compositeur, travail pour l'image, la petite sœur, le
documentaire sur une runneuse jamais sorti, le thème du titre). Une recherche web n'a rien donné de plus (le
nom renvoie au film *Valérian*) : la fiche le dit (« très peu de sources »).

**Volontairement absent** : le nom de famille (il figure dans le © ℗ Spotify, pas dans la présentation de
l'artiste), le chiffre d'auditeurs (50 par profil), toute coordonnée.

**Date d'entrée à l'antenne** : d'abord non donnée (la fiche disait « accueille dans ses Découvertes en novembre
2026 »), puis fixée par Frédéric au **15 novembre 2026** (2026-11-13) : « à partir du 15 novembre 2026 » dans les
deux langues.

## 125. Quinzième Découverte : Jeff Levy, « Big Chill Car Trip », en français et en anglais (2026-11-14)

Fiche créée sur demande de Frédéric à partir du dossier de presse (PDF) de l'artiste et du message d'un ami
facebookien qui le présente, en deux langues : `/decouverte-jeff-levy.html` et `/en/discovery-jeff-levy.html`
(`hreflang`, hubs, accueils, plan du site, sitemap : 303 URL, 321 pages, 61 pages anglaises). Genre « Folk pop / auteur-compositeur »,
origine États-Unis, rareté « quasi-absente », liens `musique-pour-un-road-trip` / `feel-good-music-radio`
(pas d'équivalent anglais de la page road trip). Entrée à l'antenne : **16 novembre 2026**.

**Vérifié (Spotify)** : le titre, son interprète, sa sortie le **14 août 2026**, sa durée (3 min 47), les
**15 auditeurs mensuels** du profil au 14 novembre 2026. ⚠️ Le titre ne figure **pas** dans le dossier de presse,
qui met en avant un autre projet (printemps 2026) : il vient de Frédéric et de Spotify. **Attribué, non
recoupable** : tout le reste (baie de San Francisco, médecin anesthésiste retraité, studio, MidiQuest et
synthétiseurs, « plusieurs milliers d'écoutes »). La fiche le dit, et signale que les deux sources divergent sur
l'ancienneté (plus de trente ans pour l'ami, quarante pour le dossier).

**Volontairement absent** : adresse e-mail et téléphone du dossier, la photo, « anciennement Nitrous », les
louanges de pairs non sourcées, l'appel de l'ami à « lui donner sa chance ».

**Tranché (2026-11-14)** : une page de l'annuaire d'un site tiers (Lunar Boom Music) classait Jeff Levy parmi les
« AI Music Artists », avec un texte identique à celui du dossier de presse. Frédéric a répondu : **c'est une vraie
personne** (confirmé par le mail complet de la personne qui le propose). La fiche reste telle quelle, sans mention
d'IA. Ce mail met en avant « Old Man's Lament » et « Rebels on the Road », avec des critiques de tiers (dont une
d'un certain Eric Lastick) : **non reprises**, sources non vérifiables ; le titre diffusé reste « Big Chill Car
Trip », comme demandé.

## 126. Seizième Découverte : Calum Wood, « Ding Dong! Merrily on High! » (Noël), en français et en anglais (2026-11-14)

Fiche créée sur demande de Frédéric à partir du communiqué de presse (PDF), du kit promo (WAV) et du mail de
l'artiste, publiée dans les deux langues : `/decouverte-calum-wood.html` et `/en/discovery-calum-wood.html`
(`hreflang`, hubs, accueils, plan du site, sitemap : 305 URL, 323 pages, 62 pages anglaises). Genre « Folk de
Noël », origine Écosse, rareté « quasi-absente en français ». Titre passé **en décembre 2026, dans la playlist
de Noël** (pas de date d'entrée précise : « pendant le mois de décembre 2026 »). Lien : la page
`comment-radio-odyssey-choisit-sa-musique` (elle parle de la programmation de Noël ; le site n'a aucune page
dédiée à Noël) ; côté anglais `what-makes-radio-odyssey-different`.

**Vérifié** : le profil Spotify existe, **~5 500 auditeurs mensuels** au 14 novembre 2026 ; la durée du fichier
fourni (2 min 44, lue dans le WAV) ; le Vol. 1 sorti le 28 novembre 2025 (site de l'artiste) ; une critique du
Vol. 1 existe (Jesus Freak Hideout). **Non retrouvé** : le Vol. 2 sur Spotify (ni sa date, ni son titre) — la
fiche écrit « annoncé pour le 13 novembre 2026 » et le dit. **Attribué** : tout le reste (Aberdeen, Brunei,
Banana Sessions, label Magic Park Records, pic de 25 000 auditeurs, plus d'un quart de million d'écoutes).

**Divergence entre sources, non tranchée** : le mail de l'artiste recommande « The Christmas Ramblers » comme
« réinterprétation d'un vieux chant de Noël » ; le communiqué dit que c'est **une chanson originale**. La fiche
n'en parle pas (le titre diffusé est « Ding Dong! »). **Homonyme** : Charles Wood, qui a harmonisé ce chant
(publié en 1924) : la fiche le signale, comme pour Tom York.

**Volontairement absent** : l'adresse e-mail, la mention des deux jeunes fils de l'artiste qui jouent sur le
disque, les citations de critiques non relues (Folk & Honey, FATEA, Folking.com).

## 127. Dix-septième Découverte : Paul Stone & The Basement Collective, « What Does Christmas Mean To You? » (Noël), en français et en anglais (2026-11-14)

Fiche créée sur demande de Frédéric à partir du mail reçu de Beechwood Music Group, publiée dans les deux langues :
`/decouverte-paul-stone.html` et `/en/discovery-paul-stone.html` (`hreflang`, hubs, accueils, plan du site,
sitemap : 307 URL, 325 pages, 63 pages anglaises). Genre « Pop adulte / soul-jazz », origine Royaume-Uni, rareté
**« partielle »** (contrairement aux deux fiches de Noël précédentes : la presse régionale britannique en parle).
Titre passé en **décembre 2026, dans la playlist de Noël**. Même lien interne que Calum Wood (§126).

**Vérifié (Spotify)** : le titre, ses deux crédits (Paul Stone et The Basement Collective), sa sortie le
**6 novembre 2026**, sa durée (2 min 44), l'audience du profil (~1 700 auditeurs mensuels au 14 novembre 2026).
**Recoupé par la presse** (Yorkshire Evening Post et reprises, Skope, Yorkshire Post — lus par extraits, certains
sites bloquent la lecture) : le Yorkshire, le studio sous la maison, le Leeds College of Music, l'existence du
titre de Noël. **Attribué** : le mélange pop adulte/soul/jazz, le message, « écrite, interprétée et produite par
des musiciens », et le soutien de Jazz FM / BBC Radio (la fiche dit qu'il n'a pas été recoupé à la source).

⚠️ **Le mail précise que l'expéditeur utilise un assistant IA pour l'administratif et les prises de contact avec
les radios**, et affirme que la chanson, elle, est faite par de vraies personnes. Ce n'est pas un projet virtuel
(contrairement à Sephra, Deep Rage, Nia Storm) : la fiche **ne mentionne pas** l'assistant, mais attribue
explicitement la phrase sur l'écriture, l'interprétation et la production à l'artiste. À reconsidérer si une
source venait à la contredire. Les liens du mail (Dropbox, Ditto.fm, YouTube) n'ont pas été téléchargés ;
la page Ditto.fm affichait encore « Coming Soon ».

**Volontairement absent** : adresse e-mail, liens de téléchargement, code ISRC, la mention des quatre enfants et
des deux entreprises, les noms des musiciens (les articles ne les donnent pas tous de la même façon), la
mention « ne constitue pas du contenu canadien ».

## 128. Dix-huitième Découverte : aKa Sci Music, « Half Awake », en français et en anglais (2026-11-14) — PUBLIÉE

Fiche préparée sur demande de Frédéric, **à ne pousser qu'après réception du mp3** (le titre passera à l'antenne
à ce moment-là). Fichiers : `/decouverte-aka-sci-music.html` et `/en/discovery-aka-sci-music.html` (`hreflang`,
sitemap : 309 URL, 327 pages au build). Genre « R&B / pop dansante / UK garage », origine Allemagne, rareté
« quasi-absente ». Même lien interne que Calum Wood et Paul Stone.

⚠️ **À régler au moment de pousser** : (1) `since: 'novembre 2026'` est provisoire (la FAQ dit « depuis novembre
2026 ») — à corriger si le titre n'entre à l'antenne qu'en décembre ; (2) **aucune date d'entrée à l'antenne**
n'est écrite dans le portrait ni dans le `why`, à ajouter (« à partir du … ») une fois connue ; (3) `lastmod` du
sitemap à 2026-11-14 : à remettre à la date de publication ; (4) l'accueil ne montre que les trois fiches les plus
récentes : cette fiche fera sortir Calum Wood du bandeau.

**Le titre proposé par l'artiste était « Sunday Feeling »**, mais Frédéric a choisi « Half Awake ». Les deux
existent sur Spotify.

**Vérifié (Spotify)** : le titre, sa sortie le **18 septembre 2026**, sa durée (2 min 34), sa place (11ᵉ) sur
l'album « Vol 5 », qui compte bien les **13 titres** annoncés, l'audience du profil (**345 auditeurs mensuels** au
14 novembre 2026). **Attribué à l'artiste** : le mélange R&B / pop dansante / UK garage, l'écriture des paroles et
des arrangements, « plus de 100 000 écoutes » et « plus de 400 diffusions radio » (« selon mon suivi ») — chiffres
cumulés non recoupés, dits tels quels dans la fiche. Le seul « portrait » est un article de **Jack Righteous**
(27 octobre 2026, site sur les créateurs travaillant avec l'IA) qui repose sur la présentation de l'artiste et
précise lui-même que les crédits sont « attribués à lui plutôt que présentés comme des faits établis de façon
indépendante » : **non indépendant**, la fiche le dit.

⚠️ **Nature IA dite dans la fiche** (portrait, `facts`, `why`, en français et en anglais) : l'artiste est une
personne réelle, mais ses **voix sont assistées par intelligence artificielle**, ce qu'il présente lui-même
ouvertement. Ce n'est pas un projet virtuel au sens de Sephra, Deep Rage et Nia Storm : la fiche attribue à
l'artiste la part humaine (paroles, structures, arrangements) et précise que l'IA sert surtout à la voix.

**À l'antenne** : dans la **fiche du titre côté RadioKing** (pas sur le site), Frédéric fait suivre le nom de
l'artiste de **« (IA) »**, pour que la mention s'affiche à la diffusion, à l'attention des auditeurs (précision du
2026-11-14). La fiche du site le rappelle, en français et en anglais (`facts` et portrait) : cette phrase n'est
vraie que si le marquage est bien posé dans RadioKing avant la publication. Les fiches Sephra, Deep Rage et
Nia Storm ne mentionnent pas ce marquage.

**Volontairement absent** : l'adresse e-mail, le détail de l'intérêt pour des remixes cité par l'article, les
autres titres de l'album hors « Neon Rain » et « Window Seat » (les deux autres titres d'entrée cités).


**Publication (2026-11-14)** : Frédéric a reçu le **mp3** de l'artiste (mail de remerciement de Sylejman Makasci, qui propose d'envoyer d'autres
titres du « Vol 5 » et de suivre la radio) ; **diffusion à partir du 16 novembre 2026**. Date ajoutée au portrait et au `why` (FR + EN),
ainsi que deux précisions attribuées à l'artiste (le titre décrit comme « la sensation un peu flottante du retour à la maison après une
belle soirée », le « Vol 5 » comme des morceaux mélodiques entre house et R&B). **« À l'antenne » devient « dans l'affichage du titre en
cours »** (même correction que dans l'article, §131) ; le « (IA) » doit bien être posé dans la fiche RadioKing. Le lien de la fiche
renvoie vers l'article sur l'IA (§129). **Sitemap : 311 URL, 329 pages ; pages anglaises : 65.** L'accueil montre désormais Paul Stone,
Calum Wood et aKa Sci Music (Jeff Levy sort du bandeau). ⚠️ **Le mail de l'artiste ne contient ni déclaration des droits ni autorisation
de diffusion** : à demander avec le mail de confirmation prévu au §131 (Frédéric l'envoie aux titres IA des Découvertes).
---

## 129. Article « Coulisses » sur la musique faite avec l'intelligence artificielle, FR + EN (2026-11-14)

Texte validé par Frédéric le 2026-11-14 (brouillon, notes et sources : `BROUILLON_ARTICLE_IA.md` ; plan et réponses :
`PLAN_ARTICLE_IA.md`). Pages : `/musique-et-intelligence-artificielle-radio-odyssey.html` et
`/en/ai-music-on-radio-odyssey.html` (`hreflang`, sitemap : **309 URL, 327 pages** une fois l'article publié seul ;
311 et 329 avec les deux fiches aKa Sci Music, préparées mais **volontairement séparées** de ce lot). Signé « La direction de Radio Odyssey ». Lien dans
Les Coulisses en **4ᵉ position** (visible dans le menu, ce qui fait sortir « Comment on Fabrique nos Jingles » de
l'aperçu) et dans le groupe « About » du menu anglais. Les **liens internes de 4 fiches IA** (Sephra, Deep Rage,
Nia Storm, aKa Sci Music, FR + EN) pointent désormais vers l'article, **à la place** de leur ancien lien de genre
(`radio-pop-rnb-en-ligne`, `radio-dance-electro-en-ligne`…).

**Règles publiques engagées par l'article** : (IA) à l'antenne (posé dans la fiche RadioKing) ; quelqu'un de réel
derrière (artiste, label ou démarche) ; ni imitation, ni copie, ni usurpation ; IA **uniquement dans les Découvertes**
sauf titre qui s'impose dans les classements ; droits en vigueur, sur déclaration, non vérifiables ; titre **et** page
retirés en cas de tromperie ; paroles humaines attendues au minimum (sur la bonne foi). Rien sur la rémunération.
Pas de « et nous l'écrivons ici » (prudence juridique, demandé par Frédéric).

**Sources lues à la source le 2026-11-14** : BBC (mediacentre), YouTube (blog officiel), Deezer (newsroom, avec l'enquête
Ipsos), article 50 du règlement européen (artificialintelligenceact.eu). **Presse seulement** : Apple Music, iHeartMedia.
**Non cité** : Sacem (source officielle non lue), règlement « Omnibus » (non lu). ⚠️ Deezer se contredit sur la date de son
premier étiquetage (juin 2025 / 2026) : l'article ne la donne pas ; « plus de 50 % » est un **pic**, pas une moyenne.
Radios IA citées d'après leurs sites : IA Radio (25 radios, musique 100 % IA ; la presse parlait de quinze), DaizaRadio IA
(pas d'animateurs IA), RadioGPT (animateurs virtuels, 2023). **Le créateur d'IA Radio n'est pas nommé** (homonyme d'une
personnalité décédée). **L'épisode du faux titre** (version IA d'un duo avant sa sortie) est raconté **sans nommer**
l'artiste ni l'auteur de la version IA.

⚠️ **Avant de pousser** : (1) **relecture juridique de la section « Précision importante »** (clause rédigée sans
juriste, Frédéric a dit oui à la relecture) ; (2) l'article est **daté du 2026-11-14** (`articleDatePublished`, texte
« 14 novembre 2026 », `lastmod` du sitemap) : à corriger si la publication a lieu un autre jour. **Séparé des fiches
aKa Sci Music** (décision de Frédéric) : ce lot n'embarque ni leurs entrées (`discoveries*.js`, sitemap), ni la ligne
« (IA) » ajoutée à leur lien ; le lien des trois autres fiches IA (Sephra, Deep Rage, Nia Storm) vers l'article, lui,
est inclus. Les fiches aKa Sci Music ne partiront qu'à réception du mp3. Après publication : vérifier en ligne,
demander l'indexation, et prévoir la relecture de l'article 50 et de l'Omnibus (l'article annonce qu'il sera mis à jour).

---

## 130. Transparence sur l'IA dans ce que la radio fabrique : mentions légales, article, jingles (2026-11-14)

Suite du §129. Frédéric a précisé ce qui est fait avec l'IA **chez Radio Odyssey elle-même** : **les jingles chantés**
(voix **et** musique) et **une partie des musiques d'accompagnement des séquences de cohérence cardiaque** ; les voix
des séquences de respiration et des autres jingles (courts, acapella) sont **humaines**. Le site a été développé avec
l'aide de l'IA (code entièrement), et ses textes rédigés avec elle, **sous la direction et la validation de Frédéric**,
qui insiste : « derrière tout cela, c'est moi, un humain qui décide ». Décisions de Frédéric : le signaler **dans les
mentions légales** et l'article, **discrètement** (pas de promotion, pas de mention de chaque jingle à l'antenne) ;
**ne nommer aucun outil** (« secret industriel »). Il a vérifié que la licence payante de l'outil utilisé couvre la
diffusion professionnelle (non écrit dans les textes).

**Ce que le §129 avait de faux sans cela** : les règles 1 (« nous le disons toujours ») et 4 (IA « dans les Découvertes
et pas ailleurs ») ne valaient que pour les **titres d'artistes**. Corrigées en ce sens, avec une section « Ce que nous
produisons nous-mêmes » (FR + EN) qui dit les jingles chantés, une partie de la musique des séquences, les voix
humaines, la responsabilité éditoriale humaine, et le développement du site avec l'IA.

**Modifications** : `mentions-legales.astro` (nouvelle section « Intelligence artificielle », avec renvoi vers l'article) ;
article FR + EN ; `comment-radio-odyssey-fabrique-ses-jingles` (paragraphe + réponse de FAQ « interprétés par de vrais
chanteurs ? » : c'était « produits en studio », devenu « Non, réalisés avec l'aide d'outils d'IA ») ; `elisabeth-belot-
grimaud-radio-odyssey` FR + EN : « Pas d'intelligence artificielle ni de robot » devenu « Ni voix de synthèse ni robot »
(la phrase visait la voix, mais pouvait se lire comme visant toute la séquence).

✅ **Précisions de Frédéric reçues ensuite (2026-11-14)** : **tous** les jingles chantés sont faits avec l'IA, **y compris le Top
Horaire** ; **toutes** les musiques des séquences de cohérence cardiaque le sont aussi. Les textes ont été mis à jour en ce sens
(« tous les jingles chantés », « toutes les musiques des séquences »), et la phrase est ajoutée sur `le-jingle-top-horaire-de-radio-odyssey`
et sur `quel-style-de-musique-pour-la-coherence-cardiaque` (qui disait « composées spécifiquement pour Radio Odyssey, selon un
cahier des charges », ce qui pouvait laisser croire à des compositeurs). **La phrase « site développé avec l'IA » n'est plus que
dans les mentions légales** (décision de Frédéric : pas dans l'article).

⚠️ **Le dépôt GitHub `dactarus/radio-odyssey` est PUBLIC** (vérifié le 2026-11-14 : l'API répond sans authentification, 0 fork,
0 étoile). Conséquences : (1) **le nom de l'outil figurait dans ce journal depuis juillet 2026** ; **purgé de tout l'historique le
2026-11-14** à la demande de Frédéric : réécriture de l'historique (215 commits touchés, tous les identifiants depuis le 11 juillet
ont changé, contenu des fichiers, auteurs, dates et messages inchangés), puis push forcé sur `main`. ⚠️ **GitHub continue de servir les
anciens commits à qui connaît leur identifiant** tant que ses serveurs ne les ont pas supprimés ; une demande d'effacement auprès du
support GitHub (« remove cached views / sensitive data ») est la seule façon de l'obtenir, elle est à la main de Frédéric. Une copie de
sauvegarde de l'ancien historique (qui contient encore le nom) est hors dépôt, dans les Téléchargements de Frédéric : à supprimer
quand il est satisfait ; (2) tout ce qui est commité est public, y compris ce journal : **ne jamais y écrire de coordonnée privée,
de nom d'outil ni d'identifiant de commit qui pointerait vers l'ancien historique** ; (3) `PLAN_ARTICLE_IA.md`,
`BROUILLON_ARTICLE_IA.md` et `INSTRUCTIONS_RELECTURE_JURIDIQUE.md` restent hors dépôt (le brouillon contient des notes internes) ;
(4) aucun nom d'outil ne doit apparaître sur le site, ce qui est vérifié au build ; (5) les mentions légales n'ont pas d'équivalent
anglais (exception légale prévue).

---

## 131. Relecture juridique de l'article sur l'IA par un second modèle, et intégration (2026-11-14)

Frédéric n'a pas de juriste et ne peut pas en payer un : il a fait relire les textes du §129-§130 par un autre modèle (Fable 5.2)
à partir d'instructions préparées (`INSTRUCTIONS_RELECTURE_JURIDIQUE.md`, local). Sa réponse est un **second regard, pas un avis
juridique** ; elle est conservée hors dépôt (fichier « Relecture des textes … » dans les Téléchargements de Frédéric).

**Intégré** : (1) règle 1 : « Nous l'indiquons » (plus de « toujours », plus de « à l'antenne » qui laissait croire à une annonce
parlée) ; (2) règle 3 : devenue un **critère d'acceptation** (« nous n'acceptons pas… ») au lieu d'une garantie sur chaque titre ;
(3) règle 5 : « nous nous appuyons sur la déclaration… nous recoupons ce que nous pouvons… cette déclaration engage celui qui la
fait… aussi longtemps qu'un titre reste à l'antenne » (plus de « que nous ne pouvons pas vérifier », qui contredisait la section
« On peut nous tromper ») ; (4) règle 6 : **un seul régime de retrait**, répété à l'identique dans la règle, la clause, la FAQ et
la section « On peut nous tromper » : élément sérieux → suspension et question à l'artiste ou au label → si l'omission est
confirmée, retrait du titre et de sa page, ou correction de la mention ; (5) **clause « Précision importante » refaite** : « ne
saurait être tenue responsable » et « de bonne foi » supprimés, « Dernière mise à jour : 14 novembre 2026 », « Radio Odyssey choisit
les titres qu'elle diffuse et en assume la responsabilité éditoriale », adresse de signalement écrite en toutes lettres ;
(6) « Ce que nous produisons nous-mêmes » : formule positive (« ne sont pas annoncés un par un »), précision que les **voix chantées
des jingles sont synthétiques** ; (7) **« Et la loi ? » corrigée** : l'obligation sur les contenus « hypertruqués » pèse sur ceux
qui **utilisent** un outil pour les générer (« déployeurs »), pas sur « ceux qui diffusent » (**inexactitude de ma rédaction du §129**) ;
et le marquage par les fournisseurs a un **délai jusqu'au 2 décembre 2026** pour les outils déjà commercialisés avant le 2 août
(règlement (UE) 2026/1744, lu via ActuIA, non lu au Journal officiel) ; (8) pratiques des plateformes datées « à la date de cet
article » ; (9) mentions légales : section réécrite (décisions éditoriales, site et textes relus par la direction, éléments sonores
sous licence, voix chantées synthétiques, titres des artistes, **signalement**, **langue** : la version française fait foi) ;
(10) source officielle : page de la Commission (AI Act Service Desk) à la place de la page tierce ; (11) version anglaise : phrase
« la version française fait foi ».

**Non retenu ou à confirmer** : « n'imitent aucune personne existante » (voix chantées des jingles) : **non écrit**, Fable
demande de ne le garder que si Frédéric en est sûr ; titres du Top Horaire etc. inchangés.

⚠️ **Le point juridique le plus sérieux n'est pas dans les textes** : (a) Frédéric **n'a pas toujours de déclaration écrite sur les
droits** (les mails reçus indiquent l'IA, rarement la titularité et l'autorisation de diffusion) ; Fable propose un **mail type
de confirmation** à envoyer à chaque artiste (droits, autorisation de diffusion gratuite à l'antenne et de présentation sur le
site, part d'IA) ; (b) la **couverture par les licences de diffusion** (Sacem, producteurs) **des titres IA** est incertaine (une
source citée dit que la Sacem refuse la déclaration d'œuvres identifiées comme générées par IA : **non vérifié à la source**) ;
l'autorisation viendrait alors du mail de l'artiste ; (c) **voix humaines** : accord écrit d'Elisabeth Bélot-Grimaud à prévoir ;
(d) Fable a listé des points « à vérifier par un humain » (articles du Code de la propriété intellectuelle, loi de 1881, déclaration
Arcom d'une web radio…) : **aucun n'a été vérifié par moi** ; (e) des consultations juridiques gratuites existent dans les
points-justice (indiqué par Fable, non vérifié). **Les mentions obligatoires d'un site éditeur** (nom, siège, directeur de la
publication) sont une question distincte, déjà traitée autrement dans les mentions légales (adresse non publiée, §…) : **non touchée**.


✅ **Suite (2026-11-14) : confirmation écrite reçue pour Sephra, Deep Rage et Nia Storm.** Frédéric a envoyé le mail de confirmation
au **producteur, le même pour les trois projets** (label Rage Music). Réponse écrite : (1) il **détient tous les droits nécessaires**
sur les trois pistes (composition, paroles, enregistrement et chant) ; (2) il **autorise Radio Odyssey à les diffuser gratuitement** et
à les **présenter sur son site** ; (3) il **confirme que Sephra, Deep Rage et Nia Storm sont des projets virtuels, produits par lui pour
son label**. Conforme aux fiches (§118-§122) : aucune modification du site. Le mail est conservé dans la boîte de Frédéric, rien n'en
est publié (ni nom, ni coordonnée). **aKa Sci Music : mail envoyé, réponse attendue.** À consigner ici quand elle arrive ; jusque-là, la
règle 5 de l'article (§129) repose sur sa déclaration d'origine et d'IA, sans autorisation écrite de diffusion.

---

---

## 132. Fermeture de Radioline, fiche radio.net corrigée, et la règle de source unique des annuaires (2026-11-18)

**Radioline a cessé son activité le lundi 16 novembre 2026** et renvoie ses utilisateurs vers TuneIn (racheté par le groupe
canadien Stingray en décembre 2025). Source : article de Lawebradio.com du 10 novembre 2026, lu le 18 novembre. L'article ne
documente **ni rachat de Radioline, ni migration automatique des fiches** : les favoris des auditeurs ne sont pas transférés et
rien n'est dit du sort des stations référencées. Ne pas attendre qu'Odyssey « arrive » sur TuneIn par ce canal.

**Conséquence sur TuneIn.** Odyssey y figure sous la fiche `s339104`, créée sans intervention de notre part et **rattachée à aucun
compte diffuseur** — donc ni logo, ni description, ni flux sous notre contrôle, au moment précis où l'audience de Radioline y est
poussée. Le portail `broadcasters.tunein.com` n'offre **aucun formulaire de revendication** : il ne propose que « ajouter une
station » (qui créerait un doublon) et « modifier une station » (qui ne liste que les stations déjà rattachées au compte).
**Courriel de revendication envoyé le 18 novembre** à `broadcaster-support@tunein.com` depuis `odysseylaradio@gmail.com`, objet
« Station claim request — Radio Odyssey (s339104) », facture RadioKing proposée comme preuve de propriété. Relancer si rien au
28 novembre ; **ne jamais créer la fiche par « ajouter une station »**.

**radio.net n'est pas Radioline** — confusion à ne pas refaire. radio.net est édité par **radio.de GmbH**, Hambourg, du groupe de
presse Madsack (Hanovre) : une vingtaine de sites nationaux, quinze langues, toujours en activité. Aucun lien capitalistique
documenté avec Radioline. Odyssey y a une fiche : `radio.net/s/odyssey`.

⚠️ **Cette fiche était fausse, et la source, c'est nous.** Elle affichait le nom en capitales (« RADIO ODYSSEY ») et les genres
*Dance, Charts, 80s, Easy Listening, DJ, Meditation*, d'où un classement en « stations similaires » à côté de FG Tech House,
FG David Guetta et Sunshine Live — un public club et électro. **Les annuaires recopient la fiche d'identité RadioKing** (nom,
slogan, description, genres, site, logo) : c'est la **source unique**, et toute correction se fait là, pas chez l'annuaire. Même
constat le même jour sur Relax, dont le nom ressortait en capitales chez myTuner, de la même origine.

**Fait le 18 novembre.** (1) **Description RadioKing réécrite** : l'ancienne contenait une phrase cassée (« 24h/24.puissants, »)
et enfermait la station dans « radio années 80 » alors qu'elle diffuse des années 80 à aujourd'hui avec les nouveautés du moment.
La nouvelle tient dans les **500 signes** du champ, en trois langues séparées par `— EN —` et `— ES —`, et présente la cohérence
cardiaque comme une singularité, sans promesse d'effet de santé. (2) **Genres** : *Dance / Clubbing* **conservé sur décision de
Frédéric** ; les cinq restent *Dance / Clubbing, Pop, Hits, Hits 80s, Gold*. (3) **Ticket radio.net déposé** via
`radio.zendesk.com` (formulaire « I am a radio station operator », motif *update my station*) : nom à corriger, genres à aligner,
*DJ* et *Meditation* à retirer, description à remplacer — et une question sur la marche à suivre pour faire référencer Radio
Odyssey Relax chez eux, maintenant que Radioline a fermé.

✅ **Relax soumise à radio.net le 18 novembre.** Chez eux, ajouter une station ne passe pas par l'assistance mais par un
contrat, le *Linking Agreement* — gratuit, non exclusif, résiliable à tout moment, droit allemand et tribunal de Hambourg, les
droits des sociétés de gestion restant à notre charge. Identifiant demandé : `odyssey-relax`, en écho au `odyssey` d'Odyssey.
**Le contrat n'est conclu qu'à leur acceptation par courriel.** Détail des valeurs déposées dans le point de situation de Relax,
section 6 ter. À noter pour Odyssey : **sa fiche existe chez eux sans qu'aucun contrat ait été signé** — si l'on veut un jour la
maîtriser pleinement, c'est le même formulaire qu'il faudra remplir, en *Update your station*.

✅ **Fait le 20 novembre : le brief de nettoyage a été exécuté en entier (§135), et les liens World Radios ont été posés (§134).** `BRIEF-RADIOLINE-NETTOYAGE.md` peut être archivé. *Pour mémoire, ce qu'il restait à faire :* retirer les **dix occurrences de Radioline**, qui pointent toutes vers un
service fermé. Liste fichier par fichier et arbitrages à rendre dans **`BRIEF-RADIOLINE-NETTOYAGE.md`** (racine du dépôt). La plus
nuisible est `src/layouts/Layout.astro` ligne 82 : l'URL Radioline figure dans la liste `sameAs` des données structurées — on
déclare donc à Google un profil officiel qui mène à un site mort.

---


## 133. Découvertes : la force de la station plutôt que le manque des autres (2026-11-19)

**Décision de Frédéric**, prise sur les Signatures de Radio Odyssey Relax et étendue aux Découvertes : on n'écrit plus « il n'existe aucune biographie ailleurs », « l'une des rares sources », « très peu de sources s'intéressent à lui » — « cette transparence n'est pas un usage éditorial courant ». On écrit ce que la station fait : **« Radio Odyssey fait partie des quelques médias à mettre {artiste} à l'honneur »** (« one of the few media outlets to feature… » en anglais), « et ça, c'est une de nos forces ».

**Ce qui change** (français et anglais) :
- Gabarits `decouverte-[slug].astro` et `en/discovery-[slug].astro` : description Google, sous-titre, encart sous l'en-tête et première question fréquente. Le champ `scarcity` garde son rôle (il choisit la formulation), seule la formulation change ; la version « présence établie » ne dit plus « que personne d'autre ne publie ».
- Pages d'ensemble : le bloc « Une information que vous ne trouverez pas ailleurs » devient « Des artistes que Radio Odyssey met à l'honneur » ; la description Google ne dit plus « parfois absents du reste d'internet ».
- Fiches (`discoveries.js`, `discoveries-en.js`) : phrases de rareté retirées des faits et biographies (Tom York, Tree Gees, Tony Jay, Charlie-Lou, DJ Next Level, Roxy Ana, Sephra, Deep Rage, Nia Storm, Valérian, Paul Stone…) ; les six `scarcityNote` anglaises réécrites.
- **Conservé volontairement** : les attributions de source et les vérifications (« ces éléments proviennent de son dossier de presse », « seule la date de sortie a pu être recoupée », « nous n'avons pas pu recouper ce chiffre ») — c'est l'usage éditorial normal et ce qui protège l'exactitude des fiches. Et la phrase de Rémi Dorage, qui dit une force de la station (« une donnée que personne d'autre ne publie : ses vraies statistiques de diffusion »).

**Règle pour toute nouvelle Découverte** : vérifier toujours ce qui existe ailleurs avant de remplir `scarcity` (§6ter), mais ne jamais l'écrire sous la forme d'un manque.


## 134. World Radios : liens posés malgré la langue refusée, Radioline retirée des profils (2026-11-20)

**La correction de langue a été refusée.** Radio Odyssey est « Verified owner » sur worldradios.app depuis le 20 novembre (Radio Odyssey Relax aussi, sous le même compte). La fiche d'Odyssey s'affiche comme « English-language » ; la demande de correction en français a été **refusée le 20 novembre avec la mention « Already explained »** — une règle interne du site sur ce champ, probablement la langue de la fiche et non celle de l'antenne. **Frédéric a décidé de ne pas insister. Ne plus redemander cette correction.**

**Les liens sont posés quand même** (brief de Claude conversation du 20 novembre) : être propriétaire vérifié vaut davantage qu'une étiquette de langue inexacte, qui ne dit rien de faux à un visiteur et n'enlève rien au profil déclaré à Google.

**Fait** :
- `src/layouts/Layout.astro`, liste `SAME_AS` : **retrait** de `radioline.co` (service fermé le 16 novembre, §132) ; **ajout** de `https://worldradios.app/fr/station/15858/radio-odyssey` — la version française de la fiche existe (page servie en français, adresse canonique propre), elle est préférée à l'anglaise. Relax n'y est **pas** ajoutée : `SAME_AS` déclare les profils d'une seule entité.
- `src/components/Footer.astro` : World Radios ajouté à la colonne « Écouter sur », après TuneIn (fiche française sur les pages françaises, anglaise sur les pages anglaises) ; dans `PLATEFORMES` (suivi des clics), `radioline.co` remplacé par `worldradios.app`, pour rester aligné sur `SAME_AS`.

**Reste** : les autres occurrences de Radioline (pastille de l'accueil, mentions des pages anglaises) relèvent de `BRIEF-RADIOLINE-NETTOYAGE.md` — Frédéric a tranché : la pastille est gardée et basculée sur radio.net. **Côté Relax**, le lien World Radios (fiche `https://worldradios.app/en/station/19872/radio-odyssey-relax`, déjà en ligne) attend le lancement du 28 novembre, comme tous les liens d'annuaire de ce dépôt.


## 135. Radioline effacée du site : radio.net prend sa place (2026-11-20)

**Exécution complète de `BRIEF-RADIOLINE-NETTOYAGE.md`** (§132), sur ordre de Frédéric, après le §134.

- **Profils déclarés (`SAME_AS`)** : `https://www.radio.net/s/odyssey` ajouté — un profil vivant à la place du profil mort. Avec World Radios (§134), la liste compte **douze** profils (le brief en annonçait onze : il datait d'avant World Radios). `PLATEFORMES` (`Footer.astro`) suit : `'radio.net': 'radionet'`.
- **Pastille de l'accueil** (`index.astro`) : gardée, comme arbitré le 18 novembre — libellé **radio.net**, lien vers la fiche ; l'icône à trois traits est inchangée. Toujours cinq pastilles.
- **Pages anglaises** : `en/index.astro` (FAQ et liste d'écoute), `en/radio-odyssey-faq.astro` — libellé et lien passés à radio.net ; `feel-good-music-radio`, `keep-listening-radio-odyssey`, `positive-european-music-station`, `listen-on-tunein` — le libellé « Radio.net » était déjà juste, **seule l'URL** a été corrigée.
- **Vérifications** : `grep -ri radioline src/` ne renvoie plus rien ; les données structurées de l'accueil portent bien radio.net et World Radios dans `sameAs` ; la fiche radio.net s'ouvre (vérifiée dans un vrai navigateur — radio.net refuse les requêtes automatiques, d'où un 403 en ligne de commande, sans conséquence pour les visiteurs).
- **Brief archivé** : `archives/briefs/BRIEF-RADIOLINE-NETTOYAGE.md` (déplacé depuis la racine du dépôt le 21 novembre, à la demande de Claude conversation).
- **Non touché, comme demandé** : la colonne « Écouter sur » n'a pas reçu radio.net (elle a reçu World Radios au §134, sur brief distinct) ; aucune fiche radio.net pour Relax ; myTuner inchangé. La fiche radio.net affiche encore les anciens genres (DJ, Meditation…) : c'est le ticket du 18 novembre, côté radio.net.


## 136. Radioguide.fm : balise de vérification de propriété (2026-11-21)

À la demande de Frédéric, comme pour Radio Odyssey Relax la veille : balise `<meta name="radioguide-verification" content="rg-bba245bd8452f62c">` dans le `<head>` de l'accueil (`src/pages/index.astro`), pour obtenir le badge « Propriétaire vérifié » sur Radioguide.fm. Option choisie parmi les trois proposées par Radioguide (badge, lien texte, balise) parce qu'elle est invisible et provisoire. **À retirer dès que Radioguide confirme la vérification.**


## 137. Dix-neuvième Découverte : LIGNE SÛRE, « Pas unanimes » — projet IA, en français et en anglais ; la photo ronde arrive sur les fiches (2026-11-21)

**Proposée par le label Auriax Records**, voulue par Frédéric : « ça montre bien ce que l'on peut faire avec un outil IA tout en gardant une direction artistique humaine ». Fiches `/decouverte-ligne-sure.html` et `/en/discovery-ligne-sure.html`.

**Ce que dit le label, par écrit** : autorisation gratuite et non exclusive de diffuser le titre à l'antenne et sur le flux, et de le présenter sur le site (page Découvertes, page artiste, lien vers les plateformes) ; la production fait appel à des outils d'IA sous sa direction artistique ; **la voix est synthétique** ; les paroles sont écrites par une personne du label (« OD »). LIGNE SÛRE : projet francophone, influences afrobeats, urbaines et électroniques.

**Vérifié sur Spotify (21 novembre)** : « Pas unanimes », **2 min 11** (le label écrivait 2 min 10), onzième et dernier titre de l'album du même nom, **onze titres, paru le 21 août 2026** ; environ 2 200 auditeurs mensuels. Graphie : **LIGNE SÛRE** (pochette, premier courriel du label) ; Spotify écrit « LIGNE SURE ».

**Arbitrages de Frédéric** : à l'antenne **à partir du 23 novembre 2026** ; **mention « (IA) »** après le nom de l'artiste dans l'affichage du titre en cours, comme pour aKa Sci Music (§128) — la fiche le dit. Origine affichée « projet IA (Auriax Records) », `sansOrigine` (précédent §122). **Laissés de côté** : l'adresse du label et le lien de téléchargement.

**Nouveau sur les fiches Découvertes : `photo` et `photoAlt`** (facultatifs, `discoveries.js` ; `photoAlt` traduit dans `discoveries-en.js`). Quand ils sont renseignés, la première carte de la fiche affiche une image **ronde** à gauche du texte, **comme les fiches Signatures de Radio Odyssey Relax** (demande de Frédéric) : la **photo de l'artiste**, ou la **pochette** quand le projet est une création d'IA. L'image entre aussi dans les données `MusicGroup` (`image`). Les autres fiches sont inchangées tant qu'elles n'ont pas de photo. Fichiers : `public/assets/images/decouvertes/` (WebP 480 px). ⚠️ Styles **en ligne** sur les éléments, volontairement : une feuille `<style is:global>` placée dans `decouverte-[slug].astro` n'était pas émise sur les pages françaises (regroupement des feuilles par Astro), alors qu'elle l'était sur les anglaises.

**Première fiche existante dotée d'une image : Tom York** (même jour). Frédéric n'a aucune photo officielle de lui : c'est la **pochette du single « Close To Me »**, qui porte son nom — utile face à ses homonymes (Thom Yorke de Radiohead notamment, déjà signalé dans la fiche). Rappel de Frédéric : **la seule vraie biographie de Tom York est celle du site** ; ne jamais compléter sa fiche avec des informations trouvées en ligne sur un homonyme.

**Tree Gees** (même jour) : photo de concert envoyée par Frédéric — le groupe sur scène, devant son logo projeté. Aucun musicien n'est nommé dans le texte de remplacement (on ne sait pas lequel est au premier plan).

**Charlie-Lou** (même jour) : portrait envoyé par Frédéric, recadré en carré sur le visage pour le cercle. Pas de fiche anglaise pour Charlie-Lou : l'image n'apparaît qu'en français.

**Azizzi Romeo** (même jour) : portrait envoyé par Frédéric, recadré sur le visage ; fiches française et anglaise.

**Åírös** (même jour) : portrait envoyé par Frédéric, recadré sur le visage ; fiches française et anglaise.


## 138. Les horaires de la playlist Découvertes : tous les jours à 5 h 30, 10 h 30, 15 h 30 et 20 h 30 (2026-11-21)

**Décidé par Frédéric** : la playlist Découvertes passe **tous les jours à 5 h 30, 10 h 30, 15 h 30 et 20 h 30** ; les artistes et leurs titres y sont **en rotation**.

**Fait** : source unique `HEURES_DECOUVERTES` dans `src/data/discoveries.js` (avec `HEURES_DECOUVERTES_TEXTE` et `HEURES_DECOUVERTES_TEXTE_EN` — « 5:30 am, 10:30 am, 3:30 pm and 8:30 pm », toujours suivi de « (Paris time) »). Sur `/decouvertes-radio-odyssey.html` et `/en/discoveries.html` : une carte « La playlist Découvertes, tous les jours » / « The Discoveries playlist, every day », et une question de FAQ. **Ne jamais retaper ces heures ailleurs : lire la constante.** (À ne pas confondre avec la playlist signature de Radio Odyssey Relax, à 10 h 30, 15 h 30 et 20 h 30 — autre station, autre grille.)


## 139. Découvertes : la place de l'IA expliquée sur la page d'ensemble (2026-11-21)

**Demandé par Frédéric** : dire sur `/decouvertes-radio-odyssey.html` que la radio diffuse aussi des projets conçus avec l'IA, **qu'elle privilégie les artistes réels**, et que si elle en retient un, **c'est qu'il y a une démarche artistique derrière et non un produit lambda** — avec le lien vers la page « Musique et intelligence artificielle ».

**Fait (français et anglais)** : une carte « Et l'intelligence artificielle ? » / « What about artificial intelligence? » sur les deux pages d'ensemble, une question de FAQ, et le lien vers `/musique-et-intelligence-artificielle-radio-odyssey.html` / `/en/ai-music-on-radio-odyssey.html`. La carte liste les Découvertes concernées (aujourd'hui Sephra, Deep Rage, Nia Storm, aKa Sci Music, LIGNE SÛRE) : liste **déduite des fiches** — celles dont l'origine ou les faits mentionnent l'intelligence artificielle ou « (IA) » —, jamais tenue à la main. Une nouvelle Découverte IA y apparaît d'elle-même si sa fiche le dit, ce qu'elle doit toujours faire.


## 140. DJ Next Level est un projet IA : la fiche le dit (2026-11-21)

**Information de Frédéric** : DJ Next Level (« Mi Amore », à l'antenne depuis le 13 novembre) est un projet conçu avec l'intelligence artificielle, et il est déjà signalé comme tel dans RadioKing (mention « (IA) » dans l'affichage du titre en cours).

**Fait (français et anglais), sur le modèle de Deep Rage (§122)** : origine « projet IA », `sansOrigine` ; premier fait et portrait ouvrent sur la nature IA et la mention « (IA) » ; « Aryan, DJ et producteur basé à Los Angeles » devient **le récit du projet selon son dossier de presse**, rapporté comme tel ; le lien en bas de fiche mène à la page « Musique et intelligence artificielle ». La fiche apparaît d'elle-même dans la liste des projets IA de la page des Découvertes (§139). La confirmation vient de Radio Odyssey (Frédéric), pas de l'artiste : la fiche dit « comme Radio Odyssey le précise ».


## 141. Vingtième Découverte : Stefano Cece, « Christmas Is Coming » (Noël), en français et en anglais ; mention de diffusion de Noël sur trois fiches (2026-11-22) — PUBLIÉE

**Demandé par Frédéric**, à partir du mail de l'artiste, du communiqué de presse (PDF) et d'une photo envoyée par Frédéric. Fiches `/decouverte-stefano-cece.html` et `/en/discovery-stefano-cece.html` (`hreflang`, hubs, accueils et plan du site automatiques ; sitemap : **315 URL, 334 pages ; pages anglaises : 67**). Genre « Pop soul de Noël », origine Italie, rareté « quasi-absente en français » (présence italienne : Rockol, profils de producteur). Même lien interne que Calum Wood et Paul Stone. Photo ronde (Stefano et Maria Grazia devant des illuminations de Noël), recadrée en carré sur les deux visages, WebP 480 px ; crédit du communiqué (Simoneta Spinelli) noté en commentaire seulement, comme les autres fiches. L'accueil montre désormais Stefano Cece, LIGNE SÛRE et aKa Sci Music.

**Vérifié (Spotify, 22 novembre)** : « Christmas is coming » (Spotify écrit en minuscules ; la fiche garde la graphie de l'artiste), single, interprètes **Stefano Cece et Maria Grazia Cece**, **3 min 01**, sorti le **5 décembre 2025** (© The23Records) ; profil de Stefano Cece **~49 400 auditeurs mensuels**, portés surtout par « Tell Me Why » (2023, avec Groove Crackers, ~7,8 millions d'écoutes) — la fiche le dit. **Attribué** : Foggia, Berklee Online (le mail ; la bio Spotify parle de diplômes au Berklee College of Music — la fiche s'en tient à « formé à Berklee Online », formulation de l'artiste), diplôme de lettres, « Fuori dal Cassetto » (2018), « The Smart Songwriter » (2019), Medimex, première partie de Chiara Galiazzo, The23Music Studio, la prise unique de Maria Grazia. **Récit** : le mail dit « deux personnes qui ont passé Noël ensemble », le communiqué « la même rupture racontée des deux côtés » : la fiche combine les deux.

**Volontairement absent** : adresse e-mail, liens du dossier de presse, le détail du projet de Maria Grazia (cours de chant autour de la grossesse et du post-partum), ses études de biologie.

**Mention de diffusion de Noël — source unique `DIFFUSION_NOEL`** (`discoveries.js`, textes français et anglais) : « À partir du 28 novembre 2026, ce titre est diffusé dans la playlist Noël de Radio Odyssey, en tant que Découverte : un titre Découverte par heure, en début d'heure, juste après la séquence de cohérence cardiaque. » Affichée en encart « À l'antenne pour Noël » / « On air for Christmas » sur les fiches portant `noel: true` : **Stefano Cece, Calum Wood, Paul Stone**. Sur Calum Wood et Paul Stone, « pendant le mois de décembre 2026 » (portrait et `why`, FR + EN) était devenu faux : retiré, la date ne vit plus que dans l'encart ; `since` passe à « novembre 2026 ». `lastmod` des quatre URL à 2026-11-22.

⚠️ **À retirer le 4 janvier 2027** (rappel en tête de `CLAUDE.md`) : `DIFFUSION_NOEL`, `noelEnCours`, les `noel: true` et l'encart des deux gabarits ; demander à Frédéric si les trois artistes restent `active`. Filet de sécurité : `noelEnCours` masque l'encart à tout build postérieur au 4 janvier 2027 — mais le site ne se reconstruit qu'à une publication.


## 142. Vingt et unième Découverte : TYRIICK, « Beautiful Love » (avec TIZEN), en français et en anglais (2026-11-22) — PUBLIÉE

**Demandé par Frédéric**, à partir de trois mails de l'artiste, d'une photo de presse et de la pochette du single. Fiches `/decouverte-tyriick.html` et `/en/discovery-tyriick.html` (sitemap : **317 URL, 336 pages ; pages anglaises : 68**). Genre « R&B / soul romantique », origine Guadeloupe, rareté « quasi-absente » (aucune presse trouvée). Lien : `/radio-pop-rnb-en-ligne.html`, côté anglais `/en/feel-good-music-radio.html`. **À l'antenne à partir du 23 novembre 2026** (Frédéric). Pas une fiche de Noël. L'accueil montre désormais TYRIICK, Stefano Cece et LIGNE SÛRE.

**Vérifié** : Spotify (22 novembre) — « Beautiful Love », interprètes TYRIICK et TIZEN, sorti le **14 février 2025**, **2 min 55** (l'artiste écrit 2 min 56 pour le fichier : la fiche le dit) ; « Lwen », TYRIICK et **Sad Jo** (graphie Spotify ; l'artiste écrit « SADJO »), sorti le **23 octobre 2026** ; profil **123 auditeurs mensuels**. YouTube — le clip officiel existe, sur la chaîne de Tizen. **Attribué** : né en Martinique, Saint-Martin, Le Lamentin, auteur-compositeur, producteur et ingénieur du son, déclaration SACEM, « Love Hurts » annoncé pour le 27 novembre 2026, un autre titre avec Sad Jo sans date.

**Image** : la **pochette** du single dans le cercle, pas la photo de presse — l'artiste demande que la signature du photographe reste visible, ce que le recadrage rond sur le visage ne permet pas. Si Frédéric veut la photo, il faudra l'afficher en entier (le gabarit ne sait pas le faire aujourd'hui).

**Mise à jour du même jour — photo de l'artiste** : à la demande de Frédéric, la vignette ronde est désormais la **photo de presse** `TYRIICK_PRESS_PHOTO_01_BORD_DE_MER` (TYRIICK debout au bord de la mer), **recadrée sur le visage** (`tyriick.webp`, 480 px) ; la pochette est retirée du dépôt. ⚠️ La signature du photographe (« SKORT », en bas de la photo d'origine) **sort du cadre**, alors que l'artiste avait demandé qu'elle reste visible : Frédéric a choisi de publier ; lui signaler le recadrage. **Crédit ajouté** (même jour, demande de Frédéric) : la biographie se termine par « La photo de TYRIICK qui illustre cette page a été prise par SKORT. » (et sa traduction anglaise).

⚠️ **IA et détection automatique** : l'artiste affirme qu'aucune IA n'a été utilisée (voix et musique). La page des Découvertes classe parmi les projets IA toute fiche dont l'origine ou les `facts` contiennent « intelligence artificielle » ou « (IA) » (§139) : écrire « aucune intelligence artificielle » dans un fait l'y aurait fait figurer à tort. Le fait dit donc « ni les voix ni la musique n'ont été créées avec un outil d'IA » (non détecté) ; la phrase complète est dans le portrait, que la détection ne lit pas. **Règle : pour dire qu'un titre n'utilise pas d'IA, ne jamais écrire « intelligence artificielle » ni « (IA) » dans les `facts`.**

⚠️ **Droits à compléter** : l'artiste donne un « accord de principe » pour la diffusion promotionnelle gratuite et non exclusive et pour la présentation sur le site, mais écrit lui-même que la confirmation détaillée des droits (composition, texte, enregistrement, voix) et la déclaration sur la part éventuelle d'IA « restent à compléter avant programmation ». Frédéric a choisi de publier ; complément à obtenir de l'artiste.

**Volontairement absent** : adresse e-mail, lien de téléchargement, code ISRC, compte Instagram, le nom civil figurant dans la biographie Spotify (l'artiste ne le donne pas dans ses mails).


## 143. Vingt-deuxième Découverte : DJ Keanu, « Say Less, Pull Closer », en français et en anglais (2026-11-22) — PUBLIÉE

**Demandé par Frédéric**, à partir des échanges de mails avec l'artiste, de sa biographie et d'une photo (portrait noir et blanc, recadré sur le visage, `dj-keanu.webp`). Fiches `/decouverte-dj-keanu.html` et `/en/discovery-dj-keanu.html` (sitemap : **319 URL, 338 pages ; pages anglaises : 69**). Genre « House / dance », origine **Pays-Bas** (déduite : biographie rédigée en néerlandais, lieux surtout néerlandais ; l'artiste ne l'écrit pas), rareté « quasi-absente en français ». Lien : `/radio-dance-electro-en-ligne.html`, côté anglais `/en/feel-good-music-radio.html`. **À l'antenne à partir du 24 novembre 2026** (Frédéric). L'accueil montre désormais DJ Keanu, TYRIICK et Stefano Cece.

**Source de la biographie** : la version envoyée par mail était une traduction automatique du néerlandais, fautive par endroits ; la fiche s'appuie sur **l'original néerlandais de la biographie Spotify**. Lieux cités (Pacha, Es Paradis, ADE, AIR Amsterdam, Heineken Music Hall…) et collaborations du concept « The Sound of Ibiza » (Roog, José, La Fuente, Glenn Helder, Mark van Dale) : **attribués**, non recoupés.

**Vérifié** : Spotify (22 novembre) — « Say Less, Pull Closer (Radio Edit) », **3 min 23**, sorti le **6 novembre 2026**, © **Orovaya Records** ; profil **1 211 auditeurs mensuels**. SoundCloud — débuts au début des années 1990 et passé de DJ au Bob's Saloon mentionnés.

**Droits et IA (par écrit)** : à la demande de la radio (droits, autorisation de diffusion gratuite et de présentation sur le site, part d'IA), l'artiste a répondu « je possède tous les droits », « oui », puis « correct » pour l'IA ; Frédéric lui a demandé de préciser et il a confirmé : **« Oui, pas d'IA »**. Frédéric avait aussi passé le titre dans un outil de vérification. Le fait sur l'IA est formulé sans « intelligence artificielle » ni « (IA) » (règle du §142, détection du §139) ; la phrase complète est dans le portrait.

**Volontairement absent** : le nom civil (visible sur SoundCloud, absent de ses mails), les liens de téléchargement.


## 144. Radioguide.fm : les deux stations vérifiées, balises retirées (2026-11-23)

Radioguide.fm confirme (courriel du 23 novembre) : **Radio Odyssey et Radio Odyssey Relax affichent le badge « Propriétaire vérifié »**, sur le même compte (fiche d'Odyssey : `https://www.radioguide.fm/internet-radio-france/radio-odyssey`). Les balises de vérification (§136 ici, et son équivalent sur Relax) sont **retirées** des deux accueils, comme Radioguide l'autorise (commit « Accueil : balise Radioguide.fm retirée », dont le message cite par erreur le §141 — c'est bien ce §144). Radioguide pourra rejoindre la colonne « Écouter sur » et les profils `SAME_AS` si Frédéric le souhaite — pas fait sans son accord.

## 145. Radioguide.fm ajouté aux plateformes d'écoute (2026-11-23)

À la demande de Frédéric, après la vérification du §144 : la fiche `https://www.radioguide.fm/internet-radio-france/radio-odyssey` (titre « Radio Odyssey | Radioguide.fm », contrôlée le 23 novembre) rejoint :

- la colonne « Écouter sur » du pied de page (`Footer.astro`), après World Radios, sur les pages françaises et anglaises (la fiche n'existe qu'en une version) ;
- le tableau `SAME_AS` de `Layout.astro` (Organization et RadioStation) ;
- `PLATEFORMES` (`'radioguide.fm': 'radioguide'`), pour l'événement Umami de sortie vers une plateforme, aligné sur `SAME_AS`.

Côté Radio Odyssey Relax : rien avant le lancement du 28 novembre (les annuaires de Relax arrivent ensemble ce jour-là).

## 146. Chantier référencement IA du groupe : llms.txt d'Odyssey complété (2026-11-23)

Lancé par Frédéric le 23 novembre pour Radio Odyssey Relax (journal de Relax, D67 ; feuille de route en six étapes dans le `CLAUDE.md` de Relax). Côté Odyssey :

- `public/llms.txt` : nouvelle section **« Radio Odyssey Relax, la station sœur »** (rythmes et bornes horaires, différence 5/5 contre 4/6 et 4/8, cinq liens, renvoi vers `https://relax.radio-odyssey.com/llms.txt`) à la place d'une simple phrase. But : que les IA ne confondent ni les deux stations, ni Radio Odyssey Relax avec d'autres « Radio Relax ».
- Ajout de la page **« Musique et intelligence artificielle »** (contenu de première main, absent du fichier) et des horaires de la playlist Découvertes (5 h 30, 10 h 30, 15 h 30, 20 h 30). ⚠️ Ce fichier est écrit à la main : si `HEURES_DECOUVERTES` (`discoveries.js`) change, le reporter ici.
- Côté Relax, le même jour : `llms.txt` généré au build, robots des IA nommés (même liste qu'ici), IndexNow avec sa propre clé (110 adresses envoyées).

## 147. Fiche Wikidata de Radio Odyssey : Q142266673 (2026-11-23)

Étape 4 du chantier référencement IA (journal de Relax, D67 ; fiches préparées dans `WIKIDATA.md` du dépôt de Relax). Aucune fiche n'existait pour Radio Odyssey, Radio Odyssey Relax ni l'association.

- **Fiche créée par Frédéric** sur son compte `RadioOdyssey` : https://www.wikidata.org/wiki/Q142266673. Libellés FR/EN, description neutre (« web radio musicale associative française » / « French non-profit online music radio station »), alias « La Positive Radio ».
- **Dix déclarations** (une seule modification) : nature = webradio (Q184973), pays = France, langue = français, site officiel, date de création = 19 janvier 2025, Facebook, Instagram, X, YouTube, radio.net (`odyssey`, P14679). Références : site officiel et TuneIn, consultés le 23 novembre. TuneIn n'a pas de propriété dédiée aux stations.
- Page utilisateur : « Compte personnel. Je suis lié à Radio Odyssey (association éditrice). » (conflit d'intérêts déclaré ; le nom de compte ressemble à celui d'une organisation, d'où la mention « compte personnel »).
- **Site** : l'adresse de la fiche ouvre le tableau `SAME_AS` (Organization et RadioStation). Ce n'est pas une plateforme d'écoute : rien dans `PLATEFORMES` ni dans « Écouter sur ».
- ⚠️ Ton neutre à garder sur la fiche : aucune formule publicitaire, sinon risque de suppression.
- Reste : fiche de Radio Odyssey Relax le 28 novembre, puis relier les deux fiches (organisation fille / organisation mère).
- **Complément du même soir** : la fiche de Radio Odyssey Relax est créée sans attendre le lancement (Frédéric) : **Q142266799**, date de création « novembre 2026 », organisation mère = Q142266673. Sur la fiche d'Odyssey : **organisation fille (P355) = Q142266799**, source : la page du groupe.

## 148. Pages anglaises : lien « Online Radio Box » qui menait à Get Me Radio (2026-11-23)

Trouvé en cherchant la fiche Get Me Radio de Relax. Sur quatre pages anglaises (`feel-good-music-radio`, `keep-listening-radio-odyssey`, `positive-european-music-station`, `listen-on-tunein`), le lien intitulé « Online Radio Box » pointait vers `getmeradio.com/stations/radioodyssey-10965/` — depuis le regroupement sous `/en/` (§81) au moins. Corrigé à la demande de Frédéric : **Online Radio Box** → `https://onlineradiobox.com/fr/odyssey/` (fiche réelle, « Radio ODYSSEY en Direct – Paris, France »), et **Get Me Radio** ajouté à part vers la fiche 10965. Streema et myTuner vérifiés (200). Non ajoutés au pied de page ni à `SAME_AS` : pas demandé.

Pour mémoire, Get Me Radio côté Relax : la bonne fiche est la **12645** ; la 12644 (doublon supprimé) reste visible dans leur recherche et derrière le lien court `getme.radio/radioodysseyrelax` — relance envoyée par Frédéric.

## 149. Online Radio Box et Get Me Radio dans « Écouter sur » et `SAME_AS` (2026-11-23)

À la demande de Frédéric, suite du §148 : `https://onlineradiobox.com/fr/odyssey/` et `https://www.getmeradio.com/stations/radioodyssey-10965/` rejoignent la colonne « Écouter sur » du pied de page (après Radioguide, pages FR et EN), le tableau `SAME_AS` de `Layout.astro`, et `PLATEFORMES` (`onlineradiobox`, `getmeradio`) pour l'événement Umami de sortie. Côté Relax : Get Me Radio (fiche **12645**) arrivera avec les autres annuaires le 28 novembre.

## 164. Skip FM dans « Écouter sur » et `SAME_AS` (2026-11-28)

À la demande de Frédéric, suite à un courriel de Skip FM (annuaire de radios en direct) qui proposait d'ajouter un lien vers la fiche de Radio
Odyssey. Fiche contrôlée le 28 novembre : réponse 200, elle lit **le flux RadioKing de la station** (même adresse que notre lecteur) et renvoie
vers `radio-odyssey.com` ; la page « About » indique pas de compte, pas de publicité ajoutée, pas de cookies, aucun enregistrement du son,
retrait possible sur demande. Ajouts, comme au §149 : colonne « Écouter sur » du pied de page (après Get Me Radio ; **version française de la
fiche sur les pages françaises, anglaise sur les pages anglaises**, comme World Radios), `PLATEFORMES` (`'skipfm.com': 'skipfm'`) et `SAME_AS`
(fiche française). Les quatre pages anglaises qui listent des plateformes dans leur texte n'ont pas été touchées, ni l'appli.
⚠️ **La fiche Skip FM contient des descriptions à faire vérifier** (ville « Paris », genres « house, pop », « avec animateurs », « chansons en
anglais »), générées de leur côté ; correction possible par courriel depuis l'adresse de la station.

## 168. « Les bienfaits de la cohérence cardiaque » : pourquoi Google ne l'indexe pas, et dates du sitemap corrigées (2026-12-02)

À la demande de Frédéric, examen de la page (Search Console : « explorée, actuellement non indexée »). **Aucun défaut technique** : test en direct
« la page peut être indexée », canonique correcte, données structurées (Article, FAQ, Person), 783 mots dont seulement 20 % de suites de six mots
communes avec les huit autres pages sur la cohérence cardiaque, 15 pages du site y renvoient dans leur texte. **Constat** : Google ne l'a explorée
qu'**une fois, le 9 août 2026**, et n'est pas revenu ; le bloc auteur / relectrice, la date de vérification et les sources externes (§72) n'ont été
ajoutés que le **16 août**, donc **jamais vus**, alors que c'est ce que Google attend d'une page de santé. Le sitemap, tenu à la main, indiquait
**27 juillet** pour cette page, donc aucun signal de re-exploration. Hypothèse, non prouvée : Google ne motive jamais ce choix, et le sujet est très
disputé.

**Fait** : `lastmod` des **15 pages françaises qui portent le bloc auteur / relecteur** remis à la date de la dernière modification réelle de leur
fichier source (16 août pour dix d'entre elles, 4 novembre pour quatre, 25 novembre pour `radio-coherence-cardiaque`, dates des renvois vers Radio
Odyssey Relax). ⚠️ **La dérive est générale** : au 2 décembre, **98 pages sur 330** ont un fichier source modifié après leur `lastmod`
(beaucoup de modifications mineures) ; les **83 autres n'ont volontairement pas été touchées** : une date qui ne correspond à aucun changement réel
ferait perdre sa confiance à Google. Si on veut y remédier, un script qui lit la date git ne vaut que pour les changements de contenu.
Demande d'indexation de la page faite dans la foulée.

---

## 175. Radio Global Tune dans « Écouter sur » et `SAME_AS` (2026-12-10)

À la demande de Frédéric : l'opérateur de l'application **Radio Global Tune** (iPhone) a intégré les deux stations du groupe et a envoyé les adresses de leurs
fiches. **Seule la fiche de Radio Odyssey** est ajoutée côté Odyssey (`https://radioglobaltune.com/radio/2743142b-876d-4f93-b9a9-a96dc50575d2`) : pied de page (après
Skip FM, pages françaises et anglaises, même adresse), `PLATEFORMES` (`'radioglobaltune.com': 'radioglobaltune'`) et `SAME_AS`. Fiche contrôlée le 10 décembre :
réponse 200, `index, follow`, **elle lit notre flux RadioKing** (même identifiants que le lecteur du site), renvoie vers `radio-odyssey.com`, description « pop, easy
listening, dance… Paris, France ». **La fiche de Radio Odyssey Relax** (`…/radio/de35dd35-fc19-47ea-9a5d-cdc53484e024`, renvoie vers `relax.radio-odyssey.com`) **n'est
volontairement pas reprise** : règle « jamais d'URL de Relax dans `SAME_AS` » et aucun lien d'écoute de Relax sur le pied de page d'Odyssey ; elle relève du dépôt de Relax,
si Frédéric le décide. Le bouton optionnel « Écouter sur Radio Global Tune » proposé par l'opérateur n'a pas été posé : un lien texte suffit, comme pour les autres.

---

---

## 150. LIGNE SÛRE : présentation reformulée à la demande du label (2026-11-24)

Le manager d'Auriax Records a demandé que LIGNE SÛRE soit présenté comme « un projet musical francophone aux influences afrobeats, produit sous la direction artistique d'OD, avec l'appui d'outils d'intelligence artificielle », plutôt que comme un « projet d'intelligence artificielle ». Frédéric a validé. Fiche réécrite en français et en anglais (`origin`, premier fait, début du portrait, `why`) ; la ligne sous le nom devient « Auriax Records, direction artistique d'OD, avec outils d'IA ».

**Gardé tel quel**, puisque le label tient lui-même à rester transparent : la voix synthétique et les paroles écrites par une personne du label (confirmés par écrit), et la mention « (IA) » à l'antenne. Le premier fait contient toujours « intelligence artificielle » : LIGNE SÛRE reste dans la liste des projets conçus avec l'IA de la page des Découvertes (§139).

## 151. Tom York et Tree Gees parmi les Découvertes qui ont marqué l'antenne (2026-11-24)

À la demande de Frédéric, Tom York et Tree Gees, Découvertes installées depuis plus d'un an et toujours diffusées, passent dans la section « Des Découvertes qui ont marqué l'antenne » de la page des Découvertes (FR et EN). Tom York fait en ce moment l'objet de recherches nombreuses sur son nom, selon la Search Console.

**Mécanisme** : nouveau champ `marquante: true` dans `discoveries.js`, distinct de `active`. Une fiche `marquante` reste `active` : sa fiche dit toujours qu'elle est diffusée et elle reste dans le bandeau de l'accueil. Seules les deux pages des Découvertes la classent avec les anciennes (`active && !marquante` d'un côté, `!active || marquante` de l'autre). Sur la page anglaise, cette section garde l'ordre du fichier français : Tom York en tête.

## 152. Tom York : titre et description Google sur mesure (2026-11-24)

**Constat (Search Console, 28 jours au 22 novembre)** : la fiche Tom York, absente des résultats avant le 13 novembre, y apparaît depuis 30 à 65 fois par jour — 457 impressions (FR 249, EN 208), **1 seul clic**, position moyenne 10,5 (6,4 le premier jour). Requête « tom york » (395), plus des fautes de frappe (« tom.york », « tomyork », « ton york ») et « thomas york » ; 53 pays, la France en tête (193). Hypothèse, non prouvée : la plupart cherchent Thom Yorke (Radiohead) — hausse soudaine, dispersion internationale, fautes de frappe, et presque aucun clic.

**Décision** : champs facultatifs `titreSeo` / `descriptionSeo` dans `discoveries.js` et `titleSeo` / `descriptionSeo` dans `discoveries-en.js`, qui remplacent le titre et la description générés. Ils ne sont posés que sur Tom York : « Tom York, chanteur pop rock anglais (Close To Me) — Radio Odyssey », et une description qui cite ses trois titres et précise « À ne pas confondre avec Thom Yorke, de Radiohead » (même chose en anglais). ⚠️ Dans le gabarit, la valeur par défaut est entre parenthèses (`descriptionSeo ?? (isScarce ? … : …)`) : sans elles, `??` s'applique avant le `? :` et la description sur mesure est ignorée.

**À vérifier vers le 15 décembre 2026** : le nombre de clics sur « tom york » a-t-il bougé ?

## 153. Vingt-troisième Découverte — Piotr Mital, « Build a Bridge » (2026-11-24)

Producteur indépendant polonais, pop cinématographique entre électronique et orchestre. Le sujet de la chanson est la relation entre les humains et l'IA (« Ne construisons pas une cage, construisons un pont »), et elle a elle-même été faite avec l'IA : c'est l'angle de la fiche. À l'antenne à partir du 24 novembre 2026 (Frédéric). Fiche FR + EN, pochette recadrée au centre (`piotr-mital-build-a-bridge.webp`) : les deux visages et le pont restent dans le rond.

**Sources** : deux mails de l'artiste, dont une confirmation écrite qu'il détient les droits, autorise la diffusion et a utilisé l'IA pour la production musicale et vocale (voix synthétiques), ses paroles, sa composition et sa direction étant de lui. **Vérifié** sur sa chaîne YouTube « Mital Digital Family » : la version polonaise d'origine « Zbudujmy most », les deux versions anglaises, la version courte de 3 min 07 mise en ligne le 17 novembre 2026 (même durée que la version radio), et la mention YouTube « Créé avec l'IA ». Absent de Spotify : le titre est en pré-sortie.

**Laissé de côté volontairement** : adresse postale, identifiants de licence et préfixe ISRC, nom de l'outil d'IA (le site n'en nomme jamais), scores chiffrés de son livre (auto-évaluation invérifiable), et l'avis prêté à un universitaire polonais (non obtenu de sa main). Mo Gawdat est cité comme inspiration revendiquée par l'artiste, pas comme soutien. Les faits contiennent « intelligence artificielle » : Piotr Mital apparaît dans la liste des projets conçus avec l'IA (§139).

## 154. Sixième renvoi vers Radio Odyssey Relax, et partage des recherches (2026-11-25)

Décision de Frédéric (D68 côté Relax) : **Odyssey garde « radio cohérence cardiaque »** ; Radio Odyssey Relax vise « radio détente » et « respiration guidée ». Renvoi de fin de page (`RenvoiRelax`, masqué tant que `RELAX_LANCEE` est faux) ajouté sur `radio-coherence-cardiaque.html` et `en/heart-coherence-breathing-radio.html`, vers la page Respiration de Relax. Il s'ajoute aux cinq du §106. Horaires écrits à la main : à reporter si la grille de Relax change.

## 156. Vingt-quatrième Découverte : Dominik Friz, « Lifelines » (feat. Martin Herzberg), en français et en anglais ; drapeau `brouillon` (2026-11-26) — PUBLIÉE

**Demandé par Frédéric**, à partir du courriel de l'artiste, de la pochette et d'un portrait. Fiches `/decouverte-dominik-friz.html` et `/en/discovery-dominik-friz.html`, **en brouillon** : absentes du build de production et du sitemap. Genre « Organic house / house mélodique », origine **Autriche** (Innsbruck ; installé à Brasília), rareté « quasi-absente » (en ligne : seulement des profils générés automatiquement, Viberate, MusicMetricsVault). Lien : `/radio-dance-electro-en-ligne.html`, côté anglais `/en/european-chill-radio.html`. Image ronde : le **portrait** (lumière bleue), recadré sur le visage (`dominik-friz.webp`, 480 px) ; la pochette n'est pas utilisée.

**Nouveau : `brouillon: true`** dans `discoveries.js`. La fiche n'existe qu'en `npm run dev` ou dans un build lancé avec `BROUILLONS=1` ; le build de Vercel l'ignore (pages FR et EN, hubs, accueils, plan du site). `SLUGS_DISCOVERIES_EN` ne retient plus que les slugs publiés côté français. Pour publier : retirer le drapeau, ajouter les deux URL au sitemap. (La photo, dans `public/`, part en ligne à la première publication du site même si la fiche reste en brouillon : sans conséquence, aucune page n'y renvoie.)

**Vérifié (Spotify, 26 novembre)** : « Lifelines », interprètes **Dominik Friz et Martin Herzberg**, single sorti le **30 octobre 2026**, **4 min 26**, © et ℗ 2026 Dominik Friz (sortie indépendante) ; profils : **39 623** auditeurs mensuels (Dominik Friz), **101 912** (Martin Herzberg, pianiste berlinois). Une version « Extended Mix » existe aussi. **Attribué** (biographie Spotify de l'artiste) : production depuis 2008, passage des styles durs et de la progressive house à la deep/melodic/afro house, 2,5 millions d'écoutes, New Music Friday Maghreb, bigFM, Fritz (rbb), classements Apple Music/iTunes/Shazam. **Du courriel** : piano de Martin Herzberg au premier plan, rythmique organic house ajoutée à Brasília, et la comparaison avec « Feels Like Home » de Valérian, rapportée comme celle de l'artiste. À noter : la boutique de Martin Herzberg sur Spotify liste un morceau « Lifelines » (4 min 25) sur son album « Lifelines of Music » — probablement le piano de départ, **non affirmé dans la fiche**.

⚠️ **En attente avant publication** : (1) ~~titre~~ — Frédéric avait écrit « Feels Like Home », qui est le titre de Valérian cité en comparaison : **« Lifelines » confirmé par Frédéric le 26 novembre** ; (2) **réponse de l'artiste au questionnaire de la station** (droits, IA) — la fiche ne dit rien de l'IA ; si la réponse est « pas d'IA », l'écrire sans « intelligence artificielle » ni « (IA) » dans les `facts` (§142) ; (3) date d'entrée à l'antenne : `since` provisoire (« novembre 2026 »), et ajouter « à partir du … » au portrait et au `why` ; (4) `lastmod` des deux URL au sitemap le jour de la publication ; l'accueil fera sortir Stefano Cece du bandeau.

**Publiée le même jour** à la demande de Frédéric (« tu peux donc publier sa page »), après la réponse de l'artiste au questionnaire de la station : il **détient les droits**, **autorise la diffusion gratuite et la présentation sur le site**, et **n'a utilisé aucune IA**, ni pour la musique ni pour la production (piano original joué par Martin Herzberg, production électronique et arrangement de Dominik Friz). C'est dit dans les `facts` sous la forme « aucun outil d'IA » (règle du §142 : ni « intelligence artificielle » ni « (IA) » dans les `facts`), la phrase complète dans le portrait ; la fiche n'apparaît pas dans la liste des projets IA. **À l'antenne dans la playlist Découvertes à partir du 30 novembre 2026** (portrait, `why`, FR + EN). Drapeau `brouillon` retiré ; les deux URL ajoutées au sitemap (`lastmod` 2026-11-26) : **323 URL, 342 pages ; pages anglaises : 71**. Le mécanisme `brouillon` reste disponible pour les prochaines fiches. L'accueil montre désormais Dominik Friz, Piotr Mital et DJ Keanu.

⚠️ **Horaires** : le courriel de Frédéric donne « 5 h 30, 10 h 30, **16 h 30** et 20 h 30 » ; la source unique `HEURES_DECOUVERTES` (§138) dit **15 h 30**. Aucune heure n'est écrite dans la fiche. **Tranché par Frédéric le même jour : « c'est 15 h 30 »** — la constante est juste, c'est le courriel qui se trompait ; rien à changer.

**Volontairement absent** : l'année de naissance et la ville de Telfs (profils automatiques, non confirmés par l'artiste).

## 157. Vingt-cinquième Découverte : Chefcarmine, « Napoli — La Pizza Più Buona del Mondo » — chant par IA, en français et en anglais (2026-11-26) — PUBLIÉE

**Demandé par Frédéric** : « une sorte d'exception, une excentricité, un chanteur restaurateur en pizza ». Il souhaite que l'artiste, très suivi sur les réseaux, partage la page : ton léger qui assume l'excentricité, sans moquerie (« une chanson qui donne faim, signée par un chef qui chante ce qu'il cuisine »). Fiches `/decouverte-chefcarmine.html` et `/en/discovery-chefcarmine.html` (sitemap : **325 URL, 344 pages ; pages anglaises : 72**). Genre « Chanson italienne / jazz » (Apple Music classe le single en Jazz), origine États-Unis, rareté « quasi-absente » (aucune page hors plateformes et son propre site). Lien : la page « Musique et intelligence artificielle », comme aKa Sci Music. **À l'antenne dans la playlist Découvertes à partir du 30 novembre 2026** (Frédéric ; portrait et `why`, FR + EN). L'accueil montre désormais Chefcarmine, Dominik Friz et Piotr Mital.

**Vérifié** (Spotify, Apple Music, son site, 26 novembre) : nom d'artiste **Chefcarmine** (Spotify et Apple Music ; il signe parfois « Chefcarmin ») ; single sorti le **19 novembre 2025**, **2 min 20** sur Spotify (2 min 21 sur Apple Music), © et ℗ 2025 STUGOTZ STUDIO ; premier titre de son profil (2 593 écoutes) ; **78 auditeurs mensuels** ; biographie Spotify « Chef & rapper », la grande gueule de sa cuisine ; « La Vera Pizza » au catalogue ; son site affiche trois compteurs de vidéos (660, 450, 246), cohérents avec les « plus de 1 300 vidéos » qu'il annonce — **chiffre attribué, non vérifié**. **Attribué** : Winston-Salem (Caroline du Nord), chef cuisinier, les quatre autres titres italiens cités (« La Pizza E Pronta », « Strada Musica e Pizza Pronta », « Fuga o Sforzo », « Baby Ti Amo » ; la playlist envoyée n'a pas pu être lue).

**IA (par écrit, questionnaire)** : droits détenus (composition, paroles, enregistrement, chant), diffusion gratuite et présentation sur le site autorisées, **niveau d'IA : le chant** — il écrit les textes et compose ; la voix est synthétique. Dit dans les `facts` avec « intelligence artificielle » : la fiche apparaît dans la liste des projets IA des deux pages Découvertes (§139). **L'outil n'est pas nommé** (règle du §129). La mention « (IA) » dans l'affichage du titre en cours n'est **pas** écrite dans la fiche : à ajouter si Frédéric la pose dans RadioKing, comme pour aKa Sci Music et LIGNE SÛRE.

**Image** : portrait en toque envoyé par Frédéric, **286 × 228 px** : recadré en carré de 228 px, sans agrandissement (`chefcarmine.webp`). Suffisant pour le rond de 120 px, un peu doux sur écran haute densité (il faudrait 240 px) ; une photo plus grande de l'artiste l'améliorerait.

**Volontairement absent** : son adresse électronique, et son nom civil (vu seulement dans la signature d'un courriel, introuvable ailleurs pour en vérifier l'orthographe ; précédents §142, §143).

## 158. Vingt-sixième Découverte : JYUN, « Say You Want Me » — musique et voix par IA, en français et en anglais (2026-11-26) — PUBLIÉE

**Demandé par Frédéric** (« Nous allons diffuser "SAY YOU WANT ME" à partir du 30 novembre… on publie les pages anglaises et française ») ; l'artiste a lu la charte de la station sur l'IA. Fiches `/decouverte-jyun.html` et `/en/discovery-jyun.html` (sitemap : **327 URL, 346 pages ; pages anglaises : 73**). Genre « R&B / pop » (Apple Music : Pop), origine Japon (Tokyo), rareté « quasi-absente » (rien trouvé hors Apple Music). Lien : la page « Musique et intelligence artificielle ». **À l'antenne dans la playlist Découvertes à partir du 30 novembre 2026.** L'accueil montre désormais JYUN, Chefcarmine et Dominik Friz.

**IA (déclaration spontanée de l'artiste)** : il écrit ses paroles ; il compose, produit et réalise chaque morceau avec des outils de production à base d'IA, sous sa direction artistique ; **les voix chantées sont générées par IA**. Niveau plus large que Chefcarmine (§157) : **musique et voix**, seules les paroles sont humaines — la fiche le dit en toutes lettres. Il se range parmi les « artistes qui s'appuient sur l'IA comme outil » et approuve le signalement. Fiche dans la liste des projets IA (§139). Aucun outil nommé. La mention « (IA) » à l'antenne n'est pas écrite : à ajouter si Frédéric la pose dans RadioKing.

**Vérifié (Apple Music, 26 novembre)** : « Say You Want Me », single sorti le **5 octobre 2026**, version principale **4 min 00**, deux remixes (« After Midnight Disco Mix » 5 min 47, « Neon Hi-NRG Mix » 5 min 22), ℗ 2026 JYUN Label ; catalogue de singles et EP depuis 2024. **Introuvable sur Spotify** (la fiche le dit). **Attribué** : 32e place à l'« Euro Indie Music Chart » (semaine 44 de 2026) et sélection « TopSound », dits comme non vérifiés ; « Happy Birthday Party » (1er novembre 2026), non retenu pour l'antenne.

**Image** : la pochette montre une femme, très probablement un visuel généré, qui **n'est pas l'artiste** (JYUN est le producteur) : recadrage sur le titre et le nom « JYUN » (`jyun-say-you-want-me.webp`), texte de remplacement « Pochette du single… », la personne n'est jamais décrite.

⚠️ **Droits en attente** : les points 1 et 2 du questionnaire (droits, autorisation de diffuser et de présenter sur le site) ne sont **pas encore reçus** ; Frédéric publie quand même. La fiche n'affirme rien sur les droits (avertissement en commentaire dans `discoveries.js`) ; à compléter dès réception (« a confirmé par écrit détenir les droits… », FR + EN).

**Volontairement absent** : adresse électronique, nom civil (vu seulement dans une signature), compte Instagram, site personnel, fichiers Google Drive (non téléchargés).

**Retouches de ton avant publication (même jour, demande de Frédéric, règle D50 : la force de la station, pas les manques)** : retirés la mention de Spotify, la phrase sur l'Euro Indie Music Chart et TopSound (omise plutôt que dite « non vérifiée »), la phrase « Nous avons pu vérifier… » et la redite sur les paroles ; la déclaration IA n'est plus dite qu'une fois dans le portrait ; guillemets « » partout en français. Les vérifications ci-dessus restent valables, elles ne sont simplement plus écrites sur la page.

## 159. Dominik Friz entre aussi dans la playlist officielle ; JYUN en suspens (règle IA) (2026-11-26)

**Décision de Frédéric** : « Lifelines » de Dominik Friz (« ce dj est doué ») et « Say You Want Me » de JYUN (« un super titre même si c'est de l'IA ») entrent aussi dans la **playlist officielle** de Radio Odyssey, en plus des Découvertes.

**Aucun précédent dans le dépôt** : aucune Découverte n'avait encore été signalée comme entrée dans la playlist officielle (pas de champ ni de badge ; Tom York et Tree Gees disent seulement, dans leur portrait, qu'ils sont toujours diffusés). Fait pour **Dominik Friz**, en français et en anglais : une phrase à la fin du portrait (« le titre entre aussi dans la playlist officielle de la radio : on peut donc l'entendre en dehors des rendez-vous Découvertes »). Sans date, Frédéric n'en a pas donné. Si d'autres Découvertes suivent, un champ dédié (sur le modèle de `noel`) vaudra mieux qu'une phrase recopiée.

⚠️ **JYUN : pas encore fait.** La page « Musique et intelligence artificielle » (règle 4, FR et EN) engage publiquement la radio : « Dans les Découvertes, et pas ailleurs. Les titres d'artistes faits avec l'IA ont leur place dans la séquence « Découvertes ». En dehors de cette séquence, nous n'en diffusons pas, sauf un titre qui s'impose dans les classements et que le public a adopté. » La FAQ de la même page répond aussi « Oui, dans la séquence « Découvertes » ». Faire entrer « Say You Want Me » (musique et voix par IA) dans la playlist officielle contredit cette règle : à trancher par Frédéric (modifier la règle de l'article, qui annonce ses mises à jour, ou garder JYUN dans les seules Découvertes) avant d'écrire quoi que ce soit sur la fiche.

## 160. Règle IA assouplie : un titre IA peut entrer dans la playlist officielle sur choix de la direction musicale ; JYUN y entre (2026-11-26)

**Décision de Frédéric, 26 novembre 2026** : « Changer la règle » (suite du §159, pour faire entrer « Say You Want Me » de JYUN dans la playlist officielle). Sa motivation : « ce titre est dans les charts, ce qui est un tournant pour le monde musical, derrière il y a quand même des humains ».

**Ce qui change sur la page « Musique et intelligence artificielle » (FR et EN)** :
- Règle 4, titre « Dans les Découvertes, et pas ailleurs » → **« Dans les Découvertes, et ailleurs seulement par exception »** : en dehors de la séquence, un titre IA n'est diffusé que dans deux cas, un titre qui s'impose dans les classements et que le public a adopté (exception déjà écrite), **ou, à titre exceptionnel, un titre que la direction musicale choisit de faire entrer dans la playlist de la radio** (nouveau), toujours signalé par la mention (IA). Précision de Frédéric (« c'est à titre exceptionnel ») : la règle générale reste « dans les Découvertes », l'exception est dite comme telle, sans l'affaiblir — même nuance dans la FAQ et sur la fiche JYUN. L'exception dit ce qui la justifie, sans en faire un critère automatique : un titre « porté par une démarche humaine (paroles, direction artistique) et remarqué au-delà de nos antennes ». En anglais : « or, as an exception, a track carried by a human approach… which our music team chooses to add », la mention reste « (IA) », comme partout ailleurs sur la page anglaise.

**Classement de JYUN vérifié à la source** : « Say You Want Me » est **32e** de l'« EURO INDIE MUSIC CHART – WEEK 44.26 » (euroindiemusic.info, European Indie Music Network, publié le 10 novembre 2026 ; ligne « 32 🇯🇵 JYUN – SAY YOU WANT ME 5497,92 »). Écrit sur la fiche (FR + EN, `facts` et portrait) comme un fait sourcé : « classé 32e de l'Euro Indie Music Chart, un classement indépendant européen, semaine 44 de 2026 ». Il remplace « Happy Birthday Party » dans le troisième point clé (le portrait le garde). La sélection « TopSound » reste omise (non vérifiée). La méthode du classement n'est pas décrite sur la page : la fiche ne dit rien de plus que le rang.
- FAQ « Radio Odyssey diffuse-t-elle des titres entièrement faits par IA ? » : « surtout dans la séquence Découvertes, et, à titre exceptionnel, dans la playlist de la radio quand la direction musicale le choisit ».
- Chapô (« surtout dans notre séquence Découvertes, et toujours signalés ») et meta description alignés.
- « Dernière mise à jour : 26 novembre 2026 » ; `articleDateModified="2026-11-26"` (`dateModified` des données `Article`) ; `lastmod` du sitemap. La date de publication (14 novembre) et la date de consultation des sources ne changent pas.

**Recherche de l'ancienne règle ailleurs** : aucune autre page, ni `llms.txt`, ni les deux pages Découvertes (qui disent seulement que la radio privilégie les artistes réels) ne la répétaient. `CLAUDE.md` (point 14) mis à jour.

**Fiche JYUN (FR et EN)** : même phrase que pour Dominik Friz (§159), précédée de « à titre exceptionnel », avec le rappel que le titre reste signalé (IA) dans la playlist officielle. Sans date.


## 161. Accueil anglais : encart « Two stations, one non-profit » vers Radio Odyssey Relax (2026-11-27)

**Demande de Frédéric, 27 novembre 2026** : l'accueil anglais (`/en.html`) n'avait aucun lien visible vers Relax (repéré pendant l'essai complet du lancement) — seulement `subOrganization` dans les données structurées. Le menu de groupe, le bouton de la barre et le panneau mobile restent **français seulement** (`lang === 'fr'` dans `Header.astro` et `MegaNav.astro`), conformément à leur commentaire d'origine, désormais périmé puisque Relax est bilingue depuis le 20 novembre.

**Ajouté** dans `src/pages/en/index.astro`, avant la FAQ : jumeau anglais de l'encart de groupe de l'accueil français (§109, brief 3.4). Mêmes règles : nom complet, aucun mot-clé de détente, un seul lien. Le verbe suit `RELAX_LANCEE` (« is coming soon » → « is now on air » ; bouton « Discover… » → « Listen to Radio Odyssey Relax »). Lien vers l'accueil **anglais** de Relax, `https://relax.radio-odyssey.com/en.html`. Événement Umami `groupe_click`, `cible: 'relax'`, `source: 'accueil-en'`.

**Ouvert** : étendre le menu de groupe et le bouton de la barre aux pages anglaises (vers `/en.html` de Relax) — à décider par Frédéric, après le lancement.


## 162. Menu « Radio Odyssey group » et bouton de la barre aussi sur les pages anglaises (2026-11-27)

**Demande de Frédéric, 27 novembre 2026** (suite du §161). Le menu de groupe (`MegaNav.astro`), le panneau mobile et le bouton « Radio Odyssey Relax » de la barre du haut (`Header.astro`) étaient réservés aux pages françaises, parce que Relax n'avait pas de pages anglaises : ce n'est plus vrai depuis le 20 novembre.

**Fait** :
- `src/data/groupe.js` : `GROUPE_EN` et `groupe(lang)`, jumeaux de ceux de Relax. Libellé « Radio Odyssey group » ; ici « You are here — The Positive Radio » ; Relax → `https://relax.radio-odyssey.com/en.html`, « New station — launching on 28 November 2026 » tant que `RELAX_LANCEE` est faux, puis « Calming music and guided breathing on the hour ». Date anglaise dérivée de `DATE_LANCEMENT_RELAX_ISO`.
- Menu, panneau mobile et bouton de la barre affichés dans les deux langues ; la page du groupe (`/le-groupe-radio-odyssey.html`, français seulement) n'apparaît que sur les pages françaises. Le sélecteur de langue n'a plus de classe de marge propre à l'anglais (le menu de groupe la porte dans les deux langues).
- Contrôlé en local : ordinateur (menu déroulant) et mobile (bouton logo, panneau). Pages françaises inchangées.


## 163. Jeff Levy : chiffre d'audience corrigé à la demande de son entourage (2026-11-27)

**Mail de Will (pour Jeff Levy), transmis par Frédéric le 27 novembre 2026** : le dossier de presse parlait de plusieurs milliers d'écoutes cumulées, que la fiche disait « non vérifiables » ; la bonne formulation est « over 6,000 views on YouTube », les chiffres Spotify restant modestes.

**Vérifié à la source** le 27 novembre : chaîne YouTube `@jefflevy1968`, **6 072 vues au total**, 79 vidéos, 25 abonnés. C'est un total de chaîne, pas les vues d'un titre (« Big Chill Car Trip » : 86 vues sur la chaîne, 11 sur la version « Topic »).

**Changé** (FR et EN, `discoveries.js` / `discoveries-en.js`, portrait) : la phrase sur les « plusieurs milliers d'écoutes cumulées » non vérifiées est remplacée par « Sa chaîne YouTube totalisait plus de 6 000 vues (6 072 pour 79 vidéos) au 27 novembre 2026 » ; YouTube ajouté aux sources recoupées. `lastmod` du sitemap des deux fiches : 2026-11-27. Règle inchangée : un chiffre vérifié et daté, jamais celui d'un dossier de presse.

## 165. Vingt-septième Découverte : Norah Rizzo, « Phoneless », en français et en anglais (2026-11-29) — PUBLIÉE

**Demandé par Frédéric** (« une autre page découverte pour Norah »). Fiches `/decouverte-norah-rizzo.html` et `/en/discovery-norah-rizzo.html` (sitemap : **330 URL, 349 pages ; pages anglaises : 74**). Genre « Pop / R&B alternatif / indie folk », origine Belgique, rareté « quasi-absente » (rien trouvé hors Spotify). Lien : `/radio-pop-rnb-en-ligne.html`, côté anglais `/en/feel-good-music-radio.html`. Ton positif (D50) : biographie reformulée, aucune promesse de bien-être (la chanson « invite à se déconnecter », la fiche ne promet rien), et pas de chiffre d'auditeurs (44 au 29 novembre).

**Questionnaire complet (par écrit)** : droits détenus (composition, texte, enregistrement, voix) ; diffusion gratuite et présentation sur le site autorisées ; **aucune IA**, ni voix ni musique. Dit dans les `facts` avec « aucun outil d'IA » (règle du §142 : ni « intelligence artificielle » ni « (IA) » dans les `facts`) ; la fiche n'apparaît pas dans la liste des projets IA.

**Vérifié (Spotify, 29 novembre)** : « Phoneless », single sorti le **13 novembre 2026**, **3 min 09**, © et ℗ 2026 Norah Rizzo ; « You Said » (2026, 3 min 27) sur le même profil. **Attribué** : « You Said » en avril 2026, deuxième single, le propos de la chanson.

**Mis à jour avant publication (même jour)** : **à l'antenne dans la playlist Découvertes à partir du 1er décembre 2026** (Frédéric) — `since: 'décembre 2026'`, date dans le portrait et le `why` (FR + EN). **Visuel** envoyé par Frédéric (1500 px, carré, sans texte), recadré sur le visage (`norah-rizzo.webp`, 480 px) ; ⚠️ **pochette ou photo officielle : à confirmer** — texte de remplacement neutre (« Norah Rizzo allongée sur un tapis, un combiné de téléphone ancien à l'oreille »), à préciser une fois la réponse connue. Le décor (téléphones d'un autre temps, vinyles, livres sur le moment présent et l'attention : Eckhart Tolle, Bruno Patino, « La guerre de l'attention ») est décrit dans le portrait, en écho au titre, **sans affirmer que c'est le clin d'œil** évoqué par l'artiste.

**Volontairement absent** : adresse électronique, fichiers Google Drive (non téléchargés).

**Mise à jour du même jour — photo officielle** : Frédéric précise que le premier visuel était **la pochette** de « Phoneless », et envoie la **photo officielle** (portrait de profil, lumière orangée). Le gabarit n'ayant qu'**un seul emplacement d'image** (le rond, `photo`), aucun champ de pochette : la photo officielle le remplace, recadrée sur le visage, sous un **nouveau nom** (`norah-rizzo-photo.webp` ; l'ancien fichier `norah-rizzo.webp` est retiré — même adresse, contenu différent, le service worker l'aurait servi depuis son cache) ; texte de remplacement « Norah Rizzo, photo officielle » / « official photo ». La biographie dit désormais « La pochette du single prolonge l'idée… » (FR + EN). La pochette n'apparaît plus sur la page.

## 166. Fiches Découvertes : emplacement « pochette » (`cover`, `coverAlt`) ; Norah Rizzo en premier (2026-11-29)

**Accord de Frédéric** (« Oui, ajoute-le »), après le §165 où la pochette de Norah Rizzo avait dû céder sa place à la photo officielle.

**Fait (FR et EN)** : champs facultatifs `cover` (chemin, dans `discoveries.js`) et `coverAlt` (FR dans `discoveries.js`, EN dans `discoveries-en.js`, repli sur le français). La pochette s'affiche en **carré de 160 px**, coins arrondis, **sous le titre diffusé** dans la carte « Titres de … diffusés sur l'antenne » / « … tracks played on air » ; la photo ronde de la première carte ne bouge pas. Styles en ligne (leçon du §137). Données structurées : `track` → `MusicRecording` (nom = premier titre de `tracks`, `image` = la pochette) sur le `MusicGroup`. **Ne pas renseigner `cover` quand la pochette est déjà l'image ronde** (Tom York, LIGNE SÛRE, Piotr Mital, JYUN) : on ne double pas un visuel.

**Contrôles** : les fiches sans pochette sont **identiques à l'octet** avant et après (Tom York, JYUN, Dominik Friz, Valérian en anglais) ; affichage vérifié sur ordinateur et à 375 px, sans défilement horizontal.

**Rempli** : **Norah Rizzo**, pochette de « Phoneless » (`norah-rizzo-phoneless-pochette.webp`, 480 px). **Dominik Friz : pas encore** — le fichier de la pochette de « Lifelines » envoyé par Frédéric le 26 novembre n'existe plus dans le dossier temporaire ; à renvoyer.

**Norah Rizzo, clin d'œil de la pochette** (précision de Frédéric : « elle tenait à son affiche, avec dedans une pochette de Charles Aznavour ») : la biographie le nomme désormais, sobrement (« Parmi les vinyles, une pochette de Charles Aznavour : un clin d'œil auquel l'artiste tenait. » / « a nod the artist was keen on »), sans interpréter son intention.

**Fiches dont l'image ronde est déjà une pochette** (aucune autre pochette fournie) : Tom York (« Close To Me »), LIGNE SÛRE (« Pas unanimes »), Piotr Mital (« Build a Bridge »), JYUN (« Say You Want Me »). Pour les passer en photo + pochette, il faudrait une photo de l'artiste.

## 167. SAME_AS : Streema et RadioReg ajoutés, Deezer retiré (2026-11-30)

**Demandé par Frédéric** (vérifications faites par Claude conversation, contrôle négatif sur des adresses bidon). **Ajoutés** à `SAME_AS` (Organization et RadioStation) : `https://streema.com/radios/Radio_Odyssey` et `https://radioreg.net/organizations/radio%20odyssey` (18 adresses). Côté Relax, le même jour : Streema, RadioReg et RadioKing dans `annuaires.js` (sameAs **et** pied de page, option choisie par Frédéric).

**Retiré** de `SAME_AS` : `https://www.deezer.com/search/radio%20odyssey/livestream` — adresse de recherche, pas une page de station, et interdite aux robots par le `robots.txt` de Deezer. Deezer n'expose de page publique (`/channels/…`) que pour ses radios partenaires : aucun remplacement.

**Décision du même jour (Frédéric) : Deezer reste au pied de page, ne revient jamais dans `SAME_AS`.** Motif : l'adresse est une page de recherche interdite aux robots par le `robots.txt` de Deezer, donc sans valeur comme déclaration d'entité, mais utile comme lien d'écoute pour un visiteur humain. Ici, `SAME_AS` et le pied de page sont deux listes écrites à la main et indépendantes (pas d'`annuaires.js` sur Odyssey) : le garde-fou est un commentaire ⚠️ dans `SAME_AS` (`Layout.astro`). Côté Relax, `annuaires.js` reçoit un champ facultatif `sameAs: false` (lien au pied de page seulement) et un lien Deezer ainsi marqué.

**Orange, tranché le même jour (Frédéric)** : la page `radio.orange.com/radios/radio_odyssey`, ouverte dans son navigateur, affiche bien Radio Odyssey — **on la garde** dans `SAME_AS` et au pied de page (la coquille vide ne concernait que la lecture par un robot sans JavaScript). Côté Relax, l'adresse Deezer (`search/radio%20odyssey%20relax/livestream`) est confirmée par Frédéric le même jour.

## 169. Questions des aperçus IA de Google : FAQ de l'accueil balisée, « avant de dormir » renvoyée vers Relax (2026-12-05)

**Demande de Frédéric**, après le même chantier sur Relax (D77 du journal de Relax) : l'IA de Google pose des questions du type « Quelle est la meilleure musique pour dormir sans pub ? » ou « Quelle station de radio diffuse de la musique relaxante ? ». Odyssey y répond sur son propre terrain.

- **Accueil français** : la FAQ (accordéon écrit à la main, mi-français mi-anglais, **sans balisage**) devient une liste `FAQ_ACCUEIL` dans `index.astro`, balisée `FAQPage`. Les six réponses existantes sont gardées, en français seulement. Trois questions ajoutées : « Quelle radio écouter pour être de bonne humeur, sans pub ? », « Existe-t-il une radio qui diffuse de la cohérence cardiaque ? » (D68 de Relax : ce terrain est celui d'Odyssey ; 5/5, de 7 h à 19 h, séances de 3 min ou 1 min, lien vers les horaires) et « Quelle radio écouter avant de dormir, sans pub ? ».
- **Accueil anglais** : les mêmes trois questions ; « What are the breathing sequences I sometimes hear? » est remplacée par la question cohérence cardiaque, qui reprend sa réponse.
- **`musique-pour-la-nuit.html`** : encadré FAQ (deux questions) — « avant de dormir » et « Y a-t-il des séquences de cohérence cardiaque la nuit ? » (non, dernière à 19 h, fil Good Feeling de 21 h à 6 h).
- **Règle 3 respectée** : la nuit d'Odyssey est le fil Good Feeling, positif et rythmé. La réponse « avant de dormir » s'ouvre sur un constat (« Chacun écoute ce qu'il aime avant de dormir », Frédéric) et renvoie vers Radio Odyssey Relax, sans promesse de sommeil.
- ⚠️ **« 23 h 10 à 7 h » (nuit de Relax) est écrit à la main** dans ces trois pages, comme dans le `RenvoiRelax` existant : Odyssey ne lit pas `sequences.js` de Relax. Si la grille de Relax change, corriger ici aussi.
- Deezer dans la réponse anglaise « How can I listen? » : **gardé** (Frédéric, 5 décembre 2026). C'est un lien d'écoute pour les visiteurs, déjà tranché au §167 (Deezer au pied de page oui, dans `SAME_AS` jamais) ; une réponse de FAQ n'est pas une déclaration d'entité.

## 170. Vingt-huitième Découverte : Alvy Zamé, « Je fais comme je peux (Clotaire) », en français et en anglais (2026-12-05) — PUBLIÉE

**Demandé par Frédéric**, texte validé par lui avant publication. Fiches `/decouverte-alvy-zame.html` et `/en/discovery-alvy-zame.html` (sitemap : **332 URL, 351 pages ; pages anglaises : 75**). Genre « Afro-pop », origine « Congo (installé en France) ». **Rareté « partielle »** : son passage dans The Voice (2015) le rend présent ailleurs, la fiche ne revendique donc pas d'être l'une des rares sources. Lien : `/radio-pop-rnb-en-ligne.html`, côté anglais `/en/feel-good-music-radio.html`. **À l'antenne dans la playlist Découvertes à partir du 7 décembre 2026** (Frédéric).

**Sources** : kit presse (12 pages, réalisé par Studio Madeleine) et mail de son équipe (Mez'Harmonie, 5 décembre 2026) : droits sur le titre confirmés ; diffusion et présentation sur le site autorisées ; **pas d'IA**. Faits repris du kit : arrivée en France en 2002, la guitare du père découverte en 2006, armée de terre en 2011 et mission en Jordanie, quarts de finale de la saison 4 de The Voice (2015) avec « One Day » d'Asaf Avidan en lingala, album « Toucher les étoiles » (2018, avec Matthieu Mendès), label Höpi Täwa et ses titres. **Non vérifiés à une autre source** que le kit.

**Volontairement absent** : la **date de sortie** du single (le kit dit seulement « Single sorti ») ; l'adresse de contact du kit ; l'**interview** proposée par l'équipe (Frédéric : pas d'interview) ; les citations de presse du kit (sources non nommées).

**Images** : photo officielle envoyée avec le mail, recadrée sur le visage (`alvy-zame-photo.webp`, 480 px) ; pochette du single en emplacement `cover` (`alvy-zame-je-fais-comme-je-peux-pochette.webp`, 480 px). Crédit « © Studio Madeleine » noté en commentaire dans `discoveries.js` (le gabarit n'a pas de champ de crédit).

**Contrôles** : build sans erreur ; sitemap entièrement présent dans `dist/`, aucun `noindex` ; aucun lien interne cassé ; aucun `<title>` de moins de trois mots ; aucune règle de `vercel.json` sur les deux adresses ; `hreflang` FR ↔ EN ; fiche présente sur les deux hubs et les deux accueils.

## 171. Vingt-neuvième Découverte : DJ Stan B, « Never Give Up (Soul Remix) », projet IA, en français et en anglais (2026-12-06) — PUBLIÉE

**Demandé par Frédéric**, texte validé par lui avant publication. Fiches `/decouverte-dj-stan-b.html` et `/en/discovery-dj-stan-b.html` (sitemap : **334 URL, 353 pages ; pages anglaises : 76**). Genre « Soul / R&B », origine « Suisse (Genève) », rareté « quasi-absente » (rien hors de son site et des plateformes). Lien : l'article sur la musique et l'IA (FR et EN), comme pour JYUN. **Playlist Découvertes à partir du 8 décembre 2026** (Frédéric).

**IA** : l'artiste a déclaré de lui-même, par mail, écrire les paroles et définir la direction artistique, la musique et les voix étant créées avec l'aide de l'IA. Dit dans les `facts` avec « intelligence artificielle » : la fiche figure donc dans la liste des projets IA de la page des Découvertes (§139), vérifié dans le build. Mention (IA) à l'antenne dite dans le portrait.

**Sources** : son mail ; son site djstanb.com (racines genevoises, clubs de Genève, plus de trente ans loin de la musique, citation « Je ne cherche pas à recréer le passé. Je crée la suite », genres, versions de « Never Give Up », album de 21 titres) ; Spotify (page d'intégration publique) : sortie le **7 septembre 2026**, **3 min 50**. L'adresse Spotify du mail diffère de celle que son site donne pour le même remix : sans incidence, la fiche ne met aucun lien Spotify.

**Règle appliquée** : seul ce que l'artiste dit publiquement sur son site entre dans la fiche ; les éléments personnels confiés dans son mail n'y figurent pas sans son accord, prénom compris (Frédéric : ne pas le mettre). ⚠️ Dépôt public : ne pas les consigner non plus dans ce journal ni dans le code. **Droits** : questionnaire envoyé, réponse en attente — rien n'est écrit sur les droits (même règle que pour JYUN, §158). Sa proposition de présenter Radio Odyssey sur son site relève de la réponse de Frédéric, hors fiche.

**Même jour, toutes les fiches Découvertes** (Frédéric) : l'intitulé au-dessus des titres diffusés « Extrait réel de la programmation de Radio Odyssey : » devient « Programmé sur Radio Odyssey : » ; côté anglais, « Taken from the real Radio Odyssey schedule: » devient « Played on Radio Odyssey: » (29 fiches FR, 26 EN). DJ Stan B prépare un article sur Radio Odyssey : lien à ajouter quand il sera publié.

**Images** : portrait (`dj-stan-b-photo.webp`) et pochette de « Never Give Up » en emplacement `cover` (`dj-stan-b-never-give-up-pochette.webp`), 480 px.

**Contrôles** : build sans erreur ; sitemap entièrement présent dans `dist/`, aucun `noindex` ; aucun lien interne cassé ; aucun `<title>` de moins de trois mots ; aucune règle de `vercel.json` sur les deux adresses ; `hreflang` FR ↔ EN ; fiche sur les deux hubs et les deux accueils.

## 172. Trentième Découverte : Les 2 Pôles, « You », en français et en anglais (2026-12-06) — PUBLIÉE

**Demandé par Frédéric**. Fiches `/decouverte-les-2-poles.html` et `/en/discovery-les-2-poles.html` (sitemap : **336 URL, 355 pages ; pages anglaises : 77**). Duo électro-house du Nord de la France (Célestine, voix ; Vivien, composition et production). Genre « Électro-house mélodique », origine « France (Nord) », rareté « quasi-absente ». Lien : `/radio-dance-electro-en-ligne.html`, côté anglais `/en/feel-good-music-radio.html`. **Playlist Découvertes à partir du 8 décembre 2026** (Frédéric). Le duo a déjà relayé l'annonce de la diffusion sur Facebook (non mentionné sur la fiche).

**Questionnaire complet (par écrit)** : droits détenus (composition, paroles, enregistrement, voix) ; diffusion gratuite et présentation sur le site autorisées ; **aucune IA générative**, ni musique, ni voix, ni paroles. Dit dans les `facts` avec « aucun outil d'IA générative » (règle du §142 : ni « intelligence artificielle » ni « (IA) » dans les `facts`) ; vérifié dans le build : le duo n'apparaît pas dans la liste des projets IA.

**Sources** : mail et dossier de presse du duo (décembre 2026). **Vérifié** : vidéo YouTube de « You » mise en ligne le **5 avril 2026**. **Attribué au duo** (« selon le duo », « ils indiquent ») : rotation Découverte sur F.Hits, MondoSonic, diffusion au Dickens (Saint-Omer), plus de 5 000 abonnés YouTube, articles de La Voix du Nord, L'Indicateur des Flandres, Le Journal des Flandres et L'Indépendant du Pas-de-Calais — aucun de ces articles, ni celui de Suis-nous.com, trouvé en ligne. Clin d'œil validé : « un duo du Nord sur une radio née dans le Pas-de-Calais » (histoire de la radio, page publiée).

**Volontairement absent** : téléphone et e-mail du dossier, statistiques Facebook.

**Image** : pas de photo ni de pochette ; logo du duo recadré sur les deux personnages (`les-2-poles-logo.webp`, 480 px), texte de remplacement descriptif.

**Contrôles** : build sans erreur ; sitemap entièrement présent dans `dist/`, aucun `noindex` ; aucun lien interne cassé ; aucun `<title>` de moins de trois mots ; aucune règle de `vercel.json` sur les deux adresses ; `hreflang` FR ↔ EN ; fiche sur les deux hubs et les deux accueils.

## 173. DJ Stan B : renvoi vers la page qu'il consacre à Radio Odyssey (2026-12-07) — PUBLIÉ

DJ Stan B a répondu au questionnaire (droits, autorisation de diffusion gratuite et de présentation sur le site, IA pour la musique et les voix, paroles et direction artistique de sa main) et a mis en ligne une page consacrée à la radio dans la rubrique « On Air » de son site : `https://djstanb.com/on-air/radio-odyssey/` (en cinq langues, rédigée par lui ; relue : rien d'inexact sur la station).

- **Pas de point supplémentaire sur les droits** dans la fiche : décision de Frédéric. La note « réponse EN ATTENTE » de `discoveries.js` est remplacée par une note qui consigne la réponse.
- **Renvoi vers sa page** : une phrase ajoutée en fin du paragraphe `why`, en français (« Il présente à son tour Radio Odyssey dans la rubrique « On Air » de son site. ») et en anglais. `why` n'est rendu qu'en HTML (`set:html`) sur les quatre gabarits de fiche, jamais dans une description ou une donnée structurée, donc le lien n'y fuit pas sous forme de balise. Premier lien externe vers un site d'artiste dans les Découvertes.
- Diffusion : à partir du 8 décembre 2026, comme la fiche l'annonçait déjà — rien à changer.

## 174. Trente et unième Découverte : LIZRO, « Anymore (Christmas Ver.) », en français et en anglais (2026-12-07) — PUBLIÉE

Auteur-compositeur-interprète indépendant sud-coréen. Titre de Noël, diffusé dans la playlist Noël en tant que Découverte **du 9 décembre 2026 au 3 janvier 2027** (Frédéric).

- **Sources** : mail de l'artiste (questionnaire rempli par écrit : droits sur composition, paroles, enregistrement et chant ; diffusion gratuite et présentation sur le site autorisées ; aucune IA). **Vérifié** sur Apple Music : discographie depuis 2017 (EP « Blue Peter »), « Dilemma » (2021) et « Anymore » (2023) sur la bande originale du webtoon « Love Revolution », titres pour « Questism » (2025), sortie d'« Anymore (Christmas Ver.) » le 17 décembre 2025, 3 min 16 ; sur Wikipédia : « Love Revolution », Naver Webtoon, 2013-2023, série en 2020. **Non vérifié, attribué** : membre de la KOMCA (« il se présente comme… »).
- Photo (portrait noir et blanc) et pochette fournies par l'artiste, en WebP 480 px. Rareté : `quasi-absente` (aucun article trouvé, ni en français ni en anglais). Hors liste des projets IA. ISRC et lien de téléchargement du mail : jamais dans la page.
- **Encart « À l'antenne pour Noël » rendu par fiche** : `DIFFUSION_NOEL.texte` et `texteEn` deviennent des fonctions de la fiche, et un champ facultatif `noelDebut` (AAAA-MM-JJ) remplace le « 28 novembre 2026 » commun quand la fiche entre plus tard. Texte précisé à la demande de Frédéric pour les quatre fiches de Noël : « jusqu'au 3 janvier 2027 » et « après la séquence de cohérence cardiaque **quand il y en a une** ». Stefano Cece, Calum Wood et Paul Stone gardent le 28 novembre.
- ⚠️ Le rappel du 4 janvier 2027 (§141) vaut aussi pour LIZRO : retirer `noel: true` **et** `noelDebut`.
- Sitemap : 338 URL.

## 175. Page « Proposer sa musique à Radio Odyssey » (2026-12-10) — PUBLIÉE

**Constat** (Frédéric) : sur « quelle web radio pour proposer des titres de sa composition », Odyssey ne sort pas dans Google, alors que la radio a reçu plus de 150 propositions depuis la création des Découvertes. Cause : aucune page ne traitait ce sujet — l'appel aux artistes n'existait qu'en bas de la page Découvertes et dans une question de FAQ. Les résultats actuels sur la requête sont faibles (vieux forums, pages techniques pour créer sa radio) : la place est prenable.

- **Page** `/proposer-sa-musique-radio-odyssey.html`, texte validé point par point par Frédéric : ce que la radio recherche (positive ; pop, dance, électro, soul, R&B, chanson ; **titres en français ou en anglais**, **sortis ou inédits** ; abonnés et écoutes sans importance), ce que reçoit un artiste retenu (diffusion gratuite aux horaires de la playlist Découvertes, fiche FR/EN, place sur la page Découvertes et l'accueil ; invitation à partager la diffusion sur ses réseaux), comment proposer (e-mail ; **lien d'écoute ou MP3**, présentation, photo, pochette, liens, **ISRC si le titre en a un**), les trois confirmations écrites (droits, autorisation, IA), l'IA, le délai (**réponse sous deux semaines quand le titre est retenu ; pas de réponse à chaque proposition**, sans réponse au bout d'un mois = non retenu), FAQ de 7 questions.
- Nombre d'artistes accueillis (`DISCOVERIES.length`) et horaires lus dans les données ; **« plus de 150 » écrit à la main** (chiffre de Frédéric) : à relever quand il aura nettement grossi.
- **Catégorie « Artistes & Styles »**, 4ᵉ position (après Découvertes) : visible dans l'aperçu du menu ; « Radio Dance & Électro » en sort (reste au hub et au plan du site).
- **Liens entrants** : paragraphe « Vous êtes une maison de disques ou un artiste ? » et FAQ de la page Découvertes, FAQ générale, une ligne « Vous êtes artiste ? Proposez votre titre » en bas des 31 fiches Découverte françaises (`decouverte-[slug].astro`), `llms.txt`, sitemap (339 URL).
- Recommandé à Frédéric, hors site : ajouter « Comment avez-vous connu Radio Odyssey ? » au questionnaire envoyé aux artistes, pour savoir d'où ils viennent.
- Version anglaise : faite au §176.

## 176. Version anglaise : « Submit Your Music to Radio Odyssey » (2026-12-10) — PUBLIÉE

- **Page** `/en/submit-your-music-to-radio-odyssey.html`, traduction validée par Frédéric de la page du §175, mêmes engagements (gratuité, ISRC, réponse sous deux semaines quand le titre est retenu, pas de réponse à chaque proposition, partage sur les réseaux). Adaptations : renvoi vers `/en/feel-good-music-radio.html` (pas de page anglaise des styles) ; « Many of them are featured on… » car la page anglaise des Découvertes ne liste que les fiches traduites (28 sur 31) ; « (IA) » expliqué comme l'abréviation française de AI, comme dans l'article anglais sur l'IA ; « French chanson ».
- **`altLangs`** posé sur les deux pages (`hreflang` fr/en réciproque, `x-default` vers le français).
- **Liens entrants** : ligne « Are you an artist? Submit your track to Radio Odyssey » sur les 28 fiches anglaises (`en/discovery-[slug].astro`), groupe « Artists » du menu anglais (`EN_NAV_CATEGORIES`, après Discoveries), FAQ de `/en/discoveries.html`, FAQ anglaise, `llms.txt`, sitemap (340 URL).

## 177. Trente-deuxième Découverte : Average Friends, « U Know I Luv U », en français et en anglais (2026-12-17) — PUBLIÉE

Collectif indie pop de Ventura et Los Angeles (Californie), sept membres à l'automne 2026. Playlist Découvertes **à partir du 18 décembre 2026** (Frédéric).

- **Sources** : dossier de presse du groupe (« Issue 01, Fall 2026 ») ; mail du manager (confirmations écrites : 100 % des droits sur composition, paroles, enregistrement et chant ; diffusion gratuite et présentation sur le site autorisées ; aucune IA, voix, instruments et production humains). **Vérifié** sur Apple Music : single « u know i luv u », sorti le 25 mai 2026, 2 min 54 ; sur le programme de Goldenvoice : première partie de The Cab au Fonda Theatre (Hollywood), 1er juin 2026. Le groupe et The Cab donnent deux noms différents à la tournée : la fiche n'en cite aucun.
- Titre écrit « U Know I Luv U » (minuscules sur les plateformes, capitales sur la pochette). Nom du manager : jamais dans la page. Rareté : `quasi-absente` (aucun article trouvé). Hors liste des projets IA.
- **Images** : photo ronde = les sept membres au Fonda Theatre, extraite du dossier de presse (page 3, photo de Joel Verges), rendue à haute résolution puis recadrée ; pochette fournie par Frédéric. WebP 480 px.
- Sitemap : 342 URL ; hubs Découvertes FR et EN datés du 2026-12-17.


## 178. Propositions d'artistes : un formulaire au lieu de l'e-mail libre (2026-12-17) — PUBLIÉE

**Pourquoi.** Depuis la page « Proposer sa musique » (§175-176), la radio reçoit en moyenne une cinquantaine de propositions par jour, chacune sous une forme différente (lien caché dans le texte, pièces jointes, informations manquantes). Le tri devenait ingérable pour une seule personne.

**Ce qui a été fait.**
- **Formulaire Tally**, unique et bilingue (libellés FR / EN), publié à `https://tally.so/r/X5GRQd`, sur le compte de la radio. Champs obligatoires : nom, e-mail, titre, mode d'envoi (lien OU fichier MP3, affichage conditionnel : un seul des deux champs apparaît), style, langue des paroles, paroles explicites, part de l'IA, et trois cases (droits, autorisation de diffusion gratuite et de présentation sur le site, exactitude des informations sur l'IA). Facultatifs : ISRC, présentation, liens, pochette, « Comment nous avez-vous connus ? ». Notifications e-mail coupées. Limite de 10 Mo par fichier (formule gratuite).
- **Décisions de Frédéric** : Tally plutôt que Google Forms (le dépôt de fichiers y oblige l'artiste à se connecter à un compte Google, et les fichiers rempliraient le Drive partagé avec la boîte de la radio) et plutôt que Typeform (10 réponses par mois en gratuit) ; **le formulaire seul vaut confirmation** des trois points, sans aller-retour par e-mail pour les titres retenus ; **l'e-mail reste écouté**.
- **Pages « Proposer sa musique » (FR) et « Submit Your Music » (EN)** : « Plus de 150 » devient « Plusieurs centaines » / « Several hundred » ; section « Comment proposer » réécrite autour du formulaire, avec un bouton ; bouton de fin de page vers le formulaire (nouvel onglet) ; nouvelle question de FAQ « Peut-on encore proposer un titre par e-mail ? » / « Can I still submit a track by email? ».
- **Découvertes (FR) et Discoveries (EN)** : le texte et la FAQ renvoient au formulaire (l'e-mail reste cité dans la FAQ).
- **Politique de confidentialité** : paragraphe « Formulaire de proposition de titres » — Tally BV (Gand, Belgique), données stockées dans l'Union européenne (vérifié dans la politique de confidentialité et les conditions de Tally). Mise à jour datée de décembre 2026.
- Sitemap : cinq pages datées du 2026-12-17 (342 URL).

*Dernière mise à jour : 2026-12-17, formulaire de propositions (§178) ; 2026-12-17, trente-deuxième Découverte — Average Friends (§177) ; 2026-12-10, version anglaise de « Proposer sa musique » (§176) ; page « Proposer sa musique » (§175) ; 2026-12-07, trente et unième Découverte — LIZRO (§174) ; DJ Stan B : renvoi vers sa page « On Air » (§173) ; 2026-12-06, trentième Découverte — Les 2 Pôles (§172) ; vingt-neuvième Découverte — DJ Stan B (§171) ; 2026-12-05, vingt-huitième Découverte — Alvy Zamé (§170) ; questions des aperçus IA sur l'accueil et la page Nuit (§169) ; précédemment 2026-12-02, page « bienfaits de la cohérence cardiaque » examinée, dates du sitemap corrigées pour 15 pages (§168) ; précédemment 2026-11-30, SAME_AS : Streema et RadioReg, Deezer retiré (§167) ; précédemment 2026-11-29, emplacement « pochette » des Découvertes (§166) ; vingt-septième Découverte — Norah Rizzo (§165) ; précédemment 2026-11-28, Skip FM dans « Écouter sur » (§164) ; précédemment 2026-11-27, Jeff Levy : chiffre YouTube vérifié (§163) ; menu de groupe et bouton de la barre en anglais (§162) ; accueil anglais : encart vers Radio Odyssey Relax (§161) ; précédemment 2026-11-26, règle IA assouplie et JYUN dans la playlist officielle (§160) ; Dominik Friz dans la playlist officielle (§159) ; vingt-sixième Découverte — JYUN (§158) ; vingt-cinquième Découverte — Chefcarmine (§157) ; vingt-quatrième Découverte — Dominik Friz (§156) ; précédemment 2026-11-25, sixième renvoi vers Radio Odyssey Relax (§154) ; précédemment 2026-11-24, vingt-troisième Découverte — Piotr Mital (§153) ; précédemment Tom York : titre et description Google sur mesure (§152) ; précédemment Tom York et Tree Gees parmi les Découvertes qui ont marqué l'antenne (§151) ; précédemment LIGNE SÛRE reformulé à la demande du label (§150) ; précédemment 2026-11-23, Online Radio Box et Get Me Radio dans le pied de page et SAME_AS (§149) ; liens Online Radio Box / Get Me Radio corrigés (§148) ; fiche Wikidata Q142266673 (§147) ; chantier référencement IA, llms.txt complété (§146) ; Radioguide.fm ajouté aux plateformes d'écoute (§145) ; Radioguide.fm : deux stations vérifiées, balises retirées (§144) ; précédemment 2026-11-22, vingt-deuxième Découverte — DJ Keanu (§143) ; précédemment vingt et unième Découverte — TYRIICK (§142) ; précédemment vingtième Découverte — Stefano Cece, et mention de diffusion de Noël (§141) ; précédemment 2026-11-21, DJ Next Level est un projet IA (§140) ; précédemment la place de l'IA expliquée sur la page des Découvertes (§139) ; précédemment horaires de la playlist Découvertes (§138) ; précédemment dix-neuvième Découverte — LIGNE SÛRE, projet IA, et photo ronde sur les fiches (§137) ; précédemment balise de vérification Radioguide.fm (§136) ; précédemment 2026-11-20, Radioline effacée du site, radio.net à sa place (§135) ; précédemment World Radios : liens posés malgré la langue refusée, Radioline retirée des profils (§134) ; précédemment 2026-11-19, Découvertes : la force de la station plutôt que le manque des autres (§133) ; précédemment 2026-11-18, fermeture de Radioline, fiche radio.net corrigée et règle de source unique des annuaires (§132) ; précédemment 2026-11-14, Découverte aKa Sci Music publiée (§128) ; précédemment relecture juridique de l'article sur l'IA intégrée (§131) ; précédemment transparence sur l'IA dans ce que la radio fabrique (§130) ; précédemment article « Coulisses » sur l'IA préparé, non publié (§129) ; précédemment dix-huitième Découverte préparée, non publiée — aKa Sci Music (§128) ; précédemment dix-septième Découverte — Paul Stone (§127) ; précédemment seizième Découverte — Calum Wood (§126) ; précédemment quinzième Découverte — Jeff Levy (§125) ; précédemment 2026-11-13, quatorzième Découverte — Valérian (§124) ; précédemment 2026-11-12, treizième Découverte — Lakes & Fires (§123) ; précédemment 2026-11-11, nature virtuelle (IA) dite sur Sephra, Deep Rage et Nia Storm (§122) ; précédemment douzième Découverte — Nia Storm (§121) ; précédemment onzième Découverte — Deep Rage (§120) ; précédemment Sephra : genre corrigé (§119) ; précédemment dixième Découverte — Sephra (§118) ; précédemment Roxy Ana en anglais (§117) ; précédemment neuvième Découverte — Roxy Ana (§116) ; précédemment Tree Gees en anglais (§115) ; précédemment huitième Découverte — DJ Next Level (§114) ; précédemment Découvertes visibles en anglais (§113) ; précédemment menu et accueil (§112) ; précédemment Åírös en anglais (§111) ; précédemment septième Découverte — Åírös (§110) ; précédemment 2026-11-05, décision sur l'anglais de Relax, lien permanent dans la barre du haut, signalement Bing sur Relax (alt, isPartOf, llms.txt), article d'annonce prêt (3.3), mentions de la marque (3.4), page du groupe (3.2), lien de groupe (3.1), Search Console (3.6), audit des doublons (3.5), §109.*

