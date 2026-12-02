# r3 — تحليل مستودع keif-aldiafa-web (keifaldiafa.com · Next 14) — «الأصل البنيوي»

> المصدر: `/tmp/repos/keif-aldiafa-web` (قراءة فقط). كل المسارات أدناه نسبية لهذا الجذر ما لم يُذكر غير ذلك.
> القياسات (أبعاد الصور، عدد السجلات) خرجت من سكربتات node/PIL شُغّلت على الملفات فعلاً بتاريخ 2026-12-02.

## 1. ملخص

1. موقع تسويقي عربي RTL لـ«كيف الضيافة» (جدة) على **Next.js 14 App Router + TS + Tailwind 3.4 + CSS يدوي (`src/styles/v7.css` 872 سطراً)**، منشور على Vercel، 3 تبعيات تشغيل فقط (next/react/react-dom).
2. **48 صفحة**: 10 ثابتة + 24 (خدمة×مدينة: 3 خدمات × 8 مدن) + 8 صفحات مدن (`/locations/<slug عربي>`) + 6 صفحات «نيّة» يدوية (`/qahwajiin`, `/mubashirin-qahwa-jeddah`…).
3. **مصدر البيانات كله TypeScript في `src/lib/`** (لا CMS): `site.ts` (الثوابت/واتساب)، `localPages.ts` + `localPage.ts` (مولّد الصفحات المحلية)، `local/<city>.ts` (نص يدوي لكل مدينة)، `intent/<slug>.ts`، `homeContent/servicesContent/offeringsContent/portfolioContent.ts`، `partners.ts` (49 شعاراً)، `imageCatalog.data.ts` (314 صورة بـ alt/entity/tier/pages).
4. **كل زر واتساب له نص مسبق مُنظَّم** (`المدينة/التاريخ/المكان/عدد الضيوف`) يُبنى من `waLink(msg)` في `src/lib/site.ts:38-41` — هذا أهم نظام نقله.
5. JSON-LD ثقيل: `Organization` + `LocalBusiness` (SAB) + `WebSite` في الـlayout، و`BreadcrumbList` + `Service` + `WebPage` + `ImageGallery/ImageObject` لكل صفحة (`src/lib/schema.ts` 289 سطراً). FAQPage حُذف عمداً.
6. خريطتان: `src/app/sitemap.ts` (lastmod ثابتة يدوية صادقة) + `src/app/image-sitemap.xml/route.ts` (image:loc فقط) + `sitemap_index.xml`.
7. منظومة جودة قوية: `scripts/seo-guard.mjs` (S1–S15)، `scripts/similarity-check.mjs` (حماية Doorway ≤60%→45%)، `check-assets.mjs`، `lighthouserc.json`، `ci/quality.yml`، و`data/proof.json` (كل رقم تسويقي يحتاج تأكيد المالك).
8. بحث مُقاس حقيقي في `data/search-intel/2026-09-18/` (GSC 16 شهراً + Ads 2023-2026 + عناقيد نيّة) — مفيد لنا كمنهج لا كأرقام (السوق مختلف: الشرقية).
9. العيوب الرئيسية: أداء الجوال على الإنتاج 53→78/79 (LCP 9.4s قبل الإصلاح)، JSON-LD 72KB في `/services` مع `creator` مكرر 81 مرة، 7 صفحات غير مفهرسة، ساعات عمل متناقضة، 24 صفحة قالبية متشابهة 88-95% قبل إعادة الكتابة.
10. للنقل: نموذج البيانات، باني رسائل واتساب، مولّد الصفحات المحلية (بشكل أبسط)، بُناة JSON-LD (بعد التصحيح)، الحرّاس، كتالوج الصور كنمط. الأصول (صور/شعارات) **لـ«كيف» لا لـ«طيف»** — تُستخدم بدائل مؤقتة فقط وتُستبدل قبل الإطلاق.

## 2. البنية والتقنية

### 2.1 الحزمة (`package.json`)
- تشغيل: `next ^14.2.15`, `react ^18.3.1`, `react-dom ^18.3.1` فقط. لا framer-motion/embla الآن (أُزيلا بعد تقرير الأداء `audit/02_PERFORMANCE_REPORT.md:61-68`).
- تطوير: `tailwindcss ^3.4`, `typescript ^5.5`, `lighthouse ^13.4`, `chrome-launcher`, `eslint-config-next`.
- سكربتات: `guard:seo` / `guard:similarity` / `guard:assets` / `guard` (الثلاثة معاً).

### 2.2 المجلدات
| المسار | المحتوى |
|---|---|
| `src/app/layout.tsx` (244) | الخطوط المحلية (`next/font/local`) + 3 كتل JSON-LD عامة + GA/Consent |
| `src/app/(site)/` | الصفحات: `page.tsx`, `services`, `offerings`, `portfolio`, `about`, `contact`, `locations`, `locations/[city]`, `[serviceCity]`, `social`, `legal`, `privacy` + 6 مجلدات نيّة |
| `src/app/(bare)/links/` | صفحة وجهة الباركود المطبوع (بلا هيدر) |
| `src/app/sitemap.ts`, `robots.ts`, `image-sitemap.xml/route.ts`, `sitemap_index.xml/route.ts` | الفهرسة |
| `src/middleware.ts` | www→non-www (301) + تحويل `?page_id=` القديمة من WordPress |
| `src/lib/` | كل البيانات والمولّدات (انظر §3) |
| `src/components/v7/` | الشِل: `Header`, `Footer`, `WhatsAppFab`, `Lightbox`, `Reveal`, `nav.ts`, `WaIcon`, `socialIcons.ts` |
| `src/components/home/` | `HomePage`, `HeroPicture`, `HeroVideo`, `Strip` (شريط لا نهائي), `CatalogImg`, `PartnersMore` |
| `src/components/local/` | `LocalPage` (299 — قالب الصفحة المحلية الموحّد), `IntentRoute`, `HeroSlides`, `PartnersCompact` |
| `src/components/pages/` | صفحات داخلية + `ContactForm`, `ContactChannels`, `PortfolioFilters`, `PageFx` |
| `public/images/catalog/` | 314 صورة WebP (≤1200px) |
| `public/images/partners/` | 49 شعار WebP 400×400 |
| `public/og/` | 49 بطاقة OG 1200×630 (تقول «+500» — قديمة) |
| `public/fonts/` | `amiri-700.woff2`, `noto-naskh.woff2`, `marcellus.woff2` |
| `data/` | `proof.json` + `search-intel/2026-09-18/*.json` (15 ملفاً) |
| `research/` | أدوات بايثون: علامة مائية، QR، تصوير الجوال، قياس الصور |
| `audit/`, `reports/`, `docs/` | تقارير تدقيق (SEO/أداء/أمن/استراتيجية)، قرارات D1–D184 (`docs/DECISIONS.md`)، `docs/seo-2026-11/` |
| `scripts/` | الحرّاس + `import-catalog.mjs` + `browser-sweep.mjs` + `pixel-audit.mjs` + `html-audit.mjs` |

### 2.3 البناء والنشر
- `next build` ستاتيكي في الغالب (`generateStaticParams` للصفحات المحلية؛ `image-sitemap` بـ `dynamic="force-static"`, `revalidate=86400`).
- النشر: Vercel مربوط بمستودع `keif-v2/main` (`docs/AGENT-STATE.md`)، و`ecosystem.config.cjs` لـ pm2 محلياً (`next start -p 3000`).
- `next.config.js`: ترويسات أمان كاملة (HSTS/CSP طويل لـ GA/Ads/Meta/TikTok)، `X-Robots-Tag` مشروط (كان يُخفي الموقع كله — انظر §7)، كاش immutable للأصول، `images.formats: avif/webp`، تحويل `/home`→`/`.
- CI: `ci/quality.yml` → `npm ci` → `tsc --noEmit` → lint → build → guard:seo → guard:similarity.

### 2.4 ما يعنيه لنا (Astro 6)
- كل `src/lib/*.ts` نقيّ (بلا React) تقريباً → يُنقل كما هو إلى `src/data/` أو content collections.
- مكوّنات `"use client"` (`Reveal`, `WhatsAppFab`, `Strip`, `Lightbox`) كلها سلوك DOM بسيط → تُعاد كـ `<script>` داخل مكوّن `.astro` بلا أي إطار.
- `middleware.ts` → قواعد تحويل على مستوى الاستضافة (`_redirects` أو `vercel.json`)، لا حاجة لـ SSR.

## 3. المحتوى والبيانات

### 3.1 الثوابت — `src/lib/site.ts` (94 سطراً) — «مصدر الحقيقة الوحيد»
- `SITE_URL`, `SITE_NAME`, `LEGAL_NAME` (من السجل التجاري), `UNIFIED_NUMBER`, `WHATSAPP_NUMBER="9665…"` (دولي بلا +), `WHATSAPP_DISPLAY="05…"`, `PHONE` (E.164), `EMAIL`.
- `waLink(message?)` (`:38-41`): `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`.
- `SOCIAL` (instagram/x/tiktok/snapchat/facebook/whatsapp/googleMaps بـ CID/googleReview) + `SAME_AS` (صفحات ملفات تعريف فقط — wa.me مستبعد من sameAs عمداً، `:53-60`). منهج تحقق موثّق: لا يُدرج حساب لم يُتحقق منه (youtube رجع 404).
- **لطيف:** `WHATSAPP_NUMBER="966535412040"`, `WHATSAPP_DISPLAY="0535412040"`.

### 3.2 إثبات الأرقام — `data/proof.json`
```
claims: [{value:"1600", verified_by_owner:true}, {value:"200" عميل, false}, {value:"100% رضا", false}, {value:"2016", true}]
```
القاعدة: أي رقم يظهر في الموقع يجب أن يكون هنا بـ `verified_by_owner:true`، والحارس S10 في `seo-guard.mjs` يرصد «+N مناسبة» و«N% رضا» غير الموثّقة. **ننقل الفكرة كما هي** (ملف `src/data/proof.json` لطيف، يبدأ فارغاً حتى يؤكّد المالك).

