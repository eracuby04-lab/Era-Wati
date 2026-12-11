import React, { useState } from 'react';
import { Award, Check, Coins, Lock, ShoppingBag, Sparkles } from 'lucide-react';
import { BADGES, getLevelInfo, SHOP_ITEMS } from '../data/rewards';
import { PlayerProgress, ShopItem } from '../types/game';

interface RewardsHubProps {
  progress: PlayerProgress;
  onBuyItem: (item: ShopItem) => void;
  onEquipItem: (item: ShopItem) => void;
}

export const RewardsHub: React.FC<RewardsHubProps> = ({
  progress,
  onBuyItem,
  onEquipItem,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'Semua' | ShopItem['category']>('Semua');
  const levelInfo = getLevelInfo(progress.xp);

  const filteredItems =
    categoryFilter === 'Semua'
      ? SHOP_ITEMS
      : SHOP_ITEMS.filter((item) => item.category === categoryFilter);

  const isItemEquipped = (item: ShopItem) => {
    if (item.category === 'Gelar') return progress.equippedTitleId === item.id;
    if (item.category === 'Bingkai') return progress.equippedFrameId === item.id;
    return progress.equippedStickerId === item.id;
  };

  const equippedTitle = SHOP_ITEMS.find((i) => i.id === progress.equippedTitleId);
  const equippedFrame = SHOP_ITEMS.find((i) => i.id === progress.equippedFrameId);
  const equippedSticker = SHOP_ITEMS.find((i) => i.id === progress.equippedStickerId);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Player Wallet & Equipped Showcase */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center font-display font-extrabold text-xl border-4 shrink-0"
            style={{
              borderColor: equippedFrame?.accentHex ?? '#CBD5E1',
              backgroundColor: equippedFrame ? `${equippedFrame.accentHex}18` : '#F8FAFC',
              color: equippedFrame?.accentHex ?? '#334155',
            }}
          >
            {equippedSticker?.previewSymbol ??
              (progress.playerName.trim().charAt(0).toUpperCase() || 'P')}
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">
              Kartu Profil Petualang <span aria-hidden="true">·</span> Level {levelInfo.level}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {progress.playerName || 'Petualang Bahasa'}
            </h1>
            <p className="text-sm text-slate-600 mt-0.5">
              Gelar Aktif:{' '}
              <strong className="text-slate-900">
                {equippedTitle ? equippedTitle.name : levelInfo.title}
              </strong>
              {equippedSticker && ` · Stiker ${equippedSticker.name}`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 shrink-0">
          <div>
            <p className="text-xs text-slate-500 font-medium">Saldo Koin Emas</p>
            <p className="font-display text-2xl font-bold text-amber-700 inline-flex items-center gap-1.5 tabular-nums">
              <Coins className="w-5 h-5" />
              {progress.coins} Koin
            </p>
          </div>
          <div className="h-8 w-px bg-slate-200" />
          <div>
            <p className="text-xs text-slate-500 font-medium">Total XP</p>
            <p className="font-display text-2xl font-bold text-blue-700 inline-flex items-center gap-1.5 tabular-nums">
              <Sparkles className="w-5 h-5" />
              {progress.xp} XP
            </p>
          </div>
        </div>
      </section>

      {/* Shop Section */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Toko Koleksi Hadiah
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Tukarkan koin emas hasil kuis dengan Gelar, Bingkai Profil, dan Stiker Nusantara.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start overflow-x-auto">
            {(['Semua', 'Gelar', 'Bingkai', 'Stiker'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item) => {
            const owned = progress.ownedShopItems.includes(item.id);
            const equipped = isItemEquipped(item);
            const canAfford = progress.coins >= item.price;

            return (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center font-display font-bold text-base border-2 shrink-0"
                    style={{
                      borderColor: item.accentHex,
                      backgroundColor: `${item.accentHex}15`,
                      color: item.accentHex,
                    }}
                  >
                    {item.previewSymbol}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">{item.category}</p>
                    <h3 className="font-display text-base font-bold text-slate-900 truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="font-mono text-sm font-bold text-amber-700 inline-flex items-center gap-1 tabular-nums">
                    <Coins className="w-4 h-4" />
                    {item.price} Koin
                  </span>

                  {owned ? (
                    <button
                      type="button"
                      onClick={() => onEquipItem(item)}
                      className={`px-4 py-2 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        equipped
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-slate-900 hover:bg-slate-800 text-white'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      {equipped ? 'Sedang Dipakai' : 'Pakai'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => onBuyItem(item)}
                      className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      {canAfford ? 'Buka Hadiah' : 'Koin Kurang'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Achievement Badges Showcase */}
      <section className="space-y-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Lemari Lencana Pencapaian
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Terbuka {progress.unlockedBadges.length} dari {BADGES.length} lencana resmi Kelas 6.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BADGES.map((badge) => {
            const unlocked = progress.unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between gap-3 ${
                  unlocked
                    ? 'bg-white border-slate-200'
                    : 'bg-slate-50 border-slate-200 opacity-75'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  {badge.imagePath ? (
                    <img
                      src={badge.imagePath}
                      alt={badge.title}
                      referrerPolicy="no-referrer"
                      className={`w-14 h-14 rounded-xl object-cover border border-slate-200 ${
                        unlocked ? '' : 'grayscale opacity-60'
                      }`}
                    />
                  ) : (
                    <div
                      className={`w-14 h-14 rounded-xl flex items-center justify-center border ${
                        unlocked
                          ? 'bg-amber-50 border-amber-200 text-amber-600'
                          : 'bg-slate-100 border-slate-200 text-slate-400'
                      }`}
                    >
                      <Award className="w-7 h-7" />
                    </div>
                  )}

                  {unlocked ? (
                    <span className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Terbuka
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-slate-400 inline-flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5" /> Terkunci
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-display font-bold text-base text-slate-900">
                    {badge.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {badge.description}
                  </p>
                </div>

                <p className="text-[11px] font-medium text-slate-500 pt-2 border-t border-slate-100">
                  Syarat: {badge.requirementLabel}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};
