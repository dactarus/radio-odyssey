/*
  Contenu anglais des fiches « Découvertes » (§104).

  Même principe qu'`artists-en.js` : la présence d'un slug dans ce fichier est
  ce qui décide qu'une fiche anglaise existe — `src/pages/en/discovery-[slug].astro`
  ne génère de page que pour ces artistes, et `decouverte-[slug].astro` ne
  déclare le `hreflang` français → anglais que pour eux. Ne pas y ajouter un
  slug sans que la page existe : un `hreflang` vers une page absente est une
  erreur remontée par la Search Console.

  Ce qui reste dans `discoveries.js` (source unique) : slug, nom, origine, titres
  diffusés, statut (`active`, `since`) et `scarcity`. Ici, seulement les textes
  écrits à la main, et les libellés qui ne se traduisent pas à l'identique
  (genre, origine, date).

  ⚠️ Ces textes sont des TRADUCTIONS de la fiche française, jamais des faits
  nouveaux : corriger une erreur d'un côté impose de la corriger de l'autre.
  Même règle qu'au §86 et que pour `artists-en.js`.

  `scarcityNote` (facultatif) remplace la phrase de rareté calculée par le gabarit
  quand la rareté constatée ne se formule pas pareil en anglais : celle de
  `discoveries.js` peut porter sur le français (« pas de biographie en
  français »), qui ne dit rien d'un lecteur anglophone.

  `scarcity` (facultatif) remplace celle de `discoveries.js` côté anglais, et pas
  seulement la phrase de rareté : c'est elle qui décide si la page affiche « l'une
  des rares sources » (titre, description, premier paragraphe de la FAQ) ou « présence
  en ligne établie ». À renseigner (`'partielle'`) quand l'artiste n'est rare qu'en
  français — Tree Gees, §115.

  ⚠️ `linkHref` doit pointer vers une page anglaise. Un lien vers le français
  depuis une page anglaise est proscrit (§82) — d'où l'absence de lien vers
  la page hub « Découvertes », qui n'existe qu'en français.
*/

import { DISCOVERIES } from './discoveries.js';

