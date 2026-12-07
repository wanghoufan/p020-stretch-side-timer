const { withDangerousMod } = require('expo/config-plugins');
const fs = require('fs');
const path = require('path');

/**
 * 把本地私用曲库复制进 Android res/raw（2026-12-07，spec 009）。
 *
 * 真源：RNApp/assets/music-private/music_track_*.mp3（git 忽略，仅本地存在）。
 * 目标：android/app/src/main/res/raw/，供 android.resource://<pkg>/raw/music_track_NNN 播放。
 *
 * 公开仓不含这些 mp3；没有该目录时插件静默跳过，App 仍可编译，
 * 音乐播放会在运行时回退到 4 首 CC BY 轻音乐。
 */
module.exports = function withPrivateMusic(config) {
  return withDangerousMod(config, [
    'android',
    async (config) => {
      if (process.env.EXPO_PUBLIC_MUSIC_LIBRARY === 'public') {
        console.log('[withPrivateMusic] public 模式：跳过私用曲库复制');
        return config;
      }
      const appRoot = config.modRequest.projectRoot;
      // Expo 在不同构建通道下 projectRoot 可能是 RNApp 或仓库根；两处都探一下。
      const candidates = [
        path.join(appRoot, 'assets', 'music-private'),
        path.join(config.modRequest.platformProjectRoot, '..', 'assets', 'music-private'),
      ];
      const sourceDir = candidates.find((candidate) => fs.existsSync(candidate));
      const rawDir = path.join(
        config.modRequest.platformProjectRoot,
        'app',
        'src',
        'main',
        'res',
        'raw'
      );

      if (!sourceDir) {
        console.warn(
          '[withPrivateMusic] 未找到 assets/music-private，跳过私用曲库；已查：' +
            candidates.join(' | ')
        );
        return config;
      }

      const files = (await fs.promises.readdir(sourceDir)).filter((name) =>
        /^music_track_\d{3}\.mp3$/i.test(name)
      );
      if (!files.length) {
        console.warn('[withPrivateMusic] assets/music-private 下没有 music_track_NNN.mp3');
        return config;
      }

      await fs.promises.mkdir(rawDir, { recursive: true });
      // 清掉上一次 prebuild 可能残留的同名曲目，保证曲目集合与本地目录一致
      const existing = await fs.promises.readdir(rawDir);
      await Promise.all(
        existing
          .filter((name) => /^music_track_\d{3}\.mp3$/i.test(name))
          .map((name) => fs.promises.rm(path.join(rawDir, name), { force: true }))
      );
      await Promise.all(
        files.map((name) =>
          fs.promises.copyFile(path.join(sourceDir, name), path.join(rawDir, name))
        )
      );
      console.log(`[withPrivateMusic] 已复制 ${files.length} 首私用曲目到 res/raw`);
      return config;
    },
  ]);
};
