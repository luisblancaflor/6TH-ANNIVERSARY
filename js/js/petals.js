// talulot na nahuhulog sa likod
const Petals = (() => {
  const c = $('#petals'), x = c.getContext('2d');
  const colors = ['#d62849', '#c9184a', '#f4a6bd', '#d4af37'];
  let list = [], w, h;

  function size() {
    const d = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    c.width = w * d; c.height = h * d;
    x.setTransform(d, 0, 0, d, 0, 0);
  }

  const petal = (px, py, vx, vy, once) => ({
    x: px, y: py, vx, vy, once,
    r: 4 + Math.random() * 6, a: Math.random() * 6, spin: (Math.random() - .5) * .04,
    c: colors[Math.random() * colors.length | 0],
  });

  function draw() {
    x.clearRect(0, 0, w, h);
    list = list.filter(p => !(p.once && p.y > h + 20));
    for (const p of list) {
      p.x += p.vx + Math.sin(p.a) * .3; p.y += p.vy; p.a += p.spin;
      if (p.once) { p.vy += .08; p.vx *= .98; }
      else if (p.y > h + 20) p.y = -20;
      x.save(); x.translate(p.x, p.y); x.rotate(p.a);
      x.globalAlpha = .6; x.fillStyle = p.c;
      x.beginPath(); x.ellipse(0, 0, p.r, p.r * .6, 0, 0, Math.PI * 2); x.fill();
      x.restore();
    }
    requestAnimationFrame(draw);
  }

  size(); addEventListener('resize', size);
  if (!calm) {
    for (let i = 0; i < 16; i++) list.push(petal(Math.random() * w, Math.random() * h, 0, .4 + Math.random() * .6));
    draw();
  }

  return {
    burst(px, py, n = 50) {
      if (calm) return;
      for (let i = 0; i < n; i++)
        list.push(petal(px, py, (Math.random() - .5) * 12, -Math.random() * 9, true));
    },
  };
})();
