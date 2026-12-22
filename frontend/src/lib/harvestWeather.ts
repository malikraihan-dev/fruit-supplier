export type SeasonPhase = 'KEMARAU' | 'PANCAROBA' | 'HUJAN';

export type HarvestSuitability = 'ideal' | 'waspada' | 'tunda';

export interface MonthlyClimateProfile {
  /** 1-12 (Januari - Desember) */
  month: number;
  monthName: string;
  season: SeasonPhase;
  seasonLabel: string;
  /** Curah hujan rata-rata bulanan (mm) */
  rainfallMm: number;
  /** Suhu rata-rata harian (°C) */
  tempMinC: number;
  tempMaxC: number;
  /** Kelembapan relatif (%) */
  humidityPct: number;
  /** Rata-rata penyinaran matahari (jam/hari) */
  sunshineHours: number;
  /** Kecepatan angin rata-rata (km/jam) */
  windKmh: number;
  /** Indeks kelayakan panen umum (0-100) */
  harvestScore: number;
  icon: string;
  conditionLabel: string;
  summary: string;
  harvestAdvice: string;
  recommendedPickingWindow: string;
  storageNote: string;
  bestFruitTypes: string[];
}

export interface DailyHarvestWeather {
  year: number;
  monthIndex: number; // 0-11
  day: number;
  season: SeasonPhase;
  seasonLabel: string;
  icon: string;
  conditionLabel: string;
  tempMinC: number;
  tempMaxC: number;
  humidityPct: number;
  rainChancePct: number;
  rainfallMmEstimate: number;
  windKmh: number;
  harvestScore: number;
  suitability: HarvestSuitability;
  suitabilityLabel: string;
  pickingWindow: string;
  fruitNote: string;
  actionTip: string;
}

/**
 * Pola iklim & cuaca panen referensi musiman wilayah sentra buah Indonesia
 * (Jawa - Sumatra - Lampung, referensi pola BMKG). Data harian disimulasikan
 * secara deterministik dari profil bulanan agar kalender konsisten.
 */
