/**
 * 作品/专辑与曲目数据
 * 每首曲目带全平台链接（Linktree 式），中文版用国内平台，英文版用国际平台
 */

export type TrackLinks = {
  /** 国内 */
  qq?: string;
  netease?: string;
  apple?: string;
  qishui?: string;
  /** 国际 */
  spotify?: string;
  youtube?: string;
  deezer?: string;
  amazon?: string;
};

export type Track = {
  /** 曲目名 */
  name: string;
  nameEn?: string;
  /** 时长 "3:45" */
  duration?: string;
  /** 作曲/编曲等，可选 */
  credits?: string;
  creditsEn?: string;
  /** 该曲目各平台链接 */
  links: TrackLinks;
};

export type ReleaseLinks = TrackLinks;

export type Release = {
  id: number;
  cover: string;
  title: string;
  titleZh?: string;
  artist: string;
  artistEn?: string;
  meta: string;
  metaEn?: string;
  year?: string;
  description: string;
  descriptionEn?: string;
  /** 曲目列表，每首带全平台链接 */
  tracks: Track[];
  /** 专辑级备用链接（整张专辑入口） */
  links: ReleaseLinks;
  /** 中文版播放器 iframe src（网易云等） */
  embedCn?: string;
  /** 英文版播放器 iframe src（Spotify 等） */
  embedEn?: string;
};

export const COOPERATION_TYPES = [
  { value: 'booking', labelZh: '演出预订', labelEn: 'Booking' },
  { value: 'brand', labelZh: '品牌合作', labelEn: 'Brand collaboration' },
  { value: 'licensing', labelZh: '发行/授权合作', labelEn: 'Licensing & distribution' },
  { value: 'venue', labelZh: '场地/主办合作', labelEn: 'Venue & promoter' },
  { value: 'media', labelZh: '媒体/采访', labelEn: 'Media & press' },
  { value: 'other', labelZh: '其他', labelEn: 'Other' },
] as const;

export const PLATFORM_LABELS: Record<keyof TrackLinks, { zh: string; en: string }> = {
  qq: { zh: 'QQ音乐', en: 'QQ Music' },
  netease: { zh: '网易云音乐', en: 'Netease' },
  apple: { zh: 'Apple Music', en: 'Apple Music' },
  qishui: { zh: '汽水音乐', en: 'Qishui' },
  spotify: { zh: 'Spotify', en: 'Spotify' },
  youtube: { zh: 'YouTube Music', en: 'YouTube Music' },
  deezer: { zh: 'Deezer', en: 'Deezer' },
  amazon: { zh: 'Amazon Music', en: 'Amazon Music' },
};

/** 国内优先平台 key 顺序 */
export const CN_PLATFORM_KEYS: (keyof TrackLinks)[] = ['netease', 'qq', 'apple', 'qishui'];
/** 国际优先平台 key 顺序 */
export const EN_PLATFORM_KEYS: (keyof TrackLinks)[] = ['spotify', 'apple', 'youtube', 'deezer', 'amazon'];

export const RELEASES: Release[] = [
  {
    id: 0,
    cover: '/images/ep1.jpg',
    title: 'We Are The One',
    titleZh: 'We Are The One',
    artist: '楼兰盒子',
    artistEn: 'Loulan Box',
    meta: '专辑',
    metaEn: 'Album',
    year: '',
    description: '楼兰盒子专辑。七年并肩，带着纪录一切美好时光的作品踏上旅途。',
    descriptionEn: 'Loulan Box album. Seven years together, taking the road with a record of all the good times.',
    tracks: [
      {
        name: 'We Are The One',
        nameEn: 'We Are The One',
        duration: '4:12',
        credits: '楼兰盒子',
        links: {
          netease: 'https://music.163.com/song?id=example1',
          qq: 'https://y.qq.com/n/ryqq/songDetail/example1',
          apple: 'https://music.apple.com/cn/album/example',
          spotify: 'https://open.spotify.com/track/example1',
          youtube: 'https://music.youtube.com/watch?v=example1',
        },
      },
      {
        name: '曲目二',
        nameEn: 'Track Two',
        duration: '3:45',
        links: {
          netease: 'https://music.163.com/song?id=example2',
          spotify: 'https://open.spotify.com/track/example2',
        },
      },
    ],
    links: {
      netease: 'https://music.163.com/',
      spotify: '',
      apple: '',
    },
    embedCn: '//music.163.com/outchain/player?type=0&id=专辑ID&auto=0&height=90',
    embedEn: 'https://open.spotify.com/embed/album/专辑ID?utm_source=generator',
  },
  {
    id: 1,
    cover: '/images/ep2.jpg',
    title: '单曲 / EP',
    titleZh: '单曲 / EP',
    artist: '楼兰盒子',
    artistEn: 'Loulan Box',
    meta: 'EP',
    metaEn: 'EP',
    year: '',
    description: '',
    descriptionEn: '',
    tracks: [
      {
        name: '主打歌',
        nameEn: 'Lead Single',
        duration: '3:30',
        links: {
          netease: 'https://music.163.com/song?id=example3',
          qq: '',
          apple: '',
          spotify: 'https://open.spotify.com/track/example3',
        },
      },
    ],
    links: {
      netease: 'https://music.163.com/',
      spotify: '',
      apple: '',
    },
  },
];

export function getReleaseById(id: number): Release | undefined {
  return RELEASES.find((r) => r.id === id);
}
