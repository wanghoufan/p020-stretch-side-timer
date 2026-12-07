# 架构与构建事实｜拉伸换边计时器（020-ing-拉伸换边app）

> 常驻事实位：只放「改代码前必须知道」的稳定事实。踩坑进`docs/agent-notes.md`，风险进 `docs/risks.md`，现势进 `docs/handoff/HANDOFF.md`。
> 上限 150 行 / 10,240 字节。

## 1. 这是什么

- 一句话定位：拉伸／筋膜枪放松时的左右换边计时器——循环换边倒计时＋陪伴动物＋音效＋多主题＋模式管理。
- 交付形态：Android APK（Expo / React Native，本地构建）。
- 部署位置：包名 `com.stretch.sidetimer`；GitHub `main`；蒲公英安装页 <https://www.pgyer.com/stretchsidetimer>（公开、长期有效）。
- 已交付能力：单边倒计时／换边提醒／自动续段／完成提醒／暂停继续提前结束；陪伴动物（狗／兔／猫，待机·专注·换边·完成四态）；8 种提醒音效＋环境音／轻音乐两组背景音；四套主题；模式与分组（新建／编辑／复制／删除／保存当前设置）；1–100 倍时间流速；锁屏精度；中英双语＋跟随系统。

## 2. 技术栈与目录

| 项 | 值 |
|---|---|
| 语言 / 框架 | TypeScript；React Native 0.86 / Expo 57 |
| 构建命令 | 私用：`cd RNApp && unset ANDROID_SDK_ROOT && npx --yes eas-cli@24.6.0 build --platform android --profile preview --local --non-interactive`；公开：`--profile public`（`EXPO_PUBLIC_MUSIC_LIBRARY=public`，无 46 首）。两者均需 `.easignore` 与 `NODE_USE_ENV_PROXY=1` |
| 启动命令 | `cd RNApp && npx expo start`（Expo Go 真机联调见 `docs/agent-notes.md`） |
| 测试命令 | `cd RNApp && npx tsc --noEmit`（lint / test 无脚本） |
| 数据库 | 无；本地持久化用 AsyncStorage（`@stretch/settings` 等命名空间） |

| 路径 | 职责 |
|---|---|
| `RNApp/App.tsx` | 顶层：`I18nProvider`、`configureAudioMode()`、回前台计时结算 |
| `RNApp/src/i18n/` | `strings.zh.ts`（key 唯一真源）／`strings.en.ts`／`index.tsx`（`LANGUAGES`、`I18nProvider`、`useT`） |
| `RNApp/src/constants.ts` | 主题、`BACKGROUND_SOUNDS`（含 `group`）、`MUSIC_ATTRIBUTION` |
| `RNApp/src/screens/` | 计时、设置、历史、模式编辑 |
| `RNApp/src/sounds/playSound.ts` | 音效播放（含 `seekTo` 时序处理） |
| `RNApp/plugins/withAndroidAppLocales.js` | config plugin：prebuild 后写 `res/values-en/strings.xml`（桌面图标名本地化） |
| `RNApp/scripts/` | `generate-sounds.py`（音效合成）、`prepare-music.py`（音乐处理） |
| `RNApp/assets/{sounds,music}/` | 音效与轻音乐素材 |
| `artifacts/` | 交付 APK 与素材归档（APK 不入库） |
| `docs/{pm,qa,review,model,handoff,history}/` | 计划、验收、评审、账本、交接、历史记录 |

## 3. 关键约定

