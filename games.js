/* ---------- Games tab: butterfly bingo for the Key West Butterfly & Nature Conservatory ----------
   Marks are shared between phones through a public ntfy.sh topic (no account, messages kept about 12 hours).
   Message format: op:id:device:nonce  (m = found, u = not found, r = reset). The state is the replay of all messages in order. */
const GAME_TOPIC = "judith-kw-bf-9c41e7a2d86f";
const GAME_BF = [
  { id: "morpho", he: "מורפו כחול", en: "Blue morpho", w: "Morpho_peleides", q: "Blue morpho butterfly", f: "הכנפיים מנצנצות בכחול מתכתי כשהוא פורש אותן. כשהוא מקפל אותן הצד החום מסתיר אותו, עם כתמים כמו עיניים." },
  { id: "owl", he: "פרפר ינשוף", en: "Owl butterfly", w: "Owl_butterfly", q: "Owl butterfly Caligo", f: "על כל כנף יש כתם גדול כמו עין של ינשוף. הוא מבלבל ציפורים שרוצות לאכול אותו." },
  { id: "monarch", he: "מונרך", en: "Monarch", w: "Monarch_butterfly", q: "Monarch butterfly", f: "כתום עם קווים שחורים. מונרכים בצפון אמריקה נודדים אלפי קילומטרים לחורף." },
  { id: "zebra", he: "זברה לונגווינג", en: "Zebra longwing", w: "Zebra_longwing", q: "Zebra longwing butterfly", f: "פסים שחורים וצהובים. זה הפרפר הרשמי של מדינת פלורידה." },
  { id: "julia", he: "ג'וליה", en: "Julia heliconian", w: "Dryas_iulia", q: "Julia butterfly Dryas iulia", f: "כתום בוהק עם כנפיים צרות וארוכות. אוהב לנוח על פרחים." },
  { id: "postman", he: "הדוור", en: "Postman", w: "Heliconius_melpomene", q: "Postman butterfly Heliconius", f: "שחור עם פס אדום על הכנף הקדמית. חפשו אותו בין הפרחים הנמוכים." },
  { id: "kite", he: "עפיפון נייר", en: "Paper kite", w: "Idea_leuconoe", q: "Paper kite butterfly Idea leuconoe", f: "לבן עם כתמים שחורים. מרחף לאט, כמו עפיפון נייר." },
  { id: "malachite", he: "מלכיט", en: "Malachite", w: "Siproeta_stelenes", q: "Malachite butterfly", f: "ירוק בהיר, בצבע של אבן המלכיט, עם שוליים שחורים." },
  { id: "glass", he: "כנף זכוכית", en: "Glasswing", w: "Greta_oto", q: "Glasswing butterfly Greta oto", f: "הכנפיים שקופות כמעט לגמרי, ולכן קשה לראות אותו. תסתכלו טוב." },
  { id: "gulf", he: "פריטילרי המפרץ", en: "Gulf fritillary", w: "Gulf_fritillary", q: "Gulf fritillary butterfly", f: "כתום עם כתמים שחורים. בצד התחתון יש כתמים כסופים מנצנצים." },
  { id: "giant", he: "זנב סנונית ענק", en: "Giant swallowtail", w: "Papilio_cresphontes", q: "Giant swallowtail butterfly", f: "שחור עם פסים צהובים. הוא מהפרפרים הגדולים בצפון אמריקה." },
  { id: "tiger", he: "טייגר לונגווינג", en: "Tiger longwing", w: "Heliconius_hecale", q: "Tiger longwing Heliconius hecale", f: "פסים כתומים ושחורים, כמו של נמר." },
  { id: "doris", he: "דוריס", en: "Doris longwing", w: "Heliconius_doris", q: "Doris longwing butterfly", f: "יש לו גוונים של כחול או ירוק, ופס אדום. לא קל לתפוס אותו בעין." },
  { id: "mormon", he: "מורמון", en: "Common mormon", w: "Papilio_polytes", q: "Common mormon butterfly", f: "ממשפחת ה-swallowtail, כנפיים כהות עם כתמים בהירים." },
  { id: "leaf", he: "עלה יבש", en: "Dead leaf", w: "Kallima_inachus", q: "Dead leaf butterfly Kallima", f: "כשהכנפיים סגורות הוא נראה בדיוק כמו עלה יבש. הכי קשה למצוא." },
  { id: "lady", he: "ליידי צבועה", en: "Painted lady", w: "Painted_lady", q: "Painted lady butterfly", f: "אחד הפרפרים הנפוצים בעולם. כתום-ורוד עם כתמים שחורים." }
];
const GAME_BONUS = [
  { id: "flamingo", he: "פלמינגו", en: "American flamingo", w: "American_flamingo", q: "American flamingo", f: "במוזיאון חיים שני פלמינגו, Rhett ו-Scarlett." },
  { id: "quail", he: "שליו סיני", en: "Chinese painted quail", w: "Chinese_painted_quail", q: "Chinese painted quail", f: "ציפור קטנה שמסתובבת על הקרקע בין הצמחים." },
  { id: "zfinch", he: "פרוש זברה", en: "Zebra finch", w: "Zebra_finch", q: "Zebra finch", f: "ציפור קטנה עם מקור כתום. עפה בין הענפים." },
  { id: "cordon", he: "קורדון כחול", en: "Cordon-bleu finch", w: "Red-cheeked_cordon-bleu", q: "Red-cheeked cordon-bleu", f: "ציפור קטנה בכחול בהיר, עם כתם אדום על הלחי." }
];
const GAME_ALL = GAME_BF.concat(GAME_BONUS);
const GM = { marks: new Set(), pending: [], es: null, live: false, resetArm: 0, dev: "" };
try { GM.dev = store.get("mia:dev", ""); if (!GM.dev) { GM.dev = Math.random().toString(36).slice(2, 7); store.set("mia:dev", GM.dev); } } catch (e) { GM.dev = "x"; }
try { (store.get("mia:gm", []) || []).forEach(i => GM.marks.add(i)); } catch (e) { }

