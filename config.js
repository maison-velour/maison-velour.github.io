/* =========================================================
   MAISON VELOURS — réglages de la boutique
   C'est le seul fichier à modifier pour la mise en ligne.
   ========================================================= */
window.VELOURS = {
  marque: "Maison Velours",

  // Fin des précommandes (dernier jour pour être livré avant le 14)
  finCommandes: "2027-02-07T23:59:00+01:00",
  saintValentin: "2027-02-14T00:00:00+01:00",

  // Nombre total de coffrets de l'édition (affiché tel quel).
  editionLimitee: 150,

  // Contact affiché sur le site
  email: "bonjour@maison-velours.fr",
  instagram: "https://instagram.com/maison.velours",

  // Liens de paiement Stripe (Tableau de bord Stripe → Payment Links).
  // Tant qu'un lien est vide, le bouton affiche « bientôt disponible ».
  packs: {
    decouverte: { stripe: "" },
    coquin:     { stripe: "" },
    eros:       { stripe: "" }
  },

  // Codes imprimés sur la carte QR de chaque coffret.
  // Le QR pointe vers : https://<site>/jeu.html?code=CODE
  codesJeu: {
    "VELOURS-DOUX":  "decouverte",
    "VELOURS-FEU":   "coquin",
    "VELOURS-EROS":  "eros"
  }
};
