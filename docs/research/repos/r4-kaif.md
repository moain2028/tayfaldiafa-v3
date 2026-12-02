# R4 — تحليل مستودعَي «ضيافة الكيف» (Diafat-al-Kaif و Diafat-al-Kaif2)

> المصدر: `/tmp/repos/Diafat-al-Kaif` (يُشار له **K1**) و `/tmp/repos/Diafat-al-Kaif2` (**K2**). قراءة فقط، بلا `npm install` وبلا بناء — كل الأرقام عن الأداء منقولة من `docs/PERFORMANCE.md` داخل المستودع أو محسوبة من الملفات.
> تاريخ التحليل: 2026-12-02.

## 1. ملخص
1. مشروع Next.js 16.4 + React 19.2 + Tailwind 4.3، `output: 'export'` (موقع ساكن) لعلامة «ضيافة الكيف» (قهوجيين/صبابين). لا توجد مكتبة حركة: CSS + IntersectionObserver فقط.
2. **K1 و K2 نسختان من الكود نفسه** (commit واحد في كل منهما — تاريخ git مسطّح). K1: `ed02ecf` بتاريخ 2026-11-03 09:24؛ K2: `dea9510` بتاريخ 2026-11-03 11:42 ← **K2 أحدث** بساعتين.
3. الفرق جوهري في البيانات لا في البنية: K1 = «جدة أولاً + مدن المملكة» برقم 0543830615 و«11 سنة خبرة»؛ K2 = «جميع مناطق الجنوب» (محايل محوراً، 12 مدينة) برقم 0550803739، أُزيل ادعاء الخبرة غير المؤكد، خريطة جنوب حقيقية (Natural Earth)، وإصلاحات مقاسة لعنوان الواجهة على الجوال (`globals.css` +62 سطراً). **K2 هو الأفضل والمرجع** لكل ما يلي.
4. الواجهة: صورة خلفية + صبغة بنفسجية + نجمة إسلامية 3D تدور بـ CSS + دخان إجرائي + شرر + بطاقة إطار ذهبي فيها «وسام» دلّة 3D تصبّ في فنجال (SVG+CSS بلا JS) + شعار اسم ذهبي مجسّم بلمعة.
5. «جهّز طلبك» (`src/components/home/QuoteBuilder.tsx`): `<dialog>` أصلي بـ6 خطوات اختيار + حقل حر، يبني رسالة واتساب منسّقة — أنظف قطعة قابلة للنقل.
6. خط أنابيب أصول Python ممتاز: علامة مائية ذكية تتجنب الوجوه (`scripts/photos.py`)، نسخ 640/1024 (`sizes.py`)، OG بالعربية عبر Pillow+raqm (`og.py`)، ذهب مجسّم من SVG (`brand/emboss.py`)، دخان curl-noise (`smoke.py`)، خريطة (`tools/south_map.py`)، `launch.sh` يحقن الدومين ويتحقق.
7. السيو قوي هيكلياً (JSON-LD graph، sitemap بالصور، robots لبوتات AI، `/llms.txt`، OG لكل صفحة) لكن **الدومين غير مضبوط**: `site.url` يسقط إلى `https://preview.local` (`src/lib/site.ts:42`) ⇒ canonical/OG/sitemap كلها تشير لـ preview.local ما لم يُبنَ بـ `NEXT_PUBLIC_SITE_URL`.
8. الأداء هو العيب الأكبر: Lighthouse جوال 72–77، LCP 4.5–5.2ث؛ السبب hydration لـ React على صفحة HTML 462KB (RSC 174KB + أيقونات SVG مضمّنة 71KB + JSON-LD 61KB) و DOM≈1,795 و12 مكوّن عميل.
9. للتصميم: لوحة «ليلي بنفسجي + ذهب» (`--color-ink #0c0a1a`, `--color-gold #d4b36a`, `--color-violet #3a2378`)، Tajawal للنص و Amiri للعناوين. يخالف معيارنا في الزجاجيات (`backdrop-blur`) والتدرّجات البنفسجية — ننقل التقنيات لا الجماليات.
10. التوصية: انقل منطق الطلب، سكربتات الأصول (photos/sizes/og/emboss/smoke)، فكرة الوسام بالصبّ، `launch.sh`/حارس الفهرسة، robots/llms/sitemap؛ أعد كتابة الواجهة كمكوّنات Astro صفرية JS؛ اترك Next/RSC والأيقونات المضمّنة والتأثيرات الثقيلة المكدّسة.

## 2. البنية والتقنية

### 2.1 المكدّس (`package.json`)
- `next ^16.4.4` · `react/react-dom ^19.2.8` · devDeps: `tailwindcss ^4.3.3` + `@tailwindcss/postcss` · `typescript ^5.9.3` · `eslint 9` + `eslint-config-next`. **صفر** تبعيات تشغيل أخرى (لا framer-motion/GSAP/three).
- سكربتات: `dev`/`start` على المنفذ 3310، `lint` = `eslint . --max-warnings 0`، `typecheck` = `tsc --noEmit`.
- `next.config.ts`: `output:'export'`, `trailingSlash:true`, `images.unoptimized:true`, `basePath` من `NEXT_PUBLIC_BASE_PATH`، `removeConsole` في الإنتاج، `allowedDevOrigins` لبيئات genspark/e2b (أثر بيئة وكيل AI).
- أدوات Python (خارج الحزمة): `scripts/requirements.txt` — Pillow، opencv، numpy، scipy، svgelements، zxing-cpp؛ وتعتمد `rsvg-convert` وخط Amiri من النظام.

### 2.2 المجلدات
```
src/app/            layout.tsx · page.tsx · globals.css(940 سطر في K2) · robots.ts · sitemap.ts · manifest.ts · not-found.tsx
  areas/[city]/page.tsx · areas/[city]/[service]/page.tsx · services/[service]/page.tsx
  guides/page.tsx · guides/[slug]/page.tsx · work · faq · about · contact · links · privacy · terms
  llms.txt/route.ts (force-static)
src/components/home/   Landing(470) QuoteBuilder(280) PourMedal(136) Royal3D Smoke Sparks CinemaBand Coverage
                       Ritual PhotoCards WorksGrid ZoomGrid Strips QuickNav BookingSteps
src/components/shared/ Header Footer FloatContact Hydrated Analytics JsonLd PageSchema Breadcrumbs
src/components/ui/     Button Icon(134; 47 أيقونة SVG مضمّنة) Lightbox(351) motion(304) Pic Reveal PageHero Prose
src/lib/               site · content · services · cities · cityServices · guides · gallery · images · partners · og · ksaMap · brandPaths
src/styles/animations.css (151) — تُستورد من motion.tsx
scripts/               photos.py sizes.py hero-mobile.py og.py smoke.py launch.sh verify.py capture.py css_guard.py indexnow.py
scripts/brand/         build.py emboss.py qr.py textpath.py · src/{sym,wm}.svg · fonts/Cinzel.ttf · out/*.png
scripts/tools/         blur_logos.py clean_screen_logo.py mobile_shots.py qr_test.py south_map.py(K2 فقط)
public/                brand/ brand/3d/ img/{g,w,s,l,m,hero,fx}/ og/(34 في K2) _headers favicon/icons
docs/                  PERFORMANCE · OWNER_GUIDE · CLONE_FOR_NEW_CLIENT · AGENT_ONBOARDING · COMPETITORS · brand/proposal-v3 · owner/(موجزات صوتية + ogg)
CONTRACT.md · AGENT_PROMPT.md · HANDOFF.md (سجل قرارات وحوادث)
```
ملاحظة: `scripts/smoke.py` هو مولّد الدخان (ليس smoke test) — التسمية مضللة.

### 2.3 البناء والنشر
- `NEXT_PUBLIC_SITE_URL=https://domain npx next build` ⇒ `out/` ساكن. بدون المتغير: `isPreview=true` ⇒ `noindex` + `robots Disallow: /` (`src/lib/site.ts:50`, `src/app/robots.ts`, `src/app/layout.tsx:64`).
- `scripts/launch.sh <URL>`: (1) يولّد QR لـ `/links/?src=qr` ويتحقق بقراءته بـ zxing، (2) tsc+eslint، (3) build، (4) `css_guard.py` + فحص كل `out/**/index.html`: لا noindex، canonical يبدأ بالدومين، لا بقايا `preview.local`/`diafatalkeif.com`، sitemap كلها على الدومين، (5) تعليمات Search Console/Bing/IndexNow.
- الاستضافة المقصودة Cloudflare Pages: `public/_headers` فيه CSP صارم (`form-action 'self' https://wa.me https://api.whatsapp.com`) وكاش `immutable` لـ `/_next/static/*` و30 يوماً لـ `/img/* /brand/* /og/*`.
- بوابة الجودة: `CONTRACT.md` §1 (tsc + eslint صفر)، `scripts/verify.py` (Playwright: 200، أخطاء JS، فيض أفقي، مسافة الوسام).
- 44 صفحة مبنية، sitemap 39 رابطاً + 74 صورة (HANDOFF، K1). في K2: 12 مدينة + 4 مدينة×خدمة + 7 خدمات + 4 أدلة + رسمية.

