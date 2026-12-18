// Crea la presentación del pitch de ebook.pick (PowerPoint) con los colores y letras de la marca.
// Uso: NODE_PATH=<carpeta con pptxgenjs> node pitch/crear-presentacion.js
const path = require("path");
const pptxgen = require("pptxgenjs");

const SKILL = process.env.PPTX_SKILL;
const { applyTheme } = require(path.join(SKILL, "scripts/apply_theme.js"));

const AQUI = __dirname;
const img = (n) => path.join(AQUI, "img", n);
const SALIDA = path.join(AQUI, "presentacion-ebookpick.pptx");

// Marca de ebook.pick (de src/app/globals.css)
const THEME = {
  name: "ebook.pick",
  headFontFace: "Playfair Display",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "3A3142", // tinta
    lt1: "FFFFFF",
    dk2: "7D68A6", // lavanda (principal)
    lt2: "FBF8F4", // papel crema
    accent1: "7D68A6", // lavanda
    accent2: "F3C9B1", // durazno
    accent3: "EEE6F3", // lila suave
    accent4: "A3563A", // terracota (para notas a mano)
    accent5: "D5E2D0", // salvia
    accent6: "7A6E80", // gris suave
    hlink: "7D68A6",
    folHlink: "7A6E80",
  },
};
const HEX = THEME.colors;
const MANO = "Caveat";

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5
pres.title = "ebook.pick · Pitch";
pres.author = "ebook.pick";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;

// --- Plantillas de diapositiva (layouts) ---
pres.defineSlideMaster({
  title: "PORTADA",
  background: { color: C.accent1 },
  objects: [
    {
      placeholder: {
        options: { name: "title", type: "title", x: 0.9, y: 2.0, w: 11.5, h: 2.6, fontFace: THEME.headFontFace, fontSize: 60, bold: true, italic: true, color: C.background1, align: "center", valign: "middle" },
        text: "",
      },
    },
    { text: { text: "ebook.pick ✦", options: { x: 0.9, y: 6.4, w: 11.5, h: 0.6, fontFace: THEME.headFontFace, italic: true, fontSize: 22, color: C.background1, align: "center" } } },
  ],
});

pres.defineSlideMaster({
  title: "CONTENIDO",
  background: { color: C.background2 },
  objects: [
    {
      placeholder: {
        options: { name: "title", type: "title", x: 0.7, y: 0.45, w: 11.9, h: 1.1, fontFace: THEME.headFontFace, fontSize: 40, bold: true, color: C.text1, align: "left", valign: "middle" },
        text: "",
      },
    },
    { text: { text: "ebook.pick ✦", options: { x: 0.7, y: 6.85, w: 3, h: 0.4, fontFace: THEME.headFontFace, italic: true, fontSize: 14, color: C.accent1 } } },
  ],
  slideNumber: { x: 12.1, y: 6.85, w: 0.6, h: 0.4, fontFace: "Calibri", fontSize: 12, color: HEX.accent6, align: "right" },
});

// --- Piezas que se repiten: foto con marco blanco (el motivo de la marca) y notas a mano ---
function foto(slide, archivo, x, y, w, h, nombre) {
  slide.addShape(pres.ShapeType.roundRect, {
    x: x - 0.12, y: y - 0.12, w: w + 0.24, h: h + 0.24, rectRadius: 0.18,
    fill: { color: C.background1 }, line: { color: C.accent3, width: 1 },
    shadow: { type: "outer", color: "5E4C85", opacity: 0.18, blur: 14, offset: 4, angle: 90 },
    objectName: `marco-${nombre}`,
  });
  slide.addImage({ path: archivo, x, y, w, h, rounding: false, objectName: `captura-${nombre}`, altText: nombre });
}
function nota(slide, texto, x, y, w, h, opciones = {}) {
  slide.addText(texto, { x, y, w, h, isTextBox: true, fontFace: MANO, fontSize: 30, color: C.accent4, margin: 0, ...opciones });
}

// 1 · Gancho
pres.addSection({ title: "Gancho" });
let s = pres.addSlide({ masterName: "PORTADA", sectionTitle: "Gancho" });
s.addText("¿Quién quiere vender algo por internet?", { placeholder: "title" });
s.addText("levanta la mano", { x: 0.9, y: 4.6, w: 11.5, h: 0.8, isTextBox: true, fontFace: MANO, fontSize: 40, color: C.accent2, align: "center", margin: 0 });
s.addNotes("¿Quién quiere vender algo por internet? (pausa, que levanten la mano). Hoy todo el mundo vende en internet, y el ebook es uno de los productos digitales más fáciles de vender.");

