const { withDangerousMod } = require('expo/config-plugins');
const fs = require('fs');
const path = require('path');

/**
 * 补齐 Android 启动图标位图（2026-12-07）。
 *
 * Expo 默认只生成 adaptive icon XML，蒲公英取不到位图会显示字母占位图。
 * 这里把 assets/android-icons/ic_launcher-<density>.png 复制到 res/mipmap-<density>/ic_launcher.png，
 * 与 adaptive XML 共存；只影响图标资源，不改业务代码。
 */
const DENSITIES = ['mdpi', 'hdpi', 'xhdpi', 'xxhdpi', 'xxxhdpi'];

module.exports = function withAndroidLauncherIcons(config) {
  return withDangerousMod(config, [
    'android',
    async (config) => {
      const appRoot = config.modRequest.projectRoot;
      const sourceRoot = path.join(appRoot, 'assets', 'android-icons');
      const resRoot = path.join(
        config.modRequest.platformProjectRoot,
        'app',
        'src',
        'main',
        'res'
      );

      for (const density of DENSITIES) {
        const source = path.join(sourceRoot, `ic_launcher-${density}.png`);
        if (!fs.existsSync(source)) {
          console.warn(`[withAndroidLauncherIcons] 缺少 ${source}`);
          continue;
        }
        const targetDir = path.join(resRoot, `mipmap-${density}`);
        await fs.promises.mkdir(targetDir, { recursive: true });
        // Expo 默认生成 ic_launcher.webp；同名 PNG 会触发 Duplicate resources，
        // 先移除同密度的 webp/png，再写入我们的 PNG。
        for (const name of ['ic_launcher.webp', 'ic_launcher.png']) {
          await fs.promises.rm(path.join(targetDir, name), { force: true });
        }
        await fs.promises.copyFile(source, path.join(targetDir, 'ic_launcher.png'));
      }
      console.log('[withAndroidLauncherIcons] 已写入 5 档 mipmap PNG');
      return config;
    },
  ]);
};
