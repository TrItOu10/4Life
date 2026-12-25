import { Bookmark, Film, Home, RotateCcw, X } from 'lucide-react';
import type { HistoryEntry } from '../types/game';

interface JournalDrawerProps {
  history: HistoryEntry[];
  keepsakes: string[];
  year: number;
  onClose: () => void;
  onWatchMovie: () => void;
  onRestart: () => void;
  onReturnTitle: () => void;
}

export function JournalDrawer({
  history,
  keepsakes,
  year,
  onClose,
  onWatchMovie,
  onRestart,
  onReturnTitle,
}: JournalDrawerProps) {
  const recent = [...history].reverse().slice(0, 14);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-end bg-[#141a24]/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l-2 border-[#241e1a] bg-[#fffdf8] text-[#241e1a] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#241e1a]/15 px-6 py-5">
          <div>
            <h2 className="font-display text-2xl font-bold">Dream Journal</h2>
            <p className="text-xs text-[#6e6258]">
              Year {year} · {history.length} / 320 seasons recorded
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close journal"
            className="flex h-9 w-9 items-center justify-center rounded-lg border-[1.5px] border-[#241e1a] bg-[#f7efe0] hover:bg-[#efe2ca] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Keepsakes */}
          <section>
            <h3 className="text-xs font-semibold tracking-wide text-[#6e6258]">
              Keepsakes Collected ({keepsakes.length})
            </h3>
            {keepsakes.length === 0 ? (
              <p className="mt-2 text-sm text-[#7c6f64]">
                Special choices tuck tiny treasures into this pocket as the decades roll by.
              </p>
            ) : (
              <div className="mt-3 flex flex-wrap gap-2">
                {keepsakes.map((k) => (
                  <span
                    key={k}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#241e1a]/30 bg-[#fcf3e1] px-2.5 py-1 text-xs font-medium text-[#241e1a]"
                  >
                    <Bookmark className="h-3 w-3 text-[#b45309]" />
                    {k}
                  </span>
                ))}
              </div>
            )}
          </section>

          {/* Recent memories */}
          <section>
            <h3 className="text-xs font-semibold tracking-wide text-[#6e6258]">
              Recent Seasons
            </h3>
            {recent.length === 0 ? (
              <p className="mt-2 text-sm text-[#7c6f64]">
                Your first seasonal choice will appear here.
              </p>
            ) : (
              <div className="mt-3 divide-y divide-[#241e1a]/10">
                {recent.map((entry) => (
                  <div key={entry.step} className="py-3">
                    <p className="font-mono-num text-[11px] text-[#7a6d62]">
                      Year {entry.year} · {entry.season} · {entry.cardTitle}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#241e1a]">
                      {entry.chosenLabel}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#5c5148]">
                      {entry.outcome}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Actions */}
        <div className="border-t border-[#241e1a]/15 bg-[#f7efe0] px-6 py-4 space-y-2.5">
          {history.length >= 1 && (
            <button
              type="button"
              onClick={onWatchMovie}
              className="ink-btn flex w-full items-center justify-center gap-2 rounded-xl bg-[#f5c97b] px-4 py-2.5 text-sm font-bold text-[#241e1a] hover:bg-[#f9d696] cursor-pointer"
            >
              <Film className="h-4 w-4" />
              <span>Watch Story So Far</span>
            </button>
          )}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onReturnTitle}
              className="flex items-center justify-center gap-1.5 rounded-xl border-[1.5px] border-[#241e1a] bg-[#fffdf8] px-3 py-2 text-xs font-semibold text-[#241e1a] hover:bg-[#f1e9db] cursor-pointer"
            >
              <Home className="h-3.5 w-3.5" />
              <span>Save & Title</span>
            </button>
            <button
              type="button"
              onClick={onRestart}
              className="flex items-center justify-center gap-1.5 rounded-xl border-[1.5px] border-[#241e1a] bg-[#fffdf8] px-3 py-2 text-xs font-semibold text-[#b91c1c] hover:bg-[#fbe8e8] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Restart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
