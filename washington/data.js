/* Trip data: Washington DC, Friday 18.12 to Monday 21.12.2026. 7 travelers: Chai, Mor, Maor, Rom, Adam, Yaakov and Rachel.
   Getting around: Uber (two cars for 7 people) and the Metro, walking on the Mall.
   Hours checked online on 18.12.2026 (official sites where found). Times, distances and ride times are estimates and labeled so.
   Stop fields: t time, n name (English, searchable in Google Maps), ll coords, i icon, x short note, addr full address,
   uber true = the hop to this stop is by Uber, metro = Metro hint, leg = fixed leg text for the long airport rides. */

const ALERTS = [
  { lvl: "warn", t: "<b>אנחנו 7, ו-UberXL לוקח בדרך כלל עד 6 נוסעים.</b> לכן כל נסיעה ארוכה היא 2 רכבים, או רכב אחד ומטרו לחלק מהמשפחה. לבדוק באפליקציה." }
];

const P = {
  hotel: [38.8750, -77.0072], bwi: [39.1774, -76.6684], nats: [38.8730, -77.0074], silver: [38.8752, -77.0078],
  teds: [38.8823, -76.9953], market: [38.8862, -76.9962], capitol: [38.8899, -77.0091], usbg: [38.8881, -77.0129],
  mitsitam: [38.8881, -77.0166], nasm: [38.8882, -77.0199], monument: [38.8895, -77.0353], peoples: [38.8989, -77.0392],
  whitehouse: [38.8995, -77.0366], tree: [38.8950, -77.0360], nmnh: [38.8913, -77.0261], wharf: [38.8790, -77.0257],
  zoo: [38.9296, -77.0498], loc: [38.8887, -77.0047], wwii: [38.8894, -77.0405], lincoln: [38.8893, -77.0502]
};
const HOTEL_ADDR = "Residence Inn Washington Capitol Hill/Navy Yard, 1233 First St SE, Washington, DC 20003";
const P_home = P.hotel;

