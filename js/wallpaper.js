/* Wallpaper: violet in the spirit of a late-2000s Linux desktop,
   a soft glow and a few ribbons of light that drift very slowly */
(() => {
  const cv = document.getElementById('space'),
    x = cv.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W, H, D;
  // each ribbon: vertical position, thickness, waves, phase, speed, opacity, colour
  const RIBBONS = [
    { y: 0.62, th: 0.16, k: 1.1, ph: 0.4, sp: 0.06, a: 0.16, c: '190, 140, 255' },
    { y: 0.7, th: 0.09, k: 1.6, ph: 2.1, sp: -0.05, a: 0.22, c: '214, 176, 255' },
    { y: 0.55, th: 0.05, k: 2.0, ph: 4.0, sp: 0.08, a: 0.2, c: '238, 220, 255' },
    { y: 0.78, th: 0.22, k: 0.8, ph: 1.0, sp: -0.03, a: 0.12, c: '140, 70, 230' },
    { y: 0.48, th: 0.12, k: 0.9, ph: 5.2, sp: 0.04, a: 0.1, c: '200, 120, 255' },
  ];
  function size() {
    D = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth;
    H = innerHeight;
    cv.width = Math.round(W * D);
    cv.height = Math.round(H * D);
    x.setTransform(D, 0, 0, D, 0, 0);
  }
  const curve = (r, X, t, off) => {
    const u = X / W;
    return (
      H *
      (r.y +
        off +
        0.09 * Math.sin(u * Math.PI * r.k + r.ph + t * r.sp) +
        0.05 * Math.sin(u * Math.PI * r.k * 2.3 - r.ph + t * r.sp * 0.7) -
        0.12 * u)
    );
  };
  function draw(t) {
    // base: deep violet, brightening low on the right
    const g = x.createLinearGradient(0, 0, W * 0.6, H * 1.1);
    g.addColorStop(0, '#120821');
    g.addColorStop(0.45, '#32175c');
    g.addColorStop(0.8, '#5f2ba3');
    g.addColorStop(1, '#7d3fc9');
    x.globalCompositeOperation = 'source-over';
    x.globalAlpha = 1;
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    // soft glow
    const gx = W * (0.72 + 0.03 * Math.sin(t * 0.01)),
      gy = H * 0.62;
    const glow = x.createRadialGradient(gx, gy, 0, gx, gy, Math.max(W, H) * 0.55);
    glow.addColorStop(0, 'rgba(190, 120, 255, .35)');
    glow.addColorStop(0.4, 'rgba(130, 60, 220, .12)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    x.fillStyle = glow;
    x.fillRect(0, 0, W, H);
    // ribbons of light, added on top
    x.globalCompositeOperation = 'lighter';
    const step = Math.max(8, W / 120);
    RIBBONS.forEach(r => {
      const half = (r.th * H) / 2;
      x.beginPath();
      for (let X = 0; X <= W + step; X += step)
        x.lineTo(X, curve(r, X, t, 0) - half * (0.4 + 0.6 * Math.sin((X / W) * Math.PI)));
      for (let X = W + step; X >= 0; X -= step)
        x.lineTo(X, curve(r, X, t, 0) + half * (0.4 + 0.6 * Math.sin((X / W) * Math.PI)));
      x.closePath();
      const f = x.createLinearGradient(0, 0, W, 0);
      f.addColorStop(0, `rgba(${r.c}, 0)`);
      f.addColorStop(0.5, `rgba(${r.c}, ${r.a})`);
      f.addColorStop(1, `rgba(${r.c}, ${r.a * 0.3})`);
      x.fillStyle = f;
      x.fill();
      // a thin bright edge along the top of the ribbon
      x.beginPath();
      for (let X = 0; X <= W + step; X += step)
        x.lineTo(X, curve(r, X, t, 0) - half * (0.4 + 0.6 * Math.sin((X / W) * Math.PI)));
      x.strokeStyle = f;
      x.lineWidth = 1.5;
      x.globalAlpha = 0.9;
      x.stroke();
      x.globalAlpha = 1;
    });
    x.globalCompositeOperation = 'source-over';
    // darken the top a little so the windows stand out
    const v = x.createLinearGradient(0, 0, 0, H);
    v.addColorStop(0, 'rgba(6, 2, 14, .45)');
    v.addColorStop(0.5, 'rgba(6, 2, 14, 0)');
    x.fillStyle = v;
    x.fillRect(0, 0, W, H);
  }
  size();
  draw(0);
  if (!still) {
    let last = 0,
      t = 0;
    (function loop(now) {
      if (now - last > 66) {
        t++;
        draw(t);
        last = now;
      }
      requestAnimationFrame(loop);
    })(0);
  }
  let rt;
  addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      size();
      draw(0);
    }, 150);
  });
})();
