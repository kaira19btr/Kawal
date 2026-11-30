import React, { useState } from 'react';
import {
  ArrowRight,
  Lock,
  BarChart3,
  Scale,
  MessageSquareWarning,
  Ban,
  CheckCircle2,
  ChevronDown,
  ShieldAlert,
  Sun,
  Moon,
  Compass,
  BookOpen,
  Cpu,
  AlertTriangle,
  Fingerprint,
  ShieldCheck,
} from 'lucide-react';
import { KawalLogo } from '../components/KawalLogo';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { GradientButton } from '../components/ui/gradient-button';
import { PTNProfile } from '../types';
import {
  LANDING_FAQS,
  POLICY_OPTIONS_TABLE3,
  POLICY_STATS,
  POLICY_TIMELINE_TABLE1,
  ROADMAP_TABLE4,
  ROOT_PROBLEMS,
} from '../data/mockData';

interface LandingViewProps {
  ptns: PTNProfile[];
  isDark: boolean;
  onToggleTheme: () => void;
  onGoLogin: () => void;
  onStartGuidedDemo: () => void;
  onOpenLogoPhilosophy: () => void;
  onOpenArchitecture: () => void;
  onOpenMetricModal: (title: string, value: string, explanation: string, basis: string) => void;
}

const PILLARS_SUMMARY = [
  {
    code: 'P1',
    root: 'Menjawab R1',
    title: 'Kunci Diskresi',
    accent: 'from-blue-600 to-cyan-500',
    icon: Lock,
    points: [
      'Skor utama dari UTBK atau tes pihak ketiga di luar jangkauan pengambil keputusan.',
      'Komponen internal dibatasi bobotnya dan dinilai 2 penilai acak tanpa identitas & tanpa info IPI ("sekat sumbangan").',
      'Sidik digital (hash SHA-256) tabel skor diumumkan sebelum rapat penetapan; penelaah pengecualian dirotasi acak dengan akun 2FA.',
    ],
  },
  {
    code: 'P2',
    root: 'Menjawab R2',
    title: 'Auditabilitas Hasil',
    accent: 'from-indigo-600 to-violet-500',
    icon: BarChart3,
    points: [
      'Informasi dibuka dalam 3 lapis: peserta (skor & peringkat pribadi), publik (sebaran pita skor), dan pengawas (tabel lengkap & log).',
      'Pita berisi <5 peserta digabung otomatis sesuai UU PDP No. 27/2022 untuk mencegah identifikasi ulang.',
      'Skor Risiko Integritas Seleksi dari 4 sinyal (inversi, porsi pengecualian, anomali log, aduan uang) menentukan urutan pemeriksaan, bukan tuduhan.',
    ],
  },
  {
    code: 'P3',
    root: 'Menjawab R4',
    title: 'Wadah Pengawasan Publik',
    accent: 'from-teal-600 to-emerald-500',
    icon: Scale,
    points: [
      'Ombudsman RI menjadi jangkar pengawasan eksternal karena rekomendasinya wajib dilaksanakan (Pasal 38 UU 37/2008).',
      'Konsorsium Pemantau Integritas Seleksi (mahasiswa lintas kampus, dilarang memantau kampus asal, deklarasi konflik kepentingan, berkredit SKS & dilatih KPK).',
      'Menerbitkan Rapor Transparansi tahunan per PTN dan mendorong kuota mandiri bersyarat kepatuhan.',
    ],
  },
  {
    code: 'P4',
    root: 'Menjawab R3',
    title: 'Aman Melapor',
    accent: 'from-amber-500 to-orange-500',
    icon: MessageSquareWarning,
    points: [
      'Kanal laporan dibuka sejak pendaftaran dengan 3 kategori (keluhan layanan, permintaan uang, dugaan kolusi), nomor pelacakan, & triase ≤5 hari kerja.',
      'Pedoman bersama KPK–Kejaksaan: pelapor permintaan uang sebelum pengumuman diperlakukan sebagai pelapor (Pasal 12e UU Tipikor).',
      'Pemberi suap kolusif yang membantu mengungkap perkara diproses sebagai saksi pelaku (Pasal 10A UU 31/2014) dengan perlindungan LPSK.',
    ],
  },
  {
    code: 'P5',
    root: 'Menjawab R5',
    title: 'Lawan Pasar Perantara',
    accent: 'from-rose-600 to-pink-500',
    icon: Ban,
    points: [
      'Pernyataan tegas "tidak ada jalur berbayar"; IPI dipilih setelah peserta lulus; pembayaran hanya via Virtual Account atas nama PTN.',
      'Kemendikdasmen & dinas pendidikan menegaskan percaloan sebagai pelanggaran etik dan mewajibkan sekolah meneruskan tawaran ke kanal P4.',
      'Komitmen integritas sukarela asosiasi bimbel/konsultan serta modul norma deskriptif "Kursi Kampus Bukan Komoditas".',
    ],
  },
];

