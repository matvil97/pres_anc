/* ============================================================
   Rendu de la page Équipe
   ============================================================ */

function esc(str){
  return String(str).replace(/[&<>"']/g, s => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]));
}

/* ---------- membres ---------- */
const memberGrid = document.getElementById("memberGrid");
memberGrid.innerHTML = MEMBERS.map(m => `
  <article class="member-card">
    <div class="num">${String(m.n).padStart(2,"0")}</div>
    <h3>${esc(m.name)}</h3>
    <span class="role">${esc(m.role)}</span>
    <p class="summary">${esc(m.summary)}</p>
    <p class="note">${esc(m.note)}</p>
  </article>`).join("");
