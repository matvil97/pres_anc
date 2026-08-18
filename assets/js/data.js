/* ============================================================
   ANC — AFRIKA NEXUS COVENANT
   Fichier de données — modifiez le contenu ici.
   Tout le texte des slides et des membres vit dans ce fichier :
   aucune autre logique à toucher pour mettre à jour le contenu.
   ============================================================ */

/* ---------- 14 MEMBRES FONDATEURS ---------- */
const MEMBERS = [
  { n: 1, name: "Mme Judith Laurence ROMANZY", role: "Présidente Fondatrice",
    summary: "Porte la Vision, veille à son orientation générale, représente l'association et contribue à protéger le Socle fondateur.",
    note: "« Garder la Vision ne signifie pas tout faire. » Elle ne remplace ni l'administration, ni la communication, ni les responsables de programmes, ni le CDA." },
  { n: 2, name: "M. Cédric ROMANZY", role: "Secrétaire Général",
    summary: "Coordination institutionnelle, circulation de l'information, suivi des décisions et cohérence entre les responsables.",
    note: "Coordonner ne signifie pas exécuter à la place des responsables." },
  { n: 3, name: "M. Michaël Rémi TAPSOBA", role: "Trésorier Général / Directeur Général des Opérations",
    summary: "Gestion financière et traduction opérationnelle des orientations validées : ressources, priorités, calendrier, capacité d'exécution.",
    note: "La fonction opérationnelle ne donne aucun pouvoir de contourner les instances de discernement ou de gouvernance." },
  { n: 4, name: "Mme Esther LE GOFF", role: "Membre spirituel du CDA — France",
    summary: "Vigilance spirituelle du Comité, identification des points à approfondir, cohérence entre convictions spirituelles et décisions examinées.",
    note: "Fonction sans pouvoir individuel de décision ni droit de veto : elle éclaire le discernement, elle ne s'y substitue pas." },
  { n: 5, name: "Mme Salamata Magloire OUANGO", role: "Analyste de l'Excellence — CDA",
    summary: "Examine les informations, structure les éléments disponibles, applique les référentiels, documente les constats.",
    note: "Gestion du temps de la séance fondatrice." },
  { n: 6, name: "Mlle Maéva Georgia GOMEZ", role: "Analyste de l'Excellence — CDA",
    summary: "Identifie les incohérences ou informations manquantes et prépare l'analyse nécessaire à la délibération.",
    note: "Recherche ce que les éléments permettent réellement de soutenir." },
  { n: 7, name: "M. Relwende Adolphe OUEDRAOGO", role: "Chargé des Relations Institutionnelles",
    summary: "Développe et entretient les relations avec institutions internationales, bailleurs de fonds et organisations intergouvernementales.",
    note: "Représente les orientations décidées par ANC ; ne les invente pas seul." },
  { n: 8, name: "M. Abdel Kader Charles ZONGO", role: "Responsable Partenariats & Business Development",
    summary: "Identifie, prospecte et signe les premiers employeurs, investisseurs et partenaires institutionnels d'ANC.",
    note: "Développer une relation ne signifie pas qualifier seul un partenaire." },
  { n: 9, name: "Mme Ondine HOUNDEGLA", role: "Responsable Afrique Anglophone",
    summary: "Développe les relations d'ANC avec les territoires anglophones en tenant compte des réalités linguistiques et culturelles propres.",
    note: "Traduire une langue ne signifie pas encore comprendre un territoire." },
  { n: 10, name: "M. Luc DHADHO", role: "Coordinateur des Talents",
    summary: "Identifie, oriente, accompagne et met en relation les talents avec les dispositifs pertinents de l'écosystème ANC.",
    note: "Accompagner un talent et évaluer un talent sont deux responsabilités distinctes — il ne remplace pas le CDA." },
  { n: 11, name: "M. Matthieu VILMEN", role: "Responsable Communication & Présence Digitale",
    summary: "Veille à la cohérence de l'image, des contenus, des supports numériques et de la présence digitale d'ANC.",
    note: "Ne publie pas ce qui n'a pas été décidé, vérifié ou autorisé." },
  { n: 12, name: "Mme Christine COULMY", role: "Responsable Administrative",
    summary: "Organisation administrative, classement, traçabilité, registres, suivi des décisions et obligations organisationnelles.",
    note: "Joue un rôle clé dans la mémoire institutionnelle d'ANC." },
  { n: 13, name: "Mme Estelle Tatiana WOLLO", role: "Responsable Événements & Séminaires",
    summary: "Conçoit, prépare, coordonne et évalue les événements, séminaires, rencontres et dispositifs associés.",
    note: "L'événement doit servir la Vision et produire une valeur mesurable." },
  { n: 14, name: "Mme Rebecca DIAKITE", role: "Responsable Recherche & Publications",
    summary: "Développe une culture de recherche, d'analyse, de veille, de publication et de transmission des connaissances.",
    note: "La recherche doit servir la compréhension et la décision, pas simplement produire des documents." },
];

