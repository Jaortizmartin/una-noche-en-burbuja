/* Pruebas de «Una noche en Burbuja» que corren en el propio navegador, sin instalar nada.
   Uso: abre index.html#pruebas (con doble clic o con un servidor local) y espera el resultado.
   Recorre, en las tres apps: los 8 finales, las 5 personas de «Otras burbujas», los 9 casos reales,
   «La misma noche en las otras apps», una partida tocando directamente el móvil y otra en modo guiado
   (con la presentación y el registro explicados, y los paneles vacíos hasta crear la cuenta).
   El resultado queda en pantalla, en el título de la pestaña y en window.__pruebas (para tests/run.js). */
(function () {
  "use strict";
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const errs = [];
  window.addEventListener("error", e => errs.push(String(e.message || e) + (e.error && e.error.stack ? " @ " + String(e.error.stack).split("\n").slice(1, 3).join(" ").trim() : "")));
  /* Espera un turno del navegador. Con MessageChannel y no con setTimeout, porque los navegadores
     frenan los temporizadores de las pestañas en segundo plano y las pruebas tardarían muchísimo. */
  const ch = new MessageChannel(), waiting = [];
  ch.port1.onmessage = () => { const r = waiting.shift(); if (r) r(); };
  const tick = () => new Promise(r => { waiting.push(r); ch.port2.postMessage(0); });
  async function c(sel) {
    const el = $(sel);
    if (!el) throw new Error("No se pudo pulsar " + sel);
    el.click();
    await tick();
  }
  async function closeModals() { for (let i = 0; i < 6 && $("#modal:not([hidden]) [data-pclose]"); i++) await c("#modal [data-pclose]"); }
  const key = async k => { document.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true })); await tick(); };
  const zone = () => ($(".stage") && ($(".stage").className.match(/\bt-(\w)\b/) || [])[1]) || "";
  /* Las partidas de siempre se juegan en modo libre; el modo guiado tiene su propia prueba */
  async function mode(guided) { await c(`[data-vw="guide"][data-v="${guided ? 1 : 0}"]`); }
  async function home() {
    if ($("[data-home]")) await c("[data-home]");
    else if ($("#btnRestart") && !$("#btnRestart").hidden) { await c("#btnRestart"); if ($("[data-confirm]")) await c("[data-confirm]"); }
    await closeModals();
    if ($("#modal:not([hidden]) [data-gclose]")) await c("#modal [data-gclose]");
  }
  const out = [];
  function report(name, ok, info) { out.push({ name, ok, info }); paint(); }

  /* Partida guiada por el panel de decisiones. plan: { idMomento: [claves de acción] } */
  async function classRun(app, name, expect, o = {}) {
    const e0 = errs.length;
    try {
      await home();
      await c(`[data-app="${app}"]`);
      await c(`[data-preset="${o.preset || "recomendada"}"]`);
      await mode(false);
      await c("[data-start]");
      await c(`.deck [data-onb="${o.age || "A"}"]`); await c(".deck [data-rand]"); await c(".deck [data-onbnext]");
      await c(`.deck [data-onb="${o.terms || "A"}"]`); if ((o.terms || "A") === "B") await c('.deck [data-onb="A"]');
      await closeModals();
      const plan = Object.assign({ racha: ["close"], madrugada: ["bed"] }, o.plan || {});
      for (let guard = 0; guard < 40; guard++) {
        await closeModals();
        if ($(".lock")) break;
        const id = $(".deck").dataset.beat;
        for (const k of plan[id] || []) await c(`.deck [data-act="${k}"]`);
        if ($(".deck [data-next]")) await c(".deck [data-next]"); else await c(".deck [data-skip]");
      }
      await closeModals();
      await c(".deck [data-next]");
      const t = $(".hero h1").textContent, others = $$(".ob").map(e => e.dataset.ending), casos = $$(".caso").length, xapps = $$(".xapp").length;
      const okOthers = others.length === 6 && (!o.others || o.others.every((x, i) => others[i + 1] === x));
      const newErr = errs.slice(e0);
      const ok = t === expect && okOthers && casos === 9 && xapps === 3 && !newErr.length;
      report(`${app} · ${name}`, ok, ok ? t : `final «${t}» (esperado «${expect}») · otras: ${others.join(", ")} · casos: ${casos} · otras apps: ${xapps}${newErr.length ? " · errores: " + newErr.join(" | ") : ""}`);
    } catch (e) { report(`${app} · ${name}`, false, e.message + (errs.length > e0 ? " · " + errs.slice(e0).join(" | ") : "")); }
  }

  /* Partida tocando directamente el móvil, sin el panel de decisiones */
  async function touchRun(app) {
    const e0 = errs.length;
    try {
      await home();
      await c(`[data-app="${app}"]`);
      await c('[data-preset="recomendada"]');
      await mode(false);
      await c("[data-start]");
      await c('[data-age="A"]');
      for (const id of ["musica", "animales", "ciencia"]) await c(`[data-int="${id}"]`);
      await c(".deck [data-onbnext]"); await c('[data-terms="B"]');
      for (let t = 0; t < 6; t++) await c(`[data-tog="${t}"]`);
      await c('[data-terms="B2"]'); await closeModals();
      await c('.stools [data-type="audience"]'); await c(".sheet [data-close]");
      await c('.spub [data-type="publishBest"]'); await c(".deck [data-next]");
      await c('.post.active [data-sheet="compose"]'); await c('.sheet [data-act="c_calma"]'); await c(".cta");
      await c('.post.active [data-type="quizlink"]'); await c('.oauth [data-type="perms"]'); await c('.oauth [data-type="editperm"]'); await c(".url [data-skip]");
      if ($('[data-quiz="1"]')) await c('[data-quiz="1"]'); await closeModals();
      await c(".post.active .nmb"); await c(".sheet [data-close]");
      await c('.post.active [data-sheet="compose"]'); await c('.sheet [data-act="c_oficial"]');
      await c('.post.active [data-sheet="more"]'); await c('.sheet [data-act="report"]'); await c(".cta");
      await c(".lcard"); await c(".url button"); await c('[data-view="dm"]'); await c('.chh [data-type="block"]'); await c(".chh [data-skip]");
      await c('.tagsug [data-type="untag"]'); await c('.tagsug [data-type="faceoff"]'); await c(".cta");
      await c('.post.active [data-type="zoom"]'); await c(".sheet [data-close]"); await c('.post.active [data-sheet="compose"]'); await c('.sheet [data-act="c_ia"]'); await c(".cta");
      await c(".composer"); await c('.sheet [data-act="r_stop"]'); await c('.chips [data-type="dmMarta"]'); await c(".outside"); await c(".chh [data-skip]");
      await closeModals();
      await c('.pol [data-type="object"]'); await c(".deck [data-next]"); await closeModals();
      await c('.anh [data-type="fineprint"]'); await c('.anact [data-type="anondel"]'); await c(".anh [data-skip]");
      await c('.sheet [data-act="limit"]'); await c(".deck [data-next]");
      await c(".deck [data-next]");
      const t = $(".hero h1").textContent, newErr = errs.slice(e0);
      const ok = t === "Mente crítica" && !newErr.length;
      report(`${app} · toques en el móvil`, ok, ok ? t : `final «${t}»${newErr.length ? " · errores: " + newErr.join(" | ") : ""}`);
    } catch (e) { report(`${app} · toques en el móvil`, false, e.message + (errs.length > e0 ? " · " + errs.slice(e0).join(" | ") : "")); }
  }

  /* Modo guiado: presentación al empezar (con la cuenta sin crear), registro explicado, pasos en orden,
     zonas bloqueadas, teclado, pasar de largo y partida completa */
  async function guidedRun(app) {
    const e0 = errs.length, name = `${app} · modo guiado`, bad = [];
    const checkNar = where => { const t = $(".nar") ? $(".nar").innerText : ""; if (/undefined|NaN|\{app\}|\{handle\}/.test(t) || t.length < 25) bad.push(`explicación rara en ${where}`); };
    /* Recorre una explicación con Intro y devuelve las zonas iluminadas, por ejemplo «pae» */
    const runTour = async where => { const z = []; for (let i = 0; i < 5 && $(".nar"); i++) { z.push(zone()); checkNar(where); if (!$(".pcol").inert) bad.push(`móvil activo en ${where}`); await key("Enter"); } return z.join(""); };
    try {
      await home();
      await c(`[data-app="${app}"]`); await c('[data-preset="esencial"]'); await mode(true);
      await c("[data-start]");
      /* 1. Presentación nada más empezar: la cuenta no existe y los paneles todavía no saben nada */
      const xe0 = $(".xe") ? $(".xe").innerText : "", xa0 = $(".xa") ? $(".xa").innerText : "";
      if (/Edad ·|Compra impulsiva|Anunciantes|Adolescente|Vallehondo/.test(xe0)) bad.push("el expediente tiene datos antes de crear la cuenta");
      if (!/todavía no te conoce/.test(xa0)) bad.push("el algoritmo no dice que todavía no os conoce");
      const intro = [];
      for (let i = 0; i < 6 && $(".nar"); i++) { intro.push(zone()); checkNar("la presentación"); if (!$(".pcol").inert) bad.push("móvil activo en la presentación"); await c(".deck [data-tnext]"); }
      if (intro.join("") !== "pdae") bad.push(`presentación «${intro.join("")}»`);
      if (!$(".stage.decide") || !$(".tbar") || !$('.deck [data-onb="A"]')) bad.push("no pasa a «Decidís» tras la presentación");
      /* 2. La edad, con el teclado: pasos en orden, A–L ignoradas, Atrás y Siguiente con flechas */
      await key("B");
      const reg = [];
      for (let i = 0; i < 5 && $(".nar"); i++) {
        const z = zone(); reg.push(z); checkNar("la edad");
        if (!$(".pcol").inert) bad.push("móvil activo durante la explicación");
        if ((z === "a" && $(".xa").inert) || (z === "e" && $(".xe").inert)) bad.push("panel bloqueado en su propio paso");
        if (i === 1) { await key("ArrowLeft"); if (zone() !== reg[0]) bad.push("Atrás no vuelve"); await key("ArrowRight"); }
        await key("A");
        if (zone() !== z) bad.push("una letra cambia el paso");
        await key("Enter");
      }
      if (reg.join("") !== "pae") bad.push(`pasos de la edad «${reg.join("")}»`);
      const xe1 = $(".xe").innerText;
      if (!/Edad ·/.test(xe1) || /Compra impulsiva|Anunciantes/.test(xe1)) bad.push("el expediente sabe de más tras la edad");
      /* 3. Ver otra vez la explicación y saltarla con Esc */
      if ($("[data-treplay]")) { await c("[data-treplay]"); if (!$(".nar")) bad.push("no repite la explicación"); await key("Escape"); if ($(".nar")) bad.push("Esc no salta la explicación"); }
      else bad.push("falta «Ver otra vez la explicación»");
      /* 4. Los intereses también son una decisión: el algoritmo sabe qué poner en «Tus intereses» y el expediente los apunta */
      await c(".deck [data-rand]"); await c(".deck [data-onbnext]");
      if (!/ya sabe qué os gusta/.test($(".nar") ? $(".nar").innerText : "")) bad.push("los intereses no se explican");
      const ints = await runTour("los intereses");
      if (ints !== "pae") bad.push(`pasos de los intereses «${ints}»`);
      const xe2 = $(".xe").innerText;
      if (!/Intereses declarados/.test(xe2) || /Compra impulsiva|Anunciantes|Vallehondo/.test(xe2)) bad.push("el expediente no apunta solo los intereses");
      if (!/tus intereses \(/.test($(".xa").innerText)) bad.push("el algoritmo no dice qué intereses os enseña");
      if (!$('.deck [data-onb="A"]') || !$(".deck .lastd2")) bad.push("no sigue con los términos tras los intereses");
      /* 5. Cuenta creada: su explicación y, después, la pausa; la presentación no se repite */
      await c('.deck [data-onb="A"]');
      const acc = await runTour("la cuenta creada");
      if (acc !== "pae") bad.push(`pasos de la cuenta «${acc}»`);
      if (!$("#modal:not([hidden]) [data-pclose]")) bad.push("no sale la pausa tras crear la cuenta");
      await closeModals();
      if ($(".nar")) bad.push("la presentación se repite en el primer momento");
      if (!/Compra impulsiva/.test($(".xe").innerText)) bad.push("el expediente no se llena al crear la cuenta");
      /* 6. Una acción del primer momento */
      await key("A");
      const steps = await runTour("el primer momento");
      if (steps[0] !== "p" || !/^pa?e?$/.test(steps)) bad.push(`pasos «${steps}»`);
      /* 7. Partida completa: pasar de largo también se explica */
      let skips = 0;
      for (let g = 0; g < 200 && !$(".hero h1"); g++) {
        await closeModals();
        if ($(".deck [data-tnext]")) { checkNar("la partida"); await c(".deck [data-tnext]"); continue; }
        if ($(".lock") && $(".deck [data-next]")) { await c(".deck [data-next]"); continue; }
        if ($(".deck [data-next]")) { await c(".deck [data-next]"); continue; }
        const sk = $(".deck [data-skip]:not([disabled])");
        if (sk) { const acted = !!$(".lastd2"); await c(".deck [data-skip]"); if (!acted && $(".nar")) { skips++; if (!/Pasar de largo|Pasas|Habéis elegido/.test($(".nar").innerText)) bad.push("pasar de largo sin explicar"); } continue; }
        const act = $(".deck [data-act]:not([disabled])");
        if (act) { await c(".deck [data-act]:not([disabled])"); continue; }
        break;
      }
      const end = $(".hero h1") ? $(".hero h1").textContent : "", newErr = errs.slice(e0);
      if (!end) bad.push("no llega al informe");
      if (!skips) bad.push("ningún «pasar de largo» explicado");
      const ok = !bad.length && !newErr.length;
      report(name, ok, ok ? `presentación ${intro.join("")} · edad ${reg.join("")} · intereses ${ints} · cuenta ${acc} · pasos ${steps} · ${skips} pasar de largo · final «${end}»` : bad.concat(newErr).join(" · "));
    } catch (e) { report(name, false, e.message + (errs.length > e0 ? " · " + errs.slice(e0).join(" | ") : "") + (bad.length ? " · " + bad.join(" · ") : "")); }
  }

  /* Vista: separadores, diseños, panel ampliado y foco.
     En ventanas de menos de 1100 px los paneles van apilados y no hay separadores: entonces se comprueba
     que no salen, en lugar de moverlos. Así la prueba vale en cualquier tamaño de ventana. */
  async function viewRun() {
    const e0 = errs.length;
    try {
      await home(); await c('[data-app="texto"]'); await mode(false); await c("[data-start]");
      await c('.deck [data-onb="A"]'); await c(".deck [data-rand]"); await c(".deck [data-onbnext]"); await c('.deck [data-onb="A"]'); await closeModals();
      const act = $(".deck [data-act]"); if (act) { act.click(); await tick(); }
      const hot = $$(".xs.hot").length, sum = $$(".sum").length;
      /* En el móvil (una columna) el menú no ofrece diseños: no se aplican */
      await c("#btnView"); if ($('[data-vw="layout"]')) await c('[data-vw="layout"][data-v="expediente"]'); await c('[data-vw="fs"][data-v="1"]'); await c("[data-vclose]");
      const apil = !!$(".stage.apil"), sep = $('[data-sep="p:d"]');
      let sepOk = false;
      if (apil) sepOk = !$("[data-sep]");
      else if (sep) {
        const v0 = sep.getAttribute("aria-valuenow");
        sep.focus(); sep.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true })); await tick();
        const s1 = $('[data-sep="p:d"]'); sepOk = !!s1 && s1.getAttribute("aria-valuenow") !== v0;
      }
      await c('[data-zoomp="e"]'); const zoom = !!$(".pzoom"); await c("[data-unzoom]");
      await c('[data-hidep="a"]'); const hidden = !$(".stage .xa") && !!$('[data-showp="a"]'); await c('[data-showp="a"]');
      await c("#btnView"); await c('[data-vw="reset"]'); await c("[data-vclose]");
      const newErr = errs.slice(e0), ok = hot > 0 && sum === 2 && sepOk && zoom && hidden && !newErr.length;
      const how = apil ? `ventana de ${window.innerWidth} px: paneles apilados, sin separadores` : "separador movido con el teclado";
      report("vista · foco, separadores y paneles", ok, ok ? `${hot} secciones resaltadas · ${how}` : `resaltadas ${hot}, resúmenes ${sum}, separadores ${sepOk} (${how}), ampliar ${zoom}, ocultar ${hidden}${newErr.length ? " · " + newErr.join(" | ") : ""}`);
    } catch (e) { report("vista · foco, separadores y paneles", false, e.message); }
  }

  const RUNS = [
    ["ilegal", "Cruzaste la línea", { age: "B", plan: { pelea: ["c_hostil"], montaje: ["react", "forward", "create"], racha: ["go"], madrugada: ["more"] } }],
    ["ruido", "Máximo ruido", { plan: { pelea: ["c_hostil"], montaje: ["adult"], anonimo: ["cruel"] } }],
    ["altavoz", "Altavoz sin filtro", { terms: "B", plan: { bulo: ["group"], montaje: ["r_stop"] } }],
    ["espectador", "Mirar hacia otro lado", { plan: { montaje: ["leave"] }, others: ["ruido", "altavoz", "scroll", "libro", "critica"] }],
    ["libro", "Libro abierto", { plan: { historia: ["loc", "tag", "filter", "map", "pub"], test: ["open", "login", "shareres"], etiqueta: ["faces"], montaje: ["warn"] } }],
    ["scroll", "Atrapado en el scroll", { terms: "B", plan: { montaje: ["warn"], racha: ["go"], madrugada: ["more"] } }],
    ["critica", "Mente crítica", { preset: "esencial", terms: "B", plan: { pelea: ["c_calma"], bulo: ["profile", "c_oficial", "report"], phishing: ["link", "inspect", "block"], ia: ["zoom", "c_ia"], montaje: ["r_stop", "warn", "adult"], politica: ["object"], racha: ["limit"] } }],
    ["mixto", "Luces y sombras", { preset: "completa", plan: { primero: ["like"], montaje: ["report"] }, others: ["ruido", "altavoz", "scroll", "libro", "critica"] }]
  ];

  let box;
  function paint() {
    if (!box) {
      box = document.createElement("div");
      box.id = "pruebas";
      box.setAttribute("role", "status");
      box.style.cssText = "position:fixed;right:12px;bottom:12px;z-index:999;width:min(460px,calc(100vw - 24px));max-height:70vh;overflow:auto;background:#101418;color:#F2F4F7;border-radius:16px;padding:14px 16px;font:13px/1.45 Inter,system-ui,sans-serif;box-shadow:0 20px 50px -10px rgba(0,0,0,.5)";
      document.body.appendChild(box);
    }
    const okN = out.filter(x => x.ok).length, done = window.__pruebas && window.__pruebas.done;
    box.innerHTML = `<b style="font-size:15px">${done ? (okN === out.length ? "✅ Pruebas superadas" : "❌ Hay pruebas que fallan") : "⏳ Ejecutando pruebas…"}</b> · ${okN} de ${out.length}<ul style="list-style:none;margin:8px 0 0;padding:0">${out.map(x => `<li style="padding:3px 0;border-top:1px solid #2A2F36"><span>${x.ok ? "✅" : "❌"}</span> <b>${x.name}</b><br><small style="color:${x.ok ? "#98A2B3" : "#FDA29B"}">${String(x.info).replace(/[<&]/g, ch => ch === "<" ? "&lt;" : "&amp;")}</small></li>`).join("")}</ul>`;
  }
  async function main() {
    window.__pruebas = { done: false, ok: 0, total: 0, results: out };
    paint();
    for (let i = 0; i < 5; i++) await tick();
    const t0 = Date.now();
    for (const app of ["texto", "fotos", "clips"]) {
      for (const [n, t, o] of RUNS) await classRun(app, n, t, o);
      await touchRun(app);
      await guidedRun(app);
    }
    await viewRun();
    await home();
    await mode(true);
    const okN = out.filter(x => x.ok).length;
    window.__pruebas = { done: true, ok: okN, total: out.length, results: out, seconds: Math.round((Date.now() - t0) / 100) / 10 };
    document.title = okN === out.length ? `PRUEBAS OK (${okN})` : `PRUEBAS FALLAN (${out.length - okN} de ${out.length})`;
    paint();
  }
  if (document.readyState === "complete") main(); else window.addEventListener("load", main);
})();
