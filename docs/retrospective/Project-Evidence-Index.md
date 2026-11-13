# 项目证据索引（Project-Evidence-Index）

> 项目：`020-ing-拉伸换边app`（拉伸换边计时器 / Stretch Side Timer，P020）。
> 用途：单项目复盘的原始证据锚点，供主开发者/云端复核定位。所有结论须可重定位到「相对路径 / Git hash / 日期 / 行号」。
> 证据等级：`确证`=有 Git hash/文件路径/验收报告等可复核物证；`推断`=仓前无工单，据 HANDOFF/spec 变更反推，不可补证。
> 安全：本索引**不含任何 API Key / Token / 密码 / 个人敏感数据**。设备序列号来自项目既有 HANDOFF（非密钥），仅作验收设备标识。

---

## 1. Git 基线

| 项 | 值 |
|---|---|
| 仓库绝对路径 | `<工作区>/020-ing-拉伸换边app` |
| HEAD 完整哈希 | `be1fe217838305cf65b11699f79e29832543dddb` |
| HEAD 短哈希 / 日期 | `be1fe21` / 2026-10-28 22:24:45 +0800 |
| 提交总数 | 14（`git rev-list --count HEAD`，2026-10-31 复核） |
| 当前分支 | `main`（与 `origin/main` 同步） |
| 工作树状态 | clean（`git status`：仅 `docs/retrospective/` 未跟踪，符合本轮只读边界） |

### 关键提交清单（确证，均经 `git show`/`git log` 复核）

| 短哈希 | 完整哈希 | 日期 | 真实提交主题（非转述） | 性质 |
|---|---|---|---|---|
| `b6631cb` | `b6631cb1788437020a0c352c46e76b18a8e5c54b` | 2026-09-19 13:29:55 | chore: 初始化仓库（App V1.5.1 + ORCA 治理文档） | 基线（仓前历史不可见） |
| `c666581` | `c66658144ee3c11e69b76a45b592bd95914f2e72` | 2026-09-27 08:00:29 | feat(App): 新增 F8 界面多语言（中文/英文，设置内切换、立即生效） | 功能+返工；**正文**含「技术路线纠偏」「修掉的真 P1」 |
| `484aec3` | `484aec3c6ea9f8dbe46763bc36a6b9b48964d626` | 2026-09-27 08:31:15 | feat(App): 界面语言增「跟随系统」，老外手机系统英文即装上即英文 | 功能（T14） |
| `b888c67` | `b888c67990f17a9bb09c18b7bdece6a3caaba517` | 2026-10-11 14:15:10 | feat(App): 启动画面品牌化，替换 Expo 默认占位 splash | 功能（T15） |
| `b09ea1a` | （仓库未录完整哈希，`git log` 显示短码） | 2026-10-22 23:58 | docs(handoff): 记录 2026-10-22 推送 GitHub 与 V1.8.0 重新构建/真机安装 | 交付 |
| `0046a2c` | （同上） | 2026-10-23 00:31 | docs(handoff): 记录 蒲公英发布与工作区清理（V1.8.0） | 交付 |
| `be1fe21` | `be1fe217838305cf65b11699f79e29832543dddb` | 2026-10-28 22:24:45 | chore: 收口治理残留与文档小改 | HEAD |

> 说明：`c666581` 提交**主题**实际为「新增 F8 界面多语言…」，"技术路线纠偏""修掉的真 P1" 出现在其**正文**（body）中——本轮已 `git show` 核实，交叉裁定引用时写作「提交正文」为准。

---

## 2. 文档证据（相对路径，均确证）

