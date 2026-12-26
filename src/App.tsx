/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AtmosphereCanvas } from './components/AtmosphereCanvas';
import { ChapterBreakModal } from './components/ChapterBreakModal';
import { ChoiceCard } from './components/ChoiceCard';
import { HudBar } from './components/HudBar';
import { JournalDrawer } from './components/JournalDrawer';
import { LifeMoviePlayer } from './components/LifeMoviePlayer';
import { PastLivesModal } from './components/PastLivesModal';
import { PrologueView } from './components/PrologueView';
import { TitleScreen } from './components/TitleScreen';
import { WakeUpScreen } from './components/WakeUpScreen';
import {
  CHAPTERS,
  INITIAL_INFLUENCE,
  INITIAL_STATS,
  SEASON_META,
  computeEnding,
  getDominantTrait,
  getEraForYear,
} from './data/chapters';
import {
  buildRandomizedDeckIds,
  generateRunSeed,
  inferTraits,
  resolveDeckCard,
} from './data/storyEngine';
import { soundEngine } from './lib/audio';
import { personalizeText } from './lib/personalize';
import {
  appendPastLife,
  clearActiveSave,
  loadActiveSave,
  loadMuted,
  loadPastLives,
  loadVolume,
  saveActiveDream,
  saveMuted,
} from './lib/storage';
import type {
  ActiveSave,
  ChoiceOption,
  EndingInfo,
  GameScreen,
  HistoryEntry,
  InfluenceProfile,
  PastLife,
  PlayerProfile,
  StatDelta,
  StatKey,
  Stats,
  TraitKey,
} from './types/game';

const STAT_KEYS: StatKey[] = ['vitality', 'joy', 'bond', 'spark'];
const TRAIT_KEYS: TraitKey[] = [
  'courage',
  'connection',
  'craft',
  'wonder',
  'generosity',
  'resilience',
];

function clamp(v: number): number {
  return Math.max(0, Math.min(100, Math.round(v)));
}

