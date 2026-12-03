/* Trip data: one day in Downtown Miami and Brickell, Thursday 3.12.2026.
   The car stays in the Bayside Marketplace Garage all day. Every hop between stops is by Uber.
   Times, distances, parking prices and ride times are estimates and are labeled as such in the app.
   Stop fields: t time, n name (English, searchable in Google Maps), ll coords, i icon, x short note,
   addr full address (for Uber and Google Maps), uber true = the hop to this stop is by Uber,
   drive true = the hop is by our own car, leg = fixed leg text when coords are not enough. */

const ALERTS = [
  { lvl: "good", t: "<b>הרכב נשאר כל היום בחניון Bayside.</b> כל המעברים בין התחנות ב-Uber, עם כפתור שפותח את האפליקציה עם היעד. הסדר הולך מצפון לדרום בלי לחזור אחורה: Bayside, Flagler, הנהר, Brickell City Centre ו-Mary Brickell Village." },
  { lvl: "warn", t: "<b>לבדוק לפני היציאה:</b> שעות Marshalls ו-Ross ביום חמישי לא אומתו. שעות הפתיחה של Skyviews ביום חמישי סותרות במקורות (13:00 או 14:00). שעות Bayside ו-Brickell City Centre נלקחו מהאתרים הרשמיים." },
  { lvl: "warn", t: "<b>כל הזמנים והמרחקים הם הערכה.</b> זמני ה-Uber לא כוללים המתנה לנהג ופקקים. את המחיר רואים באפליקציה לפני האישור." }
];

const P = {
  home: [26.0573, -80.2717], garage: [25.7779, -80.1880], bayside: [25.7785, -80.1868], canita: [25.7790, -80.1863],
  marshalls: [25.7743, -80.1893], circle: [25.7700, -80.1883], bcc: [25.7672, -80.1934], mbv: [25.7652, -80.1937],
  iq: [25.7781, -80.1862], sky: [25.7772, -80.1866], ross: [25.7743, -80.1932], midtown: [25.8077, -80.1956]
};
const HOME_ADDR = "Cooper City, FL";
const GARAGE_ADDR = "Bayside Marketplace Garage, 401 Biscayne Blvd, Miami, FL 33132";