### 2.4 الفرق بين K1 و K2 (نتيجة `diff -rq`)
| الملف | K1 | K2 |
|---|---|---|
| `src/lib/site.ts` | جدة؛ 10 مدن مملكة؛ `experienceYears: 11`؛ 0543830615 | محايل عسير + lat/lng؛ 12 مدينة جنوبية؛ `coverage:'جميع مناطق الجنوب'`؛ 0550803739 |
| `src/lib/ksaMap.ts` | خريطة المملكة كاملة | جنوب فقط (Natural Earth 1:10m) مولَّد بـ `scripts/tools/south_map.py` |
| `Landing.tsx` | FACTS: «11+ سنة» | «24 ساعة» + prop `badge` + صنف `hero-h1` |
| `QuoteBuilder.tsx:77` | يختار المدينة مسبقاً دائماً | يختار فقط إن كانت ضمن `areas` (يمنع اختيار «الجنوب» الزائف) |
| `globals.css` | — | +62 سطراً: `.hero-h1` بحجم `clamp(1.3rem, calc((100vw - 3.75rem)/12.9), 2.1rem)` + ضبط الجوالات القصيرة |
| `cities.ts`/`cityServices.ts`/`og/*` | نصوص مدن غربية/رياض | نصوص جنوبية فريدة + OG مطابقة |
| صور | `qahwaji-jeddah.webp` | `qahwaji-black-vest.webp` |
الحكم: **K2 أحدث وأنضج** (تصحيح ادعاءات، إصلاحات جوال، بيانات جغرافية موثّقة المصدر). K1 لا قيمة إضافية له سوى نصوص مدن الغرب/الرياض/الشرقية (`src/lib/cities.ts` في K1 فيه `dammam` و`khobar` — **مفيد لنا لأننا في الشرقية**، يُقرأ كمرجع نبرة لا يُنسخ).

## 3. المحتوى والبيانات (K2 ما لم يُذكر غير ذلك)

### 3.1 مصدر الحقيقة: `src/lib/site.ts`
- `site = { name, nameLatin:'Diafat Al-Keif', tagline, description, phone, phoneDisplay, whatsapp, hours247:true, hoursText:'على مدار الساعة، كل أيام الأسبوع', hq:{city,region,country,lat,lng}, coverage, url }`.
- `url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://preview.local').replace(/\/$/, '')` (السطر 42) ← مصدر خلل canonical.
- `isPreview = !process.env.NEXT_PUBLIC_SITE_URL` (السطر 50).
- `waLink(msg)` = `https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`؛ `waBrief(topic)` = قالب: `السلام عليكم، أرغب بحجز ${topic}.\nالمدينة: \nالتاريخ: \nنوع المناسبة: \nعدد الضيوف: ` ← **نمط ممتاز: رسالة بفراغات يملؤها العميل**.
- `areas[] = {name, slug, primary}` — K2: محايل عسير(primary)، جازان، أبها، خميس مشيط، رجال ألمع، خميس البحر، قنا، المجاردة، بارق، الريش، حلي، البرك.
- `asset(p)` يضيف basePath.

### 3.2 `src/lib/content.ts` — نماذج وبيانات (نصوص حرفية مختصرة)
- `audiences` (لمن نخدم، {id,icon,img,title,body}): الجهات الحكومية «استقبال وفود… التقديم يبدأ بكبار الضيوف على البروتوكول» · الشركات والمؤتمرات «الضيافة تمشي مع البرنامج، وما تقاطع كلمة ولا جلسة» · المناسبات الخاصة «طاقم يبيّض وجهك قدّام ضيوفك».
- `roles`: القهوجي «يطبخ القهوة ويتابع الدلال وحرارتها، فما يوصل ضيفك فنجال بارد» · الصبّاب «يبدأ بكبير القوم ثم اللي عن يمينه، ويرجع يصبّ في وقته» · المباشر «يوزّع الطاقم على القاعة ويضبط التقديم مع برنامج الفعالية».
- `drinks`: شاي أحمر · شاي بالنعناع · شاي أخضر · كركديه · شاي بالقرفة؛ `treats = drinks + تمر خلاص`.
- `equipment`: دلال قهوة ذهبية · مباخر ذهبية · فناجيل مذهّبة · صواني تقديم · بيالات شاي · إبريق شاي · دلّة ذهبية · مبخرة فضية.
- `arrangements` ({id,title,note,features[],featured,img}): «قهوجي للمجالس» (قهوجي يجهّز القهوة ويتابع الدلال · صبّاب يقدّم من اليمين على الأصول · قهوة وشاي وتمور) · **featured** «طاقم الفعاليات وكبار الضيوف» (قهوجيين وصبابين ومباشرين · زيّ رسمي موحّد · توزيع الأدوار قبل الفعالية · ركن ضيافة متكامل · إشراف مباشر حتى آخر ضيف) · «ترتيب مخصّص» (اختر الطاقم والأصناف · ركن واحد أو عدة أركان · تنسيق مع برنامج المناسبة).
- `whyUs` (6): لجميع مناطق الجنوب · زيّ موحّد «رسمي أو تراثي، مكوي ومرتّب» · تقديم على الأصول «من صدر المجلس، ثم اللي عن اليمين» · وصول مبكر «الركن جاهز قبل ما يوصل أول ضيف» · العدّة معنا «دلال وفناجيل وصواني وترامس» · تفاصيل واضحة «الطاقم والعدّة مكتوبة قبل ما تأكّد، بدون مفاجآت».
- `faqs` (9، {q,a}، تغذّي FAQPage): وش تشمل خدمة القهوجي عندكم؟ · هل تخدمون الجهات الحكومية والشركات؟ · ما الفرق بين القهوجي والصبّاب والمباشر؟ · وش المدن اللي تغطّونها؟ · هل توفّرون الدلال والعدّة أم نجهّزها نحن؟ («كل شي علينا: دلال، فناجيل، بيالات، صواني، مباخر، وطاولة ضيافة مجهّزة. ونشيلها بعد المناسبة.») · ما المشروبات التي تقدّمونها؟ · هل عندكم صبابات وقهوجيات لقسم النساء؟ («صبابات بلباس محتشم موحّد لقاعات النساء…») · هل الزيّ رسمي أم تراثي؟ · كم أحتاج من وقت للحجز قبل المناسبة؟

### 3.3 `src/lib/partners.ts`
- `partners: Partner[] = []` — **مبدأ صحيح:** لا شعار جهة بلا تعامل حقيقي؛ الشريط يسقط إلى `sectors`.
- `sectors` (8): جهات حكومية · شركات ومكاتب · فنادق وقاعات أفراح · معارض ومؤتمرات · جامعات ومدارس · مستشفيات ومراكز طبية · منظّمو الفعاليات · عائلات ومجالس.
- `occasions` (10، شريط متحرك): حفلات الزواج والملكة · استقبال الوفود · المؤتمرات والمعارض · افتتاح المشاريع · مجالس العزاء · العزايم والولايم · سهرات رمضان والعيد · اليوم الوطني والفعاليات · التخرّج والتكريم · اجتماعات الأعمال.

### 3.4 خدمات ومدن وأدلة
- `src/lib/services.ts` (300 سطر) — `ServiceDef {slug, icon, img, title, card, h1, lead, intro, faqs, meta…}`؛ 7 خدمات: `qahwajiyin` قهوجيين ومباشرين · `sababin` صبابين · `sababat` صبابات · `corporate` ضيافة الجهات والشركات والمؤتمرات · `weddings` ضيافة الزواجات والمجالس · `coffee-corner` ركن القهوة والشاي · `heritage` الركن التراثي والأكلات الشعبية. `getService(slug)`.
- `src/lib/cities.ts` — `CityContent {introduction, commonEvents, localContext, districts[], planning, localFaqs[2], metaTitle, metaDescription}` مفهرس بـ slug (نوع `Record<slug,Body>` يجبر وجود نص لكل مدينة).
  - **مرجع للشرقية في K1** `cities.ts:112-143`: الدمام (أحياء: الشاطئ، الفيصلية، النزهة، الريان، الجلوية، الفيحاء؛ سؤال: «هل تغطّون الدمام والخبر والظهران معاً؟») والخبر (العقربية، الثقبة، الراكة، اليرموك، الحزام الذهبي، العليا؛ «هل تخدمون فعاليات الفنادق في الخبر؟»). و`cityServices.ts:199` صفحة «صبابين الدمام».