export const MONTHLY_CLIMATE_PROFILES: MonthlyClimateProfile[] = [
  {
    month: 1,
    monthName: 'Januari',
    season: 'HUJAN',
    seasonLabel: 'Musim Hujan',
    rainfallMm: 310,
    tempMinC: 24,
    tempMaxC: 30,
    humidityPct: 86,
    sunshineHours: 4.5,
    windKmh: 16,
    harvestScore: 62,
    icon: '🌧️',
    conditionLabel: 'Curah Hujan Tinggi',
    summary:
      'Puncak musim hujan dengan kelembapan tinggi. Cocok untuk kelengkeng, rambutan, dan durian akhir musim, namun perlu pengeringan cepat pasca panen.',
    harvestAdvice:
      'Petik saat pagi cerah atau sela hujan reda; hindari penumpukan buah basah di keranjang agar tidak membusuk.',
    recommendedPickingWindow: '06.00 – 08.30 WIB',
    storageNote: 'Pastikan exhaust fan gudang aktif & kelembapan ruang stabil.',
    bestFruitTypes: ['Kelengkeng', 'Rambutan', 'Durian', 'Pisang'],
  },
  {
    month: 2,
    monthName: 'Februari',
    season: 'HUJAN',
    seasonLabel: 'Musim Hujan',
    rainfallMm: 295,
    tempMinC: 24,
    tempMaxC: 30,
    humidityPct: 85,
    sunshineHours: 4.8,
    windKmh: 15,
    harvestScore: 65,
    icon: '🌦️',
    conditionLabel: 'Hujan Diselingi Cerah',
    summary:
      'Hujan masih dominan terutama sore hari. Pagi cenderung berawan cerah sehingga jendela panen terbaik berada di awal hari.',
    harvestAdvice:
      'Prioritaskan pemanenan buah matang pohon di pagi hari sebelum potensi hujan siang/sore.',
    recommendedPickingWindow: '05.45 – 08.30 WIB',
    storageNote: 'Gunakan alas kardus kering & sirkulasi udara silang.',
    bestFruitTypes: ['Kelengkeng', 'Durian', 'Rambutan', 'Pisang'],
  },
  {
    month: 3,
    monthName: 'Maret',
    season: 'PANCAROBA',
    seasonLabel: 'Peralihan (Pancaroba)',
    rainfallMm: 220,
    tempMinC: 24,
    tempMaxC: 31,
    humidityPct: 82,
    sunshineHours: 5.8,
    windKmh: 13,
    harvestScore: 74,
    icon: '⛅',
    conditionLabel: 'Cerah Berawan',
    summary:
      'Masa transisi hujan ke kemarau. Intensitas matahari mulai meningkat, kualitas rasa manis (brix) buah tropis berangsur membaik.',
    harvestAdvice:
      'Waspadai angin kencang mendadak sore hari; sortir buah dari memar ranting lebih teliti.',
    recommendedPickingWindow: '06.00 – 09.00 WIB',
    storageNote: 'Pantau kadar gas etilen untuk buah klimakterik (pisang & alpukat).',
    bestFruitTypes: ['Kelengkeng', 'Alpukat', 'Nanas', 'Pisang'],
  },
  {
    month: 4,
    monthName: 'April',
    season: 'PANCAROBA',
    seasonLabel: 'Peralihan (Pancaroba)',
    rainfallMm: 165,
    tempMinC: 25,
    tempMaxC: 32,
    humidityPct: 79,
    sunshineHours: 6.5,
    windKmh: 11,
    harvestScore: 80,
    icon: '🌤️',
    conditionLabel: 'Hangat & Berawan',
    summary:
      'Hujan sore semakin jarang dan penyinaran optimal. Kondisi ideal untuk pertumbuhan buah mid-year dan kualitas kulit buah bersih.',
    harvestAdvice:
      'Waktu bagus untuk jadwal panen rutin dan pengiriman jarak jauh lintas kota.',
    recommendedPickingWindow: '06.00 – 09.30 WIB',
    storageNote: 'Suhu ruang penyimpanan sejuk ideal untuk memperpanjang daya simpan.',
    bestFruitTypes: ['Alpukat', 'Nanas', 'Pisang', 'Jeruk Pontianak'],
  },
  {
    month: 5,
    monthName: 'Mei',
    season: 'KEMARAU',
    seasonLabel: 'Awal Kemarau',
    rainfallMm: 105,
    tempMinC: 24,
    tempMaxC: 32,
    humidityPct: 74,
    sunshineHours: 7.4,
    windKmh: 10,
    harvestScore: 86,
    icon: '🌤️',
    conditionLabel: 'Cerah Hangat',
    summary:
      'Awal musim kemarau yang kering dan hangat. Risiko jamur pasca panen turun drastis dan distribusi buah antarprovinsi sangat lancar.',
    harvestAdvice:
      'Hindari membiarkan buah hasil petik terkena terik langsung setelah pukul 10.00 WIB.',
    recommendedPickingWindow: '05.30 – 09.00 WIB',
    storageNote: 'Pendinginan awal (pre-cooling) menjaga kesegaran semangka & melon.',
    bestFruitTypes: ['Alpukat', 'Nanas', 'Jeruk Pontianak', 'Melon Rock'],
  },
  {
    month: 6,
    monthName: 'Juni',
    season: 'KEMARAU',
    seasonLabel: 'Musim Kemarau',
    rainfallMm: 65,
    tempMinC: 23,
    tempMaxC: 32,
    humidityPct: 69,
    sunshineHours: 8.1,
    windKmh: 11,
    harvestScore: 91,
    icon: '☀️',
    conditionLabel: 'Cerah Optimal',
    summary:
      'Sinar matahari melimpah dan curah hujan rendah. Semangka merah tanpa biji dan jeruk pontianak mencapai tingkat kemanisan optimal.',
    harvestAdvice:
      'Kondisi panen prima sepanjang hari; gunakan keranjang berventilasi agar buah tidak panas.',
    recommendedPickingWindow: '05.30 – 09.30 WIB',
    storageNote: 'Jaga kelembapan gudang 80–85% agar kulit buah tidak cepat layu.',
    bestFruitTypes: ['Semangka Merah', 'Jeruk Pontianak', 'Melon Rock', 'Apel'],
  },
  {
    month: 7,
    monthName: 'Juli',
    season: 'KEMARAU',
    seasonLabel: 'Puncak Kemarau',
    rainfallMm: 45,
    tempMinC: 23,
    tempMaxC: 32,
    humidityPct: 66,
    sunshineHours: 8.5,
    windKmh: 12,
    harvestScore: 93,
    icon: '☀️',
    conditionLabel: 'Cerah & Kering',
    summary:
      'Periode panen paling kering dan stabil. Kadar air terkontrol membuat rasa semangka, melon, dan jeruk lebih manis pekat.',
    harvestAdvice:
      'Ideal untuk panen besar reseller; pindahkan buah segera ke area teduh setelah penimbangan.',
    recommendedPickingWindow: '05.30 – 09.00 WIB',
    storageNote: 'Semprot embun ringan pada kemasan daun/sterofoam untuk menjaga turgor.',
    bestFruitTypes: ['Semangka Merah', 'Jeruk Pontianak', 'Nanas', 'Melon Rock'],
  },
  {
    month: 8,
    monthName: 'Agustus',
    season: 'KEMARAU',
    seasonLabel: 'Puncak Kemarau',
    rainfallMm: 40,
    tempMinC: 23,
    tempMaxC: 33,
    humidityPct: 65,
    sunshineHours: 8.7,
    windKmh: 13,
    harvestScore: 94,
    icon: '☀️',
    conditionLabel: 'Sangat Cerah',
    summary:
      'Sinar matahari maksimal mendorong pembungaan mangga dan pematangan buah semangka akhir puncak. Cuaca sangat mendukung logistik cepat.',
    harvestAdvice:
      'Percepat pengiriman buah berkulit tipis pada siang hari untuk menghindari dehidrasi.',
    recommendedPickingWindow: '05.30 – 08.45 WIB',
    storageNote: 'Cooling fan aktif di gudang membantu menjaga suhu apel & melon.',
    bestFruitTypes: ['Semangka Merah', 'Jeruk Pontianak', 'Nanas', 'Melon Rock'],
  },
  {
    month: 9,
    monthName: 'September',
    season: 'KEMARAU',
    seasonLabel: 'Akhir Kemarau',
    rainfallMm: 60,
    tempMinC: 24,
    tempMaxC: 33,
    humidityPct: 68,
    sunshineHours: 8.2,
    windKmh: 12,
    harvestScore: 92,
    icon: '☀️',
    conditionLabel: 'Cerah Terik',
    summary:
      'Bulan pembuka panen raya Mangga Harum Manis! Kombinasi panas kering siang hari dan malam sejuk membuat daging buah harum & manis.',
    harvestAdvice:
      'Petik mangga dengan tangkai 1–2 cm agar getah tidak merusak permukaan kulit buah.',
    recommendedPickingWindow: '05.30 – 09.00 WIB',
    storageNote: 'Bersihkan getah & diamkan di ruang sejuk sebelum pengemasan foam net.',
    bestFruitTypes: ['Mangga Harum Manis', 'Jeruk Pontianak', 'Pisang', 'Nanas'],
  },
  {
    month: 10,
    monthName: 'Oktober',
    season: 'PANCAROBA',
    seasonLabel: 'Peralihan (Pancaroba)',
    rainfallMm: 125,
    tempMinC: 25,
    tempMaxC: 33,
    humidityPct: 75,
    sunshineHours: 7.0,
    windKmh: 11,
    harvestScore: 84,
    icon: '🌤️',
    conditionLabel: 'Cerah, Hujan Sore Ringan',
    summary:
      'Mangga Harum Manis masuk masa puncak kualitas. Hujan lokal ringan mulai turun menjelang sore tanpa banyak mengganggu panen pagi.',
    harvestAdvice:
      'Selesaikan pemetikan sebelum tengah hari untuk menghindari kelembapan sore.',
    recommendedPickingWindow: '05.30 – 09.30 WIB',
    storageNote: 'Sortir berdasarkan tingkat kematangan agar pengiriman lintas kota tepat.',
    bestFruitTypes: ['Mangga Harum Manis', 'Pisang', 'Alpukat', 'Melon Rock'],
  },
  {
    month: 11,
    monthName: 'November',
    season: 'HUJAN',
    seasonLabel: 'Awal Musim Hujan',
    rainfallMm: 210,
    tempMinC: 24,
    tempMaxC: 31,
    humidityPct: 82,
    sunshineHours: 5.7,
    windKmh: 13,
    harvestScore: 73,
    icon: '🌦️',
    conditionLabel: 'Berawan & Hujan Sore',
    summary:
      'Musim durian dan rambutan mulai terbuka seiring meningkatnya curah hujan. Mangga harum manis masih melimpah hingga akhir bulan.',
    harvestAdvice:
      'Gunakan penutup terpal bersih pada armada angkut & petik buah matang lebih cepat.',
    recommendedPickingWindow: '06.00 – 08.30 WIB',
    storageNote: 'Pisahkan kompartimen durian/pisang dari apel agar pematangan terkendali.',
    bestFruitTypes: ['Mangga Harum Manis', 'Durian Musang King', 'Rambutan'],
  },
  {
    month: 12,
    monthName: 'Desember',
    season: 'HUJAN',
    seasonLabel: 'Musim Hujan',
    rainfallMm: 275,
    tempMinC: 24,
    tempMaxC: 30,
    humidityPct: 84,
    sunshineHours: 4.9,
    windKmh: 15,
    harvestScore: 68,
    icon: '🌧️',
    conditionLabel: 'Hujan Ringan – Sedang',
    summary:
      'Puncak liburan akhir tahun dengan panen durian, rambutan, dan akhir musim mangga. Hujan sering turun siang-malam sehingga QC kulit buah wajib ekstra.',
    harvestAdvice:
      'Manfaatkan cuaca pagi yang lebih teduh; periksa kematangan & kelembapan tangkai sebelum packing.',
    recommendedPickingWindow: '05.45 – 08.30 WIB',
    storageNote: 'Jaga ruang tetap kering dan pantau sensor suhu/gas gudang setiap hari.',
    bestFruitTypes: ['Durian Musang King', 'Rambutan', 'Mangga Harum Manis', 'Pisang'],
  },
];