const DAYS = [
 { d: "2026-12-18", dow: "שישי", scene: "navy", wx: ["dc"], title: "נוחתים, מתמקמים ו-Enchant", sleep: "Residence Inn, Navy Yard 🏨",
   stops: [
     { t: "12:24", n: "BWI Airport", ll: P.bwi, i: "✈️", addr: "BWI Thurgood Marshall Airport, Baltimore, MD 21240",
       x: "נוחתים ב-Frontier F9 1028. יוצאים מאולם הנוסעים המגיעים לנקודת האיסוף של Uber." },
     { t: "13:45", n: "Residence Inn Capitol Hill/Navy Yard", ll: P.hotel, i: "🏨", uber: true, addr: HOTEL_ADDR,
       leg: { dr: "45-60 דק' ב-Uber, 2 רכבים", mi: "כ-33 מייל", from: "מ-BWI" },
       x: "הצ'ק-אין מ-16:00. ביקשתם צ'ק-אין מוקדם, והמלון ענה שזה בכפוף לזמינות. אם החדרים לא מוכנים, משאירים מזוודות בקבלה." },
     { t: "14:00", n: "צהריים ומנוחה במלון", ll: P.hotel, i: "🛋️", addr: HOTEL_ADDR,
       x: "בחדרים יש מטבח מאובזר. אפשר להזמין אוכל או לקפוץ ל-Any Day Now או ל-Silver Diner, שניהם ליד." },
     { t: "16:45", n: "Enchant Christmas, Nationals Park", ll: P.nats, i: "🎄", addr: "Nationals Park, 1500 S Capitol St SE, Washington, DC 20003",
       x: "מבוך אורות, שביל החלקה, כפר חג וסנטה. פתוח 16:30-22:30. כ-5 דקות הליכה מהמלון." },
     { t: "19:30", n: "Silver Diner Navy Yard", ll: P.silver, i: "🍔", addr: "Silver Diner, 1250 Half St SE, Washington, DC 20003",
       x: "ארוחת ערב ממש מול האצטדיון. ארוחת בוקר כל היום, המבורגרים ומנות ילדים. פתוח עד מאוחר." },
     { t: "21:00", n: "חזרה למלון", ll: P.hotel, i: "🏨", addr: HOTEL_ADDR,
       x: "מחר יוצאים ב-07:45 לארוחת בוקר." }
   ],
   opt: [
     { n: "The Yards Park ו-Riverwalk", ll: [38.8737, -77.0010], i: "🌊", tag: "10 דקות הליכה", addr: "Yards Park, 355 Water St SE, Washington, DC 20003",
       x: "טיילת על נהר Anacostia עם גשר הולכי רגל מואר. יפה בערב אחרי Enchant.", f: "בחורף קר ונושבת רוח מהנהר. רק אם יש כוח." },
     { n: "Bluejacket", ll: [38.8752, -77.0003], i: "🍺", tag: "ארוחת ערב חלופית", addr: "Bluejacket, 300 Tingey St SE, Washington, DC 20003",
       x: "מבשלת בירה ומסעדה בבניין תעשייתי ישן של המספנה. מתאים לקבוצות.", f: "לא בדקתי תפריט ילדים." }
   ],
   optBase: { ll: P.hotel, n: "מהמלון" },
   alerts: [
     { lvl: "warn", t: "<b>Enchant:</b> כל המכירות סופיות, והאירוע מתקיים בכל מזג אוויר. הכל בחוץ, אז מעילים, כובעים וכפפות לכולם." },
     { lvl: "good", t: "<b>הכל בהליכה:</b> המלון, Nationals Park ו-Silver Diner נמצאים במרחק של כמה דקות אחד מהשני. היום לא צריך Uber אחרי ההגעה." },
     ALERTS[0]
   ],
   prep: "להזמין כבר הערב את הכרטיסים למחר: Air and Space, סיור בקפיטול ו-The People's House. הכל בלשונית הזמנות.",
   planB: "<b>אם החדרים לא מוכנים:</b> משאירים מזוודות בקבלה, אוכלים צהריים ב-Silver Diner, וחוזרים לצ'ק-אין ב-16:00.<br><b>אם קר מאוד או יורד גשם:</b> Enchant מתקיים בכל מזג אוויר. אפשר לקצר את המבוך ולעבור ישר לכפר החג, ולאכול מוקדם יותר.",
   items: [
     { time: "16:30-22:30", k: "act", kind: "שעות פתיחה", title: "Enchant Christmas", sub: "כל יום עד 27.12.2026 (washington.org). כרטיסים לא ניתנים להחזר.", addr: "Nationals Park, 1500 S Capitol St SE, Washington, DC 20003" },
     { time: "07:00-02:00", k: "act", kind: "שעות פתיחה", title: "Silver Diner Navy Yard", sub: "בשישי ובשבת 07:00 עד 02:00 (אתר המסעדה).", phone: "202-536-1599", addr: "1250 Half St SE, Washington, DC 20003" },
     { time: "מ-16:00", k: "act", kind: "צ'ק-אין", title: "Residence Inn Capitol Hill/Navy Yard", sub: "צ'ק-אין מ-16:00, צ'ק-אאוט עד 11:00. ארוחת בוקר כלולה.", phone: "+1 202-770-2800", addr: HOTEL_ADDR }
   ],
   events: [
     { n: "Enchant Christmas", w: "Nationals Park", t: "עד 27.12", x: "חזר ל-Nationals Park לראשונה מאז 2023. הנושא השנה: Night of the Nutcrackers." },
     { n: "ZooLights", w: "National Zoo", t: "גם הערב, 17:00-21:00", x: "אתם הולכים ביום ראשון. אם הלו\"ז ישתנה, הערב פתוח עד 21:00." },
     { n: "National Christmas Tree", w: "The Ellipse", t: "עד 23:00 בשישי", x: "אם יש כוח אחרי Enchant. מתוכנן למחר." }
   ],
   eventsNote: "נבדק ב-18.12.2026 מאתרים רשמיים ומ-washington.org." },

 { d: "2026-12-19", dow: "שבת", scene: "capitol", wx: ["dc"], title: "הקפיטול, מוזיאון החלל והבית הלבן", sleep: "Residence Inn, Navy Yard 🏨",
   stops: [
     { t: "08:00", n: "Ted's Bulletin Capitol Hill", ll: P.teds, i: "🥞", uber: true, addr: "Ted's Bulletin, 505 8th St SE, Washington, DC 20003",
       x: "ארוחת בוקר, פתוח מ-07:00. Pop Tarts ביתיות ולחמניות קינמון. ארוחת הבוקר במלון כלולה, אז זו בחירה." },
     { t: "09:00", n: "Eastern Market", ll: P.market, i: "🧺", addr: "Eastern Market, 225 7th St SE, Washington, DC 20003",
       x: "שוק מקורה מ-1873, רחוב אחד צפונה. בשבת יש בחוץ דוכני אמנים ואיכרים. 15 דקות להסתכל, אם הספקתם." },
     { t: "09:40", n: "U.S. Capitol Visitor Center", ll: P.capitol, i: "🏛️", uber: true, addr: "U.S. Capitol Visitor Center, First St NE, Washington, DC 20515",
       metro: "או 20 דק' הליכה", x: "סיור מודרך של כשעה: הקריפטה, הרוטונדה ו-Statuary Hall. להגיע 20 דקות לפני השעה בכרטיס." },
     { t: "13:55", n: "United States Botanic Garden", ll: P.usbg, i: "🚂", addr: "United States Botanic Garden, 100 Maryland Ave SW, Washington, DC 20001",
       metro: "5 דק' הליכה מהקפיטול", x: "תערוכת החג: רכבות בין 37 דגמים של פארקים לאומיים מחלקי צמחים, ואלפי פוינסטיות. חינם, בלי כרטיסים. כ-45 דקות, ומשם 10 דקות הליכה ל-Air and Space." },
     { t: "14:50", n: "National Air and Space Museum", ll: P.nasm, i: "🚀", addr: "National Air and Space Museum, 650 Jefferson Dr SW, Washington, DC 20560",
       x: "צריך כרטיס חינם בשעה קבועה לכל אחד. אם הכרטיס של 12:00 כבר לא תקף, להזמין באתר כרטיס ל-14:00 או 15:00. נשארים עד כ-16:45, המוזיאון נסגר ב-17:30. ה-Wright Flyer, ה-Spirit of St. Louis, אפולו 11 וסלע מהירח שנוגעים בו." },
     { t: "17:00", n: "Washington Monument", ll: P.monument, i: "🗼", addr: "Washington Monument, 2 15th St NW, Washington, DC 20024",
       metro: "כ-15 דק' הליכה מ-Air and Space", x: "בלילה האובליסק מואר וזה הצילום הכי יפה שלו. הולכים מהמוזיאון מערבה לאורך ה-Mall עד הבסיס, עם הדגלים מסביב. מבחוץ בלבד." },
     { t: "17:30", n: "National Christmas Tree", ll: P.tree, i: "🎄", addr: "National Christmas Tree, The Ellipse, 15th St NW & E St NW, Washington, DC",
       x: "כבר חשוך, העץ דולק. מופע אורות ומוזיקה כל 30 דקות. 5-10 דקות צפונה מהאובליסק. מכאן רואים גם את הצד הדרומי של הבית הלבן." },
     { t: "18:00", n: "The White House מ-Lafayette Square", ll: P.whitehouse, i: "📸", addr: "Lafayette Square, Washington, DC 20006",
       x: "מהעץ ממשיכים צפונה סביב הבית הלבן ל-Lafayette Square, לצילום של הצד הצפוני. משם Uber לארוחת ערב." },
     { t: "18:30", n: "ארוחת ערב ליד המלון", ll: P.silver, i: "🍽️", uber: true, addr: "Navy Yard, Washington, DC 20003",
       x: "Uber חזרה ל-Navy Yard. אפשרויות בלשונית אוכל, כולל Any Day Now ו-Silver Diner." }
   ],
   opt: [
     { n: "Library of Congress", ll: P.loc, i: "📚", tag: "ליד הקפיטול", addr: "Library of Congress Thomas Jefferson Building, 10 First St SE, Washington, DC 20540",
       x: "האולם הכי מפואר בעיר, ממש מאחורי הקפיטול. מקושר במנהרה מה-Capitol Visitor Center.",
       f: "פתוח שלישי עד שבת 10:00-17:00, דורש כרטיס חינם בשעה קבועה. מוסיף כ-45 דקות." },
     { n: "Market Lunch, Eastern Market", ll: P.market, i: "🥞", tag: "במקום Ted's", addr: "Market Lunch, 225 7th St SE, Washington, DC 20003",
       x: "דוכן בתוך Eastern Market שמפורסם בפנקייקים של כוסמת ואוכמניות, ה-Bluebucks. בשבת יש תור.",
       f: "לפי מקורות ישנים, מזומן בלבד. לא אימתתי." },
     { n: "National WWII Memorial", ll: P.wwii, i: "⛲", tag: "5 דקות מהאובליסק", addr: "World War II Memorial, 1750 Independence Ave SW, Washington, DC 20024",
       x: "אנדרטה עגולה עם מזרקה, בין האובליסק ל-Lincoln Memorial. פתוחה תמיד, חינם.", f: "רק אם יש זמן לפני 15:00." }
   ],
   optBase: { ll: P.capitol, n: "מהקפיטול" },
   alerts: [
     { lvl: "warn", t: "<b>עודכן ב-13:45, יוצאים מהקפיטול:</b> כבר אכלנו, אז אין עצירת צהריים. הגן הבוטני ואז Air and Space. אחרי העץ הולכים לאובליסק המואר, 5-10 דקות הליכה. לבדוק עכשיו אם הכרטיס של 12:00 עדיין תקף, ואם לא, להזמין כרטיס ל-15:00." },
     { lvl: "good", t: "<b>עודכן ב-15:15:</b> נשארים ב-Air and Space עד כ-16:45. The People's House עבר למחר אחרי הצהריים. משם הולכים מערבה: האובליסק, העץ והבית הלבן, בלי לחזור אחורה." },
     { lvl: "good", t: "<b>המסלול הולך ממזרח למערב בלי לחזור אחורה:</b> Capitol Hill, הקפיטול, הגן הבוטני, לאורך ה-Mall ל-Air and Space, האובליסק, ומשם צפונה לבית הלבן ולעץ." },
     ALERTS[0]
   ],
   prep: "בקפיטול ובמוזיאונים יש בידוק ביטחוני: תיקים קטנים, בלי אוכל פתוח, ובקפיטול בלי בקבוקי משקה. לבוש חם, היום כולו בהליכה בחוץ.",
   planB: "<b>אם יורד גשם:</b> מוותרים על Eastern Market ועל העצירה באובליסק. אחרי Air and Space הולכים ל-National Museum of Natural History, שלא צריך כרטיסים, ונוסעים ב-Uber ל-People's House.<br><b>אם מתעייפים:</b> אחרי People's House לוקחים Uber למלון, ואת העץ רואים בערב אחר.",
   items: [
     { time: "07:00-23:00", k: "act", kind: "שעות פתיחה", title: "Ted's Bulletin Capitol Hill", sub: "שבת 07:00-23:00 (OpenTable).", phone: "202-544-8337", addr: "505 8th St SE, Washington, DC 20003" },
     { time: "08:30-16:30", k: "act", kind: "שעות פתיחה", title: "U.S. Capitol Visitor Center", sub: "שני עד שבת 08:30-16:30. הסיור האחרון יוצא ב-15:20. סגור בראשון (visitthecapitol.gov)." },
     { time: "10:00-17:00", k: "act", kind: "שעות פתיחה", title: "U.S. Botanic Garden", sub: "תערוכת החג עד 3.1.2027, כל יום 10:00-17:00. חינם (usbg.gov)." },
     { time: "10:00-17:30", k: "act", kind: "שעות פתיחה", title: "National Air and Space Museum", sub: "אין כניסה אחרי 17:15. כרטיס חינם בשעה קבועה חובה לכולם (airandspace.si.edu)." },
     { time: "11:00-15:00", k: "act", kind: "שעות פתיחה", title: "Mitsitam Native Foods Cafe", sub: "כל יום 11:00-15:00 (אתר המוזיאון)." },
     { time: "09:00-17:00", k: "act", kind: "שעות פתיחה", title: "The People's House", sub: "כל יום 09:00-17:00. חינם, תרומה מומלצת $15. כרטיסים בשעה קבועה באתר, ומעט כרטיסים במקום." },
     { time: "10:00-23:00", k: "act", kind: "שעות פתיחה", title: "National Christmas Tree", sub: "שישי ושבת 10:00-23:00, ראשון עד חמישי עד 22:00. עד 1.1.2027." }
   ],
   events: [
     { n: "National Christmas Tree", w: "The Ellipse, President's Park", t: "היום עד 23:00", x: "אשוח אדום בגובה 36 רגל מווירג'יניה, עם 80,000 נורות לד. מסביבו עצים לכל מדינה וטריטוריה." },
     { n: "Season's Greenings", w: "U.S. Botanic Garden", t: "עד 3.1.2027", x: "אין שעות ערב בשבת. הערבים המוארים הם בשלישי ובחמישי." },
     { n: "Eastern Market בשבת", w: "Capitol Hill", t: "היום", x: "בסופי שבוע יש בחוץ יותר מ-100 דוכני אמנים ועוד כ-20 דוכני איכרים ואוכל (Frommer's)." }
   ],
   eventsNote: "נבדק ב-18.12.2026 מאתרים רשמיים, washington.org ו-Frommer's." },

 { d: "2026-12-20", dow: "ראשון", scene: "zoo", wx: ["dc"], title: "מוזיאון הטבע, האובליסק, לינקולן ו-ZooLights", sleep: "Residence Inn, השכמה ב-04:30 🏨",
   stops: [
     { t: "08:30", n: "ארוחת בוקר במלון", ll: P.hotel, i: "🍳", addr: HOTEL_ADDR, x: "ארוחת הבוקר כלולה בהזמנה." },
     { t: "09:15", n: "Eastern Market", ll: P.market, i: "🧺", uber: true, addr: "Eastern Market, 225 7th St SE, Washington, DC 20003",
       x: "השוק המקורה מ-1873, ובראשון יש גם שוק פשפשים ושוק אמנים בחוץ, פתוחים מ-9:00. כ-45 דקות, ואז Uber למוזיאון הטבע." },
     { t: "10:15", n: "National Museum of Natural History", ll: P.nmnh, i: "🦖", uber: true, addr: "National Museum of Natural History, 10th St & Constitution Ave NW, Washington, DC 20560",
       metro: "או קו ירוק מ-Navy Yard ל-Archives", x: "רבע שעה אחרי הפתיחה, עדיין לא צפוף. דינוזאורים, יהלום התקווה, ה-Ocean Hall והפיל ברוטונדה. חינם, בלי כרטיסים." },
     { t: "12:15", n: "צהריים במוזיאון", ll: P.nmnh, i: "🥪", addr: "National Museum of Natural History, 10th St & Constitution Ave NW, Washington, DC 20560",
       x: "יש בתי קפה בתוך המוזיאון, לא צריך לצאת ולחפש." },
     { t: "13:00", n: "The People's House: A White House Experience", ll: P.peoples, i: "🇺🇸", uber: true, addr: "The People's House, 1700 Pennsylvania Ave NW, Washington, DC 20006",
       x: "העתק מלא של החדר הסגלגל, דגם של כל הבית הלבן וחדר המצב. נסגר ב-17:00. עבר מאתמול. Uber ממוזיאון הטבע, כ-10 דקות (הערכה). כשעה. משם הולכים דרומה לאובליסק." },
     { t: "14:00", n: "Washington Monument", ll: P.monument, i: "🗼", addr: "Washington Monument, 2 15th St NW, Washington, DC 20024",
       metro: "כ-10 דק' הליכה מ-People's House (הערכה)", x: "האובליסק ביום. לעלות למעלה אפשר רק עם כרטיס מ-recreation.gov לשעה מסוימת. בלי כרטיס מצלמים מבחוץ וממשיכים." },
     { t: "14:30", n: "Reflecting Pool ו-WWII Memorial", ll: P.wwii, i: "⛲", addr: "World War II Memorial, 1750 Independence Ave SW, Washington, DC 20024",
       x: "הולכים מערבה מהאובליסק. קודם אנדרטת מלחמת העולם השנייה עם המזרקה, ואז לאורך הבריכה המשתקפת עד לינקולן, כ-20 דקות הליכה (הערכה)." },
     { t: "15:00", n: "Lincoln Memorial", ll: P.lincoln, i: "🏛️", addr: "Lincoln Memorial, 2 Lincoln Memorial Cir NW, Washington, DC 20037",
       x: "הפסל של לינקולן יושב, 36 עמודים. מהמדרגות רואים את הבריכה, האובליסק והקפיטול בקו אחד. משם Uber ל-Wharf." },
     { t: "15:45", n: "The Wharf", ll: P.wharf, i: "⚓", uber: true, addr: "The Wharf, 760 Maine Ave SW, Washington, DC 20024",
       metro: "או קו ירוק תחנה אחת ל-Waterfront", x: "טיילת על המים, מזחים, עץ חג מחבית ענקית וקינוחים. לצאת מכאן ב-16:30." },
     { t: "17:00", n: "ZooLights, National Zoo", ll: P.zoo, i: "🐼", uber: true, addr: "Smithsonian's National Zoo, 3001 Connecticut Ave NW, Washington, DC 20008",
       x: "בראשון 17:00-20:00, כניסה אחרונה 19:30. כרטיס $10. החיות עצמן לא בתצוגה בזמן האירוע." },
     { t: "19:15", n: "ארוחת ערב קלה ומוקדמת", ll: P.zoo, i: "🍲", addr: "Woodley Park, Washington, DC 20008",
       x: "בגן החיות, או ב-Lebanese Taverna ב-Woodley Park, 5 דקות מהכניסה. אחר כך Uber למלון ולישון." },
     { t: "20:30", n: "אריזה במלון", ll: P.hotel, i: "🧳", addr: HOTEL_ADDR,
       x: "אורזים הכל הערב ומשאירים בחוץ רק בגדים למחר. השכמה ב-04:30." }
   ],
   opt: [
     { n: "Butterfly Pavilion", ll: P.nmnh, i: "🦋", tag: "בתשלום, בתוך המוזיאון", addr: "National Museum of Natural History, 10th St & Constitution Ave NW, Washington, DC 20560",
       x: "ביתן של פרפרים חיים בתוך מוזיאון הטבע.", f: "דורש כרטיס בתשלום. לא אימתתי מחיר ושעות.", noUber: true },
     { n: "The Wharf Ice Rink", ll: [38.8783, -77.0233], i: "⛸️", tag: "ב-Wharf", addr: "The Wharf Ice Rink, Transit Pier, 970 Wharf St SW, Washington, DC 20024",
       x: "משטח החלקה קטן על המזח.", f: "לא אימתתי שעות ומחירים ל-2026. לבדוק באתר של The Wharf.", noUber: true }
   ],
   optBase: { ll: P.wharf, n: "מה-Wharf" },
   alerts: [
     { lvl: "warn", t: "<b>מחר קמים ב-04:30.</b> אורזים הכל בערב אחרי ZooLights, ואוכלים ארוחת ערב קלה ומוקדמת." },
     { lvl: "warn", t: "<b>ZooLights:</b> בראשון 17:00-20:00, כניסה אחרונה 19:30. כרטיס $10, לא ניתן להחזר. גן החיות בצד השני של העיר, כ-25 דקות ב-Uber מה-Wharf (הערכה)." },
     { lvl: "good", t: "<b>מוזיאון הטבע לא דורש כרטיסים.</b> נכנסים ישר, חינם." },
     ALERTS[0]
   ],
   prep: "לפני השינה: צ'ק-אין לטיסה באפליקציה של Frontier, וכל אחד עם תיק אישי אחד בלבד שנכנס מתחת למושב.",
   planB: "<b>אם יורד גשם:</b> מוותרים על ה-Wharf ונשארים יותר במוזיאון הטבע, או קופצים למוזיאון American History הסמוך. ZooLights מתקיים בחוץ.<br><b>אם מתעייפים:</b> מוותרים על ה-Wharf ונחים במלון עד 16:30.",
   items: [
     { time: "10:00-17:30", k: "act", kind: "שעות פתיחה", title: "National Museum of Natural History", sub: "כל יום חוץ מ-25.12. חינם, בלי כרטיסים (naturalhistory.si.edu)." },
     { time: "17:00-20:00", k: "act", kind: "שעות פתיחה", title: "ZooLights", sub: "בראשון 17:00-20:00, שני עד שבת 17:00-21:00, כניסה אחרונה חצי שעה לפני הסגירה. $10, חניה מראש $30 (nationalzoo.si.edu)." }
   ],
   events: [
     { n: "ZooLights", w: "National Zoo", t: "היום 17:00-20:00", x: "בערך מיליון נורות לד ויותר מ-100 פנסים בצורת חיות, מוזיקה חיה ושוקו חם." },
     { n: "עץ החבית ב-Wharf", w: "The Wharf", t: "כל דצמבר", x: "עץ של Jack Daniel's בגובה 40 רגל נדלק בתחילת החודש, והמסעדות מגישות משקאות חג." },
     { n: "Holiday Boat Parade", w: "The Wharf", t: "היה ב-5.12", x: "כבר עבר, לא רלוונטי להיום." }
   ],
   eventsNote: "נבדק ב-18.12.2026 מאתר גן החיות, אתר The Wharf ו-WJLA." },

 { d: "2026-12-21", dow: "שני", scene: "fly", wx: ["dc"], title: "טסים הביתה", sleep: "בבית, Cooper City 🏠",
   stops: [
     { t: "04:30", n: "השכמה", ll: P.hotel, i: "⏰", addr: HOTEL_ADDR, x: "המזוודות ארוזות מאתמול. מפתחות לקבלה." },
     { t: "04:50", n: "יציאה ל-BWI", ll: P.hotel, i: "🚕", uber: true, addr: HOTEL_ADDR, x: "להזמין 2 רכבים כבר ב-04:35. אם אין רכבים בשעה הזו, הקבלה יכולה להזמין מונית." },
     { t: "05:40", n: "BWI Airport", ll: P.bwi, i: "✈️", uber: true, addr: "BWI Thurgood Marshall Airport, Baltimore, MD 21240",
       leg: { dr: "40-50 דק' ב-Uber בשעה הזו", mi: "כ-33 מייל", from: "מהמלון" },
       x: "הגעה כשעתיים וחצי לפני הטיסה. Frontier ממליצה על 3 שעות." },
     { t: "08:09", n: "Frontier F9 4411 ל-FLL", ll: P.bwi, i: "🛫", addr: "BWI Thurgood Marshall Airport, Baltimore, MD 21240",
       x: "נחיתה ב-Fort Lauderdale ב-11:01." }
   ],
   opt: [],
   alerts: [
     { lvl: "warn", t: "<b>בכרטיסים של Frontier כלול רק תיק אישי אחד</b> (עד 45x35x20 ס\"מ, מתחת למושב). אין טרולי ואין מזוודה. כל תוספת עולה כסף, ובשדה יקר יותר. לבדוק ולהוסיף באפליקציה לפני." },
     { lvl: "warn", t: "<b>צ'ק-אין אונליין</b> באפליקציה של Frontier, כי בדלפק ייתכן תשלום נוסף (לא אימתתי)." }
   ],
   prep: "בערב לפני: צ'ק-אין, כרטיסי עלייה בטלפון, ולשים בצד את הבגדים לבוקר.",
   planB: "<b>אם אין Uber ב-04:45:</b> לבקש מהקבלה להזמין מונית, או להזמין Uber מתוזמן מראש מהערב.",
   items: [
     { time: "08:09", k: "act", kind: "טיסה", title: "Frontier F9 4411", sub: "BWI 08:09 ← FLL 11:01. Airbus A320. אין ארוחות.", note: "מספרי ההזמנה במייל של מור, לא באפליקציה." }
   ],
   events: [],
   eventsNote: "" }
];

