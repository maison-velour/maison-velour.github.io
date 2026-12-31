(() => {
  const D = window.COFFRETS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const VARIANTES = { decouverte: "v3", coquin: "", eros: "v2" };

  let id = new URLSearchParams(location.search).get("c");
  if (!D[id]) id = "coquin";
  const c = D[id];

  document.title = `Coffret ${c.nom} — Maison Velours`;
  $("#f-ariane").textContent = c.nom;
  $("#f-num").textContent = "N° " + c.num;
  $("#f-nom").textContent = c.nom;
  $("#f-accroche").textContent = c.accroche;
  $("#f-prix").textContent = c.prix + " €";
  $("#f-texte").textContent = c.texte;
  $("#f-contenu").innerHTML = c.contenu.map(o => `<li><b>${o.nom}</b><span>${o.detail}</span></li>`).join("");
  $("#f-nuit-titre").textContent = "Une nuit avec " + c.nom;
  $("#f-nuit").innerHTML = c.nuit.map(([h, t]) => `<li><span>${h}</span><p>${t}</p></li>`).join("");
  $("#payer").textContent = `Précommander · ${c.prix} €`;

  const v = VARIANTES[id], VAR = [v, "v3", "v2"];
  const vue = n => `<div class="media principale ${VAR[n - 1]}" data-src="photos/${id}-${n}.jpg" data-alt="Coffret ${c.nom}, vue ${n}" data-titre="${c.nom}"></div>`;
  $("#galerie").innerHTML = vue(1) + `<div class="vignettes">${[1, 2, 3].map(n =>
    `<button class="${n === 1 ? "actif" : ""}" data-n="${n}" aria-label="Vue ${n}"><div class="media ${VAR[n - 1]}" data-src="photos/${id}-${n}.jpg"></div></button>`).join("")}</div><p class="note-visuel">Visuels d'illustration, non contractuels. Le contenu exact est détaillé ci-contre.</p>`;
  $$(".vignettes button").forEach(b => b.onclick = () => {
    $(".galerie .principale").outerHTML = vue(+b.dataset.n);
    $$(".vignettes button").forEach(x => x.classList.toggle("actif", x === b));
    MV.activer($("#galerie"));
  });

  $("#autres").innerHTML = Object.entries(D).filter(([k]) => k !== id).map(([k, o]) => `
    <a href="coffret.html?c=${k}">
      <div class="media ${VARIANTES[k]}" data-src="photos/${k}-1.jpg" data-alt="Coffret ${o.nom}" data-titre="${o.nom}"></div>
      <span class="num">N° ${o.num}</span><h3>${o.nom}</h3><p>${o.accroche} · ${o.prix} €</p>
    </a>`).join("");
  MV.activer();

  /* ---------- carte personnalisée ---------- */
  let style = "manuscrit";
  const carte = $("#carte"), fPour = $("#m-pour"), fMsg = $("#m-msg"), fDe = $("#m-de");
  function maj() {
    $("#c-pour").textContent = fPour.value.trim() || "vous";
    $("#c-msg").textContent = fMsg.value.trim() || "Ce soir, c'est moi qui décide.";
    $("#c-msg").className = "msg " + style;
    $("#c-de").textContent = fDe.value.trim() || "Un mystère";
    $("#m-compte").textContent = fMsg.value.length;
  }
  fPour.addEventListener("input", () => { carte.classList.remove("retournee"); maj(); });
  [fMsg, fDe].forEach(f => f.addEventListener("input", () => { carte.classList.add("retournee"); maj(); }));
  carte.onclick = () => carte.classList.toggle("retournee");
  $$("#idees button").forEach(b => b.onclick = () => { fMsg.value = b.textContent; carte.classList.add("retournee"); maj(); });
  $$("#styles button").forEach(b => b.onclick = () => {
    style = b.dataset.s; $$("#styles button").forEach(x => x.classList.toggle("actif", x === b));
    carte.classList.add("retournee"); maj();
  });

  const payer = $("#payer");
  if (MV.clos) { payer.disabled = true; payer.textContent = "Précommandes closes"; }
  payer.onclick = () => {
    const pour = fPour.value.trim(), msg = fMsg.value.trim(), de = fDe.value.trim();
    const texte = msg ? `Pour ${pour || "toi"} : ${msg}${de ? " — " + de : ""}${style === "serif" ? " [écriture classique]" : ""}` : "";
    MV.commander(id, texte);
  };
  maj();
})();
