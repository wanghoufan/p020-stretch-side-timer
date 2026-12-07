import type { MusicTrack } from './musicTrack';

export interface MusicPlaylistLoadOptions {
  /** 0..1，已含用户音量；提醒音让路由上层暂停实现。 */
  volume: number;
  /** 是否立即播放；false 时只定位队列。 */
  autoplay: boolean;
  /** 原生播放列表切歌（自动或手动）时回报索引。 */
  onTrackChanged: (index: number) => void;
  /** 加载 / 播放失败时回报，供上层回退到兜底曲库。 */
  onError: (error: unknown) => void;
}

/** 播放端口：把 expo-audio 的 AudioPlaylist 藏在适配器后面，便于替换与测试。 */
export interface MusicPlayerPort {
  load(
    playlist: readonly MusicTrack[],
    startIndex: number,
    options: MusicPlaylistLoadOptions
  ): void;
  resume(): void;
  pause(): void;
  next(): void;
  previous(): void;
  setVolume(volume: number): void;
  /** 停止后回到当前曲目的开头（保留“上次听到哪首”的索引）。 */
  seekToStart(): void;
  dispose?(): void;
}