/* Weather */
const LOCS = { dc: { n: "וושינגטון", ll: [38.889, -77.023] } };
const WXTIP = {
  "2026-12-18|dc": "הערב כולו בחוץ ב-Enchant. מעיל, כובע וכפפות.",
  "2026-12-19|dc": "יום של הליכה בחוץ בין המוזיאונים. שכבות, כי בפנים חם.",
  "2026-12-20|dc": "ZooLights בערב, כשהכי קר. כפפות וכובע לילדים.",
  "2026-12-21|dc": "בבוקר מוקדם קר מאוד. מעיל עד שנכנסים לשדה."
};
/* Seasonal estimate only, until the live forecast loads */
const WXSTATIC = {
  "2026-12-18|dc": { c: 2, hi: 7, lo: 0, p: 15, est: true }, "2026-12-19|dc": { c: 2, hi: 7, lo: -1, p: 15, est: true },
  "2026-12-20|dc": { c: 2, hi: 7, lo: -1, p: 15, est: true }, "2026-12-21|dc": { c: 2, hi: 7, lo: -1, p: 15, est: true }
};

const PACK = ["מעיל חם לכל אחד", "כובעים, כפפות וצעיפים", "נעליים נוחות להליכה ארוכה", "תיק גב קטן אחד לכל אחד (Frontier: רק תיק אישי)",
  "סוללה ניידת וכבלים", "בקבוקי מים ריקים למילוי", "תרופות קבועות", "חטיפים לילדים בין המוזיאונים", "תעודות מזהות לטיסה ולבידוק",
  "אפליקציית Uber מחוברת", "אפליקציית Frontier עם צ'ק-אין", "מגבונים", "שקית לסנדוויצ'ים לטיסה"];

