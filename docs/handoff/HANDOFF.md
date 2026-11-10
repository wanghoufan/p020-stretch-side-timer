# HANDOFF｜交接（先读我）

> 上限 ≤100 行 / ≤8KB。事实进 `docs/architecture-facts.md`，风险进 `docs/risks.md`，踩坑进 `docs/agent-notes.md`，本文件只留指针与现势。
> 2026-11-10 已按此口径拆分（原 42,683 B / 287 行），迁移明细见 `docs/history/治理与复检记录-2026-09至11.md` §七。

## §0 常驻指针

| 要什么 | 去哪 |
|---|---|
| 开工路由、红线、索引 | `AGENTS.md`（唯一真源） |
| 架构与构建事实（技术栈／构建命令／版本与签名／i18n／音频／启动画面） | `docs/architecture-facts.md` |
| 未决风险与待验证项（R1–R12） | `docs/risks.md` |
| 踩坑与审查交付约定 | `docs/agent-notes.md` |
| 经验条目 | `经验一句话.md` |
| 版本交付与验收流水（V1.3–V1.8、T13–T15、蒲公英发布） | `docs/history/版本交付与验收流水-2026-09至10.md` |
| 治理动作、审计闭环、T14 复检与整改全过程 | `docs/history/治理与复检记录-2026-09至11.md` |
| SDD 四份带版本 + 长期原则 | `spec.md`／`plan.md`／`data-model.md`／`tasks.md`／`constitution.md` |
| 评审与验收报告 | `docs/review/`、`docs/qa/` |
| 两本账 + 校验器 | `docs/model/{TASK-MODEL-LOG,DISPATCH-LOG}.jsonl`、`scripts/model/check-ledger.mjs` |

## §1 当前进展

- Captured at：2026-11-10
- PROJECT_PHASE：DEVELOP（T13 多语言／T14 跟随系统／T15 启动画面均已完成并通过真机验收）
- DEV_BASELINE：SDD 四份带版本 V1.7（`spec.md`／`plan.md`／`data-model.md`／`tasks.md`）；`constitution.md` 为长期原则、无版本号，DEV 期间不随 SDD 升版
- Stage ID：TASK-2-MVP / T13-多语言 / T14-跟随系统 / T15-启动画面
- CHANGE_REQUEST：A（T15，替换默认 splash 资源＋加 `expo-splash-screen` 配置，开发内小改，未召 Planner）
- 最新交付：**V1.8.0（versionCode 6）**；本地 `eas build --local` 构建，22041216UC 真机通过，已推 GitHub `main`，已发蒲公英 <https://www.pgyer.com/stretchsidetimer>（公开、长期有效）
- 账本：TASK 15 行／DISPATCH 15 行；`node scripts/model/check-ledger.mjs docs/model` = **exit 0**（`LEDGER-OK (含 WARN)`）
- 本轮（2026-11-10）：supervisor 复检打回 T14 → 3 项整改完成、账本转绿；HANDOFF 按上限拆分

## §2 下一步

- 当前无 P0/P1 待办。
- 加第三语言：新建 `RNApp/src/i18n/strings.<code>.ts` 写完整 `Record<StringKey, string>` → `src/i18n/index.tsx` 的 `LANGUAGES` 加一行；桌面图标名要跟随则改 `plugins/withAndroidAppLocales.js` 的 locale 分支（**不要手写 `res/values-<code>/strings.xml`**，见 `docs/agent-notes.md`）。
- 待用户人耳验收：8 种提醒音效听感、4 首轻音乐循环无缝度（`docs/risks.md` R7）。
- 发版流程：改 `RNApp/app.json` 的 `version` ＋递增 `versionCode` → `eas build --local` → 归档 `artifacts/` → 真机 `dumpsys` 校验 → 登记（见 `architecture-facts.md` §4）。
- 待用户拍板：`backgroundSound` 是否拆成「环境音／轻音乐」两开关（R8／R9）。
- 可选后续功能（用户未重新提出前**不主动实现**）：振动提醒、自定义总时长、通知栏常驻提醒、自动深浅色模式、云同步、账号、统计图表。
- 不重复开发已完成的能力（模式、主题、时间流速、多语言、跟随系统、启动画面）。

## §3 未完成

- 未闭环风险：R1（第二台 `indq5xfi6hovay4d` 屏幕全黑，目视未验）、R2（该机 MIUI 拦截安装、仍 V1.7.0）、R5（依赖版本偏差）—— 均需设备或另开任务，不在本轮范围。
- 产品验收：`docs/qa/` 只有 `产品验收追踪矩阵.template.md`，无真实矩阵、全库无「用户签收」→ 账本只能用 `DELIVERED`／`OPEN`，不得记 `ACCEPTED`（R11）。
- 用户签收：**待签收**（依据＝首次发布与关键 AC；证据包＝`artifacts/` V1.8 APK ＋ `docs/qa/T14 跟随系统验收报告.md` ＋ 真机截图）。
- docs 落盘清单（2026-11-10）：`docs/architecture-facts.md`（新）、`docs/risks.md`（新）、`docs/agent-notes.md`（新）、`docs/history/` 两份（新）、本文件（精简改写）。
- 收尾：文档已对齐；APK 与截图保留；未决项全部转入 `docs/risks.md`。

## §4 红线

- 不 push；commit 需明确指令（含分支名）。
- 产品验收未落盘或关键 AC 未测、首次发布未签收，不得报完工。
- 改代码后必须测试（`tsc --noEmit` ＋真机验证）再报完成。
- **验收一律用 `eas build --local` 产物**，不用 `npx expo run:android`（不跑 prebuild、不含 plugin 副作用）。
- 不删历史（只迁移／归档）；不替用户判定文件无用；不碰 secrets／`.env`／真实隐私数据。
- 不直接改用户真实数据：新增模式走 App 内「设置 → 模式管理」；演示数据必须可清除。
- 主题颜色与样式一律走主题系统，禁止在组件内写死。

## §5 三日流水

- 2026-11-10：HANDOFF 按 100 行／8KB 上限拆分：42,683 B／287 行 → 6.0 KB／69 行；正文迁至 `docs/architecture-facts.md`、`docs/risks.md`、`docs/agent-notes.md`、`docs/history/` 两份；**原文零删除**，仅 1 条自指预算提示未保留（理由见 `docs/history/治理与复检记录-2026-09至11.md` §七）。
- 2026-11-10：supervisor 复检打回 T14（证据与记录链不完整）→ ①补 `chain_status` 与缺失 T13 行 ②V1.7 APK 记「产物已不存在，无法复核」③3 处未验证改「未验证」；`check-ledger` exit 1 → **exit 0**。
- 2026-10-23：蒲公英发布 1.8.0（公开、长期有效），APK 内 versionCode 仍为 6。
- 更早（V1.3–V1.8 交付、T13／T14／T15 验收、迁移整理、10-17 铺包）见 `docs/history/` 两份文件。

## §6 接续提示词

先读本文件 §0–§3；要事实读 `docs/architecture-facts.md`，动代码前读 `docs/agent-notes.md`，风险与待验证读 `docs/risks.md`。改完跑 `tsc --noEmit` 与 `check-ledger`，回执写 §5。