// 2 · Problema
pres.addSection({ title: "Problema" });
s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Problema" });
s.addText("Quieres tu ebook… pero te bloqueas", { placeholder: "title" });
[["¿De qué escribo?", "no sé qué tema elegir"], ["¿Cómo lo ordeno?", "los capítulos no fluyen"], ["¿Cómo lo diseño?", "no se ve profesional"]].forEach(([t, d], i) => {
  const x = 0.7 + i * 4.05;
  s.addShape(pres.ShapeType.roundRect, { x, y: 2.1, w: 3.75, h: 3.3, rectRadius: 0.3, fill: { color: i === 1 ? C.accent2 : C.accent3 }, line: { type: "none" }, objectName: `duda-${i + 1}` });
  s.addText([
    { text: t, options: { fontFace: THEME.headFontFace, italic: true, bold: true, fontSize: 34, color: C.text1, breakLine: true } },
    { text: d, options: { fontFace: "Calibri", fontSize: 20, color: C.accent6 } },
  ], { x: x + 0.3, y: 2.1, w: 3.15, h: 3.3, isTextBox: true, align: "center", valign: "middle", margin: 0, paraSpaceAfter: 8 });
});
nota(s, "…y la idea se queda sin vender nada", 0.7, 5.75, 11.9, 0.7, { align: "center" });
s.addNotes("Mucha gente quiere hacer su ebook para conseguir clientes, venderlo o hacer crecer su marca. Pero se bloquea: no sabe de qué escribir, cómo ordenarlo ni cómo hacer que se vea profesional. Y la idea se queda ahí.");

// 3 · Para quién
pres.addSection({ title: "Para quién" });
s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Para quién" });
s.addText("Para emprendedores y creadores", { placeholder: "title" });
s.addText("aunque no sepan escribir ni diseñar", { x: 0.7, y: 1.55, w: 11.9, h: 0.8, isTextBox: true, fontFace: MANO, fontSize: 36, color: C.accent4, margin: 0 });
[
  ["Emprendedores", "que quieren conseguir clientes"],
  ["Creadores de contenido", "que quieren su producto digital"],
  ["Principiantes", "sin experiencia en diseño"],
].forEach(([a, b], i) => {
  const y = 2.75 + i * 1.3;
  s.addShape(pres.ShapeType.ellipse, { x: 0.8, y: y + 0.1, w: 0.8, h: 0.8, fill: { color: i === 1 ? C.accent2 : C.accent3 }, line: { type: "none" }, objectName: `circulo-${i + 1}` });
  s.addText("✦", { x: 0.8, y: y + 0.1, w: 0.8, h: 0.8, isTextBox: true, fontSize: 24, color: C.accent1, align: "center", valign: "middle", margin: 0 });
  s.addText([
    { text: a, options: { fontFace: THEME.headFontFace, bold: true, fontSize: 30, color: C.text1, breakLine: true } },
    { text: b, options: { fontFace: "Calibri", fontSize: 20, color: C.accent6 } },
  ], { x: 1.9, y, w: 5.6, h: 1.05, isTextBox: true, valign: "middle", margin: 0 });
});
foto(s, img("leer.png"), 7.95, 2.55, 4.6, 2.875, "comunidad");
s.addNotes("ebook.pick es para emprendedores y creadores de contenido que quieren su propio producto digital, aunque no sepan escribir ni diseñar.");

// 4 · Solución
pres.addSection({ title: "Solución" });
s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Solución" });
s.addText("Escribe tu idea. ebook.pick arma tu ebook", { placeholder: "title" });
s.addText([
  { text: "Escoges una de 14 temáticas", options: { bullet: { code: "2726" }, breakLine: true } },
  { text: "Tomas una idea o escribes la tuya", options: { bullet: { code: "2726" }, breakLine: true } },
  { text: "Te arma título, para quién es y capítulos", options: { bullet: { code: "2726" }, breakLine: true } },
  { text: "Eliges uno de 12 diseños", options: { bullet: { code: "2726" } } },
], { x: 0.7, y: 1.95, w: 4.8, h: 3.3, isTextBox: true, fontFace: "Calibri", fontSize: 21, color: C.text1, margin: 0, paraSpaceAfter: 14, valign: "top" });
nota(s, "de idea a ebook en minutos", 0.7, 5.45, 4.8, 0.8);
foto(s, img("inicio.png"), 5.85, 1.95, 6.8, 4.25, "inicio");
s.addNotes("La solución: escribes tu idea y ebook.pick te arma el ebook: título, para quién es y los capítulos, con un diseño que tú escoges.");

