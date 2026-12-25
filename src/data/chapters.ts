import type { ChapterMeta, EndingInfo, Season, StatKey, Stats } from '../types/game';
import babyDreamImg from '../assets/images/baby_dream_hero_1798201555207.jpg';
import childhoodImg from '../assets/images/chapter_childhood_1798201555527.jpg';
import youthImg from '../assets/images/chapter_youth_1798201556494.jpg';
import adultImg from '../assets/images/chapter_adult_1798201557435.jpg';
import goldenImg from '../assets/images/chapter_golden_1798201559401.jpg';
import twilightImg from '../assets/images/chapter_twilight_1798201558170.jpg';

export const IMAGES = {
  babyDream: babyDreamImg,
  childhood: childhoodImg,
  youth: youthImg,
  adult: adultImg,
  golden: goldenImg,
  twilight: twilightImg,
} as const;

export const SEASONS: Season[] = ['Spring', 'Summer', 'Autumn', 'Winter'];

export const SEASON_META: Record<
  Season,
  { wash: string; particle: string; label: string; overlay: string }
> = {
  Spring: {
    wash: 'from-[#f4efe4]/55 via-[#e9f2e6]/45 to-[#dcebf2]/55',
    particle: 'petals',
    label: 'Spring',
    overlay: 'rgba(255, 240, 238, 0.14)',
  },
  Summer: {
    wash: 'from-[#fbf3dc]/50 via-[#f2e8c9]/35 to-[#d6eaf4]/50',
    particle: 'fireflies',
    label: 'Summer',
    overlay: 'rgba(255, 234, 173, 0.16)',
  },
  Autumn: {
    wash: 'from-[#f5e3cc]/55 via-[#e9cfaf]/45 to-[#d7c2b0]/55',
    particle: 'leaves',
    label: 'Autumn',
    overlay: 'rgba(222, 138, 72, 0.16)',
  },
  Winter: {
    wash: 'from-[#e5edf5]/60 via-[#d8e3ee]/50 to-[#c5d4e6]/60',
    particle: 'snow',
    label: 'Winter',
    overlay: 'rgba(182, 206, 232, 0.18)',
  },
};

export const STAT_META: Record<
  StatKey,
  { label: string; short: string; color: string; bg: string; warnReason: string }
> = {
  vitality: {
    label: 'Vitality',
    short: 'Health',
    color: '#D64545',
    bg: '#FBE8E8',
    warnReason: 'A tiny tummy rumble tugged you right back out of the dream to the crib.',
  },
  joy: {
    label: 'Joy',
    short: 'Wonder',
    color: '#C97A10',
    bg: '#FDF2DE',
    warnReason: 'Even grand dreams need giggles. You blinked awake chasing a big yawn.',
  },
  bond: {
    label: 'Bond',
    short: 'Love',
    color: '#1E7898',
    bg: '#E3F2F7',
    warnReason: 'You missed a familiar lullaby and reached softly toward the nursery nightlight.',
  },
  spark: {
    label: 'Spark',
    short: 'Craft',
    color: '#2E7D5B',
    bg: '#E4F3EC',
    warnReason: 'Your dream ran out of crayons and quietly tucked you back under the quilt.',
  },
};

export const INITIAL_STATS: Stats = {
  vitality: 62,
  joy: 64,
  bond: 60,
  spark: 58,
};

