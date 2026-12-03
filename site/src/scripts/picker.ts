// Luxury in-page picker (owner r9: «لا تطلع قائمة تغطي التلفون — واجهة منبثقة صغيرة فخمة في نفس الصفحة»).
// Progressive enhancement: every <select> inside a form.order becomes a rose-gold button that opens ONE small shared
// popup (wine glass, rim, scrollable list, search when the list is long). The native <select> stays in the DOM
// (visually hidden) so FormData, the WhatsApp message and no-JS users keep working.
const forms = document.querySelectorAll<HTMLFormElement>('form.order');
if (forms.length) {
  const dlg = document.createElement('dialog');
  dlg.className = 'pk';
  dlg.setAttribute('aria-labelledby', 'pk-t');
  dlg.innerHTML = `
    <div class="pk-in">
      <div class="pk-top"><b id="pk-t"></b><button type="button" class="pk-x" aria-label="إغلاق">✕</button></div>
      <input class="pk-q" type="search" placeholder="ابحث…" aria-label="بحث" hidden />
      <ul class="pk-list" role="listbox"></ul>
    </div>`;
  document.body.append(dlg);
  const title = dlg.querySelector<HTMLElement>('#pk-t')!;
  const list = dlg.querySelector<HTMLUListElement>('.pk-list')!;
  const q = dlg.querySelector<HTMLInputElement>('.pk-q')!;
  let cur: { sel: HTMLSelectElement; btn: HTMLButtonElement } | null = null;

  const close = () => { dlg.classList.remove('on'); setTimeout(() => dlg.open && dlg.close(), 180); };
  dlg.querySelector('.pk-x')!.addEventListener('click', close);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  dlg.addEventListener('close', () => { document.documentElement.classList.remove('pk-open'); cur?.btn.focus({ preventScroll: true }); });

  // Escape inside the search box only clears it in some browsers — always close the popup
  dlg.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); close(); } });
  // forgiving Arabic search: أ/إ/آ=ا · ة=ه · ى=ي · drop «ال» and the plural/feminine tails, so «عرس» finds «الأعراس»
  const norm = (t: string) => t.replace(/[\u064B-\u0652]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
    .split(/\s+/).map((w) => w.replace(/^(و?ال)/, '').replace(/(ات|ون|ين)$/, '')).join(' ');
  q.addEventListener('input', () => {
    const t = norm(q.value.trim());
    const loose = t.replace(/ا/g, '');
    list.querySelectorAll<HTMLLIElement>('li').forEach((li) => {
      const n = norm(li.textContent!);
      li.hidden = !!t && !n.includes(t) && !n.replace(/ا/g, '').includes(loose);
    });
  });

  const open = (sel: HTMLSelectElement, btn: HTMLButtonElement, label: string) => {
    cur = { sel, btn };
    title.textContent = label;
    list.innerHTML = '';
    [...sel.options].forEach((o, i) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'pk-opt'; b.textContent = o.text;
      b.setAttribute('role', 'option'); b.setAttribute('aria-selected', String(i === sel.selectedIndex));
      b.addEventListener('click', () => {
        sel.selectedIndex = i; sel.dispatchEvent(new Event('change', { bubbles: true }));
        btn.querySelector('.pk-v')!.textContent = o.text;
        close();
      });
      li.append(b); list.append(li);
    });
    const long = sel.options.length > 16; // search only on the long occasions list
    q.hidden = !long; q.value = '';
    // owner r9.1: cities = a SMALL popup with the names in 3 columns (no long list); occasions keep the list + search
    dlg.classList.toggle('grid', sel.dataset.pk === 'grid');
    dlg.showModal();
    document.documentElement.classList.add('pk-open');
    requestAnimationFrame(() => {
      dlg.classList.add('on');
      const on = list.querySelector<HTMLElement>('[aria-selected="true"]');
      if (on) { list.scrollTop = on.offsetTop - list.clientHeight / 2 + on.clientHeight / 2; on.focus({ preventScroll: true }); }
    });
  };

  forms.forEach((f) => f.querySelectorAll<HTMLSelectElement>('select').forEach((sel) => {
    const label = sel.closest('label')?.querySelector('span')?.textContent?.trim() || '';
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'pk-btn';
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.innerHTML = `<span class="pk-v"></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
    btn.querySelector('.pk-v')!.textContent = sel.options[sel.selectedIndex]?.text || '';
    btn.setAttribute('aria-label', `${label}: اختيار`);
    sel.classList.add('pk-native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
    sel.after(btn);
    btn.addEventListener('click', (e) => { e.preventDefault(); open(sel, btn, label); });
    // label clicks would focus the hidden select — route them to the picker
    sel.closest('label')?.addEventListener('click', (e) => { if (e.target !== btn && !btn.contains(e.target as Node)) { e.preventDefault(); btn.click(); } });
  }));
}