- `src/lib/cityServices.ts` — صفحات مدينة×خدمة يدوية فقط («⛔ لا تُولَّد آلياً… doorway»): `{city, service:'sababin'|'sababat', h1, h1Sub, metaTitle, metaDescription, lead, img, intro{title,paras,points}, faqs}`.
- `src/lib/guides.ts` (4 أدلة، Article+FAQPage): `qahwaji-sabab-mubashir` الفرق بين القهوجي والصبّاب والمباشر · `adab-sabb-alqahwa` آداب صبّ القهوة السعودية (سنع القهوة) · `tajheez-diafat-moatamar` تجهيز ضيافة مؤتمر أو معرض: قائمة تحقق · `tajheez-mounasaba` كيف تحجز ضيافة مناسبتك؟ وش ترسل لنا على واتساب.
- `src/lib/gallery.ts` — `GalleryItem {id, category:'الطاقم'|'أركان الضيافة'|'العدّة'|'المشروبات'|'أكلات شعبية'|'حلويات', title, alt, src, width, height}`.
- `src/lib/images.ts` — سجل `IMG: Record<key,{src,w,h}>` (مولَّد) + `IMG_S` نسخ 640w/1024w (`sizes.py`) + `CITY_IMG` + `srcSetFor()`؛ يمنع CLS لأن الأبعاد معروفة.
- نصوص مكوّنات مضمّنة: `Ritual.tsx:11-18` (الاستقبال «الطاقم في صف عند المدخل، والدلال جاهزة» · القهوة أولاً «الصبّاب يبدأ بصدر المجلس ويكمّل من اليمين» · فنجال بقدره «صبّة خفيفة وتنعاد لين يهزّ الضيف فنجاله» · التمر والحلا · الشاي بعدها · البخور والوداع «الطاقم ما يمشي إلا بعد آخر ضيف»؛ خاتمة «القهوة عنوان الكرم»)، `BookingSteps.tsx:10-13` (أرسل التفاصيل → يجيك عرض مكتوب → نوصل قبل ضيوفك)، `CinemaBand.tsx` («الضيف يذكر أول فنجال… وآخر واحد»)، `Landing.tsx:74-78` FACTS (24 ساعة · زيّ موحّد · عرض مكتوب).
- قرارات مالك موثّقة في `HANDOFF.md`: لا أسعار إطلاقاً، لا روابط حسابات تواصل (واتساب واتصال فقط)، لا أرقام إنجاز مخترعة، لا قوائم مدن في جسم الصفحة (روابط المدن في الفوتر).

## 4. الأنظمة القابلة لإعادة الاستخدام

### 4.1 «جهّز طلبك» — `src/components/home/QuoteBuilder.tsx` (280 سطراً، `'use client'`)
**البيانات (السطور 15–61):**
```ts
interface Step { id:'occ'|'gst'|'stf'|'lk'|'city'|'date'; title; hint; opts:string[]; multi?; free?:string /*placeholder*/; optional? }
STEPS = [
 occ  'وش نوع المناسبة؟'  ['جهة حكومية / وفد','شركة أو مؤتمر','معرض أو فعالية','زواج أو ملكة','مجلس أو عزيمة','عزاء','تخرّج أو تكريم','افتتاح'] free:'مناسبة ثانية…'
 gst  'كم ضيف تقريباً؟'   ['أقل من 50','50 – 150','150 – 400','400 – 1000','أكثر من 1000'] free:'عدد محدد…'
 stf  'وش تحتاج؟' multi  ['قهوجي','صبّاب','مباشرين','صبابات لقسم النساء','ركن قهوة وشاي','تبخير بالمباخر','تمر وحلا','ركن تراثي'] free:'شي ثاني تبيه…'
 lk   'الزيّ المفضّل' optional ['زيّ رسمي (صديري)','دقلة تراثية مطرّزة','اللي تشوفونه أنسب']
 city 'وين المناسبة؟'     [...areas.map(a=>a.name),'مدينة أخرى'] free:'الحي أو المكان (اختياري)…'
 date 'متى المناسبة؟'     ['هذا الأسبوع','الأسبوع الجاي','هذا الشهر','ما تحدد بعد'] free:'التاريخ والوقت…'
]
LABEL = {occ:'المناسبة', gst:'عدد الضيوف', stf:'المطلوب', lk:'الزيّ', city:'المدينة', date:'التاريخ'}
```
**الحالة:** `step:number` (0..6؛ 6 = المراجعة) · `picks: Record<id,string[]>` · `notes: Record<id,string>` (maxLength 80). المدينة تُختار مسبقاً إن كان prop `city` ضمن `areas` (K2 السطر 78).
**تركيب الرسالة (السطور 63–70):**
```ts
lines = ['السلام عليكم، أبي أحجز ضيافة:'];
for s of STEPS: v = [...picks[s.id], notes[s.id].trim()].filter(Boolean).join('، ');
                if (v) lines.push(`• ${LABEL[s.id]}: ${v}`);
return lines.join('\n');   // ثم waLink(msg) ⇒ wa.me/<num>?text=encodeURIComponent(msg)
```
**سلوك UX:** اختيار مفرد ⇒ انتقال تلقائي بعد 220ms (`toggle`، السطر 112)؛ شريط خطوات قابل للنقر مع ✓ للمكتمل؛ شريط تقدّم؛ المراجعة تعرض الرسالة في «فقاعة» `aria-live`، وتنبيه لطيف إن نقصت خطوات إلزامية دون منع الإرسال؛ «ما نحفظ أي بيانات». `<dialog>.showModal()` ⇒ Esc/حصر تركيز أصلي، نقر الخلفية يغلق، إرجاع التركيز للزر، صنف `html.modal-open`؛ على الجوال bottom-sheet `h-[92svh]` + `safe-area-inset-bottom`؛ حركات `sheet-up/step-in` تُلغى مع reduced-motion (`globals.css:745-751`).
**النقل إلى Astro:** يصبح `<OrderBuilder>` ككيان HTML ساكن (dialog + fieldsets كلها مرسومة مسبقاً، خطوة ظاهرة عبر `data-step`) + `<script>` Vanilla ~2KB: يقرأ `FormData`، يبني الرسالة بنفس الدالة، يحدّث `href` لزر واتساب. لا React island. عدّل الخيارات لطيف (لا «جهة حكومية» أولاً — الجمهور زواجات/مجالس؛ أضف «قهوجيات/صبابات» و«تأجير معدّات»؛ مدن الشرقية). أبقِ `buildMessage` وحدة TS نقية مختبرة (`src/lib/wa.ts`).

### 4.2 روابط واتساب — `src/lib/site.ts`
`waLink`/`waBrief` + `data-cta="whatsapp_brief"` على كل زر (يقرأه `Analytics.tsx` بتفويض نقر واحد على document: أحداث `click_call`/`click_whatsapp`/`whatsapp_brief` مع `section` = id أقرب قسم). **انقل حرفياً** إلى `src/lib/site.ts` في Astro؛ ومكوّن Analytics يصبح `<script>` واحد مؤجّل (بعد أول تفاعل أو 4ث، Consent Mode v2 افتراضه denied).

### 4.3 الوسام «الدلّة تصبّ» — `src/components/home/PourMedal.tsx` + `globals.css:755-800`
مكوّن خادم (صفر JS). ثلاث طبقات في نظام إحداثيات 200×200 واحد: SVG خلفي (داخل الفنجال + مستوى القهوة يرتفع + خيط صبّ بقناع `stroke-dashoffset` + لمعة سائل `dasharray 6 9` تجري + تموّج)، `<img>` دلّة 3D (`/brand/3d/dallah-{160,320,640}.webp`) تميل −35° حول مركزها، SVG أمامي (فنجال بورسلين بحافة ذهبية + 3 خصلات بخار). دورة واحدة `--pm-t: 7s` تتزامن عبر نسب keyframes (`pm-tilt 22–58%`، `pm-gate 20–66%`، `pm-stream`، `pm-level`، `pm-steam 52–96%`). reduced-motion ⇒ مشهد صبّ ثابت (دلّة مائلة + خيط ظاهر + بخار 0.4). الحساب الهندسي لرأس الصبّ موثّق في تعليق السطور 7–13.
**النقل:** يُنقل كـ `PourMedal.astro` تقريباً كما هو (JSX→HTML)، مع استبدال صورة الدلّة بأصل «طيف» عند توفّره. هذه «لحظة توقيع» جاهزة بلا GSAP.

### 4.4 شعار الاسم الذهبي بلمعة — `PourMedal.tsx:118-136` (`Wordmark3D`)
`<img>` ذهب مجسّم + `<span class="wm3d-shine">` يستعمل `--wm:url(...)` كقناع `mask-image` بشكل الحروف نفسها و`background-position` متحرك (`brand-shine`، `globals.css:811-813`). تقنية رخيصة لـ«لمعة تعبر الحروف فقط». ملاحظة: تحريك `background-position` لا نهائياً يخالف قاعدتهم نفسها (§5 في PERFORMANCE) — في Astro استعمل `transform: translateX` لطبقة تدرّج داخل القناع.

### 4.5 خريطة التغطية — `src/components/home/Coverage.tsx` + `src/lib/ksaMap.ts` + `scripts/tools/south_map.py` (K2)
SVG من حدود Natural Earth 1:10m مُسقطة equirectangular مصحّحة (lon 40.95–43.15، lat 16.55–19.4)، `CITY_XY` لكل slug، منحنيات Q من المدينة الرئيسية لكل مدينة بـ `pathLength=1` ترسم عند الظهور (`.route` transition) + `route-flow` وميض مستمر + `ping-svg` نبض؛ `LABEL` لإزاحة الأسماء المتقاربة. **انقل السكربت** وغيّر الصندوق للشرقية (الدمام/الخبر/الظهران/القطيف/الجبيل/الأحساء…)، والمكوّن يصبح `Coverage.astro` (صفر JS؛ الظهور عبر `animation-timeline: view()` أو مراقب واحد مشترك).

