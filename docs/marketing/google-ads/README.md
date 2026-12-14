# حملة Google Ads — طيف الضيافة (حزمة جاهزة للتنفيذ)

> أُعدّت 2026-12-14. كل الأرقام من Google Keyword Planner (المنطقة الشرقية، العربية) سُحبت عبر Google Ads API.
> كل الحملات تُنشأ **موقوفة (Paused)** ولا يُصرف ريال قبل مراجعة المالك.

## ابدأ من هنا (بالترتيب)
| # | الملف | لمن | المحتوى |
|---|---|---|---|
| 1 | [01-account-setup.md](01-account-setup.md) | المالك | إنشاء حساب Google Ads لطيف خطوة بخطوة + كل البيانات جاهزة للنسخ |
| 2 | [02-research.md](02-research.md) | الكل | دراسة السوق والكلمات والمنافسين والقرارات المبنية عليها |
| 3 | [03-campaign-structure.md](03-campaign-structure.md) | الكل | 7 حملات، 23 مجموعة، 186 كلمة، الميزانيات والمزايدة والجدولة |
| 4 | [04-tracking.md](04-tracking.md) | الوكيل/المطور | التحويلات (واتساب/اتصال/بريد) وربطها بالموقع |
| 5 | [05-launch-and-optimization.md](05-launch-and-optimization.md) | الكل | قائمة الإطلاق + خطة أول 30 يوماً + مؤشرات النجاح |
| 6 | [06-agent-handoff.md](06-agent-handoff.md) | الوكيل المنفّذ | كيف يُدخل الحملة (Editor أو API) بالترتيب، وما لا يُلمس |

## ملفات الحزمة
- `package/` — مولّد من `tools/marketing/build_gads_package.py` (المصدر الوحيد للنصوص):
  `1-campaigns.csv` … `10-call-and-business.csv` + `campaign.json` (للـ API) + `ads-preview.md` (معاينة مقروءة) + `validation-report.txt`.
- `research/keyword-volumes.csv` — 548 كلمة بحجم البحث الشهري والمنافسة ونطاق سعر النقرة.
- الصور: تُولّد بـ `python3 tools/marketing/build_gads_images.py <out>` من الأصول النظيفة `originals/works/` (لا تُحفظ في المستودع لأنها قابلة لإعادة التوليد) — موجودة كاملة داخل ملف ZIP.

## إعادة التوليد
```bash
python3 tools/marketing/build_gads_package.py docs/marketing/google-ads/package   # يفشل إذا تجاوز أي نص حدود Google
python3 tools/marketing/build_gads_images.py /tmp/gads-images                       # 53 صورة + manifest
```
