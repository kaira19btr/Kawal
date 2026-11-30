import {
  ApprovalQueueItem,
  BimbelPartner,
  ConsortiumFinding,
  DecisionLog,
  MonitoringIndicator,
  ParticipantRecord,
  PTNProfile,
  PTNRapor,
  ReportCategory,
  ReportItem,
  ReportStatus,
  RoadmapStage,
  RoleProfile,
  SystemOperator,
  TriageRoute,
  UserRole,
} from '../types';

export const POLICY_STATS = {
  totalKursi2026: 638278,
  kursiMandiri2026: 186164,
  persenMandiri2026: 29.2,
  pendaftarSnbt2026: 871496,
  diterimaSnbt2026: 256369,
  persenDiterimaSnbt2026: 29.42,
  ptnUjiCobaCount: 5,
  targetAfirmasiMin: 20, // Pasal 7 Permendiktisaintek 3/2026
  slaTriaseHariKerja: 5, // Pasal 8B Permendikbudristek 62/2023 & desain P4 KAWAL
  ambangGabungPitaUU27: 5, // UU 27/2022 Pelindungan Data Pribadi
};

export const ROOT_PROBLEMS = [
  {
    code: 'R1',
    actor: 'Pengambil Keputusan',
    title: 'Diskresi Tidak Terlacak',
    whySeparated: 'Penyimpangan dibuat di dalam sistem PTN',
    evidence:
      'Kajian KPK atas 13 PTN menemukan kelulusan terpusat pada rektor dan dipengaruhi besaran sumbangan; Pasal 32 ayat (5) Permendiktisaintek 3/2026 belum mewajibkan standar sistem maupun jejak keputusan.',
    pillar: 'P1 · Kunci Diskresi',
  },
  {
    code: 'R2',
    actor: 'Peserta & Publik',
    title: 'Asimetri Informasi',
    whySeparated: 'Data ada, tetapi tidak dapat diuji dari luar',
    evidence:
      'Pasal 32 ayat (6) hanya mewajibkan penyampaian jumlah peserta lulus, sisa kuota, masa sanggah, dan kanal laporan. Skor dan peringkat tidak dibuka sehingga peserta yang ditolak tidak dapat menguji posisinya.',
    pillar: 'P2 · Auditabilitas Hasil',
  },
  {
    code: 'R3',
    actor: 'Korban & Saksi',
    title: 'Informasi Tidak Masuk',
    whySeparated: 'Pihak yang mengetahui transaksi memilih diam',
    evidence:
      'Pasal 40 hanya membuka laporan 5 hari kerja setelah pengumuman dengan kewajiban bukti, padahal permintaan uang terjadi sebelum pengumuman. Tidak ada kejelasan beda perlakuan pelapor pemerasan vs suap kolusif.',
    pillar: 'P4 · Aman Melapor',
  },
  {
    code: 'R4',
    actor: 'Pengawas',
    title: 'Tidak Ada Konsekuensi',
    whySeparated: 'Informasi masuk, tetapi tidak ditindaklanjuti',
    evidence:
      'Pasal 42–43 menugaskan Itjen dan SPI dengan sanksi terbatas pada pembatalan keputusan. Surat Edaran KPK 7/2022 dan 9/2023 tidak mengikat sehingga pelanggaran baru terungkap saat operasi tangkap tangan.',
    pillar: 'P3 · Wadah Pengawasan Publik & Pengunci',
  },
  {
    code: 'R5',
    actor: 'Pasar & Masyarakat',
    title: 'Pasar Perantara & Norma',
    whySeparated: 'Transaksi ditawarkan di luar kampus',
    evidence:
      'Perantara swasta dan pengepul luar kampus menurunkan biaya moral suap (Drugov dkk., 2014), perantara palsu menjual janji kosong (Bayar, 2014), dan IPI resmi yang tinggi membuat pungutan ilegal tampak wajar.',
    pillar: 'P5 · Lawan Pasar Perantara',
  },
];

export const POLICY_TIMELINE_TABLE1 = [
  {
    tahun: '2022',
    respons: 'SE KPK 7/2022; Permendikbudristek 48/2022',
    diwajibkan: 'Rencana penerimaan mandiri dengan indikator jelas; pengumuman kuota, biaya, dan metode',
    perkara: 'Suap seleksi mandiri Unila; rektor divonis 10 tahun (Mei 2023) & pemberi suap 16 bulan',
  },
  {
    tahun: '2023',
    respons: 'Kajian KPK atas 13 PTN; SE KPK 9/2023; Permendikbudristek 62/2023',
    diwajibkan: 'Pengumuman kuota per program studi, kriteria, dan afirmasi sebelum seleksi; kanal pengaduan; tindak lanjut laporan paling lambat 5 hari kerja (Pasal 8B)',
    perkara: '–',
  },
  {
    tahun: '2026',
    respons: 'Permendiktisaintek 3/2026 (berlaku 19 Februari)',
    diwajibkan: 'Prinsip larangan KKN; afirmasi minimal 20% (Pasal 7); batas porsi pengecualian pra-seleksi (Pasal 32 ayat 3); partisipasi masyarakat; laporan 5 hari kerja pasca pengumuman (Pasal 40)',
    perkara: 'Agustus: OTT KPK menetapkan 6 tersangka di sebuah PTN Jawa Tengah (tahap penyidikan; dugaan Rp650 jt kedokteran & Rp1,12 M pengepul guru, 73 kuota)',
  },
];

export const POLICY_OPTIONS_TABLE3 = [
  {
    opsi: 'A. Status quo & surat edaran',
    akarDitutup: 'Sebagian R2',
    kelemahan: 'Terbukti tidak mencegah perkara 2026 karena bekerja hanya di depan pengumuman.',
    dipilih: false,
  },
  {
    opsi: 'B. Menghapus jalur mandiri (usulan anggota Komisi X DPR)',
    akarDitutup: 'R1 di jalur mandiri',
    kelemahan: '186.164 kursi harus dialihkan; afirmasi tetap butuh keputusan manusia di jalur lain; perantara palsu tetap dapat menjual janji.',
    dipilih: false,
  },
  {
    opsi: 'C. Membuka skor saja',
    akarDitutup: 'R2',
    kelemahan: 'Tanpa kanal aman dan konsekuensi, data jarang ditindaklanjuti (Olken, 2007).',
    dipilih: false,
  },
  {
    opsi: 'D. KAWAL (Siklus Akuntabilitas 5 Pilar + Pengunci)',
    akarDitutup: 'R1–R5 lengkap',
    kelemahan: 'Membutuhkan koordinasi antarlembaga dan biaya sistem, sehingga perlu diuji coba di 3–5 PTN lebih dulu. Bila gagal uji coba, Opsi B lebih kuat dasarnya.',
    dipilih: true,
  },
];

