// IMAGEN de la presentación: cada cuadro es una función de t (sin estado), así queda igual en cada render.
(function () {
  const U = globalThis.U, G = globalThis.G, Studio = globalThis.Studio, S = globalThis.SCORE;
  const { clamp, ease } = U;
  const { W, H, ev, T, BEAT, clock } = S;
  const PURPURA = '#6D28D9', AMARILLO = '#FACC15', CREMA = '#FFF8EE', OSCURO = '#1C1A33';
  let inicio = null, leer = null;

  // fondo según la parte: oscuro en el problema, morado en la solución, morado oscuro en el cierre
  function fondo(ctx, t) {
    const enSolucion = t >= S.S.solucion[0];
    const c1 = t < ev.cut1 ? OSCURO : (t < ev.final ? PURPURA : '#4C1D95');
    const c2 = t < ev.cut1 ? '#2A2550' : (t < ev.final ? '#5B21B6' : '#3B0F7A');
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, c1); g.addColorStop(1, c2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // latido suave sobre el compás cuando ya empieza la solución
    if (enSolucion && t < ev.final) {
      const p = clock.phase(t);
      ctx.fillStyle = `rgba(250,204,21,${0.05 * (1 - p)})`;
      ctx.fillRect(0, 0, W, H);
    }
  }

  // texto grande, centrado, que aparece con un corte limpio
  function texto(ctx, tx, t) {
    if (t < tx.t || t >= tx.end) return;
    const a = clamp((t - tx.t) / 0.25);
    const y = H * 0.22;
    const palabras = tx.text;
    const ancho = W * 0.8;
    G.text(ctx, palabras, W / 2, y, { size: tx.size * (W / 1920), fam: 'Inter', weight: 800, color: CREMA, align: 'center', alpha: a });
  }

  // captura de pantalla dentro de una tarjeta redondeada, con un zoom muy suave
  function captura(ctx, img, t, t0, t1) {
    if (!img || !img.width || t < t0 || t >= t1) return;
    const a = clamp((t - t0) / 0.5);
    const w = W * 0.56, h = w * 0.62, x = (W - w) / 2, y = H * 0.36;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, 24); else ctx.rect(x, y, w, h);
    ctx.fillStyle = CREMA; ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.clip();
    G.kenBurns(ctx, img, x, y, w, h, t, t0, t1, { from: { zoom: 1.0, x: 0.5, y: 0.0 }, to: { zoom: 1.06, x: 0.5, y: 0.2 } });
    ctx.restore();
  }

  // logo y dirección al final
  function cierre(ctx, t) {
    if (t < ev.final) return;
    const a = ease.outBack(clamp((t - ev.final) / 0.5), 2);
    const cy = H * 0.42;
    ctx.save();
    ctx.globalAlpha = clamp((t - ev.final) / 0.3);
    G.text(ctx, 'ebook.pick', W / 2, cy, { size: 220 * (W / 1920) * a, fam: 'Inter', weight: 900, color: CREMA, align: 'center' });
    G.text(ctx, 'ebook-pick.vercel.app', W / 2, cy + 170 * (H / 1080), { size: 64 * (W / 1920), fam: 'Inter', weight: 500, color: AMARILLO, align: 'center' });
    ctx.restore();
  }

  // destello al cambiar de escena (cada corte se ve y se oye)
  function destello(ctx, t) {
    for (const c of [ev.cut1, ev.cut2, ev.final]) {
      const d = t - c;
      if (d >= 0 && d < 0.25) { ctx.fillStyle = `rgba(255,250,235,${0.6 * (1 - d / 0.25)})`; ctx.fillRect(0, 0, W, H); }
    }
  }

  Studio.film({
    init: async () => {
      inicio = await Studio.loadImage('assets/inicio.png');
      leer = await Studio.loadImage('assets/leer.png');
    },
    draw(ctx, t) {
      fondo(ctx, t);
      for (const tx of S.textos) texto(ctx, tx, t);
      captura(ctx, inicio, t, ev.cut1, ev.cut2);
      captura(ctx, leer, t, ev.cut2, ev.final);
      cierre(ctx, t);
      destello(ctx, t);
    },
    post: { vignette: 0.25, grain: 0.02 },
  });
})();
