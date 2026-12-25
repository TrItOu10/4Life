import { Bookmark, BookOpen, Film, RotateCcw } from 'lucide-react';
import { IMAGES, STAT_META } from '../data/chapters';
import { AtmosphereCanvas } from './AtmosphereCanvas';
import type { EndingInfo, HistoryEntry, StatKey, Stats } from '../types/game';

interface WakeUpScreenProps {
  ending: EndingInfo;
  finalStats: Stats;
  history: HistoryEntry[];
  keepsakes: string[];
  pastLivesCount: number;
  onReplayMovie: () => void;
  onDreamAgain: () => void;
  onOpenPastLives: () => void;
}

const STAT_KEYS: StatKey[] = ['vitality', 'joy', 'bond', 'spark'];

// Crisp inline SVG life-balance journey sparkline
function JourneyChart({ history }: { history: HistoryEntry[] }) {
  if (history.length < 2) return null;
  // Downsample smoothly to ~40 points
  const step = Math.max(1, Math.floor(history.length / 40));
  const samples = history.filter((_, i) => i % step === 0 || i === history.length - 1);

  const width = 560;
  const height = 140;
  const padX = 10;
  const padY = 12;

  const toPath = (key: StatKey) =>
    samples
      .map((s, idx) => {
        const x = padX + (idx / Math.max(1, samples.length - 1)) * (width - padX * 2);
        const y =
          padY + (1 - Math.max(0, Math.min(100, s.statsAfter[key])) / 100) * (height - padY * 2);
        return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

  return (
    <div className="rounded-2xl border-[1.5px] border-[#241e1a]/20 bg-[#faf5ea] p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xs font-semibold text-[#5c5148]">
          Life Balance Across Your Seasons
        </h3>
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-[#5c5148]">
          {STAT_KEYS.map((k) => (
            <span key={k} className="inline-flex items-center gap-1">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: STAT_META[k].color }}
                aria-hidden="true"
              />
              {STAT_META[k].label}
            </span>
          ))}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-32 w-full overflow-visible"
        role="img"
        aria-label="Chart of Vitality, Joy, Bond, and Spark over the course of the dream"
      >
        {[25, 50, 75].map((pct) => {
          const y = padY + (1 - pct / 100) * (height - padY * 2);
          return (
            <line
              key={pct}
              x1={padX}
              x2={width - padX}
              y1={y}
              y2={y}
              stroke="rgba(36,30,26,0.1)"
              strokeDasharray="4 4"
            />
          );
        })}
        {STAT_KEYS.map((key) => (
          <path
            key={key}
            d={toPath(key)}
            fill="none"
            stroke={STAT_META[key].color}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </svg>
    </div>
  );
}

export function WakeUpScreen({
  ending,
  finalStats,
  history,
  keepsakes,
  pastLivesCount,
  onReplayMovie,
  onDreamAgain,
  onOpenPastLives,
}: WakeUpScreenProps) {
  const seasonsLived = history.length;
  const yearsLived = history.length ? history[history.length - 1].year : 1;
  const chaptersReached = history.length
    ? Math.max(...history.map((h) => h.chapter))
    : 1;

  return (
    <div className="relative min-h-screen w-full overflow-y-auto bg-[#1b2439] px-4 py-8 md:px-8 md:py-12">
      {/* Warm dawn nursery image */}
      <img
        src={IMAGES.babyDream}
        alt="The two-month-old baby waking softly inside the crib"
        referrerPolicy="no-referrer"
        className="fixed inset-0 h-full w-full object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-gradient-to-b from-[#2b2940]/70 via-[#1d263b]/80 to-[#141a2b]/95"
      />
      <AtmosphereCanvas mode="stars" />

      <div className="relative z-20 mx-auto w-full max-w-3xl animate-fade-in-up">
        <div className="ink-card rounded-3xl p-6 sm:p-10">
          <p className="text-xs font-medium tracking-wide text-[#9a6318]">
            Morning in the Nursery · You Blinked Awake Smiling
          </p>
          <h1 className="font-display mt-2 text-3xl font-bold leading-tight text-[#241e1a] sm:text-5xl">
            {ending.lifeTitle}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#4f453d]">
            {ending.reason} {ending.lifeSummary}
          </p>

          {/* Key Dream Ledger Numbers */}
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border-[1.5px] border-[#241e1a]/20 bg-[#f8f2e6] p-3.5">
              <p className="text-xs text-[#6c6056]">Years Dreamed</p>
              <p className="font-mono-num mt-1 text-2xl font-bold text-[#241e1a]">
                {yearsLived}
              </p>
            </div>
            <div className="rounded-xl border-[1.5px] border-[#241e1a]/20 bg-[#f8f2e6] p-3.5">
              <p className="text-xs text-[#6c6056]">Seasons Lived</p>
              <p className="font-mono-num mt-1 text-2xl font-bold text-[#241e1a]">
                {seasonsLived}
                <span className="text-sm font-medium text-[#7b6f64]"> / 320</span>
              </p>
            </div>
            <div className="rounded-xl border-[1.5px] border-[#241e1a]/20 bg-[#f8f2e6] p-3.5">
              <p className="text-xs text-[#6c6056]">Chapters</p>
              <p className="font-mono-num mt-1 text-2xl font-bold text-[#241e1a]">
                {chaptersReached}
                <span className="text-sm font-medium text-[#7b6f64]"> / 8</span>
              </p>
            </div>
            <div className="rounded-xl border-[1.5px] border-[#241e1a]/20 bg-[#f8f2e6] p-3.5">
              <p className="text-xs text-[#6c6056]">Keepsakes</p>
              <p className="font-mono-num mt-1 text-2xl font-bold text-[#241e1a]">
                {keepsakes.length}
              </p>
            </div>
          </div>

          {/* Final meters snapshot */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STAT_KEYS.map((key) => (
              <div key={key} className="space-y-1">
                <div className="flex justify-between text-xs font-medium text-[#4a3f37]">
                  <span>{STAT_META[key].label}</span>
                  <span className="font-mono-num font-bold">{finalStats[key]}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full border border-[#241e1a]/40 bg-[#efe6d6]">
                  <div
                    className="h-full"
                    style={{
                      width: `${Math.max(0, Math.min(100, finalStats[key]))}%`,
                      backgroundColor: STAT_META[key].color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* SVG Journey Chart */}
          <div className="mt-6">
            <JourneyChart history={history} />
          </div>

          {/* Keepsakes shelf */}
          {keepsakes.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xs font-semibold text-[#5c5148]">
                Treasures Carried Back to the Crib
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {keepsakes.map((k) => (
                  <span
                    key={k}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#241e1a]/25 bg-[#fcf3e1] px-2.5 py-1 text-xs font-medium text-[#241e1a]"
                  >
                    <Bookmark className="h-3 w-3 text-[#b45309]" />
                    {k}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action Row */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onDreamAgain}
              className="ink-btn inline-flex items-center gap-2 rounded-xl bg-[#f5c97b] px-7 py-3 text-sm font-bold text-[#241e1a] hover:bg-[#f9d696] whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Dream Again</span>
            </button>

            <button
              type="button"
              onClick={onReplayMovie}
              className="ink-btn inline-flex items-center gap-2 rounded-xl bg-[#fffdf8] px-5 py-3 text-sm font-semibold text-[#241e1a] hover:bg-[#f5ecdc] whitespace-nowrap cursor-pointer"
            >
              <Film className="h-4 w-4" />
              <span>Replay Life Movie</span>
            </button>

            {pastLivesCount > 0 && (
              <button
                type="button"
                onClick={onOpenPastLives}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#5c5148] hover:text-[#241e1a] transition-colors whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                <span>Past Lives ({pastLivesCount})</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