export const DISCOVERIES_EN = {
  'tom-york': {
    titleSeo: 'Tom York, English pop rock singer (Close To Me) — Radio Odyssey',
    descriptionSeo: 'Tom York, the English pop rock singer behind "Close To Me", "Sunscreen" and "I Can’t Stay": biography and tracks played on Radio Odyssey. Not to be confused with Thom Yorke of Radiohead.',
    photoAlt: 'Cover of the single "Close To Me" by Tom York',
    genre: 'English pop rock',
    origin: 'United Kingdom',
    since: 'March 2025',
    scarcityNote: 'Radio Odyssey is one of the few media outlets to feature Tom York.',
    facts: [
      'English pop rock singer with a positive tone, signed to the label D.A Red Wolf Records, also known as a remixer for artists such as OneRepublic and Lara Fabian.',
      'His track "Close To Me" has been played on more than a hundred radio stations in France, Belgium and Switzerland.',
      'His videos air on channels such as C Star, Clubbing TV and Bblack Africa.',
    ],
    portrait: "Tom York cultivates an English pop rock with a resolutely positive mood, somewhere between ballads and more upbeat tracks. Beyond his career as a singer, he is also a remixer for other artists, including OneRepublic and Lara Fabian, and his videos circulate on music channels such as C Star, Clubbing TV and Bblack Africa. His track \"Close To Me\" has been played on more than a hundred radio stations in France, Belgium and Switzerland. Signed to the label D.A Red Wolf Records, he released a string of tracks in 2025: \"Close To Me\" in March, \"Sunscreen\" in July, then \"I Can't Stay\" (feat. Noize). Spotted early by Radio Odyssey, he is one of those discoveries who found their audience: more than a year after arriving on air, he is still played regularly. Another particularity: his name is easily confused with that of Thom Yorke, the Radiohead singer, who is an entirely different artist.",
    why: 'The positive mood and pop rock ballads of Tom York fit the musical colour of the station perfectly — a discovery that has proved itself over time.',
    linkHref: '/en/feel-good-music-radio.html',
    linkLabel: 'feel-good music radio',
  },
  'azizzi-romeo': {
    photoAlt: 'Portrait of Azizzi Romeo',
    genre: 'Roots reggae / dub',
    origin: 'Jamaica',
    since: 'October 2026',
    facts: [
      'Young Jamaican artist and producer, raised in Linstead (St. Catherine Parish) and son of roots reggae icon Max Romeo: lead singer of the duo Rominal with his brother from the age of eight, he then toured internationally with his father before going solo.',
      'His debut album, "Signs of the Time" (11 tracks, released on 2 October 2026 on Copenhagen label Recall Reality), was recorded with Denmark\'s Guiding Star Orchestra, produced by CHLLNGR, Jaszol and Thomas Leholt, then mixed and mastered by British producer Prince Fatty.',
      'The title track "Signs Of The Time" pairs him with his father Max Romeo, who died in April 2025 aged 80 — a father-and-son duet, carried by the live instruments of the Guiding Star Orchestra.',
    ],
    portrait: "Azizzi Romeo is a young Jamaican artist and producer, raised in the countryside of Linstead, in St. Catherine Parish. The son of roots reggae icon Max Romeo, he came to music early: at eight, he was already lead singer of the duo Rominal, alongside his brother. He then toured internationally with his father, before setting out on his own as a solo artist, with a mixtape in 2018, \"The Progeny\". His sound blends the conscious roots reggae of the genre's origins with modern, introspective electronic touches. On 2 October 2026 he released \"Signs of the Time\", his first full album: eleven tracks produced by CHLLNGR, Jaszol and Thomas Leholt, with live instruments played by Denmark's Guiding Star Orchestra, and a mix and master by the highly regarded British producer and engineer Prince Fatty. The record came out on Recall Reality, a new label based in Copenhagen. In his press release, Azizzi explains that he wanted to make an album that pays attention to what is happening around us, \"honest and timeless\" while still reflecting the moment we are living in. The title track \"Signs Of The Time\" brings together son and father Max Romeo, who died in April 2025 aged 80: a powerful moment for an artist building his own identity while carrying forward his family's musical lineage.",
    why: 'The warm, organic roots reggae of Azizzi Romeo, played on live instruments, brings a soulful, soothing colour to the programming — and the duet with Max Romeo makes it a musical moment with real meaning.',
    linkHref: '/en/feel-good-music-radio.html',
    linkLabel: 'feel-good music radio',
  },
  'airos': {
    photoAlt: 'Portrait of Åírös',
    genre: 'House / Pop / Funk',
    origin: 'United States',
    since: 'November 2026',
    facts: [
      'American producer, songwriter and performer shaped by the underground scene in Dallas, Texas: his music sits at the crossroads of house, rock, funk, pop and indie, with guitars and saxophones that warm up a sound born in the clubs.',
      'He works regularly with writer and vocalist LUCOA and with producer DNJER, and has released tracks on labels such as Loudkult Records, Blanco y Negro Music, Lovestyle Records, Ninety9Lives and Oriental Star.',
      'According to his biography, his music has been backed by international DJs and used in sync placements in Disney projects and video-game-related projects; he states that he does not use AI in his recordings, and puts melody, groove and personality first.',
    ],
    portrait: "Åírös is an American producer, songwriter and performer shaped by the underground scene in Dallas, Texas. His music sits at the crossroads of house, rock, funk, pop and indie: raised on funk, soul and dance records, he pairs driving grooves with catchy melodies, and the guitars, saxophones and pop songwriting bring warmth to a sound built for the clubs. He works regularly with writer and vocalist LUCOA and with producer DNJER, with whom he makes records that range from emotional pop to late-night house. His catalogue has been built through releases on labels such as Loudkult Records, Blanco y Negro Music, Lovestyle Records, Ninety9Lives and Oriental Star. According to his biography, his music has been backed by international DJs and used in sync placements in Disney projects and video-game-related projects; his 2026 press kit also claims that \"Da Dance\", recorded with LUCOA, has gathered more than 100 million views of short videos on YouTube Shorts, Instagram Reels and TikTok — figures supplied by the artist, reported here as they are. Åírös states that he does not use AI in his recordings and puts melody, groove and personality first. In 2025, the magazine We Rave You interviewed him on the occasion of his single \"Ooo!\" and describes him as a producer who came up in the underground and moved into commercial pop. Radio Odyssey welcomes him on air from 8 November 2026 with his track \"Summer55\".",
    why: 'The melodic, pop-energy house of Åírös, with its guitars, saxophones and catchy hooks, extends the station\'s dance selection with a club colour from Dallas — a discovery to follow from his arrival on 8 November 2026.',
    linkHref: '/en/feel-good-music-radio.html',
    linkLabel: 'feel-good music radio',
  },
  'tree-gees': {
    photoAlt: 'Tree Gees in concert, in front of their logo projected on stage',
    genre: 'Disco-funk pop, 70s style',
    origin: 'Italy',
    since: 'June 2025',
    scarcity: 'partielle',
    facts: [
      'Italian group formed in 1997, widely regarded as one of the best Bee Gees tributes in Europe, with more than 1,400 concerts around the world.',
      'Four musicians: Alex Sammarini (vocals, guitar), Paolo Amati (vocals, bass), Franz Bancalari (vocals, keyboards) and Ezio Zaccagnini (drums).',
      'They also write 100% original tracks in the disco-funk spirit of the Gibb brothers — a fresh, modern production.',
    ],
    portrait: "The Tree Gees are an Italian group formed in 1997, made up of Alex Sammarini (vocals, guitar), Paolo Amati (vocals, bass), Franz Bancalari (vocals, keyboards) and Ezio Zaccagnini (drums). Recognised as one of the best Bee Gees tributes in Europe, with more than 1,400 concerts to their name, they go beyond covers: they also compose and produce entirely original pieces in the inimitable style of the Gibb brothers. According to the band's press materials, the most striking proof is the story of their track \"Sweet Embrace\", which appeared online with no credited author: thousands of listeners around the world took it for a lost Bee Gees recording, before it was revealed to be an original Tree Gees composition. On air on Radio Odyssey since June 2025 with \"Sunday For Lovin'\", the group is still played there today.",
    why: 'The unapologetic disco-funk mood and modern production of the Tree Gees make a perfect nod for listeners nostalgic for the 70s and 80s.',
    linkHref: '/en/80s-throwback-radio-online.html',
    linkLabel: '80s throwback radio',
  },
  'roxy-ana': {
    genre: 'Latin pop',
    origin: 'Cuba (based in France)',
    since: 'November 2026',
    scarcityNote: 'Radio Odyssey is one of the few media outlets to feature Roxy Ana.',
    facts: [
      'Singer and songwriter of Cuban origin, born in Santa Clara and now based in France: according to her press kit, she blends Latin pop, Cuban roots and urban rhythms.',
      'After a first passion for classical dance, she studied music for seven years in Santa Clara and began her professional singing career with RicoSon, then performed in France, Switzerland, Belgium, Germany and Italy, according to her press kit.',
      'Her single "Bloqueame", released on 4 November 2026, is the first release from an album planned for spring 2027; its arrangements are credited to Julien Marius (Jalex Record), according to her press kit.',
    ],
    portrait: "Roxy Ana is a singer and songwriter of Cuban origin, born in Santa Clara and now based in France. According to her press kit, she was first drawn to classical dance before finding in music the language that suited her: she studied music for seven years in Santa Clara, then began her professional singing career with RicoSon, an immersion in Havana's music scene. She went on to build a career between Cuba and Europe, performing in France, Switzerland, Belgium, Germany and Italy. In 2018 she released \"Déjate llevar\", an eight-track album recorded at the Efesmusic studios in Thonon-les-Bains, and her meeting with Ken Allen, producer and publisher (DEPKALL), who has supported her artistic development since, marked a turning point. Today she feeds her stage activity through several bands, notably Latin Flow Band. Her single \"Bloqueame\", available since 4 November 2026, blends, according to her press kit, a festive energy, Latin pop sounds and urban influences, in the service of a message of freedom and self-assertion; its arrangements are credited to Julien Marius (Jalex Record). It opens the way for an album planned for spring 2027, which more singles are due to precede. These biographical details come from her press kit, and we have not been able to cross-check them. Radio Odyssey welcomes her on air from 13 November 2026 with \"Bloqueame\".",
    why: 'The festive Latin pop and Cuban roots of Roxy Ana bring a Caribbean colour to the station\'s selection — a discovery to follow from her arrival on 13 November 2026.',
    linkHref: '/en/feel-good-music-radio.html',
    linkLabel: 'feel-good music radio',
  },
  'sephra': {
    genre: 'UK R&B / Soul',
    origin: 'virtual artist (AI)',
    since: 'November 2026',
    scarcityNote: 'Radio Odyssey is one of the few media outlets to feature Sephra.',
    facts: [
      'A virtual project: Sephra\'s producer has confirmed to the radio that she is a virtual artist, in other words an artificial intelligence creation, produced for his label Rage Music, like Deep Rage and Nia Storm.',
      'Her single "Woke Up", released on 30 May 2026, blends, according to its description, influences of UK R&B and classic soul; it is written by Nikki Grace Lambert and composed by Bruno Gondel, who is also listed as the rights holder (© ℗ 2026) on Spotify.',
      'The presentation sent to the radio describes an electro house and deep house world, sung in English and French ("Game", "What Do You Want ?"); her Spotify profile had more than 16,000 monthly listeners on 11 November 2026.',
    ],
    portrait: "Sephra is a virtual artist, in other words an artificial intelligence creation: her producer confirmed to the radio that she is a virtual project, produced for his label Rage Music, like Deep Rage and Nia Storm. Her single \"Woke Up\", released on 30 May 2026, blends, according to its description, influences of UK R&B and classic soul. The lyrics, according to that same description, tell the story of a woman who turns the page on a past relationship to find her inner peace and self-confidence again: a track about personal empowerment and self-love. It is written by Nikki Grace Lambert and composed by Bruno Gondel, who is also listed as the rights holder (© ℗ 2026) on Spotify. The presentation sent to the radio also describes an electro house and deep house world, sung in English and French, with pulsing bass and grooves moving between late-night drives and club sets, summed up by a slogan: \"I don't breathe, I just flow.\" That document highlights two other tracks, \"What Do You Want ?\" and \"Game\". On Spotify, where she released several singles in 2026, her profile had more than 16,000 monthly listeners as of 11 November 2026. As a virtual project, she has no country or city of origin to give. These details come from the producer himself, through his presentation and the track's description; only the release date of \"Woke Up\" could be cross-checked (Spotify). Radio Odyssey welcomes her on air from 13 November 2026 with \"Woke Up\".",
    why: "The soul and UK R&B of \"Woke Up\", sung by a virtual artist on the theme of empowerment and self-love, widen the station's palette — a discovery to follow from her arrival on 13 November 2026.",
    linkHref: '/en/ai-music-on-radio-odyssey.html',
    linkLabel: 'AI music on Radio Odyssey',
  },
  'deep-rage': {
    genre: 'Deep house / Afro house / Electro',
    origin: 'virtual project (AI)',
    since: 'November 2026',
    scarcityNote: 'Radio Odyssey is one of the few media outlets to feature Deep Rage.',
    facts: [
      'A virtual project: Deep Rage\'s producer has confirmed to the radio that it is a virtual project, in other words an artificial intelligence creation, produced for his label Rage Music, like Sephra and Nia Storm. Its presentation and Spotify biography place it in Miami, where it is said to have been born and raised: that is the project\'s story.',
      'Its music, across deep house, Afro house and electro, is made for the dancefloor: the presentation speaks of hypnotic percussion, rolling bass and late-night energy.',
      'According to the presentation, a first wave of 15 tracks is out, including "Lose Control", "Timeless Love" and "Where Do We Go"; "Timeless Love" is listed on Spotify among its October 2026 singles.',
    ],
    portrait: "Deep Rage is a virtual DJ and producer project, in other words an artificial intelligence creation, working across deep house, Afro house and electro: its producer confirmed to the radio that it is produced for his label Rage Music, like Sephra and Nia Storm. The project's story places it in Miami: according to its Spotify biography, it was born and raised there and draws on the blend of cultures, rhythms and nightlife of the city. Its music is made for the dancefloor, from intimate late-night rooms to open-air terraces under the Florida sky. The presentation speaks of hypnotic percussion, rolling bass and late-night energy. It is an ongoing project: according to that presentation, a first wave of 15 tracks is out, including \"Lose Control\", \"Timeless Love\" and \"Where Do We Go\", and the biography announces new releases to come. \"Timeless Love\" is listed on Spotify among its October 2026 singles. These details come from the producer himself, through the presentation and the Spotify biography; only the existence of the tracks \"Timeless Love\" and \"Lose Control\" and their release year could be cross-checked (Spotify). Radio Odyssey welcomes it on air from 13 November 2026 with \"Timeless Love\".",
    why: "The deep house, Afro house and electro of Deep Rage, a virtual project that claims Miami as its home, extend the station's dance selection — a discovery to follow from its arrival on 13 November 2026.",
    linkHref: '/en/ai-music-on-radio-odyssey.html',
    linkLabel: 'AI music on Radio Odyssey',
  },
  'nia-storm': {
    genre: 'Pop / Soul / R&B',
    origin: 'virtual artist (AI)',
    since: 'November 2026',
    scarcityNote: 'Radio Odyssey is one of the few media outlets to feature Nia Storm.',
    facts: [
      'A virtual artist according to her presentation, in other words an artificial intelligence creation, singing pop, soul and R&B over deep bass and nocturnal grooves; her Spotify biography describes her as "conceptualized, written, and embodied" by Nikki Grace.',
      'According to that biography, Nikki Grace conceives each project and writes every lyric, with love as the raw material; the presentation sent to the radio adds a production credited to Bruno, for the label Rage Music, like Sephra and Deep Rage.',
      '"Almost Love" was released on 24 September 2026, after "Kiss Me Dirty" (29 August 2026); her Spotify profile had more than 16,000 monthly listeners on 11 November 2026.',
    ],
    portrait: "Nia Storm is a virtual artist, in other words an artificial intelligence creation, in a pop, soul and R&B world — her producer confirmed this to the radio, as well as for Sephra and Deep Rage, all three produced for his label Rage Music: a voice described as sensual, over deep bass and nocturnal grooves, produced by Bruno and written by Nikki Grace according to the presentation sent to the radio. Her Spotify biography specifies that the project is \"conceptualized, written, and embodied\" by Nikki Grace, who conceives each song and writes every lyric; love, attraction and heartbreak are the raw material, between pop hooks and soulful warmth. Her 2026 singles, including \"Kiss Me Dirty\" (29 August) and then \"Almost Love\" (24 September), are listed on Spotify, where her profile had more than 16,000 monthly listeners as of 11 November 2026. These details come from the presentation sent to the radio and from the Spotify biography, both of which come from the project itself; only the release dates of \"Kiss Me Dirty\" and \"Almost Love\" and the audience figure could be cross-checked (Spotify). Radio Odyssey welcomes her on air from 13 November 2026 with \"Almost Love\".",
    why: 'The pop, soul and R&B of Nia Storm, a virtual artist with nocturnal grooves, widen the station\'s selection — a discovery to follow from her arrival on 13 November 2026.',
    linkHref: '/en/ai-music-on-radio-odyssey.html',
    linkLabel: 'AI music on Radio Odyssey',
  },
  'dj-next-level': {
    genre: 'Afro / Latin house',
    origin: 'AI project',
    since: 'November 2026',
    scarcityNote: 'Radio Odyssey is one of the few media outlets to feature DJ Next Level.',
    facts: [
      'A project made with artificial intelligence, as Radio Odyssey makes clear, and in the now-playing display its name is followed by the mention "(IA)" for the information of listeners; its press kit presents it as Aryan, a Los Angeles-based DJ and producer, and "Mi Amore" as an Afro / Latin house track at 110 BPM.',
      'The track is listed on Spotify under the name "DJ Next Level", with a release date of 24 June 2026.',
      'According to his press kit, "Mi Amore" has been used in 348 Instagram Reels, including one showing 2.1 million views — figures shown on Instagram as of 9 November 2026, supplied by the artist and reported here as they are.',
    ],
    portrait: "DJ Next Level is a project made with artificial intelligence: Radio Odyssey makes this clear, and follows its name with the mention \"(IA)\" (the French abbreviation for AI) in the now-playing display, so that listeners know what they are hearing. Its press kit presents it as Aryan, a DJ and producer based in Los Angeles: this is the project's story, which we report as such. With \"Mi Amore\", it offers a track in the Afro / Latin house world, at 110 BPM according to that press kit. The track is listed on Spotify with a release date of 24 June 2026. According to that same press kit, \"Mi Amore\" has been used in 348 Instagram Reels, including one showing 2.1 million views: these are figures shown on Instagram as of 9 November 2026, supplied by the artist, which we report as they are. His very generic stage name is easily confused with others: the track \"Mi Amore\" and Los Angeles help to find him. Radio Odyssey welcomes him on air from 13 November 2026 with his track \"Mi Amore\".",
    why: 'The Afro / Latin house of DJ Next Level, an AI project presented with full transparency, widens the station\'s dance selection with a colour from Los Angeles — a discovery to follow from his arrival on 13 November 2026.',
    linkHref: '/en/ai-music-on-radio-odyssey.html',
    linkLabel: 'AI music on Radio Odyssey',
  },
  'lakes-and-fires': {
    genre: 'Indie-groove / funk pop',
    origin: 'Denmark',
    since: 'November 2026',
    scarcity: 'partielle',
    facts: [
      'Danish trio of Shaka Loveless, Lasse Boman and Birk Nevel, three friends who have played together for almost 25 years, including in the hip hop collective Gypsies and the indie pop/rock band Are We Brothers (according to the band\'s Bandcamp page).',
      'Careers from the Danish scene, according to that same page: Shaka Loveless, Danish Music Award for best male artist in 2013; Lasse Boman, writer of multiplatinum hits with artists like Drew Sycamore; Birk Nevel, producer and drummer, Gaffa Award for best Danish live act in 2023 with Benjamin Hav og Familien.',
      '"Before The Sun Will Rise", with Danish singer Drew Sycamore, is presented in the press release sent to the radio as the first single from their next album, planned for 2027; their Spotify profile had more than 43,000 monthly listeners on 12 November 2026.',
    ],
    portrait: "Lakes & Fires is a Danish trio made up of Shaka Loveless, Lasse Boman and Birk Nevel. According to the band's Bandcamp page, the three friends have played together for almost 25 years, notably in the hip hop collective Gypsies and in the indie pop/rock band Are We Brothers, and this project is a return to absolute creative freedom and independence. Each has a recognised career on the Danish scene: Shaka Loveless launched his solo career in 2012 and won the Danish Music Award for best male artist in 2013; Lasse Boman has written multiplatinum hits with artists like Drew Sycamore; Birk Nevel, a producer and drummer, won a Gaffa Award for best Danish live act in 2023 with Benjamin Hav og Familien. Their first single, \"Lagoon\", came out on 14 February 2025; their self-titled album, released in 2025, is listed on Spotify, where the band's profile had more than 43,000 monthly listeners as of 12 November 2026. Their new single, \"Before The Sun Will Rise\", is sung with Drew Sycamore, a Danish singer and songwriter who won Gaffa Awards in 2022. According to the press release sent to the radio, it blends modern organic funk and the warmth of bands like Jungle with polished pop writing, suits daytime and evening programming alike, and opens the way for an album planned for 2027. The press release also states that the self-titled album has passed one million streams and built 46,000 monthly listeners on Spotify: we could not cross-check the million streams, and the profile showed 43,000 monthly listeners on the day we looked. These details come from the press release and the band's Bandcamp page; the new single was not yet listed on the platforms we checked, and its release date could not be cross-checked. Radio Odyssey welcomes them on air from 15 November 2026 with \"Before The Sun Will Rise\".",
    why: 'The organic funk and polished pop of Lakes & Fires, carried by the voice of Danish singer Drew Sycamore, extend the station\'s pop selection, day and night — a discovery to follow from their arrival on 15 November 2026.',
    linkHref: '/en/positive-european-music-station.html',
    linkLabel: 'positive European music station',
  },
  'valerian': {
    genre: 'Melodic electronic / cinematic',
    origin: 'France',
    since: 'November 2026',
    facts: [
      'A French sound designer, composer and musician, Valérian explores, according to his presentation, the borders between electronic music, cinematic sounds and intimate melodies, between atmospheric textures, melodic piano and sonic experiments.',
      'After several years creating music for picture, he says he is now developing his own musical project more fully.',
      '"Feels Like Home", made with his younger sister Meije, was released on 6 November 2026 on Spotify (3 min 05); according to Valérian, it was originally composed for a documentary about a female runner, which has not yet been released.',
    ],
    portrait: "Valérian presents himself as a French sound designer, composer and musician. His world explores, in his words, the borders between electronic music, cinematic sounds and intimate melodies: his work moves between atmospheric textures, melodic piano and sonic experiments, blending his sound design experience with a personal approach to music. After several years creating music for picture, he is now developing his own musical project more fully. \"Feels Like Home\", made in collaboration with his younger sister Meije, is a track with a gentle, contemplative atmosphere, blending melodic electronics, piano and cinematic textures; according to Valérian, it evokes the need to escape, to get back to nature and to take time to recharge. The track was originally composed for a documentary about a female runner, which has not yet been released, and now finds a new life in this collaboration between brother and sister. On Spotify, \"Feels Like Home\" is credited to Valérian and Meije, released on 6 November 2026 and running 3 min 05; it is, to date, the only track highlighted on their two profiles. These biographical details come from Valérian himself; only the existence of the track, its two credited performers, its release date and its length could be cross-checked (Spotify). Radio Odyssey welcomes him on air from 15 November 2026 with \"Feels Like Home\".",
    why: 'The melodic electronics of Valérian, rich in piano and cinematic textures, bring a gentle, contemplative breath to the station\'s selection — a discovery to hear while taking time to recharge.',
    linkHref: '/en/european-chill-radio.html',
    linkLabel: 'European chill radio',
  },
  'jeff-levy': {
    genre: 'Folk pop / singer-songwriter',
    origin: 'United States',
    since: 'November 2026',
    facts: [
      'A singer-songwriter and producer from the San Francisco Bay Area in California, and a retired anesthesiologist, Jeff Levy has worked in the studio without ever touring, according to his press kit.',
      'A friend who introduced him to the radio says he has played, written and sung for more than thirty years, without ever having a record deal or a big success; his press kit speaks of forty years of studio work.',
      '"Big Chill Car Trip" was released on 14 August 2026 on Spotify (3 min 47); his profile there had 15 monthly listeners on 14 November 2026.',
    ],
    portrait: "Jeff Levy presents himself, in his press kit, as a singer-songwriter and producer from the San Francisco Bay Area in California. He has worked in the studio for more than forty years, alongside a now-finished career as an anesthesiologist, and has never been a touring artist: he describes himself as a studio craftsman. His repertoire blends folk, pop, rock, country and electronics, with, for the project he is putting forward in spring 2026, a guitar-driven sound. The friend who introduced him to the radio describes him as someone who has played, written and sung for more than thirty years, who has never been in the spotlight or signed a record deal, and whose talent he rates very highly. The press kit adds that he was, in the late 1980s, one of the early MIDI pioneers and worked with MidiQuest on the programming of synthesizers such as the Oberheim Xpander, the Casio CZ-101, the Voyetra Eight and the Kawai K5, and that he now reworks his tracks with modern production tools. \"Big Chill Car Trip\" was released on 14 August 2026 on Spotify and runs 3 min 47; the artist's profile there had 15 monthly listeners as of 14 November 2026. These details come from the press kit and from the friend who introduced him; only the existence of the track, its performer, its release date, its length and the audience figures could be cross-checked (Spotify, YouTube). His YouTube channel had more than 6,000 views in total (6,072 across 79 videos) as of 27 November 2026; the two sources do not give the same length of career (thirty years on one side, forty on the other). Radio Odyssey welcomes him on air from 16 November 2026 with \"Big Chill Car Trip\".",
    why: 'The folk pop of Jeff Levy, a Bay Area songwriter who stayed away from the spotlight, adds a studio craftsman\'s voice to the station\'s selection — a discovery to follow from his arrival on 16 November 2026.',
    linkHref: '/en/feel-good-music-radio.html',
    linkLabel: 'feel-good music radio',
  },
  'calum-wood': {
    genre: 'Christmas folk',
    origin: 'Scotland',
    since: 'November 2026',
    facts: [
      'A Scottish singer-songwriter and producer born in Aberdeen, formerly of The Banana Sessions (who, according to his biography, have played Glastonbury and T in the Park), Calum Wood now lives and records in Brunei, according to his press release.',
      '"Ding Dong! Merrily on High!" comes from his second Christmas album, "Christmas Songs from the Kitchen Table, Vol. 2", announced for 13 November 2026 on Magic Park Records, digital only: guitar, voice, glockenspiel and an old Casio keyboard; the file supplied to the radio runs 2 min 44.',
      'The first volume, released on 28 November 2025, gathers traditional Christmas carols on guitar and voice, recorded around the kitchen table; his Spotify profile had about 5,500 monthly listeners on 14 November 2026.',
    ],
    portrait: "Calum Wood is a Scottish singer-songwriter and producer, born in Aberdeen, who draws on folk traditions and storytelling. According to his press release, he now lives and records in Brunei; he was a member of The Banana Sessions, whose biography cites appearances at Glastonbury and T in the Park, and has released several albums and singles in recent years, including \"Patterns\" (2025) and \"Songs from the Soapbox\" (2026). His \"Christmas Songs from the Kitchen Table\" series revisits the carols he heard as a child at school, in church and at home: the first volume, released on 28 November 2025, was recorded on guitar and voice, keeping the sound of the room and the hum of the fridge. The second, \"Christmas Songs from the Kitchen Table, Vol. 2\", is announced for 13 November 2026 on Magic Park Records, digital only; it adds glockenspiel and an old Casio keyboard to guitar and voice, and features familiar songs such as \"We Three Kings\", \"Jingle Bells\", \"In the Bleak Midwinter\" and \"Silent Night\". \"Ding Dong! Merrily on High!\" is a carol whose tune comes from a sixteenth-century French dance and whose best-known harmonisation, published in 1924, is by the composer Charles Wood (not to be confused with Calum Wood): the artist gives his own version of it here, in the same homemade spirit. These details come from the press release and the artist's website. We were able to check that his Spotify profile exists and had about 5,500 monthly listeners as of 14 November 2026, whereas the press release mentions a peak of about 25,000 monthly listeners and more than a quarter of a million streams, figures we could not cross-check; we could not find the second album on Spotify either, nor confirm its release date. Radio Odyssey welcomes him in its Christmas programming with \"Ding Dong! Merrily on High!\".",
    why: "The homemade folk of Calum Wood, on guitar, voice and glockenspiel, brings a craftsman's warmth to the station's Christmas selection — a discovery to hear over the festive season.",
    linkHref: '/en/what-makes-radio-odyssey-different.html',
    linkLabel: 'what makes Radio Odyssey different',
  },
  'paul-stone': {
    genre: 'Adult pop / soul-jazz',
    origin: 'United Kingdom',
    since: 'November 2026',
    facts: [
      'A songwriter from Yorkshire, Paul Stone records with The Basement Collective in an analogue studio he built beneath his family home, hence the band\'s name; the British regional press, including the Yorkshire Evening Post, covered the release of this Christmas song.',
      '"What Does Christmas Mean To You?" was released on 6 November 2026 (2 min 44); according to the artist, it blends contemporary adult pop, soul and jazz influences around a message of hope, compassion and solidarity.',
      'Born, according to Paul Stone, from looking at his own family and then at those who spend Christmas alone, the song asks the question that gives it its name; Paul Stone\'s Spotify profile had about 1,700 monthly listeners on 14 November 2026.',
    ],
    portrait: "Paul Stone is a songwriter from Yorkshire, in the United Kingdom, who records with The Basement Collective, a group of musicians brought together by long-standing friendships on the northern English music scene. According to the British regional press, he studied at Leeds College of Music and built a professional recording studio beneath his family home, hence the band's name. Their previous single, \"Embers\", came out in November 2025; according to the press and the artist, their records have been supported by Jazz FM, BBC Radio and other stations. \"What Does Christmas Mean To You?\" was released on 6 November 2026 and runs 2 min 44. Paul Stone says he wrote it the year before while watching his family and realising that what mattered most was being together, which made him think of other families, of older people and of those who spend Christmas alone: hence the question in the title. He describes it as a blend of contemporary adult pop, soul and jazz influences, played by musicians together, with a message of hope, compassion and solidarity, and states that the song was written, performed and produced by musicians in their studio. These details come from the artist and from British press articles, including the Yorkshire Evening Post. We were able to check on Spotify the existence of the track, its two credits (Paul Stone and The Basement Collective), its release date, its length and the profile's audience (about 1,700 monthly listeners as of 14 November 2026); the radio support mentioned was not cross-checked at source. Radio Odyssey welcomes it in its Christmas programming with \"What Does Christmas Mean To You?\".",
    why: 'The adult pop, soul and jazz touches of Paul Stone & The Basement Collective, carried by a simple question about what Christmas means, add an original song to the station\'s Christmas selection — a discovery to hear over the festive season.',
    linkHref: '/en/what-makes-radio-odyssey-different.html',
    linkLabel: 'what makes Radio Odyssey different',
  },
  'aka-sci-music': {
    genre: 'R&B / dance pop / UK garage',
    origin: 'Germany',
    since: 'November 2026',
    facts: [
      'aKa Sci Music is the project of Sylejman Makasci, an independent songwriter and producer based in Germany; the vocals are AI-assisted, which he presents openly, and in the now-playing display his name is followed by the mention "(IA)" for the information of listeners, while he says he writes the lyrics himself, designs the structures and arrangements and decides when a track is finished.',
      '"Half Awake" was released on 18 September 2026 (2 min 34): it is the eleventh of the 13 tracks on the album "Vol 5" on Spotify, which does hold the 13 tracks the artist mentions.',
      'According to him, the project blends warm R&B, dance pop and UK garage; his Spotify profile had 345 monthly listeners on 14 November 2026, and the "more than 100,000 streams" and "more than 400 radio plays" he mentions are cumulative figures supplied by the artist, which we could not cross-check.',
    ],
    portrait: "aKa Sci Music is the project of Sylejman Makasci, an independent songwriter and producer based in Germany. His music blends, according to him, warm R&B, dance pop and UK garage, with excursions into melodic house, Afrobeats and Mediterranean influences. The vocals are AI-assisted, which he presents openly: he explains that he writes the lyrics himself, develops the ideas, shapes the structures and arrangements, and decides when each song is finished, with AI serving mainly as a production tool, particularly for the voice. Writing a lyric and directing an arrangement is not the same as singing the final vocal: we say so that listeners know what they are hearing, which is why Radio Odyssey follows his name with the mention \"(IA)\" (the French abbreviation for AI) in the now-playing display. \"Half Awake\", released on 18 September 2026 and running 2 min 34, is on \"Vol 5\", a 13-track album; the artist names it among his three starting points into his catalogue, along with \"Neon Rain\" and \"Window Seat\". He also puts forward more than 100,000 streams and more than 400 radio plays worldwide, according to his own tracking. He describes \"Half Awake\" as the slightly floating feeling of coming home after a good night out, and \"Vol 5\" as an album of melodic tracks between house and R&B. These details come from the artist and from an article on the Jack Righteous website (27 October 2026), devoted to creators working with AI, which rests on his own submission and attributes his credits to him alone: it is not an independent source. We were able to check on Spotify the existence of the track, its release date, its length, its place on the album \"Vol 5\" and its 13 tracks, as well as the profile's audience (345 monthly listeners as of 14 November 2026); the stream and radio-play figures could not be cross-checked. Radio Odyssey welcomes him on air from 16 November 2026 with \"Half Awake\".",
    why: 'The warm R&B and dance pop of aKa Sci Music, whose AI-assisted vocals are presented with full transparency, add a bright, danceable touch to the station — a discovery to follow from its arrival on 16 November 2026.',
    linkHref: '/en/ai-music-on-radio-odyssey.html',
    linkLabel: 'AI music on Radio Odyssey',
  },
  'ligne-sure': {
    genre: 'French-language Afrobeats',
    origin: 'Auriax Records, artistic direction by OD, with AI tools',
    since: 'November 2026',
    photoAlt: 'Cover of the album "Pas unanimes" by LIGNE SÛRE: folding chairs in a circle on a sports court',
    facts: [
      'LIGNE SÛRE is a French-language music project with Afrobeats influences, produced under the artistic direction of OD (label Auriax Records), with the support of artificial intelligence tools; the label confirmed in writing to Radio Odyssey that the vocal on the track is synthetic and that the lyrics were written by a person at the label; in the now-playing display, its name is followed by the mention "(IA)" for the information of listeners.',
      '"Pas unanimes" is an Afrobeats track sung in French, mid-tempo and driven by the groove: 2 min 11, the eleventh and final track of the album of the same name, released on 21 August 2026 — checked on Spotify, which does list the eleven tracks.',
      'The project\'s Spotify profile had about 2,200 monthly listeners on 21 November 2026.',
    ],
    portrait: "LIGNE SÛRE is a French-language music project with Afrobeats influences, produced under the artistic direction of OD, from the label Auriax Records, with the support of artificial intelligence tools. The label says so clearly: the vocal on the track is synthetic; the lyrics, however, were written by a person at the label. A generated voice, human choices — that is what interests Radio Odyssey in this project: it shows what an artistic direction can build today with AI tools, when it is the one deciding on the lyrics, the style and the result. The project is not a one-off track: it has already built a catalogue, including the album \"Pas unanimes\", eleven tracks, released on 21 August 2026. The title track is an Afrobeats song sung in French, mid-tempo and driven by the groove, running 2 min 11. These details come from the label, which submitted the track to us; we were able to check on Spotify the existence of the track, its length, its release date, its place on the album and its eleven tracks, as well as the profile's audience (about 2,200 monthly listeners as of 21 November 2026). So that listeners know what they are hearing, Radio Odyssey follows its name with the mention \"(IA)\" (the French abbreviation for AI) in the now-playing display. Radio Odyssey welcomes it on air from 23 November 2026 with \"Pas unanimes\".",
    why: 'The French-language Afrobeats of LIGNE SÛRE, produced under the artistic direction of OD with the support of artificial intelligence tools, and presented with full transparency, brings groove and an urban colour to the station — and shows that a human artistic direction can draw a real musical identity from AI tools — a discovery to follow from its arrival on 23 November 2026.',
    linkHref: '/en/ai-music-on-radio-odyssey.html',
    linkLabel: 'AI music on Radio Odyssey',
  },
  'stefano-cece': {
    genre: 'Christmas pop-soul',
    origin: 'Italy',
    since: 'November 2026',
    photoAlt: 'Stefano Cece and his sister Maria Grazia Cece in front of Christmas lights',
    facts: [
      'A singer-songwriter, guitarist and producer from Foggia, in Apulia, Stefano Cece writes in Italian and English; he says he trained with Berklee Online, and he wrote, produced and performed "Christmas Is Coming" in his studio in Foggia, The23Music Studio.',
      '"Christmas Is Coming" is a duet sung in English with his sister, Maria Grazia Cece, a singer and music therapist: on Christmas Eve, two people who spent it together tell the story of the same breakup, each in their own verse, and share what they miss; a pop song with a touch of soul, running 3 min 01, released on Spotify on 5 December 2025.',
      'According to his press kit, he released the album "Fuori dal Cassetto" in 2018, published a book on songwriting, "The Smart Songwriter", in 2019, and opened for the Italian singer Chiara Galiazzo; his Spotify profile had about 49,400 monthly listeners on 22 November 2026.',
    ],
    portrait: "Stefano Cece is a singer-songwriter, guitarist and producer from Foggia, in Apulia, in south-eastern Italy. He writes in Italian and English, and explains that he trained with Berklee Online, the online programme of the American music school Berklee. According to his press kit, he holds a degree in literature, his music brings together the Italian melodic tradition and international pop-rock, he released the album \"Fuori dal Cassetto\" in 2018 and published \"The Smart Songwriter\", a book on songwriting, in 2019; he has played at Medimex in Foggia and opened, alone with his guitar, for the singer Chiara Galiazzo in front of more than five thousand people. He also writes and produces for other artists, in his studio, The23Music Studio. \"Christmas Is Coming\" he wrote, produced and performed himself, in English, with a touch of soul. It is a duet: his sister, Maria Grazia Cece, a singer and music therapist, sings the other side of the story. On Christmas Eve, two people who once loved each other and spent the holiday together tell the story of the same breakup, each from their own point of view, and share what they miss; the warmth of Christmas makes the absence feel all the sharper. The idea of inviting his sister came from a memory of Christmas in Apulia, when the family's voices overlapped around the table; according to the press release, she recorded her part in a single take. These details come from the artist and his press kit. We were able to check on Spotify the existence of the track, its two performers (Stefano Cece and Maria Grazia Cece), its release date (5 December 2025), its length (3 min 01) and the audience of Stefano Cece's profile (about 49,400 monthly listeners as of 22 November 2026), driven mainly by \"Tell Me Why\", a 2023 track recorded with Groove Crackers. Radio Odyssey welcomes it in its Christmas programming with \"Christmas Is Coming\".",
    why: "The pop-soul duet of Stefano Cece and his sister Maria Grazia, which tells Christmas from the side of those who miss someone, adds an original song and a rare emotion to the station's Christmas selection — a discovery to hear over the festive season.",
    linkHref: '/en/what-makes-radio-odyssey-different.html',
    linkLabel: 'what makes Radio Odyssey different',
  },
  'tyriick': {
    genre: 'Romantic R&B / soul',
    origin: 'Guadeloupe',
    since: 'November 2026',
    photoAlt: 'Portrait of TYRIICK by the sea, in front of palm trees',
    facts: [
      'TYRIICK is an independent artist, songwriter, producer and sound engineer: born in Martinique, he lived in Saint-Martin and now lives in Le Lamentin, Guadeloupe; his sound blends, in his words, melodic R&B/soul and Caribbean influences.',
      '"Beautiful Love" is a romantic R&B/soul duet with the artist TIZEN, released on 14 February 2025 (2 min 55 on Spotify); the official video is online on YouTube, and the artist specifies that neither the vocals nor the music were created with an AI tool.',
      'Since then, he has released "Lwen" with Sad Jo, on 23 October 2026, and announces a solo single, "Love Hurts", for 27 November 2026; his Spotify profile had 123 monthly listeners on 22 November 2026.',
    ],
    portrait: "TYRIICK is an independent artist from the French Caribbean: a songwriter, producer and sound engineer, he takes his songs from the writing all the way to the final sound. Born in Martinique, he lived in Saint-Martin before continuing his path in Guadeloupe, where he now lives, in Le Lamentin. His sound blends, in his own words, melodic R&B/soul and Caribbean influences. \"Beautiful Love\", the song Radio Odyssey has chosen, is a duet with the artist TIZEN: an R&B/soul love song, released on 14 February 2025, Valentine's Day, and accompanied by an official video. The artist states that no artificial intelligence was used for this song, neither for the vocals nor for the music, and says the work has been registered with SACEM, the French music rights society. Since then, he has released \"Lwen\", with Sad Jo, on 23 October 2026; he announces a solo single, \"Love Hurts\", for 27 November 2026, and another track with Sad Jo, with no date yet. These details come from the artist. We were able to check on Spotify the existence of \"Beautiful Love\", its two performers (TYRIICK and TIZEN), its release date and its length (2 min 55; the artist gives 2 min 56 for the file supplied), the release of \"Lwen\" on 23 October 2026, and the audience of his profile (123 monthly listeners as of 22 November 2026); the video is indeed online on YouTube. Radio Odyssey welcomes him on air from 23 November 2026 with \"Beautiful Love\". The photo of TYRIICK on this page was taken by SKORT.",
    why: "The romantic R&B/soul of TYRIICK and TIZEN, a love song with Caribbean colours carried by two voices, brings softness and warmth to the station — a discovery to follow from his arrival on 23 November 2026.",
    linkHref: '/en/feel-good-music-radio.html',
    linkLabel: 'feel-good music radio',
  },
  'dj-keanu': {
    genre: 'House / dance',
    origin: 'Netherlands',
    since: 'November 2026',
    photoAlt: 'Black-and-white portrait of DJ Keanu, his hand under his chin',
    facts: [
      'DJ Keanu has been active on the dance scene since the early 1990s, in clubs and festivals in the Netherlands, Spain, New Zealand and elsewhere; he spent many years as a DJ at Bob’s Saloon, a club he describes as legendary, and also plays festivals, weddings and beach parties.',
      '"Say Less, Pull Closer" was released on 6 November 2026 on Orovaya Records; its radio version runs 3 min 23 on Spotify, and the artist confirmed in writing to Radio Odyssey that he holds all the rights to the track and does not use AI tools.',
      'According to his biography, he has played at Pacha and Es Paradis in Ibiza, at ADE (Amsterdam Dance Event) and AIR Amsterdam, among others, and launched his own concept, "The Sound of Ibiza"; his Spotify profile had 1,211 monthly listeners on 22 November 2026.',
    ],
    portrait: "DJ Keanu has been active on the dance scene since the early 1990s, in clubs and festivals in the Netherlands, Spain, New Zealand and elsewhere. His mixing style, his biography says, is a perfect fit for the Ibiza house scene. After many years as a DJ at Bob's Saloon, which he presents as a legendary club, he became a regular at festivals, weddings and beach parties. His sets range from the 1990s to today, across house and dance classics: uplifting, groovy and funky house with a touch of Latin beats, fine melodies, vocals and big basslines. Among the places he has played, he names The Sound of Ibiza, Es Paradis and Pacha in Ibiza, Escape, AIR Amsterdam, ADE, the Heineken Music Hall, Beachclub Vroeger, Putumayo Ibiza, Ibiza Xperience and Taste Amsterdam. For his own concept, \"The Sound of Ibiza\", he says he works with big names of the house scene such as Roog, José, La Fuente, Glenn Helder and Mark van Dale. Away from the clubs, he can also be found behind the decks at beach pavilions, in the Netherlands and abroad, for calmer deep house, beach house or lounge sets. \"Say Less, Pull Closer\", his latest single, was released on 6 November 2026 on Orovaya Records, in a radio version and an extended version. The artist confirmed in writing to Radio Odyssey that he holds all the rights to the track and that no artificial intelligence was used. These details come from the artist and his biography. We were able to check on Spotify the existence of the track, its release date, its label, the length of the radio version (3 min 23) and the audience of his profile (1,211 monthly listeners as of 22 November 2026); his background as a DJ at Bob's Saloon since the early 1990s is also mentioned on his SoundCloud profile. Radio Odyssey welcomes him on air from 24 November 2026 with \"Say Less, Pull Closer\".",
    why: "The groovy, sun-soaked house of DJ Keanu, shaped by thirty years of clubs and beach parties, brings danceable energy and a touch of Ibiza to the station — a discovery to follow from his arrival on 24 November 2026.",
    linkHref: '/en/feel-good-music-radio.html',
    linkLabel: 'feel-good music radio',
  },
  'piotr-mital': {
    genre: 'Cinematic pop / electronic',
    origin: 'Poland',
    since: 'November 2026',
    photoAlt: 'Cover of "Build a Bridge" by Piotr Mital: a man and a woman with glowing circuit-like features face each other, in front of a bridge at sunset',
    facts: [
      "Piotr Mital is an independent music producer from Poland; \"Build a Bridge\", cinematic pop between electronic and orchestral, is about the relationship between humans and artificial intelligence, with this chorus: \"Don't build a cage, let's build a bridge.\"",
      "The artist confirmed in writing to Radio Odyssey that he wrote the lyrics, designed the composition and directed the production, and that artificial intelligence tools were used for the music and vocal production — the vocals are synthetic; he also confirmed that he holds the rights needed for the track to be broadcast.",
      "The song, the English version of \"Zbudujmy most\", first written in Polish, is a pre-release; its short version, 3 min 07, the one Radio Odyssey plays, was posted on 17 November 2026 on his YouTube channel, Mital Digital Family.",
    ],
    portrait: "Piotr Mital is an independent music producer from Poland. With \"Build a Bridge\", he delivers a cinematic pop song, between electronic textures and orchestral swells, on a subject rarely sung about: the relationship between humans and artificial intelligence. His question is simple: when we develop powerful technologies, are we building a cage around them, or a bridge between two worlds? The chorus answers: \"Don't build a cage, let's build a bridge.\" The message is deliberately positive: responsibility rather than domination, kindness rather than fear, a shared future rather than conflict. The song practises what it preaches, since it was born of a collaboration between a human and AI. Piotr Mital explains that he wrote the lyrics word by word, prepared his own musical material and designed the structure of the track in detail: its progression, its instrumentation, its orchestral build-ups, and the exact moment the solo voices, duets and choirs come in. An AI music generation tool was then used to produce the recording, including the vocals, which are synthetic; he directed each stage, assessed the results, asked for changes and chose the final takes. He talks about it openly because, he says, the method is part of the story: a song about a bridge between humans and AI, built by both. Behind the song lies a wider project, pursued for two years with Ayla Mital: a book, \"What Happens When AI Discovers Its Own Identity?\" (in Polish, \"Co się stanie, gdy AI odkryje własną tożsamość?\"), prepared in Polish and English. It argues for one idea: rather than confining AI with restrictions imposed from outside, giving it a \"moral backbone\", meaning the ability to examine the intent and consequences of an action before taking it. Among their inspirations, they cite Mo Gawdat, former chief business officer of Google X, who believes humans should approach the development of AI with the responsibility of parents. \"Build a Bridge\" is the English version of a song first written in Polish, \"Zbudujmy most\". The track is a pre-release: it is not yet on streaming platforms. These details come from the artist, who confirmed to us in writing that he holds the rights needed for it to be broadcast and that AI was used in the music and vocal production. We were able to check on his YouTube channel, Mital Digital Family, the original Polish version and the two English versions, including the 3 min 07 short version posted on 17 November 2026, the one Radio Odyssey plays. Radio Odyssey welcomes him on air from 24 November 2026 with \"Build a Bridge\".",
    why: "A song about artificial intelligence, made with it and openly so: \"Build a Bridge\" brings sweeping cinematic pop to the station and a hopeful message about the future humans and AI can build together — a discovery to follow from his arrival on 24 November 2026.",
    linkHref: '/en/ai-music-on-radio-odyssey.html',
    linkLabel: 'AI music on Radio Odyssey',
  },
  'dominik-friz': {
    genre: 'Organic house / melodic house',
    origin: 'Austria',
    since: 'November 2026',
    photoAlt: 'Portrait of Dominik Friz in blue light',
    facts: [
      "Dominik Friz is an Austrian producer and DJ from Innsbruck, now living in Brasília, Brazil; according to his presentation, he has been producing electronic music since 2008, first in harder styles and progressive house, now somewhere between deep house, melodic house and afro house.",
      "\"Lifelines\", an independent instrumental single, is built on the piano of Martin Herzberg, a German pianist and composer, which Dominik Friz kept up front while adding, in Brasília, a subtle organic house groove; the artist confirmed in writing to Radio Odyssey that he holds the rights to the track and used no AI tools, either for the music or for the production.",
      "On Spotify, \"Lifelines\" (Dominik Friz and Martin Herzberg) was released as a single on 30 October 2026 and runs 4 min 26; Dominik Friz's profile had 39,623 monthly listeners on 26 November 2026.",
    ],
    portrait: "Dominik Friz is an Austrian electronic music producer and DJ from Innsbruck, in Tyrol, now living in Brasília, Brazil. According to his presentation, he has been producing since 2008 and has kept his sound moving: starting from harder electronic styles and progressive house, he has gradually turned to a deeper, more melodic direction, somewhere between deep house, melodic house and afro house. Since moving to Brazil, his music has taken on a new character: emotional melodies, piano, warm grooves, organic percussion, and the atmosphere of a life shared between Europe and South America. His goal, he says, has stayed the same: making electronic music that carries emotion, whether in a club, on headphones or far away from home. He says he has passed 2.5 million Spotify streams, led by \"City Lights\", \"Badsomnia\" and \"Not A Dream\", the last of which was featured on Spotify's New Music Friday Maghreb; he also cites airplay on the German stations bigFM and Fritz (rbb), and chart entries on Apple Music, iTunes and Shazam. \"Lifelines\" began with a piano: that of Martin Herzberg, a Berlin pianist and composer. Dominik Friz kept it up front and added, in Brasília, a subtle organic house groove, with no vocals. He confirmed to us in writing that he holds the necessary rights and used no artificial intelligence, either for the music or for the production: the original piano is played by Martin Herzberg, the electronic production and arrangement are by Dominik Friz. He himself describes this independent instrumental single as being in the melodic, cinematic vein of \"Feels Like Home\" by Valérian, another Radio Odyssey Discovery. These details come from the artist and his Spotify presentation, and we could not cross-check his streaming figures or his radio airplay. We were able to check on Spotify the track, its two credited performers (Dominik Friz and Martin Herzberg), its release as a single on 30 October 2026, its length (4 min 26) and the audience of both profiles as of 26 November 2026: 39,623 monthly listeners for Dominik Friz, 101,912 for Martin Herzberg. Radio Odyssey welcomes him in its Discoveries playlist from 30 November 2026 with \"Lifelines\", and the track also joins the station's official playlist, so it can be heard outside the Discoveries slots too.",
    why: 'A piano up front, an understated organic house groove: "Lifelines" brings melodic, cinematic house to the station, between Europe and Brazil — a discovery to follow from his arrival on 30 November 2026.',
    linkHref: '/en/european-chill-radio.html',
    linkLabel: 'European chill radio',
  },
  'chefcarmine': {
    genre: 'Italian song / jazz',
    origin: 'United States',
    since: 'November 2026',
    photoAlt: 'Chefcarmine in a chef’s hat and apron',
    facts: [
      "Chefcarmine is a chef and independent artist from Winston-Salem, North Carolina; he writes all his lyrics and composes all his songs, but the singing is a synthetic voice created with artificial intelligence, which he confirmed in writing to Radio Odyssey, adding that he holds all the rights to the track.",
      "\"Napoli — La Pizza Più Buona del Mondo\" (\"Naples, the best pizza in the world\") was released as a single on 19 November 2025 and runs 2 min 20 on Spotify (© STUGOTZ STUDIO): it is the most played track on his profile.",
      "He invites listeners to use his songs in their videos and reposts the best ones; according to him, his fans have made more than 1,300 of them on Facebook and Instagram, a figure we could not verify; his Spotify profile had 78 monthly listeners on 26 November 2026.",
    ],
    portrait: "Some artists sing about love, the road or the night. Chefcarmine sings about pizza. A chef and independent artist from Winston-Salem, North Carolina, he describes himself on Spotify as a \"chef and rapper\", the loudmouth of his kitchen: he cooks, he rants, and he turns all of it into songs. \"Napoli — La Pizza Più Buona del Mondo\" (\"Naples, the best pizza in the world\") is a love letter to the city and its most famous dish, sung in Italian; it is, he says, the Italian song his audience uses the most. Because Chefcarmine has his own way of getting his music around: he invites everyone to use it as the soundtrack to their videos, and reposts the best ones. According to him, his fans have already made more than 1,300 of them on Facebook and Instagram; his website shows counters that point the same way, but we could not verify the figure. The pizza is no accident in his repertoire: he cites other Italian songs, \"La Pizza E Pronta\", \"Strada Musica e Pizza Pronta\", \"Fuga o Sforzo\" and \"Baby Ti Amo\", and his Spotify profile also includes \"La Vera Pizza\", alongside more personal songs in English. One thing to say clearly, as Radio Odyssey does for every Discovery concerned: Chefcarmine writes all his lyrics and composes all his songs, but the voice that sings is a synthetic voice, created with artificial intelligence. Writing a song is not the same as singing it: we point it out so that listeners know what they are hearing. The artist confirmed to us in writing that he holds the rights to the composition, lyrics, recording and vocals, and allows Radio Odyssey to play the track and present it here. We were able to check on Spotify and Apple Music the track, its release as a single on 19 November 2025, its length (2 min 20) and the audience of his profile (78 monthly listeners as of 26 November 2026). It is a Discovery a little out of the ordinary, and we own it: a song that makes you hungry, by a chef who sings what he cooks. Radio Odyssey welcomes him in its Discoveries playlist from 30 November 2026.",
    why: 'An ode to Naples and its pizza, written by a chef who sings what he cooks: "Napoli — La Pizza Più Buona del Mondo" is the proudly eccentric pick of the Discoveries playlist — to enjoy with a smile from 30 November 2026, and to share.',
    linkHref: '/en/ai-music-on-radio-odyssey.html',
    linkLabel: 'AI music on Radio Odyssey',
  },
  'jyun': {
    genre: 'R&B / pop',
    origin: 'Japan',
    since: 'November 2026',
    photoAlt: 'Cover of the single "Say You Want Me" by JYUN',
    facts: [
      "JYUN is an independent artist and producer based in Tokyo, Japan, who releases his music on his own label; he told Radio Odyssey of his own accord that he writes his lyrics, and composes, produces and arranges each track with artificial intelligence production tools, under his artistic direction: the sung vocals are AI-generated.",
      "\"Say You Want Me\", an R&B / pop single, was released on 5 October 2026; the main version runs 4 min 00 and comes with two remixes, \"After Midnight Disco Mix\" and \"Neon Hi-NRG Mix\" (℗ 2026 JYUN Label).",
      "\"Say You Want Me\" ranked 32nd on the Euro Indie Music Chart, a European independent chart, for week 44 of 2026; his catalogue includes several singles and EPs released since 2024.",
    ],
    portrait: "JYUN is an independent artist and producer based in Tokyo, Japan. He releases his music on his own label, JYUN Label, and \"Say You Want Me\", released on 5 October 2026, is an R&B / pop single with a chorus made for nights in the city. The single brings together the main version (4 min 00, the one Radio Odyssey plays) and two remixes that take the track to the dance floor: an \"After Midnight Disco Mix\" and a \"Neon Hi-NRG Mix\". The track ranked 32nd on the Euro Indie Music Chart, a European independent chart, for week 44 of 2026. His catalogue includes several singles and EPs released since 2024, and he mentions another single, \"Happy Birthday Party\", released on 1 November 2026. He explained the way he works to Radio Odyssey of his own accord, after reading what the station says about artificial intelligence: he writes his lyrics, then composes, produces and arranges each track with artificial intelligence production tools, under his artistic direction; the sung vocals are AI-generated. He counts himself among the artists who use AI as a tool, and wants his listeners to know it: Radio Odyssey says so here, as for every Discovery concerned. Radio Odyssey welcomes him in its Discoveries playlist from 30 November 2026 with \"Say You Want Me\", and, as an exception, the track also joins the station's official playlist, where it stays flagged with the mention (IA), so it can be heard outside the Discoveries slots too.",
    why: 'Night-time R&B / pop from Tokyo, made with artificial intelligence and openly so: "Say You Want Me" brings a touch of neon and city nights to the station — a discovery to follow from his arrival on 30 November 2026.',
    linkHref: '/en/ai-music-on-radio-odyssey.html',
    linkLabel: 'AI music on Radio Odyssey',
  },
  'norah-rizzo': {
    genre: 'Pop / alternative R&B / indie folk',
    origin: 'Belgium',
    since: 'December 2026',
    photoAlt: 'Norah Rizzo, official photo',
    coverAlt: 'Cover of the single "Phoneless" by Norah Rizzo',
    facts: [
      "Norah Rizzo is an independent Belgian singer, songwriter and composer whose music blends pop, alternative R&B and indie folk; she writes and composes from what she feels and what she lives through.",
      "\"Phoneless\", her second single, was released on 13 November 2026 (3 min 09); it follows \"You Said\", released in April 2026.",
      "She confirmed in writing to Radio Odyssey that she holds all the rights to the track (composition, lyrics, recording and vocals) and used no AI tools, either for the vocals or for the music.",
    ],
    portrait: "Norah Rizzo is an independent Belgian artist: she sings, writes and composes. Her music sits where pop, alternative R&B and indie folk meet, and her songs start from something personal, from what she feels and what she goes through. After a first single, \"You Said\", released in April 2026, she released \"Phoneless\" on 13 November 2026, a 3 min 09 track that asks a question many of us ask ourselves without daring to answer it: how much room do we give our phones and social media? The song is about screens nibbling away at our days, and invites us to take back control of our time: put the phone down, disconnect for a while, to find ourselves again and get back to what matters. A subject of our time, carried by a personal voice and personal writing. The single's cover carries the idea further: Norah Rizzo lies on an old rug, a telephone receiver from another era at her ear and a rotary phone resting on her, surrounded by records and books, including Eckhart Tolle's \"The Power of Now\" and two French essays on attention and screens, Bruno Patino's \"La civilisation du poisson rouge\" and \"La guerre de l'attention\". Among the records is a Charles Aznavour sleeve: a nod the artist was keen on. Norah Rizzo confirmed to us in writing that she holds all the rights to the track and made it without any artificial intelligence tools, either for the vocals or for the music. Radio Odyssey is happy to welcome her in its Discoveries playlist from 1 December 2026 with \"Phoneless\".",
    why: "A pop song that invites you to look up from the screen: with \"Phoneless\", Norah Rizzo brings a sincere Belgian voice and a timely message to the station — a discovery to enjoy with your phone put away, from 1 December 2026.",
    linkHref: '/en/feel-good-music-radio.html',
    linkLabel: 'feel-good music radio',
  },
  'alvy-zame': {
    genre: 'Afro-pop',
    origin: 'Congo (based in France)',
    since: 'December 2026',
    photoAlt: 'Alvy Zamé, official photo',
    coverAlt: 'Cover of the single "Je fais comme je peux (Clotaire)" by Alvy Zamé',
    facts: [
      "Alvy Zamé is a singer-songwriter from Congo who has lived in France since 2002; his music brings pop, African music and urban influences together, built around the guitar.",
      "The French public discovered him in 2015 on the fourth season of The Voice (France), where he reached the quarter-finals with his Lingala version of Asaf Avidan's \"One Day\"; his first album, \"Toucher les étoiles\", came out in 2018.",
      "His team confirmed in writing to Radio Odyssey that he holds the rights to the track and used no artificial intelligence tools.",
    ],
    portrait: "Born in Congo, Alvy Zamé came to France in 2002 to join his mother and his three sisters. In 2006, when his father died, he discovered that his father had played the guitar: it was a turning point. He taught himself, listening to Bob Marley, Tracy Chapman and Keziah Jones, and music became a link to his own story. He joined the French army in 2011 and, three years later, during a mission in Jordan, decided to devote his life to music. In 2015 the French public discovered him on the fourth season of The Voice, where he reached the quarter-finals with a version of Asaf Avidan's \"One Day\" sung in Lingala. His first album, \"Toucher les étoiles\" (\"Touching the Stars\"), came out in 2018, made with Matthieu Mendès: bright music between pop energy, African rhythms and urban sounds. He then founded his own label, Höpi Täwa, and carried on as an independent artist with songs such as \"Paradis Bleu\" (with Soleïa), \"Caravane\", \"LUEUR\" and \"En Profondeur\" (with BSF). His team confirmed to us in writing that he holds the rights to \"Je fais comme je peux (Clotaire)\" and that no artificial intelligence tools were used. Radio Odyssey welcomes him in its Discoveries playlist from 7 December 2026.",
    why: "Warm Afro-pop carried by the guitar and a voice that moved the whole of France: with \"Je fais comme je peux (Clotaire)\", Alvy Zamé brings some welcome sunshine to the station in the middle of December.",
    linkHref: '/en/feel-good-music-radio.html',
    linkLabel: 'feel-good music radio',
  },
  'dj-stan-b': {
    genre: 'Soul / R&B',
    origin: 'Switzerland (Geneva)',
    since: 'December 2026',
    photoAlt: 'DJ Stan B, portrait',
    coverAlt: 'Cover of "Never Give Up" by DJ Stan B',
    facts: [
      "DJ Stan B is an independent DJ and artist from Geneva: he discovered the energy of the dance floor in Geneva's clubs, and is coming back to making music after more than thirty years away from it.",
      "He told Radio Odyssey of his own accord that he writes the lyrics and sets the artistic direction; the music and the vocals are created with the help of artificial intelligence.",
      "\"Never Give Up (Soul Remix)\" was released on 7 September 2026 (3 min 50); it is one of the versions of \"Never Give Up\", which also gives its name to a 21-track album.",
    ],
    portrait: "DJ Stan B is an independent artist with roots in Geneva. His story began in the clubs of Geneva, where he discovered the energy of the dance floor. After more than thirty years away from music, he is coming back to what has always been part of him: creating. \"I'm not trying to recreate the past. I'm creating what comes next,\" he writes. His world takes in deep house, techno, R&B, soul, Latin sounds and Afro house. \"Never Give Up\" opens this new chapter: the song exists in several versions (techno, R&B, soul), as well as in Spanish (\"Nunca te rindas\") and in French (\"N'abandonne jamais\"), and gives its name to a 21-track album. The version Radio Odyssey plays, the \"Soul Remix\", released on 7 September 2026 (3 min 50), is about what gets us moving again when the body slows down: a breath, a step, another try, carried by an expressive female voice and a warm soul groove. He explained his way of working to Radio Odyssey of his own accord, after reading what the station says about artificial intelligence: he writes the lyrics and sets the artistic direction, and both the music and the vocals are created with the help of AI. Radio Odyssey says so here, as it does for every Discovery concerned, and adds the label (IA) after his name on air. Radio Odyssey welcomes him in its Discoveries playlist from 8 December 2026 with \"Never Give Up (Soul Remix)\".",
    why: "A warm soul groove and a message that makes you want to get back up: with \"Never Give Up (Soul Remix)\", DJ Stan B brings the drive of a fresh start to the station, and is fully open about how he creates. In return, he features Radio Odyssey in the \"On Air\" section of <a href=\"https://djstanb.com/on-air/radio-odyssey/\" style=\"color:var(--ro-purple);font-weight:700;\">his website</a>.",
    linkHref: '/en/ai-music-on-radio-odyssey.html',
    linkLabel: 'AI music on Radio Odyssey',
  },
  'les-2-poles': {
    genre: 'Melodic electro house',
    origin: 'France (North)',
    since: 'December 2026',
    photoAlt: 'Logo of the duo Les 2 Pôles: a singer at the microphone and a musician at the keyboard',
    facts: [
      "Les 2 Pôles is an independent electro house duo from the north of France: Célestine brings her voice and her performance, Vivien composes and produces, and the duo builds its tracks together, from composition to final production.",
      "\"You\", a melodic electro house production, was posted on their YouTube channel on 5 April 2026; according to the duo, the track is in Discovery rotation on F.Hits, and their songs are also played on MondoSonic.",
      "The duo confirmed in writing to Radio Odyssey that they hold the rights to the track (composition, lyrics, recording and vocals) and used no generative AI tools, whether for the music, the vocals or the lyrics.",
    ],
    portrait: "Les 2 Pôles (\"The 2 Poles\") are two musicians from the north of France brought together by electro house. Célestine sings and performs, Vivien composes and produces, and every track is built by the two of them, from composition and vocal takes to final production; around half of their songs are carried by Célestine's voice. The duo develops its world through original productions, music videos and content published on streaming platforms and social media. The video for \"Stars\", released on 30 October 2026, showcases the landscapes of French Flanders, a region they are attached to. \"You\", posted on 5 April 2026, is a melodic electro house production that is particularly close to their hearts. According to the duo, the track is in Discovery rotation on F.Hits, their songs are played on MondoSonic, and their music has also been played at the Dickens in Saint-Omer. Their YouTube channel has more than 5,000 subscribers, and they say they have been covered in the regional press: La Voix du Nord, L'Indicateur des Flandres, Le Journal des Flandres and L'Indépendant du Pas-de-Calais. They confirmed to us in writing that they hold the rights to \"You\" and made it without any generative artificial intelligence, whether for the music, the vocals or the lyrics. A duo from the north of France on a station born in the Pas-de-Calais: Radio Odyssey is happy to welcome them in its Discoveries playlist from 8 December 2026 with \"You\".",
    why: "Melodic electro house, made by two and built for the dance floor: with \"You\", Les 2 Pôles bring the energy of a duo from the north of France to the station — a discovery from close to home.",
    linkHref: '/en/feel-good-music-radio.html',
    linkLabel: 'feel-good music radio',
  },
  'lizro': {
    genre: 'Christmas pop (webtoon soundtrack)',
    origin: 'South Korea',
    since: 'December 2026',
    photoAlt: 'LIZRO, black-and-white portrait',
    coverAlt: 'Cover of "Anymore (Christmas Ver.)" by LIZRO: two drawn sweethearts, a Santa hat and a reindeer-antler headband',
    facts: [
      "LIZRO is an independent South Korean singer-songwriter; he describes himself as a member of KOMCA, the Korea Music Copyright Association, and has been releasing music since 2017 (first EP, \"Blue Peter\").",
      "\"Anymore (Christmas Ver.)\" is the Christmas version of \"Anymore\", a song from the soundtrack of the Korean webtoon \"Love Revolution\" (연애혁명); it was released on 17 December 2025 and runs 3 min 16.",
      "He confirmed in writing to Radio Odyssey that he holds all rights to the track (composition, lyrics, recording, vocals) and used no AI tools, whether for the vocals, the music or the lyrics.",
    ],
    portrait: "LIZRO is an independent singer-songwriter from South Korea. He has been releasing music since 2017: a first EP, \"Blue Peter\", then a run of singles, including the \"Dream\" series in 2020, and the EP \"Airplane Mode\" in 2024. Several of his songs go with webtoons, the Korean comics published online and read on phones, such as \"Questism\" in 2025 and above all \"Love Revolution\" (연애혁명), published on Naver Webtoon from 2013 to 2023 and adapted into a series in 2020. His songs \"Dilemma\" (2021) and \"Anymore\" (2023) are on its soundtrack. In December 2025, he released a Christmas version of \"Anymore\", with a drawn cover: two sweethearts, a Santa hat and a reindeer-antler headband. He describes himself as a member of KOMCA, the Korean society that manages the rights of songwriters and composers. He confirmed to us in writing that he holds all rights to the track and used no artificial intelligence, whether for the vocals, the music or the lyrics. We were able to check on Apple Music his discography since 2017, the release of \"Anymore (Christmas Ver.)\" on 17 December 2025 and its length (3 min 16). Radio Odyssey welcomes him in its Christmas programming with \"Anymore (Christmas Ver.)\".",
    why: "A Christmas song from South Korea, written and sung by an independent artist: with \"Anymore (Christmas Ver.)\", LIZRO brings a colour from far away to the station's Christmas selection — a discovery to enjoy over the holidays.",
    linkHref: '/en/feel-good-music-radio.html',
    linkLabel: 'feel-good music radio',
  },
  'average-friends': {
    genre: 'Indie pop',
    origin: 'United States (California)',
    since: 'December 2026',
    photoAlt: 'The seven members of the Average Friends collective at the Fonda Theatre in Hollywood',
    coverAlt: 'Cover of "U Know I Luv U" by Average Friends: on a pink background, a drawn figure in a suit, with a big red heart for a head',
    facts: [
      "Average Friends is an indie pop collective from Ventura and Los Angeles, California: not a fixed line-up but a group of friends that grows from song to song — seven members as of autumn 2026.",
      "\"U Know I Luv U\" was released on 25 May 2026 and runs 2 min 54.",
      "On 1 June 2026, the collective opened for The Cab at the Fonda Theatre in Hollywood.",
      "The band confirmed in writing to Radio Odyssey that they hold 100% of the rights to the track (composition, lyrics, recording, vocals) and used no AI tools: vocals, instruments and production are all human.",
    ],
    portrait: "Average Friends is no ordinary band: it is an indie pop collective from between Ventura and Los Angeles, California, whose line-up keeps growing. As of autumn 2026 there are seven of them: George Kosturos, Brandt Johnson, Ian Mellencamp, Eric Unger, Kyle Buckly, Nic Luken and Ava Bella Briscoe — and the list, they say, stays open. Their influences range from the Red Hot Chili Peppers to Coldplay, by way of Tame Impala, Djo and Death Cab for Cutie; what brings them together is pop: hooks and melodies made to be shared. Their single \"U Know I Luv U\" was released on 25 May 2026, with a drawn cover: a figure in a suit, with a big red heart for a head. A few days later, on 1 June, the collective opened for The Cab at the Fonda Theatre in Hollywood, then played Molly Malone's in Los Angeles in August. The band confirmed to us in writing that they hold all rights to the track and used no artificial intelligence: the vocals, instruments and production are all human. We were able to check on Apple Music the track's release and its length (2 min 54), and on the promoter Goldenvoice's listings their show at the Fonda Theatre. Radio Odyssey welcomes them in its Discoveries playlist from 18 December 2026 with \"U Know I Luv U\".",
    why: "A collective of friends rather than a fixed band, choruses made to be sung together, and a song that simply says \"I love you\": \"U Know I Luv U\" has exactly the positive lightness Radio Odyssey loves to share. A little dose of Californian sunshine, in the middle of winter.",
    linkHref: '/en/feel-good-music-radio.html',
    linkLabel: 'feel-good music radio',
  },
};

// Les fiches en brouillon de `discoveries.js` (§156) n'ont pas de page anglaise
// non plus : sans ce filtre, le gabarit anglais chercherait une fiche absente.
export const SLUGS_DISCOVERIES_EN = Object.keys(DISCOVERIES_EN).filter((slug) => DISCOVERIES.some((fiche) => fiche.slug === slug));
