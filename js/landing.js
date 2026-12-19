const canvas = document.getElementById('orbCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let w, h, dpr, mouseX = 0, mouseY = 0, targetX = 0, targetY = 0;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize(); window.addEventListener('resize', resize);
  window.addEventListener('mousemove', e => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 1.2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 1.2;
  });
  const N = 420, points = [], goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, radius = Math.sqrt(1 - y * y), theta = goldenAngle * i;
    const color = i % 10 === 0 ? '#AAFF00' : (i % 10 === 1 ? '#FF2A5F' : '#9333EA');
    points.push({ x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius, size: Math.random() * 1.8 + 0.9, color, phase: Math.random() * Math.PI * 2 });
  }
  let angleY = 0, angleX = 0.25;
  function animate(t) {
    ctx.clearRect(0, 0, w, h);
    mouseX += (targetX - mouseX) * 0.05; mouseY += (targetY - mouseY) * 0.05;
    angleY += 0.0045 + mouseX * 0.015; angleX = 0.25 + mouseY * 0.4;
    const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.34;
    const core = ctx.createRadialGradient(cx, cy, R * 0.05, cx, cy, R * 1.35);
    core.addColorStop(0, 'rgba(147, 51, 234, 0.55)'); core.addColorStop(0.45, 'rgba(107, 33, 168, 0.28)');
    core.addColorStop(0.75, 'rgba(255, 42, 95, 0.08)'); core.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = core; ctx.beginPath(); ctx.arc(cx, cy, R * 1.35, 0, Math.PI * 2); ctx.fill();
    const cosY = Math.cos(angleY), sinY = Math.sin(angleY), cosX = Math.cos(angleX), sinX = Math.sin(angleX);
    const projected = points.map(p => {
      const pulse = 1 + 0.06 * Math.sin(t * 0.002 + p.phase);
      const px = p.x * pulse, py = p.y * pulse, pz = p.z * pulse;
      const x1 = px * cosY - pz * sinY, z1 = pz * cosY + px * sinY;
      const y2 = py * cosX - z1 * sinX, z2 = z1 * cosX + py * sinX;
      const scale = 2.6 / (2.6 - z2 * 0.85);
      return { sx: cx + x1 * R * scale, sy: cy + y2 * R * scale, z: z2, color: p.color, size: p.size * scale };
    }).sort((a, b) => a.z - b.z);
    for (const p of projected) {
      ctx.globalAlpha = Math.max(0.12, (p.z + 1.2) / 2.2);
      ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.sx, p.sy, p.size, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1; requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}
const observer = new IntersectionObserver(entries => {
  entries.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('revealed'), i * 80); observer.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
const text = "A9 is online. Ask me to architect code, debug systems, write scripts, or break down complex topics in real time.";
const el = document.getElementById('typedText');
if (el) { let i = 0; (function type() { if (i < text.length) { el.textContent += text[i++]; setTimeout(type, 22); } })(); }
