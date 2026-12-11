import React from 'react';
import { Coins, Flame, Keyboard, Lightbulb, Play, Scissors, Trophy } from 'lucide-react';

interface GuideViewProps {
  onBackToLobby: () => void;
}

export const GuideView: React.FC<GuideViewProps> = ({ onBackToLobby }) => {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-500">
            Panduan Bermain <span aria-hidden="true">·</span> Bahasa Indonesia Kelas 6
          </p>
          <h1 className="font-display text-3xl font-extrabold text-slate-900">
            Cara Bermain & Aturan Penilaian
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Game ini dirancang khusus untuk membantu murid Kelas 6 menguasai 50 soal latihan Bab 1
            (Teks Eksplanasi) dan Bab 2 (Teks Sastra Bergambar, Cerita Rakyat, dan Makna Kata)
            dengan cara yang seru.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-xl border border-slate-200 space-y-1.5">
            <div className="flex items-center gap-2 font-display font-bold text-slate-900">
              <Coins className="w-4 h-4 text-amber-600" />
              Hadiah XP & Koin Emas
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Setiap jawaban benar memberi 15 XP dan 10 Koin (1.5x lebih banyak di Ujian Lengkap
              50 Soal). Koin bisa dipakai di Toko Hadiah untuk membuka Gelar, Bingkai, dan Stiker.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 space-y-1.5">
            <div className="flex items-center gap-2 font-display font-bold text-slate-900">
              <Flame className="w-4 h-4 text-amber-600" />
              Bonus Kombo Beruntun
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Menjawab benar 3 kali atau lebih secara beruntun akan memberi bonus Koin tambahan di
              setiap soal. Capai Kombo 5x untuk membuka Lencana Kombo Kilat!
            </p>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 space-y-1.5">
            <div className="flex items-center gap-2 font-display font-bold text-slate-900">
              <Scissors className="w-4 h-4 text-blue-600" />
              Bantuan 50:50 & Petunjuk Guru
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Setiap misi mendapat 2x bantuan 50:50 gratis (menghapus 2 pilihan salah) dan 2x{' '}
              <Lightbulb className="w-3.5 h-3.5 inline text-amber-600" /> Petunjuk Guru gratis.
              Jika habis, kamu tetap bisa memakainya dengan Koin Emas.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 space-y-1.5">
            <div className="flex items-center gap-2 font-display font-bold text-slate-900">
              <Keyboard className="w-4 h-4 text-indigo-600" />
              Pintasan Keyboard Cepat
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Di komputer atau laptop, kamu bisa menekan huruf <strong>A, B, C, D</strong> (atau
              angka <strong>1–4</strong>) untuk memilih jawaban, lalu tekan <strong>Enter</strong>{' '}
              untuk lanjut ke soal berikutnya.
            </p>
          </div>
        </div>

        {/* Grading Rubric Table */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-blue-600" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              Tabel Kriteria Nilai Rapor (Skala 0 – 100)
            </h2>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-2.5 px-4">Rentang Nilai</th>
                  <th className="py-2.5 px-4">Predikat</th>
                  <th className="py-2.5 px-4">Keterangan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                <tr>
                  <td className="py-2.5 px-4 font-mono font-bold text-emerald-700">90 – 100</td>
                  <td className="py-2.5 px-4 font-bold">A</td>
                  <td className="py-2.5 px-4 text-slate-600">Sangat Baik (Istimewa)</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-mono font-bold text-blue-700">80 – 89</td>
                  <td className="py-2.5 px-4 font-bold">B</td>
                  <td className="py-2.5 px-4 text-slate-600">Baik (Hebat — Lulus Lencana Bab)</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-mono font-bold text-amber-700">70 – 79</td>
                  <td className="py-2.5 px-4 font-bold">C</td>
                  <td className="py-2.5 px-4 text-slate-600">Cukup (Terus Berlatih)</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-mono font-bold text-red-700">0 – 69</td>
                  <td className="py-2.5 px-4 font-bold">D</td>
                  <td className="py-2.5 px-4 text-slate-600">Perlu Bimbingan & Baca Pembahasan</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={onBackToLobby}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Play className="w-4 h-4" />
            Kembali ke Peta Misi
          </button>
        </div>
      </section>
    </main>
  );
};
