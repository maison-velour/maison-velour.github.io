(() => {
  const D = window.COFFRETS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const VARIANTES = { decouverte: "v3", coquin: "", eros: "v2" };

  /* ---------- collection ---------- */
  const rangees = $("#rangees");
  rangees.innerHTML = Object.entries(D).map(([id, c]) => `
    <article class="rangee">
      <a href="coffret.html?c=${id}" class="media ${VARIANTES[id]} revele" data-src="photos/${id}-1.jpg" data-alt="Coffret ${c.nom}" data-titre="${c.nom}"></a>
      <div class="revele">
        <span class="num">N° ${c.num}</span>
        <h3>${c.nom}</h3>
        <p class="accroche">${c.accroche}</p>
        <p class="resume">${c.resume}</p>
        <div class="bas">
          <span class="prix">${c.prix} €</span>
          <a href="coffret.html?c=${id}" class="btn btn-ligne">Découvrir le coffret</a>
        </div>
      </div>
    </article>`).join("");
  MV.activer(rangees);

  /* ---------- une nuit Velours ---------- */
  const nuit = $("#nuit"), heure = $("#nuit-heure"), nb = $("#nuit-barre"), etapes = $$(".etape-nuit");
  const ion = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    etapes.forEach(x => x.classList.toggle("active", x === e.target));
    const l = +e.target.dataset.l;
    if (heure.textContent !== e.target.dataset.h) {
      heure.classList.add("change");
      setTimeout(() => { heure.textContent = e.target.dataset.h; heure.classList.remove("change"); }, 250);
    }
    nb.style.width = ((l + 1) / etapes.length) * 100 + "%";
    nuit.style.setProperty("--nuit", l / (etapes.length - 1));
  }), { rootMargin: "-45% 0px -45% 0px" });
  etapes.forEach(e => ion.observe(e));

  /* ---------- quiz ---------- */
  const Q = [
    { q: "Votre couple, en ce moment ?", r: [
      ["Les débuts : on se découvre encore", { decouverte: 3 }],
      ["Complices depuis longtemps, avec l'envie de pimenter", { coquin: 3 }],
      ["Fusionnels, et sans tabou", { eros: 2, coquin: 1 }],
      ["Souvent loin l'un de l'autre", { eros: 3 }]] },
    { q: "Votre soirée idéale le 14 février ?", r: [
      ["Rire et parler jusqu'à pas d'heure", { decouverte: 3 }],
      ["Un long massage à la lumière des bougies", { coquin: 3 }],
      ["Laisser l'autre prendre les commandes", { coquin: 1, eros: 2 }],
      ["Une surprise qui commence dès le dîner", { eros: 3 }]] },
    { q: "Côté audace, vous êtes…", r: [
      ["Sages, mais curieux", { decouverte: 3 }],
      ["Joueurs", { coquin: 2, decouverte: 1 }],
      ["Prêts à presque tout", { coquin: 2, eros: 1 }],
      ["Sans limites, ou presque", { eros: 3 }]] },
    { q: "Ce qui fait craquer l'autre ?", r: [
      ["Les mots", { decouverte: 2 }],
      ["Les mains", { coquin: 2 }],
      ["Un regard qui en dit long", { coquin: 1, eros: 1 }],
      ["Ne pas savoir ce qui l'attend", { eros: 2 }]] },
    { q: "Pour ce cadeau, vous pensiez mettre…", r: [
      ["Moins de 40 €", { decouverte: 4 }],
      ["Entre 40 et 80 €", { coquin: 4 }],
      ["Plus de 80 €", { eros: 4 }],
      ["Peu importe, c'est pour nous", { eros: 2, coquin: 1 }]] }
  ];
  const RES = {
    decouverte: "Vous aimez prendre votre temps. Découverte transforme la soirée en jeu, une carte après l'autre, jusqu'à oser ce que vous n'auriez jamais dit à voix haute.",
    coquin: "Vous savez ce qui vous plaît, et vous voulez le faire durer. Huile, bougie et liens de satin : Coquin, c'est une nuit entière pour se redécouvrir.",
    eros: "Vous aimez la surprise et le jeu du pouvoir. Avec Éros, l'un tient la télécommande, et l'autre ne sait jamais quand le frisson arrive."
  };
  const box = $("#quiz-contenu"), barre = $("#quiz-barre");
  let etape = 0, score = {};
  function quiz() {
    barre.style.width = (etape / Q.length) * 100 + "%";
    if (etape === Q.length) {
      const g = Object.entries(score).sort((a, b) => b[1] - a[1])[0][0];
      box.innerHTML = `<div class="etape resultat"><span class="eyebrow">Notre conseil</span>
        <h3>${D[g].nom}</h3><p>${RES[g]}</p>
        <div class="actions"><a class="btn btn-or" href="coffret.html?c=${g}">Voir le coffret · ${D[g].prix} €</a>
        <button class="lien" id="refaire">Recommencer</button></div></div>`;
      $("#refaire").onclick = () => { etape = 0; score = {}; quiz(); };
      return;
    }
    const it = Q[etape];
    box.innerHTML = `<div class="etape"><h3>${it.q}</h3><div class="reps">${it.r.map((r, i) =>
      `<button class="rep" data-i="${i}"><b>${["i.", "ii.", "iii.", "iv."][i]}</b>${r[0]}</button>`).join("")}</div></div>`;
    $$(".rep", box).forEach(b => b.onclick = () => {
      const pts = it.r[b.dataset.i][1];
      for (const k in pts) score[k] = (score[k] || 0) + pts[k];
      etape++; quiz();
    });
  }
  quiz();
})();
