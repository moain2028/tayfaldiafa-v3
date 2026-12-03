# 05 — مصفوفة الاستفادة من المستودعات الخمسة (جولة 4 · 2026-12-03)

قرأتُ الكود نفسه (لا الملخصات) في `/tmp/repos/*` وقارنت كل نمط بما عندنا. ما نُقل ولماذا:

| المستودع | النمط | الملف المصدر | ما فعلناه في طيف |
|---|---|---|---|
| keif-aldiafa-web | ثلاثي الخطوط Amiri 700 / Noto Naskh / Marcellus | `src/app/layout.tsx`, `v7.css:29-31` | اعتُمد بالكامل؛ أُسقط Plex. WOFF2 مقصوصة: Naskh 33KB متغيّر 400–700، Amiri 54KB، Marcellus 10KB |
| keif-aldiafa-web | أرقام الواجهة (`.proof b` Marcellus + `b.ar` Amiri) | `v7.css:251-257` | الكلمة بأميري فوق رقم Marcellus بتدرّج ذهبي وعدّ تصاعدي، بلا «+» |
| keif-aldiafa-web | هيكل الرئيسية المضغوط (who 3 أعمدة، strips، شركاء كريمي 12+، tiles) | `HomePage.tsx`, `v7.css` | محفوظ منذ الجولة 2 |
| keif-aldiafa-web | ترويسات أمان/كاش | `next.config.js` | `public/_headers` |
| Diafat-al-Kaif2 | خريطة Natural Earth بإسقاط حقيقي + خطوط تُرسم من المقر + وميض جارٍ | `lib/ksaMap.ts`, `Coverage.tsx`, `globals.css:618-793` | طُوّرت لمستويين: المملكة بمناطقها الـ13 الحقيقية (admin-1) والشرقية مضيئة، ثم عدسة الساحل (رمل/بحر عميق/خطوط عمق) — `tools/map/build_maps.py` |
| Diafat-al-Kaif2 | دخان بخور إجرائي (curl-noise) بحركة compositor فقط | `Smoke.tsx`, `public/img/fx/smoke-*.webp`, `globals.css:481-516` | نُقل كما هو خلف بطاقة الواجهة |
| Diafat-al-Kaif2 | QuickNav يتبع القسم الحالي | `QuickNav.tsx` | داخل كبسولة القائمة المعدنية |
| Diafat-al-Kaif2 | بطاقات «الصورة أولاً» + عارض يُحمَّل عند أول نقرة | `PhotoCards.tsx`, `ZoomGrid.tsx`, `Lightbox.tsx` | نظام بطاقات موحّد `.fcard`/`.pcard` + عارض `<dialog>` بلا إطار عمل |
| qahwajeen | قواعد الطباعة العربية (line-height ≥1.44، لا letter-spacing للعربي)، هدف لمس ≥44px، لا فائض أفقي 320/390 | `docs/02-design-system.md §1-3` | مطبّقة ومفحوصة آلياً على 8 مقاسات |
| tayfaldiafa (القديم) | حقائق العميل وحدود النطاق (الشرقية فقط، لا أسعار) | `docs/FACTS.md` | ملتزم بها؛ لا شيء بصري يستحق النقل |

## ما لم يُنقل عمداً
- صور وشعارات كيف/ضيافة الكيف (ملك لعملاء آخرين) — صورنا مؤقتة مولّدة بلا وجوه/شعارات.
- صفحات خدمة×مدينة القالبية (درس كيف: تشابه 88% = doorway). صفحات المدن الداخلية تُبنى لاحقاً بنص يدوي لكل مدينة (البيانات جاهزة في `src/data/cities.ts`).
- framer-motion/React: كل التفاعل `<script>` أصلي داخل Astro (JS أقل، LCP أسرع).
