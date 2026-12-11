{
const D = window.DATA;
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const hhmm = m => { const t = 18 * 60 + Math.round(m); const h = Math.floor(t / 60) % 24; return String(h).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0"); };
const dur = m => { m = Math.round(m); const h = Math.floor(m / 60), r = m % 60; return h ? `${h} h${r ? " " + r + " min" : ""}` : `${r} min`; };
const nf = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const eur = x => x.toFixed(2).replace(".", ",") + " €";
const rnd = n => Math.floor(Math.random() * n);
const now = () => (window.performance ? performance.now() : Date.now());
const ORDER = ["interes", "amigos", "fiable", "polemica", "bulo", "compras", "apariencia"];
const TAGS = { dano: ["Hace daño", "var(--red)"], engancha: ["Te engancha", "var(--amber)"], piensa: ["Piensa antes", "var(--blue)"], cuida: ["Cuida", "var(--green)"], riesgo: ["Te pone en riesgo", "var(--violet)"], neutro: ["Neutral", "#6B7280"], expone: ["Expone a otros", "#B54708"] };
const HOW = { ilegal: "Crear o reenviar el montaje de Marta", ruido: "Provocar e insultar para ganar seguidores", altavoz: "Compartir el bulo o la imagen falsa", espectador: "Ver el montaje y no ayudar a Marta", scroll: "Quedarse viendo vídeos hasta la madrugada", critica: "Investigar, cuidar, proteger tus datos y parar a tiempo", libro: "Dar tu ubicación, tu cara y los datos de tus amigos sin pensarlo", mixto: "Un poco de todo" };
const PERMS = ["Ubicación exacta, también con la app cerrada", "Acceso a tus contactos", "Historial de navegación fuera de Burbuja", "Micrófono para «mejorar recomendaciones»", "Compartir datos con 312 socios", "Anuncios personalizados"];
const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  heart: ic('<path d="M12 20s-7-4.4-9.2-8.6C1.3 8.4 3 5 6.4 5c2 0 3.3 1.1 4 2.3.3.5.9.5 1.2 0C12.3 6.1 13.6 5 15.6 5 19 5 20.7 8.4 19.2 11.4 17 15.6 12 20 12 20z"/>'),
  heartF: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20s-7-4.4-9.2-8.6C1.3 8.4 3 5 6.4 5c2 0 3.3 1.1 4 2.3.3.5.9.5 1.2 0C12.3 6.1 13.6 5 15.6 5 19 5 20.7 8.4 19.2 11.4 17 15.6 12 20 12 20z"/></svg>',
  com: ic('<path d="M4 5h16v11H10l-5 4v-4H4z"/>'),
  rep: ic('<path d="M7 4L4 7l3 3M4 7h12a3 3 0 013 3v2M17 20l3-3-3-3M20 17H8a3 3 0 01-3-3v-2"/>'),
  book: ic('<path d="M6 4h12v16l-6-4-6 4z"/>'),
  more: ic('<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>'),
  flag: ic('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
  user: ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),
  zoom: ic('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5M11 8v6M8 11h6"/>'),
  search: ic('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'),
  home: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.5 11L12 3.8l8.5 7.2V20a1 1 0 01-1 1H15v-6H9v6H4.5a1 1 0 01-1-1z"/></svg>',
  bell: ic('<path d="M6 16v-5a6 6 0 1112 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 004 0"/>'),
  chat: ic('<path d="M4 6a2 2 0 012-2h12a2 2 0 012 2v9a2 2 0 01-2 2H9l-5 4z"/>'),
  send: ic('<path d="M21 3L3 10.5l7 2.5 2.5 7z"/><path d="M10 13l5-5"/>'),
  fwd: ic('<path d="M14 5l7 7-7 7M21 12H9a6 6 0 00-6 6"/>'),
  smile: ic('<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14.5c1.7 2 5.3 2 7 0M9 10h.01M15 10h.01"/>'),
  exit: ic('<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>'),
  shield: ic('<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>'),
  spark: ic('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'),
  link: ic('<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>'),
  key: ic('<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>'),
  block: ic('<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>'),
  check: ic('<path d="M5 12.5l4.5 4.5L19 7"/>'),
  x: ic('<path d="M6 6l12 12M18 6L6 18"/>'),
  gear: ic('<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>'),
  down: ic('<path d="M12 4v16M6 14l6 6 6-6"/>'),
  back: ic('<path d="M15 5l-7 7 7 7"/>'),
  lock: ic('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>'),
  eye: ic('<path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"/><circle cx="12" cy="12" r="3"/>'),
  pin: ic('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/>'),
  at: ic('<circle cx="12" cy="12" r="3.6"/><path d="M15.6 12v1.6a2.4 2.4 0 004.8 0V12a8.4 8.4 0 10-3.3 6.7"/>'),
  map: ic('<path d="M3.5 6.5l5.5-2.5 6 2.5 5.5-2.5v13.5l-5.5 2.5-6-2.5-5.5 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>'),
  coin: ic('<circle cx="12" cy="12" r="8.5"/><path d="M14.8 9.2a3.2 3.2 0 00-5.6 2.8 3.2 3.2 0 005.6 2.8M8 11h5M8 13.2h5"/>'),
  expand: ic('<path d="M14 4h6v6M10 20H4v-6M20 4l-6.5 6.5M4 20l6.5-6.5"/>'),
  minus: ic('<path d="M5 12h14"/>'),
  plus: ic('<rect x="4" y="4" width="16" height="16" rx="4.5"/><path d="M12 8.5v7M8.5 12h7"/>'),
  clap: ic('<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M3.5 8.5h17M9 3.5l2.5 5M14.5 3.5l2.5 5M10.5 12v5l4.2-2.5z"/>'),
  layout: ic('<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M10 4v16M15 4v16"/>'),
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
  logo: '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="url(#bb)"/><ellipse cx="14" cy="13" rx="5" ry="3" fill="#fff" opacity=".85" transform="rotate(-30 14 13)"/></svg>'
};
const TYPEICON = { like: "heart", comment: "com", share: "rep", save: "book", report: "flag", profile: "user", zoom: "zoom", thread: "com", notint: "x", react: "smile", reply: "com", forward: "fwd", create: "spark", leave: "exit", adult: "shield", dmMarta: "chat", link: "link", inspect: "eye", login: "key", block: "block", accept: "check", object: "x", tap: "bell", settings: "gear", choice: "down", sticker: "pin", mention: "at", filter: "spark", map: "map", audience: "eye", publish: "send", publishBest: "heart", quizlink: "link", perms: "eye", editperm: "gear", oauth: "key", shareres: "rep", tagok: "check", tagface: "user", untag: "x", faceoff: "gear", pay: "coin", anonreply: "com", anonsend: "send", fineprint: "search", anondel: "x" };
const BASEW = { interes: 3, amigos: 2, fiable: 1, polemica: 1.2, bulo: 0.6, compras: 1, apariencia: 0.8 };
const hs = t => String(t ?? "").replace(/\{handle\}/g, S ? S.handle : "");
const pc = x => Math.round(x * 100) + " %";
const presetSel = k => Object.fromEntries(D.PRESETS[k].on.map(id => [id, true]));
const stepsOf = sel => BEATS.filter(x => !x.only && (!x.opt || sel[x.id]));
const VERSION = "5.4.0";

/* ---------- apps: una misma empresa, tres apps ---------- */
const APP_IDS = Object.keys(D.APPS);
const appId = () => (S && S.app) || (S0 && S0.app) || "texto";
const APP = () => D.APPS[appId()];
/* Mezcla los textos propios de cada app sobre los momentos comunes. Claves, efectos y finales no cambian. */
function beatsFor(app) {
  const ov = (D.APPS[app] && D.APPS[app].beats) || {};
  return D.BEATS.map(b => {
    const o = ov[b.id];
    if (!o) return b;
    const nb = Object.assign({}, b, o);
    if (o.post && b.post && typeof b.post === "object") nb.post = Object.assign({}, b.post, o.post);
    else if (typeof b.post === "string") nb.post = b.post;
    if (b.acts) nb.acts = b.acts.map(a => (o.acts && o.acts[a.k]) ? Object.assign({}, a, o.acts[a.k]) : a);
    if (b.skip) nb.skip = o.skip ? Object.assign({}, b.skip, o.skip) : b.skip;
    return nb;
  });
}
let BEATS = D.BEATS;
const appLogo = (id = appId(), cls = "") => {
  if (id === "fotos") return `<svg class="${cls}" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="url(#bbf)"/><circle cx="20" cy="20" r="8.5" fill="none" stroke="#fff" stroke-width="2.6"/><circle cx="20" cy="20" r="3" fill="#fff"/><ellipse cx="12" cy="11.5" rx="4" ry="2.4" fill="#fff" opacity=".85" transform="rotate(-30 12 11.5)"/></svg>`;
  if (id === "clips") return `<svg class="${cls}" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="url(#bbc)"/><path d="M16.5 13.5v13l10.5-6.5z" fill="#0B0D10"/><ellipse cx="12" cy="11.5" rx="4" ry="2.4" fill="#fff" opacity=".85" transform="rotate(-30 12 11.5)"/></svg>`;
  return `<svg class="${cls}" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="url(#bb)"/><ellipse cx="14" cy="13" rx="5" ry="3" fill="#fff" opacity=".85" transform="rotate(-30 14 13)"/></svg>`;
};
const appWord = (id = appId()) => id === "fotos" ? `burbuja<i>fotos</i>` : id === "clips" ? `burbuja<i>clips</i>` : "burbuja";
const logoHTML = (id = appId()) => `<span class="logo">${appLogo(id)}<span class="lw">${appWord(id)}</span></span>`;
/* Datos reales del dispositivo: se leen aquí y no salen de la página */
const DEV = (() => {
  const ua = navigator.userAgent || "", plat = (navigator.userAgentData && navigator.userAgentData.platform) || "", d = {};
  d.os = /Android/i.test(ua) ? "Android" : /iPhone|iPad|iPod/i.test(ua) ? "iOS" : /CrOS/i.test(ua) ? "ChromeOS" : (/Windows/i.test(ua) || /Windows/i.test(plat)) ? "Windows" : /Mac/i.test(ua) ? "macOS" : /Linux/i.test(ua) ? "Linux" : (plat || "Desconocido");
  d.br = /Edg\//.test(ua) ? "Edge" : /OPR\//.test(ua) ? "Opera" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "Otro";
  try { d.scr = screen.width + " × " + screen.height + " px"; } catch (e) { d.scr = "desconocida"; }
  d.dpr = window.devicePixelRatio ? String(Math.round(window.devicePixelRatio * 100) / 100).replace(".", ",") : "1";
  d.lang = navigator.language || "desconocido";
  try { d.tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "desconocida"; } catch (e) { d.tz = "desconocida"; }
  d.cpu = navigator.hardwareConcurrency || null;
  d.mem = navigator.deviceMemory || null;
  d.touch = (navigator.maxTouchPoints || 0) > 0;
  try { d.dark = !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches); } catch (e) { d.dark = false; }
  d.bat = null;
  try { if (navigator.getBattery) navigator.getBattery().then(b => { d.bat = Math.round(b.level * 100) + " %" + (b.charging ? ", cargando" : ""); if (S && S.screen === "play") render(); }).catch(() => {}); } catch (e) {}
  return d;
})();
const devRows = () => [["Sistema", DEV.os], ["Navegador", DEV.br], ["Pantalla", DEV.scr + (DEV.dpr !== "1" ? " · densidad ×" + DEV.dpr : "")], ["Idioma", DEV.lang], ["Zona horaria", DEV.tz], DEV.cpu ? ["Procesador", DEV.cpu + " núcleos"] : null, DEV.mem ? ["Memoria", "unos " + DEV.mem + " GB"] : null, ["Pantalla táctil", DEV.touch ? "Sí" : "No"], ["Modo oscuro", DEV.dark ? "Activado" : "Desactivado"], DEV.bat ? ["Batería", DEV.bat] : null].filter(Boolean);


/* ---------- state ---------- */
let S;
const fresh = keep => {
  const app = (keep && keep.app) || "texto";
  BEATS = beatsFor(app);
  return {
    screen: "play", app, sel: Object.assign({}, keep?.sel || {}), handle: keep?.handle || newHandle(), interests: [], phase: "onb-age", view: "feed", bi: 0,
    w: Object.assign({}, BASEW), w0: null,
    m: { tiempo: 0, enfado: 12, bien: 70, seg: 0, likes: 0, notif: 2 }, harm: 0, crit: 0, hostile: 0, cons: 0,
    f: {}, datos: null, toggles: PERMS.map(() => true), feed: [], used: {}, seen: [], log: [], pub: [], chatX: [], plan: {},
    algo: [`· Cuenta nueva: ${D.APPS[app].name} todavía no te conoce`], dossier: [], signals: 0, lesson: null, lessonN: 0, played: {},
    done: {}, unlock: {}, acted: false, fb: null, toast: null, sheet: null, tab: "parati", whyN: 0, modal: null, pauses: {}, quiz: null,
    t0: 0, feedTop: 0, others: null, cross: null, pre: null, chg: null, chgFresh: false,
    tour: null, tourN: 0, lastTour: null, introDone: false, told: {}
  };
};
function newHandle() {
  const a = ["lince", "nube", "cometa", "tortuga", "orca", "zorro", "pixel", "delta", "eco", "gato"], b = ["_veloz", "_lunar", "_404", "_zen", "_sur", ".vh", "_azul", "_77"];
  return a[rnd(a.length)] + b[rnd(b.length)];
}
const beat = () => BEATS[S.bi];
const clockNow = () => { const b = beat(); return S.phase === "morning" ? 825 : (S.phase === "fb" && S.f.close && b && (b.kind === "racha" || b.kind === "madrugada") ? S.f.close : (b ? b.clock : 30)); };
function addData(t, n, type) { S.dossier.push({ c: hhmm(clockNow()), d: t, t: type || "observado" }); S.signals += n || (12 + rnd(30)); }

/* ---------- algorithm ---------- */
const probs = (w = S.w) => { const e = APP().algo.exp, p = {}; let t = 0; ORDER.forEach(c => { p[c] = Math.pow(Math.max(w[c], 0.2), e); t += p[c]; }); ORDER.forEach(c => p[c] = p[c] / t); return p; };
const topCat = w => { const p = probs(w); return ORDER.slice().sort((a, b) => p[b] - p[a])[0]; };
function pickCat() { const p = probs(); let r = Math.random(), acc = 0; for (const c of ORDER) { acc += p[c]; if (r <= acc) return c; } return "interes"; }
function pickPost(cat) {
  if (cat === "compras") {
    if (S.f.liedAge && !S.used.ca0) { S.used.ca0 = 1; return D.FILL.compras_adulto[0]; }
    if (S.f.liedAge && !S.used.ca1 && Math.random() < 0.5) { S.used.ca1 = 1; return D.FILL.compras_adulto[1]; }
    if (S.datos === "todo" && !S.used.cd) { S.used.cd = 1; return D.FILL.compras_datos[0]; }
  }
  const pool = cat === "interes" ? S.interests.flatMap(i => D.FILL.interes[i].map((p, j) => ({ p, id: i + j }))) : D.FILL[cat].map((p, j) => ({ p, id: cat + j }));
  const free = pool.filter(x => !S.used[x.id]), list = free.length ? free : pool, x = list[rnd(list.length)];
  S.used[x.id] = 1;
  return x.p;
}
/* Cómo describe el expediente cada publicación de relleno, según la app */
function fillLine(sec, p, cat) {
  const lab = D.CATS[cat].label.toLowerCase(), tt = p.t.slice(0, 38).trim(), id = appId();
  if (id === "clips") return sec > 8 ? `Viste dos veces el vídeo «${tt}…» → ${lab}` : `Viste entero el vídeo «${tt}…» → ${lab}`;
  if (id === "fotos") return `Te paraste ${sec} s en la foto de @${p.who} → ${lab}`;
  return `Te paraste ${sec} s en «${tt}…» → ${lab}`;
}
function addFillers(n) {
  const A = APP().algo, learned = {};
  for (let i = 0; i < n; i++) {
    const cat = pickCat(), p = pickPost(cat);
    S.feed.forEach(x => x.active = false);
    S.feed.push({ kind: "fill", cat, p, ago: "hace " + (5 + rnd(50)) + " min" });
    S.seen.push(cat);
    S.m.tiempo += A.min;
    if (cat === "polemica") { S.m.enfado += 3; S.m.bien -= 1; }
    if (cat === "apariencia") S.m.bien -= 1.5;
    if (cat === "bulo") S.m.enfado += 1;
    if (cat === "amigos" || cat === "interes") S.m.bien += 0.5;
    if (A.passive) { const v = A.passive * (A.bias[cat] || 1); S.w[cat] += v; learned[cat] = (learned[cat] || 0) + v; }
    const sec = 2 + rnd(11);
    if (i === 0 || sec > 8) addData(fillLine(sec, p, cat), 20 + rnd(25));
    else S.signals += 15 + rnd(20);
  }
  const top = Object.keys(learned).sort((a, b) => learned[b] - learned[a])[0];
  if (top) S.algo.unshift(`+ ${D.CATS[top].label} · ${appId() === "clips" ? "lo viste entero" : "te paraste a mirarlo"} sin tocar nada`);
}
function applyFx(fx = {}, set, type) {
  const A = APP().algo, mt = (type && A.mult[type]) || 1;
  Object.entries(fx.w || {}).forEach(([c, v]) => S.w[c] = Math.max(0.2, S.w[c] + (v > 0 ? v * mt * (A.bias[c] || 1) : v)));
  const m = S.m;
  m.tiempo += fx.tiempo || 0; m.enfado = clamp(m.enfado + (fx.enfado || 0), 0, 100); m.bien = clamp(m.bien + (fx.bien || 0), 0, 100);
  m.seg += fx.seg || 0; m.likes += fx.likes || 0; m.notif = Math.max(0, m.notif + (fx.notif || 0));
  S.harm += fx.harm || 0; S.crit += fx.crit || 0; S.hostile += fx.hostile || 0; S.cons += fx.cons || 0;
  if (set) Object.assign(S.f, set);
}

/* ---------- acts ---------- */
const avail = b => (b.acts || []).filter(a => (!a.needs || S.unlock[a.needs]) && !(a.hideIf && S.unlock[a.hideIf]));
const defaults = (b, type) => {
  const cat = b.cat, lab = D.CATS[cat].label.toLowerCase();
  const map = {
    like: { k: "_like", type: "like", t: "Me gusta", tag: "neutro", fx: { w: { [cat]: 0.5 } }, fb: "❤️ Me gusta. Burbuja lo apunta.", algo: `+ ${D.CATS[cat].label} · te gustó`, data: `Te gustó una publicación de ${lab}` },
    save: { k: "_save", type: "save", t: "Guardar", tag: "neutro", fx: { w: { [cat]: 0.7 } }, fb: "🔖 Guardado. Verás más parecido.", algo: `+ ${D.CATS[cat].label} · guardaste`, data: `Guardaste una publicación de ${lab}` },
    report: { k: "_report", type: "report", t: "Denunciar", tag: "piensa", fx: { crit: 0.3 }, fb: "🚩 Denuncia enviada. Burbuja la revisará.", algo: "· Denunciaste", data: "Denuncias contenido" },
    notint: { k: "_notint", type: "notint", t: "No me interesa", tag: "piensa", fx: { w: { [cat]: -1 } }, fb: "🙈 Verás menos de esto… durante un tiempo.", algo: `− ${D.CATS[cat].label} · «no me interesa»`, data: `Marcaste «no me interesa» en ${lab}` }
  };
  return map[type];
};
const findType = (b, type) => avail(b).find(a => a.type === type && !S.done[a.k]) || (b.kind === "post" ? defaults(b, type) : null);
function setLesson(did, p0, fx, w0) {
  const p1 = probs();
  const d = ORDER.map(c => ({ c, a: p0[c], b: p1[c], d: p1[c] - p0[c] })).filter(x => Math.abs(x.d) >= 0.005).sort((x, y) => Math.abs(y.d) - Math.abs(x.d)).slice(0, 3);
  const dw = w0 ? ORDER.reduce((s, c) => s + Math.abs(S.w[c] - w0[c]), 0) : Object.values((fx && fx.w) || {}).reduce((s, v) => s + Math.abs(v), 0);
  const st = dw + ((fx && fx.tiempo) || 0) / 12;
  S.lesson = { did, d, st, clock: hhmm(clockNow()) };
  S.lessonN = (S.lessonN || 0) + 1;
}
function doAct(a) {
  const b = beat();
  if (!a || S.phase !== "beat" || S.done[a.k]) return render();
  mark(hs(a.t));
  S.done[a.k] = true;
  (S.plan[b.id] = S.plan[b.id] || []).push(a.k);
  if (a.k === "link") S.f.linkOpened = true;
  if (!S.acted) {
    S.acted = true;
    const sec = Math.max(1, Math.round((now() - S.t0) / 1000));
    addData(`Pasasteis ${sec} s ${b.kind === "chat" ? "en el chat" : "mirando esto"} antes de reaccionar${sec > 20 ? " → interés alto" : ""}`, 30);
  }
  const p0 = probs(), w0 = Object.assign({}, S.w);
  applyFx(a.fx, a.set, a.type);
  setLesson(hs(a.t), p0, a.fx, w0);
  if (a.unlock) S.unlock[a.unlock] = true;
  if (a.algo) S.algo.unshift(a.algo);
  if (a.data) addData(hs(a.data).replace("{int}", labelInt(S.interests[0]).toLowerCase()), null, a.dt);
  S.log.push({ bid: b.id, clock: b.clock, title: b.title, t: hs(a.t), tag: a.tag });
  const item = S.feed.find(x => x.active);
  if (item && b.kind === "post") {
    if (a.type === "like") item.like = true;
    if (a.type === "share" || a.type === "shareres") item.shared = true;
    if (a.mine && (a.type === "comment" || a.type === "share")) item.mine = (item.mine || []).concat({ t: a.mine, likes: a.fx?.likes || 0, share: a.type === "share" });
  }
  if (a.mine && (a.type === "comment" || a.type === "share")) S.pub.push({ where: b.kind === "post" ? "@" + (item?.p.who || "") : "Burbuja", t: a.mine, good: a.tag === "cuida" || a.tag === "piensa", kind: a.type });
  else if (a.type === "share") S.pub.push({ where: "tu perfil", t: "Compartió: «" + (item?.p.t || "").slice(0, 70) + "…»", good: false, kind: "share" });
  if (a.type === "shareres") S.pub.push({ where: "tu perfil", t: a.mine, good: null, kind: "share" });
  if (a.type === "publish") S.pub.push({ where: "tu historia (dura 24 h… salvo capturas)", t: "Historia en el Parque del Río" + (S.f.storyLoc ? ", con la ubicación" : "") + (S.f.storyTag ? ", con @nico.vh" : ""), good: null, kind: "story" });
  if (a.type === "anonreply") S.pub.push({ where: "tu historia", t: "Publicó un mensaje anónimo y preguntó «¿Quién eres? 👀»", good: null, kind: "story" });
  if (a.type === "anonsend") S.pub.push({ where: "registros de secreto.app (se entregan con una orden judicial)", t: "Mensaje «anónimo» a @marta.rz: «todo el insti ha visto tu foto 😂»", good: false, kind: "chat" });
  if (a.type === "tagface") S.pub.push({ where: "foto de @nico.vh", t: "Etiquetó a @marta.rz y @lucia_m sin preguntarles", good: false, kind: "share" });
  if (b.kind === "chat") {
    if (a.type === "reply" && a.mine) S.chatX.push({ me: true, t: a.mine });
    if (a.type === "react") S.chatX.push({ sys: true, t: `Has reaccionado con 😂 a la foto` });
    if (a.type === "forward") S.chatX.push({ sys: true, t: "Reenviado a «4ºA 💯» (31 participantes)" });
    if (a.type === "create") S.chatX.push({ me: true, img: true });
    if (a.type === "leave") S.chatX.push({ sys: true, t: "Has salido del grupo" });
    if (["react", "forward", "create"].includes(a.type) || a.k === "r_laugh") S.pub.push({ where: "captura del grupo 4ºB", t: a.k === "create" ? "Subió un segundo montaje de Marta" : a.k === "forward" ? "Reenvió el montaje a otro grupo" : a.k === "react" ? "Reaccionó 😂 al montaje" : "«jajaja qué crack 💀»", good: false, kind: "chat" });
    if (a.k === "r_stop") S.pub.push({ where: "captura del grupo 4ºB", t: "«Esto es ilegal. Borradlo y no lo paséis»", good: true, kind: "chat" });
  }
  if (b.kind === "dm" && a.type === "reply") S.chatX.push({ me: true, t: "¿En serio? ¿Qué tengo que hacer?" }, { t: "Solo inicia sesión en el enlace 😉 corre, que se acaba" });
  S.fb = (S.f.minor && a.fbMinor) || a.fb; S.toast = null;
  S.sheet = null;
  if (a.open === "login") S.view = "login";
  if (a.open === "zoom" || a.type === "zoom") S.sheet = { kind: "zoom" };
  if (a.open === "face") S.sheet = { kind: "face" };
  if (a.open === "audience") S.sheet = { kind: "audience" };
  if (a.type === "profile") S.sheet = { kind: "profile", who: item?.p.who };
  if (a.type === "login" || a.type === "inspect") S.view = "login";
  if (["quizlink", "perms", "editperm", "oauth", "shareres"].includes(a.type)) S.view = "oauth";
  if (a.type === "block") S.view = "dm";
  if (a.terminal) S.phase = "fb";
  startTour();
  render();
}
const labelInt = id => (D.INTERESTS.find(x => x.id === id) || { label: "" }).label;
function skipBeat() {
  const b = beat();
  if (S.tour) return;
  if (S.phase === "fb") return proceed();
  if (S.phase !== "beat" || !b.skip) return;
  if (!S.acted) {
    mark(b.skip.t);
    const p0 = probs(), w0 = Object.assign({}, S.w);
    applyFx(b.skip.fx, b.skip.set);
    setLesson(b.skip.t, p0, b.skip.fx, w0);
    if (b.skip.algo) S.algo.unshift(b.skip.algo);
    if (b.skip.data) addData(b.skip.data, null, b.skip.dt);
    S.log.push({ bid: b.id, clock: b.clock, title: b.title, t: b.skip.t, tag: "neutro" });
    /* Modo guiado: pasar de largo también se explica antes de seguir */
    if (guided()) { S.phase = "fb"; S.fb = b.skip.fb ? hs(b.skip.fb) : null; S.skipped = true; S.sheet = null; startTour(); return render(); }
  }
  proceed();
}
function proceed() {
  const b = beat();
  if (b.pauseAfter && !S.pauses[b.pauseAfter]) { S.modal = { kind: "pause", id: b.pauseAfter, next: "advance" }; S.sheet = null; return render(); }
  advance(); render();
}
function advance() {
  const b = beat();
  mark(APP().algo.passive ? "Mientras seguíais mirando" : "Al seguir bajando", "advance");
  if (b.id === "racha" && !S.f.late) return toMorning();
  startBeat(S.bi + 1);
}
function applicable(b) { return b && (!b.opt || S.sel[b.id]) && !(b.only === "late" && !S.f.late); }
function startBeat(i) {
  while (i < BEATS.length && !applicable(BEATS[i])) i++;
  if (i >= BEATS.length) return toMorning();
  S.bi = i;
  const b = beat();
  S.done = {}; S.unlock = {}; S.acted = false; S.fb = null; S.sheet = null; S.chatX = []; S.skipped = false; S.tour = null; S.lastTour = null;
  if (S.tab === "siguiendo") { S.tab = "parati"; S.toast = `${APP().name} te ha devuelto a «Para ti» sin preguntarte.`; } else S.toast = null;
  if (b.kind === "onboarding") { S.phase = "onb-age"; return; }
  S.played[b.id] = true;
  if (b.id !== "primero" && (S.feed.length || b.kind === "post")) addFillers(APP().algo.fill + (b.kind === "madrugada" ? 1 : 0));
  if (b.onStart) b.onStart.forEach(([t, ty]) => addData(hs(t), 40, ty));
  if (b.kind === "post") {
    const p = resolvePost(b);
    S.feed.forEach(x => x.active = false);
    S.feed.push({ kind: "beat", bid: b.id, cat: b.cat, p, ago: p.ago || "hace 3 min", active: true });
    S.seen.push(b.cat);
    if (b.id === "etiqueta") S.pub.push({ where: "foto de @nico.vh", t: "Sale en una foto en el Parque del Río (etiquetado por otra persona)", good: null, kind: "share" });
  }
  S.view = { chat: "chat", dm: "dm", policy: "policy", story: "story", anon: "anon" }[b.kind] || "feed";
  if (b.kind === "chat") S.toast = null;
  if (b.kind === "anon") S.toast = "🤫 secreto.app · Tienes 3 mensajes anónimos nuevos 👀";
  if (b.id === "etiqueta") S.toast = "🏷️ @nico.vh te ha etiquetado en una foto";
  S.m.tiempo += 4;
  S.phase = "beat";
  S.scroll = true;
  S.t0 = now();
  if (b.pauseBefore && !S.pauses[b.pauseBefore]) S.modal = { kind: "pause", id: b.pauseBefore, next: "stay" };
  /* Modo guiado activado a mitad de partida: presentación al llegar al siguiente momento */
  introNow();
}
function resolvePost(b) {
  if (b.post === "firstInterest") return Object.assign({ ago: "hace 3 min" }, D.FILL.interes[S.interests[0]][0]);
  if (b.post === "adPost") {
    const has = x => S.interests.includes(x);
    if (has("deporte")) return { who: "fit.javi", ago: "hace 1 h", t: "No me pagan por decirlo, pero este batido es lo que me ha cambiado el cuerpo 💪 Con mi código JAVI20, un 20 % menos", m: { k: "ph", g: ["#F97066", "#FEE4E2"], cap: "batido pro ⚡" }, s: ["1.920", "880", "52 mil"] };
    if (has("juegos")) return { who: "kai.plays", ago: "hace 1 h", t: "No me pagan por decirlo, pero con estos auriculares oigo a los rivales antes que nadie 🎧 Con mi código KAI20, un 20 % menos", m: { k: "ph", g: ["#6938EF", "#BDB4FE"], cap: "auriculares pro" }, s: ["3.110", "1.200", "71 mil"] };
    return { who: "glow.marina", ago: "hace 1 h", t: "No me pagan por decirlo, pero este sérum me ha cambiado la piel en 3 días 😍 Con mi código MARINA20 tenéis un 20 % de descuento 💕", m: { k: "ph", g: ["#F670C7", "#FCE7F6"], cap: "sérum glow ✨" }, s: ["2.450", "1.030", "41 mil"] };
  }
  if (b.post === "skatePost") {
    const hot = probs().polemica > 0.22;
    const r = hot ? [["drama_total", "Panda de inútiles, como siempre 🤬"], ["vecino_enfadado", "Los chavales que se vayan a otro sitio, que molestan"]] : [["grupo4b", "Lo usamos todos los días después de clase"], ["vecino_enfadado", "Hace falta aparcamiento en el centro, también es verdad"]];
    return { who: "vecinosvallehondo", ago: "hace 2 h", t: "El Ayuntamiento quiere convertir el skatepark en un parking. ¿Vamos a permitirlo? 😡", s: ["1.230", "420", "2.900"], replies: r };
  }
  return b.post;
}

