import React, { useEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Pet } from '../components/Pet';
import { PromptBanner } from '../components/PromptBanner';
import { formatTime } from '../constants';
import { useT } from '../i18n';
import { useMusic } from '../music/MusicContext';
import { trackDisplayName } from '../music/musicTrack';
import { stopBackground } from '../sounds/playSound';
import { useSettings } from '../store/SettingsContext';
import { useTheme } from '../theme/useTheme';
import { useTimer } from '../timer/useTimer';

export default function TimerScreen() {
  const { settings, update, modes, activeModeId, setActiveMode } = useSettings();
  const theme = useTheme();
  const t = useT();
  const { phase, remainingSec, side, totalSides, start, pause, resume, stop, reset, restartSide } = useTimer();
  const { service: musicService, sync: syncMusic } = useMusic();

  useSyncExternalStore(musicService.subscribe, musicService.getVersion, musicService.getVersion);

  // 音乐随计时状态联动：running 播放、paused/remind 暂停、idle/finished 停止
  useEffect(() => {
    syncMusic(phase);
  }, [phase, settings.musicEnabled, settings.musicVolume, syncMusic]);

  const currentTrack = musicService.getCurrentTrack();
  const trackCount = musicService.getTrackCount();
  const currentIndex = musicService.getCurrentIndex();
  const musicTrackLabel = !settings.musicEnabled
    ? t('timer.musicOff')
    : currentTrack
      ? trackDisplayName(currentTrack)
      : musicService.isUnavailable()
        ? t('timer.musicUnavailable')
        : t('timer.musicNone');

  const toggleMusic = () => {
    if (settings.musicEnabled) {
      update('musicEnabled', false);
    } else {
      // 音乐与倒计时背景音互斥：开启音乐时关掉背景音，避免两层叠音
      update('backgroundSound', 'off');
      stopBackground();
      update('musicEnabled', true);
    }
  };

  const changeVolume = (delta: number) => {
    const next = Math.min(1, Math.max(0, Math.round((settings.musicVolume + delta) * 10) / 10));
    update('musicVolume', next);
  };

  const petState: 'idle' | 'running' | 'paused' | 'remind' | 'finished' =
    phase === 'finished'
      ? 'finished'
      : phase === 'remind'
        ? 'remind'
        : phase === 'running'
          ? 'running'
          : phase === 'paused'
            ? 'paused'
            : 'idle';

  const title = phase === 'idle' ? t('timer.ready') : t('timer.side', { side, total: totalSides });

  const styles = useMemo(() => makeStyles(theme), [theme]);
  const scrollRef = useRef<ScrollView>(null);

  const activeMode = modes.find((m) => m.id === activeModeId) || null;

  const handleModeSwitch = (id: string | null) => {
    if (phase !== 'idle' && phase !== 'finished') return;
    setActiveMode(id);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>

        <Pet pet={settings.pet} state={petState} />

        {phase === 'remind' && <PromptBanner text={t('prompt.remind')} />}
        {phase === 'finished' && <PromptBanner text={t('prompt.finished')} />}

        <Text style={[styles.countdown, phase === 'remind' && styles.countdownHot]}>
          {formatTime(remainingSec)}
        </Text>

        <View style={styles.actions}>
          {(phase === 'idle' || phase === 'finished') && (
            <Pressable style={[styles.btn, styles.btnPrimary]} onPress={phase === 'idle' ? start : reset}>
              <Text style={styles.btnText}>{phase === 'idle' ? t('timer.start') : t('timer.restart')}</Text>
            </Pressable>
          )}
          {phase === 'running' && (
            <>
              <Pressable style={[styles.btn, styles.btnPrimary]} onPress={pause}>
                <Text style={styles.btnText}>{t('timer.pause')}</Text>
              </Pressable>
              <Pressable style={[styles.btn, styles.btnRestart]} onPress={restartSide}>
                <Text style={styles.btnRestartText}>{t('timer.restartSide')}</Text>
              </Pressable>
              <Pressable style={[styles.btn, styles.btnGhost]} onPress={stop}>
                <Text style={styles.btnGhostText}>{t('timer.stop')}</Text>
              </Pressable>
            </>
          )}
          {phase === 'paused' && (
            <>
              <Pressable style={[styles.btn, styles.btnPrimary]} onPress={resume}>
                <Text style={styles.btnText}>{t('timer.resume')}</Text>
              </Pressable>
              <Pressable style={[styles.btn, styles.btnRestart]} onPress={restartSide}>
                <Text style={styles.btnRestartText}>{t('timer.restartSide')}</Text>
              </Pressable>
              <Pressable style={[styles.btn, styles.btnGhost]} onPress={stop}>
                <Text style={styles.btnGhostText}>{t('timer.stop')}</Text>
              </Pressable>
            </>
          )}
          {phase === 'remind' && (
            <Pressable style={[styles.btn, styles.btnGhost]} onPress={stop}>
              <Text style={styles.btnGhostText}>{t('timer.stop')}</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.musicCard}>
          <View style={styles.musicHeader}>
            <View style={styles.musicInfo}>
              <Text style={styles.musicTitle}>{t('timer.music')}</Text>
              <Text style={styles.musicTrack} numberOfLines={1}>
                {musicTrackLabel}
              </Text>
            </View>
            <Pressable
              style={[styles.musicSwitch, settings.musicEnabled && styles.musicSwitchOn]}
              onPress={toggleMusic}
              accessibilityRole="switch"
              accessibilityState={{ checked: settings.musicEnabled }}
              accessibilityLabel={t('timer.music')}
            >
              <View style={[styles.musicKnob, settings.musicEnabled && styles.musicKnobOn]} />
            </Pressable>
          </View>
          <View style={styles.musicControls}>
            <Pressable
              style={[styles.musicBtn, !settings.musicEnabled && styles.musicBtnDisabled]}
              disabled={!settings.musicEnabled}
              onPress={() => musicService.previous()}
            >
              <Text style={styles.musicBtnText}>{t('music.previous')}</Text>
            </Pressable>
            <Text style={styles.musicPosition}>
              {t('music.position', {
                index: trackCount ? currentIndex + 1 : '-',
                count: trackCount || '-',
              })}
            </Text>
            <Pressable
              style={[styles.musicBtn, !settings.musicEnabled && styles.musicBtnDisabled]}
              disabled={!settings.musicEnabled}
              onPress={() => musicService.next()}
            >
              <Text style={styles.musicBtnText}>{t('music.next')}</Text>
            </Pressable>
            <View style={styles.volumeGroup}>
              <Pressable
                style={[styles.volumeBtn, (!settings.musicEnabled || settings.musicVolume <= 0) && styles.musicBtnDisabled]}
                disabled={!settings.musicEnabled || settings.musicVolume <= 0}
                onPress={() => changeVolume(-0.1)}
                accessibilityLabel={t('settings.musicVolume', { n: Math.round(settings.musicVolume * 100) })}
              >
                <Text style={styles.volumeBtnText}>−</Text>
              </Pressable>
              <Text style={styles.volumeValue}>{Math.round(settings.musicVolume * 100)}%</Text>
              <Pressable
                style={[styles.volumeBtn, (!settings.musicEnabled || settings.musicVolume >= 1) && styles.musicBtnDisabled]}
                disabled={!settings.musicEnabled || settings.musicVolume >= 1}
                onPress={() => changeVolume(0.1)}
                accessibilityLabel={t('settings.musicVolume', { n: Math.round(settings.musicVolume * 100) })}
              >
                <Text style={styles.volumeBtnText}>＋</Text>
              </Pressable>
            </View>
          </View>
        </View>

        <View style={styles.modeBar}>
          <Text style={styles.modeBarTitle}>{t('timer.modeSwitch')}</Text>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.modeList}
          >
            <Pressable
              style={[styles.modeItem, activeModeId === null && styles.modeItemActive]}
              onPress={() => handleModeSwitch(null)}
            >
              <View style={styles.modeItemContent}>
                <Text style={[styles.modeItemName, activeModeId === null && styles.modeItemNameActive]}>
                  {t('timer.defaultMode')}
                </Text>
                <Text style={styles.modeItemMeta}>
                  {t('timer.modeMeta', {
                    m: settings.totalMinutes,
                    s: settings.perSideSeconds,
                    a: settings.alertDurationSec,
                  })}
                </Text>
              </View>
            </Pressable>
            {modes.map((m) => (
              <Pressable
                key={m.id}
                style={[styles.modeItem, activeModeId === m.id && styles.modeItemActive]}
                onPress={() => handleModeSwitch(m.id)}
              >
                <View style={styles.modeItemContent}>
                  <Text style={[styles.modeItemName, activeModeId === m.id && styles.modeItemNameActive]}>
                    {m.name}
                  </Text>
                  <Text style={styles.modeItemMeta}>
                    {t('timer.modeMeta', {
                      m: m.settings.totalMinutes,
                      s: m.settings.perSideSeconds,
                      a: m.settings.alertDurationSec,
                    })}
                  </Text>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
}

const makeStyles = (t: ReturnType<typeof useTheme>) =>
  StyleSheet.create({
    safe: { flex: 1, backgroundColor: t.colors.background },
    container: { flex: 1, alignItems: 'center', justifyContent: 'space-between', paddingVertical: 24, paddingHorizontal: 20 },
    title: { fontSize: 18, color: t.colors.textSecondary, fontWeight: '600' },
    countdown: {
      fontSize: 72,
      fontWeight: t.countdownWeight,
      color: t.colors.text,
      fontVariant: ['tabular-nums'],
      letterSpacing: t.countdownLetterSpacing,
      ...(t.glow ? { textShadowColor: t.colors.accent, textShadowRadius: 18, textShadowOffset: { width: 0, height: 0 } } : {}),
    },
    countdownHot: { color: t.colors.accent },
    actions: { flexDirection: 'row', gap: 10, marginBottom: 10, width: '100%' },
    btn: { flex: 1, paddingVertical: 13, paddingHorizontal: 4, borderRadius: t.radius, alignItems: 'center' },
    btnPrimary: { backgroundColor: t.colors.accent },
    btnRestart: { backgroundColor: t.colors.ghostBg, borderWidth: 1.5, borderColor: t.colors.accent },
    btnGhost: { backgroundColor: t.colors.ghostBg },
    btnText: { color: t.colors.onAccent, fontSize: 17, fontWeight: '700' },
    btnRestartText: { color: t.colors.accent, fontSize: 17, fontWeight: '700' },
    btnGhostText: { color: t.colors.onGhost, fontSize: 17, fontWeight: '700' },
    musicCard: {
      width: '100%',
      backgroundColor: t.colors.surface,
      borderRadius: t.radius,
      borderWidth: 1,
      borderColor: t.colors.border,
      paddingVertical: 8,
      paddingHorizontal: 12,
      marginBottom: 8,
    },
    musicHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
    musicInfo: { flex: 1, minWidth: 0 },
    musicTitle: { fontSize: 13, fontWeight: '700', color: t.colors.textSecondary },
    musicTrack: { fontSize: 12, color: t.colors.textMuted, marginTop: 1 },
    musicSwitch: {
      width: 44,
      height: 26,
      borderRadius: 13,
      backgroundColor: t.colors.ghostBg,
      padding: 3,
      justifyContent: 'center',
    },
    musicSwitchOn: { backgroundColor: t.colors.accent },
    musicKnob: { width: 20, height: 20, borderRadius: 10, backgroundColor: t.colors.surface },
    musicKnobOn: { alignSelf: 'flex-end' },
    musicControls: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6 },
    musicBtn: { paddingVertical: 5, paddingHorizontal: 8, borderRadius: 8, backgroundColor: t.colors.ghostBg },
    musicBtnText: { fontSize: 12, color: t.colors.onGhost, fontWeight: '600' },
    musicBtnDisabled: { opacity: 0.4 },
    musicPosition: {
      fontSize: 12,
      color: t.colors.textMuted,
      minWidth: 46,
      textAlign: 'center',
      fontVariant: ['tabular-nums'],
    },
    volumeGroup: { flexDirection: 'row', alignItems: 'center', gap: 4, marginLeft: 'auto' },
    volumeBtn: {
      width: 26,
      height: 26,
      borderRadius: 8,
      backgroundColor: t.colors.ghostBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    volumeBtnText: { fontSize: 15, color: t.colors.onGhost, fontWeight: '700', lineHeight: 18 },
    volumeValue: {
      fontSize: 12,
      color: t.colors.textSecondary,
      minWidth: 38,
      textAlign: 'center',
      fontVariant: ['tabular-nums'],
    },
    modeBar: { width: '100%', maxHeight: '24%', marginBottom: 4 },
    modeBarTitle: { fontSize: 13, color: t.colors.textMuted, fontWeight: '600', marginBottom: 8, textAlign: 'center' },
    modeList: { gap: 6, paddingHorizontal: 4 },
    modeItem: {
      paddingVertical: 10,
      paddingHorizontal: 16,
      borderRadius: t.radius,
      backgroundColor: t.colors.ghostBg,
      borderWidth: 1.5,
      borderColor: 'transparent',
    },
    modeItemActive: { backgroundColor: t.colors.accent, borderColor: t.colors.accent },
    modeItemContent: { flexDirection: 'column', gap: 2 },
    modeItemName: { fontSize: 15, color: t.colors.onGhost, fontWeight: '700' },
    modeItemNameActive: { color: t.colors.onAccent },
    modeItemMeta: { fontSize: 12, color: t.colors.textMuted, marginTop: 2 },
    modeItemActiveMeta: { color: t.colors.onAccent },
  });
