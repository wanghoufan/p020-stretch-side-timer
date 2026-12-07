# 项目 Constitution｜拉伸换边计时器

项目：拉伸／筋膜枪放松时的左右换边计时器（Android APK，Expo 57 / React Native 0.86 / TypeScript）。
用户：需要按固定单边时长在左右两侧轮换、不想一直盯计时器的人。
交付：包名 `com.stretch.sidetimer`，GitHub `main`，蒲公英 <https://www.pgyer.com/stretchsidetimer>。

## 原则

- 用户批准的 intent 与验收标准是业务真源；不擅改方向、不降低验收，intent 未批准不得推进任务。
- 复用成熟实现，采用满足需求的最简单方案；保留历史实现、原始素材与证据。
- 一功能一目录四文档；`specs/NNN-名称/tasks.md` 是唯一动态状态源，不并存 `task.md`，不另建验收矩阵。
- 实现不等于验收；目标环境（Android 真机）实测通过才 DONE/PASS，历史 PASS 只属于当次版本。
- 按需调用技术 SOP／Skill；单测、构建、截图、模拟只证明相应事实。

## 数据与安全红线（默认继承，不得省略）

- 不删用户数据／原始素材（音效、音乐、截图）／历史证据／旧版实现；不清应用数据；确需清理先备份并取得授权。
- 不碰 secrets、凭据、token；不读不打印 `.env` 与密钥文件。
- 生产环境、他人项目不擅自变更；发布、commit、push 须用户明确指令。
- 不改包名与签名；不降低既有兼容与权限行为；不跨项目修改；不改全局规则与权限。
- 验收一律用 `eas build --local` 产物（含 config plugin 副作用）；不用 `npx expo run:android` 验收。
- 出包必须递增 `android.versionCode`；认包以产物 SHA-256 为准；覆盖安装优先并确认数据未丢。

## 项目特有约束

- 版本真源：`RNApp/app.json` 的 `version` 与 `android.versionCode`；当前 1.9.0 / 9（公开版 4 首 CC BY），私用包 1.9.0 / 7（含 46 首）。软件管家版本台账为发版真源，根 `VERSION.md` 只是派生指针。
- 025 的 46 首私用曲库仅本地 `music-private` 与私用包，不 commit/push/上传蒲公英；公开分发前必须换可商用曲库。
- 签名：沿用 EAS 云端 keystore（`Using remote Android credentials`）。
- 主题：四套（暖萌／科技／极简／杂志），颜色一律走主题 token，组件内禁止写死；APP 基础能力默认 LIGHT/DARK/SYSTEM 与中英双语不回退。
- 音频：换边音由 `RNApp/scripts/generate-sounds.py` 合成；轻音乐来自 Incompetech（Kevin MacLeod），CC BY 4.0，`MUSIC_ATTRIBUTION` 必须完整保留。
- i18n：`strings.zh.ts` 是 key 真源；`strings.en.ts` 用 `Record<StringKey, string>` 保证漏翻即 tsc 报错；加语言＝新文件 + `LANGUAGES` 一行。
- 构建环境：JDK `openjdk@17` 需显式 `JAVA_HOME`；`ANDROID_HOME=/opt/homebrew/share/android-commandlinetools`；构建前 `unset ANDROID_SDK_ROOT`。
- 设备：真机操作按 `~/.agents/rules/android.md`，先 `status → resolve → adb -s`，不用无 `-s` 的 ADB。
