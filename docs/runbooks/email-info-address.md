# البريد info@tayfaldiafa.com (Cloudflare Email Routing)

> الدليل الكامل للمالك خطوة بخطوة: `docs/guides/email-setup-guide.md` (و PDF بجانبه).

## الحالة (2026-12-14)
| البند | الحالة |
|---|---|
| Email Routing على tayfaldiafa.com | **مفعّل** (`status: ready`) عبر API |
| MX ×3 (`route1/2/3.mx.cloudflare.net`) + DKIM `cf2024-1._domainkey` | أضافها Cloudflare تلقائياً — تظهر في DNS العام |
| SPF | `v=spf1 include:_spf.mx.cloudflare.net include:_spf.google.com ~all` (Google مضاف للإرسال من Gmail) |
| DMARC | `_dmarc` → `v=DMARC1; p=none; rua=mailto:info@tayfaldiafa.com` |
| إيميل الوجهة `tayfaldiafa@gmail.com` | **مؤكَّد** (2026-12-14 11:14 UTC) |
| قاعدة `info@tayfaldiafa.com` → `tayfaldiafa@gmail.com` | **مفعّلة** (forward) — باقي اختبار وصول فعلي من إيميل خارجي + إعداد «Send mail as» في Gmail |

## الإكمال (دقيقتان من لوحة Cloudflare)
1. tayfaldiafa.com ← Email ← Email Routing ← **Routing rules** ← Create address
2. Custom address: `info` — Action: Send to an email — Destination: Gmail المالك
3. تأكيد رسالة Cloudflare في Gmail (Verify)
4. اختبار: أرسل من إيميل آخر إلى info@ ويجب أن تصل Gmail

أو بالـ API بتوكن فيه `Email Routing Rules: Edit` (Zone) و`Email Routing Addresses: Edit` (Account):
```bash
curl -X POST .../accounts/$ACC/email/routing/addresses -d '{"email":"OWNER@gmail.com"}'
curl -X POST .../zones/$ZONE/email/routing/rules -d '{"name":"info","enabled":true,
  "matchers":[{"type":"literal","field":"to","value":"info@tayfaldiafa.com"}],
  "actions":[{"type":"forward","value":["OWNER@gmail.com"]}]}'
```

## الإرسال باسم info@ من Gmail
**الحالة 2026-12-14:** مُعدّ ومؤكَّد في tayfaldiafa@gmail.com. اختبار SMTP: رسالة من `طيف الضيافة <info@tayfaldiafa.com>` أُرسلت بنجاح وظهرت في «المرسل» بالعنوان الرسمي. (رسالة من info@ إلى info@ نفسها لا تظهر في الوارد: Gmail يُسقط النسخة المحوّلة لرسائلك أنت — هذا طبيعي؛ الاختبار الصحيح من إيميل خارجي.)
كلمة مرور التطبيق لا تُحفظ في المستودع؛ يُنصح المالك بتدويرها لأنها كُتبت في المحادثة.

Gmail ← Settings ← Accounts ← Send mail as ← Add: `طيف الضيافة` / `info@tayfaldiafa.com` (بدون Treat as alias)
← SMTP `smtp.gmail.com:587` TLS، المستخدم = Gmail، كلمة المرور = App Password (يتطلب التحقق بخطوتين).

## تحقق
```bash
dig +short MX tayfaldiafa.com; dig +short TXT tayfaldiafa.com; dig +short TXT _dmarc.tayfaldiafa.com
```

## التوكنات (2026-12-14) — لا تُكتب القيم هنا
- `tayfaldiafa-full-access` (`cfut_0HZk…`): فيه Email Routing Rules/Addresses + DNS، **لكن بلا Cloudflare Pages فعلياً** (طلب Pages يرجع Authentication error) — لا يصلح للنشر حالياً.
- سر `CLOUDFLARE_API_TOKEN` في tayfaldiafa-v3 = التوكن `cfut_ERtT…` (Pages Edit) لأن `cfut_G6GH…` صار Invalid (حُذف).
