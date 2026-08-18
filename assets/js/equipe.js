/* ============================================================
   Rendu de la page Équipe & Fiches de poste
   ============================================================ */

function esc(str){
  return String(str).replace(/[&<>"']/g, s => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]));
}

function ficheBySlug(slug){ return FICHES.find(f => f.slug === slug); }

/* ---------- membres ---------- */
const memberGrid = document.getElementById("memberGrid");
memberGrid.innerHTML = MEMBERS.map(m => {
  const fiche = m.fiche ? ficheBySlug(m.fiche) : null;
  return `
    <article class="member-card">
      <div class="num">${String(m.n).padStart(2,"0")}</div>
      <h3>${esc(m.name)}</h3>
      <span class="role">${esc(m.role)}</span>
      <p class="summary">${esc(m.summary)}</p>
      <p class="note">${esc(m.note)}</p>
      ${fiche ? `<button class="fiche-link" data-open="${fiche.slug}">Voir la fiche de poste →</button>` : `<span class="no-fiche">Fonction de gouvernance — sans fiche de poste</span>`}
    </article>`;
}).join("");

/* ---------- fiches ---------- */
const ficheGrid = document.getElementById("ficheGrid");
ficheGrid.innerHTML = FICHES.map(f => `
  <article class="fiche-card" data-open="${f.slug}" tabindex="0" role="button" aria-label="Ouvrir la fiche ${esc(f.title)}">
    <div class="tags">
      <span class="tag phase">${esc(f.phase)}</span>
      <span class="tag">${esc(f.code)}</span>
      <span class="tag">${esc(f.status)}</span>
    </div>
    <h3>${esc(f.title)}</h3>
    <p class="tagline">${esc(f.tagline)}</p>
    <div class="holder">${esc(f.holder)}</div>
    <span class="open">Ouvrir la fiche →</span>
  </article>
`).join("");

/* ---------- panneau détail ---------- */
const detailEl = document.getElementById("ficheDetail");
const panelEl = document.getElementById("fichePanel");

function renderConditions(cond){
  return Object.entries(cond).map(([k,v]) => `
    <div>
      <div class="k">${esc(k)}</div>
      <div class="v">${esc(v)}</div>
    </div>`).join("");
}

function openFiche(slug){
  const f = ficheBySlug(slug);
  if(!f) return;
  panelEl.innerHTML = `
    <button class="close-btn" id="closeFiche" aria-label="Fermer">✕</button>
    <div class="tags">
      <span class="tag phase">${esc(f.phase)}</span>
      <span class="tag">${esc(f.code)}</span>
      <span class="tag">${esc(f.status)}</span>
    </div>
    <h2>${esc(f.title)}</h2>
    <p class="tagline">${esc(f.tagline)}</p>
    <div class="holder">${esc(f.holder)}</div>

    <h4>Mission principale</h4>
    <p class="mission">${esc(f.mission)}</p>

    <h4>Responsabilités &amp; attributions</h4>
    <ul>${f.responsibilities.map(r => `<li>${esc(r)}</li>`).join("")}</ul>

    <h4>Profil recherché</h4>
    <ul>${f.profile.map(r => `<li>${esc(r)}</li>`).join("")}</ul>

    <h4>Compétences &amp; expertises</h4>
    <ul class="skills">${f.skills.map(s => `<li>${esc(s)}</li>`).join("")}</ul>

    <h4>Conditions d'emploi</h4>
    <div class="conditions-grid">${renderConditions(f.conditions)}</div>

    <h4>Reporting &amp; positionnement</h4>
    <p class="reporting">${esc(f.reporting)}</p>
  `;
  detailEl.classList.add("open");
  document.body.style.overflow = "hidden";
  document.getElementById("closeFiche").addEventListener("click", closeFiche);
  history.replaceState(null, "", `#${slug}`);
}

function closeFiche(){
  detailEl.classList.remove("open");
  document.body.style.overflow = "";
  history.replaceState(null, "", location.pathname);
}

document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-open]");
  if(trigger){ openFiche(trigger.getAttribute("data-open")); }
  if(e.target === detailEl){ closeFiche(); }
});

document.addEventListener("keydown", (e) => {
  if(e.key === "Escape") closeFiche();
  const card = e.target.closest(".fiche-card");
  if(card && (e.key === "Enter" || e.key === " ")){
    e.preventDefault();
    openFiche(card.getAttribute("data-open"));
  }
});

/* ouverture directe via #slug */
window.addEventListener("DOMContentLoaded", () => {
  const slug = (location.hash || "").replace("#","");
  if(slug && ficheBySlug(slug)) openFiche(slug);
});
