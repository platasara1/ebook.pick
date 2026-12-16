// Modelos de plantilla de ejemplo por temática.
// En la Capa 3 estas plantillas se guardarán de verdad.

// extra: página que sigue al capítulo anterior, sin título propio.
export type Capitulo = {
  titulo: string;
  texto: string;
  imagen?: string;
  extra?: boolean;
};

export type ModeloPlantilla = {
  id: string;
  tema: string;
  emoji: string;
  subtitulo: string;
  // Colores de portada: tonos pastel "aesthetic" (lavanda, durazno, rosa, salvia, crema).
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
    portada: { fondo: "#5E5470", acento: "#F3C9B1", texto: "#FFFFFF" },
    introduccion:
      "Cuenta por qué escribiste este ebook y qué va a lograr quien lo lea.",
    capitulos: [
      {
        titulo: "Tu idea de negocio",
        texto: "Explica qué vendes, a quién y por qué es diferente.",
      },
      {
        titulo: "Conoce a tu cliente",
        texto:
          "Describe a tu cliente ideal: qué necesita y dónde lo encuentras.",
      },
      {
        titulo: "Pon tu precio",
        texto: "Comparte cómo calcular costos y elegir un precio justo.",
      },
      {
        titulo: "Vende sin miedo",
        texto: "Da 3 consejos para conseguir tus primeras ventas.",
      },
      {
        titulo: "Organiza tus cuentas",
        texto: "Muestra una forma sencilla de llevar ingresos y gastos.",
      },
    ],
    cierre:
      "Resume lo más importante e invita al lector a dar su primer paso hoy.",
  },
  {
    id: "cocina",
    tema: "Cocina",
    emoji: "🍳",
    subtitulo: "Recetas fáciles para preparar en casa",
    portada: { fondo: "#F6DCCB", acento: "#C48B9F", texto: "#3A3142" },
    introduccion:
      "Cuenta tu historia con la cocina y qué tipo de recetas vas a compartir.",
    capitulos: [
      {
        titulo: "Lo que necesitas",
        texto: "Haz la lista de ingredientes y utensilios básicos.",
      },
      {
        titulo: "Desayunos",
        texto: "Comparte 2 o 3 recetas rápidas para empezar el día.",
      },
      { titulo: "Almuerzos", texto: "Incluye platos principales paso a paso." },
      {
        titulo: "Postres",
        texto: "Termina con algo dulce y fácil de preparar.",
      },
      {
        titulo: "Trucos de cocina",
        texto: "Da tus mejores consejos para ahorrar tiempo y dinero.",
      },
    ],
    cierre: "Invita al lector a probar las recetas y compartir sus resultados.",
  },
  {
    id: "salud",
    tema: "Salud y bienestar",
    emoji: "🌿",
    subtitulo: "Pequeños hábitos para sentirte mejor cada día",
    portada: { fondo: "#DCE4D3", acento: "#8A9E84", texto: "#3A3142" },
    introduccion:
      "Explica por qué el bienestar es importante y qué aprenderá el lector.",
    capitulos: [
      {
        titulo: "Empieza por lo simple",
        texto: "Muestra un hábito pequeño que cualquiera puede empezar hoy.",
      },
      {
        titulo: "Muévete más",
        texto: "Propón ideas de actividad física para el día a día.",
      },
      { titulo: "Come mejor", texto: "Da consejos sencillos de alimentación." },
      {
        titulo: "Descansa bien",
        texto: "Explica cómo mejorar el sueño y el descanso.",
      },
    ],
    cierre: "Anima al lector a elegir un hábito y mantenerlo por 21 días.",
  },
  {
    id: "educacion",
    tema: "Educación",
    emoji: "📚",
    subtitulo: "Aprende paso a paso, a tu ritmo",
    portada: { fondo: "#E3DAF0", acento: "#A592C9", texto: "#3A3142" },
    introduccion: "Cuenta qué vas a enseñar y para quién es este ebook.",
    capitulos: [
      {
        titulo: "Lo básico",
        texto: "Explica los conceptos más importantes con ejemplos simples.",
      },
      {
        titulo: "Practica",
        texto: "Propón ejercicios cortos para aplicar lo aprendido.",
      },
      {
        titulo: "Errores comunes",
        texto: "Muestra los errores que más se cometen y cómo evitarlos.",
      },
      {
        titulo: "Siguiente nivel",
        texto: "Da recursos para seguir aprendiendo.",
      },
    ],
    cierre: "Felicita al lector por llegar hasta aquí y propón un reto final.",
  },
  {
    id: "marketing",
    tema: "Marketing",
    emoji: "📣",
    subtitulo: "Haz que más personas conozcan tu marca",
    portada: { fondo: "#F1D3D8", acento: "#B57A8C", texto: "#3A3142" },
    introduccion:
      "Explica por qué el marketing es clave para cualquier emprendimiento.",
    capitulos: [
      {
        titulo: "Tu marca",
        texto: "Define nombre, colores y la personalidad de tu marca.",
      },
      {
        titulo: "Redes sociales",
        texto: "Elige las redes adecuadas y qué publicar en cada una.",
      },
      {
        titulo: "Contenido que atrae",
        texto: "Da ideas de publicaciones que la gente quiera ver.",
      },
      {
        titulo: "Mide tus resultados",
        texto: "Explica cómo saber qué funciona y qué no.",
      },
      {
        titulo: "Plan de 30 días",
        texto: "Arma un calendario simple para el primer mes.",
      },
    ],
    cierre: "Invita al lector a publicar su primer contenido esta semana.",
  },
  {
    id: "personal",
    tema: "Desarrollo personal",
    emoji: "✨",
    subtitulo: "Descubre lo mejor de ti",
    portada: { fondo: "#F3ECE2", acento: "#B39C82", texto: "#3A3142" },
    introduccion:
      "Comparte tu experiencia y por qué quieres ayudar a otros a crecer.",
    capitulos: [
      {
        titulo: "¿Dónde estás hoy?",
        texto: "Propón preguntas para que el lector se conozca mejor.",
      },
      {
        titulo: "Tus metas",
        texto: "Explica cómo poner metas claras y alcanzables.",
      },
      {
        titulo: "Tus hábitos",
        texto: "Muestra cómo construir rutinas que ayuden.",
      },
      {
        titulo: "Cuando cuesta",
        texto: "Da consejos para no rendirse en los días difíciles.",
      },
    ],
    cierre: "Cierra con un mensaje motivador y un primer paso concreto.",
  },
  {
    id: "viajes",
    tema: "Viajes",
    emoji: "✈️",
    subtitulo: "Ideas para viajar más, gastar menos y disfrutar cada lugar",
    portada: { fondo: "#CFE3EA", acento: "#6E9BAE", texto: "#3A3142" },
    introduccion:
      "Cuenta tu viaje favorito y qué aprenderá el lector para planear el suyo.",
    capitulos: [
      {
        titulo: "Elige tu destino",
        texto:
          "Comparte cómo escoger un lugar según tu tiempo y tu presupuesto.",
      },
      {
        titulo: "Arma tu maleta",
        texto: "Haz una lista de lo que sí y lo que no hay que llevar.",
      },
      {
        titulo: "Viaja barato",
        texto: "Da trucos para ahorrar en transporte, comida y hospedaje.",
      },
      {
        titulo: "Vive el lugar",
        texto: "Recomienda experiencias para conocer la cultura local.",
      },
    ],
    cierre: "Invita al lector a planear su próxima aventura hoy mismo.",
  },
  {
    id: "moda",
    tema: "Moda y belleza",
    emoji: "💄",
    subtitulo: "Encuentra tu estilo y siéntete bien contigo",
    portada: { fondo: "#F4D9E4", acento: "#C7799A", texto: "#3A3142" },
    introduccion:
      "Cuenta qué significa el estilo para ti y qué descubrirá quien lo lea.",
    capitulos: [
      {
        titulo: "Descubre tu estilo",
        texto: "Propón preguntas para que el lector encuentre lo que le gusta.",
      },
      {
        titulo: "Básicos que combinan",
        texto: "Muestra prendas que sirven para muchos looks.",
      },
      {
        titulo: "Cuidado de la piel",
        texto: "Comparte una rutina sencilla para la mañana y la noche.",
      },
      {
        titulo: "Looks con poco dinero",
        texto: "Da ideas para renovar el clóset sin gastar mucho.",
      },
    ],
    cierre:
      "Recuérdale al lector que el mejor estilo es sentirse cómodo siendo uno mismo.",
  },
  {
    id: "mascotas",
    tema: "Mascotas",
    emoji: "🐶",
    subtitulo: "Todo para cuidar y consentir a tu mejor amigo",
    portada: { fondo: "#F1E3C8", acento: "#C2A266", texto: "#3A3142" },
    introduccion:
      "Presenta a tu mascota y explica por qué quieres ayudar a otros dueños.",
    capitulos: [
      {
        titulo: "Antes de adoptar",
        texto: "Explica qué pensar antes de llevar una mascota a casa.",
      },
      {
        titulo: "Comida y salud",
        texto:
          "Comparte lo básico sobre alimentación y visitas al veterinario.",
      },
      {
        titulo: "Educación y trucos",
        texto: "Da pasos sencillos para enseñarle buenos hábitos.",
      },
      {
        titulo: "Juegos y cariño",
        texto: "Propón actividades para que tu mascota sea feliz.",
      },
    ],
    cierre:
      "Cierra con un mensaje sobre el amor y la responsabilidad de tener una mascota.",
  },
  {
    id: "finanzas",
    tema: "Finanzas personales",
    emoji: "💰",
    subtitulo: "Aprende a manejar tu dinero sin complicarte",
    portada: { fondo: "#3F5A55", acento: "#CFE0C3", texto: "#FFFFFF" },
    introduccion:
      "Cuenta por qué aprender de dinero cambia la vida y qué logrará el lector.",
    capitulos: [
      {
        titulo: "Tu dinero hoy",
        texto: "Muestra cómo anotar en qué se va tu dinero cada semana.",
      },
      {
        titulo: "Ahorra sin sufrir",
        texto: "Comparte métodos fáciles para ahorrar un poco cada mes.",
      },
      {
        titulo: "Gasta inteligente",
        texto:
          "Da consejos para diferenciar lo que necesitas de lo que quieres.",
      },
      {
        titulo: "Haz crecer tu dinero",
        texto: "Explica ideas sencillas para generar ingresos extra.",
      },
    ],
    cierre: "Invita al lector a crear su primer plan de ahorro esta semana.",
  },
  {
    id: "arte",
    tema: "Arte y manualidades",
    emoji: "🎨",
    subtitulo: "Proyectos creativos para hacer con tus manos",
    portada: { fondo: "#F6C9BE", acento: "#D47F6F", texto: "#3A3142" },
    introduccion:
      "Cuenta cómo empezaste a crear y qué podrá hacer el lector con este ebook.",
    capitulos: [
      {
        titulo: "Materiales básicos",
        texto: "Haz la lista de lo que se necesita para empezar.",
      },
      {
        titulo: "Tu primer proyecto",
        texto: "Explica paso a paso una manualidad fácil.",
      },
      {
        titulo: "Ideas para regalar",
        texto: "Comparte proyectos bonitos para dar a otras personas.",
      },
      {
        titulo: "Vende tus creaciones",
        texto: "Da consejos para mostrar y vender lo que haces.",
      },
    ],
    cierre: "Anima al lector a crear algo hoy y compartirlo con orgullo.",
  },
  {
    id: "tecnologia",
    tema: "Tecnología",
    emoji: "💻",
    subtitulo: "Usa la tecnología a tu favor, paso a paso",
    portada: { fondo: "#DDE3F4", acento: "#7F8FC6", texto: "#3A3142" },
    introduccion:
      "Explica qué tema de tecnología vas a enseñar y para quién es.",
    capitulos: [
      {
        titulo: "Lo básico",
        texto: "Explica los conceptos clave con palabras sencillas.",
      },
      {
        titulo: "Herramientas útiles",
        texto: "Recomienda apps y programas gratis para empezar.",
      },
      {
        titulo: "Tu primer proyecto",
        texto: "Guía al lector para crear algo propio.",
      },
      {
        titulo: "Seguridad en internet",
        texto: "Comparte consejos para cuidar tus datos y cuentas.",
      },
    ],
    cierre: "Invita al lector a seguir aprendiendo y a crear con tecnología.",
  },
  {
    id: "musica",
    tema: "Música",
    emoji: "🎵",
    subtitulo: "Aprende, crea y comparte tu música",
    portada: { fondo: "#4A3F63", acento: "#F1C6D3", texto: "#FFFFFF" },
    introduccion: "Cuenta tu historia con la música y qué aprenderá el lector.",
    capitulos: [
      {
        titulo: "Elige tu instrumento",
        texto: "Ayuda al lector a escoger con qué empezar.",
      },
      {
        titulo: "Practica cada día",
        texto: "Propón una rutina corta de práctica.",
      },
      {
        titulo: "Crea tu primera canción",
        texto: "Explica pasos para escribir letra y melodía.",
      },
      {
        titulo: "Comparte tu música",
        texto: "Da ideas para mostrar tu música en redes.",
      },
    ],
    cierre: "Anima al lector a tocar o cantar algo hoy, aunque sea corto.",
  },
  {
    id: "fotografia",
    tema: "Fotografía",
    emoji: "📷",
    subtitulo: "Toma fotos increíbles con tu celular",
    portada: { fondo: "#E9E4DC", acento: "#9C8E7E", texto: "#3A3142" },
    introduccion:
      "Cuenta por qué te gusta la fotografía y qué logrará el lector.",
    capitulos: [
      {
        titulo: "Conoce tu cámara",
        texto: "Explica las funciones básicas del celular para fotos.",
      },
      {
        titulo: "La luz es todo",
        texto: "Muestra cómo aprovechar la luz natural.",
      },
      {
        titulo: "Composición",
        texto: "Enseña reglas sencillas para fotos más bonitas.",
      },
      {
        titulo: "Edita tus fotos",
        texto: "Recomienda apps y pasos para editar sin exagerar.",
      },
    ],
    cierre: "Invita al lector a salir hoy a tomar 10 fotos distintas.",
  },
];

