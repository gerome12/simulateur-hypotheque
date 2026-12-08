/* ---------- Valeurs d'exemple au premier affichage ---------- */
window.SIMU_CONFIG = window.SIMU_CONFIG || {};

SIMU_CONFIG.valeursParDefaut = {
  canton: "GE",                 // code d'un canton de la liste « cantons » plus bas

  // Revenus (bruts annuels, 13e salaire compris) ; date de naissance au format "AAAA-MM-JJ"
  name1: "Personne 1", inc1: 120000, bonus1: 0, oth1: 0, birth1: "1988-06-01",
  name2: "Personne 2", inc2: 90000,  bonus2: 0, oth2: 0, birth2: "1990-06-01",
  bonusPct: 50,                 // part du bonus retenue par la banque, en %
  debt: 0,                      // leasing et autres charges fixes annuelles, déduits du revenu retenu
  kids: 2,
  // allocations par enfant : reprises du canton (config/cantons.js)
  allocCount: false,            // compter les allocations dans le revenu

  // Fonds propres par personne (2e et 3e pilier avant impôt)
  // gift : donation / avance d'hoirie ; sale : vente d'un bien ; p3a : 3e pilier bancaire ; ins : 3e pilier assurance (valeur de rachat)
  cash1: 110000, gift1: 0, sale1: 0, lpp1: 60000, p3a1: 25000, ins1: 0,
  cash2: 70000,  gift2: 0, sale2: 0, lpp2: 40000, p3a2: 15000, ins2: 0,
  married: true,                // mariés : un seul impôt sur les retraits pour les deux ; sinon un par personne
  taxPct: 6,                    // impôt estimé sur les retraits de 2e et 3e pilier, en % (aussi le défaut par personne)
  taxMode: "chf",              // impôt saisi en "pct" (%) ou en "chf" (montant)
  taxChf: 0,                    // impôt estimé en CHF (mode "chf")
  pledge: 0,                    // mise en gage du 2e ou 3e pilier : réduit le 2e rang à amortir

  // Le bien
  price: 1200000,
  feesMode: "ge",               // frais d'achat : "pct" (en %), "chf" (montant) ou "ge" (barème genevois)
  feesPct: 5,
  feesChf: 60000,
  cedReprise: 0,                // cédules du vendeur reprises

  // Coût réel
  realRate: 1.6,                // taux réel du marché, en %
  rent: 3200                    // loyer actuel par mois
};
