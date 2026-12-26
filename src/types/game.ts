export type GameScreen =
  | 'TITLE'
  | 'PROLOGUE'
  | 'PLAYING'
  | 'CHAPTER_BREAK'
  | 'LIFE_MOVIE'
  | 'WAKE_UP';

export type GenderOption = 'female' | 'male' | 'neutral';

export interface PlayerProfile {
  gender: GenderOption;
  name: string;
}

export type Season = 'Spring' | 'Summer' | 'Autumn' | 'Winter';

export type StatKey = 'vitality' | 'joy' | 'bond' | 'spark';

export type TraitKey =
  | 'courage'
  | 'connection'
  | 'craft'
  | 'wonder'
  | 'generosity'
  | 'resilience';

export interface Stats {
  vitality: number;
  joy: number;
  bond: number;
  spark: number;
}

export type TraitScores = Record<TraitKey, number>;

export type StatDelta = Partial<Record<StatKey, number>>;
export type TraitDelta = Partial<Record<TraitKey, number>>;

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
  traits?: TraitDelta;
  outcome: string;
  keepsake?: string;
}

export interface LifeCard {
  id: string;
  chapter: number; // 1..8 (internal era grouping, never displayed as fixed count)
  year: number;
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
  step: number;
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
  statDelta: StatDelta;
  traitDelta: TraitDelta;
  impactMagnitude: number;
}

export interface InfluenceProfile {
  statPush: Record<StatKey, number>;
  traitScores: TraitScores;
  totalMagnitude: number;
}

export interface EndingInfo {
  completed: boolean;
  causeStat?: StatKey;
  reason: string;
  lifeTitle: string;
  lifeSummary: string;
}

export interface ActiveSave {
  version: 2;
  seed: number;
  profile: PlayerProfile;
  deckIds: string[];
  stepIndex: number;
  stats: Stats;
  influence: InfluenceProfile;
  history: HistoryEntry[];
  keepsakes: string[];
  updatedAt: number;
}

export interface PastLife {
  id: string;
  finishedAt: number;
  profile: PlayerProfile;
  yearsLived: number;
  seasonsLived: number;
  completed: boolean;
  lifeTitle: string;
  reason: string;
  finalStats: Stats;
  dominantTrait: TraitKey;
  keepsakesCount: number;
  highlightLine: string;
}