// Ideas de ebook para inspirarse. Al tocar una, se escribe en "Escribe tu idea"
// (título en la primera línea y un capítulo por línea).
export type IdeaEbook = { temaId: string; titulo: string; capitulos: string[] };

export const ideas: IdeaEbook[] = [
  // Negocios
  {
    temaId: "negocios",
    titulo: "Emprende desde tu casa con poco dinero",
    capitulos: [
      "Encuentra tu idea",
      "Lo que necesitas para empezar",
      "Tus primeros clientes",
      "Cómo crecer sin endeudarte",
    ],
  },
  {
    temaId: "negocios",
    titulo: "Vende por WhatsApp como un profesional",
    capitulos: [
      "Arma tu catálogo",
      "Mensajes que venden",
      "Atiende rápido y bien",
      "Cobra y entrega sin problemas",
    ],
  },
  {
    temaId: "negocios",
    titulo: "Tu primer emprendimiento a los 15",
    capitulos: [
      "Por qué empezar joven",
      "Ideas de negocio para jóvenes",
      "Cómo organizar tu tiempo",
      "Historias que inspiran",
    ],
  },
  {
    temaId: "negocios",
    titulo: "Finanzas fáciles para emprendedores",
    capitulos: [
      "Ingresos y gastos",
      "Cómo ahorrar en tu negocio",
      "Pon precios que te den ganancia",
      "Planea tu mes",
    ],
  },
  // Cocina
  {
    temaId: "cocina",
    titulo: "Postres saludables para vender",
    capitulos: [
      "Ingredientes saludables",
      "Postres sin horno",
      "Cómo empacarlos bonito",
      "Cuánto cobrar por cada postre",
    ],
  },
  {
    temaId: "cocina",
    titulo: "Almuerzos rápidos para estudiantes",
    capitulos: [
      "Compras de la semana",
      "Recetas en 15 minutos",
      "Loncheras creativas",
      "Cocina para toda la semana",
    ],
  },
  {
    temaId: "cocina",
    titulo: "Recetas de la abuela",
    capitulos: [
      "Platos de siempre",
      "Sopas y caldos",
      "Dulces tradicionales",
      "Secretos de la cocina familiar",
    ],
  },
  {
    temaId: "cocina",
    titulo: "Bebidas y jugos naturales",
    capitulos: [
      "Frutas de temporada",
      "Jugos energéticos",
      "Batidos para el desayuno",
      "Bebidas para vender en eventos",
    ],
  },
  // Salud y bienestar
  {
    temaId: "salud",
    titulo: "Rutina de ejercicio en casa",
    capitulos: [
      "Calentamiento",
      "Ejercicios sin equipo",
      "Rutina de 20 minutos",
      "Cómo no rendirse",
    ],
  },
  {
    temaId: "salud",
    titulo: "Duerme mejor, vive mejor",
    capitulos: [
      "Por qué dormimos mal",
      "Rutina antes de dormir",
      "Pantallas y sueño",
      "Tu plan de 7 días",
    ],
  },
  {
    temaId: "salud",
    titulo: "Comer sano sin gastar mucho",
    capitulos: [
      "Lista de mercado económica",
      "Desayunos nutritivos",
      "Meriendas saludables",
      "Menú semanal",
    ],
  },
  {
    temaId: "salud",
    titulo: "Calma tu mente",
    capitulos: [
      "Qué es el estrés",
      "Respiración consciente",
      "Escribir para sentirte mejor",
      "Pequeñas pausas en el día",
    ],
  },
  // Educación
  {
    temaId: "educacion",
    titulo: "Técnicas de estudio que sí funcionan",
    capitulos: [
      "Organiza tu espacio",
      "El método Pomodoro",
      "Mapas mentales",
      "Cómo prepararte para un examen",
    ],
  },
  {
    temaId: "educacion",
    titulo: "Aprende inglés en 30 días",
    capitulos: [
      "Palabras esenciales",
      "Frases para el día a día",
      "Aprende con música y series",
      "Practica hablando",
    ],
  },
  {
    temaId: "educacion",
    titulo: "Matemáticas sin miedo",
    capitulos: [
      "Pierde el miedo",
      "Operaciones básicas con trucos",
      "Problemas de la vida real",
      "Juegos para practicar",
    ],
  },
  {
    temaId: "educacion",
    titulo: "Guía para hablar en público",
    capitulos: [
      "Vence los nervios",
      "Prepara tu charla",
      "Tu voz y tu cuerpo",
      "Responde preguntas",
    ],
  },
  // Marketing
  {
    temaId: "marketing",
    titulo: "Instagram para tu emprendimiento",
    capitulos: [
      "Arma tu perfil",
      "Fotos con el celular",
      "Qué publicar cada semana",
      "Consigue tus primeros seguidores",
    ],
  },
  {
    temaId: "marketing",
    titulo: "Crea tu marca personal",
    capitulos: [
      "Quién eres y qué ofreces",
      "Tu estilo visual",
      "Tu historia",
      "Dónde mostrarte",
    ],
  },
  {
    temaId: "marketing",
    titulo: "Videos cortos que venden",
    capitulos: [
      "Ideas de videos",
      "Graba con tu celular",
      "Edita fácil",
      "Publica en el mejor momento",
    ],
  },
  {
    temaId: "marketing",
    titulo: "Ventas con historias",
    capitulos: [
      "Por qué funcionan las historias",
      "Cuenta la historia de tu marca",
      "Testimonios de clientes",
      "Llamados a la acción",
    ],
  },
  // Desarrollo personal
  {
    temaId: "personal",
    titulo: "Hábitos de una persona organizada",
    capitulos: [
      "Tu rutina de la mañana",
      "Planea tu semana",
      "Di no a las distracciones",
      "Revisa tus avances",
    ],
  },
  {
    temaId: "personal",
    titulo: "Confía en ti",
    capitulos: [
      "Conócete",
      "Tus fortalezas",
      "Aprende de los errores",
      "Celebra tus logros",
    ],
  },
  {
    temaId: "personal",
    titulo: "Metas que sí se cumplen",
    capitulos: [
      "Sueña en grande",
      "Metas pequeñas cada semana",
      "Mide tu progreso",
      "Qué hacer si te atrasas",
    ],
  },
  {
    temaId: "personal",
    titulo: "Diario de gratitud",
    capitulos: [
      "Por qué agradecer",
      "Cómo escribir tu diario",
      "30 preguntas para reflexionar",
      "Comparte la gratitud",
    ],
  },
  // Viajes
  {
    temaId: "viajes",
    titulo: "Viaja por Colombia con poco dinero",
    capitulos: [
      "Destinos económicos",
      "Cómo moverte barato",
      "Dónde dormir",
      "Comida local rica y económica",
    ],
  },
  {
    temaId: "viajes",
    titulo: "Tu primer viaje sin papás",
    capitulos: [
      "Planea con tiempo",
      "Presupuesto de viaje",
      "Seguridad ante todo",
      "Recuerdos que valen la pena",
    ],
  },
  {
    temaId: "viajes",
    titulo: "Mochilero principiante",
    capitulos: [
      "Qué llevar en la mochila",
      "Hostales y amigos nuevos",
      "Rutas recomendadas",
      "Imprevistos y soluciones",
    ],
  },
  {
    temaId: "viajes",
    titulo: "Fotos de viaje para redes",
    capitulos: [
      "Lugares fotogénicos",
      "Poses naturales",
      "Cuenta tu viaje en historias",
      "Edita tus fotos de viaje",
    ],
  },
  // Moda y belleza
  {
    temaId: "moda",
    titulo: "Tu estilo con lo que ya tienes",
    capitulos: [
      "Revisa tu clóset",
      "Combina colores",
      "Accesorios que cambian todo",
      "Looks para cada ocasión",
    ],
  },
  {
    temaId: "moda",
    titulo: "Rutina de skincare para jóvenes",
    capitulos: [
      "Conoce tu tipo de piel",
      "Limpieza diaria",
      "Protector solar siempre",
      "Mitos de belleza",
    ],
  },
  {
    temaId: "moda",
    titulo: "Maquillaje natural paso a paso",
    capitulos: [
      "Productos básicos",
      "Piel fresca",
      "Ojos y labios sencillos",
      "Maquillaje para fotos",
    ],
  },
  {
    temaId: "moda",
    titulo: "Ropa de segunda que se ve nueva",
    capitulos: [
      "Dónde comprar",
      "Cómo elegir prendas",
      "Arregla y personaliza",
      "Vende lo que ya no usas",
    ],
  },
  // Mascotas
  {
    temaId: "mascotas",
    titulo: "Guía para tu primer perrito",
    capitulos: [
      "Prepara tu casa",
      "Comida y paseos",
      "Enséñale a ir al baño",
      "Visitas al veterinario",
    ],
  },
  {
    temaId: "mascotas",
    titulo: "Gatos felices en casa",
    capitulos: [
      "Entiende a tu gato",
      "Rascadores y juegos",
      "Alimentación sana",
      "Cuidado del pelo",
    ],
  },
  {
    temaId: "mascotas",
    titulo: "Emprende con mascotas",
    capitulos: [
      "Paseador de perros",
      "Accesorios hechos a mano",
      "Snacks naturales",
      "Cómo conseguir clientes",
    ],
  },
  {
    temaId: "mascotas",
    titulo: "Trucos para enseñar a tu mascota",
    capitulos: [
      "Sentado y quieto",
      "Dar la pata",
      "Premios que funcionan",
      "Paciencia y cariño",
    ],
  },
  // Finanzas personales
  {
    temaId: "finanzas",
    titulo: "Ahorra tu mesada como un pro",
    capitulos: [
      "Anota tus gastos",
      "La regla de los sobres",
      "Metas de ahorro",
      "Premios por ahorrar",
    ],
  },
  {
    temaId: "finanzas",
    titulo: "Tu primer presupuesto",
    capitulos: [
      "Ingresos del mes",
      "Gastos fijos y variables",
      "Ahorro primero",
      "Revisa cada semana",
    ],
  },
  {
    temaId: "finanzas",
    titulo: "Gana tu propio dinero siendo joven",
    capitulos: [
      "Ideas de trabajos",
      "Vende lo que sabes hacer",
      "Cobra justo",
      "Organiza lo que ganas",
    ],
  },
  {
    temaId: "finanzas",
    titulo: "Dinero sin deudas",
    capitulos: [
      "Qué es una deuda",
      "Compras inteligentes",
      "Evita las trampas",
      "Plan para salir de deudas",
    ],
  },
  // Arte y manualidades
  {
    temaId: "arte",
    titulo: "Manualidades con material reciclado",
    capitulos: [
      "Qué guardar en casa",
      "Decoración para tu cuarto",
      "Juguetes reciclados",
      "Regalos ecológicos",
    ],
  },
  {
    temaId: "arte",
    titulo: "Aprende a dibujar desde cero",
    capitulos: [
      "Formas básicas",
      "Luz y sombra",
      "Dibuja personas",
      "Tu estilo propio",
    ],
  },
  {
    temaId: "arte",
    titulo: "Pulseras y accesorios para vender",
    capitulos: [
      "Materiales",
      "Nudos básicos",
      "Diseños que gustan",
      "Cómo venderlos",
    ],
  },
  {
    temaId: "arte",
    titulo: "Lettering bonito para principiantes",
    capitulos: [
      "Letras básicas",
      "Trazos gruesos y finos",
      "Decora tus letras",
      "Proyectos con lettering",
    ],
  },
  // Tecnología
  {
    temaId: "tecnologia",
    titulo: "Crea tu primera página web",
    capitulos: [
      "Qué es una página web",
      "Herramientas gratis",
      "Diseña tu página",
      "Publícala en internet",
    ],
  },
  {
    temaId: "tecnologia",
    titulo: "Inteligencia artificial para estudiantes",
    capitulos: [
      "Qué es la IA",
      "Úsala para estudiar",
      "Úsala para crear",
      "Úsala con responsabilidad",
    ],
  },
  {
    temaId: "tecnologia",
    titulo: "Seguridad en redes sociales",
    capitulos: [
      "Contraseñas seguras",
      "Privacidad de tu perfil",
      "Cuidado con estafas",
      "Qué hacer si te hackean",
    ],
  },
  {
    temaId: "tecnologia",
    titulo: "Apps que te hacen la vida fácil",
    capitulos: ["Organización", "Estudio", "Creatividad", "Bienestar digital"],
  },
  // Música
  {
    temaId: "musica",
    titulo: "Aprende guitarra en 30 días",
    capitulos: [
      "Partes de la guitarra",
      "Primeros acordes",
      "Ritmos básicos",
      "Tu primera canción",
    ],
  },
  {
    temaId: "musica",
    titulo: "Escribe tu propia canción",
    capitulos: ["Encuentra el tema", "La letra", "La melodía", "Graba un demo"],
  },
  {
    temaId: "musica",
    titulo: "Canta mejor con ejercicios fáciles",
    capitulos: [
      "Respiración",
      "Calentamiento de voz",
      "Afinación",
      "Cuida tu voz",
    ],
  },
  {
    temaId: "musica",
    titulo: "Produce música desde tu celular",
    capitulos: [
      "Apps para producir",
      "Crea un ritmo",
      "Agrega melodías",
      "Comparte tu canción",
    ],
  },
  // Fotografía
  {
    temaId: "fotografia",
    titulo: "Fotos de producto con tu celular",
    capitulos: [
      "Fondo y luz",
      "Ángulos que venden",
      "Edición sencilla",
      "Fotos para tu catálogo",
    ],
  },
  {
    temaId: "fotografia",
    titulo: "Retratos bonitos con luz natural",
    capitulos: [
      "Busca la mejor luz",
      "Poses naturales",
      "Fondos que ayudan",
      "Edita retratos",
    ],
  },
  {
    temaId: "fotografia",
    titulo: "Fotografía de comida",
    capitulos: [
      "Arma el plato",
      "Luz de ventana",
      "Accesorios y colores",
      "Fotos para redes",
    ],
  },
  {
    temaId: "fotografia",
    titulo: "Cuenta historias con fotos",
    capitulos: [
      "Elige tu tema",
      "Fotos en secuencia",
      "Detalles que hablan",
      "Arma tu galería",
    ],
  },
  // Más ideas (se agregan al final para no cambiar los links de las ideas de antes)
  // Negocios
  {
    temaId: "negocios",
    titulo: "Cómo vender en ferias y bazares",
    capitulos: [
      "Elige la feria correcta",
      "Arma un puesto que llame la atención",
      "Atiende y cierra ventas",
      "Lleva la cuenta del día",
    ],
  },
  {
    temaId: "negocios",
    titulo: "Ideas de negocio con 50 mil pesos",
    capitulos: [
      "Negocios de comida",
      "Servicios que puedes ofrecer",
      "Reventa inteligente",
      "Cómo multiplicar tu inversión",
    ],
  },
  {
    temaId: "negocios",
    titulo: "Atención al cliente que enamora",
    capitulos: [
      "Escucha a tu cliente",
      "Responde rápido",
      "Soluciona quejas",
      "Convierte clientes en fans",
    ],
  },
  // Cocina
  {
    temaId: "cocina",
    titulo: "Snacks para ver películas",
    capitulos: [
      "Crispetas de sabores",
      "Nachos caseros",
      "Dulces rápidos",
      "Bebidas para la noche de cine",
    ],
  },
  {
    temaId: "cocina",
    titulo: "Cocina vegetariana fácil",
    capitulos: [
      "Proteínas sin carne",
      "Platos con granos",
      "Ensaladas que llenan",
      "Postres sin huevo",
    ],
  },
  {
    temaId: "cocina",
    titulo: "Galletas decoradas para vender",
    capitulos: [
      "Masa perfecta",
      "Glaseado de colores",
      "Decoraciones por temporada",
      "Empaque y precio",
    ],
  },
  // Salud y bienestar
  {
    temaId: "salud",
    titulo: "Yoga para principiantes",
    capitulos: [
      "Respira y relájate",
      "Posturas básicas",
      "Rutina de 15 minutos",
      "Yoga antes de dormir",
    ],
  },
  {
    temaId: "salud",
    titulo: "Toma más agua y siéntete mejor",
    capitulos: [
      "Por qué el agua importa",
      "Cuánta agua necesitas",
      "Trucos para recordarlo",
      "Aguas saborizadas naturales",
    ],
  },
  {
    temaId: "salud",
    titulo: "Desconéctate del celular",
    capitulos: [
      "Cuánto tiempo pasas en pantallas",
      "Apps para controlarlo",
      "Actividades sin celular",
      "Tu reto de 7 días",
    ],
  },
  // Educación
  {
    temaId: "educacion",
    titulo: "Cómo hacer exposiciones increíbles",
    capitulos: [
      "Investiga tu tema",
      "Diapositivas bonitas",
      "Practica tu presentación",
      "Responde preguntas con calma",
    ],
  },
  {
    temaId: "educacion",
    titulo: "Lee más y mejor",
    capitulos: [
      "Encuentra libros que te gusten",
      "Crea el hábito",
      "Toma notas",
      "Comparte lo que lees",
    ],
  },
  {
    temaId: "educacion",
    titulo: "Organiza tu semana de colegio",
    capitulos: [
      "Tu agenda",
      "Tareas por prioridad",
      "Tiempo para descansar",
      "Prepárate para los exámenes",
    ],
  },
  // Marketing
  {
    temaId: "marketing",
    titulo: "Logo y colores para tu marca",
    capitulos: [
      "Qué transmite tu marca",
      "Elige tus colores",
      "Crea tu logo fácil",
      "Úsalo en todo",
    ],
  },
  {
    temaId: "marketing",
    titulo: "Tu primera campaña en redes",
    capitulos: [
      "Define tu objetivo",
      "Crea el contenido",
      "Publica y comparte",
      "Mide los resultados",
    ],
  },
  {
    temaId: "marketing",
    titulo: "Escribe textos que venden",
    capitulos: [
      "Conoce a tu cliente",
      "Títulos que atrapan",
      "Beneficios, no características",
      "Cierra con una invitación",
    ],
  },
  // Desarrollo personal
  {
    temaId: "personal",
    titulo: "Cómo manejar los nervios",
    capitulos: [
      "Por qué nos ponemos nerviosos",
      "Respira y cuenta",
      "Prepárate antes",
      "Habla contigo con cariño",
    ],
  },
  {
    temaId: "personal",
    titulo: "Tu mejor versión en 30 días",
    capitulos: [
      "Elige qué mejorar",
      "Un pequeño reto diario",
      "Anota tus avances",
      "Celebra tu cambio",
    ],
  },
  {
    temaId: "personal",
    titulo: "Aprende a decir que no",
    capitulos: [
      "Por qué cuesta decir no",
      "Conoce tus límites",
      "Frases para decir no",
      "Sin culpa",
    ],
  },
  // Viajes
  {
    temaId: "viajes",
    titulo: "Paseos de un día cerca de tu ciudad",
    capitulos: [
      "Planea el paseo",
      "Qué llevar",
      "Lugares para visitar",
      "Cuánto cuesta",
    ],
  },
  {
    temaId: "viajes",
    titulo: "Viaja en familia sin estrés",
    capitulos: [
      "Planea con todos",
      "Juegos para el camino",
      "Comidas prácticas",
      "Momentos para recordar",
    ],
  },
  {
    temaId: "viajes",
    titulo: "Aprende de cada cultura",
    capitulos: [
      "Investiga antes de ir",
      "Prueba la comida local",
      "Habla con la gente",
      "Respeta las costumbres",
    ],
  },
  // Moda y belleza
  {
    temaId: "moda",
    titulo: "Peinados fáciles para el colegio",
    capitulos: [
      "Peinados en 5 minutos",
      "Trenzas sencillas",
      "Accesorios para el pelo",
      "Cuida tu cabello",
    ],
  },
  {
    temaId: "moda",
    titulo: "Uñas bonitas en casa",
    capitulos: [
      "Prepara tus uñas",
      "Diseños fáciles",
      "Que duren más",
      "Cuidado de manos",
    ],
  },
  {
    temaId: "moda",
    titulo: "Moda sostenible para jóvenes",
    capitulos: [
      "Qué es la moda sostenible",
      "Compra menos, elige mejor",
      "Intercambia ropa",
      "Repara y transforma",
    ],
  },
  // Mascotas
  {
    temaId: "mascotas",
    titulo: "Comida casera para tu perro",
    capitulos: [
      "Lo que sí puede comer",
      "Lo que nunca debe comer",
      "Recetas sencillas",
      "Porciones según su tamaño",
    ],
  },
  {
    temaId: "mascotas",
    titulo: "Viajar con tu mascota",
    capitulos: [
      "Prepara su maleta",
      "En el carro o el bus",
      "Hoteles que aceptan mascotas",
      "Cómo mantenerla tranquila",
    ],
  },
  {
    temaId: "mascotas",
    titulo: "Cuida a tu mascota mayor",
    capitulos: [
      "Señales de la edad",
      "Comida especial",
      "Ejercicio suave",
      "Mucho amor",
    ],
  },
  // Finanzas personales
  {
    temaId: "finanzas",
    titulo: "Compra inteligente en el supermercado",
    capitulos: [
      "Haz una lista",
      "Compara precios",
      "Aprovecha las ofertas",
      "Evita compras por antojo",
    ],
  },
  {
    temaId: "finanzas",
    titulo: "Ahorra para algo que quieres",
    capitulos: [
      "Elige tu meta",
      "Calcula cuánto necesitas",
      "Ahorra cada semana",
      "Celebra cuando llegues",
    ],
  },
  {
    temaId: "finanzas",
    titulo: "Habla de dinero en familia",
    capitulos: [
      "Por qué es importante",
      "Cómo empezar la conversación",
      "Metas familiares",
      "Ahorro en equipo",
    ],
  },
  // Arte y manualidades
  {
    temaId: "arte",
    titulo: "Decora tu cuarto con poco dinero",
    capitulos: [
      "Elige tu estilo",
      "Cuadros hechos por ti",
      "Luces y plantas",
      "Organiza con estilo",
    ],
  },
  {
    temaId: "arte",
    titulo: "Pinta con acuarela paso a paso",
    capitulos: [
      "Materiales básicos",
      "Mezcla colores",
      "Técnicas sencillas",
      "Tu primer paisaje",
    ],
  },
  {
    temaId: "arte",
    titulo: "Velas y jabones artesanales",
    capitulos: [
      "Materiales y seguridad",
      "Tu primera vela",
      "Jabones con aromas",
      "Empaque para regalar o vender",
    ],
  },
  // Tecnología
  {
    temaId: "tecnologia",
    titulo: "Edita videos desde tu celular",
    capitulos: [
      "Apps recomendadas",
      "Corta y une clips",
      "Música y textos",
      "Exporta en buena calidad",
    ],
  },
  {
    temaId: "tecnologia",
    titulo: "Diseña con Canva como un pro",
    capitulos: [
      "Conoce Canva",
      "Elige plantillas",
      "Combina letras y colores",
      "Diseños para redes",
    ],
  },
  {
    temaId: "tecnologia",
    titulo: "Aprende a programar jugando",
    capitulos: [
      "Qué es programar",
      "Juegos que enseñan",
      "Tu primer programa",
      "Retos para seguir aprendiendo",
    ],
  },
  // Música
  {
    temaId: "musica",
    titulo: "Aprende piano desde cero",
    capitulos: [
      "Conoce el teclado",
      "Notas y escalas",
      "Tus primeros acordes",
      "Una canción completa",
    ],
  },
  {
    temaId: "musica",
    titulo: "Arma tu banda con amigos",
    capitulos: [
      "Encuentra a los integrantes",
      "Elige su estilo",
      "Ensaya en equipo",
      "Su primera presentación",
    ],
  },
  {
    temaId: "musica",
    titulo: "Música para estudiar y concentrarte",
    capitulos: [
      "Por qué la música ayuda",
      "Tipos de música para estudiar",
      "Arma tu playlist",
      "Cuándo es mejor el silencio",
    ],
  },
  // Fotografía
  {
    temaId: "fotografia",
    titulo: "Fotos para tu Instagram con estilo",
    capitulos: [
      "Define tu estilo",
      "Colores que combinan",
      "Fotos de detalles",
      "Arma tu feed",
    ],
  },
  {
    temaId: "fotografia",
    titulo: "Fotografía de naturaleza",
    capitulos: [
      "Busca buenos lugares",
      "Fotografía plantas y flores",
      "Animales sin asustarlos",
      "Paisajes con el celular",
    ],
  },
  {
    temaId: "fotografia",
    titulo: "Fotos nocturnas con el celular",
    capitulos: [
      "Modo noche",
      "Luces de la ciudad",
      "Evita fotos movidas",
      "Edita fotos oscuras",
    ],
  },
];

