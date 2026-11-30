import React from 'react';
import { BookOpen, ShieldAlert, Target, ArrowRight } from 'lucide-react';
import { AppModule } from '../types';

export interface NarrativeMeta {
  tahap: string;
  pilar: string;
  akarMasalah: string;
  indikatorTabel5: string;
  ringkasan: string;
  accentColor: string;
  nextModule?: AppModule;
  nextLabel?: string;
}

export const MODULE_NARRATIVES: Record<AppModule, NarrativeMeta> = {
  pra_seleksi: {
    tahap: 'Tahap 1 · Sebelum Seleksi (KAWAL Hulu)',
    pilar: 'Pilar 1 & 5 · Keterbukaan Pra-Seleksi & Sekat Sumbangan',
    akarMasalah: 'R1 (Diskresi) & R5 (Pasar Perantara)',
    indikatorTabel5: 'Diskresi & Jejak — Batas pengecualian diumumkan sejak awal (Pasal 32 ayat 3)',
    ringkasan:
      'Memastikan kuota mandiri, kewajiban afirmasi min. 20% (Pasal 7), bobot UTBK vs internal, batas porsi pengecualian, dan sekat sumbangan dipublikasikan sebelum pendaftaran dibuka.',
    accentColor: 'border-l-cyan-500',
    nextModule: 'lawan_perantara',
    nextLabel: 'Lawan Pasar Perantara (P5)',
  },
  lawan_perantara: {
    tahap: 'Tahap 1 · Sebelum Seleksi (KAWAL Hulu)',
    pilar: 'Pilar 5 · Lawan Pasar Perantara & Norma Deskriptif',
    akarMasalah: 'R5 (Pasar Perantara & Norma)',
    indikatorTabel5: 'Kepercayaan — Persepsi kewajaran seleksi dalam SPI Pendidikan',
    ringkasan:
      'Mempersempit pasar calo sejak hulu lewat pernyataan resmi tidak ada jalur berbayar, IPI dipilih setelah lulus lewat Virtual Account PTN, komitmen mitra bimbel, dan modul "Kursi Kampus Bukan Komoditas".',
    accentColor: 'border-l-pink-500',
    nextModule: 'lapor_aman',
    nextLabel: 'Buka Kanal Lapor Aman (P4)',
  },
  lapor_aman: {
    tahap: 'Tahap 1 · Sebelum Seleksi (KAWAL Hulu)',
    pilar: 'Pilar 4 · Aman Melapor Sejak Pendaftaran',
    akarMasalah: 'R3 (Korban & Saksi Memilih Diam)',
    indikatorTabel5: 'Pelaporan — Median waktu triase ≤5 hari kerja; laporan sebelum pengumuman',
    ringkasan:
      'Membuka 3 kategori aduan sejak masa pendaftaran dengan nomor pelacakan, pembatasan identitas pelapor, dan kepastian hukum pemerasan (Pasal 12e UU Tipikor) vs saksi pelaku (Pasal 10A UU 31/2014).',
    accentColor: 'border-l-amber-500',
    nextModule: 'kunci_diskresi',
    nextLabel: 'Masuk Tahap Penetapan (P1)',
  },
  kunci_diskresi: {
    tahap: 'Tahap 2 · Saat Penetapan (KAWAL Kunci)',
    pilar: 'Pilar 1 · Kunci Diskresi & Sekat Sumbangan',
    akarMasalah: 'R1 (Diskresi Pengambil Keputusan Tidak Terlacak)',
    indikatorTabel5: 'Jejak & Diskresi — % keputusan berlog lengkap & pengecualian beralasan/bukti',
    ringkasan:
      'Skor utama berasal dari UTBK/tes pihak ketiga. Komponen internal dinilai 2 penilai acak tanpa identitas peserta dan tanpa info IPI ("sekat sumbangan"), dengan penelaah pengecualian terotasi acak & akun 2FA.',
    accentColor: 'border-l-indigo-500',
    nextModule: 'hash_simulator',
    nextLabel: 'Uji Sidik Digital SHA-256',
  },
  hash_simulator: {
    tahap: 'Tahap 2 · Saat Penetapan (KAWAL Kunci)',
    pilar: 'Pilar 1 · Simulator Sidik Digital (SHA-256)',
    akarMasalah: 'R1 (Perubahan Skor Diam-Diam Sebelum/Saat Rapat)',
    indikatorTabel5: 'Jejak — Deteksi instan setiap perubahan setelah hash diumumkan',
    ringkasan:
      'Sebelum rapat penetapan, sidik digital (SHA-256) tabel skor diumumkan. Mengubah satu skor atau status kelulusan setelah hash dikunci seketika mengubah hash dan memicu sinyal anomali log P2 + antrean HITL.',
    accentColor: 'border-l-blue-500',
    nextModule: 'auditabilitas',
    nextLabel: 'Lanjut ke Auditabilitas Hasil (P2)',
  },
  auditabilitas: {
    tahap: 'Tahap 3 · Setelah Pengumuman (KAWAL Uji)',
    pilar: 'Pilar 2 · Auditabilitas Hasil (Data 3 Lapis & Skor Risiko)',
    akarMasalah: 'R2 (Asimetri Informasi Peserta & Publik)',
    indikatorTabel5: 'Deteksi — Proporsi sinyal risiko terverifikasi (4 sinyal real-time)',
    ringkasan:
      'Membuka data 3 lapis (peserta, publik dengan penggabungan pita <5 sesuai UU 27/2022, pengawas) dan menghitung Skor Risiko 4 sinyal untuk menentukan urutan pemeriksaan—bukan sebagai tuduhan.',
    accentColor: 'border-l-violet-500',
    nextModule: 'peta_risiko',
    nextLabel: 'Lihat Skor Risiko & Antrean Audit',
  },
  peta_risiko: {
    tahap: 'Tahap 3 · Setelah Pengumuman (KAWAL Uji)',
    pilar: 'Pilar 2 · Skor Risiko PTN & Antrean Pemeriksaan',
    akarMasalah: 'R2 (Asimetri Informasi) & R4 (Pengawasan Terfokus)',
    indikatorTabel5: 'Deteksi — Prioritisasi pemeriksaan berbasis 4 sinyal per PTN',
    ringkasan:
      'Menampilkan matriks skor risiko 4 sinyal untuk 5 PTN uji coba beserta antrean pemeriksaan yang diurutkan otomatis berdasarkan gabungan sinyal inversi, porsi pengecualian, anomali log, dan laporan permintaan uang.',
    accentColor: 'border-l-teal-500',
    nextModule: 'pengawasan_publik',
    nextLabel: 'Wadah Pengawasan Publik (P3)',
  },
  pengawasan_publik: {
    tahap: 'Tahap 3 · Setelah Pengumuman (KAWAL Uji)',
    pilar: 'Pilar 3 · Konsorsium Pemantau & Ombudsman RI',
    akarMasalah: 'R4 (Pengawasan Internal Tanpa Konsekuensi)',
    indikatorTabel5: 'Konsekuensi — Rapor Transparansi tahunan & temuan ke Ombudsman (Pasal 38 UU 37/2008)',
    ringkasan:
      'Mahasiswa lintas kampus (dilarang memantau kampus asal, wajib deklarasi bebas konflik kepentingan, pelatihan KPK berkredit) menguji data publik P2, menerbitkan Rapor Transparansi, dan melapor ke Ombudsman RI.',
    accentColor: 'border-l-emerald-500',
    nextModule: 'pengunci_tindak_lanjut',
    nextLabel: 'Buka Pengunci Tindak Lanjut',
  },
  pengunci_tindak_lanjut: {
    tahap: 'Governance · Pengunci Siklus Akuntabilitas',
    pilar: 'Pengunci · Satu Mekanisme Triase & Kuota Bersyarat',
    akarMasalah: 'R4 (Temuan Tidak Berujung Konsekuensi)',
    indikatorTabel5: 'Konsekuensi — % rekomendasi ditindaklanjuti tepat waktu + kepatuhan kuota',
    ringkasan:
      'Menyatukan sinyal P2, laporan P4, dan temuan P3 ke meja triase Inspektorat Jenderal (≤5 hari kerja) untuk diarahkan ke Itjen (administratif), Ombudsman (maladministrasi), atau KPK/APH (pidana), serta mengikat kuota mandiri bersyarat 2028.',
    accentColor: 'border-l-amber-500',
    nextModule: 'persetujuan',
    nextLabel: 'Buka Antrean Persetujuan (HITL)',
  },
  monev: {
    tahap: 'Governance · Monitoring, Evaluasi & Peta Jalan',
    pilar: 'Evaluasi Sistemik · Tabel 4 & Tabel 5 Policy Brief',
    akarMasalah: 'Seluruh Akar R1–R5 & Evaluasi Uji Coba 2027–2028',
    indikatorTabel5: '6 Dimensi: Jejak, Diskresi, Deteksi, Konsekuensi, Pelaporan, Kepercayaan',
    ringkasan:
      'Memantau capaian 6 dimensi indikator Tabel 5, rancangan evaluasi difference-in-differences (bila PTN pembanding tersedia), serta progres 4 tahap peta jalan menuju revisi Permendiktisaintek 3/2026.',
    accentColor: 'border-l-sky-500',
    nextModule: 'privasi_data',
    nextLabel: 'Cek Privasi & UU PDP 27/2022',
  },
  whistleblowing: {
    tahap: 'Governance · Manajemen Pengaduan P4',
    pilar: 'Pilar 4 & Pengunci · Meja Penanganan Laporan Masuk',
    akarMasalah: 'R3 (Pelapor Takut & Tidak Pasti)',
    indikatorTabel5: 'Pelaporan — Triase ≤5 hari kerja & perlindungan pelapor/saksi pelaku',
    ringkasan:
      'Pengelolaan lengkap seluruh aduan warga kampus, penyaringan bukti sebelum/sesudah pengumuman, penentuan status hukum pelapor vs saksi pelaku, dan pelacakan pemenuhan SLA 5 hari kerja.',
    accentColor: 'border-l-rose-500',
    nextModule: 'pengunci_tindak_lanjut',
    nextLabel: 'Proses di Triase Tunggal',
  },
  persetujuan: {
    tahap: 'Governance · Human-in-the-Loop (HITL)',
    pilar: 'Pengunci · Persetujuan Berjenjang Keputusan Kritis',
    akarMasalah: 'R1 & R4 (Mencegah Eskalasi/Pembukaan Log Tanpa Kendali)',
    indikatorTabel5: 'Konsekuensi & Jejak — Setiap tindakan luar biasa disetujui pejabat berwenang',
    ringkasan:
      'Tindakan sensitif seperti pembukaan log penuh data individu, eskalasi dugaan pidana ke KPK/APH, investigasi anomali pasca-hash, dan pembatasan kuota mandiri mensyaratkan persetujuan manusia eksplisit.',
    accentColor: 'border-l-orange-500',
    nextModule: 'monev',
    nextLabel: 'Tinjau Indikator Monev',
  },
  manajemen_pengguna: {
    tahap: 'Governance · Kontrol Akses & Rotasi Penelaah',
    pilar: 'Pilar 1 · Akun Pribadi, 2FA, & Rotasi Acak',
    akarMasalah: 'R1 (Berbagi Akun & Kolusi Penelaah Tetap)',
    indikatorTabel5: 'Jejak — 100% akun pribadi ber-2FA & grup rotasi penelaah aktif',
    ringkasan:
      'Mengatur hak akses berbasis peran (RBAC) 6 aktor KAWAL, memastikan autentikasi ganda (2FA) pada setiap akun panitia/pengawas, serta menjadwalkan rotasi acak penelaah pengecualian (Fišar dkk., 2021).',
    accentColor: 'border-l-slate-500',
    nextModule: 'privasi_data',
    nextLabel: 'Tata Kelola Data & Privasi',
  },
  privasi_data: {
    tahap: 'Governance · Privasi & Tata Kelola Data',
    pilar: 'Pilar 2 & 4 · Kepatuhan UU PDP No. 27/2022',
    akarMasalah: 'Risiko Identifikasi Ulang Peserta & Kebocoran Identitas Pelapor',
    indikatorTabel5: 'Pelaporan & Deteksi — Penggabungan pita <5 peserta & masking pelapor',
    ringkasan:
      'Mengendalikan aturan privasi: penggabungan otomatis pita skor dengan <5 peserta, penyamaran identitas pelapor P4, persetujuan pertukaran data antarinstansi (Itjen–Ombudsman–KPK), dan audit log akses.',
    accentColor: 'border-l-emerald-600',
  },
};

