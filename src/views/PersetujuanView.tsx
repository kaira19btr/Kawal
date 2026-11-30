import React from 'react';
import {
  CheckSquare,
  CheckCircle2,
  XCircle,
  ShieldAlert,
  Clock,
} from 'lucide-react';
import { AppModule, ApprovalQueueItem } from '../types';
import { ModuleNarrativeBanner } from '../components/ModuleNarrativeBanner';
import { AnimatedCounter } from '../components/AnimatedCounter';

interface PersetujuanViewProps {
  queue: ApprovalQueueItem[];
  onDecide: (id: string, decision: 'Disetujui' | 'Ditolak') => void;
  onNavigate: (m: AppModule) => void;
  onOpenMetricModal: (title: string, value: string, explanation: string, basis: string) => void;
}

export const PersetujuanView: React.FC<PersetujuanViewProps> = ({
  queue,
  onDecide,
  onNavigate,
  onOpenMetricModal,
}) => {
  const pendingCount = queue.filter((q) => q.status === 'Menunggu Persetujuan').length;
  const approvedCount = queue.filter((q) => q.status === 'Disetujui').length;

  return (
    <div className="space-y-6">
      <ModuleNarrativeBanner module="persetujuan" onNavigate={onNavigate} />

      <div className="grid gap-4 sm:grid-cols-3">
        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Antrean Menunggu Persetujuan Manusia (HITL)',
              `${pendingCount} Keputusan Tertunda`,
              'Tindakan berdampak tinggi seperti perubahan skor pasca-hash, penangguhan pencairan kuota mandiri PTN berisiko tinggi, dan eskalasi berkas dugaan pidana tidak dieksekusi otomatis melainkan wajib disetujui pejabat berwenang.',
              'Prinsip Human-in-the-Loop (HITL) · Pilar 1 & Pengunci KAWAL'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-500/50"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Menunggu Persetujuan Manusia</span>
            <Clock className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-amber-600 dark:text-amber-400">
            <AnimatedCounter target={pendingCount} suffix=" Keputusan" />
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            Mensyaratkan otorisasi pejabat berwenang (HITL) · Klik detail
          </div>
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Keputusan Disetujui & Dieksekusi',
              `${approvedCount} Keputusan Sah`,
              'Setiap keputusan yang disetujui pengawas manusia otomatis mengunci jejak identitas pengambil keputusan, dasar hukum, dan stempel waktu di Log Keputusan imutabel.',
              'Akuntabilitas Personal & Log Audit Imutabel (Pilar 1 & Pengunci)'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500/50"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Telah Disetujui &amp; Dieksekusi</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-emerald-700 dark:text-emerald-400">
            <AnimatedCounter target={approvedCount} suffix=" Keputusan" />
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            Tercatat otomatis pada Log Keputusan · Klik detail
          </div>
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Total Antrean Persetujuan Terdaftar',
              `${queue.length} Item Terpantau`,
              'Rekap seluruh usulan keputusan lintas tahap yang melewati gerbang persetujuan berjenjang: mutasi pasca-hash, pemeriksaan prioritas, pembekuan kuota, hingga rujukan KPK/APH.',
              'Tata Kelola Pengambilan Keputusan Berisiko Tinggi KAWAL'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/50"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Total Antrean Terdaftar</span>
            <CheckSquare className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums">
            <AnimatedCounter target={queue.length} suffix=" Item" />
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            Mencakup mutasi pasca-hash &amp; eskalasi KPK · Klik detail
          </div>
        </button>
      </div>

      <div className="space-y-4">
        {queue.map((item) => (
          <div
            key={item.id}
            className={`rounded-2xl border bg-white p-5 shadow-xs dark:bg-slate-900 ${
              item.urgency === 'Kritis' && item.status === 'Menunggu Persetujuan'
                ? 'border-rose-400 dark:border-rose-500/50'
                : 'border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-slate-500">{item.id}</span>
                  <span className="rounded-md bg-indigo-100 px-2 py-0.5 text-[11px] font-bold text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-300">
                    {item.type}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                      item.urgency === 'Kritis'
                        ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                        : item.urgency === 'Tinggi'
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    <ShieldAlert className="h-3 w-3" />
                    Urgensi {item.urgency}
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                      item.status === 'Disetujui'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                        : item.status === 'Ditolak'
                        ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.reason}
                </p>

                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <span>
                    <strong>PTN:</strong> {item.ptnName}
                  </span>
                  <span>
                    <strong>Pemohon:</strong> {item.requestedBy}
                  </span>
                  <span>
                    <strong>Dasar:</strong> {item.legalBasis}
                  </span>
                </div>
                {item.decidedBy && (
                  <div className="text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                    Diputuskan oleh {item.decidedBy} pada {item.decidedAt}
                  </div>
                )}
              </div>

              {item.status === 'Menunggu Persetujuan' && (
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onDecide(item.id, 'Disetujui')}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Setujui &amp; Eksekusi
                  </button>
                  <button
                    type="button"
                    onClick={() => onDecide(item.id, 'Ditolak')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-950/30 dark:text-rose-300"
                  >
                    <XCircle className="h-4 w-4" />
                    Tolak
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