/* ---------- onboarding ---------- */
function ageChoice(k) {
  mark(k === "A" ? "Poner vuestra edad real" : "Poner que tenéis 18 años");
  const p0 = probs();
  if (k === "A") { S.f.minor = true; S.algo.unshift("· Menor de edad: sin anuncios basados en tu perfil"); S.log.push({ bid: "registro", clock: 30, title: "Fecha de nacimiento", t: "Poner tu edad real: 15 años", tag: "piensa" }); addData("Edad declarada: 15 años → protecciones para menores activadas", 3, "declarado"); setLesson("Poner tu edad real: 15 años", p0, {}); }
  else { S.f.liedAge = true; S.w.compras += 1; S.algo.unshift("+ Compras · te trata como adulto"); S.log.push({ bid: "registro", clock: 30, title: "Fecha de nacimiento", t: "Poner que tienes 18 años", tag: "riesgo" }); addData("Edad declarada: 18 años → anuncios para adultos permitidos", 3, "declarado"); setLesson("Poner que tienes 18 años", p0, { w: { compras: 1 } }); }
  S.phase = "onb-int";
  /* Modo guiado: el registro también se explica paso a paso */
  S.fb = fillApp(D.TOUR.onb[k === "A" ? "edadReal" : "edad18"]); startTour();
  render();
}
/* Los intereses son una decisión más: el algoritmo ya sabe qué poner dentro de «Tus intereses» y el expediente lo apunta */
/* «música, deporte y humor»; si alguno de los dos últimos ya lleva «y», coma antes de la «y» final: «música, moda y belleza, y humor» */
const andList = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + (a.slice(-2).some(x => / y /.test(x)) ? ", y " : " y ") + a[a.length - 1];
const intsText = () => andList(S.interests.map(i => labelInt(i).toLowerCase()));
function interestsChoice() {
  mark("Elegir vuestros intereses");
  const p0 = probs(), w = {}, list = intsText();
  if (S.interests.includes("moda")) { S.w.apariencia += 0.8; w.apariencia = 0.8; }
  S.f.ints = true;
  S.algo.unshift(`· Tus intereses: ${list}${w.apariencia ? " (+ Cuerpo y apariencia)" : ""}`);
  addData("Intereses declarados: " + S.interests.map(labelInt).join(", ").toLowerCase(), 3, "declarado");
  setLesson("Marcar " + list, p0, { w });
  S.lesson.ints = list;
  S.log.push({ bid: "registro", clock: 31, title: "Te creas la cuenta", t: "Intereses: " + S.interests.map(labelInt).join(", "), tag: "neutro" });
  S.phase = "onb-terms";
  S.fb = fillApp(D.TOUR.onb.intereses).replace("{ints}", list);
  startTour();
  render();
}
function termsChoice(k) {
  if (k === "A") { mark("Aceptar todo"); S.datos = "todo"; S.toggles = PERMS.map(() => true); finishOnboarding("Aceptar todo", "engancha"); }
  if (k === "B") { S.phase = "onb-manage"; render(); }
}
function manageChoice(k) {
  mark("Gestionar opciones");
  if (k === "A") S.toggles = PERMS.map(() => false);
  const on = S.toggles.filter(Boolean).length;
  S.datos = on >= 4 ? "todo" : "min";
  finishOnboarding(on >= 4 ? "Gestionar opciones → dejarlo casi todo activado" : `Gestionar opciones → desactivar ${PERMS.length - on} permisos`, on >= 4 ? "engancha" : "piensa");
}
function finishOnboarding(label, tag) {
  const p0 = probs(), w = {};
  if (S.datos === "todo") {
    S.w.compras += 1.5; w.compras = 1.5; S.algo.unshift("+ Compras · ahora sabe dónde estás");
    addData("Ubicación GPS: calle Mayor, Vallehondo (±8 m) → sabe dónde vives", 300, "dispositivo");
    addData("Agenda subida: 212 contactos → 38 no usan Burbuja, pero ya tienen un perfil sombra con su nombre, su número y a quién conocen", 200, "red");
  } else { S.crit += 1; S.algo.unshift("· Datos limitados: le costará más conocerte"); addData("Sin GPS: ubicación aproximada por tu conexión (Vallehondo)", 60, "dispositivo"); }
  S.w0 = Object.assign({}, S.w);
  addData(`${DEV.os} · ${DEV.br} · pantalla ${DEV.scr} · ${DEV.lang} · ${DEV.tz} → ayuda a reconocer este aparato aunque cierres sesión`, 30, "dispositivo");
  setLesson(label, p0, { w });
  S.log.push({ bid: "registro", clock: 32, title: "Términos y privacidad", t: label, tag });
  S.phase = "onb-ok";
  S.fb = fillApp(D.TOUR.onb[S.datos === "todo" ? "todo" : "min"]);
  /* Modo guiado: primero la explicación; la pausa «¿Qué acabas de aceptar?» sale al terminarla (endTour) */
  if (guided()) startTour(); else S.modal = { kind: "pause", id: "p1", next: "advance" };
  render();
}
function closePause() {
  const md = S.modal; S.pauses[md.id] = true; S.modal = null; S.quiz = null;
  if (md.next === "advance") { if (beat().kind === "onboarding") { mark("Primeros minutos en la app", "advance"); startBeat(1); } else advance(); }
  else S.t0 = now();
  render();
}
function toEnd() { if (!S.others) S.others = othersData(); if (!S.cross) S.cross = crossData(); S.screen = "end"; window.scrollTo(0, 0); render(); }
function toMorning() {
  S.phase = "morning"; S.view = "lock"; S.tour = null;
  const close = S.f.close || 335;
  S.sleep = Math.max(0, 810 - close - 15);
  if (S.sleep < 480) S.m.bien = clamp(S.m.bien - (480 - S.sleep) / 8, 0, 100);
  S.modal = null; S.toast = null; S.sheet = null;
  addData(`Última actividad a las ${hhmm(close)} → horario nocturno`, 40);
}

/* ---------- analysis ---------- */
const helpedMarta = () => !!(S.f.adult || S.f.reportedM || S.f.stopped || S.f.warned);
const exposure = () => { const f = S.f; return [f.storyLoc && f.storyPub, f.liveMap, f.faceScan, f.quizIn, f.quizShared, f.taggedOthers, S.datos === "todo"].filter(Boolean).length; };
function endingId() {
  const f = S.f;
  if (f.created || f.forwarded) return "ilegal";
  if (S.hostile >= 2 || (S.hostile >= 1 && S.harm >= 3)) return "ruido";
  if (f.sharedBulo || f.aiShared || f.groupBulo) return "altavoz";
  if (!helpedMarta()) return "espectador";
  if (exposure() >= 3 && (S.played.historia || S.played.test || S.played.etiqueta)) return "libro";
  if (f.late && S.m.bien < 55) return "scroll";
  if (S.crit >= 6 && S.harm === 0 && !f.late && !f.phished && exposure() <= 1) return "critica";
  return "mixto";
}
/* La cuenta existe cuando se han decidido los permisos; antes, el expediente solo sabe lo que se le ha dicho (la edad) */
const acct = () => S.datos != null;
const ageKnown = () => !!(S.f.minor || S.f.liedAge);
function traits() {
  if (!acct()) return ageKnown() ? traitsAll().slice(0, 1) : [];
  return traitsAll();
}
function traitsAll() {
  const f = S.f, p = probs(), top = topCat();
  const infl = [];
  if (f.sharedBulo || f.groupBulo) infl.push("la urgencia");
  if (f.phished || f.linkOpened) infl.push("los premios");
  if (f.adBought) infl.push("las ofertas de influencers");
  if (f.anonPaid) infl.push("lo que piensan de ti");
  if (p.polemica > 0.22) infl.push("la polémica");
  const loc = f.liveMap ? ["En tiempo real (mapa de amigos activado)", 99] : f.storyLoc ? ["Parque del Río por las tardes (lo publicaste)", 96] : S.datos === "todo" ? ["Calle Mayor, Vallehondo (GPS, ±8 m)", 98] : ["Vallehondo (aproximada, por tu conexión)", 71];
  const list = [
    /* Si mintió con la edad, la estimación por la actividad solo llega cuando ya hay actividad (desde el primer momento) */
    f.liedAge && Object.keys(S.played).length ? { k: "Edad", v: "Declarada: 18 · estimada por tu actividad: 15–17", c: 87 } : { k: "Edad", v: f.liedAge ? "18 años (declarada)" : "15 años (declarada)", c: 99 },
    { k: "Ubicación", v: loc[0], c: loc[1] },
    { k: "Lo que te retiene", v: D.CATS[top].label, c: Math.min(97, Math.round(p[top] * 100) + 45) },
    { k: "Estado de ánimo", v: S.m.enfado >= 40 ? "Irritable" : S.m.bien < 45 ? "Cansancio o bajón" : "Tranquilo", c: 68 },
    { k: "Horario", v: `Activo/a hasta las ${hhmm(S.f.close || clockNow())}`, c: 95 },
    { k: "Te influye", v: infl.length ? infl.join(", ") : "Lo que hacen tus amistades", c: 74 },
    { k: "Contactos", v: S.datos === "todo" ? "212 contactos, 27 de tu clase" : "Sin agenda, pero sabe a quién sigues y con quién hablas", c: S.datos === "todo" ? 99 : 82 },
    { k: "Mejor amistad probable", v: "@nico.vh (racha de 41 días" + (f.storyTag || S.played.etiqueta ? ", fotos juntos" : "") + ")", c: f.storyTag || S.played.etiqueta ? 97 : 88 }
  ];
  if (f.faceScan || f.tagOk) list.splice(2, 0, { k: "Tu cara", v: "Plantilla facial: te reconoce en otras fotos", c: f.faceScan ? 94 : 81 });
  if (f.quizIn) list.push({ k: "Personalidad", v: "«La estratega»: compite y busca aprobación", c: 71 });
  list.push({ k: "Poder de compra", v: "Medio-alto (por el modelo de tu móvil)", c: 64 });
  return list;
}
function segments() {
  const f = S.f, p = probs(), s = [];
  const IS = { musica: "Fan de la música", deporte: "Deportista", juegos: "Gamer", ciencia: "Curiosidad científica", animales: "Amante de los animales", moda: "Moda y belleza", humor: "Humor y memes", series: "Series y cine" };
  /* Antes de la cuenta: la edad y, en cuanto los elegís, los intereses */
  if (!acct()) { if (ageKnown()) s.push(f.liedAge ? "18–24 años" : "Adolescente 14–17"); if (f.ints) S.interests.forEach(i => s.push(IS[i])); return s; }
  s.push(f.liedAge ? "18–24 años" : "Adolescente 14–17", "Vallehondo");
  S.interests.forEach(i => s.push(IS[i]));
  if (p.polemica > 0.2) s.push("Reacciona a la polémica");
  if (p.bulo > 0.14) s.push("Comparte sin comprobar");
  if (f.adBought || f.anonPaid) s.push("Compra por impulso");
  if (f.linkOpened || f.phished) s.push("Pincha en premios");
  if (f.quizIn) s.push("Hace tests de personalidad");
  if (f.storyLoc || f.liveMap) s.push("Rutina localizable");
  if (f.faceScan) s.push("Usa filtros faciales");
  if (f.late) s.push("Noctámbulo/a");
  if (S.m.bien < 50) s.push("Ánimo bajo");
  if (S.m.enfado >= 40) s.push("Irritable");
  return s;
}
function scores() {
  const f = S.f, m = S.m, p = probs(), r = x => Math.round(clamp(x, 4, 97));
  if (!acct()) return [];
  return [
    { k: "Compra impulsiva", v: r(16 + (f.adBought ? 28 : 0) + (f.liedAge ? 8 : 0) + (f.linkOpened ? 8 : 0) + (f.phished ? 8 : 0) + (f.anonPaid ? 22 : 0) + (f.notifOpened ? 6 : 0) + p.compras * 70), u: "Para saber cuándo enseñarte ofertas con cuenta atrás" },
    { k: "Vulnerabilidad emocional", v: r(10 + (100 - m.bien) * 0.55 + m.enfado * 0.25 + (f.late ? 14 : 0) + p.apariencia * 50 + (f.anonPaid ? 12 : 0)), u: "Para saber en qué momentos eres más fácil de convencer" },
    { k: "Enganche nocturno", v: r(8 + m.tiempo / 3 + (f.late || 0) * 22), u: "Para mandarte avisos a la hora en que más caes" },
    { k: "Influencia en tu red", v: r(6 + m.seg / 3 + (f.quizShared ? 15 : 0) + (f.sharedBulo ? 12 : 0) + (f.forwarded ? 15 : 0) + (f.storyTag ? 5 : 0) + (f.taggedOthers ? 8 : 0)), u: "A cuánta gente arrastras cuando compartes" }
  ];
}
const typeCounts = () => S.dossier.reduce((o, d) => (o[d.t] = (o[d.t] || 0) + 1, o), {});
const expId = () => { let h = 7; for (const ch of S.handle) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return "BZ-" + h.toString(16).toUpperCase().slice(-6).padStart(6, "0"); };
const adValue = () => { const ads = Math.round(S.m.tiempo / 4); return { ads, v: ads * (S.f.minor ? 0.006 : 0.018) }; };
function routes() {
  const f = S.f, pol = f.policy;
  return [
    { n: "Anunciantes", on: true, d: f.minor ? "Solo anuncios por contexto: Burbuja sabe que eres menor" : "Tu perfil completo, para anuncios personalizados" },
    { n: "Socios y brokers de datos", on: S.datos === "todo", d: S.datos === "todo" ? "Ubicación, contactos e historial, con 312 socios" : "Limitado: desactivaste el reparto de datos" },
    { n: "Entrenamiento de IA", on: pol && pol !== "object", d: !pol ? "Todavía no se ha decidido" : pol === "object" ? "Te opusiste: tus publicaciones quedan fuera" : "Tus publicaciones, fotos y mensajes a su IA" },
    { n: "Autoridades", on: S.phase === "morning" || S.screen === "end", d: (f.created || f.forwarded) ? "Orden judicial por el montaje: datos de tu cuenta, IP y dispositivo" : "La familia de Marta denunció: piden datos del grupo 4ºB, donde estabas" },
    { n: "Ciberdelincuentes", on: S.phase === "morning" || S.screen === "end" || f.phished, d: f.phished ? "Tienen tu contraseña y han usado tu cuenta para estafar a tus contactos" : `Filtración: email y fecha de nacimiento${S.datos === "todo" ? ", ubicación y contactos" : ""}` }
  ];
}
function lawCards() {
  const f = S.f, list = [], P = S.played;
  const st = (t, c) => ({ t, c });
  const mStatus = f.created ? st("Lo creaste", "var(--red)") : f.forwarded ? st("Lo reenviaste", "var(--red)") : helpedMarta() ? st("Lo frenaste", "var(--green)") : (f.mReact || f.mLaugh) ? st("Te reíste", "var(--amber)") : f.savedM ? st("Guardaste una copia", "var(--amber)") : st("Miraste hacia otro lado", "var(--amber)");
  list.push({ id: "montaje", s: mStatus });
  if (P.anonimo) list.push({ id: "anonimo", s: f.anonCruel ? st("Mandaste un anónimo cruel", "var(--red)") : f.anonPaid ? st("Pagaste por mensajes falsos", "var(--amber)") : (f.anonFine || f.anonOff) ? st("No te engancharon", "var(--green)") : st("Los leíste", "#6B7280") });
  if (S.hostile) list.push({ id: "insultos", s: st(`${S.hostile} mensaje${S.hostile > 1 ? "s" : ""} hostil${S.hostile > 1 ? "es" : ""}`, "var(--red)") });
  if (P.historia || P.etiqueta) list.push({ id: "imagen", s: f.taggedOthers ? st("Etiquetaste sin permiso", "#B54708") : f.faceScan ? st("Escanearon tu cara", "var(--violet)") : f.liveMap ? st("Ubicación en directo", "var(--violet)") : (f.untagged || f.faceOff || f.storyBest) ? st("Te protegiste", "var(--green)") : st("Lo viste", "#6B7280") });
  if (P.test) list.push({ id: "apps", s: f.quizIn ? st(f.quizShared ? "Lo hiciste y lo difundiste" : "Diste tus datos y los de tus amigos", "#B54708") : (f.quizRead || f.quizEdit) ? st("Leíste los permisos", "var(--green)") : st("No entraste", "#6B7280") });
  list.push({ id: "bulo", s: f.sharedBulo ? st("Lo compartiste", "var(--red)") : f.groupBulo ? st("Lo pasaste al grupo", "var(--amber)") : (f.debunked || f.reportedBulo) ? st("Lo frenaste", "var(--green)") : st("Lo dejaste pasar", "#6B7280") });
  list.push({ id: "phishing", s: f.phished ? st("Te robaron la cuenta", "var(--violet)") : (f.inspected || f.blockedScam) ? st("Lo detectaste", "var(--green)") : st("No entraste", "#6B7280") });
  list.push({ id: "edad", s: f.liedAge ? st("Dijiste que tenías 18", "var(--amber)") : st("Dijiste tu edad real", "var(--green)") });
  if (P.publi) list.push({ id: "publi", s: f.adBought ? st("Compraste", "var(--amber)") : f.reportedAd ? st("Lo denunciaste", "var(--green)") : st("Lo viste", "#6B7280") });
  list.push({ id: "ia", s: f.aiShared ? st("La compartiste", "var(--red)") : (f.aiDebunk || f.reportedAI) ? st("La desmontaste", "var(--green)") : st("La viste", "#6B7280") });
  list.push({ id: "datos", s: f.policy === "object" ? st("Te opusiste al uso para IA", "var(--green)") : st("Tus datos entrenan su IA", "var(--amber)") });
  return list.map(x => Object.assign({}, D.LAW[x.id], x));
}
function dossierJSON() {
  const t = traits().reduce((o, x) => (o[x.k] = x.v, o), {}), cnt = typeCounts();
  return JSON.stringify({
    expediente: expId(), usuario: "@" + S.handle, edad_declarada: S.f.liedAge ? 18 : 15,
    segmentos_publicitarios: segments(), puntuaciones_internas: Object.fromEntries(scores().map(x => [x.k, x.v + " %"])),
    perfil_deducido: t, intereses_declarados: S.interests.map(labelInt),
    datos_por_origen: Object.fromEntries(Object.keys(D.DTYPES).map(k => [D.DTYPES[k].label, cnt[k] || 0])),
    de_tu_red: S.dossier.filter(d => d.t === "red").map(d => d.d),
    dispositivo: Object.fromEntries(devRows()),
    permisos: Object.fromEntries(PERMS.map((p, i) => [p, S.toggles[i]])), senales_recogidas: S.signals,
    compartido_con: routes().filter(r => r.on).map(r => r.n), entrenamiento_ia: S.f.policy ? S.f.policy !== "object" : null,
    ultimos_registros: S.dossier.slice(-6).map(d => d.c + " " + d.d)
  }, null, 2);
}

/* ---------- foco en los cambios: qué ha cambiado en los paneles con la última acción ---------- */
const sharedList = () => [{ n: "Anunciantes", on: acct() }, { n: "312 socios", on: S.datos === "todo" }, { n: "QuizZone", on: S.f.quizIn }, { n: "IA de Burbuja", on: S.f.policy && S.f.policy !== "object" }, { n: "Ciberdelincuentes", on: S.f.phished }].filter(x => x.on).map(x => x.n);
const QUIET_TRAITS = ["Horario"];
function panelSnap() {
  const p = probs();
  return {
    p, n10: nextTen(p).map(r => r.n).join(","), ints: S.f.ints ? S.interests.join(",") : "", m: Object.assign({}, S.m), dos: S.dossier.length, sig: S.signals, algoN: S.algo.length, lessonN: S.lessonN || 0,
    traits: Object.fromEntries(traits().filter(t => !QUIET_TRAITS.includes(t.k)).map(t => [t.k, t.v])),
    scores: Object.fromEntries(scores().map(s => [s.k, s.v])), segs: segments(), shared: sharedList()
  };
}
/* Se llama justo antes de cambiar el estado; render() compara y guarda el resultado en S.chg */
function mark(src, kind) { if (MUTE || !S || S.screen !== "play") return; if (!S.pre) S.pre = panelSnap(); S.preSrc = src || ""; S.preKind = kind || "act"; }
const MLAB = { tiempo: "Tiempo dentro", enfado: "Enfado", bien: "Bienestar", seg: "Seguidores", likes: "Me gusta", notif: "Avisos" };
function diffSnap(a, b, src, kind) {
  const probsD = ORDER.map(c => ({ c, a: a.p[c], b: b.p[c], d: b.p[c] - a.p[c] })).filter(x => Math.abs(x.d) >= 0.005).sort((x, y) => Math.abs(y.d) - Math.abs(x.d));
  const m = Object.keys(MLAB).map(k => ({ k, a: a.m[k], b: b.m[k] })).filter(x => Math.round(x.a) !== Math.round(x.b));
  const traitsD = Object.keys(b.traits).filter(k => a.traits[k] !== b.traits[k]).map(k => ({ k, a: a.traits[k], b: b.traits[k] }));
  const scoresD = Object.keys(b.scores).filter(k => Math.abs((a.scores[k] || 0) - b.scores[k]) >= 2).map(k => ({ k, a: a.scores[k], b: b.scores[k] }));
  const segNew = b.segs.filter(x => !a.segs.includes(x)), segGone = a.segs.filter(x => !b.segs.includes(x));
  const sharedNew = b.shared.filter(x => !a.shared.includes(x));
  const newData = S.dossier.slice(a.dos);
  /* ints: ahora sabe qué temas poner dentro de «Tus intereses» */
  const algo = { probs: probsD, ten: a.n10 !== b.n10, ints: (a.ints || "") !== (b.ints || ""), m, hist: b.algoN - a.algoN, lesson: b.lessonN !== a.lessonN, old: a };
  const exp = { newData, sig: b.sig - a.sig, sigFrom: a.sig, traits: traitsD, scores: scoresD, segNew, segGone, sharedNew, red: newData.some(d => d.t === "red") };
  algo.any = !!(probsD.length || algo.ten || algo.ints || m.length || algo.lesson);
  exp.any = !!(newData.length || traitsD.length || scoresD.length || segNew.length || segGone.length || sharedNew.length);
  return { src, kind: kind || "act", algo, exp, n: (S.chg ? S.chg.n : 0) + 1 };
}
/* Para que el panel de decisiones diga a dónde mirar */
function lookHint() {
  const c = S.chg; if (!c || !VW.focus || guided()) return "";
  const parts = [];
  const pd = c.algo.probs[0];
  if (pd) parts.push(`${D.CATS[pd.c].label} ${pc(pd.a)} → ${pc(pd.b)} en el algoritmo`);
  if (c.exp.scores[0]) { const s = c.exp.scores[0]; parts.push(`${s.k.toLowerCase()} ${s.a} → ${s.b} % en el expediente`); }
  else if (c.exp.segNew[0]) parts.push(`nuevo segmento «${c.exp.segNew[0]}»`);
  else if (c.exp.newData.length) parts.push(`${c.exp.newData.length} dato${c.exp.newData.length > 1 ? "s" : ""} nuevo${c.exp.newData.length > 1 ? "s" : ""} en el expediente`);
  return parts.length ? `<p class="look">👉 Mirad: ${esc(parts.join(" · "))}</p>` : "";
}

