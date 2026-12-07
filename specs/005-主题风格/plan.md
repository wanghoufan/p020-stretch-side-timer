# 实现方案｜主题风格

引用已批准 `intent.md` 与 `spec.md`。

已有代码与成熟实现：`RNApp/src/theme/themes.ts`（四套色板 token）、`RNApp/src/theme/useTheme.ts`（取色 hook）、`SettingsContext.theme`、各页面 `makeStyles(theme)`。优先复用。

实现路线：所有颜色、圆角、字重、发光等样式从主题 token 派生；设置页切换写 `@stretch/settings`；页面通过 hook 取当前主题，避免组件内写死颜色。

影响范围：全局样式层；不改变计时、音频、历史数据逻辑。

必要前置与责任：Android 真机逐页观察四套主题与状态栏颜色。

执行顺序及依赖：T001 先完成切换与全局生效，T002 再验证持久化与行为不变。

已验证成功／失败路径：主题 token 化后新增主题只改 `themes.ts`；写死颜色会在浅／深或换主题时暴露，已列为红线。

测试回归：按 AC 在 Android 真机验证四套主题与重启持久化；历史 PASS 属 V1.5.1。

回滚与风险：代码可回退；主题选择属用户设置，不覆盖、不清除。
