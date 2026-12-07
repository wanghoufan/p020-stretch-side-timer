# 踩坑与审查交付约定｜拉伸换边计时器（020-ing-拉伸换边app）

> 常驻踩坑位：只记「下次别踩」的手法与判据。稳定事实进 `docs/architecture-facts.md`，未决风险进 `docs/risks.md`，现势进 `docs/handoff/HANDOFF.md`。
> 本文件受 git 跟踪。原拟放根 `agent.md`，但 ORCA 治理块的 `.gitignore` 忽略 `/agent.md`；按「未提交视为不存在」，改放此处入库。

## 1. 构建与环境

- **启动画面尺寸口径（T15 P1）**：Android 12+ splash 图标画布 **288dp、可见区只有中间约 192dp 圆**，插件按 `canvasSize = 288 * density` 合成，`imageWidth` 是「图片在画布内的渲染宽度(dp)」。①`imageWidth` 要给 288，否则内容被二次缩小；②图内内容必须压在可见圆内（本项目取 bbox 对角线＝画布边长 64%，实测不裁）；③秒表徽章放画布角落会被圆切掉；④图源保持透明底、背景色交给 `backgroundColor`，避免方形色块边缘。
- **`ANDROID_HOME` 与 `ANDROID_SDK_ROOT` 指向不同路径 ⇒ gradle 直接失败**：报「Several environment variables and/or system properties contain different paths to the SDK」。本机残留值为 `ANDROID_SDK_ROOT=$HOME/android-toolchain/sdk`（与 `ANDROID_HOME=/opt/homebrew/share/android-commandlinetools` 不一致），构建前 `unset ANDROID_SDK_ROOT`（保留 README 里的 `ANDROID_HOME`）。
- **`eas build --local` 每次都重跑 prebuild**：managed 工程（`/android` 在 `.gitignore` 里）照样重跑，手写 res 与本地直构副作用都靠不住；真源永远是 `app.json` ＋ config plugin。
- **私用曲库进包要单独放行（2026-12-07）**：EAS 打包默认按 `.gitignore` 过滤，`RNApp/assets/music-private/` 会被排除，config plugin 在构建目录看到空目录。必须在**仓库根**放 `.easignore`（故意不排除 `music-private`），并把 `.easignore` 自身加入 `.gitignore`；只看 `assets/music-private` 存在不够，要检查构建目录 `res/raw/music_track_*.mp3` 数量。
- **并行项目的 `pkill -f GradleDaemon` 会杀掉本项目构建**：071 等项目的构建脚本会在启动前清理 GradleDaemon，导致本项目 daemon 消失、`Gradle build failed with unknown error`。构建前确认其他项目不在清理窗口；使用独立 `GRADLE_USER_HOME`，并用 `plugins/withGradleMemory.js` 固定 `arm64-v8a`、4GiB 堆、`org.gradle.daemon=false`。不要用全局 `pkill` 清理别人的 daemon。
- **`npx eas` 在本机不可用**：本机没有全局 `eas`，用 `npx --yes eas-cli@24.6.0`（与历史构建同版本），不要用 latest 以免引入新变量。
- **`npx expo run:android` 不跑 prebuild**：不含 plugin 的 manifest 副作用（`configChanges`）与 `values-en`，不能拿它的包做验收。
- **构建产物自检**：`aapt2 dump resources` 看 `() 中文 / (en) 英文`、`aapt dump badging` 看 `application-label-en`、`color/splashscreen_background`、`versionName`／`versionCode`。
- **`unzip -l | grep values-en` 对 string 资源天然无效**：string 编译进 `resources.arsc`、res 路径被混淆，别拿它当判据。

## 2. 音频

