/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { GameArena } from './components/GameArena';
import { GuideView } from './components/GuideView';
import { HistoryView } from './components/HistoryView';
import { ResultSummary } from './components/ResultSummary';
import { RewardsHub } from './components/RewardsHub';
import { TitleLobby } from './components/TitleLobby';
import { TopBar } from './components/TopBar';
import { MISSIONS, QUESTIONS } from './data/questions';
import { calculatePredikat, evaluateNewBadges } from './data/rewards';
import {
  AnswerRecord,
  AppView,
  MissionAttempt,
  MissionConfig,
  MissionId,
  PlayerProgress,
  QuestionItem,
  ShopItem,
} from './types/game';
import { gameAudio } from './utils/sound';

const STORAGE_KEY = 'petualangan_bahasa_k6_v1';

const DEFAULT_PROGRESS: PlayerProgress = {
  playerName: 'Petualang Kelas 6',
  xp: 0,
  coins: 20, // Bonus awal untuk mengenal Toko Hadiah
  soundEnabled: true,
  unlockedBadges: [],
  ownedShopItems: [],
  equippedTitleId: null,
  equippedFrameId: null,
  equippedStickerId: null,
  bestScoreByMission: {},
  completedQuestionIds: [],
  history: [],
};

function loadProgress(): PlayerProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      bestScoreByMission: parsed.bestScoreByMission ?? {},
      unlockedBadges: parsed.unlockedBadges ?? [],
      ownedShopItems: parsed.ownedShopItems ?? [],
      completedQuestionIds: parsed.completedQuestionIds ?? [],
      history: parsed.history ?? [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function buildQuestionList(missionId: MissionId, shuffle: boolean): QuestionItem[] {
  let pool: QuestionItem[] = [];
  if (missionId === 'bab1') {
    pool = QUESTIONS.filter((q) => q.bab === 1);
  } else if (missionId === 'bab2') {
    pool = QUESTIONS.filter((q) => q.bab === 2);
  } else if (missionId === 'quick10') {
    pool = [...QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 10);
    return pool;
  } else {
    pool = [...QUESTIONS];
  }

  if (shuffle) {
    return [...pool].sort(() => Math.random() - 0.5);
  }
  return pool;
}

export default function App() {
  const [progress, setProgress] = useState<PlayerProgress>(loadProgress);
  const [view, setView] = useState<AppView>('LOBBY');
  const [shuffleMode, setShuffleMode] = useState<boolean>(false);

  // Active mission session state
  const [activeMission, setActiveMission] = useState<MissionConfig | null>(null);
  const [activeQuestions, setActiveQuestions] = useState<QuestionItem[]>([]);
  const [sessionKey, setSessionKey] = useState(0);

  // Last or inspected summary state
  const [summaryAttempt, setSummaryAttempt] = useState<MissionAttempt | null>(null);
  const [newlyUnlockedBadges, setNewlyUnlockedBadges] = useState<string[]>([]);

  useEffect(() => {
    gameAudio.setEnabled(progress.soundEnabled);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [progress]);

  const handleStartMission = (missionId: MissionId) => {
    const config = MISSIONS.find((m) => m.id === missionId);
    if (!config) return;
    gameAudio.playClick();
    const list = buildQuestionList(missionId, shuffleMode);
    setActiveMission(config);
    setActiveQuestions(list);
    setSessionKey((k) => k + 1);
    setView('PLAYING');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSound = () => {
    setProgress((prev) => ({
      ...prev,
      soundEnabled: !prev.soundEnabled,
    }));
  };

  const handleUpdatePlayerName = (name: string) => {
    setProgress((prev) => ({
      ...prev,
      playerName: name,
    }));
  };

  const handleSpendCoins = (amount: number) => {
    setProgress((prev) => ({
      ...prev,
      coins: Math.max(0, prev.coins - amount),
    }));
  };

  const handleCompleteMission = (records: AnswerRecord[], maxStreak: number) => {
    if (!activeMission) return;

    const totalQuestions = records.length;
    const correctCount = records.filter((r) => r.isCorrect).length;
    const nilai = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    const predikatInfo = calculatePredikat(nilai);

    const recordXp = records.reduce((sum, r) => sum + r.xpEarned, 0);
    const recordCoins = records.reduce((sum, r) => sum + r.coinsEarned, 0);

    // Completion grade bonus
    const gradeBonusCoins = nilai === 100 ? 40 : nilai >= 80 ? 20 : 10;
    const gradeBonusXp = nilai === 100 ? 50 : nilai >= 80 ? 25 : 10;

    const totalXpEarned = recordXp + gradeBonusXp;
    const totalCoinsEarned = recordCoins + gradeBonusCoins;

    const attempt: MissionAttempt = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      missionId: activeMission.id,
      missionTitle: activeMission.title,
      playerName: progress.playerName.trim() || 'Petualang Kelas 6',
      completedAt: new Date().toISOString(),
      totalQuestions,
      correctCount,
      nilai,
      predikat: predikatInfo.predikat,
      predikatLabel: predikatInfo.label,
      xpEarned: totalXpEarned,
      coinsEarned: totalCoinsEarned,
      maxStreak,
      answers: records,
    };

    const newlyCorrectIds = records.filter((r) => r.isCorrect).map((r) => r.questionId);
    const mergedCompletedIds = Array.from(
      new Set([...progress.completedQuestionIds, ...newlyCorrectIds])
    );

    const prevBest = progress.bestScoreByMission[activeMission.id] ?? 0;

    const candidateProgress: PlayerProgress = {
      ...progress,
      xp: progress.xp + totalXpEarned,
      coins: progress.coins + totalCoinsEarned,
      completedQuestionIds: mergedCompletedIds,
      bestScoreByMission: {
        ...progress.bestScoreByMission,
        [activeMission.id]: Math.max(prevBest, nilai),
      },
      history: [attempt, ...progress.history].slice(0, 30),
    };

    const unlockedNow = evaluateNewBadges(candidateProgress, attempt);
    const finalProgress: PlayerProgress = {
      ...candidateProgress,
      unlockedBadges: [...candidateProgress.unlockedBadges, ...unlockedNow],
    };

    setProgress(finalProgress);
    setSummaryAttempt(attempt);
    setNewlyUnlockedBadges(unlockedNow);
    setView('SUMMARY');
    gameAudio.playVictory();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBuyItem = (item: ShopItem) => {
    if (progress.coins < item.price || progress.ownedShopItems.includes(item.id)) return;
    gameAudio.playCoin();

    const updatedOwned = [...progress.ownedShopItems, item.id];
    const equipPatch: Partial<PlayerProgress> = {};
    if (item.category === 'Gelar') equipPatch.equippedTitleId = item.id;
    if (item.category === 'Bingkai') equipPatch.equippedFrameId = item.id;
    if (item.category === 'Stiker') equipPatch.equippedStickerId = item.id;

    const candidate: PlayerProgress = {
      ...progress,
      coins: progress.coins - item.price,
      ownedShopItems: updatedOwned,
      ...equipPatch,
    };

    const unlockedNow = evaluateNewBadges(candidate);
    setProgress({
      ...candidate,
      unlockedBadges: [...candidate.unlockedBadges, ...unlockedNow],
    });
  };

  const handleEquipItem = (item: ShopItem) => {
    gameAudio.playClick();
    setProgress((prev) => {
      if (item.category === 'Gelar') {
        return {
          ...prev,
          equippedTitleId: prev.equippedTitleId === item.id ? null : item.id,
        };
      }
      if (item.category === 'Bingkai') {
        return {
          ...prev,
          equippedFrameId: prev.equippedFrameId === item.id ? null : item.id,
        };
      }
      return {
        ...prev,
        equippedStickerId: prev.equippedStickerId === item.id ? null : item.id,
      };
    });
  };

  const handleNavigate = (target: AppView) => {
    gameAudio.playClick();
    setView(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTopBarPrimaryAction = () => {
    if (view === 'PLAYING') {
      gameAudio.playClick();
      setView('LOBBY');
      return;
    }
    handleStartMission('quick10');
  };

  const handleResetProgress = () => {
    gameAudio.playClick();
    setProgress(DEFAULT_PROGRESS);
    setSummaryAttempt(null);
    setNewlyUnlockedBadges([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        currentView={view}
        onNavigate={handleNavigate}
        onPrimaryAction={handleTopBarPrimaryAction}
        isPlaying={view === 'PLAYING'}
      />

      <div className="flex-1">
        {view === 'LOBBY' && (
          <TitleLobby
            progress={progress}
            shuffleMode={shuffleMode}
            onToggleShuffle={() => {
              gameAudio.playClick();
              setShuffleMode((s) => !s);
            }}
            onToggleSound={handleToggleSound}
            onUpdatePlayerName={handleUpdatePlayerName}
            onStartMission={handleStartMission}
            onOpenRewards={() => handleNavigate('REWARDS')}
          />
        )}

        {view === 'PLAYING' && activeMission && activeQuestions.length > 0 && (
          <GameArena
            key={sessionKey}
            mission={activeMission}
            questions={activeQuestions}
            playerCoins={progress.coins}
            soundEnabled={progress.soundEnabled}
            onToggleSound={handleToggleSound}
            onSpendCoins={handleSpendCoins}
            onCompleteMission={handleCompleteMission}
          />
        )}

        {view === 'SUMMARY' && summaryAttempt && (
          <ResultSummary
            attempt={summaryAttempt}
            newlyUnlockedBadgeIds={newlyUnlockedBadges}
            onPlayAgain={() => handleStartMission(summaryAttempt.missionId)}
            onBackToLobby={() => handleNavigate('LOBBY')}
            onOpenRewards={() => handleNavigate('REWARDS')}
          />
        )}

        {view === 'REWARDS' && (
          <RewardsHub
            progress={progress}
            onBuyItem={handleBuyItem}
            onEquipItem={handleEquipItem}
          />
        )}

        {view === 'HISTORY' && (
          <HistoryView
            progress={progress}
            onInspectAttempt={(attempt) => {
              setSummaryAttempt(attempt);
              setNewlyUnlockedBadges([]);
              setView('SUMMARY');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onStartQuickMission={() => handleStartMission('quick10')}
            onResetProgress={handleResetProgress}
          />
        )}

        {view === 'GUIDE' && <GuideView onBackToLobby={() => handleNavigate('LOBBY')} />}
      </div>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>Petualangan Bahasa Nusantara · Latihan Interaktif Bahasa Indonesia Kelas 6 (Bab 1 & Bab 2)</p>
          <p>Progres dan nilai tersimpan otomatis di perangkat ini</p>
        </div>
      </footer>
    </div>
  );
}