// 5 · Demo
pres.addSection({ title: "Demo" });
s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Demo" });
s.addText("Demo en vivo", { placeholder: "title" });
["Escribo mi idea", "ebook.pick arma título y capítulos", "Escojo el diseño", "Lo guardo en Mis ebooks"].forEach((t, i) => {
  const y = 1.85 + i * 1.08;
  s.addShape(pres.ShapeType.ellipse, { x: 0.8, y, w: 0.75, h: 0.75, fill: { color: C.accent1 }, line: { type: "none" }, objectName: `paso-${i + 1}` });
  s.addText(String(i + 1), { x: 0.8, y, w: 0.75, h: 0.75, isTextBox: true, fontFace: THEME.headFontFace, bold: true, fontSize: 24, color: C.background1, align: "center", valign: "middle", margin: 0 });
  s.addText(t, { x: 1.8, y, w: 5.2, h: 0.75, isTextBox: true, fontFace: "Calibri", fontSize: 24, color: C.text1, valign: "middle", margin: 0 });
});
nota(s, "→ abro ebook-pick.vercel.app", 0.8, 6.15, 6.2, 0.6);
foto(s, img("ebook.png"), 7.55, 1.85, 5.1, 3.19, "ebook");
s.addText("Un ebook real de la comunidad", { x: 7.55, y: 5.25, w: 5.1, h: 0.4, isTextBox: true, fontFace: "Calibri", fontSize: 14, color: C.accent6, margin: 0 });
s.addNotes("Aquí cambio a mi link. Escribo: Cómo vender en Instagram siendo joven. ebook.pick me arma el título, para quién es y los capítulos. Elijo el diseño que más me guste. Y queda guardado en Mis ebooks. Si el internet falla, muestro el video.");

// 6 · Leer, escuchar y Pick
pres.addSection({ title: "Leer, escuchar y Pick" });
s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Leer, escuchar y Pick" });
s.addText("Léelo, escúchalo y pregúntale a Pick", { placeholder: "title" });
const cols = [
  { t: "Lee gratis", d: "los ebooks de la comunidad", f: "leer.png" },
  { t: "Escúchalo", d: "en voz alta, sin gastar nada", f: "escuchar.png" },
];
cols.forEach((c, i) => {
  const x = 0.7 + i * 4.2;
  foto(s, img(c.f), x + 0.1, 1.95, 3.7, 2.31, `col-${i + 1}`);
  s.addText([
    { text: c.t, options: { fontFace: THEME.headFontFace, bold: true, fontSize: 28, color: C.text1, breakLine: true } },
    { text: c.d, options: { fontFace: "Calibri", fontSize: 18, color: C.accent6 } },
  ], { x: x + 0.1, y: 4.55, w: 3.7, h: 1.1, isTextBox: true, margin: 0, valign: "top" });
});
// Pick: una esfera pastel (el asesor de voz)
s.addShape(pres.ShapeType.ellipse, { x: 9.55, y: 1.85, w: 2.5, h: 2.5, fill: { color: C.accent3 }, line: { color: C.accent1, width: 2 }, objectName: "pick-aro" });
s.addShape(pres.ShapeType.ellipse, { x: 9.85, y: 2.15, w: 1.9, h: 1.9, fill: { color: C.accent2 }, line: { type: "none" }, objectName: "pick-esfera" });
s.addText("Pick", { x: 9.85, y: 2.15, w: 1.9, h: 1.9, isTextBox: true, fontFace: MANO, fontSize: 40, color: C.accent1, align: "center", valign: "middle", margin: 0 });
s.addText([
  { text: "Pick", options: { fontFace: THEME.headFontFace, bold: true, fontSize: 28, color: C.text1, breakLine: true } },
  { text: "tu asesor de voz responde dudas", options: { fontFace: "Calibri", fontSize: 18, color: C.accent6 } },
], { x: 9.2, y: 4.55, w: 3.4, h: 1.1, isTextBox: true, margin: 0, valign: "top" });
nota(s, "le pregunto en vivo: “¿Es gratis?”", 9.2, 5.75, 3.6, 0.7, { fontSize: 24 });
s.addNotes("Y si quiero, lo publico para que otros lo lean gratis. Si no tienes tiempo de leer, toca Escuchar y te lo lee en voz alta. Y si tienes dudas, te ayuda Pick, mi asesor de voz. Le pregunto en vivo: ¿Es gratis?");