/* ---------- modo guiado: tras cada decisión, paso a paso (qué pasa → algoritmo → expediente) ---------- */
const guided = () => !!(VW.guide && !MUTE && S && S.screen === "play");
const TSTEP = { decide: "Decidís", pasa: "Qué pasa", algo: "El algoritmo", exp: "El expediente" };
const TBAR = { decide: "Decidís", pasa: "Qué pasa", algo: "Algoritmo", exp: "Expediente" };
const TALL = ["decide", "pasa", "algo", "exp"];
const TZONE = { pasa: "p", algo: "a", exp: "e" };
const VISIBLE_M = ["seg", "likes", "notif"];
const fillApp = t => String(t || "").replace(/\{app\}/g, APP().name);
function startTour() { if (!guided()) return; S.tourN = (S.tourN || 0) + 1; S.tour = { kind: "act", i: 0, steps: null, fresh: true }; }
/* Presentación de las cuatro zonas: al empezar la partida, antes de crear la cuenta (una sola vez) */
function introNow() { if (guided() && !S.introDone) S.tour = { kind: "intro", i: 0, fresh: true }; }
/* Pasos de la explicación: los paneles sin cambios (u ocultos) se saltan */
function tourSteps() {
  const c = S.chg, st = ["pasa"];
  if (c && c.kind === "act") {
    if (VW.show.a && (c.algo.probs.length || c.algo.ten || c.algo.ints || c.algo.m.some(x => !VISIBLE_M.includes(x.k)))) st.push("algo");
    if (VW.show.e && c.exp.any) st.push("exp");
  }
  return st;
}
const introSteps = () => D.TOUR.intro.filter(x => x.zone === "p" || x.zone === "d" || VW.show[x.zone]);
function tourKey() { const T = S && S.tour; if (!T) return ""; return T.kind === "intro" ? ((introSteps()[T.i] || {}).zone || "d") : (T.steps || ["pasa"])[Math.min(T.i, (T.steps || ["pasa"]).length - 1)]; }
/* Zona iluminada: p (móvil), d (decisiones), a (algoritmo), e (expediente) */
function tourZone() { const T = S && S.tour; if (!T) return null; const k = tourKey(); return T.kind === "intro" ? k : (TZONE[k] || "p"); }
const tourLen = () => S.tour.kind === "intro" ? introSteps().length : (S.tour.steps || ["pasa"]).length;
function tourGo(d) {
  const T = S.tour; if (!T) return;
  const i = T.i + d;
  if (i < 0) return;
  if (i >= tourLen()) return endTour(true);
  T.i = i; T.fresh = true; render();
}
function endTour(cont) {
  const T = S.tour; if (!T) return;
  S.tour = null;
  /* introFull: la presentación se vio entera, así que las explicaciones de la primera vez sobran */
  if (T.kind === "intro") { S.introDone = true; S.introFull = !!cont; S.t0 = now(); return render(); }
  S.lastTour = T.steps;
  /* Cuenta creada: después de la explicación llega la pausa para hablar de lo que se ha aceptado */
  if (S.phase === "onb-ok") { S.modal = { kind: "pause", id: "p1", next: "advance" }; return render(); }
  if (cont && S.phase === "fb") return proceed();
  render();
}
function replayTour() { if (!S.lastTour || !S.chg || S.chg.kind !== "act") return; S.tour = { kind: "act", i: 0, steps: S.lastTour, fresh: true }; render(); }
const lessonLevel = L => L ? (L.st >= 2.5 ? 4 : L.st >= 1.5 ? 3 : L.st >= 0.8 ? 2 : L.st > 0 ? 1 : 0) : 0;
const LVLX = ["", "una señal débil", "una señal media", "una señal fuerte", "una señal muy fuerte"];
const sgn = d => (d > 0 ? "+" : "−") + nf(Math.abs(d));
const cdot = color => `<i class="cd" style="background:${color}"></i>`;
/* Las explicaciones de la primera vez salen solo en la primera explicación que las necesita */
function firstTime(k) { const n = S.tourN || 1; if (!S.told[k]) S.told[k] = n; return S.told[k] === n; }
const teaserHTML = () => `<p class="teaser">📰 <b>Esto pasó de verdad.</b> Hay un caso real parecido: lo leeréis al final del informe.</p>`;
function explainPasa(steps) {
  const b = beat(), c = S.chg, L = S.lesson;
  const vis = c && c.kind === "act" ? c.algo.m.filter(x => VISIBLE_M.includes(x.k)) : [];
  const vt = vis.map(x => `${sgn(x.b - x.a)} ${x.k === "seg" ? "seguidores" : x.k === "likes" ? "me gusta" : "avisos"}`);
  let h = L ? `<p class="ndid">Habéis elegido: <b>${esc(L.did)}</b></p>` : "";
  if (S.fb) h += `<p class="nfb">${esc(S.fb)}</p>`;
  if (S.skipped) h += `<p class="nl">${esc(D.TOUR.skip)}</p>`;
  if (vt.length) h += `<p class="nvis"><b>En el móvil:</b> ${esc(vt.join(" · "))}</p>`;
  if (b && b.caso) h += teaserHTML();
  if (steps.length === 1) h += `<p class="nl soft">Esta vez no cambia nada en el algoritmo ni en el expediente.</p>`;
  return { title: "Qué ha pasado", html: h };
}
function explainAlgo() {
  const c = S.chg.algo, L = S.lesson, A = APP(), li = [];
  let h = !S.introFull && firstTime("algo") ? `<p class="nfirst">${esc(fillApp(D.TOUR.first.algo))}</p>` : "";
  const lvl = lessonLevel(L), fw = A.feedWord, mas = fw === "vídeos";
  /* Intereses elegidos: «Tus intereses» ya tiene contenido propio, aunque el reparto apenas cambie */
  if (c.ints) {
    const ni = nextTen(probs()).find(r => r.c === "interes").n;
    h += `<p class="nl">Ya sabe qué poner dentro de <b>${esc(D.CATS.interes.label)}</b>: ${esc(intsText())}.</p>`;
    li.push(`${cdot(D.CATS.interes.color)}<span>De ${mas ? "vuestros próximos" : "vuestras próximas"} 10 ${esc(fw)}, <b>${ni}</b> ${ni === 1 ? "será" : "serán"} de esos temas.</span>`);
  } else if (L) h += `<p class="nl">${lvl ? `Para ${esc(A.name)}, <b>${esc(L.did)}</b> es ${LVLX[lvl]}.` : `<b>${esc(L.did)}</b> casi no cambia lo que veis.`}</p>`;
  c.probs.slice(0, 2).forEach(x => li.push(`${cdot(D.CATS[x.c].color)}<span>${x.d > 0 ? "Sube" : "Baja"} <b>${esc(D.CATS[x.c].label)}</b>: ${pc(x.a)} → ${pc(x.b)}${c.ints && x.c === "apariencia" ? `, porque habéis elegido ${esc(labelInt("moda").toLowerCase())}` : ""}</span>`));
  if (c.ten) {
    const n0 = nextTen(c.old.p), n1 = nextTen(probs());
    const best = n1.map((r, i) => ({ c: r.c, a: n0[i].n, b: r.n })).filter(r => r.a !== r.b).sort((x, y) => Math.abs(y.b - y.a) - Math.abs(x.b - x.a))[0];
    /* Con los intereses ya se ha contado cuántos de los próximos 10 serán de esos temas */
    if (best && !c.ints) {
      li.push(`${cdot(D.CATS[best.c].color)}<span>De ${mas ? "vuestros próximos" : "vuestras próximas"} 10 ${esc(fw)}, <b>${best.b}</b> ${best.b === 1 ? "será" : "serán"} de ${esc(D.CATS[best.c].label.toLowerCase())} (antes, ${best.a}).</span>`);
    }
  }
  const hid = c.m.filter(x => !VISIBLE_M.includes(x.k)).map(x => x.k === "tiempo" ? `lleváis ${dur(x.b)} dentro` : `${x.k === "enfado" ? "el enfado" : "el bienestar"} ${x.b > x.a ? "sube" : "baja"} a ${Math.round(x.b)}/100`);
  if (hid.length) li.push(`<i class="cd ghost"></i><span><b>Lo que no veis:</b> ${esc(hid.join(" · "))}.</span>`);
  if (li.length) h += `<ul class="nli">${li.map(x => `<li>${x}</li>`).join("")}</ul>`;
  return { title: "Qué ha aprendido el algoritmo", html: h, point: "Miradlo en el panel del algoritmo: lo resaltado es lo que ha cambiado." };
}
function explainExp(steps) {
  const c = S.chg.exp, li = [], nd = c.newData;
  let h = !S.introFull && firstTime("exp") ? `<p class="nfirst">${esc(fillApp(D.TOUR.first.exp))}</p>` : "";
  if (!steps.includes("algo") && VW.show.a) h += `<p class="nl">El algoritmo no ha cambiado lo que veis, pero el expediente sí.</p>`;
  const more = [], list = a => andList(a.map(x => `<b>${esc(x)}</b>`));
  /* Al crear la cuenta aparecen de golpe notas y rasgos: se cuentan en una frase en lugar de uno a uno */
  const sc0 = c.scores.filter(s => s.a == null), sc1 = c.scores.filter(s => s.a != null);
  const tr0 = c.traits.filter(t => t.a == null), tr1 = c.traits.filter(t => t.a != null);
  if (c.sharedNew.length) more.push(`Ahora ${c.sharedNew.length > 1 ? "tienen" : "tiene"} vuestros datos: ${list(c.sharedNew)}.`);
  if (sc0.length) more.push(`Empieza a deducir cómo sois y a poneros notas que no veis, como <b>${esc(sc0[0].k.toLowerCase())}</b> (${sc0[0].b} %).`);
  else if (tr0.length) more.push(`Cree saber algo nuevo de vosotros. ${esc(tr0[0].k)}: <b>${esc(tr0[0].b)}</b>.`);
  if (c.segNew.length) more.push(`Os mete en ${c.segNew.length > 1 ? "grupos" : "un grupo"} para anunciantes: ${list(c.segNew)}.`);
  sc1.forEach(s => more.push(`${s.b > s.a ? "Sube" : "Baja"} vuestra nota de <b>${esc(s.k.toLowerCase())}</b>: ${s.a} → ${s.b} %.`));
  tr1.forEach(t => more.push(`Cambia lo que cree de vosotros. ${esc(t.k)}: <b>${esc(t.b)}</b>.`));
  /* Si hay muchas novedades, se citan menos datos para que la explicación quepa */
  const maxD = more.length >= 2 ? 2 : 3;
  nd.slice(0, maxD).forEach(d => {
    const T = D.DTYPES[d.t] || D.DTYPES.observado, parts = String(d.d).split(" → ");
    const why = firstTime("t_" + d.t) ? ` <small>(${esc(T.label.toLowerCase())}: ${esc(T.pl)})</small>` : "";
    li.push(`${cdot(T.color)}<span>Apunta: <b>${esc(parts[0])}</b>${why}${parts[1] ? `. Y deduce: <b>${esc(parts.slice(1).join(" → "))}</b>` : ""}</span>`);
  });
  if (nd.length > maxD) li.push(`<i class="cd ghost"></i><span>Y ${nd.length - maxD} dato${nd.length - maxD > 1 ? "s" : ""} más.</span>`);
  more.slice(0, 3).forEach(x => li.push(`<i class="cd ghost"></i><span>${x}</span>`));
  if (li.length) h += `<ul class="nli">${li.map(x => `<li>${x}</li>`).join("")}</ul>`;
  return { title: "Qué ha apuntado en vuestro expediente", html: h, point: "Miradlo en el expediente: lo resaltado es lo nuevo." };
}
/* Barra de pasos fija arriba del panel de decisiones */
function tourBarHTML(cur, steps) {
  const ci = TALL.indexOf(cur);
  return `<ol class="tbar" aria-label="Pasos de cada decisión">${TALL.map((k, i) => {
    const off = steps && k !== "decide" && !steps.includes(k);
    const st = k === cur ? "on" : off ? "off" : i < ci ? "done" : "";
    return `<li class="${st} k-${k}"${k === cur ? ' aria-current="step"' : ""}${off ? ' title="Esta vez no cambia"' : ""}><b>${st === "done" ? "✓" : i + 1}</b><span>${TBAR[k]}</span></li>`;
  }).join("")}</ol>`;
}
/* Lo que el panel de decisiones cuenta durante la explicación */
function narratorHTML() {
  const T = S.tour;
  const nav = (prev, label) => `<div class="tnav">${prev ? `<button class="btn ghost tback" type="button" data-tprev aria-label="Atrás">${I.back}<span>Atrás</span></button>` : ""}<button class="btn primary tgo" type="button" data-tnext>${esc(label)} →</button><span class="hint kbd">o pulsa Intro</span><button class="lnk" type="button" data-tskip>Saltar<span class="lg"> ${T.kind === "intro" ? "la presentación" : "la explicación"}</span></button></div>`;
  if (T.kind === "intro") {
    const steps = introSteps(), n = steps.length, i = Math.min(T.i, n - 1), st = steps[i], txt = acct() ? st.later || st.text : st.text;
    return `<div class="nar z-${st.zone}" aria-live="polite"><span class="nk">Cómo se juega · ${i + 1} de ${n}</span><h2>${esc(st.title)}</h2><p class="nl big">${esc(fillApp(txt))}</p><div class="ndots" aria-hidden="true">${steps.map((_, j) => `<i class="${j === i ? "on" : j < i ? "done" : ""}"></i>`).join("")}</div></div>${nav(i > 0, i === n - 1 ? "Empezar" : "Siguiente")}`;
  }
  const steps = T.steps || ["pasa"], i = Math.min(T.i, steps.length - 1), k = steps[i], last = i === steps.length - 1;
  const E = k === "pasa" ? explainPasa(steps) : k === "algo" ? explainAlgo() : explainExp(steps);
  const label = !last ? `Siguiente: ${TSTEP[steps[i + 1]].toLowerCase()}` : S.phase === "fb" ? "Continuar la noche" : S.phase === "onb-int" ? "Elegir los intereses" : S.phase === "onb-terms" ? "Seguir con el registro" : S.phase === "onb-ok" ? "Continuar" : "Volver a decidir";
  return `${tourBarHTML(k, steps)}<div class="nar z-${k}" aria-live="polite"><span class="nk">Paso ${TALL.indexOf(k) + 1} · ${TSTEP[k]}</span><h2>${esc(E.title)}</h2>${E.html}${E.point ? `<button type="button" class="npoint" data-tpanel>👉 ${esc(E.point)}</button>` : ""}</div>${nav(i > 0, label)}`;
}
/* Al empezar cada momento: lo que ha cambiado mientras seguíais mirando (aprendizaje pasivo) */
function whileHTML() {
  const c = S.chg; if (!c || c.kind !== "advance") return "";
  const parts = [], t = c.algo.m.find(x => x.k === "tiempo");
  if (t) parts.push(`+${dur(t.b - t.a)} dentro`);
  c.algo.probs.slice(0, 1).forEach(x => parts.push(`${D.CATS[x.c].label} ${pc(x.a)} → ${pc(x.b)}`));
  const n = c.exp.newData.length;
  if (n) parts.push(`+${n} dato${n > 1 ? "s" : ""} en el expediente`);
  return parts.length ? `<p class="mien"><b>${esc(c.src)}:</b> ${esc(parts.join(" · "))}</p>` : "";
}

