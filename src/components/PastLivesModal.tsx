import { X } from 'lucide-react';
import { TRAIT_META } from '../data/chapters';
import { GENDER_PRONOUNS } from '../lib/personalize';
import type { PastLife } from '../types/game';

interface PastLivesModalProps {
  pastLives: PastLife[];
  onClose: () => void;
}

export function PastLivesModal({ pastLives, onClose }: PastLivesModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090d16]/75 px-4 py-8 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="cinema-card flex max-h-[85vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#1e1b18]/10 px-6 py-5">
          <div>
            <h2 className="font-display text-3xl font-medium text-[#1e1b18]">
              Past Dreams
            </h2>
            <p className="text-xs text-[#6d6257]">
              Lives remembered inside this nursery
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close past dreams"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1e1b18]/15 bg-white/80 hover:bg-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#1e1b18]/8">
          {pastLives.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#706358]">
              No completed dreams yet.
            </p>
          ) : (
            pastLives.map((life) => (
              <div key={life.id} className="py-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl font-medium text-[#1e1b18]">
                    {life.lifeTitle}
                  </h3>
                  <span className="font-mono-num text-xs text-[#6e6258] shrink-0">
                    {life.yearsLived} yrs
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#594f47]">
                  {GENDER_PRONOUNS[life.profile?.gender ?? 'neutral'].label}
                  {' · '}
                  {TRAIT_META[life.dominantTrait ?? 'wonder'].label}
                  {' · '}
                  {life.seasonsLived} decisions
                  {' · '}
                  {life.keepsakesCount} keepsakes
                </p>
                {life.highlightLine && (
                  <p className="mt-1.5 text-xs italic text-[#6d6055]">
                    “{life.highlightLine}”
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