// 7 · Propuesta de valor
pres.addSection({ title: "Propuesta de valor" });
s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Propuesta de valor" });
s.addText("Por qué ebook.pick", { placeholder: "title" });
s.addText("De idea a producto digital en minutos", { x: 0.7, y: 1.8, w: 11.9, h: 1.4, isTextBox: true, fontFace: THEME.headFontFace, italic: true, bold: true, fontSize: 48, color: C.accent1, margin: 0 });
[["Sin saber diseñar", "12 diseños listos"], ["Sin bloquearte", "98 ideas en 14 temáticas"], ["Gratis", "crear, leer y escuchar"]].forEach(([a, b], i) => {
  const x = 0.7 + i * 4.05;
  s.addShape(pres.ShapeType.roundRect, { x, y: 3.7, w: 3.75, h: 2.2, rectRadius: 0.3, fill: { color: i === 2 ? C.accent2 : C.accent3 }, line: { type: "none" }, objectName: `valor-${i + 1}` });
  s.addText([
    { text: a, options: { fontFace: THEME.headFontFace, bold: true, fontSize: 30, color: C.text1, breakLine: true } },
    { text: b, options: { fontFace: MANO, fontSize: 28, color: C.accent4 } },
  ], { x: x + 0.3, y: 3.7, w: 3.15, h: 2.2, isTextBox: true, valign: "middle", margin: 0 });
});
s.addNotes("En resumen: pasas de una idea a un producto digital en minutos, sin saber diseñar, sin bloquearte y gratis.");

// 8 · Mercado
pres.addSection({ title: "Mercado" });
s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Mercado" });
s.addText("Quién lo necesita", { placeholder: "title" });
s.addText("Personas que ya venden por redes y quieren su propio producto digital", { x: 0.7, y: 1.75, w: 11.9, h: 1.3, isTextBox: true, fontFace: "Calibri", fontSize: 28, color: C.text1, margin: 0 });
[["Instagram", "venden con fotos y reels"], ["TikTok", "enseñan con videos cortos"], ["WhatsApp", "atienden a sus clientes"]].forEach(([t, d], i) => {
  const x = 0.7 + i * 4.05;
  s.addShape(pres.ShapeType.roundRect, { x, y: 3.35, w: 3.75, h: 2.0, rectRadius: 0.3, fill: { color: C.background1 }, line: { color: C.accent3, width: 1.5 }, shadow: { type: "outer", color: "5E4C85", opacity: 0.12, blur: 10, offset: 3, angle: 90 }, objectName: `red-${i + 1}` });
  s.addText([
    { text: t, options: { fontFace: THEME.headFontFace, italic: true, bold: true, fontSize: 36, color: C.accent1, breakLine: true } },
    { text: d, options: { fontFace: "Calibri", fontSize: 18, color: C.accent6 } },
  ], { x, y: 3.35, w: 3.75, h: 2.0, isTextBox: true, align: "center", valign: "middle", margin: 0, paraSpaceAfter: 6 });
});
nota(s, "un ebook les da algo para vender, regalar o enseñar", 0.7, 5.75, 11.9, 0.7, { align: "center" });
s.addNotes("Mi mercado son las personas que ya venden por Instagram, TikTok y WhatsApp: emprendedores y creadores que quieren un producto digital para vender, regalar a sus clientes o enseñar lo que saben.");

