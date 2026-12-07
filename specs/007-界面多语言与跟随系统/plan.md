# 实现方案｜界面多语言与跟随系统

引用已批准 `intent.md` 与 `spec.md`。

已有代码与成熟实现：`RNApp/src/i18n/strings.zh.ts`（`StringKey` 真源）、`strings.en.ts`（`Record<StringKey, string>`）、`index.tsx`（`LANGUAGES`、`I18nProvider`、`useT`、`resolveLanguage`）、`RNApp/plugins/withAndroidAppLocales.js`（prebuild 后生成 `values-en/strings.xml`）、`SettingsContext.language`。优先复用。

实现路线：文案按语言分文件；`I18nProvider` 位于最外层，语言变化只更新 Context，不重挂载导航与计时；`system` 由 `resolveLanguage(code, systemLocaleTag)` 解析，命中 zh／en 则跟随，否则回落 zh；`useLocales()` 订阅系统语言变化；桌面名由 config plugin 在 prebuild 后写入，不手写 res。

影响范围：i18n 层、设置页语言分组、App 顶层 Provider、Android config plugin；不改计时与音频主逻辑。

必要前置与责任：Android 真机分别用中文／英文系统验证；第二台设备屏幕故障时只能记录为阻塞。

执行顺序及依赖：T001 先完成中英切换；T002 依赖 T001 增跟随系统；T003 验证扩展结构。

已验证成功／失败路径：手写 `android/app/src/main/res/values-en` 会被 `eas build --local` 的 prebuild 冲掉，已改为 plugin；系统 `configChanges=locale` 导致 Provider 挂载时只读一次不跟随，已改用 `useLocales()`。

测试回归：按 AC 在真机验证三页、弹窗、导航、桌面名与持久化；`resolveLanguage` 12 用例实跑。

回滚与风险：语言设置属用户数据，不覆盖、不清除；代码可回退。风险见 `docs/risks.md` R1／R4。
