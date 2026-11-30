import React, { useState } from 'react';
import { ShieldCheck, Lock, EyeOff, CheckCircle2, Info } from 'lucide-react';
import { AppModule } from '../types';
import { ModuleNarrativeBanner } from '../components/ModuleNarrativeBanner';
import { AnimatedCounter } from '../components/AnimatedCounter';

interface PrivasiDataViewProps {
  mergeBandsUnder5: boolean;
  onToggleMergeBands: () => void;
  onNavigate: (m: AppModule) => void;
  onToast: (msg: string) => void;
  onOpenMetricModal: (title: string, value: string, explanation: string, basis: string) => void;
}

export const PrivasiDataView: React.FC<PrivasiDataViewProps> = ({
  mergeBandsUnder5,
  onToggleMergeBands,
  onNavigate,
  onToast,
  onOpenMetricModal,
}) => {
  const [maskWhistleblower, setMaskWhistleblower] = useState(true);
  const [interAgencyConsent, setInterAgencyConsent] = useState(true);
  const [auditRetentionDays, setAuditRetentionDays] = useState(1825);

  const retentionYears = Math.round(auditRetentionDays / 365);

  return (
    <div className="space-y-6">
      <ModuleNarrativeBanner module="privasi_data" onNavigate={onNavigate} />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* UU PDP 27/2022 Score Band Merging Control */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
              Kepatuhan UU Pelindungan Data Pribadi No. 27/2022
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenMetricModal(
                  'Kepatuhan UU PDP No. 27/2022 pada Lapis Publik',
                  mergeBandsUnder5 ? 'Pita <5 Digabung (Aman)' : 'Mode Uji Coba Audit',
                  'Publikasi Lapis 2 hanya menampilkan pita skor agregat peserta diterima dan ditolak. Bila suatu pita berisi kurang dari 5 peserta, sistem menggabungkannya dengan pita tetangga agar identitas individu tidak dapat dilacak balik.',
                  'UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi · Pilar 2 KAWAL'
                )
              }
              className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 transition hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
            >
              <Info className="h-3 w-3" />
              Detail Pasal
            </button>
          </div>
          <h3 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
            Penggabungan Otomatis Pita Skor (&lt;5 Peserta)
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Pada Lapis Publik (Pilar 2), publik hanya boleh melihat sebaran pita skor peserta yang diterima dan ditolak tanpa data individu. Apabila satu pita skor berisi kurang dari lima peserta, sistem menggabungkannya dengan pita tetangga untuk mencegah identifikasi ulang.
          </p>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                Aktifkan Penggabungan Pita &lt;5 Peserta
              </div>
              <div className="text-[11px] text-slate-500">
                Terhubung langsung ke tampilan Lapis 2 di modul Auditabilitas Hasil.
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onToggleMergeBands();
                onToast(
                  !mergeBandsUnder5
                    ? 'Penggabungan pita <5 peserta (UU 27/2022) diaktifkan.'
                    : 'Simulasi pita belum digabung diaktifkan untuk perbandingan audit.'
                );
              }}
              className={`rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                mergeBandsUnder5
                  ? 'bg-emerald-600 text-white'
                  : 'bg-amber-500 text-slate-950'
              }`}
            >
              {mergeBandsUnder5 ? 'AKTIF (UU 27/2022)' : 'NONAKTIF (Uji Coba)'}
            </button>
          </div>
        </div>

        {/* Whistleblower & Inter-Agency Consent Toggles */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <Lock className="h-4 w-4" />
            Pembatasan Identitas &amp; Persetujuan Pertukaran Data
          </div>
          <h3 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
            Kontrol Privasi Lintas Lembaga Pengawas
          </h3>

          <div className="mt-4 space-y-3 text-xs">
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="pr-4">
                <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                  <EyeOff className="h-3.5 w-3.5 text-teal-600" />
                  Pembatasan Identitas Pelapor P4
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500">
                  Identitas pelapor disamarkan dari pengelola internal PTN selama triase berlangsung.
                </div>
              </div>
              <input
                type="checkbox"
                checked={maskWhistleblower}
                onChange={(e) => {
                  setMaskWhistleblower(e.target.checked);
                  onToast('Pengaturan masking identitas pelapor diperbarui.');
                }}
                className="h-4 w-4 accent-teal-600"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="pr-4">
                <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Persetujuan Akses Terbatas Itjen–Ombudsman–KPK
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500">
                  Pertukaran berkas tindak lanjut berpedoman pada nota kesepahaman antarlembaga &amp; HITL.
                </div>
              </div>
              <input
                type="checkbox"
                checked={interAgencyConsent}
                onChange={(e) => {
                  setInterAgencyConsent(e.target.checked);
                  onToast('Persetujuan pertukaran data antarlembaga diperbarui.');
                }}
                className="h-4 w-4 accent-teal-600"
              />
            </label>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onOpenMetricModal(
                      'Masa Retensi Log Keputusan Imutabel',
                      `${retentionYears} Tahun (${auditRetentionDays} hari)`,
                      'Log hash SHA-256, perubahan pasca-hash, dan bukti pengecualian disimpan minimal 5 tahun (1.825 hari) agar audit lintas angkatan maupun pemeriksaan penegak hukum tetap dapat menelusuri bukti asli.',
                      'Ketentuan Audit & Tata Kelola Data Lapis 3 (Pilar 1 & 2 KAWAL)'
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-left font-bold text-slate-900 hover:text-indigo-700 dark:text-white dark:hover:text-indigo-300"
                >
                  <span>Masa Retensi Log Keputusan Imutabel</span>
                  <Info className="h-3.5 w-3.5 text-indigo-500" />
                </button>
                <span className="font-mono font-bold tabular-nums text-indigo-600 dark:text-indigo-400">
                  <AnimatedCounter target={retentionYears} duration={400} suffix=" Tahun" /> (
                  <AnimatedCounter target={auditRetentionDays} duration={400} suffix=" hari" />)
                </span>
              </div>
              <input
                type="range"
                min={365}
                max={3650}
                step={365}
                value={auditRetentionDays}
                onChange={(e) => setAuditRetentionDays(Number(e.target.value))}
                className="mt-2 w-full accent-teal-600"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
