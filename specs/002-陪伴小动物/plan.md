# 实现方案｜陪伴小动物

引用已批准 `intent.md` 与 `spec.md`。

已有代码与成熟实现：`RNApp/src/components/Pet.tsx`（emoji 渲染 + 四状态 + Animated 动画）、`RNApp/src/components/PromptBanner.tsx`（换边／完成提示）、`RNApp/src/constants.ts` 的动物选项、`SettingsContext` 的 `pet` 字段。优先复用。

实现路线：按计时 `phase` 映射动物状态；动画使用 React Native Animated，避免引入额外动画库；颜色走主题 token。

影响范围：仅计时页动物组件与设置页动物选项，不改计时与音频逻辑。

必要前置与责任：Android 真机观察动画与状态切换。

执行顺序及依赖：T001 先完成选择与持久化，T002 再验证四状态联动。

已验证成功／失败路径：emoji 渲染在 Android 真机正常；低端机长时间动画可能掉帧，列入风险观察。

测试回归：按 AC 在 Android 真机验证；历史 PASS 属 V1.5.1。

回滚与风险：组件可回退到上一版；不涉及数据迁移。
