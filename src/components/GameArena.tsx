import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Coins,
  Flame,
  Lightbulb,
  Scissors,
  Sparkles,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { AnswerRecord, MissionConfig, QuestionItem } from '../types/game';
import { RichText } from './RichText';
import { gameAudio } from '../utils/sound';

interface GameArenaProps {
  mission: MissionConfig;
  questions: QuestionItem[];
  playerCoins: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSpendCoins: (amount: number) => void;
  onCompleteMission: (records: AnswerRecord[], maxStreak: number) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const GameArena: React.FC<GameArenaProps> = ({
  mission,
  questions,
  playerCoins,
  soundEnabled,
  onToggleSound,
  onSpendCoins,
  onCompleteMission,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [sessionCoins, setSessionCoins] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);

  // Power-ups: 2 free 50:50 and 2 free Hints per mission
  const [freeFiftyCount, setFreeFiftyCount] = useState(2);
  const [freeHintCount, setFreeHintCount] = useState(2);
  const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([]);
  const [showHint, setShowHint] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isAnswered = selectedOption !== null;
  const totalQuestions = questions.length;

  const correctCountSoFar = useMemo(
    () => records.filter((r) => r.isCorrect).length,
    [records]
  );

  const currentNilaiPreview = useMemo(() => {
    if (records.length === 0) return 0;
    return Math.round((correctCountSoFar / records.length) * 100);
  }, [correctCountSoFar, records.length]);

  const handleSelectOption = useCallback(
    (optIndex: number) => {
      if (isAnswered || eliminatedOptions.includes(optIndex)) return;

      const isCorrect = optIndex === currentQuestion.correctIndex;
      const nextStreak = isCorrect ? streak + 1 : 0;
      const nextMaxStreak = Math.max(maxStreak, nextStreak);

      let xpEarned = 0;
      let coinsEarned = 0;

      if (isCorrect) {
        const streakBonusCoins = nextStreak >= 3 ? Math.min(nextStreak * 2, 10) : 0;
        const baseXp = Math.round(15 * mission.rewardMultiplier);
        const baseCoins = Math.round((10 + streakBonusCoins) * mission.rewardMultiplier);
        xpEarned = baseXp;
        coinsEarned = baseCoins;

        if (nextStreak > 0 && nextStreak % 5 === 0) {
          gameAudio.playComboMilestone();
        } else {
          gameAudio.playCorrect(nextStreak);
        }
      } else {
        xpEarned = 3; // Usaha tetap dihargai!
        coinsEarned = 0;
        gameAudio.playWrong();
      }

      const record: AnswerRecord = {
        questionId: currentQuestion.id,
        selectedIndex: optIndex,
        isCorrect,
        usedHint: showHint,
        usedFiftyFifty: eliminatedOptions.length > 0,
        xpEarned,
        coinsEarned,
      };

      setSelectedOption(optIndex);
      setStreak(nextStreak);
      setMaxStreak(nextMaxStreak);
      setSessionXp((prev) => prev + xpEarned);
      setSessionCoins((prev) => prev + coinsEarned);
      setRecords((prev) => [...prev, record]);
    },
    [
      isAnswered,
      eliminatedOptions,
      currentQuestion,
      streak,
      maxStreak,
      mission.rewardMultiplier,
      showHint,
    ]
  );

  const handleNextQuestion = useCallback(() => {
    if (!isAnswered) return;
    gameAudio.playClick();

    if (currentIndex + 1 >= totalQuestions) {
      onCompleteMission(records, maxStreak);
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
    setEliminatedOptions([]);
    setShowHint(false);
  }, [isAnswered, currentIndex, totalQuestions, onCompleteMission, records, maxStreak]);

  const handleUseFiftyFifty = () => {
    if (isAnswered || eliminatedOptions.length > 0) return;

    if (freeFiftyCount <= 0) {
      if (playerCoins < 15) return;
      onSpendCoins(15);
    } else {
      setFreeFiftyCount((prev) => prev - 1);
    }

    const wrongIndices = [0, 1, 2, 3].filter((i) => i !== currentQuestion.correctIndex);
    // Deterministically pick 2 wrong options to hide
    const shuffled = [...wrongIndices].sort(() => Math.random() - 0.5);
    setEliminatedOptions(shuffled.slice(0, 2));
    gameAudio.playClick();
  };

  const handleUseHint = () => {
    if (isAnswered || showHint) return;

    if (freeHintCount <= 0) {
      if (playerCoins < 10) return;
      onSpendCoins(10);
    } else {
      setFreeHintCount((prev) => prev - 1);
    }

    setShowHint(true);
    gameAudio.playClick();
  };

  // Keyboard shortcuts: A/B/C/D or 1/2/3/4 to answer, Enter to advance
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const key = e.key.toUpperCase();

      if (!isAnswered) {
        if (key === 'A' || key === '1') handleSelectOption(0);
        else if (key === 'B' || key === '2') handleSelectOption(1);
        else if (key === 'C' || key === '3') handleSelectOption(2);
        else if (key === 'D' || key === '4') handleSelectOption(3);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleNextQuestion();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAnswered, handleSelectOption, handleNextQuestion]);

  const progressPercent = Math.round(((currentIndex + (isAnswered ? 1 : 0)) / totalQuestions) * 100);
  const currentRecord = records[records.length - 1];

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5">
      {/* Compact Game HUD Bar */}
      <section
        aria-label="Status Permainan"
        className="bg-white border border-slate-200 rounded-2xl p-4 sm:px-6 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-sm sm:text-base text-slate-900">
              {mission.title}
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="font-mono text-xs sm:text-sm font-semibold text-blue-700 tabular-nums">
              Soal {currentIndex + 1} / {totalQuestions}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs sm:text-sm font-semibold tabular-nums">
            <span
              className={`inline-flex items-center gap-1 ${
                streak >= 3 ? 'text-amber-600' : 'text-slate-600'
              }`}
            >
              <Flame className="w-4 h-4" />
              Kombo {streak}x
            </span>

            <span className="inline-flex items-center gap-1 text-amber-700">
              <Coins className="w-4 h-4" />+{sessionCoins} Koin
            </span>

            <span className="inline-flex items-center gap-1 text-blue-700">
              <Sparkles className="w-4 h-4" />+{sessionXp} XP
            </span>

            <span className="hidden sm:inline text-slate-600">
              Akurasi: <strong className="text-slate-900">{currentNilaiPreview}%</strong>
            </span>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Matikan suara' : 'Nyalakan suara'}
              className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </section>

      {/* Active Question Stage */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        {/* Question Metadata & Power-ups */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-medium text-slate-500">
            Bab {currentQuestion.bab} <span aria-hidden="true">·</span> {currentQuestion.tp}{' '}
            <span aria-hidden="true">·</span> {currentQuestion.tpTitle}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={isAnswered || eliminatedOptions.length > 0 || (freeFiftyCount <= 0 && playerCoins < 15)}
              onClick={handleUseFiftyFifty}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 disabled:opacity-45 disabled:cursor-not-allowed inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Hapus 2 pilihan jawaban yang salah"
            >
              <Scissors className="w-3.5 h-3.5 text-blue-600" />
              50:50 ({freeFiftyCount > 0 ? `${freeFiftyCount} Gratis` : '15 Koin'})
            </button>

            <button
              type="button"
              disabled={isAnswered || showHint || (freeHintCount <= 0 && playerCoins < 10)}
              onClick={handleUseHint}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 disabled:opacity-45 disabled:cursor-not-allowed inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Buka petunjuk belajar untuk soal ini"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
              Petunjuk ({freeHintCount > 0 ? `${freeHintCount} Gratis` : '10 Koin'})
            </button>
          </div>
        </div>

        {/* Reading Passage / Quote if present */}
        {currentQuestion.passage && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-1.5">
            {currentQuestion.passageLabel && (
              <p className="text-xs font-semibold text-slate-500">
                {currentQuestion.passageLabel}
              </p>
            )}
            <div className="text-sm sm:text-base text-slate-800 leading-relaxed whitespace-pre-line">
              <RichText text={currentQuestion.passage} />
            </div>
          </div>
        )}

        {/* Question Prompt */}
        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
          <span className="font-mono text-blue-600 mr-2 tabular-nums">#{currentQuestion.id}.</span>
          <RichText text={currentQuestion.prompt} />
        </h2>

        {/* Optional Hint Callout */}
        {showHint && !isAnswered && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-sm text-amber-950">
              <span className="font-bold">Petunjuk Guru: </span>
              {currentQuestion.hint}
            </div>
          </div>
        )}

        {/* 4 Answer Choices */}
        <div className="grid grid-cols-1 gap-3">
          {currentQuestion.options.map((option, idx) => {
            const isEliminated = eliminatedOptions.includes(idx);
            const isSelected = selectedOption === idx;
            const isRightOption = idx === currentQuestion.correctIndex;

            let cardStyle =
              'bg-white border-slate-200 hover:border-blue-500 hover:bg-blue-50/50 text-slate-800';
            let letterStyle = 'bg-slate-100 text-slate-700 border-slate-200';

            if (isEliminated) {
              cardStyle = 'bg-slate-50 border-slate-100 text-slate-300 opacity-45 cursor-not-allowed';
              letterStyle = 'bg-slate-100 text-slate-300 border-slate-200';
            } else if (isAnswered) {
              if (isRightOption) {
                cardStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                letterStyle = 'bg-emerald-600 text-white border-emerald-600';
              } else if (isSelected && !isRightOption) {
                cardStyle = 'bg-red-50 border-red-400 text-red-950';
                letterStyle = 'bg-red-600 text-white border-red-600';
              } else {
                cardStyle = 'bg-slate-50 border-slate-200 text-slate-400';
                letterStyle = 'bg-slate-100 text-slate-400 border-slate-200';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered || isEliminated}
                onClick={() => handleSelectOption(idx)}
                className={`w-full min-h-[56px] p-3.5 sm:p-4 rounded-xl border text-left flex items-center gap-3.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  !isAnswered && !isEliminated ? 'cursor-pointer active:translate-y-px' : ''
                } ${cardStyle}`}
              >
                <span
                  className={`w-9 h-9 rounded-lg border font-mono text-sm font-bold flex items-center justify-center shrink-0 transition-colors ${letterStyle}`}
                >
                  {OPTION_LETTERS[idx]}
                </span>

                <span className="flex-1 text-sm sm:text-base font-medium leading-snug">
                  <RichText text={option} />
                </span>

                {isAnswered && isRightOption && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="hidden sm:inline">Benar</span>
                  </span>
                )}

                {isAnswered && isSelected && !isRightOption && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-red-700 shrink-0">
                    <XCircle className="w-5 h-5" />
                    <span className="hidden sm:inline">Pilihanmu</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Explanation & Next Action */}
        {isAnswered && currentRecord && (
          <div
            className={`rounded-xl border p-5 space-y-4 transition-opacity duration-200 ${
              currentRecord.isCorrect
                ? 'bg-emerald-50 border-emerald-200'
                : 'bg-red-50 border-red-200'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {currentRecord.isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                    <span className="font-display font-bold text-base text-emerald-900">
                      Hebat, Jawabanmu Benar!
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-red-700" />
                    <span className="font-display font-bold text-base text-red-900">
                      Kurang Tepat — Jawaban Benar: {OPTION_LETTERS[currentQuestion.correctIndex]}
                    </span>
                  </>
                )}
              </div>

              <div className="text-xs font-mono font-bold tabular-nums text-slate-700">
                +{currentRecord.xpEarned} XP <span aria-hidden="true">·</span> +
                {currentRecord.coinsEarned} Koin
              </div>
            </div>

            <p className="text-sm text-slate-800 leading-relaxed">
              <strong className="font-semibold">Pembahasan: </strong>
              {currentQuestion.explanation}
            </p>

            <div className="flex items-center justify-between gap-4 pt-1">
              <span className="hidden sm:inline text-xs text-slate-500">
                Tekan tombol <kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded text-[11px] font-mono">Enter</kbd> untuk lanjut
              </span>

              <button
                type="button"
                onClick={handleNextQuestion}
                className="ml-auto px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
              >
                {currentIndex + 1 >= totalQuestions ? 'Lihat Rapor Nilai' : 'Soal Berikutnya'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
};
