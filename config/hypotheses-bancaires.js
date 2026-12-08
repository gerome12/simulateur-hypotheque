/* ---------- Hypothèses de la banque ---------- */
window.SIMU_CONFIG = window.SIMU_CONFIG || {};

SIMU_CONFIG.hypothesesBancaires = {
  rate: 5,                      // taux théorique de contrôle, en %
  ratioMax: 33,                 // charges maximales en % du revenu brut
  maintPct: 1,                  // entretien et frais accessoires, en % du prix par an
  rank1Pct: 66.7,               // limite du 1er rang, en % du prix
  ltvMax: 80,                   // financement maximal, en % du prix
  rank1PctSec: 50,              // résidence secondaire : limite du 1er rang, en % du prix (à vérifier)
  ltvMaxSec: 70,                // résidence secondaire : financement maximal, en % du prix (à vérifier)
  amortMax: 15,                 // durée maximale d'amortissement du 2e rang, en années
  retireAge: 65                 // âge de la retraite (limite la durée d'amortissement du 2e rang)
};
