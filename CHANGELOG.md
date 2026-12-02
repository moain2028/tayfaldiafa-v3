# Changelog
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
## [Unreleased]
### Added
- هيكلة التوثيق من cortex-memory kit v0.3: AGENTS/STATUS/LESSONS/CHANGELOG/CONTRIBUTING/SECURITY + قوالب adr/requirements/design/runbooks/postmortems.
- `tools/hooks/pre-commit`: يمنع رفع المفاتيح والتوكنات وملفات `.env`.
- `tools/agents/tasks/TEMPLATE.md`: قالب موحّد لمهام الوكلاء الفرعيين.
- `tools/agents/run-parallel.sh`: حتى 4 وكلاء متوازين عبر بروكسي النماذج، بقاعدة بيانات مستقلة لكل وكيل.
### Removed
- محتوى المستودع السابق (بداية نظيفة).
