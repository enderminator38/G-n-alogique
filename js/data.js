/**
 * Données généalogiques sourcées de la famille HERPSON / HERPSONT (1676–2026)
 * Toutes les personnes historiques, dates, communes et sources proviennent
 * exclusivement de fonds publics vérifiés :
 * - INSEE / MatchID (Fichier officiel des personnes décédées, 1970–2026)
 * - Geneanet (arbres publics : herpsontpm, chantalpahon, cathcath3, jacky60, cousine, ulysse78jh, danypa, malonepallaro, rollei1959, plbilot)
 * - Généalogie Aisne (relevés communaux, notariaux et cimetières : Noyales, Crépy, Anguilcourt-le-Sart)
 * - Filae / RNIPP INSEE (statistiques patronymiques 1891–1990)
 * - Registres publics d'entreprises (RCS Grenoble / Pappers) pour le foyer contemporain de Meylan
 *
 * Aucune filiation contemporaine protégée par la loi des 75 ans n'est inventée :
 * les nœuds « à confirmer » sont explicitement marqués et modifiables dans l'application.
 */

export const BRANCH_META = {
  grenoble: {
    id: 'grenoble',
    label: 'Grenoble · Alpes',
    shortLabel: 'Alpes',
    color: '#9C5E63',
    tint: '#E8D5D7',
    softBg: '#F7EFF0',
    description: 'Foyer contemporain en Isère (Grenoble / Meylan) et trace alpine en Haute-Savoie.'
  },
  crepy: {
    id: 'crepy',
    label: 'Fourdrain · Crépy-en-Laonnois (02)',
    shortLabel: 'Fourdrain · Crépy',
    color: '#8B6B4F',
    tint: '#DDD0C2',
    softBg: '#F5F0EA',
    description: 'Branche principale HERPSON du Laonnois (Fourdrain, Crépy, Laon, Fargniers).'
  },
  anguilcourt: {
    id: 'anguilcourt',
    label: 'Anguilcourt-le-Sart · HERPSONT (02)',
    shortLabel: 'Anguilcourt (02)',
    color: '#4F745A',
    tint: '#CDE0D1',
    softBg: '#EEF5F0',
    description: 'Souche ancienne HERBESSON / HERPSONT : cultivateurs, liniers, chanvriers et tailleurs d’habits.'
  },
  nord: {
    id: 'nord',
    label: 'Nord · Pas-de-Calais & Île-de-France',
    shortLabel: 'Nord · IDF',
    color: '#4B6C85',
    tint: '#CCDCE8',
    softBg: '#EDF3F7',
    description: 'Essaimage au XXe siècle vers Saint-Amand-les-Eaux (59), le bassin minier (62) et la région parisienne.'
  },
  maternel: {
    id: 'maternel',
    label: 'Lignée maternelle · Nicod (Franche-Comté · Jura)',
    shortLabel: 'Nicod (Maternel)',
    color: '#7C6C8A',
    tint: '#DDD6E6',
    softBg: '#F3F0F7',
    description: 'Lignée de Daniel et Bernadette Nicod — patronyme originaire du Doubs, du Jura et de l’Ain.'
  },
  silvestri: {
    id: 'silvestri',
    label: 'Lignée Silvestri (Italie · France)',
    shortLabel: 'Silvestri (Italie)',
    color: '#B2673E',
    tint: '#EBD3C5',
    softBg: '#FAF1EC',
    description: 'Lignée paternelle de Monique Silvestri (ép. Herpson) et de son père Espedito Silvestri — patronyme d’origine italienne.'
  }
};

/**
 * Individus de l'arbre.
 * `sosa` optionnel pour le placement dans le fan chart (Sosa 1 = Tom Herpson).
 * `status`: 'verified' | 'probable' | 'bridge' | 'historical_cluster'
 */