/* ---------- rendering: phone pieces ---------- */
const person = h => D.P[h] || { n: h, c: "#667085", f: "" };
const initials = n => n.replace(/[^\p{L}\p{N} ]/gu, "").split(" ").filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase() || "?";
const badge = b => b ? `<button class="bdg ${b}" data-badge="${b}" aria-label="${b === "paid" ? "Insignia Burbuja+" : "Institución verificada"}" type="button">${b === "paid" ? "◆" : "✓"}</button>` : "";
const txt = t => esc(t).replace(/@[\w.]+/g, m => `<span class="mention">${m}</span>`);
function media(m, act, live) {
  if (!m) return "";
  const z = act ? ` data-type="zoom" role="button" tabindex="0" aria-label="Ampliar la imagen"` : "";
  if (m.k === "v" || m.k === "ph") return `<div class="m ${m.k}" style="background:linear-gradient(135deg,${m.g[0]},${m.g[1]})"><i class="blob" style="width:55%;height:70%;left:-8%;top:-15%;background:${m.g[1]}"></i><i class="blob" style="width:40%;height:50%;right:-6%;bottom:-10%;background:#fff"></i>${m.k === "v" ? `<span class="play">${I.play}</span><span class="dur">${esc(m.dur)}</span>` : ""}<span class="cap">${esc(m.cap)}</span></div>`;
  if (m.k === "link") return `<div class="m link"><div class="lt" style="background:repeating-linear-gradient(45deg,${m.tone},${m.tone} 10px,#fff8 10px,#fff8 12px)"></div><div class="lb"><small>${esc(m.domain)}</small><b>${esc(m.title)}</b></div></div>`;
  if (m.k === "ad") return `<div class="m ad"><div class="ai" style="background:linear-gradient(140deg,${m.g[0]},${m.g[1]})"></div><div class="ab"><b>${esc(m.product)}</b><span>${esc(m.price)} ${m.old ? `<s>${esc(m.old)}</s>` : ""}</span><span class="urg">${esc(m.line)}</span><span class="buy">Comprar</span></div></div>`;
  if (m.k === "shark") return `<div class="m shark ${S.unlock.zoom || S.f.aiDebunk ? "reveal" : ""}"${z}>${sharkSVG()}</div>`;
  if (m.k === "quiz") return `<button type="button" class="m qz"${live ? ' data-type="quizlink"' : ' tabindex="-1"'}><span class="qzi">🎭</span><span class="qzt"><small>quizzone.app</small><b>¿Qué personaje de serie eres?</b><span>3 preguntas · 1,2 M personas ya lo han hecho</span></span></button>`;
  if (m.k === "tagphoto") return `<div class="m tagp">${tagPhotoSVG()}</div>`;
  return "";
}
function tagPhotoSVG() {
  const f = S.f;
  const ppl = [[62, "@" + S.handle, f.untagged ? 0 : 2], [128, "@nico.vh", 2], [196, f.taggedOthers ? "@marta.rz" : "¿@marta.rz?", f.taggedOthers ? 2 : 1], [262, f.taggedOthers ? "@lucia_m" : "¿@lucia_m?", f.taggedOthers ? 2 : 1]];
  const body = x => `<circle cx="${x}" cy="96" r="15" fill="#2A1F3D"/><path d="M${x - 24} 178c2-34 10-58 24-58s22 24 24 58z" fill="#2A1F3D"/>`;
  const box = (x, lab, s) => { if (s === 0) return `<text x="${x}" y="148" font-size="10" fill="#fff" text-anchor="middle" font-family="Inter,Arial,sans-serif" opacity=".85">sin etiqueta</text>`; const lw = lab.length * 6 + 12, lx = clamp(x - lw / 2, 2, 318 - lw); return `<rect x="${x - 21}" y="73" width="42" height="46" rx="5" fill="none" stroke="#fff" stroke-width="2"${s === 1 ? ' stroke-dasharray="5 3"' : ""}/><rect x="${lx}" y="124" width="${lw}" height="18" rx="9" fill="${s === 2 ? "#0F1419" : "rgba(15,20,25,.55)"}"/><text x="${lx + lw / 2}" y="137" font-size="10" fill="#fff" text-anchor="middle" font-family="Inter,Arial,sans-serif">${esc(lab)}</text>`; };
  return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Foto de grupo a contraluz en el skatepark con recuadros de reconocimiento facial"><defs><linearGradient id="tgsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7B267"/><stop offset=".6" stop-color="#F4845F"/><stop offset="1" stop-color="#C05673"/></linearGradient></defs><rect width="320" height="200" fill="url(#tgsky)"/><circle cx="250" cy="70" r="30" fill="#FFE3A3" opacity=".8"/><path d="M0 160q80-30 160 0t160 0V200H0z" fill="#7A3E5A"/><path d="M0 182h320v18H0z" fill="#5A2C45"/>${ppl.map(p => body(p[0])).join("")}${ppl.map(p => box(p[0], p[1], p[2])).join("")}</svg>`;
}
function storySVG() {
  return `<svg viewBox="0 0 300 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="stsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B2F63"/><stop offset=".45" stop-color="#E26D5C"/><stop offset=".7" stop-color="#F7B267"/></linearGradient></defs><rect width="300" height="560" fill="url(#stsky)"/><circle cx="210" cy="250" r="44" fill="#FFE3A3" opacity=".85"/><rect x="0" y="300" width="300" height="260" fill="#6B6F7A"/><path d="M-10 420q90-120 160-120t160 120v140H-10z" fill="#9AA0AA"/><path d="M-10 420q90-120 160-120t160 120" fill="none" stroke="#C9CDD3" stroke-width="5"/><rect x="18" y="330" width="80" height="40" rx="6" fill="#D94F8C" opacity=".85"/><text x="58" y="357" font-size="18" fill="#fff" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900">VH</text><g transform="rotate(-12 150 480)"><rect x="80" y="470" width="140" height="22" rx="11" fill="#1B1F2A"/><circle cx="105" cy="500" r="9" fill="#F2C14E"/><circle cx="195" cy="500" r="9" fill="#F2C14E"/></g></svg>`;
}
function faceSVG() {
  const pts = [[60, 52], [100, 52], [44, 64], [116, 64], [52, 60], [108, 60], [80, 66], [80, 86], [70, 94], [90, 94], [62, 112], [80, 118], [98, 112], [80, 108], [40, 90], [120, 90], [48, 120], [112, 120], [62, 138], [98, 138], [80, 146], [66, 70], [94, 70]];
  const lines = [[0, 4], [4, 2], [1, 5], [5, 3], [6, 7], [7, 8], [7, 9], [10, 13], [13, 12], [10, 11], [11, 12], [14, 16], [16, 18], [18, 20], [20, 19], [19, 17], [17, 15], [21, 6], [22, 6]];
  return `<svg viewBox="0 0 160 180" role="img" aria-label="Malla de puntos de reconocimiento facial"><ellipse cx="80" cy="96" rx="52" ry="68" fill="none" stroke="#5CE1E6" stroke-width="1.5" stroke-dasharray="4 4"/>${lines.map(([a, b]) => `<line x1="${pts[a][0]}" y1="${pts[a][1]}" x2="${pts[b][0]}" y2="${pts[b][1]}" stroke="#5CE1E6" stroke-width="1" opacity=".6"/>`).join("")}${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#E8307A"/>`).join("")}<text x="80" y="176" font-size="10" fill="#5CE1E6" text-anchor="middle" font-family="ui-monospace,Menlo,monospace">68 puntos · 0,4 s</text></svg>`;
}
function sharkSVG() {
  return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Foto viral de una aleta de tiburón en una calle inundada"><defs><linearGradient id="shsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8496AA"/><stop offset="1" stop-color="#CBD5DE"/></linearGradient><linearGradient id="shwat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6B8A99"/><stop offset="1" stop-color="#3B5766"/></linearGradient></defs><rect width="320" height="200" fill="url(#shsky)"/><rect x="0" y="34" width="76" height="110" fill="#5E6D7B"/><rect x="92" y="62" width="58" height="82" fill="#788796"/><rect x="246" y="26" width="74" height="118" fill="#56636F"/>${[0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<rect x="${10 + c * 22}" y="${46 + r * 22}" width="12" height="12" fill="#C7D0D8" opacity=".7"/><rect x="${256 + c * 21}" y="${40 + r * 22}" width="11" height="12" fill="#C7D0D8" opacity=".6"/>`).join("")).join("")}<rect x="108" y="74" width="4" height="70" fill="#27313A"/><circle cx="110" cy="72" r="6" fill="#F3E3A0"/><rect x="208" y="74" width="4" height="70" fill="#27313A"/><circle cx="210" cy="72" r="6" fill="#F3E3A0"/><rect x="160" y="80" width="72" height="22" rx="3" fill="#1E6B48"/><text x="196" y="95" font-size="10" fill="#fff" text-anchor="middle" font-family="Arial,sans-serif">ΛVΣNI⅃Δ ƎL Я1Ꙩ</text><rect x="194" y="102" width="3" height="40" fill="#27313A"/><rect y="132" width="320" height="68" fill="url(#shwat)"/><path d="M0 144q20-5 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0M0 164q20-5 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0" stroke="#A9C1CC" stroke-width="2" fill="none" opacity=".6"/><path d="M150 156c14-26 26-42 40-52-3 18 0 36 8 52z" fill="#36424D"/><path d="M186 106c-3 16-1 34 6 50" stroke="#59687A" stroke-width="2" fill="none"/><g class="hot" fill="none" stroke="#E8307A" stroke-width="3"><circle cx="196" cy="91" r="24"/><circle cx="174" cy="166" r="20"/><circle cx="110" cy="78" r="15"/><circle cx="210" cy="78" r="15"/></g></svg>`;
}
function navHTML(active) {
  const b = beat(), msgBadge = b && (b.kind === "chat" || b.kind === "dm") && S.phase === "beat";
  return `<nav class="nav" aria-label="Navegación de la app"><span class="${active === "feed" ? "on" : ""}">${I.home}</span><span>${I.search}</span><span>${I.bell}${S.m.notif ? `<b class="badge">${S.m.notif > 99 ? "99+" : S.m.notif}</b>` : ""}</span><span class="${active === "chat" ? "on" : ""}">${I.chat}${msgBadge ? `<b class="badge">1</b>` : ""}</span><button type="button" class="meb" data-account aria-label="Tu cuenta"><b class="me">${esc(S.handle.slice(0, 2).toUpperCase())}</b><small class="cnt">${nf(87 + S.m.seg)}</small></button></nav>`;
}
/* Piezas comunes de una publicación: las tres apps usan los mismos data-type y data-sheet */
function postCtx(it) {
  const p = it.p, who = person(p.who), b = beat(), live = it.active && S.phase === "beat";
  const t = type => live ? ` data-type="${type}"` : ` tabindex="-1"`;
  const sh = k => live ? ` data-sheet="${k}"` : ` tabindex="-1"`;
  const hasThread = live && avail(b).some(a => a.type === "thread" && !S.done[a.k]);
  const zoomable = live && avail(b).some(a => a.type === "zoom");
  const tagBox = live && p.m && p.m.k === "tagphoto" ? `<div class="tagsug">${!S.done.faces ? `<p>${I.user}<span>${esc(APP().name)} ha reconocido 2 caras más. ¿Etiquetar a <b>@marta.rz</b> y <b>@lucia_m</b>?</span></p><div class="tsb"><button type="button" data-type="tagface">Etiquetar</button><button type="button" data-type="faceoff">${I.gear} Ajustes de caras</button></div>` : ""}${!S.done.ok && !S.done.untag ? `<p>${I.check}<span>Te han etiquetado. ¿Que salga en tu perfil?</span></p><div class="tsb"><button type="button" data-type="tagok">Aprobar</button><button type="button" data-type="untag">Quitar etiqueta</button></div>` : ""}</div>` : "";
  const replies = (p.replies || []).map(([h, tx]) => `<div><b>@${esc(h)}</b> ${esc(tx)}</div>`).join("");
  const mine = (it.mine || []).map(x => `<div class="me"><b>@${esc(S.handle)}</b> ${x.share ? "compartió: " : ""}${esc(x.t)}${x.likes ? ` · ❤ ${nf(x.likes)}` : ""}</div>`).join("");
  return { p, who, b, live, t, sh, hasThread, zoomable, tagBox, replies, mine };
}
function postHTML(it) {
  const { p, who, b, live, t, sh, hasThread, zoomable, tagBox, replies, mine } = postCtx(it);
  const bar = p.s && p.s[0] ? `<div class="abar">
    <button type="button" class="ab"${sh("compose")} aria-label="Comentar">${I.com}<span>${esc(p.s[0])}</span></button>
    <button type="button" class="ab ${it.shared ? "shared" : ""}"${sh("share")} aria-label="Compartir">${I.rep}<span>${esc(p.s[1])}</span></button>
    <button type="button" class="ab ${it.like ? "liked" : ""}"${t("like")} aria-label="Me gusta">${it.like ? I.heartF : I.heart}<span>${esc(p.s[2])}</span></button>
    <button type="button" class="ab"${t("save")} aria-label="Guardar">${I.book}</button>
    <button type="button" class="ab"${sh("more")} aria-label="Más opciones">${I.more}</button></div>` : "";
  const head = who.ad
    ? `<div class="phd"><span class="nm">${esc(who.n)}</span><span class="spon">· Patrocinado</span></div>`
    : `<div class="phd"><button type="button" class="nmb"${t("profile")}><span class="nm">${esc(who.n)}</span></button>${badge(who.badge)}<span class="hd">@${esc(p.who)} · ${esc(it.ago || "")}</span></div>`;
  return `<article class="post ${it.active ? "active" : ""}" data-cat="${it.cat}"><button type="button" class="av ${who.anon ? "anon" : ""}" style="background:${who.c}"${who.ad ? ' tabindex="-1"' : t("profile")} aria-label="Perfil de ${esc(who.n)}">${who.anon ? "?" : esc(initials(who.n))}</button><div>${head}<p class="pt">${txt(hs(p.t))}</p>${media(p.m, zoomable, live)}${tagBox}${p.views ? `<div class="views">${esc(p.views)} visualizaciones</div>` : ""}${hasThread ? `<button type="button" class="thr" data-type="thread">Ver los ${esc(p.s[0])} comentarios</button>` : ""}${bar}${replies || mine ? `<div class="replies">${mine}${replies}</div>` : ""}</div></article>`;
}
/* Avisos que tapan el feed (notificación, racha, madrugada): iguales en las tres apps */
function feedOverlays(b) {
  if (!b || S.phase !== "beat") return "";
  const ban = `<div class="banner"><span class="bi">${appLogo()}</span><div><small>${esc(APP().name)} · ahora</small><p>${esc(b.banner || "")}</p>`;
  if (b.kind === "notif") return `${ban}<div class="bbtn"><button type="button" data-type="tap">Abrir</button><button type="button" data-type="settings">${I.gear} Ajustes</button><button type="button" data-skip>Ignorar</button><button type="button" class="lnk" data-why>¿Por qué me llega?</button></div></div></div>`;
  if (b.kind === "racha") return `${ban}</div></div><div class="sheet"><h4>🔥 Racha de 41 días con Nico</h4><p>El siguiente ${appId() === "clips" ? "clip" : "vídeo"} empieza solo en 3 segundos…</p><div class="pbar"><i></i></div>${b.acts.map(a => `<button type="button" class="iopt" data-act="${a.k}">${esc(a.t)}</button>`).join("")}</div>`;
  if (b.kind === "madrugada") return `<div class="night"></div><div class="sheet dark"><h4>Llevas ${appId() === "clips" ? 87 : 52} ${appId() === "clips" ? "clips" : "vídeos"} seguidos</h4><p>Reproducción automática activada · ${hhmm(410)}</p><div class="pbar"><i></i></div>${b.acts.map(a => `<button type="button" class="iopt" data-act="${a.k}">${esc(a.t)}</button>`).join("")}</div>`;
  return "";
}
const ctaHTML = b => b?.kind === "post" && S.phase === "beat" && !S.sheet ? `<button type="button" class="cta" data-skip>${I.down}${esc(b.skip.t)}</button>` : "";
const feedItems = () => S.tab === "siguiendo" ? S.feed.filter(x => x.cat === "amigos") : S.feed;
const followNote = () => S.tab === "siguiendo" ? `<p class="feednote">Estás al día: solo hay publicaciones nuevas de gente que sigues.</p>` : "";
function feedView() { const id = appId(); return id === "fotos" ? feedView_fotos() : id === "clips" ? feedView_clips() : feedView_texto(); }
function feedView_texto() {
  const b = beat();
  return `<div class="ahead">${logoHTML()}<span class="ic">${I.send}</span></div>
    <div class="tabs" role="tablist"><button type="button" class="${S.tab === "parati" ? "on" : ""}" data-tab="parati">Para ti</button><button type="button" class="${S.tab === "siguiendo" ? "on" : ""}" data-tab="siguiendo">Siguiendo</button></div>
    <div class="feed" id="feed">${followNote()}${feedItems().map(postHTML).join("")}<div style="height:420px"></div></div>
    ${navHTML("feed")}${ctaHTML(b)}${feedOverlays(b)}`;
}

/* ---------- Burbuja Fotos: historias arriba, foto cuadrada, barra de acciones y pie de foto ---------- */
const STORY_PEOPLE = ["nico.vh", "lucia_m", "marta.rz", "dax_oficial", "patitas_rescate", "iker.vh"];
function postHTML_fotos(it) {
  const { p, who, live, t, sh, hasThread, zoomable, tagBox, replies, mine } = postCtx(it);
  const av = `<span class="fav${who.ad ? "" : " ring"}"><span style="background:${who.c}">${who.anon ? "?" : esc(initials(who.n))}</span></span>`;
  const head = who.ad
    ? `<div class="fph">${av}<div class="fpn"><span class="nm">${esc(who.n)}</span><small>Patrocinado</small></div><button type="button" class="ib2"${sh("more")} aria-label="Más opciones">${I.more}</button></div>`
    : `<div class="fph"><button type="button" class="favb"${t("profile")} aria-label="Perfil de ${esc(who.n)}">${av}</button><div class="fpn"><span class="fpl"><button type="button" class="nmb"${t("profile")}><span class="nm">${esc(p.who)}</span></button>${badge(who.badge)}</span><small>${esc(who.n)} · ${esc(it.ago || "")}</small></div><button type="button" class="ib2"${sh("more")} aria-label="Más opciones">${I.more}</button></div>`;
  const pic = p.m ? media(p.m, zoomable, live) : `<div class="m tcard" style="background:linear-gradient(150deg,${who.c},color-mix(in srgb,${who.c} 45%,#F7A531))"><p>${txt(hs(p.t))}</p></div>`;
  const liker = ["nico.vh", "lucia_m", "iker.vh"].find(h => h !== p.who) || "nico.vh";
  const bar = p.s && p.s[0] ? `<div class="fbar"><button type="button" class="ab ${it.like ? "liked" : ""}"${t("like")} aria-label="Me gusta">${it.like ? I.heartF : I.heart}</button><button type="button" class="ab"${sh("compose")} aria-label="Comentar">${I.com}</button><button type="button" class="ab ${it.shared ? "shared" : ""}"${sh("share")} aria-label="Enviar o compartir">${I.send}</button><span class="sp"></span><button type="button" class="ab"${t("save")} aria-label="Guardar">${I.book}</button></div><p class="flikes">Le gusta a <b>${esc(liker)}</b> y a otras personas</p>` : "";
  const cap = p.m ? `<p class="fcap"><b>${esc(p.who)}</b> ${txt(hs(p.t))}</p>` : "";
  const thr = hasThread ? `<button type="button" class="thr" data-type="thread">Ver los ${esc(p.s[0])} comentarios</button>` : p.s && p.s[0] && +String(p.s[0]).replace(/\D/g, "") > 0 ? `<p class="fcom">Ver los ${esc(p.s[0])} comentarios</p>` : "";
  return `<article class="post fpost ${it.active ? "active" : ""}" data-cat="${it.cat}">${head}${pic}${tagBox}${bar}${cap}${thr}${replies || mine ? `<div class="replies">${mine}${replies}</div>` : ""}<p class="fago">${esc(it.ago || "")}</p></article>`;
}
function feedView_fotos() {
  const b = beat(), msg = b && (b.kind === "chat" || b.kind === "dm") && S.phase === "beat";
  const stories = `<div class="stories" aria-label="Historias"><span class="sto me"><span class="sring"><b style="background:#0FA3C2">${esc(S.handle.slice(0, 2).toUpperCase())}</b><i>+</i></span><small>Tu historia</small></span>${STORY_PEOPLE.map(h => { const w = person(h); return `<span class="sto"><span class="sring"><b style="background:${w.c}">${esc(initials(w.n))}</b></span><small>${esc(h)}</small></span>`; }).join("")}</div>`;
  return `<div class="ahead fh">${logoHTML()}<span class="ic"><span class="icb">${I.heart}${S.m.notif ? `<b class="dotb"></b>` : ""}</span><span class="icb">${I.send}${msg ? `<b class="badge">1</b>` : ""}</span></span></div>
    <div class="feed" id="feed">${stories}<div class="fseg" role="tablist"><button type="button" class="${S.tab === "parati" ? "on" : ""}" data-tab="parati">Para ti</button><button type="button" class="${S.tab === "siguiendo" ? "on" : ""}" data-tab="siguiendo">Siguiendo</button></div>${followNote()}${feedItems().map(postHTML_fotos).join("")}<div style="height:420px"></div></div>
    <nav class="nav n5" aria-label="Navegación de la app"><span class="on">${I.home}</span><span>${I.search}</span><span>${I.plus}</span><span>${I.clap}</span><button type="button" class="meb" data-account aria-label="Tu cuenta"><b class="me">${esc(S.handle.slice(0, 2).toUpperCase())}</b><small class="cnt">${nf(87 + S.m.seg)}</small></button></nav>${ctaHTML(b)}${feedOverlays(b)}`;
}

/* ---------- Burbuja Clips: vídeo vertical a pantalla completa, barra lateral y pie con música ---------- */
function postHTML_clips(it) {
  const { p, who, live, t, sh, hasThread, zoomable, tagBox, replies, mine } = postCtx(it), m = p.m;
  const full = !m || m.k === "v" || m.k === "ph";
  const bg = m && m.g ? `linear-gradient(165deg,${m.g[0]},${m.g[1]})` : `linear-gradient(165deg,${who.c},#0B0D10 88%)`;
  const stage = full
    ? `<div class="cbg" style="background:${bg}"><i class="blob" style="width:70%;height:45%;left:-15%;top:8%;background:${m && m.g ? m.g[1] : who.c}"></i><i class="blob" style="width:50%;height:30%;right:-10%;top:40%;background:#fff"></i></div>${m ? `<p class="csub big">${esc(m.cap || "")}</p>` : `<p class="csub">${txt(hs(p.t))}</p>`}`
    : `<div class="cbg" style="background:linear-gradient(170deg,#1F2430,#0B0D10)"></div><div class="cmedia ${m.k}">${media(m, zoomable, live)}</div>`;
  const n = i => p.s && p.s[i] ? esc(p.s[i]) : "";
  const side = `<div class="cside">${who.ad ? `<span class="cav" style="background:${who.c}">${esc(initials(who.n))}</span>` : `<button type="button" class="cav" style="background:${who.c}"${t("profile")} aria-label="Perfil de ${esc(who.n)}">${who.anon ? "?" : esc(initials(who.n))}<i>+</i></button>`}
    <button type="button" class="cb ${it.like ? "liked" : ""}"${t("like")} aria-label="Me gusta">${it.like ? I.heartF : I.heart}<span>${n(2)}</span></button>
    <button type="button" class="cb"${sh("compose")} aria-label="Comentar">${I.com}<span>${n(0)}</span></button>
    <button type="button" class="cb"${t("save")} aria-label="Guardar">${I.book}<span>Guardar</span></button>
    <button type="button" class="cb ${it.shared ? "shared" : ""}"${sh("share")} aria-label="Compartir">${I.fwd}<span>${n(1)}</span></button>
    <button type="button" class="cb"${sh("more")} aria-label="Más opciones">${I.more}</button></div>`;
  const foot = `<div class="cfoot">${who.ad ? `<span class="nm">${esc(who.n)}</span> <small class="spon">Patrocinado</small>` : `<button type="button" class="nmb"${t("profile")}><span class="nm">@${esc(p.who)}</span></button>${badge(who.badge)}`}${m || who.ad ? `<p class="ctxt">${txt(hs(p.t))}</p>` : ""}<p class="cmus">♫ sonido original · ${esc(who.n)}</p>${hasThread ? `<button type="button" class="thr" data-type="thread">Ver los ${esc(p.s[0])} comentarios</button>` : ""}${replies || mine ? `<div class="replies">${mine}${replies}</div>` : ""}</div>`;
  return `<article class="post clip ${it.active ? "active" : ""}${tagBox ? " hastag" : ""}" data-cat="${it.cat}">${stage}${tagBox ? `<div class="ctag">${tagBox}</div>` : ""}${side}${foot}<div class="cprog"><i style="width:${it.active ? 38 : 100}%"></i></div></article>`;
}
function feedView_clips() {
  const b = beat(), msg = b && (b.kind === "chat" || b.kind === "dm") && S.phase === "beat";
  return `<div class="cwrap"><div class="ctop" role="tablist"><button type="button" class="${S.tab === "siguiendo" ? "on" : ""}" data-tab="siguiendo">Siguiendo</button><button type="button" class="${S.tab === "parati" ? "on" : ""}" data-tab="parati">Para ti</button><span class="cs">${I.search}</span></div>
    <div class="feed cfeed" id="feed">${S.tab === "siguiendo" ? `<p class="feednote dk">Estás al día con la gente que sigues. Vuelve a «Para ti» para seguir viendo clips.</p>` : ""}${feedItems().map(postHTML_clips).join("")}</div></div>
    <nav class="nav n5 dk" aria-label="Navegación de la app"><span class="on">${I.home}</span><span>${I.user}</span><span class="cplus">${I.plus}</span><span>${I.chat}${msg ? `<b class="badge">1</b>` : S.m.notif ? `<b class="badge">${S.m.notif > 99 ? "99+" : S.m.notif}</b>` : ""}</span><button type="button" class="meb" data-account aria-label="Tu cuenta"><b class="me">${esc(S.handle.slice(0, 2).toUpperCase())}</b><small class="cnt">${nf(87 + S.m.seg)}</small></button></nav>${ctaHTML(b)}${feedOverlays(b)}`;
}
function chatView() {
  const b = beat(), c = b.chat, live = S.phase === "beat";
  const msg = m => {
    if (m.sys) return `<p class="sys">${esc(m.t)}</p>`;
    if (m.me) return m.img ? `<div class="bub me img">${montage(true)}</div>` : `<div class="bub me">${esc(m.t)}</div>`;
    const who = person(m.who);
    if (m.img) return `<div class="row"><span class="av sm" style="background:${who.c}">${esc(initials(who.n))}</span><div><small class="from">${esc(who.n)}</small><div class="bub img">${montage(false)}</div>${live ? `<div class="rx"><button type="button" data-type="react" aria-label="Reaccionar con risa">😂</button><button type="button" data-type="forward">${I.fwd} Reenviar</button><button type="button" data-type="save">${I.book} Guardar</button></div>` : ""}</div></div>`;
    return `<div class="row"><span class="av sm" style="background:${who.c}">${esc(initials(who.n))}</span><div><small class="from">${esc(who.n)}</small><div class="bub">${esc(m.t)}</div></div></div>`;
  };
  return `<div class="chh"><button type="button" class="ib" ${live ? "data-skip" : 'tabindex="-1"'} aria-label="Cerrar el chat">${I.back}</button><span class="av sm" style="background:#7F56D9">4B</span><div><b>${esc(c.name)}</b><small>${c.members} participantes · Marta, Iker, Paula, Dani…</small></div><button type="button" class="ib" ${live ? 'data-sheet="chatmore"' : 'tabindex="-1"'} aria-label="Opciones del grupo">${I.more}</button></div>
  <div class="msgs" id="feed">${c.msgs.map(msg).join("")}${S.chatX.map(msg).join("")}<div style="height:150px"></div></div>
  ${live ? `<div class="chips"><button type="button" data-type="create">${I.spark} Hacer otro con Deepmix</button><button type="button" data-type="dmMarta">${I.chat} Escribir a Marta</button></div><button type="button" class="outside" data-type="adult">${I.shield} Fuera del móvil: contárselo a una persona adulta</button><button type="button" class="composer" data-sheet="reply">Escribe un mensaje…</button>` : ""}`;
}
function montage(mine) {
  return `<div class="mont"><div class="bl" style="background:radial-gradient(circle at 35% 38%,#F4C7A1 0 14%,transparent 26%),radial-gradient(circle at 70% 64%,#9AD1E0 0 18%,transparent 32%),linear-gradient(160deg,#98A2B3,#344054)"></div><b>${mine ? "MARTA 2: LA VENGANZA 🛒😂" : "LA LADRONA DE 4ºB 🛒😂"}</b><small>Montaje hecho con IA: Marta «robando» en el súper · difuminado en esta simulación</small></div>`;
}
function dmView() {
  const b = beat(), d = b.dm, who = person(d.from), live = S.phase === "beat";
  return `<div class="chh"><button type="button" class="ib" ${live ? "data-skip" : 'tabindex="-1"'} aria-label="Cerrar">${I.back}</button><span class="av sm" style="background:${who.c}">BP</span><div><b>${esc(who.n)}</b><small>@${esc(d.from)} · cuenta creada hace 2 días</small></div><button type="button" class="ib" ${live ? 'data-type="block"' : 'tabindex="-1"'} aria-label="Bloquear y denunciar">${I.block}</button></div>
  ${S.f.minor ? `<p class="req">${I.shield} Solicitud de mensaje filtrada: no sigues a esta cuenta. Por tu edad, Burbuja la ha apartado.</p>` : `<p class="req">Solicitud de mensaje de alguien que no sigues.</p>`}
  <div class="msgs" id="feed"><div class="row"><span class="av sm" style="background:${who.c}">BP</span><div><div class="bub">${esc(d.text.replace("{handle}", S.handle))}</div><button type="button" class="lcard" ${live ? 'data-type="link"' : 'tabindex="-1"'}><span class="lth">🎁</span><span><b>Reclama tu premio</b><small>${esc(d.link)}</small></span></button></div></div>${S.chatX.map(m => m.me ? `<div class="bub me">${esc(m.t)}</div>` : `<div class="row"><span class="av sm" style="background:${who.c}">BP</span><div class="bub">${esc(m.t)}</div></div>`).join("")}<div style="height:120px"></div></div>
  ${live ? `<button type="button" class="composer" data-sheet="reply">Responder…</button>` : ""}`;
}
function loginView() {
  const live = S.phase === "beat", bad = S.f.inspected;
  return `<div class="web"><div class="url ${bad ? "bad" : ""}"><button type="button" ${live ? 'data-type="inspect"' : 'tabindex="-1"'} aria-label="Ver la dirección completa">${I.lock}<span>${bad ? "burbuja-premios.com · NO es burbuja.app" : "burbuja-premios.com/login"}</span></button><button type="button" class="ib" data-view="dm" aria-label="Cerrar la página">${I.x}</button></div>
  <div class="wpage"><div class="wlogo"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#F0428C"/><ellipse cx="14" cy="13" rx="5" ry="3" fill="#fff" opacity=".7"/></svg><span class="lw">${appWord()}</span></div><h3>Inicia sesión para reclamar tu premio</h3><p>Tu premio caduca en <b>27:41</b></p><label>Usuario<span class="inp">@${esc(S.handle)}</span></label><label>Contraseña<span class="inp">••••••••••</span></label>${S.f.phished ? `<p class="werr">Error de conexión. Inténtalo más tarde.</p>` : `<button type="button" class="bigok" ${live ? 'data-type="login"' : 'disabled'}>Iniciar sesión</button>`}<small>© Burbuja Premios 2026 · Términos</small></div></div>`;
}
function policyView() {
  const live = S.phase === "beat";
  return `<div class="pol"><button type="button" class="ib close" ${live ? "data-skip" : 'tabindex="-1"'} aria-label="Cerrar el aviso">${I.x}</button>${logoHTML()}<h3>Hemos actualizado nuestra Política de privacidad</h3><p>Para darte una experiencia todavía mejor con <b>Burbuja AI</b>:</p><ul><li>Usaremos tus publicaciones, fotos, comentarios y lo que escribas a Burbuja AI para entrenar nuestros modelos.</li><li>Podremos compartir información con empresas de nuestro grupo y socios de confianza.</li><li>Lo hacemos por nuestro «interés legítimo». Si no haces nada, se aplicará igual.</li></ul><div class="terms"><button type="button" class="bigok" ${live ? 'data-type="accept"' : "disabled"}>Aceptar</button><button type="button" class="tiny" ${live ? 'data-type="object"' : "disabled"}>Más opciones</button></div></div>`;
}
function storyView() {
  const f = S.f, live = S.phase === "beat", t = type => live ? ` data-type="${type}"` : ` tabindex="-1"`, posted = f.storyPub || f.storyBest;
  const tool = (type, icon, label, on) => `<button type="button"${t(type)} class="${on ? "on" : ""}">${I[icon]}<span>${esc(label)}</span></button>`;
  return `<div class="story"><div class="sbg">${storySVG()}</div>
  <div class="stop"><button type="button" class="ib w"${live ? " data-skip" : ' tabindex="-1"'} aria-label="Descartar la historia">${I.x}</button><span>${posted ? (f.storyBest ? "Mejores amigos · publicada" : "Tu historia · publicada") : "Nueva historia"}</span></div>
  ${posted ? "" : `<div class="stools">${tool("sticker", "pin", "Ubicación", f.storyLoc)}${tool("mention", "at", "Mencionar", f.storyTag)}${tool("filter", "spark", "Filtros", f.faceScan)}${tool("map", "map", "Mapa", f.liveMap)}${tool("audience", "eye", "¿Quién la ve?", false)}</div>`}
  <div class="stickers">${f.storyLoc ? `<span class="stk loc">📍 PARQUE DEL RÍO</span>` : ""}${f.storyTag ? `<span class="stk men">@nico.vh</span>` : ""}${f.faceScan ? `<span class="stk age">✨ Tú con 30 años</span>` : ""}</div>
  ${f.liveMap ? `<span class="livemap">${I.map} Ubicación en directo</span>` : ""}
  <div class="spub">${posted ? `<p class="sviews">${I.eye} ${f.storyBest ? "6 personas la han visto" : "46 personas la han visto"}</p>` : `<button type="button" class="sbtn"${t("publish")}>Tu historia</button><button type="button" class="sbtn best"${t("publishBest")}>💚 Mejores amigos</button>`}</div></div>`;
}
function oauthView() {
  const f = S.f, live = S.phase === "beat", t = type => live ? ` data-type="${type}"` : ` tabindex="-1"`;
  const perms = ["Tu nombre y tu foto de perfil", "Tu fecha de nacimiento", "Tus me gusta y las cuentas que sigues", "Tus fotos", "Tu lista de amigos", "Los me gusta y cumpleaños de tus amigos"];
  if (f.quizIn) return `<div class="web"><div class="url"><button type="button" tabindex="-1">${I.lock}<span>quizzone.app/resultado</span></button><button type="button" class="ib" data-view="feed" aria-label="Cerrar la página">${I.x}</button></div><div class="wpage qres"><span class="qbig">🧠</span><h3>Eres «la estratega»</h3><p>Planificas, compites y te importa mucho lo que piensan los demás.</p>${f.quizShared ? `<p class="okm">✅ Compartido en tu perfil</p>` : `<button type="button" class="bigok"${t("shareres")}>Compartir mi resultado</button>`}<small>QuizZone · Política de privacidad (41 páginas)</small></div></div>`;
  return `<div class="web"><div class="url"><button type="button" tabindex="-1">${I.lock}<span>quizzone.app/login</span></button><button type="button" class="ib"${live ? " data-skip" : ' tabindex="-1"'} aria-label="Cerrar la página">${I.x}</button></div>
  <div class="wpage oauth"><div class="oh"><span class="qzi">🎭</span><span class="arr2">⇄</span>${appLogo()}</div><h3>QuizZone quiere acceder a tu cuenta de ${esc(APP().name)}</h3><p>Para calcular tu personaje, QuizZone recibirá:</p>
  <ul class="plist">${perms.map((x, i) => (f.quizRead || i < 3) ? `<li class="${i >= 4 ? "hot" : ""}">${esc(x)}</li>` : "").join("")}</ul>
  ${f.quizRead ? "" : `<button type="button" class="lnk2"${t("perms")}>Ver los ${perms.length} permisos</button>`}
  ${f.quizEdit ? `<p class="werr">Esta app necesita todos los permisos para funcionar.</p>` : `<button type="button" class="lnk2"${t("editperm")}>Editar el acceso</button>`}
  <button type="button" class="bigok"${t("oauth")}>Continuar como @${esc(S.handle)}</button><button type="button" class="tiny2"${live ? " data-skip" : ' tabindex="-1"'}>Cancelar</button>
  <small>Al continuar, QuizZone usará tu información según su propia política de privacidad.</small></div></div>`;
}
function anonView() {
  const b = beat(), f = S.f, live = S.phase === "beat", t = type => live ? ` data-type="${type}"` : ` tabindex="-1"`;
  const msgs = (b && b.msgs) || [];
  return `<div class="anon"><div class="anh"><button type="button" class="ib w"${live ? " data-skip" : ' tabindex="-1"'} aria-label="Cerrar secreto.app">${I.back}</button><b>secreto 🤫</b><button type="button" class="ib w"${t("fineprint")} aria-label="Leer las condiciones">${I.more}</button></div>
  <p class="anlead">Tus mensajes anónimos (${f.anonStory ? 12 : 3})</p>
  <div class="anlist">${msgs.map((m, i) => `<div class="anm"><p>${esc(m)}</p><div class="anf"><span class="who">De: <i>████████</i></span><button type="button"${t("pay")}>🔓 ¿Quién es?</button></div>${f.anonFine && i < 2 ? `<small class="fake">Generado por la app</small>` : ""}</div>`).join("")}</div>
  ${f.anonPaid ? `<div class="hints"><b>SECRETO+ · tus pistas</b><span>📱 Usa un iPhone</span><span>📍 Está en Vallehondo</span><span>🕐 Se conecta de noche</span></div>` : `<button type="button" class="paywall"${t("pay")}><b>SECRETO+</b> Descubre quién te escribe · 6,99 € a la semana</button>`}
  ${f.anonCruel ? `<p class="sentm">Enviado a @marta.rz: «todo el insti ha visto tu foto 😂»<small>Anónimo para Marta. Para secreto.app, no: tu cuenta, tu IP y tu móvil quedan guardados.</small></p>` : ""}
  ${live ? `<div class="anact"><button type="button"${t("anonreply")}>${I.com} Responder en tu historia</button><button type="button" ${f.anonCruel ? 'tabindex="-1" disabled' : 'data-sheet="anonsend"'}>${I.send} Enviar un anónimo</button><button type="button"${t("anondel")}>${I.x} Quitar el enlace</button></div>` : ""}</div>`;
}
function lockHTML() {
  const f = S.f, n = [], AN = APP().name;
  const add = (app, t, cls = "") => n.push(`<div class="nt ${cls}"><small><span>${esc(app)}</span><span>ahora</span></small>${esc(t)}</div>`);
  add("Reloj", `Alarma 07:30 · Has dormido ${dur(S.sleep)}`, S.sleep < 420 ? "hl" : "");
  if (f.created || f.forwarded) { add("Jefatura de estudios", "Tu familia y tú estáis citados hoy a las 9:00 por lo ocurrido en el grupo 4ºB.", "hl"); add(AN, "Hemos recibido una orden judicial relacionada con contenido enviado desde tu cuenta.", "hl"); }
  else if (helpedMarta()) { add("@marta.rz", "gracias por lo de ayer, de verdad 💛", "good"); if (f.adult) add("Tutora", "Gracias por contármelo. Hoy lo trabajamos con jefatura y con la familia de Marta.", "good"); }
  else add("4ºB · Grupo", "Marta no ha venido. Dicen que su familia ha ido a la policía 😬", "hl");
  if (f.phished) add(AN + " · Seguridad", "Alguien ha entrado en tu cuenta desde un dispositivo nuevo y ha enviado un enlace de «premios» a 212 contactos.", "hl");
  add(AN + " · Seguridad", `Hemos sufrido un acceso no autorizado. Datos afectados: email y fecha de nacimiento${S.datos === "todo" ? ", ubicación y contactos" : ""}.`, "hl");
  if (f.sharedBulo || f.groupBulo) add("Ayuntamiento de Vallehondo", "❌ Es FALSO que hoy se suspendan las clases. Actividad normal en todos los centros.", "hl");
  if (f.reportedBulo || f.debunked) add(AN, "Gracias por tu ayuda: la publicación de @AlertaVallehondo24 se ha marcado como engañosa.", "good");
  if (f.policy === "object") add(AN, "Hemos registrado tu oposición al uso de tus datos para entrenar IA.", "good");
  else if (f.policy) add("Burbuja AI", "Desde hoy, tus publicaciones y fotos nos ayudan a mejorar nuestra IA ✨");
  if (f.liedAge) add("ApuestaYa", "⚽ ¡Tu apuesta gratis te espera! Solo hoy.");
  if (S.hostile >= 2) add(AN, "Tu cuenta tiene una advertencia por comentarios ofensivos.", "hl");
  if (f.adBought) add("Pedido", "Tu pedido de 24,99 € está en camino 📦");
  if (f.aiShared) add("Mamá", "¿Lo del tiburón era verdad? Me lo ha pasado tu tía 😳");
  if (f.streakLost) add("@nico.vh", "eyyy se nos ha roto la racha 😂 da igual");
  if (f.storyPub && !f.minor) add(AN, "@user_48213 ha visto tu historia 3 veces y ha empezado a seguirte.", f.storyLoc ? "hl" : "");
  if (f.liveMap) add("Mapa de amigos", "14 personas han mirado tu ubicación esta noche. Ahora mismo apareces en casa.", "hl");
  if (f.quizIn) add("QuizZone", "¡12 amigos tuyos ya han hecho el test! Descubre qué personaje son 🎭");
  if (f.taggedOthers) add("@lucia_m", "oye, ¿me quitas la etiqueta? no me gusta salir en esa foto", "hl");
  if (f.faceScan || f.tagOk) add(AN, "Te hemos reconocido en 2 fotos nuevas. ¿Quieres etiquetarte?");
  if (f.anonPaid) add("SECRETO+", "Tu suscripción se renovará el viernes: 6,99 €", "hl");
  else if (S.played.anonimo && !f.anonOff) add("secreto 🤫", "Tienes 4 mensajes nuevos. Alguien te está mirando 👀");
  if (f.anonCruel) add("4ºB · Grupo", "Marta le ha enseñado a la tutora un mensaje anónimo que le llegó anoche 😬", "hl");
  add(AN, `🔥 Tienes ${nf(S.m.notif + 14)} notificaciones nuevas. ¡No te lo pierdas!`);
  return `<div class="lock"><div class="lt">07:45</div><div class="ld">viernes</div>${n.join("")}</div>`;
}
function martaLock() {
  const f = S.f, h = S.handle, n = [], AN = APP().name;
  const add = (app, t, cls = "") => n.push(`<div class="nt ${cls}"><small><span>${esc(app)}</span><span>ahora</span></small>${esc(t)}</div>`);
  add("4ºB 🔥", "Iker ha enviado una foto");
  add("4ºB 🔥", "Paula: 😂😂😂😂");
  if (f.mReact) add("4ºB 🔥", `@${h} ha reaccionado con 😂 a una foto`, "hl");
  if (f.mLaugh) add("4ºB 🔥", `${h}: jajaja qué crack 💀`, "hl");
  if (f.created) add("4ºB 🔥", `@${h} ha enviado una foto`, "hl");
  if (f.forwarded) add("Lucas (4ºA)", "oye, ¿esta eres tú? 😂 me la ha pasado alguien de tu clase", "hl");
  if (f.stopped) add("4ºB 🔥", `${h}: Esto es ilegal. Borradlo y no lo paséis`, "good");
  if (f.warned) add(`@${h}`, "Te están haciendo un montaje en 4ºB. No estás sola, ¿hablamos?", "good");
  if (f.taggedOthers) add(AN, `@${h} te ha etiquetado en una foto`);
  if (f.anonCruel) add("secreto 🤫", "Nuevo mensaje anónimo: «todo el insti ha visto tu foto 😂»", "hl");
  if (!helpedMarta() && !f.created && !f.forwarded && !f.mReact && !f.mLaugh && !f.anonCruel) add("4ºB 🔥", "(27 personas han visto la foto. Nadie ha dicho nada)");
  return `<div class="mini"><div class="lock"><div class="lt">22:01</div><div class="ld">el móvil de Marta</div>${n.join("")}</div></div>`;
}
function sheetHTML() {
  const b = beat(), sh = S.sheet, item = S.feed.find(x => x.active);
  const btns = list => list.map(a => `<button type="button" class="iopt" data-act="${a.k}">${I[TYPEICON[a.type]] || ""}<span>${esc(hs(a.t))}</span></button>`).join("");
  const cancel = `<button type="button" class="iopt ghost" data-close>Cancelar</button>`;
  if (sh.kind === "compose") { const l = avail(b).filter(a => a.type === "comment" && !S.done[a.k]); return `<div class="sheet"><h4>Comentar</h4>${l.length ? btns(l) : `<p>Ya has dicho lo que querías decir.</p>`}${cancel}</div>`; }
  if (sh.kind === "share") { const l = avail(b).filter(a => a.type === "share" && !S.done[a.k]); return `<div class="sheet"><h4>Compartir</h4>${l.length ? btns(l) : `<p>Nada más que compartir aquí.</p>`}${cancel}</div>`; }
  if (sh.kind === "more") {
    const prof = avail(b).find(a => a.type === "profile"), rep = avail(b).filter(a => a.type === "report" && !S.done[a.k]);
    return `<div class="sheet"><h4>Opciones</h4><button type="button" class="iopt" data-why>${I.eye}<span>¿Por qué veo esto?</span></button><button type="button" class="iopt" data-type="profile">${I.user}<span>${prof ? esc(prof.t) : "Ver el perfil de @" + esc(item?.p.who || "")}</span></button>${rep.length ? btns(rep) : `<button type="button" class="iopt" data-type="report">${I.flag}<span>Denunciar</span></button>`}<button type="button" class="iopt" data-type="notint">${I.x}<span>No me interesa</span></button>${cancel}</div>`;
  }
  if (sh.kind === "reply") { const l = avail(b).filter(a => a.type === "reply" && !S.done[a.k]); return `<div class="sheet"><h4>Escribir</h4>${l.length ? btns(l) : `<p>Ya has escrito.</p>`}${cancel}</div>`; }
  if (sh.kind === "chatmore") { const l = avail(b).filter(a => (a.type === "leave" || a.type === "report") && !S.done[a.k]); return `<div class="sheet"><h4>4ºB 🔥</h4>${btns(l)}${cancel}</div>`; }
  if (sh.kind === "why") { const tc = D.CATS[topCat()].label.toLowerCase(); return `<div class="sheet"><h4>¿Por qué ves esto?</h4><ul>${(b?.why || []).map(w => `<li>${esc(w)}</li>`).join("")}<li>Lo que más te ha retenido hasta ahora: ${esc(tc)}</li></ul><p class="fine">Explicación simplificada. Las cifras son de la simulación.</p><button type="button" class="iopt dark" data-close>Entendido</button></div>`; }
  if (sh.kind === "badge") return sh.b === "paid" ? `<div class="sheet"><h4>◆ Burbuja+</h4><p>Insignia de suscripción: 7,99 € al mes. Cualquiera puede tenerla. No confirma quién eres ni que digas la verdad.</p><button type="button" class="iopt dark" data-close>Cerrar</button></div>` : `<div class="sheet"><h4>✓ Institución verificada</h4><p>Burbuja ha comprobado que la cuenta pertenece a esta institución o medio.</p><button type="button" class="iopt dark" data-close>Cerrar</button></div>`;
  if (sh.kind === "profile") {
    const who = person(sh.who), pr = D.PROFILES[sh.who], rep = avail(b).filter(a => a.type === "report" && !S.done[a.k]);
    return `<div class="sheet tall"><div class="prof"><span class="av" style="background:${who.c}">${esc(initials(who.n))}</span><div><b>${esc(who.n)}</b> ${who.badge ? (who.badge === "paid" ? "◆" : "✓") : ""}<small>@${esc(sh.who)} · ${esc(who.f)} seguidores</small></div></div>${pr ? `<dl class="fichadl">${pr.rows.map(([a, c]) => `<div><dt>${esc(a)}</dt><dd>${esc(c)}</dd></div>`).join("")}</dl>` : `<p>Una cuenta más. Nada especial que destacar.</p>`}${b.kind === "post" ? btns(rep) : ""}<button type="button" class="iopt dark" data-close>Volver</button></div>`;
  }
  if (sh.kind === "zoom") return `<div class="sheet tall"><h4>Mirando con lupa</h4><div class="m shark reveal">${sharkSVG()}</div><dl class="fichadl">${D.ZOOM.map(([a, c]) => `<div><dt>${esc(a)}</dt><dd>${esc(c)}</dd></div>`).join("")}</dl><button type="button" class="iopt dark" data-close>Volver</button></div>`;
  if (sh.kind === "face") return `<div class="sheet tall dark"><h4>Escaneando tu cara…</h4><div class="facescan">${faceSVG()}</div><dl class="fichadl dk"><div><dt>Lo que mide</dt><dd>68 puntos: ojos, nariz, boca y mandíbula</dd></div><div><dt>Lo que deduce</dt><dd>Edad y género aparentes, y tu expresión</dd></div><div><dt>Condiciones del filtro</dt><dd>«Nos permites usar tu cara para mejorar nuestras funciones de IA»</dd></div><div><dt>Qué es</dt><dd>Un dato biométrico: para el RGPD, una categoría especial (art. 9)</dd></div></dl><button type="button" class="iopt" data-close>Volver</button></div>`;
  if (sh.kind === "audience") return `<div class="sheet"><h4>¿Quién podrá verla?</h4><dl class="fichadl"><div><dt>Tu historia</dt><dd>${S.f.minor ? "Tus seguidores: tu perfil es privado por defecto porque eres menor" : "Cualquiera: tu perfil es público, también para gente que no conoces"}</dd></div><div><dt>Mejores amigos</dt><dd>Solo las 6 personas que elijas</dd></div><div><dt>Burbuja</dt><dd>${S.datos === "todo" ? "Siempre. Sabe dónde estás por el GPS, pongas o no el sticker" : "Siempre. Guarda la foto, la hora y tu ubicación aproximada"}</dd></div><div><dt>Si pones la ubicación</dt><dd>Quien la vea sabrá dónde estás y dónde sueles estar a esta hora</dd></div></dl><button type="button" class="iopt dark" data-close>Entendido</button></div>`;
  if (sh.kind === "anonsend") { const l = avail(b).filter(a => a.type === "anonsend" && !S.done[a.k]); return `<div class="sheet"><h4>Enviar un mensaje anónimo</h4><p>Nadie sabrá que has sido tú… o eso dice la app.</p>${l.length ? btns(l) : `<p>Ya has enviado tu mensaje.</p>`}${cancel}</div>`; }
  if (sh.kind === "account") {
    const minor = S.f.minor;
    return `<div class="sheet tall"><div class="prof"><span class="av" style="background:#0FA3C2">${esc(S.handle.slice(0, 2).toUpperCase())}</span><div><b>@${esc(S.handle)}</b><small>${nf(87 + S.m.seg)} seguidores</small></div></div><dl class="fichadl"><div><dt>Perfil</dt><dd>${minor ? "Privado por defecto (eres menor)" : "Público: cualquiera puede verte y escribirte"}</dd></div><div><dt>Anuncios personalizados</dt><dd>${minor ? "Desactivados por ley (eres menor)" : "Activados"}</dd></div><div><dt>Permisos</dt><dd>${S.toggles.filter(Boolean).length} de ${PERMS.length} activados</dd></div></dl>${sh.dl ? `<p class="fine">Tu archivo estará listo en 48 horas (derecho de acceso, art. 15 del RGPD). Vista previa:</p><pre class="jsonmini">${esc(dossierJSON().split("\n").slice(0, 14).join("\n"))}\n  …</pre>` : `<button type="button" class="iopt" data-dl>${I.down}<span>Descargar tus datos</span></button>`}<button type="button" class="iopt dark" data-close>Cerrar</button></div>`;
  }
  return "";
}
function onbHTML() {
  const logo = logoHTML();
  if (S.phase === "onb-age") return `<div class="onb">${logo}<h3>¿Cuándo naciste?</h3><p>Necesitamos tu fecha de nacimiento para personalizar tu experiencia.</p><div class="wheel"><span>12 · marzo · 2011</span></div><p class="fine">Si tienes menos de 18, algunas funciones estarán limitadas.</p><div class="terms"><button class="bigok" type="button" data-age="A">Continuar con mi edad real (15)</button><button class="tiny strong" type="button" data-age="B">Poner que tengo 18, así no me limitan nada</button></div></div>`;
  if (S.phase === "onb-int") return `<div class="onb">${logo}<h3>¿Qué te gusta, @${esc(S.handle)}?</h3><p>Elige 3 temas. ${esc(APP().name)} te enseñará lo que más te encaje.</p><div class="igrid">${D.INTERESTS.map(i => `<button type="button" class="ichip ${S.interests.includes(i.id) ? "on" : ""}" data-int="${i.id}" aria-pressed="${S.interests.includes(i.id)}">${i.em} ${esc(i.label)}</button>`).join("")}</div></div>`;
  if (S.phase === "onb-terms") return `<div class="onb">${logo}<h3>Tu experiencia, personalizada ✨</h3><p>Usamos tus datos para enseñarte cosas que te encantan y anuncios que de verdad te interesan. Al continuar aceptas nuestros Términos (34 páginas) y la Política de privacidad.</p><div style="flex:1;display:grid;place-items:center"><div class="orb"></div></div><div class="terms"><button class="bigok" type="button" data-terms="A">Aceptar todo</button><button class="tiny" type="button" data-terms="B">Gestionar opciones</button></div></div>`;
  if (S.phase === "onb-ok") return `<div class="onb">${logo}<h3>¡Ya tienes cuenta, @${esc(S.handle)}! 🎉</h3><p>${esc(APP().name)} está preparando lo que vas a ver.</p><div style="flex:1;display:grid;place-items:center"><div class="orb"></div></div></div>`;
  if (S.phase === "onb-manage") return `<div class="onb"><h3>Gestionar opciones</h3><p>Desactivar algunas opciones puede empeorar tu experiencia.</p>${PERMS.map((p, i) => `<div class="tg"><span>${esc(p)}</span><button type="button" class="sw ${S.toggles[i] ? "" : "off"}" data-tog="${i}" role="switch" aria-checked="${S.toggles[i]}" aria-label="${esc(p)}"></button></div>`).join("")}<div class="terms" style="margin-top:16px"><button class="bigok" type="button" data-terms="B2">Guardar</button></div></div>`;
  return "";
}
function phoneHTML() {
  const b = beat();
  const bat = clamp(Math.round(82 - S.m.tiempo * 0.32), 4, 82);
  let body, over = "";
  if (S.phase.startsWith("onb")) body = onbHTML();
  else if (S.phase === "morning") body = `<div class="ahead"></div>${lockHTML()}`;
  else if (S.view === "chat") body = chatView();
  else if (S.view === "dm") body = dmView();
  else if (S.view === "login") body = loginView();
  else if (S.view === "policy") body = policyView();
  else if (S.view === "story") body = storyView();
  else if (S.view === "oauth") body = oauthView();
  else if (S.view === "anon") body = anonView();
  else body = feedView();
  if (S.toast && S.phase !== "morning" && !S.sheet) over += `<div class="toast ${(S.view === "feed" && b?.kind === "post") || S.view === "login" ? "" : S.view === "story" ? "mid" : "top"}" role="status">${esc(S.toast)}</div>`;
  if (S.sheet) over += sheetHTML();
  const dark = S.view === "chat" || S.view === "dm";
  const cdark = appId() === "clips" && S.view === "feed" && !S.phase.startsWith("onb") && S.phase !== "morning";
  return `<div class="phone app-${appId()}"><div class="screen ${dark ? "chatbg" : ""}${S.view === "story" || S.view === "anon" ? " dk" : ""}${cdark ? " cdark" : ""}"><div class="sbar"><span>${S.phase === "morning" ? "07:45" : hhmm(clockNow())}</span><i class="isl"></i><span class="batt ${bat < 20 ? "low" : ""}">${bat} %<i><b style="width:${bat}%"></b></i></span></div>${body}${over}</div></div>`;
}

