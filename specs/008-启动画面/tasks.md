# 任务台账｜启动画面

Task ID 稳定；完成一项、检查一项、回填一项。`IMPLEMENTED` 不等于 `DONE`；`DONE/PASS` 必须有真实版本与有效证据；历史 PASS 只属当次版本。

| Task | AC | 任务 | 状态 | 验收 | 版本 | 证据 | 下一步/原因 |
|---|---|---|---|---|---|---|---|
| T001 | AC-001 | splash 资源、插件配置与真机冷启动 | DONE | PASS | V1.8.0 | evidence/迁移验收索引-2026-12-07.md;@/screenshots/V1.8 启动画面 真机截图.png | 历史 PASS 属 V1.8.0；当前版本未再逐帧抓拍 |
| T002 | AC-002 | APK 内启动画面与英文桌面名自检 | DONE | PASS | V1.8.0 | evidence/迁移验收索引-2026-12-07.md | `aapt2` 字段已记录 |
| T003 | AC-003 | 在役真机覆盖安装 V1.8.0 并冷启动 | DONE | PASS | V1.8.0 | evidence/迁移验收索引-2026-12-07.md | 22041216UC 与 23054RA19C 已验证 |
| T004 | AC-003 | 第二台 22101316C 升级 V1.8.0 | BLOCKED | BLOCKED | - | - | MIUI 拦截 USB 安装 `INSTALL_FAILED_USER_RESTRICTED`，且屏幕全黑（`docs/risks.md` R1／R2） |