const gmApply = (set, op, id) => { if (op === "m") set.add(id); else if (op === "u") set.delete(id); else if (op === "r") set.clear(); };
const gmEff = () => { const s = new Set(GM.marks); GM.pending.forEach(p => gmApply(s, p.op, p.id)); return s; };
const gmSave = () => store.set("mia:gm", [...gmEff()]);
const gmLines = () => { const L = []; for (let i = 0; i < 4; i++) { L.push([0, 1, 2, 3].map(c => i * 4 + c), [0, 1, 2, 3].map(r => r * 4 + i)); } L.push([0, 5, 10, 15], [3, 6, 9, 12]); return L; };

function renderGames() {
  const tile = (g, i, bonus) => `<button class="gt${bonus ? " bonus" : ""}" type="button" data-gid="${g.id}" aria-pressed="false" aria-label="${esc(g.he)}">
      <span class="gph" data-w="${esc(g.w)}" data-q="${esc(g.q)}"><span class="gem" aria-hidden="true">${bonus ? "🐦" : "🦋"}</span></span>
      <span class="gnm">${esc(g.he)}</span><span class="gen" dir="ltr">${esc(g.en)}</span><span class="gck" aria-hidden="true">✓</span></button>`;
  return `<section class="group games"><h2>🦋 בינגו פרפרים</h2>
    <p class="src">מוצאים פרפר מהרשימה? לוחצים עליו. כל הסימונים משותפים, מה שמסומן בטלפון אחד מופיע בכל הטלפונים.</p>
    <div class="gbar"><b id="gscore">0 מתוך 16</b><span id="gstat" class="gstat">מתחבר…</span></div>
    <div class="gprog"><i id="gprog"></i></div>
    <div id="gwin" class="gwin" hidden></div>
    <div class="ggrid" id="ggrid">${GAME_BF.map((g, i) => tile(g, i, false)).join("")}</div>
    <h3 class="sect-title">בונוס: ציפורים במקום</h3>
    <div class="ggrid bon" id="gbon">${GAME_BONUS.map((g, i) => tile(g, i, true)).join("")}</div>
    <details class="more"><summary>עובדות על כל אחד</summary><div class="note">${GAME_ALL.map(g => `<p><b>${esc(g.he)}</b> <span dir="ltr">(${esc(g.en)})</span>: ${esc(g.f)}</p>`).join("")}</div></details>
    <p class="src">המוזיאון מציג בין 50 ל-60 מינים (לפי Wikipedia) והרשימה משתנה לאורך השנה, ולכן לא בטוח שתראו את כולם. הרשימה נבנתה מפרפרים נפוצים במוזיאונים כאלה, ורק חלקם אומתו ספציפית לכאן (מורפו כחול, מונרך, ינשוף וזנב סנונית). מי שלא מוצא, זה בסדר. התמונות מ-Wikipedia.</p>
    <button class="linkbtn" id="greset" type="button">🔄 התחלה מחדש לכולם</button></section>`;
}

