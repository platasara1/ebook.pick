// PARTITURA de la presentación de ebook.pick. Única fuente de verdad: la música y las imágenes leen estos tiempos.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock, placeBar, makeChords } = MU;

  const FPS = 30;
  const FORMAT = U.pickFormat('16:9');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const WIDE = W / H > 1.2;
  const clock = makeClock({ bpm: 100, offset: 0 }); // 1 compás = 2.4 s
  const { T, BEAT } = clock;
  const DURATION = T(28) + 1.6; // ~68 s

  // Partes
  const S = {
    problema: [0, T(8)],      // compases 0-8: el problema, tono oscuro
    solucion: [T(8), T(26)],  // compases 8-26: la solución, tono morado y amarillo
    cierre: [T(26), DURATION],
  };

  // Armonía: problema (menor, tenso) y solución (mayor, alegre)
  const { chords, chordAt } = makeChords(clock, {
    Dm: { notes: ['D3', 'F3', 'A3'], bass: 'D2' },
    Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
    Gm: { notes: ['G3', 'Bb3', 'D4'], bass: 'G1' },
    A: { notes: ['A3', 'C#4', 'E4'], bass: 'A1' },
    C: { notes: ['C4', 'E4', 'G4'], bass: 'C2' },
    G: { notes: ['B3', 'D4', 'G4'], bass: 'G1' },
    Am: { notes: ['A3', 'C4', 'E4'], bass: 'A1' },
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F1' },
  }, [
    [0, 0, 4, 'Dm'], [2, 0, 4, 'Bb'], [4, 0, 4, 'Gm'], [6, 0, 4, 'A'],
    [8, 0, 4, 'C'], [10, 0, 4, 'G'], [12, 0, 4, 'Am'], [14, 0, 4, 'F'],
    [16, 0, 4, 'C'], [18, 0, 4, 'G'], [20, 0, 4, 'Am'], [22, 0, 4, 'F'],
    [24, 0, 2, 'C'], [25, 0, 1, 'G'], [26, 0, 2, 'C'],
  ]);

  // Melodía de la solución: una nota por tiempo, sobre los acordes
  const melodia = [];
  for (let bar = 8; bar < 26; bar++) {
    for (let b = 0; b < 4; b++) {
      const c = chordAt(T(bar, b));
      if (!c) continue;
      const tones = c.notes.map((n) => n + 12);
      melodia.push({ t: T(bar, b), dur: BEAT * 0.9, midi: tones[(b + bar) % tones.length] });
    }
  }
  // Acento final sobre el cierre
  melodia.push({ t: T(26), dur: 2.4, midi: m('C6') });

  // Momentos con sincronía (sonido y dibujo golpean juntos)
  const ev = { problema: 0, cut1: T(8), cut2: T(16), final: T(26) };
  const markers = {
    cut1: { t: ev.cut1, sync: 'av' },   // golpe + destello: pasa a la solución
    cut2: { t: ev.cut2, sync: 'av' },   // golpe + destello: pasa a la segunda pantalla
    final: { t: ev.final, sync: 'av' }, // acorde final + logo
  };

  // Textos (en compases, cada uno aparece sobre una línea de compás)
  const textos = [
    { t: T(0, 0.5), end: T(4), text: '¿Quieres hacer tu propio ebook?', x: 260, y: 300, size: 92 },
    { t: T(4, 0.5), end: T(8), text: 'Pero no sabes de qué escribir, cómo ordenarlo ni cómo diseñarlo.', x: 260, y: 300, size: 68 },
    { t: T(8, 0.5), end: T(10, 0), text: 'Paso 1: escribe tu idea', x: 260, y: 220, size: 84 },
    { t: T(10, 0), end: T(12, 0), text: 'Paso 2: Claude arma el título y los capítulos', x: 260, y: 220, size: 64 },
    { t: T(12, 0), end: T(14, 0), text: 'Paso 3: guárdalo en Mis ebooks', x: 260, y: 220, size: 72 },
    { t: T(14, 0), end: T(16, 0), text: 'Escoge el diseño que más te guste', x: 260, y: 220, size: 72 },
    { t: T(16, 0.5), end: T(20, 0), text: 'Lee ebooks de la comunidad, gratis', x: 260, y: 220, size: 84 },
    { t: T(20, 0), end: T(24, 0), text: 'Publica el tuyo y otros lo pueden leer', x: 260, y: 220, size: 68 },
    { t: T(24, 0.5), end: T(26), text: 'Tu ebook, hoy.', x: 260, y: 220, size: 84 },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, DURATION, clock, T, BEAT, S, m, chords, chordAt, melodia, ev, markers, textos };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
