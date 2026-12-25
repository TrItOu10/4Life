import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/chapters';
import { AtmosphereCanvas } from './AtmosphereCanvas';

interface PrologueViewProps {
  onComplete: () => void;
}

const BEATS = [
  {
    kicker: 'Prologue · 2 Months Old',
    title: 'Under a spinning paper moon, a tiny yawn slips out.',
    body: 'The nursery smells like clean cotton and cedar. Four gentle rhythms beat beneath the quilt: Vitality, Joy, Bond, and Spark.',
  },
  {
    kicker: 'The Dream Begins',
    title: 'Before morning arrives, eighty painted years wait.',
    body: 'Swipe left or right—or press the arrow keys—through 320 seasonal choices. Keep all four rhythms alive to watch your full life movie before waking.',
  },
];

export function PrologueView({ onComplete }: PrologueViewProps) {
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (beat < BEATS.length - 1) setBeat(beat + 1);
        else onComplete();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [beat, onComplete]);

  const current = BEATS[beat];

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#162038] px-6 py-10 text-[#fff8ec]">
      <img
        src={IMAGES.babyDream}
        alt="Sleeping baby crib glowing beneath stars"
        referrerPolicy="no-referrer"
        className="animate-ken-burns absolute inset-0 h-full w-full object-cover object-center opacity-50"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#111a2e]/95 via-[#162138]/72 to-[#111a2e]/85"
      />
      <AtmosphereCanvas mode="stars" />

      <div
        key={beat}
        className="relative z-20 max-w-xl text-center animate-fade-in-up"
      >
        <p className="text-xs font-medium tracking-wide text-[#f6d594]">
          {current.kicker}
        </p>
        <h2 className="font-display mt-4 text-3xl font-semibold leading-tight text-[#fff8ec] sm:text-5xl">
          {current.title}
        </h2>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-[#e6dcc9]">
          {current.body}
        </p>

        <div className="mt-8 flex items-center justify-center gap-2">
          {BEATS.map((_, i) => (
            <span
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === beat ? 'w-8 bg-[#f5c97b]' : 'w-2 bg-[#fff8ec]/35'
              }`}
            />
          ))}
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => {
              if (beat < BEATS.length - 1) setBeat(beat + 1);
              else onComplete();
            }}
            className="ink-btn-light inline-flex items-center gap-2 rounded-xl bg-[#f5c97b] px-7 py-3.5 text-sm font-semibold text-[#241e1a] hover:bg-[#f9d696] whitespace-nowrap cursor-pointer"
          >
            <span>{beat < BEATS.length - 1 ? 'Next' : 'Enter Year 1'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onComplete}
            className="px-4 py-2 text-sm font-medium text-[#d8ceb9] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
