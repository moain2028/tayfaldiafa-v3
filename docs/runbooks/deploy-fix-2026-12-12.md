# إصلاح النشر التلقائي (2026-12-12)

## المشكلة
كل عمليات النشر إلى Cloudflare Pages فشلت منذ 2026-12-10 (آخر 8 تشغيلات = failure)، لذلك **الموقع الحي tayfaldiafa.com ما زال على نسخة قديمة** ولا يحتوي تعديلات الجولة 11.

السبب: ملف `.github/workflows/deploy-cloudflare-pages.yml` يستخدم `npm` و`site/package-lock.json`، والمشروع يستخدم **pnpm** وملف `site/pnpm-lock.yaml`. خطوة `Setup Node.js 22` تفشل بالخطأ:
`Some specified paths were not resolved, unable to cache dependencies.`

## الحل
استبدلوا محتوى `.github/workflows/deploy-cloudflare-pages.yml` بمحتوى الملف الجاهز
`docs/runbooks/deploy-cloudflare-pages.FIXED.yml` (يضيف pnpm 9، ويستخدم pnpm-lock.yaml، و`pnpm install --frozen-lockfile` و`pnpm build`، ومهلة 30 دقيقة).

> الوكيل لا يستطيع تعديل ملفات workflows لأن تطبيق GitHub المرتبط لا يملك صلاحية `workflows`. التعديل يتم يدوياً من واجهة GitHub (Edit file → لصق → Commit) أو بمنح الصلاحية.

بعد الحفظ سيعمل النشر تلقائياً. تأكدوا أن السرّين `CLOUDFLARE_API_TOKEN` و`CLOUDFLARE_ACCOUNT_ID` موجودان في Settings → Secrets → Actions.
