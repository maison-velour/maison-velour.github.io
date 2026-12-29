(() => {
  const C = window.VELOURS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const PRIX = { decouverte: 34, coquin: 69, eros: 129 };
  const NOMS = { decouverte: "Découverte", coquin: "Coquin", eros: "Éros" };

  /* ---------- porte d'âge ---------- */
  const age = $("#age");
  if (localStorage.getItem("mv-majeur") === "1") age.classList.add("cache");
  else document.body.style.overflow = "hidden";
  $("#age-oui").addEventListener("click", () => {
    localStorage.setItem("mv-majeur", "1");
    age.classList.add("cache");
    document.body.style.overflow = "";
  });

  /* ---------- réglages ---------- */
  $$("[data-edition]").forEach(e => (e.textContent = C.editionLimitee));
  $$("[data-email]").forEach(e => (e.href = "mailto:" + C.email));
  $$("[data-insta]").forEach(e => (e.href = C.instagram));

  /* ---------- toast ---------- */
  let tId;
  function toast(t, ms = 3800) {
    const el = $("#toast");
    el.textContent = t;
    el.classList.add("on");
    clearTimeout(tId);
    tId = setTimeout(() => el.classList.remove("on"), ms);
  }

  /* ---------- compte à rebours ---------- */
  const fin = new Date(C.finCommandes).getTime();
  const pad = n => String(n).padStart(2, "0");
  let clos = false;
  function tic() {
    const d = Math.max(0, fin - Date.now());
    const j = Math.floor(d / 864e5), h = Math.floor(d / 36e5) % 24,
          m = Math.floor(d / 6e4) % 60, s = Math.floor(d / 1e3) % 60;
    $("[data-j]").textContent = pad(j);
    $("[data-h]").textContent = pad(h);
    $("[data-m]").textContent = pad(m);
    $("[data-s]").textContent = pad(s);
    $$("[data-jours-fin]").forEach(e => (e.textContent = j));
    if (d === 0 && !clos) {
      clos = true;
      $("#compte").innerHTML = '<div class="lbl" style="max-width:none">Les précommandes sont closes. Merci, et à l\'année prochaine.</div>';
      $$("[data-commander], #perso-commander").forEach(b => { b.disabled = true; b.textContent = "Épuisé"; });
    }
  }
  tic(); setInterval(tic, 1000);

  /* ---------- commande Stripe ---------- */
  function commander(pack, message) {
    if (clos) return;
    const lien = C.packs[pack] && C.packs[pack].stripe;
    if (message) {
      try { navigator.clipboard.writeText(message); } catch (e) {}
      localStorage.setItem("mv-message", message);
    }
    localStorage.setItem("mv-pack", pack);
    if (!lien) {
      toast("Le paiement du coffret " + NOMS[pack] + " ouvre très bientôt.");
      return;
    }
    if (message) toast("Votre message est copié : collez-le dans le champ « Message pour la carte ».", 2600);
    setTimeout(() => (window.location.href = lien), message ? 1400 : 0);
  }
  $$("[data-commander]").forEach(b => b.addEventListener("click", () => {
    const p = b.dataset.commander;
    choisirPack(p);
    $("#carte").scrollIntoView({ behavior: "smooth" });
    toast("Coffret " + NOMS[p] + " choisi. Écrivez votre mot, puis commandez.");
  }));

  /* ---------- coffret 3D ---------- */
  const scene = $("#scene");
  scene.addEventListener("click", () => scene.classList.toggle("ouvert"));
  setTimeout(() => { if (!scene.dataset.touche) scene.classList.add("ouvert"); }, 4200);
  scene.addEventListener("click", () => (scene.dataset.touche = 1), { once: true });

  /* ---------- poussière d'or ---------- */
  const cv = $("#poussiere"), cx = cv.getContext("2d");
  let W, H, parts = [];
  const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function taille() {
    W = cv.width = cv.offsetWidth * devicePixelRatio;
    H = cv.height = cv.offsetHeight * devicePixelRatio;
  }
  taille(); addEventListener("resize", taille);
  for (let i = 0; i < 70; i++) parts.push({
    x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + .3,
    v: Math.random() * .00035 + .0001, o: Math.random() * .6 + .2, p: Math.random() * 6.28
  });
  (function anim(t) {
    cx.clearRect(0, 0, W, H);
    for (const p of parts) {
      p.y -= p.v; if (p.y < -.02) { p.y = 1.02; p.x = Math.random(); }
      const x = (p.x + Math.sin(t / 3000 + p.p) * .01) * W;
      const a = p.o * (.6 + .4 * Math.sin(t / 700 + p.p));
      cx.beginPath(); cx.arc(x, p.y * H, p.r * devicePixelRatio, 0, 6.28);
      cx.fillStyle = `rgba(234,211,160,${a})`; cx.fill();
    }
    if (!reduit) requestAnimationFrame(anim);
  })(0);

  /* ---------- halo + nav ---------- */
  const halo = $("#halo");
  addEventListener("pointermove", e => { halo.style.left = e.clientX + "px"; halo.style.top = e.clientY + "px"; });
  const nav = $("#nav"), cta = $("#cta-mobile");
  addEventListener("scroll", () => {
    nav.classList.toggle("solide", scrollY > 40);
    const bas = document.body.scrollHeight - innerHeight - scrollY < 300;
    cta.classList.toggle("on", scrollY > innerHeight * .8 && !bas);
  }, { passive: true });

  /* ---------- apparitions ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("vu"); io.unobserve(e.target); }
  }), { threshold: .15 });
  $$(".revele").forEach((el, i) => { el.style.transitionDelay = (i % 3) * .12 + "s"; io.observe(el); });

  /* ---------- cartes : inclinaison + lueur ---------- */
  $$(".pack").forEach(c => {
    c.addEventListener("pointermove", e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--mx", x * 100 + "%"); c.style.setProperty("--my", y * 100 + "%");
      c.style.transform = `perspective(900px) rotateY(${(x - .5) * 7}deg) rotateX(${(.5 - y) * 7}deg)`;
    });
    c.addEventListener("pointerleave", () => (c.style.transform = ""));
  });

  /* ---------- quiz ---------- */
  const Q = [
    { q: "Votre couple, en ce moment, c'est plutôt…", r: [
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
      ["Les mots doux", { decouverte: 2 }],
      ["Les caresses", { coquin: 2 }],
      ["Un regard qui en dit long", { coquin: 1, eros: 1 }],
      ["Ne pas savoir ce qui l'attend", { eros: 2 }]] },
    { q: "Pour ce cadeau, vous pensiez mettre…", r: [
      ["Moins de 40 €", { decouverte: 4 }],
      ["Entre 40 et 80 €", { coquin: 4 }],
      ["Plus de 80 €", { eros: 4 }],
      ["Peu importe, c'est pour nous", { eros: 2, coquin: 1 }]] }
  ];
  const RES = {
    decouverte: "Vous aimez prendre votre temps. Le coffret Découverte transforme la soirée en jeu, une carte après l'autre, jusqu'à oser ce que vous n'auriez jamais dit à voix haute.",
    coquin: "Vous savez déjà ce qui vous plaît, et vous voulez le faire durer. Huile, bougie et liens de satin : le coffret Coquin, c'est une nuit entière à se redécouvrir.",
    eros: "Vous aimez la surprise et le jeu du pouvoir. Avec le coffret Éros, l'un tient la télécommande et l'autre ne sait jamais quand le frisson va arriver."
  };
  const box = $("#quiz-contenu"), barre = $("#quiz-barre");
  let etape = 0, score = {};
  function quiz() {
    barre.style.width = (etape / Q.length) * 100 + "%";
    if (etape === Q.length) {
      const g = Object.entries(score).sort((a, b) => b[1] - a[1])[0][0];
      box.innerHTML = `<div class="etape resultat"><span class="eyebrow">Votre coffret</span>
        <div class="script">${NOMS[g]}</div><p>${RES[g]}</p>
        <div class="actions"><button class="btn btn-or" data-q-choisir="${g}">Je le veux, ${PRIX[g]} €</button>
        <button class="btn btn-ligne" data-q-refaire>Refaire le quiz</button></div></div>`;
      $("[data-q-choisir]").onclick = () => { choisirPack(g); $("#carte").scrollIntoView({ behavior: "smooth" }); };
      $("[data-q-refaire]").onclick = () => { etape = 0; score = {}; quiz(); };
      return;
    }
    const it = Q[etape];
    box.innerHTML = `<div class="etape"><span class="eyebrow" style="display:block;text-align:center">Question ${etape + 1} sur ${Q.length}</span>
      <h3>${it.q}</h3><div class="reps">${it.r.map((r, i) =>
        `<button class="rep" data-i="${i}"><b>${"abcd"[i]}.</b>${r[0]}</button>`).join("")}</div></div>`;
    $$(".rep", box).forEach(b => b.onclick = () => {
      const pts = it.r[b.dataset.i][1];
      for (const k in pts) score[k] = (score[k] || 0) + pts[k];
      etape++; quiz();
    });
  }
  quiz();

  /* ---------- carte personnalisée ---------- */
  let pack = "coquin", style = "manuscrit";
  const carte = $("#carte-apercu"), fPour = $("#f-pour"), fMsg = $("#f-msg"), fDe = $("#f-de");
  function choisirPack(p) {
    pack = p;
    $$("#choix-pack button").forEach(b => b.classList.toggle("actif", b.dataset.p === p));
    $("#perso-prix").innerHTML = PRIX[p] + ' €<small> TTC</small>';
    $("#perso-commander").textContent = "Commander " + NOMS[p];
  }
  $$("#choix-pack button").forEach(b => b.onclick = () => choisirPack(b.dataset.p));
  function majCarte() {
    $("#c-pour").textContent = fPour.value.trim() || "vous";
    $("#c-msg").textContent = fMsg.value.trim() || "Ce soir, c'est moi qui décide…";
    $("#c-de").textContent = "— " + (fDe.value.trim() || "Un mystère");
    $("#c-msg").className = "msg " + style;
    $("#f-compte").textContent = fMsg.value.length;
  }
  fPour.addEventListener("input", () => { carte.classList.remove("retournee"); majCarte(); });
  [fMsg, fDe].forEach(f => f.addEventListener("input", () => { carte.classList.add("retournee"); majCarte(); }));
  carte.addEventListener("click", () => carte.classList.toggle("retournee"));
  $$("#idees button").forEach(b => b.onclick = () => { fMsg.value = b.textContent; carte.classList.add("retournee"); majCarte(); });
  $$("#styles button").forEach(b => b.onclick = () => {
    style = b.dataset.s;
    $$("#styles button").forEach(x => x.classList.toggle("actif", x === b));
    carte.classList.add("retournee"); majCarte();
  });
  $("#perso-commander").onclick = () => {
    const pour = fPour.value.trim(), msg = fMsg.value.trim(), de = fDe.value.trim();
    const texte = msg ? `Pour ${pour || "toi"} : ${msg}${de ? " — " + de : ""}${style === "serif" ? " [écriture classique]" : ""}` : "";
    commander(pack, texte);
  };
  choisirPack(pack); majCarte();
})();
