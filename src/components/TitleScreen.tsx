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

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0e1420] text-[#f9f4ea]">
      {/* Realistic midnight nursery 35mm photography */}
      <img
        src={IMAGES.babyDream}
        alt="A sleeping two-month-old infant resting softly inside a wooden crib under a bedside brass lamp"
        referrerPolicy="no-referrer"
        className="animate-ken-burns absolute inset-0 h-full w-full object-cover object-[70%_50%] opacity-95"
      />

      {/* Cinematic contrast scrim preserving the glowing crib */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0a0f1a]/92 via-[#0e1522]/62 to-[#0e1522]/12"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#090d16]/75 via-transparent to-[#090d16]/35"
      />
      {/* Warm organic light leak near lamp edge */}
      <div
        aria-hidden="true"
        className="animate-light-leak pointer-events-none absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-amber-300/12 blur-[110px]"
      />
      <div aria-hidden="true" className="film-grain animate-film-grain pointer-events-none absolute inset-0" />

      <AtmosphereCanvas mode="stars" />

      {/* Minimal top header */}
      <header className="relative z-20 flex items-center justify-between gap-8 px-6 py-6 md:px-14">
        <span className="font-display text-2xl font-medium tracking-wide text-[#f9f4ea] whitespace-nowrap shrink-0">
          4life
        </span>
        <div className="flex items-center gap-5 shrink-0">
          {pastLives.length > 0 && (
            <button
              type="button"
              onClick={onOpenPastLives}
              className="flex items-center gap-2 text-sm font-medium text-[#e9dec8] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="h-4 w-4" />
              <span>Past Dreams ({pastLives.length})</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute background music' : 'Mute background music'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f9f4ea]/25 bg-[#0e1522]/55 text-[#f9f4ea] backdrop-blur-md hover:border-[#f9f4ea]/55 hover:bg-[#f9f4ea]/10 transition-colors cursor-pointer"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Main focal hero */}
      <main className="relative z-20 mx-auto flex min-h-[calc(100vh-96px)] max-w-[1280px] flex-col justify-center px-6 pb-20 pt-4 md:px-14">
        <div className="max-w-xl animate-fade-in-up">
          <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#e7c98f]">
            Forelife
          </p>
          <h1 className="font-display text-6xl font-medium leading-[0.98] tracking-tight text-[#fcf8f0] sm:text-8xl">
            4life
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-[#e4dac8] sm:text-lg">
            Inside a quiet midnight nursery, a sleeping infant dreams a whole life at once. Shape every turning season through choices that belong only to this run, watch the film of what unfolded, and wake softly to morning.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            {savedGame ? (
              <>
                <button
                  type="button"
                  onClick={onContinue}
                  className="cinema-btn-dark inline-flex items-center gap-2.5 rounded-full bg-[#e9c47f] px-8 py-3.5 text-sm font-semibold text-[#1c1712] hover:bg-[#f1d297] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Continue Year {savedYear}</span>
                </button>
                <button
                  type="button"
                  onClick={onNewDream}
                  className="cinema-btn-dark inline-flex items-center gap-2 rounded-full bg-[#131c2e]/70 px-6 py-3.5 text-sm font-medium text-[#f9f4ea] backdrop-blur-md hover:bg-[#1e2c44] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>New Dream</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onNewDream}
                className="cinema-btn-dark inline-flex items-center gap-2.5 rounded-full bg-[#e9c47f] px-9 py-4 text-sm font-semibold text-[#1c1712] hover:bg-[#f1d297] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Begin Dream</span>
              </button>
            )}
          </div>

          {savedGame && (
            <p className="mt-5 font-mono-num text-xs text-[#cbbda6]">
              Saved as {savedGame.profile.name.trim() || (savedGame.profile.gender === 'female' ? 'a girl' : savedGame.profile.gender === 'male' ? 'a boy' : 'a dreamer')} · Year {savedYear}
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
