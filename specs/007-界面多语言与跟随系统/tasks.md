# 任务台账｜界面多语言与跟随系统

Task ID 稳定；完成一项、检查一项、回填一项。`IMPLEMENTED` 不等于 `DONE`；`DONE/PASS` 必须有真实版本与有效证据；历史 PASS 只属当次版本。

| Task | AC | 任务 | 状态 | 验收 | 版本 | 证据 | 下一步/原因 |
|---|---|---|---|---|---|---|---|
| T001 | AC-001,AC-002,AC-005 | 中英双语层、即时切换、持久化与桌面名本地化 | DONE | PASS | V1.6.0 | evidence/迁移验收索引-2026-12-07.md;@/docs/qa/T13 多语言验收报告.md;@/docs/review/CODE_REVIEW_T13.md | 历史 PASS 属 V1.6.0；当前 V1.8.0 未全量回归 |
| T002 | AC-001,AC-003 | 跟随系统语言与回落、存量兼容、手动优先 | DONE | PASS | V1.7.0 | evidence/迁移验收索引-2026-12-07.md;@/docs/qa/T14 跟随系统验收报告.md;@/docs/review/CODE_REVIEW_T14.md | 历史 PASS 属 V1.7.0；当前版本未全量回归 |
| T003 | AC-004 | 语言扩展结构（新文件 + LANGUAGES 一行） | DONE | PASS | V1.7.0 | evidence/迁移验收索引-2026-12-07.md;@/docs/qa/T14 跟随系统验收报告.md | `resolveLanguage` 实跑含模拟加 ja |
| T004 | AC-002 | 第二台真机目视验收（屏幕故障） | BLOCKED | BLOCKED | - | - | 第二台 22101316C 屏幕全黑无法出图，设备侧问题（`docs/risks.md` R1） |
| T005 | AC-006 | 英文历史页单复数（`1 sides`） | TODO | NOT_RUN | - | - | 英文观感 P2，未修；见 `docs/risks.md` R4 |
