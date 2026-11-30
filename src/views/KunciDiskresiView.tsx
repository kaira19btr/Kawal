import React, { useMemo, useState } from 'react';
import {
  Lock,
  ShieldCheck,
  Search,
  RefreshCw,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { AppModule, ParticipantRecord, PTNProfile, UserRole } from '../types';
import { ModuleNarrativeBanner } from '../components/ModuleNarrativeBanner';
import { AnimatedCounter } from '../components/AnimatedCounter';

interface KunciDiskresiViewProps {
  ptns: PTNProfile[];
  participants: ParticipantRecord[];
  currentRole: UserRole;
  onSelectException: (p: ParticipantRecord) => void;
  onSelectConflict: (p: ParticipantRecord, note: string) => void;
  onRotateReviewers: () => void;
  onNavigate: (m: AppModule) => void;
  onOpenMetricModal: (title: string, value: string, explanation: string, basis: string) => void;
}

export const KunciDiskresiView: React.FC<KunciDiskresiViewProps> = ({
  ptns,
  participants,
  currentRole,
  onSelectException,
  onSelectConflict,
  onRotateReviewers,
  onNavigate,
  onOpenMetricModal,
}) => {
  const [selectedPtnId, setSelectedPtnId] = useState<string>('ALL');
  const [search, setSearch] = useState('');
  const [onlyExceptions, setOnlyExceptions] = useState(false);

  const filtered = useMemo(() => {
    return participants.filter((p) => {
      if (selectedPtnId !== 'ALL' && p.ptnId !== selectedPtnId) return false;
      if (onlyExceptions && p.exceptionCategory === '-') return false;
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        p.id.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.prodi.toLowerCase().includes(q)
      );
    });
  }, [participants, selectedPtnId, onlyExceptions, search]);

  const exceptionCount = filtered.filter((p) => p.exceptionCategory !== '-').length;
  const sekatCount = filtered.filter((p) => p.sekatSumbanganVerified).length;
  const postHashEditedCount = filtered.filter((p) => p.postHashEdited).length;

  return (
    <div className="space-y-6">
      <ModuleNarrativeBanner module="kunci_diskresi" onNavigate={onNavigate} />

      {/* Top Safeguards Summary */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Sekat Sumbangan (Pemisahan IPI & Penilai)',
              `${sekatCount}/${filtered.length} Peserta`,
              'Komponen penilaian internal (wawancara/portofolio) dinilai oleh 2 penilai acak tanpa identitas peserta dan tanpa akses terhadap informasi IPI. Pilihan IPI hanya dibuka setelah peserta dinyatakan lulus.',
              'Pilar 1 Kunci Diskresi · R1'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Sekat Sumbangan (IPI Terpisah)</span>
            <EyeOff className="h-4 w-4 text-teal-600" />
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-emerald-700 dark:text-emerald-400">
            <AnimatedCounter target={sekatCount} duration={600} />/
            <AnimatedCounter target={filtered.length} duration={600} />
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            2 penilai acak tidak melihat identitas &amp; IPI
          </div>
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Pengecualian Berkategori Resmi (Pasal 32 Ayat 3)',
              `${exceptionCount} Peserta`,
              'Setiap penyimpangan dari peringkat skor utama wajib masuk ke kategori resmi (afirmasi kurang mampu, prestasi nasional/internasional, atau 3T), disertai alasan tertulis, bukti pendukung, penelaah acak, dan dibatasi oleh porsi maksimal.',
              'Pasal 32 ayat (3) Permendiktisaintek 3/2026 & P1 KAWAL'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Pengecualian Berkategori</span>
            <Lock className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-indigo-700 dark:text-indigo-300">
            <AnimatedCounter target={exceptionCount} duration={600} /> Peserta
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            Wajib alasan + bukti + batas porsi Pasal 32 (3)
          </div>
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Akun Pribadi & Autentikasi Ganda (2FA)',
              '100% 2FA Aktif',
              'Panitia dan penelaah dilarang berbagi akun. Setiap akses dan keputusan tercatat pada log imutabel bersama pelaku, waktu, metode autentikasi 2FA, dan alasan perubahan.',
              'Pilar 1 & Tabel 5 Indikator Jejak Policy Brief KAWAL'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Autentikasi Akun Pribadi</span>
            <ShieldCheck className="h-4 w-4 text-blue-600" />
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
            <AnimatedCounter target={100} suffix="%" /> 2FA
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            Mencatat pelaku, waktu, &amp; alasan perubahan
          </div>
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Anomali Perubahan Pasca-Hash SHA-256',
              `${postHashEditedCount} Kasus`,
              'Menunjukkan peserta yang mengalami mutasi nilai atau status kelulusan setelah sidik digital SHA-256 pra-rapat diumumkan ke publik. Kasus ini memicu Sinyal 3 (P2) & Antrean Persetujuan HITL.',
              'Pilar 1 & Sinyal 3 Pilar 2 KAWAL'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-rose-400 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Anomali Pasca-Hash</span>
            <AlertTriangle className="h-4 w-4 text-rose-500" />
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-rose-600 dark:text-rose-400">
            <AnimatedCounter target={postHashEditedCount} duration={600} /> Kasus
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            Uji mutasi real-time di Simulator SHA-256
          </div>
        </button>
      </div>

      {/* Controls & Action Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800 lg:flex-row lg:items-center">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Tabel Penilaian P1 — Skor Eksternal UTBK, 2 Penilai Anonim, &amp; Pengecualian
            </h3>
            <p className="text-xs text-slate-500">
              Klik baris peserta untuk memeriksa jejak pengecualian (bila berkategori) atau sinyal diskrepansi skor.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari peserta/prodi..."
                className="rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            <select
              value={selectedPtnId}
              onChange={(e) => setSelectedPtnId(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="ALL">Semua PTN (60 Peserta)</option>
              {ptns.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>

            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800">
              <input
                type="checkbox"
                checked={onlyExceptions}
                onChange={(e) => setOnlyExceptions(e.target.checked)}
              />
              Hanya Pengecualian
            </label>

            {(currentRole === 'panitia_ptn' || currentRole === 'kemdiktisaintek') && (
              <button
                type="button"
                onClick={onRotateReviewers}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Rotasi Acak Penelaah
              </button>
            )}
          </div>
        </div>

        <div className="mt-4 max-h-[480px] overflow-auto">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 bg-slate-50 dark:bg-slate-800">
              <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-700">
                <th className="py-2.5 pr-3">ID &amp; Peserta (Anonim di Penilai)</th>
                <th className="px-2 py-2.5">PTN &amp; Prodi</th>
                <th className="px-2 py-2.5 text-right">UTBK ({participants[0]?.bobotUtbk}%)</th>
                <th className="px-2 py-2.5 text-right">Penilai 1 / 2</th>
                <th className="px-2 py-2.5 text-right">Skor Akhir</th>
                <th className="px-2 py-2.5">Pengecualian &amp; Penelaah</th>
                <th className="pl-2 py-2.5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map((p) => (
                <tr
                  key={p.id}
                  onClick={() => {
                    if (p.exceptionCategory !== '-') {
                      onSelectException(p);
                    } else {
                      onSelectConflict(
                        p,
                        p.postHashEdited
                          ? 'Terjadi perubahan status kelulusan setelah hash SHA-256 diumumkan.'
                          : 'Terverifikasi lolos sekat sumbangan & komposisi UTBK sesuai bobot pra-seleksi.'
                      );
                    }
                  }}
                  className={`cursor-pointer transition ${
                    p.postHashEdited
                      ? 'bg-rose-50/70 hover:bg-rose-100/70 dark:bg-rose-950/25'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <td className="py-2.5 pr-3">
                    <div className="font-mono font-bold text-slate-900 dark:text-white">{p.id}</div>
                    <div className="text-[11px] text-slate-500">{p.name}</div>
                  </td>
                  <td className="px-2 py-2.5">
                    <div className="font-semibold text-slate-800 dark:text-slate-200">{p.prodi}</div>
                    <div className="text-[11px] text-slate-500">{p.ptnName}</div>
                  </td>
                  <td className="px-2 py-2.5 text-right font-mono tabular-nums">{p.skorUtbk}</td>
                  <td className="px-2 py-2.5 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">
                    {p.skorInternal1} / {p.skorInternal2}
                  </td>
                  <td className="px-2 py-2.5 text-right font-mono font-extrabold tabular-nums text-indigo-700 dark:text-indigo-300">
                    {p.skorAkhir}
                  </td>
                  <td className="px-2 py-2.5">
                    {p.exceptionCategory !== '-' ? (
                      <div>
                        <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900 dark:bg-amber-500/20 dark:text-amber-300">
                          {p.exceptionCategory}
                        </span>
                        <div className="mt-0.5 text-[10px] text-slate-500">
                          {p.exceptionReviewer}
                        </div>
                      </div>
                    ) : (
                      <span className="text-[11px] text-slate-400">Reguler murni</span>
                    )}
                  </td>
                  <td className="pl-2 py-2.5 text-right">
                    <span
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                        p.accepted
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      {p.accepted && <CheckCircle2 className="h-3 w-3" />}
                      {p.accepted ? 'Lulus' : 'Tidak Lulus'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
