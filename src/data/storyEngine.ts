import type {
  LifeCard,
  PlayerProfile,
  Season,
  StatDelta,
  TraitDelta,
} from '../types/game';
import { EARLY_CARDS } from './cardsEarly';
import { PRIME_CARDS } from './cardsPrime';
import { MID_CARDS } from './cardsMid';
import { LATE_CARDS } from './cardsLate';
import { EXPANDED_CARDS } from './cardsExpanded';
import { WILDCARD_CARDS, WILDCARD_RANGES } from './cardsWildcards';
import { SEASONS } from './chapters';

// Combine all unique handcrafted cards across original + expanded + wildcard pools (540 total unique scenarios!)
const ALL_BASE_CARDS: LifeCard[] = [
  ...EARLY_CARDS,
  ...PRIME_CARDS,
  ...MID_CARDS,
  ...LATE_CARDS,
  ...EXPANDED_CARDS,
  ...WILDCARD_CARDS,
];

const CARD_BY_ID = new Map<string, LifeCard>();
for (const c of ALL_BASE_CARDS) {
  CARD_BY_ID.set(c.id, c);
}

// Fast deterministic PRNG (Mulberry32) so each dream has its own unique reproducible seed
function createRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(arr: T[], rng: () => number): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Infers personality trait shifts from card stats & wording when explicit traits aren't declared
export function inferTraits(
  label: string,
  outcome: string,
  delta: StatDelta,
  explicit?: TraitDelta
): TraitDelta {
  if (explicit && Object.keys(explicit).length > 0) {
    return explicit;
  }
  const text = `${label} ${outcome}`.toLowerCase();
  const traits: TraitDelta = {};

  if (/bold|dare|leap|climb|speak up|risk|pitch|sprint|try|brave|jump|fast|chase|first|adventure|camp|hike|swim|solo|launch|honest|sorry|forgiv/.test(text)) {
    traits.courage = (traits.courage ?? 0) + 5;
  }
  if (/share|friend|hug|listen|neighbor|family|call|invite|party|group|together|help|care|cheer|toast|thank|love|teach|visit|crowd|grand/.test(text) || (delta.bond ?? 0) >= 9) {
    traits.connection = (traits.connection ?? 0) + 5;
  }
  if (/gift|donate|spare|pass|tip|give|drop|free|volunteer|bake|cook for|lend|save seeds|comfort|hold|carry/.test(text) || (delta.bond ?? 0) >= 11) {
    traits.generosity = (traits.generosity ?? 0) + 5;
  }
  if (/fix|build|repair|carve|stitch|write|paint|draw|learn|study|plan|sort|clean|label|organize|tune|measure|blue|notes|craft|shelf|lamp|bake|bread|sketch|read/.test(text) || (delta.spark ?? 0) >= 9) {
    traits.craft = (traits.craft ?? 0) + 5;
  }
  if (/star|cloud|moon|dawn|sunrise|sea|lighthouse|listen|watch|wonder|flower|leaf|snow|firefl|bird|music|jazz|dream|wish|wander|coast|quiet|rain|fog|mist|sky/.test(text) || (delta.joy ?? 0) >= 9) {
    traits.wonder = (traits.wonder ?? 0) + 5;
  }
  if (/rest|calm|slow|breathe|steady|nap|sleep|patience|wait|stretch|walk|recover|peace|accept|settle|gentle|warm|tea|soup|let go|still/.test(text) || (delta.vitality ?? 0) >= 9) {
    traits.resilience = (traits.resilience ?? 0) + 5;
  }

  // Fallback guarantees every single choice has real measurable character influence
  if (Object.keys(traits).length === 0) {
    const entries = (Object.entries(delta) as [keyof StatDelta, number][]).sort(
      (a, b) => Math.abs(b[1]) - Math.abs(a[1])
    );
    const top = entries[0]?.[0];
    if (top === 'bond') traits.connection = 4;
    else if (top === 'spark') traits.craft = 4;
    else if (top === 'joy') traits.wonder = 4;
    else traits.resilience = 4;
  }

  return traits;
}

