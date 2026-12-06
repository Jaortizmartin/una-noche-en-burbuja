/* Pruebas automáticas de «Una noche en Burbuja» con Playwright (para quien tenga Node).
   Sin Node, abre index.html#pruebas en el navegador: son las mismas pruebas.

   Uso:   npm install && npx playwright install chromium
          npm test                 (pruebas a 1366 × 768 y 1920 × 1080, y el archivo único de dist/)
          npm run shots            (además guarda capturas en tests/shots/)
   Variable opcional: CHROMIUM_PATH (ruta a un Chromium ya instalado).

   Qué comprueba:
   1. tests/pruebas.js en los dos tamaños: en las tres apps, los 8 finales, las 5 personas de «Otras burbujas»,
      los 9 casos reales, «La misma noche en las otras apps», una partida tocando el móvil, otra en modo guiado
      y el menú Vista.
   2. Que durante la partida (en modo guiado) la página no necesita barra de desplazamiento.
   3. Que la página no pide nada a internet (solo se sirven sus propios archivos).
   4. Que dist/una-noche-en-burbuja.html funciona solo, con las fuentes incrustadas. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const SHOTS = process.argv.includes('--shots');
const outDir = path.join(__dirname, 'shots');
if (SHOTS) fs.mkdirSync(outDir, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
const SIZES = [[1366, 768], [1920, 1080]];
let failures = 0;
const ok = (cond, msg) => { console.log(`${cond ? '✅' : '❌'} ${msg}`); if (!cond) failures++; };

(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});

  /* Abre una página servida desde la carpeta del proyecto en http://sim.local/ y corta cualquier otra petición */
  async function open(w, h, file = 'index.html', hash = '') {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    const p = await ctx.newPage();
    p.errs = []; p.outside = [];
    p.on('pageerror', e => p.errs.push(String(e)));
    await p.route('**/*', r => {
      const u = new URL(r.request().url());
      if (u.host !== 'sim.local') { p.outside.push(u.href); return r.abort('blockedbyclient'); }
      const f = path.join(root, decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname));
      if (!f.startsWith(root) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
      return r.fulfill({ contentType: TYPES[path.extname(f)] || 'text/plain', body: fs.readFileSync(f) });
    });
    await p.goto(`http://sim.local/${file}${hash}`);
    return p;
  }
  const shot = async (p, name, full) => { if (SHOTS) { await p.waitForTimeout(400); await p.screenshot({ path: path.join(outDir, name + '.png'), fullPage: !!full }); } };
  /* Pulsa en la página igual que tests/pruebas.js (clic directo en el elemento) */
  const clicks = (p, sels) => p.evaluate(sels => {
    for (const s of sels) {
      if (s === 'modals') { while (document.querySelector('#modal:not([hidden]) [data-pclose]')) document.querySelector('#modal [data-pclose]').click(); continue; }
      const el = document.querySelector(s);
      if (!el) throw new Error('No se pudo pulsar ' + s);
      el.click();
    }
  }, sels);

  /* 1. Pruebas del navegador en los dos tamaños */
  for (const [w, h] of SIZES) {
    const p = await open(w, h, 'index.html', '#pruebas');
    await p.waitForFunction(() => window.__pruebas && window.__pruebas.done, null, { timeout: 10 * 60 * 1000, polling: 500 });
    const r = await p.evaluate(() => window.__pruebas);
    for (const x of r.results) if (!x.ok) console.log(`   ❌ ${x.name}: ${x.info}`);
    ok(r.ok === r.total && r.total >= 31,`${w} × ${h}: ${r.ok} de ${r.total} pruebas del navegador (${r.seconds} s)`);
    ok(!p.errs.length, `${w} × ${h}: sin errores de JavaScript${p.errs.length ? ' · ' + p.errs.join(' | ') : ''}`);
    ok(!p.outside.length, `${w} × ${h}: sin peticiones a internet${p.outside.length ? ' · ' + p.outside.join(', ') : ''}`);
    await p.context().close();
  }

  /* 2. Partida en cada app: sin barra de desplazamiento y capturas */
  for (const [w, h] of SIZES) {
    for (const app of ['texto', 'fotos', 'clips']) {
      const p = await open(w, h);
      if (app === 'texto') await shot(p, `${w}-inicio`);
      /* Modo guiado (el de por defecto): se saltan la presentación y las explicaciones del registro (edad, intereses y cuenta), se elige una acción y se mira su explicación */
      const skip = async () => { if (await p.$('.deck [data-tskip]')) await clicks(p, ['.deck [data-tskip]']); };
      await clicks(p, [`[data-app="${app}"]`, '[data-preset="recomendada"]', '[data-vw="guide"][data-v="1"]', '[data-start]']);
      await skip(); await clicks(p, ['.deck [data-onb="A"]']); await skip();
      await clicks(p, ['.deck [data-rand]', '.deck [data-onbnext]']); await skip();
      await clicks(p, ['.deck [data-onb="A"]']); await skip();
      await clicks(p, ['modals']); await skip();
      const act = await p.$('.deck [data-act]');
      if (act) await clicks(p, ['.deck [data-act]']);
      const over = await p.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
      ok(over <= 2, `${w} × ${h} · ${app}: la partida cabe sin desplazar la página${over > 2 ? ` (sobran ${over} px)` : ''}`);
      await shot(p, `${w}-${app}-partida`);
      if (await p.$('.deck [data-tnext]')) { await clicks(p, ['.deck [data-tnext]']); await shot(p, `${w}-${app}-guiado`); }
      for (let i = 0; i < 120 && !(await p.$('.lock')); i++) {
        await clicks(p, ['modals']);
        if (await p.$('.lock')) break;
        if (await p.$('.deck [data-tnext]')) await clicks(p, ['.deck [data-tnext]']);
        else if (await p.$('.deck [data-next]')) await clicks(p, ['.deck [data-next]']);
        else if (await p.$('.deck [data-skip]')) await clicks(p, ['.deck [data-skip]']);
        else await clicks(p, ['.deck [data-act]']);
      }
      await clicks(p, ['modals', '.deck [data-next]']);
      ok(!!(await p.$('.hero h1')) && !p.errs.length, `${w} × ${h} · ${app}: llega al informe sin errores${p.errs.length ? ' · ' + p.errs.join(' | ') : ''}`);
      await shot(p, `${w}-${app}-informe`, true);
      await p.context().close();
    }
  }

  /* 3. Archivo único para compartir */
  const dist = path.join(root, 'dist', 'una-noche-en-burbuja.html');
  if (!fs.existsSync(dist)) ok(false, 'Falta dist/una-noche-en-burbuja.html: ejecuta npm run build');
  else {
    const p = await open(1366, 768, 'dist/una-noche-en-burbuja.html');
    await p.evaluate(() => document.fonts.ready);
    const r = await p.evaluate(() => ({ app: !!document.querySelector('[data-start]'), fonts: [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/"/g, '')) }));
    ok(r.app && !p.errs.length, 'dist: el archivo único abre la pantalla de inicio sin errores');
    ok(r.fonts.includes('Inter') && r.fonts.includes('Manrope'), 'dist: las fuentes Inter y Manrope van incrustadas');
    ok(!p.outside.length, `dist: sin peticiones a internet${p.outside.length ? ' · ' + p.outside.join(', ') : ''}`);
    await p.context().close();
  }

  await browser.close();
  console.log(failures ? `\n❌ ${failures} comprobaciones fallan` : '\n✅ Todo correcto');
  process.exit(failures ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