### 3.3 المدن — نسختان متوازيتان (عيب، انظر §7)
- `src/lib/localPages.ts:20-79` → `CITIES: Record<key, {slug, ar, region, districts[], intro}>` — 8 مفاتيح لاتينية: `jeddah, riyadh, makkah, madinah, dammam, taif, abha, yanbu`.
- `src/lib/cities.ts` (237) → `CITIES: City[]` بـ slug عربي (`"جدة"`, `"مكة-المكرمة"`…) + `body`, `highlights[]`, `faqs[{question,answer}]`, `keywords[]` — تُستخدم لـ `/locations/<slug>`.
- أحياء الدمام (`localPages.ts:56`): `الشاطئ، الفيصلية، النزهة، الروضة، أحد، الخليج، الجلوية، الدواسر` — أول بيانات شرقية جاهزة لنا (تحتاج مراجعة وإضافة الخبر/الظهران/القطيف/الجبيل/الأحساء).
- أحياء جدة مرتّبة بالطلب المُقاس (`localPages.ts:25-27`): «الفيحاء 207 · المحمدية 164 · الزهراء 116…» — منهج جيد: **رتّب الأحياء بما يكتبه الباحث فعلاً**.

### 3.4 الخدمات المحلية — `src/lib/localPages.ts:82-151`
```ts
SERVICES = {
 "sababin-qahwa":    {ar:"صبابين قهوة",       synonyms:["صبابين قهوة","صبابين سعوديين","قهوجي","قهوجيين","مباشرين قهوة","صبابات قهوة"]},
 "qahwajiin":        {ar:"قهوجيين ومباشرين",  synonyms:["قهوجي","قهوجيين","مباشرين قهوة","مباشرين","صبابين سعوديين"]},
 "diyafa-munasabat": {ar:"ضيافة مناسبات",     synonyms:["ضيافة مناسبات","ضيافة أعراس","ضيافة مؤتمرات","ضيافة حفلات","تجهيز ضيافة"]} }
LOCAL_PAGES = SERVICES × CITIES   // 24 صفحة، slug = `${service}-${city}` مثل /qahwajiin-dammam
INTENT_PAGES = [ mubashirin-qahwa-jeddah, qahwajiyat-sababat-jeddah, diyafa-alyawm-alwatani, qahwajiin, coffee-break-sharikat-jeddah, diyafa-a3ras-jeddah ]
```
تعليق موثّق في الكود (`:117-124`): «التوسيع الأفقي للمدن هنا = doorway مؤكد (تشابه 88.3% مُقاس)». **أهم درس للمولّد.**

### 3.5 سجل الصفحة المحلية الموحّد — `src/lib/localPage.ts` (382)
`interface LocalPageRecord` (`:41-99`): `kind ("svc"|"city"|"intent"), path, crumbs[], h1:[string,string], title, desc, intro, keywords[], hero, slides[], shots[], roleImgs[], roles: LocalRole[{kick,h2,p,href?}], packages: LocalPackage[{name,desc,features[]}]|null, why[], faqs: {q,a}[], districts[], districtLinks?, pts?, badge3?, guide?{h2,p,items:{h3,ps[]}[]}, localServices[], related{h2,links[]}, wa`.
- `h1` زوج سطرين `[سطر ذهبي, سطر أبيض]` — نمط عرض جيد.
- المولّدات: `getServiceCityPage(service, cityKey)` (`:275-303`)، `getCityPage(cityKey)` (`:305-342`)، `getIntentPage(slug)` (`:348-373`)، `allLocalPaths()` (`:376`).
- منطق: نص يدوي من `LOCAL_TEXT[cityKey][service]` إن وُجد، وإلا قالب `svcText()` (`:~240-270`) بـ `${ar}` — القالب هو سبب التشابه.

### 3.6 النص اليدوي لكل مدينة — `src/lib/local/<city>.ts` (8 ملفات × ~150-160 سطراً)
- النوع `CityLocalText = Record<"sababin-qahwa"|"qahwajiin"|"diyafa-munasabat", LocalSvcText>` (`src/lib/local/types.ts:1-34`).
- `LocalSvcText`: `kicker, h1[2], title, desc, intro, pts[3], badge3, servicesP?, roles[], packages[], packagesP?, guideH2, guideP?, guide[{h3,ps[]}], why[], faqs[], districtsH2?, imageIds?[]`.
- رأس كل ملف يوثّق الطلب المُقاس (مثال `src/lib/local/dammam.ts:4-10`: «قهوجيين وصبابين الدمام» 166 · «قهوجي الدمام» 146 · «تقديمات ضيافة الدمام» 31 · «قهوجيات الدمام» 19). **`dammam.ts` هو أقرب نص لسوق طيف** (فعاليات أرامكو/سابك، الظهران إكسبو، قهوة بالزعفران، تمر خلاصي أحسائي، شاليهات نصف القمر) — مرجع زاوية ممتاز، لكن **يُعاد كتابته** بصوت طيف (لا نسخ: طيف شرقاوي أصلاً، لا «نصل من جدة»).

### 3.7 صفحات النيّة — `src/lib/intent/*.ts` (6 ملفات، 54–112 سطراً)
- النوع `IntentContent` (`src/lib/intent/types.ts:11-52`) = حقول LocalSvcText + `slug, city|null, ar, short, serviceAr, keywords[], related, wa, images{ids,exclude,paths,seed,pool}, schema{serviceName,serviceType}`.
- أفضل مثال كامل: `src/lib/intent/qahwajiin.ts` (110): 4 أدوار (الأصول/الصبّ/الإدارة/الزيّ)، 7 أقسام دليل، 3 ترتيبات، 6 «لماذا»، 9 أسئلة، روابط 8 مدن.
- القاعدة المكتوبة (`types.ts:4-8`): «ملف واحد لكل slug، لا قوالب نصية مشتركة (هدف التشابه ≤45%)، الأرقام المسموحة فقط: +1600 · منذ 2016 · رقم الواتساب».

### 3.8 قائمة المناسبات (لا يوجد ملف/مصفوفة occasions مستقلة)
**ملاحظة مهمة:** المستودع **لا يحوي قائمة مناسبات مُهيكلة**؛ المناسبات منثورة في النصوص. عددتُها بـ grep في `src/lib/**` (عدد مرات الورود):
`زواجات 202 · مجالس 180 · معارض 84 · اليوم الوطني 74 · استقبالات 55 · مؤتمرات 47 · رمضان 41 · أعراس 39 · ملكة/ملكات 59 · عزاء 30 · كوفي بريك 24 · اجتماعات 19 · يوم التأسيس 16 · يوم العلم 14 · افتتاحات 11 · حفلات 9 · عقد القران 5 · تكريم 5 · مواليد 5 · تخرج 4 · إطلاق 4 · ورش 3`.
→ **~16 مناسبة متمايزة**: زواج/عرس · ملكة/عقد قران · مجلس/استقبال بيت · عزاء · مؤتمر · معرض/جناح · افتتاح/إطلاق · اجتماع/كوفي بريك شركات · حفل تكريم · اليوم الوطني · يوم التأسيس · يوم العلم · رمضان/غبقة/عيد · استراحة/شاليه · تخرج · مواليد.
- فلاتر المعرض (`src/lib/portfolioContent.ts:59-65`): `الكل · جهات حكومية ورسمية · شركات · مناسبات خاصة وزواجات · تجهيزات ومعدات`.
- «لمن نخدم» (`homeContent.ts:38-42`): الجهات الحكومية · الشركات · المناسبات الخاصة.
- درس من `docs/seo-2026-11/05-playbook-new-sites.md:10`: «لا صفحة بلا طلب مقاس. تخرج ومواليد: 0 ظهور» — لا نصنع صفحات مناسبات بلا طلب.
- **توصية لطيف:** ننشئ `src/data/occasions.ts` مُهيكلاً (slug, ar, group: خاص/شركات/وطني/موسمي, waText) — ما لم يفعله الأصل.

### 3.9 الرئيسية — `src/lib/homeContent.ts` (153)
- `HERO` (`:22-35`): `mobile: pick(106)` عمودية، `desktop: pick(99)` بانورامية 1200×509، `video: "/video/hero-bg.mp4"`، `kicker "Since 2016"`، `latin1/2`، `h1`، `pts: ["فعاليات رسمية","فعاليات الشركات","مناسبات خاصة"]`.
- `WHO` (3)، `WORKS` (12 لقطة المستوى 1 بوسم من القطاع)، `UNIFORMS` (8)، `OFFERINGS` (13 بلاطة → روابط `/offerings#id`)، `SERVICE_GROUPS` (3 مجموعات/12)، `ROLES` (3)، `PACKAGES` (3)، `WHY` (6)، `FAQS` (4)، `CONTACT_WA`.
- كل صورة تُختار برقم الكتالوج `pick(id)` ويرمي خطأ بناء إن غابت (`:15-19`) — حارس جيد.

### 3.10 الزيّ (Uniforms) — حرفياً
`homeContent.ts:56-65`:
```
حزام — الزي الأكثر طلبًا للمناسبات الرسمية      | دقلة — طابع حجازي تراثي
سديرية — أنيق وعملي للفعاليات الطويلة          | مكاوي — للمناسبات ذات الطابع المكّي
صبابات ومباشرات — طاقم نسائي                   | دقلة وجنبية — طابع تراثي فاخر للاستقبالات الكبيرة
سوّاس — ضيافة استعراضية بزي فلكلوري            | زي رسمي نسائي — قميص أبيض وتنورة سوداء
```
`servicesContent.ts:42-45, 72-74` (outfits بصورتين لكل زي):
```
رجالي: دقلة (146,129) · ثوب وصديري (133,136) · زي تراثي ذهبي/عمامة ذهبية (125,5) · مباشرين رسمي قميص أبيض وبابيون (118,140)
نسائي: رسمي أسود (158,115) · أبيض رسمي فساتين وصواني فضية (119,112) · أحمر كلاسيكي فساتين وقفازات (159,161)
```
→ لطيف: «حجازي/مكاوي» لا تخص الشرقية؛ نحتاج من المالك أزياء طيف الفعلية (ثوب+صديري، شماغ أحمر، بشت…).

