const observer = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('revealed'), i * 80);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));

const text = "I can write and debug code, explain complex science, draft content, and answer questions in real time — all powered by A9.";
const el = document.getElementById('typedText');
if (el) {
  let i = 0;
  function type() {
    if (i < text.length) {
      el.textContent += text[i++];
      setTimeout(type, 24);
    }
  }
  setTimeout(type, 800);
}