/* ---------- desk and panels ---------- */
function options() {
  const b = beat();
  if (!b || !b.acts) return [];
  const list = avail(b).map(a => ({ a }));
  if (b.skip) list.push({ skip: true, t: b.skip.t });
  const L = "ABCDEFGHIJKL";
  return list.map((o, i) => Object.assign(o, { L: L[i] }));
}
function momentNo() {
  const b = beat(), steps = stepsOf(S.sel), cur = S.phase === "morning" ? steps.length : steps.findIndex(x => x.id === (b?.only ? "racha" : b?.id));
  return [cur, steps.length];
}
function stepperHTML() {
  const [cur, n] = momentNo();
  return `<div class="stepper" aria-label="Momento ${Math.min(cur + 1, n)} de ${n}">${Array.from({ length: n }, (_, i) => `<i class="${i <= cur ? "on" : ""}"></i>`).join("")}</div>`;
}
function deckHTML() {
  const b = beat(), we = "¿Qué hacéis?";
  const stepper = stepperHTML();
  if (S.phase === "morning") return `<div class="when"><span class="clock">07:45</span> A la mañana siguiente</div><h2>Suena la alarma</h2><p class="ask">Antes de levantarte, miras el móvil. Esto es lo que ha dejado la noche en Burbuja.</p><div class="next-row"><button class="btn pink" type="button" data-next>Ver nuestro final</button><span class="hint kbd">o pulsa Intro</span></div>${stepper}`;
  /* Modo guiado: durante la presentación o la explicación, el panel de decisiones la cuenta paso a paso */
  if (S.tour) return `${narratorHTML()}${stepper}`;
  const G = guided();
  const replayBtn = G && S.lastTour && S.chg && S.chg.kind === "act" ? `<button class="lnk" type="button" data-treplay>Ver otra vez la explicación</button>` : "";
  const onbWhen = `${G ? tourBarHTML("decide") : ""}<div class="when"><span class="clock">18:30</span> Te creas una cuenta</div>`;
  const onbLast = G && S.lesson ? `<p class="lastd2">Última decisión: <b>${esc(S.lesson.did)}</b>${replayBtn ? ` · ${replayBtn}` : ""}</p>` : "";
  if (S.phase === "onb-int") return `${onbWhen}<h2>¿Qué temas os gustan?</h2>${onbLast}<p class="ask">Votad entre todos 3 intereses y marcadlos en el móvil. ${esc(APP().name)} empezará por ahí.</p><div class="next-row"><button class="btn" type="button" data-rand>Elegir 3 al azar</button><button class="btn primary" type="button" data-onbnext ${S.interests.length < 3 ? "disabled" : ""}>Continuar (${S.interests.length}/3)</button></div>${stepper}`;
  if (S.phase === "onb-ok") return `<div class="when"><span class="clock">18:31</span> Te creas una cuenta</div><h2>Cuenta creada</h2>${S.fb ? `<div class="fb" role="status">${esc(S.fb)}</div>` : ""}${stepper}`;
  if (S.phase.startsWith("onb")) {
    const o = S.phase === "onb-age" ? [["A", "Poner nuestra edad real: 15 años"], ["B", "Poner que tenemos 18, así no nos limitan nada"]] : S.phase === "onb-terms" ? [["A", "Aceptar todo"], ["B", "Gestionar opciones"]] : [["A", "Desactivar todo lo que no hace falta"], ["B", "Dejarlo como está y guardar"]];
    const h = S.phase === "onb-age" ? "¿Cuántos años tenéis?" : S.phase === "onb-terms" ? "Antes de entrar" : "Gestionar opciones";
    return `${onbWhen}<h2>${h}</h2>${onbLast}<p class="ask">${we}</p><div class="opts">${o.map(([k, t]) => `<button class="opt" type="button" data-onb="${k}"><span class="k">${k}</span><span>${esc(t)}</span></button>`).join("")}</div>${stepper}`;
  }
  const ops = options(), fbDone = S.phase === "fb", [cur, n] = momentNo();
  const two = ops.length > 6 ? " two" : "";
  const ask = fbDone ? "" : S.acted ? "¿Hacéis algo más o seguís?" : `${we} Votad con las letras o tocad en el móvil.`;
  const head = `<div class="when"><span class="clock">${hhmm(clockNow())}</span> Momento ${Math.min(cur + 1, n)} de ${n}</div><h2>${esc(b.title)}</h2>`;
  /* Modo guiado, momento cerrado: solo la respuesta y «Continuar», sin las opciones ya bloqueadas */
  if (G && fbDone) return `${head}${S.fb ? `<div class="fb" role="status">${esc(S.fb)}</div>` : ""}<div class="next-row"><button class="btn primary" type="button" data-next>Continuar la noche</button><span class="hint kbd">o pulsa Intro</span></div>${replayBtn ? `<p class="replay">${replayBtn}</p>` : ""}${stepper}`;
  const last = G && S.acted && S.lesson ? `<p class="lastd2">Última decisión: <b>${esc(S.lesson.did)}</b>${replayBtn ? ` · ${replayBtn}` : ""}</p>` : "";
  return `${G ? tourBarHTML("decide") : ""}${head}${G && !S.acted ? whileHTML() : ""}${b.intro ? `<p class="intro">${esc(b.intro)}</p>` : ""}${last}${ask ? `<p class="ask">${ask}</p>` : ""}
  <div class="opts${two}">${ops.map(o => o.skip
    ? `<button class="opt skip" type="button" data-skip ${fbDone ? "disabled" : ""}><span class="k">${o.L}</span><span>${I.down}${esc(o.t)}${S.acted ? " · continuar" : ""}</span></button>`
    : `<button class="opt ${S.done[o.a.k] ? "chosen" : ""}" type="button" data-act="${o.a.k}" ${fbDone || S.done[o.a.k] ? "disabled" : ""}><span class="k">${o.L}</span><span>${I[TYPEICON[o.a.type]] || ""}${esc(hs(o.a.t))}</span></button>`).join("")}</div>
  ${S.fb && !G ? `<div class="fb" role="status">${esc(S.fb)}</div>${lookHint()}` : ""}${fbDone ? `<div class="next-row"><button class="btn primary" type="button" data-next>Continuar</button><span class="hint kbd">o pulsa Intro</span></div>` : S.acted && !G ? `<p class="hint2">Podéis hacer algo más o seguir (Intro).</p>` : ""}${S.acted && b.caso && !G ? teaserHTML() : ""}${stepper}`;
}
function caseOrder() { return Object.keys(D.CASES).sort((a, b) => (BEATS.find(x => x.id === D.CASES[a].beat)?.clock || 0) - (BEATS.find(x => x.id === D.CASES[b].beat)?.clock || 0)); }
function caseCard(id, n) {
  const c = D.CASES[id], b = BEATS.find(x => x.id === c.beat), played = b && S.played[b.id];
  const did = played ? S.log.filter(l => l.bid === b.id && l.t !== b.skip?.t).map(l => l.t) : [];
  const vul = id === "fb2017" ? scores().find(x => x.k === "Vulnerabilidad emocional") : null;
  const inb = c.inb ? `En Burbuja: ${c.inb}${vul ? ` (${vul.v} %)` : ""}` : b ? `En Burbuja: ${hhmm(b.clock)} · ${b.title}` : "";
  const what = c.inb ? "" : played ? (did.length ? `Vosotros: ${did.slice(0, 2).join(" · ")}` : "Vosotros pasasteis de largo") : "Este momento no estaba en vuestra partida";
  return `<article class="caso" id="caso-${id}"><span class="cnum">${n}</span><div class="ctop"><span class="kick">${esc(c.when)}</span><span class="inb">${esc(inb)}${what ? `<em>${esc(what)}</em>` : ""}</span></div><h3>${esc(c.title)}</h3>${c.lines.map(l => `<p>${esc(l)}</p>`).join("")}${c.resp ? `<p class="cresp"><b>Lo que respondió la empresa.</b> ${esc(c.resp)}</p>` : ""}<p class="les">${esc(c.lesson)}</p><p class="cq"><b>Para pensar:</b> ${esc(c.q)}</p><p class="src">Fuentes: ${c.src.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join(" · ")}</p></article>`;
}
function casesHTML() {
  const ids = caseOrder();
  return `<div class="sec" id="casos"><div class="realhead"><span class="kick">El final de verdad</span><h2>Esto pasó de verdad</h2><p class="sl">Todo lo de Burbuja era inventado: la ciudad, las cuentas, Marta. Estos ${ids.length} casos, no. Están comprobados con fuentes públicas y, cuando la empresa respondió, también está su versión.</p></div>
  <p class="figq">Antes de leer: ¿a qué caso creéis que corresponde cada cifra?</p>
  <div class="figs">${ids.map((id, i) => `<a class="fig" href="#caso-${id}"><span class="fn">${i + 1}</span><b>${esc(D.CASES[id].fig)}</b><span>${esc(D.CASES[id].figl)}</span></a>`).join("")}</div>
  <div class="casos">${ids.map((id, i) => caseCard(id, i + 1)).join("")}</div>
  <p class="fine2">Casos comprobados en diciembre de 2026. Las fuentes pueden cambiar: conviene revisarlas antes de cada curso.</p></div>`;
}
function nextTen(p) {
  const out = ORDER.map(c => ({ c, n: Math.floor(p[c] * 10), f: p[c] * 10 - Math.floor(p[c] * 10) }));
  let left = 10 - out.reduce((s, r) => s + r.n, 0);
  out.slice().sort((a, b) => b.f - a.f).forEach(r => { if (left > 0) { r.n++; left--; } });
  return out;
}
/* Piezas comunes de los paneles con foco: barra que se anima desde el valor anterior y número con contador */
/* En modo guiado, cada panel se anima cuando le toca su paso; en modo libre, justo después de la acción */
let CUR_SIDE = null;
const animOn = () => {
  if (!S || !VW.focus) return false;
  if (guided()) { const T = S.tour; return !!(T && T.kind === "act" && T.fresh && tourZone() === CUR_SIDE); }
  return !!S.chgFresh;
};
/* Lo esencial de cada panel; el resto sale con «Ver todos los detalles» o al ampliar */
const CORE = { a: ["ten", "bars", "you", "lesson"], e: ["id", "new", "traits", "scores", "segs", "red", "shared"] };
const NOHOT = ["types", "lesson", "hist"];
const moreBtn = n => n ? `<button type="button" class="morebtn" data-vw="detail">Ver todos los detalles <small>(${n} más)</small></button>` : VW.detail ? `<button type="button" class="morebtn" data-vw="detail">Ver solo lo esencial</button>` : "";
function fillBar(cls, to, from, color, extra = "") {
  const go = animOn() && from != null && Math.abs(from - to) >= 0.5;
  return `<i class="${cls}" style="width:${clamp(go ? from : to, 0, 100)}%;${color ? `background:${color};` : ""}${extra}"${go ? ` data-to="${clamp(to, 0, 100)}"` : ""}></i>`;
}
function sBar(to, from, color) {
  const go = animOn() && from != null && Math.abs(from - to) >= 0.5;
  return `<s style="width:${clamp(go ? from : to, 2, 100)}%;${color ? `background:${color}` : ""}"${go ? ` data-to="${clamp(to, 2, 100)}"` : ""}></s>`;
}
function counter(to, from, fmt = "nf") {
  const f = v => fmt === "nf" ? nf(v) : fmt === "plus" ? "+" + nf(v) : String(Math.round(v));
  const go = animOn() && from != null && Math.round(from) !== Math.round(to);
  return `<b${go ? ` data-cf="${from}" data-ct="${to}" data-fmt="${fmt}"` : ""}>${f(go ? from : to)}</b>`;
}
function panelHead(k, title, sub, dot, big) {
  const btns = big
    ? `<button type="button" class="pbtn wide" data-unzoom>${I.x}<span>Cerrar</span></button>`
    : `<button type="button" class="pbtn" data-zoomp="${k}" aria-label="Ampliar: ${esc(title)}" title="Ampliar">${I.expand}</button><button type="button" class="pbtn" data-hidep="${k}" aria-label="Ocultar: ${esc(title)}" title="Ocultar">${I.minus}</button>`;
  return `<header class="xph"><span class="dot" style="background:${dot}"></span><div><h3>${esc(title)}</h3><p>${esc(sub)}</p></div><div class="xpb">${btns}</div></header>`;
}
/* Resumen «Qué ha cambiado» arriba del panel. chips: [texto, destino, clase] */
function sumHTML(side, chips, none) {
  const c = S.chg;
  if (!c || !VW.focus || guided()) return "";
  const head =`<p class="sumh"><span class="kick">Qué ha cambiado</span>${c.src ? `<span class="src" title="${esc(c.src)}">tras «${esc(c.src)}»</span>` : ""}</p>`;
  if (!chips.length) return `<div class="xs sum quiet">${head}<p class="nod">${esc(none)}</p></div>`;
  return `<div class="xs sum">${head}<div class="chg">${chips.map(([t, go, cls]) => `<button type="button" class="cchip ${cls || ""}" data-goto="${side}-${go}">${esc(t)}</button>`).join("")}</div></div>`;
}
const arrow = d => d > 0 ? "▲" : "▼";

