# 任务台账｜音效与背景音

Task ID 稳定；完成一项、检查一项、回填一项。`IMPLEMENTED` 不等于 `DONE`；`DONE/PASS` 必须有真实版本与有效证据；历史 PASS 只属当次版本。

| Task | AC | 任务 | 状态 | 验收 | 版本 | 证据 | 下一步/原因 |
|---|---|---|---|---|---|---|---|
| T001 | AC-001 | 8 种提醒音效、点击试听、1／2／3 秒时长 | DONE | PASS | V1.5.1 | evidence/迁移验收索引-2026-12-07.md | 历史证据强度 B；当前版本未全量回归 |
| T002 | AC-002 | 音效合成指标（峰值、主频、时长） | DONE | PASS | V1.5.1 | evidence/迁移验收索引-2026-12-07.md | 指标由脚本复测，原始 analyze 输出未留存 |
| T003 | AC-003 | 提醒优先（`duckOthers`）压低其他 App 音频 | IMPLEMENTED | PARTIAL | V1.5.1 | evidence/迁移验收索引-2026-12-07.md | 代码已实现；未留真机同时播放其他 App 的音量实测 |
| T004 | AC-004 | 5 环境音 + 4 轻音乐、分组关闭、试听时长 | DONE | PASS | V1.5.1 | evidence/迁移验收索引-2026-12-07.md | 历史证据强度 B；当前版本未全量回归 |
| T005 | AC-005 | CC BY 4.0 署名覆盖全部曲目 | DONE | PASS | V1.5.1 | evidence/迁移验收索引-2026-12-07.md | `MUSIC_ATTRIBUTION` 完整；增删曲目须同步 |
| T006 | AC-006 | 轻音乐循环无缝与整体听感 | IMPLEMENTED | PARTIAL | V1.5.1 | evidence/迁移验收索引-2026-12-07.md | 待用户人耳验收（`docs/risks.md` R7） |
