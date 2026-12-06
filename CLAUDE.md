# CLAUDE.md · Una noche en Burbuja

Simulación educativa de redes sociales para proyectar en clase (Digitalización, ESO): una empresa inventada, Burbuja, con tres apps (texto, fotos y vídeos cortos). Página estática: HTML + CSS + JavaScript sin dependencias, y debe seguir abriéndose con doble clic (`file://`), así que **nada de módulos ES ni `fetch`**: solo `<script>` clásicos. Interfaz y contenido en español de España. Licencia CC BY-SA 4.0 (`LICENSE.md`), autoría de Juan Antonio Ortiz Martín.

## Comandos

- Abrir: `index.html` en el navegador, o `python3 -m http.server 8000`.
- Pruebas sin instalar nada: `index.html#pruebas` (`app.js` carga `tests/pruebas.js` solo con ese ancla; el resultado sale en pantalla, en el título de la pestaña y en `window.__pruebas`).
- Pruebas con Node: `npm install && npx playwright install chromium && npm test` (`npm run shots` guarda capturas en `tests/shots/`). Deben pasar siempre, en las tres apps: 8 finales, las 5 personas de «Otras burbujas» con su final esperado, 9 casos reales y 3 tarjetas de «Otras apps» en el informe, toques directos en el móvil y una partida completa en modo guiado, con los paneles vacíos hasta crear la cuenta y el registro explicado (31 pruebas en total; las demás se juegan en modo libre). También el menú Vista, dos tamaños de pantalla (1366 × 768 y 1920 × 1080) sin desplazar la página, ninguna petición a internet y el archivo único de `dist/`.
- Compartir: `python3 tools/build.py` (o `npm run build`) regenera `fonts/fonts.js` y `dist/una-noche-en-burbuja.html`. Ejecútalo después de cada cambio.

## Arquitectura

- `index.html`: cabecera (`#topbar`, con el menú Vista `#viewmenu`), `#app` (se reconstruye entero en cada `render()`) y `#modal`. Estilos en varios bloques `<style>`; los del final («v3», «v4», «v5», tres apps, «Acerca de» e impresión) sobrescriben a los anteriores. Los degradados SVG `#bb`, `#bbf` y `#bbc` (uno por app) se reutilizan con `url(#…)`. Carga `fonts/fonts.js`, `data.js` y `app.js`.
- `fonts/fonts.js`: lo genera `tools/build.py` y no se edita a mano. Incrusta Inter y Manrope (OFL) como datos, porque con `file://` el navegador no carga archivos de fuentes.
- `data.js`: `window.DATA = { CATS, SAFE, INTERESTS, P, FILL, PROFILES, ZOOM, BEATS, PAUSES, ENDINGS, LAW, CASES, DTYPES, MODS, PRESETS, PERSONAS, APPS, TOUR }`. Solo datos. `TOUR` guarda los textos del modo guiado; `DTYPES[*].pl` explica cada tipo de dato en plural («lo que supone sin preguntaros»).
- `app.js`: todo dentro de un bloque `{ … }`. Estado único `S` (partida) y `S0` (pantalla de inicio); `VW` guarda la vista, solo en memoria. Cada cambio llama a `render()`, que conserva el scroll del feed y de los paneles (`.xa`, `.xe`) y termina con `afterRender()`. Eventos por delegación con atributos `data-*` en un listener de `click` y otro de `keydown`. `VERSION` es la versión que sale en «Acerca de» (`aboutHTML()`).
- Solo hay **modo proyección** (antes existía un modo individual; se quitó a propósito).

### Flujo

`fresh()` → onboarding (`ageChoice`, `interestsChoice`, `termsChoice`, `manageChoice`, `finishOnboarding`) → pausa `p1` → `startBeat(i)` para cada momento aplicable → `doAct(a)` / `skipBeat()` → `proceed()` (pausa `pauseAfter`) → `advance()` → … → `toMorning()` → `toEnd()` (calcula `S.others` y `S.cross`) → `endHTML()`. «Reiniciar» a mitad de partida pide confirmación (`confirmHTML()`), y el navegador avisa si se cierra la pestaña (`beforeunload`).

