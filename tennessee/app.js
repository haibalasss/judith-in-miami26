/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const gdest = (q, mode) => "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(Array.isArray(q) ? q.join(",") : q) + (mode ? "&travelmode=" + mode : "");
const uberURL = addr => "https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff%5Bformatted_address%5D=" + encodeURIComponent(addr);
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d } catch (e) { return d } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) { } },
  del(k) { try { localStorage.removeItem(k) } catch (e) { } }
};
function toast(m) { const t = $("#toast"); t.textContent = m; t.hidden = false; clearTimeout(toast._); toast._ = setTimeout(() => t.hidden = true, 1600) }
function copy(txt) {
  const fb = () => { const el = document.createElement("span"); el.textContent = txt; document.body.append(el); const r = document.createRange(), s = getSelection(); r.selectNodeContents(el); s.removeAllRanges(); s.addRange(r); toast("סמנו והעתיקו: " + txt); setTimeout(() => el.remove(), 3000) };
  try { navigator.clipboard.writeText(txt).then(() => toast("הועתק: " + txt), fb) } catch (e) { fb() }
}
const tmo = ms => (AbortSignal.timeout ? AbortSignal.timeout(ms) : undefined);
const TZ = "America/New_York";

/* ---------- state ---------- */
let view = store.get("tn:view", "days"); if (!["days", "discover", "learn", "food", "docs", "pack"].includes(view)) view = "days";
let today = new Date().toLocaleDateString("en-CA", { timeZone: TZ });
function refreshToday() { const t = new Date().toLocaleDateString("en-CA", { timeZone: TZ }); if (t !== today) { today = t; if (typeof render === "function") render(); } }
let dayIdx = 0;
function pickToday() { dayIdx = Math.max(0, DAYS.findIndex(d => d.d === today)); if (today > DAYS[DAYS.length - 1].d) dayIdx = DAYS.length - 1; }
pickToday();
const curDay = () => DAYS[dayIdx];
const dm = d => `${+d.d.slice(8)}.${+d.d.slice(5, 7)}`;

/* ---------- time helpers ---------- */
/* Sunset (NOAA sunrise equation), returned as HH:MM in Eastern time */
function sunset(dateStr, lat, lng) {
  const rad = Math.PI / 180, [y, mo, d] = dateStr.split("-").map(Number);
  const jd = Date.UTC(y, mo - 1, d, 12) / 864e5 + 2440587.5, n = Math.ceil(jd - 2451545 + 0.0008);
  const Js = n - lng / 360, M = (357.5291 + 0.98560028 * Js) % 360;
  const C = 1.9148 * Math.sin(M * rad) + 0.02 * Math.sin(2 * M * rad) + 0.0003 * Math.sin(3 * M * rad);
  const L = (M + C + 180 + 102.9372) % 360, Jt = 2451545 + Js + 0.0053 * Math.sin(M * rad) - 0.0069 * Math.sin(2 * L * rad);
  const dec = Math.asin(Math.sin(L * rad) * Math.sin(23.44 * rad));
  const w0 = Math.acos((Math.sin(-0.833 * rad) - Math.sin(lat * rad) * Math.sin(dec)) / (Math.cos(lat * rad) * Math.cos(dec))) / rad;
  const set = new Date((Jt + w0 / 360 - 2440587.5) * 864e5);
  return set.toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit", timeZone: TZ });
}

/* ---------- distances between stops (estimates) ---------- */
function haversine(a, b) { const R = 6371000, r = Math.PI / 180, dLa = (b[0] - a[0]) * r, dLo = (b[1] - a[1]) * r;
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); }
/* Straight line x1.3 for the street grid and the river bridges. Walking at a relaxed 2.5 mph (24 min a mile),
   driving in Downtown traffic about 3 min plus 5 min a mile, not counting the wait for the driver. */
function legEst(a, b) {
  const mi = haversine(a, b) * 1.3 / 1609.34;
  return { mi, walk: Math.max(1, Math.round(mi * 24)), drive: Math.max(3, Math.round(3 + mi * 5)) };
}
const miTxt = mi => mi < 0.1 ? "פחות מ-0.1 מייל" : `כ-${mi.toFixed(1)} מייל`;
const wTxt = m => m === 1 ? "דקה" : m + " דק'";
function legLine(prevLL, s, fromLabel, car) {
  const lbl = t => `<b><bdi>${esc(t)}</bdi>:</b>`, est = `<i>הערכה</i>`;
  if (s.leg) return `<span class="leg-t">${lbl(s.leg.from)} <bdi>🚗 ${esc(s.leg.dr)}</bdi> <bdi>(${esc(s.leg.mi)})</bdi> · ${est}</span>`;
  if (!prevLL) return "";
  const e = legEst(prevLL, s.ll), from = lbl(fromLabel || "מהתחנה הקודמת");
  if (e.mi < 0.03) return `<span class="leg-t">${from} <bdi>🚶 צמוד, דקה-שתיים ברגל</bdi> · ${est}</span>`;
  if (car) { const cd = Math.max(3, Math.round(3 + e.mi * 3)); return `<span class="leg-t">${from} ${e.mi < 0.35 ? `<bdi>🚶 ${wTxt(e.walk)} בהליכה</bdi> <bdi>(${miTxt(e.mi)})</bdi>` : `<bdi>🚗 ${wTxt(cd)} בנסיעה</bdi> <bdi>(${miTxt(e.mi)})</bdi>${e.mi < 0.8 ? ` · <bdi>🚶 ${wTxt(e.walk)} בהליכה</bdi>` : ""}`} · ${est}</span>`; }
  const mt = s.metro ? ` · <bdi>🚇 ${esc(s.metro)}</bdi>` : "";
  if (e.mi > 1.3) return `<span class="leg-t">${from} <bdi>🚕 ${wTxt(e.drive)} ב-Uber</bdi> <bdi>(${miTxt(e.mi)})</bdi>${mt} · ${est}</span>`;
  return `<span class="leg-t">${from} <bdi>🚶 ${wTxt(e.walk)} בהליכה</bdi> <bdi>(${miTxt(e.mi)})</bdi>${e.mi > 0.35 ? ` · <bdi>🚕 ${wTxt(e.drive)} ב-Uber</bdi>` : ""}${mt} · ${est}</span>`;
}
function legButtons(s) {
  const b = [];
  if (s.uber || s.optUber) b.push(`<a class="mini uber" href="${uberURL(s.addr)}" target="_blank" rel="noopener">🚕 Uber לכאן</a>`);
  if (s.addr) b.push(`<a class="mini" href="${gdest(s.addr, s.drive ? "driving" : "")}" target="_blank" rel="noopener">🗺️ Google Maps</a>`);
  return b.length ? `<span class="leg-b">${b.join("")}</span>` : "";
}

