import { BookOpen, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { IMAGES } from '../data/chapters';
import { AtmosphereCanvas } from './AtmosphereCanvas';
import type { ActiveSave, PastLife } from '../types/game';

interface TitleScreenProps {
  savedGame: ActiveSave | null;
  pastLives: PastLife[];
  muted: boolean;
  onToggleMute: () => void;
  onNewDream: () => void;
  onContinue: () => void;
  onOpenPastLives: () => void;
}

export function TitleScreen({
  savedGame,
  pastLives,
  muted,
  onToggleMute,
  onNewDream,
  onContinue,
  onOpenPastLives,
}: TitleScreenProps) {
  const savedYear = savedGame ? Math.floor(savedGame.stepIndex / 4) + 1 : 1;
  const savedChapter = savedGame ? Math.min(8, Math.floor((savedYear - 1) / 10) + 1) : 1;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#162038] text-[#fff8ec]">
      {/* Full-bleed illustrated nursery dream backdrop */}
      <img
        src={IMAGES.babyDream}
        alt="A sleeping two-month-old baby dreaming beneath a crescent moon mobile"
        referrerPolicy="no-referrer"
        className="animate-ken-burns absolute inset-0 h-full w-full object-cover object-[72%_50%] opacity-95"
      />

      {/* Atmospheric contrast scrim keeping center-left ultra legible while preserving the glowing crib */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#111a2e]/92 via-[#162138]/65 to-[#162138]/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0f1627]/75 via-transparent to-[#0f1627]/35"
      />

      <AtmosphereCanvas mode="stars" />

      {/* Top minimal controls */}
      <header className="relative z-20 flex items-center justify-between gap-8 px-6 py-5 md:px-12">
        <span className="font-display text-lg font-semibold tracking-tight text-[#fff8ec] whitespace-nowrap shrink-0">
          4life
        </span>
        <div className="flex items-center gap-4 shrink-0">
          {pastLives.length > 0 && (
            <button
              type="button"
              onClick={onOpenPastLives}
              className="flex items-center gap-2 text-sm font-medium text-[#fdebc8] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="h-4 w-4" />
              <span>Past Lives ({pastLives.length})</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute sound' : 'Mute sound'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#fff8ec]/35 bg-[#162038]/60 text-[#fff8ec] hover:bg-[#fff8ec]/15 transition-colors cursor-pointer"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Main Hero focal anchor positioned in left breathing space */}
      <main className="relative z-20 mx-auto flex min-h-[calc(100vh-88px)] max-w-[1280px] flex-col justify-center px-6 pb-16 pt-6 md:px-12">
        <div className="max-w-xl animate-fade-in-up">
          <p className="mb-3 text-xs font-medium tracking-wide text-[#f6d594]">
            Forelife · 8 chapters · 80 years · 320 choices
          </p>
          <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight text-[#fff8ec] sm:text-7xl">
            4life
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[#e8e0cf] sm:text-lg">
            A hand-crafted cartoon life adventure dreamed by a sleeping two-month-old baby. Guide eighty painted seasons, collect keepsakes, watch a movie of the life you lived, and wake back up smiling.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            {savedGame ? (
              <>
                <button
                  type="button"
                  onClick={onContinue}
                  className="ink-btn-light inline-flex items-center gap-2.5 rounded-xl bg-[#f5c97b] px-7 py-3.5 text-base font-semibold text-[#241e1a] hover:bg-[#f9d696] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Continue Year {savedYear}</span>
                </button>
                <button
                  type="button"
                  onClick={onNewDream}
                  className="ink-btn-light inline-flex items-center gap-2 rounded-xl bg-[#1f2c47]/85 px-6 py-3.5 text-sm font-medium text-[#fff8ec] hover:bg-[#2a3b5c] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>New Dream</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onNewDream}
                className="ink-btn-light inline-flex items-center gap-2.5 rounded-xl bg-[#f5c97b] px-8 py-4 text-base font-semibold text-[#241e1a] hover:bg-[#f9d696] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Begin Dream</span>
              </button>
            )}
          </div>

          {savedGame && (
            <p className="mt-4 font-mono-num text-xs text-[#cbbda4]">
              Saved in Chapter {savedChapter} · {savedGame.stepIndex} / 320 seasons lived
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
