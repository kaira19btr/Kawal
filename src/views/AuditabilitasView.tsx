import React, { useMemo, useState } from 'react';
import {
  Layers,
  User,
  Globe,
  Shield,
  Info,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import {
  AppModule,
  DecisionLog,
  ParticipantRecord,
  PTNProfile,
  ReportItem,
  RiskBreakdown,
  UserRole,
} from '../types';
import { ModuleNarrativeBanner } from '../components/ModuleNarrativeBanner';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { calculatePtnRisk } from '../lib/utils';

interface AuditabilitasViewProps {
  ptns: PTNProfile[];
  participants: ParticipantRecord[];
  logs: DecisionLog[];
  reports: ReportItem[];
  currentRole: UserRole;
  mergeBandsUnder5: boolean;
  onSelectConflict: (p: ParticipantRecord, note: string) => void;
  onSelectRadar: (risk: RiskBreakdown) => void;
  onNavigate: (m: AppModule) => void;
  onOpenMetricModal: (title: string, value: string, explanation: string, basis: string) => void;
}

export const AuditabilitasView: React.FC<AuditabilitasViewProps> = ({
  ptns,
  participants,
  logs,
  reports,
  currentRole,
  mergeBandsUnder5,
  onSelectConflict,
  onSelectRadar,
  onNavigate,
  onOpenMetricModal,
}) => {
  const [activeLayer, setActiveLayer] = useState<'peserta' | 'publik' | 'pengawas'>(
    currentRole === 'peserta_ortu'
      ? 'peserta'
      : currentRole === 'pemantau_mahasiswa'
      ? 'publik'
      : 'pengawas'
  );
  const [selectedPtnId, setSelectedPtnId] = useState<string>(ptns[0]?.id || 'PTN-01');
  const [selectedParticipantId, setSelectedParticipantId] = useState<string>(
    participants[0]?.id || 'KW-2027-101'
  );

  const canAccessSupervisorLayer =
    currentRole === 'kemdiktisaintek' ||
    currentRole === 'inspektorat_jenderal' ||
    currentRole === 'ombudsman' ||
    currentRole === 'panitia_ptn';

  const risks = useMemo(
    () => ptns.map((p) => calculatePtnRisk(p, participants, logs, reports)),
    [ptns, participants, logs, reports]
  );

  const selectedPtnRisk = risks.find((r) => r.ptnId === selectedPtnId) || risks[0];
  const cohort = participants.filter((p) => p.ptnId === selectedPtnId);

  // Public Layer Score Bands with UU 27/2022 (<5 participants merged automatically)
  const publicScoreBands = useMemo(() => {
    const rawBands = [
      { label: '730–800', min: 730, max: 999 },
      { label: '690–729', min: 690, max: 729.9 },
      { label: '650–689', min: 650, max: 689.9 },
      { label: '550–649', min: 0, max: 649.9 },
    ].map((b) => {
      const members = cohort.filter((c) => c.skorAkhir >= b.min && c.skorAkhir <= b.max);
      return {
        band: b.label,
        total: members.length,
        diterima: members.filter((m) => m.accepted).length,
        ditolak: members.filter((m) => !m.accepted).length,
        pengecualian: members.filter((m) => m.exceptionCategory !== '-').length,
        mergedNote: false,
      };
    });

    if (!mergeBandsUnder5) return rawBands;

    // Merge bands having < 5 participants with neighbor to prevent re-identification (UU 27/2022)
    const merged: typeof rawBands = [];
    for (let i = 0; i < rawBands.length; i++) {
      const cur = { ...rawBands[i] };
      if (cur.total > 0 && cur.total < 5 && merged.length > 0) {
        const prev = merged[merged.length - 1];
        prev.band = `${prev.band} + ${cur.band}`;
        prev.total += cur.total;
        prev.diterima += cur.diterima;
        prev.ditolak += cur.ditolak;
        prev.pengecualian += cur.pengecualian;
        prev.mergedNote = true;
      } else if (cur.total > 0 && cur.total < 5 && i + 1 < rawBands.length) {
        const next = rawBands[i + 1];
        next.band = `${cur.band} + ${next.band}`;
        next.total += cur.total;
        next.diterima += cur.diterima;
        next.ditolak += cur.ditolak;
        next.pengecualian += cur.pengecualian;
        next.mergedNote = true;
      } else {
        merged.push(cur);
      }
    }
    return merged;
  }, [cohort, mergeBandsUnder5]);

  const myParticipant =
    participants.find((p) => p.id === selectedParticipantId) || participants[0];

  return (
    <div className="space-y-6">
      <ModuleNarrativeBanner module="auditabilitas" onNavigate={onNavigate} />

      {/* Three Data Layer Switcher + PTN selector */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-violet-600 dark:text-violet-400">
              <Layers className="h-4 w-4" />
              Arsitektur Keterbukaan Tiga Lapis (Pilar 2 &amp; UU PDP 27/2022)
            </div>
            <h3 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
              Pilih Lapis Akses Informasi Sesuai Kewenangan
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveLayer('peserta')}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                activeLayer === 'peserta'
                  ? 'border-teal-500 bg-teal-600 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <User className="h-3.5 w-3.5" />
              Lapis 1 · Peserta
            </button>
            <button
              type="button"
              onClick={() => setActiveLayer('publik')}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                activeLayer === 'publik'
                  ? 'border-teal-500 bg-teal-600 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              Lapis 2 · Publik (Pita Skor)
            </button>
            <button
              type="button"
              disabled={!canAccessSupervisorLayer}
              onClick={() => canAccessSupervisorLayer && setActiveLayer('pengawas')}
              title={
                canAccessSupervisorLayer
                  ? 'Akses penuh tabel & log untuk pengawas'
                  : 'Terbatas untuk Itjen, Kemdiktisaintek, Ombudsman, dan Panitia PTN'
              }
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                activeLayer === 'pengawas'
                  ? 'border-teal-500 bg-teal-600 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <Shield className="h-3.5 w-3.5" />
              Lapis 3 · Pengawas {canAccessSupervisorLayer ? '' : '(Terkunci RBAC)'}
            </button>
          </div>
        </div>

        {/* LAYER 1: PARTICIPANT */}
        {activeLayer === 'peserta' && myParticipant && (
          <div className="mt-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Peserta dapat melihat skor akhir, rincian komponen, dan peringkatnya sendiri untuk menilai kewajaran masa sanggah (menjawab Pasal 32 ayat 6).
              </p>
              <select
                value={selectedParticipantId}
                onChange={(e) => setSelectedParticipantId(e.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800"
              >
                {participants.slice(0, 15).map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.id} · {p.name} ({p.ptnName})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-4">
              <button
                type="button"
                onClick={() =>
                  onOpenMetricModal(
                    `Skor UTBK Eksternal — ${myParticipant.name}`,
                    `${myParticipant.skorUtbk}`,
                    `Nilai UTBK / tes pihak ketiga menyumbang bobot ${myParticipant.bobotUtbk}% pada skor akhir ${myParticipant.prodi} (${myParticipant.ptnName}) di luar jangkauan diskresi penilai internal.`,
                    'Pilar 1 & Lapis 1 Pilar 2 KAWAL'
                  )
                }
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-800/60"
              >
                <div className="text-xs text-slate-500">Skor UTBK Eksternal</div>
                <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums">
                  <AnimatedCounter target={myParticipant.skorUtbk} decimals={1} duration={600} />
                </div>
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenMetricModal(
                    `Rerata 2 Penilai Anonim — ${myParticipant.name}`,
                    `${((myParticipant.skorInternal1 + myParticipant.skorInternal2) / 2).toFixed(1)}`,
                    `Penilai 1 memberi skor ${myParticipant.skorInternal1} dan Penilai 2 memberi skor ${myParticipant.skorInternal2} secara anonim tanpa melihat identitas peserta maupun IPI (sekat sumbangan aktif).`,
                    'Pilar 1 & Lapis 1 Pilar 2 KAWAL'
                  )
                }
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-800/60"
              >
                <div className="text-xs text-slate-500">Rerata 2 Penilai Anonim</div>
                <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums">
                  <AnimatedCounter
                    target={(myParticipant.skorInternal1 + myParticipant.skorInternal2) / 2}
                    decimals={1}
                    duration={600}
                  />
                </div>
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenMetricModal(
                    `Skor Akhir & Peringkat — ${myParticipant.name}`,
                    `${myParticipant.skorAkhir} (#${myParticipant.rankProdi})`,
                    `Gabungan proporsional skor UTBK (${myParticipant.bobotUtbk}%) dan rerata 2 penilai anonim menempatkan peserta pada peringkat #${myParticipant.rankProdi} prodi ${myParticipant.prodi}.`,
                    'Lapis 1 Pilar 2 & Pasal 32 ayat (6) Permendiktisaintek 3/2026'
                  )
                }
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-800/60"
              >
                <div className="text-xs text-slate-500">Skor Akhir &amp; Peringkat Prodi</div>
                <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-indigo-700 dark:text-indigo-300">
                  <AnimatedCounter target={myParticipant.skorAkhir} decimals={1} duration={600} /> (#
                  <AnimatedCounter target={myParticipant.rankProdi} duration={600} />)
                </div>
              </button>
              <button
                type="button"
                onClick={() =>
                  onSelectConflict(
                    myParticipant,
                    myParticipant.postHashEdited
                      ? 'Terdeteksi perubahan status kelulusan setelah hash SHA-256 diumumkan.'
                      : 'Rincian penetapan dapat dibandingkan langsung pada masa sanggah.'
                  )
                }
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-800/60"
              >
                <div className="text-xs text-slate-500">Status Penetapan</div>
                <div
                  className={`mt-1 text-xl font-extrabold ${
                    myParticipant.accepted ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  {myParticipant.accepted ? 'DITERIMA' : 'TIDAK DITERIMA'}
                </div>
              </button>
            </div>
          </div>
        )}

        {/* LAYER 2: PUBLIC (SCORE BANDS WITH UU 27/2022 MERGING) */}
        {activeLayer === 'publik' && (
          <div className="mt-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <Info className="h-4 w-4 text-teal-600" />
                <span>
                  Publik melihat sebaran pita skor diterima vs ditolak tanpa data individu. Pita berisi &lt;5 peserta digabung otomatis sesuai <strong>UU 27/2022</strong>:{' '}
                  <strong className="text-teal-700 dark:text-teal-400">
                    {mergeBandsUnder5 ? 'AKTIF' : 'NONAKTIF'}
                  </strong>
                </span>
              </div>
              <select
                value={selectedPtnId}
                onChange={(e) => setSelectedPtnId(e.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800"
              >
                {ptns.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="h-64 lg:col-span-6">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={publicScoreBands}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                    <XAxis dataKey="band" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="diterima" name="Diterima" fill="#10b981" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="ditolak" name="Ditolak" fill="#f43f5e" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="overflow-x-auto lg:col-span-6">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800">
                      <th className="py-2 pr-3">Pita Skor</th>
                      <th className="px-2 py-2 text-right">Diterima</th>
                      <th className="px-2 py-2 text-right">Ditolak</th>
                      <th className="px-2 py-2 text-right">Pengecualian</th>
                      <th className="pl-2 py-2">Privasi UU 27/2022</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {publicScoreBands.map((b) => (
                      <tr key={b.band}>
                        <td className="py-2.5 pr-3 font-mono font-bold">{b.band}</td>
                        <td className="px-2 py-2.5 text-right font-mono text-emerald-700 dark:text-emerald-400 tabular-nums">
                          {b.diterima}
                        </td>
                        <td className="px-2 py-2.5 text-right font-mono text-rose-600 tabular-nums">
                          {b.ditolak}
                        </td>
                        <td className="px-2 py-2.5 text-right font-mono tabular-nums">
                          {b.pengecualian}
                        </td>
                        <td className="pl-2 py-2.5 text-[11px]">
                          {b.mergedNote ? (
                            <span className="rounded bg-teal-500/15 px-2 py-0.5 font-bold text-teal-700 dark:text-teal-300">
                              Digabung (&lt;5 peserta)
                            </span>
                          ) : (
                            <span className="text-slate-500">Aman (n={b.total})</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* LAYER 3: SUPERVISOR FULL TABLE */}
        {activeLayer === 'pengawas' && canAccessSupervisorLayer && (
          <div className="mt-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Lapis Pengawas membuka tabel lengkap &amp; log untuk memeriksa dugaan inversi dalam program studi dan kategori setara. Klik baris untuk meninjau sinyal konflik data.
              </p>
              <select
                value={selectedPtnId}
                onChange={(e) => setSelectedPtnId(e.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800"
              >
                {ptns.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="max-h-80 overflow-auto">
              <table className="w-full text-left text-xs">
                <thead className="sticky top-0 bg-slate-50 dark:bg-slate-800">
                  <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-700">
                    <th className="py-2 pr-3">ID &amp; Peserta</th>
                    <th className="px-2 py-2">Prodi &amp; Jalur</th>
                    <th className="px-2 py-2 text-right">Skor Akhir</th>
                    <th className="px-2 py-2">Pengecualian</th>
                    <th className="pl-2 py-2 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {cohort
                    .slice()
                    .sort((a, b) => b.skorAkhir - a.skorAkhir)
                    .map((p) => (
                      <tr
                        key={p.id}
                        onClick={() =>
                          onSelectConflict(
                            p,
                            p.postHashEdited
                              ? 'Terdeteksi perubahan pasca-hash pada kohort ini.'
                              : 'Bandingkan posisi skor dengan peserta lain pada prodi & jalur yang sama.'
                          )
                        }
                        className={`cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 ${
                          p.postHashEdited ? 'bg-rose-50/70 dark:bg-rose-950/25' : ''
                        }`}
                      >
                        <td className="py-2 pr-3">
                          <span className="font-mono font-bold">{p.id}</span> · {p.name}
                        </td>
                        <td className="px-2 py-2">
                          {p.prodi} ({p.jalur})
                        </td>
                        <td className="px-2 py-2 text-right font-mono font-bold tabular-nums">
                          {p.skorAkhir}
                        </td>
                        <td className="px-2 py-2">{p.exceptionCategory}</td>
                        <td className="pl-2 py-2 text-right">
                          <span
                            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                              p.accepted
                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                                : 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                            }`}
                          >
                            {p.accepted ? (
                              <CheckCircle2 className="h-3 w-3" />
                            ) : (
                              <AlertTriangle className="h-3 w-3" />
                            )}
                            {p.accepted ? 'Lulus' : 'Ditolak'}
                          </span>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Real-time 4-signal Integrity Risk Score Breakdown */}
      {selectedPtnRisk && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Skor Risiko Integritas Seleksi (4 Sinyal Real-Time) — {selectedPtnRisk.ptnName}
              </h3>
              <p className="text-xs text-slate-500">
                Catatan: Skor ini <strong>hanya menentukan urutan pemeriksaan, bukan tuduhan</strong>. Ambang dikalibrasi selama uji coba 2027.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectRadar(selectedPtnRisk)}
              className="rounded-xl bg-[#101d3b] px-4 py-2 text-xs font-bold text-white hover:bg-[#1a2f5e] dark:bg-amber-400 dark:text-slate-950"
            >
              Buka Grafik Radar 4 Sinyal
            </button>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <button
              type="button"
              onClick={() =>
                onOpenMetricModal(
                  `Sinyal 1 · Inversi Kohort — ${selectedPtnRisk.ptnName}`,
                  `${selectedPtnRisk.s1Inversi}/100`,
                  `Terdeteksi ${selectedPtnRisk.inversionsCount} pasangan peserta reguler dalam program studi dan jalur setara di mana peserta berskor lebih tinggi tidak diterima dibanding peserta berskor lebih rendah. Sinyal ini memicu urutan pemeriksaan, bukan tuduhan.`,
                  'Pilar 2 Auditabilitas Hasil Policy Brief KAWAL'
                )
              }
              className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-800/50"
            >
              <div className="text-xs font-bold text-slate-500">Sinyal 1 · Inversi Kohort</div>
              <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums">
                <AnimatedCounter target={selectedPtnRisk.s1Inversi} duration={600} />
                <span className="text-xs font-normal text-slate-400">/100</span>
              </div>
              <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                <AnimatedCounter target={selectedPtnRisk.inversionsCount} duration={500} /> pasangan ditolak berskor lebih tinggi
              </div>
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenMetricModal(
                  `Sinyal 2 · Porsi Pengecualian — ${selectedPtnRisk.ptnName}`,
                  `${selectedPtnRisk.s2PorsiPengecualian}/100`,
                  `Terdapat ${selectedPtnRisk.exceptionCount} peserta pengecualian dibandingkan batas praseleksi ${selectedPtnRisk.exceptionCap} kursi. Mengukur kepatuhan terhadap Pasal 32 ayat (3) Permendiktisaintek 3/2026.`,
                  'Pilar 2 & Pasal 32 ayat (3) Permendiktisaintek 3/2026'
                )
              }
              className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-800/50"
            >
              <div className="text-xs font-bold text-slate-500">Sinyal 2 · Porsi Pengecualian</div>
              <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums">
                <AnimatedCounter target={selectedPtnRisk.s2PorsiPengecualian} duration={600} />
                <span className="text-xs font-normal text-slate-400">/100</span>
              </div>
              <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                <AnimatedCounter target={selectedPtnRisk.exceptionCount} duration={500} /> dari batas{' '}
                <AnimatedCounter target={selectedPtnRisk.exceptionCap} duration={500} /> kursi
              </div>
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenMetricModal(
                  `Sinyal 3 · Anomali Log & Pasca-Hash — ${selectedPtnRisk.ptnName}`,
                  `${selectedPtnRisk.s3AnomaliLog}/100`,
                  `Tercatat ${selectedPtnRisk.postHashChangesCount} perubahan skor/status setelah sidik digital SHA-256 pra-rapat diumumkan ke publik. Perubahan pasca-hash langsung menaikkan prioritas audit.`,
                  'Pilar 1 & Sinyal 3 Pilar 2 KAWAL'
                )
              }
              className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-left transition hover:border-rose-400 dark:border-slate-800 dark:bg-slate-800/50"
            >
              <div className="text-xs font-bold text-slate-500">Sinyal 3 · Anomali Log/Hash</div>
              <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-rose-600 dark:text-rose-400">
                <AnimatedCounter target={selectedPtnRisk.s3AnomaliLog} duration={600} />
                <span className="text-xs font-normal text-slate-400">/100</span>
              </div>
              <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                <AnimatedCounter target={selectedPtnRisk.postHashChangesCount} duration={500} /> perubahan setelah hash diumumkan
              </div>
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenMetricModal(
                  `Sinyal 4 · Aduan Permintaan Uang (P4) — ${selectedPtnRisk.ptnName}`,
                  `${selectedPtnRisk.s4PermintaanUang}/100`,
                  `Terdapat ${selectedPtnRisk.moneyReportsCount} laporan permintaan uang atau dugaan kolusi aktif melalui Kanal P4 yang memerlukan triase Inspektorat Jenderal ≤5 hari kerja.`,
                  'Pilar 2 & Pilar 4 Aman Melapor KAWAL'
                )
              }
              className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-left transition hover:border-amber-400 dark:border-slate-800 dark:bg-slate-800/50"
            >
              <div className="text-xs font-bold text-slate-500">Sinyal 4 · Aduan Uang P4</div>
              <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-amber-600 dark:text-amber-400">
                <AnimatedCounter target={selectedPtnRisk.s4PermintaanUang} duration={600} />
                <span className="text-xs font-normal text-slate-400">/100</span>
              </div>
              <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                <AnimatedCounter target={selectedPtnRisk.moneyReportsCount} duration={500} /> laporan permintaan uang aktif
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
