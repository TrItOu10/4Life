import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark } from 'lucide-react';
import { STAT_META } from '../data/chapters';
import { personalizeText } from '../lib/personalize';
import type {
  ChoiceOption,
  LifeCard,
  PlayerProfile,
  StatDelta,
  StatKey,
} from '../types/game';
import { StoryIconBadge } from './StoryIcons';

interface ChoiceCardProps {
  card: LifeCard;
  profile: PlayerProfile;
  onChoose: (side: 'left' | 'right', option: ChoiceOption) => void;
  onPreviewDelta: (delta: StatDelta | null) => void;
  lastOutcome: { text: string; keepsake?: string; year: number; season: string } | null;
}

const STAT_ORDER: StatKey[] = ['vitality', 'joy', 'bond', 'spark'];

function DeltaHints({ delta }: { delta: StatDelta }) {
  const active = STAT_ORDER.filter((k) => (delta[k] ?? 0) !== 0);
  if (active.length === 0) return null;
  return (
    <span className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-medium text-[#685e54]">
      {active.map((k) => {
        const up = (delta[k] ?? 0) > 0;
        return (
          <span key={k} className="inline-flex items-center gap-1 whitespace-nowrap">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: STAT_META[k].color }}
              aria-hidden="true"
            />
            <span>
              {STAT_META[k].label} {up ? '↑' : '↓'}
            </span>
          </span>
        );
      })}
    </span>
  );
}