### 3.11 الخدمات — `src/lib/servicesContent.ts` (160)
`type Service = {id, title, latin, short, desc, features[], gallery[], outfits?}`؛ مجموعات (`:28-32`): رجالي · نسائي (`hostesses, safarjiat, cleaning-female`) · تراث وفنون (`calligrapher, artist, folkband, heritage-tent`) · أركان وتجهيز (`counter, photo-booth, buffet, mobile-table`).
الخدمات الـ15 (id — العنوان):
```
hosts قهوجيين وصبابين قهوة ومباشرين · zamzam سقّاء زمزم · safarjia مقدمين طعام—سفرجية · sawas سوّاس
hostesses صبابات زواجات ومباشرات · safarjiat مقدمات طعام · cleaning-female عاملات نظافة
calligrapher خطاط · artist رسّام بورتريه · folkband فرقة شعبية · heritage-tent خيمة تراثية
counter طاولات استقبال وكاونترات · photo-booth ركن التصوير · buffet بوفيه متكامل · mobile-table طاولة متنقلة
```
`serviceWa(title)` (`:142`). → لطيف: نحتفظ بفئات «طاقم رجالي / طاقم نسائي / تأجير معدات المناسبات» ونسقط زمزم/سوّاس إن لم يقدّمها المالك.

### 3.12 التقديمات والمعدات (المنيو) — `src/lib/offeringsContent.ts` (126)
`OFFERING_CATEGORIES` (`:68-89`) — `cat(id, label, desc, imageIds[])`:
```
hot        المشروبات الحارة      قهوة عربية وتركية وشاي بأنواعه وسحلب وكابتشينو
cold       المشروبات الباردة     عصائر طبيعية وقهوة مثلجة وكركديه وموهيتو وتمر هندي
dates      التمور الفاخرة        تمور محشوة ومزينة، صواني ونخلات تمر
sweets     الحلويات              بقلاوة وكنافة وحلا كاسات وشوكولاتة
pastry     المعجنات              فطائر ومناقيش وسمبوسة وكرواسون
snacks     السناكات والمقبلات    ميني برجر وكانابيه وبيتزا صغيرة
sandwiches السندوتشات            باقيت تركي وتونة بالسمسم وبروسكيتا
fruits     الفواكه               فواكه موسمية مقطّعة
nuts       المكسرات              تمور ومكسرات على صوانٍ ذهبية
buffet     أركان الضيافة والبوفيهات  ركن قهوة ذهبي، طاولة سدو متنقلة، بوفيه بثيم
```
- `EQUIPMENT_IDS` (24 من 47 قطعة: دلال ذهبية/فضية، فناجين بورسلين بالشعار، كاسات زجاج مذهّبة) `:92`.
- `DISTRIBUTIONS_WA` (توزيعات VIP — قسم نصي بلا صور).
- `waFor(label)` = `«السلام عليكم، أرغب بإضافة «${label}» لتقديمات مناسبة:\nالمدينة: \nالتاريخ: \nعدد الضيوف: »` (`:51-52`) — زر واتساب لكل فئة.
- حارسان عند التحميل: لا تكرار لصورة في الصفحة (`:121-126`)، وكل صورة يجب أن يستهدف كتالوجها `/offerings` (`:34`).
- `tidy()` (`:39-49`) يشذّب تسمية الكتالوج بلا اختراع اسم.
→ **مهم لطيف:** «تأجير معدات المناسبات» محور مستقل عندنا؛ هنا المعدات فرعية. نقلب الأولوية.

### 3.13 بنك الأسئلة (FAQ) — مواقعه وعيّنة حرفية
| الملف | العدد |
|---|---|
| `homeContent.ts:136-141` `FAQS` | 4 |
| `servicesContent.ts:144-149` `FAQ_SERVICES` | 4 |
| `offeringsContent.ts:107-112` `FAQ_OFFERINGS` | 4 |
| `intent/*.ts` → `faqs` | 6–9 لكل صفحة (qahwajiin: 9) |
| `local/<city>.ts` → 3 خدمات × ~6 | ≈18 لكل مدينة × 8 |
| `cities.ts` → `faqs[{question,answer}]` | 2–3 لكل مدينة |
| `localPage.ts` قالب `svcText()` | 5 مكررة بـ `${ar}` |
أسئلة قابلة للتكييف لطيف (مختصرة):
```
هل تعملون بعروض أسعار وعقود وفواتير رسمية؟ | كم أحتاج من وقت للحجز؟ | هل أختار زيّ الطاقم؟ | هل الخدمة تشمل المعدات والتقديمات؟
كم عدد أفراد الطاقم الذي أحتاجه؟ | هل يمكن تخصيص الزي بشعار الجهة؟ | هل الطاقم النسائي يعمل بخصوصية كاملة؟
ما الفرق بين القهوجي والصباب والمباشر؟ | هل القهوجيين سعوديين؟ | هل تخدمون العزاء والمناسبات الطويلة؟
هل التقديمات تشمل المعدات؟ | هل يمكن طباعة شعار الجهة على التوزيعات؟ | كيف أحجز؟ (المدينة/التاريخ/المكان/العدد/النوع)
```
القاعدة: كل إجابة «لا رقم جاهز — أرسل التفاصيل على الواتساب» = متوافقة مع «لا أسعار».

### 3.14 الشركاء — `src/lib/partners.ts` (618، مولَّد من `scripts/import-catalog.mjs`)
`interface Partner {id, priority (1 حكومي→5 يُراجع), file, name, nameEn, sector, alt, width, height, show}`؛ `PARTNERS = ALL_PARTNERS.filter(show)` (46)، `partnerSrc(p)`.
القائمة الكاملة (id | p | file | الاسم | القطاع) — كلها 400×400 WebP:
```
1 p1 partner-ksau-hs.webp                 جامعة الملك سعود للعلوم الصحية (KSAU-HS) | حكومي—جامعة
2 p1 partner-ministry-of-commerce.webp    وزارة التجارة · المركز السعودي للأعمال | حكومي
3 p1 partner-ministry-of-energy.webp      وزارة الطاقة | حكومي
4 p2 partner-al-ahli-fc.webp              النادي الأهلي | رياضة
5 p2 partner-binladin-international-holding.webp  بن لادن الدولية القابضة
6 p2 partner-dallah-albaraka.webp         دلة البركة
7 p2 partner-fuchs-ksa.webp               فوكس السعودية
8 p2 partner-olayan-group.webp            مجموعة العليان
9 p2 partner-saudi-binladin-group.webp    مجموعة بن لادن السعودية
10 p2 partner-schindler.webp              شندلر
11 p2 partner-schneider-electric.webp     شنايدر إلكتريك
12 p2 partner-suzuki-najeeb-auto.webp     سوزوكي — نجيب أوتو
13 p2 partner-the-ritz-carlton.webp       ريتز كارلتون
14-30 p3: ajmal-perfumes أجمل · al-afaq-insurance الآفاق · al-mousa-group الموسى · albait-alarabi-tents (الاسم الفعلي: الدرة العربية للمعدات الطبية — اسم ملف مضلّل) · al-guthmi-al-qushmi القثمي · benchmark-strategies · daam-broker دعم · damanat ضمانات · glamera · al-murtafiat-real-estate المرتفعات · milia-travel · mokab مكعب · my-clinic عيادتي · napco-national نابكو · saudi-emaar · al-istisharyoon الاستشاريون TEC · wsm-digital
31-46 p4: 360-live · bahja-events · bahjat-alimtiyaz · emotion-group · footprint · hamat-leading · life-scent · munera-made · naqwa نقوا · ofoq-events أفق · rscm-corporate-member · seen-e-marketing · sharq-jeddah-association · somer-door-handles · stand-expo · tazweed
47-49 p5 show:false: a-h · rh-business · w-real-estate
```
⚠️ هؤلاء **عملاء كيف لا طيف**. استخدامهم بأسمائهم على موقع طيف = ادّعاء كاذب. البديل المؤقت: نعرض الشعارات **في بيئة التطوير فقط** بعلم «placeholder»، أو نستخدم أشكالاً محايدة حتى يسلّم المالك شعارات عملائه.

### 3.15 كتالوج الصور — `src/lib/imageCatalog.data.ts` (6212 سطراً، مولَّد) + `src/lib/imageCatalog.ts` (164)
- `CatalogRecord {id, tier 1→6, file, width, height, kb, alt, title, entity, entityEn, sector, service, place, pages[], publish:"yes"|"decorative"}`.
- العدد المقاس: **314 سجلاً** — tier1:18 · tier2:76 · tier3:71 · tier4:92 · tier5:18 · tier6 (ستوك):39 · decorative:40.
- بادئات الملفات: `event` 96 · `team` 51 · `equipment` 47 · `offering` 45 · `generic` 39 · `service` 18 · أخرى قليلة.
- الواجهة: `getAllImages()`, `getImageById(id)`, `getImagesForPage(path)`, `getImagesByPage()` (للخريطة)، `displayCaption(title)` (`:92`) يحذف «— كيف الضيافة» ولواحق الترقيم.
- القاعدة D111: «الوكيل المبرمج لا يسمّي الصور» — alt/title تأتي من كتالوج يحرّره بشر، لا من اسم الملف.
- مجمّع صور الصفحة `poolFor(paths, seed, n)` (`localPage.ts:~112-140`): (1) صور الصفحة نفسها بلا تدوير، (2) صور أخوات الخدمة بتدوير ثابت حسب المدينة، (3) احتياط tier≤3 → كل صورة مرة واحدة، وثبات بين البناءات.

