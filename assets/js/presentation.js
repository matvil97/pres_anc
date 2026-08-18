/* ============================================================
   Moteur du diaporama ANC — rendu + navigation
   ============================================================ */

const SEAL_SVG = `<svg class="seal" width="64" height="64" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle class="ring" cx="50" cy="50" r="46" stroke-width="1"/>
  <line class="col" x1="36" y1="26" x2="36" y2="74" stroke-width="2.5"/>
  <line class="col" x1="64" y1="26" x2="64" y2="74" stroke-width="2.5"/>
  <circle class="cap" cx="36" cy="24" r="4"/>
  <circle class="cap" cx="64" cy="24" r="4"/>
  <circle class="cap" cx="50" cy="50" r="2.5"/>
</svg>`;

function esc(str){
  return String(str).replace(/[&<>"']/g, s => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]));
}

function renderList(items){
  return `<ul class="slide-list">${items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>`;
}

function renderTrio(items){
  return `<div class="trio">${items.map(i => `
    <div class="item">
      <div class="word">${esc(i.word)}</div>
      <div class="text">${esc(i.text)}</div>
    </div>`).join("")}</div>`;
}

function renderManifesto(items){
  return `<ul class="manifesto-list">${items.map((t,i) => `<li><span>${String(i+1).padStart(2,"0")}</span>${esc(t)}</li>`).join("")}</ul>`;
}

function renderPillarsGrid(){
  return `<div class="card-grid g4">${PILLARS.map(p => `
    <div class="mini-card">
      <div class="num">Pilier ${p.n}</div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.text)}</p>
    </div>`).join("")}</div>`;
}

function renderLevelsRow(){
  return `<div class="levels-row">${CERT_LEVELS.map(l => `
    <div class="level-card">
      <div class="name">${esc(l.name)}</div>
      <div class="subtitle">${esc(l.subtitle)}</div>
      <p>${esc(l.text)}</p>
    </div>`).join("")}</div>`;
}

function renderValuesGrid(){
  return `<div class="card-grid g3">${VALUES.map((v,i) => `
    <div class="mini-card">
      <div class="num">${String(i+1).padStart(2,"0")}</div>
      <h3>${esc(v.title)}</h3>
      <p>${esc(v.text)}</p>
    </div>`).join("")}</div>`;
}

function renderLocksGrid(){
  return `<div class="card-grid g2">${LOCKS.map(l => `
    <div class="mini-card">
      <div class="num">Verrou n° ${l.n}</div>
      <h3>${esc(l.title)}</h3>
      <p>${esc(l.text)}</p>
    </div>`).join("")}</div>`;
}

function renderRoadmapGrid(){
  return `<div class="card-grid g4">${ROADMAP.map(r => `
    <div class="mini-card">
      <div class="num">Étape ${r.n}</div>
      <h3>${esc(r.title)}</h3>
      <p>${esc(r.text)}</p>
    </div>`).join("")}</div>`;
}

function renderQuestionsGrid(){
  return `<div class="card-grid g2">${QUESTIONS.map(q => `
    <div class="mini-card">
      <div class="num">Question ${q.n}</div>
      <h3>${esc(q.title)}</h3>
      <p>${esc(q.text)}</p>
    </div>`).join("")}</div>`;
}

function renderMembersTable(){
  const rows = MEMBERS.map(m => `
    <tr>
      <td class="n">${m.n}</td>
      <td class="name">${esc(m.name)}</td>
      <td class="role">${esc(m.role)}</td>
    </tr>`).join("");
  return `<div class="table-scroll"><table class="data-table">
    <thead><tr><th>N°</th><th>Nom</th><th>Fonction</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div>`;
}

function renderPracticalTable(){
  const rows = PRACTICAL.map(p => `
    <tr>
      <td class="role" style="width:46%">${esc(p.role)}</td>
      <td class="name">${esc(p.name)}</td>
    </tr>`).join("");
  return `<div class="table-scroll"><table class="data-table">
    <tbody>${rows}</tbody>
  </table></div>`;
}

function renderAgenda(){
  const rows = AGENDA.map(a => `
    <div class="agenda-row">
      <div class="p">${esc(a.point)}</div>
      <div class="t">${esc(a.title)}</div>
      <div class="s">${esc(a.speaker)}</div>
      <div class="d">${esc(a.duration)}</div>
    </div>`).join("");
  return `<div class="agenda-list">${rows}</div>`;
}