export const ROLE_PROFILES: RoleProfile[] = [
  {
    role: 'panitia_ptn',
    title: 'Panitia Seleksi PTN',
    shortLabel: 'Panitia PTN',
    actorName: 'Dr. Hendra Kusuma, M.Si. (Fiktif)',
    institution: 'Universitas Cendekia Nusantara (PTN Uji Coba 01)',
    region: 'Bandung, Jawa Barat',
    email: 'panitia@kawal.demo',
    pin: '1234',
    description: 'Mengelola pengumuman pra-seleksi, penilaian anonim bersekat sumbangan, penerbitan sidik digital SHA-256, dan log pengecualian berkategori.',
    badgeColor: '#2563eb',
    allowedModules: [
      'pra_seleksi',
      'lawan_perantara',
      'lapor_aman',
      'kunci_diskresi',
      'hash_simulator',
      'auditabilitas',
      'pengawasan_publik',
      'monev',
      'privasi_data',
    ],
    defaultModule: 'kunci_diskresi',
  },
  {
    role: 'kemdiktisaintek',
    title: 'Kemdiktisaintek',
    shortLabel: 'Kemdiktisaintek',
    actorName: 'Rina Puspitasari, S.T., M.P.P. (Fiktif)',
    institution: 'Direktorat Pembelajaran & Kemahasiswaan (Simulasi)',
    region: 'Nasional — Jakarta',
    email: 'kemdik@kawal.demo',
    pin: '1234',
    description: 'Memantau Skor Risiko Integritas Seleksi 4 sinyal nasional, mengurutkan prioritas pemeriksaan PTN, dan mengelola kebijakan kuota mandiri bersyarat 2028.',
    badgeColor: '#0d9488',
    allowedModules: [
      'pra_seleksi',
      'lawan_perantara',
      'kunci_diskresi',
      'hash_simulator',
      'auditabilitas',
      'peta_risiko',
      'pengawasan_publik',
      'pengunci_tindak_lanjut',
      'monev',
      'persetujuan',
      'manajemen_pengguna',
      'privasi_data',
    ],
    defaultModule: 'peta_risiko',
  },
  {
    role: 'inspektorat_jenderal',
    title: 'Inspektorat Jenderal',
    shortLabel: 'Itjen',
    actorName: 'Ir. Bagus Wiryawan, C.F.E. (Fiktif)',
    institution: 'Inspektorat Jenderal — Meja Triase Tunggal',
    region: 'Nasional — Pengawasan Internal',
    email: 'itjen@kawal.demo',
    pin: '1234',
    description: 'Menjalankan satu mekanisme triase ≤5 hari kerja dari sinyal P2, laporan P4, dan temuan P3 ke jalur administratif, Ombudsman, atau KPK/APH.',
    badgeColor: '#4f46e5',
    allowedModules: [
      'pra_seleksi',
      'kunci_diskresi',
      'hash_simulator',
      'auditabilitas',
      'peta_risiko',
      'pengunci_tindak_lanjut',
      'whistleblowing',
      'persetujuan',
      'monev',
      'manajemen_pengguna',
      'privasi_data',
    ],
    defaultModule: 'pengunci_tindak_lanjut',
  },
  {
    role: 'ombudsman',
    title: 'Ombudsman RI',
    shortLabel: 'Ombudsman RI',
    actorName: 'Ratna Dewi Anggraini, S.H., LL.M. (Fiktif)',
    institution: 'Jangkar Pengawasan Eksternal (Pasal 38 UU 37/2008)',
    region: 'Nasional — Independen',
    email: 'ombudsman@kawal.demo',
    pin: '1234',
    description: 'Menerima temuan Konsorsium Pemantau Mahasiswa, memeriksa dugaan maladministrasi, dan menerbitkan rekomendasi yang wajib dilaksanakan.',
    badgeColor: '#d97706',
    allowedModules: [
      'pra_seleksi',
      'auditabilitas',
      'peta_risiko',
      'pengawasan_publik',
      'pengunci_tindak_lanjut',
      'whistleblowing',
      'persetujuan',
      'monev',
      'privasi_data',
    ],
    defaultModule: 'pengawasan_publik',
  },
  {
    role: 'pemantau_mahasiswa',
    title: 'Pemantau Mahasiswa',
    shortLabel: 'Konsorsium Pemantau',
    actorName: 'Nadia Safitri — Kode PM-KSL-014 (Fiktif)',
    institution: 'Konsorsium Pemantau Integritas Seleksi (Lintas Kampus)',
    region: 'Jawa Barat & Jawa Tengah (Dilarang Pantau Kampus Asal)',
    email: 'pemantau@kawal.demo',
    pin: '1234',
    description: 'Memeriksa pengumuman pra-seleksi, data lapis publik P2, dan status tindak lanjut; menerbitkan Rapor Transparansi dan mengirim temuan ke Ombudsman.',
    badgeColor: '#7c3aed',
    allowedModules: [
      'pra_seleksi',
      'lawan_perantara',
      'lapor_aman',
      'auditabilitas',
      'peta_risiko',
      'pengawasan_publik',
      'monev',
      'privasi_data',
    ],
    defaultModule: 'pengawasan_publik',
  },
  {
    role: 'peserta_ortu',
    title: 'Peserta / Orang Tua',
    shortLabel: 'Peserta & Ortu',
    actorName: 'Bapak Budi Santoso / Ananda Alya (Fiktif)',
    institution: 'Calon Mahasiswa Jalur Mandiri 2027',
    region: 'Bandung, Jawa Barat',
    email: 'peserta@kawal.demo',
    pin: '1234',
    description: 'Melihat skor dan peringkat pribadi pada lapis peserta, memeriksa pernyataan anti-jalur berbayar, melapor aman sebelum pengumuman, dan melacak triase.',
    badgeColor: '#059669',
    allowedModules: [
      'pra_seleksi',
      'lawan_perantara',
      'lapor_aman',
      'auditabilitas',
      'pengawasan_publik',
      'privasi_data',
    ],
    defaultModule: 'lapor_aman',
  },
];