// Palabras que ayudan a adivinar la temática de una idea.
export const palabrasPorTema: Record<string, string[]> = {
  negocios: [
    "negocio",
    "emprend",
    "vender",
    "venta",
    "cliente",
    "dinero",
    "finanz",
    "tienda",
    "empresa",
    "precio",
  ],
  cocina: [
    "receta",
    "cocina",
    "postre",
    "comida",
    "almuerzo",
    "desayuno",
    "jugo",
    "bebida",
    "torta",
    "plato",
  ],
  salud: [
    "salud",
    "ejercicio",
    "dormir",
    "sueño",
    "bienestar",
    "deporte",
    "rutina de ejercicio",
    "nutrici",
    "estrés",
    "yoga",
  ],
  educacion: [
    "estudi",
    "aprend",
    "examen",
    "colegio",
    "inglés",
    "idioma",
    "matemática",
    "clase",
    "enseñ",
    "curso",
  ],
  marketing: [
    "marketing",
    "instagram",
    "tiktok",
    "redes",
    "marca",
    "seguidores",
    "publicidad",
    "contenido",
    "video",
    "anuncio",
  ],
  personal: [
    "hábito",
    "metas",
    "confianza",
    "autoestima",
    "motivaci",
    "organiz",
    "gratitud",
    "crecimiento",
    "mente",
    "productiv",
  ],
  viajes: [
    "viaj",
    "turis",
    "destino",
    "maleta",
    "mochil",
    "playa",
    "vacacion",
    "hotel",
    "hostal",
    "aventura",
  ],
  moda: [
    "moda",
    "ropa",
    "estilo",
    "outfit",
    "maquill",
    "belleza",
    "skincare",
    "piel",
    "look",
    "clóset",
  ],
  mascotas: [
    "mascota",
    "perro",
    "perrito",
    "gato",
    "gatito",
    "cachorro",
    "veterinari",
    "adopt",
    "animal",
    "pata",
  ],
  finanzas: [
    "ahorr",
    "presupuesto",
    "mesada",
    "deuda",
    "invert",
    "gasto",
    "banco",
    "plata",
    "ingreso",
  ],
  arte: [
    "arte",
    "manualidad",
    "dibuj",
    "pint",
    "recicl",
    "pulsera",
    "lettering",
    "acuarela",
    "crear con",
    "artesan",
  ],
  tecnologia: [
    "tecnolog",
    "app",
    "página web",
    "program",
    "código",
    "inteligencia artificial",
    "computador",
    "internet",
    "hacker",
    "digital",
  ],
  musica: [
    "músic",
    "canci",
    "guitarra",
    "piano",
    "canta",
    "canto",
    "instrumento",
    "ritmo",
    "melod",
    "banda",
  ],
  fotografia: [
    "foto",
    "cámara",
    "retrato",
    "selfie",
    "imagen",
    "edici",
    "lente",
    "fotograf",
  ],
};
