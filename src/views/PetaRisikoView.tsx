import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import { Activity, AlertTriangle, CheckCircle2, Eye } from 'lucide-react';
import {
  AppModule,
  DecisionLog,
  ParticipantRecord,
  PTNProfile,
  ReportItem,
  RiskBreakdown,
} from '../types';
import { ModuleNarrativeBanner } from '../components/ModuleNarrativeBanner';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { calculatePtnRisk } from '../lib/utils';

interface PetaRisikoViewProps {
  ptns: PTNProfile[];
  participants: ParticipantRecord[];
  logs: DecisionLog[];
  reports: ReportItem[];
  onSelectRadar: (risk: RiskBreakdown) => void;
  onNavigate: (m: AppModule) => void;
  onOpenMetricModal: (title: string, value: string, explanation: string, basis: string) => void;
}

export const PetaRisikoView: React.FC<PetaRisikoViewProps> = ({
  ptns,
  participants,
  logs,
  reports,
  onSelectRadar,
  onNavigate,
  onOpenMetricModal,
}) => {
  const risks = useMemo(() => {
    return ptns
      .map((p) => calculatePtnRisk(p, participants, logs, reports))
      .sort((a, b) => b.totalScore - a.totalScore);
  }, [ptns, participants, logs, reports]);

  const [selectedPtnId, setSelectedPtnId] = useState<string>(() => risks[0]?.ptnId || 'PTN-02');

  const selectedRisk = risks.find((r) => r.ptnId === selectedPtnId) || risks[0];
  const selectedPtn = ptns.find((p) => p.id === selectedRisk?.ptnId) || ptns[0];

  const radarData = useMemo(() => {
    if (!selectedRisk) return [];
    return [
      { sinyal: 'S1 Inversi Skor', nilai: selectedRisk.s1Inversi, fullMark: 100 },
      { sinyal: 'S2 Porsi Pengecualian', nilai: selectedRisk.s2PorsiPengecualian, fullMark: 100 },
      { sinyal: 'S3 Anomali Hash', nilai: selectedRisk.s3AnomaliLog, fullMark: 100 },
      { sinyal: 'S4 Aduan Uang (P4)', nilai: selectedRisk.s4PermintaanUang, fullMark: 100 },
    ];
  }, [selectedRisk]);

  const chartData = risks.map((r) => ({
    ptn: ptns.find((p) => p.id === r.ptnId)?.code || r.ptnId,
    Inversi: r.s1Inversi,
    Pengecualian: r.s2PorsiPengecualian,
    AnomaliHash: r.s3AnomaliLog,
    AduanUang: r.s4PermintaanUang,
  }));

  const highRiskCount = risks.filter((r) => r.level === 'Tinggi').length;
  const mediumRiskCount = risks.filter((r) => r.level === 'Sedang').length;

  return (
    <div className="space-y-6">
      <ModuleNarrativeBanner module="peta_risiko" onNavigate={onNavigate} />

      <div className="grid gap-4 sm:grid-cols-3">
        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'PTN Prioritas Pemeriksaan Tinggi (Skor ≥60)',
              `${highRiskCount} PTN`,
              'PTN dengan gabungan 4 sinyal tertinggi ditempatkan pada urutan pemeriksaan teratas oleh Inspektorat Jenderal dan Ombudsman RI.',
              'Pilar 2 Auditabilitas Hasil Policy Brief KAWAL'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-rose-400 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Prioritas Pemeriksaan Tinggi (≥60)</span>
            <AlertTriangle className="h-4 w-4 text-rose-600" />
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-rose-600 dark:text-rose-400">
            <AnimatedCounter target={highRiskCount} duration={600} /> PTN
          </div>
          <div className="mt-1 text-[11px] text-slate-500">Urutan pemeriksaan teratas pengawas</div>
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'PTN Prioritas Pemeriksaan Sedang (Skor 30–59)',
              `${mediumRiskCount} PTN`,
              'PTN dengan indikator moderat menerima klarifikasi berkala dan telaah data publik oleh Konsorsium Pemantau Mahasiswa.',
              'Pilar 2 & Pilar 3 Policy Brief KAWAL'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-amber-400 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Prioritas Sedang (30–59)</span>
            <Activity className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-amber-600 dark:text-amber-400">
            <AnimatedCounter target={mediumRiskCount} duration={600} /> PTN
          </div>
          <div className="mt-1 text-[11px] text-slate-500">Klarifikasi berkala &amp; telaah konsorsium</div>
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Prinsip Metodologis Skor Risiko Integritas Seleksi',
              'Urutan Periksa, Bukan Tuduhan',
              'Skor Risiko Integritas Seleksi dirancang untuk mengalokasikan sumber daya pemeriksaan pengawas berbasis bukti sinyal; temuan tetap memerlukan verifikasi sebelum penindakan.',
              'Bagian 5 Pilar 2 & Matriks Mitigasi (hlm. 12)'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Status Sifat Skor Risiko</span>
            <CheckCircle2 className="h-4 w-4 text-teal-600" />
          </div>
          <div className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
            Urutan Periksa, Bukan Tuduhan
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            Ambang sinyal dikalibrasi pada Tahap III 2027
          </div>
        </button>
      </div>

      {/* 4-Signal Radar Matrix + 4-Signal Bar Comparison */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <div>
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Profil Radar 4 Sinyal Integritas Seleksi
                </h3>
                <p className="text-xs text-slate-500">
                  Pilih PTN uji coba untuk membedah kontribusi tiap sinyal terhadap Skor Risiko.
                </p>
              </div>
              {selectedRisk && (
                <button
                  type="button"
                  onClick={() => onSelectRadar(selectedRisk)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <Eye className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                  Detail Radar
                </button>
              )}
            </div>

            {/* PTN Selector Tabs */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {risks.map((r) => {
                const ptn = ptns.find((p) => p.id === r.ptnId);
                const active = r.ptnId === selectedRisk?.ptnId;
                return (
                  <button
                    key={r.ptnId}
                    type="button"
                    onClick={() => setSelectedPtnId(r.ptnId)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                      active
                        ? 'border-teal-500 bg-teal-50 text-teal-900 dark:border-teal-400 dark:bg-teal-950/50 dark:text-teal-200'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span className="font-mono">{ptn?.code || r.ptnId}</span>
                    <span aria-hidden="true">·</span>
                      <span
                        className={`font-mono tabular-nums ${
                          r.level === 'Tinggi'
                            ? 'text-rose-600 dark:text-rose-400'
                            : r.level === 'Sedang'
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      >
                        <AnimatedCounter target={r.totalScore} duration={500} />
                      </span>
                    </button>
                  );
                })}
              </div>

              {selectedRisk && selectedPtn && (
                <div className="mt-4 grid items-center gap-4 md:grid-cols-12">
                  <div className="h-64 w-full md:col-span-7">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={radarData}>
                        <PolarGrid stroke="#94a3b8" strokeOpacity={0.3} />
                        <PolarAngleAxis dataKey="sinyal" tick={{ fontSize: 10, fill: '#64748b' }} />
                        <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 9 }} />
                        <Radar
                          name={selectedPtn.code}
                          dataKey="nilai"
                          stroke="#0d9488"
                          fill="#14b8a6"
                          fillOpacity={0.35}
                        />
                        <Tooltip />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="space-y-2.5 md:col-span-5">
                    <button
                      type="button"
                      onClick={() => onSelectRadar(selectedRisk)}
                      className="block w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-800/50"
                    >
                      <div className="text-[11px] font-bold text-slate-500">Kampus Terfokus</div>
                      <div className="mt-0.5 text-sm font-extrabold text-slate-900 dark:text-white">
                        {selectedPtn.name}
                      </div>
                      <div className="mt-1 flex items-center justify-between text-xs">
                        <span className="text-slate-500">{selectedPtn.status}</span>
                        <span className="font-mono font-extrabold tabular-nums text-teal-700 dark:text-teal-300">
                          Skor <AnimatedCounter target={selectedRisk.totalScore} duration={600} />/100 ({selectedRisk.level})
                        </span>
                      </div>
                    </button>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenMetricModal(
                            `Sinyal 1 · Inversi Kohort — ${selectedPtn.name}`,
                            `${selectedRisk.s1Inversi}/100`,
                            `${selectedRisk.inversionsCount} pasangan peserta pada prodi & jalur setara di mana skor lebih tinggi tidak lulus dibanding skor lebih rendah.`,
                            'Pilar 2 Auditabilitas Hasil KAWAL'
                          )
                        }
                        className="rounded-xl border border-slate-200 p-2.5 text-left transition hover:border-indigo-400 dark:border-slate-800"
                      >
                        <div className="text-[10px] font-bold text-slate-500">S1 Inversi</div>
                        <div className="mt-0.5 font-mono text-base font-extrabold tabular-nums text-indigo-600 dark:text-indigo-400">
                          <AnimatedCounter target={selectedRisk.s1Inversi} duration={600} />
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenMetricModal(
                            `Sinyal 2 · Porsi Pengecualian — ${selectedPtn.name}`,
                            `${selectedRisk.s2PorsiPengecualian}/100`,
                            `Penggunaan pengecualian sebanyak ${selectedRisk.exceptionCount} dari batas pra-seleksi ${selectedRisk.exceptionCap} kursi.`,
                            'Pilar 2 & Pasal 32 ayat (3)'
                          )
                        }
                        className="rounded-xl border border-slate-200 p-2.5 text-left transition hover:border-amber-400 dark:border-slate-800"
                      >
                        <div className="text-[10px] font-bold text-slate-500">S2 Pengecualian</div>
                        <div className="mt-0.5 font-mono text-base font-extrabold tabular-nums text-amber-600 dark:text-amber-400">
                          <AnimatedCounter target={selectedRisk.s2PorsiPengecualian} duration={600} />
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenMetricModal(
                            `Sinyal 3 · Anomali Log/Hash — ${selectedPtn.name}`,
                            `${selectedRisk.s3AnomaliLog}/100`,
                            `Tercatat ${selectedRisk.postHashChangesCount} perubahan skor atau status setelah sidik digital SHA-256 pra-rapat diumumkan.`,
                            'Pilar 1 & Sinyal 3 Pilar 2 KAWAL'
                          )
                        }
                        className="rounded-xl border border-slate-200 p-2.5 text-left transition hover:border-rose-400 dark:border-slate-800"
                      >
                        <div className="text-[10px] font-bold text-slate-500">S3 Anomali Hash</div>
                        <div className="mt-0.5 font-mono text-base font-extrabold tabular-nums text-rose-600 dark:text-rose-400">
                          <AnimatedCounter target={selectedRisk.s3AnomaliLog} duration={600} />
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenMetricModal(
                            `Sinyal 4 · Aduan Permintaan Uang — ${selectedPtn.name}`,
                            `${selectedRisk.s4PermintaanUang}/100`,
                            `${selectedRisk.moneyReportsCount} aduan permintaan uang/kolusi aktif di Kanal P4 pada kampus ini.`,
                            'Pilar 2 & Pilar 4 KAWAL'
                          )
                        }
                        className="rounded-xl border border-slate-200 p-2.5 text-left transition hover:border-teal-400 dark:border-slate-800"
                      >
                        <div className="text-[10px] font-bold text-slate-500">S4 Aduan Uang</div>
                        <div className="mt-0.5 font-mono text-base font-extrabold tabular-nums text-teal-600 dark:text-teal-400">
                          <AnimatedCounter target={selectedRisk.s4PermintaanUang} duration={600} />
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              )}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Perbandingan 4 Sinyal Risiko Antar-PTN
          </h3>
          <p className="text-xs text-slate-500">
            Setiap sinyal menyumbang bobot ke Skor Risiko untuk memfokuskan sumber daya Itjen &amp; Ombudsman.
          </p>
          <div className="mt-4 h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                <XAxis dataKey="ptn" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="Inversi" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Pengecualian" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="AnomaliHash" fill="#e11d48" radius={[4, 4, 0, 0]} />
                <Bar dataKey="AduanUang" fill="#14b8a6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Examination Queue Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
          Antrean Urutan Pemeriksaan (Diurutkan dari Skor Risiko Tertinggi)
        </h3>
        <p className="mt-0.5 text-xs text-slate-500">
          Klik baris PTN untuk membuka grafik radar 4 sinyal secara terperinci.
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800">
                <th className="py-2.5 pr-3">Urutan</th>
                <th className="px-3 py-2.5">PTN Uji Coba</th>
                <th className="px-3 py-2.5 text-right">Inversi</th>
                <th className="px-3 py-2.5 text-right">Pengecualian</th>
                <th className="px-3 py-2.5 text-right">Anomali Hash</th>
                <th className="px-3 py-2.5 text-right">Aduan Uang</th>
                <th className="px-3 py-2.5 text-right">Skor Risiko</th>
                <th className="pl-3 py-2.5 text-right">Profil Radar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {risks.map((r, idx) => (
                <tr
                  key={r.ptnId}
                  onClick={() => {
                    setSelectedPtnId(r.ptnId);
                    onSelectRadar(r);
                  }}
                  className="cursor-pointer transition hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <td className="py-3 pr-3 font-mono font-bold">#{idx + 1}</td>
                  <td className="px-3 py-3 font-bold text-slate-900 dark:text-white">{r.ptnName}</td>
                  <td className="px-3 py-3 text-right font-mono tabular-nums">{r.s1Inversi}</td>
                  <td className="px-3 py-3 text-right font-mono tabular-nums">
                    {r.s2PorsiPengecualian}
                  </td>
                  <td className="px-3 py-3 text-right font-mono tabular-nums text-rose-600 dark:text-rose-400">
                    {r.s3AnomaliLog}
                  </td>
                  <td className="px-3 py-3 text-right font-mono tabular-nums text-amber-600 dark:text-amber-400">
                    {r.s4PermintaanUang}
                  </td>
                  <td className="px-3 py-3 text-right">
                    <span
                      className={`inline-flex rounded-md px-2 py-0.5 font-mono text-[11px] font-extrabold ${
                        r.level === 'Tinggi'
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                          : r.level === 'Sedang'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                          : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                      }`}
                    >
                      {r.totalScore}/100 · {r.level}
                    </span>
                  </td>
                  <td className="pl-3 py-3 text-right">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPtnId(r.ptnId);
                        onSelectRadar(r);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-bold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
                    >
                      <Eye className="h-3 w-3" />
                      Radar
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