export const INITIAL_PTNS: PTNProfile[] = [
  {
    id: 'PTN-01',
    code: 'UCN',
    name: 'Universitas Cendekia Nusantara',
    city: 'Bandung',
    province: 'Jawa Barat',
    status: 'PTN-BH',
    hasKedokteran: true,
    lat: -6.9175,
    lng: 107.6191,
    kuotaMandiri: 1420,
    afirmasiPersen: 22,
    batasPengecualianPersen: 12,
    hashStatus: 'Terkunci & Diumumkan',
    hashDigest: '7e91d4a8c32f018b62e59f3c7d82b41a0e6a9c3d4182f5b77c210e9a4b88d312',
    hashAnnouncedAt: '2027-06-14 09:00 WIB',
    prodis: [
      {
        prodi: 'Pendidikan Dokter',
        kuotaTotal: 200,
        kuotaMandiri: 60,
        afirmasiMinPersen: 20,
        bobotUtbk: 75,
        bobotInternal: 25,
        batasPorsiPengecualian: 10,
        sekatSumbanganAktif: true,
        ipiRentang: 'Rp15 jt – Rp150 jt (dipilih setelah lulus)',
      },
      {
        prodi: 'Teknik Informatika',
        kuotaTotal: 240,
        kuotaMandiri: 72,
        afirmasiMinPersen: 22,
        bobotUtbk: 80,
        bobotInternal: 20,
        batasPorsiPengecualian: 12,
        sekatSumbanganAktif: true,
        ipiRentang: 'Rp10 jt – Rp75 jt (dipilih setelah lulus)',
      },
      {
        prodi: 'Administrasi Publik',
        kuotaTotal: 180,
        kuotaMandiri: 54,
        afirmasiMinPersen: 24,
        bobotUtbk: 75,
        bobotInternal: 25,
        batasPorsiPengecualian: 12,
        sekatSumbanganAktif: true,
        ipiRentang: 'Rp5 jt – Rp35 jt (dipilih setelah lulus)',
      },
    ],
  },
  {
    id: 'PTN-02',
    code: 'UBP',
    name: 'Universitas Bahari Pratama',
    city: 'Semarang',
    province: 'Jawa Tengah',
    status: 'PTN-BLU',
    hasKedokteran: true,
    lat: -6.9932,
    lng: 110.4203,
    kuotaMandiri: 1180,
    afirmasiPersen: 20,
    batasPengecualianPersen: 10,
    hashStatus: 'Anomali Terdeteksi',
    hashDigest: 'a3b4829fc910d5e7a48011f4e8c26d091b7c3244fe981a2d665c40e1277a9b01',
    hashAnnouncedAt: '2027-06-14 09:15 WIB',
    prodis: [
      {
        prodi: 'Pendidikan Dokter',
        kuotaTotal: 160,
        kuotaMandiri: 48,
        afirmasiMinPersen: 20,
        bobotUtbk: 70,
        bobotInternal: 30,
        batasPorsiPengecualian: 10,
        sekatSumbanganAktif: true,
        ipiRentang: 'Rp20 jt – Rp180 jt (dipilih setelah lulus)',
      },
      {
        prodi: 'Akuntansi',
        kuotaTotal: 220,
        kuotaMandiri: 66,
        afirmasiMinPersen: 21,
        bobotUtbk: 75,
        bobotInternal: 25,
        batasPorsiPengecualian: 10,
        sekatSumbanganAktif: true,
        ipiRentang: 'Rp7,5 jt – Rp45 jt (dipilih setelah lulus)',
      },
    ],
  },
  {
    id: 'PTN-03',
    code: 'UTM',
    name: 'Universitas Tirta Mandala',
    city: 'Surabaya',
    province: 'Jawa Timur',
    status: 'PTN-BH',
    hasKedokteran: false,
    lat: -7.2575,
    lng: 112.7521,
    kuotaMandiri: 1650,
    afirmasiPersen: 23,
    batasPengecualianPersen: 14,
    hashStatus: 'Terkunci & Diumumkan',
    hashDigest: '51c8f92d7b4a03e61d9902f4c8e73a1190b54a8e27c109d3812ff6b042c7e831',
    hashAnnouncedAt: '2027-06-14 08:45 WIB',
    prodis: [
      {
        prodi: 'Teknik Informatika',
        kuotaTotal: 260,
        kuotaMandiri: 80,
        afirmasiMinPersen: 23,
        bobotUtbk: 85,
        bobotInternal: 15,
        batasPorsiPengecualian: 14,
        sekatSumbanganAktif: true,
        ipiRentang: 'Rp12 jt – Rp80 jt (dipilih setelah lulus)',
      },
      {
        prodi: 'Ilmu Komunikasi',
        kuotaTotal: 200,
        kuotaMandiri: 60,
        afirmasiMinPersen: 22,
        bobotUtbk: 75,
        bobotInternal: 25,
        batasPorsiPengecualian: 14,
        sekatSumbanganAktif: true,
        ipiRentang: 'Rp8 jt – Rp45 jt (dipilih setelah lulus)',
      },
    ],
  },
  {
    id: 'PTN-04',
    code: 'UBB',
    name: 'Universitas Bukit Barisan',
    city: 'Medan',
    province: 'Sumatera Utara',
    status: 'PTN-Satker',
    hasKedokteran: true,
    lat: 3.5952,
    lng: 98.6722,
    kuotaMandiri: 920,
    afirmasiPersen: 21,
    batasPengecualianPersen: 11,
    hashStatus: 'Terkunci & Diumumkan',
    hashDigest: '9f420c1e7b8a34d5e91124c8a7b6e3f2014d987c65a4b321fed0987654321abc',
    hashAnnouncedAt: '2027-06-14 09:30 WIB',
    prodis: [
      {
        prodi: 'Pendidikan Dokter',
        kuotaTotal: 150,
        kuotaMandiri: 45,
        afirmasiMinPersen: 21,
        bobotUtbk: 75,
        bobotInternal: 25,
        batasPorsiPengecualian: 11,
        sekatSumbanganAktif: true,
        ipiRentang: 'Rp15 jt – Rp120 jt (dipilih setelah lulus)',
      },
      {
        prodi: 'Kesehatan Masyarakat',
        kuotaTotal: 190,
        kuotaMandiri: 57,
        afirmasiMinPersen: 22,
        bobotUtbk: 80,
        bobotInternal: 20,
        batasPorsiPengecualian: 11,
        sekatSumbanganAktif: true,
        ipiRentang: 'Rp6 jt – Rp30 jt (dipilih setelah lulus)',
      },
    ],
  },
  {
    id: 'PTN-05',
    code: 'UAM',
    name: 'Universitas Angin Mamiri',
    city: 'Makassar',
    province: 'Sulawesi Selatan',
    status: 'PTN-BLU',
    hasKedokteran: false,
    lat: -5.1477,
    lng: 119.4327,
    kuotaMandiri: 860,
    afirmasiPersen: 25,
    batasPengecualianPersen: 15,
    hashStatus: 'Terkunci & Diumumkan',
    hashDigest: '2c789a0b3d4e5f61728394a5b6c7d8e9f0123456789abcdef0123456789abcde',
    hashAnnouncedAt: '2027-06-14 10:00 WITA',
    prodis: [
      {
        prodi: 'Administrasi Publik',
        kuotaTotal: 170,
        kuotaMandiri: 50,
        afirmasiMinPersen: 25,
        bobotUtbk: 80,
        bobotInternal: 20,
        batasPorsiPengecualian: 15,
        sekatSumbanganAktif: true,
        ipiRentang: 'Rp4 jt – Rp25 jt (dipilih setelah lulus)',
      },
      {
        prodi: 'Akuntansi',
        kuotaTotal: 180,
        kuotaMandiri: 54,
        afirmasiMinPersen: 24,
        bobotUtbk: 80,
        bobotInternal: 20,
        batasPorsiPengecualian: 15,
        sekatSumbanganAktif: true,
        ipiRentang: 'Rp5 jt – Rp30 jt (dipilih setelah lulus)',
      },
    ],
  },
];

const FICTIONAL_NAMES = [
  'Alya Pratama', 'Bima Saputra', 'Citra Lestari', 'Daffa Ramadhan', 'Elsa Maharani', 'Farhan Akbar',
  'Gita Permata', 'Hana Putri', 'Iqbal Maulana', 'Jihan Safitri', 'Kevin Aditya', 'Laras Wulandari',
  'Miko Prakoso', 'Nadia Kirana', 'Oki Firmansyah', 'Putri Anindya', 'Rafi Hidayat', 'Salsa Amalia',
  'Tegar Nugraha', 'Vina Oktavia', 'Wahyu Kurnia', 'Yasmin Zahra', 'Zaki Fadillah', 'Anisa Rahma',
  'Bagas Wirawan', 'Cindy Amelia', 'Dimas Arya', 'Eka Puspita', 'Fajar Setiawan', 'Galih Pratama',
  'Hilda Nirmala', 'Ilham Fauzi', 'Joko Prasetyo', 'Kirana Dewi', 'Luthfi Hakim', 'Maya Salsabila',
  'Naufal Rizky', 'Olivia Putri', 'Pandu Wijaya', 'Qori Azzahra', 'Rizal Akbar', 'Sinta Melati',
  'Tio Kurniawan', 'Umar Faruq', 'Vera Anggraini', 'Wira Saputra', 'Yuni Kartika', 'Zahra Nabila',
  'Aditya Mahendra', 'Bella Novita', 'Cakra Wijaya', 'Dina Permatasari', 'Edo Kurniawan', 'Fanny Wijaya',
  'Gilang Ramadhan', 'Helena Santoso', 'Indra Gunawan', 'Julia Kartini', 'Kurnia Adi', 'Lina Marlina',
];