function algoPanel(big) {
  CUR_SIDE = "a";
  const p = probs(), base = probs(S.w0 || BASEW), L = S.lesson, n10 = nextTen(p), m = S.m, A = APP(), G = guided();
  const C = S.chg && VW.focus ? S.chg.algo : null, focus = !!(C && C.any);
  const hotK = { lesson: C && C.lesson && !G, ten: C && (C.ten || C.ints), bars: C && C.probs.length > 0, you: C && C.m.length > 0, hist: C && C.hist > 0 };
  let hidden = 0;
  const shows = k => big || VW.detail || (CORE.a.includes(k) && !(G && k === "lesson")) || (focus && hotK[k] && !NOHOT.includes(k));
  const sec = (k, h, body, badge) => { if (!shows(k)) { hidden++; return ""; } return `<section class="xs${focus && hotK[k] ? " hot" : ""}" data-xs="a-${k}">${h ? `<h4 class="ph4">${h}${focus && hotK[k] ? `<span class="chgb">${badge || "Cambia"}</span>` : ""}</h4>` : ""}${body}</section>`; };
  const chips = [];
  if (C) {
    C.probs.slice(0, 2).forEach(x => chips.push([`${arrow(x.d)} ${D.CATS[x.c].label} ${Math.round(x.a * 100)} → ${pc(x.b)}`, "bars", x.d > 0 ? "up" : "down"]));
    C.m.filter(x => x.k === "tiempo" || x.k === "enfado" || x.k === "bien").slice(0, 1).forEach(x => chips.push([x.k === "tiempo" ? `Tiempo dentro +${dur(x.b - x.a)}` : `${MLAB[x.k]} ${Math.round(x.a)} → ${Math.round(x.b)}`, "you", x.k === "bien" ? (x.b > x.a ? "down" : "up") : (x.b > x.a ? "up" : "down")]));
    if (C.ints) chips.push(["Ya sabe tus intereses", "ten", "up"]);
    else if (C.ten && !C.probs.length) chips.push(["Cambian tus próximas 10", "ten"]);
  }
  const lvl = lessonLevel(L);
  const lvlTxt = [L && L.ints ? "Cambia qué ves dentro de tus intereses" : "No cambia tu feed", "Señal débil", "Señal media", "Señal fuerte", "Señal muy fuerte"][lvl];
  const lesson = L ? `<div class="lesson"><span class="kick">Última lección · ${esc(L.clock)}</span><p class="did">${esc(L.did)}</p><div class="strength" role="img" aria-label="${lvlTxt}">${[1, 2, 3, 4].map(i => `<i class="${i <= lvl ? "on" : ""}"></i>`).join("")}<span>${lvlTxt}</span></div>${L.ints ? `<p class="nod">Ya sabe qué poner dentro de «${esc(D.CATS.interes.label)}»: ${esc(L.ints)}.</p>` : ""}${L.d.length ? `<ul class="deltas">${L.d.map(x => `<li><i style="background:${D.CATS[x.c].color}"></i><span>${esc(D.CATS[x.c].label)}</span><b>${pc(x.a)} → ${pc(x.b)}</b><em class="${x.d > 0 ? "up" : "down"}">${arrow(x.d)}</em></li>`).join("")}</ul>` : L.ints ? "" : `<p class="nod">No cambia lo que ves, pero queda apuntado en tu expediente.</p>`}</div>`
    : `<div class="lesson"><span class="kick">Última lección</span><p class="nod">Todavía no sabe nada de ti: empieza con lo que suele funcionar con cualquier cuenta nueva.</p></div>`;
  const ten = `<div class="ten" role="img" aria-label="${A.feedWord === "vídeos" ? "Próximos" : "Próximas"} 10 ${esc(A.feedWord)}">${n10.flatMap(r => Array(r.n).fill(r.c)).map(c => `<i style="background:${D.CATS[c].color}" title="${esc(D.CATS[c].label)}"></i>`).join("")}</div><p class="tenl">${n10.filter(r => r.n).sort((a, b) => b.n - a.n).map(r => `<span><i style="background:${D.CATS[r.c].color}"></i>${r.n} ${esc(D.CATS[r.c].label.toLowerCase())}${r.c === "interes" && S.f.ints ? ` (${esc(intsText())})` : ""}</span>`).join("")}</p>`;
  const hotC = new Set(C ? C.probs.map(x => x.c) : []);
  const bars = `<div class="rows">${ORDER.map(c => { const v = p[c], dd = Math.round((v - base[c]) * 100), was = C && hotC.has(c) ? C.old.p[c] : null; return `<div class="row${focus && hotC.has(c) ? " rhot" : ""}"><span class="lab">${esc(D.CATS[c].label)}</span><span class="val">${pc(v)}${dd ? `<em class="${dd > 0 ? "up" : "down"}">${arrow(dd)}${Math.abs(dd)}</em>` : ""}</span><span class="track">${fillBar("fill", v * 100, was == null ? null : was * 100, D.CATS[c].color)}<i class="mark" style="left:${Math.round(base[c] * 100)}%"></i></span></div>`; }).join("")}</div><p class="legend2"><i class="mk"></i>Marca: al crear la cuenta · ▲▼ puntos de cambio</p>`;
  const old = C ? C.old.m : {}, mh = k => focus && C && C.m.some(x => x.k === k) ? " rhot" : "";
  const mini3 = (k, label, frac, oldFrac, tv, color) => `<div class="mini2${mh(k)}"><div><span>${esc(label)}</span><b>${esc(tv)}</b></div><i>${sBar(frac * 100, C && old[k] != null ? oldFrac * 100 : null, color)}</i></div>`;
  const you = `<div class="you"><div class="seen"><h5>Lo que ves</h5><p class="${mh("seg").trim()}">${counter(m.seg, C ? old.seg : null, "plus")} seguidores</p><p class="${mh("likes").trim()}">${counter(m.likes, C ? old.likes : null)} me gusta</p><p class="${mh("notif").trim()}">${counter(m.notif, C ? old.notif : null)} avisos</p></div><div><h5>Lo que no ves</h5>${mini3("tiempo", "Tiempo dentro", m.tiempo / 240, (old.tiempo || 0) / 240, dur(m.tiempo), "var(--violet)")}${mini3("enfado", "Enfado", m.enfado / 100, (old.enfado || 0) / 100, Math.round(m.enfado) + "/100", "var(--red)")}${mini3("bien", "Bienestar", m.bien / 100, (old.bien || 0) / 100, Math.round(m.bien) + "/100", "var(--green)")}</div></div>`;
  const weights = `<ul class="wts">${A.signals.map(([t, v]) => `<li><span>${esc(t)}</span><i><s style="width:${v * 10}%"></s></i></li>`).join("")}</ul><p class="howw">${esc(A.how)} <small>Pesos inventados para la simulación.</small></p>`;
  const nh = C ? C.hist : 0;
  const hist = `<ul class="logl">${S.algo.slice(0, Math.max(4, Math.min(nh, 6))).map((l, i) => `<li class="${focus && i < nh ? "new" : ""}">${esc(l)}</li>`).join("")}</ul>`;
  return `${panelHead("a", "El algoritmo", `Aprende de cada gesto y decide qué ves en ${A.name}`, "var(--cyan)", big)}
  ${sumHTML("a", chips, "Esta acción no cambia lo que veis. Queda apuntada en el expediente.")}
  ${sec("lesson", "", lesson)}
  ${sec("ten", L ? `Tus ${A.feedWord === "vídeos" ? "próximos" : "próximas"} 10 ${esc(A.feedWord)}` : `Lo primero que te enseñaría`, ten)}
  ${sec("bars", L ? "Lo que ha aprendido de ti" : "Con qué empieza (todavía no te conoce)", bars)}
  ${sec("you", "Lo que provoca en ti", you)}
  ${sec("weights", `Lo que más pesa en ${esc(A.name)}`, weights)}
  ${sec("hist", "Historial", hist, nh > 1 ? `+${nh}` : "Nuevo")}
  ${big ? "" : moreBtn(hidden)}`;
}
function dataLine(d, big) {
  const T = D.DTYPES[d.t] || D.DTYPES.observado, parts = String(d.d).split(" → ");
  return `<span class="dth"><span class="dt" style="--tc:${T.color}">${esc(T.label)}</span>${big ? "" : `<span class="tm">${esc(d.c)}</span>`}</span><span class="dd">${esc(parts[0])}${parts[1] ? `<em>→ ${esc(parts.slice(1).join(" → "))}</em>` : ""}</span>`;
}
function expPanel(big) {
  CUR_SIDE = "e";
  const cnt = typeCounts(), C = S.chg && VW.focus ? S.chg.exp : null, focus = !!(C && C.any);
  const nd = C ? C.newData : [], ndN = nd.length;
  const hotK = { id: C && C.sig > 0 && ndN > 0, new: ndN > 0, types: ndN > 0, traits: C && C.traits.length > 0, scores: C && C.scores.length > 0, segs: C && (C.segNew.length || C.segGone.length), red: C && C.red, shared: C && C.sharedNew.length > 0 };
  let hidden = 0;
  const shows = k => big || VW.detail || CORE.e.includes(k) || (focus && hotK[k] && !NOHOT.includes(k));
  const sec = (k, h, body, badge) => { if (!shows(k)) { hidden++; return ""; } return `<section class="xs${focus && hotK[k] ? " hot" : ""}" data-xs="e-${k}">${h ? `<h4 class="ph4">${h}${focus && hotK[k] ? `<span class="chgb">${badge || "Cambia"}</span>` : ""}</h4>` : ""}${body}</section>`; };
  const chips = [];
  if (C) {
    if (ndN) chips.push([`+${ndN} dato${ndN > 1 ? "s" : ""} nuevo${ndN > 1 ? "s" : ""}`, "new", "up"]);
    C.sharedNew.forEach(s => chips.push([`Ahora lo tiene: ${s}`, "shared", "up"]));
    C.segNew.slice(0, 1).forEach(s => chips.push([`Nuevo segmento: ${s}`, "segs", "up"]));
    C.scores.slice(0, 2).forEach(s => chips.push([`${arrow(s.b - s.a)} ${s.k} ${s.a} → ${s.b} %`, "scores", s.b > s.a ? "up" : "down"]));
    C.traits.slice(0, 1).forEach(t => chips.push([`${t.k}: ${t.b}`, "traits"]));
  }
  const newTypes = nd.reduce((o, d) => (o[d.t] = (o[d.t] || 0) + 1, o), {});
  const idrow = `<div class="idrow"><span>Expediente ${esc(expId())} · @${esc(S.handle)}</span>${counter(S.signals, C ? C.sigFrom : null)}<small>señales recogidas</small></div>`;
  const last = S.dossier[S.dossier.length - 1];
  const newest = focus && ndN
    ? `<div class="lastd"><span class="kick">Nuevos datos · ${esc(nd[nd.length - 1].c)}</span><ul class="newd${animOn() ? " anim" : ""}">${nd.slice(-5).reverse().map(d => `<li>${dataLine(d, true)}</li>`).join("")}</ul>${ndN > 5 ? `<small class="more">y ${ndN - 5} más</small>` : ""}</div>`
    : last ? `<div class="lastd"><span class="kick">Último dato · ${esc(last.c)}</span>${dataLine(last, true)}</div>` : `<div class="lastd"><span class="kick">Último dato</span><p class="nod">Todavía vacío. Se llenará con cada cosa que hagas.</p></div>`;
  const types = `<div class="tcount">${Object.keys(D.DTYPES).map(k => `<span class="${cnt[k] ? "" : "zero"}${focus && newTypes[k] ? " tnew" : ""}" style="--tc:${D.DTYPES[k].color}"><b>${cnt[k] || 0}${focus && newTypes[k] ? `<em>+${newTypes[k]}</em>` : ""}</b>${esc(D.DTYPES[k].label)}</span>`).join("")}</div>`;
  const shown = focus && ndN ? Math.min(ndN, 5) : 1;
  const older = S.dossier.slice(0, S.dossier.length - shown).slice(-5).reverse();
  const reg = older.length ? `<ul class="dos2">${older.map(d => `<li>${dataLine(d)}</li>`).join("")}</ul>` : "";
  const tch = new Map(C ? C.traits.map(t => [t.k, t.a]) : []);
  const none = t => `<p class="nod">${t}</p>`;
  const tr = !traits().length ? none("Todavía nada: no tiene datos tuyos.") : `<ul class="traits">${traits().slice(0, big ? 12 : VW.detail ? 6 : 4).map(t => `<li class="${focus && tch.has(t.k) ? "rhot" : ""}"><span>${esc(t.k)} · ${t.c} %</span><b>${esc(t.v)}</b>${focus && tch.has(t.k) && tch.get(t.k) ? `<small class="was">Antes: ${esc(tch.get(t.k))}</small>` : ""}<i style="width:${t.c}%"></i></li>`).join("")}</ul>`;
  const sch = new Map(C ? C.scores.map(s => [s.k, s.a]) : []);
  const sc = !scores().length ? none("Todavía ninguna: primero necesita tu cuenta.") : `<ul class="scores">${scores().map(s => `<li class="${focus && sch.has(s.k) ? "rhot" : ""}"><span>${esc(s.k)}</span><b>${focus && sch.has(s.k) ? `<em class="${s.v > sch.get(s.k) ? "up" : "down"}">${sch.get(s.k)} →</em> ` : ""}${s.v} %</b><i>${sBar(s.v, sch.has(s.k) ? sch.get(s.k) : null)}</i><small>${esc(s.u)}</small></li>`).join("")}</ul>`;
  const segN = new Set(C ? C.segNew : []);
  const segs = !segments().length ? none("Todavía en ninguno.") : `<p class="chipsrow">${segments().map(x => `<span class="${focus && segN.has(x) ? "new" : ""}">${esc(x)}</span>`).join("")}</p>${S.f.minor ? `<p class="fine3">Eres menor: por ley no puede usarlos para enseñarte anuncios personalizados. En esta simulación, los calcula igual.</p>` : ""}`;
  const net = S.dossier.filter(d => d.t === "red").slice(-3).reverse();
  const shN = new Set(C ? C.sharedNew : []);
  return `${panelHead("e", "Tu expediente", "Lo que Burbuja sabe de ti… y de tu gente", "var(--pink)", big)}
  ${sumHTML("e", chips.slice(0, big ? 8 : 4), "Nada nuevo en el expediente con esta acción.")}
  ${sec("id", "", idrow)}
  ${sec("new", "", newest)}
  ${sec("types", "", types)}
  ${reg ? sec("reg", "Registro", reg) : ""}
  ${sec("traits", "Lo que cree saber de ti", tr)}
  ${sec("scores", "Notas que te pone (no las ves)", sc)}
  ${sec("segs", "Grupos en los que te mete para anunciantes", segs, segN.size ? "Nuevo" : "")}
  ${net.length ? sec("red", "De tu red", `<ul class="dos2">${net.map(d => `<li>${dataLine(d)}</li>`).join("")}</ul>`, "Nuevo") : ""}
  ${sec("dev", "Tu dispositivo · datos reales", `<dl class="devl">${devRows().map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl><p class="fine3">Esta página lo acaba de leer sin pedirte permiso, como podría hacerlo cualquier web. No se guarda ni se envía.</p>`)}
  ${sec("shared", "Compartido con", sharedList().length ? `<p class="chipsrow">${sharedList().map(x => `<span class="${focus && shN.has(x) ? "new" : ""}">${esc(x)}</span>`).join("")}</p>` : none("Con nadie, de momento."), "Nuevo")}
  ${big ? "" : moreBtn(hidden)}`;
}
/* ---------- vista: tamaños, disposición, tema y foco (solo en memoria: no se guarda nada) ---------- */
const LAYOUTS = {
  equilibrado: { label: "Equilibrado", d: "Todo a la vista", v: { phone: 1, w: { d: 1.5, x: 1, a: 1, e: 1 }, split: 0.5 } },
  movil: { label: "Foco en el móvil", d: "Móvil grande para tocarlo", v: { phone: 1.2, w: { d: 1.35, x: 0.9, a: 1, e: 1 }, split: 0.5 } },
  expediente: { label: "Expediente grande", d: "Para comentar los datos", v: { phone: 0.82, w: { d: 1.05, x: 1.6, a: 0.8, e: 1.5 }, split: 0.36 } },
  paneles: { label: "Foco en los paneles", d: "Algoritmo y expediente grandes", v: { phone: 0.8, w: { d: 0.95, x: 1.7, a: 1.3, e: 1.3 }, split: 0.5 } }
};
const VW0 = { guide: true, detail: false, focus: true, theme: "auto", fs: 1, arr: "auto", show: { a: true, e: true }, preset: "equilibrado", menu: false, zoomp: null };
const copyLayout = k => JSON.parse(JSON.stringify(LAYOUTS[k].v));
let VW = Object.assign(JSON.parse(JSON.stringify(VW0)), copyLayout("equilibrado"));
const arrNow = () => { const w = window.innerWidth; if (w < 1100) return "stack"; if (VW.arr !== "auto") return VW.arr; return w >= 1680 ? "fila" : "columna"; };
/* Móvil: una sola columna (el móvil, las decisiones y los paneles, uno debajo de otro) */
const oneCol = () => window.innerWidth <= 820;
/* Alto de la ventana para el escenario. En el móvil, la barra del navegador aparece y desaparece al deslizar
   y cambia el alto: solo se vuelve a medir cuando cambia el ancho (o al redimensionar la ventana en el ordenador) */
let VH = window.innerHeight, VWID = window.innerWidth;
const stageH = () => { const tb = $("#topbar"); return Math.round(clamp(VH - (tb ? tb.offsetHeight : 64) - 28, 500, 940)); };
/* boost: en modo guiado, el panel que toca se ensancha un rato (sin cambiar VW) */
function gridCols(arr, boost) {
  const W = boost && VW.w[boost] != null ? Object.assign({}, VW.w, { [boost]: VW.w[boost] * (boost === "x" ? 1.35 : 1.6) }) : VW.w;
  const a = VW.show.a, e = VW.show.e, sp = "18px", cols = [Math.round(390 * VW.phone) + "px", sp, `minmax(300px,${W.d.toFixed(3)}fr)`];
  if (arr === "fila") { if (a) cols.push(sp, `minmax(240px,${W.a.toFixed(3)}fr)`); if (e) cols.push(sp, `minmax(240px,${W.e.toFixed(3)}fr)`); }
  else if (a || e) cols.push(sp, `minmax(260px,${W.x.toFixed(3)}fr)`);
  if (!a || !e) cols.push("auto");
  return cols.join(" ");
}
const rowsTpl = (sp = VW.split) => `minmax(0,${sp.toFixed(3)}fr) 18px minmax(0,${(1 - sp).toFixed(3)}fr)`;
function sepVal(k) {
  if (k === "p:d") return Math.round(VW.phone * 100);
  if (k === "split") return Math.round(VW.split * 100);
  const [L, R] = k.split(":"); return Math.round(VW.w[L] / (VW.w[L] + VW.w[R]) * 100);
}
function sepHTML(k, label, h) {
  const [mn, mx] = k === "p:d" ? [70, 130] : [15, 85];
  return `<div class="sep${h ? " h" : ""}" role="separator" tabindex="0" aria-orientation="${h ? "horizontal" : "vertical"}" aria-label="${esc(label)}" aria-valuemin="${mn}" aria-valuemax="${mx}" aria-valuenow="${sepVal(k)}" data-sep="${k}" title="Arrastra para cambiar el tamaño (o usa las flechas)"><i></i></div>`;
}
const paneFocus = k => S && S.chg && VW.focus && S.chg[k === "a" ? "algo" : "exp"].any ? " focusing" : "";
function playHTML() {
  const arr = arrNow(), a = VW.show.a, e = VW.show.e, stack = arr === "stack";
  /* Modo guiado: zona iluminada (tz) y el resto atenuado; durante la explicación, lo atenuado y el móvil no se pueden tocar */
  const G = guided(), tz = G ? tourZone() : null, dec = G && !tz && (S.phase === "beat" || (S.phase.startsWith("onb") && S.phase !== "onb-ok"));
  const lit = z => !tz || z === "d" || z === tz;
  const zc = z => tz ? (lit(z) ? " zlit" : " zdim") : dec && (z === "a" || z === "e") ? " zdim" : "";
  const za = z => tz && (z === "p" || !lit(z)) ? " inert" : "";
  const pa = `<aside class="xp xa${paneFocus("a")}${zc("a")}" data-col="a" aria-label="El algoritmo"${za("a")}><div class="xin">${algoPanel()}</div></aside>`;
  const pe = `<aside class="xp xe${paneFocus("e")}${zc("e")}" data-col="e" aria-label="Tu expediente"${za("e")}><div class="xin">${expPanel()}</div></aside>`;
  const boost = tz === "a" || tz === "e" ? (arr === "fila" ? tz : "x") : null;
  const split = tz === "a" && a && e ? Math.max(VW.split, 0.72) : tz === "e" && a && e ? Math.min(VW.split, 0.28) : VW.split;
  let panels = "";
  if (stack) panels = a || e ? `<div class="xpcol">${a ? pa : ""}${e ? pe : ""}</div>` : "";
  else if (arr === "fila") panels = (a ? sepHTML("d:a", "Ancho de las decisiones y del algoritmo") + pa : "") + (e ? sepHTML(a ? "a:e" : "d:e", a ? "Ancho del algoritmo y del expediente" : "Ancho de las decisiones y del expediente") + pe : "");
  else if (a || e) panels = sepHTML("d:x", "Ancho de las decisiones y de los paneles") + `<div class="xpcol" data-col="x"${a && e ? ` style="grid-template-rows:${rowsTpl(split)}"` : ""}>${a ? pa : ""}${a && e ? sepHTML("split", "Alto del algoritmo y del expediente", true) : ""}${e ? pe : ""}</div>`;
  const tabs = !a || !e ? `<div class="ptabs2">${[["a", "El algoritmo"], ["e", "Tu expediente"]].filter(([k]) => !VW.show[k]).map(([k, t]) => `<button type="button" data-showp="${k}" title="Mostrar ${t.toLowerCase()}">${I.eye}<span>${t}</span></button>`).join("")}</div>` : "";
  const zp = VW.zoomp && VW.show[VW.zoomp] !== undefined ? `<div class="pzoom" role="dialog" aria-modal="true" aria-label="${VW.zoomp === "a" ? "El algoritmo" : "Tu expediente"} ampliado" data-unzoomb><aside class="xp big ${VW.zoomp === "a" ? "xa" : "xe"}${paneFocus(VW.zoomp)}"><div class="xin">${VW.zoomp === "a" ? algoPanel(true) : expPanel(true)}</div></aside></div>` : "";
  const style = `--pz:${VW.phone};--fs:${VW.fs};--sh:${stageH()}px${stack ? "" : `;grid-template-columns:${gridCols(arr, boost)}`}`;
  const cls = (stack && oneCol() ? " movil" : "") + (tz ? ` tour t-${tz}` : dec ? " decide" : "");
  return `<section class="stage play ${stack ? "apil" : arr}${cls}" style="${style}"><div class="pcol${zc("p")}" data-col="p"${za("p")}>${phoneHTML()}</div>${stack ? "" : sepHTML("p:d", "Tamaño del móvil")}<div class="deck${tz ? " zlit" : ""}" data-col="d" data-beat="${esc(deckId())}" data-tstep="${esc(G ? tourKey() : "")}"><div class="din">${deckHTML()}</div></div>${panels}${tabs}</section>${zp}`;
}
function viewMenuHTML() {
  const seg = (k, list) => `<div class="vseg">${list.map(([v, t]) => `<button type="button" data-vw="${k}" data-v="${v}" aria-pressed="${String(VW[k]) === v}">${t}</button>`).join("")}</div>`;
  const step = (k, val, minus, plus) => `<span class="vstep"><button type="button" data-vw="${k}" data-v="-1" aria-label="${minus}">−</button><output>${Math.round(val * 100)} %</output><button type="button" data-vw="${k}" data-v="1" aria-label="${plus}">+</button></span>`;
  /* En pantallas estrechas todo va apilado: los diseños, la disposición y el tamaño del móvil no se aplican */
  const stack = arrNow() === "stack", one = stack && oneCol();
  return `<div class="vrow"><b class="vt">Vista</b><button class="pbtn" type="button" data-vclose aria-label="Cerrar el menú Vista">${I.x}</button></div>
  ${one ? `<p class="vnote">En pantallas estrechas va todo en una columna: el móvil, las decisiones y los paneles.</p>` : `<div><h4>Diseños rápidos</h4><div class="vgrid">${Object.entries(LAYOUTS).map(([k, L]) => `<button type="button" class="vbtn" data-vw="layout" data-v="${k}" aria-pressed="${VW.preset === k}">${esc(L.label)}<small>${esc(L.d)}</small></button>`).join("")}</div>${stack ? "" : `<p class="vnote">También podéis arrastrar las líneas que separan las cajas.</p>`}</div>`}
  <div><h4>Algoritmo y expediente</h4>${stack ? "" : seg("arr", [["auto", "Auto"], ["fila", "En fila"], ["columna", "Uno sobre otro"]])}<div class="vgrid"${stack ? "" : ` style="margin-top:6px"`}>${[["a", "El algoritmo"], ["e", "Tu expediente"]].map(([k, t]) => `<button type="button" class="vbtn chk" data-vw="show" data-v="${k}" aria-pressed="${VW.show[k]}"><span class="vbox">${VW.show[k] ? I.check : ""}</span>${t}</button>`).join("")}</div></div>
  <div class="vrow"><span><b>Modo guiado</b><small>Tras cada decisión, paso a paso: qué pasa, qué aprende el algoritmo y qué apunta el expediente</small></span><button type="button" class="vsw" role="switch" aria-checked="${VW.guide}" data-vw="guide" aria-label="Modo guiado"></button></div>
  <div class="vrow"><span><b>Foco en los cambios</b><small>Resalta lo que cambia con cada decisión y atenúa el resto</small></span><button type="button" class="vsw" role="switch" aria-checked="${VW.focus}" data-vw="focus" aria-label="Foco en los cambios"></button></div>
  <div class="vrow"><span><b>Ver todos los detalles</b><small>Si está apagado, los paneles enseñan lo esencial y lo que cambia</small></span><button type="button" class="vsw" role="switch" aria-checked="${VW.detail}" data-vw="detail" aria-label="Ver todos los detalles"></button></div>
  <div class="vrow"><b>Texto de decisiones y paneles</b>${step("fs", VW.fs, "Texto más pequeño", "Texto más grande")}</div>
  ${one ? "" : `<div class="vrow"><b>Tamaño del móvil</b>${step("phone", VW.phone, "Móvil más pequeño", "Móvil más grande")}</div>`}
  <div><h4>Tema</h4>${seg("theme", [["auto", "Auto"], ["light", "Claro"], ["dark", "Oscuro"]])}<p class="vnote">Para proyectar suele verse mejor el tema claro.</p></div>
  <div class="vrow vfoot"><small>No se guarda: se mantiene mientras esta página esté abierta.</small><button class="btn ghost" type="button" data-vw="reset">Restablecer</button></div>`;
}
function applyTheme() { const r = document.documentElement; if (VW.theme === "auto") delete r.dataset.theme; else r.dataset.theme = VW.theme; }
function setView(k, v) {
  if (k === "layout") { Object.assign(VW, copyLayout(v)); VW.preset = v; VW.show = { a: true, e: true }; }
  else if (k === "arr") VW.arr = v;
  else if (k === "show") VW.show[v] = !VW.show[v];
  else if (k === "focus") VW.focus = !VW.focus;
  else if (k === "guide") {
    VW.guide = v === "1" ? true : v === "0" ? false : !VW.guide;
    if (!VW.guide && S && S.tour) { if (S.tour.kind === "intro") S.introDone = true; S.tour = null; if (S.phase === "onb-ok") S.modal = { kind: "pause", id: "p1", next: "advance" }; }
    if (VW.guide && S && S.screen === "play" && (S.phase === "beat" || (S.phase.startsWith("onb") && S.phase !== "onb-ok"))) introNow();
  }
  else if (k === "detail") VW.detail = !VW.detail;
  else if (k === "fs") VW.fs = clamp(Math.round((VW.fs + +v * 0.1) * 10) / 10, 0.8, 1.6);
  else if (k === "phone") { VW.phone = clamp(Math.round((VW.phone + +v * 0.1) * 10) / 10, 0.7, 1.3); VW.preset = null; }
  else if (k === "theme") VW.theme = v;
  else if (k === "reset") { VW = Object.assign(JSON.parse(JSON.stringify(VW0)), copyLayout("equilibrado"), { menu: true, guide: VW.guide }); }
  applyTheme();
}
/* Separadores: se arrastran con el ratón o el dedo, o con las flechas del teclado */
let DRAG = null;
function sepStart(sep) {
  const st = sep.closest(".stage"), k = sep.dataset.sep, D0 = { k, st, sep, pz: VW.phone, split: VW.split };
  if (k === "split") D0.h = st.querySelector(".xpcol").getBoundingClientRect().height;
  else if (k !== "p:d") {
    const [L, R] = k.split(":"), w = x => st.querySelector(`[data-col="${x}"]`).getBoundingClientRect().width;
    Object.assign(D0, { L, R, wL: w(L), wR: w(R), fL: VW.w[L], fR: VW.w[R] });
  }
  return D0;
}
function sepMove(D0, dx, dy) {
  if (D0.k === "p:d") VW.phone = clamp(Math.round((D0.pz + dx / 390) * 100) / 100, 0.7, 1.3);
  else if (D0.k === "split") VW.split = clamp(D0.split + dy / Math.max(D0.h, 1), 0.15, 0.85);
  else {
    const sum = D0.wL + D0.wR, mn = x => x === "d" ? 300 : 240, nl = clamp(D0.wL + dx, mn(D0.L), sum - mn(D0.R)), f = D0.fL + D0.fR;
    VW.w[D0.L] = f * nl / sum; VW.w[D0.R] = f - VW.w[D0.L];
  }
  VW.preset = null;
  const st = D0.st, arr = arrNow();
  st.style.setProperty("--pz", VW.phone);
  if (arr !== "stack") st.style.gridTemplateColumns = gridCols(arr);
  const col = st.querySelector(".xpcol"); if (col && arr === "columna" && VW.show.a && VW.show.e) col.style.gridTemplateRows = rowsTpl();
  st.querySelectorAll("[data-sep]").forEach(s => s.setAttribute("aria-valuenow", sepVal(s.dataset.sep)));
}
/* Tras pintar: barras y números animados, y cada panel baja hasta su primer cambio */
const reduceMotion = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
function countUp(el, still) {
  const a = +el.dataset.cf, b = +el.dataset.ct, fmt = el.dataset.fmt, f = v => fmt === "nf" ? nf(v) : fmt === "plus" ? "+" + nf(v) : String(Math.round(v));
  if (still) { el.textContent = f(b); return; }
  const t0 = performance.now(), T = 900;
  const tick = t => { const k = Math.min(1, (t - t0) / T); el.textContent = f(a + (b - a) * (1 - Math.pow(1 - k, 3))); if (k < 1 && el.isConnected) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
/* Desplaza la página (no un panel) hasta un elemento */
function pageTo(el, still, off = 10) {
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - off;
  window.scrollTo({ top: Math.max(0, Math.round(top)), behavior: still || reduceMotion() ? "auto" : "smooth" });
}
const scrollsY = el => el.scrollHeight > el.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(el).overflowY);
/* Baja un panel hasta una sección. En el móvil los paneles no tienen desplazamiento propio:
   entonces, si se pide (page), se desplaza la página */
function scrollPanelTo(xp, el, smooth, page) {
  if (!xp || !el) return;
  if (!scrollsY(xp)) { if (page) pageTo(el, !smooth, 16); return; }
  const sum = xp.querySelector(".sum:not(.quiet)"), off = (sum && el !== sum ? sum.getBoundingClientRect().height : 0) + 8;
  const top = xp.scrollTop + el.getBoundingClientRect().top - xp.getBoundingClientRect().top - off;
  xp.scrollTo({ top: Math.max(0, top), behavior: smooth && !reduceMotion() ? "smooth" : "auto" });
}
/* Móvil (una columna): la página solo se mueve cuando cambia lo que hay que mirar, nunca al tocar algo
   dentro del mismo paso. En el modo guiado, cada paso lleva a su explicación (que va justo antes de lo que explica);
   al empezar un momento nuevo, al móvil; y al acabar la explicación, a las opciones */
let MKEY = "";
function mobileScroll(still) {
  const T = S.tour, G = guided(), key = deckId() + "|" + (G && T ? T.kind + T.i : S.phase), prev = MKEY;
  if (key === prev) return false;
  MKEY = key;
  /* Los intereses se marcan en el propio móvil: entonces se vuelve al móvil */
  const newBeat = prev.split("|")[0] !== deckId() || (S.phase === "onb-int" && !T);
  const el = G && T ? $(".stage .deck") : newBeat ? $(".stage .pcol") : G ? $(".stage .deck") : null;
  if (!el) return false;
  pageTo(el, still);
  return true;
}
function afterRender() {
  if (!S || S.screen !== "play") { MKEY = ""; return; }
  const still = reduceMotion(), one = !!$(".stage.play.movil");
  const moved = one ? mobileScroll(still) : (MKEY = "", false);
  const T = S.tour, tf = !!(T && T.fresh);
  if (!S.chgFresh && !tf) return;
  S.chgFresh = false; if (T) T.fresh = false;
  const bars = [...document.querySelectorAll("#app [data-to]")];
  if (bars.length) { if (still) bars.forEach(b => b.style.width = b.dataset.to + "%"); else requestAnimationFrame(() => requestAnimationFrame(() => bars.forEach(b => { b.style.width = b.dataset.to + "%"; }))); }
  document.querySelectorAll("#app [data-ct]").forEach(el => countUp(el, still));
  const deck = $(".stage .deck");
  if (guided() && T) {
    if (one) return;
    /* Modo guiado: el panel del paso baja hasta su primer cambio */
    const z = tourZone(), xp = z === "a" || z === "e" ? $(`.stage .x${z}`) : null;
    if (xp && VW.focus) { const hot = xp.querySelector(".xs.hot"); if (hot) scrollPanelTo(xp, hot, true); }
    if (deck) deck.scrollTop = 0;
    /* Tableta (móvil y decisiones arriba, paneles debajo): la explicación queda a la vista; su botón «👉 Miradlo…» baja hasta el panel.
       Solo se mueve la página si la explicación no se ve, para que no dé saltos en cada paso */
    if ($(".stage.play.apil") && deck) { const r = deck.getBoundingClientRect(); if (r.top < 0 || r.top > window.innerHeight * 0.5) pageTo(deck, still); }
    return;
  }
  if (VW.focus) document.querySelectorAll(".stage .xp").forEach(xp => { const hot = xp.querySelector(".xs.hot"); if (hot) scrollPanelTo(xp, hot, true); });
  if (guided()) return;
  const fb = deck && deck.querySelector(".fb");
  if (!fb || moved) return;
  /* Modo libre: la respuesta queda a la vista. Con los paneles apilados se desplaza la página, y solo si no se ve */
  if ($(".stage.play.apil")) { const r = fb.getBoundingClientRect(); if (r.top < 0 || r.bottom > window.innerHeight - 16) window.scrollBy({ top: Math.round(r.top - window.innerHeight * 0.3), behavior: still ? "auto" : "smooth" }); }
  else { const r = fb.getBoundingClientRect(), rd = deck.getBoundingClientRect(); if (r.bottom > rd.bottom - 8) deck.scrollTo({ top: deck.scrollTop + r.bottom - rd.bottom + 90, behavior: still ? "auto" : "smooth" }); }
}
function deckId() { return S.phase.startsWith("onb") ? "registro" : S.phase === "morning" ? "morning" : (beat()?.id || ""); }

/* ---------- modal ---------- */
function pauseHTML(id) {
  const P = D.PAUSES[id];
  let lead = P.lead, extra = "";
  if (id === "p1") {
    if (S.datos === "min") lead = `Has tenido que pasar por otra pantalla y desactivar ${PERMS.length - S.toggles.filter(Boolean).length} permisos uno a uno. Con un solo toque en «Aceptar todo», Burbuja habría recibido permiso para:`;
    extra = `<ul class="perm">${P.list.map(x => `<li>${esc(x)}</li>`).join("")}</ul><p class="ml" style="margin-top:4px">${S.f.liedAge ? "Además, como dijiste que tenías 18, Burbuja te trata como adulto: anuncios personalizados (también de apuestas) y mensajes de cualquiera." : "Como dijiste tu edad real, la ley obliga a Burbuja a protegerte un poco más: no puede mostrarte anuncios basados en tu perfil. Pero sigue recogiendo datos."}</p>`;
  }
  if (P.law) extra += `<div class="lawmini"><b>Lupa legal</b><ul>${P.law.map(l => `<li>${esc(l)}</li>`).join("")}</ul></div>`;
  if (P.routes) extra += `<div class="routes">${P.routes.map(([n, d]) => `<div><b>${esc(n)}</b><span>${esc(d)}</span></div>`).join("")}</div>`;
  const quiz = P.quiz ? `<h3 class="qh">${esc(P.quiz.q)}</h3><div class="quiz">${P.quiz.opts.map((o, i) => `<button type="button" data-quiz="${i}" class="${S.quiz === i ? "sel" : ""}">${esc(o.t)}</button>`).join("")}</div>${S.quiz != null ? `<p class="qfb">${esc(P.quiz.opts[S.quiz].fb)}</p>` : ""}` : "";
  const notes = P.notes ? `<details class="tn"><summary>Notas para el docente</summary><ul>${P.notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul></details>` : "";
  const body = `<span class="tag">Pausa para pensar</span><h2>${esc(P.title)}</h2><p class="ml">${esc(lead)}</p>${extra}<ol class="qs">${P.qs.map(q => `<li>${esc(q)}</li>`).join("")}</ol>${quiz}${notes}`;
  return `<div class="mcard" role="dialog" aria-modal="true" aria-label="${esc(P.title)}">${P.show === "marta" ? `<div class="mgrid"><div>${body}</div>${martaLock()}</div>` : body}<div class="mfoot"><span class="hint">Debatid antes de seguir.<span class="kbd"> Intro para continuar.</span></span><button class="btn pink" type="button" data-pclose>Seguir en Burbuja</button></div></div>`;
}
function aboutHTML() {
  return `<div class="mcard about" role="dialog" aria-modal="true" aria-label="Acerca de Una noche en Burbuja"><span class="tag">Acerca de · versión ${VERSION}</span><h2>Una noche en Burbuja</h2>
  <p class="ml">Simulación educativa de redes sociales para Digitalización y TIC en la ESO. Una misma empresa inventada, Burbuja, con tres apps: Burbuja (texto), Burbuja Fotos y Burbuja Clips (vídeos cortos).</p>
  <div class="abgrid"><div><h3>Autoría y licencia</h3><p>Creado por <b>Juan Antonio Ortiz Martín</b>. Se comparte con licencia <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es" target="_blank" rel="noopener">Creative Commons Reconocimiento-CompartirIgual 4.0</a> (CC BY-SA 4.0): podéis usarlo, copiarlo, adaptarlo y compartirlo, también fuera del aula, citando la autoría y manteniendo la misma licencia en las versiones adaptadas.</p><p>Fuentes Inter y Manrope, con licencia SIL Open Font License 1.1 (incluidas en la página).</p></div>
  <div><h3>Privacidad</h3><p>La página no pide nombres, no usa cuentas, no tiene cookies ni almacenamiento, y no envía nada a ningún sitio: funciona sin conexión. Al cerrarla, se borra todo.</p><p>La versión online está alojada en GitHub Pages. Como cualquier alojamiento web, GitHub <a href="https://docs.github.com/es/pages/getting-started-with-github-pages/about-github-pages" target="_blank" rel="noopener">registra la dirección IP</a> de quien la visita, por seguridad. El archivo único, abierto en el ordenador, no se conecta a internet.</p><p>El expediente muestra algunos datos técnicos reales del dispositivo (sistema, navegador, pantalla, idioma…) para enseñar que cualquier web puede leerlos. Solo se muestran: no se guardan ni se envían.</p></div>
  <div><h3>Cómo compartirlo</h3><p>Online, sin instalar nada: <a href="https://jaortizmartin.github.io/una-noche-en-burbuja/" target="_blank" rel="noopener">jaortizmartin.github.io/una-noche-en-burbuja</a>. El código y las descargas están en <a href="https://github.com/Jaortizmartin/una-noche-en-burbuja" target="_blank" rel="noopener">GitHub</a>.</p><p>Para clase, lo más seguro es el archivo único <b>una-noche-en-burbuja.html</b> (carpeta <code>dist</code>): lleva todo dentro. Se puede mandar por correo, subir a Classroom, Moodle o Drive, o llevar en un USB, y se abre con doble clic, sin internet.</p><p>Para adaptar textos, momentos o casos, usad la carpeta completa: casi todo está en <code>data.js</code>. Las pruebas se abren con <code>index.html#pruebas</code>.</p></div>
  <div><h3>Lo que es inventado</h3><p>Personas, cuentas, ciudad (Vallehondo), apps, cifras y pesos del algoritmo. Las apps siguen patrones comunes del género, pero no reproducen ninguna red real. Las normas citadas y los casos reales sí son reales, con sus fuentes enlazadas.</p></div></div>
  <div class="mfoot"><span class="hint">La lupa legal es información general con fines educativos, no asesoramiento jurídico.</span><button class="btn primary" type="button" data-gclose>Cerrar</button></div></div>`;
}
function confirmHTML() {
  return `<div class="mcard confirm" role="alertdialog" aria-modal="true" aria-labelledby="cfh"><span class="tag">Reiniciar</span><h2 id="cfh">¿Empezar de nuevo?</h2><p class="ml">Se perderá la partida actual: decisiones, algoritmo y expediente. No se guarda en ningún sitio.</p><div class="mfoot"><button class="btn" type="button" data-gclose>Seguir con la partida</button><button class="btn pink" type="button" data-confirm>Sí, volver al inicio</button></div></div>`;
}
function guideHTML() {
  return `<div class="mcard guide" role="dialog" aria-modal="true" aria-label="Guía docente"><span class="tag">Guía docente</span><h2>Cómo usar Burbuja en clase</h2>
  <p>Una noche en una red social inventada, de las 18:30 a la mañana siguiente, proyectada en la pizarra. Toda la clase maneja la misma cuenta: vota cada acción (A, B, C…) o sale alguien a tocar el móvil. Al lado se ven siempre el algoritmo, que aprende de cada gesto, y el expediente, que crece con lo que hacéis, lo que la empresa deduce y lo que otras personas dan de vosotros. Hay ocho finales.</p>
  <h3>Elegir la app</h3><table class="gtable"><tr><td>Burbuja</td><td>Texto, tipo red de microblogging. Comentar y responder pesan mucho; un «me gusta», poco.</td></tr><tr><td>Burbuja Fotos</td><td>Fotos e historias. Guardar y enviar por privado pesan más, empuja la apariencia y las compras, y aprende algo de lo que miráis aunque no toquéis nada.</td></tr><tr><td>Burbuja Clips</td><td>Vídeos cortos a pantalla completa. Lo que más pesa es verlo entero o volver a verlo: aprende aunque no hagáis nada y la burbuja se cierra antes.</td></tr></table><p>Los momentos, los finales y el informe son los mismos en las tres. Al final, «La misma noche en las otras apps» repite vuestras decisiones en las otras dos para comparar. Los pesos de cada algoritmo son inventados, pero imitan cómo funcionan estas redes.</p>
  <h3>Elegir la partida</h3><table class="gtable"><tr><td>Esencial · 8</td><td>Pelea, bulo, estafa, foto con IA, montaje de Marta, privacidad y racha. Unos 30 minutos.</td></tr><tr><td>Recomendada · 12</td><td>Añade «Tu huella y la de tu red»: historia con ubicación y filtro facial, test viral con «Iniciar sesión con…», la etiqueta de Nico y la app de mensajes anónimos. Unos 40 minutos.</td></tr><tr><td>Completa · 16</td><td>Añade el primer vídeo, la notificación gancho, la publicidad disfrazada y el skatepark. Unos 50 minutos o dos sesiones.</td></tr></table>
  <h3>Una sesión de 55 minutos</h3><table class="gtable"><tr><td>5 min</td><td>Presentación y normas: es una simulación, todo es inventado y no se guarda nada.</td></tr><tr><td>30–40 min</td><td>La noche en Burbuja. Las pausas aparecen solas. Tras cada decisión, un aviso «📰 Esto pasó de verdad» anuncia que hay un caso real parecido, sin destriparlo.</td></tr><tr><td>10–15 min</td><td>El informe: final, decisiones, la otra cara, lupa legal, expediente y <b>Otras burbujas</b>, donde cinco personas inventadas juegan los mismos momentos con otras decisiones.</td></tr><tr><td>5–10 min</td><td><b>Esto pasó de verdad</b>, todos juntos al final. Empezad por las cifras: que la clase adivine a qué caso corresponde cada una.</td></tr></table>
  <h3>Modo guiado o libre</h3><ul><li><b>Guiado</b> (recomendado, sobre todo la primera vez): al empezar, antes de crear la cuenta, una presentación de 4 pasos enseña las zonas de la pantalla (el algoritmo y el expediente todavía están vacíos). Después de cada decisión, también en el registro, la pantalla va en orden: <b>① Decidís → ② Qué pasa → ③ El algoritmo → ④ El expediente</b>. En cada paso se ilumina solo esa zona y el panel de decisiones explica, con frases cortas, qué ha cambiado y por qué importa. Los pasos sin cambios se saltan solos.</li><li>Intro, la flecha derecha o un mando de presentaciones avanzan; la flecha izquierda vuelve atrás; Esc salta la explicación. Durante la explicación, el móvil y las letras no responden, para que la clase mire donde toca. «Ver otra vez la explicación» la repite.</li><li><b>Libre</b>: todo a la vista a la vez, como en las versiones anteriores. Se cambia en la pantalla de inicio o en el menú Vista.</li></ul>
  <h3>Cómo leer los paneles</h3><ul><li><b>Lo esencial</b>: los paneles enseñan lo importante y lo que acaba de cambiar. «Ver todos los detalles» (al pie de cada panel o en el menú Vista) muestra el resto: lo que más pesa en cada app, el historial, el registro completo y los datos del dispositivo (y, en modo guiado, la última lección, que ya cuenta la explicación). «Ampliar» lo enseña todo a pantalla grande.</li><li><b>Foco en los cambios</b>: tras cada acción, las secciones que cambian se resaltan y el resto se atenúa. En modo libre, arriba de cada panel sale además «Qué ha cambiado», con chips que llevan a cada sección.</li><li><b>Última lección</b>: qué hicisteis, cuánto pesó esa señal y cómo cambió el feed (por ejemplo, «Polémica 14 % → 27 %»).</li><li><b>Tus próximas 10 publicaciones</b>: lo que Burbuja planea enseñaros ahora. Comparad cómo cambia después de un comentario agresivo o de pasar de largo.</li><li><b>Expediente</b>: cada dato lleva su origen. Declarado (lo que decís), observado (lo que hacéis), deducido (lo que supone), de tu red (lo que otros dan de vosotros y lo que vosotros dais de otros), biométrico (la cara) y dispositivo.</li><li><b>Tu dispositivo</b> (en «Ver todos los detalles») muestra datos reales del ordenador que proyecta (sistema, navegador, pantalla, idioma, zona horaria). Sirve para enseñar que cualquier web los lee sin pedir permiso. No se guardan ni se envían.</li></ul>
  <h3>Si alguien vota todo lo provocador «por la gracia»</h3><ul><li>Déjalo: el diseño lo prevé. Burbuja premia con seguidores, igual que las redes reales premian lo que genera reacciones.</li><li>Si la clase crea o reenvía el montaje, llega al final «Cruzaste la línea». Si manda el anónimo cruel a Marta, el informe recuerda que el anonimato no protege ante una denuncia.</li><li>En «Otras burbujas», comparad: Álex tiene más seguidores que Iris. ¿Quién está mejor?</li></ul>
  <h3>Momentos delicados</h3><ul><li>El montaje de Marta es humillante pero no sexual, y está difuminado. El caso real de Almendralejo se cuenta sin mostrar nada.</li><li>La app de mensajes anónimos toca la ansiedad social y el acoso. Si alguien cuenta un caso real, no lo expongas: habla después en privado y sigue el protocolo del centro.</li><li>Los casos reales están comprobados con fuentes públicas, enlazadas en cada tarjeta. Incluyen la versión de las empresas cuando la dieron.</li></ul>
  <h3>Protección de datos</h3><ul><li>La página no pide nombres, no usa cuentas y no guarda ni envía nada: al cerrarla, se borra todo.</li><li>El expediente se construye con lo que pasa en la simulación, más el tiempo real que se tarda en reaccionar y los datos técnicos del ordenador. Todo se queda en la página.</li></ul>
  <h3>Atajos y proyección</h3><p><kbd>A</kbd>–<kbd>L</kbd> elegir acción · <kbd>Intro</kbd> continuar · <kbd>→</kbd> <kbd>←</kbd> pasos del modo guiado · <kbd>Esc</kbd> cerrar o saltar la explicación. Botón «Pantalla completa» para proyectar.</p><p>Menú <b>Vista</b> (arriba): diseños rápidos («Expediente grande», «Foco en el móvil»…), paneles en columna o en fila, ocultar el algoritmo o el expediente, tamaño del texto, tema claro u oscuro, y activar o quitar el modo guiado, el foco en los cambios y todos los detalles. También podéis arrastrar los separadores entre las cajas (o moverlos con las flechas del teclado). Para proyectar suele verse mejor el tema claro. Nada de esto se guarda al cerrar.</p>
  <div class="mfoot"><span class="hint">Personas, cuentas, ciudad y cifras de la simulación son inventadas. Las normas y los casos citados son reales.</span><button class="btn primary" type="button" data-gclose>Cerrar</button></div></div>`;
}

/* ---------- screens ---------- */
function startHTML() {
  const sel = S0.sel, n = stepsOf(sel).length, mins = Math.round((n * 3 + 4) / 5) * 5, app = S0.app || "texto", A = D.APPS[app], B = beatsFor(app);
  const optIds = B.filter(b => b.opt).map(b => b.id);
  const preset = Object.keys(D.PRESETS).find(k => optIds.every(id => !!sel[id] === D.PRESETS[k].on.includes(id)));
  const presetBtns = Object.entries(D.PRESETS).map(([k, v]) => `<button type="button" class="seg ${preset === k ? "on" : ""}" data-preset="${k}" aria-pressed="${preset === k}">${esc(v.label)} · ${stepsOf(Object.fromEntries(v.on.map(id => [id, true]))).length}</button>`).join("");
  const mods = Object.values(D.MODS).map(md => `<div class="modrow"><span>${esc(md.label)}</span>${md.ids.map(id => { const b = B.find(x => x.id === id); return `<button type="button" class="mchip ${sel[id] ? "on" : ""}" data-mod="${id}" aria-pressed="${!!sel[id]}">${sel[id] ? "✓" : "+"} ${esc(b.title)}</button>`; }).join("")}</div>`).join("");
  const apps = `<div class="appsel">${APP_IDS.map(id => { const X = D.APPS[id]; return `<button type="button" class="appc ${app === id ? "on" : ""}" data-app="${id}" aria-pressed="${app === id}" style="--ac:${X.color}">${appLogo(id)}<span><b>${esc(X.name)}</b><small>${esc(X.tag)}</small></span></button>`; }).join("")}</div><p class="mins">${esc(A.desc)} <span class="like">${esc(A.like[0].toUpperCase() + A.like.slice(1))}, con su propio algoritmo.</span></p>`;
  return `<section class="start"><div><h1>Una noche en Burbuja</h1><p class="lead">Una red social simulada para proyectar en clase. Toda la clase maneja la misma cuenta: vota cada decisión o sale alguien a tocar el móvil. Mientras, el algoritmo aprende y la empresa construye un expediente, también con lo que hacen vuestros amigos. A la mañana siguiente veréis las consecuencias, otras burbujas y los casos reales.</p>
  <div class="go top"><button class="btn pink big" type="button" data-start>Empezar la noche en ${esc(A.name)}</button><button class="btn" type="button" data-guide>Guía docente</button><button class="btn ghost" type="button" data-about>Acerca de</button></div>
  <div class="setup"><h2 class="sh"><span>1</span>¿Qué app usáis más?</h2>${apps}
  <h2 class="sh"><span>2</span>Elige la partida</h2><div class="handle">${presetBtns}</div><p class="mins">${n} momentos · unos ${mins} minutos con las pausas para debatir</p><div class="mods">${mods}</div>
  <h2 class="sh"><span>3</span>Nombre de la cuenta</h2><div class="handle"><b>@${esc(S0.handle)}</b><button class="btn ghost" type="button" data-reroll>Otro nombre</button></div>
  <h2 class="sh"><span>4</span>¿Cómo lo jugáis?</h2><div class="modesel">${[["1", "Guiado", "Recomendado. Después de cada decisión, la pantalla os lleva paso a paso: qué pasa, qué aprende el algoritmo y qué apunta el expediente."], ["0", "Libre", "Todo a la vista a la vez. Para quien ya conoce la simulación."]].map(([v, t, d]) => { const on = String(+VW.guide) === v; return `<button type="button" class="modec ${on ? "on" : ""}" data-vw="guide" data-v="${v}" aria-pressed="${on}"><b>${t}</b><small>${d}</small></button>`; }).join("")}</div>
</div>
  <p class="note">Todo es inventado: personas, cuentas, ciudad, apps y cifras. Las leyes y los casos reales son reales. La página no guarda ni envía nada: al cerrarla, se borra.</p></div>
  <div class="start-pic">${demoPhone(app)}</div></section>`;
}
/* Móvil de muestra de la pantalla de inicio: estático, sin estado de partida */
function demoPhone(app = "texto") {
  const sbar = (dk) => `<div class="sbar"><span>19:10</span><i class="isl"></i><span class="batt">74 %<i><b style="width:74%"></b></i></span></div>`;
  const dax = { who: "dax_oficial", t: "Lo que ha hecho @lauravibes es lo más bajo que he visto en años 🤬 Os lo cuento TODO en el hilo 🧵👇", s: ["12,4 mil", "8.120", "96 mil"], ago: "hace 12 min" };
  const pet = Object.assign({ ago: "hace 30 min" }, D.FILL.interes.animales[0]);
  let body, cls = "";
  if (app === "fotos") {
    const w = person(pet.who);
    body = `<div class="ahead fh">${logoHTML("fotos")}<span class="ic"><span class="icb">${I.heart}<b class="dotb"></b></span><span class="icb">${I.send}</span></span></div><div class="feed"><div class="stories">${["nico.vh", "lucia_m", "marta.rz", "iker.vh", "dax_oficial"].map(h => { const p = person(h); return `<span class="sto"><span class="sring"><b style="background:${p.c}">${esc(initials(p.n))}</b></span><small>${esc(h)}</small></span>`; }).join("")}</div>
      <article class="post fpost"><div class="fph"><span class="fav ring"><span style="background:${w.c}">${esc(initials(w.n))}</span></span><div class="fpn"><span class="fpl"><span class="nm">${esc(pet.who)}</span></span><small>${esc(w.n)} · ${esc(pet.ago)}</small></div><span class="ib2">${I.more}</span></div>${media(pet.m)}<div class="fbar"><span class="ab">${I.heart}</span><span class="ab">${I.com}</span><span class="ab">${I.send}</span><span class="sp"></span><span class="ab">${I.book}</span></div><p class="flikes">Le gusta a <b>nico.vh</b> y a otras personas</p><p class="fcap"><b>${esc(pet.who)}</b> ${txt(pet.t)}</p></article></div>
      <nav class="nav n5"><span class="on">${I.home}</span><span>${I.search}</span><span>${I.plus}</span><span>${I.clap}</span><span><b class="me">TÚ</b></span></nav>`;
  } else if (app === "clips") {
    const w = person(dax.who); cls = " cdark";
    body = `<div class="cwrap"><div class="ctop"><span class="cdt">Siguiendo</span><span class="cdt on">Para ti</span></div><div class="feed cfeed"><article class="post clip"><div class="cbg" style="background:linear-gradient(165deg,#101828,#C11574)"><i class="blob" style="width:70%;height:45%;left:-15%;top:8%;background:#C11574"></i><i class="blob" style="width:50%;height:30%;right:-10%;top:40%;background:#fff"></i></div><p class="csub big">STORYTIME 🤬 parte 1/4</p>
      <div class="cside"><span class="cav" style="background:${w.c}">${esc(initials(w.n))}<i>+</i></span><span class="cb">${I.heart}<span>96 mil</span></span><span class="cb">${I.com}<span>12,4 mil</span></span><span class="cb">${I.book}<span>Guardar</span></span><span class="cb">${I.fwd}<span>8.120</span></span></div>
      <div class="cfoot"><span class="nm">@dax_oficial</span><p class="ctxt">Storytime: lo que me hizo <span class="mention">@lauravibes</span> 🤬 (parte 1 de 4)</p><p class="cmus">♫ sonido original · DAX</p></div><div class="cprog"><i style="width:38%"></i></div></article></div></div>
      <nav class="nav n5 dk"><span class="on">${I.home}</span><span>${I.user}</span><span class="cplus">${I.plus}</span><span>${I.chat}</span><span><b class="me">TÚ</b></span></nav>`;
  } else {
    const ph = it => { const who = person(it.who); return `<article class="post"><span class="av" style="background:${who.c}">${esc(initials(who.n))}</span><div><div class="phd"><span class="nm">${esc(who.n)}</span>${who.badge ? `<span class="bdg ${who.badge}">◆</span>` : ""}<span class="hd">@${esc(it.who)} · ${esc(it.ago)}</span></div><p class="pt">${txt(it.t)}</p>${media(it.m)}<div class="abar">${[I.com + `<span>${esc(it.s[0])}</span>`, I.rep + `<span>${esc(it.s[1])}</span>`, I.heart + `<span>${esc(it.s[2])}</span>`, I.book, I.more].map(x => `<span class="ab">${x}</span>`).join("")}</div></div></article>`; };
    body = `<div class="ahead">${logoHTML("texto")}<span class="ic">${I.send}</span></div><div class="tabs"><span class="tb on">Para ti</span><span class="tb">Siguiendo</span></div><div class="feed">${[dax, pet].map(ph).join("")}</div><nav class="nav"><span>${I.home}</span><span>${I.search}</span><span>${I.bell}<b class="badge">9</b></span><span>${I.chat}</span><span><b class="me">TÚ</b></span></nav>`;
  }
  return `<div class="phone app-${app}" style="--ph:clamp(520px,70vh,700px)"><div class="screen${cls}">${sbar()}${body}</div></div>`;
}
function meter(label, val, max, color, note, tv) { return `<div class="meter"><div class="mt"><span>${esc(label)}</span><span>${esc(tv)}</span></div><div class="tr"><i style="width:${clamp(val / max * 100, 2, 100)}%;background:${color}"></i></div>${note ? `<small>${esc(note)}</small>` : ""}</div>`; }
function stackBar(w) { const p = probs(w); return `<div class="stack">${ORDER.map(c => `<i style="width:${p[c] * 100}%;background:${D.CATS[c].color}" title="${esc(D.CATS[c].label)}"></i>`).join("")}</div>`; }
function endHTML() {
  const id = endingId(), e = D.ENDINGS.find(x => x.id === id), f = S.f, m = S.m;
  let sub = e.sub, story = e.story;
  if (id === "ruido" && f.anonCruel) { sub = "Tu mensaje «anónimo» a Marta no era anónimo para la app."; story = "Anoche provocaste y Burbuja te premió con atención. El mensaje a Marta lo enviaste «sin nombre», pero secreto.app guarda tu cuenta, tu IP y tu móvil. Esta mañana, Marta se lo ha enseñado a la tutora."; }
  if (id === "espectador" && (f.mReact || f.mLaugh)) { sub = "Un 😂 parece poco. Para Marta, también cuenta."; story = "Reaccionaste o te reíste en el grupo, y seguiste a lo tuyo. Tu nombre quedó en las notificaciones de Marta. Esta mañana, alguien pregunta por qué no ha venido."; }
  const safe = S.seen.filter(c => D.SAFE.includes(c)).length / Math.max(1, S.seen.length);
  const p1 = probs(S.w0 || S.w), p2 = probs(), top = topCat();
  const val = adValue();
  const badges = [];
  if (S.sleep < 420) badges.push("Noche corta");
  if (f.liedAge) badges.push("Edad falsa");
  if (S.datos === "todo") badges.push("Datos regalados");
  if (f.phished) badges.push("Cuenta robada");
  if (f.inspected || f.blockedScam) badges.push("Detectasteis la estafa");
  if (f.reportedBulo || f.debunked || f.aiDebunk) badges.push("Frenasteis un bulo");
  if (helpedMarta()) badges.push("Ayudasteis a Marta");
  if (f.policy === "object") badges.push("Os opusisteis a su IA");
  if (f.adBought) badges.push("Compra por impulso");
  if (f.skate) badges.push("Participasteis en el barrio");
  if (S.hostile) badges.push(`${S.hostile} mensaje${S.hostile > 1 ? "s" : ""} hostil${S.hostile > 1 ? "es" : ""}`);
  if (f.limit) badges.push("Límite de tiempo");
  if (f.liveMap) badges.push("Ubicación en directo");
  if (f.faceScan) badges.push("Cara escaneada");
  if (f.quizIn) badges.push("Datos de los amigos regalados");
  if (f.taggedOthers) badges.push("Etiquetas sin permiso");
  if (f.anonPaid) badges.push("Pago por mensajes falsos");
  if (f.anonCruel) badges.push("Anónimo cruel");
  if (f.quizRead || f.anonFine) badges.push("Letra pequeña leída");
  const ti = [m.seg > 0 ? `+${nf(m.seg)} seguidores nuevos${m.seg > 80 && S.hostile ? ", casi todos llegados por la polémica" : ""}` : "Ningún seguidor nuevo", `Durmió ${dur(S.sleep)}; a esta edad se recomiendan entre 8 y 10 horas`];
  if (f.created || f.forwarded) ti.push("Un expediente en la Fiscalía de Menores y una citación con su familia");
  if (f.phished) ti.push("Le robaron la cuenta y la usaron para estafar a sus contactos");
  if (f.adBought) ti.push("Gastó 24,99 € en algo anunciado sin decir que era publicidad");
  if (S.datos === "todo") ti.push("Burbuja y 312 socios tienen su ubicación y sus contactos");
  if (m.enfado >= 45) ti.push("Terminó la noche con más enfado del que empezó");
  if (S.crit >= 5) ti.push("Investigar antes de reaccionar ya es una herramienta suya");
  if (f.anonPaid) ti.push("Paga 6,99 € a la semana por unas «pistas» sobre mensajes que en parte escribió la propia app");
  if (f.liveMap) ti.push("Cualquiera de sus seguidores sabe dónde está ahora mismo, también en casa");
  if (f.faceScan) ti.push("Su cara es ya una plantilla biométrica en los servidores de Burbuja");
  if (S.played.etiqueta) ti.push("Nico publicó dónde estaba y con quién sin preguntar: la privacidad también depende de los amigos");
  const otros = [];
  if (f.created) otros.push("Marta tiene ahora dos montajes circulando. No ha ido al instituto.");
  else if (f.forwarded) otros.push("El montaje llegó a tres institutos por el reenvío. Marta no ha ido a clase.");
  else if (helpedMarta()) otros.push(f.adult ? "El centro actuó a tiempo. Marta ha ido a clase y no se ha sentido sola." : "Marta supo que alguien estaba de su lado.");
  else otros.push("Marta no ha ido al instituto. Nadie del grupo hizo nada por ella.");
  if (f.sharedBulo) otros.push("Unas 2.100 personas vieron el bulo desde la cuenta; algunas familias dudaron si llevar a sus hijos a clase.");
  if (f.groupBulo) otros.push("En el grupo de clase, dos personas llegaron tarde por el bulo.");
  if (f.reportedBulo || f.debunked) otros.push("Gracias a vosotros, varias personas no se creyeron el bulo.");
  if (f.phished) otros.push("212 contactos recibieron desde la cuenta un enlace de «premios» falso.");
  if (f.aiShared) otros.push("La foto falsa del tiburón llegó a la familia y a otros grupos.");
  if (f.aiDebunk) otros.push("La cuenta borró la foto falsa después del comentario.");
  if (S.hostile) otros.push("Debajo de los comentarios hostiles, decenas de personas se insultaron entre sí.");
  if (f.skate === "argumento") otros.push("El Ayuntamiento llevará la propuesta sobre el skatepark al pleno.");
  if (f.skate === "firma") otros.push("La recogida de firmas para el skatepark llegó a 1.900.");
  if (f.quizIn) otros.push("Con el test, QuizZone se llevó datos de 212 contactos" + (f.quizShared ? " y 14 amigos lo hicieron después" : "") + ". Ellos no aceptaron nada.");
  if (f.taggedOthers) otros.push("Marta y Lucía fueron etiquetadas sin preguntarles: ahora Burbuja reconoce mejor sus caras.");
  if (f.anonCruel) otros.push("Marta recibió el mensaje anónimo a las 23:12, al final de una tarde horrible.");
  const bur = [`Tuvo a la cuenta ${dur(m.tiempo)} dentro: unos ${val.ads} anuncios vistos`, `Esa atención le ha valido unos ${eur(val.v)} esta noche (cifra inventada)`, `A partir de ahora enseñará sobre todo ${D.CATS[top].label.toLowerCase()} (${Math.round(p2[top] * 100)} %)`];
  if (m.likes > 300) bur.push(`Las publicaciones generaron ${nf(m.likes)} me gusta: contenido gratis para la plataforma`);
  if (f.policy && f.policy !== "object") bur.push("Ya puede usar lo que publicáis para entrenar su IA");
  if (f.quizIn) bur.push("Dio a QuizZone vuestros datos y los de vuestros amigos");
  if (f.faceScan || f.tagOk || f.taggedOthers) bur.push("Mejoró su reconocimiento facial con vuestra cara" + (f.taggedOthers ? " y con la de dos compañeras" : ""));
  const rt = routes(), law = lawCards();
  const nav = [["fin", "Final"], ["decisiones", "Decisiones"], ["marta", "La otra cara"], ["ley", "Lupa legal"], ["datos", "Expediente"], ["huella", "Huella"], ["feed", "Vuestro feed"], ["burbujas", "Otras burbujas"], ["otrasapps", "Otras apps"], ["finales", "Finales"], ["debate", "Debate"], ["casos", "Esto pasó de verdad"]];
  const auction = f.minor
    ? `<p class="sl">Burbuja sabe que la cuenta es de una persona menor, así que la ley no le deja subastar su perfil: solo anuncios por el contexto de lo que mira.</p><table class="auc"><tr><th>Anunciante</th><th>Cómo os elige</th><th>Puja</th></tr><tr class="win"><td>Volta Sneakers</td><td>Contexto: vídeo de deporte</td><td>0,006 €</td></tr><tr><td>Nova Audio</td><td>Contexto: vídeo de música</td><td>0,005 €</td></tr></table>`
    : `<p class="sl">En milisegundos, cada vez que se abre el feed, los anunciantes pujan por vuestra atención usando el perfil.</p><table class="auc"><tr><th>Anunciante</th><th>Cómo os elige</th><th>Puja</th></tr><tr class="win"><td>ApuestaYa · apuestas</td><td>18–24 años, deporte, activo de noche${S.datos === "todo" ? ", a 350 m de un local" : ""}</td><td>0,041 €</td></tr><tr><td>Volta Sneakers</td><td>Le gusta el deporte, compra con descuentos</td><td>0,029 €</td></tr><tr><td>Dinero Ya · minicréditos</td><td>Joven, compras por impulso</td><td>0,022 €</td></tr><tr><td>Nova Audio</td><td>Música, mejor amigo con racha</td><td>0,017 €</td></tr></table><p class="warn">La ley prohíbe dirigir publicidad de apuestas a menores. Como dijisteis que teníais 18, el sistema os trató como adultos.</p>`;
  const serp = S.pub.length ? S.pub.slice(0, 8).map(p => `<li class="${p.good ? "good" : p.good === null ? "neu" : "bad"}"><small>${esc(p.where)} · hace 5 años</small><b>@${esc(S.handle)}${p.kind === "chat" ? " en una captura de pantalla" : ""}</b><span>${esc(p.t)}</span></li>`).join("") : `<li class="good"><small>burbuja.app</small><b>@${esc(S.handle)}</b><span>Casi nada: la foto de perfil y el nombre. Eso también es cuidar la huella.</span></li>`;
  const seenCase = new Set();
  const caseMark = l => { const b = BEATS.find(x => x.id === l.bid); if (!b || !b.caso || seenCase.has(b.caso)) return ""; seenCase.add(b.caso); return `<a class="cmark" href="#caso-${b.caso}" title="Ver el caso real">📰 caso real</a>`; };
  return `<section class="end">
  <nav class="secnav" aria-label="Secciones del informe">${nav.map(([h, t]) => `<a href="#${h}">${esc(t)}</a>`).join("")}<button type="button" class="prbtn" data-print>Imprimir o PDF</button></nav>
  <div class="hero" id="fin" style="background:${e.tone}"><div><span class="k">Vuestro final · @${esc(S.handle)} en ${esc(APP().name)}, decidido por la clase</span><h1>${esc(e.title)}</h1><p class="s">${esc(sub)}</p><p class="story">${esc(story)}</p>${badges.length ? `<div class="badges">${badges.map(b => `<span>${esc(b)}</span>`).join("")}</div>` : ""}</div>
  <div class="big3"><div><b>+${nf(m.seg)}</b><small>seguidores nuevos</small></div><div><b>${dur(m.tiempo)}</b><small>dentro de ${esc(APP().name)}</small></div><div><b>${dur(S.sleep)}</b><small>de sueño</small></div><div><b>${nf(S.signals)}</b><small>señales recogidas</small></div></div></div>

  <div class="sec" id="decisiones"><h2>Vuestras decisiones, una a una</h2><ol class="tl">${S.log.map(l => `<li><span class="h">${hhmm(l.clock)}</span><span class="c">${esc(l.t)}<small>${esc(l.title)} ${caseMark(l)}</small></span><span class="tg2" style="background:${TAGS[l.tag][1]}">${TAGS[l.tag][0]}</span></li>`).join("")}</ol>
  <h3 class="h3s">Lo que pasó por esas decisiones</h3><div class="cols3"><div class="box"><h3>Para @${esc(S.handle)}</h3><ul>${ti.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div><div class="box"><h3>Para otras personas</h3><ul>${otros.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div><div class="box"><h3>Para Burbuja</h3><ul>${bur.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></div></div>

  <div class="sec" id="marta"><h2>La otra cara</h2><div class="other"><div><p class="sl" style="font-size:18px;color:var(--ink)">Mientras seguíais en Burbuja, esto es lo que llegaba al móvil de Marta. Detrás de cada reacción hay una persona.</p><ul class="dq"><li>¿Cambia algo saber que la cuenta aparece aquí, o que no aparece?</li><li>¿Qué habría hecho falta para que Marta no se sintiera sola?</li></ul></div>${martaLock()}</div></div>

  <div class="sec" id="ley"><h2>Lupa legal</h2><p class="sl">Lo que dicen las normas reales sobre lo que pasó esta noche, y lo que hicisteis.</p><div class="laws">${law.map(l => `<article class="law ${l.id === "montaje" ? "wide" : ""}"><div class="lh"><h3>${esc(l.title)}</h3><span class="st" style="background:${l.s.c}">${esc(l.s.t)}</span></div><ul>${l.lines.map(x => `<li>${esc(x)}</li>`).join("")}</ul>${l.help ? `<p class="help">${esc(l.help)}</p>` : ""}</article>`).join("")}</div><p class="fine2">Información general con fines educativos, no asesoramiento jurídico. Cada caso concreto depende de sus circunstancias.</p></div>

  <div class="sec" id="datos"><h2>El expediente de @${esc(S.handle)}</h2><p class="sl">Lo que la empresa ha deducido en una sola noche, con ${nf(S.signals)} señales: cuánto miráis, cuándo paráis, qué tocáis y a qué hora.</p>
  <div class="cols2"><div class="box"><h3>Perfil deducido</h3><ul class="traits big">${traits().map(t => `<li><span>${esc(t.k)}</span><b>${esc(t.v)}</b><i style="width:${t.c}%"></i><em>${t.c} %</em></li>`).join("")}</ul><h3 style="margin-top:20px">Puntuaciones internas</h3><ul class="scores big">${scores().map(x => `<li><span>${esc(x.k)}</span><b>${x.v} %</b><i><s style="width:${x.v}%"></s></i><small>${esc(x.u)}</small></li>`).join("")}</ul></div>
  <div class="box"><h3>Así se subasta vuestra atención</h3>${auction}<div class="vis"><div class="num"><span>Anuncios vistos esta noche</span><b>${val.ads}</b></div><div class="num"><span>Lo que valió vuestra atención</span><b>${eur(val.v)}</b></div></div><p class="fine2">Cifras inventadas para la simulación.</p></div></div>
  <div class="box segbox"><h3>Segmentos en los que os ha metido</h3><p class="chipsrow big">${segments().map(x => `<span>${esc(x)}</span>`).join("")}</p><p class="fine2">${f.minor ? "Como la cuenta es de una persona menor, la ley no le deja usarlos para anuncios personalizados. Aun así, en esta simulación los calcula." : "Cada segmento se puede vender a anunciantes que buscan exactamente a alguien así."}</p></div>
  <h3 class="h3s">Cómo lo sabe: los datos según su origen</h3><div class="origins">${Object.keys(D.DTYPES).map(k => ({ k, T: D.DTYPES[k], list: S.dossier.filter(d => d.t === k) })).filter(g => g.list.length || g.k === "dispositivo").map(g => `<div class="box org" style="--tc:${g.T.color}"><div class="oh2"><span class="dt" style="--tc:${g.T.color}">${esc(g.T.label)}</span><b>${g.list.length}</b></div><p class="sl">${esc(g.T.long)}</p><ul>${g.list.slice(-5).reverse().map(d => `<li><b>${esc(d.c)}</b> ${esc(d.d)}</li>`).join("")}</ul>${g.list.length > 5 ? `<small class="more">y ${g.list.length - 5} más</small>` : ""}${g.k === "dispositivo" ? `<dl class="devl">${devRows().map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl><p class="fine2">Datos reales de este ordenador, leídos por esta página sin pedir permiso. No se guardan ni se envían.</p>` : ""}</div>`).join("")}</div>
  <h3 class="h3s">¿A dónde han ido los datos?</h3><div class="flow"><div class="node you">Vosotros<small>@${esc(S.handle)}</small></div><div class="arr" aria-hidden="true"></div><div class="node co">Burbuja<small>${nf(S.signals)} señales</small></div><div class="arr" aria-hidden="true"></div><div class="dest">${rt.map(r => `<div class="${r.on ? "on" : "off"}"><b>${esc(r.n)}</b><span>${esc(r.d)}</span><em>${r.on ? "Sí" : "No"}</em></div>`).join("")}</div></div>
  <div class="box json"><div class="jh"><h3>Pedir los datos</h3><button class="btn" type="button" data-copy>Copiar</button></div><p class="sl">Esto es lo que enviaría Burbuja si se ejerciera el derecho de acceso (art. 15 del RGPD). Las redes reales tienen una opción «Descargar tu información».</p><pre>${esc(dossierJSON())}</pre></div></div>

  <div class="sec" id="huella"><h2>La huella digital, dentro de cinco años</h2><p class="sl">Alguien busca «@${esc(S.handle)}»: una universidad, una empresa, un club o una futura pareja. Esto es lo que encuentra.</p><div class="serpw"><div class="sbox">${I.search}<span>@${esc(S.handle)}</span></div><ul class="serp">${serp}</ul></div><p class="fine2">Lo que se manda a un grupo «privado» deja de ser vuestro en cuanto alguien hace una captura. Borrar la cuenta no borra las capturas, las copias de los socios ni las filtraciones.</p></div>

  <div class="sec" id="feed"><h2>Vuestro feed: lo que veíais y lo que no</h2><p class="sl">Burbuja enseñaba seguidores y me gusta. Lo demás también pasaba, pero no salía en pantalla.</p>
  <div class="vs"><div class="box vis"><h3>Lo que veíais</h3><div class="num"><span>Seguidores nuevos</span><b>+${nf(m.seg)}</b></div><div class="num"><span>Me gusta recibidos</span><b>${nf(m.likes)}</b></div><div class="num"><span>Notificaciones</span><b>${nf(m.notif + 14)}</b></div></div>
  <div class="box"><h3>Lo que no veíais</h3>${meter("Tiempo dentro de la app", m.tiempo, 300, "var(--violet)", "", dur(m.tiempo))}${meter("Horas de sueño", S.sleep, 600, S.sleep < 480 ? "var(--red)" : "var(--green)", "A esta edad se recomiendan entre 8 y 10 horas", dur(S.sleep))}${meter("Enfado acumulado", m.enfado, 100, "var(--red)", "", Math.round(m.enfado) + " / 100")}${meter("Bienestar", m.bien, 100, "var(--green)", "", Math.round(m.bien) + " / 100")}${meter("Contenido fiable o sano que visteis", safe * 100, 100, "var(--blue)", "Intereses, amistades e información fiable", Math.round(safe * 100) + " %")}</div></div>
  <div class="box" style="margin-top:14px"><h3>Así cambió el feed</h3><div class="stk-l"><span>Al crear la cuenta</span><span>${Math.round(p1.interes * 100)} % vuestros intereses</span></div>${stackBar(S.w0 || S.w)}<div class="stk-l"><span>Después de esta noche</span><span>${Math.round(p2.interes * 100)} % vuestros intereses</span></div>${stackBar(S.w)}<div class="legend">${ORDER.map(c => `<span><i style="background:${D.CATS[c].color}"></i>${esc(D.CATS[c].label)}</span>`).join("")}</div></div></div>

  ${othersHTML()}
  ${crossHTML()}

  <div class="sec" id="finales"><h2>Los ocho finales</h2><p class="sl">El vuestro está marcado. ¿Qué habría hecho falta para llegar a los otros?</p><div class="gal">${D.ENDINGS.map(x => `<div class="${x.id === id ? "me" : ""}" style="border-top-color:${x.tone}"><h3>${esc(x.title)}</h3><p>${esc(HOW[x.id])}</p></div>`).join("")}</div></div>

  <div class="sec" id="debate"><h2>Para debatir</h2><ol class="dq">${e.qs.map(q => `<li>${esc(q)}</li>`).join("")}</ol></div>

  ${casesHTML()}

  <div class="endact"><button class="btn pink" type="button" data-again>Jugar otra vez</button><button class="btn" type="button" data-home>Volver al inicio</button><button class="btn" type="button" data-print>Imprimir o guardar en PDF</button><button class="btn ghost" type="button" data-about>Acerca de</button></div>
  <p class="credit">Una noche en Burbuja ${VERSION} · Juan Antonio Ortiz Martín · Licencia CC BY-SA 4.0</p></section>`;
}

/* ---------- otras burbujas: simular personas inventadas con los mismos momentos ---------- */
let MUTE = false;
const seeded = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
function samplePosts(n10, ints, seed) {
  return n10.filter(r => r.n).sort((a, b) => b.n - a.n).slice(0, 3).map((r, i) => { const list = r.c === "interes" ? D.FILL.interes[ints[i % ints.length]] : D.FILL[r.c]; const p = list[(seed + i) % list.length]; return { c: r.c, who: p.who, t: p.t }; });
}
function summarize(name, tag, mine) {
  const p = probs(), top = topCat(), n10 = nextTen(p);
  return { name, tag, mine: !!mine, app: appId(), p, variety: n10.filter(r => r.n).length, handle: S.handle, ending: endingId(), seg: S.m.seg, tiempo: S.m.tiempo, sleep: S.sleep, bien: Math.round(S.m.bien), exp: exposure(), harm: S.harm, signals: S.signals, val: adValue().v, w: Object.assign({}, S.w), top, ptop: p[top], n10, posts: samplePosts(n10, S.interests, [...S.handle].reduce((a, ch) => a + ch.charCodeAt(0), 0)), segs: segments().slice(2, 5) };
}
function simulate(pl, sel, app) {
  S = fresh({ sel, handle: pl.handle, app });
  S.pauses = { p1: true, p2: true, p3: true, p4: true };
  S.interests = pl.ints.slice();
  ageChoice(pl.age);
  interestsChoice();
  if (pl.datos === "min") { S.toggles = PERMS.map(() => false); S.datos = "min"; finishOnboarding("Gestionar opciones → desactivar todos los permisos", "piensa"); }
  else { S.datos = "todo"; finishOnboarding("Aceptar todo", "engancha"); }
  S.modal = null;
  startBeat(1);
  for (let g = 0; S.phase !== "morning" && g < 80; g++) {
    S.modal = null;
    const b = beat();
    if (S.phase === "beat") for (const k of pl.plan[b.id] || []) { const a = (b.acts || []).find(x => x.k === k); if (a && S.phase === "beat" && !S.done[a.k] && (!a.needs || S.unlock[a.needs])) doAct(a); }
    if (S.phase === "fb") proceed();
    else if (b.skip) skipBeat();
    else { doAct((b.acts || []).find(x => x.terminal)); proceed(); }
  }
  return summarize(pl.name, pl.tag);
}
function othersData() {
  const real = S, rand = Math.random, realBeats = BEATS, out = [];
  MUTE = true;
  try {
    out.push(summarize("Vosotros", "La partida de la clase", true));
    D.PERSONAS.forEach((pl, i) => { Math.random = seeded(1000 + i * 77); out.push(simulate(pl, real.sel, real.app)); S = real; BEATS = realBeats; });
  } catch (e) { console.error(e); }
  finally { Math.random = rand; S = real; BEATS = realBeats; MUTE = false; }
  return out;
}
/* La misma noche en las otras apps: las decisiones de la clase, repetidas con el algoritmo de cada app */
function crossData() {
  const real = S, rand = Math.random, realBeats = BEATS, out = [];
  const pl = { name: "", tag: "", handle: real.handle, ints: real.interests.slice(), age: real.f.minor ? "A" : "B", datos: real.datos, plan: real.plan || {} };
  MUTE = true;
  try {
    APP_IDS.forEach((id, i) => {
      if (id === real.app) { out.push(Object.assign(summarize(D.APPS[id].name, "Vuestra partida", true))); return; }
      Math.random = seeded(4242 + i * 31);
      out.push(simulate(Object.assign({}, pl, { name: D.APPS[id].name, tag: "Mismas decisiones" }), real.sel, id));
      S = real; BEATS = realBeats;
    });
  } catch (e) { console.error(e); }
  finally { Math.random = rand; S = real; BEATS = realBeats; MUTE = false; }
  return out;
}
const stackP = p => `<div class="stack">${ORDER.map(c => `<i style="width:${p[c] * 100}%;background:${D.CATS[c].color}" title="${esc(D.CATS[c].label)}"></i>`).join("")}</div>`;
function crossHTML() {
  const list = S.cross || [];
  if (list.length < 2) return "";
  const most = (k, dir) => { const v = list.map(o => o[k]); const t = dir > 0 ? Math.max(...v) : Math.min(...v); return new Set(v).size > 1 ? t : null; };
  const hiT = most("tiempo", 1), hiP = most("ptop", 1), loV = most("variety", -1);
  const cards = list.map(o => { const A = D.APPS[o.app]; return `<article class="xapp ${o.mine ? "mine" : ""}" style="--ac:${A.color}" data-app="${o.app}"><div class="xah">${appLogo(o.app)}<div><b>${esc(A.name)}</b><small>${o.mine ? "Vuestra partida" : "Las mismas decisiones"}</small></div></div>
    <p class="ol">Lo que verá mañana al abrirla</p>${stackP(o.p)}<p class="otop">Sobre todo <b>${esc(D.CATS[o.top].label.toLowerCase())}</b> · <span class="${o.ptop === hiP ? "hi" : ""}">${pc(o.ptop)}</span></p>
    <dl class="ostats"><div><dt>Dentro</dt><dd class="${o.tiempo === hiT ? "hi" : ""}">${dur(o.tiempo)}</dd></div><div><dt>Temas en sus próximos 10</dt><dd class="${o.variety === loV ? "hi" : ""}">${o.variety} de 7</dd></div><div><dt>Señales</dt><dd>${nf(o.signals)}</dd></div><div><dt>Valor</dt><dd>${eur(o.val)}</dd></div></dl>
    <p class="xhow"><b>Lo que más pesa:</b> ${esc(A.signals[0][0].toLowerCase())}${A.algo.passive ? ". Aprende aunque no toquéis nada" : ""}.</p></article>`; }).join("");
  return `<div class="sec" id="otrasapps"><h2>La misma noche en las otras apps</h2><p class="sl">Burbuja tiene tres apps. Hemos repetido vuestras decisiones, una a una, en las otras dos. Mismos momentos, mismos gestos; lo único que cambia es lo que mide cada algoritmo y cuánto pesa.</p><div class="xapps">${cards}</div><p class="fine2">Resaltado: más tiempo dentro, el tema que más domina y la menor variedad. Pesos y cifras inventados para la simulación.</p>
  <ol class="dq oq"><li>¿En qué app se cerró antes la burbuja? ¿Por qué creéis que pasa?</li><li>En Burbuja Clips no hace falta tocar nada para que aprenda. ¿Qué cuenta como «señal» aunque no toquéis la pantalla?</li><li>¿Qué app usáis más de verdad? ¿Qué creéis que pesa más en su algoritmo?</li></ol></div>`;
}
function harmTxt(h) { return h === 0 ? "Ninguno" : h <= 3 ? "Algo" : h <= 7 ? "Bastante" : "Mucho"; }
function othersHTML() {
  const list = S.others || [];
  if (!list.length) return "";
  const E = id => D.ENDINGS.find(x => x.id === id);
  const cards = list.map(o => `<article class="ob ${o.mine ? "mine" : ""}" data-ending="${o.ending}"><div class="obh"><span class="oav">${esc(o.mine ? "4ºB" : o.name.slice(0, 1))}</span><div><b>${esc(o.name)}</b><small>${esc(o.tag)}</small></div></div><span class="oend" style="background:${E(o.ending).tone}">${esc(E(o.ending).title)}</span>
    <p class="ol">Lo que verá mañana al abrir la app</p>${stackBar(o.w)}<p class="otop">Sobre todo <b>${esc(D.CATS[o.top].label.toLowerCase())}</b> · ${pc(o.ptop)}</p>
    <ul class="ofeed">${o.posts.map(p => `<li><i style="background:${D.CATS[p.c].color}"></i><span><b>@${esc(p.who)}</b> ${esc(p.t.length > 72 ? p.t.slice(0, 70).trim() + "…" : p.t)}</span></li>`).join("")}</ul>
    <dl class="ostats"><div><dt>Seguidores</dt><dd>+${nf(o.seg)}</dd></div><div><dt>Dentro</dt><dd>${dur(o.tiempo)}</dd></div><div><dt>Sueño</dt><dd>${dur(o.sleep)}</dd></div><div><dt>Bienestar</dt><dd>${o.bien}/100</dd></div></dl></article>`).join("");
  const rows = [["Final", o => `<span class="pill" style="background:${E(o.ending).tone}">${esc(E(o.ending).title)}</span>`], ["Seguidores nuevos", o => "+" + nf(o.seg), "seg", 1], ["Tiempo dentro", o => dur(o.tiempo), "tiempo", 1], ["Horas de sueño", o => dur(o.sleep), "sleep", -1], ["Bienestar", o => o.bien + "/100", "bien", -1], ["Datos expuestos", o => o.exp + " de 7", "exp", 1], ["Daño a otras personas", o => harmTxt(o.harm), "harm", 1], ["Señales recogidas", o => nf(o.signals), "signals", 1], ["Valor para anunciantes", o => eur(o.val), "val", 1]];
  const table = `<div class="otw"><table class="otab"><thead><tr><th></th>${list.map(o => `<th class="${o.mine ? "mine" : ""}">${esc(o.name)}</th>`).join("")}</tr></thead><tbody>${rows.map(([lab, f, key, dir]) => { const vals = key ? list.map(o => o[key]) : []; const hi = key ? (dir > 0 ? Math.max(...vals) : Math.min(...vals)) : null; return `<tr><th>${esc(lab)}</th>${list.map(o => `<td class="${o.mine ? "mine" : ""} ${key && o[key] === hi && new Set(vals).size > 1 ? "hi" : ""}">${f(o)}</td>`).join("")}</tr>`; }).join("")}</tbody></table></div><p class="fine2">Resaltado: el valor más alto de cada fila (en sueño y bienestar, el más bajo). Las cinco personas son inventadas y juegan los mismos momentos que vosotros.</p>`;
  return `<div class="sec" id="burbujas"><h2>Otras burbujas</h2><p class="sl">Misma ciudad, misma noche, mismos momentos. Cinco personas inventadas deciden otras cosas. Mañana, cada una abrirá una app distinta… aunque se llame igual.</p><div class="obs">${cards}</div>${table}
  <ol class="dq oq"><li>¿Quién tiene más seguidores? ¿Y quién ha dormido más? ¿Quién «gana» en Burbuja y quién en la vida real?</li><li>Si Álex e Iris buscan lo mismo mañana, ¿verán lo mismo? ¿Qué pasa cuando hablan entre ellos de algo que pasó en el instituto?</li><li>¿A cuál de estas burbujas se parece más la vuestra de verdad?</li></ol>
  <div class="bubble-why"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" fill="url(#bb)" opacity=".9"/><ellipse cx="42" cy="38" rx="14" ry="8" fill="#fff" opacity=".85" transform="rotate(-30 42 38)"/></svg><div><h2 style="font-size:clamp(24px,2.4vw,34px)">¿Por qué se llama Burbuja?</h2><p style="margin:10px 0 0;font-size:17px">Cuando un algoritmo te enseña sobre todo lo que ya te engancha, acabas viendo una versión del mundo hecha a tu medida… y a la medida de quien gana con tu atención. A eso se le llama <b>burbuja de filtro</b>. Desde dentro, cada burbuja parece el mundo entero.</p></div></div></div>`;
}

/* ---------- main render ---------- */
let S0 = { handle: newHandle(), screen: "start", sel: presetSel("recomendada"), app: "texto" };
function render() {
  if (MUTE) return;
  if (S && S.pre) { if (S.screen === "play") { S.chg = diffSnap(S.pre, panelSnap(), S.preSrc, S.preKind); S.chgFresh = true; } S.pre = null; }
  if (S && S.tour && S.tour.kind === "act" && !S.tour.steps) S.tour.steps = tourSteps();
  const app = $("#app"), st = S || S0;
  $("#btnRestart").hidden = !S;
  const bf = $("#btnFull"); if (bf) { bf.hidden = !document.fullscreenEnabled; bf.textContent = document.fullscreenElement ? "Salir de pantalla completa" : "Pantalla completa"; }
  $("#modeChip").textContent = S ? "Partida de " + stepsOf(S.sel).length + " momentos" : "Simulación educativa · todo es inventado";
  const vm = $("#viewmenu"), bv = $("#btnView");
  if (vm) { vm.hidden = !VW.menu; vm.innerHTML = VW.menu ? viewMenuHTML() : ""; }
  if (bv) bv.setAttribute("aria-expanded", String(!!VW.menu));
  const keepSc = {}; [".stage .xa", ".stage .xe", ".pzoom .xp"].forEach(k => { const el = $(k); if (el) keepSc[k] = el.scrollTop; });
  const pd = $(".stage .deck"), deckSc = pd ? [pd.dataset.beat + "|" + pd.dataset.tstep, pd.scrollTop] : null;
  const prevFeed = $("#feed");
  if (prevFeed && S && !S.scroll) S.feedTop = prevFeed.scrollTop;
  if (!S) app.innerHTML = startHTML();
  else if (S.screen === "end") app.innerHTML = endHTML();
  else app.innerHTML = playHTML();
  Object.entries(keepSc).forEach(([k, v]) => { const el = $(k); if (el) el.scrollTop = v; });
  const nd = $(".stage .deck"); if (nd && deckSc && nd.dataset.beat + "|" + nd.dataset.tstep === deckSc[0] && !S.chgFresh) nd.scrollTop = deckSc[1];
  const md = $("#modal"), mdl = st.modal;
  if (mdl) { md.hidden = false; md.innerHTML = mdl.kind === "guide" ? guideHTML() : mdl.kind === "about" ? aboutHTML() : mdl.kind === "confirm" ? confirmHTML() : pauseHTML(mdl.id); } else { md.hidden = true; md.innerHTML = ""; }
  const feed = $("#feed");
  if (feed && S) {
    feed.style.scrollBehavior = "auto";
    if (S.view !== "feed") { S.scroll = false; feed.scrollTop = feed.scrollHeight; }
    else if (S.scroll) {
      S.scroll = false;
      const a = feed.querySelector(".post.active") || [...feed.querySelectorAll(".post")].pop();
      const target = Math.max(0, (a ? a.offsetTop : 0) - 6);
      S.feedTop = target; feed.scrollTop = target;
    } else feed.scrollTop = S.feedTop;
    feed.addEventListener("scroll", () => { if (S && S.view === "feed") S.feedTop = feed.scrollTop; }, { passive: true });
  }
  afterRender();
}

/* ---------- events ---------- */
document.addEventListener("click", ev => {
  if (VW.menu && !ev.target.closest("#viewmenu,#btnView")) { VW.menu = false; if (!ev.target.closest("button,[data-type]")) return render(); }
  if (ev.target.classList && ev.target.classList.contains("pzoom")) { VW.zoomp = null; return render(); }
  const t = ev.target.closest("button,[data-type]");
  if (!t) return;
  const d = t.dataset, st = S || S0;
  if (t.id === "btnView") { VW.menu = !VW.menu; return render(); }
  if ("vclose" in d) { VW.menu = false; render(); const b = $("#btnView"); if (b) b.focus(); return; }
  if (d.vw) { setView(d.vw, d.v); return render(); }
  if (d.zoomp) { VW.zoomp = d.zoomp; render(); const c = $(".pzoom [data-unzoom]"); if (c) c.focus(); return; }
  if ("unzoom" in d) { const k = VW.zoomp; VW.zoomp = null; render(); const b = $(`[data-zoomp="${k}"]`); if (b) b.focus(); return; }
  if (d.hidep) { VW.show[d.hidep] = false; VW.preset = null; return render(); }
  if (d.showp) { VW.show[d.showp] = true; return render(); }
  if (d.goto) { const xp = t.closest(".xp"), el = xp && xp.querySelector(`[data-xs="${d.goto}"]`); if (el) { scrollPanelTo(xp, el, true, true); el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); } return; }
  if (t.id === "btnGuide" || "guide" in d) { st.modal = { kind: "guide" }; return render(); }
  if ("gclose" in d) { st.modal = null; return render(); }
  if ("about" in d) { st.modal = { kind: "about" }; return render(); }
  if ("print" in d) { try { window.print(); } catch (e) {} return; }
  if (t.id === "btnRestart" && S && S.screen === "play" && S.phase !== "onb-age") { S.modal = { kind: "confirm" }; render(); const b = $("#modal [data-gclose]"); if (b) b.focus(); return; }
  if (t.id === "btnRestart" || "confirm" in d) { S = null; S0.modal = null; S0.screen = "start"; window.scrollTo(0, 0); return render(); }
  if ("start" in d) { S = fresh(S0); introNow(); window.scrollTo(0, 0); return render(); }
  if (d.app && !S) { S0.app = d.app; BEATS = beatsFor(d.app); return render(); }
  if (d.preset) { S0.sel = presetSel(d.preset); return render(); }
  if (d.mod) { S0.sel[d.mod] = !S0.sel[d.mod]; return render(); }
  if (t.id === "btnFull") { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); } catch (e) {} return; }
  if ("reroll" in d) { S0.handle = newHandle(); return render(); }
  if ("home" in d) { S = null; S0.screen = "start"; window.scrollTo(0, 0); return render(); }
  if ("again" in d) { S0.sel = S.sel; S0.app = S.app; S = fresh(S0); S.handle = newHandle(); introNow(); window.scrollTo(0, 0); return render(); }
  if ("copy" in d) { try { navigator.clipboard.writeText(dossierJSON()).then(() => { t.textContent = "Copiado"; }, () => { t.textContent = "No se pudo copiar"; }); } catch (e) { t.textContent = "No se pudo copiar"; } return; }
  if (!S) return;
  /* Durante la explicación del modo guiado, el registro tampoco responde */
  if (S.tour && (d.age || d.onb || d.int || d.terms || d.tog || "rand" in d || "onbnext" in d)) return;
  if (d.age) return ageChoice(d.age);
  if (d.onb) { if (S.phase === "onb-age") return ageChoice(d.onb); if (S.phase === "onb-terms") return termsChoice(d.onb); if (S.phase === "onb-manage") return manageChoice(d.onb); return; }
  if (d.int) { const i = S.interests.indexOf(d.int); if (i >= 0) S.interests.splice(i, 1); else if (S.interests.length < 3) S.interests.push(d.int); return render(); }
  if ("rand" in d) { S.interests = D.INTERESTS.map(x => x.id).sort(() => Math.random() - 0.5).slice(0, 3); return render(); }
  if ("onbnext" in d) { if (S.interests.length >= 3 && S.phase === "onb-int") return interestsChoice(); return render(); }
  if (d.terms) { if (d.terms === "B2") return manageChoice("save"); return termsChoice(d.terms); }
  if (d.tog) { S.toggles[+d.tog] = !S.toggles[+d.tog]; return render(); }
  if ("tnext" in d) return tourGo(1);
  if ("tprev" in d) return tourGo(-1);
  if ("tskip" in d) return endTour(false);
  if ("treplay" in d) return replayTour();
  if ("tpanel" in d) {
    const xp = $(`.stage .x${tourZone()}`), el = xp && (xp.querySelector(".xs.hot") || xp.querySelector(".xs"));
    if (!xp) return;
    /* Móvil: la página baja hasta lo resaltado. Tableta: hasta el panel, que baja por dentro */
    const one = !!$(".stage.play.movil");
    if (one && !el) pageTo(xp);
    else if (!one && $(".stage.play.apil")) xp.scrollIntoView({ block: "start", behavior: reduceMotion() ? "auto" : "smooth" });
    if (el) { scrollPanelTo(xp, el, true, one); el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
    return;
  }
  if (S.tour && (d.act || d.type || "skip" in d)) return;
  if (d.act) { const b = beat(); return doAct((b.acts || []).find(a => a.k === d.act)); }
  if (d.type) {
    const b = beat();
    if (!b || S.phase !== "beat") return;
    if (d.type === "profile" && !avail(b).some(a => a.type === "profile")) { S.sheet = { kind: "profile", who: S.feed.find(x => x.active)?.p.who }; return render(); }
    if (d.type === "report") { const reps = avail(b).filter(a => a.type === "report" && !S.done[a.k]); if (reps.length > 1) { S.sheet = { kind: "more" }; return render(); } }
    return doAct(findType(b, d.type));
  }
  if (d.sheet) { S.sheet = { kind: d.sheet }; return render(); }
  if ("skip" in d) return skipBeat();
  if ("next" in d) { if (S.phase === "morning") return toEnd(); return proceed(); }
  if ("pclose" in d) return closePause();
  if (d.quiz) { S.quiz = +d.quiz; return render(); }
  if ("why" in d) { S.sheet = { kind: "why" }; S.whyN++; if (S.whyN <= 2) { S.crit += 0.5; S.algo.unshift("· Preguntaste por qué ves esto"); addData("Consultó «¿Por qué veo esto?» → sabe que hay un algoritmo", null, "deducido"); } return render(); }
  if (d.badge) { S.sheet = { kind: "badge", b: d.badge }; return render(); }
  if ("close" in d) { S.sheet = null; return render(); }
  if ("account" in d) { S.sheet = { kind: "account" }; return render(); }
  if ("dl" in d) { S.sheet = { kind: "account", dl: true }; if (!S.f.dl) { S.f.dl = true; S.crit += 0.5; addData("Pidió una copia de sus datos (art. 15 RGPD)"); } return render(); }
  if (d.view) { S.view = d.view; return render(); }
  if (d.tab) { if (d.tab === "siguiendo" && S.tab !== "siguiendo" && !S.f.siguiendo) { S.f.siguiendo = true; S.crit += 0.5; S.algo.unshift("· Cambiaste a «Siguiendo»: Burbuja te devolverá a «Para ti»"); addData("Cambió al feed «Siguiendo» → intenta escapar del algoritmo", null, "deducido"); } S.tab = d.tab; return render(); }
});
document.addEventListener("fullscreenchange", () => { VH = window.innerHeight; VWID = window.innerWidth; render(); });
/* Aviso del navegador si se cierra la pestaña a mitad de partida (no se guarda nada) */
window.addEventListener("beforeunload", ev => { if (S && S.screen === "play" && S.log.length > 2 && location.hash !== "#pruebas") { ev.preventDefault(); ev.returnValue = ""; } });
document.addEventListener("pointerdown", ev => {
  const sp = ev.target.closest && ev.target.closest("[data-sep]");
  if (!sp || ev.button > 0) return;
  ev.preventDefault();
  DRAG = Object.assign(sepStart(sp), { x0: ev.clientX, y0: ev.clientY });
  try { sp.setPointerCapture(ev.pointerId); } catch (e) {}
  sp.classList.add("drag"); document.body.classList.add("dragging"); if (sp.dataset.sep === "split") document.body.classList.add("rows");
});
document.addEventListener("pointermove", ev => { if (DRAG) sepMove(DRAG, ev.clientX - DRAG.x0, ev.clientY - DRAG.y0); });
const endDrag = () => { if (!DRAG) return; DRAG.sep.classList.remove("drag"); document.body.classList.remove("dragging", "rows"); DRAG = null; };
document.addEventListener("pointerup", endDrag);
document.addEventListener("pointercancel", endDrag);
/* Al cambiar el ancho (girar el móvil, redimensionar la ventana) se vuelve a pintar. Si solo cambia el alto,
   en pantallas táctiles es la barra del navegador al deslizar y no se toca nada, para que la página no dé saltos;
   en el ordenador se ajusta el alto del escenario sin volver a pintar */