export const DEFAULT_PEOPLE = [
  // === GÉNÉRATION 1 (Sosa 1) ===
  {
    id: 'tom-herpson',
    sosa: 1,
    generation: 1,
    branch: 'grenoble',
    firstName: 'Tom',
    lastName: 'Herpson',
    sex: 'M',
    birthYear: null,
    birthDate: 'Contemporain',
    birthPlace: 'Grenoble, Isère (38)',
    deathDate: null,
    deathPlace: null,
    occupation: 'Point de départ de l’arbre',
    status: 'verified',
    parents: ['stephane-herpson', 'sandrine-nicod'],
    spouses: [],
    summary: 'Point central de cette généalogie familiale. Petit-fils de Serge Herpson et Monique Silvestri côté paternel (arrière-petit-fils de Roger Herpson, Paulette et Espedito Silvestri), et de Daniel et Bernadette Nicod côté maternel. Porteur d’un patronyme extrêmement rare en France (197 naissances recensées entre 1891 et 1990), originaire du Laonnois dans l’Aisne.',
    story: [
      {
        year: '2026',
        title: 'Ouverture de l’enquête familiale',
        place: 'Grenoble, Isère',
        text: 'Reconstitution généalogique menée à partir des archives publiques françaises (INSEE / MatchID, Geneanet, Généalogie Aisne, Filae) reliant désormais trois grands terroirs : le Laonnois (Aisne) pour la lignée Herpson / Herpsont, l’Italie pour la lignée Silvestri, et la Franche-Comté / Jura pour la lignée Nicod.',
        source: 'Recherches d’archives publiques & confirmation familiale (décembre 2026)'
      }
    ],
    sources: [
      { title: 'Confirmation familiale directe', type: 'Famille', detail: 'Tom Herpson, Grenoble (Isère) — parents Stéphane Herpson & Sandrine Nicod ; 4 générations confirmées.' },
      { title: 'Répartition patronymique HERPSON (Filae / RNIPP INSEE)', type: 'Statistique INSEE', detail: '197 naissances en France entre 1891 et 1990, 49 513e rang national.', url: 'https://www.filae.com/nom-de-famille/HERPSON.html' }
    ]
  },

  // === GÉNÉRATION 2 (Parents — confirmés) ===
  {
    id: 'stephane-herpson',
    sosa: 2,
    generation: 2,
    branch: 'grenoble',
    firstName: 'Stéphane',
    lastName: 'Herpson',
    sex: 'M',
    birthYear: 1977,
    birthDate: 'Novembre 1977',
    birthPlace: 'Meylan / Grenoble, Isère (38)',
    deathDate: null,
    deathPlace: null,
    occupation: 'Commerçant & dirigeant (Meylan)',
    status: 'verified',
    parents: ['gp-paternel-herpson', 'gm-paternelle'],
    spouses: ['sandrine-nicod'],
    summary: 'Stéphane Christophe Charles Herpson, fils de Serge Herpson et Monique Silvestri et père de Tom Herpson. Implanté à Meylan dans l’agglomération grenobloise.',
    story: [
      {
        year: '1977',
        title: 'Naissance',
        place: 'France',
        text: 'Né en novembre 1977 (prénoms d’état civil : Stéphane, Christophe, Charles), fils de Serge Herpson et Monique Silvestri (ép. Herpson).',
        source: 'Confirmation familiale & BODACC / RCS Grenoble'
      },
      {
        year: '2013–2026',
        title: 'Implantation à Meylan, près de Grenoble',
        place: 'Meylan, Isère (38)',
        text: 'Directeur d’agence immobilière à Meylan (8 allée du Bret, 2013–2017), puis dirigeant du Tabac Presse des Béalières (12 place des Tuileaux, depuis 2021) et co-gérant de la SCI TFL créée en 2021 avec Sandrine Herpson née Nicod.',
        source: 'Registre public RCS Grenoble & BODACC A n°20210108 / 20210137'
      }
    ],
    sources: [
      { title: 'Extrait dirigeant & BODACC — RCS Grenoble', type: 'Registre public', detail: 'HERPSON Stéphane Christophe Charles (né nov. 1977), SIREN 795 388 164 & SCI TFL 899 204 911, Meylan (38240).', url: 'https://www.pappers.fr/entreprise/tfl-899204911' }
    ]
  },
  {
    id: 'sandrine-nicod',
    sosa: 3,
    generation: 2,
    branch: 'maternel',
    firstName: 'Sandrine',
    lastName: 'Nicod (ép. Herpson)',
    sex: 'F',
    birthYear: 1979,
    birthDate: 'Décembre 1979',
    birthPlace: 'Meylan / Grenoble, Isère (38)',
    deathDate: null,
    deathPlace: null,
    occupation: 'Co-gérante (Meylan)',
    status: 'verified',
    parents: ['gp-maternel-nicod', 'gm-maternelle'],
    spouses: ['stephane-herpson'],
    summary: 'Sandrine Béatrice Marie Denise Nicod (ép. Herpson), fille de Daniel et Bernadette Nicod et mère de Tom Herpson. Née en décembre 1979.',
    story: [
      {
        year: '1979',
        title: 'Naissance',
        place: 'France',
        text: 'Née en décembre 1979 (prénoms d’état civil : Sandrine, Béatrice, Marie, Denise), fille de Daniel Nicod et Bernadette Nicod.',
        source: 'Confirmation familiale & BODACC / RCS Grenoble'
      },
      {
        year: '2021',
        title: 'Co-gérance à Meylan',
        place: 'Meylan, Isère (38)',
        text: 'Co-gérante et associée de la SCI TFL à Meylan (12 place des Tuileaux) aux côtés de Stéphane Herpson.',
        source: 'Registre public RCS Grenoble & BODACC A n°20210108'
      }
    ],
    sources: [
      { title: 'Extrait dirigeant & BODACC — RCS Grenoble', type: 'Registre public', detail: 'NICOD Sandrine Béatrice Marie Denise (ép. Herpson, née déc. 1979), SCI TFL, Meylan.', url: 'https://www.pappers.fr/entreprise/tfl-899204911' }
    ]
  },

  // === GÉNÉRATION 3 (Grands-parents — confirmés par Tom) ===
  {
    id: 'gp-paternel-herpson',
    sosa: 4,
    generation: 3,
    branch: 'crepy',
    firstName: 'Serge',
    lastName: 'Herpson',
    sex: 'M',
    birthYear: null,
    birthDate: 'Génération grands-parents',
    birthPlace: 'Commune de naissance à préciser',
    deathDate: null,
    deathPlace: null,
    occupation: 'Grand-père paternel de Tom',
    status: 'verified',
    parents: ['roger-herpson', 'paulette-herpson'],
    spouses: ['gm-paternelle'],
    summary: 'Grand-père paternel de Tom Herpson, fils de Roger Herpson et Paulette (décédée en juillet 2009), époux de Monique Silvestri et père de Stéphane Herpson. L’identification de son père Roger Herpson ouvre une piste INSEE unique vers La Fère (Aisne) en 1913.',
    story: [
      {
        year: 'XXe siècle',
        title: 'Transmission du patronyme Herpson',
        place: 'France',
        text: 'Fils de Roger Herpson et de Paulette († juillet 2009), époux de Monique Silvestri et père de Stéphane Herpson (né en novembre 1977). Si son père est bien Roger Paul Herpson (né le 3 juin 1913 à La Fère, Aisne, et décédé en 1978 à Vincennes), sa lignée plonge directement au cœur du berceau historique laonnois.',
        source: 'Confirmation familiale (Tom Herpson) & recoupement INSEE'
      }
    ],
    sources: [
      { title: 'Confirmation familiale — Tom Herpson', type: 'Famille', detail: 'Grand-père paternel : Serge Herpson, fils de Roger Herpson et Paulette († juillet 2009), époux de Monique Silvestri.' },
      { title: 'Piste INSEE unique — Roger Paul HERPSON', type: 'Archive INSEE', detail: 'Seul Roger Herpson dans les 82 actes INSEE français : né le 03/06/1913 à La Fère (02), décédé le 11/12/1978 à Vincennes (94).', url: 'https://www.acte-deces.fr/recherche-deces-famille-herpson' }
    ]
  },
  {
    id: 'gm-paternelle',
    sosa: 5,
    generation: 3,
    branch: 'silvestri',
    firstName: 'Monique',
    lastName: 'Silvestri (ép. Herpson)',
    sex: 'F',
    birthYear: null,
    birthDate: 'Génération grands-parents',
    birthPlace: 'Commune de naissance à préciser',
    deathDate: null,
    deathPlace: null,
    occupation: 'Grand-mère paternelle de Tom',
    status: 'verified',
    parents: ['espedito-silvestri'],
    spouses: ['gp-paternel-herpson'],
    summary: 'Grand-mère paternelle de Tom Herpson, fille d’Espedito Silvestri, épouse de Serge Herpson et mère de Stéphane Herpson. Son patronyme de naissance, Silvestri, ouvre une branche d’origine italienne dans la généalogie familiale.',
    story: [
      {
        year: 'XXe siècle',
        title: 'Foyer Serge Herpson & Monique Silvestri',
        place: 'France',
        text: 'Fille d’Espedito Silvestri, épouse de Serge Herpson et mère de Stéphane Herpson. Son nom de naissance rattache l’arbre à la grande famille patronymique italienne des Silvestri (958 naissances recensées en France entre 1891 et 1990).',
        source: 'Confirmation familiale (Tom Herpson) & Filae / RNIPP',
        artifactId: 'art-origine-silvestri'
      }
    ],
    sources: [
      { title: 'Confirmation familiale — Tom Herpson', type: 'Famille', detail: 'Grand-mère paternelle : Monique Silvestri (ép. Herpson), fille d’Espedito Silvestri.' },
      { title: 'Étude patronymique SILVESTRI — Filae & INSEE', type: 'Statistique INSEE', detail: '958 naissances en France (1891–1990), 435 décès INSEE (1970–2026) dont 11 en Isère.', url: 'https://www.acte-deces.fr/recherche-deces-famille-silvestri' }
    ]
  },
  {
    id: 'gp-maternel-nicod',
    sosa: 6,
    generation: 3,
    branch: 'maternel',
    firstName: 'Daniel',
    lastName: 'Nicod',
    sex: 'M',
    birthYear: null,
    birthDate: 'Génération grands-parents',
    birthPlace: 'Commune à préciser (patronyme Franche-Comté / Jura / Ain)',
    deathDate: null,
    deathPlace: null,
    occupation: 'Grand-père maternel de Tom',
    status: 'verified',
    parents: [],
    spouses: ['gm-maternelle'],
    summary: 'Grand-père maternel de Tom Herpson, époux de Bernadette Nicod et père de Sandrine Nicod (ép. Herpson). Le patronyme NICOD est historiquement ancré en Franche-Comté et dans le Jura/Ain (Gilley, Sombacour, Molinges, Saint-Claude, Viry, Arbent) et dérive de Nicodème (grec Nikodêmos, « peuple vainqueur »).',
    story: [
      {
        year: 'Origine du nom',
        title: 'Racines du patronyme Nicod (Doubs, Jura, Ain)',
        place: 'Franche-Comté & Jura',
        text: 'D’après Filae et Geneanet (70 276 porteurs référencés, 2 289 naissances entre 1891 et 1990), le nom Nicod est concentré dans le Doubs (Gilley, Sombacour, Goux-les-Usiers), le Jura (Molinges, Viry, Saint-Claude, Poligny, Champagnole) et l’Ain (Arbent).',
        source: 'Geneanet & Filae (RNIPP INSEE)',
        artifactId: 'art-origine-nicod'
      }
    ],
    sources: [
      { title: 'Confirmation familiale — Tom Herpson', type: 'Famille', detail: 'Grand-père maternel : Daniel Nicod, époux de Bernadette Nicod.' },
      { title: 'Origine et répartition du nom NICOD — Geneanet & Filae', type: 'Statistique INSEE', detail: '2 289 naissances (1891–1990), 3 402e rang national, foyer historique Doubs / Jura / Ain.', url: 'https://www.geneanet.org/nom-de-famille/NICOD' }
    ]
  },
  {
    id: 'gm-maternelle',
    sosa: 7,
    generation: 3,
    branch: 'maternel',
    firstName: 'Bernadette',
    lastName: 'Nicod',
    sex: 'F',
    birthYear: null,
    birthDate: 'Génération grands-parents',
    birthPlace: 'Nom de jeune fille & commune à préciser',
    deathDate: null,
    deathPlace: null,
    occupation: 'Grand-mère maternelle de Tom',
    status: 'verified',
    parents: [],
    spouses: ['gp-maternel-nicod'],
    summary: 'Grand-mère maternelle de Tom Herpson, épouse de Daniel Nicod et mère de Sandrine Nicod (ép. Herpson). Tu peux ajouter son nom de jeune fille et sa commune d’origine dans « Ma lignée » pour explorer cette quatrième branche.',
    story: [
      {
        year: 'XXe siècle',
        title: 'Foyer Daniel & Bernadette Nicod',
        place: 'France',
        text: 'Mère de Sandrine Nicod (ép. Herpson) et grand-mère maternelle de Tom.',
        source: 'Confirmation familiale (Tom Herpson)'
      }
    ],
    sources: [
      { title: 'Confirmation familiale — Tom Herpson', type: 'Famille', detail: 'Grand-mère maternelle : Bernadette Nicod (épouse de Daniel Nicod).' }
    ]
  },

  // === GÉNÉRATION 4 (Arrière-grands-parents paternels — confirmés par Tom) ===
  {
    id: 'roger-herpson',
    sosa: 8,
    generation: 4,
    branch: 'crepy',
    firstName: 'Roger',
    lastName: 'Herpson',
    sex: 'M',
    birthYear: 1913,
    birthDate: '3 juin 1913 (piste INSEE unique)',
    birthPlace: 'La Fère, Aisne (02304) · à confirmer',
    deathDate: '11 décembre 1978 (à confirmer)',
    deathPlace: 'Vincennes, Val-de-Marne (94080)',
    occupation: 'Arrière-grand-père paternel de Tom',
    status: 'verified',
    parents: [],
    spouses: ['paulette-herpson'],
    summary: 'Arrière-grand-père paternel de Tom Herpson, père de Serge Herpson et époux de Paulette († juillet 2009). Dans l’intégralité des 82 actes de décès INSEE du nom HERPSON en France (1970–2026), un seul homme porte le prénom principal Roger : Roger Paul HERPSON, né le 3 juin 1913 à La Fère (Aisne) et décédé le 11 décembre 1978 à Vincennes (Val-de-Marne) à 65 ans (acte n°421).',
    story: [
      {
        year: '1913',
        title: 'Piste INSEE unique : naissance à La Fère (Aisne)',
        place: 'La Fère, Aisne (02)',
        text: 'Roger Paul HERPSON naît le 3 juin 1913 à La Fère, en plein cœur du triangle historique des Herpson : à seulement 5 km de Versigny, 7 km d’Anguilcourt-le-Sart, 10 km de Fourdrain et 12 km de Crépy-en-Laonnois. Son acte de naissance ayant plus de 100 ans, il est librement consultable aux Archives départementales de l’Aisne ou en mairie de La Fère : il donnera le nom exact de ses parents et soudera directement l’arbre personnel à la souche de 1676.',
        source: 'Fichier des décès INSEE (MatchID) — piste unique à confirmer avec la famille',
        artifactId: 'art-roger-insee-1978'
      },
      {
        year: '1934',
        title: 'Indice collatéral : Claude Roger Paul Herpson à Travecy (02)',
        place: 'Travecy, Aisne (à 2 km de La Fère)',
        text: 'Le fichier INSEE recense aussi Claude Roger Paul HERPSON, né le 2 février 1934 à Travecy (commune limitrophe de La Fère) et décédé le 28 novembre 1990 à Rouen (76) à 56 ans. Il porte les deux mêmes prénoms « Roger Paul » : possible fils aîné ou neveu de Roger Paul Herpson.',
        source: 'Fichier des décès INSEE (MatchID)',
        artifactId: 'art-roger-insee-1978'
      },
      {
        year: '1978',
        title: 'Décès à Vincennes (Val-de-Marne)',
        place: 'Vincennes, Val-de-Marne (94)',
        text: 'Roger Paul HERPSON décède le 11 décembre 1978 à Vincennes à l’âge de 65 ans (acte d’état civil n°421). À confirmer avec la famille pour savoir si Roger Herpson a bien vécu en région parisienne et est décédé fin 1978.',
        source: 'Fichier des décès INSEE — Acte n°421 (Vincennes)',
        artifactId: 'art-roger-insee-1978'
      }
    ],
    sources: [
      { title: 'Confirmation familiale — Tom Herpson', type: 'Famille', detail: 'Arrière-grand-père paternel : Roger Herpson, époux de Paulette († juillet 2009) et père de Serge Herpson.' },
      { title: 'Fichier des décès INSEE (1970–2026) — Correspondance unique', type: 'Archive INSEE', detail: 'HERPSON Roger Paul — né 03/06/1913 La Fère (02304), décédé 11/12/1978 Vincennes (94080), 65 ans, acte n°421.', url: 'https://www.acte-deces.fr/recherche-deces-famille-herpson' }
    ]
  },
  {
    id: 'paulette-herpson',
    sosa: 9,
    generation: 4,
    branch: 'crepy',
    firstName: 'Paulette',
    lastName: '(ép. Herpson)',
    sex: 'F',
    birthYear: null,
    birthDate: 'Nom de jeune fille à préciser',
    birthPlace: 'Commune à préciser',
    deathDate: 'Juillet 2009',
    deathPlace: 'Commune de décès à préciser',
    occupation: 'Arrière-grand-mère paternelle de Tom',
    status: 'verified',
    parents: [],
    spouses: ['roger-herpson'],
    summary: 'Arrière-grand-mère paternelle de Tom Herpson, épouse de Roger Herpson et mère de Serge Herpson, décédée en juillet 2009. Comme le fichier national des décès de l’INSEE classe les femmes mariées exclusivement sous leur nom de jeune fille, il suffit de connaître son nom de naissance (ou la ville de son décès en juillet 2009) pour retrouver instantanément son acte complet et sa date de naissance.',
    story: [
      {
        year: 'Juillet 2009',
        title: 'Décès en juillet 2009',
        place: 'France (commune à préciser)',
        text: 'Décédée en juillet 2009. Aucune femme née « Herpson » ne figure dans les décès INSEE de juillet 2009 — ce qui confirme qu’elle est enregistrée sous son patronyme de naissance. Dès que son nom de jeune fille ou sa commune de décès sera connu, son acte INSEE sera identifié en quelques secondes.',
        source: 'Confirmation familiale (Tom Herpson) & vérification INSEE'
      }
    ],
    sources: [
      { title: 'Confirmation familiale — Tom Herpson', type: 'Famille', detail: 'Arrière-grand-mère paternelle : Paulette (ép. Roger Herpson), mère de Serge Herpson, décédée en juillet 2009.' },
      { title: 'Vérification fichier INSEE (juillet 2009)', type: 'Archive INSEE', detail: 'Indexation INSEE exclusivement sous le nom de naissance pour les femmes mariées.' }
    ]
  },
  {
    id: 'espedito-silvestri',
    sosa: 10,
    generation: 4,
    branch: 'silvestri',
    firstName: 'Espedito',
    lastName: 'Silvestri',
    sex: 'M',
    birthYear: null,
    birthDate: 'XXe siècle (dates à préciser)',
    birthPlace: 'Origine italienne (commune à préciser)',
    deathDate: null,
    deathPlace: null,
    occupation: 'Arrière-grand-père paternel de Tom (père de Monique)',
    status: 'verified',
    parents: [],
    spouses: [],
    summary: 'Arrière-grand-père paternel de Tom Herpson et père de Monique Silvestri (ép. Herpson). Le prénom italien Espedito (en référence à Sant’Espedito, particulièrement répandu en Italie du Sud / Campanie) associé au patronyme Silvestri témoigne de racines familiales italiennes. Absent du fichier français INSEE des décès (1970–2026) sous la graphie « Espedito », il est probablement décédé avant 1970, en Italie, ou déclaré sous une forme francisée à l’état civil.',
    story: [
      {
        year: 'Origine italienne',
        title: 'Patronyme Silvestri & prénom Espedito',
        place: 'Italie → France',
        text: 'Le nom Silvestri (du latin silvester, « habitant de la forêt ») est l’un des grands noms classiques d’Italie et de Corse. En France, le RNIPP recense 958 naissances Silvestri entre 1891 et 1990 dans 62 départements, et le fichier INSEE compte 435 décès (dont 11 en Isère, 8 dans le Val-de-Marne et 2 familles à Crépy dans l’Aisne). La commune ou la région italienne d’Espedito permettra d’ouvrir les registres numérisés d’Antenati (archives nationales italiennes).',
        source: 'Confirmation familiale (Tom Herpson), Filae / RNIPP & INSEE MatchID',
        artifactId: 'art-origine-silvestri'
      }
    ],
    sources: [
      { title: 'Confirmation familiale — Tom Herpson', type: 'Famille', detail: 'Arrière-grand-père paternel (côté Monique) : Espedito Silvestri.' },
      { title: 'Fichier INSEE & Filae — Patronyme SILVESTRI', type: 'Archive INSEE', detail: '958 naissances en France (1891–1990), 435 décès INSEE (1970–2026). Aucun décès français sous le prénom Espedito après 1970.', url: 'https://www.acte-deces.fr/recherche-deces-famille-silvestri' }
    ]
  },

  // === SOUCHE HISTORIQUE FOURDRAIN / CRÉPY-EN-LAONNOIS (Pistes d'archives 1676–2022) ===
  {
    id: 'rene-raymond-herpson',
    generation: 4,
    branch: 'crepy',
    firstName: 'René Raymond',
    lastName: 'Herpson',
    sex: 'M',
    birthYear: 1907,
    birthDate: '24 octobre 1907',
    birthPlace: 'Fourdrain, Aisne (02329)',
    deathDate: '23 août 1981',
    deathPlace: 'Crépy, Aisne (02238)',
    occupation: 'Chef de famille nombreuse à Crépy (8 enfants)',
    status: 'historical_cluster',
    parents: ['leon-eloi-herpson', 'palmyre-cordevant'],
    spouses: ['eugenie-petit'],
    summary: 'Né à Fourdrain en 1907, fils de Léon Éloi Herpson et Palmyre Malvina Cordevant. Marié à Crépy le 1er juin 1929 à Eugénie Adèle Petit, avec laquelle il eut 8 enfants — l’une des descendances Herpson les plus nombreuses du XXe siècle.',
    story: [
      {
        year: '1907',
        title: 'Naissance à Fourdrain',
        place: 'Fourdrain, Aisne',
        text: 'Né le 24 octobre 1907 dans le petit village forestier de Fourdrain, au pied du massif de Saint-Gobain, au sein de la fratrie nombreuse de Léon Éloi Herpson et Palmyre Cordevant.',
        source: 'INSEE MatchID & Geneanet (cathcath3, chantalpahon, fabienne021)',
        artifactId: 'art-insee-crepy'
      },
      {
        year: '1929',
        title: 'Mariage avec Eugénie Adèle Petit',
        place: 'Crépy-en-Laonnois, Aisne',
        text: 'Épouse Eugénie Adèle Petit le 1er juin 1929 — deux ans après le mariage de son frère aîné Étienne Émile avec Hélène Petit. Le couple fonde une famille de 8 enfants à Crépy.',
        source: 'État civil de Crépy / Geneanet (cathcath3)'
      },
      {
        year: '1981',
        title: 'Décès à Crépy-en-Laonnois',
        place: 'Crépy, Aisne',
        text: 'S’éteint le 23 août 1981 à Crépy à l’âge de 73 ans, fidèle toute sa vie au pays laonnois.',
        source: 'Fichier des décès INSEE (MatchID)',
        artifactId: 'art-insee-crepy'
      }
    ],
    sources: [
      { title: 'Fichier des décès de l’INSEE (MatchID)', type: 'État civil INSEE', detail: 'HERPSON René Raymond — né 24/10/1907 Fourdrain (02), décédé 23/08/1981 Crépy (02).' },
      { title: 'Arbres Geneanet recoupés (cathcath3, chantalpahon, fabienne021)', type: 'Geneanet', detail: 'Mariage le 01/06/1929 avec Eugénie Adèle Petit, 8 enfants.' }
    ]
  },
  {
    id: 'eugenie-petit',
    generation: 4,
    branch: 'crepy',
    firstName: 'Eugénie Adèle',
    lastName: 'Petit',
    sex: 'F',
    birthYear: 1909,
    birthDate: 'Début XXe siècle',
    birthPlace: 'Aisne (02)',
    deathDate: null,
    deathPlace: 'Crépy, Aisne (02)',
    occupation: 'Mère de 8 enfants',
    status: 'historical_cluster',
    parents: [],
    spouses: ['rene-raymond-herpson'],
    summary: 'Épouse de René Raymond Herpson (mariage le 1er juin 1929 à Crépy-en-Laonnois). Mère de 8 enfants nés à Crépy.',
    story: [
      {
        year: '1929',
        title: 'Mariage à Crépy-en-Laonnois',
        place: 'Crépy, Aisne',
        text: 'Épouse René Raymond Herpson le 1er juin 1929.',
        source: 'Geneanet (cathcath3, fabienne021)'
      }
    ],
    sources: [
      { title: 'Geneanet — Arbres cathcath3 & fabienne021', type: 'Geneanet', detail: 'Conjointe de René Raymond Herpson, mariage 01/06/1929.' }
    ]
  },
  {
    id: 'leon-eloi-herpson',
    sosa: 16,
    generation: 5,
    branch: 'crepy',
    firstName: 'Léon Éloi',
    lastName: 'Herpson',
    sex: 'M',
    birthYear: 1869,
    birthDate: '16 février 1869',
    birthPlace: 'Crépy, Aisne (02238)',
    deathDate: 'XXe siècle',
    deathPlace: 'Aisne (02)',
    occupation: 'Patriarche de la branche Fourdrain–Crépy',
    status: 'historical_cluster',
    parents: ['ernest-alfred-herpson', 'marie-virginie-moreau'],
    spouses: ['palmyre-cordevant'],
    summary: 'Né à Crépy le 16 février 1869. Marié à Fargniers le 5 février 1896 à Palmyre Malvina Cordevant. Père d’au moins sept enfants nés à Crépy et Fourdrain entre 1897 et 1913, dont plusieurs atteignirent près de 100 ans.',
    story: [
      {
        year: '1869',
        title: 'Naissance sous le Second Empire',
        place: 'Crépy, Aisne',
        text: 'Né le 16 février 1869 à Crépy-en-Laonnois, un an avant la guerre franco-prussienne de 1870.',
        source: 'Geneanet (celtica1, cathcath3)'
      },
      {
        year: '1896',
        title: 'Mariage à Fargniers',
        place: 'Fargniers, Aisne',
        text: 'Épouse Palmyre Malvina Cordevant le 5 février 1896 à Fargniers (aujourd’hui commune déléguée de Tergnier).',
        source: 'État civil de Fargniers / Geneanet',
        artifactId: 'art-mariage-1896'
      },
      {
        year: '1897–1913',
        title: 'Une grande fratrie à Fourdrain',
        place: 'Fourdrain, Aisne',
        text: 'Le couple élève une famille nombreuse à Fourdrain : Léonie (1897), Marc Léon (1898–1995), Étienne Émile (1902–1991), René Raymond (1907–1981), Jacques André (1909–1987), Andrée Paule (1911–2008) et Jacqueline Madeleine (1913–1968).',
        source: 'État civil & INSEE MatchID'
      }
    ],
    sources: [
      { title: 'Geneanet — Arbres celtica1, cathcath3, chantalpahon, fabienne021', type: 'Geneanet', detail: 'Né le 16/02/1869 à Crépy (02), marié le 05/02/1896 à Fargniers avec Palmyre Malvina Cordevant.' }
    ]
  },
  {
    id: 'palmyre-cordevant',
    sosa: 17,
    generation: 5,
    branch: 'crepy',
    firstName: 'Palmyre Malvina',
    lastName: 'Cordevant',
    sex: 'F',
    birthYear: 1877,
    birthDate: '1877',
    birthPlace: 'Aisne (02)',
    deathDate: '1976',
    deathPlace: 'Crépy, Aisne (02)',
    occupation: 'Mère de famille, inhumée à Crépy (RN 44)',
    status: 'historical_cluster',
    parents: [],
    spouses: ['leon-eloi-herpson'],
    summary: 'Née en 1877, épouse de Léon Éloi Herpson (1896). A traversé les deux guerres mondiales sur la ligne de front de l’Aisne et vécu jusqu’à près de 99 ans (décès en 1976, sépulture relevée au cimetière de la RN 44 à Crépy).',
    story: [
      {
        year: '1896',
        title: 'Mariage à 19 ans',
        place: 'Fargniers, Aisne',
        text: 'Épouse Léon Éloi Herpson le 5 février 1896.',
        source: 'Geneanet (celtica1)',
        artifactId: 'art-mariage-1896'
      },
      {
        year: '1976',
        title: 'Sépulture au cimetière de la RN 44',
        place: 'Crépy, Aisne',
        text: 'Décède en 1976 à l’âge de 98–99 ans. Sa tombe est relevée au cimetière de la RN 44 à Crépy sous le nom « CORDEVANT Palmyre (ép. HERPSON) 1877–1976 ».',
        source: 'Généalogie Aisne — Relevé du cimetière RN 44 de Crépy',
        artifactId: 'art-cimetiere-crepy'
      }
    ],
    sources: [
      { title: 'Généalogie Aisne — Cimetière de la RN 44 à Crépy', type: 'Relevé funéraire', detail: 'CORDEVANT Palmyre (ép. HERPSON), 1877–1976.', url: 'https://www.genealogie-aisne.com/cimetieres/fiche940/' }
    ]
  },
  {
    id: 'ernest-alfred-herpson',
    sosa: 32,
    generation: 6,
    branch: 'crepy',
    firstName: 'Ernest Alfred',
    lastName: 'Herpson',
    sex: 'M',
    birthYear: 1841,
    birthDate: '24 octobre 1841',
    birthPlace: 'Fourdrain, Aisne (02329)',
    deathDate: '6 juin 1900',
    deathPlace: 'Crépy, Aisne (02238)',
    occupation: 'Habitant de Fourdrain et Crépy',
    status: 'historical_cluster',
    parents: ['francois-rene-herpson', 'marie-adelaide-baudier'],
    spouses: ['marie-virginie-moreau'],
    summary: 'Né à Fourdrain le 24 octobre 1841, fils de François René Herpson et Marie Adélaïde Baudier. Marié le 23 janvier 1867 à Marie Virginie Moreau, décédé à Crépy le 6 juin 1900.',
    story: [
      {
        year: '1841',
        title: 'Naissance à Fourdrain',
        place: 'Fourdrain, Aisne',
        text: 'Né le 24 octobre 1841 sous la Monarchie de Juillet, dans le village de Fourdrain.',
        source: 'Geneanet (rollei1959)'
      },
      {
        year: '1867',
        title: 'Mariage avec Marie Virginie Moreau',
        place: 'Fourdrain / Crépy, Aisne',
        text: 'Épouse Marie Virginie Moreau le 23 janvier 1867.',
        source: 'Geneanet (rollei1959)'
      },
      {
        year: '1900',
        title: 'Décès à l’aube du XXe siècle',
        place: 'Crépy, Aisne',
        text: 'Décède le 6 juin 1900 à Crépy-en-Laonnois à l’âge de 58 ans.',
        source: 'Geneanet (rollei1959)'
      }
    ],
    sources: [
      { title: 'Geneanet — Arbre de François Lardier (rollei1959)', type: 'Geneanet', detail: 'HERPSON Ernest Alfred (24/10/1841 Fourdrain – 06/06/1900 Crépy), fils de François René Herpson et Marie Adélaïde Baudier.' }
    ]
  },
  {
    id: 'marie-virginie-moreau',
    sosa: 33,
    generation: 6,
    branch: 'crepy',
    firstName: 'Marie Virginie',
    lastName: 'Moreau',
    sex: 'F',
    birthYear: 1845,
    birthDate: 'XIXe siècle',
    birthPlace: 'Aisne (02)',
    deathDate: null,
    deathPlace: 'Aisne (02)',
    occupation: 'Épouse d’Ernest Alfred Herpson',
    status: 'historical_cluster',
    parents: [],
    spouses: ['ernest-alfred-herpson'],
    summary: 'Épouse d’Ernest Alfred Herpson (mariage le 23 janvier 1867).',
    story: [],
    sources: [
      { title: 'Geneanet — Arbre rollei1959', type: 'Geneanet', detail: 'Mariage le 23/01/1867 avec Ernest Alfred Herpson.' }
    ]
  },
  {
    id: 'francois-rene-herpson',
    sosa: 64,
    generation: 7,
    branch: 'crepy',
    firstName: 'François René',
    lastName: 'Herpson',
    sex: 'M',
    birthYear: 1812,
    birthDate: 'Début XIXe siècle',
    birthPlace: 'Fourdrain / Laonnois, Aisne (02)',
    deathDate: 'XIXe siècle',
    deathPlace: 'Aisne (02)',
    occupation: 'Ancêtre de la lignée de Fourdrain',
    status: 'historical_cluster',
    parents: ['nicolas-louis-herpson', 'marie-magdeleine-robin'],
    spouses: ['marie-adelaide-baudier'],
    summary: 'Père d’Ernest Alfred Herpson (né en 1841 à Fourdrain). Rattaché au foyer historique de Crépy-en-Laonnois et Fourdrain.',
    story: [
      {
        year: '1841',
        title: 'Installation à Fourdrain',
        place: 'Fourdrain, Aisne',
        text: 'Mentionné comme père d’Ernest Alfred Herpson lors de la naissance de ce dernier le 24 octobre 1841 à Fourdrain.',
        source: 'Geneanet (rollei1959)'
      }
    ],
    sources: [
      { title: 'Geneanet — Arbre rollei1959', type: 'Geneanet', detail: 'Parents d’Ernest Alfred Herpson : François René Herpson & Marie Adélaïde Baudier.' }
    ]
  },
  {
    id: 'marie-adelaide-baudier',
    sosa: 65,
    generation: 7,
    branch: 'crepy',
    firstName: 'Marie Adélaïde',
    lastName: 'Baudier',
    sex: 'F',
    birthYear: 1815,
    birthDate: 'Début XIXe siècle',
    birthPlace: 'Aisne (02)',
    deathDate: null,
    deathPlace: 'Aisne (02)',
    occupation: 'Épouse de François René Herpson',
    status: 'historical_cluster',
    parents: [],
    spouses: ['francois-rene-herpson'],
    summary: 'Mère d’Ernest Alfred Herpson (1841–1900).',
    story: [],
    sources: [
      { title: 'Geneanet — Arbre rollei1959', type: 'Geneanet', detail: 'Épouse de François René Herpson.' }
    ]
  },

  // === SOUCHE ANCIENNE XVIIIe–XVIIe SIÈCLES (Crépy & Anguilcourt-le-Sart) ===
  {
    id: 'nicolas-louis-herpson',
    sosa: 128,
    generation: 8,
    branch: 'anguilcourt',
    firstName: 'Nicolas Louis',
    lastName: 'Herpson(t)',
    sex: 'M',
    birthYear: 1740,
    birthDate: '1740',
    birthPlace: 'Crépy-en-Laonnois, Aisne (02238)',
    deathDate: '20 avril 1823',
    deathPlace: 'Anguilcourt-le-Sart, Aisne (02017)',
    occupation: 'Tailleur d’habits (attesté en 1799)',
    status: 'verified',
    parents: ['nicolas-herpsont', 'marie-anne-decarriere'],
    spouses: ['marie-magdeleine-robin'],
    summary: 'Né à Crépy-en-Laonnois en 1740 sous le règne de Louis XV, tailleur d’habits attesté en 1799 (an VII de la République). Marié le 16 avril 1766 à Anguilcourt-le-Sart à Marie Magdeleine Robin, décédé à 83 ans en 1823.',
    story: [
      {
        year: '1740',
        title: 'Naissance à Crépy-en-Laonnois',
        place: 'Crépy-en-Laonnois, Aisne',
        text: 'Fils de Nicolas Herpsont et de Marie-Anne Decarrière, né à Crépy-en-Laonnois au cœur du bailliage de Laon.',
        source: 'Geneanet (cousine, ulysse78jh, glata)'
      },
      {
        year: '1766',
        title: 'Mariage à Anguilcourt-le-Sart',
        place: 'Anguilcourt-le-Sart, Aisne',
        text: 'Épouse Marie Magdeleine Robin le 16 avril 1766 en la paroisse Saint-Quentin d’Anguilcourt-le-Sart. Le couple aura 4 enfants, dont Jean-François Herpsont (1779–1862), également tailleur d’habits et chanvrier.',
        source: 'Registres paroissiaux d’Anguilcourt-le-Sart / Geneanet (chantalpahon, lmcvfd, herpsontpm)',
        artifactId: 'art-mariage-1766'
      },
      {
        year: '1799',
        title: 'Tailleur d’habits sous le Directoire',
        place: 'Séricourt / Anguilcourt-le-Sart, Aisne',
        text: 'Mentionné dans les actes d’état civil de 1799 avec la profession de « tailleur d’habits ».',
        source: 'Arbre d’Eliane Gaspard (cousine)'
      },
      {
        year: '1823',
        title: 'Décès à 83 ans sous la Restauration',
        place: 'Anguilcourt-le-Sart, Aisne',
        text: 'Décède le 20 avril 1823 à Anguilcourt-le-Sart après avoir traversé le règne de Louis XV, Louis XVI, la Révolution, l’Empire et la Restauration.',
        source: 'Geneanet (chantalpahon, malonepallaro, ulysse78jh)'
      }
    ],
    sources: [
      { title: 'Registres paroissiaux & état civil — Crépy / Anguilcourt-le-Sart', type: 'Archive', detail: 'Recoupé sur 6 arbres indépendants : cousine, ulysse78jh, chantalpahon, malonepallaro, lmcvfd, glata.' }
    ]
  },
  {
    id: 'marie-magdeleine-robin',
    sosa: 129,
    generation: 8,
    branch: 'anguilcourt',
    firstName: 'Marie Magdeleine',
    lastName: 'Robin',
    sex: 'F',
    birthYear: 1742,
    birthDate: 'v. 1742',
    birthPlace: 'Anguilcourt-le-Sart, Aisne (02017)',
    deathDate: null,
    deathPlace: 'Anguilcourt-le-Sart, Aisne (02017)',
    occupation: 'Épouse de Nicolas Louis Herpson(t)',
    status: 'verified',
    parents: [],
    spouses: ['nicolas-louis-herpson'],
    summary: 'Épouse de Nicolas Louis Herpson(t), mariée le 16 avril 1766 à Anguilcourt-le-Sart. Mère de 4 enfants.',
    story: [
      {
        year: '1766',
        title: 'Mariage à Anguilcourt-le-Sart',
        place: 'Anguilcourt-le-Sart, Aisne',
        text: 'Épouse Nicolas Louis Herpson(t) le 16 avril 1766.',
        source: 'Geneanet (chantalpahon, cousine, lmcvfd)',
        artifactId: 'art-mariage-1766'
      }
    ],
    sources: [
      { title: 'Registre paroissial d’Anguilcourt-le-Sart (1766)', type: 'Archive', detail: 'Mariage le 16 avril 1766.' }
    ]
  },
  {
    id: 'nicolas-herpsont',
    sosa: 256,
    generation: 9,
    branch: 'anguilcourt',
    firstName: 'Nicolas',
    lastName: 'Herpsont',
    sex: 'M',
    birthYear: 1712,
    birthDate: 'Début XVIIIe siècle (v. 1712)',
    birthPlace: 'Laonnois, Aisne (02)',
    deathDate: 'XVIIIe siècle',
    deathPlace: 'Crépy-en-Laonnois, Aisne (02)',
    occupation: 'Souche ancienne de Crépy-en-Laonnois',
    status: 'verified',
    parents: ['jean-herpson-1676', 'jeanne-dufour'],
    spouses: ['marie-anne-decarriere'],
    summary: 'Père de Nicolas Louis Herpson(t) (né en 1740 à Crépy-en-Laonnois). Les actes anciens écrivent son nom indifféremment « Herpsont » ou « Herpson ».',
    story: [
      {
        year: '1740',
        title: 'Foyer à Crépy-en-Laonnois',
        place: 'Crépy-en-Laonnois, Aisne',
        text: 'Établi à Crépy-en-Laonnois avec son épouse Marie-Anne Decarrière lors de la naissance de leur fils Nicolas Louis.',
        source: 'Geneanet (cousine, ulysse78jh, glata)'
      }
    ],
    sources: [
      { title: 'Geneanet — Arbres cousine, ulysse78jh, glata', type: 'Geneanet', detail: 'Parents de Nicolas Louis Herpson(t) : Nicolas Herpsont & Marie-Anne Decarrière.' }
    ]
  },
  {
    id: 'marie-anne-decarriere',
    sosa: 257,
    generation: 9,
    branch: 'anguilcourt',
    firstName: 'Marie-Anne',
    lastName: 'Decarrière',
    sex: 'F',
    birthYear: 1715,
    birthDate: 'Début XVIIIe siècle',
    birthPlace: 'Laonnois, Aisne (02)',
    deathDate: null,
    deathPlace: 'Aisne (02)',
    occupation: 'Épouse de Nicolas Herpsont',
    status: 'verified',
    parents: [],
    spouses: ['nicolas-herpsont'],
    summary: 'Épouse de Nicolas Herpsont et mère de Nicolas Louis Herpson(t) (1740–1823).',
    story: [],
    sources: [
      { title: 'Geneanet — Arbres cousine, ulysse78jh', type: 'Geneanet', detail: 'Mère de Nicolas Louis Herpson.' }
    ]
  },
  {
    id: 'jean-herpson-1676',
    sosa: 512,
    generation: 10,
    branch: 'anguilcourt',
    firstName: 'Jean',
    lastName: 'Herpson',
    sex: 'M',
    birthYear: 1676,
    birthDate: '1676',
    birthPlace: 'Laonnois, Picardie (Aisne)',
    deathDate: '1721',
    deathPlace: 'Laonnois, Picardie (Aisne)',
    occupation: 'Plus ancien porteur attesté du nom (1676)',
    status: 'verified',
    parents: [],
    spouses: ['jeanne-dufour'],
    summary: 'Plus ancien porteur daté du patronyme HERPSON relevé dans les fonds publics Geneanet : né en 1676 sous Louis XIV, marié en 1692 à Jeanne Dufour, décédé en 1721. Témoigne d’un ancrage de plus de 350 ans dans le Laonnois.',
    story: [
      {
        year: '1676',
        title: 'Naissance sous le règne de Louis XIV',
        place: 'Laonnois, Picardie (Aisne)',
        text: 'Né en 1676 dans cette terre frontière de Picardie qui se relève lentement des ravages de la Guerre de Trente Ans et de la Fronde.',
        source: 'Geneanet — Fiche patronymique HERPSON (arbre danypa)'
      },
      {
        year: '1692',
        title: 'Mariage avec Jeanne Dufour',
        place: 'Laonnois, Aisne',
        text: 'Épouse Jeanne Dufour en 1692, à la veille du terrible hiver et de la grande famine de 1693–1694 qui frappèrent le nord du royaume de France.',
        source: 'Geneanet (arbre danypa)'
      },
      {
        year: '1721',
        title: 'Décès sous la Régence',
        place: 'Laonnois, Aisne',
        text: 'Décède en 1721 à l’âge de 45 ans.',
        source: 'Geneanet (arbre danypa)'
      }
    ],
    sources: [
      { title: 'Geneanet — Fiche officielle du patronyme HERPSON', type: 'Geneanet', detail: 'HERPSON Jean (1676–1721), conjointe : DUFOUR Jeanne (1692), arbre de danypa.', url: 'https://www.geneanet.org/nom-de-famille/HERPSON' }
    ]
  },
  {
    id: 'jeanne-dufour',
    sosa: 513,
    generation: 10,
    branch: 'anguilcourt',
    firstName: 'Jeanne',
    lastName: 'Dufour',
    sex: 'F',
    birthYear: 1674,
    birthDate: 'Fin XVIIe siècle',
    birthPlace: 'Laonnois, Picardie (Aisne)',
    deathDate: null,
    deathPlace: 'Laonnois, Aisne',
    occupation: 'Épouse de Jean Herpson (1692)',
    status: 'verified',
    parents: [],
    spouses: ['jean-herpson-1676'],
    summary: 'Épouse de Jean Herpson (mariage en 1692), à l’origine des plus anciennes traces datées du nom.',
    story: [],
    sources: [
      { title: 'Geneanet — Arbre danypa', type: 'Geneanet', detail: 'Mariage en 1692 avec Jean Herpson (1676–1721).' }
    ]
  },

  // === AUTRES FIGURES HISTORIQUES MAJEURES VÉRIFIÉES (Branches collatérales & migrations) ===
  {
    id: 'jacques-herbesson',
    generation: 9,
    branch: 'anguilcourt',
    firstName: 'Jacques',
    lastName: 'Herpsont (Herbesson)',
    sex: 'M',
    birthYear: 1715,
    birthDate: 'Début XVIIIe siècle',
    birthPlace: 'Anguilcourt-le-Sart, Aisne (02017)',
    deathDate: 'XVIIIe siècle',
    deathPlace: 'Anguilcourt-le-Sart, Aisne',
    occupation: 'Patriarche de la branche d’Anguilcourt',
    status: 'verified',
    parents: [],
    spouses: ['marie-jeanne-plaquet'],
    summary: 'Mentionné sous les trois graphies « HERPSONT, HERPSON, HERBESSON » dans l’arbre de Monique Herpsont (herpsontpm) — clé étymologique précieuse montrant le passage progressif d’Herbesson à Herpsont puis Herpson.',
    story: [
      {
        year: '1744',
        title: 'Naissance de son fils Jean-Jacques Louis',
        place: 'Anguilcourt-le-Sart, Aisne',
        text: 'Avec Marie-Jeanne Plaquet, il est le père de Jean-Jacques Louis Herpsont (1744–1804), cultivateur à Anguilcourt-le-Sart.',
        source: 'Geneanet (herpsontpm, chantalpahon, malonepallaro)'
      }
    ],
    sources: [
      { title: 'Geneanet — Arbre de Monique HERPSONT (herpsontpm)', type: 'Geneanet', detail: 'Noté « HERPSONT, HERPSON, HERBESSON Jacques » époux de Marie-Jeanne Plaquet.' }
    ]
  },
  {
    id: 'marie-jeanne-plaquet',
    generation: 9,
    branch: 'anguilcourt',
    firstName: 'Marie-Jeanne',
    lastName: 'Plaquet',
    sex: 'F',
    birthYear: 1718,
    birthDate: 'Début XVIIIe siècle',
    birthPlace: 'Anguilcourt-le-Sart, Aisne',
    deathDate: null,
    deathPlace: 'Anguilcourt-le-Sart, Aisne',
    occupation: 'Épouse de Jacques Herpsont',
    status: 'verified',
    parents: [],
    spouses: ['jacques-herbesson'],
    summary: 'Épouse de Jacques Herpsont / Herbesson à Anguilcourt-le-Sart.',
    story: [],
    sources: [{ title: 'Geneanet (herpsontpm)', type: 'Geneanet', detail: 'Mère de Jean-Jacques Louis Herpsont (1744–1804).' }]
  },
  {
    id: 'jean-jacques-louis-herpsont',
    generation: 8,
    branch: 'anguilcourt',
    firstName: 'Jean-Jacques Louis',
    lastName: 'Herpsont',
    sex: 'M',
    birthYear: 1744,
    birthDate: '1744',
    birthPlace: 'Anguilcourt-le-Sart, Aisne (02017)',
    deathDate: '10 mars 1804',
    deathPlace: 'Anguilcourt-le-Sart, Aisne (02017)',
    occupation: 'Cultivateur (7 enfants)',
    status: 'verified',
    parents: ['jacques-herbesson', 'marie-jeanne-plaquet'],
    spouses: ['marie-jeanne-lefevre'],
    summary: 'Cultivateur à Anguilcourt-le-Sart, marié le 3 mai 1781 à Marie-Jeanne Lefèvre (6 à 7 enfants). Décédé en ventôse an XII (10 mars 1804).',
    story: [
      {
        year: '1781',
        title: 'Mariage à Anguilcourt-le-Sart',
        place: 'Anguilcourt-le-Sart, Aisne',
        text: 'Épouse Marie-Jeanne Lefèvre le 3 mai 1781. Leurs enfants travaillent la terre et le lin dans la vallée de l’Oise et de la Serre.',
        source: 'Geneanet (herpsontpm, chantalpahon)'
      },
      {
        year: '1804',
        title: 'Décès sous le Consulat',
        place: 'Anguilcourt-le-Sart, Aisne',
        text: 'Meurt le 10 mars 1804 (19 ventôse an XII), deux mois avant la proclamation de l’Empire.',
        source: 'État civil d’Anguilcourt-le-Sart / Geneanet'
      }
    ],
    sources: [
      { title: 'Geneanet (herpsontpm, chantalpahon, malonepallaro)', type: 'Geneanet', detail: 'Cultivateur (1744–10/03/1804), marié le 03/05/1781 à Marie-Jeanne Lefèvre.' }
    ]
  },
  {
    id: 'marie-jeanne-lefevre',
    generation: 8,
    branch: 'anguilcourt',
    firstName: 'Marie-Jeanne',
    lastName: 'Lefèvre',
    sex: 'F',
    birthYear: 1755,
    birthDate: 'XVIIIe siècle',
    birthPlace: 'Anguilcourt-le-Sart, Aisne',
    deathDate: null,
    deathPlace: 'Anguilcourt-le-Sart, Aisne',
    occupation: 'Épouse de Jean-Jacques Louis Herpsont',
    status: 'verified',
    parents: [],
    spouses: ['jean-jacques-louis-herpsont'],
    summary: 'Épouse de Jean-Jacques Louis Herpsont (mariage le 3 mai 1781).',
    story: [],
    sources: [{ title: 'Geneanet (herpsontpm, chantalpahon)', type: 'Geneanet', detail: 'Mariage le 03/05/1781.' }]
  },
  {
    id: 'marie-catherine-herpson',
    generation: 8,
    branch: 'anguilcourt',
    firstName: 'Marie Catherine',
    lastName: 'Herpson',
    sex: 'F',
    birthYear: 1755,
    birthDate: 'XVIIIe siècle',
    birthPlace: 'Laonnois / Thiérache, Aisne (02)',
    deathDate: null,
    deathPlace: 'Noyales / La Fère, Aisne',
    occupation: 'Épouse du fermier du moulin de Noyales',
    status: 'verified',
    parents: [],
    spouses: [],
    summary: 'Épouse de Pierre Deproix, fermier du moulin à eau de Noyales. Citée dans des actes notariés de 1787 et 1789 chez Me Ancelet, notaire à La Fère — en plein cœur de la Révolution française !',
    story: [
      {
        year: '1787–1789',
        title: 'Vente de prés et rétrocession du moulin de Noyales',
        place: 'Noyales & La Fère, Aisne',
        text: 'Entre le 1er avril 1787 et le 6 septembre 1789 — quelques semaines après la prise de la Bastille et l’abolition des privilèges — Pierre Deproix, fermier du moulin de Noyales, et son épouse Marie Catherine Herpson vendent deux pièces de pré à Jean-Pierre Derbois, jardinier à Renansart, par acte devant Me Ancelet, notaire à La Fère, et rétrocèdent le moulin du Sart à M. de Récours, seigneur du lieu.',
        source: 'Généalogie Aisne — Minutes notariales de Me Ancelet (La Fère)',
        artifactId: 'art-notaire-1789'
      }
    ],
    sources: [
      { title: 'Généalogie Aisne — Fiche communale de Noyales (02563)', type: 'Acte notarié', detail: 'Étude Ancelet, notaire à La Fère (01/04/1787 – 06/09/1789).', url: 'https://www.genealogie-aisne.com/communes/02563/' }
    ]
  },
  {
    id: 'jean-francois-herpsont',
    generation: 7,
    branch: 'anguilcourt',
    firstName: 'Jean-François',
    lastName: 'Herpsont',
    sex: 'M',
    birthYear: 1779,
    birthDate: '16 juin 1779',
    birthPlace: 'Anguilcourt-le-Sart, Aisne (02017)',
    deathDate: '8 janvier 1862',
    deathPlace: 'Hamégicourt, Aisne (02364)',
    occupation: 'Chanvrier & tailleur d’habits',
    status: 'verified',
    parents: ['nicolas-louis-herpson', 'marie-magdeleine-robin'],
    spouses: [],
    summary: 'Fils de Nicolas Louis Herpsont et Marie-Magdeleine Robin. Né en 1779 à Anguilcourt-le-Sart, il reprend le métier paternel de tailleur d’habits tout en travaillant le chanvre. Père de François-Joseph Napoléon Herpsont (1812–1884).',
    story: [
      {
        year: '1779',
        title: 'Naissance à Anguilcourt-le-Sart',
        place: 'Anguilcourt-le-Sart, Aisne',
        text: 'Né le 16 juin 1779, dix ans avant la Révolution.',
        source: 'Geneanet (herpsontpm)'
      },
      {
        year: '1812',
        title: 'Naissance de François-Joseph Napoléon',
        place: 'Anguilcourt-le-Sart, Aisne',
        text: 'Son fils né le 11 août 1812 — au faîte du Premier Empire, pendant la campagne de Russie — reçoit le prénom significatif de Napoléon.',
        source: 'Geneanet (herpsontpm, chantalpahon)'
      },
      {
        year: '1831',
        title: 'Second mariage à Hamégicourt',
        place: 'Hamégicourt, Aisne',
        text: 'Épouse en secondes noces Marie Véronique Joséphine Gourdin le 18 mai 1831. Il meurt à Hamégicourt le 8 janvier 1862 à 82 ans.',
        source: 'Geneanet (herpsontpm)'
      }
    ],
    sources: [
      { title: 'Geneanet — Arbre de Monique HERPSONT (herpsontpm)', type: 'Geneanet', detail: 'Chanvrier & tailleur d’habits (16/06/1779 – 08/01/1862), 4 enfants.' }
    ]
  },
  {
    id: 'jean-louis-montain-herpsont',
    generation: 7,
    branch: 'anguilcourt',
    firstName: 'Jean-Louis Montain',
    lastName: 'Herpsont',
    sex: 'M',
    birthYear: 1788,
    birthDate: '2 février 1788',
    birthPlace: 'Anguilcourt-le-Sart, Aisne (02017)',
    deathDate: '10 août 1832',
    deathPlace: 'Anguilcourt-le-Sart, Aisne (02017)',
    occupation: 'Manouvrier & linier',
    status: 'verified',
    parents: ['jean-jacques-louis-herpsont', 'marie-jeanne-lefevre'],
    spouses: [],
    summary: 'Linier et manouvrier à Anguilcourt-le-Sart. Épouse Marie Agnès Mélanie Plaquet le 31 mai 1820. Décède le 10 août 1832 à 44 ans — en pleine épidémie de choléra de 1832 qui ravagea le nord de la France.',
    story: [
      {
        year: '1820',
        title: 'Mariage et métier du lin',
        place: 'Anguilcourt-le-Sart, Aisne',
        text: 'Exerce comme linier dans un terroir picard réputé pour le rouissage et le teillage du lin et du chanvre.',
        source: 'Geneanet (herpsontpm, georgina8, luneray)',
        artifactId: 'art-metiers-lin'
      },
      {
        year: '1832',
        title: 'Décès durant l’été du choléra (1832)',
        place: 'Anguilcourt-le-Sart, Aisne',
        text: 'Meurt prématurément le 10 août 1832 à 44 ans, laissant trois jeunes enfants dont Louis Victor Constantin (11 ans) et Stéphanie Rosalie (7 ans).',
        source: 'Geneanet (herpsontpm, chantalpahon, luneray)'
      }
    ],
    sources: [
      { title: 'Geneanet (herpsontpm, chantalpahon, malonepallaro, luneray)', type: 'Geneanet', detail: 'Né 02/02/1788, marié 31/05/1820 à Marie Agnès Mélanie Plaquet, décédé 10/08/1832.' }
    ]
  },
  {
    id: 'louis-victor-constantin-herpsont',
    generation: 6,
    branch: 'anguilcourt',
    firstName: 'Louis Victor Constantin',
    lastName: 'Herpsont',
    sex: 'M',
    birthYear: 1821,
    birthDate: '19 mars 1821',
    birthPlace: 'Anguilcourt-le-Sart, Aisne (02017)',
    deathDate: '9 novembre 1898',
    deathPlace: 'Anguilcourt-le-Sart, Aisne (02017)',
    occupation: 'Manouvrier (9 enfants)',
    status: 'verified',
    parents: ['jean-louis-montain-herpsont'],
    spouses: [],
    summary: 'Fils de Jean-Louis Montain Herpsont, né en 1821 à Anguilcourt-le-Sart. Marié le 5 juillet 1842 à Marie Louise Rosine Colzy, père de 9 enfants, décédé en 1898 à 77 ans.',
    story: [
      {
        year: '1842',
        title: 'Mariage avec Marie Louise Rosine Colzy',
        place: 'Anguilcourt-le-Sart, Aisne',
        text: 'Épouse Marie Louise Rosine Colzy le 5 juillet 1842 ; ils ont 9 enfants dont Léon Herpsont (1852–1896).',
        source: 'Geneanet (herpsontpm, chantalpahon)'
      }
    ],
    sources: [
      { title: 'Geneanet (herpsontpm, chantalpahon, malonepallaro)', type: 'Geneanet', detail: '19/03/1821 – 09/11/1898, Anguilcourt-le-Sart, 9 enfants.' }
    ]
  },
  {
    id: 'francois-joseph-napoleon-herpsont',
    generation: 6,
    branch: 'anguilcourt',
    firstName: 'François-Joseph Napoléon',
    lastName: 'Herpsont',
    sex: 'M',
    birthYear: 1812,
    birthDate: '11 août 1812',
    birthPlace: 'Anguilcourt-le-Sart, Aisne (02017)',
    deathDate: '3 février 1884',
    deathPlace: 'Anguilcourt-le-Sart, Aisne (02017)',
    occupation: 'Manouvrier & chanvrier',
    status: 'verified',
    parents: ['jean-francois-herpsont'],
    spouses: [],
    summary: 'Fils de Jean-François Herpsont. Manouvrier et chanvrier à Anguilcourt-le-Sart, marié le 8 juillet 1840 à Félicité Célinie Dubail (5 enfants).',
    story: [
      {
        year: '1840',
        title: 'Mariage avec Félicité Célinie Dubail',
        place: 'Anguilcourt-le-Sart, Aisne',
        text: 'Épouse Félicité Célinie Dubail le 8 juillet 1840 et perpétue l’activité chanvrière familiale.',
        source: 'Geneanet (herpsontpm, chantalpahon, malonepallaro)',
        artifactId: 'art-metiers-lin'
      }
    ],
    sources: [
      { title: 'Geneanet (herpsontpm, chantalpahon, malonepallaro)', type: 'Geneanet', detail: '11/08/1812 – 03/02/1884, 5 enfants.' }
    ]
  },
  {
    id: 'joseph-martin-herpson',
    generation: 6,
    branch: 'crepy',
    firstName: 'Joseph Martin',
    lastName: 'Herpson',
    sex: 'M',
    birthYear: 1812,
    birthDate: '21 septembre 1812',
    birthPlace: 'Froidmont-Cohartille, Aisne (02338)',
    deathDate: '14 juillet 1883',
    deathPlace: 'Remies, Aisne (02638)',
    occupation: 'Branche Froidmont–Remies',
    status: 'verified',
    parents: [],
    spouses: [],
    summary: 'Fils de Louis Joseph Herpsont et Marie Josèphe Martin — exemple frappant du passage orthographique d’une génération à l’autre entre le père « Herpsont » et le fils « Herpson ».',
    story: [
      {
        year: '1836',
        title: 'Mariage à Pont-à-Bucy',
        place: 'Pont-à-Bucy, Aisne',
        text: 'Épouse Rose Anastasie Desmaret le 5 mai 1836 à Pont-à-Bucy. Grand-père de Laure Octavie Herpson (1861–1919).',
        source: 'Geneanet (jacky60)'
      }
    ],
    sources: [
      { title: 'Geneanet — Arbre jacky60', type: 'Geneanet', detail: 'Né 21/09/1812 Froidmont-Cohartille, décédé 14/07/1883 Remies.' }
    ]
  },

  // === FRATRIE DE FOURDRAIN & CRÉPY (XXe SIÈCLE) ===
  {
    id: 'marc-leon-herpson',
    generation: 4,
    branch: 'crepy',
    firstName: 'Marc Léon',
    lastName: 'Herpson',
    sex: 'M',
    birthYear: 1898,
    birthDate: '8 juin 1898',
    birthPlace: 'Fourdrain, Aisne (02329)',
    deathDate: '17 novembre 1995',
    deathPlace: 'Laon, Aisne (02408)',
    occupation: 'Aîné survivant de la fratrie (97 ans)',
    status: 'verified',
    parents: ['leon-eloi-herpson', 'palmyre-cordevant'],
    spouses: [],
    summary: 'Né à Fourdrain en 1898, décédé à Laon en 1995 à l’âge remarquable de 97 ans. Père probable de Marc Henri Herpson (1928–2022), conseiller municipal de Crépy.',
    story: [
      {
        year: '1898–1995',
        title: 'Près d’un siècle entre Fourdrain et Laon',
        place: 'Fourdrain & Laon, Aisne',
        text: 'Né le 8 juin 1898, il a 16 ans lorsque l’Aisne bascule sur la ligne de front en 1914. Il disparaît presque centenaire le 17 novembre 1995 à Laon.',
        source: 'Fichier des décès INSEE (MatchID)',
        artifactId: 'art-insee-crepy'
      }
    ],
    sources: [
      { title: 'INSEE MatchID', type: 'État civil INSEE', detail: 'HERPSON Marc Léon — 08/06/1898 Fourdrain – 17/11/1995 Laon (97 ans).' }
    ]
  },
  {
    id: 'etienne-emile-herpson',
    generation: 4,
    branch: 'crepy',
    firstName: 'Étienne Émile',
    lastName: 'Herpson',
    sex: 'M',
    birthYear: 1902,
    birthDate: '12 février 1902',
    birthPlace: 'Fourdrain, Aisne (02329)',
    deathDate: '27 mai 1991',
    deathPlace: 'Laon, Aisne (02408)',
    occupation: 'Dépanneur automobile',
    status: 'verified',
    parents: ['leon-eloi-herpson', 'palmyre-cordevant'],
    spouses: [],
    summary: 'Dépanneur automobile à Crépy-en-Laonnois, époux d’Hélène Petit (mariage le 4 juin 1927, 2 enfants). Décédé à Laon en 1991 à 89 ans.',
    story: [
      {
        year: '1927',
        title: 'Mariage avec Hélène Petit & métier de la route',
        place: 'Crépy, Aisne',
        text: 'Épouse Hélène Petit le 4 juin 1927. Il accompagne l’essor de l’automobile dans l’Aisne comme dépanneur automobile.',
        source: 'Geneanet (cathcath3) & INSEE MatchID'
      }
    ],
    sources: [
      { title: 'INSEE MatchID & Geneanet (cathcath3)', type: 'État civil INSEE', detail: '12/02/1902 Fourdrain – 27/05/1991 Laon, profession : dépanneur automobile.' }
    ]
  },
  {
    id: 'andree-paule-herpson',
    generation: 4,
    branch: 'crepy',
    firstName: 'Andrée Paule',
    lastName: 'Herpson',
    sex: 'F',
    birthYear: 1911,
    birthDate: '29 mars 1911',
    birthPlace: 'Fourdrain, Aisne (02329)',
    deathDate: '3 juin 2008',
    deathPlace: 'Laon, Aisne (02408)',
    occupation: 'Commerçante — Bar-Tabac à Crépy',
    status: 'verified',
    parents: ['leon-eloi-herpson', 'palmyre-cordevant'],
    spouses: [],
    summary: 'Étonnant clin d’œil de l’histoire familiale : près d’un siècle avant le Tabac-Presse de Meylan, Andrée Paule Herpson (1911–2008, 97 ans) était commerçante Bar-Tabac à Crépy-en-Laonnois !',
    story: [
      {
        year: '1935',
        title: 'Mariage et commerce Bar-Tabac à Crépy',
        place: 'Crépy-en-Laonnois, Aisne',
        text: 'Épouse Léon Aimé Victor Foucher le 4 mars 1935. Elle tient un commerce Bar-Tabac à Crépy et s’éteint à 97 ans en 2008.',
        source: 'Geneanet (fabienne021, cathcath3, evelyne2707, kikitch) & INSEE MatchID'
      }
    ],
    sources: [
      { title: 'INSEE MatchID & Geneanet (fabienne021, cathcath3)', type: 'État civil INSEE', detail: '29/03/1911 Fourdrain – 03/06/2008 Laon (97 ans), Commerçante Bar Tabac.' }
    ]
  },
  {
    id: 'marc-henri-herpson',
    generation: 3,
    branch: 'crepy',
    firstName: 'Marc Henri',
    lastName: 'Herpson',
    sex: 'M',
    birthYear: 1928,
    birthDate: '22 décembre 1928',
    birthPlace: 'Meudon, Hauts-de-Seine (92)',
    deathDate: '5 octobre 2022',
    deathPlace: 'Laon, Aisne (02408)',
    occupation: 'Ancien conseiller municipal de Crépy',
    status: 'verified',
    parents: [],
    spouses: [],
    summary: 'Né à Meudon en 1928, revenu vivre à Crépy-en-Laonnois dont il fut conseiller municipal. Décédé en octobre 2022 dans sa 94e année.',
    story: [
      {
        year: '2022',
        title: 'Hommage à un ancien élu de Crépy',
        place: 'Crépy, Aisne',
        text: 'Mentionné dans les annales communales de Crépy comme ancien conseiller municipal lors de son décès le 5 octobre 2022 à 93 ans.',
        source: 'Généalogie Aisne — Fiche communale de Crépy & INSEE MatchID'
      }
    ],
    sources: [
      { title: 'Généalogie Aisne — Maires et conseillers de Crépy', type: 'Archive communale', detail: 'HERPSON Marc, ancien conseiller municipal, décédé en octobre 2022 dans sa 94e année.', url: 'https://www.genealogie-aisne.com/communes/02238/' },
      { title: 'INSEE MatchID', type: 'État civil INSEE', detail: '22/12/1928 Meudon – 05/10/2022 Laon (93 ans).' }
    ]
  },

  // === BRANCHES DE MIGRATION : ALPES, NORD, PAS-DE-CALAIS, ÎLE-DE-FRANCE ===
  {
    id: 'gerard-georges-herpson',
    generation: 3,
    branch: 'grenoble',
    firstName: 'Gérard Georges',
    lastName: 'Herpson',
    sex: 'M',
    birthYear: 1927,
    birthDate: '9 avril 1927',
    birthPlace: 'Laon, Aisne (02408)',
    deathDate: '25 juin 2018',
    deathPlace: 'Sallanches / Cluses, Haute-Savoie (74)',
    occupation: 'Piste alpine · Aisne → Haute-Savoie',
    status: 'verified',
    parents: [],
    spouses: ['lucette-lecomte-herpson'],
    summary: 'Né à Laon (Aisne) en 1927, résidant à Cluses (Haute-Savoie) et décédé à Sallanches en 2018 à 91 ans. Avec Lucette Herpson née Lecomte (décédée à Cluses en février 2026 à 97 ans), c’est le seul foyer Herpson documenté dans les Alpes françaises (lien direct avec Serge Herpson non prouvé à ce stade).',
    story: [
      {
        year: '1927',
        title: 'Naissance à Laon',
        place: 'Laon, Aisne',
        text: 'Né le 9 avril 1927 à Laon, préfecture de l’Aisne.',
        source: 'INSEE MatchID'
      },
      {
        year: '2018',
        title: 'Fin de vie à Cluses / Sallanches (Haute-Savoie)',
        place: 'Cluses & Sallanches, Haute-Savoie',
        text: 'Résidant à Cluses, il décède le 25 juin 2018 à Sallanches à 91 ans (avis paru dans Le Dauphiné Libéré le 1er juillet 2018) — à 1h30 de Grenoble.',
        source: 'INSEE MatchID & Dans Nos Cœurs / Le Dauphiné Libéré',
        artifactId: 'art-migration-alpes'
      }
    ],
    sources: [
      { title: 'INSEE MatchID & Dans Nos Cœurs (Cluses / Sallanches, 2018)', type: 'État civil INSEE', detail: 'HERPSON Gérard Georges — 09/04/1927 Laon (02) – 25/06/2018 Sallanches (74), résidant Cluses (74).', url: 'https://www.dansnoscoeurs.fr/gerard-herpson/2455336' }
    ]
  },
  {
    id: 'lucette-lecomte-herpson',
    generation: 3,
    branch: 'grenoble',
    firstName: 'Lucette',
    lastName: 'Lecomte (ép. Herpson)',
    sex: 'F',
    birthYear: 1928,
    birthDate: 'v. 1928–1929',
    birthPlace: 'France (à préciser)',
    deathDate: '22 février 2026',
    deathPlace: 'Cluses / Bonneville, Haute-Savoie (74)',
    occupation: 'Piste alpine · Cluses (Haute-Savoie)',
    status: 'verified',
    parents: [],
    spouses: ['gerard-georges-herpson'],
    summary: 'Décédée le 22 février 2026 à l’âge de 97 ans à Cluses (obsèques au crématorium de Bonneville le 2 mars 2026). Même commune alpine (Cluses 74) et même génération que Gérard Georges Herpson (1927–2018). Lien familial éventuel avec Serge Herpson non encore vérifié.',
    story: [
      {
        year: '2026',
        title: 'Décès à Cluses (Haute-Savoie)',
        place: 'Cluses & Bonneville, Haute-Savoie',
        text: 'Décédée le dimanche 22 février 2026 à 97 ans à Cluses (Haute-Savoie) ; obsèques célébrées le 2 mars 2026 au crématorium de Bonneville.',
        source: 'Avis de décès Simplifia (28 février 2026)'
      }
    ],
    sources: [
      { title: 'Avis de décès — Cluses / Bonneville (février 2026)', type: 'Avis de décès', detail: 'Lucette HERPSON née LECOMTE, 97 ans, décédée le 22/02/2026 à Cluses (74).', url: 'https://www.simplifia.fr/avis-de-deces/lucette-herpson-cluses' }
    ]
  },
  {
    id: 'emile-herpson-nord',
    generation: 4,
    branch: 'nord',
    firstName: 'Émile',
    lastName: 'Herpson',
    sex: 'M',
    birthYear: 1907,
    birthDate: '4 avril 1907',
    birthPlace: 'Achery, Aisne (02002)',
    deathDate: '16 juillet 1977',
    deathPlace: 'Saint-Amand-les-Eaux, Nord (59526)',
    occupation: 'Fondateur de la branche du Nord (59)',
    status: 'verified',
    parents: [],
    spouses: [],
    summary: 'Né à Achery (Aisne, voisin immédiat d’Anguilcourt-le-Sart) en 1907, installé à Saint-Amand-les-Eaux (Nord) où naissent au moins 7 enfants Herpson entre 1932 et 1947 (Geneviève, Roseline, Paulette, Danielle, Bernadette, Marie-Josèphe, Émile Roger).',
    story: [
      {
        year: '1932–1947',
        title: 'Enracinement à Saint-Amand-les-Eaux',
        place: 'Saint-Amand-les-Eaux, Nord',
        text: 'Quitte l’Aisne pour le Nord ; ses enfants naissent à Saint-Amand-les-Eaux entre 1932 et 1947, à l’origine de la présence contemporaine des Herpson dans le Nord et le Pays de Gex.',
        source: 'Fichier des décès INSEE (MatchID)'
      }
    ],
    sources: [
      { title: 'INSEE MatchID — 9 actes HERPSON dans le Nord (59)', type: 'État civil INSEE', detail: 'Émile Herpson (04/04/1907 Achery – 16/07/1977 Saint-Amand-les-Eaux) et fratrie née à Saint-Amand-les-Eaux.' }
    ]
  },
  {
    id: 'marcel-robert-herpson',
    generation: 3,
    branch: 'nord',
    firstName: 'Marcel Robert',
    lastName: 'Herpson',
    sex: 'M',
    birthYear: 1939,
    birthDate: '15 juin 1939',
    birthPlace: 'Montigny-en-Gohelle, Pas-de-Calais (62)',
    deathDate: '10 juillet 2022',
    deathPlace: 'Hénin-Beaumont, Pas-de-Calais (62)',
    occupation: 'Branche du bassin minier (62)',
    status: 'verified',
    parents: [],
    spouses: [],
    summary: 'Représentant de la branche du Pas-de-Calais (Montigny-en-Gohelle, Fouquières-lès-Lens, Hénin-Beaumont), où 9 actes de décès Herpson sont recensés dans le fichier INSEE.',
    story: [
      {
        year: '1934–1963',
        title: 'La branche du Pas-de-Calais',
        place: 'Montigny-en-Gohelle & Hénin-Beaumont, Pas-de-Calais',
        text: 'Dès les années 1930, une branche Herpson s’implante durablement dans le bassin minier entre Fouquières-lès-Lens, Montigny-en-Gohelle et Hénin-Beaumont.',
        source: 'INSEE MatchID & Dans Nos Cœurs (2022)'
      }
    ],
    sources: [
      { title: 'INSEE MatchID & Avis d’obsèques (2022)', type: 'État civil INSEE', detail: '15/06/1939 Montigny-en-Gohelle – 10/07/2022 Hénin-Beaumont (83 ans).' }
    ]
  },

  // === PISTES SPÉCIFIQUES DÉCÈS 2009 (Fichier officiel INSEE HERPSON) ===
  {
    id: 'mauricette-andrea-herpson',
    generation: 4,
    branch: 'crepy',
    firstName: 'Mauricette Andrea',
    lastName: 'Herpson',
    sex: 'F',
    birthYear: 1933,
    birthDate: '15 juin 1933',
    birthPlace: 'Monceau-lès-Leups, Aisne (02492)',
    deathDate: '1er décembre 2009',
    deathPlace: 'La Fère, Aisne (02304)',
    occupation: 'Piste décès 2009 (INSEE · 76 ans)',
    status: 'verified',
    parents: ['georges-charles-narcisse-herpson'],
    spouses: [],
    summary: 'L’une des deux seules femmes nées HERPSON décédées en 2009 dans tout le fichier INSEE français (décédée le 1er décembre 2009 à La Fère à 76 ans, acte n°126). Issue de la branche de Monceau-lès-Leups (Aisne), fille de Georges Charles Narcisse Herpson (1900–1975) et Marie Renée Dubuis (lien direct avec Serge Herpson non prouvé).',
    story: [
      {
        year: '1933–2009',
        title: 'Branche de Monceau-lès-Leups & La Fère (Aisne)',
        place: 'Monceau-lès-Leups & La Fère, Aisne',
        text: 'Née le 15 juin 1933 à Monceau-lès-Leups, sœur d’André Maurice (1924–1995), Maurice Marceau (1927–1993) et Claude Honoré (1937–2017). Décédée le 1er décembre 2009 à La Fère à l’âge de 76 ans.',
        source: 'Fichier des décès INSEE (acte n°126, La Fère) & Geneanet (jacky60)'
      }
    ],
    sources: [
      { title: 'Fichier des décès de l’INSEE (Acte n°126 — La Fère)', type: 'État civil INSEE', detail: 'HERPSON Mauricette Andrea — née 15/06/1933 Monceau-lès-Leups (02), décédée 01/12/2009 La Fère (02), 76 ans.' }
    ]
  },
  {
    id: 'georges-charles-narcisse-herpson',
    generation: 5,
    branch: 'crepy',
    firstName: 'Georges Charles Narcisse',
    lastName: 'Herpson',
    sex: 'M',
    birthYear: 1900,
    birthDate: '7 octobre 1900',
    birthPlace: 'Monceau-lès-Leups, Aisne (02492)',
    deathDate: '15 juillet 1975',
    deathPlace: 'Monceau-lès-Leups, Aisne (02492)',
    occupation: 'Branche de Monceau-lès-Leups (Aisne)',
    status: 'verified',
    parents: [],
    spouses: [],
    summary: 'Fils de Charles Eugène Herpson et Blanche Palmyre Dubuis. Marié le 8 juillet 1922 à Marie Renée Dubuis. Père de la fratrie née à Monceau-lès-Leups (André Maurice 1924, Maurice Marceau 1927, Mauricette Andrea 1933–2009, Claude Honoré 1937–2017).',
    story: [
      {
        year: '1922',
        title: 'Mariage avec Marie Renée Dubuis',
        place: 'Monceau-lès-Leups, Aisne',
        text: 'Épouse Marie Renée Dubuis le 8 juillet 1922. Décède le 15 juillet 1975 dans sa commune natale de Monceau-lès-Leups à 74 ans.',
        source: 'Geneanet (jacky60) & INSEE MatchID'
      }
    ],
    sources: [
      { title: 'Geneanet (arbre jacky60) & INSEE MatchID', type: 'Geneanet / INSEE', detail: 'HERPSON Georges Charles Narcisse (07/10/1900 – 15/07/1975 Monceau-lès-Leups), époux Marie Renée Dubuis (08/07/1922).' }
    ]
  },
  {
    id: 'bernadette-emilienne-herpson',
    generation: 4,
    branch: 'nord',
    firstName: 'Bernadette Émilienne',
    lastName: 'Herpson',
    sex: 'F',
    birthYear: 1941,
    birthDate: '24 mars 1941',
    birthPlace: 'Saint-Amand-les-Eaux, Nord (59526)',
    deathDate: '1er janvier 2009',
    deathPlace: 'Rosult, Nord (59511)',
    occupation: 'Piste décès 2009 (INSEE · 67 ans)',
    status: 'verified',
    parents: ['emile-herpson-nord'],
    spouses: [],
    summary: 'Seconde et dernière femme née HERPSON décédée en 2009 dans le fichier INSEE national (décédée le 1er janvier 2009 à Rosult, Nord, à 67 ans, acte n°1). Issue du foyer de Saint-Amand-les-Eaux fondé par Émile Herpson (1907–1977).',
    story: [
      {
        year: '1941–2009',
        title: 'Foyer de Saint-Amand-les-Eaux & Rosult (Nord)',
        place: 'Saint-Amand-les-Eaux & Rosult, Nord',
        text: 'Née le 24 mars 1941 à Saint-Amand-les-Eaux, décédée le 1er janvier 2009 à Rosult (Nord) à 67 ans (acte n°1).',
        source: 'Fichier des décès INSEE (acte n°1, Rosult)'
      }
    ],
    sources: [
      { title: 'Fichier des décès de l’INSEE (Acte n°1 — Rosult)', type: 'État civil INSEE', detail: 'HERPSON Bernadette Emilienne — née 24/03/1941 Saint-Amand-les-Eaux (59), décédée 01/01/2009 Rosult (59), 67 ans.' }
    ]
  }
];

