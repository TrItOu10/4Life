import type {
  ChapterMeta,
  EndingInfo,
  InfluenceProfile,
  PlayerProfile,
  Season,
  StatKey,
  Stats,
  TraitKey,
} from '../types/game';
import { personalizeText } from '../lib/personalize';
import realNurseryImg from '../assets/images/real_nursery_dream_1798262883537.jpg';
import realChildhoodImg from '../assets/images/real_childhood_spring_1798262884247.jpg';
import realYouthImg from '../assets/images/real_youth_coast_1798262885608.jpg';
import realAdultImg from '../assets/images/real_adult_street_1798262884395.jpg';
import realGoldenImg from '../assets/images/real_golden_autumn_1798262885569.jpg';
import realTwilightImg from '../assets/images/real_twilight_winter_1798262883667.jpg';

export const IMAGES = {
  babyDream: realNurseryImg,
  childhood: realChildhoodImg,
  youth: realYouthImg,
  adult: realAdultImg,
  golden: realGoldenImg,
  twilight: realTwilightImg,
} as const;

export const SEASONS: Season[] = ['Spring', 'Summer', 'Autumn', 'Winter'];

export const SEASON_META: Record<
  Season,
  { wash: string; particle: 'petals' | 'fireflies' | 'leaves' | 'snow'; label: string; overlay: string }
> = {
  Spring: {
    wash: 'from-[#18221e]/38 via-[#e9f0e8]/10 to-[#141a1e]/42',
    particle: 'petals',
    label: 'Spring',
    overlay: 'rgba(255, 244, 240, 0.08)',
  },
  Summer: {
    wash: 'from-[#231d13]/36 via-[#fbf0d4]/10 to-[#131b24]/42',
    particle: 'fireflies',
    label: 'Summer',
    overlay: 'rgba(255, 232, 178, 0.1)',
  },
  Autumn: {
    wash: 'from-[#241610]/40 via-[#e8c6a2]/10 to-[#1a1412]/48',
    particle: 'leaves',
    label: 'Autumn',
    overlay: 'rgba(210, 128, 66, 0.12)',
  },
  Winter: {
    wash: 'from-[#101826]/45 via-[#dbe6f2]/10 to-[#0e1420]/55',
    particle: 'snow',
    label: 'Winter',
    overlay: 'rgba(176, 202, 230, 0.12)',
  },
};

export const STAT_META: Record<
  StatKey,
  { label: string; short: string; color: string; warnReason: string }
> = {
  vitality: {
    label: 'Vitality',
    short: 'Body',
    color: '#C84B4B',
    warnReason:
      'Exhaustion finally tugged {obj} softly back out of the dream and into the warm quiet of the crib.',
  },
  joy: {
    label: 'Joy',
    short: 'Spirit',
    color: '#C48324',
    warnReason:
      'The dream grew hushed for want of laughter, and {subj} blinked awake beneath the brass lamp.',
  },
  bond: {
    label: 'Bond',
    short: 'Love',
    color: '#2B7A9B',
    warnReason:
      'Longing for familiar closeness called {obj} gently home to the nursery before dawn.',
  },
  spark: {
    label: 'Spark',
    short: 'Purpose',
    color: '#347A5E',
    warnReason:
      'With nothing left to reach for inside the dream, {subj} exhaled softly and stirred awake.',
  },
};

export const TRAIT_META: Record<
  TraitKey,
  { label: string; lowLabel: string; highLabel: string; color: string }
> = {
  courage: {
    label: 'Courage',
    lowLabel: 'Cautious',
    highLabel: 'Bold',
    color: '#B85A3A',
  },
  connection: {
    label: 'Connection',
    lowLabel: 'Solitary',
    highLabel: 'Devoted',
    color: '#2B7A9B',
  },
  craft: {
    label: 'Craft',
    lowLabel: 'Spontaneous',
    highLabel: 'Focused',
    color: '#347A5E',
  },
  wonder: {
    label: 'Wonder',
    lowLabel: 'Grounded',
    highLabel: 'Curious',
    color: '#C48324',
  },
  generosity: {
    label: 'Generosity',
    lowLabel: 'Self-guarded',
    highLabel: 'Giving',
    color: '#8E5A78',
  },
  resilience: {
    label: 'Resilience',
    lowLabel: 'Tender',
    highLabel: 'Steadfast',
    color: '#4C647A',
  },
};

export const INITIAL_STATS: Stats = {
  vitality: 64,
  joy: 64,
  bond: 62,
  spark: 60,
};

export const INITIAL_INFLUENCE: InfluenceProfile = {
  statPush: { vitality: 0, joy: 0, bond: 0, spark: 0 },
  traitScores: {
    courage: 50,
    connection: 50,
    craft: 50,
    wonder: 50,
    generosity: 50,
    resilience: 50,
  },
  totalMagnitude: 0,
};

