import React from 'react';
import { ChevronLeft, ChevronRight, X, Compass, CheckCircle2 } from 'lucide-react';
import { AppModule, UserRole } from '../types';

export interface GuidedStep {
  step: number;
  code: string;
  title: string;
  role: UserRole;
  module: AppModule;
  narration: string;
  actionHint: string;
}

export const GUIDED_STEPS: GuidedStep[] = [
  {
    step: 1,
    code: 'R5 · P5 Hulu',
    title: 'Persempit Pasar Perantara Sejak Pendaftaran',
    role: 'peserta_ortu',
    module: 'lawan_perantara',
    narration:
      'Calon mahasiswa & orang tua melihat pernyataan resmi "tidak ada jalur berbayar", IPI baru dipilih setelah lulus, dan pembayaran hanya lewat Virtual Account atas nama PTN.',
    actionHint: 'Coba kuis norma deskriptif "Kursi Kampus Bukan Komoditas" atau cek komitmen mitra bimbel.',
  },
  {
    step: 2,
    code: 'R3 · P4 Lapor Aman',
    title: 'Pelaporan Sebelum Pengumuman dengan Kepastian Hukum',
    role: 'peserta_ortu',
    module: 'lapor_aman',
    narration:
      'Orang tua yang dimintai uang sebelum pengumuman melapor lewat Kanal P4 dan diperlakukan sebagai pelapor pemerasan (Pasal 12e UU Tipikor), bukan menunggu hasil gagal.',
    actionHint: 'Kirim contoh laporan "Permintaan uang" untuk melihat nomor pelacakan dan naiknya sinyal P4.',
  },
  {
    step: 3,
    code: 'R1 · P1 Kunci Diskresi',
    title: 'Sekat Sumbangan & Penilaian 2 Penilai Anonim',
    role: 'panitia_ptn',
    module: 'kunci_diskresi',
    narration:
      'Skor utama berasal dari UTBK. Komponen internal dinilai 2 penilai acak tanpa identitas dan tanpa info IPI; pengecualian wajib memakai kategori resmi, bukti, dan penelaah terotasi.',
    actionHint: 'Klik salah satu baris peserta atau pengecualian untuk melihat rekam bukti & penelaah.',
  },
  {
    step: 4,
    code: 'R1 · Simulator SHA-256',
    title: 'Kunci Sidik Digital Sebelum Rapat Penetapan',
    role: 'panitia_ptn',
    module: 'hash_simulator',
    narration:
      'Panitia mengumumkan hash SHA-256 tabel skor pra-rapat. Jika ada oknum mengubah 1 skor setelah hash dikunci, hash berubah seketika dan memicu sinyal anomali log.',
    actionHint: 'Klik "Kunci & Umumkan Hash" lalu ubah satu skor untuk menyaksikan alarm pasca-hash!',
  },
  {
    step: 5,
    code: 'R2 · P2 Auditabilitas',
    title: 'Data 3 Lapis & Skor Risiko 4 Sinyal',
    role: 'kemdiktisaintek',
    module: 'peta_risiko',
    narration:
      'Kemdiktisaintek memantau skor risiko 5 PTN uji coba berdasarkan 4 sinyal (inversi, porsi pengecualian, anomali log, aduan uang) untuk menentukan urutan pemeriksaan—bukan tuduhan.',
    actionHint: 'Pilih PTN pada panel radar 4 sinyal atau klik baris tabel antrean untuk membuka detail.',
  },
  {
    step: 6,
    code: 'R4 · P3 & Pengunci',
    title: 'Konsorsium Lintas Kampus, Ombudsman, & Triase Tunggal',
    role: 'inspektorat_jenderal',
    module: 'pengunci_tindak_lanjut',
    narration:
      'Temuan Konsorsium mahasiswa berlabuh ke Ombudsman RI (rekomendasi wajib dilaksanakan Pasal 38 UU 37/2008), sementara meja triase Itjen (≤5 hari kerja) mengarahkan ke Itjen/Ombudsman/KPK.',
    actionHint: 'Arahkan laporan pada meja triase atau tinjau antrean persetujuan HITL untuk eskalasi.',
  },
];

interface GuidedDemoOverlayProps {
  activeStepIndex: number | null;
  onGoToStep: (idx: number) => void;
  onClose: () => void;
}

export const GuidedDemoOverlay: React.FC<GuidedDemoOverlayProps> = ({
  activeStepIndex,
  onGoToStep,
  onClose,
}) => {
  if (activeStepIndex === null) return null;
  const current = GUIDED_STEPS[activeStepIndex];
  if (!current) return null;

  const isLast = activeStepIndex === GUIDED_STEPS.length - 1;

  return (
    <div className="fixed bottom-4 right-4 z-40 w-[min(420px,calc(100vw-2rem))] rounded-2xl border border-amber-300/60 bg-[#0e1934]/95 p-4 text-white shadow-2xl backdrop-blur-md">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
          <Compass className="h-4 w-4" />
          <span>
            Tur Siklus {current.step}/{GUIDED_STEPS.length} · {current.code}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup tur interaktif"
          className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <h4 className="mt-1.5 text-sm font-extrabold text-white">{current.title}</h4>
      <p className="mt-1 text-xs leading-relaxed text-slate-200">{current.narration}</p>
      <div className="mt-2 rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-3 py-2 text-[11px] text-cyan-100">
        <strong>Coba langsung:</strong> {current.actionHint}
      </div>

      {/* Progress bar */}
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-400 to-teal-400 transition-all duration-300"
          style={{ width: `${((activeStepIndex + 1) / GUIDED_STEPS.length) * 100}%` }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={activeStepIndex === 0}
          onClick={() => onGoToStep(activeStepIndex - 1)}
          className="inline-flex items-center gap-1 rounded-xl border border-white/20 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 disabled:opacity-40"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Sebelumnya
        </button>

        {isLast ? (
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            Selesai Tur
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onGoToStep(activeStepIndex + 1)}
            className="inline-flex items-center gap-1 rounded-xl bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-300"
          >
            Langkah Berikutnya
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