### 4.6 خط أنابيب الصور
| السكربت | المدخل ← المخرج | ما يفعله | النقل |
|---|---|---|---|
| `scripts/photos.py` (286) | صور المالك الخام (`sb-refs/media/صور-جديدة/work-photos`) + `scripts/img-src/g/` ← `public/img/w/` و `public/img/g/` + `photos-report.json` | تدوير EXIF، قصّ نسبي اختياري لكل صورة (`PICKS = {'ph_000187': ('team-eight-…', None)…}`)، تصغير لأطول ضلع 1600، طمس شعارات جهات أخرى (`tools/blur_logos.py`, `clean_screen_logo.py`)، **علامة مائية في الوسط** بشعار عمودي داخل ختم شبه شفاف لونه مستخرج بـ k-means (k=4) من منطقة الوسط (`palette()` السطر 132، `tone_from()` 152، `stamp()` 173)، وموضعها أقرب نقطة لـ55% ارتفاعاً **لا تمسّ أي وجه** (YuNet ONNX + Haar، `faces()` 93، `place()` 115)، WebP q80 method6 + EXIF Artist/Copyright + XMP `dc:rights/creator` (`xmp()` 208، `exif()` 224) + اسم ملف وصفي `diafat-alkeif-<slug>.webp` | **انقل** مع: بادئة `tayf-aldiafa-`، علامة مائية أخفّ (ركن لا وسط — الوسط يقتل الفخامة؛ قرار يحتاج المالك)، إبقاء كشف الوجوه وXMP |
| `scripts/sizes.py` (35) | يقرأ `src/lib/images.ts` بـ regex ← `public/img/s/*` (640w q74) و `public/img/l/*` (1024w q72 إن العرض >1150) | يحافظ على EXIF/XMP، ويعيد كتابة كتلة `IMG_S` في `images.ts` | **استبدل** بـ `astro:assets` (`<Picture>` + `widths`) أو أبقِ سكربت Sharp؛ الفكرة (أحجام جوال حقيقية) أهم من الكود |
| `scripts/hero-mobile.py` | 6 مفاتيح ← `public/img/m/*` 480w q62 | نسخ صغيرة لخلفية واجهة مموّهة فقط | فكرة صالحة: خلفية مموّهة تُضغط بقسوة |
| `scripts/smoke.py` (53) | — ← `public/img/fx/smoke-{1,2}.webp` (560×1000 RGBA، 25/32KB) | دخان إجرائي: 9000 جسيم × 900 خطوة في 3 حقول curl-noise (fbm + gradient)، تراكم ثم WebP q72 | **انقل** كما هو — أصل «بخور» بلا AI ولا ترخيص |
| `scripts/tools/south_map.py` (K2) | Natural Earth ← `src/lib/ksaMap.ts` | إسقاط + تبسيط + إحداثيات مدن موثّقة المصادر | **انقل** وغيّر الصندوق |

**تكيّف Astro:** المجلد `scripts/img-src` → `assets-src/`؛ مخرجات تذهب إلى `src/assets/` ليمرّ عليها `astro:assets` (أبعاد تلقائية = لا حاجة لـ `images.ts` المولَّد). أبقِ الأصول الكبيرة في LFS (حسب AGENTS.md).

### 4.7 صور OG — `scripts/og.py` (177) + `src/lib/og.ts`
- 1200×630 JPEG q86 progressive. خلفية صورة حقيقية `cover()` بنقطة تركيز، تدرّج حبري (blend 0.82 مع INK)، إطار ذهبي شعري 1px عند 18px، الشعار الأفقي (`scripts/brand/out/logo-h-og.png`) بارتفاع 96، معين ذهبي مرسوم يدوياً لأن ◆ غير موجود في Amiri، eyebrow 28px ذهبي، عنوان 62/54px (حسب الطول ≤26 حرفاً) بـ `GOLD_HI`، خط فاصل، سطر وصفي 30px، تذييل 24px.
- النص العربي: `ImageFont.Layout.RAQM` + `direction='rtl', language='ar'`؛ يرفض التشغيل إن غاب libraqm (`features.check('raqm')`). دالة `rtl()` تلفّ الأسطر بعرض أقصى 560.
- **مصدر واحد للحقيقة:** يقرأ `site.ts` و`services.ts` و`cityServices.ts` بـ regex (هشّ: يفشل لو تغيّر التنسيق — يتحقق من الحد الأدنى للعدد).
- `og.ts`: `socialMeta({key,title,description,path,alt})` يعيد openGraph+twitter كاملين (لأن Next يستبدل كائن openGraph للأب ولا يدمجه).
- **تكيّف Astro:** إما نقل og.py (يقرأ JSON مُصدَّر من `astro build` hook أو من `src/data/*.json` بدل regex)، أو `astro-og-canvas`/Satori مع خط عربي (Satori يدعم RTL ضعيفاً — Pillow+raqm أوثق للعربية). التوصية: **انقل og.py** واجعله يقرأ `src/data/pages.json`.

### 4.8 الهوية والشعار — `scripts/brand/`
- `build.py` (154): يقرأ مصادر potrace (`src/sym.svg` الدلّة وفي قلبها فنجال بالفراغ، `src/wm.svg` الاسم بخط الثلث، نقطة الفاء قطرة قهوة) عبر `svgelements`، يضيف اللاتيني بـ `textpath.py` (Cinzel.ttf → مسارات)، ويولّد كل التنويعات: `logo{,-white,-ink,-on-cream,-on-ink,-square,-h,-h-ink,-h-white}.svg`، `mark{,-ink,-white}.svg`، `wordmark.svg`، `icon.svg`، PNGs، و`src/lib/brandPaths.ts`. تدرّج ذهبي `#f0dfa8 → #d4b36a → #b08f45`.
- `emboss.py` (144): **كيف صُنعت أصول 3D** — ليست نموذجاً ثلاثي الأبعاد ولا AI: يحوّل SVG إلى قناع ألفا (`rsvg-convert`)، يبني خريطة ارتفاع (شطف دائري `bevel` عبر `distance_transform_edt` + انتفاخ `dome` بـ gaussian)، يحسب المتجهات العمودية، ثم تظليل معدني: انعكاس بيئة (سماء/أفق/أرض حسب R.y + شريط أفق لامع)، ضوء Blinn-Phong (`ndh**90` و`**18`)، إطباق محيطي قرب الحواف، rim علوي. المعاملات: dallah `bevel=22, dome=110, σ=55` → [160,320,640]؛ wordmark `7/12/8` → [400,800,1200]؛ logo `10/40/30` → [500,1000,1600]. ويولّد أيقونات (favicon/apple/192/512/logo-square) على خلفية «ليل بنفسجي» شعاعية.
- `qr.py` (80): QR فني بعيون مخصّصة (`finder()`/`eye()`)، يتحقق `tools/qr_test.py` + zxing في `launch.sh`.
- **النقل:** `emboss.py` أثمن أداة هنا — تعطي «ذهباً مصبوباً» واقعياً لأي SVG لشعار طيف بلا Blender. انقله كما هو وغيّر لوحة اللون إن لزم. `build.py` نمط جيد (مصدر potrace واحد → كل التنويعات)، يُعاد كتابته لشعار طيف.

### 4.9 حارس الفهرسة والإطلاق
`isPreview` + `robots.ts` + `layout.tsx:64` + `scripts/launch.sh` (فحص ما بعد البناء). **انقل الفكرة كاملة** إلى Astro: `site` في `astro.config.mjs` من `SITE_URL`، ومكوّن `<SEO>` يضع `noindex` إن غاب، وسكربت فحص `dist/` (canonical/robots/sitemap/بقايا نطاقات) في CI.

### 4.10 أدوات جودة
- `scripts/css_guard.py`: 26 نمطاً CSS يجب أن تبقى (وُلد بعد حادثة حذف 333 سطراً — HANDOFF). في Astro مع CSS مقسّم لكل مكوّن الحاجة أقل؛ الفكرة (اختبار وجود الحركات) تُنقل لاختبار Playwright بصري.
- `scripts/verify.py`: Playwright لكل الصفحات (200، أخطاء JS، صور مكسورة، `overflow-x`). انقل.
- `scripts/indexnow.py`: تبليغ Bing. انقل.
- `components/shared/Hydrated.tsx`: مراقب IntersectionObserver **واحد** لكل `.reveal` + سكربت head يضيف `.js` ويزيلها بعد 3.5ث إن فشل التشغيل (`layout.tsx:90-95`) — نمط ممتاز «المحتوى لا يختفي أبداً». انقله إلى `<script is:inline>` في Astro.

## 5. التصميم والحركة