- **需求变更流程（SDD Lite）**：先改目标功能 `specs/NNN-名称/intent.md`（需求变化时）与 `spec.md`，再同步同目录 `plan.md`／`tasks.md`；版本号仍以 `RNApp/app.json` 为准，不再要求四份全局文档同号。根 `spec.md`／`plan.md`／`data-model.md`／`tasks.md` 为 ORCA 时期历史文档，不再作为现役。
- **版本真源＝`RNApp/app.json`**（`eas.json` 的 `appVersionSource: local`）：改版时 `version` 与 SDD 四份文档版本同步，`android.versionCode` **必须递增**。当前 **1.9.0 / versionCode 9**（公开版 4 首 CC BY）；私用包 1.9.0 / 7 含 46 首。判断「最新版」以 `app.json` 的 version ＋ `artifacts/` 归档 ＋ 真机 `dumpsys` 三处一致为准，不凭记忆的旧版本号。
- **签名**：沿用 EAS 云端 keystore（`Using remote Android credentials`）；三台真机均为覆盖安装、用户数据保留（重装不丢数据，但大版本升级前仍提醒用户备份）。
- **`res/values-*` 不是真源**：真源是 `app.json` 的 `plugins` ＋ `plugins/withAndroidAppLocales.js`；手写 `android/app/src/main/res/...` 会被 `eas build --local` 重跑的 prebuild 冲掉。
- **i18n 三层**：`strings.zh.ts` 定 `StringKey`；`strings.en.ts` 标 `Record<StringKey, string>`（漏翻即 tsc 报错）；`index.tsx` 出 `LANGUAGES`＋`I18nProvider`＋`useT()`。**加第三语言＝新建一个文件＋`LANGUAGES` 加一行**，页面代码零改动；桌面图标名要跟随则改 config plugin 的 locale 分支。
- **语言持久化**：存 `@stretch/settings` 的 `language`，默认 `'system'`；`'system'` 为伪项，由 `resolveLanguage(code, systemLocaleTag)` 解析，未命中回落 `'zh'`；`language` **不进模式快照**。存量已存 `'zh'`/`'en'` 的用户升级后语言不变。
- **主题**：四套（暖萌／科技／极简／杂志）；颜色一律走主题变量，组件内禁止写死。
- **音频**：`configureAudioMode()` 设 `interruptionMode: 'duckOthers'`，提醒音申请音频焦点、播完释放；`backgroundSound` 是**单字段**（off／环境音／轻音乐），故任一组点「关闭」两组同时高亮（已与用户确认属预期）。
- **背景音乐（spec 009）**：`RNApp/src/music/` 用 expo-audio `AudioPlaylist`（`loop:'all'`）；025 的 46 首私用曲库放 `RNApp/assets/music-private/`（git 忽略），由 `plugins/withPrivateMusic.js` 在 prebuild 后复制到 `res/raw`；缺曲库时回退 4 首 CC BY。私用包必须用本地 `.easignore`（放行 music-private）构建，不 commit/push/上传蒲公英。
- **公开版**：`EXPO_PUBLIC_MUSIC_LIBRARY=public` 时 `MusicContext` 直接用 4 首 CC BY，`withPrivateMusic` 跳过复制；`plugins/withAndroidLauncherIcons.js` 补 5 档 mipmap PNG，`android.enableResourceOptimizations=false` 保留 `res/mipmap-*/ic_launcher.png` 路径，供蒲公英图标预检识别。
- **锁屏计时**：用 `endAt` 绝对时间戳，回前台重新结算，不依赖定时器累计。
- **署名**：4 首轻音乐来自 Incompetech（Kevin MacLeod），**CC BY 4.0，`MUSIC_ATTRIBUTION` 必须完整保留，增删曲目须同步更新**。
- **启动画面**：`expo-splash-screen` 插件（`~57.0.9`），`app.json` 配 `imageWidth: 288`、`resizeMode: "contain"`、`backgroundColor: "#FFD9C7"`；Android 12+ 画布 288dp、可见区仅中间约 192dp 圆，图内内容 bbox 对角线取画布边长 64%（实测不裁切）。
- **构建环境**：JDK 用 brew `openjdk@17`（未链 PATH，需显式 export `JAVA_HOME`）；Android SDK `/opt/homebrew/share/android-commandlinetools`；`ANDROID_SDK_ROOT` 与 `ANDROID_HOME` 并存会让 gradle 直接失败，构建前必须 `unset ANDROID_SDK_ROOT`。
- **入库边界**：`*.apk`、`RNApp/android/`（prebuild 产物）、`*.旧版-*`、ORCA 治理块（`AGENTS.md`、`docs/sop`、`docs/roles` 等）与根 `agent.md` 均不入库；**踩坑因此改落受跟踪的 `docs/agent-notes.md`**（根 `agent.md` 已删，不留不入库的副本）；`USER_MODEL_OVERRIDE.md` 是软链指母版真源，换机时按规范拷实文件、不要改实文件提交。

## 4. 验证与门禁

- 代码：`cd RNApp && npx tsc --noEmit` 必须通过。
- 账本：`node scripts/model/check-ledger.mjs docs/model` 须 `LEDGER-OK`（exit 0）；不许带红灯报完工。
- 产物自检：`aapt2 dump resources` / `aapt dump badging` 核对 `versionName`、`versionCode`、`application-label(-en)`、`color/splashscreen_background`。
- 真机：`dumpsys package com.stretch.sidetimer` 核对版本 → `am force-stop` 冷启动 → 截图确认进入计时页。
- **验收一律用 `eas build --local` 产物**；`npx expo run:android` 不跑 prebuild、不含 plugin 副作用，不能拿它验收。
- APK 归档命名：`artifacts/拉伸换边计时器丨V<版本>丨<特性>丨APK丨<构建日期>.apk`，同日重建立另存、不覆盖。
