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
  INITIAL_STATS,
  SEASON_META,
  computeEnding,
  getChapterForYear,
} from './data/chapters';
import { TOTAL_CHOICES, getCardAt } from './data/storyDeck';
import { soundEngine } from './lib/audio';
import {
  appendPastLife,
  clearActiveSave,
  loadActiveSave,
  loadMuted,
  loadPastLives,
  saveActiveDream,
  saveMuted,
} from './lib/storage';
import type {
  ActiveSave,
  ChoiceOption,
  EndingInfo,
  GameScreen,
  HistoryEntry,
  PastLife,
  StatDelta,
  StatKey,
  Stats,
} from './types/game';

const STAT_KEYS: StatKey[] = ['vitality', 'joy', 'bond', 'spark'];

function clampStat(v: number): number {
  return Math.max(0, Math.min(100, Math.round(v)));
}

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('TITLE');
  const [stepIndex, setStepIndex] = useState(0);
  const [stats, setStats] = useState<Stats>({ ...INITIAL_STATS });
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

  const [chapterBreak, setChapterBreak] = useState<{
    completedNum: number;
    nextNum: number;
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

  // Hydrate persisted state cleanly on mount
  useEffect(() => {
    setSavedGame(loadActiveSave());
    setPastLives(loadPastLives());
    const m = loadMuted();
    setMuted(m);
    soundEngine.setMuted(m);
  }, []);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      saveMuted(next);
      return next;
    });
  }, []);

  const resetRunState = useCallback(() => {
    setStepIndex(0);
    setStats({ ...INITIAL_STATS });
    setHistory([]);
    setKeepsakes([]);
    setPreviewDelta(null);
    setLastDeltas(null);
    setLastOutcome(null);
    setChapterBreak(null);
    setEnding(null);
    setMoviePreviewMode(null);
    setJournalOpen(false);
  }, []);

  const handleNewDream = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playStart();
    clearActiveSave();
    setSavedGame(null);
    resetRunState();
    setScreen('PROLOGUE');
  }, [resetRunState]);

  const handleContinue = useCallback(() => {
    soundEngine.unlock();
    const save = loadActiveSave();
    if (!save) {
      handleNewDream();
      return;
    }
    setStepIndex(Math.min(save.stepIndex, TOTAL_CHOICES - 1));
    setStats({ ...save.stats });
    setHistory(save.history);
    setKeepsakes(save.keepsakes ?? []);
    setLastOutcome(null);
    setLastDeltas(null);
    setEnding(null);
    setChapterBreak(null);
    setMoviePreviewMode(null);
    setJournalOpen(false);
    soundEngine.playStart();
    setScreen('PLAYING');
  }, [handleNewDream]);

  const finishDream = useCallback(
    (
      finalStats: Stats,
      finalHistory: HistoryEntry[],
      finalKeepsakes: string[],
      completed: boolean,
      causeStat?: StatKey
    ) => {
      const yearsLived = finalHistory.length
        ? finalHistory[finalHistory.length - 1].year
        : 1;
      const chaptersCompleted = finalHistory.length
        ? Math.max(...finalHistory.map((h) => h.chapter))
        : 1;
      const endingInfo = computeEnding(
        finalStats,
        yearsLived,
        completed,
        causeStat
      );
      setEnding(endingInfo);
      setMoviePreviewMode(null);
      clearActiveSave();
      setSavedGame(null);

      const bestMoment =
        finalHistory.find((h) => h.keepsake || h.milestone) ??
        finalHistory[finalHistory.length - 1];
      const updatedPast = appendPastLife({
        id: `life-${Date.now()}`,
        finishedAt: Date.now(),
        yearsLived,
        seasonsLived: finalHistory.length,
        chaptersCompleted,
        completed,
        lifeTitle: endingInfo.lifeTitle,
        reason: endingInfo.reason,
        finalStats,
        keepsakesCount: finalKeepsakes.length,
        highlightLine: bestMoment ? bestMoment.outcome : '',
      });
      setPastLives(updatedPast);
      setScreen('LIFE_MOVIE');
    },
    []
  );

  const handleChoose = useCallback(
    (side: 'left' | 'right', option: ChoiceOption) => {
      const card = getCardAt(stepIndex);
      if (!card) return;

      soundEngine.unlock();
      const totalDelta = STAT_KEYS.reduce(
        (sum, k) => sum + (option.delta[k] ?? 0),
        0
      );
      soundEngine.playChoice(side, totalDelta >= 0);

      const nextStats: Stats = { ...stats };
      const applied: StatDelta = {};
      for (const k of STAT_KEYS) {
        const d = option.delta[k] ?? 0;
        if (d !== 0) {
          applied[k] = d;
          nextStats[k] = clampStat(stats[k] + d);
        }
      }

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
      };

      const nextHistory = [...history, entry];
      const nextIndex = stepIndex + 1;

      setStats(nextStats);
      setHistory(nextHistory);
      setKeepsakes(nextKeepsakes);
      setLastDeltas(applied);
      setDeltaKey((k) => k + 1);
      setPreviewDelta(null);
      setLastOutcome({
        text: option.outcome,
        keepsake: option.keepsake,
        year: card.year,
        season: card.season,
      });

      // Check early wake-up (any vital meter hit 0)
      const depletedStat = STAT_KEYS.find((k) => nextStats[k] <= 0);
      if (depletedStat) {
        setStepIndex(nextIndex);
        finishDream(nextStats, nextHistory, nextKeepsakes, false, depletedStat);
        return;
      }

      // Check victorious completion of all 80 years (320 choices)
      if (nextIndex >= TOTAL_CHOICES) {
        setStepIndex(nextIndex);
        finishDream(nextStats, nextHistory, nextKeepsakes, true);
        return;
      }

      // Check decade / chapter transition (every 40 seasons = 10 years)
      if (nextIndex % 40 === 0) {
        const completedNum = Math.floor(nextIndex / 40);
        const nextNum = completedNum + 1;
        const boosted: StatKey[] = [];
        const restedStats: Stats = { ...nextStats };
        for (const k of STAT_KEYS) {
          if (restedStats[k] < 45) {
            restedStats[k] = clampStat(restedStats[k] + 10);
            boosted.push(k);
          }
        }
        setStats(restedStats);
        setStepIndex(nextIndex);
        setChapterBreak({ completedNum, nextNum, boosted });
        soundEngine.playChapterBell();

        const saveObj: ActiveSave = {
          version: 1,
          stepIndex: nextIndex,
          stats: restedStats,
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
        version: 1,
        stepIndex: nextIndex,
        stats: nextStats,
        history: nextHistory,
        keepsakes: nextKeepsakes,
        updatedAt: Date.now(),
      };
      saveActiveDream(saveObj);
      setSavedGame(saveObj);
    },
    [stepIndex, stats, history, keepsakes, finishDream]
  );

  const handleReturnTitle = useCallback(() => {
    setJournalOpen(false);
    soundEngine.stopLullaby();
    if (history.length > 0 && stepIndex < TOTAL_CHOICES && !ending) {
      const saveObj: ActiveSave = {
        version: 1,
        stepIndex,
        stats,
        history,
        keepsakes,
        updatedAt: Date.now(),
      };
      saveActiveDream(saveObj);
      setSavedGame(saveObj);
    }
    setScreen('TITLE');
  }, [history, stepIndex, stats, keepsakes, ending]);

  const currentCard = getCardAt(Math.min(stepIndex, TOTAL_CHOICES - 1))!;
  const currentChapter = getChapterForYear(currentCard.year);
  const seasonMeta = SEASON_META[currentCard.season];

  const handlePreviewDelta = useCallback((d: StatDelta | null) => {
    setPreviewDelta(d);
  }, []);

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
          onComplete={() => {
            soundEngine.unlock();
            setScreen('PLAYING');
          }}
        />
      )}

      {(screen === 'PLAYING' || screen === 'CHAPTER_BREAK') && (
        <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#efe8d8]">
          {/* Painted Chapter Backdrop Image */}
          <img
            key={currentChapter.image}
            src={currentChapter.image}
            alt={`${currentChapter.title} storybook landscape`}
            referrerPolicy="no-referrer"
            className="animate-ken-burns fixed inset-0 h-full w-full object-cover transition-opacity duration-700"
          />

          {/* Seasonal atmospheric light wash */}
          <div
            aria-hidden="true"
            className={`fixed inset-0 bg-gradient-to-b ${seasonMeta.wash} transition-colors duration-700`}
          />
          <div
            aria-hidden="true"
            className="fixed inset-0"
            style={{ backgroundColor: seasonMeta.overlay }}
          />
          <div
            aria-hidden="true"
            className={`fixed inset-0 bg-gradient-to-t ${currentChapter.tintClass}`}
          />

          <AtmosphereCanvas
            mode={
              seasonMeta.particle as
                | 'petals'
                | 'fireflies'
                | 'leaves'
                | 'snow'
            }
          />

          <HudBar
            chapter={currentChapter}
            year={currentCard.year}
            season={currentCard.season}
            stepIndex={stepIndex}
            totalChoices={TOTAL_CHOICES}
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
              onChoose={handleChoose}
              onPreviewDelta={handlePreviewDelta}
              lastOutcome={lastOutcome}
            />
          </main>

          {screen === 'CHAPTER_BREAK' && chapterBreak && (
            <ChapterBreakModal
              completedChapter={CHAPTERS[chapterBreak.completedNum - 1]}
              nextChapter={CHAPTERS[chapterBreak.nextNum - 1]}
              stats={stats}
              boostedStats={chapterBreak.boosted}
              keepsakesCount={keepsakes.length}
              onContinue={() => {
                setChapterBreak(null);
                setScreen('PLAYING');
              }}
              onWatchSoFar={() => {
                setMoviePreviewMode('CHAPTER_BREAK');
                setScreen('LIFE_MOVIE');
              }}
            />
          )}

          {journalOpen && (
            <JournalDrawer
              history={history}
              keepsakes={keepsakes}
              year={currentCard.year}
              onClose={() => setJournalOpen(false)}
              onWatchMovie={() => {
                setJournalOpen(false);
                setMoviePreviewMode('PLAYING');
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
          ending={moviePreviewMode ? null : ending}
          muted={muted}
          onToggleMute={handleToggleMute}
          onFinish={() => {
            soundEngine.stopLullaby();
            if (moviePreviewMode === 'CHAPTER_BREAK') {
              setMoviePreviewMode(null);
              setScreen('CHAPTER_BREAK');
            } else if (moviePreviewMode === 'PLAYING') {
              setMoviePreviewMode(null);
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
          finalStats={stats}
          history={history}
          keepsakes={keepsakes}
          pastLivesCount={pastLives.length}
          onReplayMovie={() => setScreen('LIFE_MOVIE')}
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
