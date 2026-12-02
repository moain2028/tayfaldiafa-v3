# Changelog
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
## [Unreleased]
### Added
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
