# دليل النشر والمزامنة والتوكنات — طيف الضيافة
> متى تستخدمه: قبل أي نشر، أو إذا شككت إن الموقع الحي مختلف عن المستودع، أو عند تجديد التوكنات.

## 1) القاعدة الذهبية
**المستودع هو المصدر الوحيد.** لا تنشر على Cloudflare إلا من commit مرفوع على `main` في GitHub. إذا عدّل أحد على الموقع مباشرة، ارفع تعديله للمستودع أولاً.

## 2) إنشاء التوكنات (روابط جاهزة)
### Cloudflare — نشر + مسح الكاش
افتح الرابط وأنت مسجّل الدخول في Cloudflare:
```
https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22page%22%2C%22type%22%3A%22edit%22%7D%2C%7B%22key%22%3A%22cache%22%2C%22type%22%3A%22purge%22%7D%2C%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%5D&accountId=b410d19ebfba6e1b7b556d6ea2e1b23e&zoneId=all&name=tayfaldiafa-deploy-and-purge
```
يجب أن تظهر 3 صلاحيات بالضبط:
| النوع | الصلاحية | المستوى |
|---|---|---|
| Account | Cloudflare Pages | Edit |
| Zone | Cache Purge | Purge |
| Zone | Zone | Read |
- في **Zone Resources** اختر: Specific zone ← `tayfaldiafa.com`.
- إذا نقصت صلاحية (Cloudflare يحذف الصلاحية اللي ما يتعرّف عليها بدون تنبيه)، أضفها يدوياً بزر «+ Add more».
- اضغط Continue to summary ← Create Token ← انسخ التوكن (يظهر مرة واحدة).

### GitHub — رفع الكود وتعديل الـ workflow
```
https://github.com/settings/tokens/new?scopes=repo,workflow&description=tayfaldiafa-v3-deploy
```
الصلاحيات المختارة تلقائياً: `repo` و`workflow`. اختر مدة انتهاء (مثلاً 90 يوماً) ثم Generate token.

### بعد إنشاء التوكنات الجديدة
1. احذف القديمة: Cloudflare ← My Profile ← API Tokens ← Roll/Delete، وGitHub ← Settings ← Developer settings ← Personal access tokens ← Delete.
2. أضف أسرار النشر التلقائي من هنا: `https://github.com/moain2028/tayfaldiafa-v3/settings/secrets/actions/new`
   - `CLOUDFLARE_API_TOKEN` = توكن Cloudflare الجديد
   - `CLOUDFLARE_ACCOUNT_ID` = `b410d19ebfba6e1b7b556d6ea2e1b23e`
3. بعدها كل `git push` إلى `main` يبني الموقع وينشره تلقائياً (`.github/workflows/deploy-cloudflare-pages.yml`).

## 3) النشر اليدوي (إذا تعطّل التلقائي)
```bash
cd site && pnpm install --frozen-lockfile && pnpm build
python3 ../tools/qa/site_audit.py dist        # لازم problems=0
cd .. && CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=b410d19ebfba6e1b7b556d6ea2e1b23e \
  npx wrangler pages deploy site/dist --project-name=tayfaldiafa --branch=main --commit-hash=$(git rev-parse --short HEAD)
```

## 4) مسح الكاش بعد تغيير شعار أو أيقونة
- الأفضل: ارفع رقم `?v=` في كل المراجع (`Base.astro`، `Header.astro`، `Footer.astro`، `links.astro`، `site.webmanifest`).
- وإذا لزم مسح الكاش (يحتاج صلاحية Cache Purge):
```bash
ZONE=$(curl -s -H "Authorization: Bearer $CF" "https://api.cloudflare.com/client/v4/zones?name=tayfaldiafa.com" | jq -r '.result[0].id')
curl -X POST -H "Authorization: Bearer $CF" -H "Content-Type: application/json" \
  "https://api.cloudflare.com/client/v4/zones/$ZONE/purge_cache" --data '{"purge_everything":true}'
```

## 5) التحقق إن الموقع الحي = المستودع
بعد كل نشر قارن **بايت ببايت** بين `site/dist` والموقع الحي:
1. كل صفحات HTML (احذف من الرد الحي سكربت `static.cloudflareinsights.com` قبل المقارنة، لأن Cloudflare يضيفه).
2. كل ملفات `_astro/*.css` و`*.js`.
3. الملفات الثابتة: الشعارات والأيقونات (بنفس `?v=` اللي في الصفحات)، `robots.txt`، `llms.txt`، خرائط الموقع، `og.jpg`.
4. عيّنة صور من `_astro/`.
5. الهيدرز: `curl -sI https://tayfaldiafa.com/video/dallah-pour.mp4` فيه `x-robots-tag: noindex`، والرئيسية بدونه.
6. أكواد 200: `/` `/privacy/` `/portfolio/` `/sharqiya/` `/sharqiya/dammam/` `/robots.txt` `/sitemap-index.xml` `/sitemap-images.xml` `/llms.txt`.

آخر مطابقة كاملة: 2026-12-14 على `71e3d3e` (74/74 HTML، 23/23 CSS/JS، 58/58 صورة).

## سجل
- 2026-12-14: توكن Cloudflare جديد (Pages Edit + Cache Purge + Zone Read) وتوكن GitHub جديد (repo + workflow). أُضيف السرّان `CLOUDFLARE_API_TOKEN` و`CLOUDFLARE_ACCOUNT_ID` في GitHub Actions، ومُسح كاش Cloudflare بالكامل (`purge_everything`)، وصار النشر التلقائي يعمل مع كل push.

## إعداد Cloudflare يمس المطابقة (2026-12-14)
- `Email Address Obfuscation` = **off** على tayfaldiafa.com (وإلا تتغير كل صفحة فيها `mailto:`).
- Cloudflare يحقن سكربت Web Analytics ويضيف سطراً قبل `</body>` — تجاهلهما في المقارنة.
- صفحات `_redirects` (مثل `/diyafa/azya/`) ترجع 301 على الحي، فلا تُقارن.
