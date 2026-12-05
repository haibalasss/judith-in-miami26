/* ---------- The guide's story: the history of the day's places, told like a tour guide (facts checked against Wikipedia, Dec 2026) ---------- */
const STORIES = {
  "2026-12-03": { t: "מעגל בסלע, פרחי תפוז ומגדלי זכוכית", p: [
    "לפני שהיו כאן גורדי שחקים, על שפת הנהר הזה חיו בני שבט Tequesta. הם דגו במפרץ, אספו צדפות ופירות, ובנו כפר בדיוק במקום שבו נהר מיאמי פוגש את המים הפתוחים. ב-1998, כשחפרו לבניין חדש ב-Brickell, מצאו ארכיאולוגים מעגל מושלם של חורים שנחצבו בסלע, בקוטר של כ-11.5 מטר. המעגל הזה בן כ-1,700 עד 2,700 שנה, והוא קבור היום מתחת לדשא של Miami Circle Park, שבו תעמדו אחר הצהריים.",
    "ב-1871 הגיעו באונייה מקליבלנד William ו-Mary Brickell. הם פתחו עמדת מסחר וסניף דואר על הגדה הדרומית של הנהר, ממש ליד המעגל. עוד פרט מפתיע: בזמן מלחמת האזרחים הם גרו בבית הלבן, כי William עבד כעוזר של הנשיא לינקולן. השכונה Brickell, והמתחם Mary Brickell Village שבו תסיימו את היום, נקראים על שמם.",
    "ואז הגיעה Julia Tuttle. בחורף 1894-1895 קרה גדול השמיד את פרדסי התפוזים בצפון פלורידה. לפי הסיפור, היא שלחה לאיל הרכבות Henry Flagler פרחי תפוז מהנהר, כהוכחה שכאן לא קפא כלום. הוא השתכנע, הרכבת הגיעה באפריל 1896, ובקיץ של אותה שנה מיאמי הפכה רשמית לעיר. גם Tuttle וגם ה-Brickells נתנו לו אדמה, ולכן קוראים ל-Tuttle \"האמא של מיאמי\".",
    "הרחוב הראשי של העיר החדשה נקרא על שם Flagler. בשנות ה-20 מיאמי גדלה בטירוף: ב-1925 נבנה המגדל הצהוב-לבן של העיתון The Miami News, וב-1926 נפתח ב-Flagler Street קולנוע Olympia, עם עיצוב שגורם לקהל להרגיש כאילו הוא יושב בחצר ספרדית בלילה. כשתלכו ל-Marshalls, אתם הולכים על הרחוב ההיסטורי הזה.",
    "בשנות ה-60, אחרי המהפכה בקובה, הגיעו למיאמי מאות אלפי פליטים. רבים מהם עברו במגדל של העיתון, שם קיבלו מסמכים וטיפול רפואי, ומאז הוא נקרא Freedom Tower, מגדל החירות. בזכותם מיאמי נשמעת היום בספרדית, ומריחה מקפה קובני וכריכים קובניים כמו אלה שתטעמו ב-Bayside.",
    "ב-1986 התחילה לנסוע מעל Downtown רכבת קטנה בלי נהג, ה-Metromover, וב-1987 נפתח Bayside Marketplace על שפת המפרץ, בעיצוב של סככות שוק פתוחות לרוח. ב-1995 נבנה מחדש Brickell Avenue Bridge, ועליו הציב הפסל הקובני Manuel Carbonell פסל ברונזה של משפחת Tequesta: לוחם שמכוון חץ לשמיים. כך חזרו התושבים הראשונים לעמוד מעל הנהר שלהם.",
    "והפרק האחרון הוא Brickell של היום: יער של מגדלי זכוכית. ב-2016 נפתח Brickell City Centre, ומעל הרחובות שלו מתוח גגון ענק של פלדה וזכוכית, ה-Climate Ribbon, שנותן צל, אוסף מי גשמים ומכניס את רוח המפרץ. מכפר דייגים על הנהר, דרך עמדת מסחר וזר של פרחי תפוז, ועד העיר שתראו מהגשר בשקיעה."
  ] }
};
function storyFor(d) { return STORIES[d.d]; }
/* Narration, one paragraph at a time (ticket 11212328cb): pause keeps the place, resume continues from the same
   paragraph, and tapping any paragraph starts reading from it. ttsOn stays true while speaking (app.js stops it on navigation). */
