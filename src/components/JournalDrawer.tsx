import { Bookmark, Film, Home, RotateCcw, X } from 'lucide-react';
import { TRAIT_META } from '../data/chapters';
import { personalizeText } from '../lib/personalize';
import type {
  HistoryEntry,
  InfluenceProfile,
  PlayerProfile,
  TraitKey,
} from '../types/game';

interface JournalDrawerProps {
  history: HistoryEntry[];
  keepsakes: string[];
  influence: InfluenceProfile;
  profile: PlayerProfile;
  year: number;
  onClose: () => void;
  onWatchMovie: () => void;
  onRestart: () => void;
  onReturnTitle: () => void;
}

const TRAIT_KEYS: TraitKey[] = [
  'courage',
  'connection',
  'craft',
  'wonder',
  'generosity',
  'resilience',
];

export function JournalDrawer({
  history,
  keepsakes,
  influence,
  profile,
  year,
  onClose,
  onWatchMovie,
  onRestart,
  onReturnTitle,
}: JournalDrawerProps) {
  const recent = [...history].reverse().slice(0, 12);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-end bg-[#0c111b]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[#1e1b18]/10 bg-[#faf7f2]/96 text-[#1e1b18] shadow-2xl backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#1e1b18]/10 px-6 py-5">
          <div>
            <h2 className="font-display text-3xl font-medium">Journal</h2>
            <p className="text-xs text-[#6d6257]">
              {profile.name.trim() ? `${profile.name.trim()} · ` : ''}Year {year}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close journal"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1e1b18]/15 bg-white/80 hover:bg-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Emerging Character Tendencies */}
          <section>
            <h3 className="text-xs font-medium tracking-wide text-[#6d6257]">
              How Choices Are Shaping {profile.name.trim() || personalizeText('{obj}', profile)}
            </h3>
            <div className="mt-3 space-y-2.5">
              {TRAIT_KEYS.map((key) => {
                const meta = TRAIT_META[key];
                const score = Math.round(influence.traitScores[key]);
                return (
                  <div key={key}>
                    <div className="flex justify-between text-[11px] text-[#5c5249]">
                      <span>{meta.lowLabel}</span>
                      <span className="font-medium text-[#1e1b18]">{meta.label}</span>
                      <span>{meta.highLabel}</span>
                    </div>
                    <div className="relative mt-1 h-1.5 w-full rounded-full bg-[#1e1b18]/10">
                      <div
                        className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white shadow-sm transition-all duration-300"
                        style={{
                          left: `${Math.max(4, Math.min(96, score))}%`,
                          backgroundColor: meta.color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Keepsakes */}
          {keepsakes.length > 0 && (
            <section>
              <h3 className="text-xs font-medium tracking-wide text-[#6d6257]">
                Keepsakes
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {keepsakes.map((k) => (
                  <span
                    key={k}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#1e1b18]/12 bg-white/80 px-3 py-1 text-xs text-[#2d2722]"
                  >
                    <Bookmark className="h-3 w-3 text-[#b58134]" />
                    {k}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Recent memories */}
          <section>
            <h3 className="text-xs font-medium tracking-wide text-[#6d6257]">
              Recent Moments
            </h3>
            {recent.length === 0 ? (
              <p className="mt-2 text-sm text-[#786d62]">
                Memories gather here as seasons unfold.
              </p>
            ) : (
              <div className="mt-2 divide-y divide-[#1e1b18]/8">
                {recent.map((entry) => (
                  <div key={entry.step} className="py-3">
                    <p className="font-mono-num text-[11px] text-[#7a6f64]">
                      Year {entry.year} · {entry.season} · {personalizeText(entry.cardTitle, profile)}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#1e1b18]">
                      {personalizeText(entry.chosenLabel, profile)}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#5c5248]">
                      {personalizeText(entry.outcome, profile)}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <div className="border-t border-[#1e1b18]/10 bg-[#f3ede3]/90 px-6 py-4 space-y-2.5">
          {history.length >= 1 && (
            <button
              type="button"
              onClick={onWatchMovie}
              className="cinema-btn-dark flex w-full items-center justify-center gap-2 rounded-full bg-[#1e2636] px-4 py-2.5 text-sm font-medium text-[#f9f4ea] hover:bg-[#2a3448] cursor-pointer"
            >
              <Film className="h-4 w-4" strokeWidth={1.7} />
              <span>Watch Story So Far</span>
            </button>
          )}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onReturnTitle}
              className="cinema-btn flex items-center justify-center gap-1.5 rounded-full bg-white/85 px-3 py-2 text-xs font-medium text-[#1e1b18] cursor-pointer"
            >
              <Home className="h-3.5 w-3.5" />
              <span>Save & Title</span>
            </button>
            <button
              type="button"
              onClick={onRestart}
              className="cinema-btn flex items-center justify-center gap-1.5 rounded-full bg-white/85 px-3 py-2 text-xs font-medium text-[#9e3030] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>New Dream</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