const PRODI_LIST = [
  'Pendidikan Dokter',
  'Teknik Informatika',
  'Administrasi Publik',
  'Akuntansi',
  'Kesehatan Masyarakat',
  'Ilmu Komunikasi',
];

const REVIEWERS = [
  'Penelaah Acak #A-04 (Rotasi)',
  'Penelaah Acak #B-11 (Rotasi)',
  'Penelaah Acak #C-07 (Rotasi)',
  'Penelaah Acak #D-19 (Rotasi)',
];

export function buildInitialParticipants(): ParticipantRecord[] {
  const list: ParticipantRecord[] = FICTIONAL_NAMES.map((name, i) => {
    const ptn = INITIAL_PTNS[i % INITIAL_PTNS.length];
    const prodi = PRODI_LIST[i % PRODI_LIST.length];
    const isAfirmasi = i % 9 === 0;
    const isPrestasi = !isAfirmasi && i % 13 === 0;
    const isDisabilitas = !isAfirmasi && !isPrestasi && i % 29 === 0;
    const jalur = isAfirmasi
      ? 'Afirmasi'
      : isPrestasi
      ? 'Prestasi'
      : isDisabilitas
      ? 'Disabilitas'
      : 'Reguler';

    const skorUtbk = Math.round((560 + ((i * 23) % 210)) * 10) / 10; // 560..769
    const skorInternal1 = Math.round((640 + ((i * 17) % 160)) * 10) / 10;
    const skorInternal2 = Math.round((635 + ((i * 19) % 165)) * 10) / 10;
    const bobotUtbk = ptn.id === 'PTN-02' ? 70 : 75;
    const internalAvg = (skorInternal1 + skorInternal2) / 2;
    const skorAkhir = Math.round(((skorUtbk * bobotUtbk) / 100 + (internalAvg * (100 - bobotUtbk)) / 100) * 10) / 10;

    const exceptionCategory: ParticipantRecord['exceptionCategory'] = isAfirmasi
      ? 'Afirmasi'
      : isPrestasi
      ? 'Prestasi'
      : isDisabilitas
      ? 'Disabilitas'
      : '-';

    let accepted = skorAkhir >= 665 || exceptionCategory !== '-';

    // Introduce realistic audit test cases in PTN-02 (Bahari Pratama) and 1 in PTN-04 so Risk Score differentiates meaningfully
    if (ptn.id === 'PTN-02' && i === 1) {
      // High-score participant rejected while lower score in same cohort accepted -> triggers S1 Inversi
      accepted = false;
    }
    if (ptn.id === 'PTN-02' && i === 6) {
      accepted = true;
    }
    if (ptn.id === 'PTN-02' && i === 11) {
      accepted = false;
    }
    if (ptn.id === 'PTN-02' && i === 16) {
      accepted = true;
    }

    return {
      id: `KW-2027-${String(101 + i)}`,
      name,
      ptnId: ptn.id,
      ptnName: ptn.name,
      prodi,
      jalur,
      skorUtbk,
      skorInternal1,
      skorInternal2,
      bobotUtbk,
      skorAkhir,
      rankProdi: 1,
      accepted,
      exceptionCategory,
      exceptionReason:
        exceptionCategory === 'Afirmasi'
          ? 'Pemenuhan kuota minimal 20% calon kurang mampu (Pasal 7 Permendiktisaintek 3/2026)'
          : exceptionCategory === 'Prestasi'
          ? 'Juara Olimpiade Sains Nasional tingkat provinsi terverifikasi'
          : exceptionCategory === 'Disabilitas'
          ? 'Akomodasi afirmasi disabilitas sesuai dokumen asesmen resmi'
          : undefined,
      exceptionEvidence:
        exceptionCategory !== '-'
          ? `DOC-EXC-${ptn.code}-${202700 + i} (Terverifikasi)`
          : undefined,
      exceptionReviewer: exceptionCategory !== '-' ? REVIEWERS[i % REVIEWERS.length] : undefined,
      ipiDipilihSetelahLulus: true,
      sekatSumbanganVerified: true,
      lastModifiedBy: 'Sistem Penilaian Anonim P1',
      lastModifiedAt: '2027-06-14 08:50 WIB',
      postHashEdited: ptn.id === 'PTN-02' && i === 6,
    };
  });

  // Compute rank per PTN + Prodi
  INITIAL_PTNS.forEach((ptn) => {
    PRODI_LIST.forEach((prodi) => {
      const cohort = list
        .filter((p) => p.ptnId === ptn.id && p.prodi === prodi)
        .sort((a, b) => b.skorAkhir - a.skorAkhir);
      cohort.forEach((item, idx) => {
        item.rankProdi = idx + 1;
      });
    });
  });

  return list;
}

const REPORT_TEMPLATES: Array<{
  cat: ReportCategory;
  detail: string;
  timing: 'Sebelum pengumuman' | 'Sesudah pengumuman';
  status: ReportStatus;
  route: TriageRoute;
  daysElapsed: number;
  evidence: string;
}> = [
  {
    cat: 'Permintaan uang',
    detail: 'Pesan WhatsApp mengatasnamakan penghubung panitia meminta Rp180 juta agar diluluskan di prodi Kedokteran.',
    timing: 'Sebelum pengumuman',
    status: 'Diteruskan ke KPK-APH',
    route: 'Dugaan Pidana (KPK/APH)',
    daysElapsed: 2,
    evidence: 'Tangkapan layar percakapan & nomor rekening non-PTN',
  },
  {
    cat: 'Dugaan kolusi',
    detail: 'Perantara swasta mengklaim memiliki kuota khusus jalur prestasi di luar batas pra-seleksi.',
    timing: 'Sebelum pengumuman',
    status: 'Dalam triase',
    route: 'Belum ditentukan',
    daysElapsed: 3,
    evidence: 'Brosur penawaran paket jaminan lulus & bukti transfer DP',
  },
  {
    cat: 'Keluhan layanan',
    detail: 'Jadwal unggah portofolio berubah mendadak tanpa pemberitahuan di portal peserta.',
    timing: 'Sebelum pengumuman',
    status: 'Selesai',
    route: 'Administratif (Itjen)',
    daysElapsed: 2,
    evidence: 'Log pengumuman portal tanggal 10 Juni 2027',
  },
  {
    cat: 'Permintaan uang',
    detail: 'Oknum guru pengepul menawarkan jasa pengkondisian kursi dengan tarif bertingkat sebelum penetapan.',
    timing: 'Sebelum pengumuman',
    status: 'Diteruskan ke KPK-APH',
    route: 'Dugaan Pidana (KPK/APH)',
    daysElapsed: 1,
    evidence: 'Rekaman audio pertemuan & daftar nama peserta',
  },
  {
    cat: 'Keluhan layanan',
    detail: 'Tampilan pita skor publik pada prodi kecil tampak belum digabung sebelum pembaruan sistem.',
    timing: 'Sesudah pengumuman',
    status: 'Diteruskan ke Ombudsman',
    route: 'Maladministrasi (Ombudsman RI)',
    daysElapsed: 4,
    evidence: 'Tangkapan layar tabel publik sebelum patch n<5',
  },
  {
    cat: 'Permintaan uang',
    detail: 'Permintaan pembayaran tunai di luar akun virtual atas nama PTN saat konsultasi pendaftaran.',
    timing: 'Sebelum pengumuman',
    status: 'Dalam triase',
    route: 'Belum ditentukan',
    daysElapsed: 2,
    evidence: 'Kwitansi tidak resmi tanpa kode Virtual Account PTN',
  },
  {
    cat: 'Dugaan kolusi',
    detail: 'Ditemukan perubahan status kelulusan setelah sidik digital (hash) diumumkan kepada publik.',
    timing: 'Sesudah pengumuman',
    status: 'Diteruskan ke Itjen',
    route: 'Administratif (Itjen)',
    daysElapsed: 1,
    evidence: 'Selisih hash SHA-256 pra-rapat vs pasca-rapat',
  },
];

