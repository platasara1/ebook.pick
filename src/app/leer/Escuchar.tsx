"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { medir } from "@/lib/medir";
import type { Ebook } from "../crear/Plantilla";

// Reproductor para escuchar un ebook con la voz que ya trae el aparato (gratis).

type Parte = { seccion: number; texto: string };
type Seccion = { nombre: string };
type Estado = "listo" | "hablando" | "pausa";

const VELOCIDADES = [0.8, 1, 1.25];
const CLAVE_VOZ = "ebookpick-voz";
const CLAVE_VELOCIDAD = "ebookpick-velocidad";

// Corta el texto en pedacitos (párrafos y, si son largos, frases) para que la voz no se corte.
function trocear(texto: string): string[] {
  const salida: string[] = [];
  for (const parrafo of texto.split(/\n+/)) {
    const limpio = parrafo.trim();
    if (!limpio) continue;
    if (limpio.length <= 240) {
      salida.push(limpio);
      continue;
    }
    let actual = "";
    for (const frase of limpio.split(/(?<=[.!?…:])\s+/)) {
      if ((actual + " " + frase).length > 240 && actual) {
        salida.push(actual);
        actual = frase;
      } else {
        actual = actual ? `${actual} ${frase}` : frase;
      }
    }
    if (actual) salida.push(actual);
  }
  return salida;
}

// Arma lo que se lee, en orden: inicio, capítulos (con sus páginas extra) y cierre.
function armarLectura(ebook: Ebook) {
  const secciones: Seccion[] = [{ nombre: "Introducción" }];
  const partes: Parte[] = [];
  const agregar = (seccion: number, texto: string) =>
    trocear(texto).forEach((t) => partes.push({ seccion, texto: t }));

  agregar(0, `${ebook.titulo}. De ${ebook.autor}.`);
  agregar(0, ebook.introduccion);

  let numero = 0;
  for (const cap of ebook.capitulos) {
    if (!cap.extra || secciones.length === 1) {
      numero += 1;
      secciones.push({ nombre: `Capítulo ${numero} · ${cap.titulo}` });
      agregar(secciones.length - 1, `Capítulo ${numero}. ${cap.titulo}.`);
    }
    agregar(secciones.length - 1, cap.texto);
  }

  if (ebook.cierre.trim()) {
    secciones.push({ nombre: "Cierre" });
    agregar(secciones.length - 1, ebook.cierre);
  }
  return { secciones, partes };
}

// Pone primero las voces que suelen sonar más naturales.
function puntaje(voz: SpeechSynthesisVoice) {
  let p = 0;
  if (/natural|neural|online|premium|enhanced|google/i.test(voz.name)) p += 10;
  if (/^es[-_](CO|MX|US|419|AR|CL|PE)/i.test(voz.lang)) p += 5;
  if (voz.localService === false) p += 1;
  return p;
}

