/* Trip data: Gatlinburg and Pigeon Forge, Tennessee, Friday 25.12 to Monday 28.12.2026. 9 travelers, 2 rental cars.
   Hours checked online on 25.12.2026. Times, distances and ride times are estimates and labeled so.
   The link is public: no confirmation numbers, codes or cabin address here. The cabin address arrives in the link itself (#c=...)
   and is kept only on that phone.
   Stop fields: t time, n name, ll coords, i icon, x short note, addr full address, leg = fixed leg text for the long rides. */

function cabinAddr() {
  try {
    const m = /[#&]c=([^&]+)/.exec(location.hash);
    if (m) { const a = decodeURIComponent(m[1]).replace(/[^\w\s,.\-#]/g, "").slice(0, 120); localStorage.setItem("tn:cabin", JSON.stringify(a)); return a; }
    return JSON.parse(localStorage.getItem("tn:cabin") || "null");
  } catch (e) { return null; }
}
const CABIN = cabinAddr();
const CABIN_ADDR = CABIN || "Gatlinburg, TN 37738";
const ROAD_URL = "https://www.nps.gov/grsm/planyourvisit/temproadclose.htm";

const P = {
  cabin: [35.7110, -83.5300], tys: [35.8055, -83.9890], parkway: [35.7125, -83.5170], calhouns: [35.7180, -83.5110], sug: [35.6856, -83.5367],
  gap: [35.6112, -83.4253], anak: [35.7107, -83.5195], aqua: [35.7087, -83.5205], magi: [35.8045, -83.5775], barn: [35.7985, -83.5715],
  island: [35.8055, -83.5725], oldmill: [35.7893, -83.5535]
};
const P_home = P.cabin;
const TYS_ADDR = "McGhee Tyson Airport, 2055 Alcoa Hwy, Alcoa, TN 37701";
const A_ROAD = { lvl: "warn", t: `<b>הכביש ל-Newfound Gap נסגר ב-24.12 ב-20:00 בגלל שלג, בלי מועד פתיחה.</b> לבדוק בבוקר ב<a href="${ROAD_URL}" target="_blank" rel="noopener">אתר הפארק</a> או בטלפון <a href="tel:8654361200">865-436-1200</a>.` };

const DAYS = [
 { d: "2026-12-25", dow: "שישי", scene: "cabin", mode: "car", wx: ["gat"], title: "נוחתים בטנסי וחג מולד בגטלינבורג", sleep: "הצימר בגטלינבורג 🏡",
   stops: [
     { t: "11:09", n: "McGhee Tyson Airport (TYS)", ll: P.tys, i: "✈️", drive: true, addr: TYS_ADDR,
       x: "Allegiant 2150, המראה מעודכנת 09:10 ונחיתה 11:09 (הודעת החברה מהבוקר)." },
     { t: "11:45", n: "איסוף הרכבים, Hertz", ll: P.tys, i: "🚙", drive: true, addr: TYS_ADDR,
       x: "Ford Expedition או דומה (7 מקומות) ו-Nissan Rogue או דומה (5 מקומות). כל נהג עם רישיון וכרטיס אשראי על שמו." },
     { t: "13:15", n: "נסיעה לגטלינבורג", ll: P.parkway, i: "🛣️", drive: true, addr: "Parkway, Gatlinburg, TN 37738",
       leg: { dr: "75-90 דק'", mi: "כ-45 מייל", from: "מהשדה" }, x: "נחתתם מוקדם מהתוכנית, אז יש זמן לצהריים לפני היציאה או מיד כשמגיעים." },
     { t: "15:00", n: "הצימר בגטלינבורג", ll: P.cabin, i: "🏡", drive: true, leg: { dr: "10-15 דק'", mi: "כביש הררי מתפתל", from: "אל הצימר" }, addr: CABIN_ADDR,
       x: "הצ'ק-אין מ-15:00 ולא מ-14:30. כניסה עצמית עם קוד, הקוד במייל של Airbnb." },
     { t: "15:30", n: "Gatlinburg Parkway", ll: P.parkway, i: "🎄", drive: true, leg: { dr: "10-15 דק'", mi: "כביש הררי מתפתל", from: "מהצימר" }, addr: "Parkway, Gatlinburg, TN 37738",
       x: "הליכה ברחוב הראשי: חנויות, אורות חג, קפה, שוקולד ומתוקים. חלק מהמקומות סגורים היום." },
     { t: "17:00", n: "ארוחת ערב, Calhoun's Gatlinburg", ll: P.calhouns, i: "🍖", drive: true, addr: "Calhoun's, 1004 Parkway, Gatlinburg, TN 37738",
       x: "לפי מדריך החג המקומי פתוח היום 11:00-21:30. להתקשר מראש, 865-436-4100, אתם 9." },
     { t: "19:00", n: "חזרה לצימר", ll: P.cabin, i: "🌙", drive: true, leg: { dr: "10-15 דק'", mi: "כביש הררי מתפתל", from: "אל הצימר" }, addr: CABIN_ADDR, x: "ג'קוזי וחדר משחקים. הלילה סביב מינוס 4, לנהוג לאט בעליות." }
   ],
   opt: [
     { n: "Gatlinburg Space Needle", ll: [35.7105, -83.5190], i: "🗼", tag: "על ה-Parkway", addr: "Gatlinburg Space Needle, 115 Historic Nature Trail, Gatlinburg, TN 37738", noUber: true,
       x: "מגדל תצפית במרכז העיירה, עם מעלית ונוף לאורות.", f: "לא אימתתי שעות ליום החג." }
   ],
   optBase: { ll: P.parkway, n: "מה-Parkway" },
   alerts: [
     { lvl: "warn", t: "<b>היום חג המולד.</b> רוב הסופרים סגורים. לקנות חטיפים ומים בשדה או בתחנת דלק, ולהשאיר את הקניות הגדולות למחר." },
     { lvl: "warn", t: "<b>הערב ארוחה רק במקום שאישר בטלפון.</b> יש מעט מטבחים פתוחים והתורים ארוכים. חלופות בלשונית אוכל." },
     A_ROAD
   ],
   prep: "לקנות הערב באינטרנט כרטיסים ל-Anakeesta ול-Comedy Barn, ולבחור אם ההופעה בשבת או בראשון.",
   planB: "<b>אם אין מקום ב-Calhoun's:</b> Howard's ב-976 Parkway (13:00-22:00) או Smoky Mountain Brewery ב-1004 Parkway (11:00-22:00).<br><b>אם הטיסה מתעכבת עוד:</b> קודם צ'ק-אין וארוחה, ואת ה-Parkway עושים מחר אחרי Anakeesta.",
   items: [
     { time: "11:00-21:30", k: "act", kind: "שעות חג", title: "Calhoun's Gatlinburg", sub: "Sevier County Digest, דצמבר 2026.", phone: "865-436-4100", addr: "1004 Parkway, Gatlinburg, TN 37738" },
     { time: "13:00-22:00", k: "act", kind: "שעות חג", title: "Howard's Restaurant", sub: "Sevier County Digest, דצמבר 2026.", phone: "865-436-3600", addr: "976 Parkway, Gatlinburg, TN 37738" },
     { time: "11:00-22:00", k: "act", kind: "שעות חג", title: "Smoky Mountain Brewery", sub: "Sevier County Digest, דצמבר 2026.", phone: "865-436-4200", addr: "1004 Parkway, Gatlinburg, TN 37738" }
   ],
   events: [
     { n: "אורות החג על ה-Parkway", w: "Gatlinburg", t: "כל ערב", x: "כל הרחוב הראשי מואר. הכי יפה אחרי 17:30, כשחשוך." },
     { n: "Comedy Barn Christmas Show", w: "Pigeon Forge", t: "היום 19:00", x: "מופע גם בערב החג, אם יש כוח." }
   ],
   eventsNote: "נבדק ב-25.12.2026." },

 { d: "2026-12-26", dow: "שבת", scene: "mountains", mode: "car", wx: ["gat", "gap"], title: "הרי הסמוקי ואנאקיסטה", sleep: "הצימר בגטלינבורג 🏡",
   stops: [
     { t: "08:30", n: "ארוחת בוקר, Pancake Pantry", ll: P.parkway, i: "🥞", drive: true, addr: "Pancake Pantry, 628 Parkway, Gatlinburg, TN 37738",
       x: "בית הפנקייקים הוותיק של העיירה. לא מקבלים הזמנות, אז להגיע מוקדם. אפשר גם לאכול בצימר." },
     { t: "10:00", n: "Sugarlands Visitor Center", ll: P.sug, i: "🐻", drive: true, addr: "Sugarlands Visitor Center, 1420 Fighting Creek Gap Rd, Gatlinburg, TN 37738",
       x: "תצוגות על החיות והטבע, וכאן שואלים את הריינג'רים אם הכביש למעלה פתוח. קונים תג חניה לכל רכב." },
     { t: "10:45", n: "Newfound Gap", ll: P.gap, i: "🏔️", drive: true, addr: "Newfound Gap, US-441, Gatlinburg, TN 37738",
       leg: { dr: "30-40 דק' בלי עצירות", mi: "כ-13 מייל", from: "מ-Sugarlands" }, x: "רק אם הכביש פתוח. עוצרים בתצפיות בדרך. למעלה עומדים על הגבול בין טנסי לצפון קרוליינה." },
     { t: "12:30", n: "ארוחת צהריים", ll: P.parkway, i: "🍔", drive: true, addr: "Parkway, Gatlinburg, TN 37738",
       leg: { dr: "35-45 דק'", mi: "כ-15 מייל", from: "מ-Newfound Gap" }, x: "בגטלינבורג. בפארק אין מסעדות." },
     { t: "13:30", n: "מנוחה בצימר", ll: P.cabin, i: "🛋️", drive: true, leg: { dr: "10-15 דק'", mi: "כביש הררי מתפתל", from: "אל הצימר" }, addr: CABIN_ADDR, x: "שעה וחצי מנוחה. מי שלא עייף יכול להקדים ל-Anakeesta." },
     { t: "15:00", n: "Anakeesta", ll: P.anak, i: "🚡", drive: true, leg: { dr: "10-15 דק'", mi: "כביש הררי מתפתל", from: "מהצימר" }, addr: "Anakeesta, 576 Parkway, Gatlinburg, TN 37738",
       x: "רכבל להר, גשרים תלויים, מגדל תצפית ואורות חג. השקיעה סביב 17:30, להישאר עד שנדלקים האורות." },
     { t: "18:30", n: "ארוחת ערב בגטלינבורג", ll: P.parkway, i: "🍽️", drive: true, addr: "Parkway, Gatlinburg, TN 37738", x: "מוצאי חג ושבת, עמוס מאוד. להזמין שולחן ל-9 מראש." }
   ],
   opt: [
     { n: "Comedy Barn, שבת 19:00", ll: P.barn, i: "🎭", tag: "במקום ראשון בערב", addr: "Comedy Barn Theater, 2775 Parkway, Pigeon Forge, TN 37863", noUber: true,
       x: "היום יש הופעות ב-16:00 וב-19:00. כך לא נוהגים מחר בלילה בשלג.", f: "צריך להקדים את Anakeesta ל-13:00 ולצאת ב-17:00." },
     { n: "The Island בלילה", ll: P.island, i: "⛲", tag: "אחרי Comedy Barn", addr: "The Island, 131 The Island Dr, Pigeon Forge, TN 37863", noUber: true,
       x: "מופע המזרקה של חג המולד מתקיים רק בערב, מ-17:00 בכל שעה עגולה.", f: "ביום שני אתם שם רק בצהריים." }
   ],
   optBase: { ll: P.anak, n: "מ-Anakeesta" },
   alerts: [
     A_ROAD,
     { lvl: "warn", t: "<b>מומלץ: Comedy Barn היום ב-19:00 במקום מחר.</b> מחר בלילה צפוי שלג. ההחלטה שלכם, ולפי הכרטיסים שנשארו." },
     { lvl: "warn", t: "<b>תג חניה לכל רכב</b> אם עוצרים בפארק ליותר מ-15 דקות. קונים במרכז המבקרים או במכונה." },
     { lvl: "good", t: "<b>זה היום היבש ביותר בטיול.</b> עושים בו את כל מה שבחוץ." }
   ],
   prep: "מעילים, כובעים וכפפות ברכב. למלא דלק לפני הפארק, אין בו תחנות דלק. להוריד מפה לטלפון, הקליטה למעלה חלשה.",
   planB: "<b>אם הכביש סגור:</b> נשארים ב-Sugarlands עד 11:15, אוכלים מוקדם ועולים ל-Anakeesta כבר ב-13:00.<br><b>אם הרוח חזקה:</b> ייתכן שהרכבל והגשרים ב-Anakeesta ייסגרו. להתקשר לפני, 865-325-2400.",
   items: [
     { time: "9:00-16:30", k: "act", kind: "שעות פתיחה", title: "Sugarlands Visitor Center", sub: "שעות חורף לפי עלון קודם של הפארק. לא אימתתי ל-2026.", addr: "1420 Fighting Creek Gap Rd, Gatlinburg, TN 37738" },
     { time: "מ-09:00", k: "act", kind: "שעות פתיחה", title: "Anakeesta", sub: "לפי אתרי הכרטיסים 09:00-22:00 בשבת. לבדוק באתר.", phone: "865-325-2400", addr: "576 Parkway, Gatlinburg, TN 37738" },
     { time: "16:00, 19:00", k: "act", kind: "הופעות", title: "Comedy Barn", sub: "לפי Vacations Made Easy.", phone: "865-428-5222", addr: "2775 Parkway, Pigeon Forge, TN 37863" }
   ],
   events: [
     { n: "Country Christmas Jubilee", w: "Anakeesta, Black Bear Village", t: "10:45, 11:45, 12:45, 13:45, 14:45", x: "מופע חג על הבמה. נגמר לפני 15:00, אז רואים אותו רק אם מקדימים." },
     { n: "Toyland Tales", w: "Anakeesta, Stone Village", t: "בדרך כלל 12:00, 13:15, 14:30, 15:45, 17:00", x: "אלפים שרים ורוקדים. לא אימתתי את השעות ל-26.12." }
   ],
   eventsNote: "נבדק ב-25.12.2026 באתר Anakeesta." },

 { d: "2026-12-27", dow: "ראשון", scene: "aquarium", mode: "car", wx: ["gat", "pf"], title: "יום גשום: אקווריום, קוסמים וקומדיה", sleep: "הצימר, לילה אחרון 🏡",
   stops: [
     { t: "08:30", n: "ארוחת בוקר", ll: P.cabin, i: "🍳", drive: true, addr: CABIN_ADDR, x: "בצימר, או ב-Log Cabin Pancake House בעיירה." },
     { t: "09:30", n: "Ripley's Aquarium of the Smokies", ll: P.aqua, i: "🦈", drive: true, leg: { dr: "10-15 דק'", mi: "כביש הררי מתפתל", from: "מהצימר" }, addr: "Ripley's Aquarium of the Smokies, 88 River Rd, Gatlinburg, TN 37738",
       x: "10:30 האכלת פינגווינים, 11:00 מופע טריגונים, 12:00 מופע שונית. מצעד הפינגווינים ב-13:15." },
     { t: "12:00", n: "ארוחת צהריים, ראשון", ll: P.parkway, i: "🍕", drive: true, addr: "Parkway, Gatlinburg, TN 37738", x: "ליד האקווריום. מי שרוצה את מצעד הפינגווינים נשאר עד 13:30." },
     { t: "13:30", n: "MagiQuest", ll: P.magi, i: "🪄", drive: true, addr: "MagiQuest, 2491 Parkway, Pigeon Forge, TN 37863",
       x: "משחק הרפתקה עם שרביטים בתוך טירה, מבוך מראות ומיני גולף מקורה. לכל האטרקציות צריך 3 עד 3.5 שעות." },
     { t: "15:30", n: "חזרה ומנוחה", ll: P.cabin, i: "🛋️", drive: true, leg: { dr: "30-40 דק'", mi: "כ-10 מייל", from: "אל הצימר" }, addr: CABIN_ADDR, x: "לפי התוכנית. אם הכבישים מחליקים, עדיף להישאר ב-Pigeon Forge עד ההופעה." },
     { t: "18:15", n: "Comedy Barn", ll: P.barn, i: "🎭", drive: true, leg: { dr: "30-40 דק'", mi: "כ-10 מייל", from: "מהצימר" }, addr: "Comedy Barn Theater, 2775 Parkway, Pigeon Forge, TN 37863",
       x: "ההופעה ב-19:00, להגיע 45 דקות לפני. כשעתיים. לא מגישים ארוחת ערב, רק חטיפים." }
   ],
   opt: [
     { n: "Rainforest Adventures", ll: [35.8520, -83.5680], i: "🦜", tag: "במקום MagiQuest", addr: "Rainforest Adventures, 109 NASCAR Dr, Sevierville, TN 37862", noUber: true,
       x: "גן חיות קטן עם זוחלים, תוכים וקופים.", f: "לא הכל מקורה, פחות מתאים לגשם." },
     { n: "The Old Mill", ll: P.oldmill, i: "🌽", tag: "ערב לפני ההופעה", addr: "The Old Mill Restaurant, 175 Old Mill Ave, Pigeon Forge, TN 37863", noUber: true,
       x: "אוכל דרומי ליד טחנת מים היסטורית.", f: "יש תורים, להגיע עד 16:30." }
   ],
   optBase: { ll: P.magi, n: "מ-MagiQuest" },
   alerts: [
     { lvl: "warn", t: "<b>צפוי גשם קפוא ביום ושלג בלילה.</b> הצימר בהר והעלייה עלולה להחליק. לבדוק תחזית ב-15:00 ולהחליט אם יוצאים בערב." },
     { lvl: "warn", t: "<b>אם נשארים עם Comedy Barn היום:</b> לא לחזור לצימר באמצע. MagiQuest עד 16:30, ארוחת ערב ב-Pigeon Forge ומשם להופעה." },
     { lvl: "good", t: "<b>הכל היום בתוך מבנים.</b> אותו שרביט של MagiQuest נשאר של הילד." }
   ],
   prep: "לקנות כרטיסים לאקווריום באינטרנט. בערב לארוז, מחר צ'ק-אאוט עד 11:00.",
   planB: "<b>אם הכבישים קפואים:</b> נשארים בגטלינבורג. אקווריום ארוך עד 14:00, ואז ג'קוזי וחדר המשחקים בצימר.<br><b>אם Comedy Barn מתבטל:</b> להתקשר ל-865-428-5222 ולבקש החזר.",
   items: [
     { time: "מ-09:00", k: "act", kind: "שעות פתיחה", title: "Ripley's Aquarium", sub: "לפי אתרי הכרטיסים 09:00-22:00 בראשון.", addr: "88 River Rd, Gatlinburg, TN 37738" },
     { time: "כניסה עד שעה לפני הסגירה", k: "act", kind: "שעות פתיחה", title: "MagiQuest", sub: "ב-23.12 היה פתוח 09:00-22:00. שעות 27.12 לא אומתו.", phone: "865-686-5586", addr: "2491 Parkway, Pigeon Forge, TN 37863" },
     { time: "19:00", k: "act", kind: "הופעה", title: "Comedy Barn", sub: "הופעה אחת ביום ראשון.", phone: "865-428-5222", addr: "2775 Parkway, Pigeon Forge, TN 37863" }
   ],
   events: [
     { n: "האכלת פינגווינים", w: "Ripley's Aquarium", t: "10:30, 14:30", x: "לוח המופעים הרשמי ל-27.12." },
     { n: "מצעד הפינגווינים", w: "Ripley's Aquarium", t: "13:15", x: "הפינגווינים יוצאים לטייל בין המבקרים." },
     { n: "מופע השונית", w: "Ripley's Aquarium", t: "12:00, 16:00", x: "צוללן במים עם הדגים." }
   ],
   eventsNote: "נבדק ב-25.12.2026 באתר Ripley's." },

 { d: "2026-12-28", dow: "שני", scene: "wheel", mode: "car", wx: ["pf"], title: "The Island וטסים הביתה", sleep: "בבית 🏠",
   stops: [
     { t: "08:30", n: "ארוחת בוקר ואריזה", ll: P.cabin, i: "🧳", drive: true, addr: CABIN_ADDR, x: "לבדוק ארונות, מטענים, חדר המשחקים והג'קוזי." },
     { t: "10:15", n: "צ'ק-אאוט", ll: P.cabin, i: "🔑", drive: true, addr: CABIN_ADDR, x: "חובה עד 11:00. להעמיס את הרכבים ולצאת ב-10:30. אם ירד שלג בלילה, להתחיל מוקדם יותר." },
     { t: "11:00", n: "The Island in Pigeon Forge", ll: P.island, i: "🎡", drive: true, leg: { dr: "30-40 דק'", mi: "כ-10 מייל", from: "מהצימר" }, addr: "The Island in Pigeon Forge, 131 The Island Dr, Pigeon Forge, TN 37863",
       x: "גלגל ענק, חנויות, מתקנים ומזרקה. כניסה וחניה חינם. פתוח מ-10:00." },
     { t: "13:00", n: "צהריים ב-The Island", ll: P.island, i: "🍔", drive: true, addr: "The Island in Pigeon Forge, 131 The Island Dr, Pigeon Forge, TN 37863", x: "ואחר כך זמן חופשי לקניות ולקפה עד 15:30." },
     { t: "16:00", n: "יציאה לשדה התעופה", ll: P.island, i: "🚙", drive: true, addr: TYS_ADDR, x: "לכל המאוחר. למלא דלק ליד השדה לפני ההחזרה." },
     { t: "17:15", n: "החזרת הרכבים", ll: P.tys, i: "🔁", drive: true, addr: TYS_ADDR, leg: { dr: "65-90 דק'", mi: "כ-38 מייל", from: "מ-The Island" },
       x: "שני הרכבים מוזמנים עד 18:00. Allegiant ממליצה להגיע שעתיים לפני הטיסה." },
     { t: "20:34", n: "Allegiant 2143 ל-FLL", ll: P.tys, i: "🛫", drive: true, addr: TYS_ADDR, x: "לפי ההזמנה המראה ב-20:34 ולא ב-20:00, נחיתה ב-22:37. דלתות נסגרות 15 דקות לפני." }
   ],
   opt: [
     { n: "The Old Mill, שני", ll: P.oldmill, i: "🌽", tag: "5 דקות מ-The Island", addr: "The Old Mill, 175 Old Mill Ave, Pigeon Forge, TN 37863", noUber: true,
       x: "טחנת מים היסטורית שעדיין טוחנת קמח, עם חנויות ומסעדה.", f: "עצירה של חצי שעה, או צהריים במקום The Island." }
   ],
   optBase: { ll: P.island, n: "מ-The Island" },
   alerts: [
     { lvl: "warn", t: "<b>הטיסה ב-20:34 לפי אישור ההזמנה.</b> לבדוק בבוקר באפליקציה של Allegiant שהשעה לא השתנתה." },
     { lvl: "warn", t: "<b>הרכבים חוזרים עד 18:00.</b> לא לדחות את היציאה מ-The Island אחרי 16:00." },
     { lvl: "good", t: "<b>המזרקה:</b> מופע חג המולד מתחיל רק ב-17:00, אחרי שתצאו. ביום ייתכנו מופעים רגילים." }
   ],
   prep: "צ'ק-אין ל-Allegiant באפליקציה, נפתח 24 שעות לפני. כרטיסי עלייה של כל ה-9 בטלפון.",
   planB: "<b>אם יורד גשם או קר:</b> הגלגל סגור ומחומם, ויש חנויות ומסעדות מקורות.<br><b>אם הכבישים קפואים בבוקר:</b> מבקשים מהמארח צ'ק-אאוט מאוחר ונוסעים ישר לשדה.",
   items: [
     { time: "10:00-23:00", k: "act", kind: "שעות פתיחה", title: "The Island", sub: "מתקנים וחנויות ב-28.12, לפי אתר The Island.", addr: "131 The Island Dr, Pigeon Forge, TN 37863" },
     { time: "20:34", k: "act", kind: "טיסה", title: "Allegiant 2143", sub: "TYS 20:34 ← FLL 22:37.", note: "מספר ההזמנה במייל של מור, לא באפליקציה." }
   ],
   events: [ { n: "Winterfest", w: "The Island", t: "מופעי מזרקה מ-17:00", x: "עץ חג בגובה 40 רגל שנכנסים לתוכו פתוח גם ביום." } ],
   eventsNote: "נבדק ב-25.12.2026 באתר The Island." }
];

/* Weather */
const LOCS = { gat: { n: "גטלינבורג", ll: [35.7143, -83.5102] }, gap: { n: "Newfound Gap, למעלה בהר", ll: P.gap }, pf: { n: "Pigeon Forge", ll: [35.7884, -83.5543] } };
const WXTIP = {
  "2026-12-25|gat": "הערב קפוא ויש רוח. מעיל, כובע וכפפות ל-Parkway.",
  "2026-12-26|gat": "היום הכי יבש. ב-Anakeesta קר יותר מאשר ברחוב, ובערב יורד מתחת לאפס.",
  "2026-12-26|gap": "למעלה קר בהרבה מאשר בעיירה, עם רוח ושלג על הקרקע.",
  "2026-12-27|gat": "גשם קפוא ביום ושלג בלילה. לנהוג לאט.",
  "2026-12-28|pf": "קר ויבש. בבוקר ייתכן קרח על הכביש."
};
/* Forecast from 25.12.2026 09:20, shown until the live forecast loads */
const WXSTATIC = {
  "2026-12-25|gat": { c: 0, hi: 3, lo: -4, p: 0, est: true }, "2026-12-26|gat": { c: 3, hi: 10, lo: -3, p: 10, est: true },
  "2026-12-27|gat": { c: 67, hi: 4, lo: 1, p: 70, est: true }, "2026-12-27|pf": { c: 67, hi: 4, lo: 1, p: 70, est: true },
  "2026-12-28|pf": { c: 3, hi: 4, lo: -1, p: 10, est: true }
};

const PACK = ["מעיל חם לכל אחד", "כובעים, כפפות וצעיפים", "שכבות וגרביים חמות", "נעליים סגורות עם סוליה שלא מחליקה", "בגדי ים לג'קוזי", "פיג'מות חמות", "מטריות קטנות",
  "רישיון וכרטיס אשראי לכל נהג", "מושב או בוסטר לילדים", "מטען לרכב וסוללה ניידת", "מים וחטיפים לרכב", "תרופות קבועות", "תעודות מזהות לטיסה", "אפליקציית Allegiant עם צ'ק-אין", "מפה של הפארק להורדה בלי קליטה"];

const BOOKED = [
  { k: "stay", kind: "לינה · 3 לילות", t: "Grand Ole Chalet, Gatlinburg", sub: "צימר שלם ל-9 אנשים, עם ג'קוזי וחדר משחקים. מארחים: Mountain Laurel Chalets.", addr: CABIN || "", phone: "865-436-5277",
    facts: [["צ'ק-אין", "שישי 25.12, מ-15:00, כניסה עצמית"], ["צ'ק-אאוט", "שני 28.12, עד 11:00"], ["תקלה בכניסה", "להתקשר למארחים, יש מענה גם אחרי שעות המשרד"]],
    note: CABIN ? "הכתובת שמורה רק בטלפון הזה. קוד הדלת וה-WiFi במייל של Airbnb." : "הכתובת, קוד הדלת וה-WiFi במייל של Airbnb. לכפתור ניווט לצימר פותחים את הקישור המשפחתי." },
  { k: "flight", kind: "טיסה הלוך", t: "Allegiant 2150 · FLL ← TYS", sub: "שישי 25.12, 09:10 ← 11:09 (שעות מעודכנות).", facts: [["כבודה", "תיק אישי וטרולי אחד לכל נוסע"]] },
  { k: "flight", kind: "טיסה חזור", t: "Allegiant 2143 · TYS ← FLL", sub: "שני 28.12, 20:34 ← 22:37.", facts: [["כבודה", "תיק אישי וטרולי אחד לכל נוסע"], ["מסירת מזוודות", "עד 45 דקות לפני"]], u: "https://www.allegiantair.com/my-trips/", ul: "Allegiant" },
  { k: "act", kind: "רכב 1 · Hertz", t: "Ford Expedition או דומה", sub: "7 מקומות. שדה התעופה TYS.", facts: [["איסוף", "25.12, 11:00"], ["החזרה", "28.12, 18:00"], ["בדלפק", "רישיון וכרטיס אשראי על שם הנהג"]] },
  { k: "act", kind: "רכב 2 · Hertz", t: "Nissan Rogue או דומה", sub: "5 מקומות. שדה התעופה TYS.", facts: [["איסוף", "25.12, 11:00"], ["החזרה", "28.12, 18:00"], ["בדלפק", "רישיון וכרטיס אשראי על שם הנהגת"]] }
];
const BOOK = [
  { id: "bk-cal", t: "ארוחת ערב היום ל-9, Calhoun's", x: "להתקשר ל-865-436-4100 ולשאול על זמן המתנה.", u: "tel:8654364100" },
  { id: "bk-anak", t: "Anakeesta, שבת 26.12", x: "מחיר התחלתי מראש: מבוגר $39.99, גיל 4-11 $27.99, גיל 65 ומעלה $34.99. ייתכן יקר יותר בחג.", u: "https://anakeesta.com/" },
  { id: "bk-barn", t: "Comedy Barn, שבת או ראשון 19:00", x: "מומלץ שבת, בגלל השלג הצפוי בראשון בלילה.", u: "https://comedybarn.com/" },
  { id: "bk-park", t: "תג חניה לפארק, לכל רכב", x: "אפשר לקנות גם במרכז המבקרים בשבת בבוקר.", u: "https://www.nps.gov/grsm/planyourvisit/fees.htm" },
  { id: "bk-aqua", t: "Ripley's Aquarium, ראשון 27.12", x: "כ-$50 למבוגר ו-$32 לילד בגיל 6-11. קצת זול יותר באינטרנט.", u: "https://www.ripleys.com/attractions/ripleys-aquarium-of-the-smokies" },
  { id: "bk-magi", t: "MagiQuest, ראשון 27.12", x: "לבדוק שעות ולבחור חבילה משולבת.", u: "https://www.magiquestpf.com/pricing/" },
  { id: "bk-g4", t: "צ'ק-אין לטיסה חזור", x: "נפתח ביום ראשון ב-20:34.", u: "https://www.allegiantair.com/my-trips/" }
];