export function buildInitialReports(): ReportItem[] {
  return Array.from({ length: 25 }, (_, idx) => {
    const ptn = INITIAL_PTNS[idx % INITIAL_PTNS.length];
    const tpl = REPORT_TEMPLATES[idx % REPORT_TEMPLATES.length];
    const status: ReportStatus =
      idx === 1 || idx === 6 || idx === 11
        ? 'Dalam triase'
        : idx % 5 === 0
        ? 'Diterima'
        : tpl.status;
    const reporterStatus: ReportItem['reporterStatus'] =
      tpl.cat === 'Keluhan layanan'
        ? 'Pelapor Layanan'
        : tpl.timing === 'Sebelum pengumuman'
        ? 'Pelapor (Pasal 12e Pemerasan)'
        : 'Saksi Pelaku (Pasal 10A UU 31/2014)';

    return {
      id: `LAP-2027-${String(101 + idx)}`,
      participantCode: `KW-2027-${String(101 + ((idx * 2) % 60))}`,
      ptnId: ptn.id,
      ptnName: ptn.name,
      category: tpl.cat,
      detail: `${tpl.detail} (Laporan Uji #${idx + 1})`,
      timing: tpl.timing,
      reporterStatus,
      status,
      triageRoute: status === 'Diterima' ? 'Belum ditentukan' : tpl.route,
      createdAt: `2027-06-${String(10 + (idx % 12)).padStart(2, '0')} ${String(8 + (idx % 10)).padStart(2, '0')}:25 WIB`,
      slaDeadlineDays: 5,
      daysElapsed: Math.min(5, tpl.daysElapsed + (idx % 2)),
      identityMasked: true,
      evidenceSummary: tpl.evidence,
      lpskProtection: tpl.cat !== 'Keluhan layanan' && tpl.timing === 'Sebelum pengumuman',
    };
  });
}

export const INITIAL_CONSORTIUM_FINDINGS: ConsortiumFinding[] = Array.from({ length: 10 }, (_, idx) => {
  const ptn = INITIAL_PTNS[idx % INITIAL_PTNS.length];
  const observerCampuses = [
    'Konsorsium Mahasiswa Lintas Kampus — Wilayah Barat',
    'Konsorsium Mahasiswa Lintas Kampus — Wilayah Tengah',
    'Konsorsium Mahasiswa Lintas Kampus — Wilayah Timur',
    'Konsorsium Mahasiswa Lintas Kampus — Sumatera',
    'Konsorsium Mahasiswa Lintas Kampus — Sulawesi',
  ];
  // Cross-campus enforcement: observer campus index offset so never same region/home campus
  const observerCampus = observerCampuses[(idx + 2) % observerCampuses.length];
  const areas: ConsortiumFinding['area'][] = ['Pra-Seleksi', 'Data Lapis Publik', 'Tindak Lanjut', 'Kanal P5'];
  const titles = [
    'Batas porsi pengecualian diumumkan lengkap sebelum pendaftaran',
    'Anomali inversi skor pada kohort Pendidikan Dokter perlu klarifikasi',
    'Pita skor dengan peserta <5 telah digabung sesuai UU PDP 27/2022',
    'Keterlambatan publikasi status tindak lanjut agregat pada rapor',
    'Pernyataan tidak ada jalur berbayar & Virtual Account PTN tampil konsisten',
    'Ditemukan 1 perubahan log setelah hash diumumkan di PTN Uji Coba 02',
    'Sebaran afirmasi kurang mampu melampaui batas minimal 20% Pasal 7',
    'Tautan kanal lapor aman P4 belum muncul di halaman konfirmasi kartu ujian',
    'Verifikasi mitra bimbel menunjukkan 1 lembaga dalam peninjauan aduan',
    'Konsistensi rasio bobot UTBK 75% vs komponen internal 25% terjaga',
  ];
  const severities: ConsortiumFinding['severity'][] = ['Rendah', 'Tinggi', 'Rendah', 'Sedang', 'Rendah', 'Tinggi', 'Rendah', 'Sedang', 'Sedang', 'Rendah'];

  return {
    id: `TMN-2027-${String(1 + idx).padStart(3, '0')}`,
    ptnId: ptn.id,
    ptnName: ptn.name,
    observerCampus,
    observerCode: `PM-KSL-${String(10 + idx).padStart(3, '0')}`,
    conflictDeclarationSigned: true,
    kpkTrainingBatch: 'Angkatan II — Pelatihan KPK & SKS Berkredit',
    creditRecognition: '2 SKS KKN/Proyek Integritas Kampus Asal',
    area: areas[idx % areas.length],
    title: titles[idx],
    summary: `Telaah berbasis data publik P2 & dokumen pra-seleksi pada ${ptn.name}. Pemantau berasal dari luar kampus sasaran dan telah menandatangani deklarasi bebas konflik kepentingan.`,
    severity: severities[idx],
    submittedToOmbudsman: idx % 2 === 1,
    ombudsmanRef: idx % 2 === 1 ? `OMB-RI/2027/${410 + idx}` : 'Belum Diajukan',
    createdAt: `2027-06-${String(15 + (idx % 8)).padStart(2, '0')}`,
    status: idx % 3 === 1 ? 'Rekomendasi Terbit' : idx % 2 === 1 ? 'Diajukan ke Ombudsman RI' : 'Ditelaah Konsorsium',
  };
});

