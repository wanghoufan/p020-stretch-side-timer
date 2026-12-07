const { withGradleProperties } = require('expo/config-plugins');

/**
 * 本地构建内存/ABI 配置（2026-12-07）。
 *
 * 4 个 ABI + 默认 2GiB 堆在本地构建时会把 Gradle daemon 顶崩；
 * 目标真机均为 arm64，这里固定 arm64-v8a 并提高堆上限。
 * 只影响生成的 android/gradle.properties，不改业务代码。
 */
module.exports = function withGradleMemory(config) {
  return withGradleProperties(config, (config) => {
    const props = config.modResults;
    const set = (key, value) => {
      const existing = props.find((item) => item.type === 'property' && item.key === key);
      if (existing) existing.value = value;
      else props.push({ type: 'property', key, value });
    };
    set('org.gradle.jvmargs', '-Xmx4g -XX:MaxMetaspaceSize=1g -Dfile.encoding=UTF-8');
    set('org.gradle.workers.max', '2');
    set('org.gradle.parallel', 'false');
    set('org.gradle.daemon', 'false');
    set('reactNativeArchitectures', 'arm64-v8a');
    // 保留 res/mipmap-*/ic_launcher.png 等资源路径名，避免蒲公英图标预检
    // 只看到混淆后的 res/XX.png 而误判 ICON_ABSENT。
    set('android.enableResourceOptimizations', 'false');
    set('android.enableResourceNameObfuscation', 'false');
    return config;
  });
};
