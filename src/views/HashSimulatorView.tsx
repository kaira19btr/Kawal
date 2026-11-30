import React, { useEffect, useState } from 'react';
import {
  Fingerprint,
  Lock,
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { AppModule, ParticipantRecord, PTNProfile } from '../types';
import { ModuleNarrativeBanner } from '../components/ModuleNarrativeBanner';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { serializeParticipantsForHash, sha256Hex } from '../lib/utils';

interface HashSimulatorViewProps {
  ptns: PTNProfile[];
  participants: ParticipantRecord[];
  onLockBaselineHash: (ptnId: string, hashHex: string) => void;
  onEditParticipantScore: (
    participantId: string,
    newUtbk: number,
    newAccepted: boolean,
    isPostHash: boolean
  ) => void;
  onResetPtnHashDemo: (ptnId: string) => void;
  onNavigate: (m: AppModule) => void;
  onOpenMetricModal: (title: string, value: string, explanation: string, basis: string) => void;
}

export const HashSimulatorView: React.FC<HashSimulatorViewProps> = ({
  ptns,
  participants,
  onLockBaselineHash,
  onEditParticipantScore,
  onResetPtnHashDemo,
  onNavigate,
  onOpenMetricModal,
}) => {
  const [selectedPtnId, setSelectedPtnId] = useState<string>(ptns[0]?.id || 'PTN-01');
  const [currentHash, setCurrentHash] = useState<string>('');
  const [baselineHashes, setBaselineHashes] = useState<Record<string, string>>({});

  const selectedPtn = ptns.find((p) => p.id === selectedPtnId) || ptns[0];
  const cohort = participants.filter((p) => p.ptnId === selectedPtnId);

  useEffect(() => {
    let active = true;
    const payload = serializeParticipantsForHash(participants, selectedPtnId);
    sha256Hex(payload).then((hex) => {
      if (!active) return;
      setCurrentHash(hex);
      setBaselineHashes((prev) => {
        if (!prev[selectedPtnId]) {
          return { ...prev, [selectedPtnId]: hex };
        }
        return prev;
      });
    });
    return () => {
      active = false;
    };
  }, [participants, selectedPtnId]);

  const announcedHash = baselineHashes[selectedPtnId] || selectedPtn.hashDigest;
  const isLocked = selectedPtn.hashStatus !== 'Belum Diumumkan';
  const hashMismatch = isLocked && Boolean(currentHash) && currentHash !== announcedHash;

  const handleAnnounceLock = async () => {
    const payload = serializeParticipantsForHash(participants, selectedPtnId);
    const hex = await sha256Hex(payload);
    setBaselineHashes((prev) => ({ ...prev, [selectedPtnId]: hex }));
    setCurrentHash(hex);
    onLockBaselineHash(selectedPtnId, hex);
  };

  return (
    <div className="space-y-6">
      <ModuleNarrativeBanner module="hash_simulator" onNavigate={onNavigate} />

      {/* Critical Post-Hash Anomaly Banner */}
      {hashMismatch && (
        <div
          role="alert"
          className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-rose-500 bg-rose-50 p-4 text-rose-950 shadow-md dark:bg-rose-950/50 dark:text-rose-100 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-rose-600 dark:text-rose-400" />
            <div>
              <div className="text-sm font-extrabold uppercase tracking-wide text-rose-700 dark:text-rose-300">
                PERUBAHAN SETELAH HASH DIUMUMKAN TERDETEKSI!
              </div>
              <p className="mt-0.5 text-xs">
                Sidik digital SHA-256 tabel skor {selectedPtn.name} tidak lagi cocok dengan hash yang diumumkan sebelum rapat penetapan. Sinyal 3 (Anomali Log P2) dan Antrean Persetujuan HITL otomatis dinaikkan.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('persetujuan')}
            className="shrink-0 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700"
          >
            Buka Antrean HITL →
          </button>
        </div>
      )}

      {/* Hash Comparison Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <Fingerprint className="h-4 w-4" />
              Simulator Kriptografis SHA-256 Nyata (Web Crypto API)
            </div>
            <h3 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
              Kunci &amp; Uji Integritas Tabel Skor Sebelum Rapat Penetapan
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedPtnId}
              onChange={(e) => setSelectedPtnId(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800"
            >
              {ptns.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleAnnounceLock}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#101d3b] px-4 py-2 text-xs font-bold text-white hover:bg-[#1b3161] dark:bg-teal-600"
            >
              <Lock className="h-3.5 w-3.5" />
              Kunci &amp; Umumkan Hash Pra-Rapat
            </button>

            <button
              type="button"
              onClick={() => onResetPtnHashDemo(selectedPtnId)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset PTN Ini
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <button
            type="button"
            onClick={() =>
              onOpenMetricModal(
                `Baseline Hash SHA-256 — ${selectedPtn.name}`,
                announcedHash.slice(0, 20) + '...',
                `Sidik digital SHA-256 tabel skor ${selectedPtn.name} diumumkan sebelum rapat penetapan kelulusan sebagai jangkar anti-manipulasi (status: ${selectedPtn.hashStatus}).`,
                'Pilar 1 Kunci Diskresi Policy Brief KAWAL'
              )
            }
            className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-800/60"
          >
            <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
              <span>1. Sidik Digital Diumumkan (Baseline Pra-Rapat)</span>
              <span className="rounded bg-indigo-500/15 px-2 py-0.5 text-[10px] text-indigo-700 dark:text-indigo-300">
                SHA-256 Terpublikasi
              </span>
            </div>
            <div className="mt-2 break-all rounded-lg bg-white p-3 font-mono text-xs font-semibold text-slate-900 dark:bg-slate-950 dark:text-cyan-300">
              {announcedHash}
            </div>
          </button>

          <button
            type="button"
            onClick={() =>
              onOpenMetricModal(
                `Verifikasi Integritas Real-Time — ${selectedPtn.name}`,
                hashMismatch ? 'ANOMALI TERDETEKSI' : 'IDENTIK & UTUH',
                hashMismatch
                  ? 'Hash SHA-256 saat ini berbeda dengan baseline yang diumumkan sebelum rapat penetapan. Sinyal 3 Anomali Log (P2) dan antrean persetujuan HITL aktif untuk pemeriksaan.'
                  : 'Hash SHA-256 tabel skor saat ini identik dengan sidik digital yang diumumkan sebelum rapat penetapan.',
                'Pilar 1 & Sinyal 3 Pilar 2 KAWAL'
              )
            }
            className={`rounded-xl border p-4 text-left transition ${
              hashMismatch
                ? 'border-rose-400 bg-rose-50 hover:border-rose-500 dark:border-rose-500/50 dark:bg-rose-950/35'
                : 'border-emerald-300 bg-emerald-50/70 hover:border-emerald-500 dark:border-emerald-500/30 dark:bg-emerald-950/25'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-bold">
              <span>2. Sidik Digital Tabel Skor Saat Ini (Real-Time)</span>
              {hashMismatch ? (
                <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-300">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  TIDAK COCOK
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  IDENTIK &amp; UTUH
                </span>
              )}
            </div>
            <div className="mt-2 break-all rounded-lg bg-white p-3 font-mono text-xs font-semibold text-slate-900 dark:bg-slate-950 dark:text-amber-300">
              {currentHash || 'Menghitung SHA-256...'}
            </div>
          </button>
        </div>
      </div>

      {/* Interactive Mutation Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            Uji Mutasi Skor Peserta — {selectedPtn.name} (<AnimatedCounter target={cohort.length} duration={500} /> Peserta)
          </h3>
          <p className="text-xs text-slate-500">
            Ubah nilai UTBK atau ubah status kelulusan salah satu peserta di bawah ini untuk melihat sidik digital SHA-256 berubah seketika.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800">
                <th className="py-2.5 pr-3">ID &amp; Nama (Fiktif)</th>
                <th className="px-3 py-2.5">Program Studi</th>
                <th className="px-3 py-2.5">Ubah Skor UTBK</th>
                <th className="px-3 py-2.5 text-right">Skor Akhir</th>
                <th className="pl-3 py-2.5 text-right">Status Penetapan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {cohort.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-2.5 pr-3">
                    <div className="font-mono font-bold text-slate-900 dark:text-white">{p.id}</div>
                    <div className="text-[11px] text-slate-500">{p.name}</div>
                  </td>
                  <td className="px-3 py-2.5">{p.prodi}</td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        step="1"
                        min={400}
                        max={900}
                        value={Math.round(p.skorUtbk)}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          if (!Number.isNaN(val)) {
                            onEditParticipantScore(p.id, val, p.accepted, isLocked);
                          }
                        }}
                        className="w-24 rounded-lg border border-slate-300 bg-slate-50 px-2 py-1 font-mono text-xs dark:border-slate-700 dark:bg-slate-800"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          onEditParticipantScore(p.id, p.skorUtbk + 15, p.accepted, isLocked)
                        }
                        className="rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-bold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
                      >
                        +15
                      </button>
                    </div>
                  </td>
                  <td className="px-3 py-2.5 text-right font-mono font-bold tabular-nums">
                    {p.skorAkhir}
                  </td>
                  <td className="pl-3 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        onEditParticipantScore(p.id, p.skorUtbk, !p.accepted, isLocked)
                      }
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                        p.accepted
                          ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-300'
                          : 'bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-500/20 dark:text-rose-300'
                      }`}
                    >
                      {p.accepted ? 'Diterima (Klik ubah)' : 'Ditolak (Klik ubah)'}
                    </button>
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