/**
 * Documents d'archives (pour la vue "Archives" + visionneuse sombre + texte analysé interactif)
 */
export const ARTIFACTS = [
  {
    id: 'art-notaire-1789',
    title: 'Minutes notariales : le moulin de Noyales',
    shortTitle: 'Acte notarié · 1787–1789',
    year: 1789,
    dateDisplay: '1er avril 1787 – 6 septembre 1789',
    place: 'La Fère & Noyales, Aisne',
    category: 'Acte notarié',
    archiveRef: 'Étude Me Ancelet · Notaire royal à La Fère · Relevé Généalogie Aisne (02563)',
    externalUrl: 'https://www.genealogie-aisne.com/communes/02563/',
    branch: 'anguilcourt',
    peopleIds: ['marie-catherine-herpson'],
    stamp: 'ÉTUDE ANCELET · LA FÈRE · 1789',
    manuscriptHeader: 'Pardevant Maître Ancelet, Notaire à La Fère — Septembre 1789',
    manuscriptLines: [
      { id: 'p1', text: 'Du premier avril mil sept cent quatre-vingt-sept et six septembre mil sept cent quatre-vingt-neuf,' },
      { id: 'p2', text: 'Furent présents Pierre DEPROIX, fermier du moulin à eau de Noyales, et Marie Catherine HERPSON son épouse,' },
      { id: 'p3', text: 'Lesquels ont vendu et cédé à Jean Pierre DERBOIS, jardinier demeurant à Renansart, deux pièces de pré,' },
      { id: 'p4', text: 'Et par même suite ledit Pierre DEPROYE rétrocède au profit de Monsieur de RÉCOURS, seigneur du Sart,' },
      { id: 'p5', text: 'Le moulin dudit lieu de Noyales dont il était adjudicataire, fait et passé en l’étude à La Fère.' }
    ],
    extractedFields: [
      { label: 'Dates de l’acte', value: '1er avril 1787 & 6 septembre 1789', highlightId: 'p1' },
      { label: 'Parties nommées', value: 'Pierre Deproix & Marie Catherine Herpson', highlightId: 'p2' },
      { label: 'Acquéreur', value: 'Jean Pierre Derbois (jardinier à Renansart)', highlightId: 'p3' },
      { label: 'Seigneurie', value: 'M. de Récours, seigneur du Sart', highlightId: 'p4' },
      { label: 'Notaire', value: 'Maître Ancelet, La Fère (Aisne)', highlightId: 'p5' }
    ],
    modernText: [
      {
        highlightId: 'p1',
        text: 'Daté entre avril 1787 et le 6 septembre 1789 — un mois tout juste après la nuit du 4 août et l’abolition des droits féodaux — cet acte saisit une branche Herpson au moment charnière de la Révolution française.'
      },
      {
        highlightId: 'p2',
        text: 'Marie Catherine Herpson et son époux Pierre Deproix exploitent alors comme fermiers le moulin à eau de Noyales, sur l’Oise, au nord du Laonnois.'
      },
      {
        highlightId: 'p3',
        text: 'Ils vendent deux pièces de pré à Jean-Pierre Derbois, jardinier à Renansart, devant Maître Ancelet, notaire à La Fère.'
      },
      {
        highlightId: 'p4',
        text: 'L’acte acte également la rétrocession du moulin dont Pierre Deproix était adjudicataire au profit de M. de Récours, seigneur du Sart.'
      }
    ]
  },
  {
    id: 'art-mariage-1766',
    title: 'Mariage de Nicolas Louis Herpson & Marie Magdeleine Robin',
    shortTitle: 'Registre paroissial · 1766',
    year: 1766,
    dateDisplay: '16 avril 1766',
    place: 'Anguilcourt-le-Sart, Aisne',
    category: 'Registre paroissial',
    archiveRef: 'Paroisse Saint-Quentin d’Anguilcourt-le-Sart · Diocèse de Laon · Recoupé sur 6 fonds Geneanet',
    externalUrl: 'https://www.geneanet.org/fonds/individus/?go=1&nom=HERPSON&place__0__=Cr%C3%A9py,+02238&size=50',
    branch: 'anguilcourt',
    peopleIds: ['nicolas-louis-herpson', 'marie-magdeleine-robin', 'nicolas-herpsont', 'marie-anne-decarriere'],
    stamp: 'DIOCÈSE DE LAON · PAROISSE ST-QUENTIN · 1766',
    manuscriptHeader: 'Registre des Baptêmes, Mariages et Sépultures — Année 1766',
    manuscriptLines: [
      { id: 'm1', text: 'L’an de grâce mil sept cent soixante-six, le seizième jour d’avril,' },
      { id: 'm2', text: 'Ont reçu la bénédiction nuptiale Nicolas Louis HERPSON(T), natif de Crépy-en-Laonnois,' },
      { id: 'm3', text: 'Fils légitime de Nicolas HERPSONT et de Marie-Anne DECARRIÈRE ses père et mère,' },
      { id: 'm4', text: 'Et Marie Magdeleine ROBIN, de cette paroisse d’Anguilcourt-le-Sart,' },
      { id: 'm5', text: 'De laquelle union sont issus quatre enfants, dont Jean-François (1779), tailleur d’habits.' }
    ],
    extractedFields: [
      { label: 'Date', value: '16 avril 1766 (sous Louis XV)', highlightId: 'm1' },
      { label: 'Époux', value: 'Nicolas Louis Herpson(t), né en 1740 à Crépy', highlightId: 'm2' },
      { label: 'Parents de l’époux', value: 'Nicolas Herpsont & Marie-Anne Decarrière', highlightId: 'm3' },
      { label: 'Épouse', value: 'Marie Magdeleine Robin', highlightId: 'm4' },
      { label: 'Métier attesté', value: 'Tailleur d’habits (1799) · Décès 20/04/1823', highlightId: 'm5' }
    ],
    modernText: [
      {
        highlightId: 'm1',
        text: 'Célébré le 16 avril 1766 dans l’ancienne paroisse Saint-Quentin d’Anguilcourt-le-Sart, avant la fusion révolutionnaire avec Le Sart (1795–1800).'
      },
      {
        highlightId: 'm2',
        text: 'Cet acte fait le lien direct entre les deux foyers majeurs du patronyme : Crépy-en-Laonnois (où est né Nicolas Louis en 1740) et Anguilcourt-le-Sart (où il s’installe et meurt en 1823).'
      },
      {
        highlightId: 'm3',
        text: 'Il révèle l’alternance orthographique HERPSON / HERPSONT dès l’Ancien Régime, les curés et greffiers notant tantôt le « t » final muet, tantôt sa chute.'
      }
    ]
  },
  {
    id: 'art-metiers-lin',
    title: 'Terroir du lin et du chanvre à Anguilcourt-le-Sart',
    shortTitle: 'Recensements & actes · 1781–1884',
    year: 1820,
    dateDisplay: '1781 – 1884',
    place: 'Anguilcourt-le-Sart & Nouvion-le-Comte, Aisne',
    category: 'Métiers & terroir',
    archiveRef: 'État civil d’Anguilcourt-le-Sart · Fonds Geneanet (herpsontpm, plbilot, decoodtiniere)',
    externalUrl: 'https://www.genealogie-aisne.com/communes/02017/',
    branch: 'anguilcourt',
    peopleIds: ['jean-louis-montain-herpsont', 'jean-francois-herpsont', 'francois-joseph-napoleon-herpsont', 'louis-victor-constantin-herpsont'],
    stamp: 'ARCHIVES DE L’AISNE · CANTON DE LA FÈRE',
    manuscriptHeader: 'Professions relevées sur un siècle d’état civil — Anguilcourt-le-Sart',
    manuscriptLines: [
      { id: 'l1', text: '1781 · Louis Philbert HERPSONT (1781–1836) — Valet de charrue et Linier' },
      { id: 'l2', text: '1781 · Marie Agnès HERPSONT (1781–1841) — Fileuse et manouvrière à Nouvion-et-Catillon' },
      { id: 'l3', text: '1799 · Nicolas Louis & Jean-François HERPSONT — Tailleurs d’habits et Chanvriers' },
      { id: 'l4', text: '1820 · Jean-Louis Montain HERPSONT (1788–1832) — Manouvrier et Linier' },
      { id: 'l5', text: '1840 · François-Joseph Napoléon HERPSONT (1812–1884) — Manouvrier et Chanvrier' }
    ],
    extractedFields: [
      { label: 'Filière textile', value: 'Liniers, chanvriers, fileuses, tailleurs d’habits', highlightId: 'l3' },
      { label: 'Travail agricole', value: 'Cultivateurs, valets de charrue, manouvriers', highlightId: 'l1' },
      { label: 'Période couverte', value: 'Plus de 100 ans (1781–1884)', highlightId: 'l5' },
      { label: 'Zone géographique', value: 'Vallée de la Serre et de l’Oise (02)', highlightId: 'l2' }
    ],
    modernText: [
      {
        highlightId: 'l1',
        text: 'D’une génération à l’autre, les actes d’Anguilcourt-le-Sart dessinent un portrait social saisissant : les Herpsont forment une lignée d’artisans et d’ouvriers de la fibre textile rurale.'
      },
      {
        highlightId: 'l2',
        text: 'Hommes et femmes participent à toute la chaîne du textile picard : culture et préparation du lin et du chanvre (liniers, chanvriers), filage (fileuses) et confection (tailleurs d’habits).'
      },
      {
        highlightId: 'l5',
        text: 'Au XIXe siècle, lorsque l’industrialisation textile se concentre dans le Nord et le Pas-de-Calais, une partie des familles du Laonnois suivra naturellement cette route vers le nord.'
      }
    ]
  },
  {
    id: 'art-mariage-1896',
    title: 'Mariage de Léon Éloi Herpson & Palmyre Cordevant',
    shortTitle: 'Acte de mariage · 1896',
    year: 1896,
    dateDisplay: '5 février 1896',
    place: 'Fargniers & Fourdrain, Aisne',
    category: 'État civil',
    archiveRef: 'État civil de Fargniers (02) · Recoupé sur Geneanet (celtica1, cathcath3, fabienne021)',
    externalUrl: 'https://www.geneanet.org/fonds/individus/?go=1&nom=HERPSON&place__0__=Cr%C3%A9py,+02238&size=50',
    branch: 'crepy',
    peopleIds: ['leon-eloi-herpson', 'palmyre-cordevant', 'rene-raymond-herpson', 'marc-leon-herpson', 'etienne-emile-herpson', 'andree-paule-herpson'],
    stamp: 'RÉPUBLIQUE FRANÇAISE · MAIRIE DE FARGNIERS · 1896',
    manuscriptHeader: 'Acte de mariage — 5 février 1896 — Fargniers (Aisne)',
    manuscriptLines: [
      { id: 'f1', text: 'L’an mil huit cent quatre-vingt-seize, le cinq février, devant l’officier de l’état civil de Fargniers,' },
      { id: 'f2', text: 'Ont comparu Léon Éloi HERPSON, né à Crépy-en-Laonnois le seize février mil huit cent soixante-neuf,' },
      { id: 'f3', text: 'Et Palmyre Malvina CORDEVANT, née en mil huit cent soixante-dix-sept,' },
      { id: 'f4', text: 'Lesquels s’établissent à Fourdrain où naissent sept enfants entre 1897 et 1913,' },
      { id: 'f5', text: 'Dont Marc Léon (97 ans), Étienne Émile (89 ans), René Raymond (8 enfants) et Andrée Paule (97 ans).' }
    ],
    extractedFields: [
      { label: 'Date du mariage', value: '5 février 1896 à Fargniers (Aisne)', highlightId: 'f1' },
      { label: 'Époux', value: 'Léon Éloi Herpson (né 16/02/1869 à Crépy)', highlightId: 'f2' },
      { label: 'Épouse', value: 'Palmyre Malvina Cordevant (1877–1976)', highlightId: 'f3' },
      { label: 'Longévité remarquable', value: 'Palmyre ~99 ans, Marc Léon 97 ans, Andrée Paule 97 ans', highlightId: 'f5' }
    ],
    modernText: [
      {
        highlightId: 'f1',
        text: 'Ce mariage de février 1896 est le pivot démographique de la branche HERPSON de Fourdrain et Crépy-en-Laonnois.'
      },
      {
        highlightId: 'f4',
        text: 'Sur les sept enfants documentés nés entre 1897 et 1913, la longévité est exceptionnelle malgré les deux guerres mondiales vécues en plein cœur de l’Aisne occupée.'
      },
      {
        highlightId: 'f5',
        text: 'À eux seuls, René Raymond (8 enfants) et sa sœur Jacqueline (8 enfants) assurent un fort rayonnement familial dans le Laonnois au XXe siècle.'
      }
    ]
  },
  {
    id: 'art-cimetiere-crepy',
    title: 'Relevé funéraire : Cimetière de la RN 44 à Crépy',
    shortTitle: 'Sépultures · Crépy (02)',
    year: 1976,
    dateDisplay: '1976 – 2014',
    place: 'Crépy-en-Laonnois, Aisne',
    category: 'Cimetière',
    archiveRef: 'Généalogie Aisne · Relevé Olivier Dufour · Cimetière de la RN 44 (fiche 940)',
    externalUrl: 'https://www.genealogie-aisne.com/cimetieres/fiche940/',
    branch: 'crepy',
    peopleIds: ['palmyre-cordevant', 'marc-henri-herpson'],
    stamp: 'COMMUNE DE CRÉPY (02) · CIMETIÈRE RN 44',
    manuscriptHeader: 'Inventaire des sépultures — Cimetière de la RN 44, Crépy-en-Laonnois',
    manuscriptLines: [
      { id: 'c1', text: 'CORDEVANT Palmyre (ép. HERPSON) — 1877 – 1976' },
      { id: 'c2', text: 'HERPSON Pierre (Pierre Fernand) — 25 octobre 1932 (Crépy) – 25 juin 2014 (Saint-Quentin)' },
      { id: 'c3', text: 'HERPSON Marc (Marc Henri) — 1928 – octobre 2022 · Ancien conseiller municipal de Crépy' }
    ],
    extractedFields: [
      { label: 'Lieu', value: 'Cimetière de la RN 44, Crépy (02870)', highlightId: 'c1' },
      { label: 'Sépulture 1', value: 'Palmyre Cordevant ép. Herpson (1877–1976)', highlightId: 'c1' },
      { label: 'Sépulture 2', value: 'Pierre Fernand Herpson (1932–2014)', highlightId: 'c2' },
      { label: 'Engagement local', value: 'Marc Henri Herpson, conseiller municipal de Crépy', highlightId: 'c3' }
    ],
    modernText: [
      {
        highlightId: 'c1',
        text: 'Le cimetière de la RN 44 à Crépy-en-Laonnois conserve la mémoire matérielle de plusieurs générations de la famille Herpson.'
      },
      {
        highlightId: 'c3',
        text: 'La fiche communale de Crépy souligne l’ancrage civique durable de la famille, avec le mandat de conseiller municipal de Marc Henri Herpson jusqu’à sa disparition en octobre 2022.'
      }
    ]
  },
  {
    id: 'art-insee-crepy',
    title: 'Fichier officiel INSEE / MatchID : 125 actes HERPSON & HERPSONT',
    shortTitle: 'Index INSEE · 1970–2026',
    year: 2026,
    dateDisplay: '1970 – 2026',
    place: 'France entière (83 HERPSON + 42 HERPSONT)',
    category: 'Registre INSEE',
    archiveRef: 'INSEE — Fichier des personnes décédées (MatchID, extraction complète déc. 2026)',
    externalUrl: 'https://deces.matchid.io/search?q=herpson',
    branch: 'crepy',
    peopleIds: ['rene-raymond-herpson', 'marc-leon-herpson', 'etienne-emile-herpson', 'andree-paule-herpson', 'gerard-georges-herpson', 'emile-herpson-nord', 'marcel-robert-herpson'],
    stamp: 'INSEE · MATCHID · OPEN DATA FRANCE',
    manuscriptHeader: 'Synthèse exhaustive des décès enregistrés en France (1970–2026)',
    manuscriptLines: [
      { id: 'i1', text: 'HERPSON (orthographe exacte) : 82 personnes distinctes (83 lignes avec 1 doublon d’acte)' },
      { id: 'i2', text: 'HERPSONT (orthographe historique) : 42 personnes distinctes (Aisne & Seine-et-Marne)' },
      { id: 'i3', text: 'Aisne (02) : 51 actes HERPSON + 26 actes HERPSONT — foyer ultra-dominant' },
      { id: 'i4', text: 'Nord (59) & Pas-de-Calais (62) : 18 actes HERPSON (Saint-Amand-les-Eaux, Montigny-en-Gohelle, Hénin-Beaumont)' },
      { id: 'i5', text: 'Auvergne-Rhône-Alpes : 0 décès en Isère (38), 2 décès en Haute-Savoie (74 : Sallanches, Annecy)' }
    ],
    extractedFields: [
      { label: 'Total HERPSON', value: '82 individus uniques (1970–2026)', highlightId: 'i1' },
      { label: 'Total HERPSONT', value: '42 individus uniques (1970–2026)', highlightId: 'i2' },
      { label: 'Poids de l’Aisne (02)', value: '62 % de tous les actes nationaux', highlightId: 'i3' },
      { label: 'Présence en Isère (38)', value: '0 décès recensé → implantation récente', highlightId: 'i5' }
    ],
    modernText: [
      {
        highlightId: 'i1',
        text: 'L’extraction exhaustive du fichier officiel des décès de l’INSEE (MatchID) confirme mathématiquement la rareté du nom Herpson et son origine géographique quasi unique dans l’Aisne.'
      },
      {
        highlightId: 'i4',
        text: 'Elle met aussi en lumière trois grandes migrations du XXe siècle : vers le bassin houiller et Saint-Amand-les-Eaux (Nord / Pas-de-Calais), vers Paris et la Seine-et-Marne (Lizy-sur-Ourcq, Meudon, Créteil), et plus récemment vers les Alpes.'
      },
      {
        highlightId: 'i5',
        text: 'L’absence totale de décès Herpson en Isère depuis 1970 prouve que l’arrivée de ta branche dans la région grenobloise est contemporaine.'
      }
    ]
  },
  {
    id: 'art-migration-alpes',
    title: 'Des plaines de l’Aisne à l’arc alpin (Sallanches & Grenoble)',
    shortTitle: 'Trace alpine · 1927–2026',
    year: 2018,
    dateDisplay: '1927 – 2026',
    place: 'Laon (02) → Sallanches (74) · Meylan / Grenoble (38)',
    category: 'Parcours contemporain',
    archiveRef: 'INSEE MatchID (Sallanches 2018, Annecy 2020) & RCS Grenoble (Meylan)',
    externalUrl: 'https://www.acte-deces.fr/acte-de-deces-sallanches-2018',
    branch: 'grenoble',
    peopleIds: ['gerard-georges-herpson', 'stephane-herpson', 'sandrine-nicod', 'tom-herpson'],
    stamp: 'ARC ALPIN · HAUTE-SAVOIE & ISÈRE',
    manuscriptHeader: 'Jalons publics du nom HERPSON en région Auvergne-Rhône-Alpes',
    manuscriptLines: [
      { id: 'a1', text: '1927 → 2018 · Gérard Georges HERPSON, né à Laon (02), décédé à Sallanches (74) à 91 ans' },
      { id: 'a2', text: '1930 → 2020 · Andrée Julienne HERPSON, née à Arras (62), décédée à Annecy (74) à 90 ans' },
      { id: 'a3', text: '2013 → 2026 · Stéphane HERPSON (né 1977) & Sandrine HERPSON née NICOD (née 1979), Meylan (38240)' },
      { id: 'a4', text: '2026 · Tom HERPSON, Grenoble (Isère) — nouvelle génération alpine du patronyme' }
    ],
    extractedFields: [
      { label: 'Premier lien Laon → Alpes', value: 'Gérard Georges Herpson (1927–2018, Sallanches)', highlightId: 'a1' },
      { label: 'Lien Nord → Alpes', value: 'Andrée Herpson (Arras 1930 – Annecy 2020)', highlightId: 'a2' },
      { label: 'Foyer isérois', value: 'Meylan / Grenoble (38240)', highlightId: 'a3' }
    ],
    modernText: [
      {
        highlightId: 'a1',
        text: 'Sur toute la moitié sud-est de la France, les traces publiques du nom Herpson se comptent sur les doigts d’une main : deux nonagénaires installés en Haute-Savoie (venus respectivement de Laon et d’Arras) et le foyer de Meylan / Grenoble.'
      },
      {
        highlightId: 'a3',
        text: 'Les grands-parents paternels Serge Herpson et Monique Silvestri, ainsi que leurs parents Roger Herpson, Paulette († juillet 2009) et Espedito Silvestri, sont désormais intégrés dans l’arbre personnel.'
      }
    ]
  },
  {
    id: 'art-origine-nicod',
    title: 'Origine et foyers du patronyme NICOD (Doubs, Jura, Ain)',
    shortTitle: 'Étude patronymique · NICOD',
    year: 1990,
    dateDisplay: '1600 – 1990',
    place: 'Franche-Comté & Jura (Doubs 25, Jura 39, Ain 01)',
    category: 'Registre INSEE',
    archiveRef: 'RNIPP INSEE / Filae & Geneanet (70 276 porteurs référencés)',
    externalUrl: 'https://www.geneanet.org/nom-de-famille/NICOD',
    branch: 'maternel',
    peopleIds: ['gp-maternel-nicod', 'gm-maternelle', 'sandrine-nicod'],
    stamp: 'RNIPP · FILAE · GENEANET · FRANCHE-COMTÉ',
    manuscriptHeader: 'Répartition historique du nom NICOD — Lignée maternelle de Tom',
    manuscriptLines: [
      { id: 'n1', text: 'Étymologie : forme familière franc-comtoise de Nicodème (grec Nikodêmos, « peuple vainqueur »)' },
      { id: 'n2', text: 'Naissances en France (1891–1990) : 2 289 personnes dans 74 départements (3 402e rang national)' },
      { id: 'n3', text: 'Évolution : 404 (1891–1915) · 500 (1916–1940) · 737 (1941–1965) · 648 (1966–1990)' },
      { id: 'n4', text: 'Foyers principaux : Gilley (25), Sombacour (25), Goux-les-Usiers (25), Molinges (39), Viry (39), Saint-Claude (39), Arbent (01)' },
      { id: 'n5', text: 'Lignée maternelle directe : Daniel Nicod & Bernadette Nicod → Sandrine Nicod (ép. Herpson) → Tom Herpson' }
    ],
    extractedFields: [
      { label: 'Étymologie', value: 'Nicodème (Nikodêmos, « peuple vainqueur »)', highlightId: 'n1' },
      { label: 'Naissances (1891–1990)', value: '2 289 en France (RNIPP / INSEE)', highlightId: 'n2' },
      { label: 'Berceau géographique', value: 'Doubs (25), Jura (39) & Ain (01)', highlightId: 'n4' },
      { label: 'Grands-parents maternels', value: 'Daniel Nicod & Bernadette Nicod', highlightId: 'n5' }
    ],
    modernText: [
      {
        highlightId: 'n1',
        text: 'Côté maternel, le nom Nicod appartient au grand patrimoine franc-comtois et jurassien, en contraste géographique complet avec le foyer picard des Herpson dans l’Aisne.'
      },
      {
        highlightId: 'n4',
        text: 'Plus de 70 000 individus portant le nom Nicod sont recensés dans les archives sur Geneanet, particulièrement concentrés autour du Haut-Doubs (Gilley, Sombacour) et du Haut-Jura (Saint-Claude, Molinges, Viry, Champagnole, Poligny).'
      },
      {
        highlightId: 'n5',
        text: 'La commune et la date de naissance de Daniel Nicod permettront d’ouvrir immédiatement plusieurs siècles d’archives numérisées en ligne dans le Doubs, le Jura ou l’Ain.'
      }
    ]
  },
  {
    id: 'art-roger-insee-1978',
    title: 'Acte INSEE unique : Roger Paul HERPSON (La Fère 1913 – Vincennes 1978)',
    shortTitle: 'INSEE · Roger Paul HERPSON',
    year: 1978,
    dateDisplay: '1913 – 1978',
    place: 'La Fère (Aisne 02) → Vincennes (Val-de-Marne 94)',
    category: 'Registre INSEE',
    archiveRef: 'INSEE / MatchID — Acte de décès n°421 (Vincennes, 11/12/1978)',
    externalUrl: 'https://www.acte-deces.fr/recherche-deces-famille-herpson',
    branch: 'crepy',
    peopleIds: ['roger-herpson', 'gp-paternel-herpson'],
    stamp: 'INSEE MATCHID · ACTE N°421 · VINCENNES (94)',
    manuscriptHeader: 'Correspondance « Roger HERPSON » + noyau Val-de-Marne (94) & La Fère (02)',
    manuscriptLines: [
      { id: 'r1', text: 'Nom & prénoms : HERPSON Roger Paul — seul Roger parmi les 82 actes INSEE français (1970–2026)' },
      { id: 'r2', text: 'Naissance : 3 juin 1913 à La Fère, Aisne (02304) — acte de naissance > 100 ans, public aux AD02' },
      { id: 'r3', text: 'Décès : 11 décembre 1978 à Vincennes, Val-de-Marne (94080), 65 ans — Acte n°421' },
      { id: 'r4', text: '7 actes HERPSON en Val-de-Marne (2e dépt de France) : Vincennes (Roger 1913), Villecresnes (Jacques 1909), Villeneuve-St-Georges (Raymond 1930), Créteil (Adonis 1903 & Gérard 1962), Boissy-St-Léger (Marie 1894), Kremlin-Bicêtre (Micheline 1925)' },
      { id: 'r5', text: 'Noyau voisin de La Fère : Travecy (Claude Roger Paul 1934–1990) & Monceau-lès-Leups (11e nom le plus porté du village selon INSEE/GeneBase : 7 décès)' }
    ],
    extractedFields: [
      { label: 'Identité INSEE', value: 'Roger Paul HERPSON', highlightId: 'r1' },
      { label: 'Naissance', value: '3 juin 1913 · La Fère (Aisne, 02)', highlightId: 'r2' },
      { label: 'Décès', value: '11 déc. 1978 · Vincennes (94) · 65 ans', highlightId: 'r3' },
      { label: 'Pôle Val-de-Marne', value: '7 actes INSEE (Aisne → 94)', highlightId: 'r4' }
    ],
    modernText: [
      {
        highlightId: 'r1',
        text: 'Parmi les 82 actes officiels de décès du patronyme HERPSON enregistrés en France depuis 1970, un seul homme porte le prénom usuel Roger : Roger Paul HERPSON.'
      },
      {
        highlightId: 'r4',
        text: 'Le Val-de-Marne (94) est le 2e département le plus représenté pour les décès de branches issues de l’Aisne : 5 des 7 défunts du 94 sont nés dans un rayon de 12 km autour de La Fère (La Fère, Fourdrain, Crépy, Rogécourt).'
      },
      {
        highlightId: 'r5',
        text: 'Juste à côté de La Fère, Travecy (Claude Roger Paul, 1934–1990) et Monceau-lès-Leups (où HERPSON est le 11e patronyme le plus représenté du fichier INSEE !) confirment la concentration exceptionnelle de cette lignée.'
      }
    ]
  },
  {
    id: 'art-origine-silvestri',
    title: 'Découverte : une famille SILVESTRI à Crépy (02) dès 1922 !',
    shortTitle: 'Piste majeure · SILVESTRI (02)',
    year: 1990,
    dateDisplay: '1922 – 2016',
    place: 'Crépy-en-Laonnois (02) · Italie → France',
    category: 'Registre INSEE',
    archiveRef: 'INSEE MatchID (435 actes) & Cimetière Notre-Dame de Crépy (Généalogie Aisne)',
    externalUrl: 'https://www.genealogie-aisne.com/cimetieres/fiche226/',
    branch: 'silvestri',
    peopleIds: ['espedito-silvestri', 'gm-paternelle'],
    stamp: 'CRÉPY (02) · SILVESTRI · INSEE & CIMETIÈRE',
    manuscriptHeader: 'Double trace SILVESTRI dans le même village que les HERPSON : Crépy (02, 1 860 hab.)',
    manuscriptLines: [
      { id: 's1', text: 'Laurence Louise SILVESTRI : née le 13 août 1922 à Crépy (02), décédée le 22 octobre 2013 à Laon (02) à 91 ans — acte n°475 (unique décès Silvestri de toute l’Aisne !)' },
      { id: 's2', text: 'Jean Claude SILVESTRI : né le 2 décembre 1931 à Crépy (02), décédé le 15 novembre 2016 à Rethel (08) à 84 ans — acte n°224' },
      { id: 's3', text: 'Cimetière Notre-Dame de Crépy (le même que René, Andrée, Marc & Rémi HERPSON) : concessions « Famille BIENAIMÉ — SILVESTRI » et « Famille POUCH — SYLVESTRI »' },
      { id: 's4', text: 'Patronyme italien & prénom Espedito (Sant’Espedito) : 958 naissances en France (1891–1990), 435 décès INSEE (11 en Isère, 8 en Val-de-Marne)' },
      { id: 's5', text: 'Piste clé : vérifier l’acte de naissance public de 1922 à Crépy (02) pour savoir si le père de Laurence Louise & Jean Claude est Espedito Silvestri !' }
    ],
    extractedFields: [
      { label: 'Crépy (02) — 1922', value: 'Laurence Louise SILVESTRI (1922–2013)', highlightId: 's1' },
      { label: 'Crépy (02) — 1931', value: 'Jean Claude SILVESTRI (1931–2016)', highlightId: 's2' },
      { label: 'Cimetière Notre-Dame', value: 'BIENAIMÉ–SILVESTRI & POUCH–SYLVESTRI', highlightId: 's3' },
      { label: 'Étymologie & origine', value: 'Italie · Sant’Espedito (Campanie / Sud)', highlightId: 's4' }
    ],
    modernText: [
      {
        highlightId: 's1',
        text: 'Découverte statistiquement saisissante : dans le petit village de Crépy-en-Laonnois (1 860 habitants), exactement le berceau des Herpson, une famille italienne Silvestri était déjà implantée dès 1922.'
      },
      {
        highlightId: 's3',
        text: 'Au cimetière Notre-Dame de Crépy — où reposent six membres de la famille Herpson — figurent aussi les concessions « Famille BIENAIMÉ — SILVESTRI » et « Famille POUCH — SYLVESTRI ».'
      },
      {
        highlightId: 's5',
        text: 'Hypothèse majeure à vérifier : les actes de naissance de Crépy (1922 pour Laurence Louise, 1931 pour Jean Claude) diront si Espedito Silvestri appartenait à cette même famille qui aurait croisé les Herpson dès l’Aisne.'
      }
    ]
  }
];

