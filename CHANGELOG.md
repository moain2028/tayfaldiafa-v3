# Changelog
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
## 2026-12-16 — طلبات أبو سعد (واتساب: 5 صوتيات + 10 صور)
التحليل الكامل في `docs/client/feedback/2026-12-16-abu-saad.md`.
- **حذف اسم المطوّر** («إعداد وتطوير — مؤسسة العباسي تك») من القائمة ☰ والتذييل. ما بقى له أثر في أي صفحة من الـ 74.
- **القائمة ☰ صارت قائمة الموقع كاملة**: «خدمات الضيافة» (طاقم رجالي، طاقم نسائي، الأزياء، ركن الضيافة، الطيب والعود، التقديمات) و«الموقع» (الرئيسية، كل الخدمات، التجهيزات، المناسبات، أعمالنا، مدن الشرقية، من نحن، تواصل، نموذج الطلب)، مع واتساب واتصال فوق.
- **الأزياء مرقّمة بترتيب أبو سعد**: 1 السديري، 2 الدقلة، 3 الثوب مع حزام الإكس، 4 الثوب والشماغ، و3 أزياء نسائية. بطاقات طولية تتوالى بالسحب، مع زر رجالي/نسائي وزر «اطلب هذا الزي» يفتح واتساب برقم الزي. مصدرها واحد لكل الصفحات (`UNIFORM_SETS` في `gallery.ts`).
- **شركاء النجاح**: أضفت «الوطيان للأرضيات الخشبية» (صار عددهم 30). الشعار مأخوذ من حسابهم الرسمي على X.
- **خارج الموقع:** ضبط واتساب الأعمال وتغيير الإيميل فيه يتم من جوال أبو سعد.

## 2026-12-14 — منع عكس الألوان في الوضع الليلي لمتصفح سامسونج
- **المشكلة:** المالك يشوف ألوان الموقع والصور مقلوبة على جواله فقط، وكأنه وضع ليلي أو عكس ألوان. الموقع سليم في كروم العادي وفي وضع كروم الليلي الإجباري (اختبرته بثلاث طرق ولا انعكس).
- **السبب المرجّح:** متصفح سامسونج يعيد تلوين أي موقع يعتبره فاتحاً. وما يتركه إلا إذا لقى في ملف التنسيق قاعدة `prefers-color-scheme`، ووسم `<meta name="color-scheme" content="dark">` وحده ما يكفيه.
- **الحل:** أضفت في `global.css` قاعدتي `@media (prefers-color-scheme: dark/light)` تثبّتان `color-scheme: dark`. شكل الموقع ما تغيّر في أي متصفح.
- **ما تم التحقق منه:** البناء والفحص سليمين (74 صفحة، 0 مشاكل). **لم أختبر على متصفح سامسونج نفسه** لأنه ما يشتغل عندي، والتأكيد النهائي يكون من جوال المالك.

## 2026-12-14 — تصحيح وصف صورة زي حزام الإكس (w289)
- لقطة المالك من المعرض كانت تعرض **النسخة القديمة** من `w289` (قهوجي واحد، إطار من فيديو). الصورة بُدّلت في `71e3d3e` بصورة أوضح لثلاثة قهوجيين، وهي اللي على الموقع الحين (تأكدت من ملف الصورة على tayfaldiafa.com).
- اكتشفت إن النصوص ما كانت موحّدة: `gallery.ts` يقول «حزام المجند» وباقي الموقع يقول «حزام الإكس». وحّدتها كلها على «حزام الإكس الأسود».
- `SOURCES.json`: صحّحت النص البديل (كان «قهوجي…» وصار «ثلاثة قهوجيين…») والمقاس (480×848 صار 840×726) والمصدر. وحدّثت `photo-inventory.md`.

## 2026-12-14 — حزمة حملة Google Ads لطيف الضيافة + تتبع البريد
- **الدراسة:** أحجام بحث حقيقية من Keyword Planner عبر API (المنطقة الشرقية `20989`، العربية): 548 كلمة في `docs/marketing/google-ads/research/keyword-volumes.csv`. أعلى نية حجز: «ضيافة مناسبات» 1,000، «قهوجي» 880، «تاجير خيام الخبر» 880، «قهوجيين الخبر» 590، «قهوجيين الدمام» 480؛ سعر النقرة 4–14 ريال. استُبعدت فخاخ «ركن قهوة» (4,400 بنية ديكور منزلي) و«مباشرين» (3,600 بنية بث مباشر).
- **الهيكل:** 7 حملات بحث (قهوجيين · قهوجيات · تأجير تجهيزات · ضيافة وشركات · مخيمات الشتاء · رمضان 2027-01-25 · العلامة)، 23 مجموعة، 186 كلمة، 23 إعلان متجاوب، قائمة سلبية مشتركة 75 كلمة + سلبيات منع التداخل، 8 روابط أقسام، 8 عبارات، مقتطفان، اتصال، اسم وشعار. كلها **موقوفة**. ميزانية مقترحة 100 ريال/يوم (+15% ضريبة).
- **المولّدات:** `tools/marketing/build_gads_package.py` (المصدر الوحيد للنصوص؛ يفحص حدود Google: عنوان ≤30، وصف ≤90، مسار ≤15، روابط ≤25/35، بلا أرقام هاتف — 0 أخطاء) و`tools/marketing/build_gads_images.py` (53 صورة من الأصول النظيفة بلا علامة مائية: 1200×628 / 1200×1200 / 960×1200).
- **الأدلة:** `docs/marketing/google-ads/` README + 01 إنشاء الحساب (بيانات جاهزة) + 02 الدراسة + 03 الهيكل + 04 التتبع + 05 الإطلاق والتحسين + 06 تعليمات الوكيل (Editor/API)، و`package/` (CSV + campaign.json + ads-preview.md).
- **التتبع في الموقع:** `site/src/lib/ads-config.ts` لمعرفات Google Ads/GA4 العامة (يكفي تعديل ملف واحد ثم push، بلا تغيير في CI)، و`track.ts` يسجّل `mailto:` كـ `email_click` بجانب واتساب والاتصال.
- **ZIP للمالك** (89 ملفاً، 9 ميغا): PDF «ابدأ هنا» 13 صفحة + PDF معاينة الإعلانات 25 صفحة + CSV + JSON + الصور + الشعاران. خالٍ من أي توكن أو كلمة سر.
- **لم يُنفّذ:** إنشاء حساب Google Ads (حساب مدير كيف مرفوض `CREATION_DENIED_INELIGIBLE_MCC`، والمالك اختار حساباً منفصلاً بإيميل طيف). دعوة ربط أُرسلت لحساب كيف بالخطأ ثم أُلغيت فوراً (`CANCELED`)، ولم يتغير في حساب كيف شيء.

