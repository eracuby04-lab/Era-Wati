import { BadgeDefinition, MissionAttempt, PlayerProgress, ShopItem } from '../types/game';

export const BADGE_IMAGES = {
  bab1: '/src/assets/images/badge_bab1_eksplanasi_1796951701257.jpg',
  bab2: '/src/assets/images/badge_bab2_cerita_1796951701429.jpg',
  trophy: '/src/assets/images/trophy_master_bahasa_1796951701751.jpg',
  hero: '/src/assets/images/hero_petualangan_bahasa_1796951700787.jpg',
} as const;

export const LEVELS = [
  { level: 1, minXp: 0, title: 'Penjelajah Pemula' },
  { level: 2, minXp: 150, title: 'Pencari Fakta' },
  { level: 3, minXp: 400, title: 'Pendongeng Andal' },
  { level: 4, minXp: 750, title: 'Pujangga Muda' },
  { level: 5, minXp: 1200, title: 'Juara Bahasa Nusantara' },
  { level: 6, minXp: 1800, title: 'Mahaguru Literasi' },
];

export function getLevelInfo(xp: number) {
  let current = LEVELS[0];
  let next: (typeof LEVELS)[number] | null = LEVELS[1];

  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].minXp) {
      current = LEVELS[i];
      next = LEVELS[i + 1] ?? null;
    }
  }

  const progressPercent = next
    ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;

  return {
    level: current.level,
    title: current.title,
    currentXp: xp,
    nextLevelXp: next?.minXp ?? current.minXp,
    xpToNext: next ? next.minXp - xp : 0,
    progressPercent,
    isMax: !next,
  };
}

export function calculatePredikat(nilai: number): {
  predikat: 'A' | 'B' | 'C' | 'D';
  label: string;
  feedback: string;
} {
  if (nilai >= 90) {
    return {
      predikat: 'A',
      label: 'Sangat Baik (Istimewa)',
      feedback: 'Luar biasa! Pemahamanmu terhadap materi sudah sangat matang.',
    };
  }
  if (nilai >= 80) {
    return {
      predikat: 'B',
      label: 'Baik (Hebat)',
      feedback: 'Bagus sekali! Tingkatkan ketelitian pada beberapa soal agar makin sempurna.',
    };
  }
  if (nilai >= 70) {
    return {
      predikat: 'C',
      label: 'Cukup (Terus Berlatih)',
      feedback: 'Sudah cukup baik! Yuk baca ulang pembahasan soal yang masih keliru.',
    };
  }
  return {
    predikat: 'D',
    label: 'Perlu Bimbingan',
    feedback: 'Jangan menyerah! Pelajari pembahasan tiap soal lalu ulangi misinya ya.',
  };
}