- `applicable(b)`: un momento `opt: true` solo se juega si `S.sel[b.id]`; `only: "late"` solo si la cuenta se quedó despierta.
- `S.phase`: `onb-*` (`onb-age`, `onb-int`, `onb-terms`, `onb-manage` y `onb-ok`, la cuenta ya creada antes de la pausa `p1`), `beat`, `fb` (tras una acción `terminal`), `morning`.
- La cuenta existe cuando se han decidido los permisos (`acct()`, es decir, `S.datos != null`). Antes, `traits()`, `segments()`, `scores()` y `sharedList()` solo devuelven lo que ya se sabe (la edad, si se ha declarado: `ageKnown()`; y los intereses en cuanto se eligen: `S.f.ints`), y los paneles dicen «Todavía…».
- `S.view` según el `kind` del momento: `feed`, `chat`, `dm`, `login`, `policy`, `story`, `oauth`, `anon`.
- `endingId()` decide el final en este orden: ilegal, ruido, altavoz, espectador, libro, scroll, critica, mixto.
- Los toasts del móvil son solo avisos de la app; la respuesta a cada acción (`S.fb`) se muestra en el panel de decisiones.
- En modo guiado, `doAct()` abre la explicación (`startTour()`) y `skipBeat()` sin haber actuado pasa a `S.phase = "fb"` con `S.skipped`, para explicar también el pasar de largo; el último paso llama a `proceed()`.

### Algoritmo y expediente

- Pesos por categoría `S.w` (base `BASEW`). Probabilidad = `w^exp` normalizado (`probs()`; `exp` depende de la app: 1,6 en Burbuja). `applyFx()` y `addFillers()` aplican los multiplicadores, los sesgos y el aprendizaje pasivo de la app. `setLesson()` guarda la «última lección» que pinta `algoPanel()`.
- `addData(texto, señales, tipo)` añade `{ c: hora, d: texto, t: tipo }`; el texto usa `→` para separar dato y deducción. `traits()`, `segments()`, `scores()` calculan perfil, segmentos y puntuaciones. `DEV`/`devRows()` leen datos reales del dispositivo (solo se muestran).

### Otras burbujas

`othersData()` simula cada persona de `PERSONAS` con los mismos momentos de la partida: cambia `S` temporalmente, silencia `render()` con `MUTE`, usa un generador aleatorio con semilla (`seeded`) para que el resultado sea estable y restaura todo al terminar. `summarize()` resume cada burbuja; `othersHTML()` pinta tarjetas y tabla.

### Casos reales

`CASES` en `data.js`, enlazados a un momento por `beat`. Tras decidir en ese momento aparece un aviso («📰 Esto pasó de verdad…») sin destriparlo; las tarjetas completas salen todas juntas al final del informe (`casesHTML()`), ordenadas por la hora de la noche, con cifras para adivinar, lo que decidió la clase, la respuesta de la empresa, una pregunta y las fuentes enlazadas.

### Acciones (`acts` de cada momento)

Campos: `k` (clave única en el momento), `type` (lo que se pulsa en el móvil; enlaza con `data-type`), `t` (texto; `{handle}` se sustituye), `tag` (`dano`, `engancha`, `piensa`, `cuida`, `riesgo`, `expone`, `neutro`), `fx`, `set`, `unlock` / `needs` / `hideIf`, `open` (`login`, `zoom`, `face`, `audience`, `oauth`), `terminal`, `mine`, `fb` y `fbMinor`, `algo`, `data` y `dt`. `skip` es la acción de pasar de largo.

### Añadir un momento

1. Añádelo a `BEATS` en orden de `clock` (minutos desde las 18:00), con `opt: true` y `mod` si es opcional.
2. Si necesita una vista nueva: función `xxxView()`, rama en `phoneHTML()` y entrada en el mapa de vistas de `startBeat()`. Si es de feed, comprueba cómo se ve en `feedView_fotos()` y `feedView_clips()`, y añade textos propios en `APPS[app].beats` si hace falta.
3. Revisa `endingId()`, `lawCards()`, `lockHTML()`, `martaLock()` y los planes de `PERSONAS`.
4. Añade su plan en `RUNS` de `tests/pruebas.js`, abre `index.html#pruebas` y regenera `dist/` con `python3 tools/build.py`.

## Tres apps: Burbuja, Burbuja Fotos y Burbuja Clips

Una misma empresa inventada con tres apps. Comparten el motor (`S`, algoritmo, expediente, finales), los paneles, las pausas, el informe y las pruebas; cambian las vistas del feed, algunos textos y el algoritmo.