export const INITIAL_DECISION_LOGS: DecisionLog[] = [
  {
    id: 'LOG-9001',
    timestamp: '2027-06-14 08:45 WIB',
    actor: 'Dr. Hendra Kusuma (Fiktif)',
    actorRole: 'panitia_ptn',
    ptnId: 'PTN-01',
    ptnName: 'Universitas Cendekia Nusantara',
    action: 'Penerbitan Sidik Digital (Hash SHA-256)',
    detail: 'Hash tabel skor pra-rapat penetapan diumumkan ke papan integritas publik.',
    authMethod: '2FA Token',
    postHashAnomaly: false,
  },
  {
    id: 'LOG-9002',
    timestamp: '2027-06-14 09:15 WIB',
    actor: 'Admin Seleksi #02 (Fiktif)',
    actorRole: 'panitia_ptn',
    ptnId: 'PTN-02',
    ptnName: 'Universitas Bahari Pratama',
    action: 'Penerbitan Sidik Digital (Hash SHA-256)',
    detail: 'Hash baseline pra-rapat dikunci untuk 2 program studi uji coba.',
    authMethod: '2FA Token',
    postHashAnomaly: false,
  },
  {
    id: 'LOG-9003',
    timestamp: '2027-06-14 13:42 WIB',
    actor: 'Pejabat Akademik #07 (Fiktif)',
    actorRole: 'panitia_ptn',
    ptnId: 'PTN-02',
    ptnName: 'Universitas Bahari Pratama',
    action: 'Perubahan status kelulusan setelah hash diumumkan',
    detail: 'Perubahan kelulusan KW-2027-107 tanpa kategori pengecualian resmi pasca hash dikunci.',
    authMethod: 'SSO + OTP',
    postHashAnomaly: true,
  },
  {
    id: 'LOG-9004',
    timestamp: '2027-06-15 10:10 WIB',
    actor: 'Sistem Triase P4',
    actorRole: 'inspektorat_jenderal',
    ptnId: 'PTN-02',
    ptnName: 'Universitas Bahari Pratama',
    action: 'Penambahan antrean triase laporan LAP-2027-101',
    detail: 'Laporan permintaan uang sebelum pengumuman diarahkan ke KPK/APH dalam 2 hari kerja.',
    authMethod: 'Sistem Otomatis',
    postHashAnomaly: false,
  },
  {
    id: 'LOG-9005',
    timestamp: '2027-06-16 14:20 WIB',
    actor: 'Ratna Dewi Anggraini (Fiktif)',
    actorRole: 'ombudsman',
    ptnId: 'PTN-03',
    ptnName: 'Universitas Tirta Mandala',
    action: 'Verifikasi penggabungan pita skor <5 peserta (UU 27/2022)',
    detail: 'Pita skor prodi kecil telah digabung otomatis sehingga identitas peserta terlindungi.',
    authMethod: '2FA Token',
    postHashAnomaly: false,
  },
];

export const INITIAL_APPROVAL_QUEUE: ApprovalQueueItem[] = [
  {
    id: 'HITL-2027-01',
    title: 'Pembukaan Log Penuh & Audit Forensik Pasca-Hash PTN-02',
    ptnId: 'PTN-02',
    ptnName: 'Universitas Bahari Pratama',
    type: 'Investigasi Anomali Pasca-Hash',
    requestedBy: 'Sistem Deteksi Sinyal P2 (Skor Risiko Tinggi)',
    createdAt: '2027-06-14 14:00 WIB',
    urgency: 'Kritis',
    reason: 'Terdeteksi perubahan status kelulusan setelah sidik digital SHA-256 diumumkan + 2 kasus inversi skor pada Pendidikan Dokter.',
    legalBasis: 'Pasal 32 & 42 Permendiktisaintek 3/2026 · Mekanisme Pengunci KAWAL',
    status: 'Menunggu Persetujuan',
  },
  {
    id: 'HITL-2027-02',
    title: 'Persetujuan Eskalasi Berkas Permintaan Uang (LAP-2027-101) ke KPK-APH',
    ptnId: 'PTN-01',
    ptnName: 'Universitas Cendekia Nusantara',
    type: 'Eskalasi KPK-APH',
    requestedBy: 'Meja Triase Inspektorat Jenderal',
    createdAt: '2027-06-15 11:30 WIB',
    urgency: 'Tinggi',
    reason: 'Pelapor melapor sebelum pengumuman dengan bukti tangkapan layar transfer ke rekening non-PTN (Pasal 12 huruf e UU Tipikor).',
    legalBasis: 'Pedoman Bersama KPK–Kejaksaan & Pasal 12 huruf e UU Tipikor',
    status: 'Menunggu Persetujuan',
  },
  {
    id: 'HITL-2027-03',
    title: 'Pembatasan Kuota Mandiri Bersyarat Siklus 2028 (Evaluasi Awal)',
    ptnId: 'PTN-02',
    ptnName: 'Universitas Bahari Pratama',
    type: 'Pembatasan Kuota Mandiri',
    requestedBy: 'Kemdiktisaintek & Ombudsman RI',
    createdAt: '2027-06-17 09:15 WIB',
    urgency: 'Normal',
    reason: 'Simulasi penerapan kuota mandiri bersyarat apabila PTN tidak menindaklanjuti rekomendasi Ombudsman dalam batas waktu.',
    legalBasis: 'Pasal 38 UU 37/2008 & Rancangan Revisi Permendiktisaintek 3/2026 (Tahap IV 2028)',
    status: 'Menunggu Persetujuan',
  },
];

export const INITIAL_BIMBEL_PARTNERS: BimbelPartner[] = [
  {
    id: 'BMB-01',
    name: 'Bimbingan Belajar Cendekia Mandiri (Fiktif)',
    city: 'Bandung',
    commitmentSigned: true,
    signedAt: '2027-04-12',
    status: 'Mitra Informasi Resmi',
    verifiedComplaints: 0,
    notes: 'Tercantum di laman PTN; menandatangani pakta tidak menjanjikan kursi berbayar.',
  },
  {
    id: 'BMB-02',
    name: 'Konsultan Pendidikan Aksara Edu (Fiktif)',
    city: 'Semarang',
    commitmentSigned: true,
    signedAt: '2027-04-18',
    status: 'Dalam Verifikasi Aduan',
    verifiedComplaints: 1,
    notes: 'Sedang diverifikasi oleh Itjen atas 1 aduan iklan "jalur khusus" sebelum pencabutan status mitra.',
  },
  {
    id: 'BMB-03',
    name: 'Lembaga Belajar Prima Nusantara (Fiktif)',
    city: 'Surabaya',
    commitmentSigned: true,
    signedAt: '2027-04-20',
    status: 'Mitra Informasi Resmi',
    verifiedComplaints: 0,
    notes: 'Aktif menyosialisasikan pembayaran hanya melalui akun virtual atas nama PTN.',
  },
  {
    id: 'BMB-04',
    name: 'Akademi Persiapan Kampus Harapan (Fiktif)',
    city: 'Medan',
    commitmentSigned: true,
    signedAt: '2027-05-02',
    status: 'Mitra Informasi Resmi',
    verifiedComplaints: 0,
    notes: 'Mendukung modul "Kursi Kampus Bukan Komoditas" untuk siswa kelas XII.',
  },
];

