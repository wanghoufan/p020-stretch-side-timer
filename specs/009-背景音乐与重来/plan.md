# 实现方案｜背景音乐与重来

> 状态：2026-12-07 已按 A3／B1／C3 实现，V1.9.0/7 私用包真机验收；「导入音乐」后置。验收证据见 `evidence/真机验收-V1.9.0-2026-12-07.md`。

引用已批准 `intent.md` 与 `spec.md`。

## 1. 025 项目可复用点（只读调研）

| 025 位置 | 能力 | 对本项目的用法 |
|---|---|---|
| `src/services/music/musicService.ts` | 按 RunnerState 起停、列表循环、暂停保位、全局记忆、失败跳过 | 借鉴状态驱动与播放列表模型，按本项目 `phase` 适配 |
| `src/services/music/expoAudioMusicPlayer.ts` | `expo-audio` 原生 `AudioPlaylist`，`loop: 'all'`，自动下一首/末首回绕 | 直接复用该适配思路；本项目已用 expo-audio，版本同代 |
| `src/services/music/musicPlayer.ts` | 播放端口（load/resume/pause/next/previous/setVolume） | 保留端口分层，便于测试与替换 |
| `src/features/runner/components/RunnerMusicControls.tsx` | 开关、当前曲名、上一首/下一首、音量 | 首版只取开关与当前曲名；上一首/下一首/音量待确认 |
| `src/features/runner/domain/runnerMachine.ts` 的 `applyRestartStep` | 「重来」只重做当前动作，保持暂停态，不重置流程 | 按同样语义实现 `restartSide()` |
| `src/services/music/builtinTracks.ts` | 46 首内置商业歌曲，约 212MB | **不直接搬进公开包**；版权与体积均不适合 |

025 自己的 `docs/risks.md` 已写明：内置商业歌曲「个人自用可接受；一旦公开分发/上架，需先确认版权授权，否则替换为可商用素材」。本项目 GitHub 与蒲公英均为公开分发，必须按这条处理。

## 2. 020 现状

- `RNApp/src/constants.ts` 的 `BACKGROUND_SOUNDS` 已有 5 种环境音 + 4 首轻音乐 + `off`；`MUSIC_ATTRIBUTION` 已覆盖 4 首 Incompetech CC BY 4.0 曲目。
- `RNApp/src/timer/useTimer.ts` 在 `phase === 'running' && backgroundSound !== 'off'` 时循环播放背景音，其他状态停止。
- `RNApp/src/screens/TimerScreen.tsx` 目前只有开始、暂停、继续、结束，以及完成后的「再来一次」（`reset` 整组）。
- `RNApp/src/store/SettingsContext.tsx` 用 AsyncStorage 持久化设置与模式。
- `RNApp/package.json`：`expo-audio ~57.0.5`，与 025 的播放列表方案同代，可用 `AudioPlaylist`。

## 3. 技术路线

1. **新增音乐模块**：`RNApp/src/music/`（`musicService.ts`、`musicPlayer.ts`、`expoAudioMusicPlayer.ts`、`tracks.ts`）。按 020 的目录与命名适配，不复制 025 的包名 `com.stretchroutine.v1` 或 `android.resource://` 路径；曲目用 Metro 静态 `require` 或现有 `assets/music/` 资源。
2. **设置模型**：`Settings` 增加 `musicEnabled: boolean`（默认 `false`，避免升级后突然出声）、`musicVolume: number`（默认 0.5，0–100% 档位）与 `musicLastTrackId: string | null`（记住上次曲目）。持久化仍走 `@stretch/settings`，不改存储键。
3. **状态联动**：音乐与计时 `phase` 对齐——`running` 播放、`paused` 暂停保位、`remind` 暂停、`finished`/`idle` 停止。提醒音响起时音乐让路，提醒结束后恢复。
4. **与现有背景音互斥**：`musicEnabled === true` 时，`useTimer` 的背景音 effect 不播放 `backgroundSound`；设置页把背景音选项置灰并提示「音乐开启时背景音暂停」。不覆盖用户原来的 `backgroundSound` 值，关闭音乐后自动恢复。避免两层循环叠音。
5. **重来**：`useTimer` 增加 `restartSide()`：仅在 `running`/`paused` 生效；把 `remainingSec` 重置为 `perSideSeconds`，`endAtRef` 重置为现在 + 满时长；`side` 不变、已完成段数不变、不写历史；暂停时重来后保持暂停（与 025 一致）。`TimerScreen` 在 `running`/`paused` 显示「重来」，`remind`/`finished` 不显示或禁用。
6. **UI**：计时页动作区增加一个次要按钮「重来」；音乐控制按 025 标准做成两行——第一行「背景音乐」+ 当前曲名 + 开关，第二行「上首 / 7 / 46 / 下首」+「− 70% +」。设置页提供同一组开关、音量、播放列表入口。文案进 `strings.zh.ts` / `strings.en.ts`，颜色走主题 token，遵守小屏与字号下限。

