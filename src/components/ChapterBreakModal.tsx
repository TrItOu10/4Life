import { ArrowRight, Film } from 'lucide-react';
import { STAT_META } from '../data/chapters';
import { personalizeText } from '../lib/personalize';
import type { ChapterMeta, PlayerProfile, StatKey, Stats } from '../types/game';

interface ChapterBreakModalProps {
  completedEra: ChapterMeta;
  nextEra: ChapterMeta;
  profile: PlayerProfile;
  stats: Stats;
  boostedStats: StatKey[];
  keepsakesCount: number;
  onContinue: () => void;
  onWatchSoFar: () => void;
}

export function ChapterBreakModal({
  completedEra,
  nextEra,
  profile,
  stats,
  boostedStats,
  keepsakesCount,
  onContinue,
  onWatchSoFar,
}: ChapterBreakModalProps) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0c111b]/70 px-4 py-8 backdrop-blur-sm">
      <div className="cinema-card relative w-full max-w-2xl overflow-hidden rounded-3xl animate-fade-in-up">
        <div className="relative h-52 w-full overflow-hidden sm:h-60">
          <img
            src={nextEra.image}
            alt={nextEra.title}
            referrerPolicy="no-referrer"
            className="h-full w-full scale-[1.04] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f131b]/90 via-[#0f131b]/35 to-transparent" />
          <div className="absolute bottom-5 left-7 right-7 text-[#f9f4ea]">
            <p className="text-xs font-medium tracking-[0.12em] text-[#e9c88c]">
              A Turning Season
            </p>
            <h2 className="font-display mt-1 text-3xl font-medium leading-tight sm:text-5xl">
              {nextEra.title}
            </h2>
          </div>
        </div>

        <div className="p-7 sm:p-8">
          <p className="font-display text-xl italic leading-relaxed text-[#352f29]">
            “{personalizeText(completedEra.reflection, profile)}”
          </p>
          <p className="mt-2 text-sm text-[#6b6055]">{nextEra.subtitle}</p>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {(['vitality', 'joy', 'bond', 'spark'] as StatKey[]).map((key) => {
              const boosted = boostedStats.includes(key);
              return (
                <div
                  key={key}
                  className="rounded-xl border border-[#1e1b18]/10 bg-[#faf7f2]/80 px-3.5 py-2.5"
                >
                  <p className="text-[11px] font-medium text-[#6b6055]">
                    {STAT_META[key].label}
                  </p>
                  <p className="font-mono-num mt-0.5 text-lg font-medium text-[#1e1b18]">
                    {stats[key]}
                    {boosted && (
                      <span className="ml-1.5 text-[11px] font-medium text-[#2b6d4a]">
                        +rest
                      </span>
                    )}
                  </p>
                </div>
              );
            })}
          </div>

          {keepsakesCount > 0 && (
            <p className="mt-4 text-xs text-[#6d6257]">
              Memory keepsakes gathered so far:{' '}
              <span className="font-mono-num font-medium text-[#1e1b18]">
                {keepsakesCount}
              </span>
            </p>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onWatchSoFar}
              className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#4a4139] hover:text-[#1e1b18] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Film className="h-4 w-4" strokeWidth={1.7} />
              <span>Preview Life Film</span>
            </button>

            <button
              type="button"
              onClick={onContinue}
              className="cinema-btn-dark inline-flex items-center gap-2 rounded-full bg-[#1e2636] px-7 py-3 text-sm font-medium text-[#f9f4ea] hover:bg-[#2a3448] whitespace-nowrap cursor-pointer"
            >
              <span>Continue</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
