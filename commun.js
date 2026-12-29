/* Éléments communs à toutes les pages de la boutique */
(() => {
  const C = window.VELOURS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- porte d'âge ---------- */
  if (localStorage.getItem("mv-majeur") !== "1") {
    const g = document.createElement("div");
    g.className = "age"; g.setAttribute("role", "dialog"); g.setAttribute("aria-modal", "true");
    g.innerHTML = `<div class="age-boite">
      <span class="marque-age">MAISON VELOURS</span>
      <h2>Réservé aux adultes</h2>
      <p>Ce site présente des articles de bien-être intime destinés aux personnes majeures. Avez-vous 18 ans ou plus ?</p>
      <div class="choix"><button class="btn btn-or" id="age-oui">Oui, entrer</button><a class="btn btn-ligne" href="https://www.google.fr">Non, quitter</a></div>
      <small>En entrant, vous acceptez nos <a href="cgv.html">conditions de vente</a>.</small></div>`;
    document.body.prepend(g);
    document.body.style.overflow = "hidden";
    $("#age-oui").onclick = () => {
      localStorage.setItem("mv-majeur", "1");
      g.classList.add("cache"); document.body.style.overflow = "";
      setTimeout(() => g.remove(), 900);
    };
  }

  /* ---------- réglages ---------- */
  $$("[data-edition]").forEach(e => (e.textContent = C.editionLimitee));
  $$("[data-email]").forEach(e => (e.href = "mailto:" + C.email));
  $$("[data-insta]").forEach(e => (e.href = C.instagram));

  const fin = new Date(C.finCommandes).getTime();
  const clos = Date.now() >= fin;
  const jours = Math.max(0, Math.ceil((fin - Date.now()) / 864e5));
  const annonce = $("#annonce");
  if (annonce) annonce.textContent = clos
    ? "Les précommandes de la Saint-Valentin sont closes. Merci."
    : `Précommandes jusqu'au 7 février · J-${jours}`;

  /* ---------- photos, vidéos, apparitions ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("vu"); io.unobserve(e.target); }
  }), { threshold: .12 });
  function activer(r = document) {
    $$(".media[data-src]", r).forEach(m => {
      if (m.dataset.pret) return; m.dataset.pret = 1;
      const src = m.dataset.src, video = /\.(mp4|webm)$/.test(src);
      const el = document.createElement(video ? "video" : "img");
      if (video) { Object.assign(el, { muted: true, loop: true, autoplay: true, playsInline: true }); el.oncanplay = () => m.classList.add("charge"); }
      else { el.alt = m.dataset.alt || ""; el.loading = "lazy"; el.onload = () => m.classList.add("charge"); }
      el.onerror = () => el.remove();
      el.src = src; m.appendChild(el);
    });
    $$(".revele", r).forEach(el => io.observe(el));
  }
  activer();

  /* ---------- bouton mobile ---------- */
  const cta = $("#cta-mobile");
  if (cta) addEventListener("scroll", () => {
    const bas = document.body.scrollHeight - innerHeight - scrollY < 400;
    cta.classList.toggle("on", scrollY > innerHeight * .7 && !bas);
  }, { passive: true });

  /* ---------- toast ---------- */
  let tId;
  function toast(t, ms = 3800) {
    const el = $("#toast"); if (!el) return;
    el.textContent = t; el.classList.add("on");
    clearTimeout(tId); tId = setTimeout(() => el.classList.remove("on"), ms);
  }

  /* ---------- commande Stripe ---------- */
  function commander(id, message) {
    if (clos) return;
    const lien = C.packs[id] && C.packs[id].stripe;
    if (message) { try { navigator.clipboard.writeText(message); } catch (e) {} localStorage.setItem("mv-message", message); }
    if (!lien) { toast("Le paiement en ligne ouvre très bientôt."); return; }
    if (message) toast("Votre mot est copié : collez-le dans le champ « Message pour la carte ».", 2600);
    setTimeout(() => (location.href = lien), message ? 1500 : 0);
  }

  window.MV = { toast, commander, clos, activer };
})();
