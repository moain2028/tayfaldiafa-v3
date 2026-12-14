// كل دقيقة: يفحص صندوق المطوّر لكل مستودع، وإذا فيه باتش جديد (غير مطبّق، غير فاشل،
// ولا يوجد تشغيل جارٍ) يشغّل sync-developer-patch.yml فوراً. لا يلمس main بنفسه.
const REPOS = [
  { repo: 'moain2028/tayfaldiafa-v3', inbox: 'https://incoming.tayfaldiafa.pages.dev/latest.patch', legacy: '.sync/applied.txt' },
  { repo: 'moain2028/abu-hassan-v2', inbox: 'https://incoming.abu-hassan-v2.pages.dev/latest.patch' },
];
const WF = 'sync-developer-patch.yml';

async function sha256(buf) {
  const d = await crypto.subtle.digest('SHA-256', buf);
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}

function gh(env, path, init = {}) {
  return fetch('https://api.github.com' + path, {
    ...init,
    headers: {
      Authorization: 'Bearer ' + env.GH_TOKEN,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'inbox-trigger-worker',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(init.headers || {}),
    },
  });
}

async function check(env, r) {
  const res = await fetch(r.inbox + '?t=' + Date.now(), { headers: { 'Cache-Control': 'no-cache' }, cf: { cacheTtl: 0 } });
  if (res.status !== 200) return `${r.repo}: no inbox (${res.status})`;
  const buf = await res.arrayBuffer();
  const head = new TextDecoder().decode(buf.slice(0, 5));
  if (head !== 'From ') return `${r.repo}: empty`;
  const h = await sha256(buf);

  // 1) مطبّق سابقاً؟ (آخر 50 commit في main)
  const commits = await (await gh(env, `/repos/${r.repo}/commits?sha=main&per_page=50`)).json();
  if (Array.isArray(commits) && commits.some(c => (c.commit?.message || '').includes(h))) return `${r.repo}: applied ${h.slice(0, 12)}`;
  if (r.legacy) {
    const f = await gh(env, `/repos/${r.repo}/contents/${r.legacy}?ref=main`, { headers: { Accept: 'application/vnd.github.raw' } });
    if (f.ok && (await f.text()).includes(h)) return `${r.repo}: applied(legacy) ${h.slice(0, 12)}`;
  }
  // 2) فشل سابقاً؟ (Issue بعنوانه) — لا نعيد إلا بباتش جديد أو force يدوي
  const iss = await (await gh(env, `/search/issues?q=${encodeURIComponent(`repo:${r.repo} is:issue in:title ${h.slice(0, 12)}`)}`)).json();
  if (iss.total_count > 0) return `${r.repo}: failed before ${h.slice(0, 12)}`;
  // 3) تشغيل جارٍ أو في الطابور؟
  for (const s of ['in_progress', 'queued']) {
    const runs = await (await gh(env, `/repos/${r.repo}/actions/workflows/${WF}/runs?status=${s}&per_page=1`)).json();
    if (runs.total_count > 0) return `${r.repo}: run ${s}`;
  }
  // 4) شغّل الآن
  const d = await gh(env, `/repos/${r.repo}/actions/workflows/${WF}/dispatches`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ref: 'main' }),
  });
  return `${r.repo}: dispatched ${h.slice(0, 12)} -> ${d.status}`;
}

export default {
  async scheduled(_evt, env, ctx) {
    const out = await Promise.allSettled(REPOS.map(r => check(env, r)));
    console.log(out.map(o => o.status === 'fulfilled' ? o.value : 'ERR ' + o.reason).join(' | '));
  },
};
