import type { ActiveSave, PastLife } from '../types/game';

const SAVE_KEY = '4life_active_dream_v2';
const PAST_KEY = '4life_past_lives_v2';
const MUTE_KEY = '4life_muted_v2';
const VOL_KEY = '4life_volume_v2';

export function loadActiveSave(): ActiveSave | null {
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ActiveSave;
    if (
      parsed &&
      parsed.version === 2 &&
      Array.isArray(parsed.deckIds) &&
      parsed.profile &&
      parsed.stats &&
      parsed.influence &&
      Array.isArray(parsed.history)
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveActiveDream(save: ActiveSave): void {
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function clearActiveSave(): void {
  try {
    window.localStorage.removeItem(SAVE_KEY);
  } catch {
    // Ignore
  }
}

export function loadPastLives(): PastLife[] {
  try {
    const raw = window.localStorage.getItem(PAST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as PastLife[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function appendPastLife(life: PastLife): PastLife[] {
  const existing = loadPastLives();
  const updated = [life, ...existing].slice(0, 25);
  try {
    window.localStorage.setItem(PAST_KEY, JSON.stringify(updated));
  } catch {
    // Ignore
  }
  return updated;
}

export function loadMuted(): boolean {
  try {
    return window.localStorage.getItem(MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

export function saveMuted(muted: boolean): void {
  try {
    window.localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
  } catch {
    // Ignore
  }
}

export function loadVolume(): number {
  try {
    const raw = window.localStorage.getItem(VOL_KEY);
    const num = raw !== null ? Number(raw) : 0.7;
    return Number.isFinite(num) ? Math.max(0, Math.min(1, num)) : 0.7;
  } catch {
    return 0.7;
  }
}

export function saveVolume(volume: number): void {
  try {
    window.localStorage.setItem(VOL_KEY, String(volume));
  } catch {
    // Ignore
  }
}
