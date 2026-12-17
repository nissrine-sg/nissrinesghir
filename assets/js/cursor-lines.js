(() => {
  const hero = document.querySelector('.hero-expert');
  if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(pointer: fine)').matches) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'cursor-lines';
  canvas.setAttribute('aria-hidden', 'true');
  hero.prepend(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) { canvas.remove(); return; }
  const step = 52;
  let pointer = { x: -999, y: -999 }, size = { width: 0, height: 0 };
  let active = false;
  let frame = 0;
  const resize = () => {
    size = { width: hero.clientWidth, height: hero.clientHeight };
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(size.width * scale); canvas.height = Math.round(size.height * scale);
    canvas.style.width = `${size.width}px`; canvas.style.height = `${size.height}px`;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    if (active && !frame) frame = requestAnimationFrame(draw);
  };
  const draw = () => {
    frame = 0;
    ctx.clearRect(0, 0, size.width, size.height);
    if (!active) return;
    for (let x = 0; x < size.width; x += step) for (let y = 0; y < size.height; y += step) {
      const near = Math.hypot(x - pointer.x, y - pointer.y) < step * 2.5;
      if (near) {
        ctx.strokeStyle = 'rgba(168, 152, 255, .48)'; ctx.lineWidth = 1.5;
        if (Math.hypot(x + step - pointer.x, y - pointer.y) < step * 2.5) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + step, y); ctx.stroke(); }
        if (Math.hypot(x - pointer.x, y + step - pointer.y) < step * 2.5) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + step); ctx.stroke(); }
      }
      ctx.beginPath(); ctx.arc(x, y, near ? 3.5 : 1.7, 0, Math.PI * 2);
      ctx.fillStyle = near ? '#A898FF' : 'rgba(168, 152, 255, .24)'; ctx.fill();
      if (near) { ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(168, 152, 255, .24)'; ctx.stroke(); }
    }
  };
  hero.addEventListener('pointermove', event => { const rect = hero.getBoundingClientRect(); pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top }; active = true; if (!frame) frame = requestAnimationFrame(draw); });
  hero.addEventListener('pointerleave', () => { pointer = { x: -999, y: -999 }; active = false; if (!frame) frame = requestAnimationFrame(draw); });
  resize(); new ResizeObserver(resize).observe(hero);
})();
