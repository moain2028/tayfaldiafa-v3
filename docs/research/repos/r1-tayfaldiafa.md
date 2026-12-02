# تحليل المستودع r1 — المحاولة الأولى لـ«طيف الضيافة» (`/tmp/repos/tayfaldiafa`)
> المصدر: نسخة للقراءة فقط، commit واحد `20898f9` (2026-11-21 11:16 UTC) «واجهة الرئيسية الثالثة — صورة داخل قوس ذهبي». لم يُعدَّل شيء فيه.
> كل المسارات أدناه نسبية إلى جذر ذلك المستودع ما لم يُذكر غير ذلك.

## 1. ملخص
1. مستودع «ذاكرة» كامل لمحاولة يوم واحد (2026-11-21): 18 صفحة مبنية **بحالة تجريبية** (noindex، نصوص `draft:true`، صور مؤقتة، بلا رقم هاتف). لم يُنشر قط.
2. التقنية: مولّد ثابت يدوي بلا اعتماديات `site/build.mjs` (371 سطرًا، Node 20) + CSS واحد مضمَّن `site/src/styles.css` (482 سطرًا) + JS واحد 20 سطرًا `site/src/app.js`. Astro كان مرشحًا (ADR-0002) ورُفض لأن «لا موقع للمالك به».
3. المالك رفض التصميم الأول («كأنه من عام 2000»)، ثم بُنيت نسخة ثانية داكنة/زجاج/ذهب (ADR-0004) ثم واجهة ثالثة «قوس ذهبي» (ADR-0005)؛ كلاهما «مقترح» لم يُعتمد.
4. **أثمن ما فيه ليس التصميم بل الانضباط:** بوابة فحص ثابتة `site/scripts/check.mjs` (129 سطرًا: طول العنوان/الوصف، H1، canonical، روابط، صور، JSON-LD ممنوع، كلمات ممنوعة، أرقام، تشابه Jaccard بين الصفحات ≤0.3، sitemap = الصفحات).
5. بوابة نشر داخل المولّد ترفض `--prod` إن بقي: لا رقم، صور `placeholder`، نص `draft` (`site/build.mjs:36-45`)، وتستبعد الصفحات `hold`.
6. خط صور جاهز `site/scripts/images.py` (Pillow → AVIF+WebP بعروض 480/800/1200 + manifest بالأبعاد والـalt ونقطة التركيز).
7. أدوات قياس Playwright/Lighthouse في `scripts/measure/` (smoke، responsive على 6 مقاسات، cpu تحت إبطاء 4×، fullshot، probe، fonts.py لاقتطاع الخطوط) — قابلة للنقل كما هي تقريبًا.
8. بحث محلي حقيقي `docs/research/search-intent-east.md` (إكمال جوجل للشرقية + المنافسون) ومعايير جوجل موثّقة بمصادرها `docs/research/standards.md` (291 سطرًا) — مرجع جاهز للـSEO.
9. حقائق العميل في `docs/FACTS.md` و`docs/client/brief.md`؛ بعضها **يتعارض مع سياقنا الحالي** (المعدات كانت «خارج هذا الموقع»، الطاقم النسائي «غير مؤكد») ← يجب حسمه مع المالك (القسم 3.1).
10. الصور كلها مؤقتة (16 من موقع «ghaida-diafa» للمالك + 1 من luxe-platform + 2 pickpik)، صغيرة (≤1280px)، 7 منها «مشتركة» مع موقع آخر وواحدة تُظهر طاقم علامة أخرى ← بدائل مؤقتة فقط، لا للنشر.

## 2. البنية والتقنية

### 2.1 شجرة المجلدات (ما يهمّ)
```
AGENTS.md · STATUS.md · LESSONS.md · CHANGELOG.md · README.md · SECURITY.md · CONTRIBUTING.md
.github/pull_request_template.md        قائمة تحقق PR (check-memory، CHANGELOG، STATUS، ADR)
docs/FACTS.md                           مصدر الحقيقة الوحيد عن النشاط (مؤكد/مجهول حاجب/غير حاجب)
docs/client/brief.md                    ملخص العميل + جدول 30 بندًا وعد بها المالك وكيف تُنفَّذ
docs/adr/0001..0005                     ذاكرة، تقنية، اتجاه بصري 1 (مرفوض)، 2، واجهة القوس
docs/design/site-structure.md           خريطة الصفحات + ترتيب أقسام الرئيسية
docs/design/wireframe/index.html        مخطط رمادي معتمد من المالك (+ preview-390.png)
docs/design/preview/*.jpg               لقطات v1/v2/v3
docs/research/*.md                      standards، search-intent-east، luxury-craft-study، own-sites-study،
                                        arabic-fonts، inherited-lessons، luxury-ux-research، owner-skill-review …
docs/research/data/2026-11-21/*.json    أرقام القياس الخام (lighthouse، responsive، east-serp، fonts)
skills/<11>/SKILL.md                    مهارات عامة: mobile-first، motion، arabic-web، first-screen، quality-gates …
scripts/check-memory.mjs                يفحص بنية ملفات الذاكرة وروابطها وتواريخها
scripts/measure/                        أدوات Playwright + Lighthouse (package.json منفصل)
site/build.mjs                          المولّد
site/site.config.json                   الاسم، baseUrl، nav، المدن، خيارات النموذج، جدول الصفحات
site/content/home.json · pages/*.json   النصوص (17 صفحة داخلية)
site/photos/photos.json · manifest.json · src/   مواصفة الصور + الأصول (18 صورة، 1.3MB)
site/public/{fonts,img,favicon.svg}     3 خطوط مقتطعة + 82 ملف صورة مشتقة (3.0MB) + أيقونة
site/scripts/check.mjs · images.py      البوابة + خط الصور
```

### 2.2 المكدّس
| الطبقة | الاختيار | المصدر |
|---|---|---|
| البناء | Node 20 بلا npm، قوالب template literals | `site/build.mjs:1-8` |
| CSS | ملف واحد يُصغَّر بـregex ويُضمَّن في `<style>` كل صفحة | `site/build.mjs:142,167` |
| JS | `app.js` يُضمَّن inline (نموذج واتساب + إغلاق القائمة) | `site/build.mjs:141,177` |
| الصور | Pillow خارج المولّد، المخرجات مرفوعة في git | `site/scripts/images.py` |
| الخطوط | Amiri 700 (56KB) · El Messiri var (30KB) · Almarai 400 (29KB) = 115KB woff2 مقتطعة، OFL | `site/public/fonts/` |
| القياس | playwright 1.65.1 · lighthouse 13.6.0 | `scripts/measure/package.json` |
| الاستضافة | **لم تُحسم**؛ مخرج ثابت | ADR-0002 «الاستضافة» |

### 2.3 تدفّق البناء (`site/build.mjs`)
1. يقرأ `site.config.json` + `home.json` + `photos/manifest.json` + `photos/photos.json` + كل `content/pages/*.json` مفهرسة بـ`slug` (س 18-24).
2. **تحقق سلامة مرجعية:** كل slug في config له ملف محتوى، وكل slug في nav/footer/cities/related/more موجود؛ `talab` لا يُعلَّق (س 26-29).
3. الهاتف من `TAYF_PHONE` أو `site/.private.json` (خارج git) ويُتحقق بـ`/^9665\d{8}$/` (س 32-34).
4. بوابة `--prod` (س 36-45) ثم `live(slug)` يستبعد `hold` في النشر (س 46-47).
5. `esc()` يرمي خطأ عند `null/undefined` بدل طباعة «undefined» (س 50) — فكرة ممتازة.
6. أنواع الصفحات: `service · city · page · areas · gallery · quote · legal`؛ قالب داخلي واحد بترتيب أقسام: hero ← prose ← gallery ← cities ← cards ← faq ← related ← band CTA (س 284-342).
7. يكتب `dist/`، `404.html`، `sitemap.xml` (lastmod من حقل `updated` في ملف المحتوى لا من تاريخ البناء، س 363-366)، `robots.txt` (Disallow كله في المعاينة، س 367)، و`.build-meta.json` للبوابة (س 369).

