# Una noche en Burbuja

Simulación educativa de redes sociales para Digitalización y TIC (ESO), pensada para **proyectar en clase**. Toda la clase maneja la misma cuenta durante una noche, de las 18:30 a la mañana siguiente: vota cada decisión (teclas A–L) o sale alguien a tocar el móvil. Al lado se ven siempre el algoritmo, que aprende de cada gesto, y el expediente, que crece con lo que hacéis, lo que la empresa deduce y lo que otras personas dan de vosotros.

**Modo guiado (por defecto).** Al empezar, antes de crear la cuenta, una presentación de cuatro pasos enseña las zonas de la pantalla; el algoritmo y el expediente todavía están vacíos y se van llenando solo con lo que les dais. Después, cada decisión (también la edad, los intereses y los permisos del registro) se cuenta en orden y con frases cortas: **① Decidís → ② Qué pasa → ③ El algoritmo → ④ El expediente**. En cada paso se ilumina una sola zona, el resto se atenúa y no se puede tocar, y el panel de decisiones explica lo que ha cambiado. Se avanza con Intro o «Siguiente», se vuelve con «Atrás» y se salta con Esc. En el **modo libre** se ve todo a la vez, y los paneles resaltan lo que ha cambiado. El modo se elige en la pantalla de inicio o en el menú Vista.

Burbuja es una empresa inventada con **tres apps**, cada una con su interfaz y su algoritmo:

| App | Estilo | Lo que más pesa en su algoritmo |
|---|---|---|
| **Burbuja** | Texto y debates | Responder y citar; un «me gusta» pesa poco |
| **Burbuja Fotos** | Fotos e historias | Enviar por privado y guardar; empuja la apariencia y las compras |
| **Burbuja Clips** | Vídeos cortos a pantalla completa | Ver el vídeo entero o volver a verlo; aprende aunque no toquéis nada |

Los momentos, los finales y el informe son los mismos en las tres. El informe tiene 8 finales posibles, decisiones, la otra cara (Marta), lupa legal, expediente, huella digital, **otras burbujas** (cinco personas inventadas que juegan los mismos momentos con otras decisiones), **la misma noche en las otras apps** (vuestras decisiones repetidas en las otras dos) y, para cerrar, **Esto pasó de verdad**: nueve casos reales comprobados.

Todo lo de la simulación es inventado: personas, cuentas, ciudad, apps y cifras. Las apps siguen patrones comunes de las redes sociales, pero no reproducen ninguna red real ni usan sus marcas. Las normas citadas y los casos reales son reales; sus fuentes están enlazadas en cada tarjeta y al final de este archivo.

## Jugar online y descargar

