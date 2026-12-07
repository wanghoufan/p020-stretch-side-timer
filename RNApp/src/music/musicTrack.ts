/**
 * 背景音乐曲目模型（spec 009）。
 *
 * 两种来源共用同一形状：
 * - 025 私用曲库：`uri` 指向 android.resource://<pkg>/raw/music_track_NNN；
 * - 兜底 4 首 CC BY 轻音乐：`assetId` 为 Metro require 的资源 id。
 */
export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  /** android.resource:// 或本地文件 URI */
  uri?: string;
  /** Metro 资源 id（require 的返回值） */
  assetId?: number;
}

export function isPlayableTrack(track: MusicTrack): boolean {
  return Boolean(track.uri) || typeof track.assetId === 'number';
}

/** 界面显示：`歌曲 · 歌手`；没有歌手时只显示歌曲名 */
export function trackDisplayName(track: MusicTrack): string {
  return track.artist ? `${track.title} · ${track.artist}` : track.title;
}
