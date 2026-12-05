/* ---------- Discover tab: insider tips, fun facts, photo spots, tastes and kid activities ----------
   Researched from travel guides, Wikipedia, Time Out, The Infatuation and the Michelin Guide (Dec 2026).
   c: secret | fact | photo | taste | kids. q = photo search (Openverse), ll = coords for navigation. */
const DCAT = { secret: ["🤫", "סוד מקומי"], fact: ["🧠", "הידעת?"], photo: ["📸", "נקודת צילום"], taste: ["🍴", "לטעום"], kids: ["🎒", "לילדים"] };
const DISCOVER = {
  "2026-12-03": [
    { c: "fact", n: "מה קבור מתחת לדשא ליד הנהר?", x: "ב-1998, לפני שבנו מגדל דירות ב-401 Brickell Ave, ארכיאולוגים מצאו מעגל מושלם בקוטר של כ-11.5 מטר, עם כ-600 חורים שנחצבו בסלע. בני שבט Tequesta בנו אותו לפני כ-1,700 עד 2,700 שנה. מדינת פלורידה קנתה את השטח ב-1999 ב-$26.7 מיליון כדי להציל אותו, וב-2009 הוא הוכרז כאתר היסטורי לאומי.", tip: "המעגל קבור מחדש כדי לשמור עליו. בפארק יש שלטים שמסבירים מה בדיוק נמצא מתחת לרגליים.", ll: [25.7700, -80.1883], q: "Miami Circle Park" },
    { c: "fact", n: "העיר שנולדה בזכות פרחי תפוז?", x: "בחורף 1894-1895 קרה גדול השמיד את פרדסי התפוזים של צפון פלורידה. לפי הסיפור, Julia Tuttle שלחה לאיל הרכבות Henry Flagler פרחי תפוז מאזור נהר מיאמי, כהוכחה שכאן לא קפא כלום. הוא הסכים להאריך את מסילת הרכבת, הרכבת הגיעה באפריל 1896, וב-28 ביולי 1896 מיאמי הפכה לעיר. לכן Tuttle נקראת \"האמא של מיאמי\".", q: "Miami 1896 history Flagler" },
    { c: "photo", n: "Freedom Tower: מגדל החירות", x: "המגדל הצהוב-לבן מ-1925, צפונית ל-Bayside, נבנה בהשראת מגדל Giralda בסביליה בשביל העיתון The Miami News. בשנות ה-60 עברו בו מאות אלפי פליטים מקובה: כאן קיבלו מסמכים וטיפול רפואי. היום הוא מוזיאון של Miami Dade College ואתר היסטורי לאומי.", tip: "רואים אותו מהקצה הצפוני של המרינה ב-Bayside, מעבר ל-Biscayne Blvd. לא צריך ללכת אליו.", ll: [25.7797, -80.1898], q: "Freedom Tower Miami" },
    { c: "secret", n: "המשפחה שעל הגשר", x: "באמצע Brickell Avenue Bridge עומד עמוד אבן בגובה 53 רגל, ועליו פסל ברונזה של לוחם Tequesta שמכוון חץ לשמיים, עם אשתו והילד. את הפסל יצר ב-1995 הפסל הקובני Manuel Carbonell. על עמודי הגשר יש גם תבליטים של מייסדי העיר: הזוג Brickell, Henry Flagler ו-Julia Tuttle.", tip: "הגשר במרחק הליכה קצרה מ-Miami Circle Park. מלמטה, מהטיילת, רואים את הפסל עם השמיים מאחור.", ll: [25.7712, -80.1898], q: "Brickell Avenue Bridge Tequesta statue" },
    { c: "fact", n: "הגג שמקרר את הרחוב", x: "מעל הרחובות של Brickell City Centre מתוח ה-Climate Ribbon, גגון של פלדה וזכוכית בשטח של כ-150,000 רגל רבוע. הוא נותן צל, אוסף מי גשמים לשימוש חוזר ומכוון את הרוח מהמפרץ, כך שמתחתיו קריר יותר ב-15-20 מעלות פרנהייט לפי המתכננים.", q: "Brickell City Centre Climate Ribbon" },
    { c: "fact", n: "הזוג מהבית הלבן שייסד את מיאמי", x: "בני הזוג William ו-Mary Brickell הגיעו באונייה מקליבלנד ב-1871 ופתחו עמדת מסחר וסניף דואר בביתם, על הגדה הדרומית של נהר מיאמי, ממש ליד Miami Circle של היום. לפני כן, בזמן מלחמת האזרחים, הם גרו בבית הלבן, כי William עבד כעוזר של הנשיא לינקולן. המתחם Mary Brickell Village נקרא על שמה.", q: "Brickell Miami skyline" },
    { c: "photo", n: "Olympia Theater: שמיים בתוך התיאטרון", x: "ב-174 E Flagler St, רחוב אחד ממערב ל-Marshalls, עומד קולנוע מ-1926. האדריכל John Eberson תכנן אותו בסגנון \"אטמוספרי\", כאילו יושבים בחצר ספרדית בלילה. ב-1975 התיאטרון נתרם לעיר, והיום הוא נקרא Gusman Center.", tip: "את החזית ואת השלט מצלמים מהמדרכה ממול, בדרך מ-Marshalls.", ll: [25.7741, -80.1912], q: "Olympia Theater Miami Flagler" },
    { c: "photo", n: "הנהר מהגשר בשעת הזהב", x: "מ-Brickell Avenue Bridge רואים את נהר מיאמי נשפך למפרץ, יאכטות עוגנות, ומגדלי Brickell ו-Downtown משני הצדדים. לפני השקיעה המגדלים הופכים לכתומים.", tip: "השקיעה בסביבות 17:30 (חישוב). להגיע לגשר עד 17:00.", ll: [25.7712, -80.1898], q: "Miami River sunset Brickell" },
    { c: "kids", n: "רכבת בלי נהג, בחינם", x: "ה-Metromover היא רכבת אוטומטית קטנה שמסתובבת מעל רחובות Downtown ו-Brickell מאז 1986, והנסיעה בה חינם מאז 2002. ילדים אוהבים לשבת בקרון הראשון ולראות את המסילה מתעקלת בין הבניינים. יש תחנה ליד Bayside (College/Bayside) ותחנה ב-Brickell City Centre.", tip: "לא כאמצעי התחבורה של היום, רק כסיבוב לכיף אם יש זמן. פועלת 05:00 עד חצות.", q: "Metromover Miami" },
    { c: "kids", n: "חנות הממתקים הענקית", x: "ב-Bayside נפתחה באפריל 2024 חנות הדגל של IT'SUGAR: קומות של ממתקים, סוכריות ענקיות ומקומות לצילום. לילדים זו אטרקציה בפני עצמה.", tip: "לקבוע תקציב לפני שנכנסים. לבדוק שהחנות עדיין פתוחה, לא אימתתי שעות.", ll: [25.7786, -80.1870], q: "IT'SUGAR candy store" },
    { c: "kids", n: "מי מוצא מנאטי ראשון?", x: "מנאטים, \"פרות הים\", הם יונקים ענקיים ועדינים שאוכלים צמחים. בחורף הם מחפשים מים חמים, ולפעמים רואים אותם במרינות ובנהר מיאמי. מחפשים אף עגול שעולה לנשום ועיגולים חלקים על המים.", tip: "תחרות לילדים לאורך המרינה ב-Bayside ובטיילת הנהר. לא נוגעים ולא מאכילים, זה אסור בחוק.", q: "manatee Florida" },
    { c: "taste", n: "קפה קובני: קפסיטו וקולאדה", x: "במיאמי שותים אספרסו קובני מתוק מאוד, שהסוכר מוקצף לתוכו. \"קולאדה\" היא כוס גדולה של קפה כזה שמגיעה עם כמה כוסות קטנות, כדי לחלק עם כולם. בהרבה בתי קפה מוכרים אותו מחלון לרחוב, \"ventanita\".", tip: "לסבתא: לבקש \"cortadito\", אותו קפה עם קצת חלב חם. פחות חריף לגרון.", q: "Cuban coffee cafecito" },
    { c: "taste", n: "שייק ממיי ב-Sanguich", x: "בסניף של Sanguich de Miami ב-Bayside (Unit S116) מוכרים batidos, שייקים קובניים, בטעמי ממיי, בננה ו-trigo. ממיי הוא פרי טרופי עם בשר כתום-סלמון, בטעם שמזכיר בטטה, משמש ושקדים. המקום קיבל Bib Gourmand של מישלן שלוש שנים ברציפות.", tip: "פתוח 10:00-22:00. אפשר לקחת ולשתות על ספסל מול המרינה.", ll: [25.7783, -80.1868], q: "mamey batido milkshake" },
    { c: "fact", n: "איך נולד Bayside?", x: "הקניון Bayside Marketplace נפתח ב-8 באפריל 1987, כשחברת Rouse הפכה את שפת המפרץ למקום מפגש. האדריכל Benjamin Thompson עיצב אותו כמו סככות שוק פתוחות, בלי מזגנים במעברים, כדי שהרוח מהמפרץ תעבור בין החנויות.", q: "Bayside Marketplace Miami" }
  ]
};

const discoverFav = () => store.get("mia:disc", []);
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
  const hv = e.target.closest("[data-fav]"); if (hv) { const f = new Set(discoverFav()), id = hv.dataset.fav; f.has(id) ? f.delete(id) : f.add(id); store.set("mia:disc", [...f]);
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
DISCOVER["2026-12-05"] = KW_DISCOVER;