| 文件 | 关键内容 | 用途 |
|---|---|---|
| `README.md` | 产品定义、技术栈（Expo SDK 57 + RN）、运行/打包、当前状态 V1.8.0 | 产品形态 |
| `spec.md`（V1.8） | F1-F8 功能范围、DoD、Out of Scope、变更记录 V1.0→V1.8（含 V1.4 音效 5→8、-0.3dBFS/1-3kHz/≥0.9s；V1.5 轻音乐+CC BY） | 需求真源 |
| `plan.md`（V1.8） | 技术选型、目录结构、F8 实现方案、config plugin 真源口径、FOLLOW_SYSTEM 默认 | 技术方案 |
| `data-model.md`（V1.8） | settings/history/modes/activeMode 四键、language 字段语义 | 数据模型 |
| `tasks.md`（V1.8） | T1-T14 任务与验收、执行链、rework 记录 | 任务追溯 |
| `docs/handoff/HANDOFF.md` | T13/T14/T15 需求原话、踩坑 P1/P2、真机验收、设备清单（含 `indq5xfi6hovay4d` 黑屏）、残留风险、CC BY 署名要求 | **返工根因主证据** |
| `docs/qa/T13 多语言验收报告.md` | 静态 QA、漏翻反证、DoD 逐条、真机待验项 | 验收证据 |
| `docs/qa/T14 跟随系统验收报告.md` | resolveLanguage 12 用例实跑、P2 遗留 | 验收证据 |
| `docs/review/CODE_REVIEW_T13.md`、`CODE_REVIEW_T14.md` | 代码评审（P0/P1=0） | 评审证据 |
| `docs/sop/app-simplicity.md` | 产品简化门槛（Gate A/B/C/D） | UI 经验 |
| `docs/sop/app-theme-i18n.md` | §0 默认 `SYSTEM`+`FOLLOW_SYSTEM`（项目可显式覆盖，不允许无指令减默认） | 多语言规范（SOP 默认） |
| `docs/sop/app-ui-layers.md` | L1/L2/L3 信息分层，禁文档直转 UI | UI 经验 |
| `docs/sop/app-navigation.md` | 底部导航铁律、三方向差异化 | 导航规范 |
| `docs/sop/app-brand-assets.md` | 图标/启动画面品牌资产 Phase1 前置 | 品牌前置规范 |
| `screenshots/V1.8 启动画面 真机截图.png` | 桃色 `#FFD9C7` 启动画面真机目视证据 | 启动画面验收 |

---

## 3. 源码证据（相对路径，确证）

| 文件 | 关键证据点 |
|---|---|
| `RNApp/src/i18n/index.tsx` | RN 侧 i18n 层；`LANGUAGES` 首位伪项 `{code:'system',label:null,strings:null}`；`resolveLanguage` 纯函数；`useLocales()` 实时订阅（T14 P2-1 修复点，避免挂载时只读一次） |
| `RNApp/src/i18n/strings.zh.ts` / `strings.en.ts` | key 真源；en 表 `Record<StringKey,string>` 漏翻即 tsc 报错 |
| `RNApp/plugins/withAndroidAppLocales.js` | config plugin 真源（替代手写 res/values-en，T13 P1 修复） |
| `RNApp/src/screens/TimerScreen.tsx` | `handleModeSwitch` 仅 `idle`/`finished` 允许切换（防打断）；切语言走 Provider 重渲染不重置计时器 |
| `RNApp/src/components/PromptBanner.tsx` | 换边/完成大字提示 |
| `RNApp/src/sounds/playSound.ts` | `configureAudioMode()` duckOthers；seekTo 异步修复（V1.4） |
| `RNApp/src/store/SettingsContext.tsx` | `language` 默认 `system`、不进模式快照、存量缺字段回落 |
| `RNApp/src/theme/themes.ts` | 4 套色板 token（无写死色值） |

---

## 4. 推断级证据（明确标记，不可补证）

| 推断结论 | 依据 | 为何为推断 |
|---|---|---|
| V1.4 音效 5→8 重做因「最初响度/频段未达标」 | `HANDOFF.md` L86-91、`spec.md` V1.4 变更 | 仓前（`b6631cb` 前）无工单/对话，仅据变更记录反推 |
| 主题/模式/轻音乐为仓前用户偏好涌现 | `spec.md` F6/F7/V1.5 变更、`HANDOFF` 未记返工 | 同上，无原始需求对话 |
| 用户最初多语言「原生 strings.xml 心智」 | `plan.md` V1.7 变更、`HANDOFF` T13 转述 | 用户原话经文档转述，非原始对话留存 |

---

## 5. 验收/交付物证（确证）

| 项 | 值 | 来源 |
|---|---|---|
| 最新 APK | V1.8.0 / versionCode 6，`eas build --local` | `HANDOFF.md` L3/L17 |
| APK SHA-256（2026-10-22 重建） | `0dcdb2ec2ffc3014b2f4e90abdd1be569b81a44fff043caf1676a64fe1da8434` | `HANDOFF.md` L23 |
| 蒲公英发布页 | `https://www.pgyer.com/stretchsidetimer`（公开、长期） | `HANDOFF.md` L30 |
| 已目视全验收设备 | `IN9LZTAYV4UGU4JF`（红米，Android 14） | `HANDOFF.md` L42/L155 |
| 未目视验收设备（黑屏） | `indq5xfi6hovay4d`（系统侧 `mWakefulness=Awake` 但截图亮度 0） | `HANDOFF.md` L43/L154/L238 |
| aapt2 复核 | `application-label-en = 'Stretch Timer'`、`color/splashscreen_background = #ffffd9c7` | `HANDOFF.md` L16/L24 |

