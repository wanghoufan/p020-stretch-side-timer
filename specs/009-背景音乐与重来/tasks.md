# 任务台账｜背景音乐与重来

Task ID 稳定；完成一项、检查一项、回填一项。`IMPLEMENTED` 不等于 `DONE`；`DONE/PASS` 必须有真实版本与有效证据；历史 PASS 只属当次版本。

| Task | AC | 任务 | 状态 | 验收 | 版本 | 证据 | 下一步/原因 |
|---|---|---|---|---|---|---|---|
| T001 | AC-006 | 私用曲库落位：46 首复制到 git 忽略目录 + 静态曲目表 + `.gitignore` | DONE | PASS | V1.9.0 | evidence/真机验收-V1.9.0-2026-12-07.md | 46 首仅本地；APK 内 46 个 music_track 资源 |
| T002 | AC-001,AC-007 | 025 音乐播放服务与列表循环（`RNApp/src/music/`） | IMPLEMENTED | PARTIAL | V1.9.0 | evidence/真机验收-V1.9.0-2026-12-07.md | 手动上首/下首与起播已验；整首自动下一首/末首回绕未实测，待补 |
| T003 | AC-001,AC-007 | 设置模型与持久化：`musicEnabled`、`musicVolume`、`musicLastTrackId` | DONE | PASS | V1.9.0 | evidence/真机验收-V1.9.0-2026-12-07.md | 强杀重开后开关/曲目/音量保持 |
| T004 | AC-001,AC-007 | 设置页/计时页：开关、当前曲名、上首/下首、音量 | DONE | PASS | V1.9.0 | evidence/真机验收-V1.9.0-2026-12-07.md | 两行布局无重叠 |
| T005 | AC-002 | 音乐与现有背景音互斥、关闭后恢复 | DONE | PASS | V1.9.0 | evidence/真机验收-V1.9.0-2026-12-07.md | 选时钟滴答后音乐自动关闭 |
| T006 | AC-003,AC-004 | `useTimer.restartSide()` 与「重来」按钮 | DONE | PASS | V1.9.0 | evidence/真机验收-V1.9.0-2026-12-07.md | 暂停态重来回 01:00，边数 1/15 不变 |
| T007 | AC-005 | 中英文案、主题颜色、小屏布局 | DONE | PASS | V1.9.0 | evidence/真机验收-V1.9.0-2026-12-07.md | 中英 + 四套主题均已切换验证 |
| T008 | AC-001,AC-003,AC-005,AC-006,AC-007 | `tsc`＋Android 真机验收＋`eas build --local` 私用包＋公开仓无曲目检查 | DONE | PASS | V1.9.0 | evidence/真机验收-V1.9.0-2026-12-07.md;evidence/推送-V1.9.0-2026-12-07.md | 253MB APK，1.9.0/7；已推 4 台；公开仓无曲目 |
| T009 | AC-006 | 公开 1.9.0 功能版（无 46 首，4 首 CC BY 兜底）构建、真机验证与蒲公英上传 | DONE | PASS | V1.9.0 | evidence/公开版-V1.9.0-2026-12-07.md | 1.9.0/9，41.6MB；APK 无 46 首；蒲公英 PASS |
