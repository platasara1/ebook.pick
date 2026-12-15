// Modelos de plantilla de ejemplo por temática.
// En la Capa 3 estas plantillas se guardarán de verdad, y más adelante Claude podrá generarlas.

export type Capitulo = { titulo: string; texto: string };

export type ModeloPlantilla = {
  id: string;
  tema: string;
  emoji: string;
  subtitulo: string;
  // Colores de portada: siempre de la familia morado/amarillo de la marca.
  portada: { fondo: string; acento: string; texto: string };
  introduccion: string;
  capitulos: Capitulo[];
  cierre: string;
};

export const modelos: ModeloPlantilla[] = [
  {
    id: "negocios",
    tema: "Negocios",
    emoji: "💼",
    subtitulo: "Guía práctica para hacer crecer tu emprendimiento",
    portada: { fondo: "#4C1D95", acento: "#FACC15", texto: "#FFFFFF" },
    introduccion: "Cuenta por qué escribiste este ebook y qué va a lograr quien lo lea.",
    capitulos: [
      { titulo: "Tu idea de negocio", texto: "Explica qué vendes, a quién y por qué es diferente." },
      { titulo: "Conoce a tu cliente", texto: "Describe a tu cliente ideal: qué necesita y dónde lo encuentras." },
      { titulo: "Pon tu precio", texto: "Comparte cómo calcular costos y elegir un precio justo." },
      { titulo: "Vende sin miedo", texto: "Da 3 consejos para conseguir tus primeras ventas." },
      { titulo: "Organiza tus cuentas", texto: "Muestra una forma sencilla de llevar ingresos y gastos." },
    ],
    cierre: "Resume lo más importante e invita al lector a dar su primer paso hoy.",
  },
  {
    id: "cocina",
    tema: "Cocina",
    emoji: "🍳",
    subtitulo: "Recetas fáciles para preparar en casa",
    portada: { fondo: "#FACC15", acento: "#6D28D9", texto: "#1E1033" },
    introduccion: "Cuenta tu historia con la cocina y qué tipo de recetas vas a compartir.",
    capitulos: [
      { titulo: "Lo que necesitas", texto: "Haz la lista de ingredientes y utensilios básicos." },
      { titulo: "Desayunos", texto: "Comparte 2 o 3 recetas rápidas para empezar el día." },
      { titulo: "Almuerzos", texto: "Incluye platos principales paso a paso." },
      { titulo: "Postres", texto: "Termina con algo dulce y fácil de preparar." },
      { titulo: "Trucos de cocina", texto: "Da tus mejores consejos para ahorrar tiempo y dinero." },
    ],
    cierre: "Invita al lector a probar las recetas y compartir sus resultados.",
  },
  {
    id: "salud",
    tema: "Salud y bienestar",
    emoji: "🌿",
    subtitulo: "Pequeños hábitos para sentirte mejor cada día",
    portada: { fondo: "#EDE4FB", acento: "#6D28D9", texto: "#1E1033" },
    introduccion: "Explica por qué el bienestar es importante y qué aprenderá el lector.",
    capitulos: [
      { titulo: "Empieza por lo simple", texto: "Muestra un hábito pequeño que cualquiera puede empezar hoy." },
      { titulo: "Muévete más", texto: "Propón ideas de actividad física para el día a día." },
      { titulo: "Come mejor", texto: "Da consejos sencillos de alimentación." },
      { titulo: "Descansa bien", texto: "Explica cómo mejorar el sueño y el descanso." },
    ],
    cierre: "Anima al lector a elegir un hábito y mantenerlo por 21 días.",
  },
  {
    id: "educacion",
    tema: "Educación",
    emoji: "📚",
    subtitulo: "Aprende paso a paso, a tu ritmo",
    portada: { fondo: "#6D28D9", acento: "#FACC15", texto: "#FFFFFF" },
    introduccion: "Cuenta qué vas a enseñar y para quién es este ebook.",
    capitulos: [
      { titulo: "Lo básico", texto: "Explica los conceptos más importantes con ejemplos simples." },
      { titulo: "Practica", texto: "Propón ejercicios cortos para aplicar lo aprendido." },
      { titulo: "Errores comunes", texto: "Muestra los errores que más se cometen y cómo evitarlos." },
      { titulo: "Siguiente nivel", texto: "Da recursos para seguir aprendiendo." },
    ],
    cierre: "Felicita al lector por llegar hasta aquí y propón un reto final.",
  },
  {
    id: "marketing",
    tema: "Marketing",
    emoji: "📣",
    subtitulo: "Haz que más personas conozcan tu marca",
    portada: { fondo: "#1E1033", acento: "#FACC15", texto: "#FFFFFF" },
    introduccion: "Explica por qué el marketing es clave para cualquier emprendimiento.",
    capitulos: [
      { titulo: "Tu marca", texto: "Define nombre, colores y la personalidad de tu marca." },
      { titulo: "Redes sociales", texto: "Elige las redes adecuadas y qué publicar en cada una." },
      { titulo: "Contenido que atrae", texto: "Da ideas de publicaciones que la gente quiera ver." },
      { titulo: "Mide tus resultados", texto: "Explica cómo saber qué funciona y qué no." },
      { titulo: "Plan de 30 días", texto: "Arma un calendario simple para el primer mes." },
    ],
    cierre: "Invita al lector a publicar su primer contenido esta semana.",
  },
  {
    id: "personal",
    tema: "Desarrollo personal",
    emoji: "✨",
    subtitulo: "Descubre lo mejor de ti",
    portada: { fondo: "#CA8A04", acento: "#FFFFFF", texto: "#1E1033" },
    introduccion: "Comparte tu experiencia y por qué quieres ayudar a otros a crecer.",
    capitulos: [
      { titulo: "¿Dónde estás hoy?", texto: "Propón preguntas para que el lector se conozca mejor." },
      { titulo: "Tus metas", texto: "Explica cómo poner metas claras y alcanzables." },
      { titulo: "Tus hábitos", texto: "Muestra cómo construir rutinas que ayuden." },
      { titulo: "Cuando cuesta", texto: "Da consejos para no rendirse en los días difíciles." },
    ],
    cierre: "Cierra con un mensaje motivador y un primer paso concreto.",
  },
];