let ttsOn = false, ttsAt = 0, ttsKey = "", ttsRun = 0;
function ttsParts(st) { return [st.t, ...st.p]; }
function ttsUI() {
  const btn = document.getElementById("ttsbtn"); if (btn) btn.textContent = ttsOn ? "⏸️ השהיה" : ttsAt > 0 ? "▶️ המשך" : "🔊 הקראה";
  const rs = document.getElementById("ttsrestart"); if (rs) rs.hidden = ttsOn || ttsAt === 0;
  document.querySelectorAll("#storyb p[data-p], .story h3[data-p]").forEach(el => el.classList.toggle("reading", ttsOn && +el.dataset.p === ttsAt));
}
function ttsStop(keep) { const s = window.speechSynthesis; ttsRun++; ttsOn = false; if (s) s.cancel(); if (!keep) ttsAt = 0; ttsUI(); }
function ttsPlay(from) {
  const s = window.speechSynthesis; if (!s) { toast("הטלפון הזה לא תומך בהקראה"); return; }
  const d = curDay(), st = storyFor(d); if (!st) return;
  const key = d.d; if (key !== ttsKey) { ttsKey = key; ttsAt = 0; }
  if (from != null) ttsAt = from;
  const parts = ttsParts(st), he = s.getVoices().find(v => /^he|^iw/i.test(v.lang)), run = ++ttsRun;
  s.cancel(); ttsOn = true;
  if (ttsAt > 0) { const b = document.getElementById("storyb"), m = document.getElementById("storymore"); if (b && !b.classList.contains("open")) { b.classList.add("open"); if (m) m.textContent = "סגירה ▲"; } }
  const next = () => {
    if (run !== ttsRun) return;
    if (ttsAt >= parts.length) { ttsOn = false; ttsAt = 0; ttsUI(); return; }
    ttsUI();
    const u = new SpeechSynthesisUtterance(parts[ttsAt]); u.lang = "he-IL"; if (he) u.voice = he; u.rate = 0.95;
    u.onend = () => { if (run !== ttsRun) return; ttsAt++; next(); };
    u.onerror = () => { if (run !== ttsRun) return; ttsOn = false; ttsUI(); };
    s.speak(u);
  };
  next();
  if (!he) toast("לא נמצא קול עברי בטלפון, ההקראה עשויה להישמע לא טוב");
}
function speakStory() { if (ttsOn) ttsStop(true); else ttsPlay(); }
function storyHTML(d) {
  const st = storyFor(d); if (!st) return "";
  if (d.d !== ttsKey) { ttsAt = 0; }
  const lbl = ttsOn ? "⏸️ השהיה" : ttsAt > 0 ? "▶️ המשך" : "🔊 הקראה";
  return `<section class="story"><div class="story-h"><span class="story-k">📜 סיפור המדריך</span><span class="story-btns"><button class="linkbtn" id="ttsrestart" type="button"${ttsOn || ttsAt === 0 ? " hidden" : ""}>⏮️ מההתחלה</button><button class="btn" id="ttsbtn" type="button">${lbl}</button></span></div>
    <h3 data-p="0">${esc(st.t)}</h3><div class="story-b" id="storyb">${st.p.map((p, i) => `<p data-p="${i + 1}" title="לחצו כדי להקריא מכאן">${esc(p)}</p>`).join("")}</div>
    <p class="story-hint">🔊 לוחצים על פסקה כדי להקריא ממנה</p>
    <button class="linkbtn" id="storymore" type="button">המשך לקרוא ▼</button></section>`;
}
document.addEventListener("click", e => {
  if (e.target.closest("#ttsbtn")) { speakStory(); return; }
  if (e.target.closest("#ttsrestart")) { ttsPlay(0); return; }
  const sp = e.target.closest("#storyb p[data-p], .story h3[data-p]"); if (sp) { ttsPlay(+sp.dataset.p); return; }
  if (e.target.closest("#storymore")) { const b = document.getElementById("storyb"), m = document.getElementById("storymore"); const open = b.classList.toggle("open"); m.textContent = open ? "סגירה ▲" : "המשך לקרוא ▼"; }
});
STORIES["2026-12-05"] = KW_STORY;