/* ---------- 12 PILIERS DU DISCERNEMENT ---------- */
const PILLARS = [
  { n: "I", title: "L'Intention juste, la Vocation & le Sens", text: "Ce qui meut réellement la personne, ce qu'elle croit être appelée à accomplir et au service de quelle finalité." },
  { n: "II", title: "L'Intégrité & la Droiture", text: "La vérité entre les paroles, les actes et les choix ; la fidélité aux principes lorsque l'intérêt personnel devient réel." },
  { n: "III", title: "L'Ancrage identitaire", text: "Savoir qui l'on est, d'où l'on vient, et comment cette identité nourrit la contribution sans enfermement ni imitation." },
  { n: "IV", title: "La Conviction & la Cohérence", text: "La cohérence entre ce que l'on affirme tenir pour juste et ce que l'on vit lorsque la conviction est éprouvée par le coût." },
  { n: "V", title: "Le Savoir-faire", text: "La maîtrise réelle du métier, des méthodes et des outils — une compétence qui se démontre et se documente." },
  { n: "VI", title: "La Rigueur & l'Excellence", text: "La qualité du travail, la discipline et la constance — la fidélité au meilleur travail réellement possible." },
  { n: "VII", title: "Le Discernement, la Vision & la Stratégie", text: "La capacité à voir au-delà de l'immédiat, à agir dans l'incertitude et à choisir des stratégies cohérentes." },
  { n: "VIII", title: "La Responsabilité, l'Autorité & la Redevabilité", text: "La manière de répondre de ses actes, d'exercer l'autorité et de reconnaître ses erreurs." },
  { n: "IX", title: "La Confiance & la Capacité d'Alliance", text: "La capacité à recevoir, construire, réparer et transmettre la confiance, et à bâtir des alliances justes." },
  { n: "X", title: "L'Impact & la Contribution", text: "Les fruits effectivement produits — identifiables, documentés et appréciés dans leurs conséquences réelles." },
  { n: "XI", title: "La Résilience & le Courage", text: "La capacité à traverser l'épreuve sans abandonner ce qui est juste, et à agir avec courage lorsque la fidélité a un coût." },
  { n: "XII", title: "L'Héritage & la Transmission", text: "Ce qu'une personne prépare au-delà d'elle-même — les personnes qu'elle rend capables de poursuivre sans elle." },
];

/* ---------- 3 NIVEAUX DE CERTIFICATION ---------- */
const CERT_LEVELS = [
  { name: "MÄSÄRÄT", subtitle: "Fondation", text: "Les fondations observées permettent d'établir un premier niveau structuré de confiance. Ce n'est pas un niveau de consolation : il possède sa propre exigence et sa propre dignité." },
  { name: "ṢIDQ", subtitle: "Droiture Éprouvée", text: "La confiance s'appuie sur des situations observables et des éléments de parcours, non seulement sur les intentions. Les convictions doivent commencer à produire des traces." },
  { name: "KIDAN", subtitle: "Alliance de Haute Confiance", text: "Haute confiance ne signifie pas confiance absolue. Plus la responsabilité, l'influence et le pouvoir de décision augmentent, plus le discernement doit être sérieux." },
];

