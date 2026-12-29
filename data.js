/* =========================================================
   MAISON VELOURS — contenu des coffrets
   Plus les détails sont précis (parfum, origine, matière,
   chocolatier), plus le coffret paraît premium : complétez
   dès que les produits sont choisis.
   Photos : photos/<id>-1.jpg, -2.jpg, -3.jpg (voir photos/LISEZMOI.txt)
   ========================================================= */
window.COFFRETS = {
  decouverte: {
    num: "I", nom: "Découverte", prix: 34,
    accroche: "Pour jouer, rire, et oser un peu plus que prévu.",
    resume: "Un jeu de cartes et un jeu en ligne pensés pour deux. Des questions qu'on ne s'est jamais posées, puis des défis qu'on n'aurait pas osé proposer.",
    texte: "On commence par des vérités légères, on finit par des défis qu'on n'aurait jamais proposés à voix haute. Le jeu de cartes se joue sur la table ; la carte QR ouvre sur votre téléphone le jeu Velours, avec ses dés, sa roue et son chronomètre. Pour un couple qui se découvre, ou qui a envie de se redécouvrir.",
    nuit: [
      ["20 h", "On défait le ruban. Le mot d'abord, lu à voix basse."],
      ["21 h", "Le jeu de cartes sur la table, entre deux verres. Les premières vérités font rire."],
      ["22 h 30", "On scanne la carte QR : le jeu passe sur le téléphone, la roue des envies tourne."],
      ["Minuit", "Niveau Sensuel. On ne joue plus vraiment."]
    ],
    contenu: [
      { nom: "Le jeu de cartes Velours", detail: "Vérités, actions et défis, sur carton épais." },
      { nom: "La carte QR", detail: "Elle ouvre le jeu à deux sur votre téléphone : dés du désir, roue des envies, chronomètre. Niveaux Doux et Sensuel." },
      { nom: "Votre mot", detail: "Recopié à la main sur une carte ivoire." },
      { nom: "L'écrin", detail: "Boîte rigide noire, papier de soie, ruban." }
    ]
  },
  coquin: {
    num: "II", nom: "Coquin", prix: 69,
    accroche: "Pour une nuit entière à la lueur d'une bougie.",
    resume: "Une huile pour masser sans se presser, une bougie pour baisser la lumière, des liens de satin pour confier, le temps d'un jeu, le contrôle à l'autre.",
    texte: "Le coffret des préliminaires qui durent. On baisse la lumière, on chauffe l'huile entre ses mains, et on prend tout son temps. Les liens de satin et le bandeau sont là pour jouer à se laisser guider ; le jeu Velours, débloqué jusqu'au niveau Brûlant, se charge du reste.",
    nuit: [
      ["20 h", "On défait le ruban. Le mot d'abord, lu à voix basse."],
      ["21 h", "Les plafonniers s'éteignent. La bougie suffit."],
      ["21 h 30", "L'huile se réchauffe entre les mains. Le massage commence par la nuque, et prend son temps."],
      ["23 h", "Le bandeau, les liens de satin. L'un guide, l'autre se laisse faire."],
      ["Minuit", "Le jeu passe au niveau Brûlant."]
    ],
    contenu: [
      { nom: "Huile de massage", detail: "Une texture qui glisse sans coller, pour un massage lent, de la nuque aux chevilles." },
      { nom: "Bougie parfumée", detail: "Pour baisser la lumière et installer la soirée." },
      { nom: "Liens de satin et bandeau", detail: "Doux sur la peau, faciles à dénouer." },
      { nom: "Le jeu Velours", detail: "Accès complet, jusqu'au niveau Brûlant." },
      { nom: "Votre mot et l'écrin", detail: "Carte ivoire écrite à la main, boîte rigide noire." }
    ]
  },
  eros: {
    num: "III", nom: "Éros", prix: 129,
    accroche: "Pour qui aime perdre le contrôle, même à distance.",
    resume: "Une bougie qui fond en huile tiède, des cartes défis, un bijou connecté que l'autre pilote depuis son téléphone, et des chocolats pour reprendre des forces.",
    texte: "Notre coffret le plus audacieux. La bougie de massage fond en une huile tiède, les cartes défis lancent la soirée, et le bijou connecté se pilote depuis le téléphone de l'autre : dans la même pièce, au restaurant, ou à l'autre bout de la ville. Le jeu Velours ajoute un mode Télécommande, réservé à ce coffret.",
    nuit: [
      ["19 h", "Avant même le dîner, le bijou est en place. L'autre a l'application."],
      ["20 h 30", "À table, chez vous ou ailleurs. Personne ne sait, sauf vous deux."],
      ["22 h", "La bougie de massage fond en huile tiède. Les chocolats attendent sur la table de nuit."],
      ["23 h", "Mode Télécommande : une carte surprise change les règles."],
      ["Minuit", "Perdre le contrôle, volontiers."]
    ],
    contenu: [
      { nom: "Bougie de massage", detail: "La cire fond en une huile tiède, à verser au creux de la main." },
      { nom: "Bijou intime connecté", detail: "Discret et rechargeable, piloté depuis l'application de son fabricant, de près comme de loin." },
      { nom: "Cartes défis", detail: "Pour lancer la soirée, et la faire durer." },
      { nom: "Chocolats aphrodisiaques", detail: "Une sélection aux épices qui réveillent les sens." },
      { nom: "Le jeu Velours", detail: "Accès complet, avec le mode Télécommande." },
      { nom: "Votre mot et l'écrin", detail: "Carte ivoire écrite à la main, boîte rigide noire." }
    ]
  }
};
