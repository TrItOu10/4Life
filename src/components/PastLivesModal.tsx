import { X } from 'lucide-react';
import type { PastLife } from '../types/game';

interface PastLivesModalProps {
  pastLives: PastLife[];
  onClose: () => void;
}

export function PastLivesModal({ pastLives, onClose }: PastLivesModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101625]/70 px-4 py-8 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="ink-card flex max-h-[85vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#241e1a]/15 px-6 py-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#241e1a]">
              Past Dreams
            </h2>
            <p className="text-xs text-[#6e6258]">
              Every life saved inside this crib
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close past dreams"
            className="flex h-9 w-9 items-center justify-center rounded-lg border-[1.5px] border-[#241e1a] bg-[#f7efe0] hover:bg-[#efe2ca] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#241e1a]/10">
          {pastLives.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#706358]">
              No completed dreams yet.
            </p>
          ) : (
            pastLives.map((life) => (
              <div key={life.id} className="py-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-lg font-bold text-[#241e1a]">
                    {life.lifeTitle}
                  </h3>
                  <span className="font-mono-num text-xs font-medium text-[#6e6258] shrink-0">
                    {life.yearsLived} yrs · {life.seasonsLived}/320
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#594f47]">
                  {life.completed ? 'Reached Year 80 sunrise' : 'Woke before dawn'}
                  {' · '}
                  {life.chaptersCompleted} chapters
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
