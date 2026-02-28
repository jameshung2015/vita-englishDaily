export type WordLevel = 'core' | 'collocation' | 'normal';

export interface WordData {
  id: string;
  text: string;
  level: WordLevel;
  phonetic?: string;
  pos?: string; // Part of Speech
  meaning?: string;
}

export interface SentenceData {
  id: string;
  words: WordData[];
  translation: string;
  startTime: number; // in seconds
  endTime: number;
}

export interface VideoData {
  id: string;
  youtubeId: string;
  title: string;
  sentences: SentenceData[];
}

export const mockVideoData: VideoData = {
  id: 'v1',
  youtubeId: 'dQw4w9WgXcQ', // Using a placeholder, in a real app this would be the actual news video ID
  title: 'Global Leaders Meet at the Embassy Amidst Protests',
  sentences: [
    {
      id: 's1',
      startTime: 0,
      endTime: 5,
      translation: '全球领导人在抗议声中齐聚大使馆。',
      words: [
        { id: 'w1', text: 'Global', level: 'normal' },
        { id: 'w2', text: 'leaders', level: 'normal' },
        { id: 'w3', text: 'meet', level: 'normal' },
        { id: 'w4', text: 'at', level: 'normal' },
        { id: 'w5', text: 'the', level: 'normal' },
        {
          id: 'w6',
          text: 'embassy',
          level: 'core',
          phonetic: '/ˈembəsi/',
          pos: 'n.',
          meaning: '大使馆'
        },
        { id: 'w7', text: 'amidst', level: 'collocation' },
        {
          id: 'w8',
          text: 'protests',
          level: 'core',
          phonetic: '/ˈprəʊtest/',
          pos: 'n.',
          meaning: '抗议'
        },
        { id: 'w9', text: '.', level: 'normal' }
      ]
    },
    {
      id: 's2',
      startTime: 5.5,
      endTime: 10,
      translation: '情况正在迅速升级。',
      words: [
        { id: 'w10', text: 'The', level: 'normal' },
        { id: 'w11', text: 'situation', level: 'normal' },
        { id: 'w12', text: 'is', level: 'normal' },
        {
          id: 'w13',
          text: 'escalating',
          level: 'core',
          phonetic: '/ˈeskəleɪtɪŋ/',
          pos: 'v.',
          meaning: '升级，加剧'
        },
        { id: 'w14', text: 'rapidly', level: 'collocation' },
        { id: 'w15', text: '.', level: 'normal' }
      ]
    }
  ]
};

export const mockVocabularyList = [
  {
    word: 'embassy',
    phonetic: '/ˈembəsi/',
    pos: 'n.',
    meaning: '大使馆',
    saved: false
  },
  {
    word: 'protest',
    phonetic: '/ˈprəʊtest/',
    pos: 'n.',
    meaning: '抗议',
    saved: true
  },
  {
    word: 'escalate',
    phonetic: '/ˈeskəleɪt/',
    pos: 'v.',
    meaning: '升级，加剧',
    saved: false
  }
];
