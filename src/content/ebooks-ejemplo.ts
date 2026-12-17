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
      "Cuando empecé a ayudar a pequeños negocios, me di cuenta de algo: muchos tenían productos buenísimos, pero nadie los recordaba. Vendían una vez y luego el cliente se olvidaba de su nombre, de su perfil y hasta de dónde había comprado. No era un problema de calidad, era un problema de marca. Una marca no es solo un logo bonito: es lo que la gente siente y recuerda cuando piensa en ti, en tu forma de atender y en tu manera de hablar.\n\nEn este ebook vamos a construir tu marca paso a paso, sin gastar mucho dinero y sin necesidad de ser diseñador. Vas a elegir un nombre que funcione, unos colores que te representen, una voz propia y una historia que conecte. Cada capítulo trae un consejo claro, el ejemplo de un emprendedor joven como tú y pasos que puedes hacer hoy mismo. Toma un cuaderno, porque al final vas a tener tu propia guía de marca.",
    capitulos: [
      {
        titulo: "Un nombre corto",
        texto:
          "El nombre es lo primero que la gente conoce de tu negocio, así que tiene que ser fácil de decir, de escribir y de buscar. Si alguien lo escucha en una conversación y no sabe cómo escribirlo, ya perdiste un cliente. Los mejores nombres son cortos, de una o dos palabras, y dan una pista de lo que haces o de cómo te quieres sentir. Evita letras raras, números difíciles o palabras en otro idioma que tus clientes no pronuncian bien. Antes de enamorarte de un nombre, revisa que esté libre en Instagram, TikTok y WhatsApp Business, y que nadie cerca de ti lo esté usando.\n\nValentina, de Bucaramanga, empezó vendiendo aretes hechos a mano con el nombre “Accesorios y Detalles Valentina Creaciones”. Era tan largo que nadie lo recordaba y en Instagram aparecía cortado. Probó con cinco opciones más cortas y se las dijo en voz alta a diez amigas. La que todas recordaron al día siguiente fue “Brillito”. La revisó en redes, estaba libre, y en dos meses la gente empezó a etiquetarla sin que ella lo pidiera.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe una lista de diez nombres posibles, sin juzgarlos todavía.\n2. Tacha los que tengan más de dos palabras o sean difíciles de escribir.\n3. Busca los que quedan en Instagram y TikTok para ver si están libres.\n4. Dile tus tres favoritos a cinco personas y pregúntales al día siguiente cuál recuerdan.",
      },
      {
        titulo: "Tus colores",
        texto:
          "Los colores comunican antes que las palabras. Un verde suave transmite calma y naturaleza, un rojo da energía y urgencia, un negro con dorado se siente elegante y un amarillo se ve alegre y juvenil. Escoge dos o tres colores principales que vayan con lo que quieres que la gente sienta y úsalos siempre igual: en tus publicaciones, tus empaques, tus etiquetas y hasta en tu foto de perfil. Si cambias de colores cada semana, la gente no te reconoce cuando aparece tu publicación en su pantalla. Guarda el código exacto de cada color para no improvisar.\n\nMateo, de Arequipa, vende granola casera. Al principio cada publicación tenía colores distintos según el filtro del día. Un amigo le preguntó si eran tres negocios diferentes. Mateo eligió un café claro, un verde oliva y un blanco crema, porque quería que su granola se sintiera natural y casera. Cambió sus etiquetas, su perfil y sus historias. Ahora sus clientes le dicen que reconocen sus publicaciones antes de leer el nombre, y eso le trae pedidos sin pagar publicidad.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe tres emociones que quieres que tu marca transmita.\n2. Elige dos o tres colores que vayan con esas emociones.\n3. Guarda el código de cada color en las notas de tu celular.\n4. Cambia tu foto de perfil y tu próxima publicación usando solo esos colores.",
      },
      {
        titulo: "Tu forma de hablar",
        texto:
          "Tu marca también tiene una voz, y se nota en cada mensaje, cada descripción y cada respuesta por WhatsApp. Puede ser cercana como una amiga, divertida y llena de chistes, o seria y profesional. Ninguna es mejor que otra; lo importante es que vaya con tus clientes y que sea siempre la misma. Escribe tres palabras que describan cómo habla tu marca, por ejemplo “alegre, clara y cálida”, y antes de publicar algo pregúntate si suena así. Decide también qué palabras nunca usarías y si tratas a la gente de tú o de usted.\n\nSofía, de Guadalajara, hace galletas decoradas para cumpleaños. Respondía a veces con muchos emojis y a veces con frases muy formales, según su ánimo. Sus clientas no sabían qué esperar. Decidió que su marca sería “dulce, divertida y atenta”. Creó saludos fijos como “¡Hola! Qué emoción que celebres con nosotras” y una despedida con su emoji favorito. Ahora sus mensajes se sienten de la misma persona siempre, y varias clientas le dicen que escribirle es lo más bonito del pedido.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe tres palabras que describan la voz de tu marca.\n2. Decide si tratas a tus clientes de tú o de usted.\n3. Crea un saludo y una despedida fijos para WhatsApp.\n4. Reescribe la descripción de tu perfil para que suene con esa voz.",
      },
      {
        titulo: "Sé constante",
        texto:
          "La gente reconoce una marca cuando la ve repetida muchas veces de la misma forma. Por eso la constancia vale más que la perfección. Mismos colores, mismo tono, misma calidad y misma frecuencia en todo lo que haces. Si un día publicas con un estilo elegante y al otro con uno infantil, confundes a tus clientes. Lo mismo pasa con tu producto: si una vez lo entregas impecable y la siguiente llega descuidado, tu marca pierde fuerza. Ser constante no es aburrido; es lo que hace que la gente confíe en ti y te recomiende.\n\nAndrés, de Cuenca, vende camisetas estampadas. Publicaba diez veces una semana y luego desaparecía un mes. Cuando volvía, sus seguidores ya lo habían olvidado. Decidió publicar solo tres veces por semana, siempre lunes, miércoles y viernes, con el mismo estilo de foto y el mismo fondo gris. También empacó todas sus camisetas con la misma bolsa y una nota escrita a mano. Tres meses después, sus seguidores esperaban sus publicaciones y sus ventas se volvieron más estables.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Decide cuántas veces por semana vas a publicar y qué días.\n2. Elige un mismo fondo o estilo para las fotos de tus productos.\n3. Define cómo empacas cada pedido para que siempre sea igual.\n4. Anota en un calendario tus publicaciones de las próximas dos semanas.",
      },
      {
        titulo: "Tu logo sencillo",
        texto:
          "No necesitas pagar mucho por un logo para empezar. Un buen logo es sencillo, se entiende en tamaño pequeño y funciona en blanco y negro. Piensa en tu foto de perfil: se ve del tamaño de una uña, así que un dibujo lleno de detalles se vuelve una mancha. Muchas marcas fuertes usan solo su nombre con una letra bonita o un símbolo simple. Puedes hacerlo tú mismo en una aplicación gratuita de diseño, usando tus colores y una o dos tipografías. Lo importante es que lo uses siempre igual y no lo cambies cada mes.\n\nDaniela, de Santiago, tiene un emprendimiento de velas aromáticas. Su primer logo tenía flores, una vela, su nombre completo y una frase, y en el perfil no se leía nada. Lo simplificó: dejó solo la palabra “Lumi” con una letra redonda y una pequeña llama encima de la i. Lo hizo en una tarde con una aplicación gratuita. Ahora lo pone en sus etiquetas, sus historias y sus stickers, y la gente lo reconoce incluso cuando lo ve en pequeño.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Mira los logos de cinco marcas que te gusten y anota qué tienen en común.\n2. Dibuja en papel tres versiones sencillas de tu logo.\n3. Pasa tu favorita a una aplicación gratuita usando tus colores.\n4. Pruébalo como foto de perfil y revisa que se entienda en tamaño pequeño.",
      },
      {
        titulo: "Tu historia de marca",
        texto:
          "Las personas no compran solo productos, compran historias. Contar por qué empezaste, qué te inspiró y qué quieres lograr hace que tus clientes sientan que te conocen y que apoyarte vale la pena. Tu historia no tiene que ser dramática; basta con que sea verdadera. Quizás empezaste porque tu abuela te enseñó a cocinar, porque no encontrabas algo que necesitabas o porque querías ayudar a tu familia. Escríbela en pocas líneas, con palabras sencillas, y compártela en tu perfil, en tus publicaciones fijadas y cuando alguien te pregunte quién eres.\n\nJulián, de Montevideo, vende salsas picantes. Durante meses solo publicaba fotos de frascos y precios. Un día grabó un video contando que la receta era de su abuelo, que la preparaba los domingos para toda la familia, y que él quería que más gente probara ese sabor. Ese video tuvo más comentarios que todas sus publicaciones juntas. Muchos clientes nuevos le escribieron diciendo que compraban porque les recordaba a su propia familia.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe en cinco líneas por qué empezaste tu negocio.\n2. Agrega qué te hace diferente y qué sueñas lograr con tu marca.\n3. Resume tu historia en una frase corta para tu perfil.\n4. Graba un video de un minuto contando tu historia y publícalo como fijado.",
      },
      {
        titulo: "La experiencia del cliente",
        texto:
          "Tu marca no está solo en tus redes; está en cada momento en que un cliente tiene contacto contigo. Cómo respondes un mensaje, cuánto tardas, cómo llega el pedido, qué pasa si algo sale mal. Todo eso forma la imagen que la gente tiene de ti. Una buena experiencia hace que el cliente vuelva y te recomiende; una mala puede borrar todo lo que construiste con tu logo y tus colores. Piensa en tres detalles pequeños que puedes cuidar, como una nota de agradecimiento, un empaque bonito o un mensaje después de la entrega.\n\nIsabella, de Quito, vende ropa de segunda mano en buen estado. Notó que muchas clientas compraban una vez y no volvían. Empezó a enviar cada prenda doblada con papel de seda, una tarjeta escrita a mano con el nombre de la clienta y un pequeño dulce. Dos días después de la entrega, les escribía para preguntar si les había quedado bien. En pocas semanas, sus clientas empezaron a subir fotos de los paquetes y a etiquetarla, y la mitad volvió a comprar.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe cada paso que vive un cliente, desde que te escribe hasta que recibe.\n2. Marca el paso donde crees que la experiencia es más débil.\n3. Elige un detalle pequeño y barato para mejorar ese paso.\n4. Aplícalo en tus próximos tres pedidos y pregunta a tus clientes qué les pareció.",
      },
      {
        titulo: "Tu manual de marca",
        texto:
          "Cuando ya tienes nombre, colores, voz, logo e historia, es momento de juntarlo todo en un manual de marca. No tiene que ser un documento largo ni profesional; puede ser una sola página o una nota en tu celular. Este manual te ayuda a no improvisar y a que cualquier persona que te ayude, como un hermano, una amiga o un socio, haga las cosas igual que tú. Incluye tus colores con sus códigos, tu logo, tus tipografías, tus tres palabras de voz, tu historia corta y los detalles de tu experiencia de cliente.\n\nSamuel, de Asunción, vende jugos naturales con su prima. Cada uno publicaba a su manera y los clientes notaban la diferencia. Se sentaron una tarde y armaron una página con sus colores, su logo, su forma de saludar, los días de publicación y cómo empacar cada pedido. La pegaron en la pared de la cocina y la guardaron en el celular. Desde entonces, no importa quién responda o quién publique, la marca se ve y se siente igual.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Abre una nota en tu celular y titúlala “Mi marca”.\n2. Escribe tu nombre, tus colores con códigos y tus tres palabras de voz.\n3. Agrega tu logo, tu historia corta y tus detalles de atención.\n4. Comparte el manual con quien te ayude y revísalo cada tres meses.",
      },
    ],
    cierre:
      "Ahora sabes que una marca se construye con decisiones pequeñas y repetidas: un nombre fácil de recordar, unos colores que transmiten lo que sientes, una voz propia, un logo sencillo, una historia verdadera y una experiencia que haga sonreír a tus clientes. No necesitas un gran presupuesto, necesitas claridad y constancia. Cada publicación, cada mensaje y cada paquete es una oportunidad para que la gente te recuerde. Tu reto: esta semana arma tu manual de marca de una página y aplica todo lo que escribiste en tus próximas cinco publicaciones y en tus próximos tres pedidos.",
  },
  {
    clave: "marketing-tiktok",
    temaId: "marketing",
    titulo: "Haz videos que vendan en TikTok",
    subtitulo: "Ideas fáciles para grabar con tu celular",
    autor: "Tommy Clips",
    introduccion:
      "La primera vez que grabé un video para vender, lo borré diez veces antes de publicarlo. Me daba pena mi voz, mi cara y hasta el fondo de mi cuarto. Cuando por fin lo subí, no fue perfecto, pero esa misma noche me escribieron tres personas preguntando por el producto. Ahí entendí que un video de quince segundos, bien pensado, puede traerte más clientes que un mes entero de publicaciones con fotos.\n\nEn este ebook te voy a mostrar cómo hacer videos que vendan en TikTok usando solo tu celular, sin equipos caros y sin miedo a la cámara. Vas a aprender a enganchar desde el primer segundo, a mostrar tu proceso, a usar tendencias con inteligencia, a editar rápido y a medir qué funciona. Cada capítulo tiene un consejo, la historia de un emprendedor joven y pasos para aplicar hoy. Prepara tu celular, que vamos a grabar.",
    capitulos: [
      {
        titulo: "Engancha en 2 segundos",
        texto:
          "En TikTok la gente decide en uno o dos segundos si se queda viendo tu video o sigue de largo. Por eso el inicio es la parte más importante. Empieza con algo que despierte curiosidad: una pregunta directa, un resultado sorprendente, un error común o una frase que haga pensar “¿y eso cómo?”. Evita arrancar con saludos largos como “hola, bienvenidos a mi cuenta”, porque en ese tiempo ya te pasaron. Pon también un texto grande en pantalla en los primeros segundos, ya que mucha gente ve los videos sin sonido.\n\nCamila, de Medellín, vende cuadernos personalizados. Sus primeros videos empezaban mostrándola sentada y saludando, y casi nadie llegaba al final. Cambió el inicio por una frase en pantalla: “Así convierto un cuaderno aburrido en uno que nadie quiere soltar”, mientras mostraba de una vez el antes y el después. Ese video tuvo cinco veces más vistas que los anteriores y le llegaron pedidos de otras ciudades. Desde entonces, siempre graba primero el final más llamativo y lo pone al inicio.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Mira diez videos que te atrapen y anota cómo empiezan.\n2. Escribe cinco frases de inicio para tu producto, tipo pregunta o sorpresa.\n3. Graba un video donde lo más llamativo aparezca en el primer segundo.\n4. Agrega un texto grande en pantalla con tu frase de inicio.",
      },
      {
        titulo: "Muestra el proceso",
        texto:
          "A la gente le encanta ver cómo se hacen las cosas. Un video de tus manos preparando, cosiendo, pintando o empacando genera confianza, porque muestra que detrás del producto hay trabajo real y cuidado. Además, los videos de proceso son relajantes y la gente los ve hasta el final, lo que ayuda a que TikTok los muestre a más personas. No necesitas hablar mucho: graba desde arriba o de lado, acelera las partes lentas y termina mostrando el resultado terminado. Lo cotidiano para ti puede ser fascinante para otros.\n\nDiego, de Lima, hace llaveros de resina. Pensaba que su proceso era aburrido porque lo hacía todos los días. Un día puso el celular sobre unos libros, grabó cómo mezclaba los colores y vertía la resina, y lo aceleró con una canción tranquila. El video terminaba con el llavero brillando a la luz. Fue su primer video con miles de vistas, y en los comentarios la gente preguntaba cómo hacer un pedido con su nombre. Ahora publica un video de proceso cada semana.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige una parte de tu proceso que se vea bonita en video.\n2. Busca un lugar con buena luz natural y un fondo limpio.\n3. Apoya el celular fijo y graba el proceso completo de principio a fin.\n4. Acelera las partes lentas y termina mostrando el producto listo.",
      },
      {
        titulo: "Usa tendencias con cabeza",
        texto:
          "Las tendencias son sonidos, formatos o retos que mucha gente está usando al mismo tiempo, y pueden darle a tu video un empujón de vistas. Pero una tendencia sola no vende; lo que vende es cómo la conectas con tu producto. Antes de usar una, pregúntate si tiene sentido para tu negocio y si tus clientes la van a entender. Aprovecha el sonido o el formato, pero ponle tu toque: tu producto, tu humor, tu historia. La tendencia atrae miradas, pero es tu producto el que convence. Y no copies todo lo que sale; elige bien.\n\nLucía, de Córdoba, vende accesorios para mascotas. Vio que estaba de moda un sonido donde la gente mostraba “lo que pedí y lo que llegó”. En vez de copiarlo igual, lo adaptó: mostró a su perro con cara seria y luego feliz con un collar nuevo de su tienda. El video fue gracioso, la gente lo compartió y muchos preguntaron por el collar. Aprendió que no se trata de seguir todas las tendencias, sino de escoger las que encajan con su marca.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Entra a la sección de tendencias y guarda tres sonidos o formatos populares.\n2. Piensa cómo cada uno podría mostrar tu producto o tu día a día.\n3. Elige el que mejor encaje con tu marca y escribe tu idea en una línea.\n4. Grábalo hoy mismo, antes de que la tendencia pase.",
      },
      {
        titulo: "Pide la acción",
        texto:
          "Un video puede tener muchas vistas y no traer ninguna venta si no le dices a la gente qué hacer después. Por eso, al final de cada video, invita a una acción concreta: “escríbeme por WhatsApp”, “mira el enlace de mi perfil”, “comenta QUIERO y te paso el precio” o “guárdalo para cuando lo necesites”. Dilo con tu voz y escríbelo en pantalla. Usa una sola invitación por video para no confundir. Sin invitación no hay venta, porque la mayoría de las personas no va a buscar cómo comprarte por su cuenta.\n\nSebastián, de Barranquilla, vende gorras bordadas. Sus videos tenían buenas vistas, pero casi nadie le escribía. Un amigo le dijo que nunca explicaba cómo comprar. En el siguiente video terminó diciendo: “Comenta tu equipo favorito y te muestro cómo quedaría bordada”. Recibió más de cien comentarios, respondió a cada uno con un mensaje y cerró veinte ventas esa semana. Ahora todos sus videos terminan con una invitación clara.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe tres frases cortas para pedir una acción al final de tus videos.\n2. Asegúrate de que el enlace de tu perfil lleve a tu WhatsApp o catálogo.\n3. Agrega una invitación clara, con voz y texto, a tu próximo video.\n4. Responde todos los comentarios del video con un mensaje amable.",
      },
      {
        titulo: "Graba con lo que tienes",
        texto:
          "No necesitas una cámara profesional ni luces caras para hacer buenos videos. Tu celular es suficiente si cuidas tres cosas: la luz, el sonido y la estabilidad. La mejor luz es la natural, frente a una ventana durante el día. Para el sonido, graba en un lugar sin ruido o habla cerca del celular. Y para que la imagen no tiemble, apoya el celular en una pila de libros, un vaso o un trípode barato. Limpia también el lente antes de grabar; parece obvio, pero cambia mucho la calidad.\n\nMariana, de Cochabamba, vende postres en vaso. Creía que sus videos se veían mal porque su celular era viejo. Una prima le mostró que el problema era la luz amarilla de la cocina en la noche. Mariana empezó a grabar a media mañana junto a la ventana, con el celular apoyado en una caja y un mantel blanco de fondo. Con el mismo celular, sus postres se veían mucho más ricos, y la gente empezó a pedirle por mensaje directo después de cada video.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Limpia el lente de tu celular con un paño suave.\n2. Busca la ventana de tu casa con mejor luz y prueba a qué hora entra más.\n3. Arma un soporte con libros, una caja o lo que tengas a la mano.\n4. Graba un video corto de prueba y compáralo con uno anterior.",
      },
      {
        titulo: "Edita rápido y simple",
        texto:
          "Editar no tiene que tomarte horas. Un buen video para vender es corto, directo y sin partes muertas. Corta los silencios, los momentos en que te equivocas y todo lo que no aporte. Usa la edición de la misma aplicación o una gratuita para agregar textos, subtítulos y música. Los subtítulos son clave, porque muchas personas ven los videos sin sonido. Mantén pocos efectos y una letra fácil de leer. Si tu video dura quince o treinta segundos y cada segundo tiene algo, la gente lo verá hasta el final.\n\nTomás, de Rosario, repara bicicletas y vende repuestos. Sus videos duraban tres minutos porque no quería cortar nada. Casi nadie los veía completos. Aprendió a editar en la misma aplicación: dejó solo las partes donde se veía el antes, el arreglo rápido y el después, y le agregó subtítulos con las palabras clave. Sus videos bajaron a veinte segundos y empezaron a llegar mensajes de vecinos que querían arreglar sus bicicletas ese mismo fin de semana.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Toma un video que ya tengas grabado y míralo completo.\n2. Corta todos los silencios y partes que no muestran nada nuevo.\n3. Agrega subtítulos y un texto de inicio que enganche.\n4. Revisa que dure menos de treinta segundos antes de publicarlo.",
      },
      {
        titulo: "Publica con constancia",
        texto:
          "Un video viral es emocionante, pero lo que construye un negocio es la constancia. Cuando publicas con frecuencia, TikTok entiende de qué trata tu cuenta y la muestra a personas interesadas. Además, tus seguidores se acostumbran a verte y empiezan a confiar en ti. No necesitas publicar tres veces al día; basta con un ritmo que puedas mantener, como tres o cuatro videos por semana. Una buena idea es grabar varios videos en un mismo día y dejarlos listos para publicarlos durante la semana.\n\nGabriela, de San José, vende plantas pequeñas en macetas pintadas. Publicaba solo cuando tenía ganas, y su cuenta crecía muy lento. Decidió dedicar los domingos en la tarde a grabar cuatro videos: uno de proceso, uno de consejos para cuidar plantas, uno de un pedido empacado y uno respondiendo una pregunta. Los publicaba lunes, miércoles, viernes y sábado. En dos meses triplicó sus seguidores y tuvo pedidos todas las semanas sin falta.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Decide cuántos videos por semana puedes publicar sin estresarte.\n2. Escribe una lista de diez ideas de videos para tu negocio.\n3. Elige un día para grabar varios videos seguidos.\n4. Anota en tu calendario qué video publicas cada día de la semana.",
      },
      {
        titulo: "Mide y mejora",
        texto:
          "Cada video te da pistas sobre lo que le gusta a tu público. Revisa las estadísticas de tu cuenta: cuántas vistas tuvo, cuánto tiempo lo vieron, cuántos comentarios, guardados y mensajes llegaron. No te fijes solo en las vistas; un video con pocas vistas pero muchos mensajes de compra vale más que uno viral sin ventas. Compara tus videos cada semana, identifica cuáles funcionaron mejor y haz más de ese estilo. Mejorar poco a poco, video tras video, es la forma más segura de vender más.\n\nFelipe, de Valparaíso, vende figuras impresas en 3D. Hacía videos de todo tipo sin saber cuáles funcionaban. Empezó a anotar en una tabla las vistas, comentarios y mensajes de cada video. Descubrió que los videos donde mostraba figuras de personajes que la gente pedía en comentarios tenían muchas más ventas. Dejó de hacer los videos que no funcionaban y se enfocó en responder pedidos con videos. En un mes, sus ventas crecieron más que en todo el semestre anterior.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Abre las estadísticas de tus últimos cinco videos.\n2. Anota en una tabla vistas, comentarios, guardados y mensajes de cada uno.\n3. Marca el video que trajo más mensajes o ventas y piensa por qué.\n4. Graba hoy un video nuevo con el mismo estilo del que mejor funcionó.",
      },
    ],
    cierre:
      "Ya tienes todo lo que necesitas para vender con videos: un inicio que engancha en dos segundos, videos de proceso que generan confianza, tendencias usadas con cabeza, una invitación clara a comprar, buena luz con tu propio celular, una edición rápida, constancia al publicar y la costumbre de medir para mejorar. No esperes a que todo quede perfecto, porque el mejor video es el que publicas. Cada video te enseña algo nuevo. Tu reto: esta semana graba y publica tres videos de tu negocio, uno de proceso, uno con una tendencia y uno con una invitación clara, y revisa cuál te trajo más mensajes.",
  },
  {
    clave: "personal-miedo",
    temaId: "personal",
    titulo: "Supera el miedo a empezar",
    subtitulo: "Da el primer paso aunque tiemble la voz",
    autor: "Ana Brava",
    introduccion:
      "Hola, soy Ana. Durante mucho tiempo tuve una idea guardada en un cuaderno: vender separadores de libros pintados a mano. La tenía lista, pero cada vez que pensaba en mostrarla me temblaban las manos. ¿Y si nadie compraba? ¿Y si mis compañeros se reían? Pasé casi un año esperando sentirme segura, y ese día nunca llegó. Lo que sí llegó fue el día en que decidí empezar con miedo, y descubrí que el miedo no desaparece antes de actuar: se hace pequeño después de actuar.\n\nEste ebook es el que me habría gustado leer en ese momento. No te voy a decir que dejes de tener miedo, porque eso no funciona. Te voy a mostrar cómo caminar con él, paso a paso, con pruebas pequeñas, errores que enseñan y personas que suman. Cada capítulo trae un consejo, la historia de alguien como tú y tareas concretas para hoy. Vamos juntos.",
    capitulos: [
      {
        titulo: "Ponle nombre al miedo",
        texto:
          "El miedo más fuerte es el que no tiene forma. Cuando solo sientes un nudo en el estómago, tu cabeza imagina el peor escenario posible y lo hace enorme. Por eso el primer paso es escribir exactamente qué te da miedo: que nadie compre, que se burlen en el colegio, perder los ahorros, decepcionar a tu familia. Un miedo escrito se vuelve más pequeño, porque deja de ser una nube y se convierte en una frase que puedes mirar, analizar y responder. Al lado de cada miedo escribe qué es lo peor que podría pasar de verdad y qué harías si pasara. Casi siempre descubrirás que tienes un plan.\n\nCamila, de Medellín, quería vender aretes de arcilla, pero llevaba meses sin publicar nada. Una noche escribió su lista: «Miedo a que mis amigas digan que son feos», «Miedo a gastar mis 50.000 pesos y no recuperarlos». Al lado anotó: «Si dicen que son feos, pregunto qué cambiarían» y «Si no vendo, uso los aretes de regalo de cumpleaños». Al leer la lista se dio cuenta de que ninguno de sus miedos era una tragedia. Esa misma semana publicó su primera foto y vendió tres pares.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Toma una hoja y escribe la frase «Me da miedo que…» y complétala al menos cinco veces.\n2. Al lado de cada miedo escribe qué es lo peor que podría pasar de verdad.\n3. Escribe qué harías si eso pasara: una acción concreta, no un sentimiento.\n4. Tacha el miedo que ahora te parezca más pequeño y guarda la hoja para releerla en un mes.",
      },
      {
        titulo: "Haz una prueba pequeña",
        texto:
          "No tienes que apostar todo de una vez. Una de las mejores formas de vencer el miedo es reducir el tamaño del riesgo. En lugar de comprar mucho material, abrir una tienda en línea y lanzar diez productos, haz una sola prueba: vende un solo producto, publica una sola foto u ofrece tu servicio a una sola persona. Una prueba pequeña tiene dos ventajas. Si sale mal, pierdes poco. Y si sale bien, ganas algo que vale más que el dinero: la prueba de que sí puedes. Piensa en tu idea como un experimento de ciencias: no buscas la perfección, buscas información.\n\nMateo, de Guadalajara, soñaba con vender salsas picantes caseras, pero le daba pánico invertir en frascos y etiquetas. Decidió hacer una prueba mínima: preparó seis frascos con lo que había en la cocina y los ofreció por WhatsApp a sus vecinos. Vendió cinco y regaló uno a cambio de una opinión sincera. Dos personas le dijeron que la salsa estaba demasiado picante para niños. Con esa información creó una versión suave. Su miedo era perder dinero; terminó ganando clientes y una receta mejor.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe la versión más pequeña posible de tu idea: un producto, un servicio o una publicación.\n2. Calcula cuánto te cuesta esa prueba y verifica que puedes perder ese dinero sin problema.\n3. Elige a cinco personas a quienes ofrecérsela esta semana.\n4. Ponle fecha a tu prueba en el calendario y cuéntale a alguien que lo vas a hacer.",
      },
      {
        titulo: "Aprende del error",
        texto:
          "Muchos jóvenes no empiezan porque piensan que equivocarse es fracasar. Pero en el emprendimiento el error es parte del camino, como las caídas cuando aprendes a montar bicicleta. La diferencia entre quien avanza y quien se rinde no está en cuántos errores comete, sino en lo que hace con ellos. Cada vez que algo salga mal, cambia la pregunta «¿por qué me pasa esto?» por «¿qué aprendí y qué haré distinto?». Así el error deja de ser una herida y se convierte en una pista. Lleva un registro de tus errores: con el tiempo verás que ese cuaderno es tu mejor maestro.\n\nValentina, de Quito, organizó su primera venta de galletas en la feria del colegio. Hizo cien galletas y solo vendió treinta. Lloró un rato, y luego se sentó a analizar. Descubrió tres cosas: su mesa estaba en una esquina donde casi nadie pasaba, no tenía un letrero con precios y las galletas grandes eran caras para sus compañeros. En la siguiente feria pidió un lugar cerca de la entrada, hizo un cartel colorido y preparó galletas pequeñas más baratas. Vendió todo en dos horas.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Piensa en algo que te haya salido mal recientemente, aunque no sea de negocios.\n2. Escribe tres cosas concretas que aprendiste de esa experiencia.\n3. Elige una de esas lecciones y decide cómo la vas a aplicar en tu próximo intento.\n4. Crea una sección en tu cuaderno llamada «Lo que aprendí» y anota allí cada error nuevo.",
      },
      {
        titulo: "Rodéate de gente que suma",
        texto:
          "Las personas con las que pasas tu tiempo influyen en cómo te sientes con tus ideas. Si cada vez que cuentas tu proyecto alguien te responde «eso no va a funcionar», el miedo crece. En cambio, cuando estás cerca de personas que también están creando algo, el ánimo se contagia. No se trata de alejarte de quienes te quieren, sino de buscar también a quienes entienden lo que haces. Pueden ser compañeros con proyectos, un profesor que te apoye, un grupo de emprendedores jóvenes o un familiar que crea en ti. Y si alguna vez el miedo o la presión se sienten demasiado grandes, habla con un adulto de confianza: pedir ayuda es una muestra de valentía.\n\nTomás, de Rosario, diseñaba stickers, pero sus amigos del barrio se burlaban un poco de su idea. Un día encontró en el colegio a otros tres estudiantes con proyectos: una chica que hacía pulseras, otro que reparaba celulares y otra que daba clases de inglés. Empezaron a reunirse los viernes para contarse avances y dudas. Ese pequeño grupo le dio la confianza para abrir su cuenta de Instagram, y hasta hicieron un combo juntos para el Día del Amor y la Amistad.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Haz una lista de las personas que te animan y de las que te desaniman cuando hablas de tus ideas.\n2. Escríbele hoy a una persona de la primera lista y cuéntale en qué estás trabajando.\n3. Busca a alguien de tu colegio o barrio que también tenga un proyecto y propónle hablar.\n4. Identifica a un adulto de confianza con quien puedas hablar si te sientes muy presionado.",
      },
      {
        titulo: "Actúa antes de sentirte listo",
        texto:
          "Esperar a sentirte completamente seguro antes de empezar es como esperar a que todos los semáforos estén en verde para salir de casa: nunca vas a salir. La confianza no llega antes de actuar, llega después. Cada pequeña acción que realizas le demuestra a tu cerebro que eres capaz, y así la seguridad va creciendo. Una técnica útil es la regla de los cinco segundos: cuando sientas el impulso de hacer algo que te da miedo, cuenta hacia atrás 5, 4, 3, 2, 1 y muévete antes de que tu mente invente excusas. No esperes el momento perfecto; crea el momento con una acción concreta.\n\nIsabella, de Lima, quería ofrecer clases de matemáticas a niños de primaria. Llevaba semanas diciendo «cuando tenga un buen material, empiezo». Un domingo decidió aplicar la regla de los cinco segundos: contó hasta uno y le escribió a su vecina, que tenía dos hijos. Le ofreció una clase de prueba gratis. La clase no fue perfecta, pero los niños se divirtieron y la vecina la contrató dos veces por semana. El material lo fue armando sobre la marcha.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe una acción que llevas tiempo posponiendo porque «todavía no estás listo».\n2. Divide esa acción en un primer paso que tome menos de diez minutos.\n3. Usa la regla de los cinco segundos y haz ese primer paso hoy mismo.\n4. Anota cómo te sentiste antes y después de hacerlo para comparar.",
      },
      {
        titulo: "Cambia lo que te dices",
        texto:
          "Todos tenemos una voz interior que comenta lo que hacemos. A veces esa voz es amable, pero muchas veces es dura: «no eres bueno para esto», «vas a hacer el ridículo», «otros lo hacen mejor». Esa voz no siempre dice la verdad; solo repite miedos. La buena noticia es que puedes entrenarla. Cuando notes un pensamiento negativo, pregúntate: «¿le diría esto a mi mejor amigo?». Si la respuesta es no, reescríbelo como lo harías para alguien que quieres. No se trata de mentirte, sino de hablarte con justicia. Cambiar «no sé hacer esto» por «todavía estoy aprendiendo» transforma tu energía.\n\nSebastián, de Bogotá, quería vender camisetas con diseños propios, pero cada vez que dibujaba pensaba: «esto es horrible, nadie lo va a usar». Su prima le sugirió anotar esos pensamientos y reescribirlos. «Esto es horrible» se convirtió en «este diseño puede mejorar si cambio los colores». «Nadie lo va a usar» se volvió «voy a preguntarles a cinco personas qué opinan». Con esas nuevas frases se animó a mostrar sus diseños, y su primera tanda de diez camisetas se agotó en el colegio.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Durante el día, anota tres pensamientos negativos que tengas sobre tu proyecto.\n2. Pregúntate si le dirías esas frases a tu mejor amigo.\n3. Reescribe cada frase de forma justa y amable, empezando con «todavía» o «puedo mejorar».\n4. Pega tu frase favorita en un lugar visible, como el espejo o la pantalla del celular.",
      },
      {
        titulo: "Celebra cada avance",
        texto:
          "Cuando tienes miedo, es fácil fijarte solo en lo que falta y olvidar lo que ya lograste. Por eso es importante celebrar los avances, incluso los pequeños: publicar tu primera foto, hablar con tu primer cliente, recibir tu primer pago o simplemente atreverte a preguntar. Celebrar no significa hacer una fiesta; significa reconocer tu esfuerzo. Cada celebración le enseña a tu cerebro que avanzar se siente bien, y eso te da ganas de seguir. Además, cuando lleguen días difíciles, podrás mirar atrás y ver todo lo que ya superaste. Esa lista de logros será tu mejor medicina contra el miedo.\n\nDaniela, de Santiago, empezó a vender plantas suculentas en macetas recicladas. Al principio se frustraba porque vendía poco. Su mamá le regaló un frasco de vidrio y le propuso algo: cada vez que lograra algo, escribiría en un papelito qué fue y lo metería en el frasco. «Primera venta», «una clienta volvió a comprar», «hablé en la radio del colegio». Tres meses después, el frasco estaba lleno. Un día que se sintió desanimada, leyó todos los papelitos y recuperó las ganas de seguir.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Consigue un frasco, una caja o una página de tu cuaderno para guardar tus logros.\n2. Escribe al menos tres avances que hayas tenido en el último mes, por pequeños que sean.\n3. Decide una forma sencilla de celebrar, como tu postre favorito o una tarde libre.\n4. Comparte uno de tus logros con alguien que te apoye.",
      },
      {
        titulo: "Convierte el miedo en hábito de valentía",
        texto:
          "La valentía no es un rasgo con el que unos nacen y otros no; es un músculo que se entrena. Cada vez que haces algo que te da un poco de miedo, ese músculo se fortalece. Por eso conviene crear un hábito: proponte hacer una cosa pequeña cada semana que te saque de tu zona cómoda. Puede ser preguntar un precio a un proveedor, grabar un video para TikTok, hablar en clase o pedir una opinión sincera. Al principio costará, pero con el tiempo notarás que lo que antes te paralizaba ahora te parece normal. Así, poco a poco, el miedo deja de mandar en tus decisiones.\n\nAndrés, de Montevideo, era muy tímido y quería vender sus pulseras tejidas en una feria de emprendedores. Se inventó un reto: «Una cosa valiente por semana». La primera semana subió una historia mostrando su cara. La segunda le escribió a una tienda del barrio. La tercera grabó un video explicando cómo tejía. Después de dos meses se presentó en la feria y habló con decenas de personas. Todavía sentía nervios, pero ya sabía que podía con ellos.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Haz una lista de diez acciones pequeñas relacionadas con tu proyecto que te den un poco de miedo.\n2. Ordénalas de la más fácil a la más difícil.\n3. Elige la más fácil y comprométete a hacerla esta semana.\n4. Marca en tu calendario un día fijo de cada semana para tu «acción valiente».",
      },
    ],
    cierre:
      "Llegaste al final, y eso ya dice mucho de ti. Ahora sabes que el miedo no se va antes de empezar: se encoge cuando le pones nombre, cuando haces pruebas pequeñas, cuando aprendes de los errores y cuando te rodeas de gente que suma. Sabes que puedes actuar antes de sentirte listo, hablarte con amabilidad, celebrar cada avance y entrenar tu valentía como un músculo. Si en algún momento todo se siente demasiado pesado, recuerda que hablar con un adulto de confianza también es avanzar. Tu reto: elige hoy el paso más pequeño que puedes dar en tu proyecto, cuéntaselo a alguien y dalo antes de dormir.",
  },
  {
    clave: "personal-tiempo",
    temaId: "personal",
    titulo: "Organiza tu tiempo: estudio y negocio",
    subtitulo: "Cumple con todo sin enloquecer",
    autor: "Pipe Agenda",
    introduccion:
      "Hola, soy Pipe. Cuando estaba en décimo grado empecé a vender audífonos y cargadores a mis compañeros. Al principio todo era emoción, pero en pocas semanas me vi atrasado en tareas, respondiendo mensajes de clientes a medianoche y durmiendo poco. Pensé que tenía que elegir entre estudiar y emprender. Un profesor me dijo algo que me cambió la cabeza: «No te falta tiempo, te falta saber a dónde se va». Tenía razón.\n\nEn este ebook te comparto lo que aprendí para cumplir con el colegio, sacar adelante mi negocio y todavía tener tiempo para descansar y ver a mis amigos. No necesitas aplicaciones costosas ni ser una persona perfecta. Necesitas mirar tu semana con honestidad, armar bloques, elegir lo importante y aprender a decir no. Cada capítulo trae un consejo, la historia de alguien como tú y pasos para aplicar hoy mismo.",
    capitulos: [
      {
        titulo: "Mira tu semana",
        texto:
          "No puedes organizar lo que no conoces. Antes de hacer horarios bonitos, necesitas saber en qué se te va el tiempo de verdad. Durante tres días, anota cada hora qué estuviste haciendo: clases, tareas, trabajo del negocio, transporte, comidas, celular, descanso. No te juzgues ni cambies nada todavía; solo observa. Al final suma las horas por categoría. Casi todos se sorprenden: muchas veces se van dos, tres o hasta cuatro horas diarias en redes sociales sin darnos cuenta. Ese tiempo escondido es tu mina de oro. No se trata de eliminar el celular, sino de decidir conscientemente cuánto tiempo le das.\n\nJuliana, de Cali, vendía postres por encargo y sentía que nunca le alcanzaba el día. Decidió registrar su tiempo en una tabla en su cuaderno durante tres días. Al sumar, descubrió que pasaba casi tres horas diarias viendo videos en TikTok, la mayoría en ratos sueltos de diez o quince minutos. Decidió recuperar una de esas horas para su negocio: la usó para planear pedidos y responder mensajes. En dos semanas pudo atender más clientes sin dejar de lado sus tareas.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Dibuja una tabla con las horas del día desde que te despiertas hasta que te duermes.\n2. Durante tres días, anota cada hora qué estuviste haciendo, sin cambiar tus hábitos.\n3. Suma las horas por categoría: estudio, negocio, celular, descanso y otros.\n4. Elige una hora que quieras recuperar y escribe para qué la vas a usar.",
      },
      {
        titulo: "Bloques fijos",
        texto:
          "Una vez sabes a dónde va tu tiempo, el siguiente paso es darle un lugar a cada cosa importante. La técnica de los bloques consiste en reservar espacios fijos en tu semana para estudiar, para tu negocio y para descansar. Trata esos bloques como citas que no puedes cancelar, igual que una clase o una cita médica. Cuando cada actividad tiene su espacio, dejas de pensar todo el tiempo en lo que te falta, porque sabes que ya tiene un momento reservado. Empieza con bloques realistas: es mejor una hora diaria cumplida que cuatro horas que nunca respetas. Y no olvides bloquear también tu descanso.\n\nSamuel, de Asunción, reparaba bicicletas los fines de semana y estudiaba en la semana, pero todo se le mezclaba. Armó un horario sencillo: de lunes a jueves, de 3 a 5 de la tarde, tareas; de 5 a 6, responder clientes y pedir repuestos; los sábados en la mañana, reparaciones; los domingos, descanso total. Al principio le costó respetar los bloques, pero en un mes sus notas mejoraron y sus clientes notaron que respondía más rápido y con más orden.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe las tres áreas principales de tu semana: estudio, negocio y descanso.\n2. Decide cuántas horas realistas le puedes dar a cada una por semana.\n3. Ubica esos bloques en un horario semanal, con días y horas fijas.\n4. Pon alarmas en tu celular para el inicio de cada bloque durante la próxima semana.",
      },
      {
        titulo: "Lo importante primero",
        texto:
          "No todas las tareas valen lo mismo. Hay tareas urgentes que parecen importantes, como responder un mensaje, y tareas importantes que no gritan, como estudiar para un examen o mejorar tu producto. Si no eliges, lo urgente siempre gana. Por eso, cada mañana o la noche anterior, escoge las tres tareas que más importan para ese día. Hazlas primero, cuando tienes más energía. Si terminas esas tres, el día fue un éxito, aunque queden otras pendientes. Este método te quita la sensación de estar corriendo detrás de todo y te da claridad sobre qué es lo que de verdad mueve tu vida.\n\nMariana, de Barranquilla, vendía accesorios para el cabello por Instagram. Cada día tenía una lista de veinte pendientes y terminaba agotada sin avanzar. Probó el método de las tres tareas: cada noche escribía en una nota adhesiva lo más importante para el día siguiente, por ejemplo «estudiar biología», «tomar fotos de los nuevos moños» y «enviar dos pedidos». Al terminar esas tres, lo demás era un bonus. Se sintió más tranquila y, por primera vez, terminó la semana sin atrasos.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Esta noche, haz una lista de todo lo que tienes pendiente.\n2. De esa lista, elige solo tres tareas que más importen para mañana.\n3. Escríbelas en una nota y pégala donde la veas al despertar.\n4. Mañana, haz esas tres tareas antes de revisar redes sociales.",
      },
      {
        titulo: "Aprende a decir no",
        texto:
          "Cada vez que dices sí a algo, le estás diciendo no a otra cosa. Si aceptas todos los planes, todos los favores y todos los pedidos, al final no te queda tiempo para tus metas. Decir no no te hace mala persona; te hace una persona clara. Puedes decirlo con respeto y sin dar mil explicaciones: «Gracias por invitarme, pero esta semana estoy enfocado en mis exámenes». También aplica en tu negocio: no todos los pedidos te convienen si te obligan a trasnochar o a descuidar el colegio. Aprender a decir no es una de las habilidades más valiosas que puedes desarrollar.\n\nFelipe, de San José, hacía diseños de logos para pequeños negocios. Como le daba pena rechazar, aceptaba todos los trabajos, incluso los que le pedían para el día siguiente. Terminó durmiendo cuatro horas y reprobando un examen. Habló con su tía, quien le ayudó a fijar reglas: máximo dos encargos por semana y siempre con tres días de plazo. La primera vez que dijo no le dio miedo, pero el cliente aceptó esperar. Ahora trabaja más tranquilo y cobra mejor.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe tres compromisos o actividades que te quitan tiempo y no te acercan a tus metas.\n2. Prepara una frase amable para decir no, por ejemplo: «Gracias, pero esta vez no puedo».\n3. Define un límite para tu negocio, como cuántos pedidos aceptas por semana.\n4. Practica decir no al menos una vez esta semana y anota cómo te fue.",
      },
      {
        titulo: "Usa una sola agenda",
        texto:
          "Tener tareas anotadas en el cuaderno, recordatorios en el celular, mensajes guardados en WhatsApp y pendientes en la cabeza es la receta perfecta para olvidar cosas. Tu mente no está hecha para recordar todo; está hecha para pensar. Por eso necesitas un solo lugar donde escribir todos tus compromisos: entregas del colegio, pedidos de clientes, citas y planes. Puede ser una agenda de papel, una libreta o el calendario del celular, lo que te resulte más cómodo. Lo importante es que sea una sola y que la revises todos los días. Así dejas de vivir con la angustia de «se me está olvidando algo».\n\nGabriela, de Cochabamba, vendía tortas en porciones a la salida del colegio y también llevaba encargos para cumpleaños. Un día olvidó un pedido grande porque lo tenía anotado en un chat que se perdió entre muchos otros. Muy apenada, decidió usar una sola libreta para todo: tareas, pedidos y fechas importantes. Cada noche la revisaba durante cinco minutos. Desde entonces no ha vuelto a olvidar un encargo y sus clientes la recomiendan por cumplida.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige tu agenda única: una libreta, una agenda de papel o el calendario del celular.\n2. Pasa a esa agenda todos los pendientes que tienes regados en otros lugares.\n3. Anota las fechas de entrega del colegio y los pedidos del negocio de este mes.\n4. Decide un momento fijo de cada día para revisarla durante cinco minutos.",
      },
      {
        titulo: "Vence la procrastinación",
        texto:
          "Procrastinar es dejar para después lo que sabes que debes hacer ahora. No pasa por ser perezoso; muchas veces pasa porque la tarea parece muy grande, aburrida o difícil. La solución es hacerla más pequeña. Una técnica muy útil es trabajar en tandas cortas: pon un temporizador de veinticinco minutos, concéntrate solo en una tarea con el celular lejos y luego descansa cinco minutos. Repite. Así tu cerebro sabe que el esfuerzo tiene final. Otro truco es empezar por los primeros dos minutos: abre el cuaderno, escribe el título, ordena los materiales. Una vez empiezas, seguir es mucho más fácil.\n\nNicolás, de Arequipa, quería crear un catálogo digital para su negocio de llaveros, pero llevaba tres semanas posponiéndolo. Le parecía una tarea enorme. Un día probó las tandas de veinticinco minutos: en la primera solo eligió las fotos, en la segunda escribió los precios y en la tercera armó el diseño. Para su sorpresa, en una tarde terminó lo que había evitado durante semanas. Ahora usa ese método también para estudiar para sus exámenes.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige una tarea que llevas días posponiendo.\n2. Divídela en partes pequeñas que se puedan hacer en veinticinco minutos.\n3. Pon un temporizador, deja el celular en otra habitación y trabaja en la primera parte.\n4. Descansa cinco minutos y decide si haces otra tanda.",
      },
      {
        titulo: "Descansa sin culpa",
        texto:
          "Muchos jóvenes que emprenden sienten que descansar es perder el tiempo. Pero el descanso es parte del trabajo. Si duermes poco y no paras nunca, te cuesta concentrarte, te enfermas más, te irritas con facilidad y tomas peores decisiones. Dormir bien, hacer ejercicio, ver a tus amigos y tener ratos libres te recarga para rendir mejor en el colegio y en tu negocio. Programa el descanso igual que programas las tareas, y respétalo. Y si sientes que el estrés o el cansancio no se van aunque descanses, conversa con un adulto de confianza: tu bienestar es más importante que cualquier venta.\n\nLaura, de Panamá, tenía un emprendimiento de camisetas pintadas y se quedaba hasta muy tarde terminando pedidos. Empezó a quedarse dormida en clase y a sentirse de mal humor. Su hermano mayor le sugirió una regla: nada de trabajo después de las nueve de la noche y los domingos libres para salir o descansar. Al principio sintió que perdía ventas, pero pronto notó que trabajaba más rápido y con mejor calidad. Sus diseños mejoraron porque llegaba descansada.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Decide una hora límite para dejar de trabajar o estudiar cada noche.\n2. Programa al menos medio día libre a la semana para descansar o compartir.\n3. Elige una actividad que te recargue, como salir a caminar, bailar o leer.\n4. Si te sientes muy estresado, habla hoy con un adulto de confianza.",
      },
      {
        titulo: "Revisa y ajusta cada semana",
        texto:
          "Ningún horario sale perfecto a la primera. Lo importante es revisarlo y mejorarlo con el tiempo. Dedica media hora cada domingo a mirar tu semana: ¿qué funcionó?, ¿qué no cumpliste?, ¿qué te quitó más tiempo del que esperabas? Con esas respuestas ajusta tu plan para la semana siguiente. Quizás descubras que estudias mejor en la mañana, que necesitas más tiempo para los pedidos o que un bloque no tiene sentido. Esta revisión semanal convierte tu organización en un hábito vivo que crece contigo, y te ayuda a llegar a fin de mes con metas cumplidas en vez de pendientes acumulados.\n\nDiego, de Tegucigalpa, vendía jugos naturales en su barrio y estudiaba en la tarde. Cada domingo se sentaba con su agenda y un jugo para revisar la semana. Anotaba tres cosas: lo que salió bien, lo que salió mal y lo que iba a cambiar. Así descubrió que los martes casi no vendía y que esos días podía estudiar más. Movió sus bloques, y en un mes subió sus notas y sus ventas al mismo tiempo. Su revisión de domingo se volvió su momento favorito.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige un día y una hora fija para tu revisión semanal, por ejemplo el domingo en la tarde.\n2. Escribe qué salió bien, qué salió mal y qué te quitó más tiempo esta semana.\n3. Decide un solo cambio para mejorar tu plan de la próxima semana.\n4. Arma tu horario de la semana siguiente con ese cambio incluido.",
      },
    ],
    cierre:
      "Ahora tienes todas las herramientas para estudiar y emprender sin enloquecer. Aprendiste a mirar a dónde se va tu tiempo, a reservar bloques fijos, a elegir lo importante primero y a decir no con respeto. También sabes usar una sola agenda, vencer la procrastinación con tandas cortas, descansar sin culpa y revisar tu semana para mejorar. Recuerda que no se trata de ser perfecto, sino de ser constante y amable contigo. Tu reto: hoy mismo, arma tu horario de la próxima semana con bloques de estudio, negocio y descanso, pégalo donde lo veas todos los días y revísalo el domingo.",
  },
  {
    clave: "viajes-tours",
    temaId: "viajes",
    titulo: "Crea tours en tu ciudad",
    subtitulo: "Muestra tu lugar favorito y cobra por ello",
    autor: "Rafa Andariego",
    introduccion:
      "Cuando empecé a mostrarle mi barrio a unos amigos que venían de visita, me di cuenta de algo: yo caminaba por esas calles todos los días sin ver lo especial que eran. Ellos, en cambio, se emocionaban con cada mural, cada esquina con historia y cada puesto de comida. Ese día entendí que tu ciudad está llena de tesoros que los visitantes quieren conocer, y que alguien que los ame puede convertirlos en una experiencia inolvidable.\n\nEn este ebook te comparto todo lo que aprendí creando mis propios recorridos: cómo elegir la ruta, cómo contar historias que atrapen, cómo cuidar a tu grupo y cómo conseguir tus primeros viajeros sin gastar en publicidad. No necesitas ser guía profesional para empezar; necesitas curiosidad, responsabilidad y ganas de compartir. Si eres menor de edad, hazlo siempre con el permiso y la compañía de un adulto de confianza. Vamos a convertir tu lugar favorito en tu primer negocio.",
    capitulos: [
      {
        titulo: "Elige tu recorrido",
        texto:
          'Un buen tour empieza por una ruta que te emocione a ti. Piensa en un recorrido de dos horas, a pie, con cinco o seis paradas que tengan algo en común: comida típica, historia del barrio, arte urbano, miradores o leyendas. Lo que te apasiona se nota cuando hablas, y esa energía es justo lo que los visitantes pagan por vivir. Evita rutas demasiado largas o con subidas muy fuertes, y elige lugares públicos, concurridos y fáciles de encontrar. Un tema claro también te ayuda a venderlo: no es lo mismo decir "tour por el centro" que "ruta de los murales escondidos".\n\nValentina, de Medellín, tenía dieciséis años y le encantaban los grafitis de su comuna. Con su tía, que la acompañaba en cada salida, diseñó una ruta de seis murales que terminaba en una tienda de helados artesanales. Cronometró el recorrido tres veces hasta dejarlo en hora y media, y anotó en cada parada quién pintó la obra y qué significaba. Su primer grupo fueron cuatro primos que venían de otra ciudad, y salieron tan contentos que le recomendaron el tour a sus amigos.',
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Haz una lista de diez lugares de tu ciudad que te encanten y agrúpalos por tema.\n2. Elige cinco o seis que queden cerca entre sí y dibuja la ruta en un mapa.\n3. Camina la ruta completa con un adulto de confianza y mide cuánto tardas.\n4. Ponle un nombre llamativo a tu tour que diga claramente de qué se trata.",
      },
      {
        titulo: "Cuenta historias",
        texto:
          'Los datos se olvidan a los cinco minutos, pero una buena historia se queda para siempre. La diferencia entre un recorrido aburrido y uno inolvidable está en cómo cuentas lo que ves. En lugar de decir "esta iglesia es de 1890", cuenta quién la construyó, qué problema tuvo o qué secreto guarda. Busca anécdotas curiosas, leyendas del barrio y detalles que nadie nota. Pregúntales a los vecinos mayores, a los dueños de tiendas antiguas y revisa la biblioteca local. Practica tus historias en voz alta hasta que te salgan naturales, sin leer.\n\nMateo, de Cartagena, quería hacer un tour por el centro histórico, pero sentía que solo repetía lo que decía cualquier folleto. Entonces empezó a conversar con los vendedores de dulces y los porteros de las casas antiguas. Así descubrió la historia de un balcón donde, según la leyenda, una pareja se escribía cartas en secreto. Cuando la incluyó en su ruta, los viajeros empezaron a tomarse fotos ahí y a etiquetarlo en Instagram. Sus reseñas siempre mencionaban lo bien que contaba las historias.',
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escoge una parada de tu ruta y busca tres datos curiosos sobre ella.\n2. Conversa con una persona mayor del lugar y pídele una anécdota.\n3. Escribe cada historia en máximo cinco frases, con inicio, sorpresa y final.\n4. Cuéntala en voz alta a alguien de tu familia y pregúntale qué recordó.",
      },
      {
        titulo: "Seguridad ante todo",
        texto:
          "Un grupo seguro es un grupo feliz, y la seguridad es tu responsabilidad como guía. Antes de cada tour revisa la ruta: que no haya obras, calles cerradas o zonas peligrosas a esa hora. Ten un plan si llueve, lleva agua, un pequeño botiquín y el celular cargado. Define un punto de encuentro claro por si alguien se separa y cuenta a tu grupo en cada parada. Si eres menor de edad, nunca guíes solo: un adulto de confianza debe acompañarte siempre y conocer la ruta, los horarios y quiénes son los viajeros.\n\nSofía, de Quito, organizaba recorridos por los miradores de su ciudad junto con su papá. Un día, a mitad del tour, empezó a llover fuerte. Como ya tenía un plan, llevó al grupo a una cafetería techada que había identificado antes, y allí contó las historias que faltaban mientras pasaba el aguacero. Además, siempre pregunta antes si alguien tiene alergias o problemas para caminar. Sus viajeros dicen que se sienten tranquilos con ella, y eso hace que la recomienden sin dudar.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Camina tu ruta a la misma hora del tour y anota cualquier riesgo que veas.\n2. Arma un kit básico con agua, curitas, protector solar y un cargador portátil.\n3. Elige un plan B techado para los días de lluvia.\n4. Habla con el adulto que te acompañará y repasen juntos qué hacer en una emergencia.",
      },
      {
        titulo: "Consigue viajeros",
        texto:
          "El mejor tour del mundo no sirve si nadie sabe que existe. Para conseguir tus primeros viajeros no necesitas pagar publicidad: empieza por las personas que ya conoces y por los lugares donde llegan visitantes. Publica fotos y videos cortos de tu ruta en Instagram y TikTok, muestra lo que se vive en cada parada y explica claramente el precio, la duración y el punto de encuentro. Habla con hostales, cafés y tiendas de artesanías cercanas; muchos agradecen tener una actividad que recomendar a sus clientes. Y al final de cada recorrido, pide una reseña.\n\nAndrés, de Oaxaca, comenzó publicando un video de treinta segundos en TikTok mostrando los puestos de comida de su ruta. Luego visitó, junto con su hermana mayor, tres hostales del barrio y les dejó unas tarjetas sencillas con un código para reservar por WhatsApp. En el primer mes consiguió once viajeros. A cada uno le pidió que escribiera una reseña y que le dejara tomarle una foto para publicarla. Esas opiniones reales le dieron confianza a los siguientes clientes.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Graba un video corto de tu parada más bonita y publícalo con el nombre del tour.\n2. Escribe un mensaje claro con precio, duración, horario y punto de encuentro.\n3. Haz una lista de tres hostales o cafés cercanos para visitarlos con un adulto.\n4. Prepara un mensaje de WhatsApp para pedir reseñas al terminar cada recorrido.",
      },
      {
        titulo: "Ponle precio a tu experiencia",
        texto:
          'Muchos guías nuevos cobran muy poco porque sienten que "solo están caminando". Pero tú estás ofreciendo tiempo, conocimiento, preparación y seguridad. Para fijar tu precio suma tus costos: transporte, degustaciones, agua, materiales impresos y el pago justo por tus horas. Luego mira cuánto cobran otros recorridos parecidos en tu ciudad. Puedes ofrecer un precio de lanzamiento para tus primeros grupos, pero déjalo claro para que luego puedas subirlo. Otra opción es el tour con propina voluntaria, aunque conviene tener un mínimo. Recuerda que un precio claro y bien explicado genera confianza, y que siempre puedes ajustarlo a medida que ganas experiencia y buenas reseñas.\n\nDaniela, de Bogotá, armó un recorrido gastronómico por La Candelaria con tres degustaciones incluidas. Al principio cobraba lo mismo que costaban las comidas y no le quedaba nada. Con ayuda de su mamá hizo una tabla con todos sus gastos y descubrió que perdía dinero si el grupo era pequeño. Entonces fijó un mínimo de cuatro personas y un precio que cubría costos y le dejaba ganancia. Sus clientes no se quejaron: valoraban la experiencia completa y sabían exactamente qué incluía.',
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe todos los gastos de un recorrido, aunque parezcan pequeños.\n2. Decide cuánto quieres ganar por hora de trabajo y súmalo a los costos.\n3. Busca tres tours parecidos y compara sus precios con el tuyo.\n4. Define un número mínimo de personas para que el tour valga la pena.",
      },
      {
        titulo: "Haz que vivan la experiencia",
        texto:
          "Los viajeros no solo quieren escuchar: quieren probar, tocar, participar y llevarse un recuerdo. Un tour memorable involucra los cinco sentidos. Incluye una degustación de un dulce típico, un juego de preguntas entre paradas, una foto grupal en el mejor ángulo o un pequeño taller donde aprendan algo, como una palabra local o un paso de baile. También ayuda tener detalles personalizados: aprender los nombres de todos, preguntar de dónde vienen y adaptar los comentarios a sus intereses. Piensa en tu tour como una pequeña aventura con momentos de sorpresa, y no como una clase. Cuando los viajeros se ríen, prueban y participan, recuerdan cada detalle.\n\nTomás, de Valparaíso, guiaba un recorrido por los cerros y sus escaleras pintadas. Notó que los grupos se cansaban a mitad de camino, así que inventó un reto: en cada parada había un detalle escondido en los murales que debían encontrar. Quien encontraba más ganaba una postal dibujada por él. De repente, las subidas se volvieron divertidas y los viajeros llegaban al final con energía. Muchos le escribían después para contarle que habían enmarcado la postal.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige una parada de tu ruta y piensa cómo hacerla participativa.\n2. Busca un sabor típico económico que puedas incluir como degustación.\n3. Crea un juego corto, como preguntas o buscar detalles escondidos.\n4. Diseña un recuerdo sencillo para regalar al final, como una postal o un mapa.",
      },
      {
        titulo: "Organiza reservas y pagos",
        texto:
          "Cuando empiezan a llegar viajeros, el orden se vuelve clave. Necesitas saber quién viene, cuántos son, cómo contactarlos y si ya pagaron. No hace falta un sistema complicado: una hoja de cálculo o un cuaderno bien llevado es suficiente al principio. Pide nombre, número de WhatsApp, cantidad de personas y alguna condición especial. Envía un mensaje de confirmación el día antes con el punto de encuentro y qué llevar. Para los pagos, acuerda con un adulto de confianza la forma más segura, y nunca pidas datos de tarjetas por chat. Mantener todo por escrito también te protege de malentendidos y te permite ver cuántos viajeros atiendes cada mes.\n\nLuciana, de Lima, perdió dos grupos en su primer mes porque se le olvidaron las fechas que había acordado por chat. Entonces creó una hoja sencilla con columnas de fecha, hora, nombre, teléfono, personas y pago. Además, configuró respuestas rápidas en WhatsApp para confirmar reservas y recordar el tour. Su mamá la ayudaba a revisar los pagos. Desde entonces no ha vuelto a perder un cliente, y los viajeros comentan lo organizada y profesional que se ve.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Crea una hoja con columnas de fecha, nombre, teléfono, personas y pago.\n2. Escribe un mensaje de confirmación con punto de encuentro y qué llevar.\n3. Define con un adulto cómo recibirás los pagos de forma segura.\n4. Programa un recordatorio para escribirle a cada grupo el día anterior.",
      },
      {
        titulo: "Crece con nuevas rutas",
        texto:
          "Cuando tu primer tour funcione, es momento de pensar en crecer. Puedes crear nuevas rutas con temas distintos, ofrecer horarios especiales como recorridos al atardecer o adaptar tu tour para colegios y familias. También puedes invitar a un amigo a guiar contigo para atender más grupos. Escucha a tus viajeros: sus preguntas y comentarios te dirán qué otros recorridos les gustaría hacer. Lo importante es crecer sin perder la calidad ni la seguridad que te hicieron conocido. Antes de lanzar una ruta nueva, pruébala con amigos o familiares, mide los tiempos y revisa la seguridad igual que hiciste con la primera. Crecer paso a paso es mejor que hacerlo todo a la vez.\n\nSamuel, de Guadalajara, empezó con una ruta de comida callejera. Después de varios meses, notó que muchos viajeros le preguntaban por la historia de los mercados antiguos. Creó entonces un segundo tour dedicado a ellos y un tercero nocturno, siempre acompañado de su tío. Más adelante entrenó a su mejor amigo para guiar la ruta original mientras él probaba la nueva. Ahora ofrece tres experiencias distintas y muchos viajeros repiten para conocerlas todas.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Revisa los comentarios de tus viajeros y anota las preguntas más repetidas.\n2. Piensa en dos temas nuevos que podrías convertir en otra ruta.\n3. Diseña una versión especial de tu tour para familias o colegios.\n4. Habla con un amigo de confianza sobre la idea de guiar juntos.",
      },
    ],
    cierre:
      "Ya tienes todo para crear tu propio tour: una ruta que te emociona, historias que atrapan, un plan de seguridad, un precio justo, una experiencia participativa, reservas ordenadas y ideas para crecer. Recuerda que cada gran guía empezó con un primer grupo pequeño y muchos nervios. Lo que hace la diferencia es la pasión por tu ciudad y el cuidado por las personas que te acompañan. Y si eres menor de edad, hazlo siempre con un adulto de confianza a tu lado.\n\nTu reto: este fin de semana haz tu tour de prueba con amigos o familiares, pídeles tres comentarios sinceros y mejora una parada antes de tu primer grupo real.",
  },
  {
    clave: "viajes-ahorro",
    temaId: "viajes",
    titulo: "Viaja barato y bonito",
    subtitulo: "Trucos para conocer más gastando menos",
    autor: "Gabi Mochila",
    introduccion:
      "Durante años pensé que viajar era solo para personas con mucho dinero. Veía fotos de lugares increíbles y me decía que algún día, cuando tuviera un buen sueldo, podría conocerlos. Hasta que un amigo me mostró cómo había recorrido varios pueblos con lo que ahorró en unos meses. Ese día entendí que viajar no depende tanto de cuánto tienes, sino de cómo lo planeas.\n\nEn este ebook te comparto los trucos que he aprendido en mis viajes de mochila: cómo planear con tiempo, dónde dormir barato y seguro, cómo comer rico sin gastar de más, cómo moverte sin pagar fortunas y hasta cómo convertir tus viajes en contenido. Todo es práctico y lo puedes aplicar desde hoy. Si eres menor de edad, recuerda viajar siempre con el permiso y la compañía de un adulto de confianza. Prepara tu mochila, que empezamos a conocer más gastando menos.",
    capitulos: [
      {
        titulo: "Planea con tiempo",
        texto:
          "El secreto número uno para viajar barato es planear con anticipación. Los pasajes de bus y avión suelen subir de precio a medida que se acerca la fecha, y en temporada alta todo cuesta más. Si puedes, viaja en temporada baja, entre semana y lejos de los festivos. Activa alertas de precios en las aplicaciones de viajes para recibir un aviso cuando baje la tarifa. También ayuda ser flexible: a veces cambiar el viaje uno o dos días te ahorra una buena parte del presupuesto. Planear también te da tiempo para ahorrar sin afán y para investigar con calma qué quieres hacer en el destino.\n\nIsabela, de Cali, quería conocer el Eje Cafetero con su familia en vacaciones. En lugar de comprar los pasajes una semana antes, empezó a revisar precios tres meses antes y activó una alerta en su celular. Descubrió que viajar un martes era mucho más barato que un viernes. Con lo que ahorraron en transporte pudieron pagar una visita a una finca cafetera que al principio pensaban que no les alcanzaba. Desde entonces, ella es la encargada de planear los viajes familiares.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige un destino que quieras conocer este año y escribe en qué fechas podrías ir.\n2. Busca cuánto cuesta llegar en temporada alta y en temporada baja.\n3. Activa una alerta de precios para esa ruta en una aplicación de viajes.\n4. Habla con un adulto de confianza para definir juntos fechas flexibles.",
      },
      {
        titulo: "Duerme diferente",
        texto:
          "El alojamiento suele ser uno de los gastos más grandes de un viaje, pero hay muchas alternativas al hotel tradicional. Los hostales tienen habitaciones compartidas o privadas a buen precio y cocina para preparar tus comidas. Las casas de familia te permiten vivir como un local, y el intercambio de casas o el voluntariado a cambio de hospedaje son opciones para viajes más largos. Lo más importante es la seguridad: lee reseñas recientes, revisa la ubicación y, si eres menor de edad, hospédate siempre con un adulto responsable.\n\nJoaquín, de Montevideo, viajó con su hermano mayor a recorrer la costa de su país. En vez de hoteles, eligieron hostales con buenas reseñas y cocina compartida. En uno de ellos conocieron a viajeros de otros países que les recomendaron una playa poco conocida y les enseñaron a preparar una receta típica. Gastaron menos de la mitad de lo que habían calculado y regresaron con amigos nuevos y muchas historias. Joaquín dice que lo mejor del viaje fueron las personas que conoció en esos lugares.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Busca tres opciones de alojamiento distintas al hotel en tu destino.\n2. Lee al menos cinco reseñas recientes de cada una y anota lo bueno y lo malo.\n3. Compara el precio por noche y si incluye cocina o desayuno.\n4. Revisa la ubicación en el mapa con un adulto y elijan la más segura.",
      },
      {
        titulo: "Come como local",
        texto:
          "Comer en las zonas turísticas puede vaciar tu bolsillo en pocos días. La buena noticia es que la comida más rica y auténtica casi siempre está en los mercados y restaurantes de barrio, donde comen los habitantes del lugar. Busca el menú del día o corrientazo, que suele incluir sopa, plato fuerte y bebida a buen precio. Pregunta a los locales dónde comen ellos. Lleva una botella reutilizable para el agua y algunos snacks para no comprar por impulso. Y si tu alojamiento tiene cocina, prepara el desayuno ahí. Comer como local no solo ahorra dinero: también es una de las mejores formas de conocer la cultura de un lugar.\n\nRenata, de Ciudad de México, viajó con sus tíos a Puebla. El primer día almorzaron cerca de la plaza principal y pagaron mucho por una comida normal. Al día siguiente, la señora del hostal les recomendó el mercado del barrio. Allí probaron platos típicos deliciosos por una fracción del precio y conversaron con las cocineras sobre sus recetas. Renata empezó a anotar los lugares en una libreta y, al volver, compartió su guía de comida barata con sus amigos en Instagram.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Busca el mercado principal de tu destino y anota sus horarios.\n2. Investiga tres platos típicos que quieras probar y su precio aproximado.\n3. Calcula cuánto gastarías por día comiendo en mercados y menús del día.\n4. Consigue una botella reutilizable y arma una lista de snacks para el viaje.",
      },
      {
        titulo: "Comparte tu viaje",
        texto:
          'Si te gusta contar tus viajes, puedes convertir esa pasión en contenido que inspire a otros y, con el tiempo, en oportunidades. Crea videos cortos con consejos útiles, como cuánto gastaste, dónde comiste barato o cómo llegaste a un lugar. La clave es aportar información real, no solo fotos bonitas. Algunos negocios locales y marcas apoyan a viajeros que muestran bien sus destinos, con descuentos o colaboraciones. Eso sí: cuida tu privacidad, no publiques tu ubicación en tiempo real y pide permiso antes de grabar a otras personas.\n\nEmiliano, de Asunción, empezó a subir videos a TikTok de sus paseos de fin de semana con su familia, siempre mostrando cuánto habían gastado. Sus videos de "un día en tal pueblo con poco dinero" empezaron a compartirse mucho. Un pequeño hostal le escribió para invitarlo a una noche gratis a cambio de un video honesto. Con ayuda de su papá, que revisaba cada propuesta, aceptó solo las colaboraciones que le parecían serias. Hoy tiene una comunidad que le pide recomendaciones de destinos baratos.',
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige una red social y define de qué tratará tu contenido de viajes.\n2. Graba un video corto con un consejo útil de tu último paseo.\n3. Incluye datos reales: precio, cómo llegar y qué recomiendas.\n4. Revisa la configuración de privacidad y no publiques dónde estás en tiempo real.",
      },
      {
        titulo: "Arma tu presupuesto de viaje",
        texto:
          "Un viaje barato empieza con un presupuesto claro. Antes de salir, escribe cuánto puedes gastar en total y divídelo en categorías: transporte, alojamiento, comida, actividades y un fondo para imprevistos. Investiga los precios reales de tu destino para que tus números no sean inventados. Durante el viaje, anota cada gasto en tu celular; así sabrás cada día cuánto te queda y podrás ajustar. Tener un presupuesto no le quita la diversión al viaje: te da tranquilidad y evita que regreses con deudas. Un presupuesto bien hecho también te ayuda a tomar decisiones rápidas durante el viaje sin sentir culpa por lo que gastas.\n\nMartina, de Santiago, quería viajar con su prima a un pueblo del sur. Hizo una tabla sencilla con cinco categorías y apartó una parte para imprevistos. El segundo día, una excursión costó más de lo que esperaban, pero como tenían ese fondo, no tuvieron que regresar antes. Cada noche revisaban juntas cuánto habían gastado. Al final del viaje les sobró un poco de dinero, que guardaron en la alcancía para su próxima aventura.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe cuánto dinero tienes o podrías ahorrar para tu próximo viaje.\n2. Divide ese total en transporte, alojamiento, comida, actividades e imprevistos.\n3. Investiga los precios reales de cada categoría en tu destino.\n4. Instala una aplicación de notas o una hoja para registrar cada gasto.",
      },
      {
        titulo: "Muévete sin gastar de más",
        texto:
          "El transporte dentro del destino puede salir caro si tomas taxis para todo. Investiga antes cómo funciona el transporte público: buses, metro, cables o bicicletas compartidas. Muchas ciudades tienen tarjetas o pases diarios que salen más baratos. Caminar es gratis y te permite descubrir rincones que no verías desde un carro. Para trayectos largos, los buses nocturnos te ahorran una noche de alojamiento. Eso sí, muévete siempre de día por zonas desconocidas, mantén tus cosas cerca y comparte tu ruta con alguien de confianza. Antes de cada trayecto, confirma horarios y tarifas, porque cambian según el día y la temporada.\n\nFelipe, de La Paz, viajó con sus papás a recorrer varias ciudades. Antes de salir investigó las rutas de bus de cada lugar y guardó los mapas en su celular para usarlos sin internet. En una de las ciudades compraron un pase de transporte de tres días que les permitió moverse sin límite. El resto lo recorrieron a pie, descubriendo plazas y miradores que no aparecían en las guías. Al final calcularon que habían gastado tres veces menos que si hubieran usado taxi.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Investiga qué opciones de transporte público tiene tu destino.\n2. Busca si existe un pase diario o una tarjeta recargable más económica.\n3. Descarga el mapa de la ciudad en tu celular para usarlo sin internet.\n4. Marca qué lugares puedes visitar caminando de forma segura.",
      },
      {
        titulo: "Disfruta planes gratis",
        texto:
          "No todo lo bueno de un viaje cuesta dinero. Muchas ciudades tienen museos con días de entrada gratuita, parques, playas, miradores, ferias, conciertos al aire libre y recorridos a pie con propina voluntaria. Los mercados, las plazas y los barrios con arte urbano se pueden disfrutar sin pagar nada. Antes de viajar, busca la agenda cultural del lugar y las redes de la alcaldía o la oficina de turismo. Combinar planes gratis con una o dos actividades pagas hace que tu presupuesto rinda mucho más. Muchas veces los mejores recuerdos de un viaje salen de esos planes sencillos que no costaron nada.\n\nPaula, de Barranquilla, fue con su abuela a conocer una ciudad colonial. Antes de salir, revisó la agenda cultural y descubrió que el museo principal era gratis los domingos y que había un festival de música en la plaza. También encontraron un sendero a un mirador con una vista espectacular. Con el dinero que ahorraron pagaron un paseo en lancha que tenían muchas ganas de hacer. Paula dice que fue el viaje más completo que ha tenido, y casi todo fue gratis.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Busca la agenda cultural de tu destino para las fechas de tu viaje.\n2. Anota los museos con días gratuitos y los parques o miradores cercanos.\n3. Revisa si hay recorridos a pie con propina voluntaria.\n4. Elige solo una o dos actividades pagas que de verdad quieras hacer.",
      },
      {
        titulo: "Ahorra para tu próxima aventura",
        texto:
          'El viaje barato empieza mucho antes de salir: empieza con el ahorro. Ponle nombre y fecha a tu meta, por ejemplo "viaje al mar en julio", y calcula cuánto necesitas guardar cada semana. Usa una alcancía o una cuenta separada solo para viajes. Busca formas de ganar un dinero extra, como vender postres, ayudar con tareas o hacer pequeños trabajos con permiso de tu familia. Reduce gastos pequeños que se repiten, como snacks o domicilios. Ver cómo crece tu fondo te motiva a seguir. Ahorrar con un propósito claro es mucho más fácil que ahorrar sin saber para qué.\n\nNicolás, de Bucaramanga, soñaba con conocer el desierto con su familia. Calculó cuánto le tocaba aportar y lo dividió en veinte semanas. Pegó en su cuarto una hoja con una casilla por semana y la coloreaba cada vez que guardaba su parte. Para llegar a la meta vendió galletas caseras en su conjunto los fines de semana, con ayuda de su mamá. Llegó a la fecha con su parte completa y un poco más para comprar recuerdos.',
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe tu meta de viaje con destino, fecha y monto total.\n2. Divide el monto entre las semanas que faltan para saber cuánto ahorrar.\n3. Elige una alcancía o cuenta separada solo para el viaje.\n4. Piensa en una forma de ganar dinero extra con permiso de tu familia.",
      },
    ],
    cierre:
      "Ahora sabes que viajar barato y bonito es posible: planear con tiempo, dormir diferente, comer como local, compartir tus aventuras, armar un presupuesto, moverte sin gastar de más, aprovechar los planes gratis y ahorrar con constancia. Cada uno de estos trucos suma, y juntos hacen que conocer el mundo esté a tu alcance. Recuerda que viajar seguro es tan importante como viajar barato, y que si eres menor de edad necesitas el permiso y la compañía de un adulto de confianza.\n\nTu reto: elige hoy tu próximo destino, escribe tu presupuesto completo y guarda tu primer ahorro en una alcancía con el nombre de ese lugar.",
  },
  {
    clave: "moda-ropa",
    temaId: "moda",
    titulo: "Lanza tu marca de ropa",
    subtitulo: "Del diseño a la primera colección",
    autor: "Nati Costura",
    introduccion:
      "Hola, soy Nati. Empecé mi marca de ropa con una máquina de coser prestada, unos metros de tela que compré con mis ahorros y muchas ganas de ver a la gente usando algo que yo había imaginado. No tenía tienda, ni inversionistas, ni contactos en el mundo de la moda. Tenía un cuaderno lleno de dibujos y la terquedad de no rendirme cuando la primera tanda de camisetas salió torcida.\n\nEn este libro te cuento, paso a paso, lo que aprendí para pasar del dibujo a una colección real que la gente compra y recomienda. Vas a encontrar consejos claros, historias de jóvenes que empezaron como tú y tareas pequeñas para hacer hoy mismo. No necesitas ser diseñador profesional ni tener mucho dinero: necesitas saber para quién creas, empezar pequeño y aprender rápido de cada venta. Toma tu cuaderno y vamos juntos.",
    capitulos: [
      {
        titulo: "Encuentra tu estilo",
        texto:
          'Antes de comprar una sola tela, define para quién diseñas y qué hace única a tu marca. Una marca que intenta gustarle a todos termina sin gustarle a nadie, porque se ve igual a lo que ya existe en cualquier vitrina. Piensa en una persona concreta: su edad, a qué se dedica, qué música escucha, a dónde va los fines de semana y qué le molesta de la ropa que encuentra hoy. Tu estilo nace de responder a esa persona con algo que nadie más le está ofreciendo, ya sea un corte, un color, un mensaje o una forma de llevar la ropa.\n\nValeria, de Bogotá, quería hacer ropa "para jóvenes", pero eso era demasiado amplio. Después de hablar con sus amigas descubrió que muchas montaban bicicleta para ir a la universidad y no encontraban pantalones cómodos que se vieran bien en clase. Decidió diseñar solo para ellas: pantalones elásticos, con bolsillos seguros y colores tierra. Su primer anuncio decía "ropa para las que pedalean" y en una semana tenía veinte mensajes de interesadas.',
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe en una hoja cómo es tu cliente ideal con al menos cinco detalles.\n2. Haz un tablero de inspiración con veinte fotos de colores, texturas y lugares que te representen.\n3. Resume tu estilo en tres palabras y pégalas donde las veas todos los días.\n4. Pregunta a tres personas parecidas a tu cliente qué prenda les hace falta y anota sus respuestas.",
      },
      {
        titulo: "Una colección pequeña",
        texto:
          "Tu primera colección no tiene que ser grande; tiene que ser buena. Empieza con tres a cinco prendas que combinen entre sí y que cuenten la misma historia. Menos prendas significan menos inversión en telas, menos riesgo de quedarte con inventario guardado y más atención a cada detalle de calidad. Además, una colección corta es más fácil de fotografiar, de explicar en redes y de producir rápido si se agota. Cuando veas qué prenda se vende más, sabrás exactamente dónde poner tu siguiente peso.\n\nMateo, de Guadalajara, soñaba con lanzar treinta diseños de camisetas al mismo tiempo. Su hermana mayor lo convenció de empezar con solo cuatro: dos camisetas, un buzo y una gorra, todos con la misma ilustración de su barrio. Mandó a hacer quince unidades de cada una. El buzo se agotó en diez días y las gorras se movieron más lento. Con esa información, su segunda tanda tuvo el doble de buzos y la mitad de gorras, y no perdió dinero en prendas que nadie pedía.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige entre tres y cinco prendas para tu primera colección y dibújalas en una sola página.\n2. Define una paleta de máximo cuatro colores que se repitan en todas las prendas.\n3. Calcula cuánto cuesta producir diez unidades de cada prenda y súmalo.\n4. Ponle un nombre a la colección que resuma la historia que quieres contar.",
      },
      {
        titulo: "Busca quién confeccione",
        texto:
          "Encontrar un buen taller es una de las decisiones más importantes de tu marca. Habla con varios talleres de tu ciudad, visítalos en persona y pide siempre una muestra antes de mandar a hacer muchas unidades. Revisa las costuras por dentro y por fuera, mide la prenda con cinta métrica y lávala al menos dos veces para ver si encoge o se destiñe. Pregunta cuál es su pedido mínimo, cuánto tardan y cómo manejan los errores. Un taller serio responde claro y cumple lo que promete.\n\nDaniela, de Lima, mandó a hacer cincuenta blusas al primer taller que encontró porque era el más barato. Cuando llegaron, la mitad tenía las mangas de distinto largo y tuvo que regalarlas. Para su siguiente colección visitó cuatro talleres, pidió una muestra en cada uno y comparó con calma. Eligió uno un poco más caro, pero con costuras perfectas y entregas puntuales. Desde entonces casi no tiene devoluciones y sus clientas comentan la calidad en cada reseña.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Haz una lista de cinco talleres cercanos preguntando a costureras, vecinos y grupos locales.\n2. Prepara una ficha con el dibujo, las medidas y la tela de cada prenda.\n3. Pide una muestra pagada a por lo menos dos talleres y compáralas lado a lado.\n4. Acuerda por escrito el precio, la fecha de entrega y qué pasa si hay errores.",
      },
      {
        titulo: "Fotos que venden",
        texto:
          "En internet nadie puede tocar tu ropa, así que las fotos hacen todo el trabajo. Toma fotos con luz natural, cerca de una ventana o al aire libre en la mañana o al final de la tarde, y usa personas reales vistiendo las prendas. Muestra cómo queda en el cuerpo, cómo se mueve y cómo se combina, no solo cómo se ve colgada. Incluye una foto de frente, una de espalda, un detalle de la tela y una en un lugar que represente el estilo de tu marca. No necesitas una cámara costosa: un celular limpio y buena luz bastan.\n\nSebastián, de Quito, subía sus chaquetas fotografiadas sobre la cama y casi no recibía mensajes. Un domingo le pidió a tres amigos que posaran con ellas en un parque al atardecer, caminando y riendo. Usó solo su celular y editó un poco el brillo. Ese fin de semana vendió más chaquetas que en todo el mes anterior, y varios clientes le escribieron diciendo que por fin entendían cómo quedaban puestas.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Limpia el lente de tu celular y busca el lugar con mejor luz natural de tu casa o barrio.\n2. Invita a dos o tres amigos que se parezcan a tu cliente ideal para posar.\n3. Toma por cada prenda una foto de frente, una de espalda, un detalle y una en movimiento.\n4. Elige las mejores y edítalas con el mismo filtro suave para que tu perfil se vea ordenado.",
      },
      {
        titulo: "Ponle precio sin miedo",
        texto:
          "Muchas marcas nuevas cobran muy poco por miedo a no vender, y terminan trabajando gratis. Para fijar un precio justo suma todo lo que cuesta una prenda: tela, botones, etiquetas, confección, empaque, transporte y una parte de lo que gastas en fotos y publicidad. A ese costo total agrégale tu ganancia; como punto de partida, muchas marcas pequeñas multiplican el costo por dos o por dos y medio. Luego compara con marcas parecidas para asegurarte de estar en un rango que tu cliente entienda. Un precio claro y bien pensado transmite confianza.\n\nIsabella, de Cali, vendía sus faldas al mismo precio que le costaba hacerlas, porque pensaba que así vendería más. Al final del mes no le quedaba nada para la siguiente tanda. Hizo una tabla con todos sus costos, incluso las bolsas y los envíos, y descubrió que estaba perdiendo plata en cada venta. Subió el precio, explicó en sus redes que cada falda se hacía a mano en un taller local y sus clientas siguieron comprando. Por primera vez pudo reinvertir.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Haz una tabla con todos los costos de una prenda, incluso los más pequeños.\n2. Multiplica el costo total por dos y por dos y medio para ver dos opciones de precio.\n3. Busca tres marcas parecidas a la tuya y anota sus precios.\n4. Elige tu precio final y escribe una frase que explique por qué vale lo que cuesta.",
      },
      {
        titulo: "Tu marca en redes",
        texto:
          "Instagram y TikTok son tu vitrina principal cuando empiezas. No se trata solo de subir fotos de productos, sino de mostrar el proceso, la gente detrás y el estilo de vida que representa tu ropa. Publica videos cortos cortando tela, eligiendo colores o empacando pedidos; a la gente le encanta ver cómo nace una prenda. Responde todos los comentarios y mensajes rápido, porque cada conversación puede ser una venta. Ten un perfil ordenado, con una descripción clara de qué vendes, para quién y cómo comprar por WhatsApp.\n\nTomás, de Montevideo, solo publicaba fotos de sus camisetas con el precio, y su cuenta no crecía. Empezó a grabar videos de quince segundos mostrando cómo estampaba cada diseño en su cuarto, con música de fondo. Uno de esos videos llegó a miles de personas en TikTok y le escribieron de otras ciudades. Ahora publica tres videos a la semana del proceso y una foto del producto terminado, y sus ventas dependen mucho menos de sus conocidos.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe la descripción de tu perfil: qué vendes, para quién y cómo te pueden comprar.\n2. Graba un video corto mostrando una parte del proceso de hacer tu ropa.\n3. Crea un calendario sencillo con tres publicaciones para esta semana.\n4. Responde hoy todos los mensajes y comentarios pendientes con amabilidad.",
      },
      {
        titulo: "El lanzamiento",
        texto:
          "Un buen lanzamiento convierte tu colección en un evento que la gente espera. En lugar de subir las prendas un día cualquiera, anuncia una fecha y hora con una o dos semanas de anticipación. Muestra adelantos, detalles de las telas y fragmentos de las fotos sin revelar todo. Invita a tus seguidores a activar notificaciones o a unirse a una lista de WhatsApp para enterarse primero. El día del lanzamiento publica todo junto, responde rápido y agradece cada compra. La expectativa bien manejada puede agotar una colección pequeña en horas.\n\nLuciana, de Santiago, preparó el lanzamiento de su colección de vestidos durante diez días. Cada día subía una historia con un detalle: un botón, una costura, un color. Creó una lista de difusión en WhatsApp con ochenta personas interesadas y les avisó media hora antes que al resto. A las ocho de la noche publicó la colección y en tres horas había vendido casi todos los vestidos. Las personas que se quedaron sin talla le pidieron una segunda tanda.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige la fecha y hora de tu lanzamiento y escríbela en tu calendario.\n2. Planea cinco adelantos para mostrar en historias los días anteriores.\n3. Crea una lista de difusión en WhatsApp para las personas más interesadas.\n4. Prepara los textos de venta y los precios antes del día del lanzamiento.",
      },
      {
        titulo: "Clientes que vuelven",
        texto:
          "Vender una vez está bien, pero el secreto de una marca que dura es que la gente vuelva y te recomiende. Cuida cada detalle después de la compra: un empaque bonito, una nota escrita a mano, un envío puntual y una respuesta amable si algo sale mal. Pide a tus clientes que te envíen una foto usando la prenda y compártela con su permiso; eso genera confianza en quienes aún no te conocen. Lleva una lista de tus compradores para avisarles primero de nuevas colecciones o darles un detalle especial.\n\nAndrés, de Medellín, notó que muchos clientes compraban una vez y desaparecían. Empezó a incluir en cada paquete una tarjeta con un mensaje personal y un código de descuento para la próxima compra. También creó una sección en sus historias destacadas con fotos de clientes usando sus prendas. En pocos meses, casi la mitad de sus ventas venían de personas que ya le habían comprado antes o que llegaban recomendadas por ellas.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Diseña una tarjeta de agradecimiento sencilla para incluir en cada pedido.\n2. Escribe a tus últimos cinco clientes para preguntarles cómo les quedó la prenda.\n3. Crea una lista con nombre, prenda comprada y fecha de cada cliente.\n4. Piensa en un beneficio especial para quienes vuelvan a comprar.",
      },
    ],
    cierre:
      "Lanzar tu marca de ropa no empieza con mucho dinero, sino con claridad. Ya sabes que primero defines tu estilo y a tu cliente, luego creas una colección pequeña, buscas un taller confiable, tomas fotos que muestran cómo queda la ropa, pones precios justos, construyes tu vitrina en redes, haces un lanzamiento que la gente espere y cuidas a quienes te compran para que vuelvan. Cada paso es pequeño, pero juntos construyen una marca de verdad.\n\nTu reto: en los próximos siete días, dibuja las tres prendas de tu primera colección, calcula su costo y muéstraselas a cinco personas parecidas a tu cliente ideal para escuchar qué opinan.",
  },
  {
    clave: "moda-segunda",
    temaId: "moda",
    titulo: "Negocio de ropa de segunda mano",
    subtitulo: "Moda sostenible que deja ganancia",
    autor: "Kami Vintage",
    introduccion:
      "Hola, soy Kami. Mi negocio empezó el día que abrí mi clóset y me di cuenta de que tenía un montón de ropa que ya no usaba, pero que estaba en perfecto estado. La puse a la venta en mis historias, casi como un juego, y en dos días ya no quedaba nada. Ahí entendí que la ropa de segunda mano no es ropa vieja: es ropa con una segunda oportunidad, y mucha gente la está buscando.\n\nEn este libro te comparto todo lo que he aprendido para convertir esa idea en un negocio que deja ganancia y además cuida el planeta. Vas a aprender dónde conseguir prendas, cómo dejarlas impecables, cómo describirlas para que enamoren, cómo poner precios y cómo hacer que tus seguidores esperen cada lanzamiento. Puedes empezar hoy, con lo que tienes en casa y casi sin inversión. Solo necesitas buen ojo, constancia y ganas de aprender.",
    capitulos: [
      {
        titulo: "Dónde conseguir prendas",
        texto:
          "El corazón de tu negocio es encontrar buenas prendas a buen precio. Empieza por tu propio clóset y el de tu familia, porque ahí hay ropa en buen estado que nadie usa. Luego visita ferias de garaje, mercados de pulgas, roperos comunitarios y tiendas de bodega que venden por kilo o por paca. Antes de comprar, revisa con calma la tela, las costuras, las cremalleras, los botones y si tiene manchas o huecos. Aprende a reconocer telas de buena calidad, como el algodón grueso o el jean resistente, porque duran más y se venden mejor.\n\nSara, de Barranquilla, empezó vendiendo la ropa que sus primas ya no usaban. Cuando se le acabó, empezó a ir los sábados temprano a un mercado de pulgas del centro. Al principio compraba todo lo que le parecía bonito, pero aprendió a revisar cada prenda bajo la luz y a llevar una lista de lo que más le pedían sus seguidoras: chaquetas de jean y vestidos de flores. Ahora gasta menos, compra mejor y casi todo lo que trae se vende en la semana.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Revisa tu clóset y separa diez prendas en buen estado que ya no uses.\n2. Pregunta a tu familia si tienen ropa que quieran regalar o venderte barata.\n3. Busca dos ferias o mercados de segunda mano cerca de tu casa y anota sus días.\n4. Haz una lista de revisión: manchas, huecos, cremalleras, botones y olor.",
      },
      {
        titulo: "Déjalas como nuevas",
        texto:
          "Una prenda bien presentada puede venderse al doble que una arrugada o con detalles. Lava cada pieza según su etiqueta, sécala a la sombra para que no pierda color y plánchala o vaporízala antes de tomar fotos. Arregla los pequeños detalles: cose un botón suelto, cambia una cremallera dañada, quita las motas con una máquina o una cuchilla con cuidado y elimina olores con vinagre en el lavado. Si una prenda tiene un daño que no se puede reparar, dilo con honestidad o úsala para otro proyecto. El cuidado que pones se nota en cada venta.\n\nFelipe, de Asunción, compraba buzos en una paca y los subía tal como llegaban. Casi nadie le preguntaba por ellos. Un día decidió lavarlos, quitarles las motas y doblarlos con cuidado antes de fotografiarlos. Los mismos buzos que antes nadie quería se vendieron en tres días, y pudo cobrar un poco más por cada uno. Desde entonces dedica una tarde a la semana solo a preparar las prendas, y dice que es la parte que más ganancia le deja.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Separa las prendas que vas a vender y lávalas según su etiqueta.\n2. Revisa cada una y anota qué arreglo pequeño necesita.\n3. Consigue un kit básico: aguja, hilos de colores, botones y un quitamotas.\n4. Plancha o cuelga en el baño con vapor las prendas antes de las fotos.",
      },
      {
        titulo: "Cuenta su historia",
        texto:
          'La gente no compra solo una camisa, compra lo que siente al usarla. Por eso cada prenda merece una buena descripción. Incluye siempre las medidas reales tomadas con cinta métrica, como el largo y el ancho de pecho, porque las tallas cambian mucho entre marcas y épocas. Menciona la tela, el estado real y cualquier detalle pequeño con honestidad. Luego agrega una frase con estilo que ayude a imaginarse con ella: a dónde ir, con qué combinarla o qué época recuerda. Una buena historia hace que tu ropa se sienta única.\n\nGabriela, de San José, publicaba sus prendas solo con la talla y el precio, y le hacían muchas preguntas repetidas. Empezó a escribir descripciones completas: medidas, tela, estado y una frase como "chaqueta de los noventa, perfecta para una noche de cine". Las preguntas bajaron, las ventas subieron y sus seguidores empezaron a comentar que les encantaba leer sus publicaciones. Algunos incluso compraban porque se enamoraban de la historia de la prenda.',
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Consigue una cinta métrica y mide largo, pecho y cintura de cinco prendas.\n2. Escribe una plantilla de descripción con medidas, tela, estado y precio.\n3. Inventa una frase con estilo para cada una de esas cinco prendas.\n4. Revisa que cada descripción mencione con honestidad cualquier detalle o defecto.",
      },
      {
        titulo: "Lanzamientos por tandas",
        texto:
          'En lugar de subir prendas cada vez que tienes una, organízalas en lanzamientos por tandas en un día y hora fijos cada semana. Así creas expectativa y tus seguidores aprenden cuándo estar atentos. Unos días antes muestra adelantos en historias, como un detalle de la tela o un color, sin revelar todo. El día del lanzamiento publica todas las prendas juntas y explica claro cómo apartar: el primer mensaje gana, y hay un tiempo límite para pagar. Esta dinámica hace que la gente decida rápido y que cada tanda se mueva más.\n\nRenata, de Ciudad de México, subía prendas sueltas durante toda la semana y algunas pasaban sin que nadie las viera. Decidió hacer un lanzamiento cada jueves a las siete de la noche, con diez prendas seleccionadas. Los martes y miércoles subía adelantos. A las pocas semanas, cientos de personas la esperaban conectadas y la mayoría de las prendas se apartaban en los primeros quince minutos. Ahora planea cada tanda con un tema, como "jean" o "colores pastel".',
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige un día y una hora fija para tus lanzamientos semanales.\n2. Selecciona entre ocho y doce prendas para tu primera tanda.\n3. Escribe las reglas para apartar: quién gana, cómo pagar y en cuánto tiempo.\n4. Prepara tres adelantos para publicar en historias antes del lanzamiento.",
      },
      {
        titulo: "Precios que dejan ganancia",
        texto:
          "Para que tu negocio crezca necesitas ganar dinero en cada prenda, no solo moverlas. Anota cuánto te costó cada una y súmale lo que gastas en lavado, arreglos, bolsas, etiquetas y transporte. Luego define tu precio según el estado, la tela, el estilo y qué tan buscada es la prenda. Una chaqueta de jean en perfecto estado puede valer mucho más que una camiseta básica, aunque las hayas comprado al mismo precio. Revisa cuánto cobran otras tiendas parecidas y ten precios claros desde el inicio para evitar regateos largos.\n\nMartín, de Rosario, ponía precios al azar y a veces vendía muy barato prendas que le habían costado bastante arreglar. Empezó a usar una libreta donde anotaba el costo de cada pieza, el arreglo y el precio final. Creó tres categorías: básicos, prendas especiales y joyitas difíciles de encontrar, cada una con un rango de precio. Así supo exactamente cuánto ganaba y pudo ahorrar para comprar mejores pacas.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Crea una tabla con columnas de costo, gastos extra, precio y ganancia.\n2. Define tres categorías de precio para tus prendas según su valor.\n3. Revisa los precios de tres tiendas de segunda mano parecidas a la tuya.\n4. Ponle precio a tus próximas diez prendas usando la tabla.",
      },
      {
        titulo: "Fotos que enamoran",
        texto:
          "En la ropa de segunda mano la foto es lo que convence de que la prenda está en buen estado y tiene estilo. Usa luz natural, un fondo limpio y sencillo, y muestra la prenda puesta en una persona siempre que puedas, porque así se entiende cómo queda. Agrega una foto de detalle de la tela, la etiqueta y cualquier imperfección, para generar confianza. Mantén el mismo estilo en todas tus fotos, con el mismo fondo o la misma luz, para que tu perfil se vea ordenado y profesional, como una tienda de verdad.\n\nAntonella, de Córdoba, tomaba fotos de sus prendas en el suelo de su cuarto y con luz amarilla. Su perfil se veía desordenado. Decidió colgar una sábana blanca cerca de la ventana y fotografiar todo ahí, siempre a la misma hora de la mañana. También empezó a modelar algunas prendas ella misma. Sus seguidores notaron el cambio y comenzaron a compartir sus publicaciones. En un mes duplicó sus seguidores y vendió más rápido cada tanda.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Busca un rincón con buena luz natural y un fondo liso en tu casa.\n2. Toma una foto de prueba a la misma hora en ese lugar con tu celular.\n3. Fotografía tres prendas: una de cuerpo entero, una de detalle y una de la etiqueta.\n4. Elige un filtro suave y úsalo igual en todas tus publicaciones.",
      },
      {
        titulo: "Envíos y entregas",
        texto:
          "Una buena experiencia de entrega hace que la gente quiera volver a comprarte. Define desde el inicio cómo vas a entregar: puntos de encuentro seguros en lugares públicos, envíos por mensajería o domicilios en tu barrio. Si eres menor de edad, haz las entregas acompañado de un adulto y siempre en lugares con mucha gente. Empaca cada prenda doblada en una bolsa limpia, agrega una nota de agradecimiento y confirma por WhatsApp cuándo sale el pedido. Cobra el envío de forma clara y cumple los tiempos que prometes.\n\nJoaquín, de Valparaíso, al principio entregaba donde le pidieran y perdía mucho tiempo yendo de un lado a otro. Organizó dos días de entrega a la semana en una estación del metro, siempre acompañado de su mamá, y para otras ciudades usó envíos por mensajería. Empezó a empacar con papel reciclado y una tarjeta escrita a mano. Sus clientes empezaron a subir fotos del paquete en sus redes, y eso le trajo nuevos compradores sin pagar publicidad.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Decide tus formas de entrega: punto de encuentro, domicilio o mensajería.\n2. Elige un lugar público y seguro para tus entregas y un adulto que te acompañe.\n3. Consigue bolsas o papel para empacar y diseña una nota de agradecimiento.\n4. Escribe un mensaje modelo de WhatsApp para confirmar cada envío.",
      },
      {
        titulo: "Crece de forma sostenible",
        texto:
          "Tu negocio cuida el planeta, y eso es parte de su valor. Cuéntalo con orgullo: explica en tus redes cuánta agua y recursos se ahorran al darle una segunda vida a una prenda. Para crecer, reinvierte una parte de cada ganancia en mejores prendas y herramientas, en lugar de gastarla toda. Puedes ofrecer recibir ropa de tus clientes a cambio de descuentos, transformar prendas dañadas en accesorios y aliarte con otros emprendedores locales para hacer ferias. Crecer despacio y con orden te permite mantener la calidad que tus clientes valoran.\n\nMariana, de Cuenca, ganaba bien, pero gastaba todo cada mes y no lograba crecer. Decidió guardar la mitad de cada ganancia para comprar mejores prendas. También empezó a recibir ropa de sus clientas a cambio de descuentos y convirtió las camisetas manchadas en bolsas de tela. Con otros tres emprendedores organizó una feria de moda sostenible en su barrio. En un año pasó de vender en historias a tener un pequeño espacio propio los fines de semana.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Decide qué porcentaje de cada ganancia vas a reinvertir en tu negocio.\n2. Escribe una publicación contando por qué la ropa de segunda mano cuida el planeta.\n3. Piensa en un sistema de intercambio de ropa con descuentos para tus clientes.\n4. Busca dos emprendedores locales con quienes podrías hacer una feria juntos.",
      },
    ],
    cierre:
      "La ropa de segunda mano es un negocio con futuro porque une estilo, ahorro y cuidado del planeta. Ya sabes dónde conseguir prendas, cómo dejarlas impecables, cómo contar su historia, cómo organizar lanzamientos por tandas, poner precios que dejan ganancia, tomar fotos que enamoran, entregar con seguridad y crecer de forma sostenible. No necesitas una gran inversión: necesitas buen ojo, orden y constancia cada semana.\n\nTu reto: revisa tu clóset hoy, elige diez prendas en buen estado, déjalas como nuevas, tómales fotos con luz natural y haz tu primer lanzamiento por tandas antes de que termine la próxima semana.",
  },
  {
    clave: "mascotas-paseos",
    temaId: "mascotas",
    titulo: "Paseador de perros: guía para empezar",
    subtitulo: "Un negocio con cola feliz",
    autor: "Simón Patitas",
    introduccion:
      "Hola, soy Simón. Empecé paseando al perro de mi vecina porque ella trabajaba todo el día y el pobre se aburría en el apartamento. A la semana ya tenía tres perros, y al mes había ahorrado para mis primeras correas profesionales. Descubrí que pasear perros es mucho más que caminar: es cuidar, observar, comunicar y ganarte la confianza de familias que te entregan a uno de sus miembros más queridos.\n\nEn esta guía te comparto todo lo que aprendí, con ejemplos de jóvenes que, como tú, convirtieron su amor por los animales en un negocio real. Vas a encontrar consejos claros, historias que te van a inspirar y pasos que puedes aplicar hoy mismo. No necesitas mucho dinero para empezar: necesitas responsabilidad, constancia y ganas de aprender. Si te encantan los perros, este puede ser tu primer negocio con cola feliz. ¡Vamos a darle!",
    capitulos: [
      {
        titulo: "Conoce a cada perro",
        texto:
          "Antes del primer paseo, tómate el tiempo de conocer a cada perro como si fuera un cliente nuevo, porque lo es. Pregunta su edad, su raza, su carácter, si le teme a las motos o a otros perros, si tiene alergias, si toma algún medicamento y cuál es el teléfono de su veterinario. Cada perro es distinto: un cachorro necesita paseos cortos y mucha paciencia, mientras que un perro adulto y activo puede caminar más. Conocerlo bien evita accidentes y te hace ver como un profesional desde el primer día. Recuerda también preguntar si el perro está vacunado y desparasitado, porque vas a reunirlo con otros perros.\n\nValentina, de Bucaramanga, creó una ficha sencilla en su celular para cada perro que pasea. Anota el nombre, la comida que le dan, las cosas que lo asustan y hasta su juguete favorito. Cuando Toby, un labrador nervioso, se asustó con un camión de basura, ella ya sabía que debía alejarlo de la calle principal y calmarlo con su pelota. La dueña quedó tan tranquila que la recomendó con dos amigas del mismo edificio.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe una ficha con diez preguntas básicas sobre el perro, su salud y su carácter.\n2. Agenda una visita de presentación de quince minutos antes del primer paseo.\n3. Pide el contacto del veterinario y un número de emergencia del dueño.\n4. Guarda cada ficha en una carpeta del celular para revisarla antes de salir.",
      },
      {
        titulo: "Rutas y horarios",
        texto:
          "Una buena ruta hace la diferencia entre un paseo feliz y uno estresante. Busca calles tranquilas, andenes amplios, zonas verdes y lugares con sombra. Evita las horas de más calor, porque el pavimento caliente puede quemar las patas: pon tu mano en el suelo durante cinco segundos y, si te molesta, también le molestará al perro. Agrupa solo perros que se lleven bien, de tamaños parecidos, y nunca pasees más de los que puedes controlar. Para empezar, dos o tres perros a la vez es más que suficiente. Si llueve, ten un plan B: un paseo más corto bajo techo o una sesión de juego en la zona común del edificio.\n\nAndrés, de Cali, organizó sus paseos en dos turnos: uno a las seis y media de la mañana y otro a las cinco de la tarde, cuando el sol baja. Diseñó tres rutas de treinta, cuarenta y cinco y sesenta minutos alrededor de un parque del barrio, con un punto de agua a mitad de camino. Así puede ofrecer paseos según la energía de cada perro y llegar a tiempo a clases sin correr.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Camina solo por tu barrio y marca en un mapa tres rutas seguras con sombra.\n2. Mide cuánto tiempo toma cada ruta y anota dónde hay agua o zonas verdes.\n3. Define dos horarios fijos que no choquen con tu estudio.\n4. Decide cuántos perros máximo vas a pasear juntos y escríbelo como regla.",
      },
      {
        titulo: "Gana la confianza del dueño",
        texto:
          "Los dueños no solo pagan por el paseo: pagan por la tranquilidad de saber que su perro está bien. Por eso la comunicación es tu mejor herramienta. Envía una foto durante el paseo, un mensaje corto cuando termines y avisa cualquier detalle importante, como si el perro comió algo del suelo o si cojeaba un poco. Sé puntual siempre, y si vas a llegar tarde, avisa antes. Los dueños tranquilos se vuelven clientes fijos y, además, te recomiendan sin que se lo pidas. Nunca subas a redes la dirección del cliente ni datos que permitan ubicar su casa: cuida su privacidad tanto como al perro.\n\nSofía, de Quito, creó un pequeño reporte que envía por WhatsApp al final de cada paseo: hora de salida y llegada, si hizo sus necesidades, si tomó agua y una foto sonriente del perro. Al principio le tomaba cinco minutos, ahora lo hace en uno. Una clienta le dijo que esperaba ese mensaje cada día como si fuera una postal. Hoy Sofía tiene lista de espera porque todos quieren el servicio con reporte.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Crea una plantilla de mensaje con hora, agua, necesidades y una foto.\n2. Practica tomar fotos bonitas del perro sin soltar la correa.\n3. Define un horario de respuesta para no estar pegado al celular todo el día.\n4. Pide a tu primer cliente una opinión escrita que puedas compartir con permiso.",
      },
      {
        titulo: "Planes y precios",
        texto:
          "Ponerle precio a tu trabajo puede dar miedo, pero es clave para que tu negocio dure. Investiga cuánto cobran otros paseadores en tu zona y calcula tus costos: correas, bolsas, agua, transporte y tu tiempo. Luego ofrece paquetes semanales o mensuales en lugar de paseos sueltos. Así tienes ingresos estables, organizas mejor tu agenda y tus clientes ahorran un poco. Un buen esquema es tener tres opciones: paseo suelto, plan semanal y plan mensual con un pequeño descuento. Revisa tus precios cada pocos meses y avisa con tiempo si vas a subirlos, para que tus clientes no se sientan sorprendidos.\n\nMartín, de Rosario, cobraba cada paseo por separado y algunos días no tenía ni un cliente. Decidió crear tres planes: el paseo suelto, el plan de cinco paseos por semana y el plan mensual con un paseo gratis de regalo. En dos meses, seis de sus ocho clientes se pasaron al plan mensual. Ahora sabe cuánto va a ganar cada mes y pudo ahorrar para comprar un arnés extra y un botiquín.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Pregunta precios a tres paseadores o revisa anuncios de tu zona.\n2. Suma tus costos mensuales y define cuánto quieres ganar por hora.\n3. Diseña tres planes con nombres fáciles de recordar.\n4. Haz una imagen sencilla con tus precios para compartir por WhatsApp e Instagram.",
      },
      {
        titulo: "Seguridad y primeros auxilios",
        texto:
          "Tu responsabilidad número uno es que cada perro regrese sano a casa. Usa correas firmes y arneses bien ajustados: debes poder meter dos dedos entre el arnés y el cuerpo, ni más ni menos. Revisa los broches antes de salir, lleva agua fresca, un recipiente plegable, bolsas y un botiquín pequeño con gasas, venda y suero. Aprende a reconocer señales de golpe de calor, como jadeo excesivo, encías muy rojas o cansancio repentino. Ante cualquier duda de salud, llama al dueño y al veterinario; tú no reemplazas al profesional. Mantén la calma en cualquier emergencia: tu tranquilidad le transmite seguridad al perro y al dueño.\n\nDaniela, de Barranquilla, donde el calor es fuerte, tomó un curso corto de primeros auxilios para mascotas con una fundación local. Un día, Lupe, una bulldog, empezó a jadear demasiado. Daniela la llevó a la sombra, le mojó las patas con agua fresca, avisó a la dueña y la acompañaron juntas al veterinario. Todo salió bien, y esa historia hizo que la familia confiara aún más en ella.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Arma un botiquín básico y un kit de paseo con agua, recipiente y bolsas.\n2. Revisa el estado de todas tus correas, arneses y broches.\n3. Busca un video o taller de primeros auxilios para perros y toma notas.\n4. Guarda en tu celular el número de una veterinaria de urgencias cercana.",
      },
      {
        titulo: "Consigue tus primeros clientes",
        texto:
          "Los primeros clientes casi siempre están más cerca de lo que crees: tu edificio, tu cuadra, tu familia y los amigos de tus papás. Empieza por ahí. Ofrece un paseo de prueba, pide permiso para tomar fotos y comparte los resultados. Después, pega un anuncio bonito en la cartelera del conjunto, publica en grupos del barrio y crea una cuenta sencilla en Instagram o TikTok con videos cortos de tus paseos. La gente compra lo que ve, y nada vende más que un perro feliz moviendo la cola. Cuida tu seguridad: comparte tu ubicación con tu familia durante los paseos y conoce bien a cada cliente antes de ir a su casa.\n\nJulián, de Guadalajara, hizo un volante con su foto, sus horarios y un código para escribirle por WhatsApp. Lo dejó en la portería de cuatro edificios y lo compartió en el grupo de vecinos. También empezó a subir un video corto cada día de sus paseos, siempre con permiso de los dueños. En tres semanas pasó de un cliente a cinco, y dos de ellos lo encontraron por los videos.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Haz una lista de diez personas cercanas que tengan perro.\n2. Diseña un volante con tu nombre, servicios, horarios y forma de contacto.\n3. Pide permiso para publicarlo en la cartelera de tu edificio o barrio.\n4. Graba y sube tu primer video corto mostrando cómo es un paseo contigo.",
      },
      {
        titulo: "Organiza tu agenda y tus cuentas",
        texto:
          "Cuando el negocio crece, el desorden puede arruinarlo todo. Necesitas saber qué perro pasear, a qué hora, quién te ha pagado y quién no. Usa un calendario en tu celular o una hoja de cálculo sencilla con los horarios de cada cliente. Lleva también un cuaderno de cuentas donde anotes lo que entra y lo que sale. Separa el dinero del negocio de tu dinero personal: guarda una parte para reponer materiales, otra para ahorrar y otra para ti. Así sabrás si de verdad estás ganando. Tener todo anotado también te ayuda a no prometer horarios que luego no puedes cumplir.\n\nIsabella, de Lima, se confundió una semana y olvidó pasear a un perro porque tenía todo en la cabeza. Desde ese día usa un calendario con colores: verde para paseos cortos, azul para largos y rojo para clientes que pagan ese día. Cada domingo revisa la semana y anota sus ganancias. Así descubrió que el plan mensual le dejaba más dinero que los paseos sueltos y ajustó sus precios.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Crea un calendario con el horario de cada perro y un color por tipo de paseo.\n2. Abre una hoja o cuaderno con columnas de fecha, cliente, valor y pagado.\n3. Decide qué porcentaje de cada pago vas a ahorrar y respétalo.\n4. Programa una revisión semanal de quince minutos cada domingo.",
      },
      {
        titulo: "Crece con servicios extra",
        texto:
          "Cuando ya tengas clientes fijos y una rutina organizada, puedes ganar más ofreciendo servicios que tus clientes ya necesitan. Algunas ideas: visitas a domicilio para dar comida y agua cuando la familia viaja, paseos de fin de semana, llevar al perro a su cita en la peluquería o acompañarlo al veterinario junto al dueño. También puedes vender premios saludables o accesorios sencillos. La clave es crecer sin descuidar la calidad: un servicio nuevo solo vale la pena si lo puedes hacer bien. Antes de crecer, asegúrate de que tus clientes actuales siguen felices con lo que ya les das.\n\nTomás, de Montevideo, notó que en vacaciones sus clientes se iban de viaje y él se quedaba sin trabajo. Entonces creó el plan Casa Cuidada: dos visitas al día para alimentar, jugar y sacar al perro al patio, con reporte y fotos. En diciembre ganó más que en cualquier otro mes. Después invitó a su prima a trabajar con él los fines de semana y le enseñó su forma de hacer los reportes.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Pregunta a tres clientes qué otro servicio les ayudaría en su día a día.\n2. Elige una idea que puedas hacer bien con el tiempo que tienes.\n3. Ponle nombre, precio y reglas claras a ese nuevo servicio.\n4. Ofrécelo primero a tus clientes fijos con un descuento de lanzamiento.",
      },
    ],
    cierre:
      "Llegaste al final de esta guía, y ahora tienes todo para empezar: sabes conocer a cada perro, armar rutas seguras, comunicarte con los dueños, ponerle precio a tu trabajo, cuidar la salud de los peludos, conseguir clientes, organizar tus cuentas y crecer con nuevos servicios. Recuerda que cada familia te confía a alguien muy especial, así que la responsabilidad y la puntualidad son tu mejor publicidad. Empieza pequeño, aprende en cada paseo y mejora un poco cada semana.\n\nTu reto: esta semana arma tu ficha de perro y tu kit de paseo, y ofrece un paseo de prueba gratis a un vecino. Envíale tu reporte con foto al terminar y pídele su opinión.",
  },
  {
    clave: "mascotas-snacks",
    temaId: "mascotas",
    titulo: "Galletas caseras para mascotas",
    subtitulo: "Recetas sanas que puedes vender",
    autor: "Lola Huellitas",
    introduccion:
      "Hola, soy Lola. Todo empezó cuando mi perrita Canela dejó de comer los premios de tienda y decidí hornearle galletas en casa con avena y zanahoria. Le encantaron tanto que mis vecinos me pidieron para sus perros, y sin darme cuenta ya tenía mi primer negocio. Los dueños de mascotas quieren lo mejor para ellas, y un snack casero, sano y bonito es algo que compran con gusto una y otra vez.\n\nEn este ebook te enseño a hacerlo bien: qué ingredientes son seguros, cómo preparar recetas base, cómo empacar, dónde vender y cómo crecer sin perder la calidad. Verás historias de jóvenes emprendedores que empezaron en la cocina de su casa y pasos que puedes aplicar hoy. Una regla de oro antes de empezar: la salud de los animales va primero, así que consulta siempre con un veterinario. ¡Prende el horno y empecemos!",
    capitulos: [
      {
        titulo: "Ingredientes seguros",
        texto:
          "Lo más importante de tu negocio es que tus galletas sean seguras. Usa ingredientes sencillos y naturales como avena, harina de arroz, zanahoria, puré de calabaza o ahuyama, manzana sin semillas, banano, huevo y pollo cocido sin sal ni condimentos. Nunca uses chocolate, uvas, uvas pasas, cebolla, ajo ni xilitol, un endulzante que aparece en algunos productos sin azúcar: todos son peligrosos para perros y gatos. Evita también la sal, el azúcar y los condimentos. Antes de lanzar una receta, muéstrasela a un veterinario. Recuerda que cada mascota es diferente: algunas tienen alergias, así que ofrece siempre la lista de ingredientes completa.\n\nMariana, de Pereira, hizo una lista con dos columnas, ingredientes permitidos y prohibidos, y la pegó en la nevera de su cocina. Antes de crear cada receta, la consulta. También llevó sus tres recetas a la veterinaria del barrio, donde le confirmaron que eran seguras y le sugirieron reducir el tamaño para perros pequeños. Ese visto bueno se volvió su mejor argumento de venta.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe tu lista de ingredientes permitidos y prohibidos y pégala en la cocina.\n2. Revisa las etiquetas de todo lo que uses para descartar xilitol, sal o azúcar.\n3. Elige tres ingredientes base que consigas fácil y a buen precio.\n4. Pide una cita o escribe a un veterinario para que revise tus recetas.",
      },
      {
        titulo: "Recetas base",
        texto:
          "Empieza con pocas recetas y hazlas muy bien. Una receta base fácil es mezclar dos tazas de avena molida, un huevo y media taza de puré de calabaza. Amasa hasta que quede una masa suave, extiéndela con un rodillo, córtala con moldes divertidos de huesitos o huellas y hornéala a fuego medio unos veinticinco minutos, hasta que esté seca y dorada. Deja enfriar por completo antes de guardar. Pide siempre ayuda a un adulto con el horno y anota cantidades y tiempos exactos. Empieza con porciones pequeñas: un premio no debe reemplazar la comida principal, y conviene recomendarlo así a tus clientes.\n\nSebastián, de Santiago de Chile, creó tres sabores a partir de la misma masa: calabaza, zanahoria con manzana y pollo. Hizo pruebas pequeñas cada sábado y anotó en un cuaderno qué textura quedaba mejor y cuánto duraba cada galleta. Descubrió que si las horneaba un poco más tiempo a fuego bajo quedaban más crujientes y duraban más días. Así logró un producto igual en cada tanda.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Prepara la receta base de avena, huevo y calabaza en una tanda pequeña.\n2. Anota cantidades, temperatura, tiempo y cuántas galletas salieron.\n3. Prueba una variación cambiando solo un ingrediente seguro.\n4. Guarda una galleta de cada tanda para ver cuántos días se mantiene bien.",
      },
      {
        titulo: "Empaque y etiqueta",
        texto:
          "El empaque es lo primero que ve tu cliente y debe transmitir cuidado y confianza. Usa bolsas limpias que cierren bien, como bolsas con cierre o frascos de vidrio, para que las galletas no se humedezcan. En la etiqueta escribe el nombre de tu marca, el sabor, la lista completa de ingredientes, el peso, la fecha de elaboración y la fecha de vencimiento. Agrega una frase como consulta con tu veterinario si tu mascota tiene alergias. La transparencia da confianza y hace que te recomienden. Un buen empaque también protege el producto durante el transporte, así que pruébalo llevándolo en tu maleta un día entero.\n\nCatalina, de Bogotá, diseñó su etiqueta en el celular con una aplicación gratuita: un logo de huellita, colores alegres y los ingredientes en letra clara. Las imprimió en papel adhesivo y las pegó en bolsas kraft con una cinta de colores. Los clientes le decían que parecían de tienda especializada. Además, puso un código para escribirle por WhatsApp, y muchos repitieron su compra desde ahí.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Elige un empaque que cierre bien y proteja las galletas de la humedad.\n2. Escribe el texto de tu etiqueta con ingredientes, peso y fechas.\n3. Diseña un logo sencillo con el nombre de tu marca.\n4. Arma un paquete de muestra completo y tómale una foto bonita.",
      },
      {
        titulo: "Dónde vender",
        texto:
          "Tus galletas necesitan llegar a donde están los dueños de mascotas. Habla con veterinarias, peluquerías caninas y tiendas de barrio, y ofrece dejar algunos paquetes en consignación, es decir, que pagan solo lo que se vende. Visita parques donde la gente pasea a sus perros, siempre con permiso y acompañado. También vende por WhatsApp, Instagram y TikTok mostrando videos de perros probando tus galletas. Lleva siempre muestras: si al perro le gusta, el dueño compra. Antes de ir a un negocio, llama o escribe para pedir una cita corta; así te reciben con tiempo y atención.\n\nFelipe, de Asunción, preparó cincuenta galletas de muestra en bolsitas pequeñas con su etiqueta. El domingo fue al parque con su mamá y las regaló a dueños de perros, pidiéndoles que le escribieran si les gustaba. Esa semana recibió doce pedidos. Después habló con una peluquería canina que ahora regala una galleta suya después de cada baño y le compra veinte paquetes al mes.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Haz una lista de cinco lugares cerca de tu casa donde haya dueños de mascotas.\n2. Prepara diez bolsitas de muestra con tu etiqueta y tu contacto.\n3. Ensaya en voz alta cómo presentar tu producto en treinta segundos.\n4. Graba un video corto de un perro probando tu galleta, con permiso del dueño.",
      },
      {
        titulo: "Higiene y conservación",
        texto:
          "Aunque sean galletas para mascotas, debes prepararlas con la misma higiene que la comida para personas. Lávate bien las manos, recógete el cabello, limpia las superficies antes y después de cocinar y usa utensilios solo para tu negocio si puedes. Deja que las galletas se enfríen por completo antes de empacarlas, porque el vapor atrapado genera humedad y moho. Guárdalas en un lugar fresco y seco, y si llevan pollo o carne, conserva en la nevera y dales una vida más corta. Ante cualquier cambio de olor o color, no las vendas. Si un cliente te cuenta que su mascota se sintió mal, escúchalo con respeto, pide que consulte al veterinario y revisa tu proceso.\n\nLuciana, de Córdoba, perdió una tanda completa porque empacó las galletas todavía tibias y a los tres días tenían manchas. Aprendió la lección: ahora las deja enfriar sobre una rejilla durante dos horas y anota en cada bolsa la fecha de elaboración. Las galletas sin carne duran hasta dos semanas y las de pollo las vende por pedido para entregarlas frescas.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Escribe tu rutina de higiene en cinco pasos y pégala en la cocina.\n2. Consigue una rejilla para enfriar y un lugar fresco para guardar.\n3. Define cuántos días dura cada receta según tus pruebas.\n4. Separa las recetas con carne para venderlas solo por pedido.",
      },
      {
        titulo: "Costos y precio justo",
        texto:
          "Para que tu negocio funcione, cada paquete debe dejarte ganancia. Suma lo que gastas en una tanda: ingredientes, bolsas, etiquetas, cinta y una parte del gas o la luz del horno. Divide ese total entre el número de paquetes que salen y así conocerás el costo de cada uno. Luego súmale tu ganancia y compara con lo que cobran productos parecidos. Un precio justo cubre tus costos, paga tu tiempo y le parece razonable al cliente. No regales tu trabajo. Lleva estas cuentas en un cuaderno o en una hoja de cálculo para ver cada mes cuánto ganas de verdad.\n\nNicolás, de Medellín, vendía sus paquetes muy baratos porque le daba pena cobrar más. Un día hizo cuentas y descubrió que casi no ganaba nada. Calculó el costo exacto de cada paquete, subió un poco el precio y creó un combo de tres sabores con un pequeño descuento. Sus clientes no se quejaron y la mayoría eligió el combo, así que vendió más y ganó el doble.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Anota todo lo que compraste para tu última tanda y cuánto costó.\n2. Divide el total entre los paquetes que salieron para saber tu costo.\n3. Revisa precios de tres productos parecidos en tu zona o en internet.\n4. Define tu precio final y crea un combo que invite a comprar más.",
      },
      {
        titulo: "Fotos y redes que antojan",
        texto:
          "En redes sociales la gente compra con los ojos, así que tus fotos y videos deben antojar. Toma fotos con luz natural cerca de una ventana, sobre un fondo sencillo, y muestra la galleta de cerca para que se vea la textura. Los videos de perros probando tus galletas son oro: cortos, alegres y con música. Publica de forma constante, cuenta qué ingredientes usas y por qué son sanos, y responde rápido los mensajes. Pide siempre permiso antes de grabar a la mascota de otra persona. Sé honesto en tus publicaciones: nunca prometas que tus galletas curan enfermedades, porque eso solo lo puede decir un veterinario.\n\nGabriela, de San José, creó una serie en TikTok llamada El catador de la semana: cada viernes un perro diferente del barrio prueba una galleta nueva y ella muestra su reacción. Los dueños comparten los videos con orgullo y así llegan nuevos clientes. En dos meses pasó de vender a sus vecinos a recibir pedidos de otros barrios de su ciudad.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Toma cinco fotos de tus galletas con luz natural y elige la mejor.\n2. Escribe una descripción corta con tus ingredientes sanos y tu precio.\n3. Planea tres ideas de videos cortos para esta semana.\n4. Pide permiso a un vecino para grabar a su perro probando tu galleta.",
      },
      {
        titulo: "Crece con nuevos productos",
        texto:
          "Cuando tus galletas ya se vendan bien, puedes crecer con productos nuevos sin perder lo que te hizo especial. Algunas ideas: galletas para cumpleaños perrunos con forma de hueso grande, cajas de regalo para fechas especiales, premios de entrenamiento pequeñitos o una versión para gatos con ingredientes seguros para ellos, revisada por un veterinario. Escucha a tus clientes: ellos te dirán qué les falta. Lanza cada producto nuevo primero en tanda pequeña y mide cómo responde la gente. Crecer con calma es mejor que crecer rápido y fallar en la calidad de lo que ya vendes.\n\nEmilio, de Arequipa, notó que varios clientes le preguntaban por algo para celebrar el cumpleaños de su perro. Creó una caja con una galleta grande decorada con puré de calabaza, un pañuelo y una tarjeta con el nombre de la mascota. La vendió primero a cinco clientes fijos, ajustó el diseño y luego la lanzó en Instagram. Hoy las cajas de cumpleaños son su producto más vendido.",
      },
      {
        titulo: "",
        extra: true,
        texto:
          "Pasos para hoy:\n1. Pregunta a cinco clientes qué otro producto les gustaría comprarte.\n2. Elige una idea que puedas hacer con ingredientes seguros y tu equipo actual.\n3. Haz una tanda de prueba pequeña y pídele opinión a un veterinario.\n4. Ofrécela primero a tus clientes fijos con un precio de lanzamiento.",
      },
    ],
    cierre:
      "Ya tienes la receta completa para tu negocio: ingredientes seguros, recetas base, un empaque que da confianza, lugares donde vender, higiene impecable, precios justos, fotos que antojan e ideas para crecer. Recuerda que vendes salud y cariño para las mascotas, así que nunca uses ingredientes prohibidos y consulta con un veterinario ante cualquier duda. Empieza en pequeño, anota todo y mejora con cada tanda.\n\nTu reto: esta semana hornea tu primera tanda con la receta base, empácala con tu etiqueta y pide a tres perritos de tu barrio que sean tus catadores. Graba sus reacciones y pregunta a sus dueños qué mejorarían.",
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