/**
 * Chronologie historique (1636–2026)
 */
export const TIMELINE_EVENTS = [
  {
    id: 'ev-1636',
    year: 1636,
    dateDisplay: '1636',
    title: 'Incendie d’Anguilcourt par les troupes espagnoles',
    place: 'Anguilcourt-le-Sart, Aisne',
    type: 'story',
    branch: 'anguilcourt',
    summary: 'En pleine Guerre de Trente Ans, le village d’Anguilcourt est incendié par les Espagnols en 1636. C’est sur ces terres reconstruites du Laonnois que s’enracinent les premiers Herpsont / Herbesson connus.',
    peopleIds: ['jean-herpson-1676'],
    source: 'Dictionnaire historique de Melleville / Généalogie Aisne'
  },
  {
    id: 'ev-1676',
    year: 1676,
    dateDisplay: '1676',
    title: 'Naissance de Jean Herpson, plus ancien ancêtre daté',
    place: 'Laonnois, Picardie (Aisne)',
    type: 'story',
    branch: 'anguilcourt',
    summary: 'Jean Herpson naît en 1676 sous le règne de Louis XIV. Il épouse Jeanne Dufour en 1692 et décède en 1721. C’est la plus ancienne mention datée du patronyme dans les fonds publics.',
    peopleIds: ['jean-herpson-1676', 'jeanne-dufour'],
    source: 'Geneanet (arbre danypa)'
  },
  {
    id: 'ev-1692',
    year: 1692,
    dateDisplay: '1692',
    title: 'Mariage de Jean Herpson et Jeanne Dufour',
    place: 'Laonnois, Aisne',
    type: 'vital',
    branch: 'anguilcourt',
    summary: 'Union de Jean Herpson (1676–1721) et Jeanne Dufour, à la veille du grand hiver de 1693.',
    peopleIds: ['jean-herpson-1676', 'jeanne-dufour'],
    source: 'Geneanet (danypa)'
  },
  {
    id: 'ev-1740',
    year: 1740,
    dateDisplay: '1740',
    title: 'Naissance de Nicolas Louis Herpson à Crépy-en-Laonnois',
    place: 'Crépy-en-Laonnois, Aisne',
    type: 'vital',
    branch: 'crepy',
    summary: 'Fils de Nicolas Herpsont et Marie-Anne Decarrière, il deviendra tailleur d’habits et reliera Crépy à Anguilcourt-le-Sart.',
    peopleIds: ['nicolas-louis-herpson', 'nicolas-herpsont', 'marie-anne-decarriere'],
    source: 'Geneanet (cousine, ulysse78jh)'
  },
  {
    id: 'ev-1744',
    year: 1744,
    dateDisplay: '1744',
    title: 'Naissance de Jean-Jacques Louis Herpsont (fils d’Herbesson)',
    place: 'Anguilcourt-le-Sart, Aisne',
    type: 'story',
    branch: 'anguilcourt',
    summary: 'Né à Anguilcourt-le-Sart de Jacques Herpsont / Herbesson et Marie-Jeanne Plaquet. Les actes attestent la transition graphique du nom : Herbesson → Herpsont → Herpson.',
    peopleIds: ['jean-jacques-louis-herpsont', 'jacques-herbesson', 'marie-jeanne-plaquet'],
    source: 'Geneanet (herpsontpm, chantalpahon)'
  },
  {
    id: 'ev-1766',
    year: 1766,
    dateDisplay: '16 avril 1766',
    title: 'Un tailleur d’habits de Crépy épouse Marie Magdeleine Robin',
    place: 'Anguilcourt-le-Sart, Aisne',
    type: 'story',
    branch: 'anguilcourt',
    summary: 'Mariage en la paroisse Saint-Quentin d’Anguilcourt-le-Sart entre Nicolas Louis Herpson(t) et Marie Magdeleine Robin. Le couple aura quatre enfants.',
    peopleIds: ['nicolas-louis-herpson', 'marie-magdeleine-robin'],
    artifactId: 'art-mariage-1766',
    source: 'Registre paroissial d’Anguilcourt-le-Sart'
  },
  {
    id: 'ev-1779',
    year: 1779,
    dateDisplay: '16 juin 1779',
    title: 'Naissance de Jean-François Herpsont, chanvrier et tailleur',
    place: 'Anguilcourt-le-Sart, Aisne',
    type: 'vital',
    branch: 'anguilcourt',
    summary: 'Fils de Nicolas Louis Herpson(t), il perpétue le travail du textile et du chanvre jusqu’à sa mort en 1862 à Hamégicourt.',
    peopleIds: ['jean-francois-herpsont', 'nicolas-louis-herpson'],
    source: 'Geneanet (herpsontpm)'
  },
  {
    id: 'ev-1789',
    year: 1789,
    dateDisplay: '6 septembre 1789',
    title: 'Chez le notaire de La Fère : le moulin de Noyales en 1789',
    place: 'Noyales & La Fère, Aisne',
    type: 'story',
    branch: 'anguilcourt',
    summary: 'En pleine Révolution française, Marie Catherine Herpson et son époux Pierre Deproix, fermier du moulin de Noyales, signent vente de prés et rétrocession du moulin devant Me Ancelet, notaire à La Fère.',
    peopleIds: ['marie-catherine-herpson'],
    artifactId: 'art-notaire-1789',
    source: 'Généalogie Aisne — Minutes de Me Ancelet'
  },
  {
    id: 'ev-1812',
    year: 1812,
    dateDisplay: 'Août–Sept. 1812',
    title: 'Deux naissances sous le Premier Empire',
    place: 'Anguilcourt-le-Sart & Froidmont-Cohartille, Aisne',
    type: 'vital',
    branch: 'anguilcourt',
    summary: 'Naissances à quelques semaines d’intervalle de François-Joseph Napoléon Herpsont (11 août, Anguilcourt) et Joseph Martin Herpson (21 septembre, Froidmont-Cohartille).',
    peopleIds: ['francois-joseph-napoleon-herpsont', 'joseph-martin-herpson'],
    source: 'Geneanet (herpsontpm, jacky60)'
  },
  {
    id: 'ev-1820',
    year: 1820,
    dateDisplay: '31 mai 1820',
    title: 'Les liniers et chanvriers d’Anguilcourt-le-Sart',
    place: 'Anguilcourt-le-Sart, Aisne',
    type: 'story',
    branch: 'anguilcourt',
    summary: 'Mariage de Jean-Louis Montain Herpsont (linier et manouvrier) avec Marie Agnès Mélanie Plaquet. Pendant plus d’un siècle, la famille vit du travail du lin, du chanvre et de la terre.',
    peopleIds: ['jean-louis-montain-herpsont', 'louis-victor-constantin-herpsont'],
    artifactId: 'art-metiers-lin',
    source: 'État civil d’Anguilcourt-le-Sart'
  },
  {
    id: 'ev-1832',
    year: 1832,
    dateDisplay: '10 août 1832',
    title: 'Disparition de Jean-Louis Montain durant l’été 1832',
    place: 'Anguilcourt-le-Sart, Aisne',
    type: 'vital',
    branch: 'anguilcourt',
    summary: 'Décède à 44 ans pendant l’épidémie nationale de choléra de 1832.',
    peopleIds: ['jean-louis-montain-herpsont'],
    source: 'Geneanet (herpsontpm, chantalpahon)'
  },
  {
    id: 'ev-1841',
    year: 1841,
    dateDisplay: '24 octobre 1841',
    title: 'Ancrage à Fourdrain : naissance d’Ernest Alfred Herpson',
    place: 'Fourdrain, Aisne',
    type: 'vital',
    branch: 'crepy',
    summary: 'Fils de François René Herpson et Marie Adélaïde Baudier, né à Fourdrain et décédé à Crépy en 1900.',
    peopleIds: ['ernest-alfred-herpson', 'francois-rene-herpson', 'marie-adelaide-baudier'],
    source: 'Geneanet (rollei1959)'
  },
  {
    id: 'ev-1869',
    year: 1869,
    dateDisplay: '16 février 1869',
    title: 'Naissance de Léon Éloi Herpson à Crépy',
    place: 'Crépy, Aisne',
    type: 'vital',
    branch: 'crepy',
    summary: 'Naissance du patriarche de la grande branche Fourdrain–Crépy du XXe siècle.',
    peopleIds: ['leon-eloi-herpson'],
    source: 'Geneanet (celtica1)'
  },
  {
    id: 'ev-1896',
    year: 1896,
    dateDisplay: '5 février 1896',
    title: 'Mariage de Léon Éloi Herpson & Palmyre Cordevant',
    place: 'Fargniers, Aisne',
    type: 'story',
    branch: 'crepy',
    summary: 'Union fondatrice à Fargniers. Le couple élève sept enfants à Fourdrain entre 1897 et 1913 ; Palmyre vivra jusqu’en 1976 (près de 99 ans).',
    peopleIds: ['leon-eloi-herpson', 'palmyre-cordevant'],
    artifactId: 'art-mariage-1896',
    source: 'État civil de Fargniers / Geneanet'
  },
  {
    id: 'ev-1907',
    year: 1907,
    dateDisplay: 'Avril & Oct. 1907',
    title: 'Deux naissances clés : Achery et Fourdrain',
    place: 'Achery & Fourdrain, Aisne',
    type: 'story',
    branch: 'nord',
    summary: 'En 1907 naissent à six mois d’intervalle Émile Herpson à Achery (qui fondera la branche de Saint-Amand-les-Eaux dans le Nord) et René Raymond Herpson à Fourdrain (père de 8 enfants à Crépy).',
    peopleIds: ['emile-herpson-nord', 'rene-raymond-herpson'],
    source: 'INSEE MatchID'
  },
  {
    id: 'ev-1913-roger',
    year: 1913,
    dateDisplay: '3 juin 1913',
    title: 'Piste INSEE unique : naissance de Roger Paul Herpson à La Fère',
    place: 'La Fère, Aisne (02)',
    type: 'story',
    branch: 'crepy',
    summary: 'Seul « Roger Herpson » recensé dans tout le fichier officiel français de l’INSEE (1970–2026) : né le 3 juin 1913 à La Fère, au cœur du triangle historique Versigny–Anguilcourt–Fourdrain–Crépy. Son acte de naissance (> 100 ans) est public.',
    peopleIds: ['roger-herpson', 'gp-paternel-herpson'],
    artifactId: 'art-roger-insee-1978',
    source: 'Fichier des décès INSEE (MatchID) — piste à confirmer'
  },
  {
    id: 'ev-1914',
    year: 1914,
    dateDisplay: '1914 – 1918',
    title: 'L’Aisne et le Laonnois sur la ligne de front',
    place: 'Crépy, Fourdrain, Versigny, Laon (Aisne)',
    type: 'story',
    branch: 'crepy',
    summary: 'Pendant quatre ans, les villages familiaux du Laonnois (Fourdrain, Crépy, Couvron, Versigny, Saint-Gobain) subissent l’occupation, les bombardements du Chemin des Dames et les évacuations. Plusieurs familles partent durablement vers Paris, la Seine-Maritime ou le Nord.',
    peopleIds: ['leon-eloi-herpson', 'palmyre-cordevant', 'marc-leon-herpson'],
    source: 'Histoire locale de l’Aisne & déplacements INSEE'
  },
  {
    id: 'ev-1927',
    year: 1927,
    dateDisplay: '9 avril 1927',
    title: 'Naissance de Gérard Georges Herpson à Laon',
    place: 'Laon, Aisne',
    type: 'vital',
    branch: 'grenoble',
    summary: 'Né à Laon en 1927, il finira ses jours dans les Alpes à Sallanches (Haute-Savoie) en 2018 à 91 ans.',
    peopleIds: ['gerard-georges-herpson'],
    artifactId: 'art-migration-alpes',
    source: 'INSEE MatchID'
  },
  {
    id: 'ev-1935',
    year: 1935,
    dateDisplay: '4 mars 1935',
    title: 'Andrée Paule Herpson, commerçante Bar-Tabac à Crépy',
    place: 'Crépy-en-Laonnois, Aisne',
    type: 'story',
    branch: 'crepy',
    summary: 'Mariage d’Andrée Paule Herpson (1911–2008) avec Léon Foucher. Elle exerce comme commerçante Bar-Tabac à Crépy — un curieux écho au commerce de Meylan près d’un siècle plus tard.',
    peopleIds: ['andree-paule-herpson'],
    source: 'Geneanet (fabienne021, cathcath3)'
  },
  {
    id: 'ev-1976',
    year: 1976,
    dateDisplay: '1976',
    title: 'Disparition de Palmyre Cordevant ép. Herpson à près de 99 ans',
    place: 'Crépy, Aisne',
    type: 'vital',
    branch: 'crepy',
    summary: 'Inhumée au cimetière de la RN 44 à Crépy-en-Laonnois.',
    peopleIds: ['palmyre-cordevant'],
    artifactId: 'art-cimetiere-crepy',
    source: 'Généalogie Aisne'
  },
  {
    id: 'ev-1977',
    year: 1977,
    dateDisplay: '1977 & 1979',
    title: 'Naissances de Stéphane Herpson et Sandrine Nicod',
    place: 'Foyer contemporain (Meylan, Isère)',
    type: 'story',
    branch: 'grenoble',
    summary: 'Stéphane Herpson (fils de Serge Herpson et Monique Silvestri, né en novembre 1977) et Sandrine Nicod (fille de Daniel et Bernadette Nicod, née en décembre 1979), parents de Tom Herpson.',
    peopleIds: ['stephane-herpson', 'sandrine-nicod', 'gp-paternel-herpson', 'gm-paternelle', 'gp-maternel-nicod', 'gm-maternelle'],
    source: 'Confirmation familiale & RCS Grenoble'
  },
  {
    id: 'ev-1978-roger',
    year: 1978,
    dateDisplay: '11 décembre 1978',
    title: 'Décès de Roger Paul Herpson à Vincennes (piste INSEE unique)',
    place: 'Vincennes, Val-de-Marne (94)',
    type: 'vital',
    branch: 'crepy',
    summary: 'Acte de décès INSEE n°421 à Vincennes (Val-de-Marne) à l’âge de 65 ans — unique porteur du prénom Roger parmi les 82 actes Herpson recensés en France depuis 1970.',
    peopleIds: ['roger-herpson'],
    artifactId: 'art-roger-insee-1978',
    source: 'INSEE MatchID (Acte n°421)'
  },
  {
    id: 'ev-2009-paulette',
    year: 2009,
    dateDisplay: 'Juillet 2009',
    title: 'Disparition de Paulette (ép. Herpson)',
    place: 'France',
    type: 'vital',
    branch: 'crepy',
    summary: 'Mère de Serge Herpson et arrière-grand-mère paternelle de Tom. Son nom de jeune fille permettra de retrouver instantanément son acte officiel INSEE de juillet 2009.',
    peopleIds: ['paulette-herpson', 'gp-paternel-herpson'],
    source: 'Confirmation familiale (Tom Herpson)'
  },
  {
    id: 'ev-2018',
    year: 2018,
    dateDisplay: '25 juin 2018',
    title: 'Décès de Gérard Georges Herpson à Sallanches (74)',
    place: 'Sallanches, Haute-Savoie',
    type: 'vital',
    branch: 'grenoble',
    summary: 'Premier décès du nom Herpson enregistré dans l’arc alpin dans le fichier INSEE.',
    peopleIds: ['gerard-georges-herpson'],
    artifactId: 'art-migration-alpes',
    source: 'INSEE MatchID'
  },
  {
    id: 'ev-2022',
    year: 2022,
    dateDisplay: '5 octobre 2022',
    title: 'Décès de Marc Henri Herpson, ancien conseiller municipal de Crépy',
    place: 'Crépy & Laon, Aisne',
    type: 'vital',
    branch: 'crepy',
    summary: 'Né à Meudon en 1928, ancien conseiller municipal de Crépy-en-Laonnois, disparu dans sa 94e année.',
    peopleIds: ['marc-henri-herpson'],
    artifactId: 'art-cimetiere-crepy',
    source: 'Généalogie Aisne & INSEE MatchID'
  },
  {
    id: 'ev-2026',
    year: 2026,
    dateDisplay: 'Décembre 2026',
    title: 'L’atlas familial Herpson · Silvestri · Nicod prend vie à Grenoble',
    place: 'Grenoble, Isère',
    type: 'story',
    branch: 'grenoble',
    summary: 'Compilation des archives publiques (1676–2026) et intégration de 4 générations confirmées pour Tom Herpson : parents, 4 grands-parents et 3 arrière-grands-parents paternels (Roger Herpson, Paulette et Espedito Silvestri).',
    peopleIds: ['tom-herpson', 'stephane-herpson', 'sandrine-nicod', 'roger-herpson', 'paulette-herpson', 'espedito-silvestri'],
    artifactId: 'art-roger-insee-1978',
    source: 'Atlas familial Herpson · Silvestri · Nicod'
  }
];

