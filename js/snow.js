// Qishki qor: faqat dekabr-fevral oylarida yog'adi
(() => {
  if (![11, 0, 1].includes(new Date().getMonth())) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("canvas"), x = c.getContext("2d");
  c.setAttribute("aria-hidden", "true");
  c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:15";
  document.body.appendChild(c);
  let w, h, flakes = [], last = 0;
  const flake = y => ({ x: Math.random() * w, y, r: 1 + Math.random() * 2.2, v: 18 + Math.random() * 30, p: Math.random() * 6.28 });
  // naqshli qor parchasi: 6 ta shoxli yulduz
  const big = y => ({ big: true, x: Math.random() * w, y, r: 7 + Math.random() * 7, v: 14 + Math.random() * 16, p: Math.random() * 6.28, s: (Math.random() - .5) * .8 });
  function star(f) {
    x.save(); x.translate(f.x, f.y); x.rotate(f.p * f.s);
    x.beginPath();
    for (let i = 0; i < 6; i++) {
      x.rotate(Math.PI / 3);
      x.moveTo(0, 0); x.lineTo(0, -f.r);
      for (const [at, len] of [[.45, .32], [.72, .22]]) {
        x.moveTo(-f.r * len, -f.r * (at + len)); x.lineTo(0, -f.r * at); x.lineTo(f.r * len, -f.r * (at + len));
      }
    }
    x.stroke(); x.restore();
  }
  function size() {
    const k = Math.min(devicePixelRatio || 1, 2);
    const old = w;
    w = c.clientWidth; h = c.clientHeight;
    c.width = w * k; c.height = h * k; x.setTransform(k, 0, 0, k, 0, 0);
    // faqat balandlik o'zgarsa (manzil qatori), qorlar joyida qoladi
    if (w === old) return;
    const n = Math.min(90, Math.round(w / 12)); // telefonda kamroq, kompda ko'proq
    flakes = Array.from({ length: n }, () => flake(Math.random() * h));
    for (let i = Math.max(5, Math.round(n / 7)); i > 0; i--) flakes.push(big(Math.random() * h));
  }
  function draw(t) {
    const dt = Math.min((t - last) / 1000, 0.05); last = t;
    x.clearRect(0, 0, w, h);
    x.fillStyle = "rgba(255,255,255,.9)"; x.shadowColor = "rgba(80,120,165,.85)"; x.shadowBlur = 4;
    x.strokeStyle = "rgba(255,255,255,.95)"; x.lineWidth = 1.3; x.lineCap = "round";
    flakes.forEach((f, i) => {
      f.y += f.v * dt; f.p += dt; f.x += Math.sin(f.p) * 12 * dt;
      if (f.y > h + f.r) flakes[i] = f = f.big ? big(-f.r) : flake(-4);
      if (f.big) star(f);
      else { x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.29); x.fill(); }
    });
    requestAnimationFrame(draw);
  }
  addEventListener("resize", size);
  size(); requestAnimationFrame(draw);
})();
