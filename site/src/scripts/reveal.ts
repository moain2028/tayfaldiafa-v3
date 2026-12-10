// Scroll reveal + small UI toggles. Above-the-fold elements reveal immediately without waiting for scroll.
const revealNodes = [...document.querySelectorAll<HTMLElement>('.rv')];
const markIn = (el: Element) => el.classList.add('in');

const revealVisible = () => {
  const vh = window.innerHeight || 900;
  for (const el of revealNodes) {
    if (el.classList.contains('in')) continue;
    const r = el.getBoundingClientRect();
    if (r.top < vh * 1.15 && r.bottom > -100) markIn(el);
  }
};

// Reveal anything currently in or near the viewport immediately
revealVisible();

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          markIn(e.target);
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '80px 0px 80px 0px', threshold: 0.01 },
  );
  revealNodes.forEach((el) => {
    if (!el.classList.contains('in')) io.observe(el);
  });
} else {
  revealNodes.forEach(markIn);
}

// Re-check after load/resize so tall or dynamically laid-out cards never stay invisible
window.addEventListener('load', revealVisible, { once: true });

// "show more" toggles: <button data-toggle="#id" data-less="..."> removes .collapsed
document.querySelectorAll<HTMLButtonElement>('[data-toggle]').forEach((b) => {
  const target = document.querySelector(b.dataset.toggle!);
  if (!target) return;
  const more = b.textContent;
  b.addEventListener('click', () => {
    const open = target.classList.toggle('collapsed') === false;
    b.textContent = open ? (b.dataset.less ?? 'عرض أقل') : more;
    b.setAttribute('aria-expanded', String(open));
  });
});
