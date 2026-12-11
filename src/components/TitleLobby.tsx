import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Coins,
  Compass,
  Play,
  Shuffle,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BADGE_IMAGES, BADGES, getLevelInfo, SHOP_ITEMS } from '../data/rewards';
import { MISSIONS } from '../data/questions';
import { MissionConfig, MissionId, PlayerProgress } from '../types/game';

interface TitleLobbyProps {
  progress: PlayerProgress;
  shuffleMode: boolean;
  onToggleShuffle: () => void;
  onToggleSound: () => void;
  onUpdatePlayerName: (name: string) => void;
  onStartMission: (missionId: MissionId) => void;
  onOpenRewards: () => void;
}

export const TitleLobby: React.FC<TitleLobbyProps> = ({
  progress,
  shuffleMode,
  onToggleShuffle,
  onToggleSound,
  onUpdatePlayerName,
  onStartMission,
  onOpenRewards,
}) => {
  const [imgError, setImgError] = useState(false);
  const levelInfo = getLevelInfo(progress.xp);
  const equippedTitle = SHOP_ITEMS.find((i) => i.id === progress.equippedTitleId);
  const equippedFrame = SHOP_ITEMS.find((i) => i.id === progress.equippedFrameId);
  const equippedSticker = SHOP_ITEMS.find((i) => i.id === progress.equippedStickerId);

  const getMissionAccentStyles = (accent: MissionConfig['accentColor']) => {
    switch (accent) {
      case 'blue':
        return {
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          iconBg: 'bg-blue-50 text-blue-700 border-blue-200',
          meta: 'text-blue-700',
        };
      case 'emerald':
        return {
          button: 'bg-emerald-600 hover:bg-emerald-700 text-white',
          iconBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          meta: 'text-emerald-700',
        };
      case 'amber':
        return {
          button: 'bg-amber-600 hover:bg-amber-700 text-white',
          iconBg: 'bg-amber-50 text-amber-700 border-amber-200',
          meta: 'text-amber-700',
        };
      case 'indigo':
        return {
          button: 'bg-indigo-600 hover:bg-indigo-700 text-white',
          iconBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
          meta: 'text-indigo-700',
        };
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="space-y-4">
            <p className="text-xs sm:text-sm font-medium text-slate-500">
              Bahasa Indonesia Kelas 6 <span aria-hidden="true">·</span> 50 Soal Interaktif{' '}
              <span aria-hidden="true">·</span> Nilai & Hadiah
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight text-balance">
              Taklukkan Misi Eksplanasi & Cerita Rakyat Nusantara
            </h1>
            <p className="text-slate-600 text-base leading-relaxed max-w-xl">
              Jawab tantangan soal Bab 1 dan Bab 2 secara interaktif, kumpulkan koin emas untuk
              membuka koleksi hadiah, dan pantau nilai rapormu per tujuan pembelajaran.
            </p>
          </div>

          {/* Player Profile & Quick Preferences */}
          <div className="mt-6 pt-6 border-t border-slate-100 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end gap-3">
              <div className="flex-1">
                <label
                  htmlFor="player-name-input"
                  className="block text-xs font-semibold text-slate-600 mb-1.5"
                >
                  Nama Pemain (Tercatat di Rapor Nilai)
                </label>
                <div className="flex items-center gap-2">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-sm shrink-0 border-2"
                    style={{
                      borderColor: equippedFrame?.accentHex ?? '#CBD5E1',
                      backgroundColor: equippedFrame ? `${equippedFrame.accentHex}15` : '#F8FAFC',
                      color: equippedFrame?.accentHex ?? '#334155',
                    }}
                    title={equippedFrame?.name ?? 'Avatar Petualang'}
                  >
                    {equippedSticker?.previewSymbol ??
                      (progress.playerName.trim().charAt(0).toUpperCase() || 'P')}
                  </div>
                  <input
                    id="player-name-input"
                    type="text"
                    maxLength={28}
                    value={progress.playerName}
                    onChange={(e) => onUpdatePlayerName(e.target.value)}
                    placeholder="Tulis namamu di sini..."
                    className="w-full h-10 px-3.5 text-sm font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => onStartMission('bab1')}
                className="h-10 px-5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <Play className="w-4 h-4" />
                Mulai Bab 1
              </button>
            </div>

            {/* Active Mode Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="text-xs text-slate-500">
                Gelar Aktif:{' '}
                <span className="font-semibold text-slate-800">
                  {equippedTitle ? equippedTitle.name : levelInfo.title}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onToggleShuffle}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    shuffleMode
                      ? 'bg-blue-50 text-blue-700 border-blue-200'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  {shuffleMode ? 'Soal Acak: Aktif' : 'Soal Berurutan'}
                </button>

                <button
                  type="button"
                  onClick={onToggleSound}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    progress.soundEnabled
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {progress.soundEnabled ? (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      Suara Aktif
                    </>
                  ) : (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      Suara Mati
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Hero Artwork */}
        <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-slate-200 bg-sky-100 min-h-[260px] lg:min-h-[340px]">
          {!imgError ? (
            <img
              src={BADGE_IMAGES.hero}
              alt="Ilustrasi Pulau Sains Eksplanasi dan Pulau Cerita Rakyat Nusantara"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover lg:h-full"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-sky-100 via-blue-50 to-emerald-100 text-center">
              <Compass className="w-12 h-12 text-blue-600 mb-3" />
              <p className="font-display font-bold text-lg text-slate-900">
                Kepulauan Bahasa Nusantara
              </p>
              <p className="text-sm text-slate-600">Bab 1 Eksplanasi & Bab 2 Cerita Rakyat</p>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent p-5 sm:p-6">
            <p className="text-xs font-medium text-sky-200">
              Peta Petualangan Kelas 6 <span aria-hidden="true">·</span> 2 Pulau Utama
            </p>
            <p className="font-display text-base sm:text-lg font-bold text-white mt-0.5">
              Kuasai 11 Tujuan Pembelajaran & Raih Piala Juara Bahasa
            </p>
          </div>
        </div>
      </section>

      {/* 4-Column Progress Summary Strip */}
      <section aria-label="Ringkasan Kemajuan Belajar" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Level Petualang</span>
            <Sparkles className="w-4 h-4 text-blue-600" />
          </div>
          <p className="font-display text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            Level {levelInfo.level}
          </p>
          <div className="mt-2">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1 tabular-nums">
              <span>{levelInfo.title}</span>
              <span>{progress.xp} XP</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all duration-300"
                style={{ width: `${levelInfo.progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Koin Hadiah</span>
            <Coins className="w-4 h-4 text-amber-600" />
          </div>
          <p className="font-display text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {progress.coins} Koin
          </p>
          <button
            type="button"
            onClick={onOpenRewards}
            className="mt-2 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
          >
            Tukarkan di Toko Hadiah →
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Soal Dikuasai</span>
            <BookOpen className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="font-display text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {progress.completedQuestionIds.length} / 50
          </p>
          <p className="mt-2 text-xs text-slate-500 tabular-nums">
            {Math.round((progress.completedQuestionIds.length / 50) * 100)}% bank soal terpecahkan
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Lencana Terbuka</span>
            <Award className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="font-display text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {progress.unlockedBadges.length} / {BADGES.length}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            {progress.history.length} kali misi selesai
          </p>
        </div>
      </section>

      {/* Mission Selection Grid */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Pilih Misi Petualangan
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Setiap jawaban benar memberi XP dan Koin Emas. Jawab beruntun untuk bonus Kombo!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MISSIONS.map((mission, index) => {
            const styles = getMissionAccentStyles(mission.accentColor);
            const bestScore = progress.bestScoreByMission[mission.id];
            return (
              <div
                key={mission.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <p className={`text-xs font-semibold ${styles.meta}`}>
                        0{index + 1}. {mission.chapterLabel}{' '}
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>{' '}
                        <span className="text-slate-500 font-medium">
                          {mission.questionCount} Soal · ±{mission.estimatedMinutes} menit
                        </span>
                      </p>
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        {mission.title}
                      </h3>
                    </div>

                    {mission.id === 'bab1' && (
                      <img
                        src={BADGE_IMAGES.bab1}
                        alt="Lencana Bab 1"
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                      />
                    )}
                    {mission.id === 'bab2' && (
                      <img
                        src={BADGE_IMAGES.bab2}
                        alt="Lencana Bab 2"
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                      />
                    )}
                    {mission.id === 'full50' && (
                      <img
                        src={BADGE_IMAGES.trophy}
                        alt="Piala Juara 50 Soal"
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                      />
                    )}
                    {mission.id === 'quick10' && (
                      <div
                        className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${styles.iconBg}`}
                      >
                        <Trophy className="w-6 h-6" />
                      </div>
                    )}
                  </div>

                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                    {mission.subtitle}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <div className="text-xs text-slate-500 tabular-nums">
                    {bestScore !== undefined ? (
                      <span>
                        Nilai Terbaik:{' '}
                        <strong className="text-slate-900 font-bold">{bestScore} / 100</strong>
                      </span>
                    ) : (
                      <span>Belum dimainkan</span>
                    )}
                    {mission.rewardMultiplier > 1 && (
                      <span className="text-indigo-700 font-semibold">
                        {' '}
                        · Bonus 1.5x Hadiah
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onStartMission(mission.id)}
                    className={`px-5 py-2.5 text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${styles.button}`}
                  >
                    <Play className="w-4 h-4" />
                    Mulai Misi
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};