export const INITIAL_OPERATORS: SystemOperator[] = [
  {
    id: 'OP-01',
    name: 'Dr. Hendra Kusuma (Fiktif)',
    email: 'panitia@kawal.demo',
    role: 'panitia_ptn',
    institution: 'Universitas Cendekia Nusantara',
    twoFactorEnabled: true,
    active: true,
    rotationGroup: 'Grup Rotasi A',
    lastActive: 'Hari ini, 09:40 WIB',
  },
  {
    id: 'OP-02',
    name: 'Rina Puspitasari (Fiktif)',
    email: 'kemdik@kawal.demo',
    role: 'kemdiktisaintek',
    institution: 'Kemdiktisaintek',
    twoFactorEnabled: true,
    active: true,
    rotationGroup: 'Pusat Nasional',
    lastActive: 'Hari ini, 10:12 WIB',
  },
  {
    id: 'OP-03',
    name: 'Ir. Bagus Wiryawan (Fiktif)',
    email: 'itjen@kawal.demo',
    role: 'inspektorat_jenderal',
    institution: 'Inspektorat Jenderal',
    twoFactorEnabled: true,
    active: true,
    rotationGroup: 'Triase Nasional',
    lastActive: 'Hari ini, 10:05 WIB',
  },
  {
    id: 'OP-04',
    name: 'Ratna Dewi Anggraini (Fiktif)',
    email: 'ombudsman@kawal.demo',
    role: 'ombudsman',
    institution: 'Ombudsman RI',
    twoFactorEnabled: true,
    active: true,
    rotationGroup: 'Pengawas Eksternal',
    lastActive: 'Hari ini, 08:55 WIB',
  },
  {
    id: 'OP-05',
    name: 'Nadia Safitri — PM-KSL-014 (Fiktif)',
    email: 'pemantau@kawal.demo',
    role: 'pemantau_mahasiswa',
    institution: 'Konsorsium Pemantau Lintas Kampus',
    twoFactorEnabled: true,
    active: true,
    rotationGroup: 'Lintas Kampus B',
    lastActive: 'Kemarin, 16:30 WIB',
  },
  {
    id: 'OP-06',
    name: 'Budi Santoso / Alya (Fiktif)',
    email: 'peserta@kawal.demo',
    role: 'peserta_ortu',
    institution: 'Portal Peserta Mandiri',
    twoFactorEnabled: false,
    active: true,
    rotationGroup: 'Akses Lapis 1',
    lastActive: 'Hari ini, 07:45 WIB',
  },
];

export const INITIAL_INDICATORS_TABLE5: MonitoringIndicator[] = [
  {
    id: 'IND-1',
    dimensi: 'Jejak',
    indikator: 'Persentase keputusan dengan log lengkap',
    pertanyaan: 'Dapat ditelusuri?',
    baseline2026: 18,
    targetUjiCoba2027: 98,
    capaianSimulasi: 94,
    unit: '%',
  },
  {
    id: 'IND-2',
    dimensi: 'Diskresi',
    indikator: 'Persentase pengecualian yang disertai alasan dan bukti',
    pertanyaan: 'Dapat dipertanggungjawabkan?',
    baseline2026: 24,
    targetUjiCoba2027: 100,
    capaianSimulasi: 96,
    unit: '%',
  },
  {
    id: 'IND-3',
    dimensi: 'Deteksi',
    indikator: 'Proporsi sinyal risiko yang terverifikasi',
    pertanyaan: 'Apakah sinyalnya tepat?',
    baseline2026: 0,
    targetUjiCoba2027: 85,
    capaianSimulasi: 82,
    unit: '%',
  },
  {
    id: 'IND-4',
    dimensi: 'Konsekuensi',
    indikator: 'Proporsi rekomendasi yang ditindaklanjuti tepat waktu',
    pertanyaan: 'Apakah ada akibatnya?',
    baseline2026: 22,
    targetUjiCoba2027: 90,
    capaianSimulasi: 86,
    unit: '%',
  },
  {
    id: 'IND-5',
    dimensi: 'Pelaporan',
    indikator: 'Median waktu triase; laporan sebelum pengumuman',
    pertanyaan: 'Aman dan responsif?',
    baseline2026: 9.5,
    targetUjiCoba2027: 3.0,
    capaianSimulasi: 2.8,
    unit: 'hari kerja',
  },
  {
    id: 'IND-6',
    dimensi: 'Kepercayaan',
    indikator: 'Persepsi kewajaran seleksi dalam SPI Pendidikan',
    pertanyaan: 'Apakah publik percaya?',
    baseline2026: 54,
    targetUjiCoba2027: 78,
    capaianSimulasi: 74,
    unit: 'poin indeks',
  },
];

export const ROADMAP_TABLE4: RoadmapStage[] = [
  {
    id: 'RM-1',
    tahap: 'Tahap I',
    periode: 'Januari – April 2027',
    kegiatan: 'Pedoman teknis; pemilihan 3–5 PTN sukarela dengan status beragam, termasuk program studi kedokteran; pelatihan pemantau',
    instrumenDanPelaku: 'Peraturan Dirjen; nota kesepahaman dengan Ombudsman; pedoman bersama KPK dan Kejaksaan',
    status: 'Selesai Desain',
    progress: 100,
  },
  {
    id: 'RM-2',
    tahap: 'Tahap II',
    periode: 'Siklus Mandiri 2027',
    kegiatan: 'Uji coba P1–P5 secara terpadu; pencatatan data dasar sebelum dan sesudah intervensi',
    instrumenDanPelaku: 'PTN uji coba; Inspektorat Jenderal; Konsorsium mahasiswa lintas kampus',
    status: 'Aktif Uji Coba',
    progress: 68,
  },
  {
    id: 'RM-3',
    tahap: 'Tahap III',
    periode: 'Agustus – Desember 2027',
    kegiatan: 'Evaluasi proses (difference-in-differences bila PTN pembanding tersedia); kalibrasi ambang skor risiko; perhitungan biaya nyata',
    instrumenDanPelaku: 'Evaluator independen; Kemdiktisaintek; Itjen',
    status: 'Terjadwal',
    progress: 20,
  },
  {
    id: 'RM-4',
    tahap: 'Tahap IV',
    periode: 'Tahun 2028',
    kegiatan: 'Revisi Permendiktisaintek 3/2026; pemberlakuan insentif kuota mandiri bersyarat kepatuhan; perluasan bertahap nasional',
    instrumenDanPelaku: 'Menteri Diktisaintek; Kemendikdasmen untuk P5; Ombudsman RI',
    status: 'Terjadwal',
    progress: 5,
  },
];

