const bCol = () => {
  const b = (SKN[runSkin] || SKN.ecarlate).b || RED;
  return b === 'hue' ? `hsl(${(time * 90) % 360},90%,60%)` : b;
};
function drawShip(c, k) {
  const hue = `hsl(${(time * 90) % 360},90%,60%)`,
    s = k.s === 'hue' ? hue : k.s,
    co = k.k === 'hue' ? hue : k.k,
    fx = LQ && c === ctx ? '' : k.fx || '',
    T = time;
  if (fx) shipFx(c, k, s, co, fx, T, 0);
  let f = k.f;
  if (k.g) {
    const g = c.createLinearGradient(18, 0, -14, 0);
    g.addColorStop(0, k.f);
    g.addColorStop(1, k.g);
    f = g;
  }
  c.fillStyle = f;
  c.strokeStyle = s;
  c.lineWidth = fx === 'pul' ? 2.4 + Math.sin(T * 8) * 1.4 : 2;
  c.lineJoin = 'round';
  if (/glow|myth|flm2|halo|pul/.test(fx)) {
    c.shadowBlur = 12;
    c.shadowColor = s;
  }
  c.beginPath();
  (SHAPES[k.sh] || SHAPES.arrow).forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])));
  c.closePath();
  c.fill();
  c.stroke();
  c.shadowBlur = 0;
  c.fillStyle = co;
  c.beginPath();
  c.arc(-1, 0, 3.2, 0, TAU);
  c.fill();
  c.fillStyle = ((time * 3) | 0) % 2 ? '#fff' : co;
  c.fillRect(-12, 9, 3, 3);
  c.fillRect(-12, -12, 3, 3);
  if (fx) shipFx(c, k, s, co, fx, T, 1);
}