### 5.1 الرموز (`src/app/globals.css:8-37`، Tailwind 4 `@theme`)
| رمز | قيمة | استعمال |
|---|---|---|
| `--color-ink` / `-2` / `-3` | `#0c0a1a` / `#141127` / `#1d1836` | خلفيات ليلية بنفسجية (`themeColor` في `layout.tsx:74` = `#100E22` — **لا يطابق** ink) |
| `--color-violet` / `-hi` | `#3a2378` / `#7a5fd0` | صبغة الواجهة `mix-blend-color` 42%، هالات |
| `--color-gold` / `-hi` / `-lo` | `#d4b36a` / `#ead59b` / `#a8873f` | كل الذهب؛ تدرّج الأزرار `150deg gold-hi→gold→gold-lo` |
| `--color-cream` / `-dim` | `#ede3d2` / `#b7ab98` | نص أساسي/ثانوي |
| `--color-paper` / `-2` / `-3` | `#fffaf0` / `#efe6d6` / `#e9dcc4` | خلفيات صور المنتجات (`mix-blend-multiply`) |
| `--color-whatsapp` | `#25d366` | زر واتساب فقط |
| `--font-body` / `--font-display` | Tajawal (400,700) / Amiri (700 فقط) | عبر `next/font/google` مع `adjustFontFallback:false` (مهم للعربية — `layout.tsx:12-31`) |
| `--ease-out-quint` | `cubic-bezier(0.22,1,0.36,1)` | كل الحركات |
| `--spacing-bar` / `-cap` | 68px / 54px | بقايا شريط سفلي أُلغي |
- التخطيط: `.wrap` = max 30rem (جوال) / 46rem (≥768) / 72rem (≥1024)، حشوة 1.125rem→1.5rem؛ `.wrap-prose` 48rem. هيدر 58px + QuickNav 61px ⇒ `scroll-padding-top:120px`.
- قواعد عربية صحيحة: `letter-spacing: normal` إلزامي، `line-height` 1.85 للنص و1.38 للعناوين، `text-wrap: balance/pretty`، `.num` لعزل الأرقام اللاتينية bidi، `.flip-rtl` للأيقونات الاتجاهية، `overflow-x: clip` (لا `hidden` كي لا ينكسر sticky).
- خلفية `body`: 3 تدرّجات شعاعية (ذهب 7.5%، بنفسجي 12% و9%) + نقش SVG معيّنات بشفافية 0.045 + `background-attachment: fixed` (مكلف على الجوال).
- أحجام: عناوين أقسام `clamp(1.45rem,6vw,2.1rem)`؛ H1 الواجهة في K2 `clamp(1.3rem, calc((100vw - 3.75rem)/12.9), 2.1rem)` — حساب يجعل العنوان سطراً واحداً بعرض البطاقة (`globals.css:528-589`)؛ زوايا `rounded-2xl` للبطاقات و`1.75rem` للبطاقة الكبرى؛ حدود `border-gold/15→/35`.

### 5.2 لغة الحركة — CSS فقط
مبدأ معلن (`motion.tsx:1-15`، `PERFORMANCE.md §5`): بلا مكتبة، `transform/opacity` فقط للحركات المستمرة، كل حركة لها بديل reduced-motion.
| التقنية | الملف/السطر | الوصف |
|---|---|---|
| ظهور عند التمرير | `ui/Reveal.tsx` (مكوّن خادم) + `shared/Hydrated.tsx` + `globals.css .js .reveal-*` | `reveal-up/zoom/start/end/fade`، مراقب واحد يضع `data-visible`، `delay` كـ `transitionDelay`، مشروط بـ `html.js` |
| دخول الواجهة | `.rise` (`globals.css:271`) | `rise 0.9s` translateY(16px)، يعمل قبل JS؛ تتابع عبر `animationDelay` 160/280ms |
| انكشاف العنوان | `.title-in` | من اليمين (اتجاه القراءة) — `clip-path inset` |
| لمعة عابرة مرة واحدة | `.sweep::before` | تدرّج 105deg يعبر البطاقة `translateX(70%→-70%)` بعد 0.6ث |
| انسحاب الواجهة عند التمرير | `.hero-card` + `animation-timeline: view()` (`:392-401`) | `hero-out` إلى opacity .25 وscale .96، داخل `@supports` |
| شريط القراءة | `.read-bar` + `animation-timeline: scroll(root block)` | scaleX من اليمين |
| Parallax سينمائي | `.cine-img` + `view()` (`:715-735`) | صورة 130% ارتفاعاً تنزلق |
| نجمة 3D | `Royal3D.tsx` + `.r3-*` (`:860-895`) | `perspective:900px` + `rotateX(62→54deg) rotateZ(360)` خلال 46ث، أشعة `repeating-conic-gradient` مع `mask` تدور 90ث، هالة تتنفس 6ث، 8 جواهر تومض |
| كاميرا الخلفية | `.hero-cam` | Ken-Burns 26ث alternate `scale(1.16→1.04)` |
| دخان | `Smoke.tsx` + `.smoke` (`:499+`) | 3 طبقات `mix-blend-mode:screen` تتصاعد وتتمايل |
| شرر | `Sparks.tsx` + `.spark` (`:820-838`) | 18 نقطة بمواضع ثابتة (لا عشوائية ⇒ لا hydration mismatch) و`box-shadow` توهّج |
| وسام الصبّ | §4.3 | دورة 7ث متزامنة |
| شعار يلمع | `.wm3d-shine` | `mask-image` بشكل الحروف |
| شرائط متحركة | `Strips.tsx` + `.ticker/.ticker-rev` (`:339`) | محتوى مكرّر مرتين، الثانية `aria-hidden`، `mask-fade` للأطراف |
| خريطة | §4.5 | `pathLength=1` + dashoffset + `route-flow` + `ping-svg` |
| أزرار | `.shine::after`، `.pulse-ring::before` (نبض واتساب transform/opacity)، `.lift:hover` (hover-only) |
| خيارات الطلب | `.chip:has(input:checked)` → `chip-pop` | نبضة اختيار بـ `:has()` بلا JS |
| Accordion | `ui/motion.tsx:251` | توسّع عبر `grid-template-rows 0fr→1fr` |
- reduced-motion: كتلة شاملة `globals.css:285-300` (`animation-duration:0.01ms !important` لكل شيء) + كتل خاصة تعطي **حالة ساكنة ذات معنى** (الوسام مائل يصبّ، النجمة `rotateX(60deg)`).
- تخفيف الجوال (`globals.css:917-940`): إخفاء الأشعة/الدخان/الشرر/الحبيبات، إيقاف النجمة والهالة والكاميرا، إلغاء `backdrop-filter` واستبداله بتدرّج معتم. أثره المقاس: LCP 7–8.6ث ← 4.1–5.3ث (`PERFORMANCE.md §3`). **الدرس:** صُمّمت الواجهة لسطح المكتب ثم «جُرّدت» للجوال؛ نحن نصمّم للجوال أولاً.

### 5.3 المكوّنات التوقيعية في الرئيسية (ترتيب `Landing.tsx`)
1. الواجهة `#home` (`Landing.tsx:89-182`): `<picture>` بصورة عمودية 480×640 للجوال وأفقية 1440×1080 للحاسب مع `<link rel=preload media=…>` داخل الجسم (React 19 يرفعه للرأس) → 4 طبقات تلوين → Royal3D → Smoke → Sparks → grain → البطاقة (PourMedal نصفها خارج البطاقة، شارة، Wordmark3D، فاصل نجمة، H1 + سطر فرعي، lead، 3 وسوم) → زرّان «اطلب الخدمة» (واتساب) + «جهّز طلبك» → 3 حقائق.
2. `OccasionsStrip` → `QuickNav` (شريط مثبّت تحت الهيدر يبرز القسم الحالي بمراقب) → `PartnersStrip` (`Strips.tsx`).
3. `#works` `WorksGrid` (5 أولى + «عرض المزيد» + Lightbox ديناميكي).
4. `#services` بطاقة عريضة + 2×2 (`ServiceCard`، `Landing.tsx:405-470`؛ في صفحات المدن تفتح واتساب برسالة المدينة بدل الانتقال).
5. `Coverage` → 6. `CinemaBand` → 7. `#drinks` `ZoomGrid` → 8. `#equipment` `ZoomGrid variant="product"` → 9. `Ritual` (6 بطاقات صور مرقّمة بالأرقام الهندية + نجمة تدور `spin-slow`) → 10. `#arrangements` (3 بطاقات، المميّزة بـ `glow-gold`) → 11. `#who` `PhotoCards` → 12. `#why` → 13. `#roles` → 14. intro خاص بالصفحة (مدينة/خدمة) مع روابط داخلية كجملة طبيعية → 15. `BookingSteps` → 16. `#faq` (3 أسئلة + «أسئلة أكثر») → 17. `#contact` بطاقة بخلفية Ken-Burns.
- ملاحظة: نفس `Landing` يخدم الرئيسية + 12 مدينة + 7 خدمات + 4 مدينة×خدمة ⇒ صفحات متشابهة جداً (خطر محتوى مكرّر)، و17 قسماً = طويل جداً لجوال (DOM 1,795).

## 6. السيو والأداء

### 6.1 Metadata
- `src/app/layout.tsx:33-71`: `metadataBase: new URL(site.url)`، title template `%s | ضيافة الكيف`، `alternates.canonical:'/'`، 20 كلمة مفتاحية (`keywords` — لا قيمة لها عند Google)، `category`، `formatDetection.telephone`، `socialMeta(home)`، أيقونات 48/192/apple، robots مشروط بـ `isPreview` مع `max-image-preview:large`.
- كل صفحة تضع `alternates.canonical` نسبياً (`/work/`، `/areas/${slug}/`، `/services/${slug}/`، `/guides/${slug}/`…) و`not-found.tsx:8` يضع `canonical:null`. العناوين ≤65 حرفاً (HANDOFF).
- `lang="ar-SA" dir="rtl"`، رابط تخطٍّ، `viewportFit:'cover'`.