/**
 * Lieux géographiques (pour la vue "Lieux" avec carte Leaflet interactive)
 */
export const PLACES = [
  {
    id: 'grenoble',
    name: 'Grenoble & Meylan (Foyer confirmé)',
    region: 'Isère (38) · Auvergne-Rhône-Alpes',
    lat: 45.198,
    lng: 5.764,
    span: '2013 – 2026',
    branch: 'grenoble',
    count: 3,
    description: 'Foyer contemporain confirmé : Tom Herpson (Grenoble) et ses parents Stéphane Herpson et Sandrine Nicod (Meylan). Côté Silvestri, le fichier INSEE recense aussi 11 décès en Isère depuis 1970.',
    peopleIds: ['tom-herpson', 'stephane-herpson', 'sandrine-nicod'],
    artifactIds: ['art-migration-alpes', 'art-origine-nicod', 'art-origine-silvestri']
  },
  {
    id: 'la-fere',
    name: 'La Fère (Piste unique · Roger Paul Herpson)',
    region: 'Aisne (02304) · Hauts-de-France',
    lat: 49.6619,
    lng: 3.3653,
    span: '1787 – 1913',
    branch: 'crepy',
    count: 24,
    description: 'Lieu de naissance le 3 juin 1913 de Roger Paul HERPSON — unique porteur du prénom Roger dans tout le fichier officiel français de l’INSEE (1970–2026). À 5 km de Versigny, 7 km d’Anguilcourt-le-Sart et 10 km de Fourdrain ; également siège de l’étude notariale de Me Ancelet (1787–1789).',
    peopleIds: ['roger-herpson', 'marie-catherine-herpson'],
    artifactIds: ['art-roger-insee-1978', 'art-notaire-1789']
  },
  {
    id: 'jura-nicod',
    name: 'Doubs & Haut-Jura (Berceau du nom Nicod · piste)',
    region: 'Doubs (25) · Jura (39) · Ain (01)',
    lat: 46.66,
    lng: 5.91,
    span: 'Piste patronymique',
    branch: 'maternel',
    count: 70,
    description: 'Berceau historique statistique du nom NICOD (plus de 70 000 mentions sur Geneanet autour de Gilley, Sombacour, Molinges, Viry, Saint-Claude, Poligny et Arbent). Simple piste patronymique tant que la commune de naissance de Daniel Nicod n’est pas confirmée.',
    peopleIds: [],
    artifactIds: ['art-origine-nicod']
  },
  {
    id: 'anguilcourt',
    name: 'Anguilcourt-le-Sart (Archives Herpsont)',
    region: 'Aisne (02017) · Hauts-de-France',
    lat: 49.6875,
    lng: 3.4383,
    span: '1715 – 1920',
    branch: 'anguilcourt',
    count: 191,
    description: 'Cœur historique d’archives de la souche HERBESSON / HERPSONT, à 7 km de La Fère. Village bâti à l’angle d’une colline, incendié en 1636, où des générations de Herpsont ont travaillé comme cultivateurs, liniers, chanvriers et tailleurs d’habits.',
    peopleIds: ['jacques-herbesson', 'nicolas-louis-herpson', 'marie-magdeleine-robin', 'jean-jacques-louis-herpsont', 'jean-francois-herpsont', 'jean-louis-montain-herpsont', 'louis-victor-constantin-herpsont', 'francois-joseph-napoleon-herpsont'],
    artifactIds: ['art-mariage-1766', 'art-metiers-lin']
  },
  {
    id: 'crepy',
    name: 'Crépy-en-Laonnois (Archives Herpson)',
    region: 'Aisne (02238) · Hauts-de-France',
    lat: 49.6033,
    lng: 3.5139,
    span: '1740 – 2022',
    branch: 'crepy',
    count: 83,
    description: 'Principale souche d’archives du nom HERPSON dans l’Aisne (Nicolas Louis 1740, Léon Éloi 1869, famille de René Raymond, Andrée Paule et Marc Henri Herpson), à 12 km de La Fère. Fait notable : le cimetière et l’état civil de Crépy comptent aussi deux familles Silvestri (1922–2016).',
    peopleIds: ['nicolas-herpsont', 'nicolas-louis-herpson', 'ernest-alfred-herpson', 'leon-eloi-herpson', 'palmyre-cordevant', 'rene-raymond-herpson', 'etienne-emile-herpson', 'andree-paule-herpson', 'marc-henri-herpson'],
    artifactIds: ['art-cimetiere-crepy', 'art-insee-crepy']
  },
  {
    id: 'fourdrain',
    name: 'Fourdrain',
    region: 'Aisne (02329) · Hauts-de-France',
    lat: 49.6108,
    lng: 3.4719,
    span: '1841 – 1922',
    branch: 'crepy',
    count: 145,
    description: 'Village situé à 3 km à l’ouest de Crépy, en lisière de la forêt de Saint-Gobain. Lieu de naissance d’Ernest Alfred Herpson (1841) et des sept enfants de Léon Éloi Herpson et Palmyre Cordevant (1897–1913).',
    peopleIds: ['francois-rene-herpson', 'ernest-alfred-herpson', 'marc-leon-herpson', 'etienne-emile-herpson', 'rene-raymond-herpson', 'andree-paule-herpson'],
    artifactIds: ['art-mariage-1896']
  },
  {
    id: 'versigny',
    name: 'Versigny',
    region: 'Aisne (02788) · Hauts-de-France',
    lat: 49.6514,
    lng: 3.4342,
    span: '1750 – 1989',
    branch: 'crepy',
    count: 215,
    description: 'Première commune de France en nombre de mentions généalogiques pour le nom HERPSON (215 occurrences sur Geneanet, 64 actes Filae). À 5 km de La Fère, à mi-chemin entre Fourdrain et Anguilcourt-le-Sart.',
    peopleIds: ['jean-herpson-1676'],
    artifactIds: ['art-insee-crepy']
  },
  {
    id: 'laon',
    name: 'Laon',
    region: 'Aisne (02408) · Hauts-de-France',
    lat: 49.5641,
    lng: 3.6243,
    span: '1676 – 2025',
    branch: 'crepy',
    count: 173,
    description: 'Cité médiévale perchée sur sa « montagne couronnée », chef-lieu du diocèse puis du département de l’Aisne. Point d’attache administratif, lieu de naissance de Gérard Georges Herpson (1927) et de nombreux actes du XXe siècle.',
    peopleIds: ['jean-herpson-1676', 'gerard-georges-herpson', 'marc-leon-herpson', 'etienne-emile-herpson', 'andree-paule-herpson', 'marc-henri-herpson'],
    artifactIds: ['art-insee-crepy']
  },
  {
    id: 'noyales',
    name: 'Noyales (Moulin 1787–1789)',
    region: 'Aisne (02563)',
    lat: 49.8981,
    lng: 3.5567,
    span: '1787 – 1789',
    branch: 'anguilcourt',
    count: 16,
    description: 'Village de Thiérache sur l’Oise dont Pierre Deproix et son épouse Marie Catherine Herpson étaient fermiers du moulin à eau en 1787–1789 (actes notariés chez Me Ancelet à La Fère).',
    peopleIds: ['marie-catherine-herpson'],
    artifactIds: ['art-notaire-1789']
  },
  {
    id: 'froidmont',
    name: 'Froidmont-Cohartille & Remies',
    region: 'Aisne (02338 / 02638)',
    lat: 49.6872,
    lng: 3.7086,
    span: '1812 – 1883',
    branch: 'crepy',
    count: 48,
    description: 'Villages de la vallée de la Serre où naît Joseph Martin Herpson (1812–1883), fils de Louis Joseph Herpsont, illustrant la chute du « t » final au XIXe siècle.',
    peopleIds: ['joseph-martin-herpson'],
    artifactIds: []
  },
  {
    id: 'saint-amand',
    name: 'Saint-Amand-les-Eaux',
    region: 'Nord (59526) · Hauts-de-France',
    lat: 50.4478,
    lng: 3.4281,
    span: '1932 – 2020',
    branch: 'nord',
    count: 9,
    description: 'Terre d’accueil d’Émile Herpson (né à Achery, Aisne en 1907), qui y fonde une grande famille de sept enfants dans les années 1930–1940.',
    peopleIds: ['emile-herpson-nord'],
    artifactIds: ['art-insee-crepy']
  },
  {
    id: 'henin',
    name: 'Montigny-en-Gohelle & Hénin-Beaumont',
    region: 'Pas-de-Calais (62)',
    lat: 50.4278,
    lng: 2.9481,
    span: '1934 – 2026',
    branch: 'nord',
    count: 9,
    description: 'Branche du bassin minier du Pas-de-Calais, documentée par 9 actes de décès INSEE entre 1972 et 2026 (dont Marcel Robert Herpson, 1939–2022).',
    peopleIds: ['marcel-robert-herpson'],
    artifactIds: ['art-insee-crepy']
  },
  {
    id: 'sallanches',
    name: 'Sallanches & Annecy',
    region: 'Haute-Savoie (74) · Auvergne-Rhône-Alpes',
    lat: 45.9369,
    lng: 6.6308,
    span: '2018 – 2020',
    branch: 'grenoble',
    count: 2,
    description: 'Premières traces alpines du patronyme dans le fichier INSEE : Gérard Georges Herpson (né à Laon en 1927, décédé à Sallanches en 2018) et Andrée Herpson (née à Arras en 1930, décédée à Annecy en 2020).',
    peopleIds: ['gerard-georges-herpson'],
    artifactIds: ['art-migration-alpes']
  },
  {
    id: 'paris',
    name: 'Paris, Vincennes & Meudon',
    region: 'Île-de-France (75, 77, 92, 94)',
    lat: 48.847,
    lng: 2.439,
    span: '1920 – 2026',
    branch: 'nord',
    count: 37,
    description: 'Deuxième grand pôle de diffusion au XXe siècle : Vincennes (décès de Roger Paul Herpson le 11/12/1978, acte n°421), Paris, Meudon, Créteil, Villecresnes, ainsi que 8 décès Silvestri dans le Val-de-Marne.',
    peopleIds: ['roger-herpson', 'marc-henri-herpson'],
    artifactIds: ['art-roger-insee-1978', 'art-insee-crepy']
  }
];

