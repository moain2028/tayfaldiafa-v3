// Scroll reveal + header state + tiny counters. ~1KB, no dependencies.
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }
  },
  { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
);
document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

const header = document.querySelector<HTMLElement>('[data-header]');
let last = 0;
const onScroll = () => {
  const y = window.scrollY;
  if (header) {
    header.dataset.scrolled = y > 24 ? 'true' : 'false';
    header.dataset.hidden = y > 480 && y > last + 4 ? 'true' : y < last - 4 ? 'false' : header.dataset.hidden;
  }
  document.documentElement.style.setProperty('--sy', String(Math.min(y, 1200)));
  last = y;
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// count-up numbers
const cio = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    const el = e.target as HTMLElement;
    const to = Number(el.dataset.count);
    const t0 = performance.now();
    const dur = 1600;
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      const v = Math.round(to * (1 - Math.pow(1 - p, 4)));
      el.textContent = (el.dataset.prefix ?? '') + v.toLocaleString('en-US').replace(/,/g, '');
      if (p < 1) requestAnimationFrame(step);
    };
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(step);
    cio.unobserve(el);
  }
}, { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach((el) => cio.observe(el));
