(() => {
  const C = window.VELOURS;
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const hasard = a => a[Math.floor(Math.random() * a.length)];

  /* =====================================================
     CONTENU DU JEU
     {toi} = le prénom du partenaire
     Un nombre en 2e position = durée du chrono (secondes)
     ===================================================== */
  const CARTES = {
    doux: {
      verite: [
        "Quel est le tout premier détail que tu as remarqué chez {toi} ?",
        "Raconte le moment exact où tu as su que {toi} te plaisait.",
        "Quel souvenir de nous deux voudrais-tu revivre ce soir ?",
        "Montre du doigt la partie du visage de {toi} que tu préfères.",
        "Qu'est-ce que {toi} fait sans s'en rendre compte et qui te fait craquer ?",
        "Quelle chanson te fait penser à nous ?",
        "As-tu déjà eu envie d'embrasser {toi} à un moment très mal choisi ? Raconte.",
        "Quel mot doux aimerais-tu entendre plus souvent ?",
        "Ton rêve de week-end à deux, sans aucune limite de budget ?",
        "Qu'as-tu pensé, vraiment, lors de notre premier rendez-vous ?"
      ],
      action: [
        "Embrasse {toi} sur le front, puis tout doucement sur le bout du nez.",
        "Prends la main de {toi} et masse-la lentement, doigt après doigt.",
        "Murmure à l'oreille de {toi} les trois choses que tu préfères chez nous.",
        "Invite {toi} à danser un slow, même sans musique.",
        "Écris un mot du bout du doigt dans le dos de {toi}. À deviner !",
        "Offre à {toi} le baiser le plus lent de toute ta vie.",
        "Dessine un cœur du bout des lèvres dans la paume de {toi}.",
        "Fais un compliment à {toi} sur un détail que personne ne remarque jamais."
      ],
      defi: [
        ["Regardez-vous dans les yeux sans rire ni parler.", 45],
        ["Pendant une minute, vous n'avez le droit de vous parler qu'en vous complimentant.", 60],
        ["Front contre front, les yeux fermés, en respirant au même rythme.", 45],
        ["Fais rire {toi} sans le moindre contact.", 30],
        ["Un câlin, sans bouger, sans parler.", 60],
        ["Rejouez votre premier rendez-vous comme une scène de théâtre.", 60]
      ]
    },
    sensuel: {
      verite: [
        "Quel vêtement porté par {toi} te fait le plus d'effet ?",
        "Montre l'endroit précis où tu aimerais recevoir un baiser ce soir.",
        "Quel est ton fantasme le plus avouable ?",
        "Quel est le moment le plus sensuel que nous ayons vécu ?",
        "Qu'est-ce qui, chez {toi}, te met dans tous tes états en une seconde ?",
        "Le lieu le plus insolite où tu aimerais embrasser {toi} ?",
        "Matin, après-midi ou nuit : quand as-tu le plus envie de {toi} ?",
        "Un geste que {toi} ne fait pas assez souvent ? Montre-le."
      ],
      action: [
        "Embrasse lentement le cou de {toi}, de l'oreille jusqu'à l'épaule.",
        "Retire un vêtement ou un accessoire de {toi}, en prenant tout ton temps.",
        "Masse les épaules et la nuque de {toi}.",
        "Bande les yeux de {toi} et dépose trois baisers. {toi} doit deviner où.",
        "Murmure à {toi} ce que tu as envie de lui faire tout à l'heure.",
        "Effleure le dos de {toi} du bout des doigts, de la nuque jusqu'aux reins.",
        "Mordille très doucement l'oreille de {toi}.",
        "Installe-toi sur les genoux de {toi} jusqu'à la fin du prochain tour."
      ],
      defi: [
        ["Embrassez-vous sans vous servir de vos mains.", 60],
        ["{toi} ferme les yeux et se laisse frôler, où tu veux, par-dessus les vêtements.", 45],
        ["Danse lentement pour {toi}.", 30],
        ["Restez à quelques centimètres l'un de l'autre… sans vous toucher.", 60],
        ["Fais frissonner {toi} uniquement avec ton souffle.", 30]
      ]
    },
    brulant: {
      verite: [
        "Quel fantasme n'as-tu encore jamais avoué à {toi} ?",
        "Décris en trois mots ta nuit idéale avec {toi}.",
        "Qu'est-ce que tu aimerais que {toi} ose enfin ?",
        "Mener ou être mené·e ? Réponds, puis prouve-le.",
        "Le souvenir de nous deux qui te donne encore chaud.",
        "Quelle partie du corps de {toi} pourrais-tu embrasser pendant une heure ?",
        "Une envie que tu voudrais tester ce soir même ?"
      ],
      action: [
        "Retire deux vêtements de {toi}. C'est {toi} qui choisit lesquels.",
        "Attache les poignets de {toi} avec le ruban de satin, jusqu'à la fin du prochain tour.",
        "Quelques gouttes d'huile dans le dos de {toi}, puis masse sans t'arrêter.",
        "Bande les yeux de {toi} : pendant une minute, seule ta bouche a le droit de parler.",
        "Embrasse chaque centimètre de peau que {toi} laisse découvert.",
        "Raconte à l'oreille de {toi}, en détail, la fin de cette soirée.",
        "Donne un ordre à {toi}, dans les limites de ses envies. Il sera exécuté."
      ],
      defi: [
        ["Massage là où {toi} le demande.", 120],
        ["{toi} a les mains liées. Tu as une minute pour lui faire perdre la tête.", 60],
        ["Embrassez-vous : le premier qui s'écarte enlève un vêtement.", 90],
        ["Déshabillez-vous l'un l'autre, chrono en main.", 30],
        ["Tu n'as droit qu'à tes lèvres, et {toi} n'a pas le droit de bouger.", 60]
      ]
    }
  };

  const TELE = [
    "{moi} prend la télécommande. Jusqu'à la fin du prochain tour, {toi} doit garder un visage parfaitement impassible.",
    "{toi} prend la télécommande et répond à la prochaine vérité… pendant que {moi} joue avec l'intensité.",
    "{moi} choisit en secret une intensité de 1 à 10. {toi} a trois essais pour la deviner.",
    "Le pouvoir change de mains : {toi} garde la télécommande pendant trois tours.",
    "{moi} pilote et compte lentement jusqu'à 20, à voix haute. {toi} n'a pas le droit de bouger.",
    "Partie de cartes ordinaire… sauf que {moi} tient la télécommande et que {toi} ne sait pas quand."
  ];

  const DES = {
    doux:    { geste: ["Embrasser", "Effleurer", "Caresser", "Souffler sur", "Masser", "Câliner"],
               zone:  ["le front", "la main", "la joue", "la nuque", "l'épaule", "le poignet"] },
    sensuel: { geste: ["Embrasser", "Mordiller", "Masser", "Effleurer", "Caresser", "Souffler sur"],
               zone:  ["le cou", "l'oreille", "les lèvres", "le dos", "le ventre", "la nuque"] },
    brulant: { geste: ["Embrasser", "Mordiller", "Masser à l'huile", "Effleurer", "Lécher", "Caresser"],
               zone:  ["le creux des reins", "l'intérieur des cuisses", "le ventre", "le torse", "l'endroit de ton choix", "l'endroit choisi par l'autre"] }
  };
  const DUREES = ["10 s", "20 s", "30 s", "45 s", "1 min", "jusqu'au « stop »"];

  const ROUE = {
    doux:    ["Un baiser de 20 s", "Une confidence", "Massage des mains", "Joker offert", "Un slow", "Un compliment", "Inversez les rôles", "L'autre choisit"],
    sensuel: ["Un baiser de 30 s", "Un vêtement en moins", "Massage 1 min", "Joker offert", "Yeux bandés au prochain tour", "Une confidence", "Inversez les rôles", "L'autre choisit"],
    brulant: ["Deux vêtements en moins", "Mains liées un tour", "Huile de massage, 2 min", "Joker offert", "Yeux bandés, 2 tours", "Un ordre à donner", "Inversez les rôles", "L'autre choisit"]
  };

  const NIVEAUX = ["doux", "sensuel", "brulant"];
  const LABEL = { doux: "Doux ✦", sensuel: "Sensuel ✦✦", brulant: "Brûlant ✦✦✦" };
  const ACCES = { demo: ["doux"], decouverte: ["doux", "sensuel"], coquin: NIVEAUX, eros: NIVEAUX };
  const NOMS_PACK = { demo: "Démo", decouverte: "Coffret Découverte", coquin: "Coffret Coquin", eros: "Coffret Éros" };
  const TOURS_DEMO = 5;

  /* ---------- état ---------- */
  const S = { pack: null, noms: ["", ""], niveau: "doux", tele: false, tour: 1, joueur: 0, coeurs: [0, 0], jokers: [2, 2], deja: new Set() };

  function ecran(id) {
    $$(".ecran").forEach(e => e.classList.toggle("on", e.id === id));
    scrollTo(0, 0);
  }
  const moi = () => S.noms[S.joueur];
  const toi = () => S.noms[1 - S.joueur];
  const remplir = t => t.replace(/\{toi\}/g, toi()).replace(/\{moi\}/g, moi());

  function pioche(niv, type) {
    const liste = CARTES[niv][type];
    let dispo = liste.filter((_, i) => !S.deja.has(niv + type + i));
    if (!dispo.length) { liste.forEach((_, i) => S.deja.delete(niv + type + i)); dispo = liste; }
    const c = hasard(dispo);
    S.deja.add(niv + type + liste.indexOf(c));
    return c;
  }

  function coeurs(n = 14) {
    const z = $("#coeurs");
    for (let i = 0; i < n; i++) {
      const c = document.createElement("i");
      c.textContent = Math.random() > .5 ? "♥" : "✦";
      c.style.left = Math.random() * 100 + "%";
      c.style.fontSize = 14 + Math.random() * 22 + "px";
      c.style.animationDelay = Math.random() * .6 + "s";
      if (c.textContent === "✦") c.style.color = "var(--or)";
      z.appendChild(c); setTimeout(() => c.remove(), 3400);
    }
  }

  /* ---------- 1. code ---------- */
  function ouvrir(pack) {
    S.pack = pack;
    localStorage.setItem("mv-jeu-pack", pack);
    $("#badge-pack").textContent = NOMS_PACK[pack];
    $$(".niv").forEach(n => n.classList.toggle("verrou", !ACCES[pack].includes(n.dataset.n)));
    $("#bascule-tele").style.display = pack === "eros" ? "flex" : "none";
    const sauv = JSON.parse(localStorage.getItem("mv-noms") || "[]");
    if (sauv[0]) $("#j1").value = sauv[0];
    if (sauv[1]) $("#j2").value = sauv[1];
    ecran("e-joueurs");
  }
  function verifier(code) {
    const k = (code || "").trim().toUpperCase();
    const p = C.codesJeu[k];
    if (p) return ouvrir(p);
    $("#code-err").textContent = k ? "Ce code ne correspond à aucun coffret." : "";
  }
  $("#code-ok").onclick = () => verifier($("#code").value);
  $("#code").addEventListener("keydown", e => e.key === "Enter" && verifier(e.target.value));

  /* ---------- 2. réglages ---------- */
  $$(".niv").forEach(n => n.onclick = () => {
    S.niveau = n.dataset.n;
    $$(".niv").forEach(x => x.classList.toggle("actif", x === n));
  });
  $("#inter-tele").onclick = e => { S.tele = !S.tele; e.currentTarget.classList.toggle("on", S.tele); };
  $("#lancer").onclick = () => {
    S.noms = [$("#j1").value.trim() || "Toi", $("#j2").value.trim() || "Moi"];
    if (S.noms[0] === S.noms[1]) S.noms[1] += " ♥";
    localStorage.setItem("mv-noms", JSON.stringify(S.noms));
    S.joueur = Math.random() < .5 ? 0 : 1;
    S.tour = 1; S.coeurs = [0, 0]; S.jokers = [2, 2];
    $("#s1 b").textContent = S.noms[0]; $("#s2 b").textContent = S.noms[1];
    afficherTour();
  };

  /* ---------- 3. tour ---------- */
  function afficherTour() {
    if (S.pack === "demo" && S.tour > TOURS_DEMO) return finDemo();
    $("#qui").textContent = "À toi, " + moi();
    $("#niv-label").textContent = LABEL[S.niveau];
    $("#num-tour").innerHTML = "Tour<br>" + S.tour + (S.pack === "demo" ? " / " + TOURS_DEMO : "");
    $("#s1 span").textContent = "♥ " + S.coeurs[0];
    $("#s2 span").textContent = "♥ " + S.coeurs[1];
    $("#s1").classList.toggle("on", S.joueur === 0);
    $("#s2").classList.toggle("on", S.joueur === 1);
    const i = NIVEAUX.indexOf(S.niveau), suiv = NIVEAUX[i + 1];
    $("#monter").style.visibility = suiv && ACCES[S.pack].includes(suiv) ? "visible" : "hidden";
    ecran("e-tour");
  }
  $("#monter").onclick = () => {
    const suiv = NIVEAUX[NIVEAUX.indexOf(S.niveau) + 1];
    if (!suiv) return;
    S.niveau = suiv; coeurs(20); afficherTour();
  };
  $("#finir").onclick = () => fin();

  function tourSuivant(gagne) {
    if (gagne) { S.coeurs[S.joueur]++; coeurs(); }
    S.joueur = 1 - S.joueur; S.tour++;
    // mode Télécommande : une carte surprise de temps en temps
    if (S.tele && S.tour > 2 && Math.random() < .3) return carteTele();
    afficherTour();
  }

  $$(".choix-type button").forEach(b => b.onclick = () => {
    const t = b.dataset.t;
    if (t === "des") return ouvrirDes();
    if (t === "roue") return ouvrirRoue();
    montrerCarte(t);
  });

  /* ---------- 4. carte ---------- */
  let chronoId = null;
  function montrerCarte(type) {
    const brut = pioche(S.niveau, type);
    const [txt, duree] = Array.isArray(brut) ? brut : [brut, 0];
    const titres = { verite: "Vérité", action: "Action", defi: "Défi" };
    poserCarte(titres[type] + " · " + LABEL[S.niveau].replace(/ ✦+/, ""), remplir(txt), duree, false);
  }
  function carteTele() {
    poserCarte("Télécommande", remplir(hasard(TELE)), 0, true, true);
  }
  function poserCarte(type, txt, duree, tele, sansJoker) {
    clearInterval(chronoId);
    const jc = $("#jcarte");
    jc.classList.remove("vue"); jc.classList.toggle("tele", tele);
    $("#carte-pour").textContent = tele ? "Carte surprise" : "Pour " + moi();
    $("#c-type").textContent = type;
    $("#c-txt").textContent = txt;
    const ch = $("#c-chrono");
    ch.hidden = !duree;
    if (duree) { ch.innerHTML = fmt(duree) + "<small>Touchez pour lancer</small>"; ch.onclick = () => chrono(duree); }
    $("#nb-joker").textContent = S.jokers[S.joueur];
    $("#joker").style.visibility = sansJoker || !S.jokers[S.joueur] ? "hidden" : "visible";
    $("#act-carte").classList.remove("on");
    $("#fait").onclick = () => { clearInterval(chronoId); tele ? afficherTour() : tourSuivant(true); };
    ecran("e-carte");
    setTimeout(() => { jc.classList.add("vue"); $("#act-carte").classList.add("on"); }, 450);
  }
  $("#joker").onclick = () => { clearInterval(chronoId); S.jokers[S.joueur]--; tourSuivant(false); };
  const fmt = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  function chrono(d) {
    clearInterval(chronoId);
    const ch = $("#c-chrono"); let r = d;
    ch.onclick = null;
    ch.innerHTML = fmt(r) + "<small>En cours…</small>";
    chronoId = setInterval(() => {
      r--;
      ch.innerHTML = fmt(Math.max(r, 0)) + "<small>" + (r > 0 ? "En cours…" : "Temps écoulé !") + "</small>";
      if (r <= 0) { clearInterval(chronoId); navigator.vibrate && navigator.vibrate([200, 100, 200]); coeurs(8); }
    }, 1000);
  }

  /* ---------- 5. dés ---------- */
  function ouvrirDes() {
    $("#des-qui").textContent = moi();
    ["#d1", "#d2", "#d3"].forEach(d => ($(d).textContent = "?"));
    $("#phrase-des").textContent = "Lancez les dés…";
    $("#lancer-des").hidden = false; $("#des-fait").hidden = true;
    ecran("e-des");
  }
  $("#lancer-des").onclick = () => {
    const D = DES[S.niveau];
    const vals = [hasard(D.geste), hasard(D.zone), hasard(DUREES)];
    ["#d1", "#d2", "#d3"].forEach((d, i) => {
      const el = $(d); el.classList.remove("roule"); void el.offsetWidth; el.classList.add("roule");
      let n = 0;
      const t = setInterval(() => {
        el.textContent = hasard([D.geste, D.zone, DUREES][i]);
        if (++n > 7 + i * 3) { clearInterval(t); el.textContent = vals[i]; }
      }, 70);
    });
    setTimeout(() => {
      $("#phrase-des").textContent = `${vals[0]} ${vals[1]}${vals[1].startsWith("l'endroit") ? "" : " de " + toi()}, ${vals[2] === DUREES[5] ? "jusqu'à ce que " + toi() + " dise stop" : "pendant " + vals[2]}.`;
      $("#lancer-des").hidden = true; $("#des-fait").hidden = false;
    }, 1300);
  };
  $("#des-fait").onclick = () => tourSuivant(true);

  /* ---------- 6. roue ---------- */
  const cv = $("#roue"), cx = cv.getContext("2d");
  let angle = 0;
  function dessinerRoue() {
    const seg = ROUE[S.niveau], n = seg.length, R = 330, a = 2 * Math.PI / n;
    cx.clearRect(0, 0, 660, 660);
    seg.forEach((txt, i) => {
      cx.beginPath(); cx.moveTo(R, R);
      cx.arc(R, R, R, i * a - Math.PI / 2, (i + 1) * a - Math.PI / 2);
      cx.fillStyle = i % 2 ? "#3b0a16" : "#6e1426"; cx.fill();
      cx.strokeStyle = "rgba(201,164,92,.6)"; cx.lineWidth = 2; cx.stroke();
      cx.save(); cx.translate(R, R); cx.rotate(i * a + a / 2 - Math.PI / 2);
      cx.textAlign = "right"; cx.fillStyle = "#f5ece4"; cx.font = "italic 26px 'Cormorant Garamond', Georgia, serif";
      const mots = txt.split(" "), l1 = [], l2 = [];
      if (txt.length <= 14) l1.push(...mots);
      else mots.forEach(m => ((l1.join(" ").length < txt.length / 2 - 1) && !l2.length ? l1 : l2).push(m));
      cx.fillText(l1.join(" "), R - 26, l2.length ? -4 : 8);
      if (l2.length) cx.fillText(l2.join(" "), R - 26, 24);
      cx.restore();
    });
    cx.beginPath(); cx.arc(R, R, 46, 0, 7); cx.fillStyle = "#c9a45c"; cx.fill();
    cx.fillStyle = "#2a0d13"; cx.font = "italic 34px 'Cormorant Garamond', Georgia, serif"; cx.textAlign = "center"; cx.fillText("MV", R, R + 11);
  }
  function ouvrirRoue() {
    $("#roue-qui").textContent = moi();
    $("#roue-res").textContent = "";
    $("#tourner").hidden = false; $("#roue-fait").hidden = true;
    dessinerRoue(); ecran("e-roue");
  }
  $("#tourner").onclick = () => {
    const seg = ROUE[S.niveau], n = seg.length, k = Math.floor(Math.random() * n);
    const centre = (k + .5) * 360 / n;
    angle += 360 * 5 + ((360 - centre) - (angle % 360) + 360) % 360;
    cv.style.transform = `rotate(${angle}deg)`;
    $("#tourner").hidden = true;
    setTimeout(() => {
      let res = seg[k];
      if (res === "Joker offert") { S.jokers[S.joueur]++; res += " : tu le gardes pour plus tard"; }
      else if (res === "L'autre choisit") res = toi() + " choisit ton gage";
      $("#roue-res").textContent = res; coeurs(10);
      $("#roue-fait").hidden = false;
    }, 4300);
  };
  $("#roue-fait").onclick = () => tourSuivant(true);

  /* ---------- 7. fin ---------- */
  function fin() {
    const [a, b] = S.coeurs;
    const g = a === b ? null : (a > b ? 0 : 1);
    $("#fin-eyebrow").textContent = `Fin de partie · ${a} ♥ contre ${b} ♥`;
    $("#fin-titre").innerHTML = g === null ? 'Égalité <span class="script">parfaite.</span>' : `${S.noms[g]} <span class="script">l'emporte.</span>`;
    $("#fin-txt").textContent = g === null
      ? "Chacun choisit un gage pour l'autre. La nuit vous appartient."
      : `${S.noms[g]} choisit le dernier gage de la soirée, et ${S.noms[1 - g]} n'a pas le droit de jouer son joker.`;
    $("#fin-actions").innerHTML = '<button class="btn btn-or" id="rejouer">Rejouer</button>';
    $("#rejouer").onclick = () => ecran("e-joueurs");
    coeurs(30); ecran("e-fin");
  }
  function finDemo() {
    $("#fin-eyebrow").textContent = "Fin de la démo";
    $("#fin-titre").innerHTML = 'La suite est <span class="script">dans le coffret.</span>';
    $("#fin-txt").textContent = "Les niveaux Sensuel et Brûlant, les liens de satin, la roue complète et le mode Télécommande vous attendent dans les coffrets Maison Velours.";
    $("#fin-actions").innerHTML = '<a class="btn btn-or" href="index.html#coffrets">Voir les coffrets</a><button class="btn btn-ligne" id="rejouer">Rejouer la démo</button>';
    $("#rejouer").onclick = () => { S.tour = 1; S.coeurs = [0, 0]; S.jokers = [2, 2]; afficherTour(); };
    coeurs(30); ecran("e-fin");
  }

  /* ---------- démarrage ---------- */
  const q = new URLSearchParams(location.search);
  if (q.get("demo")) ouvrir("demo");
  else if (q.get("code")) { $("#code").value = q.get("code"); verifier(q.get("code")); if (!S.pack) ecran("e-code"); }
  else if (localStorage.getItem("mv-jeu-pack") && localStorage.getItem("mv-jeu-pack") !== "demo") ouvrir(localStorage.getItem("mv-jeu-pack"));
  else ecran("e-code");
})();
