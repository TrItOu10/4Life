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
  era: ChapterMeta;
  year: number;
  season: Season;
  playerName: string;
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
  if (stat === 'vitality') return <Heart className={cls} style={{ color }} strokeWidth={1.8} />;
  if (stat === 'joy') return <Sun className={cls} style={{ color }} strokeWidth={1.8} />;
  if (stat === 'bond') return <Users className={cls} style={{ color }} strokeWidth={1.8} />;
  return <Sparkles className={cls} style={{ color }} strokeWidth={1.8} />;
}

export function HudBar({
  era,
  year,
  season,
  playerName,
  stats,
  previewDelta,
  lastDeltas,
  deltaKey,
  muted,
  onToggleMute,
  onOpenJournal,
}: HudBarProps) {
  return (
    <header className="relative z-30 mx-auto w-full max-w-[1040px] px-4 pt-4 md:px-8 md:pt-6">
      <div className="cinema-panel rounded-2xl px-4 py-3.5 md:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Open-ended natural flow metadata — NO fixed chapter or decision counts */}
          <div className="flex min-w-0 items-center gap-3">
            <span className="font-display text-xl font-medium tracking-wide text-[#1e1b18] whitespace-nowrap shrink-0">
              {playerName ? playerName : '4life'}
            </span>
            <span className="text-[#8a7f74]" aria-hidden="true">
              ·
            </span>
            <div className="min-w-0 truncate text-xs font-medium text-[#564f48] sm:text-sm">
              <span className="font-medium text-[#1e1b18]">{era.title}</span>
              <span className="mx-1.5 text-[#8a7f74]" aria-hidden="true">
                ·
              </span>
              <span className="font-mono-num">Year {year}</span>
              <span className="mx-1.5 text-[#8a7f74]" aria-hidden="true">
                ·
              </span>
              <span>{season}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenJournal}
              className="flex h-9 items-center gap-1.5 rounded-full border border-[#1e1b18]/15 bg-[#faf7f2]/80 px-3.5 text-xs font-medium text-[#1e1b18] hover:border-[#1e1b18]/35 hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" strokeWidth={1.7} />
              <span>Journal</span>
            </button>
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Unmute background music' : 'Mute background music'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1e1b18]/15 bg-[#faf7f2]/80 text-[#1e1b18] hover:border-[#1e1b18]/35 hover:bg-white transition-colors shrink-0 cursor-pointer"
            >
              {muted ? (
                <VolumeX className="h-3.5 w-3.5" strokeWidth={1.7} />
              ) : (
                <Volume2 className="h-3.5 w-3.5" strokeWidth={1.7} />
              )}
            </button>
          </div>
        </div>

        {/* Four serene thin vital rhythm bars */}
        <div className="mt-3.5 grid grid-cols-2 gap-x-5 gap-y-2.5 sm:grid-cols-4 md:gap-x-7">
          {STAT_KEYS.map((key) => {
            const meta = STAT_META[key];
            const val = stats[key];
            const preview = previewDelta?.[key] ?? 0;
            const last = lastDeltas?.[key];
            const isLow = val <= 20;

            return (
              <div key={key} className="relative">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-medium text-[#2b2622]">
                    <StatIcon stat={key} color={meta.color} />
                    <span>{meta.label}</span>
                    {preview !== 0 && (
                      <span
                        className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full transition-opacity"
                        style={{
                          backgroundColor: preview > 0 ? meta.color : '#8b8075',
                        }}
                        aria-hidden="true"
                      />
                    )}
                  </span>
                  <span className="flex items-center gap-1.5 font-mono-num text-[11px]">
                    {isLow && (
                      <span className="font-medium text-[#a93232]" aria-label="Low">
                        Low
                      </span>
                    )}
                    <span className={isLow ? 'text-[#a93232] font-medium' : 'text-[#5f564d]'}>
                      {val}
                    </span>
                  </span>
                </div>

                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#1e1b18]/10">
                  <div
                    className="h-full origin-left rounded-full transition-transform duration-300 ease-out"
                    style={{
                      backgroundColor: isLow ? '#a93232' : meta.color,
                      transform: `scaleX(${Math.max(0, Math.min(1, val / 100))})`,
                    }}
                  />
                </div>

                {last !== undefined && last !== 0 && (
                  <span
                    key={`${deltaKey}-${key}`}
                    className="animate-delta-float pointer-events-none absolute -top-2 right-0 font-mono-num text-[11px] font-semibold"
                    style={{ color: last > 0 ? '#2b6d4a' : '#a93232' }}
                  >
                    {last > 0 ? `+${last}` : last}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </header>
  );
}
