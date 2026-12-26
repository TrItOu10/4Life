import { useEffect, useState } from 'react';
import { ArrowRight, Volume2 } from 'lucide-react';
import { IMAGES } from '../data/chapters';
import { personalizeText } from '../lib/personalize';
import type { GenderOption, PlayerProfile } from '../types/game';
import { AtmosphereCanvas } from './AtmosphereCanvas';

interface PrologueViewProps {
  onComplete: (profile: PlayerProfile) => void;
  onUnlockAudio: () => void;
}

const GENDER_CHOICES: { value: GenderOption; title: string; subtitle: string }[] = [
  { value: 'female', title: 'Girl / Woman', subtitle: 'She / her story' },
  { value: 'male', title: 'Boy / Man', subtitle: 'He / him story' },
  { value: 'neutral', title: 'Neutral', subtitle: 'They / them story' },
];

export function PrologueView({ onComplete, onUnlockAudio }: PrologueViewProps) {
  const [step, setStep] = useState<'SETUP' | 'INTRO'>('SETUP');
  const [gender, setGender] = useState<GenderOption>('female');
  const [name, setName] = useState('');

  const profile: PlayerProfile = { gender, name: name.trim() };

  const handleContinueFromSetup = () => {
    onUnlockAudio();
    setStep('INTRO');
  };

  useEffect(() => {
    if (step !== 'INTRO') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onComplete(profile);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step, onComplete, gender, name]);

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#0e1420] px-6 py-10 text-[#f9f4ea]">
      <img
        src={IMAGES.babyDream}
        alt="Sleeping infant resting beneath a warm bedside lamp"
        referrerPolicy="no-referrer"
        className="animate-ken-burns absolute inset-0 h-full w-full object-cover object-center opacity-50"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#090d16]/94 via-[#0d1422]/74 to-[#0a0f1b]/86"
      />
      <div aria-hidden="true" className="film-grain animate-film-grain pointer-events-none absolute inset-0" />
      <AtmosphereCanvas mode="stars" />

      {step === 'SETUP' ? (
        <div className="relative z-20 w-full max-w-lg animate-fade-in-up">
          <div className="rounded-3xl border border-[#f9f4ea]/18 bg-[#121a2a]/76 p-7 shadow-2xl backdrop-blur-xl sm:p-9">
            <p className="text-xs font-medium tracking-[0.12em] text-[#e7c98f]">
              Before the Dream Begins
            </p>
            <h2 className="font-display mt-2 text-3xl font-medium leading-tight text-[#fcf8f0] sm:text-4xl">
              Who sleeps beneath the lamp?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#d9d0c0]">
              Every dream unfolds differently. Choose who {`this`} life belongs to so the story speaks naturally from start to dawn.
            </p>

            {/* Gender Selection */}
            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {GENDER_CHOICES.map((opt) => {
                const active = gender === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      onUnlockAudio();
                      setGender(opt.value);
                    }}
                    className={`rounded-2xl border px-4 py-3.5 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[#e9c47f] bg-[#e9c47f]/18 text-[#fff9ef] shadow-[0_8px_24px_-10px_rgba(233,196,127,0.4)]'
                        : 'border-[#f9f4ea]/18 bg-[#f9f4ea]/5 text-[#d8cfc0] hover:border-[#f9f4ea]/38 hover:bg-[#f9f4ea]/10'
                    }`}
                  >
                    <p className="text-sm font-semibold whitespace-nowrap">{opt.title}</p>
                    <p className="mt-0.5 text-[11px] opacity-75 whitespace-nowrap">
                      {opt.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Optional First Name */}
            <div className="mt-5">
              <label
                htmlFor="dreamer-name"
                className="block text-xs font-medium text-[#d9d0c0]"
              >
                First name <span className="opacity-60">(optional)</span>
              </label>
              <input
                id="dreamer-name"
                type="text"
                maxLength={24}
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleContinueFromSetup();
                }}
                placeholder="Leave blank to keep it nameless"
                className="mt-2 w-full rounded-xl border border-[#f9f4ea]/20 bg-[#0b111d]/70 px-4 py-3 text-sm text-[#fcf8f0] placeholder:text-[#8d96a8] focus:border-[#e9c47f] focus:outline-none"
              />
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#cbbda4]">
                <Volume2 className="h-3.5 w-3.5 text-[#e7c98f]" />
                <span>Ambient piano begins gently</span>
              </span>

              <button
                type="button"
                onClick={handleContinueFromSetup}
                className="cinema-btn-dark inline-flex items-center gap-2 rounded-full bg-[#e9c47f] px-7 py-3 text-sm font-semibold text-[#1c1712] hover:bg-[#f1d297] whitespace-nowrap cursor-pointer"
              >
                <span>Close Eyes</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative z-20 max-w-xl text-center animate-fade-in-up">
          <p className="text-xs font-medium tracking-[0.14em] text-[#e7c98f]">
            {name.trim() ? `${name.trim()} · Two Months Old` : 'Two Months Old'}
          </p>
          <h2 className="font-display mt-4 text-4xl font-medium leading-tight text-[#fcf8f0] sm:text-5xl">
            {personalizeText(
              'Softly, {subj} exhales beneath the amber lamp.',
              profile
            )}
          </h2>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-[#e4dac8]">
            {personalizeText(
              'Seasons gather ahead like light through curtains—no two paths repeat. Each choice will quietly shape the {adult} {subj} becomes before morning arrives.',
              profile
            )}
          </p>

          <div className="mt-10 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => onComplete(profile)}
              className="cinema-btn-dark inline-flex items-center gap-2 rounded-full bg-[#e9c47f] px-8 py-3.5 text-sm font-semibold text-[#1c1712] hover:bg-[#f1d297] whitespace-nowrap cursor-pointer"
            >
              <span>Step Into Spring</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