function slideBody(s){
  switch(s.type){
    case "cover":
      return `
        <div class="seal-wrap">${SEAL_SVG}</div>
        <p class="eyebrow">${esc(s.eyebrow)}</p>
        <h1>${esc(s.title).replace(" NEXUS "," NEXUS<br>")}</h1>
        <p class="subtitle">${esc(s.subtitle)}</p>
        <p class="motto">« ${esc(s.motto)} »</p>
        <p class="meta">${esc(s.meta)}</p>`;

    case "table":
      return `
        <p class="eyebrow">${esc(s.eyebrow)}</p>
        <h2 class="slide-title">${esc(s.title)}</h2>
        ${s.kind === "members" ? renderMembersTable() : renderPracticalTable()}`;

    case "agenda":
      return `
        <p class="eyebrow">${esc(s.eyebrow)}</p>
        <h2 class="slide-title">${esc(s.title)}</h2>
        ${renderAgenda()}`;

    case "divider":
      return `
        <div class="point">${esc(s.point)}</div>
        <h2>${esc(s.title)}</h2>
        <p class="speaker">${esc(s.speaker)}</p>
        <p class="duration">${esc(s.duration)}</p>
        <p class="note">${esc(s.note)}</p>`;

    case "content": {
      let extra = "";
      if(s.list) extra = renderList(s.list);
      if(s.trio) extra = renderTrio(s.trio);
      const cta = s.cta ? `<a class="slide-cta" href="${esc(s.cta.href)}">${esc(s.cta.label)} →</a>` : "";
      return `
        <p class="eyebrow">${esc(s.eyebrow)}</p>
        <h2 class="slide-title">${esc(s.title)}</h2>
        ${s.lead ? `<p class="lead">${esc(s.lead)}</p>` : ""}
        ${extra}
        ${cta}`;
    }

    case "manifesto":
      return `
        <p class="eyebrow">${esc(s.eyebrow)}</p>
        <h2 class="slide-title">${esc(s.title)}</h2>
        ${renderManifesto(s.items)}`;

    case "pillars":
      return `
        <p class="eyebrow">${esc(s.eyebrow)}</p>
        <h2 class="slide-title">${esc(s.title)}</h2>
        <p class="lead">${esc(s.lead)}</p>
        ${renderPillarsGrid()}`;

    case "levels":
      return `
        <p class="eyebrow">${esc(s.eyebrow)}</p>
        <h2 class="slide-title">${esc(s.title)}</h2>
        <p class="lead">${esc(s.lead)}</p>
        ${renderLevelsRow()}`;

    case "values":
      return `
        <p class="eyebrow">${esc(s.eyebrow)}</p>
        <h2 class="slide-title">${esc(s.title)}</h2>
        ${renderValuesGrid()}`;

    case "locks":
      return `
        <p class="eyebrow">${esc(s.eyebrow)}</p>
        <h2 class="slide-title">${esc(s.title)}</h2>
        <p class="lead">${esc(s.lead)}</p>
        ${renderLocksGrid()}`;

    case "roadmap":
      return `
        <p class="eyebrow">${esc(s.eyebrow)}</p>
        <h2 class="slide-title">${esc(s.title)}</h2>
        ${renderRoadmapGrid()}`;

    case "questions":
      return `
        <p class="eyebrow">${esc(s.eyebrow)}</p>
        <h2 class="slide-title">${esc(s.title)}</h2>
        <p class="lead">${esc(s.lead)}</p>
        ${renderQuestionsGrid()}`;

    case "closing":
      return `
        <div class="seal-wrap">${SEAL_SVG}</div>
        <p class="eyebrow" style="justify-content:center;">${esc(s.eyebrow)}</p>
        <h2>${esc(s.title)}</h2>
        <p class="lead">${esc(s.lead)}</p>
        <p class="signature">${esc(s.signature)}</p>
        <p class="date">${esc(s.date)}</p>`;

    default:
      return `<p>${esc(s.title || "")}</p>`;
  }
}

function slideClass(s){
  const map = {
    cover: "slide-cover", divider: "slide-divider", closing: "slide-closing",
  };
  return map[s.type] || "slide-content";
}

/* ---------- build DOM ---------- */
const deckEl = document.getElementById("deck");
SLIDES.forEach((s, i) => {
  const el = document.createElement("section");
  el.className = `slide ${slideClass(s)}`;
  el.id = `slide-${i}`;
  el.innerHTML = `<div class="slide-inner">${slideBody(s)}</div>`;
  deckEl.appendChild(el);
});

const dotsEl = document.getElementById("deckDots");
SLIDES.forEach((s, i) => {
  const b = document.createElement("button");
  b.setAttribute("aria-label", `Aller à la slide ${i+1}`);
  b.addEventListener("click", () => goTo(i));
  dotsEl.appendChild(b);
});

document.getElementById("deckTotal").textContent = SLIDES.length;

/* ---------- navigation ---------- */
let current = 0;

function readHash(){
  const h = parseInt((location.hash || "").replace("#",""), 10);
  return (!isNaN(h) && h >= 1 && h <= SLIDES.length) ? h - 1 : 0;
}

function goTo(i){
  current = Math.max(0, Math.min(SLIDES.length - 1, i));
  document.querySelectorAll(".slide").forEach((el, idx) => {
    el.classList.toggle("active", idx === current);
  });
  document.querySelectorAll(".deck-dots button").forEach((el, idx) => {
    el.classList.toggle("active", idx === current);
  });
  document.getElementById("deckCurrent").textContent = current + 1;
  document.getElementById("deckProgress").style.width = `${((current+1)/SLIDES.length)*100}%`;
  document.getElementById("prevBtn").disabled = current === 0;
  document.getElementById("nextBtn").disabled = current === SLIDES.length - 1;
  history.replaceState(null, "", `#${current+1}`);
}

document.getElementById("prevBtn").addEventListener("click", () => goTo(current - 1));
document.getElementById("nextBtn").addEventListener("click", () => goTo(current + 1));

window.addEventListener("keydown", (e) => {
  if(["ArrowRight","PageDown"," "].includes(e.key)){ e.preventDefault(); goTo(current + 1); }
  if(["ArrowLeft","PageUp"].includes(e.key)){ e.preventDefault(); goTo(current - 1); }
  if(e.key === "Home"){ goTo(0); }
  if(e.key === "End"){ goTo(SLIDES.length - 1); }
});

/* swipe (mobile) */
let touchX = null;
deckEl.addEventListener("touchstart", (e) => { touchX = e.changedTouches[0].clientX; }, {passive:true});
deckEl.addEventListener("touchend", (e) => {
  if(touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if(Math.abs(dx) > 50) goTo(current + (dx < 0 ? 1 : -1));
  touchX = null;
}, {passive:true});

goTo(readHash());
window.addEventListener("hashchange", () => goTo(readHash()));