- **响度不能靠 `adb shell dumpsys audio` 判定**：播放完的 AudioTrack 会长期停在 `state:started`，既证明不了在出声、也证明不了静音——只能人耳判定。
- **`seekTo` 异步、`play()` 同步**：不等 seek 完成就 play，二次起播会落在音频末尾无声（V1.4 已修 `RNApp/src/sounds/playSound.ts`）。
- **换边音素材一律由 `RNApp/scripts/generate-sounds.py` 生成**，不手工塞来源不明的音频（峰值与主频不可控正是早期「不够响」的根因）。改后跑 `--analyze` 复核：峰值 ≈ -0.3dBFS、主频 1–3kHz、时长 ≥0.9s，再真机试听。
- **轻音乐走 `RNApp/scripts/prepare-music.py`**：首尾交叉淡化 1.5s＋`loudnorm`（-18 LUFS / 真峰值 -1.5 dBTP）＋128kbps。原始素材电平差异极大（有的峰值 -16dBFS、有的 +0.46dBFS 已削波），简易 RMS 归一不够（无损母带动态大，7 首被峰值顶住、差 5.5dB），改用 loudnorm 后差异压到 2.4dB。
- **`MUSIC_ATTRIBUTION` 必须覆盖全部曲目**：CC BY 4.0 要求署名完整，只写一部分等于署名不完整。
- **素材站只用站方主动开放的接口**：Pixabay 被 Cloudflare 拦（curl 403、CDN 403、需登录态）时，改走 Incompetech 在 `llms.txt` 中**主动开放的机器可读接口** `pieces.json`（1442 首，含 feel／bpm／instruments 字段），程序化筛选后下载；不要用自动化手段绕过访问保护——动机正当也不是理由。筛选口径见 `artifacts/music-candidates/incompetech/清单.md`。

## 3. 真机与调试

- **Expo Go 联调**：`adb reverse tcp:8081 tcp:8081` ＋ `adb shell am start -a android.intent.action.VIEW -d "exp://127.0.0.1:8081" host.exp.exponent`。
- **点坐标前先截图确认布局**：设置页滚动后同一坐标会落到不同控件上，曾因此误判一次。
- **无线调试以 `IP:端口` 标识**：`192.168.31.31:39245` 与 `192.168.31.31:5555` 同 IP 同型号＝同一台手机的重复会话，去重后只装一次。
- **真机验收顺序**：`dumpsys package` 核版本 → `am force-stop` → 冷启动 → 截图确认前台是目标页 → 才报通过。
- **`INSTALL_FAILED_USER_RESTRICTED`＝MIUI「USB 安装」未放行**，属设备授权，不是包问题。

## 4. 清理与归档

- **删 APK 副本前先比 SHA-256**：`RNApp/build-*.apk` 与 `artifacts/` 归档件哈希相同才可删（曾据此零损失删掉一份 92,516,870 B 重复副本）。
- **铺包与迁移的 `*.旧版-YYYY-MM-DD` 一律保留**（已被 `.gitignore` 忽略），用户要回滚时直接改回原名。
- **`artifacts/` 保留全部版本 APK**；APK 不入库，但不得只留云端链接。

## 5. 审查与交付约定

- 走标准多智能体链：**Builder → Code Reviewer → QA → Supervisor**；单 task 只自审＋轻量自测，到交付单元边界才派 `code-reviewer → qa → supervisor`。
- **单文件资源级改动**（如 T15 启动画面）可由主窗口直接改＋真机取证，但必须在 HANDOFF 记一句「本轮未走派工链」及原因。
- 评审／验收文档落 `docs/review/`、`docs/qa/`；账本落 `docs/model/`，`model` 用 `provider/model` 精确写法，角色交付 PASS ≠ 整链验收。
- **HANDOFF 只留指针与现势**：本文件与 `docs/architecture-facts.md`、`docs/risks.md` 就是「别把 HANDOFF 写成档案馆」的落点。2026-11-10 拆过一次 42,683 B／287 行的 HANDOFF，此后新事实按三处归位，不再往 HANDOFF 里堆正文。
