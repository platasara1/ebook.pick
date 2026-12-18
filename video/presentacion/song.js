// MÚSICA de la presentación: se genera desde score.js (sin pistas de terceros).
//   node song.js   -> out/music.wav
const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const drums = bus(), bass = bus(), pad = bus(), lead = bus(), fx = bus(), verb = bus();

// Batería: suave en el problema, groove en la solución
const K = I.kick(), SN = I.snare(), CL = I.clap(), HC = I.hat(false, 11), HO = I.hat(true, 14);
clock.eachStep(8, 28, 8, (t, b, s) => {
  if (t >= sc.S.solucion[0]) {
    if (s % 4 === 0) drums.addMono(K, t, 0.9);
    if (s % 8 === 4) { drums.addMono(SN, t, 0.5); verb.addMono(SN, t, 0.15); }
    drums.addMono(HC, t, s % 2 ? 0.12 : 0.2, s % 2 ? 0.3 : -0.3);
  }
});
drums.addMono(I.crash(18), ev.final, 0.5, 0);
drums.addMono(CL, ev.cut1, 0.6); drums.addMono(CL, ev.cut2, 0.6);

// Bajo: raíz de cada acorde
clock.eachStep(0, 28, 4, (t, b, s) => {
  const c = sc.chordAt(t);
  if (!c || (s % 2)) return;
  const dur = BEAT * 1.6;
  bass.addMono(I.bass(c.bass + 12, dur, { sub: 0.6 }), t, t >= sc.S.solucion[0] ? 0.55 : 0.4);
});

// Pads: los acordes
for (const c of sc.chords) {
  const dur = c.t1 - c.t0;
  for (const n of c.notes) {
    const { L, R } = I.padNote(n, dur, { cutoff: 1400, attack: 0.4, release: 1.2 });
    pad.addStereo(L, R, c.t0, 0.07);
  }
}

// Melodía (marimba) que acompaña la solución
for (const n of sc.melodia) {
  const x = I.marimba(n.midi, { thock: 0 });
  lead.addMono(x, n.t, 0.4, n.t < sc.S.solucion[0] ? 0.2 : 0);
  verb.addMono(x, n.t, 0.18);
}

// Efectos ligados a los momentos clave
fx.addMono(I.noiseSweep(T(7, 2), 200, 6000, { q: 0.9, pink: true }), ev.cut1 - BEAT, 0.35); // subida
fx.addMono(I.subBoom(2.0), ev.cut1, 0.6);
fx.addMono(I.subBoom(2.0), ev.cut2, 0.5);
fx.addMono(I.subBoom(2.8), ev.final, 0.7);

const stems = { drums, bass, pad, lead, fx, verb: reverb(verb, { room: 0.7, damp: 0.35 }) };
const GAIN = { drums: 0.5, bass: 0.8, pad: 1.6, lead: 1.1, fx: 0.8, verb: 1 };
const out = path.join(__dirname, 'out');
const mix = MIX.mixdown(stems, GAIN, { stemDir: process.env.STEMS ? out : null });
MIX.highpass(mix, 22);
MIX.fadeOut(mix, DURATION - 1.6, DURATION);
const M = MIX.master(mix, parseFloat(process.env.DRIVE || '0.8'), undefined, { lufs: process.env.LUFS ? parseFloat(process.env.LUFS) : -14 });
MIX.writeWav(path.join(out, 'music.wav'), mix);
console.log(`wrote out/music.wav (${DURATION.toFixed(2)}s${M.lufs !== undefined ? `, ${M.lufs.toFixed(1)} LUFS` : ''})`);