### 6.2 خلل canonical / preview.local — أين بالضبط
- **الجذر:** `src/lib/site.ts:42` — `url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://preview.local')`.
- ينتشر إلى: `layout.tsx:34` (`metadataBase` ⇒ كل canonical وog:url وog:image مطلقة على `https://preview.local/...`)، `JsonLd.tsx` (كل `@id`/`url`/`image`/`logo`)، `areas/[city]/page.tsx:39` و`services/[service]/page.tsx:35` (`const canonical = \`${site.url}/…\``)، `PageSchema.tsx`، `sitemap.ts` (`abs()`)، `robots.ts` (`Sitemap: https://preview.local/sitemap.xml`)، `llms.txt/route.ts` (`u()`).
- لماذا ظهر للعامة: أي نشر بُني بلا المتغير (معاينة Cloudflare/Genspark) يخرج HTML فيه canonical لـ preview.local. الحماية الوحيدة هي `noindex` المرافق — صحيحة لكن هشة: لو أُضيف المتغير لبيئة خاطئة أو نُسي في الإنتاج يصبح الموقع إما مفهرساً بنطاق خطأ أو غير مفهرس إطلاقاً. `launch.sh:64` يفحص بقايا `preview.local` بعد البناء — لكنه لا يعمل إلا إن استُخدم.
- QR الحالي يشير إلى `diafatalkeif.com` (غير مشترى) — `HANDOFF.md`.
- **علاجنا في Astro:** `site` إلزامي في `astro.config.mjs`؛ البناء **يفشل** (لا يسقط لقيمة وهمية) إن غاب `SITE_URL` في `NODE_ENV=production`؛ ومعاينات Cloudflare تُحقن بـ `X-Robots-Tag: noindex` من `_headers` الخاص بفرع المعاينة بدل الاعتماد على المحتوى.

### 6.3 البيانات المنظّمة
- الرئيسية `components/shared/JsonLd.tsx` — `@graph`: `['LocalBusiness','CateringService']` (`@id #business`، telephone، image[]، `knowsAbout`، logo 1200² ImageObject، slogan، `currenciesAccepted SAR`، `paymentAccepted`، `address` بلا شارع (Service Area Business)، `geo`، `openingHoursSpecification` 24/7 (00:00–23:59 كل الأيام)، `areaServed` مدن + AdministrativeArea، `contactPoint` + `hoursAvailable`، `hasOfferCatalog` من `serviceDefs`) + `WebPage` (`primaryImageOfPage`) + `WebSite` (اسم عربي فقط «حتى لا يختار قوقل الإنجليزي») + `ImageGallery` (كل صور المعرض مع `creditText/copyrightNotice/license/acquireLicensePage` لميزة «Licensable» في صور Google — **15KB**) + `FAQPage` (أول 3 أسئلة فقط). تعليق صريح: لا `Review`/`AggregateRating` ذاتي.
- المدينة `areas/[city]/page.tsx:71-99`: WebPage + Service(`areaServed: City`) + FAQPage. الخدمة `services/[service]/page.tsx:40-74`: WebPage + Service + OfferCatalog(`s.includes`) + FAQPage. الدليل `guides/[slug]/page.tsx:53-67`: Article (author Organization) + FAQPage. `PageSchema.tsx`: WebPage + BreadcrumbList للصفحات الرسمية. `faq/page.tsx:89`: FAQPage كامل.
- ملاحظة: FAQPage لم يعد يعطي نتائج غنية لمواقع غير حكومية/صحية منذ 2023 — كلفة بلا عائد كبير؛ يبقى مفيداً للـ AI.

### 6.4 Sitemap / robots / llms / IndexNow
- `src/app/sitemap.ts`: كل صفحة مع **صورها الظاهرة فعلاً** (امتداد image sitemap): OG + خلفية + بطاقات؛ المعرض الكامل على `/` و`/work/` فقط. أولويات 1.0/0.9/0.8/0.7…، `lastModified = وقت البناء` (يجعل lastmod بلا معنى — كل الصفحات «تغيّرت» في كل نشر).
- `src/app/robots.ts`: عند الإنتاج `allow /` للجميع + قائمة صريحة `OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Claude-User, bingbot, Googlebot, Applebot`؛ تحذير من «Block AI bots» في Cloudflare.
- `src/app/llms.txt/route.ts`: نص Markdown مبني من نفس البيانات: عنوان + description + نطاق + تواصل + روابط الخدمات/المدن/مدينة×خدمة/الأدلة/الصفحات. `force-static`. **انقل** إلى `src/pages/llms.txt.ts` في Astro (`export const GET`) حرفياً تقريباً.
- `scripts/indexnow.py`: يرسل كل روابط sitemap إلى IndexNow؛ مفتاحه `public/5f9f1fbf0bd1d9d2f98fea1766f30f23.txt` (مفتاح IndexNow عام بطبيعته، لكن لا تنسخه — ولّد مفتاحاً لطيف).

### 6.5 الأداء — المقاس (من `docs/PERFORMANCE.md`، غير معاد قياسه هنا)
- Lighthouse جوال: Performance 72–80، LCP 4.5–5.2ث، Accessibility/BP/SEO = 100. Render Delay = 91% من LCP ⇒ الصورة تصل مبكراً والرسم ينتظر الخيط الرئيسي (~6.4ث مشغول بمحاكاة CPU×4).
- **JS الرئيسية ≈ 192KB مضغوطاً** (React ~70KB + نواة Next ~45KB) — يعادل تقريباً ~550–600KB غير مضغوط، وهو رقم «575KB» المتداول. لم يُبنَ المشروع هنا (ممنوع npm install)، فالتوزيع التالي مستنتج من الكود.
- HTML الرئيسية 462KB (60KB gzip): RSC payload 174KB (تكرار كل المحتوى لـ React)، أيقونات SVG مضمّنة 71KB (135 نسخة لـ47 أيقونة — `ui/Icon.tsx` يضمّن المسار في كل استخدام)، JSON-LD 61KB.
- DOM ≈ 1,795 عنصراً (الحد الموصى 1,400). وزن الصفحة 1.5MB بعد التحسين.

### 6.6 المكوّنات العميلة الثقيلة (الـ12 ملفاً ذات `'use client'`)
| المكوّن | أسطر | لماذا هو عميل | البديل في Astro |
|---|---|---|---|
| `ui/Lightbox.tsx` | 351 | عارض + focus trap + أسهم + portal (محمّل `dynamic(...,{ssr:false})` في ZoomGrid/WorksGrid/PhotoCards، لكن **`GalleryGrid` في `/work/` يستورده مباشرة**) | `<dialog>` + سكربت ~3KB واحد مفوَّض لكل الصفحة |
| `ui/motion.tsx` | 304 | FadeIn/Stagger/Parallax/CountUp/Accordion — كل واحد بمراقب وحالة؛ ويستورد `animations.css` | `<details>` للأكورديون، CSS `view()` للظهور |
| `home/QuoteBuilder.tsx` | 280 | حالة 6 خطوات | HTML + Vanilla (§4.1) |
| `shared/Header.tsx` | 175 | قائمة جانبية + `scrolled` بمستمع scroll | `<dialog>`/popover API + CSS `animation-timeline: scroll()` للظل |
| `home/PhotoCards.tsx`, `ZoomGrid.tsx`, `WorksGrid.tsx` | 96/73/87 | فتح العارض + «عرض المزيد» | روابط/أزرار بـ `data-lightbox` + `<details>` لعرض المزيد |
| `home/QuickNav.tsx` | 74 | IntersectionObserver + scrollTo | سكربت صغير أو حذفه (17 قسماً هي المشكلة) |
| `shared/FloatContact.tsx` | 55 | يظهر بعد 60% من الشاشة بمستمع scroll | CSS scroll-driven (`animation-timeline: scroll()`)، صفر JS |
| `shared/Hydrated.tsx`, `Analytics.tsx` | 59/94 | مراقب مشترك + gtag مؤجّل | `<script>` عادية |
- السبب البنيوي: حتى المكوّنات الخادمة تُرسل كـ RSC payload وتُعاد مطابقتها؛ Astro يحلّ هذا جذرياً (HTML فقط + سكربتات جزر صغيرة).
- جُرّب وفشل (موثّق): إلغاء preload لخط Amiri أخّر FCP (1.7←2.3ث)؛ Speculation Rules لم تكن أسرع من prefetch Next. ما تبقّى عندهم: تحويل Header/QuickNav/FloatContact لخادم، sprite للأيقونات، تقليل DOM، تقليص ImageGallery JSON-LD — **كلها تُحلّ تلقائياً بالانتقال لـ Astro**.

