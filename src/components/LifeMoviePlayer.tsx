import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  FastForward,
  Pause,
  Play,
  RotateCcw,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CHAPTERS, IMAGES } from '../data/chapters';
import { soundEngine } from '../lib/audio';
import { personalizeText } from '../lib/personalize';
import type { EndingInfo, HistoryEntry, PlayerProfile } from '../types/game';
import { AtmosphereCanvas } from './AtmosphereCanvas';

interface LifeMoviePlayerProps {
  history: HistoryEntry[];
  keepsakes: string[];
  profile: PlayerProfile;
  ending: EndingInfo | null;
  muted: boolean;
  onToggleMute: () => void;
  onFinish: () => void;
}

interface MovieFrame {
  eraNum: number;
  eraTitle: string;
  image: string;
  kicker: string;
  headline: string;
  caption: string;
  keepsake?: string;
  season: 'Spring' | 'Summer' | 'Autumn' | 'Winter' | 'Stars';
}

function buildMovieFrames(
  history: HistoryEntry[],
  keepsakes: string[],
  profile: PlayerProfile,
  ending: EndingInfo | null
): MovieFrame[] {
  const frames: MovieFrame[] = [
    {
      eraNum: 0,
      eraTitle: 'The Nursery',
      image: IMAGES.babyDream,
      kicker: 'Opening · Midnight',
      headline: personalizeText(
        'Beneath a quiet lamp, {subj} begins to dream.',
        profile
      ),
      caption: 'Every choice ahead will leave its quiet mark.',
      season: 'Stars',
    },
  ];

  const maxEra = history.length
    ? Math.max(...history.map((h) => h.chapter))
    : 1;

  for (let era = 1; era <= maxEra; era++) {
    const entries = history.filter((h) => h.chapter === era);
    if (entries.length === 0) continue;
    const meta = CHAPTERS[era - 1];

    // Pick highest-impact turning point from this era
    const pivotal = [...entries].sort(
      (a, b) => b.impactMagnitude - a.impactMagnitude
    )[0];
    const closing = entries[entries.length - 1];

    frames.push({
      eraNum: era,
      eraTitle: meta.title,
      image: meta.image,
      kicker: `${meta.title} · Year ${pivotal.year} · ${pivotal.season}`,
      headline: personalizeText(pivotal.cardTitle, profile),
      caption: personalizeText(
        `${pivotal.chosenLabel} — ${pivotal.outcome}`,
        profile
      ),
      keepsake: pivotal.keepsake,
      season: pivotal.season,
    });

    if (closing && closing.step !== pivotal.step && entries.length >= 6) {
      frames.push({
        eraNum: era,
        eraTitle: meta.title,
        image: meta.image,
        kicker: `${meta.title} · Year ${closing.year}`,
        headline: personalizeText(closing.cardTitle, profile),
        caption: personalizeText(closing.outcome, profile),
        keepsake: closing.keepsake,
        season: closing.season,
      });
    }
  }

  frames.push({
    eraNum: 9,
    eraTitle: 'Morning',
    image: IMAGES.babyDream,
    kicker: ending ? 'Closing · Dawn' : 'Intermission',
    headline: ending
      ? ending.lifeTitle
      : personalizeText('The dream carries onward…', profile),
    caption: ending
      ? `${ending.reason}${keepsakes.length ? ` (${keepsakes.length} keepsakes held close.)` : ''}`
      : 'Return anytime to follow the next turning season.',
    season: 'Stars',
  });

  return frames;
}