export const INITIAL_RAPOR_PTN: PTNRapor[] = [
  {
    ptnId: 'PTN-01',
    ptnName: 'Universitas Cendekia Nusantara',
    status: 'PTN-BH',
    kepatuhanP1: 96,
    kepatuhanP2: 94,
    kepatuhanP3: 92,
    kepatuhanP4: 95,
    kepatuhanP5: 94,
    skorTotal: 94,
    predikat: 'Patuh Penuh',
    tindakLanjutAgregat: '4/5 laporan selesai triase ≤3 hari kerja; 1 diteruskan KPK-APH',
    kuotaBersyarat2028: 'Memenuhi syarat kuota penuh 2028',
  },
  {
    ptnId: 'PTN-02',
    ptnName: 'Universitas Bahari Pratama',
    status: 'PTN-BLU',
    kepatuhanP1: 68,
    kepatuhanP2: 72,
    kepatuhanP3: 75,
    kepatuhanP4: 78,
    kepatuhanP5: 70,
    skorTotal: 73,
    predikat: 'Kuota Bersyarat Aktif',
    tindakLanjutAgregat: '1 anomali pasca-hash & 2 inversi dalam pemeriksaan Itjen + Ombudsman',
    kuotaBersyarat2028: 'Simulasi pembatasan kuota mandiri bila rekomendasi belum tuntas',
  },
  {
    ptnId: 'PTN-03',
    ptnName: 'Universitas Tirta Mandala',
    status: 'PTN-BH',
    kepatuhanP1: 95,
    kepatuhanP2: 96,
    kepatuhanP3: 94,
    kepatuhanP4: 91,
    kepatuhanP5: 93,
    skorTotal: 94,
    predikat: 'Patuh Penuh',
    tindakLanjutAgregat: 'Seluruh laporan layanan selesai ≤3 hari kerja; nihil anomali log',
    kuotaBersyarat2028: 'Memenuhi syarat kuota penuh 2028',
  },
  {
    ptnId: 'PTN-04',
    ptnName: 'Universitas Bukit Barisan',
    status: 'PTN-Satker',
    kepatuhanP1: 88,
    kepatuhanP2: 86,
    kepatuhanP3: 84,
    kepatuhanP4: 87,
    kepatuhanP5: 89,
    skorTotal: 87,
    predikat: 'Perlu Perbaikan',
    tindakLanjutAgregat: '1 laporan kolusi dalam triase; sinkronisasi tautan kanal P4',
    kuotaBersyarat2028: 'Pendampingan teknis sebelum penetapan kuota 2028',
  },
  {
    ptnId: 'PTN-05',
    ptnName: 'Universitas Angin Mamiri',
    status: 'PTN-BLU',
    kepatuhanP1: 92,
    kepatuhanP2: 93,
    kepatuhanP3: 90,
    kepatuhanP4: 90,
    kepatuhanP5: 91,
    skorTotal: 91,
    predikat: 'Patuh Penuh',
    tindakLanjutAgregat: 'Seluruh rekomendasi pra-seleksi tuntas sebelum rapat penetapan',
    kuotaBersyarat2028: 'Memenuhi syarat kuota penuh 2028',
  },
];

export const QUIZ_QUESTIONS = [
  {
    id: 'Q1',
    question:
      'Kapan calon mahasiswa memilih Iuran Pengembangan Institusi (IPI) dan bagaimana pembayaran resmi dilakukan menurut Pilar 5 KAWAL?',
    options: [
      'Dipilih saat pendaftaran dan dibayar tunai melalui konsultan pendidikan',
      'Dipilih setelah peserta dinyatakan lulus, dan pembayaran hanya lewat akun virtual atas nama PTN',
      'Ditentukan oleh penilai wawancara untuk menambah bobot kelulusan',
    ],
    correctIndex: 1,
    explanation:
      'P5 menetapkan "sekat sumbangan" dan akun virtual atas nama PTN: IPI baru dipilih setelah peserta dinyatakan lulus dan tidak ada jalur berbayar.',
  },
  {
    id: 'Q2',
    question:
      'Mengapa pelaporan sebelum pengumuman penting dalam Pedoman Bersama KPK–Kejaksaan pada Pilar 4?',
    options: [
      'Agar orang tua yang dimintai uang sebelum pengumuman diperlakukan sebagai pelapor pemerasan (Pasal 12 huruf e UU Tipikor), bukan menunggu hasil gagal',
      'Agar peserta otomatis dinyatakan lulus tanpa seleksi nilai',
      'Karena laporan setelah pengumuman tidak boleh diterima sama sekali oleh aparat',
    ],
    correctIndex: 0,
    explanation:
      'Batas waktu sebelum pengumuman memberi kepastian bagi korban pemerasan untuk melapor aman dan mencegah orang tua yang anaknya gagal mengaku diperas setelahnya; pemberi suap kolusif yang membantu mengungkap perkara dapat diproses sebagai saksi pelaku (Pasal 10A UU 31/2014).',
  },
  {
    id: 'Q3',
    question:
      'Apa fungsi utama Skor Risiko Integritas Seleksi yang dihitung Kemdiktisaintek dari 4 sinyal pada Pilar 2?',
    options: [
      'Menjatuhkan vonis pidana otomatis kepada pimpinan PTN',
      'Menentukan urutan prioritas pemeriksaan pengawas, bukan sebagai tuduhan',
      'Menggantikan nilai UTBK dan membatalkan seluruh kelulusan secara sepihak',
    ],
    correctIndex: 1,
    explanation:
      'Sesuai Pilar 2, Skor Risiko (inversi, porsi pengecualian vs batas, anomali log pasca-hash, dan laporan permintaan uang) hanya menentukan urutan pemeriksaan, bukan tuduhan.',
  },
];

export const LANDING_FAQS = [
  {
    q: 'Mengapa aturan transparansi yang sudah ada sejak 2022–2026 belum cukup mencegah korupsi seleksi mandiri?',
    a: 'Permendikbudristek 48/2022, 62/2023, serta Permendiktisaintek 3/2026 terutama bekerja di depan seleksi (mengumumkan kuota, biaya, dan kanal pengaduan sebelum seleksi). Keputusan kelulusan di belakang tetap sulit diuji sesudahnya, pelapor belum memiliki kepastian waktu & perlindungan sebelum pengumuman, dan temuan belum diikat oleh konsekuensi kepatuhan.',
  },
  {
    q: 'Apakah membuka skor peserta melanggar privasi data pribadi (UU PDP No. 27/2022)?',
    a: 'Tidak. KAWAL membagi data menjadi tiga lapis: (1) peserta melihat skor dan peringkatnya sendiri; (2) publik melihat sebaran pita skor diterima/ditolak dan jumlah pengecualian tanpa data individu—dan pita dengan kurang dari 5 peserta digabung otomatis sesuai UU 27/2022 untuk mencegah identifikasi ulang; (3) pengawas mengakses tabel lengkap dan log untuk audit.',
  },
  {
    q: 'Apa perbedaan perlakuan antara korban pemerasan dan pelaku suap kolusif dalam Pilar 4?',
    a: 'Hukum sudah membedakan pemerasan oleh pejabat (Pasal 12 huruf e UU Tipikor) dari suap kolusif. Melalui pedoman bersama KPK dan Kejaksaan, orang tua yang dimintai uang dan melapor sebelum pengumuman diperlakukan sebagai pelapor, sementara pemberi suap kolusif yang membantu membongkar perkara diproses sebagai saksi pelaku dengan kemungkinan keringanan (Pasal 10A UU 31/2014) serta perlindungan LPSK sesuai kriterianya.',
  },
  {
    q: 'Mengapa tidak langsung menghapus seluruh jalur mandiri (186.164 kursi)?',
    a: 'Menghapus jalur mandiri (Opsi B) memindahkan 186.164 kursi dan tetap menyisakan kebutuhan keputusan manusia pada jalur afirmasi, sementara perantara palsu masih bisa menjual janji kosong. KAWAL (Opsi D) diuji coba dulu di 3–5 PTN pada 2027; jika uji coba gagal, barulah Opsi B memiliki dasar empiris yang lebih kuat.',
  },
  {
    q: 'Apakah seluruh data peserta, kampus, dan laporan dalam aplikasi ini nyata?',
    a: 'Tidak. Aplikasi ini adalah prototipe kebijakan lokal untuk simulasi arsitektur KAWAL. Seluruh nama perguruan tinggi uji coba, nama peserta, angka skor, laporan, dan akun demo bersifat fiktif, sedangkan angka statistik nasional dan landasan pasal diambil setia dari naskah Policy Brief KAWAL 2026.',
  },
];
