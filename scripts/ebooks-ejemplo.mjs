// Arma el SQL que carga los 30 ebooks de ejemplo en Supabase.
// Uso: node scripts/ebooks-ejemplo.mjs > ebooks-ejemplo.sql
// y luego se corre ese SQL en Supabase (SQL Editor). Se puede correr varias veces:
// cada ebook tiene un id fijo, así que se actualiza en vez de duplicarse.
// Para borrarlos todos: delete from ebooks where user_id = 'ejemplo-ebookpick';
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { modelos } from "../src/content/ejemplo.ts";
import {
  ebooksEjemplo,
  disenosEjemplo,
  coloresEjemplo,
} from "../src/content/ebooks-ejemplo.ts";

const USUARIO = "ejemplo-ebookpick";
const total = ebooksEjemplo.length;

// Id fijo a partir de la clave, con forma de uuid.
function idFijo(clave) {
  const h = createHash("sha1")
    .update(`ebookpick-ejemplo:${clave}`)
    .digest("hex");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-5${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`;
}

const texto = (s) => `'${String(s).replace(/'/g, "''")}'`;

// --solo clave1,clave2 arma el SQL solo de esos ebooks.
const iSolo = process.argv.indexOf("--solo");
const solo = iSolo > 0 ? process.argv[iSolo + 1].split(",") : null;
// Borradores largos opcionales: src/content/ebooks-largos/<clave>.json
const largo = (clave) => {
  const f = new URL(
    `../src/content/ebooks-largos/${clave}.json`,
    import.meta.url,
  );
  return existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : {};
};

const filas = ebooksEjemplo.flatMap((e0, i) => {
  if (solo && !solo.includes(e0.clave)) return [];
  const e = { ...e0, ...largo(e0.clave) };
  // Los "Pasos para hoy" van en una página aparte, justo después del capítulo.
  const SEP = "\n\nPasos para hoy:";
  e.capitulos = e.capitulos.flatMap((c) => {
    const k = c.texto.indexOf(SEP);
    return k < 0
      ? [c]
      : [
          { titulo: c.titulo, texto: c.texto.slice(0, k) },
          { titulo: "", extra: true, texto: c.texto.slice(k + 2) },
        ];
  });
  // Texto alineado a la izquierda, como en un libro (los títulos quedan como están).
  const izquierda = { alineacion: "left" };
  const elementos = { intro: izquierda, cierre: izquierda };
  e.capitulos.forEach((_, n) => (elementos[`cap:${n}:texto`] = izquierda));
  const m = modelos.find((x) => x.id === e.temaId);
  if (!m) throw new Error(`Tema desconocido: ${e.temaId}`);
  // Para leer solo se usa el tema, el emoji y los colores (estos ebooks no se editan).
  const modelo = {
    id: m.id,
    tema: m.tema,
    emoji: m.emoji,
    subtitulo: m.subtitulo,
    portada: m.portada,
    introduccion: "",
    capitulos: [],
    cierre: "",
  };
  // Posición en la biblioteca: mezcla los temas (7 y 30 no tienen divisores comunes).
  const pos = (i * 7) % total;
  const diseno = disenosEjemplo[pos % disenosEjemplo.length];
  const colores = coloresEjemplo[pos % coloresEjemplo.length];
  // Fechas antes de hoy: los ebooks de la comunidad siempre salen primero.
  const fecha = new Date(Date.UTC(2026, 11, 10, 15) - pos * 86400000);
  const datos = {
    idea: [e.titulo, ...e.capitulos.map((c) => c.titulo)].join("\n"),
    temaId: e.temaId,
    ebook: {
      modelo,
      titulo: e.titulo,
      subtitulo: e.subtitulo,
      autor: e.autor,
      introduccion: e.introduccion,
      capitulos: e.capitulos,
      cierre: e.cierre,
    },
    diseno,
    estilo: { tamano: "m" },
    colores,
    elementos,
    textos: {},
  };
  return [
    `(${texto(idFijo(e.clave))}, ${texto(USUARIO)}, ${texto(e.titulo)}, ${texto(diseno)}, ${texto(JSON.stringify(datos))}::jsonb, ${texto(e.autor)}, true, ${texto(fecha.toISOString())})`,
  ];
});

console.log(`insert into ebooks (id, user_id, titulo, diseno, datos, autor, publicado, publicado_en) values
${filas.join(",\n")}
on conflict (id) do update set
  titulo = excluded.titulo, diseno = excluded.diseno, datos = excluded.datos,
  autor = excluded.autor, publicado = true, publicado_en = excluded.publicado_en
where ebooks.user_id = '${USUARIO}';`);
