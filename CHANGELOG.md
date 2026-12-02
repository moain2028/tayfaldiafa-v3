# Changelog
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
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