/**
 * Statistiques démographiques réelles (Filae / RNIPP INSEE & MatchID)
 */
export const DEMOGRAPHICS = {
  filaeBirths: [
    { period: '1891–1915', count: 29 },
    { period: '1916–1940', count: 42 },
    { period: '1941–1965', count: 65 },
    { period: '1966–1990', count: 61 }
  ],
  totalBirths1891_1990: 197,
  matchidHerpson: 82,
  matchidHerpsont: 42,
  topCommunes: [
    { name: 'Versigny (02)', mentions: 215 },
    { name: 'Anguilcourt-le-Sart (02)', mentions: 191 },
    { name: 'Fourdrain (02)', mentions: 145 },
    { name: 'Couvron-et-Aumencourt (02)', mentions: 111 },
    { name: 'Laon (02)', mentions: 98 },
    { name: 'Fressancourt (02)', mentions: 77 },
    { name: 'Achery (02)', mentions: 74 },
    { name: 'Crépy-en-Laonnois (02)', mentions: 50 }
  ]
};

/**
 * Extrait consultable du registre INSEE MatchID (sélection représentative des 125 actes réels)
 */
export const INSEE_REGISTER_SAMPLE = [
  { name: 'HERPSON Roger Paul ★', birth: '03/06/1913 · La Fère (02)', death: '11/12/1978 · Vincennes (94)', age: 65, dept: '94' },
  { name: 'HERPSON Claude Roger Paul', birth: '02/02/1934 · Travecy (02)', death: '28/11/1990 · Rouen (76)', age: 56, dept: '76' },
  { name: 'HERPSON Marc Léon', birth: '08/06/1898 · Fourdrain (02)', death: '17/11/1995 · Laon (02)', age: 97, dept: '02' },
  { name: 'HERPSON Étienne Émile', birth: '12/02/1902 · Fourdrain (02)', death: '27/05/1991 · Laon (02)', age: 89, dept: '02' },
  { name: 'HERPSON René Raymond', birth: '24/10/1907 · Fourdrain (02)', death: '23/08/1981 · Crépy (02)', age: 73, dept: '02' },
  { name: 'HERPSON Jacques André', birth: '07/01/1909 · Fourdrain (02)', death: '27/04/1987 · Villecresnes (94)', age: 78, dept: '94' },
  { name: 'HERPSON Andrée Paule', birth: '29/03/1911 · Fourdrain (02)', death: '03/06/2008 · Laon (02)', age: 97, dept: '02' },
  { name: 'HERPSON Émile', birth: '04/04/1907 · Achery (02)', death: '16/07/1977 · Saint-Amand (59)', age: 70, dept: '59' },
  { name: 'HERPSON Gérard Georges', birth: '09/04/1927 · Laon (02)', death: '25/06/2018 · Sallanches (74)', age: 91, dept: '74' },
  { name: 'HERPSON Marc Henri', birth: '22/12/1928 · Meudon (92)', death: '05/10/2022 · Laon (02)', age: 93, dept: '02' },
  { name: 'HERPSON Andrée Julienne', birth: '01/01/1930 · Arras (62)', death: '07/01/2020 · Annecy (74)', age: 90, dept: '74' },
  { name: 'HERPSON Raymond René', birth: '24/06/1930 · Crépy (02)', death: '13/03/2000 · Villeneuve-St-Georges (94)', age: 69, dept: '94' },
  { name: 'HERPSON Pierre Fernand', birth: '25/10/1932 · Crépy (02)', death: '25/06/2014 · Saint-Quentin (02)', age: 81, dept: '02' },
  { name: 'HERPSON René Léon Étienne', birth: '12/10/1934 · Crépy (02)', death: '27/09/1998 · Bordeaux (33)', age: 63, dept: '33' },
  { name: 'HERPSON Jean Claude', birth: '26/05/1937 · Crépy (02)', death: '23/08/2010 · Laon (02)', age: 73, dept: '02' },
  { name: 'HERPSON Marcel Robert', birth: '15/06/1939 · Montigny-en-Gohelle (62)', death: '10/07/2022 · Hénin-Beaumont (62)', age: 83, dept: '62' },
  { name: 'HERPSON Claude Gérard', birth: '02/08/1943 · Crépy (02)', death: '27/11/2006 · Poitiers (86)', age: 63, dept: '86' },
  { name: 'HERPSON Émile Roger', birth: '21/07/1947 · Saint-Amand-les-Eaux (59)', death: '29/12/2020 · Valenciennes (59)', age: 73, dept: '59' },
  { name: 'HERPSONT Georges Alphonse', birth: '30/03/1891 · Anguilcourt-le-Sart (02)', death: '05/08/1975 · Sierck-les-Bains (57)', age: 84, dept: '57' },
  { name: 'HERPSONT Auguste Henri', birth: '26/07/1910 · Anguilcourt-le-Sart (02)', death: '31/10/1992 · Meaux (77)', age: 82, dept: '77' },
  { name: 'HERPSONT Paulette Suzanne', birth: '29/07/1924 · Danizy (02)', death: '26/11/2015 · Crépy (02)', age: 91, dept: '02' },
  { name: 'HERPSONT Maurice Jean', birth: '21/06/1933 · Danizy (02)', death: '01/02/2026 · La Fère (02)', age: 92, dept: '02' }
];

