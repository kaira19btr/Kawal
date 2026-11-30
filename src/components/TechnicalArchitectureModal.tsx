import React from 'react';
import { X, Fingerprint, Activity, MessageSquareWarning, GitMerge, ShieldCheck } from 'lucide-react';

interface TechnicalArchitectureModalProps {
  open: boolean;
  onClose: () => void;
}

const LAYERS = [
  {
    icon: Fingerprint,
    title: 'Lapis 1 · Modul Log Keputusan & Sidik Digital SHA-256 (PTN)',
    color: 'text-indigo-600 dark:text-indigo-400',
    bg: 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-500/30',
    points: [
      'Menghitung komposisi skor utama UTBK/tes pihak ketiga + komponen internal dari 2 penilai acak tanpa identitas dan tanpa info IPI ("sekat sumbangan").',
      'Menerbitkan digest SHA-256 tabel skor sebelum rapat penetapan menggunakan Web Crypto API (crypto.subtle).',
      'Mencatat pelaku (akun pribadi + 2FA), waktu, alasan, dan bukti pengecualian secara kronologis; perubahan pasca-hash langsung ditandai anomali.',
    ],
  },
  {
    icon: Activity,
    title: 'Lapis 2 · Dasbor Skor Risiko Integritas 4 Sinyal (Kemdiktisaintek)',
    color: 'text-teal-600 dark:text-teal-400',
    bg: 'bg-teal-50 dark:bg-teal-950/40 border-teal-200 dark:border-teal-500/30',
    points: [
      'Menghitung 4 sinyal per PTN & prodi: (1) Inversi dalam kategori setara, (2) Porsi pengecualian vs batas pra-seleksi, (3) Anomali log pasca-hash, (4) Laporan permintaan uang P4.',
      'Menyajikan data 3 lapis sesuai UU PDP No. 27/2022: penggabungan pita skor dengan <5 peserta secara otomatis untuk mencegah identifikasi ulang.',
      'Skor hanya menentukan urutan prioritas pemeriksaan pengawas — bukan vonis atau tuduhan otomatis.',
    ],
  },
  {
    icon: MessageSquareWarning,
    title: 'Lapis 3 · Kanal Lapor Aman P4 (Dibuka Sejak Pendaftaran)',
    color: 'text-amber-600 dark:text-amber-400',
    bg: 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-500/30',
    points: [
      'Tiga kategori aduan terstruktur: Keluhan layanan, Permintaan uang, dan Dugaan kolusi, lengkap dengan nomor pelacakan dan pembatasan akses identitas.',
      'Menerapkan Pedoman Bersama KPK–Kejaksaan: pelapor permintaan uang sebelum pengumuman diperlakukan sebagai pelapor (Pasal 12e UU Tipikor); pemberi suap kolusif yang membongkar perkara diproses sebagai saksi pelaku (Pasal 10A UU 31/2014).',
      'Terhubung ke perlindungan LPSK sesuai kriteria.',
    ],
  },
  {
    icon: GitMerge,
    title: 'Lapis 4 · Pengunci Triase Tunggal & Konsorsium Lintas Kampus',
    color: 'text-emerald-600 dark:text-emerald-400',
    bg: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-500/30',
    points: [
      'Seluruh sinyal P2, laporan P4, dan temuan Konsorsium P3 masuk ke meja triase Inspektorat Jenderal (maksimal 5 hari kerja).',
      'Rute tindak lanjut: Administratif (Itjen), Maladministrasi (Ombudsman RI — wajib dilaksanakan Pasal 38 UU 37/2008), Pidana (KPK/APH).',
      'Menghasilkan Rapor Transparansi tahunan & syarat kepatuhan kuota mandiri 2028 (revisi Permendiktisaintek 3/2026).',
    ],
  },
];

export const TechnicalArchitectureModal: React.FC<TechnicalArchitectureModalProps> = ({
  open,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup modal arsitektur"
          className="absolute right-4 top-4 rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div className="rounded-xl bg-[#101d3b] p-2.5 text-cyan-300">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400">
              Arsitektur Sistem & Pembiayaan KAWAL
            </p>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Empat Lapis Komponen Teknis Terpadu
            </h2>
          </div>
        </div>

        <div className="mt-5 grid gap-4">
          {LAYERS.map((layer) => {
            const Icon = layer.icon;
            return (
              <div
                key={layer.title}
                className={`rounded-xl border p-4 ${layer.bg}`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`h-5 w-5 shrink-0 ${layer.color}`} />
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {layer.title}
                  </h3>
                </div>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {layer.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
          <strong>Catatan Pembiayaan (Naskah Policy Brief hlm. 11):</strong> Modul log & hash dibiayai PTN, dasbor skor risiko oleh Kemdiktisaintek, kanal/triase oleh Itjen, pelatihan pemantau oleh KPK & kampus asal, dan edukasi sekolah oleh dinas pendidikan. Sebagian kecil biaya pendaftaran mandiri yang sudah dipungut dapat menjadi sumber dana, dengan besaran nyata dihitung pada Tahap I (Jan–Apr 2027).
        </div>
      </div>
    </div>
  );
};
