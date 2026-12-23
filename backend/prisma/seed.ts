import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcryptjs';

const connectionString =
  process.env.DIRECT_URL || process.env.DATABASE_URL || '';
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const log = (message: string) => {
  process.stdout.write(`${message}\n`);
};

async function main() {
  log('🌱 Seeding BuahKita database (idempotent)...');

  // ══ 1. Users (Admin + Sample Buyers/Resellers) ══
  const adminPassword = await bcrypt.hash('admin123', 12);
  const buyerPassword = await bcrypt.hash('buyer123', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@buahkita.id' },
    update: {},
    create: {
      name: 'Admin BuahKita',
      email: 'admin@buahkita.id',
      passwordHash: adminPassword,
      role: 'ADMIN',
      phone: '081234567890',
      address: 'Jl. H. Taiman Ujung No.67, Kramat Jati, Jakarta Timur',
      isVerified: true,
    },
  });

  const buyerUsersData = [
    {
      name: 'Pembeli Demo',
      email: 'buyer@buahkita.id',
      phone: '089876543210',
      address: 'Jl. Kemang Raya No. 28, Jakarta Selatan',
    },
    {
      name: 'Rina Sari',
      email: 'rina.sari@contoh.id',
      phone: '081298761234',
      address: 'Jl. Tebet Barat Dalam No. 14, Jakarta Selatan',
    },
    {
      name: 'Budi Santoso',
      email: 'budi.santoso@contoh.id',
      phone: '081345678901',
      address: 'Jl. Braga No. 45, Bandung',
    },
    {
      name: 'Dewi Lestari',
      email: 'dewi.lestari@contoh.id',
      phone: '085712349876',
      address: 'Jl. Tunjungan No. 78, Surabaya',
    },
    {
      name: 'Hendra Wijaya',
      email: 'hendra.wijaya@contoh.id',
      phone: '082133445566',
      address: 'Jl. Malioboro No. 90, Yogyakarta',
    },
  ];

  const users: Record<string, { id: string; email: string; name: string }> = {
    [admin.email]: admin,
  };

  for (const u of buyerUsersData) {
    const created = await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: {
        ...u,
        passwordHash: buyerPassword,
        role: 'BUYER',
        isVerified: true,
      },
    });
    users[created.email] = created;
  }
  log(`  ✅ ${Object.keys(users).length} Users (1 Admin, ${buyerUsersData.length} Buyers)`);

  // ══ 2. Categories ══
  const categoriesData = [
    { name: 'Buah Tropis', slug: 'buah-tropis', icon: '🥭' },
    { name: 'Buah Impor', slug: 'buah-impor', icon: '🍎' },
    { name: 'Buah Lokal', slug: 'buah-lokal', icon: '🍌' },
    { name: 'Buah Musiman', slug: 'buah-musiman', icon: '🍉' },
  ];

  const categoryMap: Record<string, string> = {};
  for (const cat of categoriesData) {
    const category = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, icon: cat.icon },
      create: cat,
    });
    categoryMap[cat.slug] = category.id;
  }
  log(`  ✅ ${categoriesData.length} Categories`);

  // ══ 3. Products (12 buah lengkap dengan gambar & musim panen) ══
  const productsData = [
    {
      name: 'Mangga Harum Manis',
      slug: 'mangga-harum-manis',
      description:
        'Mangga Harum Manis premium dari Probolinggo, daging buah tebal, serat halus, dan manis legit. Cocok untuk konsumsi harian maupun bahan jus premium.',
      categoryId: categoryMap['buah-tropis'],
      priceConsumer: 45000,
      priceReseller: 35000,
      minOrderReseller: 5,
      stock: 200,
      unit: 'kg',
      imageUrl: '/images/products/mangga-harum-manis.jpg',
      images: ['/images/products/mangga-harum-manis.jpg'],
      isFeatured: true,
      seasonStart: 9,
      seasonEnd: 12,
      tags: ['premium', 'lokal', 'manis', 'musiman'],
    },
    {
      name: 'Apel Fuji',
      slug: 'apel-fuji',
      description:
        'Apel Fuji impor berkualitas tinggi dengan rasa manis segar dan tekstur super renyah. Dipilih dengan sortir ketat dan disimpan di cold storage optimal.',
      categoryId: categoryMap['buah-impor'],
      priceConsumer: 75000,
      priceReseller: 60000,
      minOrderReseller: 3,
      stock: 150,
      unit: 'kg',
      imageUrl: '/images/products/apel-fuji.jpg',
      images: ['/images/products/apel-fuji.jpg'],
      isFeatured: true,
      seasonStart: null,
      seasonEnd: null,
      tags: ['import', 'premium', 'renyah'],
    },
    {
      name: 'Pisang Cavendish',
      slug: 'pisang-cavendish',
      description:
        'Pisang Cavendish segar dari kebun mitra Lampung, ukuran seragam, kulit mulus, manis alami. Ideal untuk kebutuhan rumah tangga, hotel, kafe, dan catering.',
      categoryId: categoryMap['buah-lokal'],
      priceConsumer: 25000,
      priceReseller: 18000,
      minOrderReseller: 10,
      stock: 500,
      unit: 'sisir',
      imageUrl: '/images/products/pisang-cavendish.jpg',
      images: ['/images/products/pisang-cavendish.jpg'],
      isFeatured: true,
      seasonStart: null,
      seasonEnd: null,
      tags: ['organik', 'lokal', 'Promo'],
    },
    {
      name: 'Semangka Merah',
      slug: 'semangka-merah',
      description:
        'Semangka merah tanpa biji dari Banyuwangi, sangat berair, segar, dan manis. Berat rata-rata 5–7 kg per buah. Pilihan favorit untuk acara keluarga dan usaha jus.',
      categoryId: categoryMap['buah-musiman'],
      priceConsumer: 35000,
      priceReseller: 25000,
      minOrderReseller: 5,
      stock: 100,
      unit: 'buah',
      imageUrl: '/images/products/semangka-merah.jpg',
      images: ['/images/products/semangka-merah.jpg'],
      isFeatured: false,
      seasonStart: 6,
      seasonEnd: 8,
      tags: ['segar', 'tanpa-biji', 'musiman'],
    },
    {
      name: 'Kelengkeng Pingpong',
      slug: 'kelengkeng-pingpong',
      description:
        'Kelengkeng Pingpong berukuran besar dengan daging buah tebal bening dan rasa manis madu. Dipetik segar dari kebun mitra petani.',
      categoryId: categoryMap['buah-tropis'],
      priceConsumer: 55000,
      priceReseller: 42000,
      minOrderReseller: 3,
      stock: 80,
      unit: 'kg',
      imageUrl: '/images/products/kelengkeng-pingpong.jpg',
      images: ['/images/products/kelengkeng-pingpong.jpg'],
      isFeatured: false,
      seasonStart: 1,
      seasonEnd: 3,
      tags: ['premium', 'musiman', 'Baru'],
    },
    {
      name: 'Jeruk Mandarin',
      slug: 'jeruk-mandarin',
      description:
        'Jeruk Mandarin impor pilihan dengan kulit tipis mudah dikupas, bulir penuh air, dan rasa manis menyegarkan. Sumber vitamin C alami terbaik.',
      categoryId: categoryMap['buah-impor'],
      priceConsumer: 65000,
      priceReseller: 50000,
      minOrderReseller: 5,
      stock: 120,
      unit: 'kg',
      imageUrl: '/images/products/jeruk-mandarin.jpg',
      images: ['/images/products/jeruk-mandarin.jpg'],
      isFeatured: true,
      seasonStart: null,
      seasonEnd: null,
      tags: ['import', 'vitamin-c', 'Promo'],
    },
    {
      name: 'Durian Musang King',
      slug: 'durian-musang-king',
      description:
        'Durian Musang King premium dengan daging buah kuning keemasan, tekstur lembut creamy, dan keseimbangan rasa manis-pahit khas.',
      categoryId: categoryMap['buah-musiman'],
      priceConsumer: 250000,
      priceReseller: 200000,
      minOrderReseller: 2,
      stock: 30,
      unit: 'buah',
      imageUrl: '/images/products/durian-musang-king.jpg',
      images: ['/images/products/durian-musang-king.jpg'],
      isFeatured: true,
      seasonStart: 11,
      seasonEnd: 2,
      tags: ['premium', 'import', 'musiman'],
    },
    {
      name: 'Alpukat Mentega',
      slug: 'alpukat-mentega',
      description:
        'Alpukat Mentega lokal kualitas super dengan daging kuning pulen seperti mentega dan tanpa serat. Cocok untuk jus, smoothie bowl, atau toast.',
      categoryId: categoryMap['buah-lokal'],
      priceConsumer: 40000,
      priceReseller: 30000,
      minOrderReseller: 5,
      stock: 180,
      unit: 'kg',
      imageUrl: '/images/products/alpukat-mentega.jpg',
      images: ['/images/products/alpukat-mentega.jpg'],
      isFeatured: true,
      seasonStart: 3,
      seasonEnd: 5,
      tags: ['lokal', 'premium'],
    },
    {
      name: 'Jeruk Pontianak',
      slug: 'jeruk-pontianak',
      description:
        'Jeruk Pontianak asli Kalimantan Barat dengan kulit tipis mengkilap dan perasan air berlimpah. Favorit untuk peras segar maupun konsumsi harian.',
      categoryId: categoryMap['buah-lokal'],
      priceConsumer: 32000,
      priceReseller: 24000,
      minOrderReseller: 10,
      stock: 260,
      unit: 'kg',
      imageUrl: '/images/products/jeruk-pontianak.jpg',
      images: ['/images/products/jeruk-pontianak.jpg'],
      isFeatured: true,
      seasonStart: 5,
      seasonEnd: 9,
      tags: ['lokal', 'vitamin-c', 'manis'],
    },
    {
      name: 'Nanas Madu Subang',
      slug: 'nanas-madu-subang',
      description:
        'Nanas Madu khas Subang berwarna kuning keemasan, rendah rasa asam, wangi tajam, dan kaya enzim bromelain yang baik untuk pencernaan.',
      categoryId: categoryMap['buah-tropis'],
      priceConsumer: 22000,
      priceReseller: 16000,
      minOrderReseller: 10,
      stock: 300,
      unit: 'buah',
      imageUrl: '/images/products/nanas-madu-subang.jpg',
      images: ['/images/products/nanas-madu-subang.jpg'],
      isFeatured: false,
      seasonStart: null,
      seasonEnd: null,
      tags: ['lokal', 'manis', 'segar'],
    },
    {
      name: 'Rambutan Binjai',
      slug: 'rambutan-binjai',
      description:
        'Rambutan Binjai merah segar dengan daging buah ngelotok, kenyal, dan manis menyegarkan langsung dari kebun petani mitra Sumatra & Jawa Barat.',
      categoryId: categoryMap['buah-musiman'],
      priceConsumer: 28000,
      priceReseller: 20000,
      minOrderReseller: 8,
      stock: 15,
      unit: 'kg',
      imageUrl: '/images/products/rambutan-binjai.jpg',
      images: ['/images/products/rambutan-binjai.jpg'],
      isFeatured: false,
      seasonStart: 11,
      seasonEnd: 2,
      tags: ['lokal', 'musiman', 'Baru'],
    },
    {
      name: 'Melon Rock Jepang',
      slug: 'melon-rock-jepang',
      description:
        'Melon Rock berjaring rapat dengan aroma harum lembut dan tingkat kemanisan tinggi. Ditanam dengan sistem hidroponik terkontrol.',
      categoryId: categoryMap['buah-impor'],
      priceConsumer: 85000,
      priceReseller: 68000,
      minOrderReseller: 4,
      stock: 60,
      unit: 'buah',
      imageUrl: '/images/products/melon-rock-jepang.jpg',
      images: ['/images/products/melon-rock-jepang.jpg'],
      isFeatured: true,
      seasonStart: 5,
      seasonEnd: 10,
      tags: ['premium', 'import', 'manis'],
    },
  ];

  const productMap: Record<
    string,
    { id: string; name: string; imageUrl: string | null; priceConsumer: number; priceReseller: number }
  > = {};
  for (const prod of productsData) {
    const saved = await prisma.product.upsert({
      where: { slug: prod.slug },
      update: {
        imageUrl: prod.imageUrl,
        images: prod.images,
        description: prod.description,
        seasonStart: prod.seasonStart,
        seasonEnd: prod.seasonEnd,
        tags: prod.tags,
        isFeatured: prod.isFeatured,
      },
      create: prod,
    });
    productMap[saved.slug] = {
      id: saved.id,
      name: saved.name,
      imageUrl: saved.imageUrl ?? null,
      priceConsumer: prod.priceConsumer,
      priceReseller: prod.priceReseller,
    };
    if (prod.imageUrl) {
      await prisma.orderItem.updateMany({
        where: { productId: saved.id, productImage: null },
        data: { productImage: prod.imageUrl },
      });
    }
  }
  log(`  ✅ ${productsData.length} Products (with generated studio images)`);

  // ══ 4. Banners (idempotent by title) ══
  const bannersData = [
    {
      title: 'Buah Segar Setiap Hari Langsung dari Kebun',
      imageUrl: '/images/banners/banner-fresh.jpg',
      linkUrl: '/products',
      orderIndex: 0,
      isActive: true,
    },
    {
      title: 'Harga Grosir Reseller Hemat Hingga 30%',
      imageUrl: '/images/banners/banner-reseller.jpg',
      linkUrl: '/products?buyerType=reseller',
      orderIndex: 1,
      isActive: true,
    },
    {
      title: 'Musim Panen Durian & Mangga Telah Tiba',
      imageUrl: '/images/banners/banner-seasonal.jpg',
      linkUrl: '/playground',
      orderIndex: 2,
      isActive: true,
    },
  ];

  // Replace old SVG demo banners cleanly if present
  await prisma.banner.deleteMany({
    where: {
      imageUrl: {
        in: [
          '/images/banners/banner1.svg',
          '/images/banners/banner2.svg',
          '/images/banners/banner3.svg',
        ],
      },
    },
  });

  for (const banner of bannersData) {
    const existing = await prisma.banner.findFirst({
      where: { title: banner.title },
    });
    if (existing) {
      await prisma.banner.update({
        where: { id: existing.id },
        data: banner,
      });
    } else {
      await prisma.banner.create({ data: banner });
    }
  }
  log(`  ✅ ${bannersData.length} Banners (with generated editorial images)`);

  // ══ 5. Quiz Questions (idempotent by question text) ══
  const quizData = [
    {
      question: 'Buah apa yang dijuluki "Raja Buah"?',
      options: ['Mangga', 'Durian', 'Rambutan', 'Nangka'],
      correctIndex: 1,
      explanation:
        'Durian dijuluki Raja Buah karena aromanya yang kuat dan daging buahnya yang creamy khas.',
    },
    {
      question: 'Vitamin apa yang paling banyak terkandung dalam jeruk?',
      options: ['Vitamin A', 'Vitamin B', 'Vitamin C', 'Vitamin D'],
      correctIndex: 2,
      explanation:
        'Jeruk terkenal sebagai sumber Vitamin C yang sangat baik untuk menjaga daya tahan tubuh.',
    },
    {
      question: 'Buah apa yang mengandung enzim bromelain?',
      options: ['Pepaya', 'Nanas', 'Mangga', 'Melon'],
      correctIndex: 1,
      explanation:
        'Nanas mengandung enzim bromelain yang membantu mencerna protein.',
    },
    {
      question: 'Negara asal buah kiwi adalah?',
      options: ['Australia', 'Selandia Baru', 'China', 'Jepang'],
      correctIndex: 2,
      explanation:
        'Kiwi berasal dari China (dahulu disebut gooseberry Tiongkok) sebelum populer di Selandia Baru.',
    },
    {
      question: 'Buah pisang termasuk dalam kelompok tumbuhan apa?',
      options: ['Rumput', 'Herba', 'Pohon', 'Semak'],
      correctIndex: 1,
      explanation:
        'Pisang adalah tanaman herba raksasa; batangnya tersusun dari pelepah daun, bukan kayu.',
    },
    {
      question: 'Daerah mana di Indonesia yang terkenal dengan Mangga Harum Manis?',
      options: ['Probolinggo', 'Bogor', 'Medan', 'Makassar'],
      correctIndex: 0,
      explanation:
        'Probolinggo, Jawa Timur memiliki iklim kemarau kering yang ideal untuk Mangga Harum Manis.',
    },
    {
      question: 'Gas alami yang memicu pematangan pisang di ruang penyimpanan adalah?',
      options: ['Oksigen', 'Etilen', 'Nitrogen', 'Helium'],
      correctIndex: 1,
      explanation:
        'Pisang melepaskan gas etilen saat matang — itulah sebabnya ruang penyimpanan IoT memantau gas.',
    },
    {
      question: 'Bulan puncak panen Semangka Merah tanpa biji di Jawa umumnya terjadi pada?',
      options: ['Januari – Maret', 'Juni – Agustus', 'November – Desember', 'Oktober saja'],
      correctIndex: 1,
      explanation:
        'Musim kemarau (Juni–Agustus) dengan sinar matahari tinggi menghasilkan semangka yang paling manis.',
    },
  ];

  for (const quiz of quizData) {
    const existing = await prisma.quizQuestion.findFirst({
      where: { question: quiz.question },
    });
    if (!existing) {
      await prisma.quizQuestion.create({ data: quiz });
    }
  }
  log(`  ✅ ${quizData.length} Quiz Questions`);

  // ══ 6. Vouchers ══
  const vouchersData = [
    {
      code: 'WELCOME10',
      discountType: 'PERCENTAGE' as const,
      discountValue: 10,
      minPurchase: 100000,
      maxDiscount: 30000,
      usageLimit: 100,
      validUntil: new Date('2027-12-31'),
      isActive: true,
    },
    {
      code: 'BUAH20',
      discountType: 'PERCENTAGE' as const,
      discountValue: 20,
      minPurchase: 200000,
      maxDiscount: 50000,
      usageLimit: 50,
      validUntil: new Date('2027-12-31'),
      isActive: true,
    },
    {
      code: 'PANEN15',
      discountType: 'PERCENTAGE' as const,
      discountValue: 15,
      minPurchase: 150000,
      maxDiscount: 40000,
      usageLimit: 80,
      validUntil: new Date('2027-12-31'),
      isActive: true,
    },
    {
      code: 'RESELLER50K',
      discountType: 'FIXED' as const,
      discountValue: 50000,
      minPurchase: 400000,
      usageLimit: 40,
      validUntil: new Date('2027-12-31'),
      isActive: true,
    },
    {
      code: 'SEGAR25K',
      discountType: 'FIXED' as const,
      discountValue: 25000,
      minPurchase: 175000,
      usageLimit: 60,
      validUntil: new Date('2027-12-31'),
      isActive: true,
    },
  ];

  for (const voucher of vouchersData) {
    await prisma.voucher.upsert({
      where: { code: voucher.code },
      update: { validUntil: voucher.validUntil, isActive: voucher.isActive },
      create: voucher,
    });
  }
  log(`  ✅ ${vouchersData.length} Vouchers`);

  // ══ 7. Reseller Map Locations ══
  const mapData = [
    {
      name: 'Toko Buah Segar - Jakarta Selatan',
      address: 'Jl. Raya Pasar Minggu No. 12, Jakarta Selatan',
      lat: -6.2615,
      lng: 106.842,
      phone: '021-7654321',
    },
    {
      name: 'Buah Nusantara - Bandung',
      address: 'Jl. Braga No. 45, Bandung',
      lat: -6.9175,
      lng: 107.6191,
      phone: '022-4206789',
    },
    {
      name: 'Fresh Fruit Corner - Surabaya',
      address: 'Jl. Tunjungan No. 78, Surabaya',
      lat: -7.2575,
      lng: 112.7521,
      phone: '031-5467890',
    },
    {
      name: 'Kebun Kita Hub - Yogyakarta',
      address: 'Jl. Kaliurang Km 5 No. 18, Sleman, Yogyakarta',
      lat: -7.7569,
      lng: 110.3765,
      phone: '0274-512345',
    },
    {
      name: 'Sentra Buah Tropis - Semarang',
      address: 'Jl. Pemuda No. 102, Semarang Tengah',
      lat: -6.9825,
      lng: 110.4143,
      phone: '024-3548899',
    },
    {
      name: 'Bali Fresh Grocer - Denpasar',
      address: 'Jl. Teuku Umar No. 55, Denpasar',
      lat: -8.6705,
      lng: 115.2126,
      phone: '0361-234567',
    },
  ];

  for (const loc of mapData) {
    const existing = await prisma.resellerMap.findFirst({
      where: { name: loc.name },
    });
    if (!existing) {
      await prisma.resellerMap.create({ data: loc });
    }
  }
  log(`  ✅ ${mapData.length} Reseller Map Locations`);

  // ══ 8. Sample Orders & Order Items (untuk Dashboard, Riwayat, & Review) ══
  const sampleOrders = [
    {
      orderNumber: 'BK-20261201-0001',
      email: 'rina.sari@contoh.id',
      buyerType: 'CONSUMER' as const,
      status: 'DONE' as const,
      voucherCode: 'WELCOME10',
      discountAmount: 19000,
      daysAgo: 18,
      notes: 'Tolong pilih mangga yang siap santap besok.',
      items: [
        { slug: 'mangga-harum-manis', quantity: 2 },
        { slug: 'alpukat-mentega', quantity: 2 },
        { slug: 'pisang-cavendish', quantity: 1 },
      ],
    },
    {
      orderNumber: 'BK-20261205-0002',
      email: 'budi.santoso@contoh.id',
      buyerType: 'RESELLER' as const,
      status: 'DONE' as const,
      voucherCode: 'RESELLER50K',
      discountAmount: 50000,
      daysAgo: 14,
      notes: 'Untuk stok toko akhir pekan, mohon kirim pagi.',
      items: [
        { slug: 'jeruk-pontianak', quantity: 15 },
        { slug: 'pisang-cavendish', quantity: 12 },
        { slug: 'apel-fuji', quantity: 5 },
      ],
    },
    {
      orderNumber: 'BK-20261210-0003',
      email: 'dewi.lestari@contoh.id',
      buyerType: 'CONSUMER' as const,
      status: 'DONE' as const,
      voucherCode: null,
      discountAmount: 0,
      daysAgo: 10,
      notes: 'Untuk acara keluarga di rumah.',
      items: [
        { slug: 'semangka-merah', quantity: 2 },
        { slug: 'melon-rock-jepang', quantity: 1 },
        { slug: 'kelengkeng-pingpong', quantity: 2 },
      ],
    },
    {
      orderNumber: 'BK-20261214-0004',
      email: 'buyer@buahkita.id',
      buyerType: 'CONSUMER' as const,
      status: 'DONE' as const,
      voucherCode: 'PANEN15',
      discountAmount: 40000,
      daysAgo: 7,
      notes: 'Packaging extra aman ya.',
      items: [
        { slug: 'durian-musang-king', quantity: 1 },
        { slug: 'jeruk-mandarin', quantity: 2 },
      ],
    },
    {
      orderNumber: 'BK-20261218-0005',
      email: 'hendra.wijaya@contoh.id',
      buyerType: 'RESELLER' as const,
      status: 'SHIPPED' as const,
      voucherCode: null,
      discountAmount: 0,
      daysAgo: 3,
      notes: 'Kirim via ekspedisi dingin.',
      items: [
        { slug: 'mangga-harum-manis', quantity: 10 },
        { slug: 'nanas-madu-subang', quantity: 12 },
      ],
    },
    {
      orderNumber: 'BK-20261220-0006',
      email: 'buyer@buahkita.id',
      buyerType: 'CONSUMER' as const,
      status: 'PROCESSING' as const,
      voucherCode: null,
      discountAmount: 0,
      daysAgo: 2,
      notes: 'Antar siang setelah jam 13.00.',
      items: [
        { slug: 'apel-fuji', quantity: 2 },
        { slug: 'rambutan-binjai', quantity: 2 },
      ],
    },
    {
      orderNumber: 'BK-20261221-0007',
      email: 'rina.sari@contoh.id',
      buyerType: 'CONSUMER' as const,
      status: 'CONFIRMED' as const,
      voucherCode: null,
      discountAmount: 0,
      daysAgo: 1,
      notes: null,
      items: [
        { slug: 'melon-rock-jepang', quantity: 1 },
        { slug: 'jeruk-pontianak', quantity: 2 },
      ],
    },
    {
      orderNumber: 'BK-20261222-0008',
      email: 'budi.santoso@contoh.id',
      buyerType: 'RESELLER' as const,
      status: 'PENDING' as const,
      voucherCode: null,
      discountAmount: 0,
      daysAgo: 0,
      notes: 'Menunggu konfirmasi transfer bank BCA.',
      items: [
        { slug: 'alpukat-mentega', quantity: 8 },
        { slug: 'jeruk-mandarin', quantity: 6 },
      ],
    },
  ];

  const orderIdByNumber: Record<string, string> = {};
  for (const ord of sampleOrders) {
    const existing = await prisma.order.findUnique({
      where: { orderNumber: ord.orderNumber },
    });
    if (existing) {
      orderIdByNumber[ord.orderNumber] = existing.id;
      continue;
    }

    const user = users[ord.email];
    const buyerRow = buyerUsersData.find((b) => b.email === ord.email);
    const itemsData = ord.items.map((item) => {
      const p = productMap[item.slug];
      const unitPrice =
        ord.buyerType === 'RESELLER' ? p.priceReseller : p.priceConsumer;
      return {
        productId: p.id,
        productName: p.name,
        productImage: p.imageUrl,
        price: unitPrice,
        quantity: item.quantity,
        subtotal: unitPrice * item.quantity,
      };
    });

    const subtotal = itemsData.reduce((sum, i) => sum + i.subtotal, 0);
    const shippingCost = ord.buyerType === 'RESELLER' ? 25000 : 15000;
    const total = Math.max(0, subtotal + shippingCost - ord.discountAmount);
    const createdAt = new Date(Date.now() - ord.daysAgo * 86400000);
    const paidAt =
      ord.status === 'PENDING' ? null : new Date(createdAt.getTime() + 3600000);

    const createdOrder = await prisma.order.create({
      data: {
        orderNumber: ord.orderNumber,
        userId: user.id,
        buyerType: ord.buyerType,
        status: ord.status,
        subtotal,
        shippingCost,
        discountAmount: ord.discountAmount,
        total,
        voucherCode: ord.voucherCode,
        shippingName: buyerRow?.name || user.name,
        shippingPhone: buyerRow?.phone || '081234567890',
        shippingAddress: buyerRow?.address || 'Jakarta Timur',
        notes: ord.notes,
        paidAt,
        createdAt,
        items: { create: itemsData },
      },
    });
    orderIdByNumber[ord.orderNumber] = createdOrder.id;
  }
  log(`  ✅ ${sampleOrders.length} Sample Orders across all statuses`);

  // ══ 9. Sample Reviews (Testimonials & Product Ratings) ══
  const reviewsData = [
    {
      email: 'rina.sari@contoh.id',
      orderNumber: 'BK-20261201-0001',
      slug: 'mangga-harum-manis',
      rating: 5,
      comment:
        'Buah selalu segar dan manis banget! Pengiriman cepat dan packaging rapi pakai foam net. Sudah langganan setahun lebih.',
    },
    {
      email: 'budi.santoso@contoh.id',
      orderNumber: 'BK-20261205-0002',
      slug: 'jeruk-pontianak',
      rating: 5,
      comment:
        'Harga reseller sangat kompetitif, cocok untuk toko buah saya di Bandung. Invoice PDF otomatis sangat membantu pembukuan.',
    },
    {
      email: 'dewi.lestari@contoh.id',
      orderNumber: 'BK-20261210-0003',
      slug: 'semangka-merah',
      rating: 5,
      comment:
        'Semangkanya merah pekat, tanpa biji, dan segar sekali buat acara keluarga. Playground kalender musimnya juga informatif!',
    },
    {
      email: 'buyer@buahkita.id',
      orderNumber: 'BK-20261214-0004',
      slug: 'durian-musang-king',
      rating: 5,
      comment:
        'Musang King-nya creamy banget dan wanginya pas. Dikirim aman tanpa penyok sedikit pun.',
    },
    {
      email: 'rina.sari@contoh.id',
      orderNumber: 'BK-20261201-0001',
      slug: 'alpukat-mentega',
      rating: 4,
      comment:
        'Alpukatnya pulen tanpa serat, dua hari sampai rumah langsung matang sempurna untuk jus pagi.',
    },
    {
      email: 'budi.santoso@contoh.id',
      orderNumber: 'BK-20261205-0002',
      slug: 'pisang-cavendish',
      rating: 5,
      comment:
        'Ukuran sisir seragam, tidak ada memar, pelanggan toko saya langsung suka dan repeat order!',
    },
  ];

  for (const r of reviewsData) {
    const userId = users[r.email].id;
    const productId = productMap[r.slug].id;
    const orderId = orderIdByNumber[r.orderNumber];
    await prisma.review.upsert({
      where: {
        userId_productId_orderId: { userId, productId, orderId },
      },
      update: { rating: r.rating, comment: r.comment },
      create: { userId, productId, orderId, rating: r.rating, comment: r.comment },
    });
  }
  log(`  ✅ ${reviewsData.length} Reviews / Testimonials`);

  // ══ 10. Sample Cart Items for demo buyer ══
  const demoBuyerId = users['buyer@buahkita.id'].id;
  await prisma.cartItem.upsert({
    where: {
      userId_productId: {
        userId: demoBuyerId,
        productId: productMap['mangga-harum-manis'].id,
      },
    },
    update: {},
    create: {
      userId: demoBuyerId,
      productId: productMap['mangga-harum-manis'].id,
      quantity: 2,
    },
  });
  await prisma.cartItem.upsert({
    where: {
      userId_productId: {
        userId: demoBuyerId,
        productId: productMap['pisang-cavendish'].id,
      },
    },
    update: {},
    create: {
      userId: demoBuyerId,
      productId: productMap['pisang-cavendish'].id,
      quantity: 3,
    },
  });
  log('  ✅ 2 Sample Cart Items for buyer@buahkita.id');

  // ══ 11. IoT Devices & Historical Sensor Readings ══
  const iotDevices = [
    {
      id: 'ESP32-APEL-01',
      name: 'Cold Storage Apel #1',
      location: 'Gudang Utama Kramat Jati — Zona A',
      fruitType: 'apel',
      status: 'online',
      fanMode: 'auto',
      coolingFanOn: true,
      exhaustFanOn: false,
    },
    {
      id: 'ESP32-PISANG-01',
      name: 'Ripening Chamber Pisang #1',
      location: 'Gudang Utama Kramat Jati — Zona B',
      fruitType: 'pisang',
      status: 'online',
      fanMode: 'auto',
      coolingFanOn: false,
      exhaustFanOn: true,
    },
  ];

  for (const dev of iotDevices) {
    await prisma.iotDevice.upsert({
      where: { id: dev.id },
      update: { lastSeen: new Date(), status: 'online' },
      create: dev,
    });

    const readingCount = await prisma.sensorReading.count({
      where: { deviceId: dev.id },
    });

    if (readingCount === 0) {
      const now = Date.now();
      const readings = Array.from({ length: 12 }, (_, idx) => {
        const offsetMin = (11 - idx) * 15;
        const ts = new Date(now - offsetMin * 60000);
        if (dev.fruitType === 'apel') {
          return {
            deviceId: dev.id,
            fruitType: 'apel',
            temperatureC: Number((4.1 + (idx % 4) * 0.15).toFixed(1)),
            humidityPct: Number((84.5 + (idx % 3) * 0.4).toFixed(1)),
            gasValue: 112 + (idx % 5) * 4,
            weightGram: 5400 - idx * 5,
            coolingFanOn: true,
            exhaustFanOn: false,
            fanMode: 'auto',
            timestamp: ts,
          };
        }
        return {
          deviceId: dev.id,
          fruitType: 'pisang',
          temperatureC: Number((13.9 + (idx % 3) * 0.2).toFixed(1)),
          humidityPct: Number((87.8 + (idx % 4) * 0.3).toFixed(1)),
          gasValue: 265 + idx * 4,
          weightGram: 4250 - idx * 8,
          coolingFanOn: false,
          exhaustFanOn: true,
          fanMode: 'auto',
          timestamp: ts,
        };
      });
      await prisma.sensorReading.createMany({ data: readings });
    }
  }
  log('  ✅ 2 IoT Devices + 24 Sensor Readings');

  log('\n🎉 Seeding BuahKita selesai!');
  log('📋 Akun Demo:');
  log('   Admin : admin@buahkita.id / admin123');
  log('   Buyer : buyer@buahkita.id / buyer123');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