### 3.16 بيانات البحث — `data/search-intel/2026-09-18/`
15 ملف JSON: `gsc-queries-16m`, `gsc-queries-90d`, `gsc-pages-90d`, `gsc-image-queries-90d`, `gsc-url-inspection-54`, `ads-search-terms-{90d,12m,2023-2025}`, `ads-campaign-2026-*`, `ads-campaigns-monthly-2023-2026`, `ads-landing-pages-90d`, `intent-clusters-90d`, `serp-14-queries`, `spelling-variants`.
عناقيد النيّة (`intent-clusters-90d.json`) — أعلى الصفوف (نيّة | مدينة | ظهور GSC | نقرات Ads | تحويلات):
```
قهوجيين | — | 4872 | 223 | 58.5        قهوجيين | جدة | 211 | 206 | 47.8
نسائي (قهوجيات/صبابات/مباشرات) | جدة | 595 | 84 | 35.0
ضيافة عامة | — | 5042 | 64 | 9.0       صبابين | — | 2316 | 62 | 5.7
قهوجيين | الدمام | 390 | 0 | 0  ← ['قهوجيين وصبابين الدمام','قهوجي الدمام','قهوجيين الدمام','صبابين قهوجيين الدمام']
ضيافة عامة | الدمام | 94 | 0 | 0  ← ['تقديمات ضيافة الدمام','ضيافة الدمام','ضيافه الدمام','ضيافتي الدمام']
```
**استنتاجات لطيف:** (أ) «قهوجي/قهوجيين» هي الكلمة التي تُحوّل، و«ضيافة» عامة ظهور كثير وتحويل قليل؛ (ب) النسائي ثاني أعلى تحويل → صفحة قهوجيات/صبابات أولوية؛ (ج) الشرقي يكتب «قهوجيين وصبابين الدمام» مجموعةً؛ (د) الإملاء: «قهوجيين/صبابين/مباشرين» لا «قهوجيون» (الحارس S15)؛ (هـ) `spelling-variants.json` مفيد لـ keywords (جده/جدة، قهوه/قهوة).

## 4. الأنظمة القابلة لإعادة الاستخدام

### 4.1 باني رسائل واتساب (الأهم)
**المكان:** `src/lib/site.ts:38-41` (`waLink`) + نص `wa` في كل سجل (`localPage.ts:302,341`, `intent/*.ts → wa`) + بُناة متخصصة: `serviceWa(title)` (`servicesContent.ts:142`), `waFor(label)` (`offeringsContent.ts:51`), `packageWa(h)` (`homeContent.ts:126`), `ROLES_WA`, `CONTACT_WA`, `PORTFOLIO_WA` (`portfolioContent.ts:67`), `EQUIPMENT_WA`, `DISTRIBUTIONS_WA`, `WA_DEFAULT_MSG` (`components/v7/nav.ts:29`).
**الصيغة الموحّدة:** `"السلام عليكم، أرغب بـ<فعل> <موضوع> لمناسبة في <مدينة>:\nالتاريخ: \nالمكان: \nعدد الضيوف: "` — حقول فارغة يملؤها الزائر = رسالة مُهيكلة تصل للمالك.
**تتبّع:** كل زر يحمل `data-ev="wa_header|wa_footer|wa_fab|wa_pk|wa_roles|lead_submit…"` يلتقطه `GoogleAnalytics.tsx` (144) بمستمع واحد.
**نقله إلى Astro:**
```ts
// src/lib/wa.ts
export const WA = { number: "966535412040", display: "0535412040" };
export type WaCtx = { topic: string; city?: string; fields?: string[] };
export const waText = ({ topic, city, fields = ["التاريخ", "المكان", "عدد الضيوف"] }: WaCtx) =>
  `السلام عليكم، أرغب بـ${topic}${city ? ` لمناسبة في ${city}` : " لمناسبة"}:\n` + fields.map((f) => `${f}: `).join("\n");
export const waLink = (msg?: string) => `https://wa.me/${WA.number}${msg ? `?text=${encodeURIComponent(msg)}` : ""}`;
```
ومكوّن `<WaButton topic city ev />` يرسم `<a data-ev>`؛ النص يُحسب وقت البناء (صفر JS). أضف حقل «نوع المناسبة» لأن occasions عندنا قائمة.

### 4.2 مولّد الصفحات المحلية
**المكان:** `localPages.ts` (البيانات) + `localPage.ts` (التركيب) + `local/<city>.ts` (نص يدوي) + `[serviceCity]/page.tsx` (`generateStaticParams` + `dynamicParams=false`).
**ما ننقله:** نموذج `LocalPageRecord` (مبسّط)، فكرة slug لاتيني يطابق البحث (`qahwajiin-dammam`)، breadcrumbs، `related` لربط داخلي، `pts/badge3/h1[2]`.
**ما نغيّره:** (1) **لا مصفوفة خدمة×مدينة تلقائية** — صفحة فقط حيث يوجد نص يدوي ونيّة مقاسة (الأصل نفسه انتهى لهذا بعد تشابه 88-95%)؛ (2) مصدر مدن واحد لا اثنان؛ (3) slug لاتيني لصفحات المدن أيضاً (الأصل `/locations/مكة-المكرمة` → ترميز % وصفحة غير مفهرسة).
**في Astro:** content collection `localPages` (ملف لكل صفحة YAML/MD بـ zod schema = `LocalSvcText`) + `src/pages/[slug].astro` بـ `getStaticPaths()` من المجموعة. الحرّاس (عدد الكلمات، تشابه) تعمل على `dist/`.

### 4.3 بُناة JSON-LD — `src/lib/schema.ts` (289)
| الدالة | الأسطر | ملاحظات للنقل |
|---|---|---|
| `generateOrganizationSchema()` | 14-40 | ContactPoint + areaServed Country |
| `generateLocalBusinessSchema()` | 42-129 | SAB: `address` بمستوى المدينة بلا streetAddress، `geo` مركز المدينة، `areaServed` 8 مدن (الأساسية أولاً)، `foundingDate`, `hasMap` (CID), `hasCredential` ×3 (سجل تجاري/ZATCA/المركز السعودي للأعمال)، `knowsAbout`, `sameAs`, `priceRange:"$$-$$$$"` |
| `generateBreadcrumbSchema(items)` | 131-144 | قياسي |
| `generateWebPageSchema({name,description,url,primaryImage})` | 146-178 | `isPartOf → #website`, `primaryImageOfPage` |
| `generateImageGallerySchema(url, images)` | 186-233 | `associatedMedia: ImageObject[]` بأبعاد حقيقية + license/acquireLicensePage/copyrightNotice |
| `generateServiceSchema({name,description,url,cityAr,serviceType})` | 235-260 | `provider → #business`, `areaServed City` |
| `generateWebSiteSchema()` | 271-289 | |
**نقله إلى Astro:** نفس الدوال كـ `src/lib/schema.ts` نقي، ومكوّن `<JsonLd data={...} />` يكتب `<script type="application/ld+json" set:html={JSON.stringify(data)} />`. **تصحيحات إلزامية:** (1) دمج الكيانات في `@graph` واحد بمعرّفات `@id` بدل 3–5 كتل منفصلة؛ (2) حذف `creator` المكرر داخل كل ImageObject (`:217-222`) والاكتفاء بـ `author/copyrightHolder` على المعرض (سبب 72KB في `/services`)؛ (3) حدّ أقصى ~12 صورة في ImageGallery لكل صفحة؛ (4) `openingHoursSpecification` يطابق الواقع (الأصل 00:00–23:59 كل يوم يناقض «السبت إلى الخميس» في التواصل)؛ (5) `LocalBusiness` لا `CateringService` (غير موجود — D178)؛ (6) لا `AggregateRating` ذاتي.

### 4.4 خرائط الموقع والروبوتس
- `src/app/sitemap.ts` (95): `DATES` ثابتة لكل قسم + `CHANGED` لكل مسار تغيّر — lastmod «صادقة» لا `new Date()`؛ `encodeURI` للمسارات العربية. → في Astro: `@astrojs/sitemap` مع `serialize()` يقرأ `lastmod` من frontmatter كل صفحة (أصدق من جدول يدوي ينسى التحديث — الأصل تأخر: نصوص المدن عُدّلت 09-22 والخريطة تقول 09-09).
- `src/app/image-sitemap.xml/route.ts` (56): `<url><loc>صفحة</loc><image:image><image:loc>…` فقط (title/caption متوقفة 2022). → endpoint `src/pages/image-sitemap.xml.ts` بـ `GET()` ستاتيكي من الكتالوج.
- `src/app/robots.ts`: سماح صريح لـ GPTBot/ClaudeBot/PerplexityBot/Google-Extended… + 3 خرائط. وهناك `public/llms.txt`, `humans.txt`, `security.txt`, `manifest.json`.
- `sitemap_index.xml/route.ts` — زائد عن الحاجة لموقع 48 صفحة (ثلاث خرائط في robots = ضوضاء).

### 4.5 الحرّاس (Quality gates) — `scripts/`
| السكربت | ماذا يفحص | نقله |
|---|---|---|
| `seo-guard.mjs` | S1 title 30–60 · S2 تكرار العلامة · S3 عناوين متطابقة · S4 description 120–158 · S5 H1=1 · S6 قفز h2→h4 · S7 canonical · S8 JSON-LD يمرّ parse وممنوع streetAddress · S9 «فروعنا/مقرنا» · S10 أرقام بلا proof.json · S11 روابط داخلية ≥3 · S14 sameAs 200 · S15 إملاء «قهوجيون» | **انقل كما هو** بعد تغيير `APP_DIR` إلى `dist/` و`BRAND="طيف الضيافة"` |
| `similarity-check.mjs` | نص مرئي فقط، يحيّد أسماء المدن → `__CITY__`، ratio بنمط difflib لكل زوج، `SIM_MAX=0.6` (`:29`) → الهدف 0.45 | **انقل** |
| `check-assets.mjs` | CH1 صورة >250KB · CH2 public>6MB · CH3 تكرار md5 · CH5 `<img>` خام · CH7 alt مكرر · CH8 غير WebP · CH9 alt ≠ الكتالوج · CH10 og:image لكل صفحة ≤300KB 1200×630 | انقل مع تعديل CH5 (Astro `<Image>`/`<Picture>`) |
| `baseline.mjs` + `baselines/` | يفشل فقط على المخالفات الجديدة | انقل |
| `browser-sweep.mjs`, `pixel-audit.mjs`, `html-audit.mjs` | تصوير/تدقيق بصري | مرجع؛ نستخدم Playwright الخاص بنا |
| `import-catalog.mjs` | يولّد `partners.ts` و`imageCatalog.data.ts` من مستودع كتالوج خارجي | نمط ممتاز: كتالوج JSON يحرّره بشر → TS مولَّد |
| `research/scripts/*.py` | `watermark_engrave.py`, `qr_generate.py` (تصحيح H + شعار 19%)، `shoot_mobile.py` (390×844@2x + `price` check)، `measure_image.py` | QR والتصوير مفيدان مباشرة |