## 2026-12-14 — الجولة 15: تذييل الموقع (البنر السفلي) + البريد الرسمي في الموقع
- **طلب المالك:** «البنر الأخير مش متلائم… البريد ما يشوف وصل يضغطه… لا يفيض على الهاتف».
- `Footer.astro`: زرّا (واتساب | الرقم) صارا **3 بطاقات تواصل كاملة العرض قابلة للضغط**: واتساب · اتصال مباشر · البريد الإلكتروني — أيقونة + عنوان صغير + القيمة، ارتفاع 58px لكل بطاقة، والقيمة لا تفيض (`min-width:0` + `overflow-wrap:anywhere`).
- `lib/site.ts`: `SITE.email = info@tayfaldiafa.com` + `mailLink` (mailto بعنوان جاهز). `Icon.astro`: أيقونة `mail`.
- `contact.astro`: بطاقة بريد ثالثة بعرض كامل، H1 «واتساب واتصال وبريد»، ووصف 120 حرفاً.
- JSON-LD (`Base.astro`): `email` في LocalBusiness وContactPoint. `llms.txt`: سطر البريد.
- تتبع: `data-ev="email_footer"` و`email_contact`.
- **الفحص:** البناء 74 صفحة 0 أخطاء، `site_audit.py` 0 مشاكل، بلا فيضان أفقي على 320/360/390/768/1366 (الرئيسية والتواصل).
- **Cloudflare Email Obfuscation أُطفئ** على tayfaldiafa.com: كان يستبدل `mailto:` في كل صفحة بـ `/cdn-cgi/l/email-protection` + سكربت، فيصير الموقع الحي ≠ المستودع ويحتاج JavaScript ليفتح البريد. بعد الإطفاء + مسح الكاش: الموقع الحي مطابق (HTML 74/74 — الفرق الوحيد `/diyafa/azya/` تحويل 301 مقصود؛ CSS/JS 23/23؛ llms.txt وrobots.txt مطابقة). النشر التلقائي `b4341d3` نجح.

## 2026-12-14 — دليل البريد الرسمي
- `docs/guides/email-setup-guide.md` + `.pdf` (8 صفحات): الإعداد كاملاً من Cloudflare إلى الإرسال والرد من Gmail باسم info@، المشاكل الشائعة، الأمان، وتكرار الطريقة لأي دومين أو إيميل ثاني.

## 2026-12-14 — بريد info@ (المرحلة الأولى) + مشغّل صندوق المطوّر كل دقيقة + توكن Cloudflare جديد
- **توكن Cloudflare جديد** (`tayf-full-admin-email-dns-pages-workers`، ينتهي 2027-03-14): Pages، Workers، DNS، إعدادات المنطقة، مسح الكاش — حُدّث سر `CLOUDFLARE_API_TOKEN` في tayfaldiafa-v3 وabu-hassan-v2، وتشغيلا النشر في المستودعين نجحا به.
- **Email Routing مفعّل** على tayfaldiafa.com (MX ×3 + DKIM تلقائياً)، وSPF يشمل Google للإرسال من Gmail، وDMARC `p=none` مضاف (`docs/runbooks/email-info-address.md`).
- **info@tayfaldiafa.com ← tayfaldiafa@gmail.com:** أُضيفت الوجهة وأكّدها المالك، وأُنشئت قاعدة التحويل (مفعّلة).
- **Worker `inbox-trigger`** (`tools/inbox-trigger/`): cron كل دقيقة يفحص صندوقي المطوّر للموقعين ويشغّل `sync-developer-patch.yml` فوراً عند وجود باتش جديد، بدلاً من cron GitHub الذي لم يعمل. اختُبر منطقه محلياً على البيانات الحقيقية.

## 2026-12-14 — ترقية صندوق المطوّر: كل 5 دقائق + فحص أمان + Issue عند الفشل
- `sync-developer-patch.yml`: الجدولة كل 5 دقائق، ومنع التكرار ببصمة SHA-256 في trailer `Inbox-Patch-SHA256` (مع `.sync/applied.txt` القديم)، وفحص أمان يرفض تعديل `.github/workflows/` والتوكنات، وبوابة build + `site_audit.py`، وفتح Issue بالسبب عند أي فشل بدون لمس main أو الموقع.
- نفس النظام بُني واختُبر في `moain2028/abu-hassan-v2` (نجاح، تكرار، رفض).

## 2026-12-14 — العلامة المائية الذهبية 100% + أرشيف الأصول النظيفة (`3f85c48`، `5351e2d`، `128d96f`)
- **باتش المطوّر من الصندوق:** سُحب من `incoming.tayfaldiafa.pages.dev/latest.patch` وطُبّق بـ `git am --3way` (`3f85c48`)، وسُجّلت بصمته `072dacd7…` في `.sync/applied.txt` (`5351e2d`) فلن يُطبّق مرة ثانية.
- **محتوى الباتش:** `tools/media/apply_watermarks.py`، و`tools/media/emblem_gold_master.png` (الشعار الذهبي 1139px)، و`tools/media/watermark-map.json` (موضع العلامة لكل صورة)، وتدقيق المصطلحات السعودية في `gallery.ts`، وقواعد الأصول في `AGENTS.md`.
- **الأرشفة:** 292 صورة أصلية نظيفة في `originals/works/`، مطابقة بايت ببايت للصور قبل العلامة (292/292). المجلد خارج `site/` فلا يدخل البناء ولا يُنشر (`/originals/...` ترجع 404 على الموقع).
- **العلامة المائية:** كل الـ292 صورة عرض في `site/src/assets/photos/works/` عليها الشعار الذهبي بعتامة كاملة على المحور الأفقي الأوسط:
  - صور الأشخاص (119): أسفل الوجوه (`y_frac` 0.82–0.92).
  - صور التجهيزات (168): في المنتصف (`y_frac` 0.52).
  - قصّ هامش ميت في صورة واحدة فقط (`vip-hall-hospitality-team-lineup`).