export default function Escuchar({ ebook }: { ebook: Ebook }) {
  const { secciones, partes } = useMemo(() => armarLectura(ebook), [ebook]);

  const [soportado, setSoportado] = useState(true);
  const [voces, setVoces] = useState<SpeechSynthesisVoice[]>([]);
  const [vozNombre, setVozNombre] = useState("");
  const [velocidad, setVelocidad] = useState(1);
  const [estado, setEstado] = useState<Estado>("listo");
  const [indice, setIndice] = useState(0);

  // Cada vez que paramos o saltamos, sube este número: así una voz vieja no sigue leyendo.
  const turno = useRef(0);
  const yaMedido = useRef(false);

  // Carga las voces en español del aparato (llegan un poquito después de abrir la página).
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSoportado(false);
      return;
    }
    const synth = window.speechSynthesis;
    let guardada = "";
    try {
      guardada = localStorage.getItem(CLAVE_VOZ) ?? "";
      const v = Number(localStorage.getItem(CLAVE_VELOCIDAD));
      if (VELOCIDADES.includes(v)) setVelocidad(v);
    } catch {
      // Sin localStorage, usamos lo de siempre.
    }

    const cargar = () => {
      const enEspanol = synth
        .getVoices()
        .filter((v) => v.lang.toLowerCase().startsWith("es"))
        .sort((a, b) => puntaje(b) - puntaje(a));
      setVoces(enEspanol);
      setVozNombre((actual) => {
        if (actual && enEspanol.some((v) => v.name === actual)) return actual;
        if (guardada && enEspanol.some((v) => v.name === guardada)) return guardada;
        return enEspanol[0]?.name ?? "";
      });
    };
    cargar();
    synth.addEventListener("voiceschanged", cargar);
    return () => {
      synth.removeEventListener("voiceschanged", cargar);
      turno.current += 1;
      synth.cancel();
    };
  }, []);

  function hablar(desde: number) {
    const synth = window.speechSynthesis;
    turno.current += 1;
    const miTurno = turno.current;
    synth.cancel();

    if (desde >= partes.length) {
      setEstado("listo");
      setIndice(0);
      return;
    }
    setIndice(desde);
    setEstado("hablando");

    const frase = new SpeechSynthesisUtterance(partes[desde].texto);
    const voz = voces.find((v) => v.name === vozNombre);
    if (voz) frase.voice = voz;
    frase.lang = voz?.lang ?? "es-ES";
    frase.rate = velocidad;
    frase.onend = () => {
      if (turno.current === miTurno) hablar(desde + 1);
    };
    frase.onerror = () => {
      if (turno.current === miTurno) setEstado("listo");
    };
    synth.speak(frase);
  }

  // Pausar = parar y recordar dónde íbamos (así funciona igual en todos los celulares).
  function pausar() {
    turno.current += 1;
    window.speechSynthesis.cancel();
    setEstado("pausa");
  }

  function detener() {
    turno.current += 1;
    window.speechSynthesis.cancel();
    setEstado("listo");
    setIndice(0);
  }

  function botonPrincipal() {
    if (estado === "hablando") return pausar();
    if (!yaMedido.current) {
      medir("ebook_escuchado");
      yaMedido.current = true;
    }
    hablar(indice);
  }

  function irASeccion(seccion: number) {
    const destino = partes.findIndex((p) => p.seccion === seccion);
    if (destino < 0) return;
    if (estado === "hablando") hablar(destino);
    else setIndice(destino);
  }

  // Si cambia la voz o la velocidad mientras habla, sigue desde el mismo pedacito.
  function cambiarVoz(nombre: string) {
    setVozNombre(nombre);
    try {
      localStorage.setItem(CLAVE_VOZ, nombre);
    } catch {}
  }
  function cambiarVelocidad(v: number) {
    setVelocidad(v);
    try {
      localStorage.setItem(CLAVE_VELOCIDAD, String(v));
    } catch {}
  }
  const ultimoAjuste = useRef({ vozNombre, velocidad });
  useEffect(() => {
    const antes = ultimoAjuste.current;
    ultimoAjuste.current = { vozNombre, velocidad };
    if (estado === "hablando" && (antes.vozNombre !== vozNombre || antes.velocidad !== velocidad)) {
      hablar(indice);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vozNombre, velocidad]);

  const seccionActual = partes[indice]?.seccion ?? 0;
  const textoBoton = estado === "hablando" ? "Pausa" : estado === "pausa" ? "Seguir" : "Escuchar";
  const boton =
    "min-h-11 rounded-full border-[1.5px] border-morado px-4 text-sm font-semibold text-morado transition hover:bg-lila disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-morado";

  if (!soportado) {
    return (
      <section className="w-full max-w-xl rounded-[2rem] border-2 border-border bg-background px-6 py-5 text-center text-muted">
        Tu navegador no puede leer en voz alta. Prueba en Chrome, Edge o Safari.
      </section>
    );
  }

  return (
    <section
      aria-label="Escuchar este ebook"
      className="w-full max-w-xl rounded-[2rem] border-2 border-border bg-background px-5 py-6 shadow-[0_18px_40px_-24px_rgba(80,60,110,0.35)] md:px-7"
    >
      <p className="font-mano text-2xl text-morado">Escúchalo en voz alta</p>
      <p className="mt-1 font-elegante text-lg leading-snug" aria-live="polite">
        {estado === "listo" && indice === 0 ? "Toca Escuchar para empezar" : secciones[seccionActual]?.nombre}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => irASeccion(seccionActual - 1)}
          disabled={seccionActual === 0}
          aria-label="Capítulo anterior"
          className={`${boton} w-11 px-0`}
        >
          ‹
        </button>
        <button
          type="button"
          onClick={botonPrincipal}
          className="min-h-12 flex-1 rounded-full bg-morado px-6 text-base font-semibold text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-morado"
        >
          {textoBoton}
        </button>
        <button
          type="button"
          onClick={() => irASeccion(seccionActual + 1)}
          disabled={seccionActual >= secciones.length - 1}
          aria-label="Capítulo siguiente"
          className={`${boton} w-11 px-0`}
        >
          ›
        </button>
        <button type="button" onClick={detener} disabled={estado === "listo" && indice === 0} className={boton}>
          Detener
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
        <div className="flex items-center gap-1" role="group" aria-label="Velocidad">
          <span className="mr-1 text-muted">Velocidad</span>
          {VELOCIDADES.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => cambiarVelocidad(v)}
              aria-pressed={velocidad === v}
              className={`min-h-11 rounded-full px-3 font-semibold transition focus-visible:outline-2 focus-visible:outline-morado ${
                velocidad === v ? "bg-lila text-morado" : "text-muted hover:text-morado"
              }`}
            >
              {v}x
            </button>
          ))}
        </div>
        {voces.length > 0 && (
          <label className="flex min-w-0 flex-1 items-center gap-2">
            <span className="text-muted">Voz</span>
            <select
              value={vozNombre}
              onChange={(e) => cambiarVoz(e.target.value)}
              className="min-h-11 min-w-0 flex-1 rounded-full border-[1.5px] border-border bg-background px-3 text-base focus-visible:outline-2 focus-visible:outline-morado"
            >
              {voces.map((v) => (
                <option key={v.name} value={v.name}>
                  {v.name.replace(/^(Microsoft|Google)\s+/, "")} ({v.lang})
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
    </section>
  );
}