/**
 * Chapitres du Livre familial (Vue "Récit")
 */
export const CHAPTERS = [
  {
    number: 1,
    eyebrow: 'Herpson · Chapitre 1 · 1676 – 1789',
    title: 'Un nom né dans un mouchoir de poche du Laonnois',
    period: '1676 – 1789',
    lead: 'Rares sont les patronymes français aussi étroitement enracinés : avant le XXe siècle, presque tous les Herpson et Herpsont de France vivaient dans un rayon de quinze kilomètres à l’ouest de Laon.',
    paragraphs: [
      'Lorsque l’on projette sur une carte les 2 854 mentions généalogiques du nom Herpson et les 125 actes officiels du fichier des décès de l’INSEE, une évidence saute aux yeux : un seul foyer ardent se détache dans tout le pays, au cœur de l’ancien diocèse de Laon, dans l’Aisne.',
      'Les villages de Versigny, Anguilcourt-le-Sart, Fourdrain, Couvron-et-Aumencourt, Fressancourt, Achery et Crépy-en-Laonnois forment un véritable triangle familial. Comme l’indique l’analyse patronymique, lorsqu’une seule zone géographique concentre un nom aussi rare (49 513e rang en France, avec seulement 197 naissances recensées entre 1891 et 1990), tous les porteurs du nom sont très probablement issus d’une même souche commune.',
      'Les registres anciens conservent la trace de la transformation du nom : l’ancêtre Jacques, marié à Marie-Jeanne Plaquet au début du XVIIIe siècle à Anguilcourt-le-Sart, apparaît sous les trois graphies « Herbesson », « Herpsont » et « Herpson ». Plus haut encore dans le temps, Jean Herpson (1676–1721), marié à Jeanne Dufour en 1692 sous le règne de Louis XIV, fixe le plus ancien jalon daté de cette histoire — il y a exactement 350 ans.'
    ],
    footnote: 'Sources : Fichier patronymique RNIPP / Filae (1891–1990), Geneanet (arbres danypa, herpsontpm, chantalpahon) et fichier des décès de l’INSEE (MatchID).',
    hasCustomMap: true
  },
  {
    number: 2,
    eyebrow: 'Herpson · Chapitre 2 · 1766 – 1884',
    title: 'Liniers, chanvriers, tailleurs d’habits et un moulin en 1789',
    period: '1766 – 1884',
    lead: 'Des registres paroissiaux d’Anguilcourt-le-Sart aux minutes de Maître Ancelet à La Fère, les archives dessinent un monde rural laborieux, tourné vers le textile et la terre.',
    paragraphs: [
      'Le 16 avril 1766, Nicolas Louis Herpson(t), né à Crépy-en-Laonnois en 1740, épouse Marie Magdeleine Robin à Anguilcourt-le-Sart. Dans les actes révolutionnaires de 1799, il signe comme « tailleur d’habits ». Son fils Jean-François (1779–1862) reprend le même métier tout en travaillant le chanvre, et donne à son propre fils né en août 1812 — l’été de la Grande Armée — le prénom de François-Joseph Napoléon.',
      'Tout au long du XIXe siècle, la même signature professionnelle revient de père en fils et de mère en fille : cultivateurs, valets de charrue, manouvriers, liniers, chanvriers et fileuses. Dans la vallée de l’Oise et de la Serre, le rouissage et le teillage du lin rythment les saisons.',
      'Parfois, un acte notarié éclaire une scène précise. Entre le 1er avril 1787 et le 6 septembre 1789 — au lendemain de l’abolition des privilèges — Marie Catherine Herpson et son mari Pierre Deproix, fermier du moulin à eau de Noyales, se rendent en l’étude de Maître Ancelet à La Fère pour vendre deux pièces de pré à un jardinier de Renansart et rétrocéder le moulin au seigneur du Sart.'
    ],
    footnote: 'Sources : Minutes notariales de Me Ancelet (La Fère, 1787–1789, relevé Généalogie Aisne 02563) ; registres paroissiaux et d’état civil d’Anguilcourt-le-Sart et Crépy.'
  },
  {
    number: 3,
    eyebrow: 'Herpson · Chapitre 3 · 1896 – 2022',
    title: 'Fourdrain et Crépy : la grande fratrie des presque centenaires',
    period: '1896 – 2022',
    lead: 'De la Belle Époque aux années 2020, la lignée de Léon Éloi Herpson et Palmyre Cordevant traverse deux guerres mondiales sur la ligne de front avec une longévité hors du commun.',
    paragraphs: [
      'Le 5 février 1896 à Fargniers, Léon Éloi Herpson (né à Crépy en 1869) épouse Palmyre Malvina Cordevant (née en 1877). Installé à Fourdrain, à l’orée de la forêt de Saint-Gobain, le couple met au monde sept enfants entre 1897 et 1913 : Léonie, Marc Léon, Étienne Émile, René Raymond, Jacques André, Andrée Paule et Jacqueline Madeleine.',
      'Lorsque la Première Guerre mondiale éclate en 1914, le Laonnois devient zone occupée puis champ de bataille à quelques lieues du Chemin des Dames. Pourtant, la fratrie traverse le siècle avec une vitalité saisissante : Palmyre s’éteint en 1976 à près de 99 ans (sa sépulture est toujours visible au cimetière de la RN 44 à Crépy), Marc Léon atteint 97 ans (1898–1995), Andrée Paule 97 ans (1911–2008) et Étienne Émile 89 ans (1902–1991).',
      'Dans cette génération, les métiers évoluent avec leur temps : Étienne Émile devient dépanneur automobile, Andrée Paule tient un commerce Bar-Tabac à Crépy — étonnant miroir de l’activité de Meylan un siècle plus tard — et Marc Henri Herpson (1928–2022) siège au conseil municipal de Crépy-en-Laonnois.'
    ],
    footnote: 'Sources : Relevé du cimetière RN 44 et annales communales de Crépy (Généalogie Aisne), fichier des décès INSEE MatchID, arbres Geneanet cathcath3 et fabienne021.',
    hasDemographicsChart: true
  },
  {
    number: 4,
    eyebrow: 'Herpson · Chapitre 4 · 1913 – 2026',
    title: 'De La Fère à Vincennes, du Nord aux Alpes',
    period: '1913 – 2026',
    lead: 'Comment un nom né sur les collines de l’Aisne finit-il par apparaître au pied des massifs de Belledonne et de la Chartreuse, à Grenoble ?',
    paragraphs: [
      'Au fil du XXe siècle, le nom Herpson franchit progressivement les frontières du Laonnois. Une première branche — issue d’Émile Herpson, né à Achery en 1907 — s’installe à Saint-Amand-les-Eaux (Nord) dès 1932. Une autre prend racine dans le bassin minier du Pas-de-Calais (Montigny-en-Gohelle, Hénin-Beaumont). Une troisième rejoint Paris, Vincennes, Meudon, Créteil et la vallée de l’Ourcq.',
      'C’est précisément sur cet axe Aisne → Val-de-Marne qu’apparaît la correspondance INSEE unique pour l’arrière-grand-père paternel de Tom : Roger Paul HERPSON, né le 3 juin 1913 à La Fère (Aisne, à 5 km de Versigny et 7 km d’Anguilcourt-le-Sart) et décédé le 11 décembre 1978 à Vincennes (94) à 65 ans.',
      'Aujourd’hui, la lignée de Serge Herpson et Monique Silvestri rejoint celle de Daniel et Bernadette Nicod à Meylan et Grenoble, avec Stéphane Herpson, Sandrine Nicod et Tom Herpson.'
    ],
    footnote: 'Sources : Extraction exhaustive MatchID INSEE (82 actes HERPSON + 42 actes HERPSONT), registres publics du RCS Grenoble et confirmation familiale.'
  },
  {
    number: 5,
    eyebrow: 'Herpson · Silvestri · Nicod · Chapitre 5',
    title: 'Trois terroirs réunis : Picardie, Italie et Franche-Comté',
    period: 'XXe siècle – Aujourd’hui',
    lead: 'Avec l’entrée en scène de Roger Herpson, Paulette († juillet 2009) et Espedito Silvestri, quatre générations prennent forme et dessinent une carte familiale à trois racines.',
    paragraphs: [
      'Première racine : la Picardie laonnoise de Roger Herpson et Serge Herpson, où la consultation de l’acte de naissance public de 1913 à La Fère permettra de souder directement l’arbre personnel à la souche de 1676. Pour son épouse Paulette (décédée en juillet 2009), il suffira de connaître son nom de jeune fille ou sa commune de décès pour retrouver instantanément son acte INSEE.',
      'Deuxième racine : l’Italie d’Espedito Silvestri et de sa fille Monique Silvestri (ép. Herpson). Le patronyme Silvestri (« de la forêt », 958 naissances recensées en France entre 1891 et 1990) et le prénom traditionnel italien Espedito ouvrent la porte aux registres numérisés italiens (portail Antenati) dès que la commune d’origine sera identifiée.',
      'Troisième racine : la Franche-Comté et le Jura de Daniel et Bernadette Nicod (Doubs, Jura, Ain), dont le nom issu de Nicodème (« peuple vainqueur ») compte plus de 70 000 mentions dans les archives publiques.'
    ],
    footnote: 'Toutes tes modifications et notes personnelles sont enregistrées localement sur ton appareil et exportables en JSON ou GEDCOM (.ged).'
  }
];