## 4. 音乐源：A3 决策（025 的 46 首，本地自用不分发）

用户 2026-12-07 选定 **A3**：使用 025 的 46 首曲库，**不分发**，只做本地个人使用的 APK。

| 项 | 事实 |
|---|---|
| 来源 | 025 项目 `android/app/src/main/res/raw/music_track_000..045.mp3` |
| 数量／体积 | 46 首，约 212MB |
| 版权 | 025 自有风险文档写明：商业歌曲个人自用可接受；公开分发/上架需先确认授权 |
| 本项目边界 | 不 commit 曲目、不 push 到 GitHub、不上传蒲公英；只构建本地 APK 自用 |

落地方式（待批准后实施）：

1. 新增本地目录 `RNApp/assets/music-private/`，把 46 首 mp3 放进去；该目录与生成的 `tracks.private.ts` 一起加入 `.gitignore`，不进公开仓。
2. 用本地脚本生成静态曲目表（Metro 只能解析静态 `require`），文件名解析出「歌曲 - 歌手」；生成物只在本机存在。
3. 公开仓保留 4 首 CC BY 轻音乐的兜底曲目表；缺私用曲库时公开构建仍可编译，音乐入口只显示 4 首。私用构建时由本地生成表覆盖为 46 首。
4. 本地 APK 体积预计从 88MB 增至约 300MB；安装前确认设备剩余空间。
5. 不上传蒲公英、不 push 含曲目的分支；如果以后要公开分发，必须先换成可商用素材（回到 B 方案）。

## 5. 影响范围

- 新增：`RNApp/src/music/*`；本地 `RNApp/assets/music-private/`（git 忽略）
- 修改：`SettingsContext.tsx`、`useTimer.ts`、`TimerScreen.tsx`、`SettingsScreen.tsx`、`strings.zh.ts`、`strings.en.ts`、`constants.ts`（若曲目表放在此处）、`.gitignore`
- 新增脚本：本地曲目表生成脚本（不写死绝对路径，用 `--source` 参数或环境变量）
- 不改：包名、签名、计时核心算法、历史记录结构、现有 8 种提醒音
- 数据：只新增设置字段，不迁移、不清除用户数据；旧数据缺字段按默认值处理

## 6. 测试与验收

- `cd RNApp && npx tsc --noEmit`
- Android 真机：音乐开关、开始/暂停/继续/结束、上一首/下一首、音量、重来当前边、边号与历史不变、背景音互斥、中英文、四套主题、小屏不重叠
- 私用包专项：46 首离线可播、飞行模式可用、APK 体积与安装空间、`unzip -l` 抽查 mp3 数量、公开仓 `git status` 不含曲目
- 构建：`eas build --local` 产物；`dumpsys` 核对版本；首次发布仍按既有签收流程
- 结构：`check-sdd.mjs`

## 7. 回滚与风险

- 音乐默认关闭，出问题可先关闭开关；代码回滚以 Git 为准。
- 主要风险：商业音乐版权、APK 体积、音频焦点与提醒音让路、与现有背景音叠音、锁屏/后台播放边界。
- 风险记录进 `docs/risks.md`；不在本轮扩大到后台播放与通知栏控制。
