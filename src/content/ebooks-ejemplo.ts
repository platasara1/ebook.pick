// 30 ebooks de ejemplo para que la sección "Leer" se vea llena desde el primer día.
// Se suben a Supabase con: node scripts/ebooks-ejemplo.mjs (ver el archivo para los pasos).
// Los autores son inventados: ninguno es una persona real.
import type { DisenoId } from "@/app/crear/Plantilla";

export type EbookEjemplo = {
  clave: string; // nombre único: sirve para no duplicarlo si se carga otra vez
  temaId: string;
  titulo: string;
  subtitulo: string;
  autor: string;
  introduccion: string;
  capitulos: { titulo: string; texto: string }[];
  cierre: string;
};

// Diseños y colores se reparten en orden, así nunca salen dos portadas iguales seguidas.
export const disenosEjemplo: DisenoId[] = [
  "clasico",
  "revista",
  "botanico",
  "aura",
  "cuaderno",
  "tipografico",
  "elegante",
  "bloques",
  "boho",
  "dividida",
  "divertido",
  "minimalista",
];

export const coloresEjemplo = [
  { fondo: "#E3DAF0", acento: "#A592C9", texto: "#3A3142" },
  { fondo: "#F6DCCB", acento: "#D98E6E", texto: "#4A2E24" },
  { fondo: "#DDE8D8", acento: "#8A9E84", texto: "#2F3A2C" },
  { fondo: "#5E5470", acento: "#F3C9B1", texto: "#FFFFFF" },
  { fondo: "#F7E3E8", acento: "#D88EA3", texto: "#4A2A33" },
  { fondo: "#FBF3E4", acento: "#C9A46B", texto: "#3D3020" },
  { fondo: "#D7E6EE", acento: "#6F9BB3", texto: "#233541" },
  { fondo: "#3F4A3C", acento: "#E7D6A8", texto: "#FFFFFF" },
  { fondo: "#EFE4F7", acento: "#7D68A6", texto: "#2E2540" },
  { fondo: "#FFE9D6", acento: "#E58F65", texto: "#43291B" },
  { fondo: "#E8EEDF", acento: "#B4C79F", texto: "#33402A" },
];