// 9 · Mis números
pres.addSection({ title: "Mis números" });
s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Mis números" });
s.addText("Mis números", { placeholder: "title" });
const fila = (titulo, y, datos, fondo) => {
  s.addText(titulo, { x: 0.7, y, w: 11.9, h: 0.5, isTextBox: true, fontFace: MANO, fontSize: 30, color: C.accent4, margin: 0 });
  datos.forEach(([n, l], i) => {
    const x = 0.7 + i * 3.04;
    s.addShape(pres.ShapeType.roundRect, { x, y: y + 0.6, w: 2.8, h: 1.7, rectRadius: 0.25, fill: { color: fondo }, line: { type: "none" }, objectName: `numero-${titulo.slice(0, 4)}-${i + 1}` });
    s.addText([
      { text: n, options: { fontFace: THEME.headFontFace, bold: true, fontSize: 54, color: C.accent1, breakLine: true } },
      { text: l, options: { fontFace: "Calibri", fontSize: 18, color: C.text1 } },
    ], { x, y: y + 0.6, w: 2.8, h: 1.7, isTextBox: true, align: "center", valign: "middle", margin: 0 });
  });
};
fila("Lo que construí", 1.55, [["30", "ebooks de ejemplo"], ["12", "diseños"], ["14", "temáticas"], ["98", "ideas listas"]], C.accent3);
fila("Primeros datos (PostHog)", 4.0, [["244", "visitas"], ["73", "ebooks leídos"], ["8", "ebooks creados"], ["6", "ebooks guardados"]], C.accent2);
s.addText("Desde el lanzamiento; incluye mis propias pruebas", { x: 7.5, y: 6.85, w: 4.5, h: 0.4, isTextBox: true, fontFace: "Calibri", fontSize: 12, color: C.accent6, align: "right", margin: 0 });
s.addNotes("Lo que construí en 4 días: 30 ebooks de ejemplo completos, 12 diseños, 14 temáticas y 98 ideas listas. Y los primeros datos de PostHog: 244 visitas, 73 ebooks leídos, 8 creados y 6 guardados. Son datos de los primeros días, incluyen mis pruebas.");

// 10 · Cómo lo construí
pres.addSection({ title: "Cómo lo construí" });
s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Cómo lo construí" });
s.addText("Cómo lo construí", { placeholder: "title" });
nota(s, "en 4 días, con IA como copiloto", 0.7, 1.55, 11.9, 0.7);
[
  ["Next.js + Vercel", "la página, publicada en internet"],
  ["WorkOS", "las cuentas: entrar con Google"],
  ["Supabase", "guarda los ebooks de cada persona"],
  ["PostHog", "mide qué hace la gente en la app"],
  ["ElevenLabs", "Pick, el asesor de voz"],
  ["Voz del celular", "lee los ebooks gratis"],
].forEach(([a, b], i) => {
  const x = 0.7 + (i % 3) * 4.05, y = 2.55 + Math.floor(i / 3) * 2.0;
  s.addShape(pres.ShapeType.roundRect, { x, y, w: 3.75, h: 1.7, rectRadius: 0.25, fill: { color: i % 2 ? C.accent2 : C.accent3 }, line: { type: "none" }, objectName: `pieza-${i + 1}` });
  s.addText([
    { text: a, options: { fontFace: THEME.headFontFace, bold: true, fontSize: 24, color: C.text1, breakLine: true } },
    { text: b, options: { fontFace: "Calibri", fontSize: 17, color: C.text1 } },
  ], { x: x + 0.3, y, w: 3.15, h: 1.7, isTextBox: true, valign: "middle", margin: 0, paraSpaceAfter: 4 });
});
s.addNotes("Lo construí en 4 días con IA como copiloto. La página está hecha con Next.js y publicada en Vercel. Las cuentas son con WorkOS, los ebooks se guardan en Supabase, PostHog me dice qué hace la gente, Pick usa ElevenLabs y el audio de los ebooks usa la voz del celular, así no cuesta nada.");

// 11 · Qué sigue + cierre
pres.addSection({ title: "Qué sigue" });
s = pres.addSlide({ masterName: "PORTADA", sectionTitle: "Qué sigue" });
s.addText("Tu idea, convertida en producto digital", { placeholder: "title" });
s.addText("Qué sigue", { x: 0.9, y: 0.55, w: 11.5, h: 0.7, isTextBox: true, fontFace: MANO, fontSize: 36, color: C.accent2, align: "center", margin: 0 });
s.addText("Subir tu idea en PDF, audio, Word o Canva  ✦  Descargar tu ebook  ✦  Más plantillas  ✦  Ebooks armados en vivo con IA", { x: 0.9, y: 1.25, w: 11.5, h: 0.9, isTextBox: true, fontFace: "Calibri", fontSize: 20, color: C.background1, align: "center", valign: "middle", margin: 0 });
s.addText("ebook-pick.vercel.app", { x: 0.9, y: 4.75, w: 11.5, h: 0.8, isTextBox: true, fontFace: MANO, fontSize: 40, color: C.accent2, align: "center", margin: 0 });
s.addNotes("Esto es solo el comienzo. Lo que viene: subir tu idea desde un PDF, un audio, un Word o Canva; descargar tu ebook terminado; más plantillas; y que la IA arme cada ebook en vivo. ebook.pick: tu idea, convertida en producto digital. ¡Gracias!");

(async () => {
  await pres.writeFile({ fileName: SALIDA });
  await applyTheme(SALIDA, THEME);
  console.log("Listo:", SALIDA);
})();
