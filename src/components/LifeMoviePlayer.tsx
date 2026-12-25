import { useEffect, useMemo, useRef, useState } from 'react';
import {
  FastForward,
  Pause,
  Play,
  RotateCcw,
  Sun,
  Volume2,
  VolumeX,
  ArrowLeft,
} from 'lucide-react';
import { CHAPTERS, IMAGES } from '../data/chapters';
import { soundEngine } from '../lib/audio';
import type { EndingInfo, HistoryEntry } from '../types/game';
import { AtmosphereCanvas } from './AtmosphereCanvas';

interface LifeMoviePlayerProps {
  history: HistoryEntry[];
  keepsakes: string[];
  ending: EndingInfo | null; // null when previewing early
  muted: boolean;
  onToggleMute: () => void;
  onFinish: () => void;
}

interface MovieFrame {
  chapterNum: number;
  chapterTitle: string;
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
  ending: EndingInfo | null
): MovieFrame[] {
  const frames: MovieFrame[] = [
    {
      chapterNum: 0,
      chapterTitle: 'The Nursery',
      image: IMAGES.babyDream,
      kicker: 'Opening Reel · 2 Months Old',
      headline: 'A quiet dream begins beneath a paper moon.',
      caption: 'One tiny breath opens into painted decades.',
      season: 'Stars',
    },
  ];

  // Group history by chapter and pick up to 2 poignant moments per chapter
  const maxChapter = history.length
    ? Math.max(...history.map((h) => h.chapter))
    : 1;

  for (let ch = 1; ch <= maxChapter; ch++) {
    const chEntries = history.filter((h) => h.chapter === ch);
    if (chEntries.length === 0) continue;
    const meta = CHAPTERS[ch - 1];

    const milestone = chEntries.find((e) => e.milestone || e.keepsake);
    const primary = milestone ?? chEntries[Math.floor(chEntries.length / 2)];
    const secondary = chEntries[chEntries.length - 1];

    frames.push({
      chapterNum: ch,
      chapterTitle: meta.title,
      image: meta.image,
      kicker: `Chapter ${ch} · ${meta.title} · Year ${primary.year}`,
      headline: primary.cardTitle,
      caption: `${primary.chosenLabel} — ${primary.outcome}`,
      keepsake: primary.keepsake,
      season: primary.season,
    });

    if (secondary && secondary.step !== primary.step && chEntries.length >= 6) {
      frames.push({
        chapterNum: ch,
        chapterTitle: meta.title,
        image: meta.image,
        kicker: `${meta.title} · Year ${secondary.year} · ${secondary.season}`,
        headline: secondary.cardTitle,
        caption: `${secondary.outcome}`,
        keepsake: secondary.keepsake,
        season: secondary.season,
      });
    }
  }

  frames.push({
    chapterNum: 9,
    chapterTitle: 'Waking Up',
    image: IMAGES.babyDream,
    kicker: ending
      ? ending.completed
        ? 'Closing Reel · Year 80 Complete'
        : 'Closing Reel · Waking Early'
      : 'Preview Complete',
    headline: ending ? ending.lifeTitle : 'Your dream continues…',
    caption: ending
      ? `${ending.reason}${keepsakes.length ? ` (${keepsakes.length} keepsakes tucked away.)` : ''}`
      : 'Return anytime to keep guiding the seasons forward.',
    season: 'Stars',
  });

  return frames;
}