export const ebooksEjemplo: EbookEjemplo[] = [
  // Negocios (3)
  {
    clave: "negocios-casa",
    temaId: "negocios",
    titulo: "Emprende desde tu casa con poco dinero",
    subtitulo: "Tu primer negocio sin pedir préstamos",
    autor: "Valen Ríos",
    introduccion:
      "Empecé vendiendo pulseras desde mi cuarto con menos de lo que cuesta una pizza. Este ebook es lo que me hubiera gustado leer ese día: pasos simples para arrancar con lo que ya tienes.",
    capitulos: [
      {
        titulo: "Encuentra tu idea",
        texto:
          "Mira lo que la gente te pide seguido o lo que tú haces bien. Una buena idea resuelve un problema pequeño y concreto. Escribe tres opciones y pregúntale a cinco personas cuál comprarían.",
      },
      {
        titulo: "Lo que necesitas para empezar",
        texto:
          "No necesitas oficina ni página web. Con un celular, una cuenta para recibir pagos y tus primeros materiales es suficiente. Compra poco, prueba y vuelve a comprar cuando vendas.",
      },
      {
        titulo: "Tus primeros clientes",
        texto:
          "Tus primeros clientes están cerca: familia, amigos y vecinos. Pídeles que compren y, sobre todo, que te recomienden. Una foto de un cliente feliz vale más que cualquier anuncio.",
      },
      {
        titulo: "Crece sin endeudarte",
        texto:
          "Guarda una parte de cada venta para volver a invertir. Sube de a poco: más producto, luego mejor empaque, luego publicidad. Crecer despacio también es crecer.",
      },
    ],
    cierre:
      "No esperes a tenerlo todo listo. Elige tu idea hoy y haz tu primera venta esta semana.",
  },
  {
    clave: "negocios-whatsapp",
    temaId: "negocios",
    titulo: "Vende por WhatsApp como un profesional",
    subtitulo: "Catálogo, mensajes y cierre de ventas",
    autor: "Juanjo Mercado",
    introduccion:
      "WhatsApp es la tienda que ya tienes en el bolsillo. Aquí aprenderás a ordenarla para que tus clientes compren rápido y vuelvan.",
    capitulos: [
      {
        titulo: "Arma tu catálogo",
        texto:
          "Usa WhatsApp Business y sube cada producto con foto clara, precio y una frase corta. Agrúpalos por colecciones para que sea fácil encontrar todo.",
      },
      {
        titulo: "Mensajes que venden",
        texto:
          "Responde rápido y con amabilidad. Ten mensajes guardados para saludar, enviar precios y confirmar pedidos. Termina siempre con una pregunta: ¿te lo aparto?",
      },
      {
        titulo: "Estados que atraen",
        texto:
          "Publica estados todos los días: un producto, un cliente feliz y algo detrás de cámaras. La gente compra a quien ve seguido.",
      },
      {
        titulo: "Cierra la venta",
        texto:
          "Facilita el pago con varias opciones y confirma la entrega por escrito. Después de entregar, pide una opinión y una foto para tus estados.",
      },
    ],
    cierre:
      "Ordena tu WhatsApp esta semana y verás cómo cada conversación se acerca más a una venta.",
  },
  {
    clave: "negocios-precio",
    temaId: "negocios",
    titulo: "Ponle precio a lo que haces",
    subtitulo: "Deja de cobrar de menos",
    autor: "Sofi Cardona",
    introduccion:
      "Si te da miedo decir cuánto cuesta lo que haces, este ebook es para ti. Vamos a calcular un precio justo para ti y para tu cliente.",
    capitulos: [
      {
        titulo: "Suma tus costos",
        texto:
          "Anota todo lo que gastas en hacer un producto: materiales, empaque, transporte y hasta la luz. Ese es tu piso: nunca vendas por debajo.",
      },
      {
        titulo: "Tu tiempo también cuesta",
        texto:
          "Decide cuánto vale una hora de tu trabajo y súmala. Si no cobras tu tiempo, estás regalando tu esfuerzo.",
      },
      {
        titulo: "Mira el mercado",
        texto:
          "Revisa cuánto cobran otros por algo parecido. No tienes que ser el más barato: puedes ser el más bonito, el más rápido o el más cercano.",
      },
      {
        titulo: "Comunica tu precio con seguridad",
        texto:
          "Di tu precio sin pedir perdón y explica lo que incluye. Si alguien regatea, ofrece algo extra pequeño en vez de bajar el precio.",
      },
    ],
    cierre:
      "Revisa hoy el precio de tu producto estrella. Cobrar bien es lo que permite que tu negocio siga vivo.",
  },
  // Cocina (2)
  {
    clave: "cocina-postres",
    temaId: "cocina",
    titulo: "Postres sin horno para vender",
    subtitulo: "Recetas fáciles que la gente pide otra vez",
    autor: "Mafe Dulzura",
    introduccion:
      "No necesitas horno para tener un negocio de postres. Estas recetas se hacen en la nevera y se venden solas.",
    capitulos: [
      {
        titulo: "Postres en vaso",
        texto:
          "Galleta triturada, crema y fruta en capas. Son baratos, se ven increíbles y se pueden llevar a cualquier parte.",
      },
      {
        titulo: "Cheesecake de nevera",
        texto:
          "Con queso crema, leche condensada y gelatina sin sabor tienes una base que combina con todo. Cambia la fruta y tienes un menú nuevo cada semana.",
      },
      {
        titulo: "Empaque que antoja",
        texto:
          "Usa vasitos transparentes, una etiqueta con tu logo y una cucharita. El postre entra primero por los ojos.",
      },
      {
        titulo: "Precio y pedidos",
        texto:
          "Calcula el costo de cada vaso y multiplica por tres. Recibe pedidos con un día de anticipación para no desperdiciar nada.",
      },
    ],
    cierre:
      "Prepara una tanda de prueba este fin de semana y regala algunos para que te recomienden.",
  },
  {
    clave: "cocina-almuerzos",
    temaId: "cocina",
    titulo: "Almuerzos caseros a domicilio",
    subtitulo: "Cocina para tu barrio y gana cada semana",
    autor: "Don Teo Fogón",
    introduccion:
      "La gente que trabaja extraña la comida de casa. Ese es tu negocio: un menú sencillo, rico y puntual.",
    capitulos: [
      {
        titulo: "Un menú corto",
        texto:
          "Ofrece dos opciones al día y cámbialas cada semana. Menos opciones es menos desperdicio y más rapidez.",
      },
      {
        titulo: "Compra inteligente",
        texto:
          "Compra en la plaza de mercado y planea el menú según lo que esté en temporada. Así bajas costos sin bajar el sabor.",
      },
      {
        titulo: "Entregas a tiempo",
        texto:
          "Define una ruta y un horario fijo. Un almuerzo que llega frío o tarde no se vuelve a pedir.",
      },
      {
        titulo: "Clientes fijos",
        texto:
          "Ofrece un plan semanal con un pequeño descuento. Los clientes fijos te dan ingresos seguros y te ayudan a planear.",
      },
    ],
    cierre: "Empieza con cinco almuerzos para tus vecinos y crece desde ahí.",
  },
  // Salud (2)
  {
    clave: "salud-energia",
    temaId: "salud",
    titulo: "Energía para emprender",
    subtitulo: "Hábitos simples para rendir sin agotarte",
    autor: "Caro Vital",
    introduccion:
      "Tu negocio depende de ti, y tú dependes de tu energía. Estos hábitos te ayudan a trabajar mejor sin quemarte.",
    capitulos: [
      {
        titulo: "Duerme como prioridad",
        texto:
          "Dormir bien es la herramienta de productividad más barata. Ten una hora fija para acostarte y deja el celular lejos de la cama.",
      },
      {
        titulo: "Come para pensar",
        texto:
          "Desayuna algo con proteína y lleva snacks sencillos como fruta o nueces. Evita llegar con hambre a las decisiones importantes.",
      },
      {
        titulo: "Muévete un poco cada día",
        texto:
          "Veinte minutos de caminata despejan la mente. Muchas buenas ideas aparecen mientras caminas.",
      },
      {
        titulo: "Descansa sin culpa",
        texto:
          "Programa pausas cortas y un día libre a la semana. Descansar también es parte del trabajo.",
      },
    ],
    cierre:
      "Elige un solo hábito y practícalo durante siete días. Tu negocio lo va a notar.",
  },
  {
    clave: "salud-estres",
    temaId: "salud",
    titulo: "Calma en días de mucho trabajo",
    subtitulo: "Respira, organiza y sigue",
    autor: "Lu Serena",
    introduccion:
      "Emprender trae días caóticos. Aquí tienes herramientas para recuperar la calma en minutos.",
    capitulos: [
      {
        titulo: "Respira en cuatro tiempos",
        texto:
          "Inhala contando cuatro, sostén cuatro, exhala cuatro y espera cuatro. Repite tres veces antes de responder un mensaje difícil.",
      },
      {
        titulo: "Saca todo de tu cabeza",
        texto:
          "Escribe en una hoja todo lo que tienes pendiente. Ver la lista completa baja la ansiedad y te deja elegir qué hacer primero.",
      },
      {
        titulo: "Una cosa a la vez",
        texto:
          "Elige la tarea más importante y hazla sin interrupciones durante 25 minutos. Después, descansa cinco.",
      },
      {
        titulo: "Pide ayuda",
        texto:
          "No tienes que hacerlo todo solo. Habla con alguien de confianza y delega lo que otra persona puede hacer.",
      },
    ],
    cierre:
      "Guarda este ebook para tus días difíciles. La calma también se practica.",
  },
  // Educación (2)
  {
    clave: "educacion-clases",
    temaId: "educacion",
    titulo: "Da clases de lo que sabes",
    subtitulo: "Convierte tu talento en ingresos",
    autor: "Profe Nico",
    introduccion:
      "Si sabes algo que otros quieren aprender, ya tienes un negocio. Aquí te muestro cómo armar tus primeras clases.",
    capitulos: [
      {
        titulo: "Elige qué enseñar",
        texto:
          "Piensa en lo que te preguntan seguido: matemáticas, guitarra, maquillaje o videojuegos. Lo que para ti es fácil, para otro vale oro.",
      },
      {
        titulo: "Arma tu primera clase",
        texto:
          "Divide el tema en pasos cortos y termina cada clase con un logro visible. Al alumno le encanta sentir que avanzó.",
      },
      {
        titulo: "Presencial o en línea",
        texto:
          "Empieza donde te sientas cómodo. Las clases en línea te dejan llegar a más personas; las presenciales crean más confianza.",
      },
      {
        titulo: "Consigue alumnos",
        texto:
          "Ofrece una primera clase gratis o con descuento y pide recomendaciones. Un alumno contento trae a sus amigos.",
      },
    ],
    cierre:
      "Escribe hoy el plan de tu primera clase y ofrécela a tres personas.",
  },
  {
    clave: "educacion-aprende",
    temaId: "educacion",
    titulo: "Aprende cualquier cosa en 30 días",
    subtitulo: "Un método para emprendedores curiosos",
    autor: "Isa Mentora",
    introduccion:
      "Como emprendedor vas a necesitar aprender rápido: ventas, redes, cuentas. Este método te ayuda a hacerlo sin perderte.",
    capitulos: [
      {
        titulo: "Define una meta clara",
        texto:
          "No digas aprender marketing; di publicar diez videos que expliquen mi producto. Una meta concreta te dice qué estudiar.",
      },
      {
        titulo: "Practica desde el día uno",
        texto:
          "Aprende un poco y úsalo enseguida. La práctica te muestra qué te falta mucho mejor que leer y leer.",
      },
      {
        titulo: "Busca quién te corrija",
        texto:
          "Muestra lo que haces a alguien que sepa más. Una corrección a tiempo te ahorra semanas.",
      },
      {
        titulo: "Repasa y enseña",
        texto:
          "Al final de cada semana explica a alguien lo que aprendiste. Si puedes enseñarlo, lo entendiste.",
      },
    ],
    cierre:
      "Elige lo que quieres aprender este mes y empieza hoy con 20 minutos.",
  },
  // Marketing (3)
  {
    clave: "marketing-instagram",
    temaId: "marketing",
    titulo: "Instagram para tu emprendimiento",
    subtitulo: "Publica con intención y consigue clientes",
    autor: "Dani Social",
    introduccion:
      "Instagram puede ser tu vitrina más grande. Aquí aprenderás a usarlo para vender, no solo para tener likes.",
    capitulos: [
      {
        titulo: "Un perfil que explica",
        texto:
          "En tu biografía di qué vendes, para quién y cómo comprar. Pon el enlace a tu WhatsApp o tienda.",
      },
      {
        titulo: "Tres tipos de publicación",
        texto:
          "Alterna entre mostrar tu producto, enseñar algo útil y contar tu historia. Así la gente te conoce, aprende y compra.",
      },
      {
        titulo: "Reels sencillos",
        texto:
          "Graba procesos, antes y después o respuestas a preguntas frecuentes. No necesitas cámara profesional, solo buena luz.",
      },
      {
        titulo: "Habla con tu comunidad",
        texto:
          "Responde comentarios y mensajes rápido. Las personas compran a marcas que sienten cercanas.",
      },
    ],
    cierre:
      "Planea tus próximas nueve publicaciones y míralas juntas antes de subirlas.",
  },
  {
    clave: "marketing-marca",
    temaId: "marketing",
    titulo: "Crea una marca que se recuerde",
    subtitulo: "Nombre, colores y voz de tu negocio",
    autor: "Mila Branding",
    introduccion:
      "Una marca no es solo un logo: es lo que la gente siente cuando piensa en ti. Vamos a construirla paso a paso.",
    capitulos: [
      {
        titulo: "Un nombre corto",
        texto:
          "Elige un nombre fácil de decir, escribir y buscar. Revisa que esté libre en redes antes de enamorarte de él.",
      },
      {
        titulo: "Tus colores",
        texto:
          "Escoge dos o tres colores que transmitan lo que quieres: calma, energía o elegancia. Úsalos siempre igual.",
      },
      {
        titulo: "Tu forma de hablar",
        texto:
          "Decide si tu marca habla cercana, divertida o seria. Escribe tres palabras que la describan y respétalas en cada mensaje.",
      },
      {
        titulo: "Sé constante",
        texto:
          "La gente reconoce una marca cuando la ve repetida. Mismos colores, mismo tono y misma calidad en todo.",
      },
    ],
    cierre:
      "Escribe en una hoja el nombre, los colores y las tres palabras de tu marca. Esa es tu guía.",
  },
  {
    clave: "marketing-tiktok",
    temaId: "marketing",
    titulo: "Haz videos que vendan en TikTok",
    subtitulo: "Ideas fáciles para grabar con tu celular",
    autor: "Tommy Clips",
    introduccion:
      "Un video de 15 segundos puede traerte más clientes que un mes de publicaciones. Te muestro cómo hacerlo sin miedo a la cámara.",
    capitulos: [
      {
        titulo: "Engancha en 2 segundos",
        texto:
          "Empieza con una pregunta o una imagen sorprendente. Si el inicio no atrapa, la gente sigue de largo.",
      },
      {
        titulo: "Muestra el proceso",
        texto:
          "A la gente le encanta ver cómo se hacen las cosas. Graba tus manos trabajando y acelera el video.",
      },
      {
        titulo: "Usa tendencias con cabeza",
        texto:
          "Aprovecha sonidos y retos populares, pero adáptalos a tu producto. La tendencia atrae, tu producto convence.",
      },
      {
        titulo: "Pide la acción",
        texto:
          "Termina diciendo qué hacer: escríbeme, mira el enlace o comenta quiero. Sin invitación, no hay venta.",
      },
    ],
    cierre:
      "Graba tres videos hoy, aunque no queden perfectos. El mejor video es el que publicas.",
  },
  // Personal (2)
  {
    clave: "personal-miedo",
    temaId: "personal",
    titulo: "Supera el miedo a empezar",
    subtitulo: "Da el primer paso aunque tiemble la voz",
    autor: "Ana Brava",
    introduccion:
      "Todos tenemos miedo al empezar algo nuevo. La diferencia está en dar el paso de todas formas. Este ebook te acompaña.",
    capitulos: [
      {
        titulo: "Ponle nombre al miedo",
        texto:
          "Escribe exactamente qué te da miedo: que no compren, que se burlen, perder dinero. Un miedo escrito se vuelve más pequeño.",
      },
      {
        titulo: "Haz una prueba pequeña",
        texto:
          "No apuestes todo de una vez. Vende un solo producto o haz una sola publicación y mira qué pasa.",
      },
      {
        titulo: "Aprende del error",
        texto:
          "Si algo sale mal, pregúntate qué aprendiste. Cada error te deja una pista para hacerlo mejor.",
      },
      {
        titulo: "Rodéate de gente que suma",
        texto:
          "Busca personas que te animen y que también estén creando algo. El ánimo se contagia.",
      },
    ],
    cierre:
      "Elige el paso más pequeño que puedes dar hoy y dalo antes de dormir.",
  },
  {
    clave: "personal-tiempo",
    temaId: "personal",
    titulo: "Organiza tu tiempo: estudio y negocio",
    subtitulo: "Cumple con todo sin enloquecer",
    autor: "Pipe Agenda",
    introduccion:
      "Estudiar y emprender al mismo tiempo es posible. La clave es saber a dónde se va tu tiempo.",
    capitulos: [
      {
        titulo: "Mira tu semana",
        texto:
          "Anota durante tres días en qué usas tu tiempo. Te vas a sorprender de cuántas horas se van en el celular.",
      },
      {
        titulo: "Bloques fijos",
        texto:
          "Reserva bloques para estudiar, para tu negocio y para descansar. Trátalos como citas que no puedes cancelar.",
      },
      {
        titulo: "Lo importante primero",
        texto:
          "Cada mañana elige las tres tareas que más importan. Si terminas esas, el día fue un éxito.",
      },
      {
        titulo: "Aprende a decir no",
        texto:
          "No todo merece tu tiempo. Decir no a algunas cosas es decir sí a tus metas.",
      },
    ],
    cierre:
      "Arma tu horario de la próxima semana hoy mismo y pégalo donde lo veas.",
  },
  // Viajes (2)
  {
    clave: "viajes-tours",
    temaId: "viajes",
    titulo: "Crea tours en tu ciudad",
    subtitulo: "Muestra tu lugar favorito y cobra por ello",
    autor: "Rafa Andariego",
    introduccion:
      "Tu ciudad tiene historias que los visitantes quieren conocer. Con un buen recorrido puedes convertirlas en un negocio.",
    capitulos: [
      {
        titulo: "Elige tu recorrido",
        texto:
          "Piensa en una ruta de dos horas con lugares que te encanten: comida, historia, arte urbano. Lo que te emociona a ti, emociona a otros.",
      },
      {
        titulo: "Cuenta historias",
        texto:
          "Los datos se olvidan, las historias no. Prepara una anécdota curiosa para cada parada.",
      },
      {
        titulo: "Seguridad ante todo",
        texto:
          "Revisa la ruta antes, lleva agua y ten un plan si llueve. Un grupo seguro es un grupo feliz.",
      },
      {
        titulo: "Consigue viajeros",
        texto:
          "Publica tu tour en redes y habla con hostales cercanos. Pide reseñas al final de cada recorrido.",
      },
    ],
    cierre:
      "Haz tu tour de prueba con amigos este fin de semana y pídeles su opinión sincera.",
  },
  {
    clave: "viajes-ahorro",
    temaId: "viajes",
    titulo: "Viaja barato y bonito",
    subtitulo: "Trucos para conocer más gastando menos",
    autor: "Gabi Mochila",
    introduccion:
      "Viajar no tiene que ser caro. Estos trucos te ayudan a planear viajes increíbles con poco presupuesto.",
    capitulos: [
      {
        titulo: "Planea con tiempo",
        texto:
          "Compra pasajes con anticipación y evita temporadas altas. Una alerta de precios puede ahorrarte mucho.",
      },
      {
        titulo: "Duerme diferente",
        texto:
          "Hostales, casas de familia o intercambio de casa son más baratos y te conectan con gente local.",
      },
      {
        titulo: "Come como local",
        texto:
          "Los mercados y restaurantes de barrio son más ricos y más baratos que los lugares turísticos.",
      },
      {
        titulo: "Comparte tu viaje",
        texto:
          "Si te gusta contar tus viajes, crea contenido. Algunas marcas apoyan a viajeros que muestran bien sus destinos.",
      },
    ],
    cierre: "Elige tu próximo destino y empieza hoy tu alcancía de viaje.",
  },
  // Moda (2)
  {
    clave: "moda-ropa",
    temaId: "moda",
    titulo: "Lanza tu marca de ropa",
    subtitulo: "Del diseño a la primera colección",
    autor: "Nati Costura",
    introduccion:
      "Tener tu propia marca de ropa es posible aunque empieces pequeño. Aquí está el camino que yo seguí.",
    capitulos: [
      {
        titulo: "Encuentra tu estilo",
        texto:
          "Define para quién diseñas y qué los hace únicos. Una marca que intenta gustarle a todos no le gusta a nadie.",
      },
      {
        titulo: "Una colección pequeña",
        texto:
          "Empieza con tres a cinco prendas. Menos prendas significa menos inversión y más atención a la calidad.",
      },
      {
        titulo: "Busca quién confeccione",
        texto:
          "Habla con talleres de tu ciudad y pide muestras antes de mandar a hacer muchas. Revisa costuras y medidas.",
      },
      {
        titulo: "Fotos que venden",
        texto:
          "Toma fotos con luz natural y con personas reales usando la ropa. Muestra cómo queda, no solo cómo es.",
      },
    ],
    cierre: "Dibuja hoy las tres prendas de tu primera colección.",
  },
  {
    clave: "moda-segunda",
    temaId: "moda",
    titulo: "Negocio de ropa de segunda mano",
    subtitulo: "Moda sostenible que deja ganancia",
    autor: "Kami Vintage",
    introduccion:
      "La ropa de segunda mano está de moda y cuida el planeta. Aprende a encontrar prendas, prepararlas y venderlas.",
    capitulos: [
      {
        titulo: "Dónde conseguir prendas",
        texto:
          "Busca en ferias, roperos de familia y tiendas de bodega. Revisa marcas, telas y estado antes de comprar.",
      },
      {
        titulo: "Déjalas como nuevas",
        texto:
          "Lava, plancha y arregla pequeños detalles. Una prenda bien presentada se vende al doble.",
      },
      {
        titulo: "Cuenta su historia",
        texto:
          "Describe cada prenda con medidas reales y una frase con estilo. La gente compra la historia tanto como la ropa.",
      },
      {
        titulo: "Lanzamientos por tandas",
        texto:
          "Sube prendas nuevas un día fijo a la semana. Crearás expectativa y tus seguidores estarán atentos.",
      },
    ],
    cierre:
      "Revisa tu clóset hoy: tus primeras prendas para vender pueden estar ahí.",
  },
  // Mascotas (2)
  {
    clave: "mascotas-paseos",
    temaId: "mascotas",
    titulo: "Paseador de perros: guía para empezar",
    subtitulo: "Un negocio con cola feliz",
    autor: "Simón Patitas",
    introduccion:
      "Si te encantan los perros, puedes ganar dinero haciendo lo que te gusta. Aquí te explico cómo empezar con confianza.",
    capitulos: [
      {
        titulo: "Conoce a cada perro",
        texto:
          "Antes del primer paseo, pregunta su edad, carácter y cuidados especiales. Cada perro es distinto.",
      },
      {
        titulo: "Rutas y horarios",
        texto:
          "Arma rutas seguras y con sombra. Agrupa perros que se lleven bien y no pasees más de los que puedes controlar.",
      },
      {
        titulo: "Gana la confianza del dueño",
        texto:
          "Envía una foto durante el paseo y un mensaje al terminar. Los dueños tranquilos se vuelven clientes fijos.",
      },
      {
        titulo: "Planes y precios",
        texto:
          "Ofrece paquetes semanales o mensuales. Así tienes ingresos estables y tus clientes ahorran.",
      },
    ],
    cierre: "Ofrece un paseo de prueba gratis a un vecino esta semana.",
  },
  {
    clave: "mascotas-snacks",
    temaId: "mascotas",
    titulo: "Galletas caseras para mascotas",
    subtitulo: "Recetas sanas que puedes vender",
    autor: "Lola Huellitas",
    introduccion:
      "Los dueños quieren lo mejor para sus mascotas. Las galletas caseras y sanas son un producto que se vende muy bien.",
    capitulos: [
      {
        titulo: "Ingredientes seguros",
        texto:
          "Usa avena, zanahoria, calabaza y pollo. Nunca uses chocolate, uvas, cebolla ni ajo: son peligrosos para ellos.",
      },
      {
        titulo: "Recetas base",
        texto:
          "Con avena, huevo y puré de calabaza haces una masa que puedes cortar con moldes divertidos.",
      },
      {
        titulo: "Empaque y etiqueta",
        texto:
          "Pon los ingredientes en la etiqueta y la fecha de vencimiento. La transparencia da confianza.",
      },
      {
        titulo: "Dónde vender",
        texto:
          "Habla con veterinarias, peluquerías caninas y parques. Lleva muestras: si al perro le gusta, el dueño compra.",
      },
    ],
    cierre:
      "Hornea tu primera tanda y pide a tres perritos que sean tus catadores.",
  },
  // Finanzas (2)
  {
    clave: "finanzas-ahorro",
    temaId: "finanzas",
    titulo: "Ahorra tu primer millón",
    subtitulo: "Finanzas simples para jóvenes emprendedores",
    autor: "Mateo Alcancía",
    introduccion:
      "Ahorrar no es guardar lo que sobra: es guardar primero. Este ebook te ayuda a crear el hábito desde ya.",
    capitulos: [
      {
        titulo: "Págate primero",
        texto:
          "Cada vez que recibas dinero, separa un porcentaje antes de gastar. Empieza con el 10% y súbelo poco a poco.",
      },
      {
        titulo: "Separa el dinero del negocio",
        texto:
          "Ten una cuenta para tu negocio y otra para ti. Mezclarlas es la forma más rápida de perder el control.",
      },
      {
        titulo: "Gastos hormiga",
        texto:
          "Esos pequeños gastos diarios suman mucho al mes. Anótalos una semana y decide cuáles puedes eliminar.",
      },
      {
        titulo: "Metas con fecha",
        texto:
          "Ponle nombre y fecha a tu ahorro: un computador en seis meses. Una meta clara te motiva a seguir.",
      },
    ],
    cierre:
      "Abre hoy tu cuenta de ahorro o tu alcancía y guarda la primera moneda.",
  },
  {
    clave: "finanzas-cuentas",
    temaId: "finanzas",
    titulo: "Lleva las cuentas de tu negocio",
    subtitulo: "Ingresos, gastos y ganancias sin enredos",
    autor: "Laura Números",
    introduccion:
      "Saber cuánto ganas de verdad es lo que separa un pasatiempo de un negocio. Las cuentas pueden ser fáciles.",
    capitulos: [
      {
        titulo: "Anota todo",
        texto:
          "Usa una hoja de cálculo o una libreta: fecha, qué vendiste o compraste y cuánto. Hazlo el mismo día.",
      },
      {
        titulo: "Ganancia no es lo que entra",
        texto:
          "Lo que entra son ventas. La ganancia es lo que queda después de restar todos tus gastos.",
      },
      {
        titulo: "Revisa cada mes",
        texto:
          "Al final de cada mes suma ventas y gastos. Mira qué producto deja más y cuál deberías dejar de vender.",
      },
      {
        titulo: "Un fondo para emergencias",
        texto:
          "Guarda una parte de la ganancia para imprevistos. Así un mes malo no acaba con tu negocio.",
      },
    ],
    cierre:
      "Crea hoy tu hoja de cuentas y anota tus movimientos de esta semana.",
  },
  // Arte (2)
  {
    clave: "arte-ilustracion",
    temaId: "arte",
    titulo: "Vende tus ilustraciones",
    subtitulo: "De tu cuaderno a tus primeros clientes",
    autor: "Coco Trazos",
    introduccion:
      "Tus dibujos pueden convertirse en stickers, afiches y encargos. Aquí te cuento cómo empezar a venderlos.",
    capitulos: [
      {
        titulo: "Encuentra tu estilo",
        texto:
          "Dibuja mucho y fíjate en lo que se repite: colores, trazos, temas. Eso que se repite es tu estilo.",
      },
      {
        titulo: "Productos con tu arte",
        texto:
          "Empieza con stickers y postales: son baratos de imprimir y fáciles de enviar. Luego pasa a afiches y camisetas.",
      },
      {
        titulo: "Muestra tu proceso",
        texto:
          "Publica videos dibujando. La gente se enamora del proceso y quiere tener una pieza tuya.",
      },
      {
        titulo: "Acepta encargos",
        texto:
          "Ofrece retratos o ilustraciones personalizadas. Define precio, tiempo de entrega y número de cambios antes de empezar.",
      },
    ],
    cierre:
      "Elige tus tres mejores dibujos y conviértelos en stickers este mes.",
  },
  {
    clave: "arte-manualidades",
    temaId: "arte",
    titulo: "Manualidades que se venden",
    subtitulo: "Haz con tus manos un negocio bonito",
    autor: "Maru Hilos",
    introduccion:
      "Velas, aretes, macramé o cerámica: lo hecho a mano tiene un valor especial. Aprende a convertirlo en negocio.",
    capitulos: [
      {
        titulo: "Elige tu producto estrella",
        texto:
          "Concéntrate en una sola manualidad al principio y hazla muy bien. Después agregas más.",
      },
      {
        titulo: "Produce en tandas",
        texto:
          "Hacer varias piezas a la vez te ahorra tiempo y materiales. Organiza tu espacio como una pequeña fábrica.",
      },
      {
        titulo: "Ferias y mercados",
        texto:
          "Participa en ferias de emprendimiento. Ahí conoces clientes en persona y otros creadores.",
      },
      {
        titulo: "Cuida los detalles",
        texto:
          "Una tarjeta escrita a mano o un empaque bonito hacen que tu cliente recuerde tu marca.",
      },
    ],
    cierre:
      "Haz hoy tres piezas de tu producto estrella y tómales fotos bonitas.",
  },
  // Tecnología (2)
  {
    clave: "tecnologia-ia",
    temaId: "tecnologia",
    titulo: "Usa la IA en tu emprendimiento",
    subtitulo: "Trabaja menos en lo repetitivo, más en lo importante",
    autor: "Sam Byte",
    introduccion:
      "La inteligencia artificial es como tener un asistente que nunca se cansa. Te muestro cómo usarla en tu negocio.",
    capitulos: [
      {
        titulo: "Ideas y textos",
        texto:
          "Pídele ideas de nombres, descripciones de productos o publicaciones. Siempre revisa y ajusta con tu propia voz.",
      },
      {
        titulo: "Pide bien",
        texto:
          "Dile quién quieres que sea, qué hacer, para quién, qué no hacer y cómo quieres la respuesta. Un buen pedido trae una buena respuesta.",
      },
      {
        titulo: "Atención al cliente",
        texto:
          "Un asistente puede responder preguntas frecuentes a cualquier hora. Tú te quedas con las conversaciones importantes.",
      },
      {
        titulo: "Úsala con cuidado",
        texto:
          "No compartas datos personales de tus clientes y verifica la información. La IA ayuda, pero tú decides.",
      },
    ],
    cierre:
      "Elige una tarea que repites cada semana y prueba hacerla hoy con ayuda de la IA.",
  },
  {
    clave: "tecnologia-web",
    temaId: "tecnologia",
    titulo: "Tu primera página web",
    subtitulo: "Pon tu negocio en internet en un fin de semana",
    autor: "Leo Pixel",
    introduccion:
      "Tener una página web hace que tu negocio se vea serio. Hoy es más fácil que nunca crear una.",
    capitulos: [
      {
        titulo: "Qué debe tener",
        texto:
          "Qué vendes, para quién, por qué elegirte y cómo comprar. Si tu página responde eso, ya funciona.",
      },
      {
        titulo: "Un botón principal",
        texto:
          "Cada página debe tener una acción clara: escribir por WhatsApp, comprar o registrarse. No confundas con muchos botones.",
      },
      {
        titulo: "Que se vea bien en el celular",
        texto:
          "La mayoría de tus visitantes llega desde el celular. Revisa tu página en uno antes de compartirla.",
      },
      {
        titulo: "Mide qué pasa",
        texto:
          "Usa herramientas de métricas para saber cuántos entran y cuántos tocan tu botón. Así sabes qué mejorar.",
      },
    ],
    cierre:
      "Escribe hoy el texto de tu página: título, tres beneficios y tu botón principal.",
  },
  // Música (2)
  {
    clave: "musica-artista",
    temaId: "musica",
    titulo: "Vive de tu música",
    subtitulo: "Primeros pasos para artistas independientes",
    autor: "Juli Acordes",
    introduccion:
      "Ser artista independiente también es emprender. Aquí tienes ideas para que tu música llegue lejos.",
    capitulos: [
      {
        titulo: "Graba con lo que tienes",
        texto:
          "Un buen micrófono y un cuarto silencioso son suficientes para empezar. Lo importante es la canción.",
      },
      {
        titulo: "Sube tu música",
        texto:
          "Publica en plataformas de streaming con una distribuidora. Cuida la portada: es lo primero que ven.",
      },
      {
        titulo: "Toca en vivo",
        texto:
          "Busca cafés, eventos del colegio y ferias. Cada presentación te da nuevos seguidores.",
      },
      {
        titulo: "Varias fuentes de ingreso",
        texto:
          "Además de la música, vende clases, camisetas o canciones por encargo. Así no dependes de una sola cosa.",
      },
    ],
    cierre:
      "Termina esa canción que tienes guardada y compártela con alguien esta semana.",
  },
  {
    clave: "musica-eventos",
    temaId: "musica",
    titulo: "DJ para fiestas y eventos",
    subtitulo: "Pon a bailar a todos y cobra por ello",
    autor: "Beto Beats",
    introduccion:
      "Si siempre eres quien pone la música en las fiestas, puedes convertirlo en negocio. Así se empieza.",
    capitulos: [
      {
        titulo: "Tu equipo básico",
        texto:
          "Un computador, un controlador sencillo y unos audífonos son suficientes. Alquila parlantes al principio.",
      },
      {
        titulo: "Lee al público",
        texto:
          "Observa qué canciones hacen bailar y cuáles no. Un buen DJ cambia el plan según la gente.",
      },
      {
        titulo: "Listas por tipo de evento",
        texto:
          "Prepara listas para quinceañeros, cumpleaños y eventos de empresa. Cada público pide algo distinto.",
      },
      {
        titulo: "Consigue eventos",
        texto:
          "Toca gratis en una fiesta de amigos y graba videos. Esos videos son tu mejor carta de presentación.",
      },
    ],
    cierre: "Arma hoy una lista de una hora y pruébala en tu próxima reunión.",
  },
  // Fotografía (2)
  {
    clave: "fotografia-productos",
    temaId: "fotografia",
    titulo: "Fotos de producto con tu celular",
    subtitulo: "Imágenes que hacen vender más",
    autor: "Vale Lente",
    introduccion:
      "Una buena foto puede duplicar tus ventas. No necesitas cámara profesional: tu celular y estos trucos bastan.",
    capitulos: [
      {
        titulo: "Busca la luz",
        texto:
          "Toma tus fotos cerca de una ventana, sin sol directo. La luz natural suave hace que todo se vea mejor.",
      },
      {
        titulo: "Fondo sencillo",
        texto:
          "Usa una cartulina blanca o de un color que combine con tu marca. Un fondo limpio hace brillar el producto.",
      },
      {
        titulo: "Varios ángulos",
        texto:
          "Toma el producto de frente, de lado, en detalle y en uso. El cliente quiere verlo como si lo tuviera en la mano.",
      },
      {
        titulo: "Edita sin exagerar",
        texto:
          "Ajusta brillo y contraste, pero mantén los colores reales. Si llega distinto a la foto, el cliente se decepciona.",
      },
    ],
    cierre:
      "Toma hoy nuevas fotos de tu producto más vendido y compáralas con las anteriores.",
  },
  {
    clave: "fotografia-sesiones",
    temaId: "fotografia",
    titulo: "Gana dinero con sesiones de fotos",
    subtitulo: "Retratos, grados y cumpleaños",
    autor: "Andy Flash",
    introduccion:
      "La gente siempre quiere buenas fotos de sus momentos especiales. Si te gusta fotografiar, ahí hay un negocio.",
    capitulos: [
      {
        titulo: "Arma tu portafolio",
        texto:
          "Haz sesiones gratis a amigos y familia para tener tus primeras fotos para mostrar. Elige solo las mejores.",
      },
      {
        titulo: "Planea cada sesión",
        texto:
          "Habla antes con tu cliente: qué estilo quiere, dónde y a qué hora. La hora dorada da fotos mágicas.",
      },
      {
        titulo: "Dirige con cariño",
        texto:
          "La mayoría de personas se sienten incómodas frente a la cámara. Habla, haz chistes y dales ideas de poses.",
      },
      {
        titulo: "Entrega y paquetes",
        texto:
          "Ofrece paquetes con número de fotos y tiempo de entrega claros. Cumplir lo prometido te trae recomendaciones.",
      },
    ],
    cierre:
      "Organiza esta semana una sesión de práctica y comparte tus tres mejores fotos.",
  },
];