export const BADGES: BadgeDefinition[] = [
  {
    id: 'first_mission',
    title: 'Langkah Pertama',
    description: 'Menyelesaikan misi kuis Bahasa Indonesia pertama kali.',
    iconKey: 'quick',
    requirementLabel: 'Selesaikan 1 misi apa saja',
  },
  {
    id: 'bab1_master',
    title: 'Peneliti Eksplanasi',
    description: 'Menuntaskan Misi Bab 1 dengan nilai minimal 80.',
    imagePath: BADGE_IMAGES.bab1,
    iconKey: 'bab1',
    requirementLabel: 'Nilai ≥ 80 di Misi Bab 1',
  },
  {
    id: 'bab2_master',
    title: 'Penjaga Cerita Rakyat',
    description: 'Menuntaskan Misi Bab 2 dengan nilai minimal 80.',
    imagePath: BADGE_IMAGES.bab2,
    iconKey: 'bab2',
    requirementLabel: 'Nilai ≥ 80 di Misi Bab 2',
  },
  {
    id: 'combo_5',
    title: 'Kombo Kilat 5x',
    description: 'Menjawab 5 soal berturut-turut dengan benar tanpa salah.',
    iconKey: 'streak',
    requirementLabel: 'Capai Kombo 5x dalam satu misi',
  },
  {
    id: 'perfect_score',
    title: 'Bintang Nilai 100',
    description: 'Meraih nilai sempurna 100 pada misi mana pun.',
    iconKey: 'perfect',
    requirementLabel: 'Raih Nilai 100 di satu misi',
  },
  {
    id: 'full50_champ',
    title: 'Juara Ujian 50 Soal',
    description: 'Menyelesaikan Tantangan Ujian Lengkap (50 soal) dengan nilai minimal 80.',
    imagePath: BADGE_IMAGES.trophy,
    iconKey: 'trophy',
    requirementLabel: 'Nilai ≥ 80 di Ujian 50 Soal',
  },
  {
    id: 'all_questions',
    title: 'Penjelajah 50 Soal',
    description: 'Berhasil menjawab benar seluruh 50 soal unik di bank soal.',
    iconKey: 'scholar',
    requirementLabel: 'Jawab benar 50 soal berbeda',
  },
  {
    id: 'collector',
    title: 'Kolektor Hadiah',
    description: 'Memiliki minimal 2 hadiah koleksi dari Toko Hadiah.',
    iconKey: 'collector',
    requirementLabel: 'Beli 2 item di Toko Hadiah',
  },
];

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'title_detektif',
    name: 'Detektif Fakta',
    category: 'Gelar',
    description: 'Gelar kehormatan untuk pencari fakta teks eksplanasi.',
    price: 60,
    previewSymbol: 'D',
    accentHex: '#2563EB',
  },
  {
    id: 'title_pendekar',
    name: 'Pendekar Aksara',
    category: 'Gelar',
    description: 'Gelar tangguh bagi pecinta cerita rakyat Nusantara.',
    price: 90,
    previewSymbol: 'P',
    accentHex: '#059669',
  },
  {
    id: 'title_cendekia',
    name: 'Bintang Cendekia',
    category: 'Gelar',
    description: 'Gelar prestisius untuk murid kelas 6 paling tekun.',
    price: 150,
    previewSymbol: 'B',
    accentHex: '#D97706',
  },
  {
    id: 'frame_azure',
    name: 'Bingkai Langit Biru',
    category: 'Bingkai',
    description: 'Bingkai profil berkilau biru cerah bertema Sains.',
    price: 80,
    previewSymbol: 'B1',
    accentHex: '#0284C7',
  },
  {
    id: 'frame_emerald',
    name: 'Bingkai Zamrud Nusantara',
    category: 'Bingkai',
    description: 'Bingkai hijau zamrud terinspirasi hutan tropis Indonesia.',
    price: 80,
    previewSymbol: 'B2',
    accentHex: '#059669',
  },
  {
    id: 'frame_gold',
    name: 'Bingkai Emas Juara',
    category: 'Bingkai',
    description: 'Bingkai emas istimewa milik sang juara ujian bahasa.',
    price: 160,
    previewSymbol: 'B3',
    accentHex: '#D97706',
  },
  {
    id: 'sticker_awan',
    name: 'Stiker Awan Kondensasi',
    category: 'Stiker',
    description: 'Lambang penguasa siklus air dan teks eksplanasi ilmiah.',
    price: 50,
    previewSymbol: 'AW',
    accentHex: '#0EA5E9',
  },
  {
    id: 'sticker_candi',
    name: 'Stiker Candi Seribu',
    category: 'Stiker',
    description: 'Lambang kecerdikan dari legenda Roro Jonggrang.',
    price: 70,
    previewSymbol: 'CS',
    accentHex: '#4F46E5',
  },
  {
    id: 'sticker_timun',
    name: 'Stiker Pusaka Timun Mas',
    category: 'Stiker',
    description: 'Lambang keberanian dan pantang menyerah.',
    price: 100,
    previewSymbol: 'TM',
    accentHex: '#10B981',
  },
];

export function evaluateNewBadges(
  progress: PlayerProgress,
  attempt?: MissionAttempt
): string[] {
  const unlocked = new Set(progress.unlockedBadges);
  const newlyUnlocked: string[] = [];

  const grant = (id: string) => {
    if (!unlocked.has(id)) {
      unlocked.add(id);
      newlyUnlocked.push(id);
    }
  };

  if (progress.history.length >= 1 || attempt) {
    grant('first_mission');
  }
  if (attempt) {
    if (attempt.missionId === 'bab1' && attempt.nilai >= 80) grant('bab1_master');
    if (attempt.missionId === 'bab2' && attempt.nilai >= 80) grant('bab2_master');
    if (attempt.maxStreak >= 5) grant('combo_5');
    if (attempt.nilai === 100) grant('perfect_score');
    if (attempt.missionId === 'full50' && attempt.nilai >= 80) grant('full50_champ');
  }
  if (progress.completedQuestionIds.length >= 50) {
    grant('all_questions');
  }
  if (progress.ownedShopItems.length >= 2) {
    grant('collector');
  }

  return newlyUnlocked;
}