/* ---------- weather (Open-Meteo, no key) ---------- */
let WXLIVE = null, WXTIME = null, WXNOW = {};
function wmo(c) {
  if (c === 0) return ["☀️", "בהיר"]; if (c <= 2) return ["🌤️", "מעונן חלקית"]; if (c === 3) return ["☁️", "מעונן"];
  if (c === 45 || c === 48) return ["🌫️", "ערפל"]; if (c === 56 || c === 57 || c === 66 || c === 67) return ["🌨️", "גשם קפוא"]; if (c >= 51 && c <= 57) return ["🌦️", "טפטוף"]; if (c >= 61 && c <= 67) return ["🌧️", "גשם"];
  if ((c >= 71 && c <= 77) || c === 85 || c === 86) return ["❄️", "שלג"]; if (c >= 80 && c <= 82) return ["🌦️", "ממטרים"]; if (c >= 95) return ["⛈️", "סופת רעמים"]; return ["🌡️", ""];
}
(() => { const c = store.get("tn:wxlive", null); if (c && c.data) { WXLIVE = c.data; WXNOW = c.now || {}; WXTIME = new Date(c.at); } })();
let wxLoading = false;
async function loadWeather(force) {
  if (wxLoading) return; if (!force && WXTIME && Date.now() - WXTIME < 15 * 60000 && Object.keys(WXNOW).length) return;
  wxLoading = true;
  const out = Object.assign({}, WXLIVE || {}), now = Object.assign({}, WXNOW); let ok = 0;
  await Promise.all(Object.entries(LOCS).map(async ([k, v]) => {
    try {
      const u = `https://api.open-meteo.com/v1/forecast?latitude=${v.ll[0]}&longitude=${v.ll[1]}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&current=temperature_2m,apparent_temperature,weather_code&timezone=America%2FNew_York&past_days=1&forecast_days=7`;
      const r = await fetch(u, { cache: "no-store", signal: tmo(10000) }); if (!r.ok) return; const j = await r.json(); if (!j.daily) return;
      j.daily.time.forEach((t, i) => { if (j.daily.temperature_2m_max[i] == null) return;
        out[t + "|" + k] = { c: j.daily.weather_code[i], hi: Math.round(j.daily.temperature_2m_max[i]), lo: Math.round(j.daily.temperature_2m_min[i]), p: j.daily.precipitation_probability_max[i], wd: j.daily.wind_speed_10m_max ? Math.round(j.daily.wind_speed_10m_max[i]) : null }; });
      if (j.current && j.current.temperature_2m != null) now[k] = { t: Math.round(j.current.temperature_2m), f: j.current.apparent_temperature != null ? Math.round(j.current.apparent_temperature) : null, c: j.current.weather_code, at: Date.now() };
      ok++;
    } catch (e) { }
  }));
  wxLoading = false;
  if (ok) { WXLIVE = out; WXNOW = now; WXTIME = new Date(); store.set("tn:wxlive", { data: out, now, at: WXTIME.getTime() }); }
  if (view === "days") render();
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { refreshToday(); loadWeather(); } });
setInterval(refreshToday, 60000);
const fF = c => Math.round(c * 9 / 5 + 32);
function dress(w) {
  const rain = (w.c >= 51 && w.c <= 67) || (w.c >= 80 && w.c <= 82) || w.c >= 95 || w.p >= 50;
  let base;
  if (w.hi <= 12) base = "מעיל חם, שכבה תרמית או סוודר, כובע, כפפות ונעליים סגורות"; else if (w.hi <= 18) base = "מכנסיים ארוכים, חולצה ארוכה וסווטשירט";
  else if (w.hi <= 24) base = "חולצה קצרה, ושכבה דקה לערב";
  else base = "בגדים קלים וכובע" + (w.lo <= 20 ? ", ושכבה דקה לערב ליד המים" : "");
  const add = [];
  if (rain) add.push("מטרייה קטנה");
  if (w.wd != null && w.wd >= 30) add.push("שכבה חוסמת רוח");
  if (w.c <= 1 && w.hi >= 20) add.push("משקפי שמש וקרם הגנה");
  return base + (add.length ? ". להוסיף: " + add.join(", ") : "") + ".";
}
const wxFor = (date, loc) => (WXLIVE && WXLIVE[date + "|" + loc]) || WXSTATIC[date + "|" + loc];

