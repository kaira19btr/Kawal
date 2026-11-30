import React, { useState } from 'react';
import {
  GitMerge,
  ShieldAlert,
  Scale,
  Building,
  Clock,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import {
  AppModule,
  ConsortiumFinding,
  DecisionLog,
  ParticipantRecord,
  PTNProfile,
  ReportItem,
  TriageRoute,
  UserRole,
} from '../types';
import { ModuleNarrativeBanner } from '../components/ModuleNarrativeBanner';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { calculatePtnRisk } from '../lib/utils';

interface PengunciTindakLanjutViewProps {
  ptns: PTNProfile[];
  participants: ParticipantRecord[];
  logs: DecisionLog[];
  reports: ReportItem[];
  findings: ConsortiumFinding[];
  currentRole: UserRole;
  onRouteReport: (reportId: string, route: TriageRoute) => void;
  onSelectReport: (report: ReportItem) => void;
  onNavigate: (m: AppModule) => void;
  onOpenMetricModal: (title: string, value: string, explanation: string, basis: string) => void;
}

export const PengunciTindakLanjutView: React.FC<PengunciTindakLanjutViewProps> = ({
  ptns,
  participants,
  logs,
  reports,
  findings,
  currentRole,
  onRouteReport,
  onSelectReport,
  onNavigate,
  onOpenMetricModal,
}) => {
  const [statusFilter, setStatusFilter] = useState<string>('PENDING');

  const canTriage =
    currentRole === 'inspektorat_jenderal' ||
    currentRole === 'ombudsman' ||
    currentRole === 'kemdiktisaintek';

  const highRiskPtns = ptns
    .map((p) => calculatePtnRisk(p, participants, logs, reports))
    .filter((r) => r.totalScore >= 30);

  const visibleReports = reports.filter((r) => {
    if (statusFilter === 'PENDING') {
      return r.status === 'Diterima' || r.status === 'Dalam triase';
    }
    if (statusFilter === 'ROUTED') {
      return r.status !== 'Diterima' && r.status !== 'Dalam triase';
    }
    return true;
  });

  const countItjen = reports.filter((r) => r.triageRoute === 'Administratif (Itjen)').length;
  const countOmbudsman = reports.filter(
    (r) => r.triageRoute === 'Maladministrasi (Ombudsman RI)'
  ).length;
  const countKpk = reports.filter((r) => r.triageRoute === 'Dugaan Pidana (KPK/APH)').length;

  return (
    <div className="space-y-6">
      <ModuleNarrativeBanner module="pengunci_tindak_lanjut" onNavigate={onNavigate} />

      {/* Convergence diagram cards: P2 + P4 + P3 -> Itjen Triage -> 3 Routes */}
      <div className="grid gap-4 md:grid-cols-3">
        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Jalur 1 · Administratif (Inspektorat Jenderal)',
              `${countItjen} Berkas`,
              'Menangani pelanggaran prosedur seleksi, kelalaian pengumuman pra-seleksi, dan penegakan disiplin internal panitia PTN berdasarkan Pasal 42–43 Permendiktisaintek 3/2026.',
              'Pengunci Siklus KAWAL · Pasal 42–43 Permendiktisaintek 3/2026'
            )
          }
          className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 text-left transition hover:border-indigo-400 dark:border-indigo-500/30 dark:bg-indigo-950/25"
        >
          <div className="flex items-center justify-between text-xs font-extrabold text-indigo-800 dark:text-indigo-300">
            <span>Jalur 1 · Administratif (Itjen)</span>
            <Building className="h-4 w-4" />
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white">
            <AnimatedCounter target={countItjen} duration={500} /> Berkas
          </div>
          <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
            Pelanggaran prosedur seleksi &amp; disiplin internal (Pasal 42–43 Permendiktisaintek 3/2026)
          </p>
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Jalur 2 · Maladministrasi (Ombudsman RI)',
              `${countOmbudsman + findings.filter((f) => f.submittedToOmbudsman).length} Berkas`,
              'Menerima pengaduan pelayanan/maladministrasi dan temuan Konsorsium Mahasiswa. Rekomendasi Ombudsman RI bersifat wajib dilaksanakan (Pasal 38 UU 37/2008).',
              'Pengunci Siklus KAWAL · Pasal 38 UU 37/2008'
            )
          }
          className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-left transition hover:border-amber-400 dark:border-amber-500/30 dark:bg-amber-950/25"
        >
          <div className="flex items-center justify-between text-xs font-extrabold text-amber-800 dark:text-amber-300">
            <span>Jalur 2 · Maladministrasi (Ombudsman RI)</span>
            <Scale className="h-4 w-4" />
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white">
            <AnimatedCounter
              target={countOmbudsman + findings.filter((f) => f.submittedToOmbudsman).length}
              duration={500}
            />{' '}
            Berkas
          </div>
          <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
            Rekomendasi wajib dilaksanakan oleh PTN/Kementerian (Pasal 38 UU 37/2008)
          </p>
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Jalur 3 · Dugaan Pidana (KPK / APH)',
              `${countKpk} Berkas`,
              'Menindaklanjuti indikasi pemerasan (Pasal 12e UU Tipikor), transaksi jual-beli kursi, dan suap kolusif. Eskalasi resmi wajib melalui persetujuan HITL pejabat berwenang.',
              'Pengunci Siklus KAWAL · Pedoman KPK–Kejaksaan'
            )
          }
          className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4 text-left transition hover:border-rose-400 dark:border-rose-500/30 dark:bg-rose-950/25"
        >
          <div className="flex items-center justify-between text-xs font-extrabold text-rose-800 dark:text-rose-300">
            <span>Jalur 3 · Dugaan Pidana (KPK / APH)</span>
            <ShieldAlert className="h-4 w-4" />
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-rose-700 dark:text-rose-300">
            <AnimatedCounter target={countKpk} duration={500} /> Berkas
          </div>
          <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
            Pemerasan (Pasal 12e UU Tipikor) &amp; suap kolusif; memerlukan persetujuan HITL saat eskalasi
          </p>
        </button>
      </div>

      {/* Incoming Signals Convergence Strip */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 font-extrabold text-slate-800 dark:text-slate-100">
            <GitMerge className="h-4 w-4 text-teal-600" />
            <span>
              Muara Triase Tunggal: <AnimatedCounter target={highRiskPtns.length} duration={500} /> Sinyal Risiko P2 +{' '}
              <AnimatedCounter target={reports.length} duration={500} /> Laporan P4 +{' '}
              <AnimatedCounter target={findings.length} duration={500} /> Temuan P3
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-teal-500/10 px-2.5 py-1 font-bold text-teal-700 dark:text-teal-300">
            <Clock className="h-3.5 w-3.5" />
            Batas Waktu Triase ≤<AnimatedCounter target={5} /> Hari Kerja
          </span>
        </div>
      </div>

      {/* Interactive Triage Queue */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Meja Triase Inspektorat Jenderal (<AnimatedCounter target={visibleReports.length} duration={500} /> Item)
            </h3>
            <p className="text-xs text-slate-500">
              Arahkan laporan ke Itjen, Ombudsman RI, atau KPK/APH. Eskalasi pidana otomatis membuat antrean persetujuan HITL.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setStatusFilter('PENDING')}
              className={`rounded-xl px-3 py-1.5 font-bold ${
                statusFilter === 'PENDING'
                  ? 'bg-[#101d3b] text-white dark:bg-amber-400 dark:text-slate-950'
                  : 'border border-slate-200 dark:border-slate-700'
              }`}
            >
              Perlu Triase
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('ROUTED')}
              className={`rounded-xl px-3 py-1.5 font-bold ${
                statusFilter === 'ROUTED'
                  ? 'bg-[#101d3b] text-white dark:bg-amber-400 dark:text-slate-950'
                  : 'border border-slate-200 dark:border-slate-700'
              }`}
            >
              Sudah Diarahkan
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('ALL')}
              className={`rounded-xl px-3 py-1.5 font-bold ${
                statusFilter === 'ALL'
                  ? 'bg-[#101d3b] text-white dark:bg-amber-400 dark:text-slate-950'
                  : 'border border-slate-200 dark:border-slate-700'
              }`}
            >
              Semua
            </button>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800">
                <th className="py-2.5 pr-3">ID &amp; Kategori</th>
                <th className="px-3 py-2.5">PTN</th>
                <th className="px-3 py-2.5">Ringkasan &amp; Status Hukum</th>
                <th className="px-3 py-2.5">Rute Saat Ini</th>
                <th className="pl-3 py-2.5 text-right">Arahkan Tindak Lanjut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {visibleReports.map((rep) => (
                <tr
                  key={rep.id}
                  onClick={() => onSelectReport(rep)}
                  className="cursor-pointer transition hover:bg-slate-50 dark:hover:bg-slate-800/40"
                >
                  <td className="py-3 pr-3">
                    <div className="font-mono font-bold text-indigo-700 dark:text-indigo-300">
                      {rep.id}
                    </div>
                    <div className="text-[11px] font-semibold">{rep.category}</div>
                  </td>
                  <td className="px-3 py-3">{rep.ptnName}</td>
                  <td className="px-3 py-3 max-w-md">
                    <div className="truncate font-medium text-slate-800 dark:text-slate-200">
                      {rep.detail}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500">
                      {rep.reporterStatus} · Hari ke-{rep.daysElapsed}/{rep.slaDeadlineDays}
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                      {rep.status === 'Selesai' && <CheckCircle2 className="h-3 w-3 text-emerald-600" />}
                      {rep.triageRoute}
                    </span>
                  </td>
                  <td
                    className="pl-3 py-3 text-right"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {canTriage ? (
                      <div className="inline-flex flex-wrap justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => onRouteReport(rep.id, 'Administratif (Itjen)')}
                          className="rounded-lg bg-indigo-100 px-2 py-1 text-[10px] font-bold text-indigo-800 hover:bg-indigo-200 dark:bg-indigo-500/20 dark:text-indigo-300"
                        >
                          Itjen
                        </button>
                        <button
                          type="button"
                          onClick={() => onRouteReport(rep.id, 'Maladministrasi (Ombudsman RI)')}
                          className="rounded-lg bg-amber-100 px-2 py-1 text-[10px] font-bold text-amber-800 hover:bg-amber-200 dark:bg-amber-500/20 dark:text-amber-300"
                        >
                          Ombudsman
                        </button>
                        <button
                          type="button"
                          onClick={() => onRouteReport(rep.id, 'Dugaan Pidana (KPK/APH)')}
                          className="rounded-lg bg-rose-100 px-2 py-1 text-[10px] font-bold text-rose-800 hover:bg-rose-200 dark:bg-rose-500/20 dark:text-rose-300"
                        >
                          KPK/APH
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSelectReport(rep)}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-600"
                      >
                        Lihat <ArrowRight className="h-3 w-3" />
                      </button>
                    )}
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
