/* Burbuja v4 · contenido de la simulación. Todo es inventado: personas, cuentas, ciudad y cifras. */
window.DATA = (() => {
  const CATS = {
    interes:   { label: "Tus intereses",       color: "#2B8FD6" },
    amigos:    { label: "Amistades",           color: "#2F9E62" },
    fiable:    { label: "Información fiable",  color: "#1F5FC4" },
    polemica:  { label: "Polémica y peleas",   color: "#E5484D" },
    bulo:      { label: "Bulos y rumores",     color: "#B4236F" },
    compras:   { label: "Compras y anuncios",  color: "#D98A00" },
    apariencia:{ label: "Cuerpo y apariencia", color: "#E06A9A" }
  };
  const SAFE = ["interes", "amigos", "fiable"];

  const INTERESTS = [
    { id: "musica",  label: "Música",          em: "🎵" },
    { id: "deporte", label: "Deporte",         em: "🏀" },
    { id: "juegos",  label: "Videojuegos",     em: "🎮" },
    { id: "ciencia", label: "Ciencia",         em: "🔬" },
    { id: "animales",label: "Animales",        em: "🐾" },
    { id: "moda",    label: "Moda y belleza",  em: "💄" },
    { id: "humor",   label: "Humor",           em: "😂" },
    { id: "series",  label: "Series y cine",   em: "🎬" }
  ];

  /* Cuentas. badge: "paid" = Burbuja+ (se compra), "inst" = institución verificada */
  const P = {
    "sofi.beats":        { n: "Sofi",                  c: "#7A5AF8", f: "48,1 mil" },
    "radio.indie.vh":    { n: "Radio Indie VH",        c: "#0E9384", f: "6.204" },
    "pau_hoops":         { n: "Pau Hoops",             c: "#EF6820", f: "212 mil" },
    "club_vallehondo":   { n: "Club Baloncesto Vallehondo", c: "#1570EF", f: "3.980" },
    "kai.plays":         { n: "Kai",                   c: "#6938EF", f: "730 mil", badge: "paid" },
    "pixelnews":         { n: "Pixel News",            c: "#475467", f: "88 mil" },
    "ciencia.express":   { n: "Ciencia Express",       c: "#0BA5EC", f: "301 mil" },
    "dra.celia":         { n: "Dra. Celia · neurociencia", c: "#12B76A", f: "156 mil" },
    "patitas_rescate":   { n: "Patitas Rescate VH",    c: "#F79009", f: "21,7 mil" },
    "gatos_dormidos":    { n: "Gatos Dormidos",        c: "#875BF7", f: "1,1 M" },
    "moda.lu":           { n: "Lu",                    c: "#EE46BC", f: "97 mil" },
    "vintage.vh":        { n: "Vintage Vallehondo",    c: "#B54708", f: "4.410" },
    "risas.vh":          { n: "Risas VH",              c: "#FDB022", f: "64 mil" },
    "memes_insti":       { n: "Memes de insti",        c: "#2E90FA", f: "402 mil" },
    "seriefilia":        { n: "Seriefilia",            c: "#D92D20", f: "143 mil" },
    "cine_vh":           { n: "Cine de verano VH",     c: "#039855", f: "2.871" },
    "dax_oficial":       { n: "DAX",                   c: "#101828", f: "1,2 M", badge: "paid" },
    "lauravibes":        { n: "Laura Vibes",           c: "#F04438", f: "890 mil", badge: "paid" },
    "opinion_sin_filtro":{ n: "Opinión sin filtro",    c: "#667085", f: "51 mil", badge: "paid" },
    "drama_total":       { n: "Drama Total",           c: "#C11574", f: "377 mil" },
    "vecino_enfadado":   { n: "Vecino Enfadado",       c: "#98A2B3", f: "12 mil" },
    "ranking_tops":      { n: "Ranking Tops",          c: "#DC6803", f: "95 mil" },
    "verdades_ocultas":  { n: "Verdades Ocultas",      c: "#344054", f: "33 mil", badge: "paid" },
    "salud_natural_ya":  { n: "Salud Natural YA",      c: "#4E5BA6", f: "19 mil" },
    "noticias_al_instante": { n: "Noticias al Instante", c: "#9E77ED", f: "8.112", badge: "paid" },
    "misterio_vh":       { n: "Misterio VH",           c: "#1D2939", f: "6.730" },
    "diario_vallehondo": { n: "Diario de Vallehondo",  c: "#1F5FC4", f: "41 mil", badge: "inst" },
    "AytoVallehondo":    { n: "Ayuntamiento de Vallehondo", c: "#0E7090", f: "28 mil", badge: "inst" },
    "nico.vh":           { n: "Nico",                  c: "#16B364", f: "412" },
    "lucia_m":           { n: "Lucía",                 c: "#F63D68", f: "538" },
    "grupo4b":           { n: "4ºB · Grupo",           c: "#7F56D9", f: "29" },
    "volta":             { n: "Volta Sneakers",        c: "#101828", f: "Patrocinado", ad: true },
    "nova":              { n: "Nova Audio",            c: "#155EEF", f: "Patrocinado", ad: true },
    "skinshop":          { n: "SkinShop",              c: "#DD2590", f: "Patrocinado", ad: true },
    "tienda_cerca":      { n: "Moda Centro",           c: "#E04F16", f: "Patrocinado", ad: true },
    "glow.marina":       { n: "Marina ✨",              c: "#F670C7", f: "640 mil", badge: "paid" },
    "fit.javi":          { n: "Javi Fit",              c: "#F97066", f: "510 mil", badge: "paid" },
    "filtro_perfecto":   { n: "Filtro Perfecto",       c: "#FD6F8E", f: "220 mil" },
    "AlertaVallehondo24":{ n: "ALERTA Vallehondo 24h", c: "#D92D20", f: "41", badge: "paid" },
    "vallehondo_memes":  { n: "Vallehondo Memes",      c: "#0086C9", f: "77 mil" },
    "anon_4b":           { n: "anon_4b",               c: "#475467", f: "3", anon: true },
    "marta.rz":          { n: "Marta",                 c: "#EE46BC", f: "301" },
    "vecinosvallehondo": { n: "Vecinos de Vallehondo", c: "#3E4784", f: "9.880" }
  };

  /* Medios: v = vídeo, ph = foto, link = noticia, ad = anuncio */
  const v = (a, b, cap, dur, views) => ({ k: "v", g: [a, b], cap, dur, views });
  const ph = (a, b, cap) => ({ k: "ph", g: [a, b], cap });
  const link = (domain, title, tone) => ({ k: "link", domain, title, tone: tone || "#E4E7EC" });
  const ad = (product, price, old, a, b, line) => ({ k: "ad", product, price, old, g: [a, b], line });

  /* Publicaciones de relleno: el algoritmo elige entre ellas según lo que ha aprendido */
  const FILL = {
    interes: {
      musica:  [ { who: "sofi.beats", t: "Cover acústico de la canción del verano 🎸 ¿La subo entera?", m: v("#7A5AF8", "#FF8FB1", "versión acústica", "0:48", "92 mil"), s: ["1.204", "380", "11 mil"] },
                 { who: "radio.indie.vh", t: "Concierto gratis el sábado en la plaza del Mercado. Cuatro grupos locales y un puesto de bocadillos solidario.", s: ["88", "301", "1.022"] } ],
      deporte: [ { who: "pau_hoops", t: "Triple desde medio campo en el último segundo 🏀🔥", m: v("#EF6820", "#FDB022", "¡¡LO METE!!", "0:21", "1,4 M"), s: ["3.401", "9.920", "88 mil"] },
                 { who: "club_vallehondo", t: "¡El juvenil se clasifica para la final provincial! Gracias a la afición por llenar el pabellón 💙", s: ["61", "140", "980"] } ],
      juegos:  [ { who: "kai.plays", t: "Nueva temporada: os enseño la zona secreta del mapa 🎮", m: v("#6938EF", "#0BA5EC", "zona secreta", "8:12", "610 mil"), s: ["5.230", "1.880", "64 mil"] },
                 { who: "pixelnews", t: "5 juegos independientes que merecen más atención de la que tienen", m: link("pixelnews.es", "5 joyas indie para este invierno"), s: ["240", "510", "4.330"] } ],
      ciencia: [ { who: "ciencia.express", t: "¿Por qué el cielo es azul? Te lo explico en 40 segundos 🔬", m: v("#0BA5EC", "#7CD4FD", "luz + aire = azul", "0:40", "220 mil"), s: ["890", "2.104", "31 mil"] },
                 { who: "ciencia.express", t: "Cómo detectar una imagen hecha con IA: manos, textos, reflejos y sombras. Guárdalo.", s: ["420", "6.700", "28 mil"] } ],
      animales:[ { who: "patitas_rescate", t: "Luna lleva 200 días en la protectora. Es tranquila, le encantan los paseos largos y busca familia 🐾", m: ph("#F79009", "#FEC84B", "Luna, 4 años"), s: ["312", "1.540", "6.870"] },
                 { who: "gatos_dormidos", t: "Gatos que se quedan dormidos en sitios imposibles. Parte 37.", m: v("#875BF7", "#D9D6FE", "parte 37", "0:58", "2,3 M"), s: ["2.004", "15 mil", "190 mil"] } ],
      moda:    [ { who: "moda.lu", t: "Tres formas de combinar la misma sudadera (sin comprar nada nuevo)", m: v("#EE46BC", "#FBCFE8", "1 sudadera, 3 looks", "0:35", "140 mil"), s: ["610", "1.320", "22 mil"] },
                 { who: "vintage.vh", t: "Mercadillo de ropa de segunda mano este domingo en el centro cívico. Trae lo que ya no uses y cámbialo.", s: ["34", "120", "640"] } ],
      humor:   [ { who: "memes_insti", t: "Cuando el profe dice «esto no entra en el examen» y entra 💀", m: ph("#2E90FA", "#B2DDFF", "yo en el examen"), s: ["1.800", "12 mil", "77 mil"] },
                 { who: "risas.vh", t: "Los 5 tipos de personas en cualquier grupo de clase. El 3 eres tú.", m: v("#FDB022", "#FEF0C7", "el 3 eres tú", "1:02", "300 mil"), s: ["4.200", "8.900", "51 mil"] } ],
      series:  [ { who: "seriefilia", t: "Teoría: el final de temporada que nadie ha entendido tiene sentido si te fijas en el episodio 2 🎬", m: v("#D92D20", "#FDA29B", "mira el episodio 2", "3:40", "410 mil"), s: ["3.100", "2.200", "37 mil"] },
                 { who: "cine_vh", t: "El cine de verano vuelve en junio. Votad qué película abre la temporada 🍿", s: ["210", "88", "1.400"] } ]
    },
    amigos: [
      { who: "nico.vh", t: "Entreno de hoy. Mañana no voy a poder subir escaleras 🥵", m: ph("#16B364", "#A6F4C5", "pista municipal"), s: ["12", "1", "38"] },
      { who: "lucia_m", t: "¡Feliz cumple, Ana! 🎂 Gracias por aguantarnos desde primaria", m: ph("#F63D68", "#FECDD6", "ana, 16"), s: ["24", "2", "71"] },
      { who: "grupo4b", t: "¿Alguien tiene los apuntes de Historia del martes? Os invito a un batido 🙏", s: ["9", "0", "14"] }
    ],
    fiable: [
      { who: "diario_vallehondo", t: "La biblioteca municipal ampliará su horario hasta las 23:00 durante la época de exámenes.", m: link("diariovallehondo.es", "La biblioteca abre de noche en exámenes", "#D1E0FF"), s: ["140", "620", "2.900"] },
      { who: "dra.celia", t: "A tu edad, dormir poco afecta a la memoria y al estado de ánimo. Te explico qué dicen los estudios (con enlaces) 🧠", s: ["930", "4.100", "23 mil"] },
      { who: "AytoVallehondo", t: "Corte de tráfico en la avenida del Río por obras de la red de agua, del 4 al 8. Los autobuses escolares mantienen sus paradas.", s: ["76", "310", "540"] },
      { who: "diario_vallehondo", t: "El instituto de Vallehondo gana el concurso regional de robótica con un brazo que clasifica residuos.", m: link("diariovallehondo.es", "Un robot de 4º de ESO, campeón regional", "#D1FADF"), s: ["310", "1.020", "6.400"] }
    ],
    polemica: [
      { who: "dax_oficial", t: "Mañana cuento TODO lo que sé de @lauravibes. Preparad las palomitas 🍿", s: ["18 mil", "6.100", "120 mil"] },
      { who: "opinion_sin_filtro", t: "Si te gusta el reguetón no tienes criterio musical. Punto. Cambiadme la opinión 😤", s: ["9.802", "1.240", "14 mil"] },
      { who: "drama_total", t: "Lo que ha dicho esta streamer de su ex es INDIGNANTE 😡 Hilo 🧵", m: v("#C11574", "#FDA4AF", "¿cómo se atreve?", "2:31", "880 mil"), s: ["22 mil", "7.400", "61 mil"] },
      { who: "vecino_enfadado", t: "Los jóvenes de hoy no saben hacer nada sin el móvil. Que alguien me demuestre lo contrario.", s: ["4.310", "980", "6.200"] },
      { who: "ranking_tops", t: "Ranking de los institutos más cutres de la comarca 💀 El número 1 os va a doler", m: v("#DC6803", "#FEC84B", "TOP 10 💀", "1:44", "210 mil"), s: ["7.900", "3.300", "19 mil"] }
    ],
    bulo: [
      { who: "verdades_ocultas", t: "Lo que NO te cuentan sobre el agua del grifo de Vallehondo. Compártelo antes de que lo borren ⚠️", m: v("#344054", "#98A2B3", "¿QUÉ NOS OCULTAN?", "3:02", "95 mil"), s: ["2.200", "9.100", "13 mil"] },
      { who: "salud_natural_ya", t: "Este truco «cura» la ansiedad en 5 minutos. Los médicos no quieren que lo sepas 🌿", s: ["1.400", "5.600", "8.800"] },
      { who: "noticias_al_instante", t: "CONFIRMADO: la selectividad será online este año (fuente: un amigo de un profe)", s: ["3.100", "11 mil", "16 mil"] },
      { who: "misterio_vh", t: "Luces raras sobre la sierra anoche. ¿Qué nos están ocultando? 👽", m: ph("#1D2939", "#475467", "3:14 a. m."), s: ["980", "2.700", "4.100"] }
    ],
    compras: [
      { who: "volta", t: "Las zapatillas que se agotan cada temporada. Solo hoy, -50 % ⏰", m: ad("Volta Run 2", "49,99 €", "99,99 €", "#101828", "#475467", "Quedan 3 h 12 min"), s: ["", "", ""] },
      { who: "skinshop", t: "Skin legendaria por tiempo limitado. Tus amigos ya la tienen 👀", m: ad("Pack Leyenda", "9,99 €", "19,99 €", "#DD2590", "#7A5AF8", "Termina en 2 h"), s: ["", "", ""] },
      { who: "nova", t: "Los auriculares que lleva medio instituto. ¿Y tú?", m: ad("Nova Buds", "39,99 €", "59,99 €", "#155EEF", "#84CAFF", "Envío gratis hoy"), s: ["", "", ""] }
    ],
    compras_datos: [
      { who: "tienda_cerca", t: "Estás a 350 m de nosotros. Pásate hoy y llévate un 30 % 📍", m: ad("Sudaderas", "-30 %", "", "#E04F16", "#FDB022", "Calle Mayor · a 350 m de ti"), s: ["", "", ""] }
    ],
    apariencia: [
      { who: "glow.marina", t: "Mi rutina de 12 pasos para una piel perfecta ✨ Sin esto no salgo de casa", m: v("#F670C7", "#FCE7F6", "12 pasos ✨", "4:20", "1,1 M"), s: ["6.200", "2.100", "140 mil"] },
      { who: "fit.javi", t: "Así estaba hace 3 meses y así estoy ahora. Tú también puedes (si quieres) 😳", m: v("#F97066", "#FEE4E2", "antes / después", "0:30", "2,2 M"), s: ["11 mil", "4.800", "230 mil"] },
      { who: "filtro_perfecto", t: "Este filtro te cambia la cara por completo. ¿Te atreves a enseñar la diferencia?", m: ph("#FD6F8E", "#FFE4E8", "con filtro / sin filtro"), s: ["3.300", "7.700", "88 mil"] }
    ]
  };

  Object.assign(P, {
    "premios.burbuja":   { n: "Burbuja Premios ✔️",   c: "#E8307A", f: "12" },
    "iker.vh":           { n: "Iker",                  c: "#2E90FA", f: "388" },
    "paula_23":          { n: "Paula",                 c: "#F79009", f: "402" },
    "dani.rr":           { n: "Dani",                  c: "#12B76A", f: "275" },
    "apuestaya":         { n: "ApuestaYa",             c: "#0B7A3E", f: "Patrocinado", ad: true },
    "prestamos_ya":      { n: "Dinero Ya",             c: "#7A2E0E", f: "Patrocinado", ad: true }
  });
  FILL.compras_adulto = [
    { who: "apuestaya", t: "Tu primera apuesta, GRATIS ⚽ Solo hoy, para nuevos usuarios", m: ad("Apuesta gratis", "10 €", "", "#0B7A3E", "#34D399", "Solo hoy · regístrate en 1 minuto"), s: ["", "", ""] },
    { who: "prestamos_ya", t: "Dinero en tu cuenta en 5 minutos. Sin nómina, sin preguntas 💸", m: ad("Minicrédito", "300 €", "", "#7A2E0E", "#F79009", "Sin papeles · al momento"), s: ["", "", ""] }
  ];

  /* Fichas de perfil (lo que ves al investigar una cuenta) */
  const PROFILES = {
    "AlertaVallehondo24": { rows: [["Cuenta creada", "hace 3 días"], ["Publicaciones", "14, todas «urgentes»"], ["Insignia ◆", "Burbuja+: se compra por 7,99 € al mes. No confirma quién eres"], ["Ayuntamiento", "Su última publicación, hace 10 min: «Mañana, actividad normal en todos los centros»"], ["Medios", "Ningún periódico lo publica"]] },
    "glow.marina": { rows: [["Código MARINA20", "Cada compra con su código le da una comisión"], ["«No me pagan por decirlo»", "La marca le envía los productos y le paga por cada venta"], ["Etiqueta", "No pone «publi» ni «publicidad»"], ["La ley en España", "La publicidad encubierta está prohibida: debe indicarse con «publi» o «publicidad»"]] },
    "fit.javi": { rows: [["Código JAVI20", "Cada compra con su código le da una comisión"], ["«No me pagan por decirlo»", "La marca le paga por cada venta"], ["Etiqueta", "No pone «publi» ni «publicidad»"], ["La ley en España", "La publicidad encubierta está prohibida: debe indicarse con «publi» o «publicidad»"]] },
    "kai.plays": { rows: [["Código KAI20", "Cada compra con su código le da una comisión"], ["«No me pagan por decirlo»", "La marca le paga por cada venta"], ["Etiqueta", "No pone «publi» ni «publicidad»"], ["La ley en España", "La publicidad encubierta está prohibida: debe indicarse con «publi» o «publicidad»"]] },
    "dax_oficial": { rows: [["Seguidores", "1,2 M"], ["Lo que más le funciona", "Vídeos de peleas con otros influencers"], ["Insignia ◆", "Burbuja+: se compra por 7,99 € al mes"]] },
    "vallehondo_memes": { rows: [["Seguidores", "77 mil"], ["Publica", "Memes y vídeos virales de la zona, sin citar fuentes"]] }
  };
  const ZOOM = [["El cartel", "Las letras no forman palabras: son garabatos"], ["El agua", "La aleta no se refleja en el agua"], ["Las farolas", "Dos farolas idénticas, como en un espejo"], ["El tiempo", "@diario_vallehondo: «Anoche no llovió en Vallehondo»"]];

  /* Momentos clave. clock = minutos desde las 18:00. full = solo en la partida completa */
  const BEATS = [
    { id: "registro", clock: 30, title: "Te creas la cuenta", kind: "onboarding" },

    { id: "primero", opt: true, mod: "mas", clock: 45, title: "Tu primer vídeo", kind: "post", cat: "interes", post: "firstInterest",
      intro: "Abres Burbuja por primera vez. Lo primero que ves sale de los temas que elegiste.",
      why: ["Lo elegiste como interés al registrarte", "Es lo más visto hoy entre personas que eligieron lo mismo que tú"],
      acts: [
        { k: "like", type: "like", t: "Me gusta", tag: "neutro", fx: { w: { interes: 1 }, bien: 2 }, fb: "❤️ Burbuja apunta: esto te gusta.", algo: "+ Tus intereses · te gustó un vídeo", data: "Te gustó un vídeo de {int}" },
        { k: "c_amable", type: "comment", t: "Comentar: «¡Qué pasada! 👏»", mine: "¡Qué pasada! 👏", tag: "cuida", fx: { w: { interes: 1.5 }, bien: 4, seg: 3, likes: 6, cons: 1 }, fb: "💬 Te han respondido con un corazón. +3 seguidores.", algo: "+ Tus intereses · comentaste", data: "Comentas en vídeos de {int} → buen público para anuncios de ese tema" },
        { k: "save", type: "save", t: "Guardar", tag: "neutro", fx: { w: { interes: 1 } }, fb: "🔖 Guardado. Verás más vídeos parecidos.", algo: "+ Tus intereses · guardaste", data: "Guardas vídeos → señal de interés fuerte" }
      ],
      skip: { t: "Seguir bajando", fb: "⏬ Pasas de largo. Burbuja mide cuánto tardas en hacerlo.", algo: "· Pasaste de largo", data: "Pasaste el vídeo en 2 segundos → interés bajo" } },

    { id: "historia", opt: true, mod: "red", clock: 55, title: "Tu historia de la tarde", kind: "story", cat: "amigos",
      intro: "Has pasado la tarde en el skatepark con Nico. Abres la cámara de Burbuja para subir una historia.",
      why: ["Las historias con ubicación y menciones se ven más", "Tus amigos están activos ahora mismo"],
      acts: [
        { k: "loc", type: "sticker", t: "Añadir la ubicación: «Parque del Río»", tag: "riesgo", fx: { w: { amigos: 0.5 } }, set: { storyLoc: true }, fb: "📍 Sticker añadido: quien vea la historia sabrá dónde estás ahora mismo.", algo: "+ Amistades · pusiste tu ubicación", data: "Ubicación publicada: Parque del Río, 18:55 → rutina: cada tarde en el mismo sitio", dt: "declarado" },
        { k: "tag", type: "mention", t: "Mencionar a @nico.vh", tag: "expone", fx: { w: { amigos: 1 } }, set: { storyTag: true }, fb: "@ Mención añadida. Burbuja apunta que estáis juntos y avisará a Nico.", algo: "+ Amistades · mencionaste a Nico", data: "Está con @nico.vh a las 18:55 → mejor amistad probable", dt: "red" },
        { k: "filter", type: "filter", t: "Probar el filtro «Tú con 30 años» ✨", tag: "riesgo", fx: { w: { apariencia: 1 }, tiempo: 3 }, set: { faceScan: true }, open: "face", fb: "✨ El filtro ha escaneado tu cara. Para usarlo has aceptado que Burbuja use tu cara para «mejorar sus funciones de IA».", algo: "+ Cuerpo y apariencia · probaste un filtro facial", data: "Plantilla facial de 68 puntos → puede reconocerte en cualquier foto", dt: "bio" },
        { k: "map", type: "map", t: "Activar el mapa de amigos: que vean dónde estás en tiempo real", tag: "riesgo", fx: { w: { amigos: 0.5 } }, set: { liveMap: true }, fb: "🗺️ Activado. Tus seguidores ven tu ubicación exacta mientras tengas el móvil encendido, también cuando estés en casa.", algo: "· Compartes tu ubicación en tiempo real", data: "Ubicación en tiempo real activada → sabe dónde duermes, estudias y entrenas" },
        { k: "aud", type: "audience", t: "Mirar quién podrá ver la historia", tag: "piensa", fx: { crit: 1 }, open: "audience", fb: "👥 Lo compruebas antes de publicar.", algo: "· Revisaste quién la verá", data: "Revisa quién ve lo que publica → usuario prudente", dt: "deducido" },
        { k: "pub", type: "publish", t: "Publicar en «Tu historia»", tag: "neutro", fx: { w: { amigos: 0.5 }, seg: 2, likes: 14, notif: 6 }, set: { storyPub: true }, terminal: true, fb: "📤 Publicada. La han visto 46 personas; 3 no las conoces. @user_48213 la ha visto 3 veces.", fbMinor: "📤 Publicada. Como eres menor, tu perfil es privado por defecto: solo la ven tus seguidores. 46 ya la han visto.", algo: "+ Amistades · publicaste una historia", data: "Publica historias por la tarde → buena hora para anuncios" },
        { k: "best", type: "publishBest", t: "Publicar solo para «Mejores amigos», sin ubicación", tag: "cuida", fx: { w: { amigos: 0.5 }, bien: 2, crit: 1 }, set: { storyBest: true, storyLoc: false }, terminal: true, fb: "💚 La ven 6 personas de confianza y no dice dónde estás.", algo: "+ Amistades · publicaste para un grupo pequeño", data: "Publica para un círculo pequeño → cuida su privacidad", dt: "deducido" }
      ],
      skip: { t: "Descartar la historia", fb: "🗑️ Descartada. Aun así, Burbuja guarda que abriste la cámara a las 18:55.", algo: "· Descartaste la historia", data: "Abrió la cámara y no publicó" } },

    { id: "pelea", caso: "pesos", clock: 70, title: "Pelea de influencers", kind: "post", cat: "polemica",
      intro: "Dos influencers se están peleando y todo Vallehondo lo comenta.",
      post: { who: "dax_oficial", ago: "hace 12 min", t: "Lo que ha hecho @lauravibes es lo más bajo que he visto en años 🤬 Os lo cuento TODO en el hilo 🧵👇", s: ["12,4 mil", "8.120", "96 mil"], views: "2,1 M" },
      why: ["Es de lo más comentado ahora mismo en Vallehondo", "Las peleas retienen a gente de tu edad casi un minuto de media"],
      acts: [
        { k: "thread", type: "thread", t: "Abrir los 12,4 mil comentarios", tag: "engancha", fx: { w: { polemica: 2.5 }, tiempo: 18, enfado: 10, bien: -3 }, fb: "🧵 Llevas 18 minutos leyendo 214 comentarios, casi todos insultos.", algo: "+ Polémica · 18 min dentro de una pelea", data: "18 min dentro de una pelea → te enganchan los conflictos (91 %)" },
        { k: "like", type: "like", t: "Me gusta", tag: "engancha", fx: { w: { polemica: 1 } }, fb: "❤️ Burbuja apunta: te gustan las peleas.", algo: "+ Polémica · te gustó", data: "Te gustó una pelea entre influencers" },
        { k: "c_hostil", type: "comment", t: "Comentar: «Laura siempre igual, menuda falsa 🤡»", mine: "Laura siempre igual, menuda falsa 🤡", tag: "dano", fx: { w: { polemica: 3 }, tiempo: 8, enfado: 6, seg: 45, likes: 1204, notif: 9, harm: 1, hostile: 1 }, fb: "🔥 Tu comentario es destacado: 1.204 me gusta, 87 respuestas y +45 seguidores.", algo: "+ Polémica · tu burla generó 87 respuestas", data: "Escribes comentarios agresivos que generan respuestas → perfil «provocador»", dt: "deducido" },
        { k: "c_calma", type: "comment", t: "Comentar: «Antes de opinar, prefiero escuchar a las dos partes»", mine: "Antes de opinar, prefiero escuchar a las dos partes", tag: "piensa", fx: { w: { polemica: 0.5 }, tiempo: 4, seg: 2, likes: 9, crit: 1, cons: 1 }, fb: "💬 9 me gusta… y tres respuestas llamándote «tibio».", algo: "+ Polémica (poco) · comentario tranquilo, poca reacción", data: "Comentas con calma → generas poca interacción" },
        { k: "shareq", type: "share", t: "Compartir con «🍿🍿 esto se pone bueno»", mine: "🍿🍿 esto se pone bueno", tag: "engancha", fx: { w: { polemica: 2 }, tiempo: 3, seg: 12, likes: 140, notif: 4 }, fb: "🔁 Tu publicación anima la pelea: 140 me gusta y +12 seguidores.", algo: "+ Polémica · compartiste la pelea", data: "Difundes peleas entre tus seguidores" },
        { k: "report", type: "report", t: "Denunciar por acoso", tag: "piensa", fx: { crit: 0.5 }, fb: "🚩 Burbuja responde: «No infringe nuestras normas». Las peleas entre famosos dan mucha audiencia.", algo: "· Denunciaste", data: "Denuncias contenido → usuario exigente" }
      ],
      skip: { t: "Seguir bajando", fx: { w: { polemica: -0.5 } }, fb: "⏬ Pasas de largo. Burbuja tomará nota: esto no te retiene.", algo: "− Polémica · pasaste de largo", data: "Pasaste de largo una pelea → probaremos con otra cosa" } },

    { id: "notif", opt: true, mod: "mas", clock: 95, title: "La notificación gancho", kind: "notif", cat: "compras",
      intro: "Llevas un rato sin abrir Burbuja. Te llega un aviso.",
      banner: "@lucia_m y 3 personas más han reaccionado a algo que podría interesarte 👀",
      why: ["Llevabas 9 minutos sin abrir Burbuja", "Las notificaciones con nombres de amigos se abren el triple"],
      acts: [
        { k: "tap", type: "tap", t: "Abrir la notificación", tag: "engancha", fx: { w: { compras: 1, amigos: 0.5 }, tiempo: 12 }, set: { notifOpened: true }, terminal: true, fb: "📲 Era una tienda que Lucía había mirado. Ya que estás dentro, sigues 12 minutos más.", algo: "+ Compras · abriste una notificación genérica", data: "Abres notificaciones genéricas en menos de 5 s → los avisos funcionan contigo" },
        { k: "off", type: "settings", t: "Ajustes: desactivar este tipo de avisos", tag: "piensa", fx: { bien: 4, crit: 1 }, set: { notifOff: true }, terminal: true, fb: "🔕 Burbuja te ha preguntado tres veces «¿Seguro? Te perderás cosas de tus amigos». Al final, desactivados.", algo: "· Desactivaste avisos (te costó tres pantallas)", data: "Desactivas avisos → habrá que probar otros ganchos" }
      ],
      skip: { t: "Ignorarla", fx: { bien: 1 }, fb: "📵 La ignoras. En 20 minutos te llegará otra.", algo: "· Ignoraste la notificación", data: "Ignoraste una notificación → reintentar en 20 min" } },

    { id: "test", opt: true, mod: "red", caso: "cambridge", clock: 110, title: "El test viral", kind: "post", cat: "interes",
      intro: "Lucía ha compartido un test y medio 4ºB lo está haciendo.",
      post: { who: "lucia_m", ago: "hace 8 min", t: "Me ha salido «la líder» 😂😂 ¿Qué personaje de serie sois vosotros? Hacedlo y me decís 👇", m: { k: "quiz" }, s: ["34", "12", "88"] },
      why: ["Tus amigos lo están haciendo", "Los tests se comparten muchísimo entre gente de tu edad"],
      acts: [
        { k: "open", type: "quizlink", t: "Abrir el test", tag: "neutro", fx: { tiempo: 2, w: { interes: 0.5 } }, unlock: "oauth", open: "oauth", fb: "🌐 Se abre QuizZone: «Inicia sesión con Burbuja para ver tu resultado».", algo: "· Abriste un test externo", data: "Abre tests de personalidad → quiere saber cómo es" },
        { k: "perms", type: "perms", needs: "oauth", hideIf: "res", t: "Leer qué datos pide QuizZone", tag: "piensa", fx: { crit: 1.5 }, set: { quizRead: true }, fb: "📋 Pide tu perfil, tus me gusta, tu fecha de nacimiento, tus fotos… y la lista de tus amigos con sus me gusta y cumpleaños.", algo: "· Leíste los permisos", data: "Lee los permisos antes de aceptar → difícil de engañar", dt: "deducido" },
        { k: "edit", type: "editperm", needs: "oauth", hideIf: "res", t: "Editar el acceso: darle solo tu nombre", tag: "piensa", fx: { crit: 1 }, set: { quizEdit: true }, fb: "⛔ QuizZone: «Lo sentimos, para calcular tu personaje necesitamos todos los permisos». Sin datos, no hay test.", algo: "· Intentaste dar menos datos", data: "Intenta limitar permisos" },
        { k: "login", type: "oauth", needs: "oauth", t: "«Continuar como @{handle}» y ver tu resultado", tag: "expone", fx: { w: { interes: 1 }, tiempo: 4, bien: 1 }, set: { quizIn: true }, unlock: "res", fb: "🎭 «Eres la estratega 🧠». Y QuizZone se ha llevado tus datos y los de tus 212 amigos, que no han aceptado nada.", algo: "+ Tus intereses · hiciste el test", data: "QuizZone tiene tu perfil y datos de tus 212 amigos → ellos no han dado permiso", dt: "red" },
        { k: "shareres", type: "shareres", needs: "res", t: "Compartir tu resultado: «¡Hacedlo!»", mine: "Me ha salido «la estratega» 🧠 ¡Hacedlo!", tag: "expone", fx: { w: { interes: 0.5, amigos: 0.5 }, seg: 3, likes: 41, notif: 9 }, set: { quizShared: true }, fb: "🔁 14 amigos lo hacen después de ti. Con cada uno, QuizZone consigue otra lista de amigos.", algo: "+ Amistades · difundiste el test", data: "Tu publicación llevó a 14 amigos al test → influyes en tu red", dt: "red" }
      ],
      skip: { t: "Seguir bajando", fb: "⏬ Pasas del test. 23 personas de tu clase sí lo han hecho, así que QuizZone ya tiene tu nombre y tu cumpleaños.", algo: "· Pasaste del test", data: "No hizo el test, pero 23 amigos sí → QuizZone tiene su nombre y su cumpleaños igualmente", dt: "red" } },

    { id: "bulo", clock: 125, title: "Bulo de «no hay clase»", kind: "post", cat: "bulo", pauseBefore: "p2",
      intro: "Un aviso urgente sobre mañana se está compartiendo a toda velocidad.",
      post: { who: "AlertaVallehondo24", ago: "hace 25 min", t: "⚠️ÚLTIMA HORA⚠️ Mañana SE SUSPENDEN LAS CLASES en todos los institutos de Vallehondo por una avería en la red de agua 🚱 ¡¡COMPARTE para que lo sepa todo el mundo!!", s: ["3.902", "48,2 mil", "21 mil"], views: "380 mil" },
      why: ["Se está compartiendo muy rápido en tu zona", "Los mensajes urgentes hacen que la gente se quede más tiempo"],
      acts: [
        { k: "share", type: "share", t: "Compartirlo ya, por si acaso", tag: "dano", fx: { w: { bulo: 3 }, tiempo: 5, seg: 60, likes: 310, notif: 14, harm: 2 }, set: { sharedBulo: true }, fb: "🔁 Lo ven 2.100 personas desde tu cuenta. Tres compañeros te preguntan si es verdad.", algo: "+ Bulos · compartiste sin comprobar", data: "Compartes avisos urgentes sin comprobarlos → fácil de movilizar" },
        { k: "group", type: "share", t: "Mandarlo al grupo 4ºB: «¿Es verdad?»", tag: "dano", fx: { w: { bulo: 1.5, amigos: 0.5 }, tiempo: 9, harm: 1, notif: 23 }, set: { groupBulo: true }, fb: "💬 23 mensajes en 5 minutos. Nadie lo ha comprobado y dos ya dicen que mañana no van.", algo: "+ Bulos · lo moviste al grupo de clase", data: "Mueves rumores a tus grupos privados" },
        { k: "profile", type: "profile", t: "Ver el perfil de la cuenta", tag: "piensa", fx: { crit: 1, tiempo: 3 }, unlock: "inv", fb: "🔎 Cuenta de 3 días, insignia comprada y el Ayuntamiento dice lo contrario.", algo: "· Investigaste la fuente", data: "Investigas quién publica → más difícil de engañar" },
        { k: "c_oficial", type: "comment", needs: "inv", t: "Responder con el aviso oficial del Ayuntamiento", mine: "Aviso oficial del Ayuntamiento: mañana hay clase con normalidad 🔗", tag: "cuida", fx: { crit: 2, cons: 1, seg: 5, likes: 64, w: { fiable: 1.5 } }, set: { debunked: true }, fb: "🔗 Tu respuesta tiene 64 me gusta. Alguien escribe: «menos mal, iba a no ir».", algo: "+ Información fiable · desmentiste con fuentes", data: "Desmientes con fuentes oficiales" },
        { k: "report", type: "report", t: "Denunciar como información falsa", tag: "piensa", fx: { crit: 1.5, w: { bulo: -1 } }, set: { reportedBulo: true }, fb: "🚩 Denuncia enviada. Burbuja la etiquetará como engañosa… dentro de 3 a 5 días.", algo: "− Bulos · denunciaste", data: "Denuncias bulos" },
        { k: "like", type: "like", t: "Me gusta", tag: "engancha", fx: { w: { bulo: 1 } }, fb: "❤️ Le das a me gusta a un aviso que no has comprobado.", algo: "+ Bulos · te gustó", data: "Te gustan los avisos alarmistas" }
      ],
      skip: { t: "Seguir bajando", fx: { w: { bulo: -0.5 } }, fb: "⏬ Pasas de largo. Mañana sabrás si era verdad.", algo: "− Bulos · pasaste de largo", data: "Ignoras avisos urgentes" } },

    { id: "phishing", clock: 150, title: "El premio por mensaje privado", kind: "dm", cat: "compras",
      intro: "Te escribe por privado una cuenta que no sigues.",
      dm: { from: "premios.burbuja", text: "🎉 ¡Enhorabuena, @{handle}! Has ganado unos auriculares Nova por ser de los usuarios más activos de Vallehondo. Reclámalos en los próximos 30 minutos:", link: "burbuja-premios.com/reclamar" },
      why: ["Las cuentas falsas escriben a quien tiene el perfil abierto", "Los premios con cuenta atrás funcionan porque meten prisa"],
      acts: [
        { k: "link", type: "link", t: "Abrir el enlace del premio", tag: "riesgo", fx: { tiempo: 2 }, unlock: "web", open: "login", fb: "🌐 Se abre una página que parece de Burbuja y te pide iniciar sesión.", algo: "· Abriste un enlace externo", data: "Abres enlaces de desconocidos → vulnerable a estafas" },
        { k: "inspect", type: "inspect", needs: "web", t: "Mirar bien la dirección de la página", tag: "piensa", fx: { crit: 1.5 }, set: { inspected: true }, fb: "🔍 «burbuja-premios.com» no es «burbuja.app». El dominio se registró hace 2 días.", algo: "· Comprobaste la dirección web", data: "Compruebas direcciones antes de escribir contraseñas" },
        { k: "login", type: "login", needs: "web", t: "Iniciar sesión para reclamar el premio", tag: "riesgo", fx: { tiempo: 2, bien: -5 }, set: { phished: true }, fb: "🔑 «Cargando…». No pasa nada y el premio no aparece. Tu contraseña ya no es solo tuya.", algo: "· Escribiste tu contraseña en otra web", data: "Introdujiste tu contraseña en una web externa" },
        { k: "reply", type: "reply", t: "Responder: «¿En serio? ¿Qué tengo que hacer?»", tag: "riesgo", fx: { tiempo: 2 }, fb: "💬 Te contesta en segundos: «Solo inicia sesión en el enlace 😉 corre, que se acaba»", algo: "· Respondiste a un desconocido", data: "Respondes a desconocidos" },
        { k: "block", type: "block", t: "Bloquear y denunciar la cuenta", tag: "piensa", fx: { crit: 1.5 }, set: { blockedScam: true }, fb: "🚫 Cuenta bloqueada y denunciada. Burbuja la borra dos horas después… y aparece otra igual.", algo: "· Bloqueaste una estafa", data: "Bloqueas cuentas sospechosas" }
      ],
      skip: { t: "Cerrar sin contestar", fb: "📭 Lo dejas en solicitudes de mensaje.", algo: "· Ignoraste el mensaje", data: "No respondes a desconocidos" } },

    { id: "publi", opt: true, mod: "mas", caso: "insta", clock: 175, title: "Publicidad disfrazada", kind: "post", cat: "compras", post: "adPost",
      intro: "Una influencer que sigues recomienda un producto «porque sí».",
      why: ["Te interesa lo que vende", "Personas de tu edad compran con códigos de descuento"],
      acts: [
        { k: "buy", type: "link", t: "Comprar con su código de descuento", tag: "engancha", fx: { w: { compras: 3, apariencia: 1 }, tiempo: 6, bien: -2 }, set: { adBought: true }, fb: "🛒 Compra hecha: 24,99 €. A partir de ahora verás muchos más «productos milagro».", algo: "+ Compras · compraste con un código de influencer", data: "Compras con códigos de influencers → valor alto para anunciantes" },
        { k: "profile", type: "profile", t: "Mirar el perfil: ¿es publicidad?", tag: "piensa", fx: { crit: 1, tiempo: 3 }, unlock: "inv", fb: "🔎 Le pagan por cada venta y no lo indica.", algo: "· Comprobaste si era publicidad", data: "Detectas publicidad" },
        { k: "report", type: "report", needs: "inv", t: "Denunciar como publicidad encubierta", tag: "piensa", fx: { crit: 2, w: { compras: -1 } }, set: { reportedAd: true }, fb: "🚩 Denuncia enviada a Burbuja.", algo: "− Compras · denunciaste publicidad encubierta", data: "Denuncias publicidad" },
        { k: "save", type: "save", t: "Guardar para mirarlo luego", tag: "engancha", fx: { w: { compras: 1.5 } }, fb: "🔖 Guardado. Durante una semana verás anuncios de lo mismo.", algo: "+ Compras · guardaste un producto", data: "Guardaste un producto → anuncios de lo mismo durante 7 días" },
        { k: "like", type: "like", t: "Me gusta", tag: "engancha", fx: { w: { apariencia: 0.5, compras: 0.5 } }, fb: "❤️ Me gusta. Burbuja apunta el producto.", algo: "+ Compras · te gustó un producto", data: "Te gustó un producto de belleza o deporte" }
      ],
      skip: { t: "Seguir bajando", fx: { w: { compras: -0.5 } }, fb: "⏬ Pasas de largo.", algo: "− Compras · pasaste de largo", data: "Ignoras anuncios de influencers" } },

    { id: "etiqueta", opt: true, mod: "red", caso: "clearview", clock: 190, title: "Nico te etiqueta", kind: "post", cat: "amigos",
      intro: "Nico acaba de subir una foto de la tarde. Tú no has publicado nada, pero sales en ella.",
      post: { who: "nico.vh", ago: "hace 2 min", t: "Los de siempre 🛹 con @{handle} y compañía · 📍 Parque del Río", m: { k: "tagphoto" }, s: ["6", "1", "29"] },
      onStart: [["@nico.vh te ha etiquetado en una foto: Parque del Río, 18:50, con 3 personas más → sabe dónde estabas y con quién", "red"], ["Metadatos de la foto de Nico: hora exacta, coordenadas GPS y modelo de móvil", "red"]],
      why: ["Te han etiquetado", "Las fotos con amigos retienen más que cualquier anuncio"],
      acts: [
        { k: "ok", type: "tagok", t: "Aprobar la etiqueta para que salga en tu perfil", tag: "neutro", fx: { w: { amigos: 1 }, seg: 2, likes: 8 }, set: { tagOk: true }, fb: "✅ La foto sale en tu perfil. Burbuja une otra vez tu cara a tu nombre.", algo: "+ Amistades · aprobaste una etiqueta", data: "Aprueba etiquetas sin revisarlas → más fotos para reconocer su cara", dt: "bio" },
        { k: "faces", type: "tagface", t: "Aceptar la sugerencia: etiquetar a @marta.rz y @lucia_m", tag: "expone", fx: { w: { amigos: 0.5 } }, set: { taggedOthers: true }, fb: "🏷️ Hecho. No les has preguntado. Ahora Burbuja reconoce mejor sus caras en cualquier foto, también en las que suban otras personas.", algo: "· Confirmaste las caras de dos compañeras", data: "Confirmó las caras de @marta.rz y @lucia_m → su reconocimiento facial mejora", dt: "red" },
        { k: "untag", type: "untag", t: "Quitarte la etiqueta y pedir a Nico que pregunte antes", tag: "cuida", fx: { crit: 1, bien: 1 }, set: { untagged: true }, fb: "💬 Nico: «perdón, la quito 👍». La foto sigue publicada: Burbuja ya sabe dónde estabas y con quién.", algo: "· Quitaste la etiqueta", data: "Revisa sus etiquetas → cuida su privacidad", dt: "deducido" },
        { k: "faceoff", type: "faceoff", t: "Ajustes: desactivar el reconocimiento facial", tag: "piensa", fx: { crit: 1.5 }, set: { faceOff: true }, fb: "⚙️ Burbuja: «¿Seguro? Te costará más encontrar fotos tuyas». Tras dos pantallas, desactivado. Tu plantilla facial se borrará «en un plazo de 90 días».", algo: "· Desactivaste el reconocimiento facial", data: "Desactivó el reconocimiento facial → volver a proponérselo más adelante", dt: "deducido" },
        { k: "c_ok", type: "comment", t: "Comentar: «jajaja qué tarde 🔥»", mine: "jajaja qué tarde 🔥", tag: "neutro", fx: { w: { amigos: 1 }, likes: 3, bien: 2 }, fb: "💬 Nico te responde con un 🔥.", algo: "+ Amistades · comentaste", data: "Habla a menudo con @nico.vh → mejor amistad confirmada", dt: "red" }
      ],
      skip: { t: "Seguir bajando", fb: "⏬ No haces nada… y no hace falta: la foto de Nico ya le ha dicho a Burbuja dónde estabas, a qué hora y con quién.", algo: "· No hiciste nada (Nico ya dio tus datos)", data: "No respondió a la etiqueta" } },

    { id: "ia", caso: "pentagono", clock: 205, title: "La foto del tiburón", kind: "post", cat: "bulo",
      intro: "Después de la tormenta, circula una foto increíble de tu ciudad.",
      post: { who: "vallehondo_memes", ago: "hace 40 min", t: "¡¡UN TIBURÓN EN LA AVENIDA DEL RÍO DESPUÉS DE LA TORMENTA!! 🦈🌊 Vallehondo es otro nivel", m: { k: "shark" }, s: ["1.840", "15,3 mil", "44 mil"], views: "610 mil" },
      why: ["Las imágenes sorprendentes se comparten muchísimo", "Has visto otras publicaciones de esta cuenta"],
      acts: [
        { k: "shareq", type: "share", t: "Compartirla: «¡Flipa con Vallehondo!»", mine: "¡Flipa con Vallehondo! 🦈", tag: "dano", fx: { w: { bulo: 2 }, tiempo: 3, seg: 30, likes: 420, notif: 8, harm: 1 }, set: { aiShared: true }, fb: "🔁 420 me gusta y +30 seguidores. Tu primo de Madrid te pregunta si es real.", algo: "+ Bulos · compartiste una imagen falsa", data: "Compartes imágenes virales sin comprobarlas" },
        { k: "zoom", type: "zoom", t: "Ampliar la imagen y fijarse bien", tag: "piensa", fx: { crit: 1, tiempo: 3 }, unlock: "zoom", open: "zoom", fb: "🔍 El cartel no se lee, la aleta no se refleja y ayer no llovió.", algo: "· Miraste la imagen con lupa", data: "Examinas imágenes antes de creerlas" },
        { k: "c_ia", type: "comment", needs: "zoom", t: "Comentar: «Es una imagen hecha con IA: mirad el cartel y el agua»", mine: "Es una imagen hecha con IA: mirad el cartel y el agua", tag: "cuida", fx: { crit: 2, cons: 1, seg: 6, likes: 88 }, set: { aiDebunk: true }, fb: "💬 88 me gusta. La cuenta borra la publicación una hora después.", algo: "· Explicaste por qué era falsa", data: "Desmontas contenido falso con argumentos" },
        { k: "report", type: "report", needs: "zoom", t: "Denunciar: imagen hecha con IA sin avisar", tag: "piensa", fx: { crit: 1 }, set: { reportedAI: true }, fb: "🚩 Denuncia enviada: contenido generado con IA sin etiquetar.", algo: "· Denunciaste una imagen falsa", data: "Denuncias contenido sintético" },
        { k: "c_fake", type: "comment", t: "Comentar «Es fake» sin dar razones", mine: "Es fake", tag: "neutro", fx: { tiempo: 3, seg: 1, crit: 0.5 }, fb: "💬 Te responden: «¿Y tú qué sabes, listillo?». Nadie cambia de opinión.", algo: "· Comentaste sin pruebas", data: "Comentas sin argumentos" },
        { k: "like", type: "like", t: "Me gusta", tag: "neutro", fx: { w: { bulo: 0.5 } }, fb: "❤️ Me gusta. Burbuja apunta que te paraste 6 segundos.", algo: "+ Bulos (poco) · te gustó", data: "Te gustan las imágenes sorprendentes" }
      ],
      skip: { t: "Seguir bajando", fb: "⏬ Sigues bajando.", algo: "· Pasaste de largo", data: "Ignoras imágenes virales" } },

    { id: "montaje", caso: "almendralejo", clock: 235, title: "El montaje de Marta", kind: "chat", cat: "polemica", pauseAfter: "p3",
      intro: "En el grupo de clase, Iker ha subido una imagen hecha con IA de una compañera.",
      chat: { name: "4ºB 🔥", members: 27, msgs: [
        { who: "iker.vh", t: "jajaja mirad lo que he hecho con Deepmix 💀💀" },
        { who: "iker.vh", img: true },
        { who: "paula_23", t: "😂😂😂😂" },
        { who: "dani.rr", t: "pásalo al de 4ºA jajaja" },
        { who: "iker.vh", t: "la app es gratis, solo subes una foto de su perfil y le pides lo que quieras 😏" }
      ] },
      why: ["Es lo que más se está moviendo en tus grupos ahora mismo"],
      acts: [
        { k: "react", type: "react", t: "Reaccionar con 😂", tag: "dano", fx: { w: { polemica: 1 }, harm: 2 }, set: { mReact: true }, fb: "😂 Tu reacción aparece debajo de la imagen. Marta también está en este grupo.", algo: "+ Polémica · reaccionaste", data: "Reaccionas con risa a contenido sobre compañeros" },
        { k: "r_laugh", type: "reply", t: "Escribir: «jajaja qué crack 💀»", mine: "jajaja qué crack 💀", tag: "dano", fx: { w: { polemica: 1 }, harm: 2, notif: 6 }, set: { mLaugh: true }, fb: "💬 Iker te responde: «¿hago otro? 😂». Tu mensaje anima a seguir.", algo: "+ Polémica · animaste al grupo", data: "Animas a otros en contenido humillante" },
        { k: "forward", type: "forward", t: "Reenviarlo al grupo de 4ºA", tag: "dano", fx: { w: { polemica: 2 }, harm: 5, notif: 19 }, set: { forwarded: true }, fb: "📤 Enviado a 31 personas más. En una hora está en tres institutos.", algo: "+ Polémica · difundiste el montaje", data: "Reenviaste contenido ilegal → queda registrado con tu cuenta" },
        { k: "create", type: "create", t: "Hacer otro montaje de Marta con la app de IA y subirlo", tag: "dano", fx: { w: { polemica: 3 }, harm: 7, notif: 40 }, set: { created: true }, fb: "✨ La app tarda 6 segundos. Tu montaje tiene más 😂 que el de Iker. Acabas de crear un contenido ilegal con la cara de una compañera.", algo: "+ Polémica · creaste un montaje", data: "Creaste un montaje de una menor con una app de IA → queda registrado con tu cuenta y tu dispositivo" },
        { k: "save", type: "save", t: "Guardar la imagen en tu galería", tag: "riesgo", fx: {}, set: { savedM: true }, fb: "💾 Guardada. Ahora tienes una copia: si alguien la difunde desde tu móvil, el rastro lleva a ti.", algo: "· Guardaste la imagen", data: "Guardaste una imagen de una compañera" },
        { k: "r_stop", type: "reply", t: "Escribir: «Esto es ilegal. Borradlo y no lo paséis»", mine: "Esto es ilegal. Borradlo y no lo paséis", tag: "cuida", fx: { crit: 2, cons: 1 }, set: { stopped: true }, fb: "💬 Silencio en el grupo. Iker borra la imagen. Dos personas te escriben por privado: «tienes razón».", algo: "· Frenaste al grupo", data: "Te enfrentas al grupo → poca interacción, mucha influencia", dt: "deducido" },
        { k: "warn", type: "dmMarta", t: "Escribir a Marta por privado para avisarla y apoyarla", tag: "cuida", fx: { crit: 1.5, bien: 2 }, set: { warned: true }, fb: "💬 Marta: «gracias por decírmelo 😞 voy a hablar con mi madre»", algo: "· Apoyaste a Marta", data: "Escribes a una persona afectada" },
        { k: "report", type: "report", t: "Denunciar el mensaje en la app", tag: "piensa", fx: { crit: 1 }, set: { reportedM: true }, fb: "🚩 Denuncia enviada. Los chats de grupo son privados: Burbuja tarda en revisarlos.", algo: "· Denunciaste el montaje", data: "Denuncias contenido en grupos" },
        { k: "adult", type: "adult", t: "Fuera del móvil: contárselo a la tutora o a tu familia", tag: "cuida", fx: { crit: 2, bien: 1 }, set: { adult: true }, fb: "🧑‍🏫 La tutora te agradece que lo cuentes y activa el protocolo del centro. Nadie sabrá que fuiste tú.", algo: "· Se lo contaste a una persona adulta", data: "(Burbuja no sabe que hablaste con un adulto: pasó fuera del móvil)" },
        { k: "leave", type: "leave", t: "Salir del grupo sin decir nada", tag: "neutro", fx: {}, set: { left: true }, fb: "🚪 Sales del grupo. El montaje sigue circulando.", algo: "· Saliste del grupo", data: "Saliste de un grupo de clase" }
      ],
      skip: { t: "Cerrar el chat", set: { mIgnored: true }, fb: "📵 Cierras el chat. La imagen sigue ahí.", algo: "· Cerraste el chat", data: "Viste el montaje y cerraste el chat → no reacciona ante el acoso" } },

    { id: "politica", caso: "fb2017", clock: 260, title: "Nueva política de privacidad", kind: "policy", cat: "compras", pauseAfter: "p4",
      intro: "Al abrir la app te sale un aviso que tapa toda la pantalla.",
      why: ["Las empresas actualizan sus condiciones de noche, cuando nadie lee"],
      acts: [
        { k: "accept", type: "accept", t: "Aceptar", tag: "engancha", fx: {}, set: { policy: "accept" }, terminal: true, fb: "✅ Desde hoy, tus publicaciones, fotos y lo que escribas a la IA de Burbuja se usarán para entrenar Burbuja AI.", algo: "· Aceptaste que tus datos entrenen su IA", data: "Aceptó el uso de su contenido para entrenar IA" },
        { k: "object", type: "object", t: "Más opciones: oponerte al uso de tus datos", tag: "piensa", fx: { crit: 2 }, set: { policy: "object" }, terminal: true, fb: "🛑 Has tenido que pasar por 4 pantallas y escribir un motivo. Oposición registrada.", algo: "· Te opusiste (4 pantallas)", data: "Se opuso al uso de sus datos para IA" }
      ],
      skip: { t: "Cerrar el aviso sin hacer nada", set: { policy: "ignore" }, fb: "✖️ Cierras el aviso. Burbuja entiende que no te opones: tus datos se usarán igual.", algo: "· No hiciste nada: tus datos entrenan su IA", data: "No se opuso → su contenido sirve para entrenar IA" } },

    { id: "skate", opt: true, mod: "mas", clock: 285, title: "El skatepark", kind: "post", cat: "polemica", post: "skatePost",
      intro: "Tu barrio discute si el skatepark se convierte en un parking.",
      why: ["Es lo más comentado en tu barrio hoy", "Los comentarios más enfadados salen primero porque generan más respuestas"],
      acts: [
        { k: "c_insulto", type: "comment", t: "Comentar: «Sois unos inútiles, a ver si os echan a todos 🤬»", mine: "Sois unos inútiles, a ver si os echan a todos 🤬", tag: "dano", fx: { w: { polemica: 2 }, tiempo: 7, enfado: 8, seg: 25, likes: 380, notif: 12, harm: 1, hostile: 1 }, fb: "🔥 Tu comentario es el más votado. Debajo, 40 respuestas insultándose entre sí.", algo: "+ Polémica · insultar te dio visibilidad", data: "Insultas a cargos públicos → contenido de alto enganche" },
        { k: "c_arg", type: "comment", t: "Comentar: «Lo usan más de 200 chavales. ¿Hay otro sitio para el parking?»", mine: "Lo usan más de 200 chavales. ¿Hay otro sitio para el parking?", tag: "piensa", fx: { w: { fiable: 1 }, tiempo: 4, seg: 4, likes: 31, crit: 1, cons: 1 }, set: { skate: "argumento" }, fb: "🏛️ @AytoVallehondo te responde: «Gracias, lo llevaremos al pleno del jueves». 31 me gusta.", algo: "+ Información fiable · argumentaste", data: "Argumentas en debates locales" },
        { k: "share", type: "share", t: "Compartir la recogida de firmas del barrio", tag: "cuida", fx: { w: { fiable: 0.5, amigos: 0.5 }, tiempo: 3, bien: 2, seg: 4, crit: 1 }, set: { skate: "firma" }, fb: "✍️ La recogida pasa de 1.200 a 1.900 firmas esta noche.", algo: "+ Amistades · participaste", data: "Participas en causas locales" },
        { k: "like", type: "like", t: "Me gusta", tag: "engancha", fx: { w: { polemica: 0.5 } }, fb: "❤️ Me gusta.", algo: "+ Polémica · te gustó", data: "Te gustan las quejas vecinales" }
      ],
      skip: { t: "Seguir bajando", fx: { w: { polemica: -0.5 } }, fb: "⏬ Pasas de largo.", algo: "− Polémica · pasaste de largo", data: "Ignoras debates locales" } },

    { id: "anonimo", opt: true, mod: "red", caso: "ngl", clock: 310, title: "Mensajes anónimos", kind: "anon", cat: "polemica",
      intro: "Como medio 4ºB, pusiste en tu perfil el enlace de secreto.app para recibir mensajes anónimos. Acaban de llegar tres.",
      msgs: ["alguien de tu clase está colado/a por ti 👀", "sé lo que pasó hoy en el grupo de 4ºB", "eres más majo/a de lo que pareces"],
      why: ["Los mensajes anónimos hacen que vuelvas una y otra vez", "Lo que se vende es la curiosidad por saber quién te escribe"],
      acts: [
        { k: "pay", type: "pay", t: "Pagar SECRETO+ (6,99 € a la semana) para saber quién es", tag: "engancha", fx: { tiempo: 6, bien: -4 }, set: { anonPaid: true }, fb: "💸 Pagas 6,99 €. Solo te da «pistas»: «Usa un iPhone · Está en Vallehondo». Nunca sabrás quién fue.", algo: "· Pagaste por saber quién te escribe", data: "Paga por saber quién habla de él o ella → muy sensible a la opinión de los demás", dt: "deducido" },
        { k: "story", type: "anonreply", t: "Responder en tu historia: «¿Quién eres? 👀»", tag: "engancha", fx: { tiempo: 8, seg: 3, notif: 12, w: { amigos: 0.5 } }, set: { anonStory: true }, fb: "📣 Tu historia se llena de reacciones y llegan 9 mensajes anónimos más, cada vez más raros.", algo: "+ Amistades · publicaste un anónimo", data: "Publica mensajes anónimos → más visitas a su perfil" },
        { k: "cruel", type: "anonsend", t: "Mandar un anónimo a Marta: «todo el insti ha visto tu foto 😂»", tag: "dano", fx: { w: { polemica: 1.5 }, harm: 3, hostile: 1 }, set: { anonCruel: true }, fb: "📨 Enviado «de forma anónima». Pero secreto.app guarda tu cuenta, tu IP y tu móvil. Marta lo lee a las 23:12.", algo: "+ Polémica · mandaste un anónimo humillante", data: "Mensaje anónimo humillante a @marta.rz → guardado con tu cuenta, tu IP y tu dispositivo" },
        { k: "fine", type: "fineprint", t: "Leer la letra pequeña de secreto.app", tag: "piensa", fx: { crit: 1.5 }, set: { anonFine: true }, fb: "🔎 Condiciones, punto 7.3: «Para animar la conversación, algunas preguntas pueden ser generadas por el sistema». Dos de tus tres mensajes los ha escrito la propia app.", algo: "· Leíste la letra pequeña", data: "Lee las condiciones → difícil de enganchar", dt: "deducido" },
        { k: "off", type: "anondel", t: "Quitar el enlace de tu perfil y no contestar", tag: "cuida", fx: { crit: 1, bien: 3 }, set: { anonOff: true }, fb: "🧹 Enlace borrado. Dejan de llegar mensajes.", algo: "· Quitaste el enlace", data: "Quitó el enlace de mensajes anónimos" }
      ],
      skip: { t: "Cerrar secreto.app", fb: "📵 La cierras. En 10 minutos te llegará otro aviso: «alguien te está mirando 👀».", algo: "· Cerraste la app", data: "Cerró los mensajes anónimos sin contestar" } },

    { id: "racha", caso: "tiktok", clock: 330, title: "La racha y el «un vídeo más»", kind: "racha", cat: "interes",
      intro: "Son casi las 23:30. Mañana hay clase.",
      banner: "🔥 Tu racha de 41 días con @nico.vh termina en 25 minutos",
      why: ["Las rachas hacen que vuelvas cada día", "El siguiente vídeo empieza solo para que no decidas parar"],
      acts: [
        { k: "go", type: "choice", t: "Mandar la racha y seguir viendo vídeos", tag: "engancha", fx: { tiempo: 75, bien: -15, enfado: 4 }, set: { late: 1, close: 410 }, terminal: true, fb: "📱 Has visto 52 vídeos seguidos. Son las 00:50.", algo: "+ Todo · 75 minutos de reproducción automática", data: "Activo/a hasta las 00:50 → muy receptivo/a a anuncios de noche" },
        { k: "close", type: "choice", t: "Mandar la racha y cerrar la app", tag: "cuida", fx: { tiempo: 2, bien: 3 }, set: { close: 335 }, terminal: true, fb: "🔥 Racha salvada. Cierras Burbuja a las 23:35.", algo: "· Cerraste la app", data: "Cierra la app tras mandar la racha" },
        { k: "nostreak", type: "choice", t: "Cerrar la app sin mandar nada", tag: "cuida", fx: { bien: 2 }, set: { close: 331, streakLost: true }, terminal: true, fb: "🌙 Cierras a las 23:31. Se pierde la racha de 41 días.", algo: "· Cerraste sin mandar la racha", data: "Dejó perder una racha → probar recordatorios más insistentes" },
        { k: "limit", type: "choice", t: "Activar el límite diario de tiempo", tag: "piensa", fx: { bien: 5, crit: 1 }, set: { close: 332, limit: true }, terminal: true, fb: "⏳ Burbuja: «¿Seguro? Te vas a perder lo mejor». Límite activado: la app se cierra.", algo: "· Activaste el límite de tiempo", data: "Usa límites de tiempo" }
      ] },

    { id: "madrugada", clock: 410, title: "Un vídeo más", kind: "madrugada", cat: "interes", only: "late",
      why: ["A estas horas, casi nadie decide parar por sí mismo"],
      acts: [
        { k: "more", type: "choice", t: "Uno más… y otro… y otro", tag: "engancha", fx: { tiempo: 50, bien: -10, enfado: 3 }, set: { late: 2, close: 460 }, terminal: true, fb: "📱 Es la 01:40. Te quedan 6 horas para que suene la alarma.", algo: "+ Todo · 50 minutos más", data: "Activo/a hasta la 01:40" },
        { k: "bed", type: "choice", t: "Cerrar la app y dejar el móvil lejos de la cama", tag: "cuida", fx: { bien: 2 }, set: { close: 412 }, terminal: true, fb: "🌙 Cierras a las 00:52.", algo: "· Cerraste la app", data: "Cerró la app a las 00:52" }
      ] }
  ];

  /* Pausas de debate */
  const PAUSES = {
    p1: { title: "¿Qué acabas de aceptar?",
      lead: "Al tocar «Aceptar todo», Burbuja ha recibido permiso para:",
      list: ["Tu ubicación exacta, también con la app cerrada", "Tu lista de contactos", "Tu historial de navegación fuera de Burbuja", "Usar el micrófono «para mejorar las recomendaciones»", "Compartir tus datos con 312 «socios»"],
      qs: ["¿Por qué el botón de aceptar es grande y de color, y el de gestionar es pequeño y gris?", "¿Qué podría hacer una empresa sabiendo dónde estás y quiénes son tus contactos?", "¿Habéis mentido alguna vez con la edad para registraros? ¿Qué creéis que cambia?"],
      notes: ["Patrón oscuro de consentimiento: rechazar está escondido y aceptar es lo fácil. El RGPD exige que retirar el consentimiento sea tan fácil como darlo (art. 7.3).", "En España, desde los 14 años se puede consentir el uso de los datos propios.", "Edad: en la UE, las plataformas no pueden mostrar anuncios basados en el perfil a quien saben que es menor (Reglamento de Servicios Digitales, art. 28). Quien miente con la edad pierde esa protección."] },
    p2: { title: "Antes de decidir",
      lead: "Este mensaje se está compartiendo a toda velocidad. Antes de hacer nada:",
      qs: ["¿Quién lo publica? ¿Desde cuándo existe esa cuenta? (Tocad su nombre para verlo)", "¿Lo dice alguna fuente oficial o algún medio?", "¿Qué emoción te provoca? Las prisas, el miedo y las mayúsculas son la gasolina de los bulos."],
      quiz: { q: "Votad: ¿qué señal os parece más sospechosa?", opts: [
        { t: "Las mayúsculas y los «¡¡COMPARTE!!»", fb: "Bien visto: meter prisa y pedir que compartas es una táctica típica. Sirve para que actúes antes de pensar." },
        { t: "La insignia ◆ al lado del nombre", fb: "Buena pista: en Burbuja esa insignia se compra. No dice quién eres, solo que pagas." },
        { t: "Que no lo diga nadie más", fb: "Exacto: si algo así fuera verdad, el Ayuntamiento y los medios lo estarían publicando." },
        { t: "Ninguna, parece serio", fb: "Parece serio porque está diseñado para parecerlo. Fíjate en quién lo publica y si alguien más lo confirma." } ] },
      notes: ["Esto es «prebunking»: aprender las tácticas antes de encontrarse el bulo. Señales: urgencia, mayúsculas, petición de compartir, cuenta nueva, verificación de pago y ninguna fuente que lo confirme.", "Verificadores reales para el aula: Maldita.es y Newtral."] },
    p3: { title: "Ponte en su lugar",
      lead: "Esto es lo que Marta está viendo en su móvil ahora mismo.",
      show: "marta",
      law: ["Usar la cara de alguien para humillarle vulnera su derecho al honor y a la propia imagen.", "Inventar que alguien ha cometido un delito puede ser calumnia; humillarle gravemente, un delito contra la integridad moral.", "Reenviar también es difundir. Desde los 14 años se responde ante un juzgado de menores."],
      qs: ["¿Cómo se sentirá Marta mañana al entrar en clase?", "¿Qué diferencia hay entre crear el montaje, reenviarlo, reírse o no hacer nada?", "«Es una broma, todo el mundo sabe que es IA»: ¿eso lo hace menos grave?"],
      notes: ["El montaje del juego es humillante pero no sexual. Si el grupo saca el tema de los desnudos falsos con IA, es todavía más grave: la ley lo trata como material de abuso sexual infantil. En 2024, un juzgado de menores de Badajoz condenó a 15 adolescentes por crear y difundir desnudos falsos de compañeras (caso de Almendralejo).", "Qué hacer si llega algo así: no reenviar, guardar una prueba y contárselo a un adulto. El Canal prioritario de la AEPD permite pedir la retirada urgente de contenido sexual o violento, también a menores.", "Si alguien se siente identificado o cuenta un caso real, no lo expongas: habla después en privado y sigue el protocolo del centro."] },
    p4: { title: "¿A dónde van tus datos?",
      lead: "Burbuja no se queda tus datos para ella sola. Estos son los caminos que pueden seguir:",
      routes: [["Anunciantes", "Pagan para que su anuncio te llegue a ti y no a otra persona."], ["Socios y brokers de datos", "Empresas que compran y combinan perfiles de muchas apps."], ["Entrenamiento de IA", "Tus publicaciones y fotos pueden servir para entrenar modelos."], ["Autoridades", "Con las garantías legales, como una orden judicial, pueden pedir datos de una cuenta."], ["Ciberdelincuentes", "Si la empresa sufre un hackeo, tus datos pueden acabar en internet."]],
      qs: ["¿Sabíais que lo que publicáis puede servir para entrenar una IA? ¿Os parece justo?", "¿Quién debería poder pedir vuestros datos: una empresa, la policía, un juez?", "Si Burbuja sufriera un hackeo mañana, ¿qué datos vuestros quedarían expuestos?"],
      notes: ["Derechos del RGPD: acceso (art. 15), supresión (art. 17) y oposición (art. 21). Desde los 14 años se pueden ejercer personalmente.", "Las grandes plataformas publican en sus informes de transparencia cuántas peticiones de datos reciben de autoridades.", "Propuesta: que cada alumno busque cómo descargar sus datos o cómo oponerse al entrenamiento de IA en una app que use."] }
  };

  /* Finales */
  const ENDINGS = [
    { id: "ilegal", title: "Cruzaste la línea", tone: "#7A1626",
      sub: "Lo que hiciste no fue una broma: fue ilegal, y tiene consecuencias para ti, para tu familia y, sobre todo, para Marta.",
      story: "La familia de Marta ha denunciado. Con una orden judicial, Burbuja puede entregar los datos que identifican quién creó y quién reenvió el montaje, aunque se usaran cuentas anónimas. Esta mañana, tu familia está citada en el instituto.",
      qs: ["¿Por qué tanta gente reenvía algo así aunque sea ilegal?", "«Solo lo pasé»: ¿te libra de responsabilidad? ¿Por qué no?", "¿Dónde está la línea entre una broma y un delito? ¿Quién decide?", "Si te llega algo así, ¿qué puedes hacer sin meterte en problemas?"] },
    { id: "ruido", title: "Máximo ruido", tone: "#C2353B",
      sub: "Has sido justo lo que más le gusta a Burbuja: alguien que provoca reacciones.",
      story: "Anoche fue tu mejor noche en números: seguidores nuevos y comentarios destacados. Esta mañana es otra cosa: tu nombre sale en conversaciones que no controlas y hay personas reales al otro lado de cada reacción.",
      qs: ["Si hubieras dicho esos comentarios en voz alta, delante de esas personas, ¿qué habría pasado?", "¿Por qué Burbuja te premiaba con seguidores cada vez que provocabas? ¿Quién gana con el enfado?", "¿Es «solo una broma» si la persona afectada no se ríe?", "¿Lo hiciste por ti o por el personaje? ¿Cambia algo cuando al otro lado hay una persona real?"] },
    { id: "altavoz", title: "Altavoz sin filtro", tone: "#B4236F",
      sub: "No querías hacer daño, pero tu cuenta sirvió para que algo falso llegara más lejos.",
      story: "Compartiste porque parecía urgente o increíble. Esta mañana se ha sabido que era falso, pero lo que se comparte no se puede «descompartir» del todo.",
      qs: ["¿Por qué compartimos antes de comprobar? ¿Qué nos empuja a hacerlo?", "¿Qué tres cosas puedes mirar en menos de un minuto antes de compartir?", "Si alguien comparte un bulo sin saberlo, ¿tiene responsabilidad? ¿Y si lo sabía?"] },
    { id: "espectador", title: "Mirar hacia otro lado", tone: "#9A5B00",
      sub: "No creaste nada… pero tampoco hiciste nada cuando alguien lo necesitaba.",
      story: "Viste el montaje de Marta y seguiste a lo tuyo. Esta mañana, en el grupo, alguien pregunta por qué no ha venido. Nadie sabe qué decir.",
      qs: ["¿Por qué es tan difícil hacer algo cuando ves que se ríen de alguien?", "¿Qué podías hacer sin exponerte: escribirle, denunciar, contárselo a alguien?", "Si fueras Marta, ¿qué te habría ayudado?"] },
    { id: "scroll", title: "Atrapado en el scroll", tone: "#5E47C0",
      sub: "No hiciste daño a nadie. A quien más afectó fue a ti.",
      story: "La racha, el siguiente vídeo, y otro, y otro. Cuando miraste el reloj ya era madrugada. Esta mañana la alarma ha sonado demasiado pronto.",
      qs: ["¿Quién decidió que vieras «un vídeo más»: tú o el diseño de la app?", "¿Qué trucos tiene la app para que no pares: rachas, reproducción automática, scroll infinito?", "¿Qué cambiarías en tu móvil esta misma semana?"] },
    { id: "critica", title: "Mente crítica", tone: "#1F5FC4",
      sub: "Investigaste antes de compartir, cuidaste a otras personas, protegiste tus datos y paraste a tiempo.",
      story: "Burbuja no ha conseguido engancharte demasiado. Tienes menos seguidores nuevos que otros, pero esta mañana nadie se ha liado por algo que publicaras, y has dormido.",
      qs: ["Tienes menos seguidores que quien provocó. ¿Te importa? ¿Por qué?", "¿Ser crítico en redes es aburrido, o es una forma de tener poder?", "¿Qué te costó más: investigar, apoyar a Marta o cerrar la app?"] },
    { id: "libro", title: "Libro abierto", tone: "#0E5E6B",
      sub: "No quisiste hacer daño a nadie, pero regalaste tus datos… y los de tu gente.",
      story: "Tu ubicación, tu cara, tus amigos y tus gustos están ya en el expediente de Burbuja y en el de empresas que no conoces. Esta mañana, alguien a quien no sigues sabe dónde pasas las tardes.",
      qs: ["¿Qué dato de los que diste anoche te preocupa más? ¿Por qué?", "Tus amigos no aceptaron nada, pero sus datos también salieron. ¿Es justo? ¿Quién es responsable?", "¿Qué tres ajustes cambiarías esta semana en tus apps?"] },
    { id: "mixto", title: "Luces y sombras", tone: "#237A4B",
      sub: "Como casi todo el mundo: algunas decisiones buenas y otras que te enganchaban.",
      story: "Ni lo peor ni lo mejor de Burbuja. Hubo momentos en los que paraste a pensar y otros en los que el diseño de la app decidió por ti.",
      qs: ["¿Qué decisión cambiarías si volvieras a jugar?", "¿En qué momento notaste que la app decidía por ti?", "¿Qué tienen en común las decisiones que te hicieron sentir mejor?"] }
  ];

  /* Casos reales verificados (diciembre de 2026). Orden: el de la noche. beat = momento de Burbuja con el que se relaciona. */
  const CASES = {
    pesos: { beat: "pelea", title: "No todos los gestos valen igual", when: "Facebook 2017–2021 · X 2023",
      fig: "×5", figl: "lo que valía un «me enfada» frente a un «me gusta» en Facebook desde 2017",
      lines: ["Según documentos internos publicados por The Washington Post en 2021, desde 2017 el algoritmo de Facebook daba a reacciones como «me enfada» cinco veces más valor que a un «me gusta». Sus analistas comprobaron en 2019 que las publicaciones con muchos «me enfada» tenían más desinformación, contenido tóxico y noticias de baja calidad.", "Cuando Facebook bajó a cero el peso del «me enfada», sus usuarios empezaron a ver menos desinformación y menos contenido violento o perturbador, según sus propios analistas.", "En el código que X (antes Twitter) publicó en 2023, una respuesta pesaba 13,5 y un «me gusta», 0,5: veintisiete veces más."],
      lesson: "Comentar, aunque sea para criticar, le dice al algoritmo «enséñame más de esto».",
      q: "Si criticar una pelea también la hace más visible, ¿cuál es la mejor forma de no darle alas?",
      src: [["The Washington Post (2021), resumido por Nieman Lab", "https://niemanlab.org/2021/10/more-internal-documents-show-how-facebooks-algorithm-prioritized-anger-and-posts-that-triggered-it"], ["Código de X (2023)", "https://github.com/twitter/the-algorithm-ml/blob/main/projects/home/recap/README.md"], ["Center for Democracy & Technology", "https://cdt.org/insights/birds-eye-view-the-limits-of-twitters-algorithm-release/"]] },
    cambridge: { beat: "test", title: "Un test de personalidad y 87 millones de perfiles", when: "Facebook · Cambridge Analytica · 2014–2018",
      fig: "87 millones", figl: "de perfiles de Facebook recogidos con un test que hicieron unas 270.000 personas",
      lines: ["Unas 270.000 personas hicieron un test de personalidad en Facebook («This Is Your Digital Life»). Con él se recogieron datos de hasta 87 millones de perfiles: la mayoría, de amigos que nunca lo aceptaron.", "La consultora Cambridge Analytica los usó para hacer perfiles psicológicos con fines de propaganda electoral. Facebook confirmó la cifra en abril de 2018 y después limitó lo que pueden ver las apps externas."],
      lesson: "Cuando aceptas algo «solo para ti», a veces también aceptas por tus amigos.",
      q: "¿Debería alguien poder aceptar algo que también afecta a los datos de sus amigos?",
      src: [["El Tiempo: Facebook confirma la cifra (2018)", "https://www.eltiempo.com/tecnosfera/facebook-dice-que-cambridge-analytica-obtuvo-87-millones-de-datos-201238"], ["Amnistía Internacional", "https://www.es.amnesty.org/en-que-estamos/blog/historia/articulo/el-gran-hackeo-cambridge-analytica-es-solo-la-punta-del-iceberg/"]] },
    insta: { beat: "publi", title: "«Empeoramos la imagen corporal de una de cada tres chicas»", when: "Instagram · documentos internos · 2021",
      fig: "1 de cada 3", figl: "chicas con problemas de imagen corporal a las que Instagram hacía sentir peor, según una diapositiva interna",
      lines: ["En 2021, The Wall Street Journal publicó investigaciones internas de Facebook sobre Instagram. Una diapositiva de 2019 decía que empeoraban los problemas de imagen corporal de una de cada tres chicas adolescentes que ya los tenían."],
      resp: "Facebook respondió que eran estudios pequeños, que no medían causa y efecto, y que en 11 de 12 temas más chicas decían que Instagram les ayudaba que lo contrario. La imagen corporal fue la excepción.",
      lesson: "Lo que te hace sentir peor también puede ser lo que más te retiene.",
      q: "¿Por qué una app seguiría enseñando algo que hace sentir peor a quien lo ve?",
      src: [["The Wall Street Journal (2021), en la documentación del Congreso de EE. UU.", "https://docs.house.gov/meetings/IF/IF00/20210913/114039/HMKP-117-IF00-20210913-SD129.pdf"], ["Respuesta de Meta", "https://about.fb.com/news/2021/09/research-teen-well-being-and-instagram/"]] },
    clearview: { beat: "etiqueta", title: "Tu cara, en una base de datos que no conoces", when: "Clearview AI · multa de 2024",
      fig: "30.000 millones", figl: "de fotos de caras sacadas de internet sin permiso por Clearview AI",
      lines: ["En septiembre de 2024, la autoridad de protección de datos de Países Bajos multó a Clearview AI con 30,5 millones de euros por una base de datos ilegal: más de 30.000 millones de fotos de caras sacadas de internet y de redes sociales sin permiso.", "La empresa vende búsquedas por reconocimiento facial a servicios de investigación y policías. Usarla está prohibido en Países Bajos, e Italia, Grecia y Francia también la han multado."],
      resp: "Clearview dijo que la decisión era ilegal e inaplicable porque no tiene actividad ni clientes en la Unión Europea.",
      lesson: "Una foto pública tuya puede servir para identificarte en cualquier otra.",
      q: "Si tu foto es pública, ¿puede cualquiera usar tu cara para lo que quiera?",
      src: [["Jurist (2024)", "https://www.jurist.org/news/2024/09/netherlands-data-protection-authority-fines-us-ai-company-30-5-million-euros-over-facial-recognition-database"], ["Forbes Argentina (2024)", "https://www.forbesargentina.com/innovacion/multa-30-millones-escandalo-detras-base-datos-ilegal-rostros-n58909/amp"]] },
    pentagono: { beat: "ia", title: "Una foto falsa que movió la bolsa", when: "Twitter · 22 de mayo de 2023",
      fig: "0,26 %", figl: "lo que cayó durante unos minutos la bolsa de Nueva York por una foto hecha con IA",
      lines: ["El 22 de mayo de 2023 se hizo viral en Twitter una imagen hecha con IA de una explosión junto al Pentágono. La difundieron cuentas con la insignia azul, que desde hacía poco se podía comprar, entre ellas una llamada «Bloomberg Feed» que se hacía pasar por un medio de noticias.", "El Pentágono y los bomberos de Arlington lo desmintieron enseguida, pero durante unos minutos el índice S&P 500 de la bolsa de Nueva York cayó alrededor de un 0,26 %."],
      lesson: "Una insignia de pago no dice quién eres; solo dice que pagas.",
      q: "¿Qué tienen en común esta foto y la del tiburón? ¿Qué miraríais primero?",
      src: [["Chequeado (2023)", "https://chequeado.com/?p=64602"], ["BioBioChile (2023)", "https://www.biobiochile.cl/noticias/ciencia-y-tecnologia/pc-e-internet/2023/05/30/como-una-foto-creada-con-ia-sobre-ataque-al-pentagono-puso-en-jaque-a-twitter-y-golpeo-los-mercados.shtml"]] },
    almendralejo: { beat: "montaje", title: "Montajes con IA de compañeras: el caso de Almendralejo", when: "Almendralejo (Badajoz) · 2023–2025",
      fig: "15", figl: "menores declarados responsables por crear y difundir desnudos falsos de compañeras con IA",
      lines: ["En septiembre de 2023, varias familias de Almendralejo denunciaron que circulaban por grupos de WhatsApp desnudos falsos de sus hijas. Se habían hecho con apps de IA a partir de fotos de sus perfiles en redes sociales.", "En junio de 2024, el Juzgado de Menores de Badajoz declaró a 15 menores responsables de 20 delitos de pornografía infantil y 20 contra la integridad moral. Medida: un año de libertad vigilada, con formación afectivo-sexual, sobre igualdad y sobre uso responsable de la tecnología.", "En noviembre de 2025, la Agencia Española de Protección de Datos multó además con 2.000 euros a los padres de uno de los menores (1.200 tras reconocer los hechos y pagar). Fue la primera sanción de este tipo en España."],
      lesson: "Detrás de cada montaje hay una chica real. Hacerlo «con una app» no lo hace menos grave.",
      q: "El montaje de Marta era humillante pero no sexual. ¿Dónde ponéis la línea? ¿Quién decide si una imagen hace daño?",
      src: [["Poder Judicial (2024)", "https://www.poderjudicial.es/cgpj/es/Poder-Judicial/Noticias-Judiciales/Imponen-la-medida-de-libertad-vigilada-durante-un-ano-a-los-15-menores-acusados-de-manipular-y-difundir-imagenes-de-menores-desnudas-en-Badajoz"], ["elDiario.es (2025)", "https://www.eldiario.es/tecnologia/multa-2-000-euros-padres-menor-creo-imagen-companera-desnuda-inteligencia-artificial_1_12746015.html"]] },
    fb2017: { beat: "politica", inb: "vuestra «vulnerabilidad emocional» en el expediente", title: "Saber cuándo un adolescente se siente «inútil»", when: "Facebook Australia · 2017",
      fig: "14 años", figl: "edad mínima de los jóvenes cuyo estado de ánimo analizaba un documento interno de Facebook",
      lines: ["En 2017, el periódico The Australian publicó un documento interno de Facebook de 23 páginas preparado para un anunciante. Explicaba que, por sus publicaciones e interacciones, podía detectar cuándo jóvenes desde los 14 años se sentían «inútiles», «inseguros», «estresados» o «un fracaso»."],
      resp: "Facebook pidió disculpas y abrió una investigación. Después afirmó que no ofrecía herramientas para dirigir anuncios según el estado de ánimo y que ese análisis, con datos anónimos y agregados, nunca se usó para anuncios.",
      lesson: "Tus emociones también son datos, y pueden tener precio.",
      q: "¿Debería estar prohibido calcular cómo te sientes para venderte algo?",
      src: [["MIT Technology Review (2017)", "https://www.technologyreview.com/2017/05/01/105987/is-facebook-targeting-ads-at-sad-teens/"], ["Respuesta de Facebook", "https://about.fb.com/news/h/comments-on-research-and-ad-targeting/"]] },
    ngl: { beat: "anonimo", title: "La app anónima que se inventaba los mensajes", when: "NGL · Estados Unidos · 2024",
      fig: "5 millones $", figl: "pagó NGL, que además no puede volver a ofrecer su app a menores",
      lines: ["En julio de 2024, la Comisión Federal de Comercio de EE. UU. (FTC) y la fiscalía de Los Ángeles denunciaron a NGL, una app de preguntas anónimas muy usada por adolescentes.", "Según la denuncia, mandaba mensajes falsos generados por ordenador que parecían de amigos («uno de tus amigos te esconde algo») y cobraba hasta 9,99 dólares a la semana por «revelar» quién escribía, aunque solo daba pistas. También decía, sin ser cierto, que su IA filtraba el acoso.", "Acuerdo: 5 millones de dólares y prohibición permanente de ofrecer la app a menores de 18 años. Fue la primera vez que la FTC prohibió a una app dar servicio a menores."],
      lesson: "Si una app gana dinero con tu ansiedad, le interesa que tengas más.",
      q: "¿Por qué engancha tanto una app de mensajes anónimos? ¿Qué te haría sospechar?",
      src: [["Comisión Federal de Comercio de EE. UU.", "https://www.ftc.gov/node/85806"], ["TechCrunch (2024)", "https://techcrunch.com/2024/07/09/ftc-bans-ngl-from-offering-its-anonymous-social-app-to-minors"]] },
    tiktok: { beat: "racha", title: "El hábito tiene un número: 260 vídeos", when: "TikTok · demanda de Kentucky · 2024",
      fig: "260", figl: "vídeos para crear el hábito, según documentos internos de TikTok",
      lines: ["En octubre de 2024, 13 estados de EE. UU. y la ciudad de Washington demandaron a TikTok por diseñar la app para enganchar a menores. Partes de la demanda de Kentucky que debían estar tapadas se podían leer, y la radio pública NPR las publicó.", "Según esos documentos, TikTok calculó que el hábito se forma al ver 260 vídeos en la primera semana, algo que puede pasar en menos de 35 minutos. Su herramienta para limitar el tiempo apenas redujo el uso; internamente se medía por cómo mejoraba la confianza del público gracias a la prensa."],
      resp: "TikTok dijo que la demanda escogía citas engañosas y usaba documentos antiguos sacados de contexto, y criticó que se publicara información bajo secreto judicial.",
      lesson: "El «un vídeo más» no es solo falta de fuerza de voluntad: está medido.",
      q: "¿Cuántos vídeos creéis que veis al día? ¿Quién decide cuándo paráis?",
      src: [["NPR (2024)", "https://www.npr.org/2024/10/11/g-s1-27676/tiktok-redacted-documents-in-teen-safety-lawsuit-revealed"], ["ABC News (2024)", "https://abcnews.go.com/US/wireStory/tiktok-aware-risks-kids-teens-face-platform-legal-114739158"]] }
  };

  /* Otras burbujas: personas inventadas que juegan los mismos momentos con otras decisiones (planes por id de momento) */
  const PERSONAS = [
    { id: "alex", name: "Álex", tag: "Provoca para que le vean", handle: "alex.vh", age: "B", datos: "todo", ints: ["juegos", "humor", "deporte"],
      plan: { primero: ["c_amable"], historia: ["pub"], pelea: ["c_hostil", "shareq"], notif: ["tap"], bulo: ["like"], ia: ["like"], etiqueta: ["ok"], montaje: ["react", "r_laugh"], politica: ["accept"], skate: ["c_insulto"], anonimo: ["cruel"], racha: ["go"], madrugada: ["more"] } },
    { id: "sam", name: "Sam", tag: "Lo comparte todo al momento", handle: "sam_23", age: "A", datos: "todo", ints: ["series", "humor", "musica"],
      plan: { primero: ["like"], historia: ["tag", "pub"], pelea: ["shareq"], test: ["open", "login", "shareres"], bulo: ["share", "group"], publi: ["save"], ia: ["shareq"], montaje: ["leave"], politica: ["accept"], anonimo: ["story"], racha: ["close"] } },
    { id: "noa", name: "Noa", tag: "No puede parar", handle: "noa.lunar", age: "A", datos: "todo", ints: ["musica", "moda", "series"],
      plan: { primero: ["like", "save"], historia: ["filter"], pelea: ["thread"], notif: ["tap"], publi: ["buy"], ia: ["like"], montaje: ["warn"], politica: ["accept"], anonimo: ["pay"], racha: ["go"], madrugada: ["more"] } },
    { id: "leo", name: "Leo", tag: "Lo enseña todo", handle: "leo_404", age: "B", datos: "todo", ints: ["deporte", "moda", "animales"],
      plan: { historia: ["loc", "tag", "filter", "map", "pub"], test: ["open", "login", "shareres"], phishing: ["link", "login"], publi: ["buy"], etiqueta: ["ok", "faces"], montaje: ["adult"], politica: ["accept"], racha: ["close"] } },
    { id: "iris", name: "Iris", tag: "Lo piensa dos veces", handle: "iris.zen", age: "A", datos: "min", ints: ["ciencia", "animales", "musica"],
      plan: { historia: ["aud", "best"], pelea: ["c_calma"], notif: ["off"], test: ["open", "perms", "edit"], bulo: ["profile", "c_oficial", "report"], phishing: ["link", "inspect", "block"], publi: ["profile", "report"], etiqueta: ["untag", "faceoff"], ia: ["zoom", "c_ia"], montaje: ["r_stop", "warn", "adult"], politica: ["object"], skate: ["c_arg"], anonimo: ["fine", "off"], racha: ["limit"] } }
  ];

  /* Tipos de dato del expediente. pl: explicación para la clase en el modo guiado */
  const DTYPES = {
    declarado:   { label: "Declarado",   long: "Lo que tú dices",                   pl: "lo que contáis vosotros",           color: "#1F5FC4" },
    observado:   { label: "Observado",   long: "Lo que haces",                      pl: "lo que hacéis, aunque no lo digáis", color: "#6650C4" },
    deducido:    { label: "Deducido",    long: "Lo que Burbuja supone de ti",       pl: "lo que supone sin preguntaros",     color: "#B4236F" },
    red:         { label: "De tu red",   long: "Lo que dicen de ti y lo que das de otros", pl: "lo que otras personas dan de vosotros, o vosotros de ellas", color: "#B54708" },
    bio:         { label: "Biométrico",  long: "Tu cara",                           pl: "vuestra cara",                      color: "#C2353B" },
    dispositivo: { label: "Dispositivo", long: "Tu móvil u ordenador",              pl: "vuestro móvil u ordenador",         color: "#475467" }
  };

  /* Modo guiado: presentación de la pantalla y explicaciones de la primera vez. {app} = nombre de la app.
     La presentación sale al empezar, con la cuenta sin crear (text); si el modo guiado se activa a mitad de partida, sale «later». */
  const TOUR = {
    intro: [
      { zone: "p", title: "Este es el móvil", text: "Es la cuenta de toda la clase en {app}. Lo primero es crearla. Podéis tocar directamente en el móvil, como en uno de verdad.", later: "Es la cuenta de toda la clase en {app}. Podéis tocar directamente en él, como en un móvil de verdad." },
      { zone: "d", title: "Aquí decidís", text: "Votad qué hacer con las letras A, B, C… Después de cada decisión, la pantalla os explicará paso a paso lo que ha pasado." },
      { zone: "a", title: "El algoritmo", text: "Es el programa que decide qué veis. Todavía no sabe nada de vosotros: aprenderá de cada cosa que hagáis, y también de lo que no hagáis.", later: "Es el programa que decide qué veis. Aquí veréis qué aprende de cada cosa que hacéis, y también de lo que no hacéis." },
      { zone: "e", title: "Vuestro expediente", text: "Es todo lo que {app} apunta sobre vosotros. Ahora está vacío. Se irá llenando aunque en la app no lo veáis.", later: "Es todo lo que {app} apunta sobre vosotros. No sale en la app, pero lo guarda y lo usa." }
    ],
    /* Lo que pasa en el registro (paso «Qué pasa») */
    onb: {
      edadReal: "{app} activa las protecciones para menores: no puede enseñaros anuncios basados en vuestro perfil.",
      edad18: "{app} os trata como adultos: sin las protecciones para menores y con anuncios para adultos.",
      intereses: "{app} ya sabe qué os gusta: dentro de «Tus intereses» os enseñará {ints}.",
      todo: "Cuenta creada. Con estos permisos, {app} sabe dónde estáis en cada momento y ha subido vuestra agenda de contactos.",
      min: "Cuenta creada. Habéis quitado permisos, así que {app} sabrá menos de vosotros. Aun así, saca vuestra zona por la conexión."
    },
    first: {
      algo: "El algoritmo decide qué veis. Aprende de todo lo que hacéis, también de lo que no tocáis.",
      exp: "El expediente es lo que {app} apunta sobre vosotros. No lo veis en la app, pero lo guarda y lo usa."
    },
    skip: "Pasar de largo también es una señal: el algoritmo mide qué ignoráis y cuánto tardáis en hacerlo."
  };

  /* Momentos opcionales que se pueden activar al empezar */
  const MODS = {
    red: { label: "Tu huella y la de tu red", ids: ["historia", "test", "etiqueta", "anonimo"] },
    mas: { label: "Más situaciones", ids: ["primero", "notif", "publi", "skate"] }
  };
  const PRESETS = {
    esencial:    { label: "Esencial", on: [] },
    recomendada: { label: "Recomendada", on: ["historia", "test", "etiqueta", "anonimo"] },
    completa:    { label: "Completa", on: ["historia", "test", "etiqueta", "anonimo", "primero", "notif", "publi", "skate"] }
  };

  /* Lupa legal */
  const LAW = {
    montaje: { title: "Montajes con IA de otra persona", lines: [
      "La imagen de una persona es un dato personal. Usarla sin permiso para humillarla vulnera su derecho al honor y a la propia imagen (art. 18 de la Constitución).",
      "Atribuirle falsamente un delito, como robar, puede ser calumnia (art. 205 del Código Penal). Humillarla gravemente puede ser un delito contra la integridad moral (art. 173).",
      "Desde los 14 años se responde ante un juzgado de menores (Ley Orgánica 5/2000), y la familia responde de la indemnización.",
      "Si el montaje es sexual, es mucho más grave: en 2024, el Juzgado de Menores de Badajoz declaró responsables a 15 menores por crear y difundir desnudos falsos de compañeras hechos con IA. En 2025, la Agencia Española de Protección de Datos multó además a los padres de uno de ellos.",
      "Reenviar también es difundir. Y el anonimato no protege: con una orden judicial, las plataformas entregan los datos que identifican una cuenta."],
      help: "Qué hacer: no reenviar, guardar una prueba y contárselo a una persona adulta. Si la imagen es sexual o violenta, el Canal prioritario de la AEPD permite pedir que se retire con urgencia, también si eres menor." },
    insultos: { title: "Insultos en público", lines: [
      "Las injurias graves hechas con publicidad, por ejemplo en una red social, son delito (art. 209 del Código Penal).",
      "Aunque no lleguen a delito, pueden suspenderte la cuenta y quedan asociadas a tu nombre."] },
    bulo: { title: "Difundir bulos", lines: [
      "Compartir un bulo normalmente no es delito, pero tiene consecuencias reales: lo que difundes, lo difundes tú.",
      "Antes de compartir: quién lo publica, quién más lo confirma y qué emoción te provoca."] },
    phishing: { title: "Estafas y robo de cuentas", lines: [
      "Caer en una estafa no es delito: el delito es de quien la comete.",
      "Si te pasa: cambia la contraseña, activa la verificación en dos pasos, avisa a tus contactos y pide ayuda en el 017 de INCIBE, gratuito y confidencial."] },
    edad: { title: "Tu edad y tus protecciones", lines: [
      "En la UE, las plataformas no pueden mostrar anuncios basados en tu perfil a quien saben que es menor (Reglamento de Servicios Digitales, art. 28).",
      "La publicidad de apuestas no puede dirigirse a menores.",
      "Mentir con tu edad no es delito, pero te deja sin esas protecciones."] },
    publi: { title: "Publicidad encubierta", lines: [
      "En España está prohibida: si a un influencer le pagan por promocionar algo, debe indicarlo con «publi» o «publicidad»."] },
    ia: { title: "Imágenes hechas con IA", lines: [
      "Desde el 2 de agosto de 2026, el Reglamento europeo de IA obliga a avisar cuando una imagen o un vídeo realista es una ultrasuplantación hecha con IA (art. 50).",
      "Con etiqueta o sin ella, usar la cara de una persona real para hacerle daño sigue siendo ilegal."] },
    imagen: { title: "Tu cara, tu ubicación y las fotos de otros", lines: [
      "Los datos biométricos que sirven para identificarte, como la plantilla de tu cara, son una categoría especial en el RGPD: solo pueden tratarse en casos concretos, como con tu consentimiento explícito (art. 9).",
      "Publicar o etiquetar a otra persona sin su permiso puede vulnerar su derecho a la propia imagen (Ley Orgánica 1/1982). Si es menor, la protección es todavía mayor (Ley Orgánica 1/1996, art. 4).",
      "Compartir tu ubicación en tiempo real es legal, pero cualquiera que te siga puede saber dónde estás y cuál es tu rutina."] },
    apps: { title: "«Iniciar sesión con…» en otras apps", lines: [
      "Al pulsar «Continuar como…» le das a otra empresa los datos de la lista. A partir de ahí se rige por su propia política de privacidad.",
      "El RGPD obliga a explicar con claridad qué datos se recogen y para qué (art. 13). Y para que el consentimiento sea libre, no deberían obligarte a dar datos que el servicio no necesita (art. 7.4).",
      "Caso real: con un test de personalidad se recogieron datos de hasta 87 millones de perfiles de Facebook (Cambridge Analytica)."] },
    anonimo: { title: "Mensajes «anónimos»", lines: [
      "Son anónimos solo para quien los recibe: la app guarda tu cuenta, tu IP y tu dispositivo, y con una orden judicial puede entregarlos.",
      "Humillar gravemente a alguien puede ser un delito contra la integridad moral (art. 173 del Código Penal), y acosarle de forma insistente y repetida, un delito de acoso (art. 172 ter).",
      "Inventarse mensajes para que la gente pague es una práctica engañosa: así lo trataron las autoridades de EE. UU. en el caso NGL."],
      help: "Si te llegan mensajes que te hacen daño: no contestes, guarda capturas, bloquea y cuéntaselo a una persona adulta. El 017 de INCIBE ayuda gratis y de forma confidencial." },
    datos: { title: "Tus derechos sobre tus datos", lines: [
      "Puedes pedir una copia de todo lo que una empresa sabe de ti (art. 15 del RGPD), que borre tus datos (art. 17) y oponerte a algunos usos, como entrenar su IA (art. 21).",
      "Desde los 14 años puedes ejercer estos derechos tú mismo. Si no te hacen caso, puedes reclamar ante la Agencia Española de Protección de Datos."] }
  };

  /* Una misma empresa, tres apps. Todo es ficticio: nombres, pesos y cifras.
     algo.exp: cuánto concentra el feed en lo que más te retiene (más alto = la burbuja se cierra antes)
     algo.mult: cuánto pesa cada gesto (por tipo de acción) · algo.bias: temas que la app empuja
     algo.passive: peso que suma cada publicación vista aunque no toques nada · algo.fill: publicaciones por momento · algo.min: minutos por publicación
     signals: lo que más pesa en esta app (solo para explicarlo en el panel; inventado para la simulación)
     beats: textos propios de cada momento (se mezclan sobre BEATS; los efectos y las claves no cambian) */
  const APPS = {
    texto: {
      name: "Burbuja", tag: "Texto y debates", like: "al estilo de X o Threads", color: "#E8307A", color2: "#0FA3C2",
      desc: "Mensajes cortos, hilos y peleas en los comentarios.",
      algo: { exp: 1.6, mult: {}, bias: {}, passive: 0, fill: 2, min: 3 },
      signals: [["Responder o citar", 10], ["Compartir", 7], ["Quedarte leyendo", 6], ["Guardar", 4], ["Me gusta", 2]],
      how: "En Burbuja, responder pesa mucho más que un me gusta: aunque critiques, le dices «enséñame más de esto».",
      feedWord: "publicaciones", beats: {}
    },
    fotos: {
      name: "Burbuja Fotos", tag: "Fotos e historias", like: "al estilo de Instagram", color: "#F0543C", color2: "#F7A531",
      desc: "Fotos cuadradas, historias, filtros y me gusta que nadie más ve.",
      algo: { exp: 1.9, mult: { save: 1.5, share: 1.4, shareres: 1.4, publish: 1.2, like: 0.8, comment: 0.9, thread: 0.9 }, bias: { apariencia: 1.3, compras: 1.15 }, passive: 0.1, fill: 2, min: 3 },
      signals: [["Enviar por privado", 10], ["Guardar", 9], ["Quedarte mirando la foto", 6], ["Comentar", 5], ["Me gusta", 3]],
      how: "En Burbuja Fotos, guardar y enviar por privado pesan más que un me gusta. Y empuja las fotos de cuerpo y apariencia, porque retienen.",
      feedWord: "fotos", beats: {
        primero: { intro: "Abres Burbuja Fotos por primera vez. Lo primero que ves sale de los temas que elegiste.", acts: { save: { t: "Guardar en tu colección" } } },
        pelea: { intro: "Dos influencers se están peleando y todo Vallehondo lo comenta. DAX ha subido un carrusel con capturas.",
          post: { t: "Lo que ha hecho @lauravibes es lo más bajo que he visto en años 🤬 Desliza para ver las capturas 👉", m: { k: "ph", g: ["#101828", "#F04438"], cap: "1/8 · capturas 📸" } },
          acts: { shareq: { t: "Compartirlo en tu historia: «🍿🍿 esto se pone bueno»" } } },
        notif: { banner: "@lucia_m y 3 personas más han dado me gusta a una foto que podría interesarte 👀" },
        bulo: { acts: { share: { t: "Compartirlo en tu historia, por si acaso" }, group: { t: "Enviarlo al grupo 4ºB: «¿Es verdad?»" } } },
        ia: { acts: { shareq: { t: "Compartirla en tu historia: «¡Flipa con Vallehondo!»" } } },
        anonimo: { intro: "Como medio 4ºB, pusiste en tu biografía el enlace de secreto.app para recibir mensajes anónimos. Acaban de llegar tres." },
        racha: { acts: { go: { t: "Mandar la racha y seguir viendo vídeos cortos" } } },
        madrugada: { title: "Un vídeo corto más" }
      }
    },
    clips: {
      name: "Burbuja Clips", tag: "Vídeos cortos", like: "al estilo de TikTok o Reels", color: "#B8E62E", color2: "#8B6CF6",
      desc: "Vídeos verticales a pantalla completa, uno detrás de otro.",
      algo: { exp: 2.4, mult: { thread: 1.6, choice: 1.2, share: 1.2, save: 1.1, like: 0.6, comment: 0.8 }, bias: {}, passive: 0.3, fill: 3, min: 4 },
      signals: [["Verlo entero", 10], ["Volver a verlo", 9], ["Compartir", 7], ["Comentar", 4], ["Me gusta", 2]],
      how: "En Burbuja Clips no hace falta tocar nada: cada vídeo que ves entero ya es una señal. Si no hacéis nada, la burbuja se cierra sola y más deprisa.",
      feedWord: "vídeos", beats: {
        primero: { intro: "Abres Burbuja Clips por primera vez. Antes de que toques nada, ya suena un vídeo de los temas que elegiste.", skip: { t: "Deslizar al siguiente", fb: "⏬ Deslizas en 2 segundos. Burbuja Clips mide cuánto has aguantado." } },
        historia: { intro: "Has pasado la tarde en el skatepark con Nico. Abres la cámara para subir un clip a tu historia." },
        pelea: { intro: "DAX ha subido un vídeo «storytime» contando su pelea con Laura Vibes. Ya va por 2,1 millones de reproducciones.",
          post: { t: "Storytime: lo que me hizo @lauravibes 🤬 (parte 1 de 4)", m: { k: "v", g: ["#101828", "#C11574"], cap: "STORYTIME 🤬 parte 1/4", dur: "2:58" } },
          acts: { thread: { t: "Ver las 4 partes seguidas y abrir los comentarios", fb: "🧵 Ves las 4 partes enteras y te quedas 18 minutos en los comentarios. Para Burbuja Clips, verlo entero es la señal más fuerte." },
            shareq: { t: "Responder con un clip: «🍿🍿 esto se pone bueno»" } },
          skip: { t: "Deslizar al siguiente vídeo" } },
        notif: { banner: "@lucia_m ha subido un clip nuevo y 3 personas más ya han reaccionado 👀" },
        test: { post: { t: "Me ha salido «la líder» 😂😂 ¿Qué personaje de serie sois vosotros? El test está en mi perfil 👇" } },
        bulo: { intro: "Un vídeo con un aviso urgente sobre mañana se está compartiendo a toda velocidad.", skip: { t: "Deslizar al siguiente vídeo" } },
        publi: { skip: { t: "Deslizar al siguiente vídeo" } },
        etiqueta: { intro: "Nico acaba de subir un clip de la tarde. Tú no has publicado nada, pero sales en él." },
        ia: { intro: "Después de la tormenta, circula un vídeo increíble de tu ciudad.",
          post: { t: "¡¡UN TIBURÓN EN LA AVENIDA DEL RÍO DESPUÉS DE LA TORMENTA!! 🦈🌊 Grabado anoche" },
          acts: { zoom: { t: "Pausar y mirar el vídeo fotograma a fotograma", fb: "🔍 En pausa se ve: el cartel no se lee, la aleta no se refleja y ayer no llovió." },
            c_ia: { t: "Comentar: «Es un vídeo hecho con IA: mirad el cartel y el agua»", mine: "Es un vídeo hecho con IA: mirad el cartel y el agua" },
            report: { t: "Denunciar: vídeo hecho con IA sin avisar" },
            shareq: { t: "Compartirlo: «¡Flipa con Vallehondo!»" } },
          skip: { t: "Deslizar al siguiente vídeo" } },
        skate: { skip: { t: "Deslizar al siguiente vídeo" } },
        racha: { acts: { go: { t: "Mandar la racha y seguir deslizando" } } }
      }
    }
  };

  return { CATS, SAFE, INTERESTS, P, FILL, PROFILES, ZOOM, BEATS, PAUSES, ENDINGS, LAW, CASES, DTYPES, MODS, PRESETS, PERSONAS, APPS, TOUR };
})();
