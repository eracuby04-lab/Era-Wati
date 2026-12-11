import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Coins,
  Flame,
  Gift,
  Home,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { QUESTIONS } from '../data/questions';
import { BADGE_IMAGES, BADGES, calculatePredikat } from '../data/rewards';
import { MissionAttempt, QuestionItem } from '../types/game';
import { RichText } from './RichText';

interface ResultSummaryProps {
  attempt: MissionAttempt;
  newlyUnlockedBadgeIds: string[];
  onPlayAgain: () => void;
  onBackToLobby: () => void;
  onOpenRewards: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const ResultSummary: React.FC<ResultSummaryProps> = ({
  attempt,
  newlyUnlockedBadgeIds,
  onPlayAgain,
  onBackToLobby,
  onOpenRewards,
}) => {
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('all');
  const predikatInfo = calculatePredikat(attempt.nilai);

  const questionMap = useMemo(() => {
    const map = new Map<number, QuestionItem>();
    QUESTIONS.forEach((q) => map.set(q.id, q));
    return map;
  }, []);

  // Group performance by Bab & TP
  const tpBreakdown = useMemo(() => {
    const groups = new Map<
      string,
      { key: string; bab: number; tp: string; tpTitle: string; total: number; correct: number }
    >();

    attempt.answers.forEach((ans) => {
      const q = questionMap.get(ans.questionId);
      if (!q) return;
      const key = `Bab ${q.bab} · ${q.tp}`;
      const existing = groups.get(key) ?? {
        key,
        bab: q.bab,
        tp: q.tp,
        tpTitle: q.tpTitle,
        total: 0,
        correct: 0,
      };
      existing.total += 1;
      if (ans.isCorrect) existing.correct += 1;
      groups.set(key, existing);
    });

    return Array.from(groups.values());
  }, [attempt.answers, questionMap]);

  const filteredAnswers = useMemo(() => {
    if (reviewFilter === 'wrong') {
      return attempt.answers.filter((a) => !a.isCorrect);
    }
    return attempt.answers;
  }, [attempt.answers, reviewFilter]);

  const newBadges = BADGES.filter((b) => newlyUnlockedBadgeIds.includes(b.id));

  const getPredikatStyles = (p: MissionAttempt['predikat']) => {
    switch (p) {
      case 'A':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'B':
        return 'bg-blue-50 text-blue-800 border-blue-200';
      case 'C':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'D':
        return 'bg-red-50 text-red-800 border-red-200';
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Main Score & Grade Card */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7 space-y-3">
            <p className="text-xs sm:text-sm font-medium text-slate-500">
              Rapor Hasil Misi <span aria-hidden="true">·</span> {attempt.missionTitle}{' '}
              <span aria-hidden="true">·</span> {attempt.playerName}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 text-balance">
              {attempt.nilai >= 80
                ? 'Selamat, Misi Berhasil Ditaklukkan!'
                : 'Misi Selesai, Terus Semangat Belajar!'}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {predikatInfo.feedback}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onPlayAgain}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Main Lagi
              </button>

              <button
                type="button"
                onClick={onOpenRewards}
                className="px-4 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Gift className="w-4 h-4 text-amber-700" />
                Belanja Hadiah
              </button>

              <button
                type="button"
                onClick={onBackToLobby}
                className="px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Home className="w-4 h-4" />
                Peta Misi
              </button>
            </div>
          </div>

          {/* Nilai & Predikat Box */}
          <div className="md:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 flex items-center justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-500">Nilai Akhir Rapor</p>
              <p className="font-display text-5xl font-extrabold text-slate-900 tabular-nums">
                {attempt.nilai}
                <span className="text-lg font-medium text-slate-400"> / 100</span>
              </p>
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-bold ${getPredikatStyles(
                  attempt.predikat
                )}`}
              >
                Predikat {attempt.predikat} · {predikatInfo.label}
              </div>
            </div>

            <img
              src={
                attempt.nilai >= 90
                  ? BADGE_IMAGES.trophy
                  : attempt.missionId === 'bab2'
                    ? BADGE_IMAGES.bab2
                    : BADGE_IMAGES.bab1
              }
              alt="Penghargaan Misi"
              referrerPolicy="no-referrer"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover border border-slate-200 shrink-0 bg-white"
            />
          </div>
        </div>

        {/* 4 Reward Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-100">
          <div>
            <p className="text-xs text-slate-500 font-medium">Jawaban Benar</p>
            <p className="font-display text-xl font-bold text-slate-900 mt-0.5 tabular-nums">
              {attempt.correctCount} / {attempt.totalQuestions} Soal
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Kombo Tertinggi</p>
            <p className="font-display text-xl font-bold text-slate-900 mt-0.5 inline-flex items-center gap-1.5 tabular-nums">
              <Flame className="w-5 h-5 text-amber-600" />
              {attempt.maxStreak}x Beruntun
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Total XP Didapat</p>
            <p className="font-display text-xl font-bold text-blue-700 mt-0.5 inline-flex items-center gap-1.5 tabular-nums">
              <Sparkles className="w-5 h-5" />+{attempt.xpEarned} XP
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Koin Hadiah</p>
            <p className="font-display text-xl font-bold text-amber-700 mt-0.5 inline-flex items-center gap-1.5 tabular-nums">
              <Coins className="w-5 h-5" />+{attempt.coinsEarned} Koin
            </p>
          </div>
        </div>
      </section>

      {/* Newly Unlocked Badges Banner */}
      {newBadges.length > 0 && (
        <section className="bg-amber-50 border border-amber-200 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <Trophy className="w-5 h-5 text-amber-700" />
            <h2 className="font-display text-lg font-bold text-amber-950">
              Lencana Baru Berhasil Dibuka!
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {newBadges.map((badge) => (
              <div
                key={badge.id}
                className="bg-white border border-amber-200 rounded-xl p-4 flex items-center gap-3.5"
              >
                {badge.imagePath ? (
                  <img
                    src={badge.imagePath}
                    alt={badge.title}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-lg object-cover border border-slate-200 shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm text-slate-900 truncate">
                    {badge.title}
                  </p>
                  <p className="text-xs text-slate-600 line-clamp-2">{badge.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Mastery Breakdown by Tujuan Pembelajaran */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Analisis Penguasaan Tujuan Pembelajaran (TP)
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Lihat topik mana yang sudah dikuasai dan mana yang perlu diulang.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tpBreakdown.map((item) => {
            const pct = Math.round((item.correct / item.total) * 100);
            const barColor =
              pct >= 80 ? 'bg-emerald-600' : pct >= 60 ? 'bg-amber-500' : 'bg-red-500';
            return (
              <div key={item.key} className="p-4 rounded-xl border border-slate-200 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-slate-500">{item.key}</p>
                    <p className="text-sm font-bold text-slate-900">{item.tpTitle}</p>
                  </div>
                  <span className="font-mono text-sm font-bold text-slate-900 tabular-nums shrink-0">
                    {item.correct}/{item.total} ({pct}%)
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${barColor}`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Question-by-Question Review */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Tinjau Pembahasan Soal
            </h2>
            <p className="text-sm text-slate-600">
              Pelajari kunci jawaban dan pembahasan lengkap dari misi yang baru saja dikerjakan.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setReviewFilter('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                reviewFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Semua ({attempt.answers.length})
            </button>
            <button
              type="button"
              onClick={() => setReviewFilter('wrong')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                reviewFilter === 'wrong'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Salah Saja ({attempt.totalQuestions - attempt.correctCount})
            </button>
          </div>
        </div>

        {filteredAnswers.length === 0 ? (
          <div className="p-8 text-center bg-emerald-50 border border-emerald-200 rounded-xl">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
            <p className="font-display font-bold text-emerald-950">
              Tidak ada jawaban yang salah!
            </p>
            <p className="text-sm text-emerald-800 mt-1">
              Semua soal pada misi ini berhasil kamu jawab dengan benar.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAnswers.map((ans) => {
              const q = questionMap.get(ans.questionId);
              if (!q) return null;
              return (
                <div
                  key={q.id}
                  className="p-4 sm:p-5 rounded-xl border border-slate-200 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-500">
                      Soal #{q.id} <span aria-hidden="true">·</span> Bab {q.bab} {q.tp}
                    </span>
                    {ans.isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                        <CheckCircle2 className="w-4 h-4" /> Benar
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-red-700">
                        <XCircle className="w-4 h-4" /> Salah
                      </span>
                    )}
                  </div>

                  <p className="text-sm sm:text-base font-semibold text-slate-900">
                    <RichText text={q.prompt} />
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm pt-1">
                    <div
                      className={`p-2.5 rounded-lg border ${
                        ans.isCorrect
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-red-50 border-red-200 text-red-900'
                      }`}
                    >
                      <span className="font-semibold">Jawabanmu: </span>
                      {LETTERS[ans.selectedIndex]}. <RichText text={q.options[ans.selectedIndex]} />
                    </div>
                    <div className="p-2.5 rounded-lg border bg-emerald-50 border-emerald-200 text-emerald-900">
                      <span className="font-semibold">Kunci Benar: </span>
                      {LETTERS[q.correctIndex]}. <RichText text={q.options[q.correctIndex]} />
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 pt-1">
                    <strong className="text-slate-800">Pembahasan: </strong>
                    {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
};