### 4.6 مكوّنات السلوك (كلها تُعاد كـ vanilla `<script>` في Astro)
- `components/v7/Reveal.tsx` (30): IntersectionObserver على `.rv`، `rootMargin 0 0 140px`, `threshold .04`، تأخير `(i%4)*50ms`، يحترم reduced-motion. → سكربت 15 سطراً، أو CSS `animation-timeline: view()` مع احتياط.
- `components/v7/WhatsAppFab.tsx` (47): زر عائم يختفي حين يظهر الهيرو (`.15`) أو `#contact` (`.2`) — يمنع تكرار CTA. **انقل الفكرة.**
- `components/home/Strip.tsx` (129): شريط أفقي لا نهائي 22px/ث بالاستنساخ (`data-clone aria-hidden`)، يتوقف عند hover/لمس/خروج الشاشة/إخفاء التبويب/reduced-motion، يبدأ بعد أول خمول. → لشريط الشركاء: CSS marquee خالص (`@keyframes` + تكرار مرتين) يكفي.
- `components/v7/Lightbox.tsx` (191): عقد `<figure data-g>` بلا استيراد، Esc/أسهم/سحب. → `<dialog>` أصلي + 60 سطراً.
- `components/home/HeroPicture.tsx` (35): `<picture>` بتوجيه فني جوال/حاسوب + `preload` بـ `media` و`fetchpriority=high`. → `<Picture>` من `astro:assets` + `<link rel=preload>` يدوي في head.
- `components/home/HeroVideo.tsx` (37) + `public/video/hero-bg.mp4` (240KB) — **لا ننقله**: الفيديو نافس LCP (`audit/02_PERFORMANCE_REPORT.md:41`).
- `components/pages/ContactForm.tsx` (78): نموذج يتحوّل لرسالة واتساب (مدينة/خدمة بـ optgroup/تفاصيل) مع اختيار مسبق من `?svc=`. → نقل الفكرة كنموذج يبني `waLink` (بلا خادم).

## 5. التصميم والحركة

### 5.1 الرموز (Tokens) — `src/styles/v7.css:16-40`
```css
--black:#1A1A1A; --deep:#121212; --rich:#0D0D0D; --elev:#242424; --foot:#0A0A0A;
--gold:#C5A059; --gold-hi:#E2C68E; --gold-bz:#A67C37; --gold-deep:#85642E; --gold-2:#B8860B;
--cream:#F5F5F5; --cream-2:rgba(245,245,245,.8); --cream-3:rgba(245,245,245,.58);
--line:rgba(197,160,89,.14); --line-2:.26; --line-hi:.5;
--grad-gold:linear-gradient(135deg,#C5A059,#E2C68E 50%,#A67C37);  --grad-rule: شفاف→ذهب→شفاف
--glow-gold:0 4px 20px rgba(197,160,89,.35);  --wa:#25D366;  --r:16px; --pad:20px; --header:106px (جوال: 64+42)
```
- تخطيط: `.wrap{max-width:560px}` على الجوال (!) و`1180px` من 900px — عمود ضيق مقصود للجوال.
- `section{padding-block:48px}` جوال / `88px` حاسوب؛ `content-visibility:auto; contain-intrinsic-size:auto 640px` لكل قسم غير الهيرو (`:47`) — حيلة أداء جيدة.
- خامة `.grain` (SVG feTurbulence opacity .05 overlay) و`.glow` (radial ذهبي .09).
- تناقض: `docs/identity/BRAND_GUIDE.md` يقول خلفية `#0F0F0F` وذهب `#B8860B` وخط IBM Plex؛ `docs/DESIGN-PHILOSOPHY.md:46-55` يقول بنّي `#1a140e` وكريمي `#f7f0e4`؛ الكود الفعلي `#0D0D0D` + `#C5A059`. **ثلاث هويات موثّقة لموقع واحد.**

### 5.2 الخطوط — `src/app/layout.tsx:18-45` + `public/fonts/`
`amiri-700.woff2` (43KB، عناوين) · `noto-naskh.woff2` (22KB، نص) · `marcellus.woff2` (9KB، لاتيني بأحرف كبيرة `letter-spacing:.3em`). مجزّأة subset ذاتياً، `adjustFontFallback:false`. إجمالي ≈74KB — بديل جيد عن 16 وزناً من Google (السابق). تاريخ الخطوط: Cairo 900 → El Messiri → Amiri (`DESIGN-PHILOSOPHY.md:28-40`).
→ لطيف: الهوية مختلفة؛ ندرس خطاً خاصاً بنا. لكن **منهج subset ذاتي + 3 ملفات ≤75KB** يُنقل.

### 5.3 الحركة (كلها CSS، `v7.css`)
| الاسم | المكان | الوصف |
|---|---|---|
| `.rv/.rv.in` | `:77-80` | ظهور opacity+translateY(16px) `.8s cubic-bezier(.22,1,.36,1)` |
| `cardIn` / `up` | `:224-229` | دخول بطاقة الهيرو وعناصرها بتأخير متدرّج .2→.85s |
| `goldShine` | `:233-234` | تدرّج ذهبي متحرك على `.brandword` (اسم العلامة) 4s لا نهائي |
| `kb` / `kbz` | `:262-264, :541-543` | Ken Burns على صورة الهيرو (24s) وشرائح الصفحات المحلية (9s) |
| `lxDrift` | `:258-259` | جسيمات ذهبية 4px تطفو |
| `waPulse` | `:168-169` | نبض حلقة زر واتساب العائم |
| `nudge` | `:73-74` | تلميح سحب أفقي على الجوال |
| `hit` | `:565-566` | وميض ذهبي على القسم المستهدف بالرابط `#` |
كلها محاطة بـ `prefers-reduced-motion` (`:270`). **لا GSAP**، و framer-motion أُزيل.

### 5.4 المكوّنات المميّزة
- **بطاقة الهيرو `.hcard`** (`:219-229`): زجاجية `backdrop-filter:blur(8px)` + حدّ ذهبي + ظل ثقيل — **نمط نتجنبه** (AGENTS.md: لا زجاجيات ولا ظلال ثقيلة).
- **`sec-head`**: label بـ `✦ … ✦` + H2 + خط `--grad-rule` متوهج — قالبي.
- **شريط «أعمالنا» اللانهائي** (`Strip.tsx`) بالسحب — جيد للجوال.
- **بلاطات التقديمات** (13) → روابط عميقة `/offerings#hot` + وميض `hit` عند الوصول — نمط تنقّل ذكي ننقله.
- **أزياء الطاقم** كبطاقات صورة+اسم+سطر — مفيد لطيف.
- **قصاصات المعدات** `public/images/cutouts/*.webp` (دلال/فناجين بخلفية شفافة 480×480) — مادة جيدة لـ«لحظات توقيع» (دلة تدور/تصبّ بـ GSAP).
- **شعار شركاء مضغوط** (`PartnersCompact.tsx`) مع «عرض المزيد» (`.partners.compact .logos.collapsed`).
- **الهيدر** صفّان على الجوال (64 علامة + 42 روابط أفقية قابلة للتمرير) = 106px — ثقيل لشاشة 844.

## 6. السيو والأداء

### 6.1 الميتا — `src/components/SEO.tsx` (171)
- `generatePageMetadata({title, description, path, ogImage, keywords, noIndex…})` (`:62-140`): canonical مطلق، `alternates.languages ar-SA`، OpenGraph + Twitter `summary_large_image`، `ogImageFor(path)` (`:25`) يعطي أولوية لبطاقة `public/og/<slug>.webp` المصمّمة لكل صفحة (D171).
- **عيب:** `defaultKeywords` (15 كلمة: «ضيافة الرياض»، «صبابين قهوة جدة»…) تُلحق بكل صفحة (`:82-98`) — meta keywords بلا قيمة وتكرار. لا ننقلها.
- قالب العنوان: `${title} | ${SITE_NAME}` في OG؛ الحارس S2 يمنع تكرار العلامة.
- قواعد العنوان/الوصف المقاسة (`docs/seo-2026-11/05-playbook-new-sites.md:15-16`): العنوان يبدأ بالكلمة المستهدفة ≤60 حرفاً، الوصف 120–158 حرفاً مع دعوة تواصل، يخاطب صاحب المناسبة الفعلي.

### 6.2 JSON-LD لكل نوع صفحة
| الصفحة | الكتل |
|---|---|
| كل الصفحات (`layout.tsx:205-228`) | Organization + LocalBusiness + WebSite |
| `[serviceCity]` (`page.tsx:36-46`) | BreadcrumbList + Service(areaServed City) + WebPage(primaryImageOfPage) |
| النيّة (`IntentRoute.tsx:41-44`) | + ImageGallery |
| services/offerings/portfolio/social/privacy | مصفوفة schemas تُرسم بحلقة |
- FAQPage محذوف (`schema.ts:262-270`, `(site)/page.tsx:49`): «Google أوقفت FAQ rich results 2026-05-07» — الأسئلة باقية مرئية. **نتبع نفس القرار.**

### 6.3 خرائط الموقع
48 رابطاً في `sitemap.xml` + `image-sitemap.xml` (صفحة→صور الكتالوج) + `sitemap_index.xml`. انظر §4.4.

### 6.4 Lighthouse — الإعداد والقياسات
**`lighthouserc.json`:** `startServerCommand: npm run start -- -p 3000` · 5 روابط (`/`, `/services`, `/contact`, `/qahwajiin-jeddah`, `/sababin-qahwa-jeddah`) · `numberOfRuns: 3` · **`preset: desktop`** · عتبات: perf ≥0.9 (error) · a11y ≥0.95 · **seo = 1.0** · best-practices ≥0.9 · `total-byte-weight` ≤1.6MB (warn) · رفع إلى temporary-public-storage.
⚠️ **العيب الأكبر:** القياس على desktop بينما 95% جوال. لطيف: `preset` جوال (الافتراضي = Moto G Power + 4G بطيء) وعتبات perf ≥0.9 جوالاً.

