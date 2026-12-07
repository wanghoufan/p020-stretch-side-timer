/**
 * 025 私用曲库的元数据表（音频文件不入库）。
 *
 * 音频来源：025 项目 android/app/src/main/res/raw/music_track_000..045.mp3
 * 本文件只含曲名/歌手/资源 URI，不含版权音频；mp3 由 plugins/withPrivateMusic.js
 * 在 prebuild 后复制进 android/app/src/main/res/raw/。
 * 公开仓不含音频；本地私用包才可播放。
 */
import type { MusicTrack } from './musicTrack';

export const PRIVATE_TRACKS: readonly MusicTrack[] = [
  {
    id: "builtin_000",
    title: "Holy Moly",
    artist: "ASTER",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_000",
  },
  {
    id: "builtin_001",
    title: "Peach Tonight",
    artist: "B.A.S.E, JERIDE",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_001",
  },
  {
    id: "builtin_002",
    title: "FANTASTIC BABY",
    artist: "BIGBANG",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_002",
  },
  {
    id: "builtin_003",
    title: "Crown (feat. Tyler Graves)",
    artist: "BIJOU, Tyler Graves",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_003",
  },
  {
    id: "builtin_004",
    title: "이리로",
    artist: "Badkiz",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_004",
  },
  {
    id: "builtin_005",
    title: "Sweet Dreams (Mixed)",
    artist: "Breathe Carolina, Dropgun, Kaleena Zanders",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_005",
  },
  {
    id: "builtin_006",
    title: "Runaway Baby",
    artist: "Bruno Mars",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_006",
  },
  {
    id: "builtin_007",
    title: "Toxic",
    artist: "CALLmeKAT",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_007",
  },
  {
    id: "builtin_008",
    title: "C U Again (Cartoon vs Futuristik VIP)",
    artist: "Cartoon, Jéja, Mikk Mäe, Futuristik",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_008",
  },
  {
    id: "builtin_009",
    title: "Come To Life",
    artist: "Cassian, AR_CO",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_009",
  },
  {
    id: "builtin_010",
    title: "Boom Clap (From the Motion Picture Das Schicksal ist ein mieser Verräter)",
    artist: "Charli xcx",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_010",
  },
  {
    id: "builtin_011",
    title: "Jamie Berry-Peeping Tom (×1.1倍速版)（Clara remix）",
    artist: "Clara",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_011",
  },
  {
    id: "builtin_012",
    title: "Fast Cars & Superstars (Radio)",
    artist: "Cristian Marchi, Reverend Haus",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_012",
  },
  {
    id: "builtin_013",
    title: "Sign",
    artist: "DEAMN",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_013",
  },
  {
    id: "builtin_014",
    title: "风吹一夏",
    artist: "DP龙猪, 阿水SWEI, Rays",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_014",
  },
  {
    id: "builtin_015",
    title: "Want Me",
    artist: "Dazers, Lana Lubany",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_015",
  },
  {
    id: "builtin_016",
    title: "Flowers",
    artist: "Dirty Palm, Conor Ross, Chandler Blasé",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_016",
  },
  {
    id: "builtin_017",
    title: "Levitating",
    artist: "Dua Lipa",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_017",
  },
  {
    id: "builtin_018",
    title: "隆里电丝x危险派对（1FAN Remix）",
    artist: "FGOD",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_018",
  },
  {
    id: "builtin_019",
    title: "Vibe",
    artist: "Famba, Frank Pierce, Emily Bonabon",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_019",
  },
  {
    id: "builtin_020",
    title: "Till",
    artist: "Fausto Papetti",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_020",
  },
  {
    id: "builtin_021",
    title: "Sweater Weather",
    artist: "Gaullin, Julian Perretta",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_021",
  },
  {
    id: "builtin_022",
    title: "Somebody That I Used To Know",
    artist: "Gotye, Kimbra",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_022",
  },
  {
    id: "builtin_023",
    title: "The Girl That's Underneath",
    artist: "Jake Miller, Jabbar Hakeem",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_023",
  },
  {
    id: "builtin_024",
    title: "Beauty And A Beat (Bisbetic Radio Mix)",
    artist: "Justin Bieber, Nicki Minaj",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_024",
  },
  {
    id: "builtin_025",
    title: "Stronger",
    artist: "Kelly Clarkson",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_025",
  },
  {
    id: "builtin_026",
    title: "跳楼机",
    artist: "LBI利比",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_026",
  },
  {
    id: "builtin_027",
    title: "GG EZ",
    artist: "M.Sasuke",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_027",
  },
  {
    id: "builtin_028",
    title: "BBoom BBoom -Japanese ver.",
    artist: "MOMOLAND",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_028",
  },
  {
    id: "builtin_029",
    title: "Leyla",
    artist: "Mesto",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_029",
  },
  {
    id: "builtin_030",
    title: "Gentleman",
    artist: "PSY",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_030",
  },
  {
    id: "builtin_031",
    title: "I Had Some Help",
    artist: "Post Malone, Morgan Wallen",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_031",
  },
  {
    id: "builtin_032",
    title: "Party Train",
    artist: "Redfoo",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_032",
  },
  {
    id: "builtin_033",
    title: "We Found Love",
    artist: "Rihanna, Calvin Harris",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_033",
  },
  {
    id: "builtin_034",
    title: "Queen Bee (Radio Edit)",
    artist: "SURA, Cyber Foxx",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_034",
  },
  {
    id: "builtin_035",
    title: "BANG BANG BANG + FANTASTIC BABY (2025 TREASURE FAN CONCERT [SPECIAL MOMENT] IN JAPAN)",
    artist: "TREASURE",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_035",
  },
  {
    id: "builtin_036",
    title: "Save Your Tears",
    artist: "The Weeknd",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_036",
  },
  {
    id: "builtin_037",
    title: "LTG",
    artist: "Tim",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_037",
  },
  {
    id: "builtin_038",
    title: "That Way",
    artist: "Vinai, Vamero, Chris Crone",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_038",
  },
  {
    id: "builtin_039",
    title: "Ain't My Fault (R3HAB Remix)",
    artist: "Zara Larsson, R3HAB",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_039",
  },
  {
    id: "builtin_040",
    title: "Зая",
    artist: "Бамбинтон",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_040",
  },
  {
    id: "builtin_041",
    title: "Dancing King",
    artist: "刘在石, EXO",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_041",
  },
  {
    id: "builtin_042",
    title: "Jar Of Love",
    artist: "曲婉婷",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_042",
  },
  {
    id: "builtin_043",
    title: "Time x After Hour",
    artist: "比利林恩刘",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_043",
  },
  {
    id: "builtin_044",
    title: "隆里电丝 (LIVE版)",
    artist: "盛宇D-SHINE, KEY.L刘聪, ICE杨长青",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_044",
  },
  {
    id: "builtin_045",
    title: "绿光",
    artist: "阿成哥",
    uri: "android.resource://com.stretch.sidetimer/raw/music_track_045",
  },
];