export const LandingView: React.FC<LandingViewProps> = ({
  ptns,
  isDark,
  onToggleTheme,
  onGoLogin,
  onStartGuidedDemo,
  onOpenLogoPhilosophy,
  onOpenArchitecture,
  onOpenMetricModal,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedHeroPtnId, setSelectedHeroPtnId] = useState<string>(ptns[0]?.id || 'PTN-01');
  const activeHeroPtn = ptns.find((p) => p.id === selectedHeroPtnId) || ptns[0];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0b1325] dark:text-slate-100">
      {/* Sticky Public Top Bar */}
      <nav className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/88 backdrop-blur-md dark:border-slate-800 dark:bg-[#0b1325]/88">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <KawalLogo
            size="sm"
            variant={isDark ? 'dark' : 'light'}
            showWordmark
            onClick={onOpenLogoPhilosophy}
          />

          <div className="hidden items-center gap-7 text-xs font-bold text-slate-600 dark:text-slate-300 md:flex">
            <a href="#paradoks" className="hover:text-teal-600 dark:hover:text-teal-400">
              Paradoks & Data
            </a>
            <a href="#pilar" className="hover:text-teal-600 dark:hover:text-teal-400">
              5 Pilar + Pengunci
            </a>
            <a href="#opsi" className="hover:text-teal-600 dark:hover:text-teal-400">
              Opsi Kebijakan
            </a>
            <a href="#roadmap" className="hover:text-teal-600 dark:hover:text-teal-400">
              Peta Jalan 2027–2028
            </a>
            <a href="#faq" className="hover:text-teal-600 dark:hover:text-teal-400">
              FAQ
            </a>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenArchitecture}
              className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:inline-flex"
            >
              <Cpu className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
              Arsitektur
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Ganti tema terang/gelap"
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={onGoLogin}
              className="rounded-xl bg-[#101d3b] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#1a2f5e] dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
            >
              Masuk Prototipe
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[#0c1630] via-[#152a56] to-[#115a60] py-16 text-white lg:py-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-[540px] w-[540px] rounded-full border border-cyan-300/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-[360px] w-[360px] rounded-full bg-teal-400/10 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <div
                onClick={onOpenLogoPhilosophy}
                className="cursor-pointer rounded-2xl border border-white/15 bg-white/8 p-2.5 backdrop-blur-sm transition hover:border-cyan-300/40"
              >
                <KawalLogo size="lg" variant="dark" />
              </div>
              <div>
                <span className="inline-block rounded-lg border border-amber-300/30 bg-amber-400/15 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-amber-200">
                  Policy Brief · Beyond Rules, Building a Culture of Integrity
                </span>
                <p className="mt-1.5 text-xs text-cyan-200">
                  Klik perisai logo KAWAL untuk menelusuri filosofi 5 nodus orbit
                </p>
              </div>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="bg-gradient-to-r from-white via-cyan-200 to-teal-300 bg-clip-text text-transparent">
                Kursi Kampus{' '}
              </span>
              <span className="bg-gradient-to-r from-amber-200 via-amber-300 to-cyan-300 bg-clip-text text-transparent">
                Bukan Komoditas.
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              <strong>KAWAL</strong> adalah siklus akuntabilitas seleksi mandiri PTN yang mengikat pencegahan diskresi (P1), auditabilitas 3 lapis (P2), pengawasan mahasiswa &amp; Ombudsman (P3), pelaporan aman sebelum pengumuman (P4), serta pemutusan pasar perantara (P5) dalam satu mekanisme tindak lanjut.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <GradientButton variant="gold" onClick={onGoLogin}>
                <span>Masuk ke Dasbor Simulasi (6 Peran)</span>
                <ArrowRight className="h-4 w-4" />
              </GradientButton>
              <button
                type="button"
                onClick={onStartGuidedDemo}
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <Compass className="h-4 w-4 text-amber-300" />
                <span>Jalankan Tur Siklus Interaktif</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
              <span>• Uji coba 5 PTN fiktif lintas status (PTN-BH, PTN-BLU, PTN-Satker)</span>
              <span>• Hash SHA-256 nyata via Web Crypto</span>
              <span>• 100% simulasi lokal tanpa API eksternal</span>
            </div>
          </div>

          {/* Right: Interactive KAWAL 2027 Trial & Integrity Monitor (Non-map) */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/20 bg-white/8 p-5 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3 text-xs">
                <span className="font-bold uppercase tracking-wider text-cyan-200">
                  Simulasi Uji Coba KAWAL 2027
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenMetricModal(
                      'Kohort Uji Coba KAWAL 2027',
                      `${ptns.length} PTN · 60 Peserta`,
                      'Uji coba sukarela melibatkan 5 PTN fiktif dengan status PTN-BH, PTN-BLU, dan PTN-Satker (3 di antaranya memiliki prodi Kedokteran) dan 60 rekam peserta simulasi lintas jalur.',
                      'Tabel 4 Tahap I–II Policy Brief KAWAL'
                    )
                  }
                  className="rounded-md bg-emerald-400/20 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-200 transition hover:bg-emerald-400/35"
                >
                  <AnimatedCounter target={ptns.length} /> PTN · <AnimatedCounter target={60} /> PESERTA DUMMY
                </button>
              </div>

              {/* Interactive PTN selector pills */}
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {ptns.map((p) => {
                  const active = p.id === activeHeroPtn?.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedHeroPtnId(p.id)}
                      className={`rounded-xl border px-2.5 py-1.5 text-xs font-bold transition ${
                        active
                          ? 'border-amber-300 bg-amber-400/20 text-amber-200'
                          : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/12 hover:text-white'
                      }`}
                    >
                      <span className="font-mono">{p.code}</span>
                    </button>
                  );
                })}
              </div>

              {/* Selected PTN snapshot */}
              {activeHeroPtn && (
                <button
                  type="button"
                  onClick={() =>
                    onOpenMetricModal(
                      `Profil Kepatuhan Pra-Seleksi — ${activeHeroPtn.name}`,
                      `${activeHeroPtn.kuotaMandiri.toLocaleString('id-ID')} Kursi (${activeHeroPtn.status})`,
                      `Lokasi: ${activeHeroPtn.city}, ${activeHeroPtn.province}. Afirmasi dialokasikan sebesar ${activeHeroPtn.afirmasiPersen}% (ambang minimal Pasal 7 adalah 20%), dengan batas porsi pengecualian maksimal ${activeHeroPtn.batasPengecualianPersen}%. Status Hash SHA-256: ${activeHeroPtn.hashStatus}.`,
                      'Pasal 7 & Pasal 32 Permendiktisaintek 3/2026'
                    )
                  }
                  className="mt-3.5 block w-full rounded-2xl border border-white/15 bg-[#0b152c]/75 p-4 text-left transition hover:border-cyan-300/40"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-semibold text-cyan-200">
                        {activeHeroPtn.status}
                        {activeHeroPtn.hasKedokteran ? ' · Ada Prodi Kedokteran' : ''}
                      </div>
                      <h3 className="mt-0.5 text-base font-extrabold text-white">
                        {activeHeroPtn.name}
                      </h3>
                    </div>
                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold ${
                        activeHeroPtn.hashStatus === 'Anomali Terdeteksi'
                          ? 'bg-rose-500/25 text-rose-200'
                          : 'bg-emerald-500/25 text-emerald-200'
                      }`}
                    >
                      {activeHeroPtn.hashStatus}
                    </span>
                  </div>

                  <div className="mt-3.5 grid grid-cols-3 gap-2.5 border-t border-white/10 pt-3 text-xs">
                    <div>
                      <div className="text-[10px] text-slate-400">Kuota Mandiri</div>
                      <div className="mt-0.5 font-mono text-sm font-extrabold tabular-nums text-white">
                        <AnimatedCounter target={activeHeroPtn.kuotaMandiri} duration={650} />
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Afirmasi (Ps. 7)</div>
                      <div className="mt-0.5 font-mono text-sm font-extrabold tabular-nums text-emerald-300">
                        <AnimatedCounter target={activeHeroPtn.afirmasiPersen} duration={650} suffix="%" />
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Batas Pengecualian</div>
                      <div className="mt-0.5 font-mono text-sm font-extrabold tabular-nums text-amber-300">
                        Maks. <AnimatedCounter target={activeHeroPtn.batasPengecualianPersen} duration={650} suffix="%" />
                      </div>
                    </div>
                  </div>
                </button>
              )}

              {/* Cycle Lock Guarantees */}
              <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() =>
                    onOpenMetricModal(
                      'Sidik Digital SHA-256 Pra-Rapat (Pilar 1)',
                      'Hash Web Crypto Nyata',
                      'Sebelum rapat penetapan kelulusan, tabel skor seluruh peserta dikunci menghasilkan sidik digital SHA-256 yang diumumkan. Mengubah satu skor atau status kelulusan setelahnya mengubah hash dan memicu sinyal anomali.',
                      'Pilar 1 Kunci Diskresi · R1'
                    )
                  }
                  className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-white/5 px-3 py-2.5 text-left text-xs transition hover:border-cyan-300/40 hover:bg-white/10"
                >
                  <Fingerprint className="h-4 w-4 shrink-0 text-cyan-300" />
                  <div>
                    <div className="font-bold text-white">Hash SHA-256 Pra-Rapat</div>
                    <div className="text-[11px] text-slate-300">Deteksi mutasi skor instan</div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenMetricModal(
                      'Sekat Sumbangan & Pembayaran Resmi (P1 & P5)',
                      'IPI Setelah Lulus',
                      'Komponen internal dinilai 2 penilai acak tanpa identitas dan tanpa informasi IPI. Pilihan IPI baru dibuka setelah kelulusan dan pembayaran hanya sah lewat Virtual Account atas nama PTN.',
                      'Pilar 1 & Pilar 5 Policy Brief KAWAL'
                    )
                  }
                  className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-white/5 px-3 py-2.5 text-left text-xs transition hover:border-amber-300/40 hover:bg-white/10"
                >
                  <ShieldCheck className="h-4 w-4 shrink-0 text-amber-300" />
                  <div>
                    <div className="font-bold text-white">Sekat Sumbangan Aktif</div>
                    <div className="text-[11px] text-slate-300">IPI dipilih setelah lulus</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Aggregate National Stats Strip (Policy Brief 2026 facts) */}
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-slate-100 px-4 py-6 dark:divide-slate-800 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          <button
            type="button"
            onClick={() =>
              onOpenMetricModal(
                'Kursi Seleksi Mandiri PTN 2026',
                `${POLICY_STATS.kursiMandiri2026.toLocaleString('id-ID')} Kursi`,
                `Dari total ${POLICY_STATS.totalKursi2026.toLocaleString('id-ID')} kursi PTN 2026, jalur mandiri menampung 186.164 kursi atau 29,2%. Jalur ini rawan diskresi karena aturan transparansi saat ini berhenti sebelum penetapan hasil.`,
                'Panitia SNPMB (2026) · Bagian 1 & 2 Policy Brief KAWAL'
              )
            }
            className="p-3 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/40 lg:pl-0"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Kursi Seleksi Mandiri 2026
            </div>
            <div className="mt-1 font-display text-3xl font-extrabold text-[#101d3b] dark:text-amber-300">
              <AnimatedCounter target={POLICY_STATS.kursiMandiri2026} />
            </div>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              Dari total <AnimatedCounter target={POLICY_STATS.totalKursi2026} /> kursi PTN (
              <strong><AnimatedCounter target={29.2} decimals={1} suffix="%" /></strong> · Panitia SNPMB, 2026)
            </p>
          </button>

          <button
            type="button"
            onClick={() =>
              onOpenMetricModal(
                'Tingkat Keketatan SNBT 2026',
                `${POLICY_STATS.persenDiterimaSnbt2026}%`,
                'Sebanyak 256.369 peserta diterima dari 871.496 pendaftar SNBT 2026; tingginya persaingan dan pengalihan sisa kuota ke jalur mandiri mendorong orang tua mencari kepastian kursi.',
                'Panitia SNPMB (2026) · Latar Belakang Policy Brief'
              )
            }
            className="p-3 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/40"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Persaingan SNBT 2026
            </div>
            <div className="mt-1 font-display text-3xl font-extrabold text-[#101d3b] dark:text-cyan-300">
              <AnimatedCounter target={POLICY_STATS.persenDiterimaSnbt2026} decimals={2} suffix="%" />
            </div>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              <AnimatedCounter target={256369} /> diterima dari <AnimatedCounter target={871496} /> pendaftar; sisa kuota dialihkan ke mandiri
            </p>
          </button>

          <button
            type="button"
            onClick={() =>
              onOpenMetricModal(
                'Kewajiban Afirmasi Calon Kurang Mampu (Pasal 7)',
                `Min. ${POLICY_STATS.targetAfirmasiMin}%`,
                'Pasal 7 Permendiktisaintek Nomor 3 Tahun 2026 mewajibkan alokasi minimal 20% bagi calon mahasiswa kurang mampu. Apabila kursi berprestasi/mandiri diperjualbelikan, kuota kelompok rentan terancam tergerus.',
                'Pasal 7 Permendiktisaintek 3/2026 & SDGs Target 4.3'
              )
            }
            className="p-3 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/40"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Kewajiban Afirmasi (Pasal 7)
            </div>
            <div className="mt-1 font-display text-3xl font-extrabold text-teal-700 dark:text-teal-400">
              Min. <AnimatedCounter target={POLICY_STATS.targetAfirmasiMin} suffix="%" />
            </div>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              Calon kurang mampu (Permendiktisaintek 3/2026) terancam bila kursi dibeli
            </p>
          </button>

          <button
            type="button"
            onClick={() =>
              onOpenMetricModal(
                'Arsitektur Siklus Akuntabilitas KAWAL',
                '5 Pilar + 1 Pengunci',
                'Menggabungkan P1 Kunci Diskresi, P2 Auditabilitas 3 Lapis, P3 Wadah Pengawasan Publik (Konsorsium & Ombudsman), P4 Aman Melapor, dan P5 Lawan Pasar Perantara ke dalam satu mekanisme triase tindak lanjut ≤5 hari kerja.',
                'Bagian 5 Policy Brief KAWAL'
              )
            }
            className="p-3 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/40"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Arsitektur KAWAL
            </div>
            <div className="mt-1 font-display text-3xl font-extrabold text-indigo-700 dark:text-indigo-400">
              <AnimatedCounter target={5} /> Pilar + <AnimatedCounter target={1} />
            </div>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              Menutup R1–R5 dengan satu mekanisme triase tindak lanjut ≤5 hari kerja
            </p>
          </button>
        </div>
      </section>

      {/* Section: Paradox & Timeline Table 1 */}
      <section id="paradoks" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="max-w-3xl">
          <div className="text-xs font-extrabold uppercase tracking-widest text-teal-700 dark:text-teal-400">
            Bagian 3.1 Policy Brief · Rumusan Masalah
          </div>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Paradoks: Transparan di Depan, Gelap di Belakang
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Sejak perkara suap penerimaan mahasiswa baru 2022 hingga operasi tangkap tangan Agustus 2026, pemerintah telah menerbitkan dua peraturan menteri dan KPK menerbitkan dua surat edaran. Seluruh instrumen itu bekerja <strong>sebelum seleksi</strong>, sedangkan transaksi terjadi pada keputusan yang tidak dapat diuji sesudahnya.
          </p>
        </div>

        {/* Sebelum / Saat / Sesudah 3-card paradox */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <button
            type="button"
            onClick={() =>
              onOpenMetricModal(
                '01 · Sebelum Seleksi — Aturan Bekerja di Depan',
                'Transparan di Hulu',
                'PTN wajib mengumumkan kuota per program studi, kriteria seleksi, afirmasi minimal 20% (Pasal 7), rincian biaya, dan kanal pengaduan sebelum pendaftaran dibuka.',
                'Bagian 3.1 Policy Brief & Pasal 32 Permendiktisaintek 3/2026'
              )
            }
            className="rounded-2xl border border-slate-200 bg-white p-6 text-left transition hover:border-emerald-400 dark:border-slate-800 dark:bg-slate-900"
          >
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              01 · Sebelum Seleksi
            </span>
            <h3 className="mt-2 text-lg font-extrabold">Aturan Bekerja di Depan</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              PTN wajib mengumumkan kuota per program studi, kriteria, afirmasi minimal 20%, biaya, dan kanal pengaduan sebelum pendaftaran.
            </p>
          </button>

          <button
            type="button"
            onClick={() =>
              onOpenMetricModal(
                '02 · Saat Penetapan — Diskresi Tanpa Standar Jejak',
                'Celah Pasal 32 Ayat (5)',
                'Pasal 32 ayat (5) Permendiktisaintek 3/2026 menyerahkan penetapan hasil kepada pemimpin PTN bersama tim seleksi tanpa standar sistem maupun jejak perubahan skor internal sebelum hash dikunci.',
                'Bagian 3.1 & R1 Policy Brief KAWAL'
              )
            }
            className="rounded-2xl border border-slate-200 bg-white p-6 text-left transition hover:border-amber-400 dark:border-slate-800 dark:bg-slate-900"
          >
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              02 · Saat Penetapan
            </span>
            <h3 className="mt-2 text-lg font-extrabold">Diskresi Tanpa Standar Jejak</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Pasal 32 ayat (5) Permendiktisaintek 3/2026 menyerahkan penetapan hasil kepada pemimpin PTN bersama tim seleksi tanpa standar sistem maupun jejak perubahan skor internal.
            </p>
          </button>

          <button
            type="button"
            onClick={() =>
              onOpenMetricModal(
                '03 · Setelah Pengumuman — Celah Akuntabilitas',
                'Pasal 32 Ayat (6)',
                'Pasal 32 ayat (6) hanya membuka jumlah lulus, sisa kuota, masa sanggah, dan kanal. Korban takut melapor sebelum pengumuman dan temuan tidak memiliki konsekuensi mengikat.',
                'Bagian 3.1 Policy Brief KAWAL'
              )
            }
            className="rounded-2xl border border-rose-300 bg-rose-50/70 p-6 text-left transition hover:border-rose-500 dark:border-rose-500/40 dark:bg-rose-950/25"
          >
            <span className="text-xs font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              03 · Setelah Pengumuman
            </span>
            <h3 className="mt-2 text-lg font-extrabold">Celah Akuntabilitas</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Pasal 32 ayat (6) hanya membuka jumlah lulus, sisa kuota, masa sanggah, dan kanal. Korban takut melapor sebelum pengumuman, dan temuan belum berujung konsekuensi mengikat.
            </p>
          </button>
        </div>

        {/* Table 1 Policy & Case Timeline */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
            Tabel 1. Respons Kebijakan dan Perkara Seleksi Mandiri, 2022–2026 (Klik baris untuk detail)
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="px-5 py-3">Tahun</th>
                  <th className="px-5 py-3">Respons Kebijakan</th>
                  <th className="px-5 py-3">Yang Diwajibkan</th>
                  <th className="px-5 py-3">Perkara</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {POLICY_TIMELINE_TABLE1.map((row) => (
                  <tr
                    key={row.tahun}
                    onClick={() =>
                      onOpenMetricModal(
                        `Respons Kebijakan ${row.tahun} — ${row.respons}`,
                        row.tahun,
                        `Kewajiban regulasi: ${row.diwajibkan}. Catatan perkara yang tetap terjadi: ${row.perkara}.`,
                        'Tabel 1 Policy Brief KAWAL (2022–2026)'
                      )
                    }
                    className="cursor-pointer transition hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <td className="px-5 py-3.5 font-mono font-bold text-slate-900 dark:text-white">
                      {row.tahun}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-slate-800 dark:text-slate-200">
                      {row.respons}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600 dark:text-slate-300">
                      {row.diwajibkan}
                    </td>
                    <td className="px-5 py-3.5 text-rose-700 dark:text-rose-300">{row.perkara}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 5 Root Problems Grid */}
        <div className="mt-10">
          <h3 className="text-lg font-extrabold">
            Tabel 2. Lima Akar Masalah Menurut Aktor yang Gagal Menahan Transaksi
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {ROOT_PROBLEMS.map((r) => (
              <button
                key={r.code}
                type="button"
                onClick={() =>
                  onOpenMetricModal(
                    `${r.code} · ${r.title} (${r.actor})`,
                    r.pillar,
                    `${r.evidence} Solusi KAWAL menutup celah ini melalui ${r.pillar}.`,
                    'Tabel 2 Akar Masalah Policy Brief KAWAL'
                  )
                }
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-rose-100 px-2 py-0.5 font-mono text-xs font-extrabold text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
                      {r.code}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">{r.actor}</span>
                  </div>
                  <h4 className="mt-2 text-sm font-extrabold">{r.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {r.evidence}
                  </p>
                </div>
                <div className="mt-3 w-full border-t border-slate-100 pt-2 text-[11px] font-bold text-teal-700 dark:border-slate-800 dark:text-teal-400">
                  Solusi: {r.pillar}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section: 5 Pillars + Pengunci */}
      <section
        id="pilar"
        className="border-y border-slate-200 bg-slate-100/70 py-16 dark:border-slate-800 dark:bg-slate-900/40"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="text-xs font-extrabold uppercase tracking-widest text-teal-700 dark:text-teal-400">
              Bagian 5 Policy Brief · Rekomendasi KAWAL
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Lima Pilar Saling Mengunci, Satu Siklus Akuntabilitas
            </h2>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              Menutup satu akar masalah saja tidak cukup: data hasil (P2) dan laporan korban (P4) hanya bermakna jika terhubung dengan pengawasan eksternal (P3) dan berujung pada mekanisme tindak lanjut.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PILLARS_SUMMARY.map((p) => {
              const Icon = p.icon;
              return (
                <button
                  key={p.code}
                  type="button"
                  onClick={() =>
                    onOpenMetricModal(
                      `${p.code} · ${p.title} (${p.root})`,
                      'Pilar Siklus KAWAL',
                      p.points.join(' '),
                      `Bagian 5 Rekomendasi KAWAL (${p.code})`
                    )
                  }
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xs transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className={`h-2 bg-gradient-to-r ${p.accent}`} />
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="rounded-xl bg-slate-100 p-2 dark:bg-slate-800">
                          <Icon className="h-5 w-5 text-[#101d3b] dark:text-amber-300" />
                        </div>
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                            {p.code} · {p.root}
                          </div>
                          <h3 className="text-base font-extrabold">{p.title}</h3>
                        </div>
                      </div>
                    </div>
                    <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </button>
              );
            })}

            {/* 6th card: Pengunci */}
            <button
              type="button"
              onClick={() =>
                onOpenMetricModal(
                  'Pengunci Sistem — Satu Mekanisme Tindak Lanjut',
                  'Triase ≤5 Hari Kerja',
                  'Setiap sinyal P2, laporan P4, dan temuan Konsorsium P3 masuk ke meja triase Inspektorat Jenderal (≤5 hari kerja) untuk diarahkan ke jalur Administratif (Itjen), Maladministrasi (Ombudsman RI — Pasal 38 UU 37/2008), atau Dugaan Pidana (KPK/APH), dengan insentif kuota mandiri bersyarat.',
                  'Pengunci Siklus Akuntabilitas KAWAL'
                )
              }
              className="overflow-hidden rounded-2xl border-2 border-amber-400/70 bg-gradient-to-br from-[#101d3b] to-[#1a3465] p-5 text-left text-white shadow-md transition hover:border-amber-300"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                <ShieldAlert className="h-4 w-4" />
                Pengunci Sistem
              </div>
              <h3 className="mt-2 text-lg font-extrabold">Satu Mekanisme Tindak Lanjut</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-200">
                Setiap sinyal P2, laporan P4, dan temuan Konsorsium P3 masuk ke meja triase <strong>Inspektorat Jenderal</strong> (≤5 hari kerja) untuk diarahkan sesuai jenisnya:
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-100">
                <li>• <strong>Administratif:</strong> diperiksa Inspektorat Jenderal</li>
                <li>• <strong>Maladministrasi:</strong> ditangani Ombudsman RI (wajib dilaksanakan Pasal 38 UU 37/2008)</li>
                <li>• <strong>Dugaan Pidana:</strong> diteruskan ke KPK atau Aparat Penegak Hukum</li>
                <li>• <strong>Insentif Kepatuhan:</strong> Kuota mandiri bersyarat dalam revisi Permendiktisaintek 3/2026</li>
              </ul>
            </button>
          </div>
        </div>
      </section>

      {/* Section: Policy Options Table 3 & Roadmap Table 4 */}
      <section id="opsi" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-widest text-teal-700 dark:text-teal-400">
              Tabel 3 · Analisis Kebijakan
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold">
              Perbandingan 4 Opsi Kebijakan
            </h2>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
              Opsi D (KAWAL) dipilih sebagai siklus lengkap; apabila uji coba gagal, penghapusan jalur mandiri (Opsi B) menjadi pilihan yang lebih kuat dasarnya.
            </p>
            <div className="mt-4 space-y-3">
              {POLICY_OPTIONS_TABLE3.map((opt) => (
                <button
                  key={opt.opsi}
                  type="button"
                  onClick={() =>
                    onOpenMetricModal(
                      opt.opsi,
                      opt.akarDitutup,
                      `${opt.kelemahan}${opt.dipilih ? ' (Opsi ini dipilih sebagai desain siklus lengkap KAWAL.)' : ''}`,
                      'Tabel 3 Perbandingan Opsi Kebijakan Policy Brief KAWAL'
                    )
                  }
                  className={`block w-full rounded-2xl border p-4 text-left text-xs transition ${
                    opt.dipilih
                      ? 'border-emerald-500 bg-emerald-50/70 hover:border-emerald-600 dark:border-emerald-500/50 dark:bg-emerald-950/25'
                      : 'border-slate-200 bg-white hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-slate-900 dark:text-white">
                      {opt.opsi}
                    </span>
                    <span className="rounded-md bg-slate-200/80 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                      {opt.akarDitutup}
                    </span>
                  </div>
                  <p className="mt-1.5 text-slate-600 dark:text-slate-300">{opt.kelemahan}</p>
                </button>
              ))}
            </div>
          </div>

          <div id="roadmap">
            <div className="text-xs font-extrabold uppercase tracking-widest text-teal-700 dark:text-teal-400">
              Tabel 4 · Tahapan Implementasi
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold">
              Peta Jalan Uji Coba 2027–2028
            </h2>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
              Dimulai dengan uji coba sukarela 3–5 PTN beragam (termasuk prodi kedokteran) dan evaluasi empiris sebelum revisi peraturan menteri pada 2028.
            </p>
            <div className="mt-4 space-y-3">
              {ROADMAP_TABLE4.map((rm) => (
                <button
                  key={rm.id}
                  type="button"
                  onClick={() =>
                    onOpenMetricModal(
                      `${rm.tahap} (${rm.periode})`,
                      `${rm.status} · ${rm.progress}%`,
                      `${rm.kegiatan} Instrumen & pelaku: ${rm.instrumenDanPelaku}.`,
                      'Tabel 4 Peta Jalan Implementasi Policy Brief KAWAL'
                    )
                  }
                  className="block w-full rounded-2xl border border-slate-200 bg-white p-4 text-left text-xs transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-[#101d3b] dark:text-amber-300">
                      {rm.tahap} · {rm.periode}
                    </span>
                    <span className="rounded-md bg-teal-500/15 px-2 py-0.5 font-bold text-teal-700 dark:text-teal-300">
                      {rm.status} (<AnimatedCounter target={rm.progress} suffix="%" />)
                    </span>
                  </div>
                  <p className="mt-1.5 font-medium text-slate-800 dark:text-slate-200">
                    {rm.kegiatan}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                    Instrumen &amp; Pelaku: {rm.instrumenDanPelaku}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section: FAQ */}
      <section
        id="faq"
        className="border-t border-slate-200 bg-slate-100/70 py-16 dark:border-slate-800 dark:bg-slate-900/40"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-teal-700 dark:text-teal-400">
              <BookOpen className="h-3.5 w-3.5" />
              Pertanyaan Kebijakan & Teknis
            </div>
            <h2 className="mt-1 font-display text-3xl font-extrabold">
              Tanya Jawab Seputar Desain KAWAL
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {LANDING_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-slate-900 dark:text-white"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-teal-600' : 'text-slate-400'
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer with prominent PROTOTIPE — DATA FIKTIF banner */}
      <footer className="bg-[#0a1328] py-10 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-6 flex flex-col items-start justify-between gap-3 rounded-2xl border border-amber-400/40 bg-amber-400/10 p-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-5 w-5 shrink-0 text-amber-300" />
              <div className="text-xs">
                <strong className="uppercase tracking-wider text-amber-200">
                  PROTOTIPE — DATA FIKTIF
                </strong>
                <p className="mt-0.5 text-slate-200">
                  Seluruh nama PTN uji coba, nama peserta, angka skor, laporan, dan akun peran di dalam aplikasi ini adalah data simulasi fiktif. Statistik nasional dan ketentuan pasal berasal dari naskah Policy Brief KAWAL 2026.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onGoLogin}
              className="shrink-0 rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-300"
            >
              Uji Coba Sekarang
            </button>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center">
            <KawalLogo size="sm" variant="dark" showWordmark />
            <p className="text-slate-400">
              Mendukung SDGs Target 4.3 (akses setara pendidikan tinggi) &amp; Target 16.5–16.6 (pengurangan suap dan lembaga yang akuntabel).
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
