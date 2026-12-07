# 实现方案｜模式与时间流速

引用已批准 `intent.md` 与 `spec.md`。

已有代码与成熟实现：`RNApp/src/constants.ts`（`Mode` 接口）、`SettingsContext.tsx`（`@stretch/modes`、`@stretch/activeMode`、CRUD）、`TimerScreen.tsx`（垂直模式列表）、`SettingsScreen.tsx`（模式管理 Modal 与流速滑块）、`useTimer.ts`（按流速调整计时）。优先复用。

实现路线：模式保存设置快照（不含 `language`）；启用模式时把快照写回当前设置，并显式保留当前语言；保存当前时按模板生成名称；流速只影响显示与计时推进速率，不改变段数逻辑。

影响范围：设置、首页、模式编辑弹窗与计时推进；不改音频与主题底层。

必要前置与责任：Android 真机验证 CRUD、持久化与 100 倍速。

执行顺序及依赖：T001 先列表，T002 CRUD，T003 命名，T004 流速。

已验证成功／失败路径：模式切换不得重置语言，已在 T14 静态核对中确认恢复函数显式带回当前语言。

测试回归：按 AC 在 Android 真机验证；历史 PASS 属 V1.5.1。

回滚与风险：模式数据属用户数据，不删除、不清空；代码可回退。风险见 `docs/risks.md` R8／R9。
