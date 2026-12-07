# 实现方案｜启动画面

引用已批准 `intent.md` 与 `spec.md`。

已有代码与成熟实现：`RNApp/app.json` 的 `expo-splash-screen` 插件配置（`imageWidth: 288`、`resizeMode: contain`、`backgroundColor: #FFD9C7`）、`RNApp/assets/splash-icon.png`（透明底小狗 + 秒表徽章）、`RNApp/plugins/withAndroidAppLocales.js`（英文桌面名）。优先复用。

实现路线：启动画面真源为 `app.json` 插件配置 + 透明底图源；`eas build --local` 在 prebuild 阶段合成 288dp 画布与 `res/values`；不手写 `android/app/src/main/res`。内容 bbox 对角线取画布边长 64%，确保落在 Android 12+ 可见圆内。

影响范围：仅启动画面资源与构建配置；不改计时、音频、i18n 业务逻辑。

必要前置与责任：真机冷启动逐帧截图；产物用 `aapt2`／`aapt` 复核。

执行顺序及依赖：T001 资源与配置，T002 产物自检，T003 真机覆盖安装。

已验证成功／失败路径：`imageWidth` 给 288 否则内容二次缩小；秒表徽章放角落会被圆切掉；图源保持透明底、背景色交给插件。

测试回归：`eas build --local` 产物 + `dumpsys` + 冷启动截图；历史 PASS 属 V1.8.0。

回滚与风险：保留旧 splash 资源与归档 APK；不覆盖已验收包。风险见 `docs/risks.md` R1／R2。
