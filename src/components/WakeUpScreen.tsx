import { Bookmark, BookOpen, Film, RotateCcw } from 'lucide-react';
import { IMAGES, STAT_META, TRAIT_META } from '../data/chapters';
import { personalizeText } from '../lib/personalize';
import { AtmosphereCanvas } from './AtmosphereCanvas';
import type {
  EndingInfo,
  HistoryEntry,
  InfluenceProfile,
  PlayerProfile,
  StatKey,
  Stats,
  TraitKey,
} from '../types/game';

interface WakeUpScreenProps {
  ending: EndingInfo;
  profile: PlayerProfile;
  finalStats: Stats;
  influence: InfluenceProfile;
  history: HistoryEntry[];
  keepsakes: string[];
  pastLivesCount: number;
  onReplayMovie: () => void;
  onDreamAgain: () => void;
  onOpenPastLives: () => void;
}

const STAT_KEYS: StatKey[] = ['vitality', 'joy', 'bond', 'spark'];
const TRAIT_KEYS: TraitKey[] = [
  'courage',
  'connection',
  'craft',
  'wonder',
  'generosity',
  'resilience',
];

function JourneyChart({ history }: { history: HistoryEntry[] }) {
  if (history.length < 2) return null;
  const step = Math.max(1, Math.floor(history.length / 44));
  const samples = history.filter((_, i) => i % step === 0 || i === history.length - 1);

  const width = 560;
  const height = 132;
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
    <div className="rounded-2xl border border-[#1e1b18]/10 bg-[#f6f1e8]/75 p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xs font-medium text-[#564f48]">
          Life Balance Along the Way
        </h3>
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-[#5c5249]">
          {STAT_KEYS.map((k) => (
            <span key={k} className="inline-flex items-center gap-1.5">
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
        className="h-28 w-full overflow-visible"
        role="img"
        aria-label="Life rhythm balance over time"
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
              stroke="rgba(30,27,24,0.09)"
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
            strokeWidth="2.1"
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
  profile,
  finalStats,
  influence,
  history,
  keepsakes,
  pastLivesCount,
  onReplayMovie,
  onDreamAgain,
  onOpenPastLives,
}: WakeUpScreenProps) {
  const yearsLived = history.length ? history[history.length - 1].year : 1;
  const totalPush = Math.max(
    1,
    STAT_KEYS.reduce((s, k) => s + influence.statPush[k], 0)
  );

  // Average magnitude of influence per choice (scaled for readability)
  const topTurningPoints = [...history]
    .sort((a, b) => b.impactMagnitude - a.impactMagnitude)
    .slice(0, 4);

  // Overall decisive shift percentage across the 6 personality traits
  const avgTraitShift = Math.round(
    TRAIT_KEYS.reduce(
      (sum, k) => sum + Math.abs(influence.traitScores[k] - 50),
      0
    ) / TRAIT_KEYS.length
  );
  const shapedPercent = Math.min(99, Math.max(12, Math.round(avgTraitShift * 2.1)));

  return (
    <div className="relative min-h-screen w-full overflow-y-auto bg-[#0e1420] px-4 py-10 md:px-8 md:py-14">
      <img
        src={IMAGES.babyDream}
        alt="Morning light touching the nursery crib as the infant wakes"
        referrerPolicy="no-referrer"
        className="fixed inset-0 h-full w-full object-cover opacity-40"
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-gradient-to-b from-[#171d2c]/72 via-[#111725]/82 to-[#0b0f18]/94"
      />
      <div aria-hidden="true" className="film-grain pointer-events-none fixed inset-0" />
      <AtmosphereCanvas mode="stars" />

      <div className="relative z-20 mx-auto w-full max-w-3xl animate-fade-in-up">
        <div className="cinema-card rounded-3xl p-7 sm:p-11">
          <p className="text-xs font-medium tracking-[0.12em] text-[#9b6a23]">
            Morning in the Nursery
          </p>
          <h1 className="font-display mt-2 text-4xl font-medium leading-[1.08] text-[#1e1b18] sm:text-5xl">
            {ending.lifeTitle}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#4d453d]">
            {ending.reason} {ending.lifeSummary}
          </p>

          {/* Quiet natural summary numbers — zero fixed denominator */}
          <div className="mt-7 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-[#1e1b18]/10 bg-[#faf7f2]/85 p-4">
              <p className="text-xs text-[#6d6257]">Years Dreamed</p>
              <p className="font-mono-num mt-1 text-2xl font-medium text-[#1e1b18]">
                {yearsLived}
              </p>
            </div>
            <div className="rounded-2xl border border-[#1e1b18]/10 bg-[#faf7f2]/85 p-4">
              <p className="text-xs text-[#6d6257]">Decisions Shaped</p>
              <p className="font-mono-num mt-1 text-2xl font-medium text-[#1e1b18]">
                {history.length}
              </p>
            </div>
            <div className="rounded-2xl border border-[#1e1b18]/10 bg-[#faf7f2]/85 p-4">
              <p className="text-xs text-[#6d6257]">Keepsakes</p>
              <p className="font-mono-num mt-1 text-2xl font-medium text-[#1e1b18]">
                {keepsakes.length}
              </p>
            </div>
          </div>

          {/* Decision Influence Section — core request! */}
          <section className="mt-8 rounded-2xl border border-[#1e1b18]/10 bg-[#f6f1e8]/75 p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl font-medium text-[#1e1b18]">
                How Your Decisions Shaped {profile.name.trim() || personalizeText('{obj}', profile)}
              </h2>
              <span className="font-mono-num text-xs font-medium text-[#8a6024]">
                {shapedPercent}% character shift
              </span>
            </div>

            {/* Share of decision weight across the 4 life rhythms */}
            <p className="mt-4 text-xs font-medium text-[#5c5249]">
              Where your choices carried the most weight
            </p>
            <div className="mt-2.5 flex h-2.5 w-full overflow-hidden rounded-full bg-[#1e1b18]/8">
              {STAT_KEYS.map((key) => {
                const pct = (influence.statPush[key] / totalPush) * 100;
                return (
                  <div
                    key={key}
                    style={{
                      width: `${pct}%`,
                      backgroundColor: STAT_META[key].color,
                    }}
                    title={`${STAT_META[key].label}: ${Math.round(pct)}%`}
                  />
                );
              })}
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
              {STAT_KEYS.map((key) => {
                const pct = Math.round((influence.statPush[key] / totalPush) * 100);
                return (
                  <div key={key} className="flex items-center justify-between gap-1 text-[#4a4139]">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: STAT_META[key].color }}
                        aria-hidden="true"
                      />
                      {STAT_META[key].label}
                    </span>
                    <span className="font-mono-num font-medium">{pct}%</span>
                  </div>
                );
              })}
            </div>

            {/* 6 Character Trait Spectrums */}
            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
              {TRAIT_KEYS.map((key) => {
                const meta = TRAIT_META[key];
                const score = Math.round(influence.traitScores[key]);
                return (
                  <div key={key}>
                    <div className="flex items-baseline justify-between text-xs">
                      <span className="font-medium text-[#1e1b18]">{meta.label}</span>
                      <span className="font-mono-num text-[11px] text-[#6d6257]">
                        {score}% · {score >= 55 ? meta.highLabel : score <= 45 ? meta.lowLabel : 'Balanced'}
                      </span>
                    </div>
                    <div className="relative mt-1.5 h-1.5 w-full rounded-full bg-[#1e1b18]/10">
                      <div
                        className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
                        style={{
                          left: `${Math.max(4, Math.min(96, score))}%`,
                          backgroundColor: meta.color,
                        }}
                      />
                    </div>
                    <div className="mt-1 flex justify-between text-[10px] text-[#7a6f64]">
                      <span>{meta.lowLabel}</span>
                      <span>{meta.highLabel}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Most Influential Turning Points */}
          {topTurningPoints.length > 0 && (
            <section className="mt-6">
              <h3 className="text-xs font-medium tracking-wide text-[#5c5249]">
                Turning Points With the Strongest Influence
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {topTurningPoints.map((tp) => {
                  const deltaParts = STAT_KEYS.filter(
                    (k) => (tp.statDelta[k] ?? 0) !== 0
                  ).map(
                    (k) =>
                      `${(tp.statDelta[k] ?? 0) > 0 ? '+' : ''}${tp.statDelta[k]} ${STAT_META[k].label}`
                  );
                  return (
                    <div
                      key={tp.step}
                      className="rounded-2xl border border-[#1e1b18]/10 bg-[#faf7f2]/85 p-4"
                    >
                      <p className="font-mono-num text-[11px] text-[#7a6f64]">
                        Year {tp.year} · {tp.season}
                      </p>
                      <p className="mt-0.5 font-display text-lg font-medium text-[#1e1b18]">
                        {personalizeText(tp.cardTitle, profile)}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#4e443b]">
                        Chose: {personalizeText(tp.chosenLabel, profile)}
                      </p>
                      <p className="mt-1.5 font-mono-num text-[11px] text-[#766a5e]">
                        {deltaParts.join(' · ')}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* SVG Journey Balance Chart */}
          <div className="mt-6">
            <JourneyChart history={history} />
          </div>

          {/* Final Rhythm Values */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STAT_KEYS.map((key) => (
              <div key={key} className="space-y-1">
                <div className="flex justify-between text-xs font-medium text-[#4a4139]">
                  <span>{STAT_META[key].label}</span>
                  <span className="font-mono-num">{finalStats[key]}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-[#1e1b18]/10">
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

          {/* Keepsakes carried back */}
          {keepsakes.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xs font-medium text-[#5c5249]">
                Keepsakes Carried Back to Morning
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
            </div>
          )}

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onDreamAgain}
              className="cinema-btn-dark inline-flex items-center gap-2 rounded-full bg-[#1e2636] px-7 py-3 text-sm font-medium text-[#f9f4ea] hover:bg-[#2a3448] whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Begin a New Dream</span>
            </button>

            <button
              type="button"
              onClick={onReplayMovie}
              className="cinema-btn inline-flex items-center gap-2 rounded-full bg-white/90 px-5 py-3 text-sm font-medium text-[#1e1b18] whitespace-nowrap cursor-pointer"
            >
              <Film className="h-4 w-4" strokeWidth={1.7} />
              <span>Replay Film</span>
            </button>

            {pastLivesCount > 0 && (
              <button
                type="button"
                onClick={onOpenPastLives}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#5c5249] hover:text-[#1e1b18] transition-colors whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="h-4 w-4" strokeWidth={1.7} />
                <span>Past Dreams ({pastLivesCount})</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
