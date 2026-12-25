import { ArrowRight, Film } from 'lucide-react';
import { STAT_META } from '../data/chapters';
import type { ChapterMeta, StatKey, Stats } from '../types/game';

interface ChapterBreakModalProps {
  completedChapter: ChapterMeta;
  nextChapter: ChapterMeta;
  stats: Stats;
  boostedStats: StatKey[];
  keepsakesCount: number;
  onContinue: () => void;
  onWatchSoFar: () => void;
}

export function ChapterBreakModal({
  completedChapter,
  nextChapter,
  stats,
  boostedStats,
  keepsakesCount,
  onContinue,
  onWatchSoFar,
}: ChapterBreakModalProps) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#141a24]/65 px-4 py-8 backdrop-blur-xs">
      <div className="ink-card relative w-full max-w-2xl overflow-hidden rounded-3xl animate-fade-in-up">
        {/* Painted header artwork for the upcoming chapter */}
        <div className="relative h-48 w-full overflow-hidden border-b-2 border-[#241e1a] sm:h-56">
          <img
            src={nextChapter.image}
            alt={`${nextChapter.title} painted storybook backdrop`}
            referrerPolicy="no-referrer"
            className="h-full w-full scale-[1.06] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1f1914]/85 via-[#1f1914]/35 to-transparent" />
          <div className="absolute bottom-4 left-6 right-6 text-[#fff8ec]">
            <p className="text-xs font-medium text-[#f6d594]">
              Chapter {completedChapter.number} Complete · Years {completedChapter.startYear}–{completedChapter.endYear}
            </p>
            <h2 className="font-display mt-1 text-3xl font-bold leading-tight sm:text-4xl">
              Next: {nextChapter.title}
            </h2>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <p className="font-display text-lg italic leading-relaxed text-[#3f3730]">
            “{completedChapter.reflection}”
          </p>
          <p className="mt-2 text-sm text-[#6b5e54]">
            Years {nextChapter.startYear}–{nextChapter.endYear} · {nextChapter.subtitle}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {(['vitality', 'joy', 'bond', 'spark'] as StatKey[]).map((key) => {
              const boosted = boostedStats.includes(key);
              return (
                <div
                  key={key}
                  className="rounded-xl border-[1.5px] border-[#241e1a]/25 bg-[#f9f3e8] px-3 py-2.5"
                >
                  <p className="text-xs font-medium text-[#66594f]">
                    {STAT_META[key].label}
                  </p>
                  <p className="font-mono-num mt-0.5 text-lg font-bold text-[#241e1a]">
                    {stats[key]}
                    {boosted && (
                      <span className="ml-1.5 text-xs font-semibold text-[#15803d]">
                        +10 rest
                      </span>
                    )}
                  </p>
                </div>
              );
            })}
          </div>

          <p className="mt-4 text-xs text-[#6e6258]">
            Keepsakes gathered so far: <span className="font-mono-num font-semibold text-[#241e1a]">{keepsakesCount}</span>
            {boostedStats.length > 0 ? ' · A gentle rest between decades lifted tired meters.' : ''}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onWatchSoFar}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#4a3f37] hover:text-[#241e1a] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Film className="h-4 w-4" />
              <span>Preview Life Movie</span>
            </button>

            <button
              type="button"
              onClick={onContinue}
              className="ink-btn inline-flex items-center gap-2 rounded-xl bg-[#f5c97b] px-6 py-3 text-sm font-bold text-[#241e1a] hover:bg-[#f9d696] whitespace-nowrap cursor-pointer"
            >
              <span>Enter Year {nextChapter.startYear}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