export function getMonthlyClimate(monthIndex: number): MonthlyClimateProfile {
  const safeIdx = ((monthIndex % 12) + 12) % 12;
  return MONTHLY_CLIMATE_PROFILES[safeIdx];
}

// Hash deterministik sederhana agar cuaca tiap tanggal konsisten di setiap render
function seededUnit(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function getDailyHarvestWeather(
  year: number,
  monthIndex: number,
  day: number,
): DailyHarvestWeather {
  const profile = getMonthlyClimate(monthIndex);
  const seed = year * 10000 + (monthIndex + 1) * 100 + day;
  const r1 = seededUnit(seed);
  const r2 = seededUnit(seed + 17);
  const r3 = seededUnit(seed + 41);

  // Probabilitas dasar hujan berdasarkan curah hujan bulanan
  const baseRainChance = Math.min(92, Math.max(8, Math.round(profile.rainfallMm / 3.8)));
  const rainDelta = Math.round((r1 - 0.45) * 38);
  const rainChancePct = Math.min(95, Math.max(5, baseRainChance + rainDelta));

  let icon = '☀️';
  let conditionLabel = 'Cerah';
  let rainfallMmEstimate = 0;

  if (rainChancePct >= 72) {
    icon = r2 > 0.55 ? '🌧️' : '⛈️';
    conditionLabel = r2 > 0.55 ? 'Hujan Sedang' : 'Hujan Lebat Sore';
    rainfallMmEstimate = Math.round(12 + r3 * 18);
  } else if (rainChancePct >= 50) {
    icon = '🌦️';
    conditionLabel = 'Hujan Ringan';
    rainfallMmEstimate = Math.round(3 + r3 * 8);
  } else if (rainChancePct >= 30) {
    icon = r2 > 0.5 ? '⛅' : '🌤️';
    conditionLabel = r2 > 0.5 ? 'Berawan' : 'Cerah Berawan';
    rainfallMmEstimate = Math.round(r3 * 2);
  } else {
    icon = r2 > 0.25 ? '☀️' : '🌤️';
    conditionLabel = r2 > 0.25 ? 'Cerah' : 'Cerah Hangat';
    rainfallMmEstimate = 0;
  }

  const tempMinC = profile.tempMinC + Math.round((r2 - 0.5) * 2);
  const tempMaxC = profile.tempMaxC + Math.round((r3 - 0.5) * 2);
  const humidityPct = Math.min(
    96,
    Math.max(55, profile.humidityPct + Math.round((rainChancePct - baseRainChance) * 0.28)),
  );
  const windKmh = Math.max(6, Math.round(profile.windKmh + (r1 - 0.5) * 10));

  const rawScore =
    profile.harvestScore -
    Math.round((rainChancePct - baseRainChance) * 0.45) +
    (rainfallMmEstimate === 0 ? 6 : 0);
  const harvestScore = Math.min(98, Math.max(35, rawScore));

  let suitability: HarvestSuitability = 'ideal';
  let suitabilityLabel = 'Ideal untuk Panen';
  let fruitNote =
    'Sinar matahari dan kelembapan seimbang mendukung kadar manis alami serta kulit buah kering bebas jamur.';
  let actionTip =
    'Jadwalkan petik pagi dan lanjutkan sortir cepat ke keranjang berventilasi.';

  if (rainChancePct >= 72 || harvestScore < 55) {
    suitability = 'tunda';
    suitabilityLabel = 'Tunda / Lindungi Panen';
    fruitNote =
      'Potensi hujan tinggi dapat meningkatkan kadar air permukaan buah dan risiko memar atau busuk tangkai.';
    actionTip =
      'Prioritaskan buah yang sudah lewat matang di area terlindung, gunakan terpal kering, dan aktifkan pengeringan gudang.';
  } else if (rainChancePct >= 45 || harvestScore < 74) {
    suitability = 'waspada';
    suitabilityLabel = 'Waspada · Panen Pagi';
    fruitNote =
      'Cukup aman dipanen lebih awal sebelum hujan turun, namun kadar kelembapan menuntut pengecekan QC ekstra.';
    actionTip =
      'Petik sebelum pukul 08.30 WIB, keringkan tetes embun sebelum packing, dan pisahkan buah berkulit tipis.';
  }

  return {
    year,
    monthIndex,
    day,
    season: profile.season,
    seasonLabel: profile.seasonLabel,
    icon,
    conditionLabel,
    tempMinC,
    tempMaxC,
    humidityPct,
    rainChancePct,
    rainfallMmEstimate,
    windKmh,
    harvestScore,
    suitability,
    suitabilityLabel,
    pickingWindow: profile.recommendedPickingWindow,
    fruitNote,
    actionTip,
  };
}
