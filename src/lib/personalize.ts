import type { GenderOption, PlayerProfile } from '../types/game';

interface PronounSet {
  subj: string;
  Subj: string;
  obj: string;
  pos: string;
  Pos: string;
  ref: string;
  kid: string;
  child: string;
  teen: string;
  adult: string;
  Adult: string;
  elder: string;
  parent: string;
  verbS: string;
  is: string;
  was: string;
  label: string;
}

export const GENDER_PRONOUNS: Record<GenderOption, PronounSet> = {
  female: {
    subj: 'she',
    Subj: 'She',
    obj: 'her',
    pos: 'her',
    Pos: 'Her',
    ref: 'herself',
    kid: 'girl',
    child: 'daughter',
    teen: 'young woman',
    adult: 'woman',
    Adult: 'Woman',
    elder: 'grandmother',
    parent: 'mother',
    verbS: 's',
    is: 'is',
    was: 'was',
    label: 'Girl / Woman',
  },
  male: {
    subj: 'he',
    Subj: 'He',
    obj: 'him',
    pos: 'his',
    Pos: 'His',
    ref: 'himself',
    kid: 'boy',
    child: 'son',
    teen: 'young man',
    adult: 'man',
    Adult: 'Man',
    elder: 'grandfather',
    parent: 'father',
    verbS: 's',
    is: 'is',
    was: 'was',
    label: 'Boy / Man',
  },
  neutral: {
    subj: 'they',
    Subj: 'They',
    obj: 'them',
    pos: 'their',
    Pos: 'Their',
    ref: 'themself',
    kid: 'child',
    child: 'child',
    teen: 'young person',
    adult: 'person',
    Adult: 'Person',
    elder: 'grandparent',
    parent: 'parent',
    verbS: '',
    is: 'are',
    was: 'were',
    label: 'Neutral',
  },
};

export function personalizeText(text: string, profile: PlayerProfile): string {
  const p = GENDER_PRONOUNS[profile.gender] ?? GENDER_PRONOUNS.neutral;
  const displayName = profile.name.trim() || (profile.gender === 'female' ? 'her' : profile.gender === 'male' ? 'him' : 'them');
  const named = profile.name.trim() || p.Subj;

  return text
    .replace(/\{subj\}/g, p.subj)
    .replace(/\{Subj\}/g, p.Subj)
    .replace(/\{obj\}/g, p.obj)
    .replace(/\{pos\}/g, p.pos)
    .replace(/\{Pos\}/g, p.Pos)
    .replace(/\{ref\}/g, p.ref)
    .replace(/\{kid\}/g, p.kid)
    .replace(/\{child\}/g, p.child)
    .replace(/\{teen\}/g, p.teen)
    .replace(/\{adult\}/g, p.adult)
    .replace(/\{Adult\}/g, p.Adult)
    .replace(/\{elder\}/g, p.elder)
    .replace(/\{parent\}/g, p.parent)
    .replace(/\{s\}/g, p.verbS)
    .replace(/\{is\}/g, p.is)
    .replace(/\{was\}/g, p.was)
    .replace(/\{name\}/g, named)
    .replace(/\{name_obj\}/g, displayName);
}

export function getDisplaySubject(profile: PlayerProfile): string {
  if (profile.name.trim()) return profile.name.trim();
  if (profile.gender === 'female') return 'She';
  if (profile.gender === 'male') return 'He';
  return 'They';
}
