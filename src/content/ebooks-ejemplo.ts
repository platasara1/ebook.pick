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
  capitulos: { titulo: string; texto: string; extra?: boolean }[]; // extra: página que sigue al capítulo anterior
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
  {
    clave: "negocios-casa",
    temaId: "negocios",
    titulo: "Emprende desde tu casa con poco dinero",
    subtitulo: "Tu primer negocio sin pedir préstamos",
    autor: "Valen Ríos",
    introduccion:
      "Empecé vendiendo pulseras desde mi cuarto con menos de lo que cuesta una pizza. No tenía local, ni página web, ni ahorros guardados. Tenía un celular, una caja de hilos que me regaló mi tía y muchas ganas de ganar mi propia plata. Las primeras semanas me equivoqué en casi todo: cobré muy barato, compré materiales que nunca usé y le vendí fiado a gente que jamás me pagó. Pero cada error me enseñó algo, y al final de ese año ya tenía clientes fijos en tres colegios.\n\nEste ebook es lo que me hubiera gustado leer ese primer día. No vas a encontrar teoría complicada ni palabras raras de negocios. Vas a encontrar pasos simples para arrancar con lo que ya tienes, ejemplos de chicos y chicas como tú que lo lograron, y tareas cortas para hacer hoy mismo. Léelo con un cuaderno al lado, porque la idea no es solo leer: es empezar.",
    capitulos: [
      {
        titulo: "Encuentra tu idea",
        texto:
          "Una buena idea de negocio no tiene que ser algo que nadie ha inventado. Casi siempre es algo sencillo que resuelve un problema pequeño y concreto de personas que tienes cerca. Para encontrarla, mira dos cosas: lo que la gente te pide seguido y lo que tú haces bien sin esfuerzo. Si tus amigos siempre te piden que les arregles el cabello, que les expliques matemáticas o que les edites las fotos, ahí hay una pista. La idea ganadora está donde se cruzan tu talento y una necesidad real que alguien está dispuesto a pagar.\n\nCamila, de Medellín, tenía quince años y le encantaba hacer galletas decoradas. Al principio pensó en vender ropa porque parecía más rentable, pero no sabía nada de moda. Entonces hizo una lista con tres opciones: galletas, clases de dibujo y cuidar mascotas. Les preguntó a cinco vecinas cuál pagarían y cuatro eligieron las galletas para cumpleaños. Esa misma semana recibió su primer pedido de veinte unidades para la fiesta de un niño del edificio, y con lo que ganó compró más moldes y colorantes.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe en tu cuaderno cinco cosas que haces bien y cinco favores que la gente te pide seguido.\n2. Une las dos listas y elige las tres ideas que más se repiten o que más te emocionan.\n3. Pregúntale a cinco personas cuál de esas tres comprarían y cuánto pagarían por ella.\n4. Quédate con la idea que más votos tenga y dale un nombre provisional.",
      },
      {
        titulo: "Lo que necesitas para empezar",
        texto:
          "Uno de los mitos más grandes es que para emprender necesitas mucha plata, una oficina bonita y una página web profesional. La verdad es que para arrancar te basta con un celular, una forma sencilla de recibir pagos y los materiales para tus primeras ventas. Todo lo demás puede esperar. El secreto está en comprar poco, probar si se vende y volver a comprar solo cuando ya tengas pedidos. Así nunca te quedas con productos guardados ni con deudas que te quiten el sueño.\n\nMateo, de Quito, quería vender camisetas pintadas a mano. Su primera idea fue comprar cincuenta camisetas al por mayor para que le salieran más baratas, pero eso se comía todos sus ahorros. Un amigo le aconsejó empezar con cinco. Mateo pintó cinco diseños distintos, les tomó fotos con buena luz junto a la ventana y las publicó en su estado de WhatsApp. Vendió cuatro en dos días y ya sabía cuáles diseños gustaban más. Con esas ganancias compró diez camisetas más, ahora sin miedo a perder dinero.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Haz una lista de lo mínimo que necesitas para producir tus primeras cinco unidades.\n2. Revisa qué tienes ya en casa y tacha todo lo que no tengas que comprar.\n3. Pídele a un adulto de confianza que te ayude a abrir una forma segura de recibir pagos.\n4. Compra solo los materiales para esas cinco unidades y anota cuánto gastaste en total.",
      },
      {
        titulo: "Tus primeros clientes",
        texto:
          "Tus primeros clientes casi nunca son desconocidos de internet. Están mucho más cerca de lo que crees: tu familia, tus amigos, tus vecinos, tus compañeros del colegio y los papás de tus amigos. Ellos ya confían en ti y quieren verte ganar. No te dé pena ofrecerles; no les estás pidiendo un favor, les estás ofreciendo algo útil a cambio de dinero. Y lo más valioso que te pueden dar no es solo la compra, sino una recomendación. Un cliente feliz que habla bien de ti vale más que cualquier anuncio pagado.\n\nSofía, de Lima, empezó a vender arreglos de flores secas. Le dio vergüenza publicar en redes, así que primero le ofreció a su abuela, a dos tías y a la mamá de su mejor amiga. Las cuatro compraron, y Sofía les pidió algo sencillo: una foto con el arreglo en su casa y permiso para compartirla. Esas fotos reales en su estado generaron seis pedidos nuevos de personas que ella ni conocía, porque las amigas de sus tías vieron el producto en un hogar de verdad.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe una lista de veinte personas cercanas que podrían comprarte o recomendarte.\n2. Envíale un mensaje personal a cinco de ellas contándoles qué vendes y cuánto cuesta.\n3. A cada persona que te compre, pídele una foto con el producto y permiso para publicarla.\n4. Agradece cada compra con un mensaje y pregunta si conocen a alguien más a quien le pueda servir.",
      },
      {
        titulo: "Crece sin endeudarte",
        texto:
          "Cuando empiezas a vender, es tentador gastarte todo lo que ganas o pedir prestado para crecer rápido. Pero la forma más segura de construir un negocio es crecer con tu propia plata. La regla es simple: de cada venta, separa una parte para reponer materiales, otra para volver a invertir y otra para ti. Sube de nivel de a poco y en orden: primero más producto, luego mejor empaque y, al final, publicidad. Crecer despacio también es crecer, y sin deudas duermes tranquilo.\n\nAndrés, de Cali, vendía salsas picantes caseras en frascos. Al tercer mes un conocido le ofreció prestarle dinero para comprar una máquina selladora y producir el triple. Andrés lo pensó y decidió no hacerlo. En cambio, durante dos meses guardó el treinta por ciento de cada venta en un sobre aparte. Con ese ahorro compró la selladora sin deberle nada a nadie. Cuando hubo una semana floja de ventas, no tuvo que preocuparse por pagar ninguna cuota, y siguió produciendo tranquilo.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Decide qué porcentaje de cada venta vas a separar para reponer, para invertir y para ti.\n2. Consigue tres sobres, frascos o cuentas distintas y ponle un nombre a cada uno.\n3. Escribe en orden las tres mejoras que quieres hacer en tu negocio y cuánto cuesta cada una.\n4. No compres la siguiente mejora hasta que el sobre de inversión tenga el dinero completo.",
      },
      {
        titulo: "Lleva tus cuentas en un cuaderno",
        texto:
          "Muchos negocios pequeños fracasan no porque vendan poco, sino porque nadie sabe cuánto entra y cuánto sale. Si no anotas tus números, puedes sentir que te va muy bien cuando en realidad estás perdiendo plata. No necesitas programas complicados: un cuaderno o una hoja de cálculo en el celular es suficiente. Anota cada venta y cada gasto el mismo día, aunque sea pequeño. Al final de cada semana suma todo y mira la diferencia. Esa diferencia es tu ganancia real, y es la única cifra que de verdad importa.\n\nValeria, de Guadalajara, vendía aretes de arcilla y estaba feliz porque cada semana recibía bastante dinero. Un día decidió anotarlo todo y descubrió una sorpresa: entre la arcilla, la pintura, los ganchos y los pasajes de bus para entregar, gastaba casi lo mismo que vendía. Gracias a sus apuntes subió un poco el precio, empezó a comprar ganchos por paquete grande y agrupó las entregas en un solo día. Al mes siguiente su ganancia real se duplicó sin vender más.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Abre un cuaderno o una hoja nueva y haz dos columnas: lo que entra y lo que sale.\n2. Anota todas las ventas y los gastos que recuerdes de esta semana, con su fecha.\n3. Calcula cuánto te cuesta producir una sola unidad, contando materiales y transporte.\n4. Pon una alarma cada domingo para sumar tus números y ver tu ganancia de la semana.",
      },
      {
        titulo: "Organiza tu tiempo entre el colegio y el negocio",
        texto:
          "Emprender siendo joven tiene una ventaja enorme, pero también un reto: tu tiempo es limitado. Tienes clases, tareas, familia, amigos y también necesitas descansar. El negocio no debe comerse todo lo demás. La clave es tratarlo como una actividad con horario fijo, igual que un entrenamiento. Decide qué días y a qué horas vas a producir, a qué horas respondes mensajes y cuándo haces entregas. Cuando todo tiene su espacio, rindes más en menos tiempo y no descuidas el colegio.\n\nTomás, de Montevideo, reparaba y personalizaba patinetas. Al principio respondía mensajes a cualquier hora, incluso en clase, y sus notas empezaron a bajar. Sus papás le pusieron una condición: o se organizaba o tendría que parar. Tomás armó un horario simple: martes y jueves de cuatro a seis para reparar, sábado en la mañana para entregas y mensajes solo después de hacer la tarea. Además, puso en su perfil un mensaje con sus horarios de atención. Sus clientes lo respetaron, sus notas subieron y hasta le alcanzó el tiempo para más pedidos.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Dibuja tu semana en una hoja y marca primero el colegio, las tareas y el descanso.\n2. Elige dos o tres bloques fijos de máximo dos horas para trabajar en tu negocio.\n3. Escribe un mensaje de bienvenida en tu perfil que diga en qué horarios respondes.\n4. Comparte tu horario con tu familia para que te ayuden a cumplirlo.",
      },
      {
        titulo: "Muestra tu producto con fotos que vendan",
        texto:
          "En internet la gente compra primero con los ojos. Una foto oscura, borrosa o con un fondo desordenado hace que hasta el mejor producto parezca de mala calidad. La buena noticia es que no necesitas una cámara profesional. Con tu celular, luz natural cerca de una ventana y un fondo liso, como una cartulina blanca o una mesa de madera, puedes lograr fotos que den ganas de comprar. Muestra el producto completo, un detalle de cerca y, si puedes, a alguien usándolo para que el cliente se imagine con él.\n\nDaniela, de Bogotá, vendía velas aromáticas y publicaba fotos tomadas de noche en su escritorio lleno de cosas. Casi nadie le preguntaba precios. Un fin de semana decidió probar algo distinto: puso una cartulina blanca junto a la ventana a las diez de la mañana, colocó la vela con una ramita de lavanda al lado y tomó tres fotos desde ángulos diferentes. Publicó las nuevas fotos y en dos días recibió más preguntas que en todo el mes anterior, sin cambiar nada del producto.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Busca el lugar de tu casa con mejor luz natural en la mañana o en la tarde.\n2. Consigue un fondo liso, como una cartulina, una sábana clara o una mesa ordenada.\n3. Toma tres fotos de tu producto: completo, un detalle de cerca y en uso.\n4. Elige la mejor, publícala hoy y compara cuántas preguntas recibes frente a antes.",
      },
      {
        titulo: "Atiende tan bien que te vuelvan a comprar",
        texto:
          "Conseguir un cliente nuevo cuesta mucho esfuerzo, pero que un cliente vuelva a comprarte es casi gratis. Por eso, la atención es tu mejor herramienta de ventas. Responde con amabilidad, cumple lo que prometes, entrega a tiempo y, si algo sale mal, reconócelo y arréglalo sin poner excusas. Los pequeños detalles hacen la diferencia: una nota escrita a mano, un empaque cuidado o un mensaje unos días después preguntando cómo le fue. La gente no olvida cómo la hiciste sentir.\n\nLucas, de Santiago, vendía brownies caseros a sus vecinos. Un día se le quemó una tanda y entregó un pedido con dos brownies duros. En vez de quedarse callado, al día siguiente le escribió a la clienta, le pidió disculpas y le llevó una caja nueva sin costo. La señora quedó tan impresionada que lo recomendó en el grupo de WhatsApp del edificio. Desde ese día, Lucas tiene pedidos fijos todos los viernes. Además, incluye en cada caja una tarjetita escrita a mano con el nombre del cliente.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe tres promesas de servicio que siempre vas a cumplir, como responder el mismo día.\n2. Diseña un detalle sencillo y barato para incluir en cada entrega, como una nota personal.\n3. Escríbeles a tus últimos tres clientes para preguntarles cómo les fue con tu producto.\n4. Si alguno tuvo un problema, ofrécele una solución concreta antes de que termine el día.",
      },
    ],
    cierre:
      "Ya tienes todo lo necesario para arrancar: una forma de encontrar tu idea, la lista mínima para empezar, tus primeros clientes cerca, una regla para crecer sin deudas, un cuaderno para tus cuentas, un horario que respeta tu vida, fotos que venden y una atención que hace volver a la gente. Nada de esto requiere mucho dinero, solo constancia y ganas de aprender de cada error. No esperes a tenerlo todo perfecto, porque ese día nunca llega.\n\nTu reto: elige tu idea hoy, prepara tus primeras cinco unidades y consigue tu primera venta antes de que termine esta semana. Cuando la logres, anótala en la primera página de tu cuaderno.",
  },
  {
    clave: "negocios-whatsapp",
    temaId: "negocios",
    titulo: "Vende por WhatsApp como un profesional",
    subtitulo: "Catálogo, mensajes y cierre de ventas",
    autor: "Juanjo Mercado",
    introduccion:
      "WhatsApp es la tienda que ya tienes en el bolsillo. Cuando empecé a vender gorras personalizadas, todo pasaba por ahí: preguntas, fotos, pedidos y pagos. Al principio era un desorden total. Contestaba tarde, se me olvidaban pedidos y repetía el mismo precio veinte veces al día. Un día perdí una venta grande porque tardé tres horas en responder, y ahí entendí que no era falta de clientes, sino falta de orden.\n\nEn este ebook te comparto todo lo que aprendí para convertir un chat cualquiera en una tienda que funciona. Vas a aprender a armar tu catálogo, escribir mensajes que venden, usar los estados para atraer clientes, cerrar ventas sin presionar y lograr que la gente vuelva. Cada capítulo trae un ejemplo real de jóvenes emprendedores y pasos concretos para aplicar hoy. Ten tu celular a la mano, porque vas a ir haciendo cambios mientras lees.",
    capitulos: [
      {
        titulo: "Arma tu catálogo",
        texto:
          "Si cada vez que alguien te pregunta qué vendes tienes que buscar fotos en tu galería, estás perdiendo tiempo y ventas. La solución es usar WhatsApp Business, que es gratis, y armar un catálogo ordenado. Sube cada producto con una foto clara, el precio y una frase corta que diga para qué sirve o qué lo hace especial. Agrupa los productos por colecciones, por ejemplo por tipo, color o precio, para que tu cliente encuentre rápido lo que busca. Un catálogo bien hecho trabaja por ti incluso mientras duermes.\n\nIsabella, de Barranquilla, vendía accesorios para el cabello. Antes mandaba quince fotos sueltas a cada persona que preguntaba y muchos se cansaban antes de elegir. Un domingo dedicó dos horas a armar su catálogo: creó tres colecciones, moñas, pinzas y diademas, y escribió una frase para cada producto, como pinza grande que sostiene todo el cabello sin dolor. Desde entonces solo envía el enlace del catálogo, sus clientes eligen solos y le llegan pedidos más claros y completos.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Descarga WhatsApp Business o activa el perfil de empresa si ya lo tienes.\n2. Elige tus cinco productos más vendidos y tómales una foto clara con buena luz.\n3. Súbelos al catálogo con precio y una frase corta que explique su beneficio.\n4. Organízalos en al menos dos colecciones y comparte el enlace en tu estado.",
      },
      {
        titulo: "Mensajes que venden",
        texto:
          "La forma en que respondes puede hacer que una persona compre o se vaya. Responde rápido, porque quien pregunta quiere una respuesta ahora y, si tardas, le escribe a otro. Sé amable, usa el nombre de la persona y ve al grano. Para no escribir lo mismo cada vez, prepara mensajes guardados con las respuestas rápidas de WhatsApp Business: uno para saludar, otro para enviar precios y otro para confirmar pedidos. Y el truco más importante: termina siempre con una pregunta que invite a avanzar, como ¿te lo aparto?\n\nSebastián, de Asunción, vendía audífonos y fundas para celular. Notaba que mucha gente preguntaba el precio y después desaparecía. Revisando sus chats se dio cuenta de que siempre respondía solo con el número, por ejemplo veinte mil, y ahí se acababa la conversación. Cambió su mensaje por uno que decía el precio, un beneficio y una pregunta: cuestan veinte mil, tienen garantía de un mes, ¿de qué color los quieres? Con ese pequeño cambio, más de la mitad de las personas que preguntaban terminaban comprando.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe tu mensaje de bienvenida y guárdalo como respuesta automática.\n2. Crea tres respuestas rápidas: saludo, precios y confirmación de pedido.\n3. Revisa que cada respuesta termine con una pregunta que invite a comprar.\n4. Ponte la meta de responder cada mensaje nuevo en menos de quince minutos durante tu horario.",
      },
      {
        titulo: "Estados que atraen",
        texto:
          "Los estados de WhatsApp son como una vitrina que ven todas las personas que tienen tu número guardado. Lo mejor es que son gratis y la gente los mira todos los días. Pero no se trata de llenar tu estado de fotos de productos con precio, porque eso cansa. La fórmula que funciona es variar: un día muestras un producto, otro día un cliente feliz y otro algo detrás de cámaras, como tu espacio de trabajo o cómo empacas un pedido. La gente le compra a quien ve seguido y a quien siente cercano.\n\nGabriela, de San José, vendía pulseras tejidas. Publicaba estados una vez por semana con cinco fotos seguidas de pulseras y casi nadie respondía. Decidió probar la fórmula de tres: cada mañana subía un estado con una pulsera nueva, al mediodía la foto de una clienta usándola y en la noche un video corto tejiendo. A las dos semanas, sus contactos empezaron a escribirle para preguntar por la pulsera del video. Las ventas de ese mes fueron las mejores desde que empezó.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Haz una lista de tres tipos de estados: producto, cliente feliz y detrás de cámaras.\n2. Toma hoy una foto o video corto para cada uno de los tres tipos.\n3. Publícalos en diferentes momentos del día: mañana, mediodía y noche.\n4. Al final del día, revisa quién los vio y escríbeles a quienes reaccionaron.",
      },
      {
        titulo: "Cierra la venta",
        texto:
          "Muchas conversaciones llegan hasta el final y aun así no se convierten en venta, porque el cliente se enreda al momento de pagar o no le queda claro cuándo recibe su pedido. Para cerrar bien, ofrece varias formas de pago sencillas y seguras, y explícalas en un solo mensaje. Luego confirma por escrito qué compró, cuánto pagó y cuándo y dónde lo recibe. Eso evita malentendidos. Y después de entregar, no desaparezcas: pide una opinión y una foto para tus estados, porque esa prueba real atrae a los siguientes clientes.\n\nJulián, de Rosario, vendía cuadernos personalizados y solo aceptaba un tipo de pago. Varias personas le decían que luego le pagaban y nunca volvían. Así que pidió ayuda a su mamá para habilitar otras dos opciones de pago y creó un mensaje de cierre: resumen del pedido, formas de pago y fecha de entrega. Desde entonces casi todos pagan en el mismo chat. Además, cuando entrega, pide una foto del cuaderno en el escritorio del cliente, y sus estados ahora están llenos de recomendaciones reales.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Con ayuda de un adulto, define dos o tres formas de pago seguras para tus clientes.\n2. Escribe un mensaje de cierre con resumen del pedido, formas de pago y fecha de entrega.\n3. Guárdalo como respuesta rápida para usarlo en cada venta.\n4. Escríbele a tu último cliente para pedirle una opinión y una foto con el producto.",
      },
      {
        titulo: "Organiza tus chats con etiquetas",
        texto:
          "Cuando empiezas a vender más, tu WhatsApp se llena de conversaciones y es fácil que se te olvide quién pagó, quién está esperando su pedido o a quién le prometiste responder mañana. WhatsApp Business tiene una herramienta muy útil para esto: las etiquetas. Son como carpetas de colores que le pones a cada chat. Puedes crear etiquetas como cliente nuevo, pendiente de pago, pedido listo y entregado. Así, en un vistazo sabes en qué paso está cada venta y nadie se queda olvidado.\n\nManuela, de Pereira, vendía postres en vaso para cumpleaños y en temporada de fiestas recibía más de cuarenta mensajes al día. Una vez entregó un pedido equivocado porque confundió dos chats. Esa noche creó cinco etiquetas de colores y las aplicó a todas sus conversaciones. Ahora, cada mañana revisa la etiqueta pendiente de pago para recordarles amablemente a esos clientes, y la etiqueta pedido listo para organizar sus entregas. No ha vuelto a confundir un solo pedido y sus clientes notan el orden.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Abre WhatsApp Business y entra a la sección de etiquetas.\n2. Crea cuatro etiquetas: cliente nuevo, pendiente de pago, pedido listo y entregado.\n3. Revisa tus últimos veinte chats y ponle a cada uno la etiqueta que le corresponde.\n4. Decide un momento fijo del día para revisar cada etiqueta y avanzar las ventas.",
      },
      {
        titulo: "Responde preguntas difíciles y objeciones",
        texto:
          "Tarde o temprano un cliente te va a decir está muy caro, lo voy a pensar o ¿y si no me sirve? Esas frases se llaman objeciones y no significan que no quiera comprar. Casi siempre significan que tiene una duda que no le has resuelto. En vez de bajar el precio de inmediato o molestarte, escucha, agradece la pregunta y responde con información: qué incluye tu producto, por qué vale lo que cuesta o qué pasa si no queda contento. Tener estas respuestas preparadas te da seguridad y mucha calma.\n\nNicolás, de Arequipa, vendía clases de guitarra por videollamada. Muchos padres le decían que era más caro que otras opciones. Al principio bajaba el precio y terminaba trabajando casi gratis. Luego decidió explicar mejor su valor: cada clase incluía una canción completa, material en PDF y un audio de práctica. También ofreció una primera clase de prueba a mitad de precio. Con esa respuesta preparada dejó de bajar precios y la mayoría de las familias que probaban la primera clase se quedaban todo el mes.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe las tres objeciones que más te dicen tus clientes o que crees que te dirán.\n2. Para cada una, escribe una respuesta amable que explique el valor de tu producto.\n3. Piensa en una garantía o prueba sencilla que puedas ofrecer sin perder dinero.\n4. Guarda esas respuestas como respuestas rápidas para usarlas cuando aparezcan.",
      },
      {
        titulo: "Usa listas de difusión sin ser molesto",
        texto:
          "Las listas de difusión te permiten enviar un mismo mensaje a muchos contactos a la vez, pero cada persona lo recibe como un chat privado contigo. Son perfectas para avisar de productos nuevos, promociones o fechas especiales. Eso sí, solo llegan a quienes tienen tu número guardado, y si envías demasiado, la gente te silencia o te bloquea. La regla de oro es enviar poco y valioso: máximo una o dos veces por semana, con algo que de verdad le interese a quien lo recibe, y siempre con respeto.\n\nRenata, de Córdoba, vendía stickers para cuadernos y celulares. Al principio mandaba mensajes a todos sus contactos casi a diario y varias personas le pidieron que dejara de escribirles. Entonces cambió de estrategia: les preguntó a sus clientes si querían recibir novedades y armó una lista solo con quienes dijeron que sí. Ahora envía un mensaje cada viernes con los diseños nuevos de la semana. Como la gente lo espera, más de la mitad responde y casi siempre vende un paquete completo ese mismo día.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Pregúntales a tus clientes si quieren recibir tus novedades por WhatsApp.\n2. Crea una lista de difusión solo con quienes respondieron que sí.\n3. Elige un día fijo de la semana para enviar tu mensaje de novedades.\n4. Escribe tu primer mensaje con una foto, un beneficio claro y una pregunta al final.",
      },
      {
        titulo: "Convierte clientes en clientes fieles",
        texto:
          "Vender una vez está bien, pero el verdadero crecimiento llega cuando la misma persona te compra una y otra vez y además te recomienda. Para lograrlo, tienes que seguir en contacto después de la venta sin ser invasivo. Escríbele unos días después para saber cómo le fue, recuerda sus gustos y avísale primero cuando llegue algo que le puede encantar. También puedes premiar a quienes vuelven con un pequeño beneficio, como un regalo sencillo en la quinta compra. Un cliente fiel vale más que diez clientes de una sola vez.\n\nSantiago, de Bucaramanga, vendía cafés fríos a domicilio para sus vecinos. Se dio cuenta de que algunos le compraban cada semana y otros desaparecían después del primer pedido. Creó una tarjeta digital: por cada compra enviaba una estrellita por WhatsApp y a la quinta regalaba un café. También anotaba el sabor favorito de cada cliente y, cuando sacaba algo nuevo parecido, les escribía primero a ellos. En dos meses, la mayoría de sus ventas venían de clientes que repetían.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Haz una lista de tus clientes que ya te han comprado más de una vez.\n2. Anota junto a cada nombre lo que compró y lo que más le gusta.\n3. Diseña un premio sencillo para quienes vuelven, como un regalo en la quinta compra.\n4. Envíales hoy un mensaje personal agradeciendo su confianza y contándoles el premio.",
      },
    ],
    cierre:
      "Ahora tu WhatsApp puede ser mucho más que un chat: es una tienda ordenada con catálogo, mensajes que venden, estados que atraen, un cierre claro, etiquetas para no perder pedidos, respuestas listas para las dudas, listas de difusión respetuosas y clientes que vuelven. No tienes que aplicar todo el mismo día. Lo importante es empezar y mejorar un poco cada semana, porque cada conversación ordenada es una venta más cerca.\n\nTu reto: en los próximos siete días arma tu catálogo con cinco productos, crea tus tres respuestas rápidas y publica estados todos los días. Al final de la semana, cuenta cuántas ventas cerraste y compáralo con la semana anterior.",
  },
  {
    clave: "negocios-precio",
    temaId: "negocios",
    titulo: "Ponle precio a lo que haces",
    subtitulo: "Deja de cobrar de menos",
    autor: "Sofi Cardona",
    introduccion:
      'Hola, soy Sofi. Durante mi primer año vendiendo manillas tejidas cobraba lo que me parecía "razonable", que en realidad era lo que me daba menos pena decir en voz alta. Vendía bastante, trabajaba todos los fines de semana y, cuando hice cuentas, descubrí que casi no me quedaba nada. No era falta de clientes: era que le estaba poniendo un precio de miedo a algo que tenía valor. Si alguna vez has bajado tu precio antes de que el cliente diga una palabra, este ebook es para ti.\n\nAquí vamos a hacerlo paso a paso: sumar lo que te cuesta producir, darle valor a tu tiempo, mirar el mercado sin copiarlo, decir tu precio con seguridad y aprender a subirlo cuando toque. No necesitas ser experto en números, solo una libreta, una calculadora y ganas de tomarte en serio tu negocio. Al final vas a tener un precio justo para ti y para tu cliente, y la tranquilidad de saber de dónde sale cada peso que cobras.',
    capitulos: [
      {
        titulo: "Suma tus costos",
        texto:
          "Antes de pensar en cuánto quieres ganar, necesitas saber cuánto te cuesta hacer lo que vendes. Anota todo lo que gastas en un producto: materiales, empaque, etiquetas, transporte, la recarga de datos para atender pedidos y hasta una parte de la luz o el gas si cocinas. Muchos emprendedores solo cuentan los materiales principales y se olvidan de los pequeños gastos que, sumados, se comen la ganancia. Ese total es tu piso: nunca deberías vender por debajo de esa cifra, porque estarías pagando para trabajar.\n\nCamila, de Medellín, vendía galletas decoradas a 2.500 pesos cada una. Creía que le iba bien hasta que hizo una lista completa: harina, mantequilla, azúcar, colorantes, bolsitas, cintas, stickers y los pasajes de bus para entregar. Descubrió que cada galleta le costaba 2.100 pesos y que, por cada una, solo ganaba 400. Con ese número en la mano entendió por qué nunca le alcanzaba para comprar un molde nuevo. Ajustó su precio a 3.500 pesos, mejoró la presentación y sus clientas siguieron comprando, porque el producto lo valía.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escoge tu producto más vendido y escribe cada cosa que usas para hacerlo, por pequeña que sea.\n2. Divide el precio de cada material entre las unidades que te rinde (por ejemplo, un paquete de 100 bolsitas entre 100).\n3. Suma todo y anota ese número grande en la primera página de tu libreta: es tu costo por unidad.\n4. Compara ese costo con tu precio actual y calcula cuánto ganas de verdad por cada venta.",
      },
      {
        titulo: "Tu tiempo también cuesta",
        texto:
          "El error más común de quien empieza es cobrar solo los materiales y regalar el tiempo. Pero cada hora que pasas tejiendo, cocinando, diseñando o respondiendo mensajes es una hora que podrías usar en otra cosa. Decide cuánto vale una hora de tu trabajo y súmala al costo de cada producto. Una buena forma de empezar es pensar cuánto te pagarían por una hora en un trabajo de medio tiempo en tu ciudad y usar eso como base. Si no cobras tu tiempo, estás regalando tu esfuerzo, y tarde o temprano te vas a cansar.\n\nMateo, de Guadalajara, hacía stickers personalizados para portátiles. Cobraba el vinilo y la tinta, pero cada diseño le tomaba casi una hora entre hablar con el cliente, dibujar y hacer cambios. Cuando decidió que su hora valía 60 pesos mexicanos y la sumó al precio, pasó de cobrar 25 a cobrar 80 por diseño personalizado. Al principio tuvo miedo, pero creó una línea de stickers ya diseñados más baratos y dejó los personalizados como servicio especial. Ganó más y trabajó menos horas.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Cronometra cuánto tiempo te toma hacer una unidad completa, incluyendo empacar y entregar.\n2. Define el valor de tu hora con un número concreto, aunque al principio sea modesto.\n3. Multiplica ese valor por el tiempo que te toma cada unidad y súmalo a tus costos.\n4. Si el resultado te parece muy alto, busca qué pasos puedes hacer más rápido o en tandas.",
      },
      {
        titulo: "Mira el mercado",
        texto:
          "Ya sabes cuánto te cuesta producir; ahora toca ver cuánto está dispuesta a pagar la gente. Revisa cuánto cobran otros por algo parecido en Instagram, en ferias del barrio o en tiendas cercanas. No se trata de copiar el precio del vecino, sino de entender el rango en el que te mueves. Y recuerda: no tienes que ser el más barato. Puedes ser el más bonito, el más rápido, el que entrega a domicilio o el que tiene la atención más cercana. Esa diferencia es lo que justifica tu precio.\n\nValentina, de Quito, vendía aretes de arcilla polimérica. Hizo una lista de diez cuentas que vendían algo parecido y anotó sus precios: iban desde 3 hasta 12 dólares. Se dio cuenta de que las más caras tenían fotos cuidadas, empaques con tarjeta y modelos únicos. Las más baratas vendían piezas sencillas en bolsas plásticas. Valentina decidió ubicarse en el medio, a 7 dólares, con una tarjetita escrita a mano y fotos con luz natural. En dos meses ya tenía clientas que repetían cada vez que sacaba colección.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Busca al menos cinco negocios que vendan algo parecido a lo tuyo y anota sus precios.\n2. Escribe al lado qué ofrece cada uno: calidad, empaque, rapidez, domicilio o personalización.\n3. Decide en qué parte del rango quieres estar y qué te hace diferente.\n4. Escribe en una frase por qué alguien debería pagarte a ti y no al más barato.",
      },
      {
        titulo: "Comunica tu precio con seguridad",
        texto:
          'Puedes tener el precio perfecto en tu libreta, pero si lo dices con duda, el cliente lo va a notar. Di tu precio sin pedir perdón, sin frases como "si te parece mucho, te lo dejo en menos". Después del número, explica lo que incluye: materiales de calidad, empaque, entrega o garantía. Si alguien regatea, en vez de bajar el precio, ofrece algo extra pequeño que a ti te cueste poco, como un sticker, una tarjeta o el envío gratis en compras grandes. Así cuidas tu ganancia y el cliente siente que gana algo.\n\nSantiago, de Lima, ofrecía clases de guitarra a chicos de su colegio. Cuando le preguntaban el precio, respondía bajito y casi siempre terminaba haciendo descuento. Practicó con su hermana una respuesta clara: "Son 40 soles la clase de una hora, incluye las partituras y un audio para practicar en casa". Cuando alguien le pedía rebaja, ofrecía un paquete de cuatro clases con la quinta gratis. Sus alumnos aumentaron y ya nadie le pedía descuentos sueltos.',
      },
      {
        titulo: "",
        extra: true,
        texto:
          'Pasos para hoy:\n1. Escribe tu respuesta ideal cuando te preguntan el precio: número primero, beneficios después.\n2. Practícala en voz alta frente al espejo o con alguien de confianza hasta que salga natural.\n3. Prepara un "extra" pequeño para ofrecer cuando te regateen, en lugar de rebajar.\n4. Crea un mensaje guardado en WhatsApp con tu lista de precios para responder siempre igual.',
      },
      {
        titulo: "Calcula tu ganancia y tu precio final",
        texto:
          "Ya tienes tus costos y el valor de tu tiempo; ahora falta la ganancia del negocio. La ganancia no es tu sueldo: es el dinero que le queda a tu emprendimiento para crecer, comprar mejores herramientas o tener un ahorro por si algo sale mal. Una fórmula sencilla es: costos más tiempo, y a ese total le sumas un porcentaje de ganancia, por ejemplo entre el 30 y el 50 por ciento. El número que sale es tu precio final. Si queda muy por encima del mercado, revisa tus costos; si queda muy por debajo, tienes espacio para subir.\n\nDaniela, de Barranquilla, vendía jugos naturales en el descanso del colegio. Sus costos por vaso eran 1.200 pesos y su tiempo sumaba 500 más. Con un 40 por ciento de ganancia, su precio quedó en unos 2.400 pesos, y lo redondeó a 2.500 para facilitar el cambio. Con esa ganancia separada, en tres meses compró una licuadora más potente y un termo grande, lo que le permitió vender el doble cada día sin trabajar más horas.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Suma tu costo por unidad y el valor de tu tiempo por unidad.\n2. Multiplica ese total por 1,3 o por 1,5 para incluir tu ganancia.\n3. Redondea el resultado a un número fácil de pagar y de recordar.\n4. Abre una cajita o una cuenta aparte y guarda ahí la ganancia de cada venta.",
      },
      {
        titulo: "Combos, paquetes y precios por cantidad",
        texto:
          "Una forma inteligente de vender más sin regalar tu trabajo es armar combos y paquetes. En vez de bajar el precio de un producto suelto, ofreces un mejor precio cuando el cliente lleva varios. Así aumentas el valor de cada venta, ahorras tiempo en entregas y el cliente siente que hizo una buena compra. La clave está en que el descuento del combo salga de lo que ahorras, como un solo envío o un solo empaque, y no de tu ganancia completa.\n\nAndrés, de Cali, vendía empanadas congeladas para que las familias las frieran en casa. Las vendía sueltas a 1.500 pesos, pero cada pedido pequeño le exigía un viaje en bicicleta. Creó un paquete de 12 empanadas a 16.000 pesos y uno de 24 a 30.000, con salsa incluida. Los pedidos grandes subieron, hizo menos viajes y empezó a recibir encargos para cumpleaños y reuniones familiares, algo que antes ni se imaginaba.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Piensa qué productos tuyos se compran juntos o en cantidad.\n2. Calcula cuánto ahorras tú en empaque, tiempo o envío cuando vendes varias unidades a la vez.\n3. Crea dos o tres combos con nombres llamativos y un precio claro.\n4. Publícalos en tus estados de WhatsApp o en Instagram y mide cuál se vende más en una semana.",
      },
      {
        titulo: "Cuándo y cómo subir tus precios",
        texto:
          "Los precios no son para siempre. Los materiales suben, tu producto mejora y tu tiempo vale más a medida que ganas experiencia. Subir el precio no es traicionar a tus clientes; es mantener vivo el negocio que ellos disfrutan. Lo importante es hacerlo con aviso, con una razón clara y sin sorpresas. Revisa tus precios cada tres o seis meses y súbelos cuando tus costos aumenten o cuando tengas más pedidos de los que puedes atender.\n\nIsabella, de Montevideo, vendía velas aromáticas. En un año el precio de la cera subió casi un 25 por ciento y ella seguía cobrando lo mismo. Decidió avisar con dos semanas de anticipación por Instagram: explicó que los materiales habían subido, que había mejorado las fragancias y que quien comprara antes de la fecha mantenía el precio anterior. Ese aviso generó una ola de pedidos y, después del cambio, casi todas sus clientas siguieron con ella. Las pocas que se fueron eran las que solo buscaban lo más barato.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Pon una alarma en tu calendario para revisar tus precios cada tres meses.\n2. Compara tus costos actuales con los de la última vez que fijaste precios.\n3. Si debes subir, prepara un mensaje corto y honesto con la fecha del cambio.\n4. Ofrece a tus clientes fieles la oportunidad de comprar antes al precio anterior.",
      },
      {
        titulo: "Lleva tus cuentas sin enredarte",
        texto:
          "Un precio bien calculado no sirve de mucho si no sabes cuánto entra y cuánto sale de tu negocio. Llevar cuentas no tiene que ser aburrido ni complicado: basta con anotar cada venta y cada gasto en una libreta o en una hoja de cálculo del celular. Lo más importante es separar el dinero del negocio de tu dinero personal. Si mezclas todo, nunca vas a saber si de verdad estás ganando o si solo estás moviendo plata de un lado a otro.\n\nTomás, de Asunción, vendía pulseras de hilo encerado en ferias escolares. Guardaba todo el dinero en la misma billetera y, al final del mes, no tenía idea de cuánto había ganado. Empezó a usar una hoja sencilla con cuatro columnas: fecha, concepto, entrada y salida. Al cierre de cada semana sumaba todo. En el primer mes descubrió que gastaba demasiado en hilos de colores que casi no se vendían. Dejó de comprarlos, enfocó su producción en los colores favoritos y su ganancia mensual subió notablemente.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Crea una tabla con las columnas fecha, concepto, entrada y salida.\n2. Anota todas las ventas y gastos de esta semana, incluso los más pequeños.\n3. Usa un sobre, una alcancía o una cuenta digital solo para el dinero del negocio.\n4. Cada domingo suma tus entradas, resta tus salidas y escribe cuánto ganaste.",
      },
    ],
    cierre:
      "Llegaste al final y ahora tienes algo que muchos emprendedores tardan años en entender: un precio no se adivina, se construye. Sumaste tus costos, le diste valor a tu tiempo, miraste el mercado, calculaste tu ganancia, aprendiste a decir tu precio con seguridad, a armar combos, a subir precios con respeto y a llevar tus cuentas en orden. Cobrar bien no te hace ambicioso: es lo que permite que tu negocio siga vivo y que puedas seguir haciendo lo que te gusta.\n\nTu reto: esta semana recalcula el precio de tu producto estrella con la fórmula de este ebook, escribe tu respuesta de precio, practícala tres veces en voz alta y úsala con tus próximos cinco clientes sin pedir perdón.",
  },
  {
    clave: "cocina-postres",
    temaId: "cocina",
    titulo: "Postres sin horno para vender",
    subtitulo: "Recetas fáciles que la gente pide otra vez",
    autor: "Mafe Dulzura",
    introduccion:
      "Hola, soy Mafe. Empecé mi negocio de postres en la cocina de mi casa, sin horno, con una nevera vieja y unas ganas enormes de ganar mi propia plata. Mi primer pedido fueron doce vasitos de fresas con crema para el cumpleaños de una vecina, y todavía recuerdo los nervios al entregarlos. Esa misma noche me escribieron tres personas preguntando si hacía más. Ahí entendí que no necesitaba equipos caros para empezar: necesitaba recetas sencillas, bien presentadas y hechas con cariño.\n\nEn este ebook te comparto todo lo que aprendí: postres en vaso, cheesecake de nevera, gelatinas y mousses, cómo empacarlos para que antojen, cómo cuidar la higiene, cómo ponerles precio y cómo recibir pedidos sin enloquecer. Cada capítulo tiene pasos que puedes hacer hoy mismo. No importa si nunca has vendido nada: si sabes seguir una receta, puedes tener un negocio dulce que la gente pida una y otra vez.",
    capitulos: [
      {
        titulo: "Postres en vaso",
        texto:
          "Los postres en vaso son la mejor puerta de entrada a este negocio. Se arman por capas, no necesitan horno, son baratos de producir y se ven increíbles a través del plástico transparente. La fórmula básica es sencilla: una capa crujiente, como galleta triturada con un poco de mantequilla derretida; una capa cremosa, como crema de leche batida con leche condensada; y una capa de fruta o salsa. Repites las capas y terminas con una decoración bonita encima. Con esa misma base puedes crear decenas de sabores distintos.\n\nLuciana, de Bucaramanga, empezó vendiendo vasitos de maracuyá en su colegio. Compraba galletas de vainilla, crema de leche, leche condensada y pulpa de maracuyá. Cada viernes preparaba treinta vasos la noche anterior y los llevaba en una nevera de icopor. En la primera semana se le acabaron antes del segundo descanso. Al mes ya tenía tres sabores fijos: maracuyá, fresa y arequipe con galleta de chocolate, y sus compañeros le hacían encargos para llevar a casa.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige un sabor fácil para empezar, como fresa o maracuyá, y consigue los ingredientes.\n2. Arma tres vasos de prueba variando el grosor de las capas hasta que te guste cómo se ven.\n3. Refrigéralos al menos cuatro horas y pruébalos para revisar textura y dulzor.\n4. Toma una foto con luz natural de tu mejor vaso para empezar a mostrarlo.",
      },
      {
        titulo: "Cheesecake de nevera",
        texto:
          'El cheesecake de nevera es un postre que parece de pastelería, pero se prepara con pocos ingredientes y sin horno. La base se hace con galleta triturada y mantequilla, presionada en el fondo de un molde o de vasitos. El relleno lleva queso crema, leche condensada, un poco de crema de leche y gelatina sin sabor hidratada y disuelta, que es la que le da firmeza. Se deja en la nevera toda la noche y al día siguiente se cubre con mermelada o fruta. Lo mejor es que, cambiando la cobertura, tienes un menú nuevo cada semana.\n\nJuan Pablo, de Pereira, aprendió a hacer cheesecake viendo videos con su abuela. Empezó con uno de mora para un almuerzo familiar y sus tías le pidieron que les vendiera porciones. Decidió hacer minicheesecakes en vasitos de cuatro onzas para que fueran fáciles de vender. Cada semana estrenaba una cobertura distinta: mora, frutos rojos, maracuyá, arequipe. Publicaba el "sabor de la semana" en sus estados de WhatsApp y la gente le escribía para apartar antes de que se agotaran.',
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Hidrata la gelatina sin sabor en agua fría y luego disuélvela a fuego muy bajo, sin dejar que hierva.\n2. Mezcla el queso crema a temperatura ambiente con la leche condensada hasta que no tenga grumos.\n3. Incorpora la gelatina tibia, sirve sobre la base y refrigera toda la noche.\n4. Prueba dos coberturas diferentes y pide a tu familia que vote por su favorita.",
      },
      {
        titulo: "Empaque que antoja",
        texto:
          "En los postres, la gente compra primero con los ojos. Un postre delicioso en un vaso rayado o mal cerrado pierde valor, mientras que uno sencillo bien empacado puede cobrarse mejor. Usa vasitos transparentes con tapa para que se vean las capas, agrega una etiqueta con tu logo o tu nombre, y entrega siempre una cucharita. Una cinta, un sticker con el sabor o una tarjeta pequeña de agradecimiento hacen que tu postre se sienta como un regalo. Además, un buen empaque protege el producto durante el transporte.\n\nGabriela, de Arequipa, vendía mousses de chocolate en vasos plásticos comunes. Le iba bien, pero quería que sus postres se vieran más especiales. Invirtió en vasos transparentes con tapa domo, diseñó en el celular una etiqueta redonda con su marca y la imprimió en papel adhesivo. Además, escribió el sabor con marcador dorado en cada tapa. Con el nuevo empaque subió su precio un poco y, en lugar de quejarse, sus clientes empezaron a comprarlos para regalar en cumpleaños y fechas especiales.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Consigue vasitos transparentes con tapa del tamaño que más te sirva (cuatro o seis onzas).\n2. Diseña una etiqueta sencilla con tu nombre o logo usando una app gratuita del celular.\n3. Arma un postre con el empaque completo y tómale fotos desde varios ángulos.\n4. Pregunta a tres personas qué les transmite el empaque y ajusta lo que no les guste.",
      },
      {
        titulo: "Precio y pedidos",
        texto:
          "Para que tu negocio de postres funcione, tienes que saber cuánto te cuesta cada vaso y organizar bien los pedidos. Calcula el costo de todos los ingredientes de una tanda y divídelo entre los vasos que te rinde; luego suma el empaque, la etiqueta y la cucharita. Una regla práctica para empezar es multiplicar ese costo por tres: así cubres tu tiempo, los imprevistos y te queda ganancia. Para no desperdiciar ingredientes, recibe pedidos con al menos un día de anticipación y prepara solo lo que ya está vendido, más unos pocos extra.\n\nEmiliano, de Puebla, vendía gelatinas mosaico y al principio preparaba muchas sin saber cuántas iba a vender. Varias veces terminó regalando las que sobraban. Decidió abrir pedidos de lunes a miércoles por WhatsApp y entregar solo jueves y viernes. Hizo una tabla con el costo de cada sabor y descubrió que el de fresa le costaba 9 pesos y lo vendía a 15. Lo subió a 27, mejoró la presentación y dejó de perder producto.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe el costo de cada ingrediente de una tanda y divídelo entre los vasos que rinde.\n2. Suma el costo del empaque por unidad y multiplica el total por tres.\n3. Define días fijos para recibir pedidos y días fijos para entregar.\n4. Crea un mensaje guardado en WhatsApp con tus sabores, precios y horarios de entrega.",
      },
      {
        titulo: "Gelatinas y mousses que nunca fallan",
        texto:
          "Si quieres ampliar tu menú sin complicarte, las gelatinas y los mousses son tus aliados. Son económicos, se preparan en poco tiempo y se pueden hacer en muchos sabores. La gelatina mosaico, por ejemplo, se hace con cubitos de gelatinas de colores mezclados con una base de leche y gelatina sin sabor, y siempre llama la atención. El mousse se logra batiendo crema de leche hasta que esté espumosa y mezclándola con fruta, chocolate derretido o arequipe, más un poco de gelatina para que mantenga la forma.\n\nRenata, de Rosario, quería ofrecer algo más liviano para los días de calor. Probó un mousse de limón con crema, leche condensada y jugo de limón, que se espesa casi solo al mezclarlo. Lo sirvió en vasitos con ralladura encima y una hojita de menta. También creó una gelatina mosaico para los niños del barrio. En su primer fin de semana vendió todo y varias mamás le pidieron gelatinas para piñatas y celebraciones escolares, lo que le abrió un mercado completamente nuevo.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige un mousse sencillo, como limón o chocolate, y prepara una tanda pequeña de prueba.\n2. Bate la crema bien fría y mézclala con movimientos suaves para que no pierda aire.\n3. Prueba una gelatina mosaico con tres colores distintos y córtala en vasitos.\n4. Anota cuánto tiempo necesita cada postre en la nevera para planear tus entregas.",
      },
      {
        titulo: "Higiene y conservación",
        texto:
          'Vender comida es una responsabilidad. Tus clientes confían en que lo que les entregas está limpio y fresco, y una sola mala experiencia puede afectar tu reputación. Lávate las manos antes de cocinar, recógete el pelo, limpia la mesa y los utensilios, y usa ingredientes que no estén vencidos. Los postres con crema y queso deben mantenerse siempre refrigerados y consumirse en pocos días. Escribir en la etiqueta la fecha de preparación y la recomendación de mantener en nevera da confianza y muestra que eres un negocio serio.\n\nSamuel, de Cochabamba, vendía tres leches en vaso a la salida de su colegio. Un día de mucho calor dejó los postres al sol mientras atendía y algunos clientes notaron que la crema estaba derretida. Aprendió la lección: compró una nevera portátil con pilas de hielo, empezó a usar delantal y gorro al cocinar y agregó a cada etiqueta "Preparado el día…" con la fecha y la frase "Mantener refrigerado". Sus clientes empezaron a recomendarlo justamente por lo limpio y cuidadoso que era.',
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Haz una lista de limpieza antes de cocinar: manos, pelo recogido, mesa y utensilios.\n2. Revisa las fechas de vencimiento de todos tus ingredientes y saca lo que no sirva.\n3. Consigue una nevera portátil o bolsa térmica con pilas de hielo para las entregas.\n4. Agrega a tus etiquetas la fecha de preparación y la indicación de mantener refrigerado.",
      },
      {
        titulo: "Fotos y redes que venden",
        texto:
          "Hoy la mayoría de los pedidos llegan por el celular, así que tus fotos son tu vitrina. No necesitas una cámara profesional: basta con luz natural, un fondo limpio y un poco de paciencia. Toma las fotos cerca de una ventana, evita el flash y muestra las capas del postre de lado y desde arriba. Publica de forma constante en tus estados de WhatsApp, en Instagram o en TikTok, mostrando no solo el producto terminado, sino también el proceso. A la gente le encanta ver cómo se arma un postre capa por capa.\n\nAntonella, de Córdoba, tenía postres deliciosos, pero sus fotos eran oscuras y tomadas de noche en la cocina. Empezó a fotografiar sus vasitos a las diez de la mañana junto a la ventana, sobre una tabla de madera y con unas fresas al lado. También grabó un video corto armando un postre de oreo y lo subió a TikTok. Ese video tuvo miles de vistas y le llegaron pedidos de personas de otros barrios que nunca la habían escuchado nombrar.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Busca el lugar de tu casa con mejor luz natural y prepara un fondo sencillo.\n2. Toma al menos diez fotos de un postre desde distintos ángulos y elige las tres mejores.\n3. Graba un video de menos de treinta segundos armando un postre por capas.\n4. Publica una foto o un video hoy con tu precio y cómo hacer el pedido.",
      },
      {
        titulo: "Fechas especiales y clientes que vuelven",
        texto:
          "Las fechas especiales son una gran oportunidad para vender más: Día de la Madre, Amor y Amistad, Navidad, cumpleaños y graduaciones. Planea con anticipación un postre o una cajita temática para cada fecha y empieza a promocionarla al menos dos semanas antes. Pero no te quedes solo en las temporadas altas: lo que realmente sostiene un negocio son los clientes que vuelven. Atiende con amabilidad, entrega a tiempo y recuerda a quienes te compran seguido. Un pequeño detalle hace que te prefieran siempre.\n\nNicolás, de Santa Cruz, vendía postres en vaso todo el año, pero sus ventas bajaban en algunos meses. Para el Día de la Madre creó una caja con cuatro minipostres, un lazo y una tarjeta para escribir un mensaje. Abrió pedidos con tres semanas de anticipación y vendió más de cincuenta cajas. Además, empezó una tarjeta de cliente frecuente: cada cinco compras, el sexto postre era gratis. Muchos clientes de esa temporada se quedaron comprándole cada semana.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe en un calendario las próximas tres fechas especiales que puedes aprovechar.\n2. Diseña una cajita o combo temático para la fecha más cercana y calcula su precio.\n3. Crea una tarjeta de cliente frecuente sencilla, impresa o digital.\n4. Escribe a tus cinco mejores clientes para agradecerles y contarles lo que viene.",
      },
    ],
    cierre:
      "Ya tienes todo para arrancar tu negocio de postres sin horno: recetas en vaso, cheesecake de nevera, gelatinas y mousses, un empaque que antoja, higiene impecable, precios que te dejan ganancia, fotos que venden y un plan para fechas especiales y clientes que vuelven. Lo más difícil no es la receta, es empezar. Y cada gran negocio dulce comenzó con una primera tanda hecha en una cocina como la tuya.\n\nTu reto: este fin de semana prepara una tanda de prueba de diez vasitos, empácalos con tu etiqueta, regala tres a personas que puedan recomendarte, vende los otros siete y anota cuánto ganaste y qué te dijeron.",
  },
  {
    clave: "cocina-almuerzos",
    temaId: "cocina",
    titulo: "Almuerzos caseros a domicilio",
    subtitulo: "Cocina para tu barrio y gana cada semana",
    autor: "Don Teo Fogón",
    introduccion:
      "Hola, soy Don Teo. Durante años vi a mis vecinos salir corriendo a la oficina con un paquete de galletas como almuerzo, y a otros pagar caro por comida que no sabía a nada. Un día preparé diez almuerzos de más, los ofrecí por WhatsApp a la gente de mi cuadra y se acabaron en media hora. Ahí entendí algo sencillo: la gente que trabaja extraña la comida de casa, y está dispuesta a pagar por un plato rico, caliente y puntual.\n\nEste libro es para ti si te gusta cocinar y quieres convertir esa habilidad en un ingreso semanal. No necesitas un restaurante ni una gran inversión. Necesitas un menú corto, compras inteligentes, entregas a tiempo y clientes que vuelvan. Te voy a contar cómo lo hicieron otros jóvenes como tú, con pasos que puedes aplicar desde hoy en tu propia cocina.",
    capitulos: [
      {
        titulo: "Un menú corto",
        texto:
          "El error más común al empezar es querer ofrecer de todo. Un menú largo parece atractivo, pero te obliga a comprar más ingredientes, a cocinar más lento y a botar comida que nadie pidió. Lo que funciona es ofrecer dos opciones al día, por ejemplo una con carne y otra con pollo o vegetariana, y cambiarlas cada semana. Así tus clientes no se aburren, tú cocinas más rápido y casi no desperdicias nada. Un menú corto también hace que la gente decida más fácil: entre menos opciones, más rápido te escriben para pedir.\n\nValentina, de Bucaramanga, empezó vendiendo almuerzos a los trabajadores de un taller cerca de su casa. Al principio ofrecía cinco platos distintos y terminaba la semana con ollas llenas de sobrados. Cuando redujo su menú a dos opciones diarias, publicadas cada domingo en su estado de WhatsApp, sus ventas subieron y sus pérdidas bajaron casi a cero. Hoy sus clientes esperan el menú del domingo como si fuera una noticia, y le responden apartando sus platos para toda la semana.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe una lista de diez platos que te queden muy bien y que sean fáciles de cocinar en cantidad.\n2. Arma tu primera semana con dos opciones por día, combinando platos que compartan ingredientes.\n3. Diseña una imagen sencilla con el menú, los precios y el horario de pedidos.\n4. Publícala en tu estado de WhatsApp y pídele a cinco conocidos que la compartan.",
      },
      {
        titulo: "Compra inteligente",
        texto:
          "En un negocio de comida, la ganancia se gana o se pierde en el mercado. Si compras sin plan, gastas de más y los ingredientes se dañan antes de usarlos. La clave es planear el menú según lo que esté en temporada y comprar en la plaza de mercado, donde los precios suelen ser más bajos que en el supermercado. Cuando un producto está en cosecha, es más barato, más fresco y más sabroso. También conviene hacer amistad con los vendedores: un cliente fijo consigue mejores precios, productos apartados y hasta fiado en una semana difícil.\n\nSantiago, de Pasto, vendía almuerzos a estudiantes universitarios y no entendía por qué casi no le quedaba dinero. Empezó a anotar cada compra en un cuaderno y descubrió que estaba comprando tomate y cebolla todos los días en la tienda de la esquina, a precio alto. Ahora va a la plaza dos veces por semana con una lista exacta, compra por bulto lo que más usa y ajusta su menú a lo que esté barato. Con ese cambio, su ganancia por plato casi se duplicó en un mes.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Calcula cuánto te cuesta cada plato sumando el precio de cada ingrediente por porción.\n2. Visita la plaza de mercado más cercana y compara precios con la tienda donde compras ahora.\n3. Pregunta a los vendedores qué productos están en temporada este mes.\n4. Haz una lista de compras semanal basada en tu menú y no compres nada que no esté en ella.",
      },
      {
        titulo: "Entregas a tiempo",
        texto:
          "Puedes cocinar el mejor sudado del barrio, pero si llega frío o una hora tarde, el cliente no vuelve a pedir. En el negocio de almuerzos, la puntualidad vale tanto como el sabor. Lo ideal es definir un horario fijo de entrega, por ejemplo entre las doce y la una, y una ruta ordenada para no ir y volver por las mismas calles. Usa recipientes que conserven el calor y una bolsa o maleta térmica para transportarlos. Si vas a llegar tarde, avisa antes: un mensaje a tiempo salva la confianza del cliente.\n\nMateo, de Barranquilla, repartía almuerzos en bicicleta a oficinas del centro. Al principio salía cuando terminaba de empacar y entregaba en el orden en que le escribían, así que algunos clientes recibían su comida a las dos de la tarde. Dibujó un mapa con todas las direcciones, las agrupó por zonas y empezó a salir siempre a las once y cuarenta. También compró una maleta térmica usada. En dos semanas, las quejas desaparecieron y varios clientes lo recomendaron a sus compañeros de trabajo.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Define una hora de cierre de pedidos y una franja fija de entrega.\n2. Escribe las direcciones de tus clientes y ordénalas por cercanía para armar tu ruta.\n3. Consigue recipientes con tapa segura y una bolsa térmica para mantener la comida caliente.\n4. Prepara un mensaje corto para avisar cuando vas en camino o si habrá algún retraso.",
      },
      {
        titulo: "Clientes fijos",
        texto:
          "Conseguir un cliente nuevo cuesta tiempo y esfuerzo, pero mantener uno que ya te conoce es mucho más fácil. Los clientes fijos son el corazón de un negocio de almuerzos, porque te dan ingresos seguros y te permiten saber cuánto cocinar cada día. Una buena forma de conseguirlos es ofrecer un plan semanal, de lunes a viernes, con un pequeño descuento si pagan por adelantado. Así ellos ahorran y no tienen que pensar qué almorzar, y tú sabes desde el lunes cuántos platos vas a vender y cuánto comprar.\n\nIsabela, de Cali, vendía almuerzos sueltos y cada día era una sorpresa: a veces vendía veinte y a veces seis. Decidió crear un plan semanal con un descuento pequeño para quien pagara el lunes. Lo ofreció primero a sus clientes más frecuentes y en un mes tenía quince personas inscritas. Con ese número fijo pudo comprar al por mayor, planear mejor y hasta ahorrar para una estufa más grande. Además, sus clientes fijos le traían amigos que también querían el plan.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Haz una lista de las personas que te han comprado más de dos veces.\n2. Diseña un plan semanal con un precio total un poco menor que comprar día por día.\n3. Escríbeles uno por uno por WhatsApp para ofrecerles el plan, con un mensaje cercano.\n4. Lleva un registro de quién pagó y recuérdales la renovación cada viernes.",
      },
      {
        titulo: "Precios que te dejen ganancia",
        texto:
          "Muchos jóvenes que empiezan a vender comida ponen precios mirando lo que cobran los demás, sin saber cuánto les cuesta a ellos cada plato. El resultado es trabajar mucho y ganar poco. Para poner un buen precio, suma el costo de los ingredientes por porción, agrega el empaque, el gas o la luz, y el transporte. Luego súmale tu ganancia, que debe pagar tu tiempo. Una regla sencilla es que el costo de los ingredientes no pase de un tercio del precio final. Si tu plato sale muy caro, ajusta la receta o la porción antes que bajar el precio.\n\nDaniela, de Cúcuta, cobraba lo mismo que una cafetería cercana porque le daba miedo perder clientes. Un día hizo la cuenta completa, incluyendo los recipientes y el gas, y vio que en algunos platos casi no ganaba nada. Cambió una de sus proteínas por otra igual de rica pero más económica, subió un poco el precio del plato especial y explicó a sus clientes que todo era casero y fresco. Nadie se fue, y por primera vez su negocio le dejó dinero para ahorrar.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige tu plato más vendido y calcula su costo total por porción, incluyendo empaque y gas.\n2. Compara ese costo con el precio que cobras y mira qué porcentaje es tu ganancia.\n3. Ajusta la receta, la porción o el precio para que los ingredientes no pasen de un tercio del precio.\n4. Repite el cálculo con cada plato del menú y anótalo en una tabla.",
      },
      {
        titulo: "Higiene y confianza",
        texto:
          "Cuando alguien te compra comida, te está confiando su salud. Por eso la higiene no es un detalle, es la base de tu negocio. Lávate las manos antes de cocinar y cada vez que cambies de tarea, usa gorro o recógete el cabello, mantén la cocina limpia y guarda los alimentos crudos separados de los cocinados. Revisa las fechas de vencimiento y no uses nada que huela o se vea raro. Además, mostrar tu limpieza genera confianza: una foto de tu cocina ordenada vende tanto como una foto del plato.\n\nSebastián, de Manizales, notó que algunos vecinos dudaban en pedirle porque no sabían dónde cocinaba. Organizó su cocina, compró un delantal y un gorro, y empezó a grabar videos cortos para sus estados de WhatsApp mostrando cómo preparaba el almuerzo del día, desde lavar las verduras hasta empacar. Las personas que antes dudaban empezaron a pedirle, y varios le escribieron que se notaba el cuidado. Un empaque bien cerrado con una etiqueta que dice qué contiene completó la buena impresión.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Limpia y organiza tu cocina, y separa un espacio solo para preparar los pedidos.\n2. Consigue un delantal, un gorro o una pañoleta, y jabón al lado del lavaplatos.\n3. Haz una lista de reglas de higiene y pégala en la pared de tu cocina.\n4. Graba un video corto de tu proceso de preparación y compártelo con tus clientes.",
      },
      {
        titulo: "Pedidos ordenados por WhatsApp",
        texto:
          "Cuando empiezas a vender, es fácil perder pedidos entre tantos mensajes. Un cliente pidió sin cebolla, otro cambió su dirección, otro pagó por transferencia y no lo anotaste. El desorden genera errores, y los errores hacen que la gente deje de pedir. Para evitarlo, usa WhatsApp de forma organizada: un mensaje de bienvenida automático con el menú, una hora límite para pedir y una lista donde anotes cada pedido con nombre, plato, dirección y forma de pago. Así, antes de empezar a cocinar, sabes exactamente qué tienes que preparar.\n\nGabriela, de Quito, recibía pedidos a cualquier hora y a veces se le olvidaban algunos. Decidió crear un mensaje fijo que respondía siempre igual: menú del día, precio, hora límite a las diez de la mañana y la pregunta de si pagarían en efectivo o por transferencia. Cada pedido lo copiaba en una tabla sencilla en su cuaderno. Desde entonces no ha vuelto a olvidar un almuerzo, y sus clientes valoran que les confirme su pedido con un mensaje claro.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe un mensaje de bienvenida con el menú, los precios y la hora límite de pedidos.\n2. Configúralo como respuesta rápida o mensaje automático en WhatsApp.\n3. Crea una tabla con columnas para nombre, plato, dirección, pago y observaciones.\n4. Confirma cada pedido con un mensaje corto antes de empezar a cocinar.",
      },
      {
        titulo: "Crecer sin perder el sabor",
        texto:
          "Cuando el negocio va bien, dan ganas de crecer rápido: más platos, más zonas, más clientes. Crecer es bueno, pero si lo haces sin orden puedes perder lo que te hizo especial, que es el sabor casero y la puntualidad. Antes de crecer, asegúrate de que tus recetas estén escritas con cantidades exactas, para que el plato salga igual siempre. Luego crece de a poco: suma diez clientes, revisa que todo funcione y solo entonces suma otros diez. Si necesitas ayuda, enséñale a alguien de confianza tus recetas paso a paso.\n\nAndrés, de Arequipa, pasó de quince a cuarenta almuerzos en un mes porque una empresa cercana lo contrató. Las primeras semanas fueron un caos: no le alcanzaba la olla, se le quemó el arroz y llegó tarde varias veces. Se sentó a organizar todo: escribió sus recetas con medidas, compró una olla grande, le pidió ayuda a su hermana para empacar y dividió las entregas en dos rondas. Al mes, volvió a recibir felicitaciones por el sabor, y la empresa le pidió más platos.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe tus tres recetas principales con cantidades exactas para diez porciones.\n2. Decide cuántos almuerzos puedes preparar bien con tu cocina y tu tiempo actual.\n3. Pon una meta de crecimiento pequeña, por ejemplo diez clientes más en un mes.\n4. Piensa quién podría ayudarte a empacar o repartir si llegas a ese número.",
      },
    ],
    cierre:
      "Ya tienes todo lo que necesitas para empezar: un menú corto, compras inteligentes, entregas puntuales, clientes fijos, precios que te dejan ganancia, una cocina limpia, pedidos ordenados y un plan para crecer sin perder el sabor. No esperes a tener todo perfecto. Los negocios de comida se aprenden cocinando, entregando y escuchando a la gente que te compra.\n\nTu reto: esta semana prepara cinco almuerzos para tus vecinos o conocidos. Calcula el costo de cada plato, ponles un precio justo, entrégalos a tiempo y pide a cada cliente una opinión sincera. Con esas cinco respuestas, ajusta tu menú y vuelve a empezar el lunes.",
  },
  {
    clave: "salud-energia",
    temaId: "salud",
    titulo: "Energía para emprender",
    subtitulo: "Hábitos simples para rendir sin agotarte",
    autor: "Caro Vital",
    introduccion:
      "Hola, soy Caro. Cuando empecé mi primer emprendimiento creía que entre más horas trabajara, mejor me iría. Dormía poco, comía lo que encontrara y pasaba el día sentada frente al computador. A los dos meses estaba cansada, de mal genio y sin ideas. Mi negocio no necesitaba más horas mías: necesitaba una versión de mí con energía. Ese día entendí que tu negocio depende de ti, y tú dependes de cómo te cuidas.\n\nEste libro no es una dieta ni un plan de entrenamiento. Son hábitos simples que puedes empezar hoy, aunque estudies, trabajes y emprendas al mismo tiempo. Vas a conocer a jóvenes emprendedores que cambiaron su forma de dormir, comer, moverse y descansar, y que gracias a eso rinden más sin agotarse. Elige lo que te sirva, empieza con poco y verás cómo tu energía y tu negocio crecen juntos.",
    capitulos: [
      {
        titulo: "Duerme como prioridad",
        texto:
          "Dormir bien es la herramienta de productividad más barata que existe, y también la más olvidada. Cuando duermes poco, te cuesta concentrarte, tomas peores decisiones y te frustras con facilidad. Para un emprendedor eso significa errores con los clientes, ideas que no llegan y tareas que tardan el doble. La mayoría de los jóvenes necesitan entre ocho y diez horas de sueño. Lo que más ayuda es tener una hora fija para acostarte y levantarte, incluso el fin de semana, y dejar el celular lejos de la cama para que no te robe el descanso.\n\nJuliana, de Medellín, vendía accesorios por Instagram y respondía mensajes hasta la una de la mañana. Llegaba al colegio agotada y empezó a equivocarse en los pedidos. Decidió poner una regla: a las diez de la noche activaba una respuesta automática que decía que contestaría al día siguiente, y dejaba el celular cargando en la sala. Las primeras noches le costó, pero en dos semanas se despertaba con más ánimo, respondía más rápido en la mañana y dejó de cometer errores con las entregas.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige una hora fija para acostarte y otra para levantarte, y escríbelas en un lugar visible.\n2. Configura una respuesta automática para los mensajes que lleguen después de esa hora.\n3. Deja el celular cargando fuera de tu habitación o lejos de tu cama.\n4. Media hora antes de dormir, cambia las pantallas por leer o escuchar música tranquila.",
      },
      {
        titulo: "Come para pensar",
        texto:
          "Tu cerebro necesita combustible para funcionar, y lo que comes influye en cómo piensas y cómo te sientes durante el día. Saltarte el desayuno o pasar la tarde solo con dulces y gaseosa puede darte un pico de energía corto y luego un bajón que te deja sin ganas de nada. Lo ideal es desayunar algo con proteína, como huevo, queso o leche, acompañado de fruta o pan. También ayuda llevar snacks sencillos como fruta, maní o nueces, y tomar agua durante el día. Sobre todo, evita llegar con hambre a las decisiones importantes.\n\nNicolás, de Bogotá, vendía postres en su colegio y a mitad de mañana siempre se sentía mareado y distraído. Se dio cuenta de que salía de su casa sin desayunar y se comía sus propios postres para aguantar. Empezó a desayunar arepa con huevo antes de salir y a llevar una botella de agua y un banano en la maleta. Su concentración en clase mejoró, se sentía más tranquilo cuando atendía a sus compradores y dejó de comerse la mercancía que debía vender.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Planea tres desayunos sencillos con proteína que puedas preparar en menos de diez minutos.\n2. Prepara una bolsa de snacks para la semana con fruta, maní o galletas integrales.\n3. Lleva una botella de agua contigo y rellénala al menos dos veces al día.\n4. Antes de una reunión o una venta importante, asegúrate de haber comido algo.",
      },
      {
        titulo: "Muévete un poco cada día",
        texto:
          "Pasar horas sentado frente al celular o al computador cansa más de lo que parece. El cuerpo se pone rígido, la mente se nubla y la energía baja. No necesitas un gimnasio ni una rutina complicada: veinte minutos de caminata, bailar una canción o subir escaleras ya marcan una diferencia. Moverte ayuda a despejar la mente, a reducir el estrés y a dormir mejor. Además, muchas buenas ideas aparecen mientras caminas, porque tu cerebro descansa de la pantalla y empieza a conectar cosas por su cuenta.\n\nLaura, de Guayaquil, diseñaba logos para pequeños negocios y pasaba las tardes encerrada en su cuarto. Llegaba un punto en que no se le ocurría nada. Su mamá le pidió que la acompañara a caminar al parque cada tarde, y Laura aceptó a regañadientes. Para su sorpresa, en esas caminatas empezaron a llegarle ideas para sus diseños, que anotaba en el celular. Ahora camina veinte minutos antes de sentarse a trabajar y dice que es la parte más productiva de su día.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige un momento fijo del día para caminar veinte minutos, solo o acompañado.\n2. Cada hora que pases sentado, levántate dos minutos a estirarte o caminar.\n3. Si tienes una llamada con un cliente o proveedor, hazla caminando cuando sea posible.\n4. Lleva una nota en el celular para anotar las ideas que aparezcan mientras te mueves.",
      },
      {
        titulo: "Descansa sin culpa",
        texto:
          "Muchos emprendedores jóvenes sienten culpa cuando no están trabajando, como si descansar fuera perder el tiempo. Pero trabajar sin parar no te hace más productivo: te agota, te quita la creatividad y tarde o temprano te obliga a parar de golpe. Descansar también es parte del trabajo. Programa pausas cortas cada hora, toma un día libre a la semana sin revisar pedidos y haz cosas que disfrutes sin pensar en el negocio, como ver a tus amigos, jugar o escuchar música. Vas a volver con más energía y mejores ideas.\n\nTomás, de Montevideo, vendía camisetas estampadas y trabajaba todos los días, incluso los domingos. Después de tres meses estaba irritable y había perdido las ganas de su propio proyecto. Decidió que los domingos serían sagrados: nada de pedidos ni estampados. Avisó a sus clientes en Instagram que ese día no respondía mensajes. Ninguno se quejó, y Tomás empezó a llegar el lunes con ganas de trabajar. Ese mes vendió más que nunca, porque volvió a disfrutar lo que hacía.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige un día de la semana para descansar del negocio y anúncialo a tus clientes.\n2. Pon una alarma cada hora para tomar una pausa de cinco minutos lejos de la pantalla.\n3. Haz una lista de cinco actividades que disfrutes y que no tengan que ver con tu negocio.\n4. Esta semana, agenda al menos una de esas actividades como si fuera una cita importante.",
      },
      {
        titulo: "Organiza tu día según tu energía",
        texto:
          "No tienes la misma energía todo el día. Hay momentos en que te sientes despierto y concentrado, y otros en que te cuesta hasta responder un mensaje. Si aprendes a reconocer esos momentos, puedes organizar tus tareas para aprovecharlos. Deja las tareas difíciles, como crear contenido, hacer cuentas o planear, para tus horas de más energía. Y guarda las tareas fáciles, como responder mensajes, empacar o organizar, para los momentos en que estás más cansado. Así haces más en menos tiempo y terminas el día menos agotado.\n\nMariana, de Lima, hacía jabones artesanales y siempre dejaba las fotos de sus productos para la noche, cuando ya estaba cansada. Las fotos le quedaban mal y tardaba horas. Durante una semana anotó cómo se sentía cada pocas horas y descubrió que su mejor momento era después del almuerzo del sábado. Empezó a tomar todas las fotos de la semana en ese horario. En una hora hacía lo que antes le tomaba tres, y sus fotos se veían mucho mejor.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Durante tres días, anota cada tres horas cómo está tu energía del uno al cinco.\n2. Identifica tus dos momentos de más energía y tu momento de menos energía.\n3. Haz una lista de tus tareas del negocio y sepáralas en difíciles y fáciles.\n4. Asigna las difíciles a tus horas de más energía y las fáciles a las de menos.",
      },
      {
        titulo: "Pantallas con límites",
        texto:
          "Para un emprendedor joven, el celular es una herramienta de trabajo: ahí están tus clientes, tus ventas y tus redes. Pero también es la mayor fuente de distracción. Pasar de un mensaje a un video, de un video a otro y de ahí a revisar las estadísticas cada cinco minutos te deja cansado sin haber avanzado. Ponerle límites a las pantallas no significa dejar de usarlas, sino usarlas con intención. Revisa mensajes en horarios definidos, silencia las notificaciones que no son urgentes y trabaja en bloques sin interrupciones.\n\nFelipe, de Asunción, administraba las redes de tres negocios de su barrio y sentía que nunca terminaba. Revisó el tiempo de uso de su celular y vio que pasaba más de seis horas diarias, buena parte viendo videos en TikTok entre tarea y tarea. Silenció las notificaciones de las aplicaciones que no eran de trabajo y empezó a trabajar en bloques de cuarenta minutos con el celular boca abajo. Terminaba sus tareas antes de la cena y le quedaba tiempo para entrenar fútbol.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Revisa en la configuración de tu celular cuánto tiempo pasas en cada aplicación.\n2. Silencia las notificaciones de las aplicaciones que no sean urgentes para tu negocio.\n3. Define tres horarios al día para revisar y responder mensajes de clientes.\n4. Trabaja en bloques de cuarenta minutos con el celular lejos y luego toma una pausa.",
      },
      {
        titulo: "Maneja el estrés antes de que crezca",
        texto:
          "Emprender trae momentos de presión: un pedido que no llega, un cliente molesto, una semana sin ventas o exámenes al mismo tiempo que entregas. Sentir estrés es normal, pero si lo dejas acumular te quita el sueño, el apetito y las ganas. Lo importante es aprender a bajarlo a tiempo. Respirar lento durante un minuto, escribir lo que te preocupa en un papel o hablar con alguien de confianza ayuda mucho. Y si sientes que el estrés no se va o es demasiado, busca apoyo en un adulto de confianza, un profesor o un profesional.\n\nSara, de Rosario, vendía tortas por encargo y una semana le llegaron tres pedidos grandes justo antes de sus exámenes. Sentía que no podía con todo y se bloqueó. Su tía le enseñó a escribir todas sus preocupaciones en una hoja y luego elegir una sola acción para cada una. Sara habló con un cliente para mover la entrega un día, pidió ayuda a su hermano para decorar y organizó horarios de estudio. Terminó todo a tiempo y aprendió que pedir ayuda no es debilidad.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Practica respirar contando cuatro al inhalar y seis al exhalar, durante un minuto.\n2. Escribe en una hoja todo lo que te preocupa del negocio y de tus estudios.\n3. Al lado de cada preocupación, anota una acción pequeña que puedas hacer esta semana.\n4. Identifica a una persona de confianza con quien puedas hablar cuando te sientas abrumado.",
      },
      {
        titulo: "Rodéate de buena energía",
        texto:
          "Tu energía no depende solo de cómo duermes o comes, también de las personas con las que pasas tu tiempo. Hay personas que te animan, te dan ideas y celebran tus logros, y otras que critican todo y te hacen dudar de lo que haces. No se trata de alejarte de todo el que no piense como tú, sino de buscar a propósito a personas que te impulsen. Otros jóvenes emprendedores, amigos que respetan tu proyecto y familiares que te apoyan pueden ser tu mejor fuente de motivación en los días difíciles.\n\nEmiliano, de Puebla, empezó a vender plantas en macetas pintadas a mano, y algunos compañeros se burlaban diciendo que era un negocio de abuelitos. Eso lo desanimaba. Buscó en Instagram a otros jóvenes que vendían productos hechos a mano y creó con ellos un grupo de WhatsApp para compartir consejos y avances. Cada semana se contaban sus ventas y se ayudaban con ideas. Con ese apoyo, Emiliano dejó de prestar atención a las burlas y hoy vende en dos ferias del barrio.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Haz una lista de las personas que te motivan y de las que te desaniman.\n2. Busca a tres jóvenes que emprendan en algo parecido a lo tuyo y escríbeles.\n3. Crea o únete a un grupo donde puedan compartir avances y consejos cada semana.\n4. Agradécele hoy a una persona que te haya apoyado en tu emprendimiento.",
      },
    ],
    cierre:
      "Tu energía es el motor de tu emprendimiento. En estas páginas viste que dormir bien, comer para pensar, moverte, descansar sin culpa, organizar tu día según tu energía, ponerle límites a las pantallas, manejar el estrés y rodearte de buena gente son hábitos pequeños que, sumados, cambian cómo trabajas y cómo te sientes. No tienes que hacerlo todo al mismo tiempo.\n\nTu reto: elige un solo hábito de este libro y practícalo durante siete días seguidos. Anota cada noche cómo te sentiste y qué lograste en tu negocio ese día. Al final de la semana, compara tus notas y decide qué hábito sumar después. Tu negocio lo va a notar.",
  },
  {
    clave: "salud-estres",
    temaId: "salud",
    titulo: "Calma en días de mucho trabajo",
    subtitulo: "Respira, organiza y sigue",
    autor: "Lu Serena",
    introduccion:
      "Hola, soy Lu. Cuando empecé mi primer emprendimiento, vendiendo pulseras tejidas a mano, había días en que sentía que la cabeza me iba a explotar: mensajes de clientes sin responder, tareas del colegio, pedidos atrasados y la sensación de que nunca alcanzaba el tiempo. Durante meses pensé que estar estresada era el precio de emprender. Con el tiempo descubrí que no: la calma también se aprende, y se aprende con herramientas muy sencillas.\n\nEn este ebook te comparto las técnicas que más me han servido a mí y a otros emprendedores jóvenes. No son trucos mágicos ni consejos médicos, son hábitos sanos que puedes practicar en minutos, en tu cuarto, en el bus o antes de abrir WhatsApp. Léelo con calma, prueba un capítulo a la vez y quédate con lo que te funcione. Y recuerda algo importante: si algún día sientes que el estrés es demasiado, hablar con un adulto de confianza es de valientes.",
    capitulos: [
      {
        titulo: "Respira en cuatro tiempos",
        texto:
          "Cuando el estrés sube, la respiración se vuelve corta y rápida, y eso le dice a tu cuerpo que hay peligro. La buena noticia es que puedes hacer el camino al revés: si respiras despacio, tu cuerpo entiende que está a salvo y la mente se aclara. La técnica de los cuatro tiempos es fácil de recordar: inhala contando cuatro, sostén el aire cuatro, exhala cuatro y espera cuatro antes de volver a empezar. Repite el ciclo tres veces antes de responder un mensaje difícil, antes de una venta importante o cuando sientas que vas a explotar.\n\nMateo, de Bogotá, vende sudaderas estampadas por Instagram. Un día un cliente le escribió furioso porque su pedido llegó con la talla equivocada. Su primer impulso fue contestar a la defensiva, pero se acordó de la respiración en cuatro tiempos. Dejó el celular en la mesa, respiró tres ciclos y luego escribió con calma: se disculpó, ofreció el cambio sin costo y le regaló un sticker. El cliente terminó dejándole una reseña de cinco estrellas y volvió a comprar al mes siguiente.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Practica ahora mismo tres ciclos de respiración en cuatro tiempos, aunque estés tranquilo.\n2. Pon una alarma suave a mitad del día que diga solo: respira.\n3. Antes de contestar cualquier mensaje que te moleste, haz tres ciclos.\n4. Anota en una libreta cómo te sentiste antes y después.",
      },
      {
        titulo: "Saca todo de tu cabeza",
        texto:
          "Gran parte del estrés viene de intentar recordarlo todo al mismo tiempo. Tu cabeza no es una agenda: cuando la usas para guardar pendientes, se queda dando vueltas y te despierta a medianoche con un pedido olvidado. La solución es vaciarla en papel. Escribe absolutamente todo lo que tienes pendiente, grande o pequeño, del negocio, del colegio y de la casa. Ver la lista completa baja la ansiedad, porque lo que parecía infinito de repente tiene un final, y te deja elegir con claridad qué hacer primero.\n\nValentina, de Quito, hace aretes de arcilla y estudia décimo grado. Una noche no podía dormir pensando en todo lo que debía. Se levantó, tomó una hoja y escribió veintidós pendientes. Al leerlos se dio cuenta de que ocho se resolvían en cinco minutos, como contestar a una clienta o pedir más arcilla. Marcó tres como urgentes para el día siguiente y el resto lo repartió en la semana. Esa noche durmió tranquila, y ahora hace su lista cada domingo.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Toma una hoja y escribe durante diez minutos todo lo que tengas pendiente.\n2. Marca con una estrella las tres tareas más urgentes.\n3. Tacha o delega lo que en realidad no tienes que hacer tú.\n4. Guarda la lista en un lugar visible y revísala cada mañana.",
      },
      {
        titulo: "Una cosa a la vez",
        texto:
          "Hacer muchas cosas al mismo tiempo parece productivo, pero en realidad te cansa más y te hace cometer errores. Cada vez que saltas de una tarea a otra, tu cerebro pierde tiempo volviendo a concentrarse. Por eso funciona tan bien elegir la tarea más importante y hacerla sin interrupciones durante 25 minutos. Silencia el celular, cierra las pestañas que no necesitas y enfócate solo en eso. Cuando suene la alarma, descansa cinco minutos: estírate, toma agua o mira por la ventana. Después de cuatro bloques, tómate un descanso más largo.\n\nSantiago, de Lima, edita videos para pequeños negocios de su barrio. Solía editar mientras respondía mensajes, veía TikTok y hacía tareas, y terminaba cada video tarde y agotado. Decidió probar los bloques de 25 minutos con el celular en otro cuarto. En la primera semana terminó tres videos en el tiempo en que antes hacía uno, y con menos errores. Ahora sus clientes lo recomiendan porque entrega rápido, y a él le queda tiempo libre para jugar fútbol.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escoge la tarea más importante de hoy y escríbela en un papel.\n2. Pon un temporizador de 25 minutos y deja el celular lejos.\n3. Cuando suene, descansa cinco minutos sin pantallas.\n4. Repite el bloque al menos dos veces y celebra lo que terminaste.",
      },
      {
        titulo: "Pide ayuda",
        texto:
          "Muchos emprendedores jóvenes creen que pedir ayuda es una señal de debilidad, y terminan cargando todo solos hasta agotarse. La verdad es lo contrario: los negocios que crecen son los que saben repartir el trabajo. Haz una lista de lo que solo tú puedes hacer y de lo que otra persona podría hacer igual o mejor. Habla con alguien de confianza, ya sea un amigo, un hermano o un adulto, y cuéntale cómo te sientes. A veces solo decirlo en voz alta ya quita la mitad del peso, y si el estrés se vuelve demasiado, un adulto de confianza puede ayudarte a buscar más apoyo.\n\nIsabella, de Guadalajara, vende galletas decoradas y en temporada de fiestas recibía tantos pedidos que dejó de dormir bien. Su mamá notó que estaba irritable y le preguntó qué pasaba. Isabella le contó todo y juntas encontraron una solución: su primo empacaría las galletas a cambio de una comisión y su mejor amiga respondería los mensajes por las tardes. Isabella volvió a dormir ocho horas y, sorpresa, vendió más que nunca esa temporada.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe tres tareas que otra persona podría hacer por ti.\n2. Piensa en a quién podrías pedirle ayuda con cada una.\n3. Habla hoy con un adulto de confianza sobre cómo te sientes.\n4. Agradece a quien te ayude, en palabras o con un detalle.",
      },
      {
        titulo: "Duerme bien para pensar mejor",
        texto:
          "Dormir no es perder el tiempo: es cuando tu cerebro ordena lo que aprendiste y recarga energía. Cuando duermes poco, todo parece más difícil, te frustras más rápido y tomas peores decisiones para tu negocio. A tu edad, el cuerpo necesita entre ocho y diez horas de sueño. Para lograrlo, intenta acostarte y levantarte a la misma hora, deja las pantallas al menos media hora antes de dormir y convierte tu cuarto en un lugar oscuro y tranquilo. Responder pedidos a medianoche puede esperar hasta mañana.\n\nDaniela, de Santiago de Chile, vende plantas suculentas en macetas pintadas. Se quedaba hasta las dos de la mañana contestando mensajes y al día siguiente se dormía en clase y olvidaba entregas. Decidió poner un horario de atención en su perfil: de cuatro a ocho de la noche. A las nueve y media apagaba el celular y leía un rato. En dos semanas se sentía con más energía, y sus clientes respetaron el horario sin problema.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige una hora fija para dormir esta noche y anótala.\n2. Pon en tu perfil de ventas un horario claro de atención.\n3. Apaga las pantallas treinta minutos antes de acostarte.\n4. Mañana, anota cómo te sentiste al despertar.",
      },
      {
        titulo: "Mueve el cuerpo y suelta la tensión",
        texto:
          "El estrés no se queda solo en la cabeza: se acumula en los hombros, en la mandíbula y en el estómago. Moverse es una de las formas más sencillas de soltarlo. No necesitas un gimnasio ni mucho tiempo; con diez o quince minutos de caminar, bailar tu canción favorita, saltar la cuerda o estirarte ya notarás la diferencia. El movimiento ayuda a que tu cuerpo libere la tensión, mejora tu ánimo y muchas veces te trae ideas nuevas para tu negocio mientras caminas.\n\nAndrés, de Cali, tiene un emprendimiento de fundas personalizadas para celular. Pasaba horas sentado diseñando y terminaba con dolor de cuello y de mal humor. Empezó a salir a caminar quince minutos con su perro después de almorzar. Durante una de esas caminatas se le ocurrió hacer fundas con mapas de los barrios de la ciudad, que se volvieron su producto más vendido. Ahora dice que sus mejores ideas llegan caminando, no frente a la pantalla.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Ponte de pie ahora y estírate durante dos minutos.\n2. Agenda quince minutos de movimiento para hoy: caminar, bailar o saltar.\n3. Cada hora frente a la pantalla, levántate y mueve los hombros.\n4. Lleva una libreta en tus caminatas para anotar ideas.",
      },
      {
        titulo: "Pon límites a tus pantallas",
        texto:
          "Tu celular es una herramienta increíble para vender, pero también puede ser una fuente enorme de estrés. Las notificaciones constantes, compararte con otros emprendedores en Instagram y sentir que debes responder al instante te mantienen en alerta todo el día. Poner límites no significa abandonar tu negocio, sino decidir tú cuándo usas el celular, y no al revés. Desactiva las notificaciones que no son urgentes, usa respuestas rápidas en WhatsApp Business y define momentos del día completamente libres de pantallas.\n\nSofía, de Montevideo, vende ropa de segunda mano por TikTok. Revisaba sus estadísticas cada diez minutos y se angustiaba si un video no tenía muchas vistas. Decidió revisar las métricas solo una vez al día, a las seis de la tarde, y quitó las notificaciones de likes. También dejó de seguir cuentas que la hacían sentir que nunca era suficiente. Se sintió más tranquila, creó videos con más creatividad y, curiosamente, empezaron a gustar más.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Desactiva hoy las notificaciones que no sean de clientes.\n2. Configura respuestas rápidas para las preguntas más comunes.\n3. Elige una hora al día para revisar métricas y respétala.\n4. Define un momento sin celular, como la cena con tu familia.",
      },
      {
        titulo: "Celebra lo que sí lograste",
        texto:
          "Cuando estás estresado, tu mente se fija en todo lo que falta y olvida todo lo que ya hiciste. Por eso es tan importante celebrar los pequeños avances. Terminar un pedido, recibir un mensaje bonito de un cliente o aprender algo nuevo son logros reales. Reconocerlos te da energía para seguir y te recuerda que vas avanzando, aunque no lo sientas todos los días. Celebrar no tiene que ser costoso: puede ser un momento con amigos, tu postre favorito o simplemente escribirlo.\n\nJuan Pablo, de Barranquilla, prepara jugos naturales para vender en su conjunto. Algunos días vendía poco y se desanimaba pensando que su negocio no servía. Su hermana le sugirió un frasco de logros: cada vez que algo salía bien, escribía un papelito y lo metía ahí. Al final del mes leyó cuarenta papelitos, desde su primer cliente fijo hasta el día en que vendió todo antes del mediodía. Ese frasco le recordó por qué empezó y le devolvió las ganas.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe tres cosas que hayas logrado esta semana, por pequeñas que sean.\n2. Consigue un frasco o una libreta para guardar tus logros.\n3. Comparte un logro con alguien que te apoye.\n4. Date un pequeño premio por el avance de hoy.",
      },
    ],
    cierre:
      "Llegaste al final, y eso ya es un logro para celebrar. En estas páginas aprendiste a respirar en cuatro tiempos, a sacar los pendientes de tu cabeza, a trabajar en una cosa a la vez, a pedir ayuda, a dormir mejor, a mover el cuerpo, a poner límites a las pantallas y a celebrar tus avances. La calma no llega sola: se practica todos los días, un poquito a la vez. Guarda este ebook para tus días difíciles y vuelve a él cuando lo necesites.\n\nTu reto: durante los próximos siete días, practica cada mañana tres ciclos de respiración y escribe tu lista de pendientes. Al final de la semana, anota cómo cambió tu forma de enfrentar el trabajo.",
  },
  {
    clave: "educacion-clases",
    temaId: "educacion",
    titulo: "Da clases de lo que sabes",
    subtitulo: "Convierte tu talento en ingresos",
    autor: "Profe Nico",
    introduccion:
      "Hola, soy el Profe Nico. Di mi primera clase a los quince años: le enseñé a un vecino de doce a tocar tres acordes en la guitarra. Me pagó con lo que tenía ahorrado y un paquete de galletas, pero salí de su casa sintiéndome el profe más feliz del mundo. Esa tarde entendí algo que cambió mi vida: lo que yo sabía tenía valor para otras personas, y podía convertirlo en ingresos.\n\nSi sabes algo que otros quieren aprender, ya tienes un negocio. No necesitas un título ni un salón de clases; necesitas ganas, un poco de orden y este ebook. Aquí te muestro, paso a paso, cómo elegir qué enseñar, armar clases que enganchen, ponerle precio a tu tiempo, conseguir alumnos y hacer que vuelvan. Cada capítulo trae un ejemplo real y tareas para aplicar hoy mismo. Vamos a convertir tu talento en tu primer emprendimiento.",
    capitulos: [
      {
        titulo: "Elige qué enseñar",
        texto:
          "El primer paso es descubrir qué sabes que otros quieren aprender. Piensa en lo que te preguntan seguido tus amigos, primos o compañeros: matemáticas, inglés, guitarra, maquillaje, dibujo, edición de videos o cómo subir de nivel en un videojuego. Lo que para ti es fácil, para otro vale oro. No tienes que ser el mejor del mundo en eso; basta con saber más que la persona a la que vas a enseñar y tener paciencia para explicarlo. Elige un tema que disfrutes, porque vas a hablar de él muchas horas.\n\nMariana, de Medellín, siempre ayudaba a sus compañeras con los ejercicios de álgebra. Un día una mamá le preguntó si podía darle refuerzo a su hijo de séptimo. Mariana dudó porque no se sentía experta, pero aceptó. Después de cuatro clases el niño pasó de reprobar a sacar buena nota, y la mamá la recomendó a otras familias del barrio. Hoy Mariana tiene seis alumnos fijos y paga sus propios cursos de inglés con lo que gana.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe cinco cosas que tus amigos o familia te piden que les expliques.\n2. Marca las dos que más disfrutas enseñar.\n3. Pregúntale a tres personas si pagarían por aprender alguna de ellas.\n4. Elige un solo tema para empezar este mes.",
      },
      {
        titulo: "Arma tu primera clase",
        texto:
          "Una buena clase no es un montón de información, es un camino corto con un logro al final. Divide tu tema en pasos pequeños y ordenados, del más fácil al más difícil. Cada clase debe terminar con algo visible: una canción tocada, un ejercicio resuelto, un dibujo terminado o un video editado. Al alumno le encanta sentir que avanzó, y esa sensación es la que lo hace volver. Prepara también un plan de respaldo por si el tema avanza más rápido o más lento de lo que esperabas.\n\nTomás, de Rosario, enseña a dibujar personajes de anime. En su primera clase intentó explicar todo sobre proporciones, sombras y colores, y su alumna terminó confundida. Para la segunda cambió la estrategia: dedicó la hora completa a dibujar solo los ojos de un personaje, en cuatro pasos. Al final la alumna tenía un dibujo del que estaba orgullosa y le tomó una foto para mostrárselo a su familia. Desde entonces Tomás planea cada clase alrededor de un solo logro.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Define el logro que tendrá tu alumno al final de la primera clase.\n2. Divide ese logro en tres o cuatro pasos sencillos.\n3. Calcula cuánto tiempo necesita cada paso.\n4. Practica la clase con un amigo o familiar antes de darla.",
      },
      {
        titulo: "Presencial o en línea",
        texto:
          "Puedes dar clases en persona o por internet, y las dos opciones tienen ventajas. Las clases en línea, por videollamada, te dejan llegar a alumnos de otras ciudades, ahorran tiempo de transporte y te permiten grabar material. Las presenciales crean más confianza, sobre todo con niños pequeños y sus papás, y funcionan mejor para temas prácticos como instrumentos o cocina. Empieza donde te sientas cómodo y, con el tiempo, puedes combinar ambas. Lo importante es que el lugar sea tranquilo, seguro y sin distracciones.\n\nGabriel, de Cochabamba, enseña a programar videojuegos sencillos. Empezó dando clases en la biblioteca de su colegio, pero solo conseguía dos o tres alumnos. Decidió probar en línea con videollamadas y compartiendo pantalla. En pocos meses tenía alumnos de La Paz, Santa Cruz y hasta de otro país. Mantuvo un grupo presencial los sábados para quienes preferían verlo en persona. Combinar ambas modalidades le permitió triplicar sus ingresos sin trabajar más horas.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe las ventajas de cada modalidad para tu tema.\n2. Elige una para empezar según tu comodidad y tus alumnos.\n3. Prepara tu espacio: buena luz, internet estable o un lugar tranquilo.\n4. Haz una prueba de videollamada o visita el lugar antes de la primera clase.",
      },
      {
        titulo: "Consigue alumnos",
        texto:
          "Los primeros alumnos casi siempre llegan por confianza: familia, vecinos, compañeros del colegio y amigos de amigos. Una gran estrategia es ofrecer una primera clase gratis o con descuento para que la gente pruebe sin miedo. Después, pide recomendaciones: un alumno contento trae a sus amigos. Complementa con publicaciones sencillas en Instagram o en tus estados de WhatsApp mostrando lo que tus alumnos logran, siempre con permiso. Los resultados reales convencen más que cualquier anuncio.\n\nLucía, de Asunción, enseña inglés conversacional a niños. Publicó en sus estados de WhatsApp que ofrecía una clase de prueba gratis durante una semana. Llegaron cinco niños, y cuatro se quedaron como alumnos fijos. Al final de cada mes, Lucía grababa, con permiso de los papás, un video corto de un alumno presentándose en inglés. Esos videos se compartieron en los grupos de familias del colegio, y en tres meses tenía lista de espera.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Haz una lista de diez personas que podrían estar interesadas o conocer a alguien.\n2. Escribe un mensaje corto ofreciendo una clase de prueba.\n3. Envíalo hoy por WhatsApp o publícalo en tus estados.\n4. Al terminar cada clase de prueba, pregunta si conocen a alguien más.",
      },
      {
        titulo: "Ponle precio a tu tiempo",
        texto:
          "Muchos jóvenes que dan clases cobran muy poco por miedo a que nadie les pague, y terminan cansados y sin ganancias. Para poner un buen precio, investiga cuánto cobran otros profes de tu tema en tu ciudad, calcula tus gastos de materiales o transporte y piensa en el valor que entregas. Puedes ofrecer paquetes: por ejemplo, cuatro clases con un pequeño descuento, que asegura ingresos y compromiso. Cobra por adelantado y deja claras tus reglas sobre cancelaciones desde el principio.\n\nEmilio, de Arequipa, daba clases de guitarra cobrando tan poco que apenas le alcanzaba para cuerdas nuevas. Un amigo le sugirió revisar precios. Descubrió que otros profes cobraban el doble. Creó un paquete mensual de cuatro clases, pagado por adelantado, y explicó que incluía partituras y un video de práctica. Ninguno de sus alumnos se fue, y además dejaron de cancelar a última hora porque ya habían pagado. Emilio duplicó sus ingresos en un mes.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Averigua el precio de tres profes de tu tema en tu ciudad.\n2. Suma tus gastos por clase: materiales, transporte, internet.\n3. Define tu precio por clase y un paquete de cuatro clases.\n4. Escribe tus reglas de pago y cancelación en un mensaje claro.",
      },
      {
        titulo: "Prepara materiales que ayuden",
        texto:
          "Un buen material hace que tus clases se vean profesionales y que el alumno pueda practicar en casa. No necesitas nada costoso: una guía de una página con los pasos de la clase, un video corto grabado con tu celular, una lista de ejercicios o una hoja de resumen. Organízalos en carpetas por nivel para reutilizarlos con otros alumnos. Cuanto más practique tu alumno entre clase y clase, más rápido avanzará, y sus resultados serán tu mejor publicidad.\n\nRenata, de Ciudad de México, enseña maquillaje artístico para fiestas y obras de teatro escolar. Notaba que sus alumnas olvidaban los pasos apenas salían de clase. Empezó a grabar videos de un minuto mostrando cada técnica y a enviarlos por WhatsApp después de cada sesión, junto con una hoja con los productos que usó. Sus alumnas comenzaron a practicar en casa y a llegar con preguntas. Renata ahora vende un pack de guías para quienes no pueden tomar clases.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige la clase que más repites y escribe su guía en una página.\n2. Graba un video corto con tu celular explicando un paso clave.\n3. Crea una carpeta digital para guardar tus materiales por nivel.\n4. Envía el material a tus alumnos después de la próxima clase.",
      },
      {
        titulo: "Haz que tus alumnos vuelvan",
        texto:
          "Conseguir un alumno nuevo cuesta mucho más esfuerzo que mantener uno que ya confía en ti. Para que vuelvan, muéstrales su progreso: lleva un registro sencillo de lo que aprendieron y repásalo con ellos cada mes. Escucha lo que quieren lograr y adapta las clases a sus metas. Sé puntual, responde rápido y trata a cada alumno con respeto y paciencia. Los pequeños detalles, como recordar el nombre de su mascota o felicitarlo por un examen, crean una relación que dura.\n\nFelipe, de San José, da clases de matemáticas a estudiantes de secundaria. Al principio sus alumnos se iban después de aprobar un examen. Decidió crear un cuaderno de progreso para cada uno, donde anotaba los temas dominados y las metas siguientes. Cada mes enviaba un resumen corto a los papás. Los papás vieron el avance con claridad y decidieron continuar todo el año. Felipe pasó de tener alumnos por un mes a tenerlos durante años.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Crea un registro de progreso sencillo para cada alumno.\n2. Pregúntale a cada alumno cuál es su meta para los próximos tres meses.\n3. Envía un resumen corto de avances a los alumnos o a sus papás.\n4. Felicita a un alumno hoy por algo que haya logrado.",
      },
      {
        titulo: "Crece sin agotarte",
        texto:
          "Cuando tus clases funcionan, llega la tentación de aceptar a todo el mundo, y ahí aparece el cansancio. Para crecer sin agotarte, prueba clases en grupos pequeños, donde enseñas a tres o cuatro alumnos a la vez y cobras un poco menos a cada uno pero ganas más por hora. También puedes grabar cursos cortos, crear talleres de fin de semana o formar a un amigo para que te ayude con los niveles básicos. Organiza tu agenda dejando tiempo para estudiar, descansar y disfrutar.\n\nCamila, de Bucaramanga, enseñaba a tejer amigurumis, esos muñequitos de lana, uno por uno, y se quedaba sin tiempo para el colegio. Decidió armar talleres grupales los sábados con cinco alumnas y un kit de materiales incluido en el precio. Ganó más que con las clases individuales y las alumnas se motivaban entre ellas. Luego grabó un minicurso para principiantes que vende por Instagram. Ahora trabaja menos horas, gana más y tiene tiempo para sus estudios.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Revisa tu agenda y cuenta cuántas horas a la semana das clases.\n2. Diseña un taller grupal de dos horas sobre tu tema más pedido.\n3. Piensa qué parte de tus clases podrías grabar como minicurso.\n4. Bloquea en tu agenda tiempo fijo para descansar y estudiar.",
      },
    ],
    cierre:
      "Ya tienes todo para empezar: sabes elegir qué enseñar, armar una clase con un logro claro, decidir entre presencial o en línea, conseguir alumnos, ponerle un precio justo a tu tiempo, preparar materiales útiles, hacer que tus alumnos vuelvan y crecer sin agotarte. Enseñar es uno de los emprendimientos más bonitos que existen, porque cada peso que ganas viene acompañado del avance de otra persona. Tu talento vale, y el mundo necesita que lo compartas.\n\nTu reto: escribe hoy el plan de tu primera clase, con su logro final, y ofrécela a tres personas antes del domingo. Cuando des esa clase, pide una recomendación al terminar.",
  },
  {
    clave: "educacion-aprende",
    temaId: "educacion",
    titulo: "Aprende cualquier cosa en 30 días",
    subtitulo: "Un método para emprendedores curiosos",
    autor: "Isa Mentora",
    introduccion:
      "Cuando empecé mi primer emprendimiento no sabía casi nada: no sabía vender, no sabía tomar fotos para redes y mucho menos llevar las cuentas. Durante meses intenté aprender todo al mismo tiempo, viendo videos sueltos y guardando publicaciones que nunca volvía a mirar. Me sentía ocupada, pero no avanzaba. Un día decidí cambiar la forma de estudiar: una sola meta, treinta días y práctica todos los días. En un mes aprendí más que en todo el año anterior.\n\nEste ebook es ese método, explicado paso a paso para que tú también lo uses. No necesitas ser el mejor estudiante del colegio ni tener mucho tiempo libre; con veinte o treinta minutos al día es suficiente si sabes qué hacer con ellos. Aquí vas a encontrar consejos claros, historias de jóvenes emprendedores como tú y pasos concretos para aplicar hoy mismo. Aprender rápido es una de las habilidades más valiosas que puede tener un emprendedor. Vamos a entrenarla juntos.",
    capitulos: [
      {
        titulo: "Define una meta clara",
        texto:
          'El primer error al aprender algo nuevo es querer abarcarlo todo. Decir "quiero aprender marketing" o "quiero aprender a vender" suena bien, pero no te dice qué hacer mañana. Una meta clara se puede medir y tiene un resultado que puedes ver. Por ejemplo: "publicar diez videos cortos que expliquen mi producto en treinta días" o "hacer mi primera hoja de cálculo con ingresos y gastos del mes". Cuando la meta es concreta, sabes exactamente qué estudiar y qué puedes dejar para después. También es más fácil notar tu avance, y eso te da ganas de seguir.\n\nValentina, de Medellín, vende aretes hechos a mano. Quería "aprender fotografía" y se perdió entre tutoriales de cámaras profesionales que no tenía. Luego cambió su meta a "tomar doce fotos de producto con el celular que se vean profesionales". De repente solo necesitaba aprender tres cosas: luz natural, fondos simples y encuadre. En dos semanas tenía fotos nuevas y sus ventas por Instagram subieron porque los clientes por fin veían bien los detalles de sus aretes.',
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe en una frase lo que quieres aprender este mes.\n2. Conviértelo en un resultado que puedas mostrar o contar, con un número.\n3. Ponle fecha límite: treinta días desde hoy.\n4. Pega esa meta en un lugar donde la veas todos los días, como el fondo de pantalla de tu celular.",
      },
      {
        titulo: "Practica desde el día uno",
        texto:
          "Mucha gente pasa semanas leyendo y viendo videos antes de atreverse a intentar algo. El problema es que lo que solo lees se olvida rápido. La práctica es lo que convierte la información en habilidad. Aprende un poquito, úsalo enseguida y fíjate qué salió bien y qué no. Cada intento te muestra exactamente qué te falta, mucho mejor que cualquier lista de temas. Equivocarte en la práctica no es fracasar: es la forma más rápida de descubrir lo que todavía no entiendes.\n\nMateo, de Guadalajara, quería aprender a editar videos para su emprendimiento de tenis personalizados. En lugar de ver un curso completo de diez horas, vio un video de quince minutos sobre cortes básicos y esa misma tarde editó un clip de treinta segundos de su proceso de pintura. Quedó regular, pero notó que le faltaba poner música y textos. Al día siguiente aprendió solo eso y lo aplicó. Al final de la semana ya tenía cinco videos publicados y uno de ellos le trajo tres pedidos.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige una mini parte de tu meta que puedas practicar en veinte minutos.\n2. Busca una sola explicación corta sobre esa parte, no diez.\n3. Hazlo de inmediato, aunque el resultado no quede perfecto.\n4. Anota en una libreta una cosa que salió bien y una que quieres mejorar mañana.",
      },
      {
        titulo: "Busca quién te corrija",
        texto:
          "Cuando aprendes solo, es fácil repetir el mismo error durante semanas sin darte cuenta. Por eso necesitas a alguien que mire lo que haces y te diga qué mejorar. No tiene que ser un experto famoso: puede ser un profesor, un familiar que trabaje en el tema, otro emprendedor un poco más adelante que tú o incluso tus clientes. Una corrección a tiempo te ahorra mucho esfuerzo. Lo importante es pedir comentarios concretos y recibirlos sin ofenderte, porque cada crítica es un atajo hacia tu meta.\n\nSofía, de Lima, empezó a vender galletas decoradas y quería aprender a calcular sus precios. Hizo sus cuentas sola y creía que ganaba bien. Se las mostró a su tía, que tiene una panadería, y en cinco minutos su tía notó que Sofía no estaba contando el gas, las bolsas ni las cintas. En realidad casi no ganaba nada. Con esa corrección ajustó sus precios y empezó a tener ganancia de verdad. Sin esa conversación habría seguido trabajando gratis durante meses.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          'Pasos para hoy:\n1. Haz una lista de tres personas que sepan un poco más que tú sobre lo que estás aprendiendo.\n2. Escríbele a una por WhatsApp y pregúntale si puede revisar tu trabajo durante diez minutos.\n3. Prepara una pregunta específica, como "¿qué cambiarías primero?".\n4. Anota sus comentarios y aplica al menos uno esta misma semana.',
      },
      {
        titulo: "Repasa y enseña",
        texto:
          "Aprender algo una vez no basta: el cerebro olvida lo que no repasa. La buena noticia es que repasar no tiene que ser aburrido. Una de las formas más poderosas de fijar lo que aprendes es enseñarlo. Cuando intentas explicarle algo a otra persona, descubres enseguida qué partes entiendes bien y cuáles no tienes claras. Si puedes explicarlo con palabras sencillas, lo entendiste. Si te trabas, ya sabes qué repasar. Al final de cada semana dedica un rato a explicar lo aprendido.\n\nSantiago, de Bogotá, estaba aprendiendo a usar una hoja de cálculo para controlar las ventas de su emprendimiento de stickers. Cada domingo le explicaba a su hermano menor lo que había aprendido esa semana: cómo sumar columnas, cómo hacer una tabla de gastos y cómo ver la ganancia del mes. Al principio se enredaba, pero con cada explicación lo hacía mejor. Después grabó un video corto explicando su método y lo compartió en TikTok. Otros emprendedores le escribieron para preguntarle, y así encontró hasta nuevos clientes.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe en cinco líneas lo más importante que aprendiste esta semana.\n2. Explícaselo a un amigo, familiar o compañero en menos de cinco minutos.\n3. Fíjate en qué parte te trabaste y repásala.\n4. Si te animas, grábalo en un video corto para tus redes.",
      },
      {
        titulo: "Organiza tus 30 días",
        texto:
          "Una meta sin plan se queda en buena intención. Para aprender en treinta días necesitas dividir el camino en partes pequeñas. Piensa en cuatro semanas: la primera para lo básico, la segunda para practicar más en serio, la tercera para corregir y mejorar, y la cuarta para mostrar tu resultado. Luego reparte cada semana en tareas cortas de veinte o treinta minutos. Así cada día sabes exactamente qué hacer y no pierdes tiempo pensando por dónde empezar. Un plan sencillo en papel vale más que uno perfecto que nunca escribes.\n\nCamila, de Quito, quería aprender a hacer cuadernos artesanales para vender en su colegio. Dibujó un calendario de treinta casillas en una hoja. La primera semana aprendió a doblar y coser hojas; la segunda hizo un cuaderno diario; la tercera le pidió opiniones a sus compañeras y mejoró las tapas; la cuarta preparó diez cuadernos para su primera venta. Cada día tachaba una casilla y eso la motivaba a seguir. Al terminar el mes vendió todos los cuadernos en dos días.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Dibuja un calendario de treinta días en una hoja o en tu celular.\n2. Escribe un objetivo para cada una de las cuatro semanas.\n3. Llena cada día con una tarea de máximo treinta minutos.\n4. Tacha cada casilla al terminar y celebra cada semana completa.",
      },
      {
        titulo: "Usa recursos gratis con inteligencia",
        texto:
          "Hoy tienes acceso a una cantidad enorme de información gratis: videos, artículos, cursos en línea, podcasts y bibliotecas. El reto no es encontrar recursos, sino escoger bien y no perderte. Elige pocas fuentes confiables y quédate con ellas durante tu mes de aprendizaje. Antes de ver un video, pregúntate si te ayuda con la tarea de hoy. Si no, guárdalo para después. Aprender no es acumular contenido, es usarlo. También aprovecha a las personas: muchas veces una conversación de diez minutos vale más que una hora de videos.\n\nAndrés, de Cali, quería aprender a diseñar logos para ofrecer ese servicio a pequeños negocios de su barrio. Al principio guardaba cientos de publicaciones y videos, pero no aplicaba nada. Luego decidió quedarse con un solo canal de videos de diseño, una aplicación gratuita y un libro de la biblioteca del colegio. Cada día veía un tema y diseñaba un logo de práctica. Al final del mes tenía un portafolio de quince logos y consiguió sus dos primeros clientes: una panadería y una peluquería.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Busca y elige máximo tres recursos gratuitos sobre tu tema.\n2. Borra o archiva los videos guardados que no vas a usar este mes.\n3. Antes de consumir algo, pregúntate qué tarea de hoy resuelve.\n4. Visita la biblioteca de tu colegio o ciudad y pregunta qué tienen sobre tu tema.",
      },
      {
        titulo: "Vence la pereza y la distracción",
        texto:
          "Todos tenemos días en que no queremos estudiar. El celular vibra, aparece un video entretenido y, sin darte cuenta, pasó una hora. No necesitas fuerza de voluntad infinita; necesitas un sistema que te ayude. Estudia siempre a la misma hora para que se vuelva costumbre. Deja el celular en otro lugar o en modo avión mientras practicas. Usa bloques cortos de veinticinco minutos con cinco de descanso. Y cuando no tengas ganas, comprométete solo a empezar: casi siempre, una vez que empiezas, sigues.\n\nLucía, de Montevideo, estaba aprendiendo a hacer jabones artesanales, pero cada vez que se sentaba a leer recetas terminaba en las redes sociales. Decidió dejar el celular en la cocina mientras estudiaba en su cuarto, de cuatro a cuatro y media, todos los días. También le pidió a una amiga que le preguntara cada noche si había cumplido. Las primeras dos semanas le costó, pero luego se volvió parte de su rutina. A los treinta días ya había hecho cuatro tandas de jabón y empezó a venderlos en ferias.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige una hora fija del día para aprender y escríbela en tu agenda.\n2. Pon el celular lejos o en modo avión durante ese tiempo.\n3. Trabaja veinticinco minutos y descansa cinco.\n4. Busca un compañero que te pregunte cada día si cumpliste.",
      },
      {
        titulo: "Mide tu avance y celebra",
        texto:
          "Cuando aprendes algo nuevo es fácil sentir que no avanzas, sobre todo en los días difíciles. Por eso es importante medir tu progreso. Guarda pruebas de lo que haces: la primera foto, el primer video, la primera cuenta. Compáralas con lo que haces semanas después y verás cuánto has mejorado. Medir no es para presionarte, sino para darte cuenta de lo que ya lograste. Y cada vez que cumplas una meta pequeña, celébralo. Celebrar le dice a tu cerebro que vale la pena seguir.\n\nDiego, de Santiago de Chile, aprendió a vender por mensajes para su emprendimiento de llaveros. El primer día anotó cuántas personas le respondían de cada diez mensajes: solo una. Cada semana probaba una forma nueva de escribir y volvía a contar. A la cuarta semana le respondían cuatro de cada diez. Ver ese número subir lo motivó muchísimo. Para celebrar cada semana cumplida, se compraba un helado con parte de sus ganancias. Al final del mes, sus ventas se habían duplicado.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige un número que muestre tu avance, como ventas, videos publicados o minutos practicados.\n2. Anota cómo estás hoy, aunque sea en cero.\n3. Guarda una muestra de tu trabajo de hoy para compararla dentro de un mes.\n4. Decide un premio pequeño para cuando completes tu primera semana.",
      },
    ],
    cierre:
      "Llegaste al final, y eso ya dice mucho de ti. Ahora tienes un método completo: define una meta clara, organiza tus treinta días, practica desde el primer día, busca quién te corrija, usa pocos recursos bien elegidos, protege tu tiempo de las distracciones, enseña lo que aprendes y mide tu avance. Con este sistema puedes aprender ventas, diseño, cuentas, redes sociales o lo que tu emprendimiento necesite. Recuerda que nadie nace sabiendo: los emprendedores que más avanzan son los que aprenden más rápido.\n\nTu reto: hoy mismo escribe tu meta de aprendizaje para los próximos treinta días, dibuja tu calendario y dedica los primeros veinte minutos a practicar. Dentro de un mes, mira hacia atrás y cuéntale a alguien todo lo que aprendiste.",
  },
  {
    clave: "marketing-instagram",
    temaId: "marketing",
    titulo: "Instagram para tu emprendimiento",
    subtitulo: "Publica con intención y consigue clientes",
    autor: "Dani Social",
    introduccion:
      "Cuando abrí la cuenta de Instagram de mi primer emprendimiento, publicaba lo que se me ocurría, cuando me acordaba. Tenía algunos likes de amigos y familiares, pero casi nadie me compraba. Pensaba que el problema era que necesitaba más seguidores. Con el tiempo entendí que el problema era otro: no estaba publicando con intención. Cuando empecé a planear qué decir, a quién y para qué, mi cuenta se convirtió en mi mejor vendedora.\n\nEn este ebook te comparto todo lo que aprendí para usar Instagram como una vitrina que vende, no solo como un álbum de fotos bonitas. Vas a aprender a armar un perfil que explique tu negocio, a planear tus publicaciones, a hacer reels sencillos con tu celular y a convertir conversaciones en ventas. Cada capítulo trae un consejo, la historia de un joven emprendedor y pasos para aplicar hoy. No necesitas miles de seguidores para empezar a vender: necesitas los seguidores correctos y un plan.",
    capitulos: [
      {
        titulo: "Un perfil que explica",
        texto:
          'Cuando alguien entra a tu perfil por primera vez, tienes unos pocos segundos para que entienda qué haces. Si no lo entiende, se va. Por eso tu biografía debe responder tres preguntas: qué vendes, para quién es y cómo se compra. Usa una foto de perfil clara, como tu logo o tu producto estrella. Escoge un nombre fácil de buscar. Y pon el enlace a tu WhatsApp o a tu catálogo para que comprar sea muy sencillo. Usa las historias destacadas como un menú: productos, precios, opiniones de clientes y envíos.\n\nMariana, de Barranquilla, vende pulseras de mostacillas. Su biografía decía solo "Amo crear" y una carita feliz. Mucha gente la seguía, pero casi nadie preguntaba precios. La cambió por "Pulseras hechas a mano para regalar · Envíos en Barranquilla · Pide por WhatsApp" y agregó el enlace directo. También creó destacadas de catálogo y de clientes felices. En la primera semana recibió el doble de mensajes, y lo mejor: llegaban preguntando por una pulsera específica, listos para comprar.',
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Lee tu biografía como si fueras un desconocido y pregúntate si se entiende qué vendes.\n2. Reescríbela con qué vendes, para quién y cómo comprar.\n3. Agrega el enlace a tu WhatsApp o catálogo.\n4. Crea al menos dos historias destacadas: productos y opiniones de clientes.",
      },
      {
        titulo: "Tres tipos de publicación",
        texto:
          "Si solo publicas fotos de tu producto con el precio, tu cuenta parece un catálogo y la gente se aburre. Si solo publicas cosas personales, no saben qué vendes. El equilibrio está en alternar tres tipos de publicación. Primero, mostrar: tu producto, cómo se usa y sus detalles. Segundo, enseñar: consejos útiles relacionados con tu tema que le sirvan a tu cliente aunque no compre. Tercero, contar: tu historia, tu proceso, por qué empezaste. Así la gente te conoce, aprende contigo y, cuando confía, compra.\n\nTomás, de Rosario, tiene un emprendimiento de plantas suculentas. Al principio solo subía fotos de macetas con precio. Luego empezó a alternar: un día mostraba una suculenta nueva, otro día enseñaba cuánto regarlas en verano y otro contaba cómo empezó cultivando en el balcón de su abuela. Sus consejos de riego se compartían mucho y le llegaban seguidores nuevos. Cuando esas personas veían sus plantas, ya confiaban en él. Sus ventas mensuales crecieron sin gastar en publicidad.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Revisa tus últimas nueve publicaciones y clasifícalas: mostrar, enseñar o contar.\n2. Fíjate cuál tipo te falta más.\n3. Escribe tres ideas de publicación, una de cada tipo.\n4. Publica hoy la que corresponde al tipo que menos has usado.",
      },
      {
        titulo: "Reels sencillos",
        texto:
          'Los videos cortos son la forma más fácil de llegar a personas que todavía no te siguen. Muchos emprendedores no los hacen porque creen que necesitan una cámara profesional o saber editar como expertos. No es así. Lo más importante es la buena luz, un sonido claro y una idea simple. Funcionan muy bien tres formatos: el proceso de cómo haces tu producto, el antes y después, y las respuestas a preguntas frecuentes. Engancha en los primeros dos segundos mostrando lo más interesante, y termina diciendo qué hacer: escribir, guardar o comprar.\n\nIsabella, de San José, hace velas aromáticas. Grabó con su celular, junto a una ventana, el proceso de verter la cera de colores en un frasco. No habló, solo puso música tranquila y un texto que decía "Así nace tu vela favorita". El reel llegó a miles de personas que no la seguían. Al final escribió "Pídela por mensaje". Esa semana vendió todas las velas que tenía y abrió una lista de espera para la siguiente tanda.',
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escoge uno de los tres formatos: proceso, antes y después o pregunta frecuente.\n2. Busca el lugar con mejor luz natural de tu casa.\n3. Graba un video de diez a veinte segundos con tu celular.\n4. Agrega un texto al inicio que enganche y uno al final que diga qué hacer.",
      },
      {
        titulo: "Habla con tu comunidad",
        texto:
          "Instagram es una red social, y lo social significa conversar. Las personas compran a marcas que sienten cercanas, que responden, que las tratan como personas y no como números. Responde los comentarios y mensajes rápido, idealmente el mismo día. Haz preguntas en tus publicaciones y usa encuestas en historias para que tus seguidores participen. Agradece cuando alguien comparte tu contenido. Y cuando un cliente te mande una foto usando tu producto, pídele permiso y compártela: eso es la mejor recomendación que puedes tener.\n\nJuan Pablo, de Puebla, vende gorras bordadas. Notó que respondía los mensajes dos o tres días después y muchos clientes ya habían comprado en otro lado. Decidió revisar sus mensajes cada tarde al salir del colegio. También empezó a usar encuestas en historias para que sus seguidores votaran por el próximo diseño. La gente se emocionaba al ver ganar su opción y luego compraba esa gorra. Sus clientes empezaron a mandarle fotos, y él las compartía con un gracias. Su comunidad creció muy unida.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Responde todos los comentarios y mensajes que tengas pendientes.\n2. Fija un momento del día para revisar tu cuenta, por ejemplo después del almuerzo.\n3. Sube una historia con una encuesta sobre tu producto.\n4. Pídele a un cliente feliz una foto con tu producto para compartirla.",
      },
      {
        titulo: "Planea tu contenido de la semana",
        texto:
          "Publicar cuando te acuerdas hace que tu cuenta se vea abandonada unos días y llena otros. La constancia genera confianza: tus seguidores saben que estás activo y el algoritmo te muestra a más personas. La solución es planear. Dedica un rato a la semana para decidir qué vas a publicar cada día, preparar las fotos y escribir los textos. No tienes que publicar todos los días; es mejor tres veces por semana de forma constante que siete un mes y nada el siguiente. Ten también una lista de ideas para los días sin inspiración.\n\nGabriela, de Asunción, vende tortas en frasco. Antes publicaba de forma desordenada y se estresaba pensando qué subir. Ahora, cada domingo por la tarde, se sienta treinta minutos con una libreta. Decide tres publicaciones y cinco historias para la semana, toma todas las fotos de una vez con buena luz y escribe los textos. Durante la semana solo tiene que publicar. Su cuenta se ve ordenada, ella está más tranquila y sus clientes ya saben que los miércoles muestra el sabor nuevo.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige cuántas veces a la semana vas a publicar y qué días.\n2. Haz una tabla con los días y escribe qué tipo de publicación va en cada uno.\n3. Toma de una vez las fotos o videos de toda la semana.\n4. Escribe una lista de diez ideas de respaldo para los días sin inspiración.",
      },
      {
        titulo: "Fotos que venden con tu celular",
        texto:
          "En Instagram la gente no puede tocar tu producto, así que la foto tiene que hacer ese trabajo. Una foto oscura o borrosa hace que un buen producto parezca de mala calidad. No necesitas equipo caro: con tu celular y algunos trucos puedes lograr fotos que antojen. Usa luz natural cerca de una ventana y evita el flash. Escoge fondos sencillos, como una cartulina blanca, una mesa de madera o una tela lisa. Limpia el lente antes de tomar la foto. Muestra el producto completo, un detalle de cerca y una foto del producto en uso.\n\nEmiliano, de Cochabamba, vende billeteras de cuero hechas por su familia. Sus fotos eran sobre la cama, con luz amarilla del bombillo, y no se notaba la calidad del cuero. Un sábado probó junto a la ventana, sobre una tabla de madera, y tomó tres fotos de cada billetera: completa, de cerca a la costura y en la mano de su primo. La diferencia fue enorme. Varios seguidores le comentaron que no sabían que eran tan bonitas y ese mes vendió casi el doble.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Busca el lugar con mejor luz natural de tu casa y la hora en que entra más luz.\n2. Consigue un fondo sencillo: cartulina, madera o tela lisa.\n3. Limpia el lente y toma tres fotos de tu producto: completo, detalle y en uso.\n4. Compara las fotos nuevas con las antiguas y reemplaza las peores.",
      },
      {
        titulo: "Textos que invitan a comprar",
        texto:
          'Una buena foto atrae la mirada, pero el texto es lo que convence. Muchos emprendedores escriben solo el precio o una frase corta y pierden la oportunidad de vender. Empieza con una primera línea que llame la atención, porque es lo único que se ve sin abrir el texto. Luego explica el beneficio: no solo qué es tu producto, sino qué problema resuelve o qué sensación da. Agrega detalles útiles como tamaños, colores o tiempos de entrega. Y termina siempre con una invitación clara: "escríbenos", "guarda esta publicación" o "pide el tuyo por WhatsApp".\n\nRenata, de Arequipa, vende agendas decoradas. Antes escribía "Agenda 2027, disponible". Cambió sus textos por algo como "¿Siempre se te olvidan las tareas? Esta agenda tiene espacio para cada materia, stickers para marcar exámenes y una página para tus metas del mes. Disponible en tres colores. Escríbeme y te la llevo al colegio". La gente empezó a comentar "yo necesito una" y a etiquetar a sus amigas. Sus mensajes de pedido aumentaron mucho en pocas semanas.',
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige tu próxima publicación de producto.\n2. Escribe una primera línea con una pregunta o una frase que despierte curiosidad.\n3. Explica en dos frases qué problema resuelve tu producto.\n4. Cierra con una invitación clara a escribirte o comprar.",
      },
      {
        titulo: "Mide lo que funciona",
        texto:
          "Si conviertes tu cuenta en cuenta profesional, Instagram te muestra estadísticas gratuitas de cada publicación: cuántas personas la vieron, cuántas la guardaron, la compartieron o visitaron tu perfil. No te obsesiones con los likes; los números más importantes son los guardados, los compartidos y los mensajes que recibes, porque muestran interés real. Revisa tus estadísticas una vez por semana y busca patrones: qué tipo de contenido funciona mejor, qué días y a qué hora. Luego haz más de lo que funciona y menos de lo que no.\n\nSebastián, de Valparaíso, hace ilustraciones personalizadas de mascotas. Creía que lo que más gustaba eran sus fotos de ilustraciones terminadas. Al revisar sus estadísticas descubrió que los reels donde mostraba el proceso de dibujo se compartían cinco veces más y le traían más mensajes. También notó que sus seguidores estaban más activos los domingos por la noche. Empezó a publicar procesos ese día y su número de pedidos creció tanto que tuvo que organizar una lista de espera.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Cambia tu cuenta a profesional si todavía no lo es.\n2. Revisa tus últimas diez publicaciones y anota guardados, compartidos y mensajes.\n3. Identifica las dos publicaciones que mejor funcionaron y por qué.\n4. Planea dos publicaciones nuevas parecidas para esta semana.",
      },
    ],
    cierre:
      "Ahora tienes todo para que Instagram trabaje para tu emprendimiento: un perfil que explica qué vendes, tres tipos de publicación para que la gente te conozca y confíe, reels sencillos, fotos que antojan, textos que invitan a comprar, un plan semanal, conversaciones cercanas con tu comunidad y estadísticas para saber qué funciona. No necesitas hacerlo todo perfecto desde el primer día. Lo importante es empezar, ser constante y mejorar un poco cada semana.\n\nTu reto: planea tus próximas nueve publicaciones, mezclando mostrar, enseñar y contar. Míralas juntas antes de subirlas para ver cómo se ve tu perfil, y publica la primera hoy mismo.",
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
