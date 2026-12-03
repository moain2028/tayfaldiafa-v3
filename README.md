> **جديد على المشروع؟ ابدأ بـ [`docs/ONBOARDING.md`](docs/ONBOARDING.md)** — كيف بدأنا، طريقة العمل، أين كل شيء، وما الباقي. جرد الصور: [`docs/media/photo-inventory.md`](docs/media/photo-inventory.md).
> **مشروع موقع جديد؟** [`docs/agency/WEBSITE-PROJECT-MASTER-GUIDE.md`](docs/agency/WEBSITE-PROJECT-MASTER-GUIDE.md) — أسئلة العميل وطريقة العمل كاملة.

# tayfaldiafa-v2

> 📘 المنهج الكامل القابل لإعادة الاستخدام في مشاريع جديدة: [`docs/PLAYBOOK.md`](docs/PLAYBOOK.md)
موقع ضيافة فاخر — مشروع عميل. الهدف: فخامة وواقعية بمعايير الاستوديوهات الكبرى + ظهور قوي في جوجل.

## ابدأ من هنا (أي جلسة / أي جهاز / أي وكيل)
```bash
git clone https://github.com/moain2028/tayfaldiafa-v2.git && cd tayfaldiafa-v2
git config core.hooksPath tools/hooks
```
ثم اقرأ **`AGENTS.md`** ← **`STATUS.md`**.

## الهيكلة
| المسار | الدور |
|---|---|
| `AGENTS.md` | نقطة البداية لأي وكيل: القواعد والأوامر (`CLAUDE.md` يشير إليه) |
| `STATUS.md` | الحالة الآن + خارطة الطريق بمعايير إنجاز قابلة للقياس |
| `LESSONS.md` | المشاكل التي حُلّت: العَرَض ← السبب الجذري ← الحل ← المنع |
| `CHANGELOG.md` | سجل التغييرات (Keep a Changelog) |
| `docs/client/` | محادثات العميل و Gemini بنصها الحرفي — المرجع الأعلى |
| `docs/requirements/` | المتطلبات `REQ-*` بصيغة EARS + معايير قبول |
| `docs/design/` | `brand/` الهوية · `concepts/` تصاميم الواجهات · تصاميم الميزات |
| `docs/seo/` | الكلمات المفتاحية، خريطة الصفحات، البيانات المنظمة |
| `docs/adr/` | سجل القرارات وأسبابها |
| `docs/runbooks/` · `docs/postmortems/` | إجراءات التشغيل (النشر…) · تحليل الحوادث |
| `assets/` | الهوية والصور المعتمدة (المصدر) |
| `site/` | كود الموقع |
| `tools/agents/` | وكلاء فرعيون متوازون عبر بروكسي النماذج (حتى 4) |
| `tools/hooks/` | فحص الأسرار قبل كل commit |