- **التحقق البصري:** لوحة عيّنة من 12 صورة، ولا وجه مغطّى.
- **الأرقام:** البناء 74 صفحة، 0 أخطاء، 3,052 صورة في خريطة الصور. `site_audit.py`: 0 مشاكل، 0 صور مكررة. 0 روابط مكسورة، 0 صور مكسورة، 0 أخطاء JSON-LD.
- **النشر التلقائي** (`128d96f`) نجح، والموقع الحي مطابق لبناء المستودع: 74/74 HTML، و23/23 CSS/JS، و74/74 صورة عيّنة.
- **إضافة صور جديدة لاحقاً:** ضع الأصل النظيف في `originals/works/` ثم شغّل `python3 tools/media/apply_watermarks.py` (بدون `--init-originals`).

## 2026-12-14 — صندوق المطوّر: مسار من Cloudflare إلى GitHub
- **المشكلة:** المطوّر ما يقدر يرفع على GitHub، فكان ينشر على الموقع مباشرة والمستودع ما يعرف بالتعديل.
- **الحل:** `.github/workflows/sync-developer-patch.yml`. المطوّر يرفع باتش إلى فرع معاينة `incoming` على Cloudflare، وGitHub يلتقطه كل 15 دقيقة: يرفض التوكنات، يطبّق `git am --3way`، يبني، يفحص (`site_audit.py`)، يحفظ في `main`، ثم ينشر الموقع الحي.
- **التجربة الكاملة نجحت:** باتش تجريبي، ثم `a01d13b`، ثم `63e0b37`، ثم نشر production.
- الدليل: `docs/runbooks/developer-inbox.md`.

## 2026-12-14 — التحديث الكامل v7 (`71e3d3e`) + نشر بناء المستودع
### ما تغيّر
- **الشعار:** شعار ذهبي جديد بدون فنجال، ونسخة الكاش `v=6` للشعارات في `brand/`.
- **أيقونات المتصفح v7:** ذهبي حقيقي، وأُضيف `favicon-48.png` و`favicon-96.png`، وكل روابطها في `Base.astro` بـ `?v=7`، ولون `theme_color` في `site.webmanifest` صار `#09080b`.
- **اسم الموقع العربي في نتائج جوجل:** `WebSite.alternateName` صار عربياً فقط (`طيف الضيافة الشرقية`، `طيف الضيافة للضيافة`) بدل الاسم الإنجليزي، و`url` بشرطة أخيرة `https://tayfaldiafa.com/`، وأُضيف `<meta name="application-name" content="طيف الضيافة">`، و«طيف الضيافة» داخل H1 الرئيسية (مخفي بصرياً `sr-only`).
- **صور متعددة بجانب النتيجة:** خاصية `extraImages` في `Base.astro`، والرئيسية تمرّر 6 صور عرض (1200px WebP عبر `getImage`) إلى `LocalBusiness.image`.
- **فيديو الواجهة:** صورة الغلاف صارت خلفية CSS (`image-set` AVIF/WebP) بدل `<img>`، والفيديو عليه `aria-hidden` و`data-nosnippet` حتى لا يدخل في المقتطف.
- **منع فهرسة الملفات المساعدة:** `X-Robots-Tag: noindex` على `/video/*` و`/fx/*` فقط في `_headers` (الصفحات قابلة للفهرسة).
- **الأزياء:** صورة جديدة «الدقلة السوداء المطرّزة بالذهبي» (`black-gold-daglah-exhibition-uniform.webp`)، وتحديث `w289` (زي حزام الإكس) بإطار أوضح.
- **تسميات الجلسات بعد التحقق البصري:** «جلسة سدو مرتفعة» صارت «كنب سدو مرتفع»، و«كراسي/مقاعد VIP بيضاء» صارت «كنب مفرد جلدي أبيض VIP»، وأُضيف «كراسي مؤتمرات بيج VIP» و«كراسي حفلات حمراء بإطار ذهبي» في `equipment.ts`.
- **`Body.astro`:** صور قسم «من نحن» بمقاسات أكبر (360/640/960) وتحميل `eager`.
### الأرقام
- البناء: 74 صفحة، 0 أخطاء، `sitemap-images.xml` بـ 3,052 صورة، وحقوق الصور محقونة في 1,808 WebP و61 JPG.
- `site_audit.py`: 0 مشاكل، 0 صور مكررة. 0 روابط مكسورة، 0 صور مكسورة، 0 أخطاء JSON-LD.
### النشر والمطابقة
- نُشر بناء المستودع مباشرة على Cloudflare Pages (`e297e3d1.tayfaldiafa.pages.dev`، commit `71e3d3e`).
- مقارنة بايت ببايت مع الموقع الحي: 74/74 صفحة HTML، و23/23 ملف CSS/JS، و58/58 صورة عيّنة، وكل الشعارات والأيقونات على الروابط اللي يستخدمها الموقع (`?v=6`/`?v=7`) متطابقة.
- الفرق الوحيد سكربت إحصائيات Cloudflare اللي يضيفه Cloudflare بنفسه. وفيه 4 شعارات قديمة في كاش Cloudflare على الرابط بدون `?v=` (غير مستخدم)، ما انمسحت لأن التوكن بدون صلاحية مسح الكاش.

## 2026-12-14 — تحديث الشعار v4 (`d121aac`، `a492d77`)
- **السبب:** الموقع الحي انرفع من commit غير موجود على GitHub (`c84c794`)، فسُحبت الملفات من الموقع الحي ثم طُبّق باتش `logo-v4-update.patch`.
- 38 ملف شعار/ختم/أيقونة جديدة في `site/public/` و`site/public/brand/`، ونسخة الكاش `v=2` صارت `v=4`.
- الشعار أكبر: الهيدر 54px جوال / 62px كمبيوتر (كان 44/50)، وشريط الهيدر 64px جوال / 74px كمبيوتر (كان 58/66)، والفوتر 76px (كان 56)، وصفحة الروابط 136px (كان 96)، مع `brightness(1.08)` وتوهّج أقوى.