---

## 6. 不在本索引范围

- 任何 API Key / Token / 密码 / 账户凭证（本项目无网络请求、无账号，`HANDOFF.md` L30 明确「无网络请求」）。
- 完整源码逐行（见 §3 指向的关键文件，非全量复制）。
- 中央 `复盘管家/summary/` 跨项目索引与总报告（由主流程另行生成）。

---

## 7. 高价值经验条目（独立可理解摘要 + 证据指针）

| # | 经验（事实摘要，可独立理解） | 证据类型 | 证据指针（相对路径/提交号） | 适用 |
|---|---|---|---|---|
| E1 | Expo/RN 项目界面文字不经 `res/values`，原生 `strings.xml` 方案对 App 内界面无效；多语言须走 RN 侧 i18n 层 | 确证 | 提交 `c666581` 正文「技术路线纠偏」、`plan.md` V1.7 | Expo/RN App |
| E2 | `eas build --local` 每次重跑 prebuild 冲掉手写 `res/values-en`；系统级文案（图标名）只能由 config plugin 注入 | 确证 | 提交 `c666581` 正文「修掉的真 P1」、`HANDOFF` T13 | Expo 构建 |
| E3 | 提醒音效须按使用场景定声学指标（峰值 -0.3dBFS、主频 1-3kHz、≥0.9s）才能穿透筋膜枪/环境噪音；仓前重做属**推断**归因 | 推断 | `spec.md` V1.4、`HANDOFF` L86-91 | 声音类功能 |
| E4 | 用 Incompetech 等 CC BY 4.0 素材必须设置页署名且列全曲名，只写部分＝署名不完整 | 确证 | `HANDOFF` L96/L209、`spec.md` V1.5 | 第三方素材 |
| E5 | 多语言默认应「跟随系统 + 中英双语」，符合 SOP `FOLLOW_SYSTEM` 默认，免外国人手动切 | 确证 | 提交 `484aec3`、`spec.md` V1.8、`docs/sop/app-theme-i18n.md` §0 | 多语言 App |
| E6 | 切语言须只重渲染不 remount，计时不中断、不闪白屏——纳入 i18n 验收硬指标 | 确证 | `RNApp/src/screens/TimerScreen.tsx`、`c666581` 正文 | RN i18n |
| E7 | 真机验收须至少 1 台屏幕正常设备；黑屏机（如 `indq5xfi6hovay4d`）不能算已目视验收 | 确证 | `HANDOFF` L43/L154/L238 | 真机验收 |
| E8 | 构建前 `unset ANDROID_SDK_ROOT`（保留 `ANDROID_HOME`），否则 gradle 报 SDK 路径冲突 | 确证 | `HANDOFF` T15 P2 | 本地构建 |
| E9 | 沉浸式计时场景用户未要求深浅色属项目级 YAGNI 覆盖 SOP 默认三态，非漏做，不能推广为「所有 App 都不做深浅色」 | 确证 | `spec.md` Out of Scope、`docs/sop/app-theme-i18n.md` §0 | 主题策略 |
| E10 | 主题颜色全部 token 化走 `themes.ts`+`useTheme`，零写死——任何多主题 App 的底线做法 | 确证 | `RNApp/src/theme/themes.ts` | 多主题 App |

---

## 8. 证据链闭合声明

六份复盘文档（A/B V1.0、A/B V1.1、Project-Lessons、本索引）均于 `docs/retrospective/` 新增，未覆盖任何既有文件，未改动业务代码、未做 Git 提交/分支操作（符合 V3.1 §7.1 硬边界）。A/B 两路 V1.0 为隔离独立产出，V1.1 为交叉修订（每条争议含「主张 A/主张 B/原始证据/判定/仍不确定」），主开发者据此收敛 Lessons。所有重大结论均带本索引的可重定位证据；仓前推断项已显式标注，未混入确证事实。