**قياسات مسجّلة** (`reports/lh/*.json`، قرأتها بـ python):
| الملف | التاريخ | الهدف | Perf | A11y | BP | SEO | LCP | TBT | الوزن |
|---|---|---|---|---|---|---|---|---|---|
| `live-home-mobile.json` | 2026-07-07 | keifaldiafa.com (جوال) | **0.53** | 1 | 0.88 | 1 | **9.4s** | 800ms | 1561KiB |
| `home.json` | 2026-07-06 | localhost (desktop) | 0.88 | 1 | 0.96 | 0.69 | 1.6s | 100ms | 1355KiB |
| `offerings.json` | 2026-07-06 | localhost | 0.75 | 0.95 | 1 | 1 | 7.4s | 140ms | 1192KiB |
| `services.json` | 2026-07-06 | localhost | 0.94 | 0.95 | 1 | 0.69 | 1.6s | 0 | 1004KiB |
- بعد D174 (2026-09-23): جوال الإنتاج 53→78 / 61→79 بتأجيل gtag (خمول 4s أو أول لمس) وإزالة 9 prefetch RSC (`docs/AGENT-STATE.md`). `docs/seo-2026-11/01-findings.md:108-117`: ثلاثة قياسات مختبر متعارضة (82 / 98-99 / 78-79)، TBT حتى 680ms، **لا بيانات CrUX**.
- HTML الخام 292–485KB (منقول 39–53KB مضغوطاً) — بسبب حمولة RSC + JSON-LD.
- `audit/02_PERFORMANCE_REPORT.md:16-20`: CLS 1.405 سابقاً في `/services` (صور بلا أبعاد + motion)، و0.492 في `/portfolio` (شريط fixed بلا spacer).

### 6.5 حالة الفهرسة المقاسة (`docs/seo-2026-11/01-findings.md:29-53`)
- GSC: 57,898 ظهوراً · 1,269 نقرة · CTR 2.2% · ترتيب 7.5.
- 7 صفحات من 48 غير مفهرسة: `/qahwajiin`, `/mubashirin-qahwa-jeddah` («اكتُشفت ولم تُفهرس»)، `/qahwajiyat-sababat-jeddah`, `/coffee-break-sharikat-jeddah` («Google لا يعرف الرابط»)، `/contact`, `/locations/مكة-المكرمة`, `/offerings` (اختار Google صفحة غريبة أصلاً — من بقايا الموقع القديم).
- «قهوجيين»: 3,890 ظهوراً و3 نقرات فقط — 14 صفحة تتنافس على كلمة واحدة (cannibalization) (`05-playbook:9`).

### 6.6 الأمن والترويسات
`next.config.js`: HSTS preload، CSP بـ `'unsafe-eval' 'unsafe-inline'` (ضعيف)، X-Frame-Options، Permissions-Policy. → لطيف ستاتيكي: CSP أضيق بكثير (لا unsafe-eval)، عبر ترويسات المضيف.

## 7. الأخطاء والعيوب التي نتجنبها

| # | العيب | الدليل (مسار) | ما نفعله في طيف |
|---|---|---|---|
| 1 | **الموقع كله `noindex`** لأن `X-Robots-Tag` كان مشروطاً بـ `VERCEL_ENV==='production'` | `next.config.js:~85-97` (التعليق)، `reports/LIGHTHOUSE-REPORT.md:22-26` (SEO 69→100) | لا ترويسة robots مشروطة ببيئة؛ فحص CI يجلب الصفحة الحية ويرفض `noindex` |
| 2 | **مصفوفة خدمة×مدينة = Doorway** (تشابه 88–95%) | `localPages.ts:117-124`, `local/types.ts:7-9`, `similarity-check.mjs:7-9` («40 صفحة → −63%») | لا صفحة مدينة بلا نص يدوي + طلب مقاس؛ حارس تشابه ≤0.45 من اليوم الأول |
| 3 | **مصدران للمدن** (`localPages.CITIES` لاتيني + `cities.ts` عربي) وجسر `cityPath()` بالمطابقة بالاسم | `localPage.ts:101-105` | مصدر واحد `cities.ts` بمفتاح لاتيني |
| 4 | **slug عربي** `/locations/مكة-المكرمة` → ترميز %، وصفحة مكة غير مفهرسة | `cities.ts:84`, `01-findings.md:47` | كل الـslugs لاتينية |
| 5 | **JSON-LD 72KB** في `/services`، `creator` مكرر 81 مرة | `schema.ts:217-222`, `01-findings.md:106` | `@graph` واحد، مراجع `@id`، ≤12 ImageObject |
| 6 | **نوع schema غير موجود** `CateringService` (404) ظل أشهراً | `schema.ts:44-46` (D178) | الحارس يجلب `schema.org/<Type>` ويتأكد 200 |
| 7 | **ساعات عمل متناقضة** (24/7 في schema مقابل «السبت–الخميس» في التواصل) | `schema.ts:90-104`, `01-findings.md:104` | مصدر واحد `hours` في `site.ts` يغذّي الاثنين |
| 8 | **lastmod يدوية تتأخر** عن التعديل الحقيقي | `sitemap.ts:8-40`, `01-findings.md:119-122` | lastmod من frontmatter المحتوى |
| 9 | **Lighthouse على desktop** لموقع جوالي 95% | `lighthouserc.json` (`preset: desktop`) | preset جوال + throttling |
| 10 | **LCP 9.4s جوالاً**: فيديو هيرو ينافس الصورة، gtag عند أول scroll، 9 prefetch RSC، TBT 800ms | `reports/lh/live-home-mobile.json`, `audit/02_PERFORMANCE_REPORT.md:38-42`, D174 | لا فيديو في الهيرو، صفر JS افتراضياً، تحليلات مؤجلة/Partytown، لا prefetch |
| 11 | **CLS 1.405 / 0.492**: صور بلا أبعاد، motion يحرّك layout، شريط fixed بلا spacer | `audit/02_PERFORMANCE_REPORT.md:16-33`, `LIGHTHOUSE-REPORT.md:28-31` | `<Image>` بأبعاد دائماً، الحركة transform/opacity فقط |
| 12 | **ثلاث هويات بصرية موثّقة** متعارضة | `BRAND_GUIDE.md` vs `DESIGN-PHILOSOPHY.md:46-55` vs `v7.css:16-24` | `tokens.css` واحد = المصدر، والوثيقة تُولَّد منه أو تشير إليه |
| 13 | **زجاجيات + ظلال ثقيلة + توهج ذهبي + جسيمات + ✦** (نمط «فخامة قالبية») | `v7.css:219-229, 233, 258, 64-70` | لغة بصرية خاصة؛ لا backdrop-filter، لا glow، لا جسيمات |
| 14 | **شعارات ممطوطة** `object-fill` | `reports/أخطاء-التصميم-والعرض/D1-شعارات-الشركاء.md` | `object-fit:contain` + صندوق موحّد + تطبيع بصري للحجم |
| 15 | **اسم ملف شعار مضلّل** `partner-albait-alarabi-tents.webp` = «الدرة العربية للمعدات الطبية» | `partners.ts` id 17 | تسمية الملف = slug الكيان الحقيقي |
| 16 | **بطاقات OG قديمة** (49 تقول «+500» بعد تغيير الرقم لـ1600) | `docs/AGENT-STATE.md` (D181 «ناقص») | OG تُولَّد وقت البناء من بيانات الصفحة (satori/sharp) |
| 17 | **meta keywords افتراضية** تُلحق بكل صفحة | `SEO.tsx:82-98` | لا meta keywords |
| 18 | **CSP بـ unsafe-eval/unsafe-inline** | `next.config.js` | CSP صارم (ستاتيكي يسمح بذلك) |
| 19 | **cannibalization**: 14 صفحة على «قهوجيين» | `05-playbook-new-sites.md:9` | جدول «كلمة ← صفحة واحدة» قبل الكتابة |
| 20 | **علامة مائية** فشلت (بيضة رمادية) قبل الإصدار 5 | `DESIGN-PHILOSOPHY.md:92-118` | إن احتجنا علامة: نقيس الشعار أولاً، ونطبّق أداة `research/scripts/watermark_engrave.py` كمرجع |
| 21 | **إطار عمل ثقيل لموقع ثابت** (React hydration لكل الصفحات، RSC payload 292–485KB HTML خام) | `01-findings.md:117` | Astro: HTML صافٍ، جزر JS فقط حيث يلزم |
| 22 | **ادعاءات غير موثقة** («+200 عميل»، «100% رضا») ظهرت ثم حُذفت | `data/proof.json` | `proof.json` + حارس S10 من البداية |
| 23 | **هيدر 106px على الجوال** (صفّان) | `v7.css:25` | هيدر ≤64px + شريط تواصل سفلي أو FAB واحد |
| 24 | **وثائق وكلاء متضخمة** (AGENT-STATE طويل جداً، 184 قراراً، تقارير مؤرشفة متعارضة) | `docs/`, `reports/`, `audit/` | ADR قصيرة + STATUS واحد (كما في AGENTS.md عندنا) |

## 8. قائمة «انقل / أعد كتابة / اترك»

