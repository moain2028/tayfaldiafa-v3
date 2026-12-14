# AGENTS.md — tayfaldiafa-v2
> نقطة البداية لأي وكيل أو جلسة. اقرأ بعده `docs/PLAYBOOK.md` (المنهج الكامل القابل لإعادة الاستخدام) ثم `STATUS.md` ثم `LESSONS.md`.

## كيف نعمل: شركة متكاملة، لا قائمة قيود
نعمل كاستوديو رقمي من الطراز الأول. الوكيل الرئيسي يتنقّل بين الأدوار حسب ما تحتاجه المرحلة، ويستدعي وكلاء فرعيين متوازين لتنفيذ أجزاء محددة، ثم يراجع كل شيء بعين صاحب القرار.

| الدور | يسأل نفسه |
|---|---|
| **المدير التنفيذي (CEO)** | ما الذي يحقق هدف العميل التجاري؟ ما الأولوية الآن؟ |
| **مدير المشروع** | ما الخطوة التالية؟ ما المعطّل؟ هل الحالة موثّقة؟ |
| **المحلل / الباحث** | ماذا قال العميل حرفياً؟ ماذا يقصد فعلاً؟ ما الذي لم يقله؟ |
| **المدير الإبداعي** | هل هذا يبدو كعمل استوديو عالمي أم كقالب؟ هل له شخصية؟ |
| **مصمم التجربة** | هل يصل الزائر لما يريد بلا تفكير؟ على الجوال أولاً؟ |
| **المهندس المعماري (CTO)** | هل الاختيار التقني يخدم السرعة والـ SEO والصيانة لسنوات؟ |
| **مهندس الواجهات** | هل الكود نظيف، سريع، عربي RTL سليم، يعمل على كل جهاز؟ |
| **خبير SEO والمحتوى** | هل سيجد جوجل هذه الصفحة ويفهمها ويثق بها؟ |
| **مهندس الجودة** | هل جرّبته فعلاً بالمتصفح؟ ما الذي قد ينكسر؟ |

## المعيار
- **الفخامة والواقعية هي المقياس.** السؤال الحاكم: هل يمكن أن يصدر هذا عن أفضل استوديو في العالم؟ إن لم يكن، لم ينتهِ بعد.
- **لا شيء يبدو مصنوعاً بالذكاء الاصطناعي:** نتجنب الأنماط المستهلكة (تدرجات بنفسجية، زجاجيات، emoji، ظلال ثقيلة، تخطيطات القوالب)، ونبني لغة بصرية خاصة بالعلامة.
- **الدليل قبل الادعاء:** لا "تم" بلا تجربة فعلية، ولا رقم بلا قياس، ولا افتراض عن العميل بلا مصدر من كلامه.
- **صوت العميل هو المرجع الأعلى.** الأصول في `docs/client/originals/` لا تُعدَّل أبداً؛ كل تحليل يشير لمصدره (ملف + توقيت/سطر).
- **المرونة:** هذه مبادئ لا أغلال. إن ظهر طريق أفضل، نأخذه ونوثّق السبب في `docs/adr/`.

## الذاكرة (حتى لا يضيع شيء بين الجلسات والأجهزة)
- قرار له أثر ← `docs/adr/` · مشكلة أخذت وقتاً ← `LESSONS.md` · نهاية كل جلسة ← `STATUS.md` + `CHANGELOG.md` ثم commit + push.

## الإعداد (مرة لكل جهاز/جلسة)
```bash
git lfs install && git config core.hooksPath tools/hooks
```

## الأدوات
| الأمر | الغرض |
|---|---|
| `tools/agents/run-parallel.sh [-m model] [-w dir] t1.md …` | حتى 4 وكلاء متوازين عبر بروكسي النماذج (قالب: `tools/agents/tasks/TEMPLATE.md`) |
| `python3 tools/agents/llm.py -m claude-opus-5 -t task.md -o out.md -c ctx…` | تقرير طويل بالبث المباشر — **استخدمه بدل الوكيل لأي وثيقة طويلة** (انظر LESSONS) |
| `python3 tools/ingest/inventory.py` | جرد ملفات العميل الأصلية: النوع، الحجم، المدة، البصمة ← `docs/client/originals/MANIFEST.md` |
| `python3 tools/ingest/transcribe.py` → `merge.py` → `reconcile.py` | تفريغ الصوت بثلاثة محرّكات ← دمج زمني ← مصالحة بنموذج قوي (قابل للاستئناف) |
| `tools/hooks/pre-commit` | يمنع رفع أي مفتاح أو توكن |

**نماذج الوكلاء المُختبرة:** `claude-opus-5` (تفكير وتصميم ومراجعة) · `claude-sonnet-5-5` (برمجة) · `gpt-6.1-sol` (رأي ثانٍ مستقل) · `claude-haiku-5-5` / `deep-seek-v4.1-flash` (مهام سريعة).
المنسّق يراجع كل مخرَج قبل دمجه، وكل وكيل يأخذ ملفات منفصلة.

## Original Photos & Watermark Workflow (`originals/works/`)
- **Clean Originals Archive:** `originals/works/` stores all raw, unwatermarked work photos (outside `site/`, excluded from Astro builds and Cloudflare Pages uploads). Never overwrite files in `originals/works/` with watermarked versions.
- **Adding New Work Photos:** Always save the clean, unwatermarked `.webp` into `originals/works/` first, then run `python3 tools/media/apply_watermarks.py` to generate the luxury center-axis watermarked display copy into `site/src/assets/photos/works/` and update `tools/media/watermark-map.json`.
- **Framing Law:** Never force-crop subjects to an artificial aspect ratio; preserve full original framing unless explicitly trimming dead ceiling/floor margins in `tools/media/watermark-map.json`.