function gmPaint() {
  const eff = gmEff(); gmSave();
  document.querySelectorAll(".gt").forEach(b => { const on = eff.has(b.dataset.gid); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
  const n = GAME_BF.filter(g => eff.has(g.id)).length, sc = document.getElementById("gscore"); if (!sc) return;
  sc.textContent = `${n} מתוך ${GAME_BF.length}` + (GAME_BONUS.some(g => eff.has(g.id)) ? ` · בונוס ${GAME_BONUS.filter(g => eff.has(g.id)).length}` : "");
  document.getElementById("gprog").style.width = Math.round(n / GAME_BF.length * 100) + "%";
  const idx = GAME_BF.map(g => eff.has(g.id)), lines = gmLines().filter(l => l.every(i => idx[i])).length;
  const w = document.getElementById("gwin"), msg = n === GAME_BF.length ? "🎉 מצאתם את כל הפרפרים! כל הכבוד!" : lines ? `🎯 בינגו! ${lines === 1 ? "שורה אחת הושלמה" : lines + " שורות הושלמו"}` : "";
  w.hidden = !msg; w.textContent = msg;
  document.querySelectorAll(".ggrid:not(.bon) .gt").forEach((b, i) => b.classList.toggle("line", idx[i] && gmLines().some(l => l.includes(i) && l.every(k => idx[k]))));
}
function gmStatus(ok) { GM.live = ok; const s = document.getElementById("gstat"); if (s) { s.textContent = ok ? "🟢 מסונכרן בין הטלפונים" : "🟡 אין חיבור, נשמר בטלפון הזה"; s.className = "gstat " + (ok ? "ok" : "off"); } }
let gmTimer = 0; const gmLater = () => { clearTimeout(gmTimer); gmTimer = setTimeout(gmPaint, 120); };

function gmConnect() {
  if (GM.es || !window.EventSource) return;
  try {
    const es = new EventSource(`https://ntfy.sh/${GAME_TOPIC}/sse?since=all`); GM.es = es;
    es.onopen = () => { GM.marks = new Set(); gmStatus(true); };
    es.onerror = () => gmStatus(false);
    es.onmessage = e => {
      let j; try { j = JSON.parse(e.data); } catch (x) { return; }
      if (j.event && j.event !== "message") return;
      const [op, id, , nonce] = String(j.message || "").split(":");
      if (!["m", "u", "r"].includes(op)) return;
      gmApply(GM.marks, op, id); GM.pending = GM.pending.filter(p => p.nonce !== nonce); gmLater();
    };
  } catch (e) { gmStatus(false); }
}
function gmSend(p) {
  fetch(`https://ntfy.sh/${GAME_TOPIC}`, { method: "POST", body: `${p.op}:${p.id}:${GM.dev}:${p.nonce}` }).then(r => { if (!r.ok) throw 0; }).catch(() => gmStatus(false));
}
function gmOp(op, id) {
  const p = { op, id, nonce: Math.random().toString(36).slice(2, 8), t: Date.now() };
  GM.pending.push(p); gmPaint(); gmSend(p);
}
setInterval(() => { const now = Date.now(); GM.pending.filter(p => now - p.t > 8000).forEach(p => { p.t = now; gmSend(p); }); }, 8000);

async function gmPhoto(el) {
  const set = src => { const im = new Image(); im.alt = ""; im.decoding = "async"; im.referrerPolicy = "no-referrer"; im.onload = () => { el.innerHTML = ""; el.append(im); }; im.onerror = () => { }; im.src = src; };
  try {
    const r = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(el.dataset.w)}`, { signal: tmo(8000) });
    if (r.ok) { const j = await r.json(); const src = j.thumbnail && j.thumbnail.source; if (src) return set(src); }
  } catch (e) { }
  try { const imgs = await placePhotos(el.dataset.q); if (imgs && imgs[0]) set(imgs[0].src); } catch (e) { }
}
function initGames() {
  const grid = document.getElementById("ggrid"); if (!grid) return;
  document.querySelectorAll(".gt").forEach(b => b.onclick = () => { gmOp(gmEff().has(b.dataset.gid) ? "u" : "m", b.dataset.gid); if (navigator.vibrate) try { navigator.vibrate(15); } catch (e) { } });
  const rs = document.getElementById("greset");
  rs.onclick = () => { if (Date.now() - GM.resetArm < 4000) { GM.resetArm = 0; rs.textContent = "🔄 התחלה מחדש לכולם"; gmOp("r", "-"); } else { GM.resetArm = Date.now(); rs.textContent = "בטוחים? לחצו שוב כדי למחוק לכולם"; setTimeout(() => { if (GM.resetArm) { GM.resetArm = 0; rs.textContent = "🔄 התחלה מחדש לכולם"; } }, 4000); } };
  const els = [...document.querySelectorAll(".gph")]; let i = 0;
  const worker = async () => { while (i < els.length) await gmPhoto(els[i++]); };
  worker(); worker(); worker();
  gmStatus(GM.live); gmPaint(); gmConnect();
}
