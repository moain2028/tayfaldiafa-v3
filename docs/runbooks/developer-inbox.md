# صندوق المطوّر — للمطوّر اللي ما يقدر يرفع على GitHub
> الفكرة: المطوّر يرسل تعديلاته كملف باتش إلى **صندوق** على Cloudflare (فرع معاينة اسمه `incoming`، **مو الموقع الحي**).
> GitHub يفحص الصندوق كل 5 دقائق، يطبّق الباتش، يبني ويفحص، يحفظه في المستودع، ثم ينشر الموقع الحي من المستودع.
> النتيجة: المستودع والموقع الحي يبقون متطابقين دائماً، وما يضيع أي تعديل.

## المسار
```
المطوّر ──(wrangler --branch=incoming)──> incoming.tayfaldiafa.pages.dev/latest.patch
                                                │  كل 5 دقائق
                                                ▼
        GitHub Actions: sync-developer-patch.yml
          1) يرفض الباتش إذا فيه توكن
          2) git am --3way (إذا فيه تعارض يتوقف ولا يلمس شيئاً)
          3) pnpm build (لازم 0 أخطاء)
          4) site_audit.py (لازم problems=0)
          5) يحفظ في main على GitHub
          6) ينشر الموقع الحي tayfaldiafa.com من المستودع
```
إذا فشلت أي خطوة: **لا شيء يتغيّر** لا في المستودع ولا في الموقع، ويوصل إيميل لصاحب المستودع.

## خطوات المطوّر (كل مرة)
```bash
# 1) أول مرة فقط: نسخة من المستودع (عام، القراءة متاحة بدون صلاحية)
git clone https://github.com/moain2028/tayfaldiafa-v3.git && cd tayfaldiafa-v3

# 2) قبل أي شغل: خذ آخر نسخة (هذا يحذف تلقائياً تعديلاتك اللي سبق تطبيقها)
git pull --rebase origin main

# 3) عدّل، ثم اختبر محلياً
cd site && pnpm install && pnpm build && cd ..
python3 tools/qa/site_audit.py site/dist      # لازم problems=0

# 4) سجّل التعديل بـ commit واضح
git add <الملفات> && git commit -m "وصف واضح للتعديل"

# 5) جهّز الباتش وارفعه للصندوق (مو للموقع الحي)
mkdir -p /tmp/inbox && git format-patch origin/main --stdout > /tmp/inbox/latest.patch
CLOUDFLARE_API_TOKEN=<توكنك> CLOUDFLARE_ACCOUNT_ID=b410d19ebfba6e1b7b556d6ea2e1b23e \
  npx wrangler pages deploy /tmp/inbox --project-name=tayfaldiafa --branch=incoming
```
- **لازم `--branch=incoming`**. بدونه ينشر على الموقع الحي، وأول تحديث بعده يمسح تعديلك.
- لا تكتب أي توكن داخل الكود (الباتش يُرفض تلقائياً).
- بعد 5–10 دقائق تأكد من النتيجة هنا: https://github.com/moain2028/tayfaldiafa-v3/actions/workflows/sync-developer-patch.yml
  - ✅ أخضر: التعديل صار في المستودع وعلى الموقع الحي.
  - ❌ أحمر بسبب «تعارض»: نفّذ الخطوة 2 ثم 5 من جديد.

## لصاحب المستودع
- تشغيل فوري بدل انتظار 5 دقائق: Actions ← «Sync developer patch» ← Run workflow (وتقدر تحط رابط باتش آخر في الخانة).
- سجل كل باتش طُبّق (البصمة + الوقت + الـ commit): `.sync/applied.txt`. نفس الباتش ما يُطبّق مرتين.
- الملف: `.github/workflows/sync-developer-patch.yml`.
- **توكن المطوّر:** أعطه توكن Cloudflare منفصل بصلاحية `Cloudflare Pages › Edit` فقط (بدون Cache Purge وبدون GitHub)، حتى تقدر تلغيه لحاله. ملاحظة: Cloudflare ما يسمح بحصر التوكن على فرع معيّن، فالمطوّر تقنياً يقدر ينشر على الموقع الحي إذا نسي `--branch=incoming`؛ الحماية هنا الالتزام بالخطوات، وأي نشر مباشر يُمسح مع أول تحديث من المستودع.

## سجل
- 2026-12-14: أُنشئ الصندوق وجُرّب كاملاً: باتش تجريبي رُفع لـ `incoming` ← طُبّق تلقائياً (`a01d13b`) ← حُفظ (`63e0b37`) ← نُشر على الموقع الحي بنجاح.

## ترقية 2026-12-14 (نفس تصميم abu-hassan-v2)
- الجدولة كل **5 دقائق** (أقل حد في GitHub) بدل 15.
- **منع التكرار:** بصمة SHA-256 في trailer `Inbox-Patch-SHA256` داخل commit الباتش (مع قراءة `.sync/applied.txt` القديم).
- **فحص أمان قبل التطبيق:** يرفض أي باتش يعدّل `.github/workflows/` أو فيه توكن/سر.
- **البوابة:** `git am --3way` ← `pnpm build` ← `site_audit.py` (problems=0) ← push إلى main ← نشر tayfaldiafa.com.
- **أي فشل:** main والموقع لا يُلمسان، ويُفتح Issue بعنوان «[inbox] فشل تطبيق باتش <بصمة>» فيه السبب والسجل (يوصلك إيميل من GitHub). نفس الباتش الفاشل ما يُعاد إلا بباتش جديد أو Run workflow مع force.

## المشغّل كل دقيقة (Cloudflare Worker `inbox-trigger`) — 2026-12-14
GitHub cron (`*/5`) لم يعمل ولا مرة في المستودعين، فأضفنا مشغّلاً على Cloudflare:
- الكود: `tools/inbox-trigger/worker.js` + `wrangler.toml` (cron `* * * * *`، بدون رابط عام `workers_dev=false`).
- كل دقيقة لكل مستودع (tayfaldiafa-v3 + abu-hassan-v2): يجلب `latest.patch` ← يحسب SHA-256 ←
  يتخطّى إن كان مطبّقاً (trailer في آخر 50 commit أو `.sync/applied.txt`) أو فشل سابقاً (Issue) أو فيه تشغيل جارٍ ←
  وإلا يرسل `workflow_dispatch` لـ `sync-developer-patch.yml`. **لا يلمس main بنفسه**؛ كل الفحص والتطبيق في GitHub.
- السر الوحيد `GH_TOKEN` (PAT repo+workflow) محفوظ كسر Worker، لا في المستودع.
- نشر/تحديث: `cd tools/inbox-trigger && CLOUDFLARE_API_TOKEN=… CLOUDFLARE_ACCOUNT_ID=… npx wrangler@4 deploy`
- تغيير التوكن: `printf '%s' "$NEW_PAT" | npx wrangler@4 secret put GH_TOKEN`
- اختبار محلي: ضع `GH_TOKEN=…` في `.dev.vars` (متجاهل في git) ← `npx wrangler@4 dev --test-scheduled` ← `curl localhost:8787/__scheduled`
  النتيجة المسجّلة 2026-12-14: `tayfaldiafa-v3: applied 072dacd7f76c | abu-hassan-v2: empty` ✅
- **انتبه:** PAT ينتهي 2027-01-13 — جدّده وحدّث سر الـ Worker وإلا يتوقف المشغّل بصمت.
