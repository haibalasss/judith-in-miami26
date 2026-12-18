/* ---------- Discover tab: insider tips, fun facts, photo spots, tastes and kid activities ----------
   Washington DC. From Smithsonian, NPS, Architect of the Capitol, White House Historical Association, Wikipedia and travel guides (Dec 2026).
   c: secret | fact | photo | taste | kids. q = photo search (Openverse), ll = coords for navigation. */
const DCAT = { secret: ["🤫", "סוד מקומי"], fact: ["🧠", "הידעת?"], photo: ["📸", "נקודת צילום"], taste: ["🍴", "לטעום"], kids: ["🎒", "לילדים"] };

const discoverFav = () => store.get("dc:disc", []);
let discFilter = "all";
function renderDiscover() {
  const d = curDay(), favs = new Set(discoverFav());
  const items = (DISCOVER[d.d] || []).map((x, i) => Object.assign({ id: d.d + ":" + i }, x));
  const shown = discFilter === "fav" ? Object.values(DISCOVER).flatMap((arr, k) => arr.map((x, i) => Object.assign({ id: Object.keys(DISCOVER)[k] + ":" + i }, x))).filter(x => favs.has(x.id))
    : items.filter(x => discFilter === "all" || x.c === discFilter);
  const chips = [["all", "הכל"], ...Object.entries(DCAT).map(([k, [i, n]]) => [k, i + " " + n]), ["fav", `❤️ שמורים (${favs.size})`]];
  return `${storyHTML(d)}<section class="group"><h2>✨ לגלות: ${esc(d.title)}</h2><p class="src">${d.dow} ${dm(d)} · ${esc(SCENES[d.scene].label)}. שומרים ❤️ מה שרוצים לעשות או לזכור.</p>
    <div class="dchips">${chips.map(([k, l]) => `<button class="dchip" data-df="${k}" aria-pressed="${discFilter === k}">${l}</button>`).join("")}</div>
    ${shown.length ? `<ol class="stops disc">${shown.map(x => { const [ic, cn] = DCAT[x.c], fav = favs.has(x.id);
      return `<li><span class="num fnum" aria-hidden="true">${ic}</span>
        <button class="st-b st-btn" data-disc="${x.id}" aria-expanded="false"><span class="st-n">${esc(x.n)}</span><span class="st-x">${cn}</span><span class="st-more">עוד ▼</span></button>
        <button class="heart" data-fav="${x.id}" aria-pressed="${fav}" aria-label="שמירה">${fav ? "❤️" : "🤍"}</button></li>`; }).join("")}</ol>`
      : `<p class="src">${discFilter === "fav" ? "עוד לא שמרתם כלום. לוחצים 🤍 ליד מה שמעניין." : "אין פריטים בקטגוריה הזו."}</p>`}
    <p class="src">נאסף מאתרים רשמיים, ויקיפדיה ומדריכי טיולים (דצמבר 2026). כדאי לבדוק שעות לפני שהולכים.</p></section>`;
}
function discItem(id) { const [dd, i] = [id.slice(0, 10), +id.slice(11)]; return DISCOVER[dd][i]; }
document.addEventListener("click", e => {
  const ch = e.target.closest("[data-df]"); if (ch) { discFilter = ch.dataset.df; render(); return; }
  const hv = e.target.closest("[data-fav]"); if (hv) { const f = new Set(discoverFav()), id = hv.dataset.fav; f.has(id) ? f.delete(id) : f.add(id); store.set("dc:disc", [...f]);
    hv.setAttribute("aria-pressed", f.has(id)); hv.textContent = f.has(id) ? "❤️" : "🤍"; const fc = document.querySelector('[data-df="fav"]'); if (fc) fc.textContent = `❤️ שמורים (${f.size})`; return; }
  const b = e.target.closest("[data-disc]"); if (!b) return;
  const li = b.closest("li"), x = discItem(b.dataset.disc), old = li.querySelector(".sinfo"), open = !old;
  b.setAttribute("aria-expanded", open); b.querySelector(".st-more").textContent = open ? "סגירה ▲" : "עוד ▼";
  if (old) { old.remove(); return; }
  li.insertAdjacentHTML("beforeend", `<div class="sinfo">${x.q ? `<div class="simg" data-q="${esc(x.q)}"><span class="sk"></span></div>` : ""}<div><p>${esc(x.x)}</p></div>
    ${x.tip ? `<div class="gold"><h4>טיפ זהב</h4><p>${esc(x.tip)}</p></div>` : ""}
    ${x.ll ? `<div class="actions"><a class="btn primary" href="https://www.google.com/maps/dir/?api=1&destination=${x.ll.join(",")}" target="_blank" rel="noopener">🧭 ניווט</a></div>` : ""}</div>`);
  hydrateImages(li);
});