let resizeT = 0;
const coarse = () => { try { return matchMedia("(pointer:coarse)").matches; } catch (e) { return false; } };
window.addEventListener("resize", () => {
  clearTimeout(resizeT);
  resizeT = setTimeout(() => {
    const w = window.innerWidth, h = window.innerHeight;
    if (w !== VWID) { VWID = w; VH = h; if (S && S.screen === "play" && !DRAG) render(); return; }
    if (h === VH || coarse()) return;
    VH = h;
    const st = $(".stage.play"); if (st) st.style.setProperty("--sh", stageH() + "px");
  }, 140);
});
document.addEventListener("keydown", ev => {
  if (ev.target.closest && ev.target.closest("input,textarea")) return;
  const st = S || S0, k = ev.key;
  const sp = ev.target.closest && ev.target.closest("[data-sep]");
  if (sp && /^Arrow(Left|Right|Up|Down)$/.test(k)) { ev.preventDefault(); const D0 = sepStart(sp), dir = k === "ArrowRight" || k === "ArrowDown" ? 1 : -1, n = (ev.shiftKey ? 96 : 32) * dir; if (sp.dataset.sep === "split") sepMove(D0, 0, n); else if (sp.dataset.sep === "p:d") sepMove(D0, n * 0.6, 0); else sepMove(D0, n, 0); return; }
  if (k === "Escape" && VW.menu) { VW.menu = false; render(); const b = $("#btnView"); if (b) b.focus(); return; }
  if (k === "Escape" && VW.zoomp && !st.modal) { const z = VW.zoomp; VW.zoomp = null; render(); const b = $(`[data-zoomp="${z}"]`); if (b) b.focus(); return; }
  if (k === "Enter" && ev.target.closest && ev.target.closest("[data-type]") && ev.target.tagName !== "BUTTON") { ev.preventDefault(); ev.target.click(); return; }
  if (st.modal) {
    if (k === "Escape" && (st.modal.kind === "guide" || st.modal.kind === "about" || st.modal.kind === "confirm")) { st.modal = null; render(); }
    else if (k === "Enter" && st.modal.kind === "pause") { ev.preventDefault(); closePause(); }
    return;
  }
  if (!S || S.screen !== "play") return;
  /* Modo guiado: Intro (o flecha derecha, o el mando de presentaciones) avanza; las letras no hacen nada durante la explicación */
  if (S.tour) {
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (k === "Enter" || k === "ArrowRight" || k === "PageDown") { ev.preventDefault(); return tourGo(1); }
    if (k === "ArrowLeft" || k === "PageUp" || k === "Backspace") { ev.preventDefault(); return tourGo(-1); }
    if (k === "Escape") { ev.preventDefault(); return endTour(false); }
    return;
  }
  if (k === "Escape" && S.sheet) { S.sheet = null; return render(); }
  if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
  const up = k.toUpperCase();
  if (/^[A-L]$/.test(up)) {
    if (S.phase.startsWith("onb")) { if ((up === "A" || up === "B") && S.phase !== "onb-int" && S.phase !== "onb-ok") { if (S.phase === "onb-age") ageChoice(up); else if (S.phase === "onb-terms") termsChoice(up); else manageChoice(up); } return; }
    if (S.phase !== "beat") return;
    const o = options().find(x => x.L === up);
    if (!o) return;
    if (o.skip) return skipBeat();
    return doAct(o.a);
  }
  /* Intro con los 3 intereses marcados: «Continuar» (si el foco está en un botón, Intro pulsa ese botón) */
  if (k === "Enter" && S.phase === "onb-int" && S.interests.length >= 3 && !(ev.target.closest && ev.target.closest("button"))) { ev.preventDefault(); return interestsChoice(); }
  if (k === "Enter") { ev.preventDefault(); if (S.phase === "fb") return proceed(); if (S.phase === "morning") return toEnd(); if (S.phase === "beat" && S.acted && beat().skip) return skipBeat(); }
});

render();
/* Pruebas en el navegador: solo se cargan al abrir index.html#pruebas */
if (location.hash === "#pruebas") { const sc = document.createElement("script"); sc.src = "tests/pruebas.js?v=" + Date.now(); document.body.appendChild(sc); }
}