export const CHAPTERS: ChapterMeta[] = [
  {
    number: 1,
    title: 'Early Mornings',
    subtitle: 'First light, small discoveries, and wide horizons',
    startYear: 1,
    endYear: 10,
    image: IMAGES.childhood,
    accentHex: '#347A5E',
    tintClass: 'from-[#111914]/55 via-transparent to-[#1b1812]/35',
    reflection:
      'Every shadow across the lawn proved smaller once {subj} walked straight toward it.',
  },
  {
    number: 2,
    title: 'Restless Roads',
    subtitle: 'Coastal air, turning tastes, and unborrowed courage',
    startYear: 11,
    endYear: 20,
    image: IMAGES.youth,
    accentHex: '#2B7A9B',
    tintClass: 'from-[#0e1922]/55 via-transparent to-[#1b1812]/30',
    reflection:
      '{Subj} learned that balance arrives only after trusting the momentum.',
  },
  {
    number: 3,
    title: 'Open Streets',
    subtitle: 'First keys, late trains, and bright quiet rooms',
    startYear: 21,
    endYear: 30,
    image: IMAGES.adult,
    accentHex: '#C48324',
    tintClass: 'from-[#1d150e]/55 via-transparent to-[#141724]/35',
    reflection:
      'Nothing sat neatly in order yet, and that freedom colored every morning.',
  },
  {
    number: 4,
    title: 'Building a Home',
    subtitle: 'Patient promises, kitchen light, and steady roots',
    startYear: 31,
    endYear: 40,
    image: IMAGES.adult,
    accentHex: '#A66224',
    tintClass: 'from-[#1b1410]/55 via-transparent to-[#161515]/38',
    reflection:
      'Ordinary faithfulness built shelter strong enough to hold through storms.',
  },
  {
    number: 5,
    title: 'The Long Summer',
    subtitle: 'Clearer vision, worn paths, and loyal company',
    startYear: 41,
    endYear: 50,
    image: IMAGES.golden,
    accentHex: '#A84E2C',
    tintClass: 'from-[#1c1310]/58 via-transparent to-[#1c1518]/32',
    reflection:
      'Looking back across the valley, the road behind felt just as luminous as the climb ahead.',
  },
  {
    number: 6,
    title: 'Golden Light',
    subtitle: 'Unhurried hours, silver temples, and deeper quiet',
    startYear: 51,
    endYear: 60,
    image: IMAGES.golden,
    accentHex: '#8E6B24',
    tintClass: 'from-[#1a150e]/60 via-transparent to-[#161518]/38',
    reflection:
      '{Subj} stopped measuring time by hurry and began keeping time with the sun.',
  },
  {
    number: 7,
    title: 'Lantern Hours',
    subtitle: 'Saved letters, gentle teaching, and evening tea',
    startYear: 61,
    endYear: 70,
    image: IMAGES.twilight,
    accentHex: '#4E6075',
    tintClass: 'from-[#0e1520]/62 via-transparent to-[#1f160f]/35',
    reflection:
      'Every kindness {subj} handed forward stayed lit along the porch rail.',
  },
  {
    number: 8,
    title: 'Quiet Dawn',
    subtitle: 'Soft frost, warm memory, and one long grateful exhale',
    startYear: 71,
    endYear: 95,
    image: IMAGES.twilight,
    accentHex: '#3A4A60',
    tintClass: 'from-[#0d1320]/68 via-transparent to-[#241911]/30',
    reflection:
      'A lifetime folded seamlessly back into a single quiet breath beside the lamp.',
  },
];

export function getEraForYear(year: number): ChapterMeta {
  const idx = Math.min(7, Math.max(0, Math.floor((year - 1) / 10)));
  return CHAPTERS[idx];
}

export function getDominantTrait(influence: InfluenceProfile): TraitKey {
  const keys = Object.keys(influence.traitScores) as TraitKey[];
  let best: TraitKey = 'wonder';
  let bestDist = -1;
  for (const k of keys) {
    const score = influence.traitScores[k];
    if (score > bestDist) {
      bestDist = score;
      best = k;
    }
  }
  return best;
}

export function computeEnding(
  stats: Stats,
  influence: InfluenceProfile,
  profile: PlayerProfile,
  yearsLived: number,
  completed: boolean,
  causeStat?: StatKey
): EndingInfo {
  const dominant = getDominantTrait(influence);
  const subjectName = profile.name.trim();

  const titlesByTrait: Record<TraitKey, string> = {
    courage: 'The Fearless Crossing',
    connection: 'The Keeper of Warm Rooms',
    craft: 'The Patient Maker',
    wonder: 'The Quiet Observer',
    generosity: 'The Open Hand',
    resilience: 'The Steady Timber',
  };

  const summariesByTrait: Record<TraitKey, string> = {
    courage:
      'When doors stayed half-closed, {subj} leaned forward first—letting risk shape a life that never felt borrowed.',
    connection:
      'Every turning point led back toward people: listening longer, showing up quietly, and making rooms warmer for others.',
    craft:
      '{Pos} days carried the unmistakable mark of attention—refining small things until ordinary work felt deeply true.',
    wonder:
      'From the earliest spring light to the final winter sky, {subj} never lost the instinct to pause and look closely.',
    generosity:
      'Again and again {subj} chose to give time, warmth, and patience—leaving quiet footprints across many lives.',
    resilience:
      'Even through heavy seasons, {subj} weathered the wind without hardening, rising calmly toward each next morning.',
  };

  const prefix = subjectName ? `${subjectName}: ` : '';
  const lifeTitle = completed
    ? `${prefix}${titlesByTrait[dominant]}`
    : yearsLived <= 18
      ? `${prefix}A Brief Morning Dream`
      : yearsLived <= 45
        ? `${prefix}An Unfinished Horizon`
        : `${prefix}Almost to Sunrise`;

  const rawSummary = completed
    ? summariesByTrait[dominant]
    : `Through ${yearsLived} ${
        yearsLived === 1 ? 'year' : 'years'
      }, every decision left a clear imprint on the {adult} {subj} was becoming.`;

  const reason = completed
    ? personalizeText(
        'The final winter melted softly into amber nursery light as {subj} opened {pos} eyes, smiling.',
        profile
      )
    : personalizeText(
        causeStat
          ? STAT_META[causeStat].warnReason
          : 'A cool drift across the window pulled {obj} gently back to morning.',
        profile
      );

  return {
    completed,
    causeStat,
    reason,
    lifeTitle,
    lifeSummary: personalizeText(rawSummary, profile),
  };
}
