import type { Phase } from '../timer/useTimer';
import type { MusicPlayerPort } from './musicPlayer';
import { isPlayableTrack, type MusicTrack } from './musicTrack';

export type MusicPlaybackStatus = 'idle' | 'playing' | 'paused';

export interface MusicServiceOptions {
  player: MusicPlayerPort;
  getTracks: () => readonly MusicTrack[];
  getFallbackTracks: () => readonly MusicTrack[];
  getVolume: () => number;
  isEnabled: () => boolean;
  getLastTrackId: () => string | null;
  onTrackChanged?: (track: MusicTrack) => void;
  onError?: (error: unknown) => void;
}

/**
 * 背景音乐控制器（spec 009，参考 025 的 MusicService）。
 *
 * 以计时 `phase` 为准：
 * - running → 播放/继续；
 * - paused / remind → 暂停保位（换边音让路）；
 * - idle / finished → 停止并回到当前曲目开头。
 *
 * 私用曲库（46 首）加载失败时自动回退到 4 首 CC BY 兜底曲目，
 * 保证公开构建 / Expo Go 下音乐入口仍可用。
 */
export class MusicService {
  private readonly options: MusicServiceOptions;
  private readonly listeners = new Set<() => void>();

  private version = 0;
  private tracks: readonly MusicTrack[] = [];
  private index = 0;
  private loaded = false;
  private usingFallback = false;
  private unavailable = false;
  private status: MusicPlaybackStatus = 'idle';
  private failures = 0;

  constructor(options: MusicServiceOptions) {
    this.options = options;
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  getVersion = () => this.version;

  private notify() {
    this.version += 1;
    this.listeners.forEach((listener) => listener());
  }

  private currentTracks(): readonly MusicTrack[] {
    return this.usingFallback ? this.options.getFallbackTracks() : this.options.getTracks();
  }

  private startIndex(tracks: readonly MusicTrack[]): number {
    const lastId = this.options.getLastTrackId();
    const found = lastId ? tracks.findIndex((track) => track.id === lastId) : -1;
    return found >= 0 ? found : 0;
  }

  private ensureLoaded(): boolean {
    if (this.loaded && this.tracks.length > 0) return true;
    const tracks = this.currentTracks().filter(isPlayableTrack);
    if (!tracks.length) {
      this.unavailable = true;
      this.notify();
      return false;
    }
    this.tracks = tracks;
    this.index = this.startIndex(tracks);
    this.loaded = true;
    this.unavailable = false;
    try {
      this.options.player.load(tracks, this.index, {
        volume: this.options.getVolume(),
        autoplay: false,
        onTrackChanged: (nextIndex) => this.handleIndex(nextIndex),
        onError: (error) => this.handleError(error),
      });
      this.notify();
      return true;
    } catch (error) {
      this.handleError(error);
      return false;
    }
  }

  private handleIndex(nextIndex: number) {
    if (nextIndex < 0 || nextIndex >= this.tracks.length) return;
    if (nextIndex === this.index) return;
    this.index = nextIndex;
    this.options.onTrackChanged?.(this.tracks[nextIndex]);
    this.notify();
  }

  private handleError(error: unknown) {
    this.failures += 1;
    this.options.onError?.(error);
    if (!this.usingFallback) {
      const wasPlaying = this.status === 'playing';
      this.usingFallback = true;
      this.loaded = false;
      this.index = 0;
      this.tracks = [];
      if (this.ensureLoaded() && wasPlaying) {
        this.options.player.resume();
        this.status = 'playing';
      }
      this.notify();
      return;
    }
    this.unavailable = true;
    this.status = 'idle';
    this.notify();
  }

  /** 计时状态变化时调用；音乐开关关闭时强制停止。 */
  sync(phase: Phase) {
    if (!this.options.isEnabled()) {
      this.stop();
      return;
    }
    if (phase === 'running') {
      if (!this.ensureLoaded()) return;
      this.options.player.resume();
      this.status = 'playing';
      this.notify();
      return;
    }
    if (phase === 'paused' || phase === 'remind') {
      this.options.player.pause();
      if (this.status === 'playing') this.status = 'paused';
      this.notify();
      return;
    }
    this.stop();
  }

  /** 开关/音量变化时刷新；关闭时立即停。 */
  refresh() {
    this.options.player.setVolume(this.options.getVolume());
    if (!this.options.isEnabled()) {
      this.stop();
      return;
    }
    // 开启后先把曲库装进队列，设置页/计时页立刻能显示当前曲名与总数
    this.ensureLoaded();
  }

  stop() {
    this.options.player.pause();
    this.options.player.seekToStart();
    if (this.status !== 'idle') {
      this.status = 'idle';
      this.notify();
    }
  }

  next() {
    if (!this.ensureLoaded() || this.tracks.length < 2) return;
    const nextIndex = (this.index + 1) % this.tracks.length;
    this.index = nextIndex;
    this.status = this.status === 'idle' ? 'paused' : this.status;
    this.options.onTrackChanged?.(this.tracks[nextIndex]);
    this.notify();
    this.options.player.next();
  }

  previous() {
    if (!this.ensureLoaded() || this.tracks.length < 2) return;
    const nextIndex = (this.index - 1 + this.tracks.length) % this.tracks.length;
    this.index = nextIndex;
    this.status = this.status === 'idle' ? 'paused' : this.status;
    this.options.onTrackChanged?.(this.tracks[nextIndex]);
    this.notify();
    this.options.player.previous();
  }

  getCurrentTrack(): MusicTrack | null {
    return this.tracks[this.index] ?? null;
  }

  getCurrentIndex(): number {
    return this.index;
  }

  getTrackCount(): number {
    return this.tracks.length;
  }

  getStatus(): MusicPlaybackStatus {
    return this.status;
  }

  isUnavailable(): boolean {
    return this.unavailable;
  }

  isUsingFallback(): boolean {
    return this.usingFallback;
  }
}
