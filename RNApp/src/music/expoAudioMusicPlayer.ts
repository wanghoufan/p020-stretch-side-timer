import { createAudioPlaylist, type AudioPlaylist, type AudioSource } from 'expo-audio';
import type { MusicPlayerPort, MusicPlaylistLoadOptions } from './musicPlayer';
import type { MusicTrack } from './musicTrack';

/**
 * expo-audio 适配器（spec 009，参考 025 的 playlists 方案）。
 *
 * 用原生 `AudioPlaylist` + `loop: 'all'`：一首播完自动下一首，末首回到第一首，
 * 手动上一首/下一首也走同一个原生队列。原生模块延迟创建，Expo Go / 测试环境
 * 缺少模块时只回报错误，不把整个 App 拖崩。
 */
function toSource(track: MusicTrack): AudioSource {
  if (track.uri) return { uri: track.uri };
  if (typeof track.assetId === 'number') return track.assetId;
  throw new Error(`曲目 ${track.id} 没有可播放源`);
}

function clampVolume(value: number): number {
  return Math.min(1, Math.max(0, Number.isFinite(value) ? value : 1));
}

export function createExpoAudioMusicPlayer(): MusicPlayerPort {
  let playlist: AudioPlaylist | null = null;
  let subscriptions: { remove(): void }[] = [];
  let handlers: MusicPlaylistLoadOptions | null = null;
  let lastIndex = -1;

  function detach() {
    subscriptions.forEach((subscription) => {
      try {
        subscription.remove();
      } catch {
        // 原生对象可能已释放
      }
    });
    subscriptions = [];
  }

  function reportIndex(index: number) {
    if (!handlers || index < 0 || index === lastIndex) return;
    lastIndex = index;
    handlers.onTrackChanged(index);
  }

  function attach(target: AudioPlaylist) {
    subscriptions.push(
      target.addListener('trackChanged', ({ currentIndex }) => reportIndex(currentIndex))
    );
    subscriptions.push(
      target.addListener('playlistStatusUpdate', (status) => {
        if (status.currentIndex !== lastIndex) reportIndex(status.currentIndex);
      })
    );
  }

  function ensurePlaylist(sources: AudioSource[]): AudioPlaylist {
    if (!playlist) {
      playlist = createAudioPlaylist({ sources, loop: 'all', updateInterval: 500 });
      attach(playlist);
      return playlist;
    }
    playlist.clear();
    sources.forEach((source) => playlist?.add(source));
    return playlist;
  }

  return {
    load(tracks: readonly MusicTrack[], startIndex: number, options: MusicPlaylistLoadOptions) {
      handlers = options;
      lastIndex = Math.max(0, startIndex);
      try {
        const target = ensurePlaylist(tracks.map(toSource));
        target.volume = clampVolume(options.volume);
        const safeIndex = Math.max(0, Math.min(startIndex, Math.max(0, tracks.length - 1)));
        target.skipTo(safeIndex);
        if (options.autoplay) target.play();
        else target.pause();
      } catch (error) {
        handlers.onError(error);
      }
    },
    resume() {
      try {
        playlist?.play();
      } catch (error) {
        handlers?.onError(error);
      }
    },
    pause() {
      try {
        playlist?.pause();
      } catch (error) {
        handlers?.onError(error);
      }
    },
    next() {
      try {
        playlist?.next();
      } catch (error) {
        handlers?.onError(error);
      }
    },
    previous() {
      try {
        playlist?.previous();
      } catch (error) {
        handlers?.onError(error);
      }
    },
    setVolume(volume: number) {
      try {
        if (playlist) playlist.volume = clampVolume(volume);
      } catch {
        // 尚未加载时忽略
      }
    },
    seekToStart() {
      try {
        playlist?.seekTo(0).catch(() => undefined);
      } catch {
        // 尚未加载时忽略
      }
    },
    dispose() {
      detach();
      try {
        playlist?.destroy();
      } catch {
        // 已释放
      }
      playlist = null;
      handlers = null;
      lastIndex = -1;
    },
  };
}