- `APPS` en `data.js`: `name`, `tag`, `like` (referencia para docentes, «al estilo de…»), `color` y `color2`, `desc`, `algo` (`exp`, `mult` por tipo de acción, `bias` por categoría, `passive`, `fill`, `min`), `signals` y `how` (se explican en el panel del algoritmo), `feedWord` y `beats` (textos por momento).
- `S.app` (o `S0.app` en el inicio). `appId()` y `APP()` dan la app activa. `BEATS = beatsFor(app)` mezcla `APPS[app].beats` sobre `D.BEATS`: solo cambian textos; `k`, `set`, efectos y finales son los mismos, así que los 8 finales y las personas valen para las tres.
- Vistas: `feedView()` elige entre `feedView_texto()`, `feedView_fotos()` (historias arriba, foto cuadrada, `postHTML_fotos()`) y `feedView_clips()` (vídeo vertical a pantalla completa, `postHTML_clips()`, pantalla `cdark`). Usan los mismos `data-type` y `data-sheet`, así que las acciones y las hojas funcionan igual. El resto de vistas son compartidas y usan `appWord()`, `appLogo()` y `logoHTML()`. `phoneHTML()` añade la clase `app-<id>`.
- Inicio: paso «¿Qué app usáis más?» (`.appc[data-app]`) y móvil de muestra `demoPhone(app)`.
- Informe: `crossData()` repite las decisiones de la clase (`S.plan`) en las otras dos apps con `simulate(plan, sel, app)`, con semilla, y restaura `BEATS`. `crossHTML()` pinta la sección `#otrasapps`.
- Pesos y cifras inventados. Sin logos, colores ni nombres de redes reales.

## Foco en los cambios

Antes de cada acción, `mark(origen, tipo)` guarda en `S.pre` una foto de los paneles (`panelSnap()`); el tipo es `"act"` (una decisión) o `"advance"` (lo que cambia al seguir bajando). En el siguiente `render()`, `diffSnap()` la compara con la nueva y deja el resultado en `S.chg` (con `S.chg.kind`). Con eso:
- `sumHTML()` pinta arriba de cada panel «Qué ha cambiado», con chips (`data-goto`) que llevan a cada sección. Solo en modo libre.
- Las secciones (`data-xs="a-…"` / `"e-…"`) que cambian llevan la clase `hot` y una etiqueta «Cambia» o «Nuevo»; el resto se atenúa mientras `VW.focus` esté activo.
- `afterRender()` anima las barras (`data-to`) y los contadores (`data-ct`), baja cada panel hasta su primer cambio y desplaza el panel de decisiones hasta la respuesta. `lookHint()` añade «👉 Mirad…» bajo la respuesta (solo en modo libre).
- Respeta `prefers-reduced-motion` (`reduceMotion()`).

## Modo guiado

Activado por defecto (`VW.guide`). `guided()` = `VW.guide && !MUTE && S.screen === "play"`, así que `simulate()`, `othersData()` y `crossData()` no cambian.

- **Presentación:** al empezar la partida, antes de crear la cuenta, `introNow()` (en `data-start` y `data-again`) abre `S.tour = { kind: "intro" }` con los pasos de `introSteps()` (`TOUR.intro`: zonas `p` móvil, `d` decisiones, `a` algoritmo, `e` expediente). Si el modo guiado se activa a mitad de partida, sale al llegar al siguiente momento con los textos `later`. Al terminar o saltarla, `S.introDone`; si se vio entera, `S.introFull` y se omiten las frases de primera vez (`TOUR.first`).
- **Registro:** `ageChoice()`, `interestsChoice()` y `finishOnboarding()` también abren la explicación, con su «Qué pasa» en `TOUR.onb` (`intereses` lleva `{ints}`). Elegir los intereses es una decisión más: apunta «Intereses declarados» y los grupos para anunciantes, con moda sube «Cuerpo y apariencia», y el algoritmo cuenta qué pone dentro de «Tus intereses» (`S.chg.algo.ints`, `S.lesson.ints`). Los pesos finales no cambian: solo el momento en que se apunta cada cosa. Tras los permisos, la fase es `onb-ok` y `endTour()` abre la pausa `p1` (en modo libre sale directamente).
- **Tras cada decisión:** `startTour()` abre `S.tour = { kind: "act", i, steps, fresh }`; `render()` calcula `steps` con `tourSteps()` a partir de `S.chg`: siempre `pasa`, y `algo` / `exp` solo si cambia algo y el panel está visible (`VW.show`). `tourGo(±1)`, `endTour(seguir)` y `replayTour()` (con `S.lastTour`) mueven la explicación.
- **Explicaciones:** `explainPasa()`, `explainAlgo()` y `explainExp()` generan frases cortas desde `S.chg`, `S.lesson`, `D.CATS` y `D.DTYPES`. Las explicaciones de primera vez (`TOUR.first`, tipos de dato) se dan una sola vez (`firstTime()`, `S.told`). `narratorHTML()` las pinta en el panel de decisiones con la barra de pasos (`tourBarHTML()`); `whileHTML()` resume lo que cambió al seguir bajando.
- **Foco:** `playHTML()` pone en `.stage` las clases `tour t-<zona>` (o `decide`), `zlit` / `zdim` en las zonas y `inert` en el móvil y en lo atenuado. El panel del paso se agranda solo mientras dura (`gridCols(arr, boost)`, `rowsTpl(split)`), sin tocar `VW`. `animOn()` usa `CUR_SIDE` para animar cada panel en su paso.
- **Mandos:** `data-tnext`, `data-tprev`, `data-tskip`, `data-treplay` y `data-tpanel` (lleva al panel). Teclado: Intro / → / AvPág avanzan, ← / RePág / Retroceso vuelven, Esc salta; las letras no hacen nada durante la explicación.
- **Lo esencial:** `algoPanel()` y `expPanel()` enseñan solo las secciones de `CORE` y las que cambian (salvo `NOHOT`); el resto sale con `VW.detail` («Ver todos los detalles», `moreBtn()`) o al ampliar. Vale en los dos modos.

