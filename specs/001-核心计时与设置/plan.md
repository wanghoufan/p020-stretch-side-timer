# 实现方案｜核心计时与设置

引用已批准 `intent.md` 与 `spec.md`。

已有代码与成熟实现：`RNApp/src/timer/useTimer.ts`（idle／running／paused／remind／finished 状态机，`endAt` 绝对时间戳校正）、`RNApp/src/store/SettingsContext.tsx`（AsyncStorage `@stretch/settings`）、`RNApp/src/screens/TimerScreen.tsx`、`RNApp/src/screens/SettingsScreen.tsx`、`RNApp/src/navigation/BottomTabs.tsx`。优先复用，不重写。

实现路线：沿用现有 React Native 组件与 Context；计时按 `Date.now()` 结算剩余，App 回前台立即结算；设置字段变更即写 AsyncStorage。影响范围仅计时与设置相关模块，不涉及后端与数据库。

必要前置与责任：Android 真机（Expo Go 或 APK）用于交互验收；构建环境见 `docs/architecture-facts.md`。

执行顺序及依赖：见 `tasks.md`；T001 为其余任务的基础。

已验证成功／失败路径：`endAt` 校正确保锁屏后回来不丢时间；`npx expo run:android` 不跑 prebuild，不作为验收路径。

测试回归：按 AC 在 Android 真机验证；历史 PASS 属 V1.5.1，当前 V1.8.0 未全量回归。

回滚与风险：代码回滚以 Git 为准；数据不回滚、不清除。风险：系统后台限制可能影响长时间计时，见 `docs/risks.md`。
