# 实现方案｜音效与背景音

引用已批准 `intent.md` 与 `spec.md`。

已有代码与成熟实现：`RNApp/src/sounds/playSound.ts`（expo-audio 播放、`seekTo` 时序处理）、`RNApp/src/constants.ts`（`SOUNDS`、`BACKGROUND_SOUNDS`、`MUSIC_ATTRIBUTION`）、`RNApp/scripts/generate-sounds.py`（提醒音合成与 `--analyze`）、`RNApp/scripts/prepare-music.py`（交叉淡化 + loudnorm）、`SettingsScreen.tsx`（分组、试听、署名）。

实现路线：提醒音全部由脚本合成，峰值／主频／时长可复测；播放时申请音频焦点（`interruptionMode: 'duckOthers'`），播完释放；背景音与提醒音共用播放封装，按 `phase` 暂停／继续；颜色与控件走主题。

影响范围：音频资源、播放封装、设置页分组与模式编辑弹窗；不改计时状态机主逻辑。

必要前置与责任：真机扬声器用于听感与音量让路验证；轻音乐版权署名不得删减。

执行顺序及依赖：T001／T002 先保证提醒音可用且指标达标；T004／T005 完成背景音与署名；T003／T006 依赖真机人耳验证。

已验证成功／失败路径：`seekTo` 异步与 `play()` 同步的时序问题已在 V1.4 修复；响度不能靠 `dumpsys audio` 判定，只能人耳。

测试回归：脚本 `--analyze` 复测峰值／主频／时长；真机试听换边音、轻音乐循环与其他 App 音量让路。

回滚与风险：旧音效保留在 `artifacts/sounds-v1-backup/`；曲目增删须同步 `MUSIC_ATTRIBUTION`。风险见 `docs/risks.md` R7／R8／R9。
