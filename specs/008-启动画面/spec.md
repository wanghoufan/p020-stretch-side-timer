# 功能需求｜启动画面

引用 `intent.md`。

| FR | 用户可观察需求 |
|---|---|
| FR-001 | 冷启动时展示品牌化启动画面：桃色 `#FFD9C7` 全屏、吉祥物居中，随后进入计时页 |
| FR-002 | 安装包内启动画面背景色与英文桌面名正确 |
| FR-003 | 三台在役红米真机覆盖安装 V1.8.0 并可正常冷启动 |

## 验收标准

| AC | FR | 通过条件 |
|---|---|---|
| AC-001 | FR-001 | `am force-stop` 后冷启动，第 2 帧内出现启动画面：桃色铺满、吉祥物居中无裁切无拉伸，随后正常进入计时器页 |
| AC-002 | FR-002 | `aapt2` 复核 `color/splashscreen_background = #ffffd9c7`、`application-label-en = Stretch Timer`、versionName 1.8.0／versionCode 6 |
| AC-003 | FR-003 | 三台真机覆盖安装 V1.8.0，`dumpsys` 版本一致，冷启动正常 |
