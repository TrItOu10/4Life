import {
  BookOpen,
  Heart,
  Sparkles,
  Sun,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { STAT_META } from '../data/chapters';
import type { ChapterMeta, Season, StatDelta, StatKey, Stats } from '../types/game';

interface HudBarProps {
  chapter: ChapterMeta;
  year: number;
  season: Season;
  stepIndex: number;
  totalChoices: number;
  stats: Stats;
  previewDelta: StatDelta | null;
  lastDeltas: StatDelta | null;
  deltaKey: number;
  muted: boolean;
  onToggleMute: () => void;
  onOpenJournal: () => void;
}

const STAT_KEYS: StatKey[] = ['vitality', 'joy', 'bond', 'spark'];

function StatIcon({ stat, color }: { stat: StatKey; color: string }) {
  const cls = 'h-3.5 w-3.5 shrink-0';
  if (stat === 'vitality') return <Heart className={cls} style={{ color }} />;
  if (stat === 'joy') return <Sun className={cls} style={{ color }} />;
  if (stat === 'bond') return <Users className={cls} style={{ color }} />;
  return <Sparkles className={cls} style={{ color }} />;
}

export function HudBar({
  chapter,
  year,
  season,
  stepIndex,
  totalChoices,
  stats,
  previewDelta,
  lastDeltas,
  deltaKey,
  muted,
  onToggleMute,
  onOpenJournal,
}: HudBarProps) {
  const progressPct = Math.min(100, Math.round((stepIndex / totalChoices) * 100));

  return (
    <header className="relative z-30 mx-auto w-full max-w-[1160px] px-4 pt-4 md:px-8 md:pt-5">
      <div className="ink-panel rounded-2xl px-4 py-3 md:px-6 md:py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Chapter / Year / Season unboxed metadata */}
          <div className="flex min-w-0 items-center gap-3">
            <span className="font-display text-lg font-bold tracking-tight text-[#241e1a] whitespace-nowrap shrink-0">
              4life
            </span>
            <span className="text-[#8a7d71]" aria-hidden="true">
              ·
            </span>
            <div className="min-w-0 truncate text-xs font-medium text-[#594f47] sm:text-sm">
              <span className="text-[#241e1a] font-semibold">
                Ch. {chapter.number}: {chapter.title}
              </span>
              <span className="mx-1.5 text-[#8a7d71]" aria-hidden="true">
                ·
              </span>
              <span className="font-mono-num">Year {year}</span>
              <span className="mx-1.5 text-[#8a7d71]" aria-hidden="true">
                ·
              </span>
              <span>{season}</span>
            </div>
          </div>

          {/* Right action buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden font-mono-num text-xs text-[#6e6258] sm:inline whitespace-nowrap mr-1">
              {stepIndex} / {totalChoices}
            </span>
            <button
              type="button"
              onClick={onOpenJournal}
              className="flex h-9 items-center gap-1.5 rounded-lg border-[1.5px] border-[#241e1a] bg-[#f7efe0] px-3 text-xs font-semibold text-[#241e1a] hover:bg-[#efe2ca] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Journal</span>
            </button>
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Unmute sound' : 'Mute sound'}
              className="flex h-9 w-9 items-center justify-center rounded-lg border-[1.5px] border-[#241e1a] bg-[#fffdf8] text-[#241e1a] hover:bg-[#f2e8d7] transition-colors shrink-0 cursor-pointer"
            >
              {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* Four Vital Life Meters */}
        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-4 md:gap-x-6">
          {STAT_KEYS.map((key) => {
            const meta = STAT_META[key];
            const val = stats[key];
            const preview = previewDelta?.[key] ?? 0;
            const last = lastDeltas?.[key];
            const isLow = val <= 20;

            return (
              <div key={key} className="relative">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-semibold text-[#241e1a]">
                    <StatIcon stat={key} color={meta.color} />
                    <span>{meta.label}</span>
                    {preview !== 0 && (
                      <span
                        className={`ml-0.5 inline-block h-2 w-2 rounded-full ${
                          preview > 0 ? 'ring-2 ring-[#241e1a]' : 'opacity-70'
                        }`}
                        style={{
                          backgroundColor: preview > 0 ? meta.color : '#8c8076',
                        }}
                        aria-hidden="true"
                      />
                    )}
                  </span>
                  <span className="flex items-center gap-1 font-mono-num text-[11px] font-semibold">
                    {isLow && (
                      <span className="text-[#b91c1c]" aria-label="Low warning">
                        Low
                      </span>
                    )}
                    <span className={isLow ? 'text-[#b91c1c]' : 'text-[#594f47]'}>
                      {val}
                    </span>
                  </span>
                </div>

                {/* Progress bar */}
                <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full border-[1.5px] border-[#241e1a] bg-[#f1e9db]">
                  <div
                    className="h-full rounded-full transition-transform duration-200 ease-out origin-left"
                    style={{
                      backgroundColor: isLow ? '#b91c1c' : meta.color,
                      transform: `scaleX(${Math.max(0, Math.min(1, val / 100))})`,
                    }}
                  />
                </div>

                {/* Floating delta feedback */}
                {last !== undefined && last !== 0 && (
                  <span
                    key={`${deltaKey}-${key}`}
                    className="animate-delta-float pointer-events-none absolute -top-2 right-0 font-mono-num text-xs font-bold"
                    style={{ color: last > 0 ? '#15803d' : '#b91c1c' }}
                  >
                    {last > 0 ? `+${last}` : last}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Thin 80-year timeline ribbon */}
        <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-[#e6dccb]">
          <div
            className="h-full bg-[#241e1a] transition-transform duration-300 ease-out origin-left"
            style={{ transform: `scaleX(${progressPct / 100})` }}
          />
        </div>
      </div>
    </header>
  );
}