| العنصر | المصدر | القرار | ملاحظة التكييف لـ Astro/طيف |
|---|---|---|---|
| ثوابت الموقع + `waLink` | `src/lib/site.ts` | **انقل** | `src/lib/site.ts` بأرقام طيف؛ أضف `hours` و`region` |
| بناة رسائل واتساب المُهيكلة | `site.ts`, `*Content.ts`, `localPage.ts` | **أعد كتابة** (موحَّد) | دالة واحدة `waText({topic, city, occasion, fields})` + `<WaButton>` بـ `data-ev` |
| تتبع `data-ev` بمستمع واحد | `GoogleAnalytics.tsx` | **انقل الفكرة** | سكربت مؤجل ≤1KB، gtag بعد تفاعل/خمول |
| `proof.json` + حارس S10 | `data/proof.json`, `seo-guard.mjs` | **انقل** | يبدأ فارغاً حتى يؤكّد مالك طيف |
| نموذج `LocalPageRecord`/`IntentContent` | `localPage.ts:41-99`, `intent/types.ts` | **أعد كتابة** (أبسط) | zod schema لـ content collection؛ حقل واحد `kind` |
| مصفوفة خدمة×مدينة التلقائية + `svcText()` | `localPages.ts`, `localPage.ts:~240` | **اترك** | صفحات يدوية فقط |
| `local/dammam.ts` | — | **مرجع زاوية** | نعيد كتابته بصوت طيف (شرقاوي أصيل لا «نصل من جدة») |
| `intent/qahwajiin.ts` (دليل المهنة) | — | **مرجع بنية** | نفس الأقسام (أدوار/دليل/ترتيبات/أسئلة) بنص جديد |
| `poolFor` (مجمّع صور ثابت بلا تكرار) | `localPage.ts:~112` | **انقل** | دالة نقية؛ seed ثابت |
| كتالوج الصور (record + tier + pages + publish) | `imageCatalog.data.ts`, `import-catalog.mjs` | **انقل النمط** | `src/data/catalog.json` يحرّره بشر + zod؛ alt من الكتالوج لا من الوكيل |
| `partners.ts` (نموذج البيانات) | — | **انقل النموذج** | `{id, priority, file, name, nameEn, sector, alt, show}`؛ **البيانات نفسها لا** |
| بناة JSON-LD | `schema.ts` | **انقل + صحّح** | `@graph`، لا `creator` مكرر، ساعات صحيحة، LocalBusiness SAB بمستوى الدمام/الخبر |
| FAQPage JSON-LD | — | **اترك** | الأسئلة مرئية فقط |
| `sitemap.ts` (lastmod يدوي) | — | **أعد كتابة** | `@astrojs/sitemap` + lastmod من frontmatter |
| `image-sitemap.xml` | `route.ts` | **انقل** | `src/pages/image-sitemap.xml.ts` |
| `sitemap_index.xml` | — | **اترك** | غير لازم |
| `robots.ts` (AI crawlers) + `llms.txt` | — | **انقل** | `public/robots.txt` ستاتيكي |
| `middleware.ts` (www + WordPress) | — | **اترك** | تحويلات المضيف إن لزم |
| `seo-guard.mjs`, `similarity-check.mjs`, `baseline.mjs` | `scripts/` | **انقل** | `APP_DIR → dist/`، `BRAND`، `SIM_MAX=0.45` |
| `check-assets.mjs` | — | **انقل + عدّل** | CH5 لـ `astro:assets`؛ CH10 لـ OG مولّدة |
| `lighthouserc.json` | — | **أعد كتابة** | جوال، عتبات perf≥0.9 a11y≥0.95 seo=1، `startServerCommand: npx astro preview` أو `staticDistDir: ./dist` |
| `ci/quality.yml` | — | **انقل** | `astro check` بدل `tsc`، ثم build ثم الحرّاس ثم LHCI |
| `Reveal.tsx` | — | **أعد كتابة** | CSS `animation-timeline: view()` + IO احتياطي ≤15 سطراً |
| `WhatsAppFab.tsx` (يختفي عند ظهور CTA) | — | **انقل الفكرة** | سكربت inline صغير |
| `Strip.tsx` | — | **أعد كتابة** | CSS marquee خالص للشركاء؛ سحب أصلي `scroll-snap` للأعمال |
| `Lightbox.tsx` | — | **أعد كتابة** | `<dialog>` أصلي |
| `HeroPicture.tsx` (art direction + preload media) | — | **انقل الفكرة** | `<Picture>` + preload يدوي |
| `HeroVideo.tsx` + `hero-bg.mp4` | — | **اترك** | ينافس LCP |
| `ContactForm.tsx` → رسالة واتساب | — | **انقل الفكرة** | نموذج HTML + 20 سطر JS يبني الرابط |
| `v7.css` tokens/الأقسام | — | **اترك** (مرجع فقط) | هويتنا مختلفة؛ ننقل فقط `content-visibility` و reduced-motion |
| `.hcard` زجاجي، glow، جسيمات، `✦` | — | **اترك** | ضد معيارنا |
| الخطوط الثلاثة | `public/fonts/` | **انقل المنهج** | subset ذاتي ≤75KB؛ الخط نفسه قرار هوية |
| قوائم المنيو/الخدمات/الأزياء | `offeringsContent.ts`, `servicesContent.ts`, `homeContent.ts` | **مرجع** | تُؤكَّد مع مالك طيف؛ «تأجير المعدات» محور مستقل |
| بنك الأسئلة | انظر §3.13 | **أعد صياغة** | 8–12 سؤالاً عاماً + 4–6 لكل صفحة |
| `data/search-intel/*` | — | **مرجع منهج** | نقيس سوق الشرقية من GSC/Ads طيف إن وُجدت |
| `research/scripts/qr_generate.py`, `shoot_mobile.py` | — | **انقل** | QR للمطبوعات + تصوير 390×844 مع فحص `price` |
| صور الكتالوج / الشعارات / OG | `public/` | **مؤقت فقط** | انظر §9 — تُستبدل كلها قبل الإطلاق |

## 9. أصول جاهزة كبدائل مؤقتة

> ⚠️ **تحذيران ملزمان:**
> 1. كل صور `public/images/catalog/` **مختومة بشعار «كيف الضيافة» البيضاوي** (قرارات D163–D165 في `docs/DECISIONS.md:64-66`: «شعار بيضاوي واحد في الوسط/الزاوية»). استخدامها على طيف = عرض علامة منافس. **للتطوير والتخطيط فقط**، وتُستبدل بصور طيف قبل أي نشر عام. يُفضّل وضعها في `src/assets/placeholder/` بمجلد واحد يحذفه حارس قبل الإنتاج (حارس: فشل البناء إن وُجد `placeholder/` في `dist/`).
> 2. الشعارات أدناه **عملاء كيف**. على طيف تُعرض فقط كمربعات تخطيط في التطوير؛ لا تُنشر بأسمائها حتى يسلّم مالك طيف قائمة عملائه الحقيقيين.

### 9.1 أفضل شعارات الشركاء (كلها WebP 400×400 RGBA؛ قياس PIL: صندوق المحتوى الفعلي ونسبة البكسل المعتم ومتوسط الإضاءة)
لا يوجد أي SVG للشركاء — فقط WebP نقطية. الأفضل = شفافية حقيقية (قصّ نظيف) + صندوق محتوى عريض + معروف:
| # | المسار | الكيان | محتوى فعلي | معتم% | إضاءة | ملاحظة |
|---|---|---|---|---|---|---|
| 1 | `public/images/partners/partner-ministry-of-commerce.webp` | وزارة التجارة · المركز السعودي للأعمال | 400×178 | 44 | 238 فاتح | ممتاز على داكن |
| 2 | `public/images/partners/partner-ministry-of-energy.webp` | وزارة الطاقة | 398×143 | 10 | 126 | شفاف نظيف |
| 3 | `public/images/partners/partner-ksau-hs.webp` | جامعة الملك سعود للعلوم الصحية | 400×153 | 38 | 201 | |
| 4 | `public/images/partners/partner-the-ritz-carlton.webp` | ريتز كارلتون | 400×223 | 55 | 239 فاتح | |
| 5 | `public/images/partners/partner-saudi-binladin-group.webp` | مجموعة بن لادن السعودية | 400×208 | 6 | 50 داكن | يحتاج `filter:invert` أو أحادي فاتح على خلفية داكنة |
| 6 | `public/images/partners/partner-binladin-international-holding.webp` | بن لادن الدولية القابضة | 388×148 | 35 | 235 | |
| 7 | `public/images/partners/partner-olayan-group.webp` | مجموعة العليان | 390×358 | 87 | 208 | كتلة شبه مربعة |
| 8 | `public/images/partners/partner-dallah-albaraka.webp` | دلة البركة | 398×279 | 15 | 77 داكن | يحتاج تفتيح |
| 9 | `public/images/partners/partner-schindler.webp` | شندلر | 400×282 | 70 | 172 | |
| 10 | `public/images/partners/partner-schneider-electric.webp` | شنايدر إلكتريك | 308×90 | 5 | 100 | صغير — كبّر بصرياً |
| 11 | `public/images/partners/partner-fuchs-ksa.webp` | فوكس السعودية | 296×266 | 49 | 217 | |
| 12 | `public/images/partners/partner-al-ahli-fc.webp` | النادي الأهلي | 295×400 | 56 | 111 | عمودي |
| 13 | `public/images/partners/partner-damanat.webp` | ضمانات | 400×186 | 46 | 217 | |
| 14 | `public/images/partners/partner-al-afaq-insurance.webp` | الآفاق لوساطة التأمين | 400×248 | 62 | 230 | |
| 15 | `public/images/partners/partner-napco-national.webp` | نابكو الوطنية | 400×330 | 82 | 177 | |
| 16 | `public/images/partners/partner-saudi-emaar.webp` | سعودي إعمار | 400×132 | 33 | 228 | |
| 17 | `public/images/partners/partner-benchmark-strategies.webp` | بنشمارك | 400×158 | 39 | 217 | |
| 18 | `public/images/partners/partner-ajmal-perfumes.webp` | أجمل للعطور | 400×300 | 75 | 220 | |
| 19 | `public/images/partners/partner-stand-expo.webp` | ستاند إكسبو | 400×203 | 50 | 192 | |
| 20 | `public/images/partners/partner-al-guthmi-al-qushmi.webp` | القثمي | 400×157 | 39 | 223 | |
**تجنّب** (خلفية مصمتة RGB أو مربع كامل يكسر الإيقاع): `partner-bahjat-alimtiyaz.webp`, `partner-footprint.webp`, `partner-munera-made.webp`, `partner-sharq-jeddah-association.webp` (RGB 100% معتم)، `partner-360-live.webp`, `partner-emotion-group.webp`, `partner-suzuki-najeeb-auto.webp` (99% معتم = مربع ملوّن)، و`show:false`: `partner-a-h`, `partner-rh-business`, `partner-w-real-estate`.
**عرض موحّد مقترح:** صندوق 120×56، `object-fit:contain`، `filter: grayscale(1) brightness(1.6) contrast(.9)` + `opacity:.7` على الداكن → كل الشعارات بلون واحد (يحل اختلاف الإضاءة 27–250).

### 9.2 أصول العلامة/الشارات (لكيف — للمرجع فقط)
- `public/images/badges/commerce.svg` (33KB) · `sbc.svg` (28KB) · `zatca.svg` (17KB) + نسخ `*-crop.svg` — **شارات جهات حكومية (وزارة التجارة/المركز السعودي للأعمال/ZATCA) صالحة لطيف أيضاً** إن كان مسجلاً، فهي شعارات الجهة لا كيف. أفضل أصل SVG في المستودع.
- `public/images/cutouts/` (480×480 RGBA شفاف، 9–24KB): `dallah-gold.webp`, `dallah-silver.webp`, `cup-emblem.webp`, `cup-faceted.webp`, `cup-porcelain.webp`, `cup-stripes.webp` — **أفضل بدائل لـ«لحظة توقيع» الدلة** (لا ختم كيف ظاهر عليها — تحقّق بصرياً قبل الاستخدام).
- `public/images/links/icon-*.webp` (9 أيقونات قنوات) — نستبدلها بـ SVG inline.
- `public/brand/logo-official.png` (1024×1024)، `icon.svg` (58KB) — شعار كيف: **لا يُستخدم**.

