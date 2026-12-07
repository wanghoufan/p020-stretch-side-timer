import { BACKGROUND_SOUNDS } from '../constants';
import type { MusicTrack } from './musicTrack';

/**
 * 兜底曲目：本项目已打包的 4 首 CC BY 4.0 轻音乐（spec 003）。
 *
 * 私用曲库缺失或加载失败时使用，保证公开构建 / Expo Go 下音乐入口仍有可播放内容。
 */
const MUSIC_META: Record<string, { title: string; artist: string }> = {
  senbazuru: { title: 'Senbazuru', artist: 'Kevin MacLeod' },
  reminiscing: { title: 'Reminiscing', artist: 'Kevin MacLeod' },
  reawakening: { title: 'Reawakening', artist: 'Kevin MacLeod' },
  facile: { title: 'Facile', artist: 'Kevin MacLeod' },
};

export const FALLBACK_TRACKS: readonly MusicTrack[] = BACKGROUND_SOUNDS.filter(
  (sound) => sound.group === 'music'
).map((sound) => {
  const meta = MUSIC_META[sound.id] ?? { title: sound.id, artist: 'Kevin MacLeod' };
  return {
    id: `fallback_${sound.id}`,
    title: meta.title,
    artist: meta.artist,
    assetId: sound.file,
  };
});