export function LifeMoviePlayer({
  history,
  keepsakes,
  profile,
  ending,
  muted,
  onToggleMute,
  onFinish,
}: LifeMoviePlayerProps) {
  const frames = useMemo(
    () => buildMovieFrames(history, keepsakes, profile, ending),
    [history, keepsakes, profile, ending]
  );

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [fast, setFast] = useState(false);

  // Switch soundtrack to rich cinematic movie mood
  useEffect(() => {
    if (!muted) {
      soundEngine.unlockAndStart('movie');
    }
  }, [muted]);

  useEffect(() => {
    if (!playing || index >= frames.length - 1) return;
    const ms = fast ? 2200 : 4200;
    const timer = window.setTimeout(() => {
      setIndex((i) => Math.min(frames.length - 1, i + 1));
    }, ms);
    return () => window.clearTimeout(timer);
  }, [playing, index, frames.length, fast]);

  const current = frames[index];
  const isEnd = index === frames.length - 1;
  const atmosMode =
    current.season === 'Spring'
      ? 'petals'
      : current.season === 'Summer'
        ? 'fireflies'
        : current.season === 'Autumn'
          ? 'leaves'
          : current.season === 'Winter'
            ? 'snow'
            : 'stars';

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#080c14] text-[#f9f4ea]">
      {/* Realistic 35mm cinema cross-fade image */}
      <img
        key={current.image + index}
        src={current.image}
        alt={current.eraTitle}
        referrerPolicy="no-referrer"
        className="animate-ken-burns absolute inset-0 h-full w-full object-cover opacity-85 transition-opacity duration-1000"
      />

      {/* Cinematic vignette & warm golden light leak */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#06090f]/95 via-[#090e18]/36 to-[#06090f]/78"
      />
      <div
        aria-hidden="true"
        className="animate-light-leak pointer-events-none absolute left-1/4 top-1/3 h-80 w-80 rounded-full bg-amber-300/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="film-grain animate-film-grain pointer-events-none absolute inset-0"
      />

      <AtmosphereCanvas mode={atmosMode} />

      {/* Minimal cinema top bar */}
      <header className="relative z-20 flex items-center justify-between gap-4 border-b border-white/10 bg-[#070a11]/60 px-6 py-4 backdrop-blur-md">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-display text-xl font-medium tracking-wide whitespace-nowrap">
            {profile.name.trim() || '4life'}
          </span>
          <span className="text-white/30" aria-hidden="true">
            ·
          </span>
          <span className="truncate text-xs font-medium tracking-wide text-[#e7c98f] sm:text-sm">
            {ending ? 'A Life Remembered' : 'Story So Far'}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute background music' : 'Mute background music'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#f9f4ea] hover:bg-white/15 transition-colors cursor-pointer"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={onFinish}
            className="cinema-btn-dark inline-flex items-center gap-1.5 rounded-full bg-[#e9c47f] px-5 py-2 text-xs font-semibold text-[#1c1712] hover:bg-[#f1d297] whitespace-nowrap cursor-pointer"
          >
            {ending ? <Sun className="h-3.5 w-3.5" /> : <ArrowLeft className="h-3.5 w-3.5" />}
            <span>{ending ? 'Wake Up' : 'Return'}</span>
          </button>
        </div>
      </header>

      {/* Center realistic poetic film caption */}
      <main className="relative z-20 mx-auto flex w-full max-w-[820px] flex-1 flex-col items-center justify-end px-6 pb-16 pt-16 text-center">
        <div key={index} className="max-w-2xl animate-fade-in-up">
          <p className="text-xs font-medium tracking-[0.14em] text-[#e7c98f]">
            {current.kicker}
          </p>
          <h2 className="font-display mt-3 text-4xl font-medium leading-[1.1] text-[#fcf8f0] sm:text-6xl">
            {current.headline}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#e6dfd0] sm:text-lg">
            {current.caption}
          </p>
          {current.keepsake && (
            <p className="mt-4 text-xs font-medium tracking-wide text-[#f0cf8e]">
              Carried close: {current.keepsake}
            </p>
          )}
        </div>
      </main>

      {/* Minimal film timeline scrubber */}
      <footer className="relative z-20 border-t border-white/10 bg-[#070a11]/72 px-6 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-[820px] flex-col gap-3">
          <div className="flex items-center gap-1.5" role="group" aria-label="Film timeline">
            {frames.map((frame, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Jump to ${frame.eraTitle}`}
                onClick={() => setIndex(i)}
                className={`h-1 flex-1 rounded-full transition-colors cursor-pointer ${
                  i === index
                    ? 'bg-[#e9c47f]'
                    : i < index
                      ? 'bg-[#e9c47f]/45'
                      : 'bg-white/20 hover:bg-white/35'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (isEnd) {
                    setIndex(0);
                    setPlaying(true);
                  } else {
                    setPlaying(!playing);
                  }
                }}
                className="flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-4 text-xs font-medium text-[#f9f4ea] hover:bg-white/15 cursor-pointer"
              >
                {isEnd ? (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Replay Film</span>
                  </>
                ) : playing ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Play</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setFast(!fast)}
                className={`flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium cursor-pointer ${
                  fast
                    ? 'border-[#e9c47f]/70 bg-[#e9c47f]/18 text-[#f1d297]'
                    : 'border-white/18 bg-transparent text-[#d8cfc0] hover:text-white'
                }`}
              >
                <FastForward className="h-3.5 w-3.5" />
                <span>{fast ? '2x' : '1x'}</span>
              </button>
            </div>

            <span className="text-xs text-[#c7beab]">{current.eraTitle}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