## Vista: tamaños y disposición

- `VW` (de `VW0`, solo en memoria; no se guarda nada): `guide` (modo guiado; también en el paso 4 del inicio, «¿Cómo lo jugáis?»), `detail` (todos los detalles en los paneles), `focus`, `theme` (`data-theme` en `<html>`), `fs` (tamaño del texto), `arr` (`auto`, `columna`, `fila`), `show` (algoritmo y expediente visibles), `preset` (diseños de `LAYOUTS`: `equilibrado`, `movil`, `expediente`, `paneles`) y `zoomp` (panel ampliado con `data-zoomp`).
- `playHTML()` monta el escenario con `grid-template-columns` en línea (`gridCols()`) y las variables `--pz` (zoom del móvil), `--fs` y `--sh` (alto del escenario). `arrNow()` elige la disposición: `fila` desde 1680 px, `columna` por debajo y apilado (clase `apil`) por debajo de 1100 px.
- Separadores `role="separator"` (`sepHTML()`, `data-sep`: `p:d`, `d:a`, `a:e`, `d:x` y `split`): se arrastran con el puntero (`sepMove()`) o se mueven con las flechas.
- El menú Vista (`viewMenuHTML()`) usa botones `data-vw`.

## Compartir

- `tools/build.py` (Python 3, sin dependencias) genera `fonts/fonts.js` y `dist/una-noche-en-burbuja.html`, que incrusta todos los `<script src>`. Ese archivo único se puede mandar o subir a cualquier sitio y abre con doble clic.
- Publicado en GitHub: repositorio `Jaortizmartin/una-noche-en-burbuja` (público) y web en GitHub Pages (`https://jaortizmartin.github.io/una-noche-en-burbuja/`, rama `main`, carpeta raíz). Juan Antonio sube los cambios desde la web de GitHub. El archivo único va como adjunto de cada release (`vX.Y.Z`, igual que `VERSION`), y el README enlaza a `releases/latest/download/una-noche-en-burbuja.html`.
- «Acerca de» (`data-about`) explica autoría, licencia, privacidad (incluido que GitHub Pages registra la IP de quien visita la web) y cómo compartirlo. El informe tiene «Imprimir o guardar en PDF» (`data-print`) y estilos `@media print`.

## Normas del proyecto

- **No inventar hechos reales.** Normas y casos (`CASES`) deben estar comprobados con fuentes públicas enlazadas. Si un dato no se puede comprobar, no se pone. Incluir la versión de la empresa cuando la dio.
- **Todo lo de la simulación es ficticio:** personas, cuentas, ciudad (Vallehondo), apps (QuizZone, secreto.app) y cifras.
- **Protección de menores:** el montaje de Marta es humillante pero nunca sexual, y está difuminado. El caso de Almendralejo se cuenta sin mostrar nada. No añadir contenido sexual, autolesiones ni violencia gráfica.
- **Privacidad:** la página no puede guardar ni enviar nada (sin `localStorage`, sin `fetch`, sin analítica). Los datos del dispositivo solo se muestran.
- **Estilo de texto:** español de España, frases cortas. La clase se trata de «vosotros»; la cuenta del juego, en tercera persona en el informe. Números con punto de millar (`nf()`), porcentajes con espacio («25 %»).
- **Accesibilidad:** botones reales (`<button type="button">`), objetivos táctiles de 32–44 px, contraste suficiente en modo claro y oscuro (`light-dark()`). Ojo con las hojas y tarjetas blancas encima de pantallas oscuras (Clips, historias): necesitan texto oscuro.
- **Marcas:** las apps siguen patrones del género, pero sin logos, colores ni nombres de redes reales. Solo el campo `like` de `APPS` dice «al estilo de…», como referencia para docentes.
- **Compartir:** después de cualquier cambio, `index.html#pruebas` y `python3 tools/build.py`, para que `dist/` no se quede atrás.