export function ChoiceCard({
  card,
  profile,
  onChoose,
  onPreviewDelta,
  lastOutcome,
}: ChoiceCardProps) {
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [leaving, setLeaving] = useState<'left' | 'right' | null>(null);
  const [hovered, setHovered] = useState<'left' | 'right' | null>(null);
  const startXRef = useRef<number | null>(null);
  const lockRef = useRef(false);

  useEffect(() => {
    setDragX(0);
    setDragging(false);
    setLeaving(null);
    setHovered(null);
    startXRef.current = null;
    lockRef.current = false;
    onPreviewDelta(null);
  }, [card.id, card.year, card.season, onPreviewDelta]);

  const commitChoice = (side: 'left' | 'right') => {
    if (lockRef.current) return;
    lockRef.current = true;
    setLeaving(side);
    onPreviewDelta(null);
    const opt = side === 'left' ? card.left : card.right;
    window.setTimeout(() => {
      onChoose(side, opt);
    }, 210);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A' || e.key === '1') {
        e.preventDefault();
        commitChoice('left');
      } else if (
        e.key === 'ArrowRight' ||
        e.key === 'd' ||
        e.key === 'D' ||
        e.key === '2'
      ) {
        e.preventDefault();
        commitChoice('right');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (lockRef.current) return;
    if ((e.target as HTMLElement).closest('button')) return;
    startXRef.current = e.clientX;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || startXRef.current === null) return;
    const dx = Math.max(-160, Math.min(160, e.clientX - startXRef.current));
    setDragX(dx);
    if (dx < -35) onPreviewDelta(card.left.delta);
    else if (dx > 35) onPreviewDelta(card.right.delta);
    else if (!hovered) onPreviewDelta(null);
  };

  const handlePointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    startXRef.current = null;
    if (dragX < -78) commitChoice('left');
    else if (dragX > 78) commitChoice('right');
    else {
      setDragX(0);
      onPreviewDelta(null);
    }
  };

  const swipeSide: 'left' | 'right' | null =
    leaving ?? (dragX < -35 ? 'left' : dragX > 35 ? 'right' : null);

  // Subtle realistic 3D perspective glide
  const transformStyle = leaving
    ? `perspective(1200px) translate3d(${leaving === 'left' ? -115 : 115}%, 10px, 0) rotateY(${leaving === 'left' ? -14 : 14}deg)`
    : `perspective(1200px) translate3d(${dragX}px, 0, 0) rotateY(${dragX * 0.06}deg)`;

  const titleText = personalizeText(card.title, profile);
  const promptText = personalizeText(card.prompt, profile);
  const leftLabel = personalizeText(card.left.label, profile);
  const rightLabel = personalizeText(card.right.label, profile);

  return (
    <div className="mx-auto flex w-full max-w-[660px] flex-col items-center px-4">
      {/* Gentle consequence whisper */}
      <div className="mb-4 min-h-[32px] w-full text-center">
        {lastOutcome && (
          <p
            key={`${lastOutcome.year}-${lastOutcome.season}`}
            className="animate-fade-in-up inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/40 bg-[#111722]/60 px-4 py-1.5 text-xs font-normal text-[#f4ede0] backdrop-blur-md sm:text-sm"
          >
            <span>{personalizeText(lastOutcome.text, profile)}</span>
            {lastOutcome.keepsake && (
              <span className="inline-flex items-center gap-1 font-medium text-[#f0cf8e]">
                <Bookmark className="h-3.5 w-3.5" />
                {lastOutcome.keepsake}
              </span>
            )}
          </p>
        )}
      </div>

      {/* Main Realistic Glass-Parchment Card */}
      <div
        key={`${card.id}-${card.year}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="cinema-card animate-card-enter relative w-full select-none rounded-3xl p-7 sm:p-9 touch-pan-y cursor-grab active:cursor-grabbing"
        style={{
          transform: transformStyle,
          opacity: leaving ? 0 : 1,
          transition: dragging
            ? 'none'
            : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease',
        }}
      >
        {swipeSide && (
          <div
            className="pointer-events-none absolute top-6 rounded-full border border-[#1e1b18]/20 bg-white/85 px-3.5 py-1 text-xs font-medium text-[#1e1b18] shadow-sm backdrop-blur-md"
            style={swipeSide === 'left' ? { right: 24 } : { left: 24 }}
          >
            {swipeSide === 'left' ? leftLabel : rightLabel}
          </div>
        )}

        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
          <StoryIconBadge icon={card.icon} size={60} />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium tracking-wide text-[#75695e]">
              Age {card.year - 1} · {card.season}
            </p>
            <h2 className="font-display mt-0.5 text-3xl font-medium leading-tight text-[#1e1b18] sm:text-4xl">
              {titleText}
            </h2>
          </div>
        </div>

        <p className="mt-5 text-base leading-relaxed text-[#3e3731] sm:text-[17px]">
          {promptText}
        </p>

        {/* Refined choice buttons */}
        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => commitChoice('left')}
            onMouseEnter={() => {
              setHovered('left');
              onPreviewDelta(card.left.delta);
            }}
            onMouseLeave={() => {
              setHovered(null);
              onPreviewDelta(null);
            }}
            className={`cinema-btn flex flex-col items-start rounded-2xl px-4.5 py-4 text-left cursor-pointer ${
              swipeSide === 'left' || hovered === 'left'
                ? 'bg-white'
                : 'bg-[#f8f4ed]/90'
            }`}
          >
            <span className="flex w-full items-center justify-between gap-2 text-sm font-semibold text-[#1e1b18]">
              <span className="flex items-center gap-2">
                <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-[#7d6852]" strokeWidth={1.8} />
                <span>{leftLabel}</span>
              </span>
              <span className="hidden font-mono-num text-[10px] text-[#8a7f74] sm:inline">
                A
              </span>
            </span>
            <DeltaHints delta={card.left.delta} />
          </button>

          <button
            type="button"
            onClick={() => commitChoice('right')}
            onMouseEnter={() => {
              setHovered('right');
              onPreviewDelta(card.right.delta);
            }}
            onMouseLeave={() => {
              setHovered(null);
              onPreviewDelta(null);
            }}
            className={`cinema-btn flex flex-col items-start rounded-2xl px-4.5 py-4 text-left cursor-pointer ${
              swipeSide === 'right' || hovered === 'right'
                ? 'bg-white'
                : 'bg-[#f3f5f6]/90'
            }`}
          >
            <span className="flex w-full items-center justify-between gap-2 text-sm font-semibold text-[#1e1b18]">
              <span className="flex items-center gap-2">
                <span>{rightLabel}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#2b6b84]" strokeWidth={1.8} />
              </span>
              <span className="hidden font-mono-num text-[10px] text-[#8a7f74] sm:inline">
                D
              </span>
            </span>
            <DeltaHints delta={card.right.delta} />
          </button>
        </div>

        <p className="mt-5 text-center text-[11px] text-[#7c7166]">
          Drag gently left or right, choose above, or use A / D or arrow keys
        </p>
      </div>
    </div>
  );
}