function cloneInfluence(inf: InfluenceProfile): InfluenceProfile {
  return {
    statPush: { ...inf.statPush },
    traitScores: { ...inf.traitScores },
    totalMagnitude: inf.totalMagnitude,
  };
}

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('TITLE');
  const [seed, setSeed] = useState<number>(() => generateRunSeed());
  const [profile, setProfile] = useState<PlayerProfile>({
    gender: 'female',
    name: '',
  });
  const [deckIds, setDeckIds] = useState<string[]>(() =>
    buildRandomizedDeckIds(generateRunSeed())
  );
  const [stepIndex, setStepIndex] = useState(0);
  const [stats, setStats] = useState<Stats>({ ...INITIAL_STATS });
  const [influence, setInfluence] = useState<InfluenceProfile>(() =>
    cloneInfluence(INITIAL_INFLUENCE)
  );
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [keepsakes, setKeepsakes] = useState<string[]>([]);
  const [previewDelta, setPreviewDelta] = useState<StatDelta | null>(null);
  const [lastDeltas, setLastDeltas] = useState<StatDelta | null>(null);
  const [deltaKey, setDeltaKey] = useState(0);
  const [lastOutcome, setLastOutcome] = useState<{
    text: string;
    keepsake?: string;
    year: number;
    season: string;
  } | null>(null);

  const [eraBreak, setEraBreak] = useState<{
    completedEra: number;
    nextEra: number;
    boosted: StatKey[];
  } | null>(null);

  const [ending, setEnding] = useState<EndingInfo | null>(null);
  const [moviePreviewMode, setMoviePreviewMode] = useState<
    'PLAYING' | 'CHAPTER_BREAK' | null
  >(null);

  const [journalOpen, setJournalOpen] = useState(false);
  const [pastLivesOpen, setPastLivesOpen] = useState(false);

  const [savedGame, setSavedGame] = useState<ActiveSave | null>(null);
  const [pastLives, setPastLives] = useState<PastLife[]>([]);
  const [muted, setMuted] = useState(false);

  // Hydrate persisted saves and audio settings
  useEffect(() => {
    setSavedGame(loadActiveSave());
    setPastLives(loadPastLives());
    const m = loadMuted();
    const vol = loadVolume();
    setMuted(m);
    soundEngine.setVolume(vol);
    soundEngine.setMuted(m);
  }, []);

  // Unlock background music gracefully on the very first interaction anywhere
  useEffect(() => {
    const startOnce = () => {
      if (!muted) {
        soundEngine.unlockAndStart(
          screen === 'LIFE_MOVIE' ? 'movie' : 'nursery'
        );
      }
      window.removeEventListener('pointerdown', startOnce);
      window.removeEventListener('keydown', startOnce);
    };
    window.addEventListener('pointerdown', startOnce);
    window.addEventListener('keydown', startOnce);
    return () => {
      window.removeEventListener('pointerdown', startOnce);
      window.removeEventListener('keydown', startOnce);
    };
  }, [muted, screen]);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      saveMuted(next);
      if (!next) {
        soundEngine.unlockAndStart(
          screen === 'LIFE_MOVIE' ? 'movie' : 'nursery'
        );
      }
      return next;
    });
  }, [screen]);

  const handleNewDream = useCallback(() => {
    soundEngine.playStart();
    clearActiveSave();
    setSavedGame(null);
    setStepIndex(0);
    setStats({ ...INITIAL_STATS });
    setInfluence(cloneInfluence(INITIAL_INFLUENCE));
    setHistory([]);
    setKeepsakes([]);
    setPreviewDelta(null);
    setLastDeltas(null);
    setLastOutcome(null);
    setEraBreak(null);
    setEnding(null);
    setMoviePreviewMode(null);
    setJournalOpen(false);
    setScreen('PROLOGUE');
  }, []);

  const handlePrologueComplete = useCallback((chosenProfile: PlayerProfile) => {
    const newSeed = generateRunSeed();
    const freshDeck = buildRandomizedDeckIds(newSeed, chosenProfile);
    setProfile(chosenProfile);
    setSeed(newSeed);
    setDeckIds(freshDeck);
    setStepIndex(0);
    setStats({ ...INITIAL_STATS });
    setInfluence(cloneInfluence(INITIAL_INFLUENCE));
    setHistory([]);
    setKeepsakes([]);
    setLastOutcome(null);
    setLastDeltas(null);
    setEraBreak(null);
    setEnding(null);
    soundEngine.setMoodForSeason('Spring', 1);
    soundEngine.unlockAndStart('spring');
    setScreen('PLAYING');
  }, []);

  const handleContinue = useCallback(() => {
    const save = loadActiveSave();
    if (!save || !save.deckIds.length) {
      handleNewDream();
      return;
    }
    setSeed(save.seed);
    setProfile(save.profile);
    setDeckIds(save.deckIds);
    setStepIndex(Math.min(save.stepIndex, save.deckIds.length - 1));
    setStats({ ...save.stats });
    setInfluence(cloneInfluence(save.influence));
    setHistory(save.history);
    setKeepsakes(save.keepsakes ?? []);
    setLastOutcome(null);
    setLastDeltas(null);
    setEnding(null);
    setEraBreak(null);
    setMoviePreviewMode(null);
    setJournalOpen(false);

    const card = resolveDeckCard(save.deckIds, save.stepIndex);
    if (card) {
      soundEngine.setMoodForSeason(card.season, card.chapter);
    }
    soundEngine.playStart();
    setScreen('PLAYING');
  }, [handleNewDream]);

  const finishDream = useCallback(
    (
      finalStats: Stats,
      finalInfluence: InfluenceProfile,
      finalHistory: HistoryEntry[],
      finalKeepsakes: string[],
      completed: boolean,
      causeStat?: StatKey
    ) => {
      const yearsLived = finalHistory.length
        ? finalHistory[finalHistory.length - 1].year
        : 1;
      const endingInfo = computeEnding(
        finalStats,
        finalInfluence,
        profile,
        yearsLived,
        completed,
        causeStat
      );
      setEnding(endingInfo);
      setMoviePreviewMode(null);
      clearActiveSave();
      setSavedGame(null);

      const bestMoment = [...finalHistory].sort(
        (a, b) => b.impactMagnitude - a.impactMagnitude
      )[0];
      const updatedPast = appendPastLife({
        id: `life-${Date.now()}`,
        finishedAt: Date.now(),
        profile,
        yearsLived,
        seasonsLived: finalHistory.length,
        completed,
        lifeTitle: endingInfo.lifeTitle,
        reason: endingInfo.reason,
        finalStats,
        dominantTrait: getDominantTrait(finalInfluence),
        keepsakesCount: finalKeepsakes.length,
        highlightLine: bestMoment
          ? personalizeText(bestMoment.outcome, profile)
          : '',
      });
      setPastLives(updatedPast);
      soundEngine.unlockAndStart('movie');
      setScreen('LIFE_MOVIE');
    },
    [profile]
  );

  const handleChoose = useCallback(
    (side: 'left' | 'right', option: ChoiceOption) => {
      const card = resolveDeckCard(deckIds, stepIndex);
      if (!card) return;

      const totalDelta = STAT_KEYS.reduce(
        (sum, k) => sum + (option.delta[k] ?? 0),
        0
      );
      soundEngine.playChoice(side, totalDelta >= 0);

      const nextStats: Stats = { ...stats };
      const appliedStat: StatDelta = {};
      const nextInfluence = cloneInfluence(influence);
      let magnitude = 0;

      for (const k of STAT_KEYS) {
        const d = option.delta[k] ?? 0;
        if (d !== 0) {
          appliedStat[k] = d;
          nextStats[k] = clamp(stats[k] + d);
          nextInfluence.statPush[k] += Math.abs(d);
          magnitude += Math.abs(d);
        }
      }

      const appliedTraits = inferTraits(
        option.label,
        option.outcome,
        option.delta,
        option.traits
      );
      for (const tk of TRAIT_KEYS) {
        const td = appliedTraits[tk] ?? 0;
        if (td !== 0) {
          // Gentle calibrated drift (0..100) so traits reflect genuine cumulative choices
          nextInfluence.traitScores[tk] = clamp(
            nextInfluence.traitScores[tk] + td * 0.48
          );
          magnitude += Math.abs(td) * 0.6;
        }
      }
      nextInfluence.totalMagnitude += magnitude;

      const nextKeepsakes =
        option.keepsake && !keepsakes.includes(option.keepsake)
          ? [...keepsakes, option.keepsake]
          : keepsakes;

      if (option.keepsake && !keepsakes.includes(option.keepsake)) {
        soundEngine.playKeepsake();
      }

      const entry: HistoryEntry = {
        step: stepIndex + 1,
        year: card.year,
        season: card.season,
        chapter: card.chapter,
        icon: card.icon,
        cardTitle: card.title,
        chosenLabel: option.label,
        outcome: option.outcome,
        keepsake: option.keepsake,
        milestone: card.milestone,
        statsAfter: { ...nextStats },
        statDelta: appliedStat,
        traitDelta: appliedTraits,
        impactMagnitude: magnitude,
      };

      const nextHistory = [...history, entry];
      const nextIndex = stepIndex + 1;

      setStats(nextStats);
      setInfluence(nextInfluence);
      setHistory(nextHistory);
      setKeepsakes(nextKeepsakes);
      setLastDeltas(appliedStat);
      setDeltaKey((k) => k + 1);
      setPreviewDelta(null);
      setLastOutcome({
        text: option.outcome,
        keepsake: option.keepsake,
        year: card.year,
        season: card.season,
      });

      // Check early gentle wake-up if any vital rhythm reaches 0
      const depletedStat = STAT_KEYS.find((k) => nextStats[k] <= 0);
      if (depletedStat) {
        setStepIndex(nextIndex);
        finishDream(
          nextStats,
          nextInfluence,
          nextHistory,
          nextKeepsakes,
          false,
          depletedStat
        );
        return;
      }

      // Check natural end of this randomized life sequence
      if (nextIndex >= deckIds.length) {
        setStepIndex(nextIndex);
        finishDream(
          nextStats,
          nextInfluence,
          nextHistory,
          nextKeepsakes,
          true
        );
        return;
      }

      const nextCard = resolveDeckCard(deckIds, nextIndex);
      if (nextCard) {
        soundEngine.setMoodForSeason(nextCard.season, nextCard.chapter);
      }

      // Gentle breathing reflection when crossing into a new life era
      if (nextCard && nextCard.chapter > card.chapter) {
        const boosted: StatKey[] = [];
        const restedStats: Stats = { ...nextStats };
        for (const k of STAT_KEYS) {
          if (restedStats[k] < 45) {
            restedStats[k] = clamp(restedStats[k] + 10);
            boosted.push(k);
          }
        }
        setStats(restedStats);
        setStepIndex(nextIndex);
        setEraBreak({
          completedEra: card.chapter,
          nextEra: nextCard.chapter,
          boosted,
        });
        soundEngine.playStageBell();

        const saveObj: ActiveSave = {
          version: 2,
          seed,
          profile,
          deckIds,
          stepIndex: nextIndex,
          stats: restedStats,
          influence: nextInfluence,
          history: nextHistory,
          keepsakes: nextKeepsakes,
          updatedAt: Date.now(),
        };
        saveActiveDream(saveObj);
        setSavedGame(saveObj);
        setScreen('CHAPTER_BREAK');
        return;
      }

      setStepIndex(nextIndex);
      const saveObj: ActiveSave = {
        version: 2,
        seed,
        profile,
        deckIds,
        stepIndex: nextIndex,
        stats: nextStats,
        influence: nextInfluence,
        history: nextHistory,
        keepsakes: nextKeepsakes,
        updatedAt: Date.now(),
      };
      saveActiveDream(saveObj);
      setSavedGame(saveObj);
    },
    [deckIds, stepIndex, stats, influence, history, keepsakes, seed, profile, finishDream]
  );

  const handleReturnTitle = useCallback(() => {
    setJournalOpen(false);
    if (history.length > 0 && stepIndex < deckIds.length && !ending) {
      const saveObj: ActiveSave = {
        version: 2,
        seed,
        profile,
        deckIds,
        stepIndex,
        stats,
        influence,
        history,
        keepsakes,
        updatedAt: Date.now(),
      };
      saveActiveDream(saveObj);
      setSavedGame(saveObj);
    }
    soundEngine.unlockAndStart('nursery');
    setScreen('TITLE');
  }, [history, stepIndex, deckIds, seed, profile, stats, influence, keepsakes, ending]);

  const handlePreviewDelta = useCallback((d: StatDelta | null) => {
    setPreviewDelta(d);
  }, []);

  const currentCard = resolveDeckCard(
    deckIds,
    Math.min(stepIndex, Math.max(0, deckIds.length - 1))
  );
  const currentEra = currentCard ? getEraForYear(currentCard.year) : CHAPTERS[0];
  const seasonMeta = currentCard
    ? SEASON_META[currentCard.season]
    : SEASON_META.Spring;

  return (
    <>
      {screen === 'TITLE' && (
        <TitleScreen
          savedGame={savedGame}
          pastLives={pastLives}
          muted={muted}
          onToggleMute={handleToggleMute}
          onNewDream={handleNewDream}
          onContinue={handleContinue}
          onOpenPastLives={() => setPastLivesOpen(true)}
        />
      )}

      {screen === 'PROLOGUE' && (
        <PrologueView
          onUnlockAudio={() => {
            if (!muted) soundEngine.unlockAndStart('nursery');
          }}
          onComplete={handlePrologueComplete}
        />
      )}

      {(screen === 'PLAYING' || screen === 'CHAPTER_BREAK') && currentCard && (
        <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#12161f]">
          {/* Realistic 35mm photography backdrop */}
          <img
            key={currentEra.image}
            src={currentEra.image}
            alt={currentEra.title}
            referrerPolicy="no-referrer"
            className="animate-ken-burns fixed inset-0 h-full w-full object-cover transition-opacity duration-1000"
          />

          {/* Seasonal atmospheric color grading */}
          <div
            aria-hidden="true"
            className={`fixed inset-0 bg-gradient-to-b ${seasonMeta.wash} transition-colors duration-1000`}
          />
          <div
            aria-hidden="true"
            className="fixed inset-0"
            style={{ backgroundColor: seasonMeta.overlay }}
          />
          <div
            aria-hidden="true"
            className={`fixed inset-0 bg-gradient-to-t ${currentEra.tintClass}`}
          />
          <div
            aria-hidden="true"
            className="animate-light-leak pointer-events-none fixed -top-20 left-1/3 h-80 w-80 rounded-full bg-amber-200/10 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="film-grain pointer-events-none fixed inset-0"
          />

          <AtmosphereCanvas mode={seasonMeta.particle} />

          <HudBar
            era={currentEra}
            year={currentCard.year}
            season={currentCard.season}
            playerName={profile.name}
            stats={stats}
            previewDelta={previewDelta}
            lastDeltas={lastDeltas}
            deltaKey={deltaKey}
            muted={muted}
            onToggleMute={handleToggleMute}
            onOpenJournal={() => setJournalOpen(true)}
          />

          <main className="relative z-20 flex flex-1 flex-col items-center justify-center py-6 md:py-10">
            <ChoiceCard
              card={currentCard}
              profile={profile}
              onChoose={handleChoose}
              onPreviewDelta={handlePreviewDelta}
              lastOutcome={lastOutcome}
            />
          </main>

          {screen === 'CHAPTER_BREAK' && eraBreak && (
            <ChapterBreakModal
              completedEra={CHAPTERS[eraBreak.completedEra - 1]}
              nextEra={CHAPTERS[eraBreak.nextEra - 1]}
              profile={profile}
              stats={stats}
              boostedStats={eraBreak.boosted}
              keepsakesCount={keepsakes.length}
              onContinue={() => {
                setEraBreak(null);
                setScreen('PLAYING');
              }}
              onWatchSoFar={() => {
                setMoviePreviewMode('CHAPTER_BREAK');
                soundEngine.unlockAndStart('movie');
                setScreen('LIFE_MOVIE');
              }}
            />
          )}

          {journalOpen && (
            <JournalDrawer
              history={history}
              keepsakes={keepsakes}
              influence={influence}
              profile={profile}
              year={currentCard.year}
              onClose={() => setJournalOpen(false)}
              onWatchMovie={() => {
                setJournalOpen(false);
                setMoviePreviewMode('PLAYING');
                soundEngine.unlockAndStart('movie');
                setScreen('LIFE_MOVIE');
              }}
              onRestart={handleNewDream}
              onReturnTitle={handleReturnTitle}
            />
          )}
        </div>
      )}

      {screen === 'LIFE_MOVIE' && (
        <LifeMoviePlayer
          history={history}
          keepsakes={keepsakes}
          profile={profile}
          ending={moviePreviewMode ? null : ending}
          muted={muted}
          onToggleMute={handleToggleMute}
          onFinish={() => {
            if (moviePreviewMode === 'CHAPTER_BREAK') {
              setMoviePreviewMode(null);
              if (currentCard) {
                soundEngine.setMoodForSeason(
                  currentCard.season,
                  currentCard.chapter
                );
              }
              setScreen('CHAPTER_BREAK');
            } else if (moviePreviewMode === 'PLAYING') {
              setMoviePreviewMode(null);
              if (currentCard) {
                soundEngine.setMoodForSeason(
                  currentCard.season,
                  currentCard.chapter
                );
              }
              setScreen('PLAYING');
            } else {
              soundEngine.playWakeUp();
              setScreen('WAKE_UP');
            }
          }}
        />
      )}

      {screen === 'WAKE_UP' && ending && (
        <WakeUpScreen
          ending={ending}
          profile={profile}
          finalStats={stats}
          influence={influence}
          history={history}
          keepsakes={keepsakes}
          pastLivesCount={pastLives.length}
          onReplayMovie={() => {
            soundEngine.unlockAndStart('movie');
            setScreen('LIFE_MOVIE');
          }}
          onDreamAgain={handleNewDream}
          onOpenPastLives={() => setPastLivesOpen(true)}
        />
      )}

      {pastLivesOpen && (
        <PastLivesModal
          pastLives={pastLives}
          onClose={() => setPastLivesOpen(false)}
        />
      )}
    </>
  );
}
