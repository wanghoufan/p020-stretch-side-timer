import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef } from 'react';
import type { Phase } from '../timer/useTimer';
import { useSettings } from '../store/SettingsContext';
import { createExpoAudioMusicPlayer } from './expoAudioMusicPlayer';
import { MusicService } from './musicService';
import { PRIVATE_TRACKS } from './tracks';
import { FALLBACK_TRACKS } from './fallbackTracks';

interface MusicContextValue {
  service: MusicService;
  sync: (phase: Phase) => void;
}

const MusicContext = createContext<MusicContextValue | undefined>(undefined);

/**
 * 公开版构建开关（spec 009）：
 * - 未设置 / private：使用 025 的 46 首私用曲库；
 * - public：只用 4 首 CC BY 兜底曲目，不引用 46 首私用资源。
 * 由 `EXPO_PUBLIC_MUSIC_LIBRARY=public` 在构建时注入，见 eas.json 的 public profile。
 */
const PUBLIC_MUSIC_LIBRARY = process.env.EXPO_PUBLIC_MUSIC_LIBRARY === 'public';

/**
 * 背景音乐 Provider（spec 009）。
 *
 * 服务单例在 App 生命周期内保持；设置用 ref 读取最新值，避免每次设置变化重建服务。
 * 计时页在 phase 变化时调用 `sync(phase)`，音乐随计时播放/暂停/停止。
 */
export function MusicProvider({ children }: { children: React.ReactNode }) {
  const { settings, update } = useSettings();
  const settingsRef = useRef(settings);
  settingsRef.current = settings;
  const updateRef = useRef(update);
  updateRef.current = update;

  const service = useMemo(
    () =>
      new MusicService({
        player: createExpoAudioMusicPlayer(),
        getTracks: () => (PUBLIC_MUSIC_LIBRARY ? FALLBACK_TRACKS : PRIVATE_TRACKS),
        getFallbackTracks: () => FALLBACK_TRACKS,
        getVolume: () => settingsRef.current.musicVolume,
        isEnabled: () => settingsRef.current.musicEnabled,
        getLastTrackId: () => settingsRef.current.musicLastTrackId,
        onTrackChanged: (track) => {
          if (settingsRef.current.musicLastTrackId !== track.id) {
            updateRef.current('musicLastTrackId', track.id);
          }
        },
        onError: (error) => {
          if (__DEV__) {
            // eslint-disable-next-line no-console
            console.warn('[music]', error instanceof Error ? error.message : String(error));
          }
        },
      }),
    []
  );

  useEffect(() => {
    service.refresh();
  }, [service, settings.musicEnabled, settings.musicVolume]);

  const sync = useCallback((phase: Phase) => service.sync(phase), [service]);
  const value = useMemo(() => ({ service, sync }), [service, sync]);

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
}

export function useMusic(): MusicContextValue {
  const context = useContext(MusicContext);
  if (!context) throw new Error('useMusic must be used within MusicProvider');
  return context;
}