## 7. الأخطاء والعيوب التي نتجنبها
1. **نطاق احتياطي وهمي** (`site.ts:42` → `preview.local`): الفشل الصامت أسوأ من فشل البناء. نجعل غياب `SITE_URL` في الإنتاج خطأ بناء.
2. **React كاملة لموقع تسويقي ساكن**: 192KB JS مضغوط + RSC 174KB لصفحة لا تفاعل فيها سوى نافذة طلب وعارض صور. LCP 4.5–5.2ث رغم أن الصورة تصل مبكراً.
3. **تكديس المؤثرات ثم تجريدها للجوال**: نجمة 3D + أشعة conic + دخان + شرر + حبيبات feTurbulence + backdrop-blur + Ken-Burns في واجهة واحدة، ثم `@media (max-width:767px)` يُخفي نصفها (`globals.css:917-940`). 95% من زوارنا على الجوال ⇒ نصمّم لحظة توقيع **واحدة** تعمل على الجوال بالكامل.
4. **جماليات «AI/قالب»** مخالفة لمعيارنا: بطاقة زجاجية `backdrop-blur-md` (`Landing.tsx:133`)، صبغة بنفسجية `mix-blend-color` على صور حقيقية، تدرّجات شعاعية متعددة، ظلال `0_30px_90px`، شرر «سحري»، تسمية «ملكي/سحري». ننقل التقنية (الصبّ، الذهب المجسّم، الدخان الإجرائي) لا الطابع.
5. **قالب واحد لكل الصفحات** (`Landing` لـ 24 صفحة): 17 قسماً متطابقاً مع تغيير اسم المدينة ⇒ خطر «محتوى رقيق/مكرّر» وDOM 1,795. نصنع صفحة مدينة قصيرة ذات نص محلي فعلي، لا نسخة من الرئيسية.
6. **أيقونات SVG مضمّنة في كل استخدام** (`ui/Icon.tsx`، 71KB HTML). نستعمل sprite واحداً (`<use href>`) أو `astro-icon`.
7. **JSON-LD متضخّم** (61KB على الرئيسية؛ ImageGallery 15KB، FAQPage مكرر في كل صفحة). نكتفي بـ LocalBusiness + WebSite + Service/Breadcrumb حسب الصفحة.
8. **`lastModified = new Date()`** لكل روابط sitemap ⇒ إشارة كاذبة. نستعمل تاريخ آخر تعديل حقيقي (git/frontmatter).
9. **`keywords` meta** بـ20 عبارة — بلا أثر، ويكشف الاستراتيجية للمنافس.
10. **حذف CSS عرضي** (حادثة PR #3: 333 سطراً اختفت دون أن يلاحظ أي اختبار) سببه ملف `globals.css` واحد 940 سطراً. نوزّع CSS على المكوّنات (Astro scoped) ونضيف لقطات Playwright بصرية.
11. **بيانات عميل سابق تتسرّب**: «أكثر من 11 سنة» بقيت من عميل آخر حتى أزالها K2؛ QR يشير لدومين غير مشترى؛ أسماء صور «jeddah». كل ادعاء عندنا يحمل مصدراً من كلام العميل (AGENTS.md).
12. **علامة مائية في وسط الصورة** (`photos.py`): تحمي لكنها تقتل الإحساس بالفخامة في معرض فاخر. نقترح ختماً صغيراً في الزاوية + XMP، والقرار للعميل.
13. **قراءة TS بـ regex من بايثون** (`og.py`, `sizes.py`) — هشّ. نجعل البيانات JSON/YAML في `src/data/` تقرأها اللغتان.
14. **`background-attachment: fixed`** على `body` (`globals.css` base) — مكلف على iOS ومعطّل فعلياً؛ تجنّبه.
15. **`themeColor: '#100E22'`** لا يساوي `--color-ink #0c0a1a` — تفصيل يدل على تكرار القيم يدوياً؛ نولّد القيم من مصدر واحد.
16. **تحريك `background-position`** للمعة الشعار والنص الذهبي (`brand-shine`, `gold-flow`) رغم أن قاعدتهم تمنعه — repaint مستمر. نستعمل transform داخل قناع.
17. **اعتماد `sb-refs/` خارج المستودع** (صور المالك الخام ونموذج YuNet) ⇒ السكربت غير قابل للتشغيل من نسخة نظيفة. نضع المصادر في LFS ونوثّق التنزيل.
18. **سجلّ git مسطّح (commit واحد)** في النسختين — ضاع تاريخ القرارات؛ HANDOFF.md يعوّض جزئياً. نحن نلتزم ADR + CHANGELOG.
19. **قاعدة «لا قوائم مدن في الجسم»** جعلت الخريطة الطريق الوحيد بصرياً مع روابط في الفوتر فقط — قرار مالك سابق، ليس قاعدة SEO؛ لا ننقله تلقائياً.

## 8. قائمة «انقل / أعد كتابة / اترك»
| العنصر | المصدر (K2) | القرار | كيف في Astro 6 |
|---|---|---|---|
| منطق «جهّز طلبك» + `buildMessage` | `components/home/QuoteBuilder.tsx:27-70` | **انقل** المنطق، **أعد كتابة** الواجهة | `src/lib/wa.ts` (دالة نقية) + `OrderBuilder.astro` (`<dialog>` + fieldsets) + سكربت Vanilla؛ خيارات طيف (قهوجيات/صبابات، معدّات، مدن الشرقية) |
| `waLink` / `waBrief` / `data-cta` | `lib/site.ts:53-63` | **انقل** حرفياً | `src/lib/site.ts` |
| تتبّع التحويلات المفوَّض + Consent v2 مؤجّل | `shared/Analytics.tsx` | **انقل** المنطق | `<script>` مؤجّل واحد في Layout |
| وسام الدلّة تصبّ | `home/PourMedal.tsx:1-115` + `globals.css:755-800` | **انقل** (لحظة توقيع جاهزة، صفر JS) | `PourMedal.astro` + CSS scoped؛ أصل دلّة طيف |
| شعار ذهبي بلمعة قناع | `PourMedal.tsx:118-136` | **أعد كتابة** الحركة | transform بدل background-position |
| `emboss.py` (ذهب مجسّم من SVG) | `scripts/brand/emboss.py` | **انقل** | `tools/brand/emboss.py` يعمل على شعار طيف |
| `build.py` (potrace → كل تنويعات الشعار) | `scripts/brand/build.py` | **أعد كتابة** لشعار طيف | نفس النمط |
| `smoke.py` (دخان curl-noise) | `scripts/smoke.py` | **انقل** | أصل بخور؛ طبقة واحدة على الجوال |
| `photos.py` (وجوه + علامة + XMP) | `scripts/photos.py` | **انقل** مع تعديل موضع العلامة | `tools/img/photos.py` → `src/assets/` |
| `sizes.py` / `hero-mobile.py` / `images.ts` | — | **اترك** | `astro:assets` `<Picture widths>` يعطي الأبعاد والأحجام |
| `og.py` (Pillow + raqm) | `scripts/og.py` | **انقل** + اقرأ JSON | `tools/og.py` يقرأ `src/data/*.json` |
| `south_map.py` + Coverage | `scripts/tools/south_map.py`, `home/Coverage.tsx` | **انقل** وغيّر الصندوق للشرقية | `Coverage.astro` |
| حارس الفهرسة + `launch.sh` | `lib/site.ts:50`, `app/robots.ts`, `scripts/launch.sh` | **أعد كتابة** (فشل بناء بدل احتياطي) | `astro.config` + فحص `dist/` في CI |
| `robots.ts` (بوتات AI) | `app/robots.ts` | **انقل** | `src/pages/robots.txt.ts` |
| `llms.txt` | `app/llms.txt/route.ts` | **انقل** | `src/pages/llms.txt.ts` |
| sitemap بالصور | `app/sitemap.ts` | **أعد كتابة** | `@astrojs/sitemap` + `serialize` لإضافة الصور، lastmod حقيقي |
| JSON-LD LocalBusiness/WebSite/Service | `shared/JsonLd.tsx`, صفحات | **انقل** الهيكل مقلّصاً | `Schema.astro`؛ بلا ImageGallery على الرئيسية |
| `_headers` (CSP + كاش) | `public/_headers` | **انقل** | عدّل `script-src` (Astro لا يحتاج inline كثير) |
| Reveal + Hydrated (مراقب واحد + `.js` بمهلة) | `ui/Reveal.tsx`, `shared/Hydrated.tsx`, `layout.tsx:90-95` | **انقل** النمط | `Reveal.astro` + `<script is:inline>` ؛ أو CSS `view()` حيث مدعوم |
| `ui/motion.tsx` (FadeIn/Stagger/Parallax/CountUp) | — | **اترك** | CSS فقط؛ لا عدّادات أرقام (لا أرقام مخترعة) |
| Accordion | `ui/motion.tsx:251` | **أعد كتابة** | `<details name="faq">` أصلي + `::details-content` |
| Lightbox | `ui/Lightbox.tsx` (351) | **أعد كتابة** | `<dialog>` + سكربت مفوَّض ~3KB |
| Header / QuickNav / FloatContact | `shared/*`, `home/QuickNav.tsx` | **أعد كتابة** بلا React | popover API، CSS scroll-driven؛ QuickNav غالباً يُحذف |
| Royal3D (نجمة + أشعة + هالة) | `home/Royal3D.tsx` | **اترك** | يخالف معيارنا (زخرفة مكدّسة) |
| Sparks | `home/Sparks.tsx` | **اترك** | «سحري» نمطي |
| CinemaBand (parallax `view()`) | `home/CinemaBand.tsx` | **انقل** التقنية | فاصل سينمائي بصورة حقيقية لطيف |
| Ritual (رحلة الضيف 6 خطوات) | `home/Ritual.tsx` | **أعد كتابة** كسرد | خط زمني أفقي قابل للسحب (scroll-snap)، نصوص من صوت عميل طيف |
| Strips (شريط مناسبات متحرك) | `home/Strips.tsx`, `lib/partners.ts` | **انقل** النمط | `Marquee.astro` CSS؛ مبدأ «لا شعارات بلا إذن» |
| BookingSteps (3 خطوات) | `home/BookingSteps.tsx` | **انقل** الفكرة | بلا «عرض مكتوب/سعر» إن قرر عميلنا |
| نماذج البيانات (services/cities/cityServices/guides) | `src/lib/*.ts` | **انقل** الهيكل | Astro Content Collections (`src/content/{services,areas,guides}`) مع Zod |
| نصوص المحتوى | `lib/content.ts`, `cities.ts` | **اترك** النص (عميل آخر) — مرجع نبرة فقط | نكتب من صوت عميل طيف؛ K1 `cities.ts:112-143` مرجع للدمام/الخبر |
| `Landing` قالب موحّد 17 قسماً | `home/Landing.tsx` | **اترك** | تخطيطات مستقلة لكل نوع صفحة |
| `Icon.tsx` مضمّن | `ui/Icon.tsx` | **اترك** | sprite |
| `css_guard.py` | `scripts/css_guard.py` | **اترك** (لا حاجة مع CSS مقسّم) | لقطات Playwright |
| `verify.py`, `indexnow.py`, `qr.py`+`qr_test.py` | `scripts/` | **انقل** | `tools/qa/`, `tools/seo/`, `tools/brand/` |
| `next/font` مع `adjustFontFallback:false` | `layout.tsx:12-31` | **انقل الدرس** | خطوط مستضافة ذاتياً subset عربي + `font-display: swap` + preload للعناوين فقط |
| رموز الألوان (ink/violet) | `globals.css @theme` | **اترك** | لوحة طيف خاصة (ذهب صحيح، بلا بنفسجي) |

## 9. أصول جاهزة كبدائل مؤقتة
> الأبعاد مقاسة بـ PIL من K2 (`/tmp/repos/Diafat-al-Kaif2/`). **تحذير حقوق:** صور `public/img/w/*` تحمل **علامة مائية بشعار «ضيافة الكيف» في وسطها** — صالحة فقط كعناصر نائبة داخلية في التطوير، لا تُنشر. صور `public/img/g/*` مصدرها بحسب `scripts/og.py:6` موقع `alqahwaalmalakiya.com` (طرف ثالث) — نائبة للتخطيط فقط. الشعارات والـ3D تخص علامة أخرى — مرجع تقني لا أكثر. يُنسخ ما يلزم إلى مجلد placeholders معزول ويُستبدل قبل الإطلاق.

### 9.1 خلفيات الواجهة (الأفضل للتجربة على الجوال)
| المسار | الأبعاد | الحجم | ملاحظة |
|---|---|---|---|
| `public/img/hero/hero-hall-portrait-480.webp` | 480×640 | 29KB | عمودية جوال، قاعة بلا وجوه |
| `public/img/hero/hero-palace-landscape-1440.webp` | 1440×1080 | 93KB | أفقية حاسب |
| `public/img/g/qahwaji-hero.webp` | 1280×678 | 42KB | قصّة أفقية بلا وجه |
| `public/img/w/diafat-alkeif-reception-palace-hall-entrance.webp` | 1280×960 | 127KB | لـ CinemaBand (علامة مائية) |

### 9.2 صور الطاقم والمناسبات (`public/img/w/`، كلها بعلامة مائية مركزية)
| الملف (بعد البادئة `diafat-alkeif-`) | الأبعاد | KB |
|---|---|---|
| `team-eight-qahwajiin-black-vest.webp` | 1600×1200 | 256 |
| `qahwajiin-row-dallahs-hall.webp` | 1280×784 | 54 |
| `three-qahwajiin-embroidered-daglah.webp` | 900×1600 | 188 |
| `two-qahwajiin-daglah-exhibition.webp` | 900×1600 | 115 |
| `qahwaji-golden-mabkhara-incense.webp` | 1200×1472 | 152 |
| `qahwaji-mabkhara-palace-majlis.webp` | 960×1280 | 71 |
| `qahwaji-golden-dallah-kaaba-backdrop.webp` | 720×1280 | 148 |
| `qahwaji-serving-seated-guest.webp` | 1333×1600 | 128 |
| `pouring-arabic-coffee-finjan.webp` | 1333×1600 | 143 |
| `serving-coffee-to-guests.webp` | 1333×1600 | 109 |
| `wedding-hall-aisle-reception.webp` | 960×1280 | 153 |
| `coffee-tea-station-two-servers.webp` | 1125×1600 | 234 |
| `coffee-dates-table-corporate.webp` | 1200×1600 | 313 |
| `hospitality-table-coffee-sweets.webp` | 1600×1200 | 171 |
| `golden-dallahs-ready-to-serve.webp` | 1600×1200 | 207 |
| `golden-mabakhir-incense-burners.webp` | 1600×1200 | 209 |
| `khalas-dates-golden-tray.webp` | 1600×1153 | 124 |
النسخ المصغّرة الموازية: `public/img/s/<same>.webp` (640w) و`public/img/l/<same>.webp` (1024w).

### 9.3 منتجات ومشروبات وعدّة (`public/img/g/`، بلا علامة)
| الملف | الأبعاد | KB | | الملف | الأبعاد | KB |
|---|---|---|---|---|---|---|
| `dallah-gold.webp` | 416×500 | 10 | | `tea-red.webp` | 600×800 | 47 |
| `finjan-gold.webp` | 800×800 | 58 | | `tea-mint.webp` | 600×800 | 61 |
| `mabkhara-gold.webp` | 600×550 | 34 | | `tea-green.webp` | 600×800 | 46 |
| `mabkhara-silver.webp` | 500×500 | 9 | | `tea-cinnamon.webp` | 600×800 | 55 |
| `tray-gold.webp` | 800×800 | 75 | | `hibiscus.webp` | 600×800 | 56 |
| `tea-glass.webp` | 800×800 | 19 | | `serving-tray.webp` | 450×800 | 44 |
| `kettle.webp` | 800×800 | 21 | | `chocolate-tray.webp` | 599×445 | 67 |
| `coffee-tea-corner.webp` | 1170×1166 | 149 | | `heritage-buffet.webp` | 1280×960 | 219 |
| `qahwaji-black-vest.webp` | 1280×853 | 52 | | `popular-{1,2,3}.webp` | 600×800 | 110/91/99 |
(المصادر غير المعالجة نفسها في `scripts/img-src/g/`.) صور المنتجات على خلفية فاتحة ⇒ تعمل مع `mix-blend-multiply` على `--color-paper` — مفيدة لاختبار قسم «تأجير المعدّات» عندنا.

### 9.4 مؤثرات إجرائية (بلا حقوق طرف ثالث — مولّدة بسكربت)
| المسار | الأبعاد | KB |
|---|---|---|
| `public/img/fx/smoke-1.webp` | 560×1000 RGBA | 25 |
| `public/img/fx/smoke-2.webp` | 560×1000 RGBA | 32 |
هذان الأصلان **قابلان للاستخدام الفعلي** (مولَّدان بـ `scripts/smoke.py` بلا مصدر خارجي)، والأفضل إعادة توليدهما بـ seed خاص بنا.

### 9.5 الهوية و3D (مرجع تقني — علامة «ضيافة الكيف»، لا تُستعمل في طيف)
| المسار | الأبعاد | KB |
|---|---|---|
| `public/brand/3d/dallah-{160,320,640}.webp` (+ `dallah-640.png`) | 160×226 / 320×452 / 640×904 RGBA | 10/22/49 (png 201) |
| `public/brand/3d/wordmark-{400,800,1200}.webp` (+ png 1200) | 400×152 / 800×305 / 1200×457 | 24/53/84 |
| `public/brand/3d/logo-{500,1000,1600}.webp` (+ png 1600) | 500×422 / 1000×844 / 1600×1351 | 41/92/154 |
| `public/brand/logo-square-1200.png` | 1200×1200 | 237 |
| `public/brand/logo-on-ink-1600.png` / `logo-on-cream-1600.png` | 1600×1220 | 97/99 |
| `public/brand/logo-800.png` | 800×610 | 43 |
| `public/brand/qr-links.png` / `.svg` | 1200×1299 | 437 / 77 |
| SVG: `logo{,-white,-ink,-h,-h-ink,-h-white,-on-cream,-on-ink,-square}.svg` (~36KB)، `mark{,-ink,-white}.svg` (~5KB)، `wordmark.svg` (30KB)، `icon.svg` (6KB) | — | — |
| أيقونات: `public/favicon-48.png` 48², `favicon.png` 96², `icon-192.png`, `icon-512.png`, `apple-icon.png` 180² | — | 2–70 |
| مقترح الهوية: `/tmp/repos/Diafat-al-Kaif/docs/brand/proposal-v3/final-dark.png` و`final-light.png` (1600×1218)، `final-h.png` (1400×488)، `mockups.png` (1800×1100)، `icons.png` (700×200) + `logo-*.svg`, `mark.svg`, `icon.svg` | — | 18–139 |
| مصادر potrace: `scripts/brand/src/{sym,wm}.svg` + `sym-bw.png`, `wm-bw.png`؛ خط `scripts/brand/fonts/Cinzel.ttf` (OFL — **قابل للاستخدام**) | — | — |

**الاستعمال المقترح:** شغّل `emboss.py` على `mark-white.svg` كاختبار لخط الأنابيب (يعطي dallah-*.webp مطابقة) قبل تطبيقه على شعار طيف؛ واستعمل `smoke-*.webp` و`hero-hall-portrait-480.webp` كنائب في نموذج الواجهة الأول على الجوال.

---
*نهاية التقرير — R4. المسار: `docs/research/repos/r4-kaif.md`.*