### 9.3 أفضل صور الكتالوج كبدائل مؤقتة (المسار: `public/images/catalog/<file>`؛ الأبعاد والحجم من سجل الكتالوج، متطابقة مع PIL في العينات المفحوصة)
**هيرو (عمودي للجوال / عريض للحاسوب):**
| id | الملف | أبعاد | KB | المحتوى |
|---|---|---|---|---|
| 106 | `keif-aldiafa-qahwajiin-incense-welcome-luxury-hotel-lobby-chandelier.webp` | 675×1200 | 70 | استقبال بالبخور في بهو فندق — هيرو جوال الأصل |
| 116 | `keif-aldiafa-team-five-qahwajiin-black-daglah-golden-dallah-wedding-hall.webp` | 675×1200 | 150 | 5 قهوجيين بدقلة سوداء ودلال ذهبية — زواج |
| 11 | `keif-aldiafa-event-official-vip-reception-hall-saudi-emblem-qahwajiin-incense.webp` | 681×1200 | 122 | استقبال كبار شخصيات بالمباخر |
| 99 | `keif-aldiafa-luxury-majlis-gold-columns-buffet-guests-panoramic.webp` | 1200×509 | 60 | مجلس بانورامي — هيرو حاسوب الأصل |
| 146 | `keif-aldiafa-team-ten-qahwajiin-black-embroidered-daglah-banquet-hall.webp` | 1200×900 | 171 | 10 قهوجيين بدقلة مطرزة |
| 133 | `keif-aldiafa-team-nine-qahwajiin-white-thobe-black-vest-luxury-hall.webp` | 1200×900 | 141 | 9 قهوجيين ثوب أبيض وصديري أسود (أقرب لزي شرقي) |
| 5 | `keif-aldiafa-event-king-salman-chair-history-heritage-tent-four-qahwajiin.webp` | 1200×675 | 96 | 4 قهوجيين في خيمة تراثية |

**الطاقم الرجالي / الأدوار:**
`105` `keif-aldiafa-qahwajiin-incense-and-dallah-majlis-hall-guests-seated.webp` 1200×900 (مجلس) · `143` `keif-aldiafa-team-server-presenting-gold-tray-to-seated-men.webp` 900×1200 (تقديم الصينية) · `128` `keif-aldiafa-team-man-serving-arabic-coffee-cup.webp` 1200×801 (صبّ لضيف بالشماغ) · `126` `keif-aldiafa-team-man-pouring-coffee-from-dallah.webp` 900×1200 · `136` `keif-aldiafa-team-person-serving-golden-dallah-coffee.webp` 900×1200 (ثوب وصديري) · `117` `keif-aldiafa-team-four-male-staff-traditional-dress-standing-indoor.webp` 900×1200 · `145` `keif-aldiafa-team-servers-holding-dallah-in-banquet-hall.webp` 1200×801 · `102` `keif-aldiafa-qahwaji-black-daglah-carrying-tray-dallah-cups-hotel-lobby.webp` 681×1200 · `104` `keif-aldiafa-qahwaji-red-shemagh-saudi-flag-national-pavilion.webp` 900×1200 (شماغ أحمر — وطني).

**الطاقم النسائي (قهوجيات/صبابات):**
`157` `keif-aldiafa-team-two-servers-serving-desserts-and-arabic-coffee.webp` 880×1200 · `119` `keif-aldiafa-team-four-servers-in-white-tulle-dresses-holding-trays.webp` 768×1060 · `114` `keif-aldiafa-team-female-staff-lineup-floral-backdrop.webp` 768×1112 · `158` `keif-aldiafa-team-two-staff-masked-lobby.webp` 880×1200 · `159` `keif-aldiafa-team-two-women-red-uniforms-lobby.webp` 896×1200. (تجنّب `112` — عليه لافتة نصية «الخدمات النسائية» بعلامة كيف.)

**فعاليات رسمية/شركات (tier 1):**
`7` `keif-aldiafa-event-makkah-halal-forum-qahwaji-lounge-coffee-dates.webp` 1200×900 · `13` `keif-aldiafa-event-saudi-national-day-92-carved-watermelon-banquet-hall.webp` 1200×900 (اليوم الوطني) · `12` `keif-aldiafa-event-saudi-electricity-company-anti-corruption-day-qahwajiin-coffee-stand.webp` 720×1178 · `2` `keif-aldiafa-event-hajj-conference-exhibition-vision-2030-qahwaji-jeddah.webp` 900×1200 · `9` `keif-aldiafa-event-ministry-of-media-qahwaji-golden-dallah-booth.webp` 900×1200. ⚠️ هذه تُظهر جهات بعينها (وزارات/شركات) خدمتها كيف — **لا تُستخدم لطيف حتى كبديل منشور**؛ للتخطيط فقط.

**المعدات (تأجير — منتج على خلفية، مربعة 1080×1080 ~40–55KB):**
`185` `keif-aldiafa-equipment-gold-dallah-arabic-coffee-pot.webp` · `205` `keif-aldiafa-equipment-silver-arabic-coffee-pot-dallah.webp` · `197` `keif-aldiafa-equipment-golden-dallah-coffee-pot-product-shot.webp` · `199` `keif-aldiafa-equipment-metal-dallah-coffee-pot-product-display.webp` · `187` `keif-aldiafa-equipment-gold-emblem-porcelain-coffee-cups.webp` · `211` `keif-aldiafa-equipment-white-gold-porcelain-coffee-cups.webp` · `175` `keif-aldiafa-equipment-decorative-gold-pattern-glass-cups-saucer.webp` · `200` `keif-aldiafa-equipment-ornate-gold-accent-tea-glass-with-saucer.webp`. (بعضها بإطار «branded» — تجنّب الملفات التي في اسمها `branded`/`brand-frame`/`with-logo`.)

**أركان وتجهيزات (تأجير معدات المناسبات):**
`97` `keif-aldiafa-golden-backlit-outdoor-coffee-bar-night-dallahs-incense.webp` 900×1200 · `98` `keif-aldiafa-golden-hospitality-counter-saudi-emblem-server-drinks-station.webp` 1200×527 · `216` `keif-aldiafa-offering-bedouin-tent-majlis-sadu-cushions-outdoor-turf-stage.webp` 1200×675 (بيت شعر) · `240` `keif-aldiafa-offering-mini-sadu-tent-station-dallahs-clay-jar-incense-indoor.webp` 1200×900 · `244` `keif-aldiafa-offering-sadu-glass-buffet-booth-guests-self-serve-qahwaji.webp` 1200×900 · `248` `keif-aldiafa-offering-table-with-arabic-coffee-and-sweets.webp` 1200×675 · `238` `keif-aldiafa-offering-golden-hospitality-counter-rooftop-night-string-lights.webp` 900×1200 · `138` `keif-aldiafa-team-qahwaji-mobile-sadu-table-water-cups-hall.webp` 675×1200 (طاولة سدو متنقلة).

**التقديمات (المنيو):**
`237` `keif-aldiafa-offering-golden-dallah-dates-finjan-glass-table-bokeh.webp` 1200×801 (دلة وتمر وفنجان — مرشّح ممتاز لصورة «لحظة») · `224` `keif-aldiafa-offering-decorative-palm-sweets-tray-arrangement.webp` 1200×1200 · `243` `keif-aldiafa-offering-pyramid-of-dates-with-palm-leaves.webp` 918×1200 · `247` `keif-aldiafa-offering-stuffed-dates-platter-pistachio-sesame-chocolate.webp` 900×778 · `234` `keif-aldiafa-offering-gold-platter-assorted-pistachio-baklava.webp` 720×720 · `218` `keif-aldiafa-offering-buffet-dessert-display-glasses-cakes.webp` 1200×540 · `235` `keif-aldiafa-offering-gold-tiered-stands-mini-pizzas-savory-bites-banquet.webp` 900×1200 (190KB — ثقيل) · `107` `keif-aldiafa-server-black-suit-gold-tray-six-glasses-red-tea.webp` 1200×1039 · `232` `keif-aldiafa-offering-glass-tea-on-decorative-tray.webp` 1080×837 · `255` `keif-aldiafa-offering-tray-with-four-cappuccinos.webp` 1172×1200.
تجنّب `109` (بطاقة QR لكيف ظاهرة) و`keif-aldiafa-generic-*-stock*` (39 صورة ستوك، tier 6 — شكل قالبي).

**خدمات فنية (إن قدّمها طيف):** `273` مرآة تصوير 900×1200 · `263` فرقة شعبية 1200×900 (232KB ثقيل) · `62` خطاط 828×928.

### 9.4 بطاقات OG و فيديو
- `public/og/*.webp` (49 × 1200×630، 84–118KB) — **لا تصلح** (عليها اسم كيف و«+500»). المرجع هو التصميم فقط: خلفية خامة + صورة حقيقية + عنوان الصفحة. نولّد بطاقاتنا وقت البناء.
- `public/video/hero-bg.mp4` (240KB) و`public/videos/hero-bg.mp4` (278KB) — نسختان مكررتان؛ لا نستخدمهما.

### 9.5 أمر نسخ مقترح (حين نقرر — خارج نطاق هذه المهمة)
```bash
mkdir -p src/assets/placeholder/{hero,team,equipment,setups,menu,partners}
# مثال: cp /tmp/repos/keif-aldiafa-web/public/images/catalog/keif-aldiafa-team-nine-qahwajiin-white-thobe-black-vest-luxury-hall.webp src/assets/placeholder/hero/
# + حارس CI: grep -r "placeholder/" dist/ && exit 1  (يمنع النشر بها)
```

---
*نهاية التقرير — r3-keif. المصدر: `/tmp/repos/keif-aldiafa-web` (قراءة فقط)، 2026-12-02.*
