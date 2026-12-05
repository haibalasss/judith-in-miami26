/* Expanded info per stop ("מה זה?"), keyed by the stop name in data.js.
   a = what it is, e = what to expect / what's around, t = golden tips.
   Researched from official sites, travel guides and reviews online (Dec 2026). Unverified details are marked as such. */
const INFO = {
  "Bayside Marketplace והמרינה": {
    a: "קניון פתוח על שפת Biscayne Bay, שנפתח ב-1987. האדריכל Benjamin Thompson עיצב אותו בהשראת סככות שוק ישנות, ולכן הכל פתוח לרוח הים.",
    e: "שתי קומות של חנויות, דוכנים ומסעדות, מוזיקה חיה, יאכטות במרינה, ומשם יוצאים השייטים וגלגל הענק Skyviews. בעונת החגים יש קישוטים ומוזיקת חג.",
    t: ["💡 להזין ב-Uber את הכתובת 401 Biscayne Blvd, Miami. משם הכל בהליכה: המרינה, החנויות והמסעדות.", "💡 את התמונה הכי יפה מצלמים מקצה המרינה, עם המים בחזית וגורדי השחקים של Downtown מאחור.", "בקצה הצפוני רואים מעבר לכביש את Freedom Tower, המגדל הצהוב-לבן מ-1925. שווה להצביע עליו.", "שעות היום: 10:00-22:00 (אתר רשמי). מסעדות לפעמים בשעות אחרות.", "חנות הממתקים הענקית IT'SUGAR נפתחה כאן ב-2024. לילדים זו תחנה מסוכנת לארנק."]
  },
  "La Cañita": {
    a: "מסעדה קובנית-קריבית של השפית Michelle Bernstein, זוכת פרס James Beard. נפתחה ב-Bayside ב-2021, עם עיצוב בהשראת מזקקת רום קריבית.",
    e: "דק חיצוני מעל המרינה, מוזיקה ותפריט עם השפעות מקובה, ג'מייקה, טרינידד ופוארטו ריקו: אמפנדס, כנפיים בתיבול ג'רק, arroz con pollo, דג סנאפר ועוגת רום. לפי The Infatuation הנוף הוא העיקר והאוכל בסדר.",
    t: ["💡 לבקש שולחן בדק החיצוני, ליד המים. אפשר להזמין מראש ב-OpenTable.", "בתפריט יש גם conch fritters, וזה פרי ים. מי שלא אוכל פירות ים מדלג עליהם.", "אם רוצים משהו מהיר וזול יותר: Sanguich de Miami, Unit S116 באותו קניון, כריכים קובניים שקיבלו Bib Gourmand של מישלן.", "חלופה נוספת: Kuba on the Bay ב-Pier 5. הביקורות עליה מעורבות."]
  },
  "Marshalls Downtown": {
    a: "חנות Marshalls גדולה ב-255 E Flagler St, ברחוב המסחרי ההיסטורי של מיאמי. בגדים ומותגים בהנחה, כולל מחלקת ילדים.",
    e: "בדרך מ-Bayside לחנות עוברים ב-Flagler Street, עם אורות החג שנדלקו ב-20.11. ליד החנות ממש יש שני מקומות אוכל מעניינים: Manila Kantina (פיליפיני) ו-Phở Nam (וייטנאמי).",
    t: ["💡 השעות ביום חמישי לא אומתו. אתר צד שלישי מציג 08:00-20:00. לבדוק ב-Google Maps לפני היציאה מ-Bayside.", "להכין מראש רשימת מידות של כל ילד. זה חוסך הרבה זמן במדפים.", "להזמין את ה-Uber הבא כבר מהקופה, כ-5 דקות לפני היציאה.", "אם המבחר לא מספיק, Ross נמצא 4 רחובות מערבה (רשות, למטה)."]
  },
  "Miami Circle Park והנהר": {
    a: "פארק קטן על הגדה הדרומית של נהר מיאמי, במקום שבו נפגש הנהר עם המפרץ. מתחת לדשא קבור מעגל עתיק בקוטר כ-11.5 מטר, שחצבו בני שבט Tequesta בסלע לפני כ-1,700 עד 2,700 שנה.",
    e: "את המעגל עצמו לא רואים. הוא נקבר מחדש כדי לשמור עליו, ובמקום יש שלטי הסבר. מסביב: טיילת הנהר, יאכטות, Brickell Avenue Bridge עם פסל משפחת Tequesta בגובה 53 רגל, וגורדי שחקים באור של שעת הזהב.",
    t: ["💡 הליכה נינוחה של 15-20 דקות מספיקה. יש ספסלים, ואפשר פשוט לשבת מול המים.", "השקיעה בסביבות 17:30 (חישוב). האור הכי יפה בין 16:45 ל-17:30.", "מהגשר רואים את הנהר נשפך למפרץ. כדאי לחפש מנאטים, לפעמים הם עולים לנשום בנהר."]
  },
  "Brickell City Centre": {
    a: "מרכז קניות ומגורים פתוח שנפתח ב-2016. מעל הרחובות שלו מתוח ה-Climate Ribbon, גגון ענק של פלדה וזכוכית בשטח של כ-150,000 רגל רבוע.",
    e: "הגגון נותן צל, אוסף מי גשמים ומכניס את הרוח מהמפרץ, כך שבחוץ נעים גם בחום. בפנים: H&M עם קולקציית ילדים (Level 2, North Block, Suite 281), Zara בשתי קומות ו-Häagen-Dazs (East Block 354, Level 3). פתוח היום 11:00-21:00.",
    t: ["💡 ב-H&M קודם מחלקת הילדים. זה המקום הכי זול בקניון.", "בשנה שעברה היה במתחם צילום עם Santa. ל-2026 לא מצאתי אישור, שווה לבדוק באתר הקניון.", "אם מתעייפים, זה המקום לסיים: יש קינוח, ישיבה, ו-Uber הביתה."]
  },
  "Mary Brickell Village": {
    a: "מתחם פתוח של מסעדות, בתי קפה וברים, דקות ספורות דרומה מ-Brickell City Centre. הוא נקרא על שם Mary Brickell, ממייסדי מיאמי.",
    e: "מרפסות ופינות ישיבה בחוץ, אווירה של ערב. לקינוח: Van Leeuwen Ice Cream עם ישיבה בפנים ובחוץ. לקפה וכריכים: Perricone's Marketplace & Cafe ב-15 SE 10th St, הפינה השקטה של המתחם.",
    t: ["💡 בערב המתחם מתמלא בצעירים. לסבתא ולילדים הכי נוח ב-Perricone's או בשולחנות של Van Leeuwen.", "לאוכל אמיתי באזור יש בלשונית האוכל מקומות כמו Coyo Taco ו-Momi Ramen, כמה דקות הליכה.", "להזמין את ה-Uber הביתה כ-10 דקות לפני היציאה. בשעות הערב יש לפעמים תוספת מחיר."]
  },
  "הביתה ל-Cooper City": {
    a: "נסיעה הביתה ב-Uber מ-Mary Brickell Village צפונה, כ-27 מייל (הערכה).",
    e: "בדרך כלל דרך I-95 צפונה. בשעה הזו התנועה קלה יותר משעות העומס, אבל כדאי לפתוח את Google Maps ולקחת את המסלול המהיר באותו רגע.",
    t: ["💡 הילדים יירדמו כנראה עוד לפני היציאה מ-Downtown.", "הגעה הביתה בסביבות 21:00 (הערכה)."]
  },
  "Island Queen: Millionaire's Row Cruise": {
    a: "שייט של 90 דקות שיוצא מהמרינה של Bayside, עם הסבר באנגלית ובספרדית.",
    e: "עוברים ליד Star Island, Fisher Island, הנמל של מיאמי וקו הרקיע. רואים מהמים בתים של מפורסמים, אוניות תענוגות ענקיות ואת Downtown מהזווית הכי יפה.",
    t: ["💡 מבוגר $35, ילד 4-12 $25. יוצא כל שעה עגולה 11:00-19:00, והכרטיס תקף רק לשעה שנקנתה.", "אם עושים אותו, לצאת ב-13:00 אחרי הצהריים, ולוותר על טיילת הנהר כדי לא לאחר ל-Brickell.", "על הסירה יש שמש ורוח. כובע ושכבה דקה."]
  },
  "Skyviews Miami Observation Wheel": {
    a: "גלגל ענק ב-Bayside שנפתח ב-2020, עם 42 תאים סגורים וממוזגים.",
    e: "סיבוב של 12-15 דקות עם נוף למפרץ, לנמל ולקו הרקיע. יש גם תא VIP עם רצפת זכוכית.",
    t: ["💡 מבוגר $24, ילד 5-11 $19, מתחת לגיל 4 חינם.", "שעת הפתיחה ביום חמישי סותרת במקורות, 13:00 או 14:00. לבדוק לפני שמבטיחים לילדים.", "מתאים אחרי הצהריים, לפני ה-Uber ל-Marshalls."]
  },
  "Ross Dress for Less, Flagler": {
    a: "חנות הנחות ב-22 E Flagler St, בבניין ההיסטורי שבו פעל בעבר כלבו Burdines.",
    e: "בגדים, נעליים וצעצועים בהנחה, כולל בגדי ילדים. 4 רחובות מערבה מ-Marshalls.",
    t: ["💡 מוסיף כ-45 דקות. אחר כך Uber ישר לנהר.", "השעות ביום חמישי לא אומתו. לבדוק ב-Google Maps."]
  },
  "The Shops at Midtown Miami": {
    a: "מתחם קניות גדול ב-3401 N Miami Ave, צפונית ל-Downtown.",
    e: "חנויות גדולות וחנויות הנחות. לא אימתתי אילו חנויות ילדים יש שם היום.",
    t: ["💡 לא על המסלול. מתאים רק אם הקניות הן העיקר ומוותרים על Brickell.", "נסיעה של כ-15 דקות ויותר מ-Bayside, לפי התנועה (הערכה)."]
  }
};

/* Photo search per stop (Openverse, mostly Flickr) */
const PLACEQ = {
  "Bayside Marketplace והמרינה": "Bayside Marketplace Miami marina",
  "La Cañita": "Bayside Marketplace Miami waterfront restaurant", "Marshalls Downtown": "Flagler Street Miami",
  "Miami Circle Park והנהר": "Miami River Brickell", "Brickell City Centre": "Brickell City Centre",
  "Mary Brickell Village": "Mary Brickell Village", "הביתה ל-Cooper City": "Cooper City",
  "Island Queen: Millionaire's Row Cruise": "Miami Star Island boat", "Skyviews Miami Observation Wheel": "Skyviews Miami wheel",
  "Ross Dress for Less, Flagler": "Burdines building Flagler Street Miami", "The Shops at Midtown Miami": "Midtown Miami"
};
Object.assign(INFO, KW_INFO); Object.assign(PLACEQ, KW_PLACEQ);