export function generateRunSeed(): number {
  return Math.floor(Math.random() * 2147483647) + 1;
}

/**
 * Generates a unique, randomized, multi-era lifetime sequence for each player.
 * Every dream mixes core era cards, expanded scenarios, and universal wildcards
 * across naturally varying lifespan lengths (never repeating cards within a run!).
 */
export function buildRandomizedDeckIds(seed: number, _profile?: PlayerProfile): string[] {
  const rng = createRng(seed);
  const used = new Set<string>();
  const result: string[] = [];

  for (let era = 1; era <= 8; era++) {
    // Era-matching core + expanded scenarios
    const eraPool = ALL_BASE_CARDS.filter(
      (c) => !c.id.startsWith('wild-') && c.chapter === era && !used.has(c.id)
    );
    const wildPool = WILDCARD_CARDS.filter((c) => {
      const range = WILDCARD_RANGES[c.id];
      return range && era >= range[0] && era <= range[1] && !used.has(c.id);
    });

    // Separate landmarks so an era always has subtle anchors woven naturally inside
    const shuffledEra = shuffle(eraPool, rng);
    const shuffledWild = shuffle(wildPool, rng);

    // Vary era pacing slightly per player (44 to 56 seasonal moments per era => ~352 to ~448 total possible moments,
    // all unique, never announcing a rigid count!)
    const targetForEra = 44 + Math.floor(rng() * 13);

    // Blend roughly 82% era cards + 18% wildcards
    const wildCount = Math.min(
      shuffledWild.length,
      Math.max(4, Math.floor(targetForEra * 0.16))
    );
    const eraCount = Math.min(shuffledEra.length, targetForEra - wildCount);

    const picked = [
      ...shuffledEra.slice(0, eraCount),
      ...shuffledWild.slice(0, wildCount),
    ];

    // Re-shuffle inside era, keeping very opening card soft in era 1 and closing card reflective in era 8
    const finalEra = shuffle(picked, rng);

    if (era === 1) {
      const starterIdx = finalEra.findIndex(
        (c) => c.icon === 'nursery' || c.id === 'y1-s0'
      );
      if (starterIdx > 0) {
        const [starter] = finalEra.splice(starterIdx, 1);
        finalEra.unshift(starter);
      }
    }

    if (era === 8) {
      const closerIdx = finalEra.findIndex(
        (c) => c.id === 'y80-s3' || c.icon === 'nursery'
      );
      if (closerIdx >= 0 && closerIdx < finalEra.length - 1) {
        const [closer] = finalEra.splice(closerIdx, 1);
        finalEra.push(closer);
      }
    }

    for (const c of finalEra) {
      used.add(c.id);
      result.push(c.id);
    }
  }

  return result;
}

/**
 * Hydrates a card by its sequential position inside the randomized run deck,
 * assigning smooth sequential Year & Season flow so every life unfolds organically.
 */
export function resolveDeckCard(
  deckIds: string[],
  stepIndex: number
): LifeCard | undefined {
  const id = deckIds[stepIndex];
  if (!id) return undefined;
  const base = CARD_BY_ID.get(id);
  if (!base) return undefined;

  const year = Math.floor(stepIndex / 4) + 1;
  const season: Season = SEASONS[stepIndex % 4];
  const chapter = Math.min(8, Math.max(1, Math.floor((year - 1) / 10) + 1));

  return {
    ...base,
    chapter,
    year,
    season,
    left: {
      ...base.left,
      traits: inferTraits(
        base.left.label,
        base.left.outcome,
        base.left.delta,
        base.left.traits
      ),
    },
    right: {
      ...base.right,
      traits: inferTraits(
        base.right.label,
        base.right.outcome,
        base.right.delta,
        base.right.traits
      ),
    },
  };
}