## 2026-12-12 — الجولة 14 (`00f941f`) + إصلاح البناء (`eee9440`)
### حقوق الصور (طبقتان)
- **JSON-LD:** كل `ImageObject` فيه الحقول الستة `creator` و`creditText` و`copyrightNotice` و`license` و`acquireLicensePage` و`contentUrl` عبر `imageObjectLd()` و`IMAGE_RIGHTS` في `site/src/lib/routes.ts`، ومستخدمة في `Base.astro` و`Inner.astro` و`portfolio.astro`.
- **داخل الملف نفسه (XMP/IPTC):** سكربت `site/scripts/embed-image-rights.mjs` (بدون مكتبات) يشتغل بعد البناء ويحقن المؤلف والحقوق ورابط الترخيص في صور الأعمال و`og.jpg`، ويستثني شعارات الشركاء (يطابق فقط أسماء `src/assets/photos/works/`).
- قسم `#image-rights` في `/privacy/` هو صفحة الترخيص اللي تشير لها الطبقتان.
### السيو المحلي للصور
- وصف الصور (alt) في صفحات المدن الـ15 يذكر اسم المدينة في 39–43% منها (أول 10 صور في كل شريط) بخمس صياغات متنوعة (`buildAlt` في `Works.astro` وما يقابلها في Services/Uniforms/Occasions).
- زر «اطلب نفس التجهيز» عبر واتساب 0535412040 داخل نافذة عرض الصور (`lightbox.ts` + `.pswp-wa` في `global.css`).
### أسماء الصور
- أهم 50 صورة صارت بأسماء إنجليزية وصفية بشرطات (الجدول في `docs/media/photo-inventory.md`)، وكل المراجع محدّثة، و`site_audit.py` يقرأ الأسماء الجديدة في `VISUAL_TWIN_GROUPS`.
### الأداء والفهرسة
- `inlineStylesheets: 'never'` في `astro.config.mjs`: CSS المشترك ملفات خارجية تتخزّن في المتصفح بدل تكرارها داخل كل صفحة.
- `/portfolio/`: 48 عنصراً في JSON-LD، و`decoding="async"`، و`content-visibility: auto` على `.shot2`.
- إزالة `<image:title>` (أوقفه جوجل) من `gen-image-sitemap.mjs`.
- `robots.txt` يرحّب صراحة بـ Googlebot وBingbot وOAI-SearchBot وPerplexityBot وClaude-SearchBot.
- `/sharqiya/`: جدول مقارنة للمدن الـ15.
### إصلاح البناء (`eee9440`)
- حُذف `packageManager: pnpm@12.29.0` من `site/package.json` لأنه يتعارض مع pnpm 9 في GitHub Actions.

## 2026-12-12 — الجولتان 12 و13: سيو وفهرسة الصور + النشر الحي (d2e3ff4)

### ما طُبّق (باتش `tayfaldiafa-seo-rounds-12-13.patch` — `8bb65e7` و`45ecf60`)
- `max-image-preview:large` و`max-snippet:-1` في robots/googlebot لكل الصفحات، وأبعاد `og:image:width/height/alt` ووسوم `twitter:*`.
- سكيما `WebPage` + `ImageObject` (`primaryImageOfPage`/`thumbnailUrl`) لكل الصفحات، وإثراء `LocalBusiness`، و`WebSite.name` = «طيف الضيافة» (نظيف بدون حشو).
- الرئيسية: `FAQPage` + `OfferCatalog`. و`/mashroobat/` و`/tajhizat/`: سكيما `Service`.
- عناوين الرئيسية والمدن الـ15 تحتوي «قهوجي وصبابين» بصياغة طبيعية.
- `sitemap-images.xml`: من 8 صفحات/515 صورة إلى 71 صفحة/2,999 صورة متحققة، ومربوطة في `sitemap-index.xml` و`robots.txt`.
- `llms.txt` فيه 26 رابطاً متحققاً.

### المراجعة والتعديل الإضافي (`d2e3ff4`)
- وصف الرئيسية كان 163 حرفاً (يُقص في جوجل) → 141 حرفاً.
- البناء (Node 22): 74 صفحة، 0 أخطاء. `tools/qa/site_audit.py`: 0 مشاكل، 0 صور مكررة داخل الصفحة.