### 2.4 النشر
لا CI ولا استضافة. الأوامر اليدوية (`site/README.md`):
```bash
node site/build.mjs && node site/scripts/check.mjs                 # معاينة
TAYF_PHONE=9665XXXXXXXX node site/build.mjs --prod && node site/scripts/check.mjs --prod
node scripts/measure/static-server.mjs site/dist 8090 0.0.0.0 &   # معاينة محلية gzip
node scripts/measure/site-smoke.mjs http://127.0.0.1:8090
```

## 3. المحتوى والبيانات

### 3.1 حقائق عن العميل (من `docs/FACTS.md` و`docs/client/brief.md`) — قارنها بما عندنا
| الحقيقة | القيمة في r1 | المصدر في r1 | ملاحظة لنا |
|---|---|---|---|
| الاسم | «طيف الضيافة» بالطاء؛ البديل الذي عرضه العميل «أطياف الضيافة»؛ المالك اختار الأول | FACTS «العميل» #1 | ملف العرض: «طيف الضيافة للأفراح والمناسبات» |
| اللاتيني | `tayfaldiafa` / `TAYF AL-DIAFA` | FACTS #1، `home.json` `hero.latin` | — |
| الخدمات | قهوة، شاي، نعناع، مشروبات الشتاء، «المشروبات الأساسية»؛ قائمة **10 مشروبات لم تُرسل** | FACTS #2 | ما زالت ناقصة على الأرجح ← اطلبها |
| المعدات | «الكراسي والطاولات والجلسات: موقع ثانٍ لاحقًا، وطلب إبعادها عن هذا الاسم» | FACTS #2، brief §5 | **تعارض مع موجزنا الحالي** (تأجير معدات ضمن الموقع) ← يلزم تأكيد كتابي حديث |
| الطاقم النسائي | سؤال مفتوح؛ صفحة `qahwajiat-sabbabat` معلّقة `hold` | FACTS حاجب #2 | موجزنا يقول إنه موجود ← تحقق من المصدر الأحدث |
| المنطقة | الشرقية فقط؛ «أهم شيء الدمام، الخبر»؛ «ما نبغى 90 منطقة» | FACTS #3، brief §2 | الظهران/القطيف/الجبيل/الأحساء من ملف العرض لا من فم العميل |
| المقر | لا مقر يستقبل العملاء؛ الخدمة تذهب للمناسبة | FACTS #4 | ← Google Business «منطقة خدمة» بعنوان مخفي |
| السجل التجاري | لا رقم؛ ممنوع «مؤسسة/شركة» حتى يُقدَّم | FACTS #4 | البوابة تمنع الكلمتين (`check.mjs:19`) |
| الهاتف | لم يُكتب في المستودع (عام) | FACTS #5 | عندنا: 0535412040 ← `966535412040` |
| النطاق | `tayfaldiafa.com` **غير مسجّل** في 21/11 (whois «No match») | FACTS #6 | تحقق من التسجيل الآن |
| الهدف | «يظهر في البحث ويجيب لنا شغل» بدل إعلانات مبوّبة تنتهي | FACTS، brief §2 | النجاح = رسالة واتساب من الدمام/الخبر |
| التوقيت | «الموسم توه بادي»، «متى نبدأ؟» | brief §2 | صفحات قليلة قوية الآن |
| القنوات | جوجل والخرائط، إنستقرام، تيك توك، سناب؛ X لاحقًا؛ بريد على النطاق | FACTS | — |
| الصور | «عندي صور كثير» عبر تيليجرام — لم تصل | FACTS #9 | — |
| الخصوصية | العميل لا يريد أن يُعرف من بنى الموقع | brief §6 | لا توقيع مطوّر في التذييل |
| الأسعار | سؤال مفتوح (#6) | FACTS | موجزنا: لا أسعار إطلاقًا ✔ |
| الصيانة | شهران مجانًا بعد التسليم (وعد المالك) | FACTS | — |
| ملف العرض | 30 بندًا: صفحة لكل مدينة/مناسبة، فهرسة، خرائط + باركود تقييم، PWA، علامة مائية، OG… و«50–70 صفحة» شفهيًا | brief §4 | الجدول هناك يربط كل بند بطريقة تنفيذ آمنة — **انقله** |
| أجهزة المالك | يسأل عن آيفون 12، أندرويد، مطوي، لوحي، ويندوز | FACTS | مقاسات الفحص: 320/344/360/390/414/768/820/1280/1440/1920 |
| ذوق المالك | يريد: نص في الوسط، أزرار ناعمة مجسّمة (كبسولة)، صور في بطاقات فخمة، لا شريط فاتح، حركة وسلاسة؛ المرجع «كيف الضيافة» و«قهوجي» | FACTS «حكم المالك» | قاعدة عملية: الواجهة أولًا وتُعرض عليه قبل أي صفحة أخرى |

**تنبيه الاسم:** إكمال جوجل يقترح «شركة طيف الضيافة التجارية» (كيان في الرياض) — `docs/research/search-intent-east.md` §1 وFACTS «تنبيه عن الاسم». أثره: نحتاج `name` واضحًا + `areaServed` الشرقية لتمييز الكيان.

### 3.2 نموذج البيانات
- **`site/site.config.json`**: `name, baseUrl, lang, locale, serviceType, areaServed[], nav[], footerServices[], cities[], form{occasions[], cities[]}, home{hero, heroAlt[], heroSide[], kickers{}, <section>{photos[], more[]}}, pages{<slug>:{label, link, type, city?, hero?, aside?, cardPhotos?, gallery?, related[], hold?}}`.
- **`site/content/pages/<slug>.json`**: `slug, draft, title, desc, kicker, h1, lead, blocks[{type:prose,h2,p[]}|{type:cards,h2,intro,items[{t,d}]}|{type:faq,h2,items[{q,a}]}], cta{h2,p}, updated`.
- **`site/content/home.json`**: `draft, hero{kicker,h1,lead,eyebrow,latin,chips[],trio[{t,d}]}, services|drinks|occasions{h2,lead,items[{t,d}]}, works, why, how, areas, quote, faq{h2,items[{q,a}]}, title, desc, notfound, updated`.
- **`site/photos/photos.json`**: `placeholder, photos[{key,file,alt,from,focus,shared?}]` ← `manifest.json`: `{key:{w,h,widths[],alt,focus}}`.
→ في Astro: `src/content.config.ts` بمجموعات `pages` (glob JSON/MD) و`photos` مع مخطط Zod يفرض `draft`, `updated` (تاريخ)، أطوال title/desc، و`hold`.

### 3.3 بيانات صغيرة حرفيًّا (مسودة، لم يعتمدها العميل)
**خيارات النموذج** (`site/site.config.json` `form`):
- المناسبة: زواج · مناسبة في البيت · استقبال أو لقاء عمل · جلسة شتوية أو مخيم · مناسبة أخرى
- المدينة: الدمام · الخبر · الظهران · القطيف · الجبيل · الأحساء · مدينة أخرى في الشرقية
- الحقول: نوع المناسبة (select) · المدينة (select) · التاريخ (`type=date`, min = اليوم بتوقيت `Asia/Riyadh`) · عدد الضيوف (`number`, 1–5000).
- رسالة واتساب (`site/src/app.js:9`): `السلام عليكم طيف الضيافة، أبغى عرض سعر:\nالمناسبة: …\nالمدينة: …\nالتاريخ: …\nعدد الضيوف: …`؛ زر الصفحة العادي: `السلام عليكم طيف الضيافة، أبغى عرض سعر لمناسبة في <المدينة>.` (`build.mjs:80`).

**الرئيسية** (`site/content/home.json`):
- hero: kicker «قهوجيين وصبابين · المنطقة الشرقية» · h1 «طيف الضيافة» · lead «قهوجيون وصبّابون يقدّمون القهوة السعودية والشاي لضيوفك، في الدمام والخبر ومدن المنطقة الشرقية.» · trio: نأتي إليك/بيت أو استراحة أو قاعة · عرض سعر/قبل تأكيد الحجز · الدمام والخبر/ومدن الشرقية.
- الخدمات: القهوجيون · الصبّابون · تجهيز ركن الضيافة في مكانك.
- المشروبات: القهوة السعودية · الشاي · الشاي بالنعناع · مشروبات الشتاء الساخنة.
- المناسبات: الزواجات والأفراح · مناسبات البيت والعائلة · لقاءات العمل والاستقبالات.
- لماذا: اتفاق واضح قبل الموعد · ضيافة تأتي إليك · هدوء في الخدمة.
- كيف: ترسل التفاصيل → يصلك عرض السعر → يحضر الفريق في موعدك.
- FAQ: كيف أحجز الخدمة؟ · هل تأتون إلى مكاني؟ · أي المدن تخدمون؟ · متى أعرف السعر؟ («يصلك عرض السعر بعد أن ترسل تفاصيل مناسبتك.»)
- title: «طيف الضيافة: قهوجيين وصبابين في الدمام والخبر» · desc: «طيف الضيافة: خدمة قهوجيين وصبابين يقدّمون القهوة السعودية والشاي ومشروبات الشتاء في مناسبات الدمام والخبر والمنطقة الشرقية. اطلب عرض سعر عبر واتساب أو اتصل بنا.»

**الصفحات الداخلية (17) — slug | البطاقات | أسئلة FAQ** (`site/content/pages/*.json`):
| slug | البطاقات | FAQ |
|---|---|---|
| qahwajiin-sabbabin | أرسل التفاصيل · يفتح واتساب · نقترح التوزيع · نحضر إلى مكانك | هل أحتاج قهوجيًّا وصبّابًا معًا؟ · ما المشروبات؟ · هل أحضر إليكم للحجز؟ |
| qahwaji-zawajat | استقبال عند المدخل · توزيع الصبّابين · تنسيق التوقيت · قسم الرجال | متى نحجز لليلة الزواج؟ · تنسّقون مع القاعة؟ · كم صبّابًا تحتاج قاعتنا؟ |
| qahwajiat-sabbabat (hold) | الزواجات · الملكات · استقبالات المواليد | من يتولى الضيافة في قسم النساء؟ · مع من يتواصل الطاقم؟ · خارج الدمام والخبر؟ |
| diyafa-shatwiya | جلسات البر · المخيمات · الاستراحات · جلسة البيت الخارجية | تصلون للبر خارج المدينة؟ · ما مشروبات الشتاء؟ · جلسة صغيرة مع الأهل؟ |
| mashrubat | القهوة السعودية · الشاي · الشاي بالنعناع · مشروبات الشتاء الساخنة | أين القائمة الكاملة؟ · استقبال بالشاي؟ · كيف أختار مشروبات الشتاء؟ |
| munasabat | الزواجات والأفراح · العزائم ومناسبات العائلة · لقاءات العمل والاستقبالات · مناسبات الشتاء | ماذا أذكر لطلب ضيافة زواج؟ · عزيمة في استراحة؟ · استراحة لقاء العمل؟ |
| qahwajiin-dammam | مجالس البيوت · الاستراحات · القاعات · مقار العمل | مكان أزوره؟ · موعد قريب؟ · كم تكلفة القهوجي لحفل في قاعة؟ |
| qahwajiin-khobar | استقبال في قاعة فندق · مناسبة خاصة في البيت · ضيوف من خارج المدينة · أمسية شتوية | قاعة فندق؟ · أحجز وأنا خارج الخبر؟ · القهوة وحدها؟ |
| qahwajiin-dhahran | لقاءات العمل · حفلات التخرج · الفعاليات الرسمية · مناسبات المجمّعات السكنية | داخل مجمّع سكني؟ · اجتماع قصير؟ · حفل تخرج في البيت؟ |
| qahwajiin-qatif | مجلس بيت العائلة · المناسبات الاجتماعية الكبيرة · جلسات المزارع · جزيرة تاروت | تصلون تاروت؟ · مزرعة؟ · ضيوف على دفعات، كم قهوجيًّا؟ |
| qahwajiin-jubail | اجتماعات المصانع · زيارات المقاولين والوفود · مناسبات المجمّعات السكنية · مناسبات الجبيل البلد | مواقع العمل في الصناعية؟ · متى أحجز؟ · اجتماع وقت الدوام؟ |
| qahwajiin-ahsa | مجلس البيت · جلسة المزرعة · استراحة العائلة · ليالي الشتاء | مزارع بعيدة عن الهفوف والمبرّز؟ · متى أتواصل؟ · تحضرون التمر؟ |
| manatiq-alkhidma | الدمام والخبر · مدن بتنسيق مسبق · موقع المناسبة | مناسبتي خارج مدينتي؟ · الأحساء؟ · زيارة مقر؟ |
| aamalna (hold) | طبيعة اللقاء · شكل المكان · ما يهمك في الصورة | صور أكثر؟ · صور تشبه مجلسي؟ · ما في الصورة مشمول؟ |
| man-nahnu | الهدوء · الترتيب · الخصوصية | من يقدّم المشروبات؟ · حدود التقديم في بيتي؟ · شرح ترتيب المجلس بالاتصال؟ |
| talab | نوع المناسبة · المدينة · التاريخ · عدد الضيوف | فتح واتساب يكفي؟ · طلب السعر = حجز؟ · تغيّر عدد الضيوف؟ |
| khususiya | تعبئة النموذج · قرار الإرسال · بيانات الطلب | يحتفظ الموقع بالحقول؟ · سياسة الرسالة بعد الإرسال؟ · حذف المحادثة؟ |

- **لهجة النصوص:** فصحى مخاطِبة، بلا أرقام ولا تفضيل؛ نصوص المدن **محلية فعلًا** (تاروت، الجبيل البلد/الصناعية، الهفوف والمبرّز، المجمّعات السكنية في الظهران) — قيمة حقيقية لصفحات المدن عندنا، تشابه مقيس ≤0.04 بين أي مدينتين (`docs/design/site-structure.md` §2ب).
- **سياسة الخصوصية** (`khususiya.json`) صالحة تقريبًا كما هي: «لا تُخزَّن بيانات النموذج في الموقع… بعد الإرسال يخضع ما شاركته لسياسة واتساب… لحذف محادثتك اكتب لنا في المحادثة نفسها».
- عبارات بحث مؤكدة بالإكمال (`search-intent-east.md` §1): «قهوجيين وصبابين الدمام الخبر»، «صبابين قهوجيين الدمام»، «قهوجي زواجات»، «قهوجيات الدمام»، «صبابات قهوة الدمام»، «ضيافة مناسبات الدمام»، «قهوجي بالساعة»، «قهوجي قريب مني»، «قهوجي + الجبيل/الأحساء/القطيف/الظهران/الخفجي/حفر الباطن». **بلا دليل:** حي + مدينة، مناسبة + مدينة، عزاء/ملكة/رمضان، «اسعار قهوجيين». الجمع «قهوجيين» أنقى من المفرد «قهوجي» (يجرّ مقهى/محمصة/حراج).

## 4. الأنظمة القابلة لإعادة الاستخدام

### 4.1 خط الصور — `site/scripts/images.py` (38 سطرًا)
- **يفعل:** يقرأ `photos.json` + `photos/src/`، يخرج `<key>-<w>.avif` (q58, speed4) و`.webp` (q76, method6) بعروض `[480,800,1200]` بلا تكبير أبدًا (إن كانت الأصل أصغر يُضاف عرض الأصل)، ويحذف عرضًا يقع ضمن 15% من التالي، ثم يكتب `manifest.json` بـ`{w,h,widths,alt,focus}`.
- **في Astro:** لا حاجة لمعظمه — `astro:assets` (`<Picture formats={['avif','webp']} widths={[480,800,1200]} />`) يولّد ذلك وقت البناء. **انقل فقط:** (أ) قاعدة «لا تكبير + أسقط العرض المتقارب»، (ب) حقل `focus` → `object-position`، (ج) حقلَي `placeholder`/`shared` كبوابة نشر، (د) جودات AVIF 58 / WebP 76 كنقطة بداية.
- **ما ينقصه ويلزمنا:** علامة مائية + IPTC/XMP (وعد البند 24–26 في brief) — غير موجودة إطلاقًا في r1. اكتب `scripts/images/watermark.py` منفصلًا (Pillow: شعار SVG→PNG بشفافية ~0.18 في الزاوية + `exiftool`/`piexif` لـCopyright/Creator) ويُشغَّل **قبل** دخول الصور إلى `src/assets/`.
- **درس موروث مهم** (`docs/research/inherited-lessons.md` #17): إعادة ضغط WebP مضغوط كبّره؛ تصغير الأبعاد هو ما نفع ← ابدأ دائمًا من الأصل لا من المشتق.

### 4.2 بوابة الفحص الثابتة — `site/scripts/check.mjs` (129 سطرًا) ← **انقلها كاملة تقريبًا**
تعمل على HTML المبني (`dist/`) بلا متصفح، فهي مستقلة عن الإطار وتعمل على مخرج Astro بلا تعديل جوهري. الفحوص:
| # | الفحص | السطر |
|---|---|---|
| 1 | طول title 30–70 وdesc 110–165 (حدود المالك لا جوجل) + لا تكرار + الاسم في العنوان | 37-44 |
| 2 | `<html lang="ar" dir="rtl">` ووسم viewport حرفي | 45-46 |
| 3 | H1 واحد بالضبط، ولا قفزة في مستويات العناوين | 47-51 |
| 4 | canonical = BASE+path، وog:url كذلك؛ 404 بلا canonical | 53-57 |
| 5 | لا `undefined/null/[object Object]/NaN` في HTML | 58 |
| 6 | كل رابط داخلي موجود، كل `#anchor` له id، الروابط الخارجية فقط wa.me/tel بالرقم المعتمد | 61-66 |
| 7 | نص الرابط ليس «اعرف أكثر/المزيد/اضغط هنا» | 67-69 |
| 8 | كل img لها alt وwidth/height وملف موجود؛ الأولى `fetchpriority=high` والبقية `lazy`؛ كل ملف srcset موجود | 72-81 |
| 9 | JSON-LD يُقرأ؛ ممنوع `FAQPage/aggregateRating/review/CateringService/Caterer`؛ كيان نشاط واحد في الموقع | 83-88, 100 |
| 10 | كلمات ممنوعة: الأفضل، رقم واحد، أرخص، خصم، معتمد، مرخّص، مضمون، على مدار الساعة، مؤسسة، شركة، نفخر، لا مثيل | 19, 93 |
| 11 | لا أرقام في نص `<main>` (باستثناء `span.num`)، ولا رقم هاتف غير المعتمد، ولا «!» بعد حرف عربي | 94-97 |
| 12 | رابط واتساب في كل صفحة (prod) | 90 |
| 13 | sitemap = الصفحات المبنية بالضبط، lastmod صالح | 103-108 |
| 14 | تشابه Jaccard على ثلاثيات الكلمات بين كل زوج صفحات ≤ 0.3 (ضد doorway) | 110-119 |
| 15 | معاينة = noindex في كل صفحة؛ النشر = لا noindex | 121-124 |

**التكييف لـAstro:** `DIST` → `dist/`؛ استبدل `.build-meta.json` بملف يكتبه integration صغير في `astro:build:done` (base، prod، phoneSet)؛ أضف استثناء `/_astro/` في فحص الروابط؛ حدّث قائمة الكلمات الممنوعة (احذف «لا أسعار» من الحظر الرقمي إن احتجنا رقم الهاتف في النص — الرقم المعتمد مسموح أصلًا)؛ عدّل regex الـviewport إن غيّرناه. شغّلها كـ`postbuild` في `package.json` وفي CI.
**درس:** «البوابة نجحت من أول تشغيل» لا يعني شيئًا — زُرع 15 خطأ لاختبارها (LESSONS). انقل معها ملف fixtures بأخطاء مزروعة.

### 4.3 بوابة النشر داخل البناء — `site/build.mjs:36-47`
`--prod` يرفض إن: لا هاتف · `photos.json.placeholder===true` · أي محتوى `draft!==false`؛ ويستبعد `hold`. `esc()` يرمي عند قيمة ناقصة (س 50).
**في Astro:** متغير `PUBLIC_SITE_ENV=prod` + فحص في `astro.config.mjs` أو integration `astro:config:setup` يرمي خطأ؛ و`getCollection('pages', p => !(PROD && p.data.hold))`؛ و`robots` noindex + `robots.txt` Disallow تلقائيًّا في غير prod. الهاتف عندنا عام (0535412040) فلا داعي لإخفائه، لكن أبقِ مصدرًا واحدًا (`src/data/site.ts`) وفحص regex `^9665\d{8}$`.

### 4.4 النموذج → واتساب — `site/src/app.js` + `build.mjs:123-136`
بلا خادم: `FormData` → نص مُنسّق → `location.href = wa.me/<n>?text=…`، `min` للتاريخ = اليوم بتوقيت الرياض عبر `Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh'})`، `<output aria-live>` يعرض الرسالة، `<noscript>` برابط واتساب مباشر. **انقله كما هو** إلى `<script>` داخل `QuoteForm.astro` (Astro يجمّعه ويقتطعه). أضف `autocomplete`/`inputmode` وخط 16px للحقول.

### 4.5 القائمة بلا JS — `build.mjs:106` + `app.js:15-19`
`<details class="menu"><summary>` + Escape وإغلاق عند النقر خارجها. خفيف وقابل للوصول ← انقله (`Header.astro`).

### 4.6 أدوات القياس — `scripts/measure/` ← **انقلها إلى `tools/measure/` كما هي**
| الملف | ما يقيسه | ملاحظات النقل |
|---|---|---|
| `static-server.mjs` (18) | خادم ثابت gzip، 404 حقيقية | أو `astro preview` |
| `site-smoke.mjs` (100) | 390×844: لا شيء باهت بعد التحميل، كل قسم مرسوم بعد التمرير، النموذج يبني رابط wa.me (route مُعترض)، القائمة، JS معطّل، reduce-motion، الشريط الثابت، 404؛ watchdog 150ث | يفترض `#q`, `.menu`, `.bar`, `main section` ← حدّث المحددات |
| `responsive.mjs` (50) | 6 مقاسات (`RESP_WIDTHS` يغيّرها): overflowX، taps<24/<48 (مع `checkVisibility`)، نص<12، حقول<16، أسطر H1، إجراء في أول شاشة، نسبة الثابت | جاهز |
| `cpu.mjs` (35) | كلفة المعالج ×4 بوسيط N تشغيلات، متغيرات base/reduce/nofont/noimg/nojs، و`CPU_CSS` لحقن قاعدة واحدة | ممتاز لعزل كلفة حركة GSAP/CSS |
| `lh-summary.mjs` (29) | وسيط 3 تقارير Lighthouse | جاهز |
| `fullshot.mjs` (33) | لقطة كاملة بأعمدة، مع reduce-motion وإخفاء الثابت | جاهز |
| `probe.mjs` (40) | أول شاشة 390×844 + وزن + كلمات | لدراسة المنافسين |
| `fonts.py` (103) | fontTools: اقتطاع لمحارف العربية، حجم woff2، فحص RFN والترخيص، صفحة عينات | لاقتطاع خطوطنا |

### 4.7 بقية ما يُنقل
- **`scripts/check-memory.mjs`** (116): يفحص وجود ملفات الذاكرة وروابطها الداخلية وتواريخ `updated/verified` وعمر `standards.md` (≤90 يومًا). مناسب لـ`AGENTS.md/STATUS.md/LESSONS.md` عندنا؛ حدّث قائمة الملفات و`SKIP_DIRS` (أضف `tools/agents/runs`, `node_modules`, `dist`).
- **`.github/pull_request_template.md`**: قائمة تحقق قصيرة (check-memory، اختبارات، CHANGELOG، STATUS، ADR).
- **`skills/*/SKILL.md`** (11 مهارة): الأنفع لنا `mobile-first` (مقاسات + حدود آلية)، `motion` (المسموح/الممنوع + «CSS وحده ليس ضمانًا للخفة»)، `arabic-web`، `first-screen`، `search-appearance`، `after-launch` (Search Console/Bing/Business Profile/التقييمات وما لا يوعَد به)، `local-search-study`. تُنسخ إلى `docs/skills/` عندنا مع تحديث مراجعها.
- **`docs/research/standards.md`** (291 سطرًا، 21 بندًا بمصادر جوجل/W3C مؤرخة): CWV، doorway، JSON-LD، sitemap، AI Overviews، WCAG 2.2، خطوط OFL، Business Profile. **مرجع جاهز** — يُنقل ويُعاد التحقق من تواريخه (verified 2026-11-21).
- **`docs/client/brief.md` §4**: جدول الـ30 بندًا من ملف العرض مع «التنفيذ» و«انتبه» ← أساس قائمة القبول عندنا.

## 5. التصميم والحركة

### 5.1 الرموز (tokens) — `site/src/styles.css:8-29`
```css
--rich:#0a0705; --night:#0f0b08; --night2:#15100b; --night3:#211910;
--cream:#f6eee0; --mute:#cdbfa8; --ink:#1a1208;
--gold:#c9a45c; --goldhi:#ecd49a; --goldlo:#a27a35;
--line:rgba(226,200,143,.2); --line2:rgba(226,200,143,.4);
--g-gold:linear-gradient(180deg,#f8e9bd 0%,#e4c780 30%,#c9a45c 60%,#9f7732 100%);
--g-text:linear-gradient(180deg,#fcf2d3 8%,#ecd49a 38%,#c9a45c 68%,#a67e39 100%);
--g-rule:linear-gradient(90deg,transparent,#c9a45c 28%,#f5e2ab 50%,#c9a45c 72%,transparent);
--hair:linear-gradient(160deg,rgba(248,233,189,.85),rgba(201,164,92,.32) 30%,rgba(120,88,30,.22) 62%,rgba(236,212,154,.62));
--surface:linear-gradient(180deg,#271e15,#17110c);
--sh-card: 4 طبقات ظل + وهج ذهبي سفلي; --hi:inset 0 1px 0 rgba(255,238,200,.16);
--pad:20px; --head:68px; --bar:68px; --max:1160px; --r-xl:28px; --r-lg:22px; --r-md:16px;
--ease:cubic-bezier(.22,1,.36,1); --fast:.22s; --mid:.5s; --slow:1.1s;
```
- الخطوط: `--display: Amiri 700` (عناوين، 56KB) · `--ui: El Messiri` (أزرار/تسميات) · `--body: Almarai 400` (نص). جسم النص `1.0625rem/1.85`. ملاحظة الملف: «لا letter-spacing على العربي» ✔.
- مقارنة 12 خطًّا عربيًّا بالحجم بعد الاقتطاع والترخيص والاسم المحجوز (RFN): `docs/research/arabic-fonts.md` (مثلًا Amiri 54.7KB، El Messiri 29.8KB متغير، Almarai 27.9KB، Tajawal 12.7KB، IBM Plex Arabic 27.8KB **له RFN** «Plex» فلا يُقتطع باسمه). ميزانية الخطوط المقترحة 120KB.
- **الحكم:** لوحة «داكن + ذهب متدرج + Amiri» هي بالضبط لغة مواقع المالك الأخرى (كيف الضيافة/قهوجي) — ADR-0004 نفسه يعترف «يشبه موقعَي المالك». ومعيارنا يمنع «زجاجيات وظلال ثقيلة». **خذ الأرقام كمرجع للنبرة الدافئة فقط، لا تنقل اللوحة.**

### 5.2 المكوّنات المميزة
| المكوّن | أين | الفكرة | قابل للنقل؟ |
|---|---|---|---|
| **القوس الذهبي** (الواجهة v3) | `build.mjs:93-95`، CSS `.arch*` س 164-176 | قوس مدبّب SVG (`ARCH_D = 'M20 400V170C20 100 70 70 120 52Q150 41.2 160 14Q170 41.2 200 52C250 70 300 100 300 170V400'`) بإطار خطّين `pathLength=1` يرسم نفسه بـ`stroke-dashoffset` + جوهرة في القمة؛ الصورة داخله بـ`border-radius:46% 46% 0 0/34% 34% 0 0`، وتتبدل 3 صور كل 7ث | **الفكرة نعم** (القوس عنصر معماري خليجي أصيل يصلح «توقيعًا»)، الكود يُعاد كتابته: `ArchFrame.astro` + رسم الإطار بـGSAP DrawSVG أو CSS كما هو |
| وردة هندسية (ROSE) | `build.mjs:96` | نجمة ثمانية بـ`<use>` متداخلة، شفافية .3، تدور 170ث | زخرفة قابلة للاستعمال خافتة جدًّا، بلا دوران |
| شريط «سدو» `.weft` | CSS س 176 | خط منسوج رفيع أسفل القوس ينفتح `scaleX` | فكرة هوية جيدة (السدو) — تُطوَّر كنمط SVG |
| خيط ذهبي 1px بالقناع | CSS س 49-53 | `::before` + `mask-composite: exclude` بتدرج `--hair` على حافة كل سطح | حيلة تقنية نظيفة، تُستعمل باعتدال |
| زر كبسولة «مجسّم» | CSS `.btn` س 56-72 | تدرج ذهبي + 6 ظلال + لمعة علوية + `glint` يمرّ | **لا** — ثقيل ويبدو قالبًا؛ نبني زرًّا أهدأ |
| rail أفقي بـscroll-snap | CSS س 232-234 | `grid-auto-flow:column; grid-auto-columns:80%; scroll-snap-type:x mandatory` + `tabindex=0 role=region` | نعم للجوال (بطاقات المناسبات) |
| شريط تواصل سفلي ثابت | `build.mjs:121`، CSS س 317-319 | واتساب + اتصال، `env(safe-area-inset-bottom)`، يختفي ≥ سطح المكتب، يظهر على الرئيسية بعد الواجهة بـ`scroll(root)` | **نعم** — مطلب أساسي للجوال |
| شعار مؤقت «medal» | `build.mjs:61,86`، `public/favicon.svg` | مربعان متقاطعان (نجمة ثمانية) + نقطة | مؤقت فقط |

### 5.3 الحركة (CSS فقط، كلها داخل `@media (prefers-reduced-motion:no-preference)`) — `styles.css:334-412`
| الحركة | التقنية | الحكم لنا |
|---|---|---|
| انتقال بين الصفحات | `@view-transition{navigation:auto}` + `vt-out/vt-in` (.24s/.42s)، و`view-transition-name:logo` للشعار | **انقل** — مجاني، يعمل مع Astro static بلا `<ClientRouter/>` (CSS الأصلي يكفي ولا يضيف JS) |
| ظهور عند التمرير | `.rv/.rv2{animation:rise; animation-timeline:view(); animation-range:entry 0 entry 180px}` داخل `@supports` | **انقل** مع حدّ لعدد العناصر |
| ميل مجسّم للبطاقات | `tilt: perspective(900px) rotateX(16deg) translateY(46px) scale(.93)` | اترك — مبتذل، ورفع TBT |
| خروج الواجهة | `.hx__stage{animation-timeline:scroll(root); animation-range:0 85svh}` → `translateY(70px) scale(.9) opacity .25` | فكرة جيدة لحظة توقيع (أو GSAP ScrollTrigger) |
| شريط تقدم القراءة | `.prog` `scaleX` على `scroll(root)` | اختياري |
| شريط التواصل يدخل بعد الواجهة | `.home .bar` على `scroll(root)` 60–86svh | **انقل** (بلا JS، والأصل ظاهر حين لا دعم) |
| رسم إطار القوس | `stroke-dasharray:1` + `draw` 1.5s | **انقل الفكرة** |
| Ken Burns + تبديل 3 صور | `kb` 22s + `xf` 21s | اترك تبديل الصور (3 صور LCP، وزن غير مقيس) |
| لمعة على الاسم/الزر، ذرّات صاعدة، دوران الوردة | `shine` 7.5s، `glint` 6.5s، `mote` ×6، `spin` 170s | **اترك** — مدير الفن (وكيل) نصح بحذفها وأُبقيت رغمه (ADR-0005 «ما خالفتُ فيه») |
| وصول الأزرار بارتداد | `linear(0,.55 18%,.92 36%,1.08 52%,.98 68%,1)` | منحنى `linear()` لطيف — يمكن استعماله |

قواعد صحيحة من `skills/motion/SKILL.md` تُنقل: حرّك `transform/opacity` فقط · حركة ظاهرة واحدة في اللحظة · H1 (عنصر LCP) والقسم تحت الواجهة لا يدخلان بحركة · الأصل بلا حركة صالح وحده · لا عدّادات أرقام · لا شاشة تحميل ولا خطف تمرير · قِس بـ`cpu.mjs` قبل وبعد.

## 6. السيو والأداء

### 6.1 الوسوم والبيانات المهيكلة (`site/build.mjs:144-207`)
- لكل صفحة: `title`, `description`, `canonical` (إلا 404)، `robots noindex,nofollow` في المعاينة، `theme-color #120e0a`، favicon SVG، `preload` لخط Amiri، OG كامل (`og:type/site_name/locale=ar_SA/title/description/url/image/image:alt`) + `twitter:card=summary_large_image`. `og:image` = أكبر WebP لصورة الواجهة (ليست 1200×630 مخصصة ← نقص).
- JSON-LD مع `JSON.stringify(o).replace(/</g,'\\u003c')` (حماية من حقن `</script>`) ✔.
- **الرئيسية:** `WebSite{name,url,inLanguage:'ar'}` + `ProfessionalService{@id:'/#business', name, url, description, image, address{addressRegion:'المنطقة الشرقية', addressCountry:'SA'}, areaServed:[City×6], telephone?}`.
- **الداخلية:** `BreadcrumbList` (مستويان) + للخدمة/المدينة `Service{name:h1, serviceType:'قهوجيين وصبابين للمناسبات', provider:{@id:'/#business'}, areaServed: City أو AdministrativeArea 'المنطقة الشرقية'}`.
- **قرارات موثّقة بمصدر** (`docs/research/standards.md` §4): لا `FAQPage` (النتيجة المنسّقة أُلغيت 2026-05-07)، لا `aggregateRating/review` ذاتية، **`CateringService` و`Caterer` غير موجودين في schema.org** (تحقق على ملف المفردات 1485 نوعًا) — مواقع المالك الثلاثة الأخرى تستعمله خطأً. `ProfessionalService` فرع من `LocalBusiness`. `SearchAction` بلا فائدة (أُلغي مربع البحث).
- sitemap: `lastmod` من حقل `updated` بكل ملف محتوى (لا `new Date()` ولا `git log` — درس الاستنساخ الضحل)، بلا priority/changefreq (جوجل يتجاهلهما). `robots.txt` Disallow كله في المعاينة.
- **ناقص:** `manifest.webmanifest` + أيقونات PNG (وعد PWA في brief بند 14)، صورة OG مخصّصة 1200×630، `apple-touch-icon`، `hreflang` (غير لازم لعربي فقط)، `geo`/`openingHours` (مجهولة).

### 6.2 الأداء المقيس (Lighthouse 13.6 جوال، محلي، وسيط 3) — `docs/research/data/2026-11-21/`
| النسخة/الصفحة | Perf | A11y | LCP | TBT | CLS | الوزن | الملف |
|---|---|---|---|---|---|---|---|
| v1 الرئيسية | 97 | 100 | 1.9ث | 194مث | 0 | 303KB | `site-lighthouse.json` |
| v1 قهوجيين الدمام | 99 | 100 | 1.8ث | 97مث | 0 | 181KB | نفسه (SEO 69 بسبب noindex فقط) |
| v1 اطلب عرض سعر | 96 | 100 | 1.4ث | 222مث | 0 | 94KB | ADR-0002 |
| v2 الرئيسية (داكن/زجاج) | 88 | 100 | 0.74ث* | 485مث | 0.001 | 360KB | `site-v2-lighthouse.json` |
| v3 واجهة القوس | — لم يُقَس Lighthouse — | | | cpu.mjs: حجب 248مث | | | ADR-0005 |
\* عنصر LCP صار نص الشعار لا الصورة ← الرقم غير قابل للمقارنة.
- **مقارنة مواقع المالك** (ADR-0002): keif-web (Next 14) 80/LCP 3.1ث/JS 1219مث · Diafat (Next 16) 74/4.5ث · qahwajeen (Hono SSR) 94/1.4ث · luxe-platform (Hono→HTML) 85/0.9ث/333KB.
- **سبب ارتفاع TBT في v2 لم يُعزل** (STATUS «ما يمكن عمله»)؛ ما ثبت: `animation-timeline` على عناصر كثيرة + رسم كل الأقسام = 304مث؛ مدى حركة قصير ثابت + `content-visibility:auto` للأقسام البعيدة (`.sec+.sec{content-visibility:auto;contain-intrinsic-size:auto 760px}`) ← 121مث (LESSONS).
- responsive: 18 صفحة × 6 مقاسات: صفر overflowX، صفر هدف <48، أصغر خط 15px، الثابت 0–11% (`skills/mobile-first`). v2/v3: 10 مقاسات 320→1920 بما فيها 344 (مطوي) و820 (لوحي).
- **لم يُختبر قط:** Safari/iOS حقيقي، أندرويد حقيقي، `mask` و`animation-timeline` على iOS.

### 6.3 بوابات SEO/أداء نوصي بها لمشروعنا (مستخلصة من r1)
| البوابة | الحد | من أين |
|---|---|---|
| title / description | 30–70 / 110–165 حرفًا (اصطلاح المالك؛ جوجل بلا حد) + فريد + الاسم في العنوان | `check.mjs:39-43` |
| تشابه الصفحات | Jaccard ثلاثيات ≤ 0.30 (مدن ≤ 0.10 كهدف عملي — r1 وصل 0.04) | `check.mjs:18,110-119` |
| H1/عناوين/canonical/og:url/روابط/صور/JSON-LD | كما في 4.2 | `check.mjs` |
| Lighthouse جوال (وسيط 3) | Perf ≥ 95، A11y = 100، CLS = 0، LCP ≤ 2.0ث محليًّا | ADR-0002 (v1 حقّقها) |
| TBT/cpu.mjs | ≤ 150مث على الرئيسية تحت ×4 | v1 = 121مث بعد الإصلاح |
| الوزن | الرئيسية ≤ 300KB، الداخلية ≤ 200KB، خطوط ≤ 120KB | ADR-0002، `arabic-web` |
| responsive | 0 overflowX عند 320، 0 هدف < 24، الأزرار الأساسية ≥ 48، حقول ≥ 16px، ثابت < 25% | `skills/mobile-first` |
| smoke | لا عنصر باهت بعد التحميل، كل قسم مرسوم، JS off صالح، reduce-motion صالح | `site-smoke.mjs` |

## 7. الأخطاء والعيوب التي نتجنبها
1. **بناء 18 صفحة قبل أن يرى المالك شاشة واحدة** ← رفض كامل من أول نظرة (LESSONS آخر الجدول، ADR-0004). القاعدة: الواجهة على جوال المالك أولًا، ثم قسمًا قسمًا.
2. **التصميم للأرقام لا للعين:** v1 حصل 97/100 وبدا «من عام 2000» (`luxury-craft-study.md` §1: زوايا 2px، ظلّان فقط، نص يمين، أقسام عاجية). الأرقام شرط لازم لا كافٍ.
3. **التأرجح بين نقيضين:** v1 مسطّح باهت ← v2 نسخة من لغة مواقع المالك (زجاج، 27 ظلًّا، ذهب متحرك، 13 حركة). كلاهما ليس «هوية خاصة». معيارنا يمنع الزجاج والظلال الثقيلة والتدرجات المستهلكة ← نحتاج لغة ثالثة مبنية على عنصر أصيل (القوس، السدو، الدلة) بتنفيذ مقتصد.
4. **«شريط فاتح تحت الواجهة»:** قاعدة «طرف القسم التالي ظاهر» نُفذت كشريط فارغ بلون مخالف (`luxury-craft-study.md` §2). الطرف الظاهر يجب أن يكون محتوى.
5. **الصورة الأولى = واجهة موقع آخر للمالك** (اختيار بالعين من مجلد مشترك) ← 7 صور `shared` وواحدة بطاقم علامة أخرى (`team-row`). طابق الصور آليًّا (hash إدراكي) قبل استعمالها.
6. **صور صغيرة:** الواجهة 960px مربعة، تبدو ناعمة على سطح المكتب؛ لا صورة ≥1600px إطلاقًا (القسم 9).
7. **لوحة زجاجية فوق وجه القهوجي** (v2) — النص فوق الصورة يغطي موضوعها. ضع الموضوع بـ`focus`/`object-position` وأبعد النص عنه.
8. **حركات زخرفية كثيرة أُبقيت رغم نصيحة مدير الفن** (ذرات، لمعة، دوران) + 3–5 صور في الواجهة بلا قياس Lighthouse ← وزن/LCP مجهولان.
9. **TBT تضاعف (194→485مث) والسبب لم يُعزل** — لا تُضِف حركة قبل قياس `cpu.mjs`.
10. **نصوص كتبها وكلاء بلا مادة من العميل:** مهذّبة لكن عامة؛ صفحة «من نحن» بلا حقيقة واحدة. وأي رقم ممنوع بالبوابة فلا «سنوات خبرة». ← نحتاج أجوبة العميل قبل النص النهائي.
11. **18 صفحة بينما الخطة 8–10:** 6 صفحات مدن بلا صور ولا مادة من المدينة (الظهران/القطيف/الجبيل/الأحساء لم يسمّها العميل) = خطر doorway رغم التشابه المنخفض (`site-structure.md` §2ب).
12. **المولّد اليدوي:** قوالب HTML داخل template literals، CSS يُصغَّر بـregex (`build.mjs:142` يحذف كل الأسطر الجديدة — هشّ مع `content:"…"`)، كل CSS (≈30KB+) مضمَّن في كل صفحة بلا تخزين مؤقت، لا مكوّنات ولا أنواع. هذا ما يحلّه Astro.
13. **82 ملف صورة مشتقة مرفوعة في git** (3.0MB) ← في Astro تُولَّد وقت البناء.
14. **`og:image` = صورة الواجهة المربعة**، لا 1200×630، ولا نص عربي مُختبَر (درس موروث #20: النص العربي في صور OG انعكس).
15. **لا CI**؛ البوابات يدوية. ولا حدّ أداء آلي يُسقط البناء.
16. **أخطاء بيئة عمل موثّقة** (LESSONS): مسارات نسبية في سكربتات القياس، مؤقت داخل الصفحة مع JS معطّل يعلّق الفحص، `innerText` مع `content-visibility` يعيد صفرًا (استعمل `textContent`)، `<details>` مغلق يضلّل عدّ أهداف اللمس (استعمل `checkVisibility()`)، وكلاء يعيدون ناتجًا مقطوعًا (`finish: length`) ← افحص الطول دائمًا.
17. **تحذيرات موروثة من مواقع المالك** (`inherited-lessons.md`): `X-Robots-Tag: noindex` على النشر أخفى موقعًا كاملًا · `priceRange` بأرقام وكيل · رقم هاتف دولة أخرى في كود منسوخ · حركة JS تبدأ `opacity:0` فوق الطية رفعت LCP 956→2240مث · `preload` لصورة الواجهة في القالب العام يحمّلها في كل الصفحات.

## 8. قائمة «انقل / أعد كتابة / اترك»
| العنصر | المسار في r1 | القرار | كيف في مشروعنا (Astro 6 + Tailwind 4) |
|---|---|---|---|
| بوابة الفحص الثابتة | `site/scripts/check.mjs` | **انقل** | `tools/checks/check-dist.mjs` يعمل على `dist/` بعد `astro build`؛ meta من integration؛ fixtures بأخطاء مزروعة |
| بوابة النشر (phone/placeholder/draft/hold) | `site/build.mjs:36-47` | **أعد كتابة** | integration `astro:config:setup` + Zod `draft/hold` في `content.config.ts` |
| `esc()` يرمي عند قيمة ناقصة | `build.mjs:50` | **أعد كتابة** | Zod يفرض الحقول؛ فحص `undefined` في check-dist يبقى |
| مولّد HTML اليدوي | `site/build.mjs` | **اترك** | مكوّنات `.astro` |
| نموذج الطلب → واتساب | `src/app.js`, `build.mjs:123-136` | **انقل** | `QuoteForm.astro` + `<script>` (نفس المنطق، `Asia/Riyadh` min date) |
| القائمة `<details>` | `build.mjs:106`, `app.js:15-19` | **انقل** | `Header.astro` |
| شريط التواصل السفلي | `build.mjs:121`, CSS `.bar` | **انقل الفكرة** | `ContactBar.astro`، safe-area، يظهر بعد الواجهة بـ`animation-timeline:scroll()` |
| JSON-LD (WebSite + ProfessionalService @id + Breadcrumb + Service) | `build.mjs:183-207` | **انقل** | `src/lib/schema.ts` + `<JsonLd>`؛ أضف `telephone:+966535412040`، بلا FAQPage/Catering/rating |
| sitemap بـlastmod من المحتوى | `build.mjs:363-366` | **أعد كتابة** | `@astrojs/sitemap` مع `serialize` يقرأ `updated` من المجموعة، أو endpoint `sitemap.xml.ts` |
| robots حسب البيئة | `build.mjs:367` | **أعد كتابة** | `src/pages/robots.txt.ts` |
| خط الصور | `site/scripts/images.py` | **أعد كتابة جزئيًّا** | `astro:assets` `<Picture>`؛ أبقِ `focus` و`placeholder/shared` في `photos.ts`؛ أضف `watermark.py` + IPTC |
| أدوات القياس | `scripts/measure/*` | **انقل** | `tools/measure/` + `package.json` مستقل؛ حدّث المحددات في smoke |
| check-memory + PR template | `scripts/check-memory.mjs`, `.github/` | **انقل** | عدّل القوائم و`SKIP_DIRS` |
| مهارات | `skills/*` | **انقل (مرجع)** | `docs/skills/`؛ mobile-first وmotion وarabic-web أولًا |
| standards / search-intent / inherited-lessons | `docs/research/*.md` | **انقل (مرجع)** | `docs/research/` مع إعادة تحقق التواريخ |
| FACTS + brief | `docs/FACTS.md`, `docs/client/brief.md` | **انقل وصالِح** | ادمج مع حقائقنا؛ حلّ تعارضَي المعدات والطاقم النسائي بمصدر مؤرّخ |
| جدول الـ30 بندًا | `brief.md` §4 | **انقل** | قائمة قبول المشروع |
| نموذج المحتوى (pages/home/config) | `site/content`, `site.config.json` | **أعد كتابة** | Content Collections: `pages` (MD/MDX بـfrontmatter) + `src/data/site.ts` (nav, cities, form) |
| نصوص الصفحات | `site/content/pages/*.json` | **انقل كمسودة** | خصوصًا المدن (تاروت، الجبيل الصناعية، الهفوف/المبرّز، المجمّعات) والخصوصية؛ تُعاد صياغتها بصوت العلامة وتُعرض على العميل |
| قائمة slugs اللاتينية | `site.config.json` `pages` | **انقل** | نفس الروابط إن لم يقرّر المالك عربية (قرار مفتوح في `site-structure.md`) |
| خيارات النموذج | `site.config.json` `form` | **انقل** | أضف «تأجير معدات» إن تأكد ضمن الموقع |
| tokens الألوان/الظلال | `styles.css:8-29` | **اترك** | لغة مواقع المالك + زجاج/ظلال ثقيلة يمنعها معيارنا؛ نبني tokens جديدة في `@theme` |
| خطوط Amiri/El Messiri/Almarai | `site/public/fonts/` | **أعد تقييم** | ملفات مقتطعة صالحة كبديل مؤقت؛ الاختيار النهائي من `arabic-fonts.md` + `fonts.py` |
| القوس الذهبي يرسم نفسه | `build.mjs:93-95`, CSS 164-176 | **أعد كتابة (فكرة توقيع)** | `ArchFrame.astro` (SVG + mask)، رسم الإطار CSS أو GSAP لحظة واحدة؛ صورة واحدة لا ثلاث |
| شريط السدو / الوردة | CSS `.weft`, `ROSE` | **أعد كتابة** | زخارف SVG هوية، ثابتة أو حركة واحدة |
| view-transition + reveal بـ`view()` + `content-visibility` | CSS 208, 336-411 | **انقل** | `global.css`؛ داخل `prefers-reduced-motion` و`@supports` |
| ميل مجسّم، لمعات، ذرات، دوران، Ken Burns، تبديل صور الواجهة | CSS 343-397 | **اترك** | — |
| زر كبسولة بست ظلال | CSS `.btn` | **اترك** | زر أهدأ بهوية خاصة |
| الصور المؤقتة | `site/photos/src/*` | **انقل مؤقتًا** | `src/assets/placeholder/` مع علم `placeholder:true` يمنع النشر |
| favicon/شعار medal | `site/public/favicon.svg` | **اترك** (مؤقت فقط) | الهوية من المالك |
| المخطط الهيكلي | `docs/design/wireframe/index.html` | **مرجع** | ترتيب الأقسام المعتمد (القسم 3 من `site-structure.md`) |

## 9. أصول جاهزة كبدائل مؤقتة
**تحذير:** كل الصور أدناه ليست من عمل العميل (`site/photos/photos.json` `placeholder:true`). مصدر 16 منها موقع المالك «ghaida-diafa» وواحدة من «diafa-luxe-platform» (بإذن المالك 2026-11-21، FACTS «الصور»)، واثنتان من pickpik. `shared` = ظاهرة حرفيًّا في موقع آخر للمالك. **لا تُنشر؛ للتصميم فقط.** الأبعاد مقيسة بـPIL على الأصول في `site/photos/src/`.

| key | الملف (`site/photos/src/…`) | الأبعاد | الحجم | المصدر | shared | الاستعمال المقترح | alt (من photos.json) |
|---|---|---|---|---|---|---|---|
| elder-pour | `elder-host-pouring-coffee.webp` | 960×960 | 79KB | ghaida-diafa | — | واجهة/قوس (موضوع قوي: مضيف بالبشت يصبّ) | مضيف بالبشت يصبّ القهوة في فنجان داخل مجلس |
| dallah-tall | `royal-dallah-tall.webp` | 720×1280 | 38KB | ghaida-diafa | — | **الأنسب للقوس العمودي على الجوال** | — |
| majlis-tall | `majlis-dallah-tall.webp` | 720×1280 | 77KB | ghaida-diafa | ✔ | عمودي بديل | — |
| incense | `coffee-station-incense-dates.webp` | 717×960 | 37KB | ghaida-diafa | — | عمودي/بطاقة | — |
| set | `golden-coffee-set-arrangement.webp` | 717×960 | 71KB | ghaida-diafa | — | عمودي/بطاقة خدمة | — |
| lounge | `lounge-dallahs-row.webp` | 760×1018 | 31KB | diafa-luxe-platform | ✔ | عمودي | — |
| night-dallahs | `majlis-golden-dallahs-dates-night.webp` | 1280×714 | 76KB | ghaida-diafa | ✔ | عريض: شريط CTA / سطح المكتب | دلال ذهبية وفناجين وتمر في جلسة مسائية على ضوء الفوانيس |
| table-dallah | `royal-dallah-dates-finjan-table.webp` | 1280×714 | 47KB | ghaida-diafa | ✔ | عريض | دلّة وفناجين وتمر على طاولة في مجلس |
| team-row | `hosts-team-row-hall.webp` | 960×720 | 117KB | ghaida-diafa | ✔ | **لا تستعمل** (طاقم علامة أخرى) | فريق من القهوجيين والصبّابين مصطفّون في قاعة مناسبات |
| hall | `palace-hall-reception-hosts.webp` | 960×720 | 73KB | ghaida-diafa | ✔ | زواجات/قاعات | صبّابون يستقبلون الضيوف عند مدخل قاعة مناسبات |
| tent | `heritage-tent-coffee-corner.webp` | 820×550 | 114KB | ghaida-diafa | — | ضيافة شتوية/مخيمات | ركن قهوة في خيمة تراثية بفرش السدو |
| pour-close | `pouring-coffee-finjan-closeup.webp` | 820×550 | 35KB | ghaida-diafa | — | القهوة السعودية | صبّ القهوة السعودية من الدلّة في فنجان أبيض |
| dallahs-row | `dallahs-row-finjan-trays.webp` | 820×550 | 47KB | ghaida-diafa | — | ركن الضيافة | صف من الدلال الذهبية وصواني الفناجين في ركن الضيافة |
| dates | `dates-sweets-golden-tiers.webp` | 820×550 | 66KB | ghaida-diafa | — | الأحساء/التمر | — |
| buffet | `golden-coffee-station-buffet.webp` | 820×820 | 104KB | ghaida-diafa | — | تجهيز ركن الضيافة | — |
| flowers | `dallahs-dates-white-flowers.webp` | 820×820 | 108KB | ghaida-diafa | — | قسم النساء/زواجات | — |
| tea | `tea-glass-warm-light.jpg` | 728×485 | 43KB | pickpik.com (رخصة مفتوحة) | — | الشاي | — |
| mint-tea | `mint-tea-glass.jpg` | 870×580 | 61KB | pickpik.com | — | الشاي بالنعناع | — |

(— في عمود alt = موجود في `photos.json` ولم أنسخه هنا للاختصار.)

**ملاحظات على الصور:**
- لا صورة ≥ 1600px؛ الأكبر 1280px. على سطح المكتب وشاشات Retina ستبدو ناعمة → للواجهة العريضة نحتاج صور العميل أو بديلًا أكبر.
- المشتقات الجاهزة في `site/public/img/<key>-{480,800,820,960,1200}.{avif,webp}` (82 ملفًّا، 3.0MB) — لا داعي لنقلها؛ Astro يولّدها من الأصل.
- العمودية (720×1280، 717×960، 760×1018) تناسب القوس 4:5 على الجوال؛ `focus` لكلٍّ منها في `photos.json` (مثلًا elder-pour `50% 30%`).

**أصول أخرى:**
| الأصل | المسار | الأبعاد/الحجم | الاستعمال |
|---|---|---|---|
| أيقونة مؤقتة (نجمة ثمانية ذهبية على `#120e0a`) | `site/public/favicon.svg` | 32×32 viewBox، 335B | favicon مؤقت حتى الشعار |
| رمز «medal» SVG للشعار | `site/build.mjs:61` (`I.mark`) | 24 viewBox | شعار مؤقت |
| أيقونات SVG خطية: سهم، واتساب، هاتف، قائمة/إغلاق | `site/build.mjs:57-63` | 20–24 viewBox، stroke 1.4–1.6 | تُنقل إلى `src/icons/*.svg` (بديل خفيف عن مكتبة أيقونات) |
| مسار القوس المدبّب | `site/build.mjs:93` `ARCH_D` | viewBox 320×400 | أساس `ArchFrame.astro` |
| زخرفة الوردة الثمانية | `site/build.mjs:96` `ROSE` | viewBox 240×240 | خلفية هوية خافتة |
| خطوط مقتطعة woff2 + رخص OFL | `site/public/fonts/amiri-700-subset.woff2` (56KB) · `elmessiri-subset.woff2` (30KB، 400–700) · `almarai-400-subset.woff2` (29KB) · `OFL-*.txt` | — | بديل مؤقت حتى حسم الخط |
| لقطات التصميمات السابقة | `docs/design/preview/home-390.jpg` (v1) · `home-390-v2.jpg` · `cards-390-v2.jpg` · `home-390-v3.jpg` (585×1266) · `home-1440-v3.jpg` (1440×900) | — | مرجع «ما رفضه المالك/ما لم يُحسم» للمقارنة |
| المخطط الهيكلي المعتمد | `docs/design/wireframe/index.html` (13KB) + `preview-390.png` (1210×1968) | — | ترتيب أقسام الرئيسية |
| عينات الخطوط العربية | `docs/research/data/2026-11-21/arabic-fonts-specimen.png` | 980×1339 | اختيار الخط |

---
**الخلاصة العملية:** خذ من r1 **الانضباط** (بوابة `check.mjs`، بوابة النشر، أدوات القياس، المعايير الموثّقة، بحث الإكمال المحلي، نصوص المدن، النموذج→واتساب) واترك **الشكل** (لوحة داكن/زجاج/ذهب وحركاته الزخرفية). فكرة القوس + السدو هي الوحيدة في التصميم التي تستحق التطوير كتوقيع بصري، بتنفيذ مقتصد وصورة واحدة حقيقية من العميل.