/* Bookings tab: what's booked (no confirmation numbers, the link is public) and what to book ahead */
const BOOKED = [
  { k: "stay", kind: "לינה · 3 לילות, 2 חדרים", t: "Residence Inn Washington Capitol Hill/Navy Yard", sub: "1233 First St SE. שני סטודיו עם מיטת קינג וספה נפתחת ומטבח מאובזר.", addr: HOTEL_ADDR, phone: "+1 202-770-2800",
    facts: [["צ'ק-אין", "שישי 18.12, מ-16:00"], ["צ'ק-אאוט", "שני 21.12, עד 11:00"], ["ארוחת בוקר", "כלולה"], ["פיקדון", "$100 בכרטיס אשראי, חוזר בצ'ק-אאוט"], ["חניה", "$65 ליום, לא צריך"]],
    note: "בצ'ק-אין צריך תעודה מזהה עם תמונה וכרטיס אשראי. אין תשלום במזומן." },
  { k: "flight", kind: "טיסה הלוך", t: "Frontier F9 1028 · FLL ← BWI", sub: "שישי 18.12, 09:39 ← 12:24.", facts: [["כבודה", "תיק אישי אחד בלבד, 45x35x20 ס\"מ"]] },
  { k: "flight", kind: "טיסה חזור", t: "Frontier F9 4411 · BWI ← FLL", sub: "שני 21.12, 08:09 ← 11:01. Airbus A320.", facts: [["כבודה", "תיק אישי אחד בלבד, 45x35x20 ס\"מ"], ["צ'ק-אין", "באפליקציה של Frontier"]], u: "https://www.flyfrontier.com/", ul: "Frontier" }
];
const BOOK = [
  { id: "bk-nasm", t: "Air and Space, שבת 19.12 בשעה 12:00", x: "כרטיס חינם בשעה קבועה, חובה לכל מבקר. עד 9 כרטיסים בהזמנה אחת.", u: "https://airandspace.si.edu/visit/museum-dc" },
  { id: "bk-cap", t: "סיור בקפיטול, שבת 19.12 בסביבות 09:40", x: "חינם, מומלץ מאוד להזמין מראש.", u: "https://www.visitthecapitol.gov/visit/book-a-tour" },
  { id: "bk-ph2", t: "The People's House, ראשון 20.12 בסביבות 13:15", x: "חינם, כרטיסים בשעה קבועה. יש גם מעט כרטיסים במקום.", u: "https://www.thepeopleshouse.org/" },
  { id: "bk-zoo", t: "ZooLights, ראשון 20.12", x: "$10 לכרטיס, לא ניתן להחזר.", u: "https://nationalzoo.si.edu/events/zoolights" },
  { id: "bk-ench", t: "Enchant Christmas, שישי 18.12", x: "כל המכירות סופיות.", u: "https://www.mlb.com/nationals/tickets/events/enchant" },
  { id: "bk-teds", t: "שולחן ל-7 ב-Ted's Bulletin, שבת 08:00", x: "דרך OpenTable.", u: "https://www.opentable.com/r/teds-bulletin-capitol-hill" },
  { id: "bk-f9", t: "צ'ק-אין ל-Frontier F9 4411", x: "באפליקציה, ביום ראשון בערב. לבדוק שוב את הכבודה.", u: "https://www.flyfrontier.com/" }
];