### النشر والفحص الحي
- نُشر `site/dist` يدوياً عبر wrangler إلى Cloudflare Pages `tayfaldiafa` (https://4943334a.tayfaldiafa.pages.dev).
- الفحص الحي: `/` و`/sitemap-index.xml` و`/sitemap-images.xml` (2,999) و`/llms.txt` و`/sharqiya/dammam/` و`/mashroobat/` و`/tajhizat/` و`/diyafa/` و`/portfolio/` و`/sharqiya/khobar/` و`www` كلها 200، والصفحة غير الموجودة ترجع 404 صحيحة.

### معروف / ينتظر المالك
- النشر التلقائي من GitHub Actions يفشل في خطوة «Deploy» لأن المستودع بدون أسرار `CLOUDFLARE_API_TOKEN` و`CLOUDFLARE_ACCOUNT_ID` (البناء نفسه ينجح). الحل: إضافتهما من Settings → Secrets and variables → Actions (بعد تدوير التوكن).

## 2026-12-12 — الجولة 11: تدقيق بصري شامل للمستودعين + أصناف جديدة + ترتيب الفخامة + تدقيق لغوي سعودي + سيو محلي

### الصور (فحص بصري حقيقي عبر لوحات تلامس لكل الصور، لا بالأسماء)
- فُحصت كل صور `tayf-aldiafa-media2/web` (294) و`tayf-aldiafa-media/masters` (139) و17 فيديو/بوستر، ومُطابقة dhash مع صور الموقع لاكتشاف المكرر الخفي.
- **أُضيفت 38 صورة حقيقية جديدة (w254–w295)**: شلالات الإنارة على الفيلا (msg-32727)، مقاعد VIP البيضاء وقت الغروب (msg-32514)، قاعة الولائم الزجاجية (msg-32523)، كراسي المؤتمرات البيضاء (msg-32503/32496)، مقاعد VIP البيج، كراسي شيفاري شفافة وفضية، طاولات كوكتيل (سوداء/ذهبية/بأغطية)، أطقم كنب VIP، جلسات السدو والمباخر النحاسية (msg-32642/32632/32631/32636/32651)، ممر الخزامى النظيف (msg-32153)، ركن الضيافة الذهبي بالسجاد البنفسجي، صواني التمر المحشي بالفستق (msg-30882/30879)، قهوجيات بالزي البيج والأسود، صبّابة منقوع الأعشاب.
- **زي R-44 «الثوب الأبيض مع حزام الإكس الأسود»**: استُخرج إطار حقيقي من فيديو العميل `x-belt-uniform-host-regional-coffee-corners.mp4` (w289) وأُضيف للأزياء.
- **«مناقل فحم» عادت ببطاقة مصوّرة** من الصورة الحقيقية msg-32629 (منقل تراثي بالدلال — w290).
- **حذف النسخ الداخلية المكررة**: أُزيلت 30 نسخة أساسية + 17 نسخة مشروبات كانت تكرر صور works؛ كل خانة في `images.ts` تشير الآن لملف واحد `works/wNNN.webp`.
- **إصلاح التصنيفات**: صورتا الرجال w244/w245 خرجتا من القسم النسائي واستُبدلتا بصور نسائية حقيقية؛ شريط «الطيب والعود» يعرض المباخر والعود فقط (`TEEB_SHOTS`)؛ جلسات السدو والزل نُقلت من «مجالس وطاقم» إلى «تجهيزات وجلسات»؛ `equip-audio` لم يعد سجاداً بلا صوتيات؛ صورة الصقر (msg-32614) لا تُستخدم كمروحة رذاذ.
- **استُعيدت 139 وصفاً مبتوراً** كاملة من SOURCES.json.

### الأولويات والفخامة
- الهيرو والصفوف الأولى: قاعة الزواج بالثريات، مقاعد VIP وقت الغروب، الركن الذهبي، قاعة الولائم الزجاجية، طاقم الدقلة الرمادية، المجلس الخارجي العلوي، الدفايات الهرمية ليلاً، بيت الشعر ببطانة السدو، شلالات الإنارة، ممر الخزامى.
- أُخرجت من الصدارة: القهوة بجانب الفرن، خيمة ملعب السلة (w226)، دفايات موقف السيارات (w060)، المصنع (w112)، الرافعات (w205).
- `object-position` افتراضي 50% 20% لكل صور الأشخاص.
- `/mashroobat/`: تُعرض كل الأصناف (لا «يُعرض 17 من 18»)، أصناف جديدة (مشروبات ترحيبية، عصير أناناس طازج، تمر محشي، معمول، بقلاوة) + قسم «مزايا ركن الضيافة» (الدلة الذكية، السماور النحاسي، عربة الضيافة الملكية، مجسّم نخلة التمر).
- `/tajhizat/`: عدادات التبويبات = البطاقات الفعلية، أسماء تبويبات صريحة، تباين مضمون للتبويب النشط في الوضعين.

### التدقيق اللغوي السعودي
- بشت → الدقلة الشعبية/الرسمية، صديرية → سديري مطرّز، استكانات → بيالات، مضيف/مضيفة → قهوجي/صبّابة، القهوة العربية → السعودية، كاونتر/بوث/كشك/استرتش → منصة/جناح/ركن/أقمشة مشدودة.
- «في الفنجان» للهوت شوكلت → «في أكواب أنيقة»، أناناس → عصير أناناس طازج، قهوة العزاء → «قهوة سعودية (خفيفة الهيل أو سادة حسب عادة أهل العزاء)»، مكيفات صحراوية متنقلة، مراوح رذاذ (تبريد بالضباب)، بظهر خيزران (راتان)، تصحيح أخطاء keywords (زاجاج، سجاز، رايفي، طاولات طاولات، تبري، ولمباخر).

### الأداء والوصول (Lighthouse فعلي، خادم مضغوط Brotli مثل Cloudflare)
- الهيرو يظهر فوراً بلا إعتام (أُزيل fade-in بالشفافية أعلى الشاشة في الرئيسية والصفحات الداخلية).
- أسماء الوصول تطابق النص الظاهر، alt عربي وصفي لكل صورة، ترتيب العناوين في /tajhizat/.
- النتائج: الوصول 100 · الممارسات 100 · السيو 100 في كل الصفحات المقاسة؛ الأداء 94–97 (الرئيسية 95، التقديمات/الخدمات/الكراسي/الدمام 97).
- الفحص الآلي `tools/qa/site_audit.py`: 74 صفحة · 0 تكرار صور داخل الصفحة · 0 مشكلة سيو · 0 رابط مكسور.

### السيو
- محدِّد جغرافي في عناوين وH1 صفحات التجهيزات التسع، و`seo.h1` صار هو H1 الفعلي في صفحات الخدمات والتجهيزات.
- فحص آلي جديد `tools/qa/site_audit.py`: تكرار الصور داخل كل صفحة، طول العنوان/الوصف، H1 واحد، canonical، hreflang ar-SA، og:image، JSON-LD، alt، والروابط المكسورة.

## 2026-12-03 — round 10.1 (fixes + handover docs)
- Women's staff section on /diyafa/ showed a men's photo → real women's photo (`staff-women-2` = two-hostesses-white-uniform-tea-trays).
- «الزي الرسمي بالبشت» text (services + home FAQ) no longer matches the real photos → «الدقلة الشعبية / الثوب الأبيض بالسديري المطرّز».
- `docs/media/photo-inventory.md`: auto-generated list — 39 masters used (with slot), 48 ready but unused, 52 under review (with reasons), repo items not used yet.
- `docs/ONBOARDING.md`: full handover for a new developer/agent — project, forbidden items, how we work with the owner, timeline, stack map, media rules, design/SEO rules, QA commands, what is left.

## 2026-12-03 — round 10 (REAL photos)
- Source: private repo `moain2028/tayf-aldiafa-media` (`masters/` + `catalog/catalog.json`), sparse-cloned to `.media/` (git-ignored).
- 41 real masters placed: every image slot in `lib/images.ts` (staff, events, rukn, dates, teeb, uniforms, equipment, drinks, explore/services tiles) + 12 new real works in `lib/gallery.ts`. Portfolio = 18 real photos with honest captions (SAR, عيد الإنماء, اليوم الوطني, قاعة زواج, بوفيه…).
- Equipment groups no longer share one photo: own real photo for chairs, tables, carpets, heaters, barriers.
- Rules followed: only catalog status «جاهز»; none of the 8 files renamed in the last upload; none of the 52 «للمراجعة» (covered faces, women's faces, old name on signs, drink names to confirm); not the 2 AI-cleaned photos (31752/31755) until the owner decides.
- Map slot → master + Arabic alt: `site/src/assets/photos/SOURCES.json`.
- Checks: 74 pages, 0 broken links/images, 0 console errors, portfolio 2 columns (`/tmp/shots/r10.py` → `tools/qa/r10.py`).
- Not done yet: partner logos (`partners/uniform/`, 24), videos (`video/web/`), OG images (`masters/og/`), per-photo alt text from the catalog in cards.

## 2026-12-03 — round 9.2 (owner: smaller city picker, hero button = order form popup)
- City picker: small popup (330×313) with the 15 cities in 3 columns, no scrolling (`data-pk="grid"`). Occasions keep the list + search (owner: it is long).
- Home hero pill button «تواصل مباشر» (call) → «جهّز طلبك»: opens the order form as a centred popup ON THE SAME PAGE (`#order-pop` in Header, available on every page; `[data-order-open]`). The sheet link «نموذج الطلب» opens it too. Without JS it falls back to /contact/#order. Calling is still available from the header and the floating button.
- One shared `components/OrderForm.astro` (home, /contact/, popup): no more 3 copies of the form + script; submitting also pushes a `whatsapp_click` conversion.
- Checks (`tools/qa/r9d.py`): tap opens popup without leaving the page, city grid 3 columns / 15 items / no scroll, choice saved, send opens WhatsApp with the message and closes the popup, hero still fits the first screen at 360×640 / 375×667 / 390×664 / 414×736, 0 console errors.

## 2026-12-03 — round 9.1 (owner screenshots)
- Nav pill: the rose-gold rim slid sideways with the links when the pill scrolled on phones. Now the rim sits on a fixed `.nav` and only the inner `.nav-in` track scrolls; tighter link padding so all 6 links fit from 360px.
- Order form: phones opened the native full-screen `<select>` list. New `scripts/picker.ts`: each select becomes a rose-gold button opening ONE small centred popup (wine glass, rim, ≤ 62vh, scrollable, current choice highlighted, tolerant Arabic search on the 34 occasions, Esc/backdrop/✕ close). The native select stays hidden in the form, so the WhatsApp message and no-JS users still work. Applied on home + /contact/.
- Checks (`tools/qa/r9c.py`): popup 340×460 centred, choice writes back to the form, search «عرس» → «الزواجات والأعراس», 0 console errors.

## 2026-12-03 — round 9 (owner notes 1–3: clear IA, landing = home structure, luxury hero, sticky filters, cards, contact/links, footer)
- Research first: 9 Drive SEO studies + synthesis (`docs/research/drive-seo/`), UX benchmark (`docs/research/ux-benchmark-r9.md`), Keif code read; IA decision `docs/ia/r9-structure.md` (2 layers: 6 core pages in the bar, search landing pages linked from footer/inner pages).
- Services = ONE clear page `/diyafa/` (sticky scroll-spy: قهوجيين · قهوجيات · ركن · طيب وعود · أزياء). Hidden uniforms page merged as `#azya` (301 `/diyafa/azya/` → `/diyafa/#azya`, out of sitemap). Rukn link removed from التقديمات; home links point to `/diyafa/#…`.
- PageHero: page photo (Ken Burns) behind a smoked-glass card with rose-gold rim + inner frame; H1 = search phrase (`kw()`), short lede, WhatsApp | call in ONE row; kicker hidden when it repeats the breadcrumb; smaller gap.
- Landing pages (city / service / occasion / equipment group) follow the home structure: hero → works → services → uniforms/offerings → occasions → FAQ → related → «اقرأ المزيد» (`ReadMore.astro`, `<details>`, long indexed text at the bottom).
- Filter bar sticky under the header on every list page (`--stick` follows `html.tuck`), live counter, scroll-back on category change.
- 3 card styles: ivory product `.it` (equipment), framed photo + wine banner `.fb` (drinks/occasions/uniforms), portfolio `.shot2` in 2 columns. Flex columns + clamp + button at the bottom = equal heights, no overlap. Grids moved to global `inner.css`.
- Header: desktop = links in the bar beside the logo, no menu button; mobile sheet = 50% width with logo.
- Contact + links: buttons side by side, all accounts @tayfaldiafa (Instagram, Snap, X, TikTok, site, WhatsApp).
- Footer redesigned: brand plate + 2-col CTA + socials, pages / services / 15 cities, legal row, engraved «إعداد وتطوير مؤسسة العباسي تك» plate.
- Client keywords from the WhatsApp chat in equipment titles (إضاءة وعقود إنارة، جلسات، زل وسجاد، مناقل وأعلام).
- Checks: 74 pages built, 0 broken links, 1 H1 per page, 0 duplicate titles, 0 forbidden strings, similarity max 7.0%, sticky bar 60px under 58px header, 2 columns on all list pages, no horizontal overflow 360–1440, 0 console errors (`tools/qa/r9.py`).

## 2026-12-03 — round 8 (owner: "الهيكلية صعبة" — simple Keif-like structure)
- Read Keif's header code: 7 core links, no drawer («لا درج جانبي ولا قائمة — أُزيلت بطلب المالك»); Asoul/Royal Coffee the same.
- Top bar now 6 core pages: الرئيسية · الخدمات · التقديمات · التجهيزات · أعمالنا · تواصل. Cities/occasions removed from the bar (SEO pages, still linked from footer, coverage map and inner pages; every city has ≥13 internal links).
- The full-site menu sheet is gone; the small «⋯» sheet holds only WhatsApp/call, about/form/links/privacy and the Alabbasi Tech credit.
- One catalogue pattern everywhere (`components/inner/Filter.astro` + `Tile.astro`): buttons «الكل · صنف…» + one grid; first visit shows 2 of each category; tap = that category in place; «عرض الكل»; `?c=` deep links (home equipment tiles open /tajhizat/?c=…). Applied to /diyafa/ (16 items in 5 categories), /mashroobat/ (18 in 5), /tajhizat/ (33 items in 9 — no more group-inside-group), /portfolio/, /munasabat/.
- Each tile: zoom photo + name + short line + «اطلب على واتساب» prefilled with the item. ItemList / Service / Menu JSON-LD.
- Names unified: «التقديمات» for drinks, «الخدمات» breadcrumb.
- Images: no new images (owner: structure first) — existing photos reused; generated test images removed from the repo.
- Checks: 75 pages, 0 broken links, 0 duplicate titles, one H1; similarity max 11.9%; QA home 9 viewports + inner pages 76 runs clean; first-screen law 9/9; filter behaviour tested in browser (r8.py).

## 2026-12-03 — M2/M4 round 7 (owner: pages as rich as home, nav, dallah right, scroll cue, drifting strips, partners 3 rows, occasions simpler, credit, SEO/Ads, playbook, video never stalls)
- Home sections became reusable modules (`components/sec/*`: Works, Uniforms, Offerings, Services, Occasions) each with a Keif-style «عرض الكل» button; used on home and every inner page (city pages now read like a local home page).
- Strips drift slowly on their own and can be dragged (`scripts/strip.ts`), sleep off-screen; lightbox ignores loop clones.
- Hero: dallah moved to the right; the divider between «منذ 2017» and «نخدم 15» is now an animated scroll cue (light drop + breathing chevron) linking to the next section.
- Partners: 3 rows (9 phone / 15 desktop) + show all. Orphan equipment chips → photo tiles + button; double-ring tag pills fixed.
- Nav: الرئيسية · الخدمات · التجهيزات · المناسبات · أعمالنا · المدن · تواصل + full-site menu sheet (`<dialog>`).
- New pages: /portfolio (filters + ImageGallery LD), /about, /contact, /privacy. Occasions hub simplified (one tab row + cards, distinct photos via `OCC_IMG`).
- Footer: real links, privacy/about, «إعداد وتطوير مؤسسة العباسي تك» → alabbasi.uk; footer link taps 44px.
- Video never stalls: mp4 out of Git LFS (hosts ship the real file), whole clip fetched into a blob, start on canplaythrough, frozen-clock watchdog, immutable cache. Dropped frames @4× CPU: 0 (390 and 1366).
- Conversion tracking (`scripts/track.ts`): whatsapp_click / call_click with cta_place to dataLayer; GA4/Ads via `site/.env` (see `.env.example`).
- SEO: `docs/seo/keywords.md` (Saudi search spellings, page→keyword map, SERP competitors, indexing + Ads plan); duplication checker `tools/seo/similarity.py` (max 11.9% < 30%); llms.txt lists new pages.
- Docs: `docs/PLAYBOOK.md` (full method for future projects + prompt for a new agent); QA scripts saved in `tools/qa/`.
- Checks: 75 pages, 0 broken links, unique titles ≤60, one H1; QA home 9 viewports + 17 page types × 4 viewports: no overflow, no console errors, no small Arabic text, taps ≥40px; first-screen law holds on 9 viewports.

## 2026-12-03 — M4 start: inner pages (71 pages total, 69 in sitemap)
- New URL scheme (lib/routes.ts): `/sharqiya/{city}/` ×15 · `/diyafa/{service}/` ×5 · `/tajhizat/{group}/` ×9 · `/munasabat/{occasion}/` ×34 · hubs `/sharqiya/` `/diyafa/` `/tajhizat/` `/munasabat/` · `/mashroobat/` · `/links/` (QR, noindex) · 404.
- Shared shell `layouts/Inner.astro` + `styles/inner.css`; components PageHero (breadcrumb, H1, direct answer, facts, WhatsApp/call), HubHero, Faq, CtaBand, CoastMap.
- City pages explain the place (doorway-safe): unique local text, districts, venues, common occasions, city FAQ, nearby cities, detailed coast map (Natural Earth 1:10m + Bahrain/Qatar) with real haversine distance from Dammam.
- SEO: per-page title ≤60 / description / canonical / hreflang ar-SA / OG image from the page photo; JSON-LD BreadcrumbList + Service + FAQPage (+ ItemList on the cities hub); sitemap excludes /links and 404; llms.txt lists the hubs.
- Every page's WhatsApp message is prefilled with its topic + «رجال / نساء».
- Header nav, footer, home cards/chips now link to the real pages (no more #anchors).
- Checks: 0 broken internal links across 71 pages, unique titles, one H1 each, valid JSON-LD; QA 320/390/768/1440 on 9 page types + home 9 viewports: no overflow, no console errors, no small Arabic text, taps ≥40px; hero first-screen law still holds.

## 2026-12-03 — M2 round 6 (owner: hero must fit the first phone screen, velvet pill, dallah stutter, richer map)
- Hero "law": the whole opening (card + city pill + buttons + numbers) fits the first screen with no scroll — proof bottom 552/568 (320×568), 630/664 (390×664), 731/768 (1366×768); Keif ends ~683 on 390×664. Sizes derive from vw and svh, header 104px reserved.
- Wider realistic glass card (440px mobile, 860px desktop); dallah smaller and in the corner, breaking out of the top edge; lede + 3 points now shown on mobile; entrance motion + glass sweep.
- Top chip removed → wine-velvet pill under the card: brushed rose-gold rim, velvet noise, rolling city groups, embedded metal «تواصل مباشر» button (tel).
- Dallah stutter — causes: rVFC loop on a hidden decoder video, single-keyframe High-profile encode at 440×1264 (not /16), drop-shadow filter on the animating canvas, smoke/sparks behind backdrop-filter glass. Fix: re-encode 448×1280 H.264 Main L3.0 GOP 24 (209 KB), rAF loop uploading only on new frames, low-power WebGL, pause offscreen/hidden, start after load, effects moved in front of the glass. Dropped frames @4× CPU: 128→0 (390), 149→4 (1366).
- Map: inner region borders, self-drawing rose-gold coastline, Eastern Province rises then breathes, radar sweep around Dammam, spring pin drop-in, desert hillshade pre-rendered with the fill baked in (1.6 KB, `tools/map/build_relief.py`) instead of a live SVG lighting filter (that filter cost ~25% fps on phones). Map in view @4× CPU: 54 fps vs 59 with it hidden (390).
- QA 320→1920: no horizontal scroll, no console errors, no small Arabic text, taps ≥40px.

## 2026-12-03 — M2 round 4 (repo deep-dive + owner screenshots)
- Re-read the 5 repos' code; reuse matrix in `docs/research/repos/05-reuse-matrix.md`.
- Type: Keif trio — Amiri 700 headings, Noto Naskh Arabic VF body, Marcellus latin/numerals (Plex removed).
- Map: real two-level map from Natural Earth admin-1 — Kingdom with 13 regions + lit Eastern Province + lens; coast detail with sand land, deep sea, depth lines, arcs from Dammam (`tools/map/build_maps.py` → `src/lib/maps.ts`).
- Desktop/laptop hero: wide centred glass card (940px), dallah column breaks out, wordmark/H1/lede/points column; tablet scale step.
- Unified card system site-wide: `.fcard` (inset frame + wine banner) for who/works/uniforms, `.pcard` (framed tile) for offerings/services/roles; desktop services: الطاقم + الأركان share one row.
- Incense smoke layers (Diafat-al-Kaif2), live nav highlight (QuickNav), 44px hit areas, llms.txt, `_headers`.
- QA: 320/360/390/412/768/1024/1366×768/1440 — no overflow, no console errors.

## 2026-12-03 — M2 round 5 (owner: lightbox breaks on desktop, map like Diafat al-Kaif, fonts on all screens)
- Image viewer → PhotoSwipe v5 (MIT): image always fully visible on every viewport (paddingFn reserves top bar + caption + thumbs), zoom from the tapped card and back, pinch / double-tap / wheel zoom, swipe, keyboard, focus trap; JS lazy-loaded on first intent.
- Map → one complete Kingdom map (Natural Earth admin-1, same window as Diafat al-Kaif), no frame or crop: Eastern Province lit, arcs from Dammam, labels in two columns with leader lines, tap a city to light it.
- Type → Keif trio (Amiri 700 / Noto Naskh VF / Marcellus) + fluid rem/vw scale (WCAG 1.4.4 safe); Arabic never below ~12.8px on 320px; light weights removed.
- Removed `content-visibility: auto` on sections: it delayed painting of the map/sections on desktop while scrolling.
- QA 320/360/390/412/768/1024/1366/1440/1920: no overflow, no console errors, no small Arabic text, tap targets ≥40px.

## 2026-12-03 — M2 round 3 (owner voice note + 8 references)
- Header: brand bar flush to the page top (rounded bottom only) + separate floating nav pill; brushed rose-gold rims; metal buttons (bevel/specular/inner shadow); nav tucks on scroll down.
- Fixed the gap above the chip: the skip link was taking 48px of layout (Tailwind `sr-only` was not generated) — now an explicit `.sr-only`/`.skip`.
- Chip: smoked glass + 1px bronze rim + glowing #FFAA2B dot with ping + slow metal sheen.
- Hero card: ONE frosted smoked glass (single tint, no split), 1.5px metal rim, top-left specular, etched sadu band, smaller/higher/shorter (78vw ≤ 304px); dallah breaks out above/right while the cup sits centred inside; wordmark + tagline in the same glass; subtle 3D tilt on pointer; new realistic fire/embers background.
- Stats Keif-style: Amiri word over Marcellus numeral, count-up; removed the "+".
- «أين نخدم»: real Natural Earth 1:10m Eastern Province map (`tools/map/build_east_map.py` → `src/lib/eastMap.ts`), real city coordinates, animated glowing arcs from Dammam to 14 cities, travelling light, pulsing hub, KSA inset, tap a city to light its route.
- New ivory showroom: «استكشف خدماتنا» (3 tall cards, inset frame, wine banners) + «خدماتنا» 2×2 cream product cards with window-light gobo.
- Lightbox for every gallery image: swipe, pinch/double-tap/wheel zoom, pan, keyboard, thumbnails, counter; tap-press feedback + zoom badge.
- Fonts: Marcellus + Amiri Bold (OFL, subset WOFF2, 10KB + 30KB).
- QA: no horizontal overflow and no console errors at 320/360/390/1440.

## 2026-12-02 — M2 assets
- Brand kit (seal + Thuluth wordmark vectors, favicons, lockups), dallah video 165KB stacked-alpha, 12 placeholder photos, 20 placeholder partner logos, WOFF2 fonts, full content data (tsc clean), repo analyses r1–r4, Saudi hospitality reference.

## [Unreleased]
### Added
- `docs/research/01-master-study-structure-seo-ux-tech.md`: الدراسة الشاملة (منافسون، معايير Google، الرئيسية المدروسة، قوالب، تقنية، قائمة قبول، خطة P0–P10).
- `docs/research/reference-sites/diyafat-alkaif-preview/`: لقطات وأقسام وقياسات موقع المالك التجريبي.
- `docs/research/market/competitor-onpage-raw.txt`: بنية 9 منافسين محليين.
- `docs/research/reference-sites/00-keif-structure-luxury-analysis.md`: تشريح كيف/أصول/القهوة الملكية (الأقسام، الفخامة، العيوب، الأداء) + الهيكلية المقترحة وخريطة الصفحات لطيف الضيافة.
- `docs/research/reference-sites/*/screens/` لوحات لقطات حقيقية · `dom-sections-mobile.json` · `load-metrics.json`.
- `tools/research/shot_viewports.py` (تصوير شاشة شاشة بتمرير حقيقي) · `shot_metrics.py` (قياسات تحميل).
- `docs/client/originals/`: كل مواد العميل الأصلية حرفياً (تصدير واتساب، تحليلات Gemini/Claude السابقة، جلسة التصميم مع Gemini) + `MANIFEST.md` ببصمات SHA-256.
- `docs/client/transcripts/`: تفريغ 123 تسجيلاً بثلاثة محرّكات (Scribe/Whisper/Gemini) + مصالحة بنموذج قوي + `conversation-unified.md` (المحادثة كاملة زمنياً).
- `docs/client/analysis/00–05`: الأدلة البصرية، سجل المتطلبات، الحقائق والقرارات والالتزامات والأسئلة، تدقيق التحليلات السابقة، تدقيق الاتجاه البصري، الموجز التنفيذي.
- `tools/ingest/`: `inventory.py` · `transcribe.py` · `merge.py` · `reconcile.py`.
- `tools/agents/llm.py`: استدعاء نموذج مباشر بالبث للتقارير الطويلة (يتجاوز قطع البروكسي بعد 180ث صمت).
- هيكلة التوثيق من cortex-memory kit v0.3: AGENTS/STATUS/LESSONS/CHANGELOG/CONTRIBUTING/SECURITY + قوالب adr/requirements/design/runbooks/postmortems.
- `tools/hooks/pre-commit`: يمنع رفع المفاتيح والتوكنات وملفات `.env`.
- `tools/agents/tasks/TEMPLATE.md`: قالب موحّد لمهام الوكلاء الفرعيين.
- `tools/agents/run-parallel.sh`: حتى 4 وكلاء متوازين عبر بروكسي النماذج، بقاعدة بيانات مستقلة لكل وكيل.
### Removed
- محتوى المستودع السابق (بداية نظيفة).
