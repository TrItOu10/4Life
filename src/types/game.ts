export type GameScreen =
  | 'TITLE'
  | 'PROLOGUE'
  | 'PLAYING'
  | 'CHAPTER_BREAK'
  | 'LIFE_MOVIE'
  | 'WAKE_UP';

export type Season = 'Spring' | 'Summer' | 'Autumn' | 'Winter';

export type StatKey = 'vitality' | 'joy' | 'bond' | 'spark';

export interface Stats {
  vitality: number;
  joy: number;
  bond: number;
  spark: number;
}

export type StatDelta = Partial<Record<StatKey, number>>;

export type StoryIconType =
  | 'nursery'
  | 'toy'
  | 'park'
  | 'school'
  | 'book'
  | 'bike'
  | 'music'
  | 'heart'
  | 'storm'
  | 'travel'
  | 'home'
  | 'coffee'
  | 'craft'
  | 'garden'
  | 'feast'
  | 'star'
  | 'letter'
  | 'pet'
  | 'lantern'
  | 'dawn';

export interface ChoiceOption {
  label: string;
  delta: StatDelta;
  outcome: string;
  keepsake?: string;
}

export interface LifeCard {
  id: string;
  chapter: number; // 1..8
  year: number; // 1..80
  season: Season;
  icon: StoryIconType;
  title: string;
  prompt: string;
  left: ChoiceOption;
  right: ChoiceOption;
  milestone?: boolean;
}

export interface ChapterMeta {
  number: number; // 1..8
  title: string;
  subtitle: string;
  startYear: number;
  endYear: number;
  image: string;
  accentHex: string;
  tintClass: string;
  reflection: string;
}

export interface HistoryEntry {
  step: number; // 1..320
  year: number;
  season: Season;
  chapter: number;
  icon: StoryIconType;
  cardTitle: string;
  chosenLabel: string;
  outcome: string;
  keepsake?: string;
  milestone?: boolean;
  statsAfter: Stats;
}

export interface EndingInfo {
  completed: boolean;
  causeStat?: StatKey;
  reason: string;
  lifeTitle: string;
  lifeSummary: string;
}

export interface ActiveSave {
  version: 1;
  stepIndex: number; // 0..319 (next card index to play)
  stats: Stats;
  history: HistoryEntry[];
  keepsakes: string[];
  updatedAt: number;
}

export interface PastLife {
  id: string;
  finishedAt: number;
  yearsLived: number;
  seasonsLived: number;
  chaptersCompleted: number;
  completed: boolean;
  lifeTitle: string;
  reason: string;
  finalStats: Stats;
  keepsakesCount: number;
  highlightLine: string;
}