// Draws a charming growing cartoon silhouette walking across the horizon
function GrowingFigureCanvas({ stage }: { stage: number }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let t = 0;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const draw = () => {
      t += 0.05;
      const w = (canvas.width = canvas.offsetWidth || 640);
      const h = (canvas.height = canvas.offsetHeight || 110);
      ctx.clearRect(0, 0, w, h);

      // Soft horizon ground ribbon
      ctx.strokeStyle = 'rgba(255, 245, 224, 0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, h - 18);
      ctx.lineTo(w, h - 18);
      ctx.stroke();

      // Figure x progresses steadily across stage
      const progress = Math.min(1, Math.max(0.05, stage / 9));
      const x = w * (0.12 + progress * 0.76);
      const y = h - 18;
      const bob = prefersReduced ? 0 : Math.abs(Math.sin(t * 2)) * (stage <= 2 ? 4 : 2.5);
      const swing = prefersReduced ? 0 : Math.sin(t * 2) * 8;

      ctx.save();
      ctx.translate(x, y - bob);
      ctx.strokeStyle = '#FFF5E0';
      ctx.fillStyle = '#FFF5E0';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (stage === 0 || stage === 9) {
        // Cozy crescent crib silhouette
        ctx.beginPath();
        ctx.arc(0, -18, 16, 0.1 * Math.PI, 0.9 * Math.PI);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, -24, 8, 0, Math.PI * 2);
        ctx.fill();
        // Tiny twinkling star right above
        ctx.fillStyle = '#F6C86E';
        ctx.beginPath();
        ctx.arc(0, -48 - (prefersReduced ? 0 : Math.sin(t) * 2), 4, 0, Math.PI * 2);
        ctx.fill();
      } else if (stage === 1) {
        // Skipping child
        ctx.beginPath();
        ctx.arc(0, -34, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(0, -26);
        ctx.lineTo(0, -12);
        ctx.moveTo(0, -22);
        ctx.lineTo(10, -28 + swing * 0.4);
        ctx.moveTo(0, -22);
        ctx.lineTo(-10, -18 - swing * 0.4);
        ctx.moveTo(0, -12);
        ctx.lineTo(-6 - swing * 0.5, 0);
        ctx.moveTo(0, -12);
        ctx.lineTo(6 + swing * 0.5, 0);
        ctx.stroke();
      } else if (stage === 2) {
        // Teen with vintage bicycle silhouette
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(-14, -10, 9, 0, Math.PI * 2);
        ctx.arc(14, -10, 9, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-14, -10);
        ctx.lineTo(0, -22);
        ctx.lineTo(14, -10);
        ctx.moveTo(0, -22);
        ctx.lineTo(-2, -34);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(2, -44, 7.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (stage <= 6) {
        // Adult / midlife striding warmly (backpack on early adult)
        const scale = stage === 3 || stage === 4 ? 1 : 0.96;
        ctx.scale(scale, scale);
        ctx.beginPath();
        ctx.arc(0, -52, 8.5, 0, Math.PI * 2);
        ctx.fill();
        if (stage === 3) {
          ctx.fillStyle = '#F6C86E';
          ctx.fillRect(-13, -41, 8, 15);
          ctx.fillStyle = '#FFF5E0';
        }
        ctx.beginPath();
        ctx.moveTo(0, -43);
        ctx.lineTo(0, -20);
        ctx.moveTo(0, -38);
        ctx.lineTo(11, -28 - swing * 0.35);
        ctx.moveTo(0, -38);
        ctx.lineTo(-9, -27 + swing * 0.35);
        ctx.moveTo(0, -20);
        ctx.lineTo(-7 - swing * 0.6, 0);
        ctx.moveTo(0, -20);
        ctx.lineTo(7 + swing * 0.6, 0);
        ctx.stroke();
      } else {
        // Elder holding a glowing golden lantern
        ctx.beginPath();
        ctx.arc(2, -46, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(1, -38);
        ctx.quadraticCurveTo(-2, -26, 0, -16);
        ctx.moveTo(1, -34);
        ctx.lineTo(14, -29);
        ctx.moveTo(0, -16);
        ctx.lineTo(-5 - swing * 0.25, 0);
        ctx.moveTo(0, -16);
        ctx.lineTo(6 + swing * 0.25, 0);
        ctx.stroke();
        // Lantern glow
        ctx.fillStyle = '#F6C86E';
        ctx.beginPath();
        ctx.arc(16, -22, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      if (!prefersReduced) {
        raf = window.requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [stage]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="h-[88px] w-full pointer-events-none"
    />
  );
}

export function LifeMoviePlayer({
  history,
  keepsakes,
  ending,
  muted,
  onToggleMute,
  onFinish,
}: LifeMoviePlayerProps) {
  const frames = useMemo(
    () => buildMovieFrames(history, keepsakes, ending),
    [history, keepsakes, ending]
  );

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [fast, setFast] = useState(false);

  // Play gentle lullaby during movie
  useEffect(() => {
    if (!muted && playing) {
      soundEngine.startLullaby();
    } else {
      soundEngine.stopLullaby();
    }
    return () => {
      soundEngine.stopLullaby();
    };
  }, [muted, playing]);

  // Auto-advance frames
  useEffect(() => {
    if (!playing) return;
    if (index >= frames.length - 1) {
      return;
    }
    const ms = fast ? 1800 : 3400;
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
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0e1422] text-[#fff8ec]">
      {/* Animated backdrop artwork cross-fade */}
      <img
        key={current.image + current.chapterNum}
        src={current.image}
        alt={current.chapterTitle}
        referrerPolicy="no-referrer"
        className="animate-ken-burns absolute inset-0 h-full w-full object-cover opacity-80 transition-opacity duration-700"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0b101b]/95 via-[#0f1626]/42 to-[#0b101b]/75"
      />
      {/* Subtle vintage film grain shimmer */}
      <div
        aria-hidden="true"
        className="paper-grain animate-film-grain pointer-events-none absolute inset-0"
      />

      <AtmosphereCanvas mode={atmosMode} />

      {/* Top cinema letterbox header */}
      <header className="relative z-20 flex items-center justify-between gap-4 border-b border-[#fff8ec]/15 bg-[#0b101b]/70 px-6 py-4 backdrop-blur-xs">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-display text-lg font-semibold whitespace-nowrap">
            4life
          </span>
          <span className="text-[#fff8ec]/40" aria-hidden="true">
            ·
          </span>
          <span className="truncate text-xs font-medium text-[#f6d594] sm:text-sm">
            {ending ? 'The Movie of Your Life' : 'Story So Far Preview'}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute music' : 'Mute music'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#fff8ec]/30 bg-[#151f33]/70 text-[#fff8ec] hover:bg-[#fff8ec]/15 cursor-pointer"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={onFinish}
            className="ink-btn-light inline-flex items-center gap-1.5 rounded-lg bg-[#f5c97b] px-4 py-2 text-xs font-bold text-[#241e1a] hover:bg-[#f9d696] whitespace-nowrap cursor-pointer"
          >
            {ending ? <Sun className="h-3.5 w-3.5" /> : <ArrowLeft className="h-3.5 w-3.5" />}
            <span>{ending ? 'Wake Up' : 'Back to Dream'}</span>
          </button>
        </div>
      </header>

      {/* Center Story Caption & Animated Silhouette Stage */}
      <main className="relative z-20 mx-auto flex w-full max-w-[920px] flex-1 flex-col items-center justify-end px-6 pb-6 pt-16 text-center">
        <div key={index} className="max-w-2xl animate-fade-in-up">
          <p className="text-xs font-medium tracking-wide text-[#f6d594]">
            {current.kicker}
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold leading-tight text-[#fff8ec] sm:text-5xl">
            {current.headline}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#e8dfd0] sm:text-lg">
            {current.caption}
          </p>
          {current.keepsake && (
            <p className="mt-3 text-xs font-semibold text-[#f9d696]">
              Keepsake remembered: {current.keepsake}
            </p>
          )}
        </div>

        <div className="mt-8 w-full max-w-2xl">
          <GrowingFigureCanvas stage={current.chapterNum} />
        </div>
      </main>

      {/* Bottom cinema scrubber & controls */}
      <footer className="relative z-20 border-t border-[#fff8ec]/15 bg-[#0b101b]/82 px-6 py-4 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[920px] flex-col gap-3">
          {/* Interactive reel timeline */}
          <div className="flex items-center gap-1.5" role="group" aria-label="Movie timeline">
            {frames.map((frame, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Jump to ${frame.chapterTitle}`}
                onClick={() => setIndex(i)}
                className={`h-2 flex-1 rounded-full transition-colors cursor-pointer ${
                  i === index
                    ? 'bg-[#f5c97b]'
                    : i < index
                      ? 'bg-[#f5c97b]/55'
                      : 'bg-[#fff8ec]/20 hover:bg-[#fff8ec]/35'
                }`}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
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
                className="flex h-9 items-center gap-1.5 rounded-lg border border-[#fff8ec]/30 bg-[#1a243b] px-3.5 text-xs font-semibold text-[#fff8ec] hover:bg-[#243252] cursor-pointer"
              >
                {isEnd ? (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Replay Reel</span>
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
                className={`flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold cursor-pointer ${
                  fast
                    ? 'border-[#f5c97b] bg-[#f5c97b]/20 text-[#f9d696]'
                    : 'border-[#fff8ec]/25 bg-transparent text-[#d9d0be] hover:text-white'
                }`}
              >
                <FastForward className="h-3.5 w-3.5" />
                <span>{fast ? '2x' : '1x'}</span>
              </button>
            </div>

            <span className="font-mono-num text-xs text-[#c7beab]">
              Frame {index + 1} / {frames.length}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
