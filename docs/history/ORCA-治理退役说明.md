# ORCA 治理退役说明（2026-12-07）

本项目于 2026-12-07 经用户确认，从 ORCA 迁移到 SDD Lite V1.1。迁移按治理仓《旧项目按需迁移.md》执行，只动治理文件，未改业务代码、未构建 APK、未操作真机、未 commit/push。

## 现役入口

- 开工指引：根 `AGENTS.md`
- 项目原则：`.specify/memory/constitution.md`
- 交接：`docs/handoff/HANDOFF.md`
- 功能与状态：`specs/NNN-功能名称/`（`tasks.md` 唯一状态源）
- 结构检查：`003-体系管家/SDD Lite V1.0 丨 轻量开发体系/scripts/check-sdd.mjs`

## 历史资料（不再作为现役）

| 位置 | 原用途 | 处置 |
|---|---|---|
| 根 `spec.md`／`plan.md`／`data-model.md`／`tasks.md` | ORCA 时期 SDD V1.8 | 原文保留，顶部加历史指针 |
| `docs/roles/` | 角色卡 | 保留，目录 README 标历史 |
| `docs/model/` | 模型账本、派工记录 | 保留，目录 README 标历史；不再记账 |
| `docs/pm/` | 产品／开发计划模板 | 保留，目录 README 标历史 |
| `docs/qa/产品验收追踪矩阵.template.md` | ORCA 验收矩阵模板 | 保留；SDD Lite 不另建矩阵，由 `tasks.md` 与 `spec.md` 派生 |
| `docs/review/`、`docs/qa/` 既有报告 | 历史评审／验收 | 保留，作为迁移证据来源引用 |
| `docs/history/` | 版本与治理流水 | 保留 |

## 备份

迁移前文件已备份到治理仓：

`003-体系管家/备份/2026-12-07-020-ing-拉伸换边app-迁移前/`

含 `AGENTS.md`、`spec.md`、`plan.md`、`data-model.md`、`tasks.md`、`HANDOFF.md`，保留原权限与 mtime。

## 回滚

恢复上述备份文件到原路径；把新建的 `specs/`、`.specify/`、`agent.md` 移入隔离归档（不删除历史证据）；回滚后重跑原 ORCA 检查器确认入口可用。回滚不改变业务代码、不卸载、不清数据。
