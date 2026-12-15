// Puente entre la página y Claude. Corre solo en el servidor (Vercel):
// la clave ANTHROPIC_API_KEY nunca llega al navegador ni a GitHub.
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";

const MODELO = "claude-opus-5-5";

const EbookSchema = z.object({
  titulo: z.string(),
  subtitulo: z.string(),
  introduccion: z.string(),
  capitulos: z.array(z.object({ titulo: z.string(), texto: z.string() })),
  cierre: z.string(),
});

const PedidoSchema = z.discriminatedUnion("modo", [
  z.object({
    modo: z.literal("ebook"),
    idea: z.string().min(3).max(4000),
    tema: z.string().max(60),
  }),
  z.object({
    modo: z.literal("chat"),
    preguntas: z
      .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(4000) }))
      .min(1)
      .max(30),
    ebook: z.string().max(12000).optional(),
  }),
]);

const SISTEMA_EBOOK = `Eres el asistente de ebook.pick, una app que ayuda a emprendedores y creadores de contenido a crear ebooks.
A partir de la idea de la persona, arma la estructura de un ebook en español: un título atractivo, un subtítulo, una introducción corta, entre 4 y 7 capítulos y un cierre.
Si la idea ya trae temas o capítulos, respétalos y ordénalos. Cada capítulo lleva un título claro y un texto de 2 a 4 frases que explique qué va en ese capítulo, con un ejemplo o consejo concreto.
Escribe con un tono cercano y práctico, sin palabras rebuscadas.`;

const SISTEMA_CHAT = `Eres el asistente de ebook.pick, una app que ayuda a emprendedores y creadores de contenido a crear ebooks.
Responde en español, cercano y claro, en pocas frases o en una lista corta. Ayuda con ideas de ebook, títulos, capítulos, textos, a quién venderlo y cómo darlo a conocer.
Si te preguntan algo que no tiene que ver con crear ebooks o con el emprendimiento, responde con amabilidad y vuelve al tema del ebook.`;

function respuestaError(mensaje: string, estado: number) {
  return Response.json({ error: mensaje }, { status: estado });
}

export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return respuestaError("Claude todavía no está conectado: falta la clave en Vercel.", 503);
  }

  let pedido: z.infer<typeof PedidoSchema>;
  try {
    pedido = PedidoSchema.parse(await request.json());
  } catch {
    return respuestaError("No entendí el pedido. Revisa lo que escribiste e inténtalo otra vez.", 400);
  }

  const client = new Anthropic();

  try {
    if (pedido.modo === "ebook") {
      const respuesta = await client.beta.messages.parse({
        model: MODELO,
        max_tokens: 16000,
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        output_config: { effort: "low", format: betaZodOutputFormat(EbookSchema) },
        system: SISTEMA_EBOOK,
        messages: [{ role: "user", content: `Temática: ${pedido.tema}\n\nMi idea:\n${pedido.idea}` }],
      });
      if (respuesta.stop_reason === "refusal" || !respuesta.parsed_output) {
        return respuestaError("Claude no pudo armar este ebook. Prueba escribiendo la idea de otra forma.", 422);
      }
      return Response.json({ ebook: respuesta.parsed_output });
    }

    const mensajes: Anthropic.Beta.BetaMessageParam[] = pedido.ebook
      ? [
          { role: "user", content: `Este es el ebook en el que estoy trabajando:\n${pedido.ebook}` },
          { role: "assistant", content: "¡Perfecto! Ya lo leí. ¿En qué te ayudo?" },
          ...pedido.preguntas,
        ]
      : pedido.preguntas;
    if (mensajes[0].role !== "user") {
      return respuestaError("La conversación debe empezar con una pregunta.", 400);
    }

    const respuesta = await client.beta.messages.create({
      model: MODELO,
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low" },
      system: SISTEMA_CHAT,
      messages: mensajes,
    });
    if (respuesta.stop_reason === "refusal") {
      return respuestaError("Claude no puede responder esa pregunta. Prueba con otra.", 422);
    }
    const texto = respuesta.content
      .map((b) => (b.type === "text" ? b.text : ""))
      .join("")
      .trim();
    return Response.json({ respuesta: texto });
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError) {
      return respuestaError("La clave de Claude no es válida. Revísala en Vercel.", 502);
    }
    if (error instanceof Anthropic.RateLimitError) {
      return respuestaError("Claude está recibiendo muchas preguntas. Espera un momento e inténtalo otra vez.", 429);
    }
    if (error instanceof Anthropic.APIError) {
      return respuestaError("Claude tuvo un problema. Inténtalo otra vez en un momento.", 502);
    }
    return respuestaError("No se pudo conectar con Claude. Revisa tu internet e inténtalo otra vez.", 500);
  }
}
