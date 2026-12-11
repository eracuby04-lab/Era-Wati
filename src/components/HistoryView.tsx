import React, { useState } from 'react';
import { Award, Eye, FileSpreadsheet, Play, Trash2 } from 'lucide-react';
import { MissionAttempt, PlayerProgress } from '../types/game';

interface HistoryViewProps {
  progress: PlayerProgress;
  onInspectAttempt: (attempt: MissionAttempt) => void;
  onStartQuickMission: () => void;
  onResetProgress: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  progress,
  onInspectAttempt,
  onStartQuickMission,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const avgNilai =
    progress.history.length > 0
      ? Math.round(
          progress.history.reduce((sum, item) => sum + item.nilai, 0) / progress.history.length
        )
      : 0;

  const bestNilai =
    progress.history.length > 0
      ? Math.max(...progress.history.map((item) => item.nilai))
      : 0;

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Catatan Nilai Murid <span aria-hidden="true">·</span> {progress.playerName || 'Petualang Bahasa'}
          </p>
          <h1 className="font-display text-3xl font-extrabold text-slate-900 mt-1">
            Rapor Nilai & Riwayat Misi
          </h1>
        </div>

        {progress.history.length > 0 && (
          <div className="flex items-center gap-2">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="px-3.5 py-2 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Reset Progres
              </button>
            ) : (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-1.5">
                <span className="text-xs font-medium text-red-900">Hapus semua nilai & hadiah?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="px-2.5 py-1 text-xs font-bold bg-red-600 text-white rounded cursor-pointer"
                >
                  Ya, Hapus
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 text-xs font-semibold bg-white text-slate-700 border border-slate-200 rounded cursor-pointer"
                >
                  Batal
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Summary KPIs */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Total Misi Selesai</p>
          <p className="font-display text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {progress.history.length} Kali
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Rata-Rata Nilai</p>
          <p className="font-display text-2xl font-bold text-blue-700 mt-1 tabular-nums">
            {avgNilai} / 100
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Nilai Tertinggi</p>
          <p className="font-display text-2xl font-bold text-emerald-700 mt-1 tabular-nums">
            {bestNilai} / 100
          </p>
        </div>
      </section>

      {/* History Table */}
      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        {progress.history.length === 0 ? (
          <div className="p-10 text-center space-y-4">
            <FileSpreadsheet className="w-10 h-10 text-slate-400 mx-auto" />
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Belum Ada Nilai Tercatat
              </h2>
              <p className="text-sm text-slate-600 mt-1 max-w-md mx-auto">
                Selesaikan salah satu misi kuis untuk mencatat nilai rapor, mendapatkan koin emas,
                dan membuka pembahasan soal.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartQuickMission}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4" />
              Mulai Latihan Kilat (10 Soal)
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-5">Misi</th>
                  <th className="py-3.5 px-4">Waktu Selesai</th>
                  <th className="py-3.5 px-4 text-right">Benar</th>
                  <th className="py-3.5 px-4 text-right">Nilai</th>
                  <th className="py-3.5 px-4">Predikat</th>
                  <th className="py-3.5 px-5 text-right">Tinjau</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {progress.history.map((item) => {
                  const dateFormatted = new Date(item.completedAt).toLocaleString('id-ID', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  });

                  return (
                    <tr key={item.id} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-5">
                        <p className="font-semibold text-slate-900">{item.missionTitle}</p>
                        <p className="text-xs text-slate-500">{item.playerName}</p>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-600 tabular-nums whitespace-nowrap">
                        {dateFormatted}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-slate-700 tabular-nums">
                        {item.correctCount}/{item.totalQuestions}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-900 tabular-nums">
                        {item.nilai}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="inline-flex items-center gap-1 font-semibold text-xs text-slate-800">
                          <Award className="w-3.5 h-3.5 text-blue-600" />
                          {item.predikat} · {item.predikatLabel.split(' ')[0]}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <button
                          type="button"
                          onClick={() => onInspectAttempt(item)}
                          className="px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Pembahasan
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
};
