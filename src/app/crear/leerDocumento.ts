// Lee un documento (PDF, Word o texto) EN EL NAVEGADOR y lo convierte en las partes del ebook.
// El archivo nunca sale del computador o celular de la persona.

export type Bloque = {
  tipo: "titulo" | "subtitulo" | "parrafo";
  texto: string;
};

export type Documento = {
  titulo: string;
  introduccion?: string;
  capitulos: { titulo: string; texto: string }[];
  cierre?: string;
  textoCompleto: string;
};

export async function leerDocumento(archivo: File): Promise<Documento> {
  const nombre = archivo.name.toLowerCase();
  let bloques: Bloque[];
  if (archivo.type === "application/pdf" || nombre.endsWith(".pdf")) {
    bloques = await leerPdf(archivo);
  } else if (nombre.endsWith(".docx")) {
    bloques = await leerWord(archivo);
  } else if (
    archivo.type.startsWith("text/") ||
    nombre.endsWith(".txt") ||
    nombre.endsWith(".md")
  ) {
    bloques = deTexto(await archivo.text());
  } else {
    throw new Error(
      "Ese tipo de archivo no lo puedo leer. Sube un PDF, un Word (.docx) o un .txt.",
    );
  }
  if (bloques.length === 0) {
    throw new Error(
      "No encontré texto en el documento. Si es un PDF escaneado (una foto), no se puede leer.",
    );
  }
  return organizar(bloques, archivo.name);
}

// ---------- PDF ----------

type Linea = { texto: string; tam: number; y: number };

async function leerPdf(archivo: File): Promise<Bloque[]> {
  const { getDocumentProxy } = await import("unpdf");
  const pdf = await getDocumentProxy(
    new Uint8Array(await archivo.arrayBuffer()),
  );
  const lineas: Linea[] = [];

  for (let n = 1; n <= pdf.numPages; n++) {
    const pagina = await pdf.getPage(n);
    const contenido = await pagina.getTextContent();
    let actual: Linea | null = null;
    for (const item of contenido.items) {
      if (!("str" in item)) continue;
      const tam = Math.abs(item.transform[3]) || item.height;
      const y = item.transform[5];
      // Si cambia mucho la altura, empieza otra línea aunque el PDF no lo marque.
      if (actual && Math.abs(actual.y - y) > tam * 0.5) {
        lineas.push(actual);
        actual = null;
      }
      if (!actual) actual = { texto: "", tam, y };
      actual.texto += item.str;
      actual.tam = Math.max(actual.tam, tam);
      if (item.hasEOL) {
        lineas.push(actual);
        actual = null;
      }
    }
    if (actual) lineas.push(actual);
  }

  const limpias = lineas
    .map((l) => ({ ...l, texto: l.texto.replace(/\s+/g, " ").trim() }))
    .filter((l) => l.texto.length > 0);
  if (limpias.length === 0) return [];

  // El tamaño "normal" es el de las líneas largas (el cuerpo del texto).
  const tamCuerpo =
    mediana(limpias.filter((l) => l.texto.length > 40).map((l) => l.tam)) ??
    mediana(limpias.map((l) => l.tam)) ??
    12;
  const hayTitulosGrandes = limpias.some((l) => l.tam > tamCuerpo * 1.15);
  if (!hayTitulosGrandes)
    return deTexto(limpias.map((l) => l.texto).join("\n"));

  const bloques: Bloque[] = [];
  let anterior: Linea | null = null;
  for (const l of limpias) {
    const esTitulo = l.tam > tamCuerpo * 1.15 && l.texto.length < 120;
    const ultimo = bloques[bloques.length - 1];
    const salto = anterior ? Math.abs(anterior.y - l.y) : 0;
    if (esTitulo) {
      // Un título que ocupa dos líneas se junta.
      if (
        ultimo &&
        ultimo.tipo === "subtitulo" &&
        anterior &&
        Math.abs(anterior.tam - l.tam) < 0.5 &&
        salto < l.tam * 1.6
      ) {
        ultimo.texto += " " + l.texto;
      } else {
        bloques.push({ tipo: "subtitulo", texto: l.texto });
      }
    } else if (
      ultimo &&
      ultimo.tipo === "parrafo" &&
      anterior &&
      salto < l.tam * 1.9
    ) {
      ultimo.texto += " " + l.texto;
    } else {
      bloques.push({ tipo: "parrafo", texto: l.texto });
    }
    anterior = l;
  }
  return bloques;
}

function mediana(numeros: number[]) {
  if (numeros.length === 0) return null;
  const orden = [...numeros].sort((a, b) => a - b);
  return orden[Math.floor(orden.length / 2)];
}

// ---------- Word ----------