/* ---------- 12 VALEURS ---------- */
const VALUES = [
  { title: "Intégrité", text: "Cohérence entre ce que nous affirmons et ce que nous faisons, y compris lorsque personne ne regarde." },
  { title: "Vérité", text: "Une objection argumentée n'est pas de la déloyauté." },
  { title: "Loyauté", text: "Servir la mission, respecter les décisions prises, ne pas travailler en secret contre l'organisation." },
  { title: "Humilité", text: "Aucun fondateur ne doit se considérer comme intouchable. L'humilité rend possible la correction." },
  { title: "Redevabilité", text: "Plus la responsabilité est grande, plus la redevabilité doit être sérieuse." },
  { title: "Confidentialité", text: "Les informations circulent vers les bonnes personnes, par les bons canaux, pour les bonnes raisons." },
  { title: "Respect des rôles", text: "La complémentarité ne signifie pas confusion. Aucun titre ne donne accès à toutes les décisions." },
  { title: "Service", text: "Nous n'avons pas été réunis pour construire des royaumes individuels, mais pour servir une Vision commune." },
  { title: "Protection de la Vision", text: "Nous protégeons le Socle sans sacraliser nos méthodes humaines." },
  { title: "Conflits d'intérêts", text: "« Je déclare ce qui pourrait raisonnablement influencer mon impartialité. »" },
  { title: "Dignité humaine", text: "Une décision défavorable ne donne jamais le droit de détruire la réputation de quelqu'un." },
  { title: "Culture du ROYAUME", text: "La preuve sera dans notre conduite : notre rapport à l'argent, au pouvoir, à la vérité et à la correction." },
];

/* ---------- 5 VERROUS JURIDIQUES ---------- */
const LOCKS = [
  { n: "1", title: "Le corpus ne devient pas une marchandise", text: "Le corpus fondateur ne doit pas pouvoir être cédé à une entité qui acquerrait le pouvoir de définir l'excellence africaine par son argent. Utiliser n'est pas posséder." },
  { n: "2", title: "La certification n'est jamais à vendre", text: "Aucun paiement, don, investissement, partenariat, fonction ou notoriété ne peut créer un droit à la certification ou à une décision favorable du CDA." },
  { n: "3", title: "Les Matières Fondatrices Protégées", text: "Une catégorie d'éléments dont la modification ne pourra pas relever d'une gouvernance ordinaire ou d'une majorité occasionnelle." },
  { n: "4", title: "Protéger ANC contre la captation", text: "ANC doit pouvoir recevoir des ressources sans qu'aucun partenaire ne puisse acheter son orientation, son discernement ou son identité." },
  { n: "5", title: "La dimension spirituelle demeure constitutive", text: "Elle ne doit ni devenir décorative avec le temps, ni être utilisée pour justifier l'arbitraire." },
];

/* ---------- 7 ÉTAPES DE LA FEUILLE DE ROUTE ---------- */
const ROADMAP = [
  { n: "1", title: "Stabiliser le Socle", text: "Finaliser et sécuriser doctrine, référentiels, processus, gouvernance et politique financière." },
  { n: "2", title: "Comprendre & cartographier le Burkina Faso", text: "Identifier besoins, acteurs, talents, experts, institutions et domaines prioritaires." },
  { n: "3", title: "Activer un premier périmètre", text: "Sélectionner un nombre raisonnable d'activités et de Domaines pour éprouver réellement le modèle." },
  { n: "4", title: "Connecter les composantes", text: "Faire en sorte que la formation rencontre le talent, le talent l'opportunité, le partenaire le discernement." },
  { n: "5", title: "Évaluer l'impact", text: "Ne pas seulement mesurer ce que nous avons organisé — mesurer ce que notre action a produit." },
  { n: "6", title: "Corriger avant de multiplier", text: "Un fondement ferme — une méthode toujours éprouvable." },
  { n: "7", title: "Étendre progressivement", text: "Développer de nouveaux territoires, corridors, expertises et alliances sans perdre la cohérence du Socle." },
];

