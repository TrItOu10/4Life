import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark } from 'lucide-react';
import { STAT_META } from '../data/chapters';
import type { ChoiceOption, LifeCard, StatDelta, StatKey } from '../types/game';
import { StoryIconBadge } from './StoryIcons';

interface ChoiceCardProps {
  card: LifeCard;
  onChoose: (side: 'left' | 'right', option: ChoiceOption) => void;
  onPreviewDelta: (delta: StatDelta | null) => void;
  lastOutcome: { text: string; keepsake?: string; year: number; season: string } | null;
}

const STAT_ORDER: StatKey[] = ['vitality', 'joy', 'bond', 'spark'];

function DeltaHints({ delta }: { delta: StatDelta }) {
  const active = STAT_ORDER.filter((k) => (delta[k] ?? 0) !== 0);
  if (active.length === 0) return null;
  return (
    <span className="mt-1 flex flex-wrap items-center gap-2 text-[11px] font-medium text-[#6e6258]">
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

  // Reset card gesture state on new card
  useEffect(() => {
    setDragX(0);
    setDragging(false);
    setLeaving(null);
    setHovered(null);
    startXRef.current = null;
    lockRef.current = false;
    onPreviewDelta(null);
  }, [card.id, onPreviewDelta]);

  const commitChoice = (side: 'left' | 'right') => {
    if (lockRef.current) return;
    lockRef.current = true;
    setLeaving(side);
    onPreviewDelta(null);
    const opt = side === 'left' ? card.left : card.right;
    window.setTimeout(() => {
      onChoose(side, opt);
    }, 170);
  };

  // Keyboard shortcuts: Left/A/1, Right/D/2
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A' || e.key === '1') {
        e.preventDefault();
        commitChoice('left');
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D' || e.key === '2') {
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
    if (dx < -35) {
      onPreviewDelta(card.left.delta);
    } else if (dx > 35) {
      onPreviewDelta(card.right.delta);
    } else if (!hovered) {
      onPreviewDelta(null);
    }
  };

  const handlePointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    startXRef.current = null;
    if (dragX < -78) {
      commitChoice('left');
    } else if (dragX > 78) {
      commitChoice('right');
    } else {
      setDragX(0);
      onPreviewDelta(null);
    }
  };

  const swipeSide: 'left' | 'right' | null =
    leaving ?? (dragX < -35 ? 'left' : dragX > 35 ? 'right' : null);

  const transformStyle = leaving
    ? `translateX(${leaving === 'left' ? -140 : 140}%) rotate(${leaving === 'left' ? -12 : 12}deg)`
    : `translateX(${dragX}px) rotate(${dragX * 0.045}deg)`;

  return (
    <div className="mx-auto flex w-full max-w-[680px] flex-col items-center px-4">
      {/* Previous choice outcome ripple */}
      <div className="mb-3 min-h-[28px] w-full text-center">
        {lastOutcome && (
          <p
            key={`${lastOutcome.year}-${lastOutcome.season}`}
            className="animate-fade-in-up inline-flex flex-wrap items-center justify-center gap-2 rounded-lg bg-[#fffdf8]/90 px-3.5 py-1.5 text-xs font-medium text-[#3b322b] border border-[#241e1a]/30 sm:text-sm"
          >
            <span>{lastOutcome.text}</span>
            {lastOutcome.keepsake && (
              <span className="inline-flex items-center gap-1 font-semibold text-[#b45309]">
                <Bookmark className="h-3.5 w-3.5" />
                Saved: {lastOutcome.keepsake}
              </span>
            )}
          </p>
        )}
      </div>

      {/* Main Tactile Storybook Card */}
      <div
        key={card.id}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="ink-card paper-grain relative w-full select-none rounded-3xl p-6 sm:p-8 animate-card-enter touch-pan-y cursor-grab active:cursor-grabbing"
        style={{
          transform: transformStyle,
          opacity: leaving ? 0 : 1,
          transition: dragging
            ? 'none'
            : 'transform 190ms cubic-bezier(0.16, 1, 0.3, 1), opacity 170ms ease',
        }}
      >
        {/* Subtle swipe direction stamp */}
        {swipeSide && (
          <div
            className={`pointer-events-none absolute top-5 rounded-lg border-2 border-[#241e1a] px-3 py-1 text-xs font-bold tracking-wide ${
              swipeSide === 'left'
                ? 'right-5 bg-[#fde8c8] text-[#241e1a]'
                : 'left-5 bg-[#d9eef5] text-[#241e1a]'
            }`}
          >
            {swipeSide === 'left' ? card.left.label : card.right.label}
          </div>
        )}

        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <StoryIconBadge icon={card.icon} size={76} />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-[#75685d]">
              Age {card.year - 1} · {card.season}
              {card.milestone ? ' · Landmark Moment' : ''}
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold leading-tight text-[#241e1a] sm:text-3xl">
              {card.title}
            </h2>
          </div>
        </div>

        <p className="mt-5 text-base leading-relaxed text-[#3f3730] sm:text-lg">
          {card.prompt}
        </p>

        {/* Two crisp choice buttons */}
        <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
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
            className={`ink-btn flex flex-col items-start rounded-2xl px-4 py-3.5 text-left cursor-pointer ${
              swipeSide === 'left' || hovered === 'left'
                ? 'bg-[#fcefd7]'
                : 'bg-[#faf4e8]'
            }`}
          >
            <span className="flex w-full items-center justify-between gap-2 text-sm font-bold text-[#241e1a] sm:text-base">
              <span className="flex items-center gap-1.5">
                <ArrowLeft className="h-4 w-4 shrink-0 text-[#8a6840]" />
                <span>{card.left.label}</span>
              </span>
              <span className="hidden font-mono-num text-[11px] font-medium text-[#8a7d71] sm:inline">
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
            className={`ink-btn flex flex-col items-start rounded-2xl px-4 py-3.5 text-left cursor-pointer ${
              swipeSide === 'right' || hovered === 'right'
                ? 'bg-[#e3f2f7]'
                : 'bg-[#f4f8fa]'
            }`}
          >
            <span className="flex w-full items-center justify-between gap-2 text-sm font-bold text-[#241e1a] sm:text-base">
              <span className="flex items-center gap-1.5">
                <span>{card.right.label}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#1e7898]" />
              </span>
              <span className="hidden font-mono-num text-[11px] font-medium text-[#8a7d71] sm:inline">
                D
              </span>
            </span>
            <DeltaHints delta={card.right.delta} />
          </button>
        </div>

        <p className="mt-4 text-center text-xs text-[#7d7065]">
          Drag card left or right, click a choice, or use A / D or arrow keys
        </p>
      </div>
    </div>
  );
}
