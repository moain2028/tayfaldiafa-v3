// Lightbox — any element with [data-lb] (optionally grouped by data-lb="group") opens a native <dialog>
// gallery: swipe / arrows / keyboard, double-tap or pinch to zoom, pan when zoomed, thumbnails, focus-safe.
// Full-size source = data-full on the trigger, else the largest srcset candidate of its <img>.
const svg = (d: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

type Item = { src: string; thumb: string; alt: string; cap: string; sub: string };

function bestSrc(img: HTMLImageElement): string {
  const set = img.getAttribute('srcset');
  if (!set) return img.currentSrc || img.src;
  let best = '', w = 0;
  for (const part of set.split(',')) {
    const [u, d] = part.trim().split(/\s+/);
    const n = parseFloat(d) || 1;
    if (n >= w) { w = n; best = u; }
  }
  return best || img.src;
}

function collect(group: string): { els: HTMLElement[]; items: Item[] } {
  const els = [...document.querySelectorAll<HTMLElement>(`[data-lb="${group}"]`)];
  const items = els.map((el) => {
    const img = el.querySelector('img')!;
    return {
      src: el.dataset.full || bestSrc(img),
      thumb: img.currentSrc || img.src,
      alt: img.alt,
      cap: el.dataset.cap || img.alt,
      sub: el.dataset.sub || '',
    };
  });
  return { els, items };
}

let dlg: HTMLDialogElement | null = null;
function build() {
  dlg = document.createElement('dialog');
  dlg.className = 'lb';
  dlg.setAttribute('aria-label', 'معرض الصور');
  dlg.innerHTML = `
    <div class="lb-top"><span class="lb-count"></span><button class="lb-btn lb-close" aria-label="إغلاق">${svg('<path d="M6 6l12 12M18 6 6 18"/>')}</button></div>
    <div class="lb-stage">
      <button class="lb-btn lb-nav lb-prev" aria-label="السابقة">${svg('<path d="m9 6 6 6-6 6"/>')}</button>
      <img class="lb-img" alt="" decoding="async" />
      <button class="lb-btn lb-nav lb-next" aria-label="التالية">${svg('<path d="m15 6-6 6 6 6"/>')}</button>
    </div>
    <p class="lb-cap"></p>
    <div class="lb-thumbs" role="tablist"></div>`;
  document.body.appendChild(dlg);
  return dlg;
}

function open(group: string, start: number) {
  const d = dlg ?? build();
  const { items } = collect(group);
  const img = d.querySelector<HTMLImageElement>('.lb-img')!;
  const cap = d.querySelector<HTMLElement>('.lb-cap')!;
  const count = d.querySelector<HTMLElement>('.lb-count')!;
  const thumbs = d.querySelector<HTMLElement>('.lb-thumbs')!;
  const stage = d.querySelector<HTMLElement>('.lb-stage')!;
  let i = start, scale = 1, tx = 0, ty = 0;

  thumbs.innerHTML = items.map((it, k) => `<button role="tab" aria-label="${it.cap}" data-k="${k}"><img src="${it.thumb}" alt="" loading="lazy"/></button>`).join('');
  thumbs.hidden = items.length < 2;
  d.querySelectorAll<HTMLElement>('.lb-nav').forEach((b) => (b.hidden = items.length < 2));

  const apply = () => { img.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`; };
  const reset = () => { scale = 1; tx = 0; ty = 0; apply(); };
  const show = (k: number, dir = 0) => {
    i = (k + items.length) % items.length;
    const it = items[i];
    img.style.opacity = '0';
    img.style.transform = `translateX(${dir * -40}px)`;
    const pre = new Image(); pre.src = it.src;
    const swap = () => { img.src = it.src; img.alt = it.alt; scale = 1; tx = 0; ty = 0; requestAnimationFrame(() => { img.style.opacity = '1'; apply(); }); };
    pre.decode ? pre.decode().then(swap, swap) : (pre.onload = swap);
    cap.innerHTML = `${it.cap}${it.sub ? `<small>${it.sub}</small>` : ''}`;
    count.textContent = `${String(i + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
    thumbs.querySelectorAll('button').forEach((b, k2) => { if (k2 === i) { b.setAttribute('aria-current', 'true'); b.scrollIntoView({ inline: 'center', block: 'nearest' }); } else b.removeAttribute('aria-current'); });
  };

  // pointer gestures: swipe (scale 1), pan (zoomed), pinch (2 pointers), double-tap toggle zoom
  const pts = new Map<number, { x: number; y: number }>();
  let sx = 0, sy = 0, st = 0, pinch0 = 0, scale0 = 1, lastTap = 0;
  const onDown = (e: PointerEvent) => {
    stage.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 1) { sx = e.clientX - tx; sy = e.clientY - ty; st = e.clientX; img.classList.add('dragging'); }
    if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); scale0 = scale; }
  };
  const onMove = (e: PointerEvent) => {
    if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2) { const [a, b] = [...pts.values()]; scale = Math.min(4, Math.max(1, scale0 * Math.hypot(a.x - b.x, a.y - b.y) / pinch0)); apply(); return; }
    if (scale > 1) { tx = e.clientX - sx; ty = e.clientY - sy; } else { tx = e.clientX - st; ty = 0; img.style.opacity = String(1 - Math.min(.5, Math.abs(tx) / 600)); }
    apply();
  };
  const onUp = (e: PointerEvent) => {
    pts.delete(e.pointerId); img.classList.remove('dragging');
    if (pts.size) return;
    const dx = e.clientX - st;
    if (scale === 1) {
      if (Math.abs(dx) > 60 && items.length > 1) show(i + (dx > 0 ? 1 : -1), dx > 0 ? 1 : -1); // RTL: swipe right → next
      else { img.style.opacity = '1'; tx = 0; apply();
        const now = Date.now(); if (Math.abs(dx) < 8 && now - lastTap < 300) { scale = 2.2; apply(); } lastTap = now; }
    } else if (Math.abs(dx) < 8) { const now = Date.now(); if (now - lastTap < 300) reset(); lastTap = now; }
  };
  stage.onpointerdown = onDown; stage.onpointermove = onMove; stage.onpointerup = onUp; stage.onpointercancel = onUp;
  stage.onwheel = (e) => { e.preventDefault(); scale = Math.min(4, Math.max(1, scale - e.deltaY * .002)); if (scale === 1) { tx = ty = 0; } apply(); };

  d.querySelector<HTMLElement>('.lb-close')!.onclick = () => d.close();
  d.querySelector<HTMLElement>('.lb-prev')!.onclick = () => show(i - 1, -1);
  d.querySelector<HTMLElement>('.lb-next')!.onclick = () => show(i + 1, 1);
  thumbs.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-k]'); if (b) show(+b.dataset.k!); };
  d.onkeydown = (e) => { if (e.key === 'ArrowLeft') show(i + 1, 1); if (e.key === 'ArrowRight') show(i - 1, -1); };
  d.onclick = (e) => { if (e.target === d) d.close(); };
  d.onclose = () => { reset(); document.documentElement.style.overflow = ''; };

  document.documentElement.style.overflow = 'hidden';
  d.showModal();
  show(i);
}

document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>('[data-lb]');
  if (!el || e.defaultPrevented) return;
  e.preventDefault();
  const group = el.dataset.lb || 'all';
  if (!el.dataset.lb) el.dataset.lb = group;
  const { els } = collect(group);
  open(group, Math.max(0, els.indexOf(el)));
});
document.addEventListener('keydown', (e) => {
  const el = (e.target as HTMLElement).closest?.<HTMLElement>('[data-lb]');
  if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); el.click(); }
});
// make triggers keyboard-reachable
document.querySelectorAll<HTMLElement>('[data-lb]').forEach((el) => { if (!el.hasAttribute('tabindex') && el.tagName !== 'A' && el.tagName !== 'BUTTON') { el.tabIndex = 0; el.setAttribute('role', 'button'); } });