/* ---------- 8 QUESTIONS D'ALIGNEMENT ---------- */
const QUESTIONS = [
  { n: "1", title: "Compréhension de la Vision", text: "La Vision, la Mission et la finalité d'ANC sont-elles suffisamment claires pour vous ?" },
  { n: "2", title: "Nature d'ANC", text: "Comprenez-vous qu'ANC constitue un écosystème de discernement, de développement, de transmission, d'opportunités et d'alliances ?" },
  { n: "3", title: "Système de discernement", text: "Les articulations entre les 12 Piliers, les Deux Colonnes de Garde, les 42 Domaines et le CDA vous paraissent-elles compréhensibles ?" },
  { n: "4", title: "Gouvernance et responsabilités", text: "Votre fonction vous paraît-elle claire dans son principe et envers qui vous devrez rendre compte ?" },
  { n: "5", title: "Protection de la Vision", text: "Les principes de protection du Socle, d'indépendance du CDA et de non-captation vous paraissent-ils suffisamment clairs ?" },
  { n: "6", title: "Burkina Faso et déploiement territorial", text: "Comprenez-vous pourquoi nous choisissons le Burkina Faso comme premier territoire pilote africain ?" },
  { n: "7", title: "Culture relationnelle", text: "Sommes-nous prêts à ce que la contradiction respectueuse et la redevabilité ne soient pas perçues comme des offenses ?" },
  { n: "8", title: "La question fondamentale", text: "Existe-t-il aujourd'hui un désaccord fondamental qui empêcherait de poursuivre sereinement son engagement ?" },
];

/* ---------- ORDRE DU JOUR ---------- */
const AGENDA = [
  { point: "00", title: "Ouverture spirituelle & prière d'entrée", speaker: "Michaël Rémi TAPSOBA", duration: "5-7 min" },
  { point: "01", title: "Mot de bienvenue de la Présidente Fondatrice", speaker: "Judith Laurence ROMANZY", duration: "8-10 min" },
  { point: "02", title: "Tour de table des 14 membres fondateurs", speaker: "Christine COULMY", duration: "20 min max" },
  { point: "03", title: "Qu'est-ce qu'AFRIKA NEXUS COVENANT ? Vision — Mission — Manifeste", speaker: "Judith Laurence ROMANZY", duration: "12-15 min" },
  { point: "04", title: "Les 12 Piliers, les Deux Colonnes de Garde & les 42 Domaines", speaker: "Michaël Rémi TAPSOBA", duration: "15-18 min" },
  { point: "05", title: "MÄSÄRÄT · ṢIDQ · KIDAN — les trois niveaux de certification ANC", speaker: "Michaël Rémi TAPSOBA", duration: "12-15 min" },
  { point: "06", title: "Le Comité de Discernement et d'Alliance — CDA", speaker: "À confirmer", duration: "16-18 min" },
  { point: "—", title: "Pause", speaker: "Tous", duration: "10 min" },
  { point: "07.A", title: "Gouvernance & rôles des membres fondateurs", speaker: "Cédric ROMANZY", duration: "env. 20 min" },
  { point: "07.B", title: "Nos valeurs & nos engagements", speaker: "Christine COULMY", duration: "env. 10 min" },
  { point: "08", title: "Architecture juridique & protection pérenne de la Vision ANC", speaker: "Judith Laurence ROMANZY", duration: "15-18 min" },
  { point: "09", title: "Territoires prioritaires & feuille de route d'ANC", speaker: "Judith Laurence ROMANZY", duration: "18-20 min" },
  { point: "10", title: "Questions, échanges & alignement", speaker: "Judith / Christine / Cédric", duration: "25-30 min" },
  { point: "11", title: "Décision relative à une rencontre avec le Patriarche Philippe M. KARAMBIRI", speaker: "Judith Laurence ROMANZY", duration: "10-12 min" },
  { point: "12", title: "Engagement des membres fondateurs & prochaines étapes", speaker: "Judith Laurence ROMANZY", duration: "12-15 min" },
  { point: "FIN", title: "Prière finale & déclaration officielle de clôture", speaker: "Relwende Adolphe OUEDRAOGO / Judith Laurence ROMANZY", duration: "7-10 min" },
];

/* ---------- RÉPARTITION PRATIQUE ---------- */
const PRACTICAL = [
  { role: "Présidence de séance", name: "Mme Judith Laurence ROMANZY" },
  { role: "Modération / conduite du programme", name: "Mme Christine COULMY" },
  { role: "Secrétariat de séance / traçabilité", name: "M. Luc DHADHO" },
  { role: "Technique Zoom", name: "M. Matthieu VILMEN" },
  { role: "Gestion du temps", name: "Mme Salamata Magloire OUANGO" },
  { role: "Prière d'ouverture", name: "M. Michaël Rémi TAPSOBA" },
  { role: "Prière finale", name: "M. Relwende Adolphe OUEDRAOGO" },
];