async function leerWord(archivo: File): Promise<Bloque[]> {
  const mammoth = (await import("mammoth")).default;
  const { value: html } = await mammoth.convertToHtml(
    { arrayBuffer: await archivo.arrayBuffer() },
    {
      styleMap: [
        "p[style-name='Title'] => h1:fresh",
        "p[style-name='Subtitle'] => h2:fresh",
      ],
    },
  );
  const doc = new DOMParser().parseFromString(html, "text/html");
  const bloques: Bloque[] = [];
  let hayTitulo = false;
  for (const el of Array.from(doc.body.children)) {
    const texto = (el.textContent ?? "").replace(/\s+/g, " ").trim();
    if (!texto) continue;
    const etiqueta = el.tagName.toLowerCase();
    // Solo el primer título grande es el del ebook; los demás son capítulos.
    if (etiqueta === "h1" && !hayTitulo) {
      hayTitulo = true;
      bloques.push({ tipo: "titulo", texto });
    } else if (etiqueta === "h1") bloques.push({ tipo: "subtitulo", texto });
    else if (/^h[2-6]$/.test(etiqueta))
      bloques.push({ tipo: "subtitulo", texto });
    else if (etiqueta === "ul" || etiqueta === "ol") {
      const items = Array.from(el.querySelectorAll("li")).map(
        (li) => `• ${li.textContent?.trim()}`,
      );
      bloques.push({ tipo: "parrafo", texto: items.join("\n") });
    } else {
      // Un párrafo corto todo en negrita también funciona como subtítulo.
      const negrita = el.querySelector("strong");
      const todoNegrita = negrita && negrita.textContent?.trim() === texto;
      bloques.push({
        tipo: todoNegrita && texto.length < 90 ? "subtitulo" : "parrafo",
        texto,
      });
    }
  }
  return bloques;
}

// ---------- Texto ----------

function deTexto(texto: string): Bloque[] {
  const bloques: Bloque[] = [];
  const grupos = texto.replace(/\r/g, "").split(/\n\s*\n/);
  for (const grupo of grupos) {
    const lineas = grupo
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    let parrafo: string[] = [];
    const cerrarParrafo = () => {
      if (parrafo.length)
        bloques.push({ tipo: "parrafo", texto: parrafo.join(" ") });
      parrafo = [];
    };
    lineas.forEach((linea, i) => {
      const md = linea.match(/^(#{1,6})\s+(.*)$/);
      if (md) {
        cerrarParrafo();
        bloques.push({
          tipo: md[1].length === 1 ? "titulo" : "subtitulo",
          texto: md[2],
        });
        return;
      }
      const pareceTitulo =
        /^cap[ií]tulo\s+\d+/i.test(linea) ||
        (linea.length < 70 &&
          !/[.,;]$/.test(linea) &&
          (lineas.length === 1 || i === 0) &&
          grupos.length > 1);
      if (pareceTitulo) {
        cerrarParrafo();
        bloques.push({ tipo: "subtitulo", texto: linea.replace(/:$/, "") });
      } else {
        parrafo.push(linea);
      }
    });
    cerrarParrafo();
  }
  return bloques;
}

// ---------- Del documento a las partes del ebook ----------

function recortar(texto: string, max: number) {
  if (texto.length <= max) return texto;
  const corte = texto.slice(0, max);
  const punto = corte.lastIndexOf(". ");
  return (
    punto > max * 0.5 ? corte.slice(0, punto + 1) : corte.trimEnd() + "…"
  ).trim();
}

const esCierre = (t: string) =>
  /conclusi|cierre|despedida|palabras finales|para terminar|final/i.test(t);

function organizar(bloques: Bloque[], nombreArchivo: string): Documento {
  const textoCompleto = bloques.map((b) => b.texto).join("\n");
  const copia = [...bloques];

  // Título: el primer título; si no hay, el primer subtítulo; si no, el nombre del archivo.
  let titulo = nombreArchivo.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
  const iTitulo = copia.findIndex((b) => b.tipo === "titulo");
  const iSub = copia.findIndex((b) => b.tipo === "subtitulo");
  const iUsar = iTitulo >= 0 ? iTitulo : iSub === 0 ? 0 : -1;
  if (iUsar >= 0) titulo = copia.splice(iUsar, 1)[0].texto;

  // Lo que hay antes del primer subtítulo es la introducción.
  const intro: string[] = [];
  while (copia.length && copia[0].tipo !== "subtitulo")
    intro.push(copia.shift()!.texto);

  let capitulos: { titulo: string; texto: string }[] = [];
  for (const b of copia) {
    if (b.tipo !== "parrafo") capitulos.push({ titulo: b.texto, texto: "" });
    else if (capitulos.length) {
      const c = capitulos[capitulos.length - 1];
      c.texto = c.texto ? `${c.texto}\n\n${b.texto}` : b.texto;
    }
  }

  let introduccion = intro.join("\n\n");
  // Sin subtítulos: repartimos los párrafos en partes.
  if (capitulos.length === 0 && intro.length > 1) {
    const [primero, ...resto] = intro;
    introduccion = primero;
    const porParte = Math.max(1, Math.ceil(resto.length / 5));
    for (let i = 0; i < resto.length; i += porParte) {
      const texto = resto.slice(i, i + porParte).join("\n\n");
      const palabras = texto.split(/\s+/).slice(0, 6).join(" ");
      capitulos.push({ titulo: palabras.replace(/[.,;:]+$/, "") + "…", texto });
    }
  }

  // Si el último capítulo es una conclusión, pasa a ser el cierre.
  let cierre: string | undefined;
  const ultimo = capitulos[capitulos.length - 1];
  if (ultimo && capitulos.length > 1 && esCierre(ultimo.titulo)) {
    cierre = recortar(ultimo.texto, 900);
    capitulos = capitulos.slice(0, -1);
  }

  return {
    titulo: recortar(titulo, 120),
    introduccion: introduccion ? recortar(introduccion, 900) : undefined,
    capitulos: capitulos
      .slice(0, 20)
      .map((c) => ({
        titulo: recortar(c.titulo, 100),
        texto: recortar(c.texto, 1600),
      })),
    cierre,
    textoCompleto,
  };
}
