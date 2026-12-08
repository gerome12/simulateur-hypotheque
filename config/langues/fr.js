/* ---------- Textes explicatifs, en français ---------- */
// Textes affichés dans la page et le PDF, modifiables sans toucher au code.
// Le français est la langue source : de.js et en.js traduisent ces textes, et les phrases de l'interface
// (écrites en français dans index.html) dans leur section « interface ».
//
// Mise en forme automatique :
//   **mot**       → en gras
//   1er, 2e, 3e   → « er » et « e » en exposant
//   5 %, 15 ans, 2e pilier → ces espaces ne coupent pas la ligne
//
// Chaque bulle (i) a un « texte » (paragraphe) et des « points » (liste à puces).
// Écrivez chaque texte entre guillemets droits "…" et gardez la virgule à la fin.
// Ce fichier est la seule source de ces textes : supprimer une bulle (i) ici
// la retire de la page. Pour ajouter une bulle, utilisez le nom du réglage.
window.SIMU_CONFIG = window.SIMU_CONFIG || {};

SIMU_CONFIG.langues = SIMU_CONFIG.langues || {};
SIMU_CONFIG.langues.fr = {

  // ---------- En-tête de la page
  titre: "Simulateur hypothécaire suisse",
  sousTitre: "Règles usuelles des banques : 20 % de fonds propres dont 10 % hors 2e pilier, charges théoriques à 5 % max. un tiers du revenu, 2e rang amorti en 15 ans.",

  // ---------- Assistant : une ligne par étape, dans l'ordre (nom dans la barre de gauche, question en grand, texte dessous)
  etapes: [
    { nom: "Type d'achat", question: "Pour quel usage achetez-vous ?" },
    { nom: "Revenus", question: "Qui achète, et avec quels revenus ?", texte: "Revenus bruts annuels, 13e salaire compris. Le leasing et les autres charges fixes sont déduits du revenu." },
    { nom: "Fonds propres", question: "De quels fonds propres disposez-vous ?" },
    { nom: "Le bien", question: "Quel bien visez-vous ?", texte: "Prix d'achat, canton et frais d'achat (notaire, droits d'enregistrement, registre foncier)." },
    { nom: "Hypothèses bancaires", question: "Comment la banque fait-elle le calcul ?", texte: "" },
    { nom: "Coût réel", question: "Combien paierez-vous vraiment chaque mois ?", texte: "Le taux du marché sert au budget, pas au calcul de la banque." },
    { nom: "Résultat", question: "Votre résultat", texte: "Recalculé en direct. Revenez à une étape pour changer un chiffre." },
  ],

  // ---------- Bulles (i)
  aide: {

    // Type d'achat : résidence principale
    residencePrincipale: {
      texte: "Logement que vous habiterez vous-même toute l'année : votre domicile.",
      points: [
        "Financement jusqu'à 80 % du prix ; au moins 20 % de fonds propres, dont 10 % hors 2e pilier.",
        "Le 2e pilier et le 3e pilier A peuvent être retirés (versement anticipé) ou mis en gage.",
        "À Genève, la Casatax peut réduire les frais d'achat.",
      ],
    },

    // Type d'achat : résidence secondaire
    residenceSecondaire: {
      texte: "Logement que vous n'habitez pas toute l'année (vacances, pied-à-terre), en plus de votre logement actuel.",
      points: [
        "Financement plus bas : souvent 60 à 70 % du prix, avec un 1er rang vers 50 %. Ces limites se règlent dans « Hypothèses bancaires ».",
        "Ni 2e pilier, ni 3e pilier A : la loi les réserve au logement que l'on habite. Seul le 3e pilier B (assurance) peut servir.",
        "Le coût de votre logement actuel s'ajoute aux charges théoriques.",
        "Pas de Casatax à Genève.",
      ],
    },

    // Date de naissance (personne 1 et 2)
    naissance: {
      texte: "Sert à connaître l'âge de la personne la plus âgée, que la banque compare à l'âge de la retraite.",
      points: [
        "Le 2e rang doit être remboursé avant la retraite : s'il reste moins de 15 ans, l'amortissement est plus court, donc plus cher chaque année.",
        "Si la personne la plus âgée a déjà l'âge de la retraite : pas de 2e rang, la banque ne prête que le 1er rang.",
        "Sans date de naissance, aucune limite liée à l'âge n'est appliquée.",
      ],
    },

    // Entretien et frais accessoires
    maintPct: {
      texte: "Forfait que la banque ajoute aux charges pour l'entretien, les réparations et les frais du logement : chauffage, eau, assurance du bâtiment, taxes, charges PPE et fonds de rénovation.",
      points: [
        "Le plus souvent 1 % du prix par an. Certaines banques prennent 0,7 à 0,8 %, ou calculent sur la valeur du bâtiment seul.",
        "Il sert au contrôle « Charges / revenu ». Pour votre budget, indiquez vos vraies charges dans « Coût réel ».",
      ],
    },

    // Taux théorique
    rate: {
      texte: "Taux fictif que la banque utilise pour vérifier que vous pourrez payer même si les taux remontent. Il est sans rapport avec le taux que vous paierez réellement.",
      points: [
        "5 % est l'usage dans la plupart des banques. Certaines prennent 4,5 %, d'autres plus.",
        "Il sert seulement au contrôle « Charges / revenu ». Le coût réel par mois utilise le taux réel, dans « Coût réel ».",
      ],
    },

    // Charges max. / revenu
    ratioMax: {
      texte: "Part maximale du revenu brut que les charges théoriques peuvent prendre : intérêts au taux théorique, amortissement du 2e rang, entretien et autres charges.",
      points: [
        "La règle usuelle est un tiers, soit 33 %. Certaines banques acceptent jusqu'à 35 ou 38 % avec de hauts revenus ou une bonne fortune.",
      ],
    },

    // Limite 1er rang
    rank1Pct: {
      texte: "Part du prix que peut atteindre le 1er rang de l'hypothèque, celui qu'on n'est pas obligé d'amortir.",
      points: [
        "Environ 2/3 du prix, soit 65 à 67 % selon la banque.",
        "Tout ce qui dépasse, jusqu'au financement maximum, est le 2e rang, à rembourser.",
      ],
    },

    // Financement max.
    ltvMax: {
      texte: "Part maximale du prix que la banque prête. Le reste, plus les frais d'achat, doit venir de vos fonds propres.",
      points: [
        "80 % pour un logement que vous habitez : règle de l'Association suisse des banquiers, reconnue par la FINMA.",
        "Souvent 60 à 75 % pour une résidence secondaire, un bien à louer ou un bien de luxe.",
      ],
    },

    // Durée d'amortissement 2e rang
    amortMax: {
      texte: "Délai pour rembourser le 2e rang, par versements égaux chaque année.",
      points: [
        "15 ans au plus selon les règles des banques, et avant l'âge de la retraite si elle arrive plus tôt.",
        "On peut amortir directement, ou indirectement en versant sur un 3e pilier mis en gage.",
      ],
    },

    // Âge de la retraite
    retireAge: {
      texte: "Âge avant lequel le 2e rang doit être amorti, calculé sur l'âge de la personne la plus âgée.",
      points: [
        "65 ans pour les hommes comme pour les femmes depuis la réforme AVS 21 (relèvement progressif pour les femmes).",
      ],
    },

    // Donation / avance d'hoirie
    gift: {
      texte: "Argent reçu, en général des parents, pour aider à l'achat. Il compte comme fonds propres durs, comme l'épargne.",
      points: [
        "**Avance d'hoirie** : avance sur la future part d'héritage. À la succession, elle est déduite de ce que vous recevez, pour rester équitable avec les frères et sœurs (rapport, CC art. 626).",
        "**Donation** : un cadeau qui n'a pas à être compensé plus tard si l'acte prévoit une dispense de rapport, dans la limite des réserves héréditaires.",
        "**Banque** : elle accepte ces montants s'il s'agit d'un vrai don sans remboursement, en général sur attestation écrite. Un prêt des parents n'est pas un fonds propre : ses intérêts ou remboursements vont dans « Autres charges fixes annuelles ».",
        "**Impôt** : dépend du canton. Beaucoup exonèrent les dons aux enfants, pas tous et parfois au-delà d'un seuil seulement.",
        "**Couple** : marié, le don reste le bien propre de celui qui le reçoit. Non marié, la répartition de la propriété compte. Dans les deux cas, gardez une trace écrite de qui a apporté quoi.",
      ],
    },

    // Hypothèque totale (structure du financement)
    hypothequeTotale: {
      texte: "**Hypothèque totale = 1er rang + 2e rang.** C'est le montant que la banque vous prête : le prix moins votre apport.",
      points: [
        "**1er rang** : jusqu'à environ 2/3 du prix. Pas d'amortissement obligatoire.",
        "**2e rang** : la partie entre 2/3 et 80 % du prix. Elle doit être remboursée en 15 ans au plus, ou avant la retraite si elle arrive plus tôt.",
        "Les intérêts, au taux théorique comme au taux réel, se calculent sur l'hypothèque totale.",
      ],
    },
  },

  // ---------- « Règles appliquées et limites du modèle » (bas de « Ma simulation »)
  regles: [
    "Hypothèque max. 80 % du prix. 1er rang jusqu'à env. 2/3 du prix, sans amortissement obligatoire. 2e rang amorti linéairement en 15 ans, ou avant l'âge de la retraite de la personne la plus âgée si c'est plus tôt.",
    "Si la personne la plus âgée a atteint l'âge de la retraite : pas de 2e rang ni d'amortissement, l'hypothèque est limitée au 1er rang.",
    "Revenu retenu = salaires bruts + part du bonus retenue + autres revenus + allocations familiales si elles sont comptées, moins le leasing et les autres charges fixes.",
    "Charges théoriques = intérêts au taux théorique (5 %) + amortissement du 2e rang + entretien et frais (≈ 1 % du prix). Elles doivent rester sous 33 % du revenu retenu ; à moins de 1,5 point du plafond, le résultat est « À discuter ».",
    "Fonds propres : au moins 20 % du prix, dont 10 % de fonds propres durs (hors 2e pilier). Les frais d'achat (droits de mutation, notaire, registre foncier, cédule) s'ajoutent et ne sont pas financés.",
    "Les retraits de 2e et 3e pilier (versement anticipé) comptent en entier dans les fonds propres. L'impôt sur ces retraits est facturé à part et payé avec l'épargne, la donation ou la vente, qui doivent pouvoir le couvrir.",
    "Résidence secondaire : financement max. 70 % et 1er rang 50 % du prix par défaut ; le coût du logement actuel s'ajoute aux charges théoriques. Ni 2e pilier, ni 3e pilier A, ni mise en gage : seul le 3e pilier B (assurance) peut servir, sans impôt.",
    "Fonds propres durs : tout sauf le 2e pilier (épargne, donation, vente d'un bien et 3e pilier). Par défaut, tout est investi ; la structure du financement permet de choisir le montant pris de chaque source. Seuls l'épargne, la donation et la vente d'un bien peuvent rester non investies ; le reste des piliers n'est ni retiré ni imposé.",
    "La mise en gage du 2e ou 3e pilier ne compte pas comme fonds propres : elle garantit une part du 2e rang, qui n'a alors pas à être amortie.",
    "Les frais par canton et les montants d'allocations sont des ordres de grandeur à vérifier ; ils restent modifiables. Ce simulateur ne remplace pas une offre bancaire.",
  ],

  // ---------- Dernier paragraphe du PDF
  avertissementPdf: "Simulation indicative selon les règles usuelles des banques suisses. Les frais d'achat, allocations et impôts sur retraits sont des estimations. Ce document ne remplace pas une offre bancaire.",
};