// Ideas de ebook para inspirarse. Al tocar una, se escribe en "Escribe tu idea"
// (título en la primera línea y un capítulo por línea).
export type IdeaEbook = { temaId: string; titulo: string; capitulos: string[] };

export const ideas: IdeaEbook[] = [
  // Negocios
  { temaId: "negocios", titulo: "Emprende desde tu casa con poco dinero", capitulos: ["Encuentra tu idea", "Lo que necesitas para empezar", "Tus primeros clientes", "Cómo crecer sin endeudarte"] },
  { temaId: "negocios", titulo: "Vende por WhatsApp como un profesional", capitulos: ["Arma tu catálogo", "Mensajes que venden", "Atiende rápido y bien", "Cobra y entrega sin problemas"] },
  { temaId: "negocios", titulo: "Tu primer emprendimiento a los 15", capitulos: ["Por qué empezar joven", "Ideas de negocio para jóvenes", "Cómo organizar tu tiempo", "Historias que inspiran"] },
  { temaId: "negocios", titulo: "Finanzas fáciles para emprendedores", capitulos: ["Ingresos y gastos", "Cómo ahorrar en tu negocio", "Pon precios que te den ganancia", "Planea tu mes"] },
  // Cocina
  { temaId: "cocina", titulo: "Postres saludables para vender", capitulos: ["Ingredientes saludables", "Postres sin horno", "Cómo empacarlos bonito", "Cuánto cobrar por cada postre"] },
  { temaId: "cocina", titulo: "Almuerzos rápidos para estudiantes", capitulos: ["Compras de la semana", "Recetas en 15 minutos", "Loncheras creativas", "Cocina para toda la semana"] },
  { temaId: "cocina", titulo: "Recetas de la abuela", capitulos: ["Platos de siempre", "Sopas y caldos", "Dulces tradicionales", "Secretos de la cocina familiar"] },
  { temaId: "cocina", titulo: "Bebidas y jugos naturales", capitulos: ["Frutas de temporada", "Jugos energéticos", "Batidos para el desayuno", "Bebidas para vender en eventos"] },
  // Salud y bienestar
  { temaId: "salud", titulo: "Rutina de ejercicio en casa", capitulos: ["Calentamiento", "Ejercicios sin equipo", "Rutina de 20 minutos", "Cómo no rendirse"] },
  { temaId: "salud", titulo: "Duerme mejor, vive mejor", capitulos: ["Por qué dormimos mal", "Rutina antes de dormir", "Pantallas y sueño", "Tu plan de 7 días"] },
  { temaId: "salud", titulo: "Comer sano sin gastar mucho", capitulos: ["Lista de mercado económica", "Desayunos nutritivos", "Meriendas saludables", "Menú semanal"] },
  { temaId: "salud", titulo: "Calma tu mente", capitulos: ["Qué es el estrés", "Respiración consciente", "Escribir para sentirte mejor", "Pequeñas pausas en el día"] },
  // Educación
  { temaId: "educacion", titulo: "Técnicas de estudio que sí funcionan", capitulos: ["Organiza tu espacio", "El método Pomodoro", "Mapas mentales", "Cómo prepararte para un examen"] },
  { temaId: "educacion", titulo: "Aprende inglés en 30 días", capitulos: ["Palabras esenciales", "Frases para el día a día", "Aprende con música y series", "Practica hablando"] },
  { temaId: "educacion", titulo: "Matemáticas sin miedo", capitulos: ["Pierde el miedo", "Operaciones básicas con trucos", "Problemas de la vida real", "Juegos para practicar"] },
  { temaId: "educacion", titulo: "Guía para hablar en público", capitulos: ["Vence los nervios", "Prepara tu charla", "Tu voz y tu cuerpo", "Responde preguntas"] },
  // Marketing
  { temaId: "marketing", titulo: "Instagram para tu emprendimiento", capitulos: ["Arma tu perfil", "Fotos con el celular", "Qué publicar cada semana", "Consigue tus primeros seguidores"] },
  { temaId: "marketing", titulo: "Crea tu marca personal", capitulos: ["Quién eres y qué ofreces", "Tu estilo visual", "Tu historia", "Dónde mostrarte"] },
  { temaId: "marketing", titulo: "Videos cortos que venden", capitulos: ["Ideas de videos", "Graba con tu celular", "Edita fácil", "Publica en el mejor momento"] },
  { temaId: "marketing", titulo: "Ventas con historias", capitulos: ["Por qué funcionan las historias", "Cuenta la historia de tu marca", "Testimonios de clientes", "Llamados a la acción"] },
  // Desarrollo personal
  { temaId: "personal", titulo: "Hábitos de una persona organizada", capitulos: ["Tu rutina de la mañana", "Planea tu semana", "Di no a las distracciones", "Revisa tus avances"] },
  { temaId: "personal", titulo: "Confía en ti", capitulos: ["Conócete", "Tus fortalezas", "Aprende de los errores", "Celebra tus logros"] },
  { temaId: "personal", titulo: "Metas que sí se cumplen", capitulos: ["Sueña en grande", "Metas pequeñas cada semana", "Mide tu progreso", "Qué hacer si te atrasas"] },
  { temaId: "personal", titulo: "Diario de gratitud", capitulos: ["Por qué agradecer", "Cómo escribir tu diario", "30 preguntas para reflexionar", "Comparte la gratitud"] },
];

// Palabras que ayudan a adivinar la temática de una idea.
export const palabrasPorTema: Record<string, string[]> = {
  negocios: ["negocio", "emprend", "vender", "venta", "cliente", "dinero", "finanz", "tienda", "empresa", "precio"],
  cocina: ["receta", "cocina", "postre", "comida", "almuerzo", "desayuno", "jugo", "bebida", "torta", "plato"],
  salud: ["salud", "ejercicio", "dormir", "sueño", "bienestar", "deporte", "rutina de ejercicio", "nutrici", "estrés", "yoga"],
  educacion: ["estudi", "aprend", "examen", "colegio", "inglés", "idioma", "matemática", "clase", "enseñ", "curso"],
  marketing: ["marketing", "instagram", "tiktok", "redes", "marca", "seguidores", "publicidad", "contenido", "video", "anuncio"],
  personal: ["hábito", "metas", "confianza", "autoestima", "motivaci", "organiz", "gratitud", "crecimiento", "mente", "productiv"],
};