const DAYS = [
 { d: "2026-12-03", dow: "חמישי", scene: "mia", wx: ["mia"], title: "יום ב-Bayside, Flagler ו-Brickell", sleep: "בבית, Cooper City 🏠",
   stops: [
     { t: "11:50", n: "Bayside Marketplace Garage", ll: P.garage, i: "🅿️", drive: true, addr: GARAGE_ADDR,
       leg: { dr: "50-70 דק' נסיעה", mi: "כ-27 מייל", from: "מהבית ב-Cooper City" },
       x: "יוצאים מהבית ב-10:45. חונים פעם אחת לכל היום (כ-$16-30 ב-SpotHero, הערכה)." },
     { t: "12:00", n: "Bayside Marketplace והמרינה", ll: P.bayside, i: "🛥️", addr: "Bayside Marketplace, 401 Biscayne Blvd, Miami, FL 33132",
       x: "סיבוב איטי לאורך המרינה. פתוח היום 10:00-22:00." },
     { t: "12:45", n: "La Cañita", ll: P.canita, i: "🍽️", addr: "La Cañita, 401 Biscayne Blvd, Miami, FL 33132",
       x: "ארוחת צהריים על הדק מעל המרינה. חלופות: Sanguich de Miami, Kuba on the Bay." },
     { t: "14:30", n: "Marshalls Downtown", ll: P.marshalls, i: "🛍️", uber: true, addr: "255 E Flagler St, Miami, FL 33131",
       x: "Uber ב-14:20 מהכניסה ב-Biscayne Blvd. בגדי ילדים, כ-75 דקות." },
     { t: "16:10", n: "Miami Circle Park והנהר", ll: P.circle, i: "🌅", uber: true, addr: "Miami Circle, 401 Brickell Ave, Miami, FL 33131",
       x: "Uber ב-15:55. טיילת הנהר ושעת הזהב, השקיעה בסביבות 17:30 (הערכה)." },
     { t: "17:00", n: "Brickell City Centre", ll: P.bcc, i: "🛍️", uber: true, addr: "Brickell City Centre, 701 S Miami Ave, Miami, FL 33131",
       x: "Uber ב-16:55. פתוח 11:00-21:00. H&M ילדים, Zara וגלידה." },
     { t: "18:30", n: "Mary Brickell Village", ll: P.mbv, i: "🍦", uber: true, addr: "Mary Brickell Village, 900 S Miami Ave, Miami, FL 33130",
       x: "Uber ב-18:15. קינוח, קפה או ארוחה קלה." },
     { t: "19:45", n: "חזרה לחניון Bayside", ll: P.garage, i: "🅿️", uber: true, addr: GARAGE_ADDR,
       x: "Uber ב-19:30. להציג את כרטיס החניה ביציאה." },
     { t: "21:00", n: "הביתה ל-Cooper City", ll: P.home, i: "🏠", drive: true, addr: HOME_ADDR,
       leg: { dr: "50-70 דק' נסיעה", mi: "כ-27 מייל", from: "מהחניון ב-Bayside" },
       x: "יוצאים מהחניון ב-20:00, מגיעים בסביבות 21:00 (הערכה)." }
   ],
   opt: [
     { n: "Island Queen: Millionaire's Row Cruise", ll: P.iq, i: "⛴️", tag: "90 דקות", addr: "Island Queen Cruises, 401 Biscayne Blvd, Miami, FL 33132",
       x: "שייט עם הסבר באנגלית ובספרדית ליד Star Island, Fisher Island, הנמל וקו הרקיע. יוצא מ-Bayside כל שעה עגולה, 11:00-19:00.",
       f: "מבוגר $35, ילד 4-12 $25. הכרטיס תקף רק לשעה שנקנתה. אם בוחרים בו, לצאת ב-13:00 ולוותר על טיילת הנהר." },
     { n: "Skyviews Miami Observation Wheel", ll: P.sky, i: "🎡", tag: "15 דקות", addr: "Skyviews Miami, 401 Biscayne Blvd, Miami, FL 33132",
       x: "גלגל ענק עם 42 תאים סגורים וממוזגים מעל Bayside. סיבוב של 12-15 דקות.",
       f: "מבוגר $24, ילד 5-11 $19, מתחת לגיל 4 חינם. שעת הפתיחה ביום חמישי לא ברורה (13:00 או 14:00), לבדוק." },
     { n: "Ross Dress for Less, Flagler", ll: P.ross, i: "🛍️", tag: "קניות נוספות", addr: "Ross Dress for Less, 22 E Flagler St, Miami, FL 33131",
       x: "חנות הנחות בבניין ההיסטורי של Burdines, 4 רחובות מערבה מ-Marshalls. אם המבחר לא הספיק.",
       f: "מוסיף כ-45 דקות. אחר כך Uber ישר לנהר. השעות לא אומתו." },
     { n: "The Shops at Midtown Miami", ll: P.midtown, i: "🏬", tag: "לא במסלול", addr: "The Shops at Midtown Miami, 3401 N Miami Ave, Miami, FL 33127",
       x: "מתחם קניות גדול צפונית ל-Downtown. רק אם הקניות הן העיקר.",
       f: "לא אימתתי אילו חנויות ילדים יש שם." }
   ],
   prep: "לפני היציאה: להזמין חניה ב-SpotHero, לוודא שאפליקציית Uber מחוברת לכרטיס אשראי, ולבדוק את שעות Marshalls.",
   planB: "<b>אם יורד גשם:</b> Brickell City Centre מקורה בגגון ענק, ו-Bayside מקורה ברובו. מוותרים על טיילת הנהר ונוסעים מ-Marshalls ישר ל-Brickell City Centre.<br><b>אם מתעייפים:</b> הראשון לוותר עליו הוא טיילת הנהר, והשני Mary Brickell Village. אפשר לשבת לקינוח כבר ב-Brickell City Centre ולחזור משם.",
   items: [
     { time: "11:50", k: "stay", kind: "חניה לכל היום", title: "Bayside Marketplace Garage", sub: "401 Biscayne Blvd, Miami, FL 33132",
       addr: GARAGE_ADDR, phone: "305-577-3344",
       facts: [["מחיר", "כ-$16-30 ליום (הערכה לפי SpotHero)"], ["הזמנה", "אפשר מראש ב-SpotHero, ואפשר גם בלי"], ["טלפון", "משרד Bayside"]],
       note: "לצלם את הקומה והסימון של החניה. לשמור את הכרטיס עד היציאה בערב." },
     { time: "10:00-22:00", k: "act", kind: "שעות פתיחה", title: "Bayside Marketplace", sub: "שני עד חמישי 10:00-22:00, שישי ושבת 10:00-23:00, ראשון 11:00-21:00 (אתר רשמי).",
       note: "מסעדות ובתי קפה לפעמים בשעות אחרות." },
     { time: "11:00-21:00", k: "act", kind: "שעות פתיחה", title: "Brickell City Centre", sub: "שני עד שבת 11:00-21:00, ראשון 11:00-19:00 (אתר Simon).", phone: "305-676-9480",
       facts: [["H&M", "Level 2, North Block, Suite 281"], ["Zara", "שתי קומות, מחלקת ילדים לא אומתה"], ["Häagen-Dazs", "East Block 354, Level 3"]] }
   ],
   events: [
     { n: "אורות החג ב-Flagler Street", w: "Downtown Miami, Flagler Street", t: "נדלקו ב-20.11.2026", x: "אירוע חינמי של Miami DDA. הקישוטים לאורך הרחוב, בדרך ל-Marshalls." },
     { n: "קישוטי חג ב-Bayside", w: "Bayside Marketplace", t: "עונת החגים", x: "לפי Axios מ-24.11 הקישוטים כבר עלו ומוזיקת חג מתנגנת בקניון." }
   ],
   eventsNote: "נבדק ב-3.12.2026. לא נמצא אירוע מיוחד לתאריך הזה. Bayfront Park Holiday Village ו-Santa ב-Brickell City Centre לא אומתו ל-2026, ולכן לא מופיעים." }
];

/* Weather */
const LOCS = { mia: { n: "מיאמי", ll: [25.77, -80.19] } };
const WXTIP = { "2026-12-03|mia": "בערב ליד המים יש רוח. כדאי שכבה דקה אחרי 17:00." };
/* Seasonal estimate only, until the live forecast loads */
const WXSTATIC = { "2026-12-03|mia": { c: 1, hi: 26, lo: 19, p: 10, est: true } };

const PACK = ["כרטיס אשראי שמחובר ל-Uber", "אפליקציית Uber מעודכנת ומחוברת", "הזמנת החניה ב-SpotHero (צילום מסך)", "טלפונים טעונים וסוללה ניידת",
  "בקבוקי מים", "כובע, משקפי שמש וקרם הגנה", "שכבה דקה לערב ליד המים", "נעליים נוחות להליכה", "תרופות קבועות", "שקית לקניות", "רשימת מידות של הילדים"];