export const CHAPTERS: ChapterMeta[] = [
  {
    number: 1,
    title: 'First Steps',
    subtitle: 'Paper planes, scraped knees, and giant puddles',
    startYear: 1,
    endYear: 10,
    image: IMAGES.childhood,
    accentHex: '#2E7D5B',
    tintClass: 'from-emerald-950/25 via-transparent to-amber-950/30',
    reflection: 'Every giant shadow turned out to be a tree waiting to be climbed.',
  },
  {
    number: 2,
    title: 'Growing Pains',
    subtitle: 'Coastline bikes, loud songs, and borrowed courage',
    startYear: 11,
    endYear: 20,
    image: IMAGES.youth,
    accentHex: '#1E7898',
    tintClass: 'from-sky-950/25 via-transparent to-amber-950/30',
    reflection: 'You learned the road wobbles less once you trust your own pedals.',
  },
  {
    number: 3,
    title: 'Open Roads',
    subtitle: 'Borrowed couches, night trains, and bright apartments',
    startYear: 21,
    endYear: 30,
    image: IMAGES.adult,
    accentHex: '#C97A10',
    tintClass: 'from-amber-950/25 via-transparent to-indigo-950/35',
    reflection: 'Nothing fit neatly yet, and somehow that made every morning electric.',
  },
  {
    number: 4,
    title: 'Building Roots',
    subtitle: 'Fresh paint, kitchen tables, and stubborn hope',
    startYear: 31,
    endYear: 40,
    image: IMAGES.adult,
    accentHex: '#B45309',
    tintClass: 'from-orange-950/25 via-transparent to-stone-950/35',
    reflection: 'Small promises kept each Tuesday built a roof that held through storms.',
  },
  {
    number: 5,
    title: 'The Long Summer',
    subtitle: 'Steady hands, changing seasons, and old friends',
    startYear: 41,
    endYear: 50,
    image: IMAGES.golden,
    accentHex: '#C2410C',
    tintClass: 'from-amber-950/25 via-transparent to-rose-950/30',
    reflection: 'Halfway across the bridge, the view behind felt just as wide as ahead.',
  },
  {
    number: 6,
    title: 'Golden Hours',
    subtitle: 'Silver hair, second acts, and warmer tea',
    startYear: 51,
    endYear: 60,
    image: IMAGES.golden,
    accentHex: '#A16207',
    tintClass: 'from-yellow-950/25 via-transparent to-stone-950/40',
    reflection: 'You stopped racing the clock and started keeping better time with the sun.',
  },
  {
    number: 7,
    title: 'Lantern Light',
    subtitle: 'Saved letters, gentle lessons, and quiet gardens',
    startYear: 61,
    endYear: 70,
    image: IMAGES.twilight,
    accentHex: '#475569',
    tintClass: 'from-slate-950/30 via-transparent to-amber-950/30',
    reflection: 'Every story you passed along glowed like a lantern on the porch rail.',
  },
  {
    number: 8,
    title: 'The Last Autumn',
    subtitle: 'Porch swings, soft snow, and one long grateful exhale',
    startYear: 71,
    endYear: 80,
    image: IMAGES.twilight,
    accentHex: '#334155',
    tintClass: 'from-indigo-950/35 via-transparent to-amber-900/30',
    reflection: 'Eighty winters folded neatly into a single breath inside a sleeping crib.',
  },
];

export function getChapterForYear(year: number): ChapterMeta {
  const idx = Math.min(7, Math.max(0, Math.floor((year - 1) / 10)));
  return CHAPTERS[idx];
}

export function computeEnding(
  stats: Stats,
  yearsLived: number,
  completed: boolean,
  causeStat?: StatKey
): EndingInfo {
  const entries = (Object.entries(stats) as [StatKey, number][]).sort(
    (a, b) => b[1] - a[1]
  );
  const top = entries[0][0];
  const spread = entries[0][1] - entries[3][1];

  let lifeTitle = 'The Balanced Dreamer';
  let lifeSummary = 'You walked eighty painted seasons with steady feet and an open coat pocket.';

  if (spread <= 14 && completed) {
    lifeTitle = 'The Whole-Hearted Traveler';
    lifeSummary = 'Health, wonder, love, and craft kept gentle pace together all the way to dawn.';
  } else if (top === 'bond') {
    lifeTitle = 'The Porchlight Keeper';
    lifeSummary = 'People crossed towns just to sit near your kettle and hear your laugh.';
  } else if (top === 'joy') {
    lifeTitle = 'The Sunlit Storyteller';
    lifeSummary = 'You collected dandelion wishes, terrible puns, and unforgettable afternoons.';
  } else if (top === 'spark') {
    lifeTitle = 'The Paper-Moon Architect';
    lifeSummary = 'Your notebooks overflowed with sketches, fixes, melodies, and bold beginnings.';
  } else if (top === 'vitality') {
    lifeTitle = 'The Steady Oak';
    lifeSummary = 'You weathered long winters upright and always saved room for a brisk morning walk.';
  }

  if (!completed) {
    if (yearsLived <= 12) {
      lifeTitle = 'The Brief Afternoon Nap';
    } else if (yearsLived <= 35) {
      lifeTitle = 'The Wild Young Dreamer';
    } else if (yearsLived <= 60) {
      lifeTitle = 'The Midday Wanderer';
    } else {
      lifeTitle = 'The Almost-Morning Sage';
    }
    const reason = causeStat
      ? STAT_META[causeStat].warnReason
      : 'A gentle breeze across the crib woke you back to morning.';
    lifeSummary = `You dreamed through ${yearsLived} ${
      yearsLived === 1 ? 'year' : 'years'
    } before opening your eyes inside the nursery.`;
    return { completed: false, causeStat, reason, lifeTitle, lifeSummary };
  }

  return {
    completed: true,
    reason: 'All eighty years folded softly into morning light as you blinked awake smiling.',
    lifeTitle,
    lifeSummary,
  };
}
