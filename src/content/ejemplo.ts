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
