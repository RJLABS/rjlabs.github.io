/**
 * Indonesian copy table for Chetree (locale default). Every key must satisfy
 * the shared `Copy` shape defined by `en.ts` (see `./index.ts`), so a missing
 * translation fails `astro check` instead of leaking a language onto a
 * localised page.
 *
 * Anchors are unlocalised (`#produk`); pages run them through `localePath()`
 * from `@utils/locale` when the URL prefix is needed.
 */
export const id = {
  site: {
    description:
      'Chetree menyediakan AWLR, data logger, gateway, dan dashboard IoT untuk monitoring air, sumur pantau, serta aset indoor dan outdoor.',
    descriptionShort: 'Solusi IoT untuk monitoring indoor dan outdoor.',
    ogTitle: 'Chetree | AWLR, Data Logger & Dashboard IoT',
    ogDescription:
      'AWLR, data logger, gateway, dan dashboard IoT untuk monitoring air, sumur pantau, serta aset indoor dan outdoor.',
  },

  layout: {
    skipToContent: 'Lewati ke konten',
    changeLanguage: 'Ganti bahasa',
    toggleNavigation: 'Buka navigasi',
    toggleTheme: 'Ganti tema',
    darkTheme: 'Tema gelap',
    lightTheme: 'Tema terang',
    mainNavigation: 'Navigasi utama',
  },

  nav: {
    labels: {
      home: 'Beranda',
      solusi: 'Solusi',
      produk: 'Produk',
      layanan: 'Layanan',
      proyek: 'Proyek',
      blog: 'Blog',
      tentang: 'Tentang',
      kontak: 'Kontak',
    },
    cta: 'Hubungi Kami',
    primaryCta: 'Konsultasi Gratis',
    topbar: {
      tagline: 'Solusi IoT & telemetri terintegrasi',
      secondary: 'Dirancang untuk kebutuhan monitoring Indonesia',
    },
  },

  /** Judul + description untuk <head> tiap halaman non-beranda. */
  pages: {
    produk: {
      title: 'Produk AWLR & Data Logger',
      description:
        'AWLR, data logger, gateway, dan dashboard IoT Chetree untuk monitoring air, sumur pantau, serta aset indoor dan outdoor.',
    },
    proyek: {
      title: 'Contoh Penerapan',
      description:
        'Contoh skenario penerapan sistem IoT Chetree untuk pemantauan air, sumur, dan aset indoor maupun outdoor.',
    },
    blog: {
      title: 'Blog',
      description:
        'Panduan seputar IoT monitoring, telemetri, data logger, gateway, dan dashboard untuk merancang sistem yang tepat.',
    },
    layanan: {
      title: 'Layanan AWLR & IoT Telemetry',
      description:
        'Instalasi AWLR, integrasi IoT telemetry, dashboard IoT, maintenance, dan custom untuk kebutuhan monitoring di Indonesia.',
    },
    tentang: {
      title: 'Tentang',
      description:
        'Chetree, brand CV Cipta Reka Otomasi di Muntilan, Magelang: solusi AWLR dan IoT monitoring end-to-end.',
    },
    kontak: {
      title: 'Kontak',
      description:
        'Hubungi Chetree untuk konsultasi AWLR, data logger, IoT telemetry, atau dashboard IoT via WhatsApp, email, atau form.',
    },
    solusi: {
      title: 'Solusi IoT Monitoring',
      description:
        'Solusi Chetree untuk pemantauan air, data logging, konektivitas, dashboard terpusat, dan integrasi sistem IoT.',
    },
  },

  serviceArea: {
    title: 'Area Layanan',
    metaTitle: 'Area Layanan AWLR & IoT',
    metaDescription:
      'Area layanan Chetree untuk AWLR, data logger, dashboard IoT, dan sumur pantau di Jakarta, Yogyakarta, Surabaya, dan kota besar Indonesia.',
    eyebrow: 'AREA LAYANAN',
    heading:
      'AWLR, Data Logger, dan Dashboard IoT untuk Kota Besar di Indonesia',
    intro:
      'Chetree berbasis di Muntilan, Magelang, dan melayani pengadaan, instalasi, serta integrasi sistem monitoring ke Jakarta, Yogyakarta (Jogja), Surabaya, Batam, Padang, Bali, Kalimantan, dan kota besar lain di Indonesia. Fokus kami: AWLR, data logger, IoT telemetry, dashboard IoT, dan sumur pantau.',
    serviceType: 'AWLR, data logger, IoT telemetry, dan dashboard IoT',
    servicesTitle: 'Cakupan layanan',
    services: [
      'Pengadaan dan instalasi AWLR',
      'Data logger dan sensor untuk sumur pantau',
      'Integrasi IoT telemetry dan gateway',
      'Dashboard IoT dan monitoring jarak jauh',
      'Maintenance dan improvement sistem',
    ],
    regions: [
      {
        title: 'AWLR Jakarta & Jabodetabek',
        body: 'Untuk kebutuhan monitoring sungai, sumur pantau, dan aset indoor/outdoor di kawasan padat, Chetree menyiapkan perangkat, koordinasi instalasi, dan integrasi data ke dashboard IoT.',
      },
      {
        title: 'AWLR Yogyakarta (Jogja), Magelang & Jawa Tengah',
        body: 'Berbasis di Muntilan, Magelang, tim Chetree melayani survei, instalasi AWLR, pemasangan data logger, dan maintenance untuk proyek di Yogyakarta (Jogja), Semarang, Solo, dan kota lain di Jawa Tengah.',
      },
      {
        title: 'AWLR Surabaya, Malang & Jawa Timur',
        body: 'Pengadaan dan integrasi IoT telemetry untuk monitoring debit, tinggi muka air, dan kondisi aset di Surabaya, Malang, dan kota lain di Jawa Timur. Jadwal instalasi dikoordinasikan sesuai lokasi proyek.',
      },
      {
        title: 'AWLR Bandung, Bogor & Jawa Barat',
        body: 'Chetree melayani pemasangan data logger, sensor, dan dashboard IoT untuk kebutuhan monitoring di Bandung, Bogor, Bekasi, dan kota lain di Jawa Barat.',
      },
      {
        title: 'AWLR Batam, Padang, Medan & Sumatera',
        body: 'Untuk proyek di Batam, Padang, Medan, Pekanbaru, dan Palembang, perangkat AWLR dan data logger disiapkan dari Magelang lalu instalasi dikoordinasikan dengan tim di lokasi.',
      },
      {
        title: 'AWLR Balikpapan, Samarinda, Banjarmasin & Kalimantan',
        body: 'Monitoring sungai, sumur pantau, dan aset industri di Kalimantan dapat dipantau lewat dashboard IoT. Pengiriman perangkat dan commissioning dikoordinasikan untuk lokasi di Balikpapan, Samarinda, Banjarmasin, dan Pontianak.',
      },
      {
        title: 'AWLR Denpasar, Bali & Nusa Tenggara',
        body: 'Chetree melayani kebutuhan AWLR, data logger, dan IoT telemetry untuk Denpasar, Bali, Mataram, dan kota lain di Nusa Tenggara dengan monitoring jarak jauh melalui dashboard.',
      },
      {
        title: 'AWLR Makassar, Manado & Indonesia Timur',
        body: 'Untuk Sulawesi, Maluku, dan Papua, sistem monitoring dirancang agar data dari lokasi terpencil tetap terkirim ke dashboard IoT dan dapat dipantau dari mana saja.',
      },
    ],
    coverageTitle: 'Kota & wilayah yang kami layani',
    cities: [
      'Jakarta',
      'Bogor',
      'Depok',
      'Tangerang',
      'Bekasi',
      'Bandung',
      'Semarang',
      'Solo',
      'Yogyakarta',
      'Magelang',
      'Surabaya',
      'Malang',
      'Denpasar',
      'Mataram',
      'Medan',
      'Padang',
      'Pekanbaru',
      'Palembang',
      'Batam',
      'Bandar Lampung',
      'Banda Aceh',
      'Banjarmasin',
      'Balikpapan',
      'Samarinda',
      'Pontianak',
      'Makassar',
      'Manado',
      'Palu',
      'Kendari',
      'Ambon',
      'Jayapura',
      'Kupang',
    ],
    areas: [
      'Jawa',
      'Sumatera',
      'Kalimantan',
      'Sulawesi',
      'Bali & Nusa Tenggara',
      'Maluku & Papua',
    ],
    faqTitle: 'Pertanyaan umum',
    faq: [
      {
        question:
          'Apakah Chetree melayani instalasi AWLR di Jakarta dan Jogja?',
        answer:
          'Ya. Chetree melayani pengadaan, instalasi, dan integrasi AWLR untuk Jakarta, Yogyakarta (Jogja), dan kota besar lain di Indonesia. Survei dan jadwal instalasi dikoordinasikan sebelum pekerjaan dimulai.',
      },
      {
        question: 'Apakah Chetree melayani proyek AWLR di Kalimantan dan Bali?',
        answer:
          'Ya. Chetree melayani proyek AWLR, data logger, dan dashboard IoT di Kalimantan, Bali, Sumatera, Sulawesi, serta kota besar lain di Indonesia. Pengiriman perangkat dan jadwal instalasi dikoordinasikan dengan tim di lokasi.',
      },
      {
        question: 'Apakah data logger bisa dipakai untuk sumur pantau?',
        answer:
          'Bisa. Data logger dapat dipasangkan dengan sensor yang sesuai untuk kebutuhan sumur pantau, lalu data dikirim ke dashboard IoT untuk dipantau dari jarak jauh.',
      },
      {
        question: 'Apakah data bisa dipantau dari luar kota?',
        answer:
          'Ya. Data dari lokasi dikirim ke server dan dapat dilihat melalui dashboard online, sehingga tim Anda tidak perlu melakukan pencatatan manual di lokasi.',
      },
      {
        question: 'Apakah bisa integrasi dengan sistem yang sudah ada?',
        answer:
          'Chetree menyediakan layanan integrasi sistem IoT. Kebutuhan integrasi dibahas setelah kami memahami perangkat, protokol, dan alur data yang sudah berjalan.',
      },
      {
        question: 'Bagaimana memulai proyek di kota saya?',
        answer:
          'Hubungi tim Chetree melalui WhatsApp atau email. Ceritakan lokasi, jenis pengukuran, dan kebutuhan monitoring Anda; kami akan membantu menentukan langkah berikutnya.',
      },
    ],
    ctaTitle: 'Butuh sistem monitoring di kota Anda?',
    ctaBody:
      'Ceritakan kebutuhan AWLR, data logger, atau dashboard IoT Anda. Tim Chetree akan membantu merancang solusinya.',
    cta: 'Konsultasi via WhatsApp',
  },

  /** Band penutup di beranda, mengarahkan ke halaman lain. */
  homeCta: {
    title: 'Siap memantau tanpa rekaman manual?',
    desc: 'Pelajari produk dan layanan kami, atau bicara langsung dengan tim Chetree tentang kebutuhan monitoring Anda.',
    cta: 'Hubungi Kami',
    alt: 'Lihat Produk',
  },

  footer: {
    description: 'Solusi IoT untuk monitoring indoor dan outdoor.',
    navTitle: 'Navigasi',
    contactTitle: 'Kontak',
    solutionsTitle: 'Solusi',
    companyTitle: 'Perusahaan',
    follow: 'Ikuti Kami',
    copyright: (year: number) =>
      `© ${year} CV Cipta Reka Otomasi. Brand: Chetree.`,
  },

  whatsapp: {
    general:
      'Halo Chetree, saya ingin konsultasi mengenai solusi IoT monitoring.',
    product: (name: string) =>
      `Halo Chetree, saya tertarik dengan ${name}. Boleh minta informasi dan penawarannya?`,
  },

  hero: {
    eyebrow: 'INTEGRATED SMART SOLUTION',
    title:
      'AWLR, Data Logger, dan Dashboard IoT dalam Satu Solusi Terintegrasi.',
    sub: 'Chetree menyediakan AWLR, data logger, IoT telemetry, gateway, dan dashboard IoT untuk monitoring sungai, sumur pantau, serta aset indoor/outdoor, lengkap dengan instalasi dan dukungan teknis dari Muntilan, Magelang untuk proyek di Jakarta, Yogyakarta, dan kota besar lain di Indonesia.',
    ctaPrimary: 'Konsultasi via WhatsApp',
    ctaSecondary: 'Lihat Produk',
    strip: [
      'Perangkat',
      'Konektivitas',
      'Dashboard',
      'Instalasi',
      'Maintenance',
    ],
    flow: ['Sensor', 'Gateway', 'Cloud', 'Dashboard'],
    /** Diagram alur perangkat ke dashboard. */
    diagramAlt:
      'Diagram sederhana alur Chetree: sensor mengirim data ke data logger, lewat gateway, menuju server dan dashboard online.',
    /** Carousel slides di hero. `key` dipetakan ke import di HeroCarousel. */
    slides: [
      {
        key: 'monitorDashboard',
        alt: 'Screenshot dashboard monitoring Chetree: grafik dan riwayat data sensor.',
      },
      {
        key: 'pumpingTest',
        alt: 'Foto pengujian pompa (pumping test) di lokasi proyek.',
      },
      {
        key: 'mainDashboard',
        alt: 'Screenshot dashboard utama Chetree: ringkasan status perangkat dan data monitoring.',
      },
      {
        key: 'loginPage',
        alt: 'Halaman login dashboard online Chetree.',
      },
      {
        key: 'flow',
        alt: 'Diagram sederhana alur Chetree: dari sensor, data logger, gateway, hingga server dan dashboard.',
      },
    ],
    controls: {
      prev: 'Slide sebelumnya',
      next: 'Slide berikutnya',
      slideOf: (current: number, total: number) =>
        `Ke slide ${current} dari ${total}`,
      slidePosition: (current: number, total: number) =>
        `${current} dari ${total}`,
      stop: 'Hentikan slideshow',
      start: 'Jalankan slideshow',
    },
  },

  problem: {
    title: 'Monitoring manual itu lambat, mahal, dan berisiko.',
    problems: [
      {
        title: 'Data terlambat',
        desc: 'Pencatatan manual tiba lambat dan keputusan pun tertunda.',
      },
      {
        title: 'Lokasi sulit dijangkau',
        desc: 'Lokasi terpencil atau berisiko — area terbuka, ruang mesin, panel — mahal waktu dan biaya hanya untuk membaca satu angka.',
      },
      {
        title: 'Data tersebar',
        desc: 'Catatan tercecer di buku dan spreadsheet; analisis dan pertanggungjawaban jadi sulit.',
      },
    ],
    transition: 'Chetree mengubahnya menjadi satu sistem yang otomatis.',
    solutions: [
      {
        title: 'Otomatis',
        desc: 'Sensor mengirim data langsung ke server, tanpa jeda.',
      },
      {
        title: 'Terpusat',
        desc: 'Semua perangkat dan semua datanya dalam satu dashboard.',
      },
      {
        title: 'Terpantau',
        desc: 'Status perangkat dan riwayat data bisa diakses kapan saja.',
      },
    ],
  },

  products: {
    title: 'Produk Siap Pakai',
    sub: 'Perangkat dan platform yang saling terhubung, dirancang bekerja sebagai satu sistem.',
    ask: 'Tanya Produk Ini',
    items: [
      {
        icon: 'database',
        name: 'Data Logger',
        desc: 'Merekam data sensor secara berkala dan menyimpannya dengan aman, siap dikirim ke server.',
      },
      {
        icon: 'waves',
        name: 'AWLR IoT Telemetry',
        desc: 'Pemantauan tinggi muka air otomatis dengan pengiriman data jarak jauh, cocok untuk sungai, bendung, dan saluran irigasi.',
      },
      {
        icon: 'router',
        name: 'Gateway',
        desc: 'Penghubung perangkat di lokasi ke jaringan dan server, menjadi jembatan data yang andal.',
      },
      {
        icon: 'dashboard',
        name: 'Device Management & Online Dashboard',
        desc: 'Pantau status perangkat, kelola konfigurasi, dan lihat data real-time serta riwayat lewat browser.',
      },
    ],
  },

  productDetail: {
    features: 'Fitur utama',
    useCases: 'Cocok untuk',
    howItWorks: 'Cara kerja',
    specs: 'Spesifikasi teknis',
    customSpecsTitle: 'Spesifikasi menyesuaikan kebutuhan',
    customSpecsBody:
      'Konfigurasi sensor, konektivitas, dan interval pencatatan disesuaikan dengan kondisi lokasi dan kebutuhan proyek Anda. Hubungi kami untuk mendapatkan rincian teknis dan penawaran.',
    faqTitle: 'Pertanyaan umum',
    relatedReading: 'Baca juga',
    relatedSolutions: 'Solusi terkait',
    priceLabel: 'Harga',
    priceValue: 'Rp 1',
    priceNote: 'Harga sesuai penawaran — hubungi kami untuk quotation.',
    requestQuote: 'Minta Penawaran',
    back: 'Kembali ke Produk',
    related: 'Produk lain',
  },

  projectDetail: {
    back: 'Kembali ke Proyek',
    challenge: 'Tantangan',
    solution: 'Solusi',
    result: 'Hasil',
    relatedProducts: 'Produk terkait',
  },

  blog: {
    readMore: 'Baca selengkapnya',
    publishedOn: 'Dipublikasikan',
    tags: 'Tag',
    empty: 'Belum ada artikel.',
    back: 'Kembali ke Blog',
    related: 'Artikel terkait',
  },

  services: {
    title: 'Lebih dari Sekadar Perangkat',
    sub: 'Kami menangani seluruh siklus proyek IoT Anda.',
    items: [
      {
        icon: 'workflow',
        name: 'Integrasi Sistem IoT',
        desc: 'Telemetri, data logging, dan server manajemen IoT yang terhubung dengan sistem Anda.',
      },
      {
        icon: 'hammer',
        name: 'Instalasi Baru',
        desc: 'Survei, pemasangan, dan commissioning perangkat di lokasi.',
      },
      {
        icon: 'wrench',
        name: 'Maintenance',
        desc: 'Perawatan berkala dan perbaikan agar sistem tetap andal.',
      },
      {
        icon: 'sparkles',
        name: 'Improvement & Custom',
        desc: 'Peningkatan sistem lama dan pengembangan fitur sesuai kebutuhan spesifik.',
      },
    ],
  },

  how: {
    title: 'Dari Sensor ke Keputusan, dalam Satu Alur',
    flow: ['Sensor', 'Data Logger', 'Gateway', 'Server & Dashboard'],
    diagramAlt:
      'Diagram alur sistem Chetree: Sensor, Data Logger, Gateway, lalu Server dan Dashboard.',
    steps: [
      {
        title: 'Konsultasi',
        desc: 'Kami pahami kebutuhan dan kondisi lokasi Anda.',
      },
      {
        title: 'Survei & Desain',
        desc: 'Kami rancang solusi dan rencana instalasi.',
      },
      {
        title: 'Instalasi & Integrasi',
        desc: 'Kami pasang, hubungkan ke dashboard, dan uji end-to-end.',
      },
      {
        title: 'Monitoring & Dukungan',
        desc: 'Sistem berjalan; kami tetap siap membantu maintenance dan pengembangan.',
      },
    ],
  },

  why: {
    title: 'Mengapa Chetree',
    items: [
      {
        title: 'Solusi end-to-end',
        desc: 'Perangkat, jaringan, dashboard, dan instalasi dari satu tim.',
      },
      {
        title: 'Bisa disesuaikan',
        desc: 'Integrasi dan fitur custom untuk sistem indoor maupun outdoor.',
      },
      {
        title: 'Dukungan lokal',
        desc: 'Tim di Magelang, respons cepat, paham kondisi lokasi Anda.',
      },
      {
        title: 'Produk siap pakai',
        desc: 'Perangkat dan platform kami tersedia sekarang dan siap diimplementasikan.',
      },
    ],
  },

  about: {
    title: 'Tentang Chetree',
    body: [
      'Chetree adalah brand dari CV Cipta Reka Otomasi, berbasis di Muntilan, Magelang. Kami membantu perusahaan dan instansi memantau aset dan lingkungan mereka melalui teknologi IoT yang praktis, andal, dan mudah dikelola.',
      'Misi kami sederhana: membuat data monitoring mudah diakses dan bisa dipercaya.',
    ],
  },

  clients: {
    title: 'Kebutuhan monitoring yang kami layani',
    sub: 'Sistem disusun mengikuti kebutuhan pengukuran dan kondisi lokasi.',
    items: [
      'Muka air & AWLR',
      'Sumur pantau',
      'Aset indoor & outdoor',
      'Telemetri & gateway',
      'Dashboard & maintenance',
    ],
  },

  productOverview: {
    title: 'Perangkat & Platform',
    sub: 'Ringkasan produk kami; detail lengkap ada di halaman Produk.',
    more: 'Lihat Semua Produk',
  },

  featuresGeneral: {
    title: 'Satu Dashboard untuk Semua Lokasi',
    sub: 'Semua perangkat di lokasi terhubung ke satu dashboard online — status, data, dan konfigurasi bisa Anda buka dari mana saja.',
    imageAlt:
      'Sensor tekanan Chetree terpasang pada instalasi, bagian dari sistem monitoring.',
    items: [
      {
        icon: 'activity',
        heading: 'Data real-time',
        content:
          'Status perangkat dan pembacaan sensor tampil seketika di dashboard.',
      },
      {
        icon: 'history',
        heading: 'Riwayat & grafik',
        content:
          'Data historis tersimpan dan bisa ditelusuri untuk analisis dan pelaporan.',
      },
      {
        icon: 'settings',
        heading: 'Manajemen perangkat',
        content:
          'Kelola status dan konfigurasi seluruh perangkat terpasang dari satu tempat.',
      },
      {
        icon: 'monitor',
        heading: 'Akses via browser',
        content:
          'Tidak perlu software khusus — cukup browser di komputer maupun ponsel.',
      },
    ],
  },

  testimonials: {
    title: 'Komitmen Kami',
    sub: 'Prinsip yang kami pegang dalam setiap pekerjaan.',
    items: [
      {
        title: 'Lingkup yang jelas',
        desc: 'Kebutuhan, batasan, dan langkah kerja disepakati sebelum instalasi.',
      },
      {
        title: 'Data yang terdokumentasi',
        desc: 'Pengukuran tersimpan dan dapat ditelusuri untuk evaluasi.',
      },
      {
        title: 'Dukungan setelah instalasi',
        desc: 'Maintenance dan penyesuaian sistem tetap kami dampingi.',
      },
    ],
  },

  servicesIntro: {
    cta: 'Diskusikan Kebutuhan Anda',
  },

  /** Blok bergantian (gambar + teks) di halaman Layanan. */
  serviceArticles: [
    {
      title: 'Integrasi Sistem IoT',
      sub: 'Kami rangkai telemetri, data logging, dan server manajemen IoT menjadi satu sistem yang terhubung dengan operasional Anda — dari sensor di lokasi hingga dashboard yang bisa Anda buka kapan saja.',
      imageAlt:
        'Ilustrasi integrasi sistem monitoring dari sensor hingga dashboard.',
      cta: 'Tanya Layanan Ini',
    },
    {
      title: 'Instalasi Baru',
      sub: 'Mulai dari survei lokasi, perancangan solusi, pemasangan perangkat, sampai commissioning dan pengujian end-to-end — agar sistem berjalan sesuai desain sejak hari pertama.',
      imageAlt: 'Ilustrasi instalasi perangkat monitoring di lokasi.',
      cta: 'Tanya Layanan Ini',
    },
    {
      title: 'Maintenance',
      sub: 'Perawatan berkala dan penanganan kendala agar perangkat dan koneksinya tetap andal — bukan menunggu rusak lalu panik.',
      imageAlt: 'Ilustrasi perawatan perangkat monitoring.',
      cta: 'Tanya Layanan Ini',
    },
    {
      title: 'Improvement & Custom',
      sub: 'Peningkatan sistem lama, penambahan fitur, dan pengembangan sesuai kebutuhan spesifik lokasi Anda — indoor maupun outdoor.',
      imageAlt: 'Ilustrasi pengembangan sistem monitoring.',
      cta: 'Tanya Layanan Ini',
    },
  ],

  /** Statistik halaman Layanan — angka konservatif skala UMKM. */
  stats: {
    title: 'Kerja yang Terukur',
    sub: 'Ringkasan pengalaman dan cakupan layanan kami.',
    mainStat: {
      stat: '5+',
      description: 'titik monitoring terpasang',
    },
    items: [
      { stat: '3+', description: 'lokasi indoor & outdoor' },
      { stat: '5+', description: 'perangkat aktif dipantau' },
      { stat: '2+', description: 'tahun pengalaman tim' },
    ],
  },

  home: {
    dashboard: {
      brand: 'CHETREE',
      selector: 'Water Monitoring',
      realtime: 'Realtime · 1 menit terakhir',
      edit: 'Edit mode',
      sensors: 'Sensors',
      sensorName: 'Sensor name',
      active: 'Active',
      temperature: 'Temperature',
      battery: 'Batt',
      rssi: 'RSSI',
      alarms: 'Alarms',
      noAlarms: 'Tidak ada alarm',
      alarmMessage: 'Level air melewati ambang warning',
      deviceStatus: 'Device status',
      activeValue: 'ACTIVE',
      batteryLevel: 'Battery level',
      uptime: 'Uptime',
      alarmStatus: 'Alarm status',
      warningHigh: 'WARNING — LEVEL HIGH',
      waterLevel: 'Water level',
      currentLevel: 'Current level',
      alarmThresholds: 'Alarm thresholds',
      warning: 'Warning',
      danger: 'Danger',
      save: 'Save thresholds',
      riverStation: 'River station',
      levelIndicator: 'Level indicator',
      timeSeries: 'Time series',
      seriesName: 'Muka air',
      mapLevel: 'Level',
      mapBattery: 'Battery',
      mapDetails: 'Sensor details',
      selectorOverview: 'All Sites',
      activeDevices: 'Active devices',
      dataPoints: 'Data points',
      siteOverview: 'Site overview',
      lastSeen: 'Last seen',
      alarmsToday: 'Alarms today',
      dataPerDay: 'Data points / day',
      online: 'Online',
      lowBattery: 'Battery below threshold',
      pause: 'Jeda animasi',
      resume: 'Jalankan animasi',
      rangeLabel: 'Rentang data',
    },
    solutions: {
      eyebrow: 'SOLUSI',
      title: 'Lima Pilar Solusi untuk Kebutuhan Monitoring Anda',
      sub: 'Dari pemantauan air hingga dashboard terpusat — setiap pilar dibangun dari perangkat, konektivitas, dan layanan yang saling terhubung.',
      explore: 'Eksplorasi',
      all: 'Lihat Semua Solusi',
    },
    platform: {
      eyebrow: 'PLATFORM MONITORING',
      title: 'Satu Layar untuk Semua Aset Anda',
      sub: 'Status perangkat, data terkini, dan riwayat pengukuran dari seluruh lokasi hadir dalam satu dashboard online.',
      cta: 'Lihat Detail Platform',
      note: 'Interaktif IoT dashboard by Chetree.',
      live: 'LIVE',
      metrics: [
        { label: 'Perangkat', value: '--' },
        { label: 'Data points', value: '--' },
        { label: 'Uptime', value: '--' },
        { label: 'Alerts', value: '--' },
      ],
    },
    projects: {
      title: 'Contoh Penerapan untuk Berbagai Kebutuhan',
      sub: 'Skenario penerapan sistem Chetree pada kebutuhan monitoring air, sumur, dan aset.',
      all: 'Lihat Semua Contoh',
      empty: 'Contoh penerapan akan ditampilkan di sini.',
    },
    services: {
      title: 'Kami Tidak Berhenti Setelah Perangkat Terpasang.',
      sub: 'Dukungan menyeluruh dari rancangan awal hingga pemeliharaan jangka panjang.',
      cta: 'Tanya Layanan Ini',
    },
    blog: {
      title: 'Wawasan Terbaru',
      sub: 'Panduan dan catatan teknis seputar IoT monitoring, telemetri, dan dashboard.',
      all: 'Baca Semua Wawasan',
    },
  },

  contact: {
    title: 'Siap Memantau Sistem Anda?',
    sub: 'Ceritakan kebutuhan Anda. Tim kami akan membantu merancang solusi yang tepat.',
    waBtn: 'Chat WhatsApp',
    emailBtn: 'Kirim Email',
    emailSubject: 'Konsultasi via chetree.com',
    formTitle: 'Atau isi form berikut',
    form: {
      name: 'Nama',
      namePlaceholder: 'Nama Anda',
      nameInvalid: 'Masukkan nama Anda (minimal 2 karakter)',
      email: 'Email',
      emailPlaceholder: 'anda@perusahaan.com',
      emailInvalid: 'Masukkan alamat email yang valid',
      whatsapp: 'Nomor WhatsApp',
      whatsappPlaceholder: 'cth. +62 812 3456 7890',
      whatsappOptional: 'opsional',
      company: 'Perusahaan / Instansi',
      companyPlaceholder: 'Nama perusahaan atau instansi',
      companyOptional: 'opsional',
      interest: 'Kebutuhan',
      interestPlaceholder: 'Apa yang Anda butuhkan?',
      interestOptional: 'opsional',
      message: 'Pesan',
      messagePlaceholder:
        'Ceritakan singkat kebutuhan Anda: apa yang dipantau, di mana, dan berapa lokasi.',
      messageInvalid: 'Tulis singkat apa yang Anda butuhkan',
      send: 'Kirim Pesan',
      sending: 'Mengirim…',
    },
    interests: {
      logger: 'Data Logger',
      awlr: 'AWLR IoT Telemetry',
      gateway: 'Gateway',
      dashboard: 'Device Management & Online Dashboard',
      integrasi: 'Integrasi Custom',
      other: 'Lainnya',
    },
    status: {
      success:
        'Terima kasih! Pesan Anda sudah kami terima dan akan kami balas secepatnya.',
      fail: 'Maaf, pesan belum terkirim. Silakan coba lagi atau hubungi kami via WhatsApp.',
    },
    info: {
      title: 'Kontak',
      email: 'Email',
      whatsapp: 'WhatsApp',
      address: 'Alamat',
      maps: 'Buka di Google Maps',
      visitNote: 'Jadwal kunjungan dikonfirmasi via WhatsApp.',
    },
  },

  notFound: {
    title: 'Halaman Tidak Ditemukan',
    subTitle: 'Halaman yang Anda cari tidak ada.',
    content:
      'Tautan mungkin sudah kedaluwarsa atau salah ketik. Dari halaman utama Anda bisa mengakses semua produk dan layanan.',
    goHome: 'Kembali ke Beranda',
  },
};