/* ---------- stops: done ticks ---------- */
const dkey = d => `tn:done:${d.d}`;
const doneSet = d => new Set(store.get(dkey(d), []));
function toggleDone(d, i) { const s = doneSet(d); s.has(i) ? s.delete(i) : s.add(i); store.set(dkey(d), [...s]); render(); }

/* ---------- map (loaded on demand) ---------- */
let leafletLoading = null, mapInst = null;
function loadLeaflet() {
  if (window.L) return Promise.resolve();
  if (leafletLoading) return leafletLoading;
  leafletLoading = new Promise((res, rej) => {
    const css = document.createElement("link"); css.rel = "stylesheet"; css.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"; document.head.append(css);
    const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"; s.onload = res; s.onerror = () => { leafletLoading = null; rej(); }; document.head.append(s);
  });
  return leafletLoading;
}
async function showMap(d) {
  const box = $("#map"); box.hidden = false; box.textContent = "טוען מפה…";
  try { await loadLeaflet(); } catch (e) { box.textContent = "אין חיבור לטעינת המפה. אפשר לפתוח את המסלול בגוגל מפות."; return; }
  box.textContent = "";
  if (mapInst) { mapInst.remove(); mapInst = null; }
  const stops = d.stops.filter(s => s.ll !== P.home), done = doneSet(d);
  mapInst = L.map(box, { zoomControl: true, attributionControl: true, scrollWheelZoom: false });
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "© OpenStreetMap" }).addTo(mapInst);
  const pts = [];
  stops.forEach((s, i) => {
    const key = s.ll.join(","); if (pts.length && pts[pts.length - 1].join(",") === key) return; pts.push(s.ll);
    L.marker(s.ll, { icon: L.divIcon({ className: "pin" + (done.has(d.stops.indexOf(s)) ? " done" : ""), html: `<span>${d.stops.indexOf(s) + 1}</span>`, iconSize: [26, 26], iconAnchor: [13, 13] }) })
      .addTo(mapInst).bindPopup(`<b>${esc(s.n)}</b><br><a href="${gdest(s.addr || s.ll)}" target="_blank" rel="noopener">ניווט</a>`);
  });
  (d.opt || []).forEach(o => L.circleMarker(o.ll, { radius: 6, color: "#B4552D", weight: 2, fillOpacity: .5 }).addTo(mapInst).bindPopup(`<b>${esc(o.n)}</b><br>רשות`));
  L.polyline(pts, { color: "#0E5E6F", weight: 3, opacity: .7, dashArray: "6 6" }).addTo(mapInst);
  mapInst.fitBounds(L.latLngBounds(pts), { padding: [24, 24] });
}
function routeURL(d) {
  const uniq = []; d.stops.filter(s => s.ll !== P.home).forEach(s => { const k = s.ll.join(","); if (uniq[uniq.length - 1] !== k) uniq.push(k); });
  const mid = uniq.slice(1, -1).slice(0, 8);
  return `https://www.google.com/maps/dir/?api=1&origin=${uniq[0]}&destination=${uniq[uniq.length - 1]}${mid.length ? "&waypoints=" + encodeURIComponent(mid.join("|")) : ""}&travelmode=driving`;
}

