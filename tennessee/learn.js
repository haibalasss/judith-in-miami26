/* ---------- "Know the mountains" tab: animals, a simple map, a short glossary. Facts from NPS and Wikipedia (Dec 2026). ---------- */
const TMAP = `<svg viewBox="0 0 340 230" direction="ltr" role="img" aria-label="מפה סכמטית של המסלול"><rect width="340" height="230" fill="#EAF1EC"/>
<path d="M150 230 L185 178 L212 200 L248 160 L286 196 L340 150 V230Z" fill="#7F9E8E"/><path d="M200 230 L240 196 L272 214 L310 186 L340 200 V230Z" fill="#5E7F70"/>
<path d="M42 92 C90 70 120 40 168 34 C190 60 200 84 214 122 C216 140 214 148 216 156 C232 176 250 186 274 194" fill="none" stroke="#C8553D" stroke-width="4" stroke-linecap="round"/>
<g fill="#fff" stroke="#16202E" stroke-width="1.6"><circle cx="42" cy="92" r="7"/><circle cx="168" cy="34" r="7"/><circle cx="190" cy="66" r="7"/><circle cx="214" cy="122" r="7"/><circle cx="216" cy="156" r="7"/><circle cx="274" cy="194" r="7"/></g>
<g font-family="Rubik,Arial" font-size="12" font-weight="700" fill="#16202E"><text x="12" y="116">TYS Airport</text><text x="180" y="30">Sevierville</text><text x="202" y="70">Pigeon Forge</text><text x="226" y="120">Gatlinburg</text><text x="228" y="150">Sugarlands</text><text x="214" y="222">Newfound Gap</text></g></svg>`;
const ANIMALS = [
  { id: "bear", ic: "🐻", he: "דוב שחור", en: "Black bear", q: "American black bear", what: "הסמל של הפארק. חיים בו כ-1,900 דובים, בערך שניים לכל מייל רבוע.", facts: [["בחורף", "ישן במאורה, לפעמים גבוה בתוך עץ חלול. ביום חמים הוא יכול לצאת"], ["מרחק", "לפחות 50 יארד, כ-45 מטר"]], kid: "דובים שחורים מטפסים על עצים מצוין. אם רואים דוב לא רצים. מתרחקים לאט ומדברים בקול." },
  { id: "elk", ic: "🦌", he: "אייל קנדי", en: "Elk", q: "elk Great Smoky Mountains", what: "נעלם מההרים בגלל ציד, והוחזר לפארק ב-2001.", facts: [["איפה", "בעיקר בצד של צפון קרוליינה, ליד Oconaluftee ו-Cataloochee"], ["משקל", "זכר גדול שוקל כ-300 ק\"ג"]], kid: "לזכר יש קרניים שנושרות כל שנה וצומחות מחדש." },
  { id: "deer", ic: "🦌", he: "אייל לבן זנב", en: "White-tailed deer", q: "white-tailed deer winter", what: "החיה שהכי סביר שתראו מהרכב, במיוחד בבוקר ולפנות ערב.", facts: [["סימן", "כשהוא נבהל הוא מרים זנב לבן"], ["בכביש", "אם אחד חוצה, לרוב יש עוד אחריו"]], kid: "מי שרואה ראשון אומר זנב!" },
  { id: "turkey", ic: "🦃", he: "תרנגול הודו בר", en: "Wild turkey", q: "wild turkey bird", what: "הולך בלהקות בשולי היער. למרות הגודל הוא יודע לעוף וישן על עצים.", facts: [["חורף", "קל יותר לראות אותו כשאין עלים"]], kid: "הוא רץ מהר יותר מרוב בני האדם." },
  { id: "sala", ic: "🦎", he: "סלמנדרה", en: "Salamander", q: "red-cheeked salamander", what: "כ-30 מינים חיים בפארק, ולכן קוראים לו בירת הסלמנדרות של העולם.", facts: [["מיוחד", "Jordan's salamander, עם לחיים אדומות, חיה רק בהרים האלה"], ["נשימה", "לרבות אין ריאות, הן נושמות דרך העור"]], kid: "לא נוגעים. קרם ומלח מהידיים מזיקים לעור שלהן." },
  { id: "firefly", ic: "✨", he: "גחליליות מסונכרנות", en: "Synchronous fireflies", q: "synchronous fireflies", what: "בתחילת הקיץ אלפי גחליליות ב-Elkmont מהבהבות יחד, כמו תזמורת של אור.", facts: [["מתי", "בערך שבועיים, סוף מאי עד יוני"], ["כניסה", "רק בהגרלה"]], kid: "עכשיו הן מתחת לאדמה, זחלים שמחכים לקיץ." }
];
const GLOSS = [
  ["גאפ", "Gap", "מעבר נמוך ברכס הרים. Newfound Gap הוא המקום שבו הכביש חוצה את הרכס."],
  ["הולר", "Holler", "עמק קטן וצר בין הרים, במבטא המקומי. המילה הרשמית היא hollow."],
  ["פארקוויי", "Parkway", "הכביש הראשי. לאותו כביש קוראים Parkway גם בגטלינבורג וגם ב-Pigeon Forge, אז לשים לב לשם העיירה בכתובת."],
  ["צ'רוקי", "Cherokee", "העם שחי כאן לפני המתיישבים. חלקו חי היום בעיירה Cherokee, בצד השני של ההר."],
  ["שביל האפלצ'ים", "Appalachian Trail", "שביל הליכה של כ-2,190 מייל מג'ורג'יה עד מיין. הוא חוצה את הכביש ב-Newfound Gap."],
  ["ביסקוויט ורוטב", "Biscuits and gravy", "ביסקוויט רך עם רוטב לבן ומפולפל. לא עוגייה."],
  ["קאבין", "Cabin", "צימר עץ בהר."]
];
function renderLearn() {
  const card = b => `<article class="lrn" id="b-${b.id}"><div class="simg" data-q="${esc(b.q)}"><span class="sk"></span></div><div class="lbody"><div><h3>${b.ic} ${esc(b.he)}</h3><div class="en">${esc(b.en)}</div></div><p>${esc(b.what)}</p><dl class="lfacts">${b.facts.map(([l, v]) => `<dt>${esc(l)}</dt><dd>${esc(v)}</dd>`).join("")}</dl><div class="kid"><b>לילדים:</b> ${esc(b.kid)}</div></div></article>`;
  return `<section class="group"><h2>להכיר את ההרים</h2><p class="src">איפה כל דבר, ומי גר ביער.</p>
    <figure class="lmap">${TMAP}<figcaption>מהשדה עולים צפונה ל-Sevierville, ומשם דרומה דרך Pigeon Forge וגטלינבורג אל ההרים. המפה לא בקנה מידה, והניווט יכול לבחור דרך אחרת.</figcaption></figure>
    <div class="jump">${ANIMALS.map(b => `<button class="btn" data-jump="b-${b.id}">${b.ic} ${esc(b.he)}</button>`).join("")}</div></section>
    <section class="group"><h2>החיות של הפארק</h2>${ANIMALS.map(card).join("")}</section>
    <section class="group"><h2>מילון קצר</h2>${GLOSS.map(([t, e, x]) => `<div class="row"><span class="l">${esc(t)} <span class="en">${esc(e)}</span></span><span class="s">${esc(x)}</span></div>`).join("")}</section>
    <p class="src">התמונות נמצאות בחיפוש אוטומטי, ולפעמים מופיעה תמונה לא מדויקת.</p>`;
}
document.addEventListener("click", e => { const j = e.target.closest("[data-jump]"); if (j) { const el = document.getElementById(j.dataset.jump); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); } });