interface ModuleNarrativeBannerProps {
  module: AppModule;
  onNavigate?: (module: AppModule) => void;
}

export const ModuleNarrativeBanner: React.FC<ModuleNarrativeBannerProps> = ({
  module,
  onNavigate,
}) => {
  const meta = MODULE_NARRATIVES[module];

  return (
    <div
      className={`mb-5 rounded-2xl border border-slate-200 border-l-4 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900/80 ${meta.accentColor}`}
    >
      <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1 text-teal-700 dark:text-teal-400">
              <BookOpen className="h-3.5 w-3.5" />
              {meta.tahap}
            </span>
            <span>·</span>
            <span>{meta.pilar}</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {meta.ringkasan}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-0.5 text-xs text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <ShieldAlert className="h-3.5 w-3.5 text-rose-500" />
              <strong className="font-semibold text-slate-800 dark:text-slate-200">Akar Masalah:</strong>{' '}
              {meta.akarMasalah}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Target className="h-3.5 w-3.5 text-amber-500" />
              <strong className="font-semibold text-slate-800 dark:text-slate-200">Indikator Tabel 5:</strong>{' '}
              {meta.indikatorTabel5}
            </span>
          </div>
        </div>

        {meta.nextModule && meta.nextLabel && onNavigate && (
          <button
            type="button"
            onClick={() => onNavigate(meta.nextModule!)}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-800 transition hover:border-teal-500/50 hover:bg-teal-50 hover:text-teal-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 lg:self-center"
          >
            <span>{meta.nextLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