/* ---------- render pieces ---------- */
function renderStrip() {
  const s = $("#strip"); s.hidden = view !== "days" && view !== "discover";
  s.innerHTML = DAYS.map((d, i) => { const w = wxFor(d.d, d.wx[0]); return `<button class="chip" role="tab" aria-selected="${i === dayIdx}" data-i="${i}">
    ${d.d === today ? '<span class="today">היום</span>' : ""}<b>${+d.d.slice(8)}.${+d.d.slice(5, 7)}</b><span>${d.dow}</span>${w ? `<i aria-hidden="true">${wmo(w.c)[0]}</i>` : `<i aria-hidden="true">·</i>`}</button>` }).join("");
  s.querySelectorAll(".chip").forEach(c => c.onclick = () => { dayIdx = +c.dataset.i; render(); window.scrollTo({ top: 0 }) });
}
function wxHTML(d) {
  const isToday = d.d === today;
  const rows = d.wx.map(l => {
    const w = wxFor(d.d, l); if (!w) return ""; const [ic, txt] = wmo(w.c);
    const bad = w.c >= 95 || w.p >= 70; const tip = WXTIP[d.d + "|" + l];
    const n = isToday && WXNOW[l] && Date.now() - WXNOW[l].at < 3 * 3600e3 ? WXNOW[l] : null;
    return `<div class="wxrow${bad ? " bad" : ""}"><div class="wxi" aria-hidden="true">${n ? wmo(n.c)[0] : ic}</div>
    <div class="wxt"><b>${esc(LOCS[l].n)} · ${esc(txt)}</b>${n ? `<span class="wxnow">🌡️ עכשיו <b>${n.t}°</b>${n.f != null && n.f !== n.t ? ` · מרגיש כמו ${n.f}°` : ""}</span>` : ""}${tip ? `<span>${esc(tip)}</span>` : ""}<span>גשם ${w.p != null ? w.p + "%" : "-"}${w.wd != null ? ` · רוח עד ${w.wd} קמ"ש` : ""}</span><span class="dress"><b>👕 מה ללבוש:</b> ${esc(dress(w))}</span></div>
    <div class="wxn"><b dir="ltr">${w.lo}° / ${w.hi}°</b><span dir="ltr">${fF(w.lo)}°F / ${fF(w.hi)}°F</span><span class="hl">מינ' / מקס'</span></div></div>`
  }).join("");
  const ll = LOCS[d.wx[0]].ll, ss = sunset(d.d, ll[0], ll[1]);
  const live = WXLIVE && WXLIVE[d.d + "|" + d.wx[0]];
  const t = WXTIME ? WXTIME.toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit", timeZone: TZ }) : "", old = WXTIME && Date.now() - WXTIME > 3 * 3600e3;
  const status = live && !old ? `<span class="live">● תחזית חיה · עודכנה ב-${t}</span>`
    : live ? `<span class="wxold">⚠️ עדכון אחרון ${WXTIME.toLocaleString("he-IL", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit", timeZone: TZ })}</span>`
    : `<span class="wxold">⚠️ תחזית מהבוקר של 25.12. התחזית החיה תופיע כשיהיה חיבור</span>`;
  return `<section class="wx" aria-label="מזג אוויר">${rows}<div class="wxfoot"><span>🌅 שקיעה בסביבות ${ss} (חישוב)</span>${status}<button class="linkbtn" id="wxrefresh" type="button">${wxLoading ? "מעדכן…" : "🔄 רענון"}</button></div></section>`;
}
function itemHTML(it) {
  const facts = it.facts ? `<dl class="facts">${it.facts.map(([l, v]) => `<dt>${esc(l)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>` : "";
  const acts = [];
  if (it.addr) acts.push(`<a class="btn primary" href="${gdest(it.addr)}" target="_blank" rel="noopener">ניווט</a>`);
  if (it.phone) acts.push(`<a class="btn" href="tel:${it.phone.replace(/[^+\d]/g, "")}">${esc(it.phone)}</a><button class="btn" data-copy="${esc(it.phone)}">העתקה</button>`);
  return `<article class="card k-${it.k}"><div class="kind">${esc(it.time)} · ${esc(it.kind)}</div><h3>${esc(it.title)}</h3>
   ${it.sub ? `<p>${esc(it.sub)}</p>` : ""}${facts}${it.note ? `<div class="note">${esc(it.note)}</div>` : ""}
   ${acts.length ? `<div class="actions">${acts.join("")}</div>` : ""}</article>`;
}
let nextInfoOpen = false;
const openStops = new Set();
/* Open / close a stop card in place, without redrawing the page */
function toggleInfo(btn) {
  const k = btn.dataset.info, li = btn.closest("li"), d = curDay();
  const [kind, i] = k.split(":"), s = kind === "o" ? d.opt[+i] : d.stops[+i], inf = INFO[s.n];
  const open = !openStops.has(k);
  open ? openStops.add(k) : openStops.delete(k);
  btn.setAttribute("aria-expanded", open);
  btn.querySelector(".st-more").textContent = open ? "סגירה ▲" : "מה זה? ▼";
  const old = li.querySelector(".sinfo"); if (old) old.remove();
  if (open) { li.insertAdjacentHTML("beforeend", infoHTML(inf, s.n)); const box = li.querySelector(".sinfo"); hydrateImages(box); requestAnimationFrame(() => { const r = box.getBoundingClientRect(); if (r.bottom > innerHeight) box.scrollIntoView({ block: "nearest", behavior: "smooth" }); }); }
}
function toggleNextInfo(btn) {
  const sec = btn.closest(".next"), d = curDay(), s = d.stops[+btn.dataset.nxinfo];
  nextInfoOpen = !nextInfoOpen; btn.textContent = nextInfoOpen ? "סגירה" : "ℹ️ מה זה?";
  const old = sec.querySelector(".sinfo"); if (old) old.remove();
  if (nextInfoOpen) { sec.querySelector(".actions").insertAdjacentHTML("afterend", infoHTML(INFO[s.n], s.n)); hydrateImages(sec); }
}
function nextHTML(d) {
  const done = doneSet(d), rest = d.stops.map((s, i) => [s, i]).filter(([, i]) => !done.has(i));
  if (!rest.length) return `<div class="next all"><b>✓ כל התחנות של היום הושלמו</b></div>`;
  const [s, i] = rest[0], after = rest[1];
  const isToday = d.d === today;
  const go = s.uber ? `<a class="btn primary" href="${uberURL(s.addr)}" target="_blank" rel="noopener">🚕 Uber לכאן</a><a class="btn" href="${gdest(s.addr)}" target="_blank" rel="noopener">🗺️ Google Maps</a>`
    : `<a class="btn primary" href="${gdest(s.addr || s.ll, s.drive ? "driving" : "")}" target="_blank" rel="noopener">${s.drive ? "🚗 ניווט ברכב" : "ניווט"}</a>`;
  return `<section class="next" aria-label="התחנה הבאה">
    <div class="nx-top"><span class="nx-lbl">${isToday ? (done.size ? "עכשיו" : "מתחילים") : "התחנה הראשונה"}</span>${s.t ? `<span class="nx-t">${esc(s.t)}</span>` : ""}</div>
    <div class="nx-n"><span class="nx-i" aria-hidden="true">${s.i || "📍"}</span>${esc(s.n)}</div>${s.x ? `<p>${esc(s.x)}</p>` : ""}
    <div class="actions">${go}<button class="btn" data-done="${i}">✓ סיימנו, לתחנה הבאה</button>${INFO[s.n] ? `<button class="btn" data-nxinfo="${i}">${nextInfoOpen ? "סגירה" : "ℹ️ מה זה?"}</button>` : ""}</div>
    ${INFO[s.n] && nextInfoOpen ? infoHTML(INFO[s.n], s.n) : ""}
    ${after ? `<div class="nx-after">אחר כך: ${esc(after[0].n)}</div>` : ""}</section>`;
}
/* Place photos: modern photos (mostly Flickr) via the Openverse open image search API. No key needed; cached for offline. */
const photoMem = store.get("cmgal", {}); store.del("ovgal");
const NO_PHOTO = /^$/;
async function ovSearch(q, extra) {
  const u = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&page_size=12&mature=false&aspect_ratio=wide${extra}`;
  const r = await fetch(u, { signal: tmo(8000) }); if (!r.ok) throw new Error(r.status);
  return (await r.json()).results || [];
}
/* Wikimedia Commons search (allows browser requests, no key). Openverse stays as a fallback. */
const txt = h => { const d = document.createElement("div"); d.innerHTML = h || ""; return (d.textContent || "").trim().slice(0, 60); };
async function cmSearch(q) {
  const u = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=15"
    + "&gsrsearch=" + encodeURIComponent(q + " filetype:bitmap") + "&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=1000&iiextmetadatafilter=Artist|LicenseShortName";
  const r = await fetch(u, { signal: tmo(8000) }); if (!r.ok) throw new Error(r.status);
  const pages = Object.values(((await r.json()).query || {}).pages || {}).sort((x, y) => (x.index || 0) - (y.index || 0));
  return pages.map(p => { const ii = (p.imageinfo || [])[0] || {}, md = ii.extmetadata || {};
    return { ok: /jpeg|png/.test(ii.mime || "") && (ii.width || 0) >= 800 && !/map|logo|diagram|plan\b|seal/i.test(p.title || ""),
      src: ii.thumburl || ii.url, full: ii.url, cap: (p.title || "").replace(/^File:|\.\w+$/g, ""), by: txt(md.Artist && md.Artist.value),
      lic: (md.LicenseShortName && md.LicenseShortName.value || "").toUpperCase(), page: ii.descriptionurl || ii.url, id: p.pageid }; }).filter(x => x.ok && x.src);
}
async function placePhotos(q) {
  if (photoMem[q]) return photoMem[q];
  let out = [];
  try { out = (await cmSearch(q)).slice(0, 6); } catch (e) { }
  if (out.length < 2) {
    try {
      const res = await ovSearch(q, "");
      res.forEach(it => { if (out.length >= 6 || (it.width && it.width < 800)) return;
        out.push({ src: it.thumbnail || it.url, full: it.url, cap: it.title || "", by: it.creator || "", lic: (it.license || "").toUpperCase(), page: it.foreign_landing_url || it.url }); });
    } catch (e) { }
  }
  if (out.length) { photoMem[q] = out; store.set("cmgal", photoMem); }
  return out;
}
function hydrateImages(root) {
  (root || document).querySelectorAll(".simg[data-q]:not(.done)").forEach(async el => {
    el.classList.add("done");
    const imgs = await placePhotos(el.dataset.q);
    if (!imgs.length) { el.remove(); return; }
    el.classList.add("gal-wrap");
    el.innerHTML = `<div class="gal" tabindex="0" aria-label="תמונות">${imgs.map((im, i) => `<figure>
        <img src="${esc(im.src)}" alt="${esc(im.cap)}" loading="${i ? "lazy" : "eager"}" decoding="async" referrerpolicy="no-referrer" onerror="this.closest('figure').remove()">
        <figcaption>${el.dataset.note ? `<span>${esc(el.dataset.note)}</span>` : ""}<a href="${esc(im.page)}" target="_blank" rel="noopener">📷 ${esc(im.by || "photo")}${im.lic ? " · " + esc(im.lic) : ""}</a></figcaption></figure>`).join("")}</div>
      ${imgs.length > 1 ? `<span class="gcount" dir="ltr">1 / ${imgs.length}</span>` : ""}`;
    const g = el.querySelector(".gal"), c = el.querySelector(".gcount");
    if (c) g.addEventListener("scroll", () => { const figs = [...g.children]; const gr = g.getBoundingClientRect(); let best = 0, bd = 1e9;
      figs.forEach((f, i) => { const r = f.getBoundingClientRect(), dd = Math.abs((r.left + r.width / 2) - (gr.left + gr.width / 2)); if (dd < bd) { bd = dd; best = i; } });
      c.textContent = `${best + 1} / ${figs.length}`; }, { passive: true });
  });
}
function infoHTML(inf, name) {
  const q = name && PLACEQ[name] && !NO_PHOTO.test(PLACEQ[name]) ? PLACEQ[name] : null;
  const photos = q ? `<div class="simg" data-q="${esc(q)}"><span class="sk"></span></div>` : "";
  return `<div class="sinfo">${photos}<div><h4>מה זה</h4><p>${esc(inf.a)}</p></div><div><h4>מה מחכה שם</h4><p>${esc(inf.e)}</p></div>
    <div class="gold"><h4>טיפ זהב</h4>${inf.t.map(t => `<p>${esc(t.replace(/^💡\s*/, ""))}</p>`).join("")}</div></div>`;
}
function stopLI(d, s, i, key, numHTML, prevLL, fromLabel, cls) {
  const inf = INFO[s.n], op = inf && openStops.has(key);
  const body = `<span class="st-n">${s.i ? `<span aria-hidden="true">${s.i}</span> ` : ""}${esc(s.n)}</span>${s.x || s.t ? `<span class="st-x">${s.t ? `<b>${esc(s.t)}</b> ` : ""}${s.x ? esc(s.x) : ""}</span>` : ""}`;
  return `<li class="${cls || ""}">${numHTML}
    ${inf ? `<button class="st-b st-btn" data-info="${key}" aria-expanded="${op}">${body}<span class="st-more">${op ? "סגירה ▲" : "מה זה? ▼"}</span></button>` : `<div class="st-b">${body}</div>`}
    <a class="nav" href="${gdest(s.addr || s.ll, s.drive ? "driving" : "")}" target="_blank" rel="noopener" aria-label="ניווט אל ${esc(s.n)}">➤</a>
    <div class="leg">${legLine(prevLL, s, fromLabel, d.mode === "car")}${legButtons(s)}</div>
    ${op ? infoHTML(inf, s.n) : ""}</li>`;
}
function stopsHTML(d) {
  const done = doneSet(d);
  return `<ol class="stops">${d.stops.map((s, i) => { const ok = done.has(i);
    const num = `<button class="num" data-done="${i}" aria-label="${ok ? "בטל סימון" : "סמן כבוצע"}: ${esc(s.n)}">${ok ? "✓" : i + 1}</button>`;
    return stopLI(d, s, i, "s:" + i, num, i ? d.stops[i - 1].ll : null, null, ok ? "ok" : ""); }).join("")}</ol>`;
}
function optHTML(d) {
  if (!d.opt || !d.opt.length) return "";
  const ob = d.optBase || { ll: d.stops[0].ll, n: "מהתחנה הראשונה" }, car = d.mode === "car";
  return `<section class="route optsec"><h3 class="sect-title">אופציונלי, מחליטים במהלך היום</h3>
    <ol class="stops">${d.opt.map((o, i) => stopLI(d, Object.assign({}, o, { i: null, optUber: !car && !o.noUber, x: o.tag + ". " + o.x + " " + o.f }), i, "o:" + i,
      `<span class="num fnum" aria-hidden="true">${o.i}</span>`, ob.ll, ob.n, "opt")).join("")}</ol>
    <p class="src">${esc(d.optNote || "הזמנים הם הערכה לפי מרחק.")}</p></section>`;
}
function remindHTML(d) {
  if (d.d !== today) return "";
  const now = Date.now(), out = [];
  d.stops.forEach(s => { if (!s.t || !/^\d\d:\d\d$/.test(s.t)) return;
    const t = new Date(`${d.d}T${s.t}:00-05:00`).getTime(), m = Math.round((t - now) / 60000);
    if (m > 0 && m <= 90) out.push(`בעוד ${m} דק': ${s.n}`); });
  return out.length ? `<div class="remind">⏰ ${out.map(esc).join(" · ")}</div>` : "";
}
function renderDay() {
  const d = curDay();
  const dateStr = new Date(d.d + "T12:00:00").toLocaleDateString("he-IL", { day: "numeric", month: "long" });
  return `<section class="hero${heroEnter ? " enter" : ""}" aria-label="${esc(SCENES[d.scene].label)}">${sceneSVG(d.scene)}<div class="txt">
     <span class="place">${esc(SCENES[d.scene].label)}</span><h2>${esc(d.title)}</h2>
     <span class="meta"><span>יום ${dayIdx + 1} מתוך ${DAYS.length} · ${d.dow}, ${dateStr}</span><span>בסוף היום: <b>${esc(d.sleep)}</b></span></span></div></section>
   ${remindHTML(d)}
   ${wxHTML(d)}
   <details class="alertbox" id="alerts" open><summary>חשוב לדעת (${(d.alerts || ALERTS).length})</summary><div class="alerts">${(d.alerts || ALERTS).map(a => `<div class="alert ${a.lvl}"><span class="dot"></span><div>${a.t}</div></div>`).join("")}</div></details>
   ${nextHTML(d)}
   <section class="route"><div class="route-h"><h3 class="sect-title">מסלול היום</h3>
     <div class="actions"><button class="btn" id="mapbtn" type="button">🗺️ מפה</button><a class="btn" href="${routeURL(d)}" target="_blank" rel="noopener">מסלול בגוגל מפות</a></div></div>
     <div id="map" class="map" hidden></div>${stopsHTML(d)}
     <p class="src">בכל תחנה: כמה זמן ברכב, או ברגל כשקרוב, מהתחנה הקודמת. הכל הערכה לפי מרחק, בלי פקקים, חיפוש חניה ושלג.</p>
     ${d.prep ? `<div class="prep"><b>להכנה:</b> ${esc(d.prep)}</div>` : ""}</section>
   ${optHTML(d)}
   ${d.planB ? `<details class="more" id="pb-${d.d}"><summary>תוכנית ב'</summary><div class="note">${d.planB}</div></details>` : ""}
   ${d.items && d.items.length ? `<details class="more" id="bk-${d.d}"><summary>שעות פתיחה (${d.items.length})</summary><div class="cards">${d.items.map(itemHTML).join("")}</div></details>` : ""}
   ${d.events && d.events.length ? `<details class="more" id="ev-${d.d}"><summary>מה קורה בסביבה (${d.events.length})</summary>
     <div class="evts">${d.events.map(e => `<div class="evt"><b>${esc(e.n)}</b><span>${esc(e.w)} · ${esc(e.t)}</span>${e.x ? `<span>${esc(e.x)}</span>` : ""}</div>`).join("")}</div>${d.eventsNote ? `<p class="src">${esc(d.eventsNote)}</p>` : ""}</details>` : ""}`;
}
const APP_VERSION = "2026.12.25-1";
async function forceUpdate() {
  toast("מעדכן…");
  try { if (window.caches) for (const k of await caches.keys()) await caches.delete(k);
    if (navigator.serviceWorker) for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); } catch (e) { }
  location.reload();
}
function renderPack() {
  const done = store.get("tn:pack", {}), n = PACK.filter((_, i) => done[i]).length;
  return `<section class="group"><h2>מה לקחת</h2><div class="progress"><i style="width:${Math.round(n / PACK.length * 100)}%"></i></div>
   <p class="src">${n} מתוך ${PACK.length} מוכנים. הסימונים נשמרים רק בטלפון הזה.</p>
   <div class="pack">${PACK.map((p, i) => `<label for="pk${i}"><input type="checkbox" id="pk${i}" data-i="${i}" ${done[i] ? "checked" : ""}><span>${esc(p)}</span></label>`).join("")}</div></section>
   <section class="ver"><span>גרסה ${APP_VERSION}</span><button class="btn" id="updbtn" type="button">🔄 לבדוק עדכונים</button></section>`;
}

/* ---------- bookings tab: what is booked and what still needs booking (no confirmation numbers, the link is public) ---------- */
function renderDocs() {
  const done = store.get("tn:book", {}), left = BOOK.filter(b => !done[b.id]).length;
  return `<section class="group"><h2>מה כבר מוזמן</h2>${BOOKED.map(g => `<article class="card k-${g.k}"><div class="kind">${esc(g.kind)}</div><h3>${esc(g.t)}</h3>
      ${g.sub ? `<p>${esc(g.sub)}</p>` : ""}${g.facts ? `<dl class="facts">${g.facts.map(([l, v]) => `<dt>${esc(l)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>` : ""}
      ${g.note ? `<div class="note">${esc(g.note)}</div>` : ""}
      <div class="actions">${g.addr ? `<a class="btn primary" href="${gdest(g.addr)}" target="_blank" rel="noopener">ניווט</a>` : ""}${g.phone ? `<a class="btn" href="tel:${g.phone.replace(/[^+\d]/g, "")}">${esc(g.phone)}</a><button class="btn" data-copy="${esc(g.phone)}">העתקה</button>` : ""}${g.u ? `<a class="btn" href="${g.u}" target="_blank" rel="noopener">${esc(g.ul || "אתר")}</a>` : ""}</div></article>`).join("")}
      <p class="src">מספרי הזמנה, קודים ופרטים אישיים לא מופיעים כאן כי הקישור ציבורי. הם נמצאים במייל של מור.</p></section>
    <section class="group"><h2>להזמין מראש</h2><div class="progress"><i style="width:${Math.round((BOOK.length - left) / BOOK.length * 100)}%"></i></div>
      <p class="src">${left ? `נשארו ${left} מתוך ${BOOK.length}` : "הכל הוזמן"}. הסימונים נשמרים רק בטלפון הזה.</p>
      <div class="pack">${BOOK.map(b => `<label for="${b.id}" class="bk"><input type="checkbox" id="${b.id}" data-bk="${b.id}" ${done[b.id] ? "checked" : ""}><span><b>${esc(b.t)}</b><small>${esc(b.x)}</small></span><a class="mini" href="${b.u}" target="_blank" rel="noopener">להזמנה</a></label>`).join("")}</div></section>`;
}
let heroEnter = true, lastKey = "";
function render() {
  if (typeof ttsStop === "function" && ttsOn) ttsStop(true);
  document.querySelectorAll(".tab").forEach(t => t.setAttribute("aria-selected", t.dataset.view === view));
  const d = curDay(), key = d.d;
  heroEnter = view === "days" && key !== lastKey; if (view === "days") lastKey = key;
  document.documentElement.style.setProperty("--hdr", view === "days" ? SCENES[d.scene].hdr : "#0E5E6F");
  const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = view === "days" ? SCENES[d.scene].hdr : "#0E5E6F";
  renderStrip();
  const open = [...document.querySelectorAll("details")].map(x => [x.id, x.open]);
  const mapOpen = !$("#map")?.hidden;
  if (mapInst) { mapInst.remove(); mapInst = null; }
  /* Never leave the screen blank: if a tab's code is not loaded yet or throws, show a retry button. */
  let html;
  try { html = view === "days" ? renderDay() : view === "food" ? renderFood() : view === "discover" ? renderDiscover() : view === "learn" ? renderLearn() : view === "docs" ? renderDocs() : renderPack(); }
  catch (err) {
    console.error(err);
    if (document.readyState !== "complete" && !render.retry) { render.retry = true; addEventListener("load", () => { render.retry = false; render(); }, { once: true }); }
    html = `<section class="group"><h2>משהו לא נטען</h2><p class="src">נסו שוב.</p><button class="btn primary" id="retrybtn" type="button">🔄 נסו שוב</button></section>`;
  }
  $("#view").innerHTML = html;
  const rb = $("#retrybtn"); if (rb) rb.onclick = () => render();
  if (view === "food" && typeof initFood === "function" && !rb) initFood();
  open.forEach(([id, o]) => { const el = id && document.getElementById(id); if (el) el.open = o; });
  hydrateImages($("#view"));
  if (view === "days" && !rb) { $("#mapbtn").onclick = () => { const m = $("#map"); if (!m.hidden) { m.hidden = true; if (mapInst) { mapInst.remove(); mapInst = null; } } else showMap(d); };
    if (mapOpen && !heroEnter) showMap(d);
    const wr = $("#wxrefresh"); if (wr) wr.onclick = () => { wr.textContent = "מעדכן…"; loadWeather(true); }; }
  if (view === "docs") $("#view").querySelectorAll("[data-bk]").forEach(c => c.onchange = () => { const x = store.get("tn:book", {}); x[c.dataset.bk] = c.checked; store.set("tn:book", x); render() });
  if (view === "pack") { const u = $("#updbtn"); if (u) u.onclick = forceUpdate;
    $("#view").querySelectorAll("input").forEach(c => c.onchange = () => { const x = store.get("tn:pack", {}); x[c.dataset.i] = c.checked; store.set("tn:pack", x); render() }); }
}

document.addEventListener("click", e => {
  const c = e.target.closest("[data-copy]"); if (c) { copy(c.dataset.copy); return }
  const inf = e.target.closest("[data-info]"); if (inf) { toggleInfo(inf); return }
  const nx = e.target.closest("[data-nxinfo]"); if (nx) { toggleNextInfo(nx); return }
  const dn = e.target.closest("[data-done]"); if (dn) { nextInfoOpen = false; toggleDone(curDay(), +dn.dataset.done); return }
});
document.querySelectorAll(".tab").forEach(t => t.onclick = () => { view = t.dataset.view; store.set("tn:view", view); render(); window.scrollTo({ top: 0 }) });
/* Swipe between tabs. RTL: finger moving right = next tab. Ignored on things that scroll sideways, maps and form fields. */
(function swipeTabs() {
  let sx = 0, sy = 0, st = 0, ok = false;
  const scrollsX = el => { for (; el && el !== document.body; el = el.parentElement) { if (el.matches?.(".leaflet-container,input,textarea,select")) return true; const o = getComputedStyle(el).overflowX; if ((o === "auto" || o === "scroll") && el.scrollWidth > el.clientWidth + 2) return true; } return false; };
  addEventListener("touchstart", e => { const t = e.touches[0]; ok = e.touches.length === 1 && !scrollsX(e.target); sx = t.clientX; sy = t.clientY; st = Date.now(); }, { passive: true });
  addEventListener("touchend", e => {
    if (!ok) return; ok = false;
    const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) < 70 || Math.abs(dx) < 2 * Math.abs(dy) || Date.now() - st > 700) return;
    const tabs = [...document.querySelectorAll(".tab")], i = tabs.findIndex(x => x.dataset.view === view), n = tabs[i + (dx > 0 ? 1 : -1)];
    if (n) { n.click(); n.scrollIntoView({ inline: "nearest", block: "nearest" }); }
  }, { passive: true });
})();

render();
/* The tab scripts load after this file; draw again once they are all there. */
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => render(), { once: true });
requestAnimationFrame(() => setTimeout(() => loadWeather(true), 0));
setInterval(() => { if (view === "days" && $("#map") && $("#map").hidden) render(); }, 5 * 60000);
setInterval(() => loadWeather(true), 30 * 60000);
if ("serviceWorker" in navigator && location.protocol === "https:" && location.hostname.endsWith("github.io")) {
  const hadController = !!navigator.serviceWorker.controller; let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadController && !reloaded) { reloaded = true; location.reload(); } });
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(r => r.update()).catch(() => { });
}

/* ---------- Large text: a per-phone switch (saved on this phone only). Scales every font size in style.css by 1.3, layout stays. ---------- */
function buildBigCSS() {
  const out = [], S = 1.3;
  const walk = (rules, wrap) => { for (const r of rules) {
    if (r.cssRules && r.media) { walk(r.cssRules, "@media " + r.media.mediaText); continue; }
    if (!r.style || !r.selectorText) continue;
    const m = /^([\d.]+)px$/.exec(r.style.fontSize || ""); if (!m) continue;
    const sel = r.selectorText.split(",").map(s => s.trim().startsWith(":root") ? s : "html.big " + s.trim()).join(",");
    const rule = `${sel}{font-size:${(m[1] * S).toFixed(1)}px}`;
    out.push(wrap ? `${wrap}{${rule}}` : rule); } };
  for (const sh of document.styleSheets) { try { walk(sh.cssRules, ""); } catch (e) { } }
  out.push("html.big body{font-size:19.5px}");
  const st = document.createElement("style"); st.id = "bigcss"; st.textContent = out.join("\n"); document.head.appendChild(st);
}
function applyBig(on) {
  if (on && !document.getElementById("bigcss")) buildBigCSS();
  document.documentElement.classList.toggle("big", on);
  const b = $("#bigbtn"); if (b) { b.setAttribute("aria-pressed", on); b.textContent = on ? "אותיות רגילות" : "אותיות גדולות"; }
}
applyBig(store.get("tn:big", false));
$("#bigbtn").onclick = () => { const on = !store.get("tn:big", false); store.set("tn:big", on); applyBig(on); };