- **Jugar online**, sin instalar nada: <https://jaortizmartin.github.io/una-noche-en-burbuja/>
- **Descargar el archivo único** (última versión, se abre con doble clic y sin internet): [una-noche-en-burbuja.html](https://github.com/Jaortizmartin/una-noche-en-burbuja/releases/latest/download/una-noche-en-burbuja.html)
- **Descargar todo el proyecto**, para adaptarlo: botón «Code → Download ZIP» en <https://github.com/Jaortizmartin/una-noche-en-burbuja>
- **Privacidad:** la página no guarda ni envía nada, pero la versión online está alojada en GitHub Pages y, como cualquier alojamiento web, GitHub [registra la dirección IP](https://docs.github.com/es/pages/getting-started-with-github-pages/about-github-pages) de quien la visita. Para clase sin conexión, usad el archivo único.

## Cómo abrirlo

- **Lo más fácil:** doble clic en `index.html`. Funciona sin conexión.
- **Para compartirlo:** `dist/una-noche-en-burbuja.html` es un único archivo con todo dentro (estilos, fuentes, datos y lógica). Se puede mandar por correo, subir a Classroom, Moodle o Drive, o llevar en un USB, y se abre con doble clic, sin internet.
- **Con un servidor local** (recomendable si lo vas a editar): `python3 -m http.server 8000` y abre `http://localhost:8000`.
- Las fuentes Inter y Manrope van incrustadas, así que se ven igual sin internet. Solo los enlaces de las fuentes de los casos necesitan conexión.

## Partidas

- **Esencial (8 momentos, unos 30 min):** pelea, bulo, estafa, foto con IA, montaje de Marta, privacidad y racha.
- **Recomendada (12, unos 40 min):** añade historia con ubicación y filtro facial, test viral, etiqueta de Nico y mensajes anónimos.
- **Completa (16, unos 50 min):** añade el primer vídeo, la notificación gancho, la publicidad disfrazada y el skatepark.
- Se pueden activar o quitar momentos sueltos en la pantalla de inicio.

Para proyectar: botón «Pantalla completa». En el menú **Vista** de la cabecera hay diseños rápidos («Expediente grande», «Foco en el móvil»…), paneles en columna o en fila, ocultar el algoritmo o el expediente, tamaño del texto, tema claro u oscuro y los interruptores «Modo guiado», «Ver todos los detalles» y «Foco en los cambios». Los paneles enseñan por defecto **lo esencial** y lo que acaba de cambiar; «Ver todos los detalles» (en el menú o al pie de cada panel) muestra el resto: lo que más pesa en cada app, el historial, el registro de datos y tu dispositivo (y, en modo guiado, la última lección, que ya cuenta la explicación). Los separadores entre las cajas se arrastran con el ratón o se mueven con las flechas del teclado, y cada panel tiene un botón «Ampliar» para verlo a pantalla grande. Probado a 1366 × 768 y a 1920 × 1080: todo cabe sin desplazar la página. Nada de esto se guarda al cerrar.

## Estructura

```
index.html        Página y estilos (varios bloques <style>; los últimos sobrescriben a los anteriores)
data.js           Contenido: apps, cuentas, publicaciones, momentos, pausas, finales, leyes, casos reales y personas
app.js            Lógica: estado, algoritmo, expediente, vistas del móvil de cada app, paneles, vista, simulaciones e informe
fonts/            Inter y Manrope (licencia OFL) y fonts.js, que las incrusta para que funcionen con doble clic
dist/             una-noche-en-burbuja.html: el archivo único para compartir (lo genera tools/build.py)
tools/build.py    Genera fonts/fonts.js y el archivo único (Python 3, sin instalar nada)
tests/pruebas.js  Pruebas en el propio navegador: abre index.html#pruebas
tests/run.js      Las mismas pruebas con Playwright, a 1366 × 768 y 1920 × 1080, más el archivo único
LICENSE.md        Licencia CC BY-SA 4.0
CLAUDE.md         Guía técnica para trabajar el proyecto con Claude Code
```

## Editar el contenido

Casi todo se cambia en `data.js`, sin tocar la lógica:

- **Textos de un momento:** busca su `id` en `BEATS` (por ejemplo `"montaje"`) y cambia `title`, `intro` o el texto `t` de cada acción.
- **Efectos de una acción:** `fx` (pesos del algoritmo `w`, `tiempo`, `enfado`, `bien`, seguidores `seg`, `likes`, `harm`, `crit`…) y `set` (marcas que deciden el final).
- **Lo que apunta el expediente:** `data` (usa `→` para separar el dato de lo que deduce) y `dt` (tipo: `declarado`, `observado`, `deducido`, `red`, `bio`, `dispositivo`).
- **Casos reales:** `CASES` (cada uno con su momento `beat`, cifra `fig`, texto, respuesta de la empresa `resp`, pregunta `q` y fuentes `src`).
- **Otras burbujas:** `PERSONAS` (decisiones de cada persona por momento).
- **Lupa legal:** `LAW`. **Finales:** `ENDINGS`. **Pausas:** `PAUSES`. **Partidas:** `PRESETS` y `MODS`.
- **Las tres apps:** `APPS` (nombre, colores, descripción, pesos del algoritmo `algo`, señales que se explican en el panel `signals` y textos propios de cada momento `beats`, que se mezclan sobre `BEATS` sin cambiar sus efectos).

Después de cambiar algo, abre `index.html#pruebas` para comprobar que todos los finales siguen siendo alcanzables en las tres apps, y ejecuta `python3 tools/build.py` para regenerar el archivo único de `dist/`.

## Pruebas

- **Sin instalar nada:** abre `index.html#pruebas`. En un minuto, más o menos, recorre en las tres apps los 8 finales, las 5 personas de «Otras burbujas», los 9 casos reales, «La misma noche en las otras apps», una partida tocando directamente el móvil y una partida completa en modo guiado (paneles vacíos antes de crear la cuenta, presentación, registro explicado, orden de los pasos, zonas bloqueadas, teclado y explicaciones sin errores), y prueba el menú Vista. Son 31 pruebas; el resultado sale en pantalla y en el título de la pestaña.
- **Con Node:** `npm install && npx playwright install chromium && npm test`. Hace lo mismo a 1366 × 768 y a 1920 × 1080, comprueba que la partida cabe sin desplazar la página y que no se pide nada a internet, y abre el archivo único. `npm run shots` guarda además capturas en `tests/shots/`.

## Trabajar con Claude Code

```
cd una-noche-en-burbuja
git init && git add . && git commit -m "Burbuja v5"   # opcional, pero recomendable
claude
```

Claude Code leerá `CLAUDE.md` al empezar.

## Licencia

**Una noche en Burbuja** © 2026 Juan Antonio Ortiz Martín, con licencia [Creative Commons Reconocimiento-CompartirIgual 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es) (CC BY-SA 4.0). Podéis usarlo, copiarlo, adaptarlo y compartirlo, también fuera del aula, citando la autoría y compartiendo las versiones adaptadas con la misma licencia. Las fuentes Inter y Manrope tienen licencia SIL Open Font License 1.1 (`fonts/OFL.txt`). Más detalles en `LICENSE.md`.

## Protección de datos

- La página no pide nombres, no usa cuentas, no tiene cookies ni almacenamiento local y no envía nada. Al cerrarla, se borra todo.
- El expediente se construye con lo que pasa en la simulación, más dos cosas reales que se quedan en la página: el tiempo que se tarda en reaccionar y algunos datos técnicos del ordenador (sistema, navegador, pantalla, idioma, zona horaria, núcleos y batería si el navegador la da), que salen en «Tu dispositivo» con «Ver todos los detalles». Sirven para enseñar que cualquier web los lee sin pedir permiso.
- Los enlaces de las fuentes abren webs externas en otra pestaña; la página no les manda ningún dato.

## Fuentes de los casos reales (comprobadas en diciembre de 2026)

1. **Pesos del algoritmo (Facebook 2017–2021, X 2023):** [Nieman Lab sobre The Washington Post](https://niemanlab.org/2021/10/more-internal-documents-show-how-facebooks-algorithm-prioritized-anger-and-posts-that-triggered-it) · [README del código de X](https://github.com/twitter/the-algorithm-ml/blob/main/projects/home/recap/README.md) · [CDT](https://cdt.org/insights/birds-eye-view-the-limits-of-twitters-algorithm-release/)
2. **Cambridge Analytica:** [El Tiempo](https://www.eltiempo.com/tecnosfera/facebook-dice-que-cambridge-analytica-obtuvo-87-millones-de-datos-201238) · [Amnistía Internacional](https://www.es.amnesty.org/en-que-estamos/blog/historia/articulo/el-gran-hackeo-cambridge-analytica-es-solo-la-punta-del-iceberg/)
3. **Instagram e imagen corporal:** [WSJ en la documentación del Congreso de EE. UU.](https://docs.house.gov/meetings/IF/IF00/20210913/114039/HMKP-117-IF00-20210913-SD129.pdf) · [Respuesta de Meta](https://about.fb.com/news/2021/09/research-teen-well-being-and-instagram/)
4. **Clearview AI:** [Jurist](https://www.jurist.org/news/2024/09/netherlands-data-protection-authority-fines-us-ai-company-30-5-million-euros-over-facial-recognition-database) · [Forbes Argentina](https://www.forbesargentina.com/innovacion/multa-30-millones-escandalo-detras-base-datos-ilegal-rostros-n58909/amp)
5. **Foto falsa del Pentágono:** [Chequeado](https://chequeado.com/?p=64602) · [BioBioChile](https://www.biobiochile.cl/noticias/ciencia-y-tecnologia/pc-e-internet/2023/05/30/como-una-foto-creada-con-ia-sobre-ataque-al-pentagono-puso-en-jaque-a-twitter-y-golpeo-los-mercados.shtml)
6. **Almendralejo:** [Poder Judicial](https://www.poderjudicial.es/cgpj/es/Poder-Judicial/Noticias-Judiciales/Imponen-la-medida-de-libertad-vigilada-durante-un-ano-a-los-15-menores-acusados-de-manipular-y-difundir-imagenes-de-menores-desnudas-en-Badajoz) · [elDiario.es sobre la multa de la AEPD](https://www.eldiario.es/tecnologia/multa-2-000-euros-padres-menor-creo-imagen-companera-desnuda-inteligencia-artificial_1_12746015.html)
7. **Facebook Australia (2017):** [MIT Technology Review](https://www.technologyreview.com/2017/05/01/105987/is-facebook-targeting-ads-at-sad-teens/) · [Respuesta de Facebook](https://about.fb.com/news/h/comments-on-research-and-ad-targeting/)
8. **NGL:** [FTC](https://www.ftc.gov/node/85806) · [TechCrunch](https://techcrunch.com/2024/07/09/ftc-bans-ngl-from-offering-its-anonymous-social-app-to-minors)
9. **TikTok y los 260 vídeos:** [NPR](https://www.npr.org/2024/10/11/g-s1-27676/tiktok-redacted-documents-in-teen-safety-lawsuit-revealed) · [ABC News](https://abcnews.go.com/US/wireStory/tiktok-aware-risks-kids-teens-face-platform-legal-114739158)

Normas citadas (textos consolidados en el BOE y en EUR-Lex): Reglamento General de Protección de Datos (arts. 7, 9, 13, 15, 17 y 21), Reglamento de Servicios Digitales (art. 28), Reglamento europeo de IA (art. 50), Código Penal (arts. 172 ter, 173, 205 y 209), Ley Orgánica 5/2000 de responsabilidad penal de los menores, Ley Orgánica 1/1982 y Ley Orgánica 1/1996 (art. 4).

La lupa legal es información general con fines educativos, no asesoramiento jurídico. Conviene revisar normas y casos antes de cada curso.
