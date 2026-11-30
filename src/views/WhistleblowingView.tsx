import React, { useMemo, useState } from 'react';
import { Inbox, Search, Shield, Clock, CheckCircle2 } from 'lucide-react';
import { AppModule, PTNProfile, ReportItem, ReportStatus } from '../types';
import { ModuleNarrativeBanner } from '../components/ModuleNarrativeBanner';
import { AnimatedCounter } from '../components/AnimatedCounter';

interface WhistleblowingViewProps {
  ptns: PTNProfile[];
  reports: ReportItem[];
  onSelectReport: (r: ReportItem) => void;
  onUpdateStatus: (reportId: string, status: ReportStatus) => void;
  onNavigate: (m: AppModule) => void;
  onOpenMetricModal: (title: string, value: string, explanation: string, basis: string) => void;
}

export const WhistleblowingView: React.FC<WhistleblowingViewProps> = ({
  ptns,
  reports,
  onSelectReport,
  onUpdateStatus,
  onNavigate,
  onOpenMetricModal,
}) => {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<string>('ALL');
  const [ptnFilter, setPtnFilter] = useState<string>('ALL');

  const filtered = useMemo(() => {
    return reports.filter((r) => {
      if (catFilter !== 'ALL' && r.category !== catFilter) return false;
      if (ptnFilter !== 'ALL' && r.ptnId !== ptnFilter) return false;
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        r.id.toLowerCase().includes(q) ||
        r.detail.toLowerCase().includes(q) ||
        r.ptnName.toLowerCase().includes(q)
      );
    });
  }, [reports, catFilter, ptnFilter, search]);

  const preAnnouncementCount = reports.filter((r) => r.timing === 'Sebelum pengumuman').length;
  const lpskEligibleCount = reports.filter((r) => r.lpskProtection).length;
  const resolvedCount = reports.filter((r) => r.status === 'Selesai').length;

  return (
    <div className="space-y-6">
      <ModuleNarrativeBanner module="whistleblowing" onNavigate={onNavigate} />

      <div className="grid gap-4 sm:grid-cols-3">
        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Laporan Sebelum Pengumuman',
              `${preAnnouncementCount}/${reports.length} Berkas`,
              'Pelapor yang berstatus saksi pelaku wajib melapor sebelum hasil seleksi diumumkan untuk memperoleh pertimbangan perlakuan hukum yang meringankan sesuai batas waktu tegas.',
              'Pedoman Penanganan Saksi Pelaku (KPK–Kejaksaan) & Pilar 4 KAWAL'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-teal-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-500/50"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Laporan Sebelum Pengumuman</span>
            <Clock className="h-4 w-4 text-teal-600" />
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums">
            <AnimatedCounter target={preAnnouncementCount} />/
            <AnimatedCounter target={reports.length} />
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            Memenuhi batas waktu Pedoman KPK–Kejaksaan · Klik detail
          </div>
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Perlindungan LPSK & Masking Identitas',
              `${lpskEligibleCount} Berkas Dilindungi`,
              'Identitas pelapor dan saksi pelaku dibatasi ketat agar tidak dapat diakses pengelola internal PTN yang dilaporkan, dilengkapi rujukan perlindungan LPSK untuk laporan permintaan uang dan kolusi.',
              'UU No. 31/2014 (Perlindungan Saksi & Korban) · Pilar 4 Aman Melapor'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/50"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Perlindungan LPSK &amp; Masking</span>
            <Shield className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums">
            <AnimatedCounter target={lpskEligibleCount} suffix=" Berkas" />
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            Identitas pelapor dibatasi dari akses internal PTN · Klik detail
          </div>
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Penyelesaian & SLA Triase Pengaduan',
              `${resolvedCount} Selesai (Median 2,8 hari kerja)`,
              'Setiap laporan masuk melalui triase awal paling lama 5 hari kerja sejak pendaftaran dengan nomor pelacakan resmi dan jalur eskalasi Itjen, Ombudsman, atau KPK/APH.',
              'Target SLA Triase Pilar 4 & Pengunci KAWAL (≤ 5 hari kerja)'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500/50"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Diselesaikan Tepat Waktu</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums">
            <AnimatedCounter target={resolvedCount} suffix=" Selesai" />
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            Median triase simulasi{' '}
            <AnimatedCounter target={2.8} decimals={1} className="font-bold text-emerald-700 dark:text-emerald-400" />{' '}
            hari kerja · Klik detail
          </div>
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800 lg:flex-row lg:items-center">
          <div className="flex items-center gap-2">
            <Inbox className="h-4 w-4 text-rose-500" />
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Registrasi Pengaduan &amp; Perlindungan Pelapor (<AnimatedCounter target={filtered.length} />)
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari kode/uraian..."
                className="rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="ALL">Semua Kategori</option>
              <option value="Permintaan uang">Permintaan uang</option>
              <option value="Dugaan kolusi">Dugaan kolusi</option>
              <option value="Keluhan layanan">Keluhan layanan</option>
            </select>

            <select
              value={ptnFilter}
              onChange={(e) => setPtnFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="ALL">Semua PTN</option>
              {ptns.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 max-h-[470px] overflow-auto">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 bg-slate-50 dark:bg-slate-800">
              <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-700">
                <th className="py-2.5 pr-3">ID &amp; Tanggal</th>
                <th className="px-3 py-2.5">Kategori &amp; PTN</th>
                <th className="px-3 py-2.5">Klasifikasi Hukum</th>
                <th className="px-3 py-2.5">Uraian Singkat</th>
                <th className="pl-3 py-2.5 text-right">Ubah Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map((rep) => (
                <tr
                  key={rep.id}
                  onClick={() => onSelectReport(rep)}
                  className="cursor-pointer transition hover:bg-slate-50 dark:hover:bg-slate-800/40"
                >
                  <td className="py-3 pr-3">
                    <div className="font-mono font-bold text-indigo-700 dark:text-indigo-300">
                      {rep.id}
                    </div>
                    <div className="text-[11px] text-slate-500">{rep.createdAt}</div>
                  </td>
                  <td className="px-3 py-3">
                    <div className="font-bold">{rep.category}</div>
                    <div className="text-[11px] text-slate-500">{rep.ptnName}</div>
                  </td>
                  <td className="px-3 py-3">
                    <div className="font-semibold text-slate-800 dark:text-slate-200">
                      {rep.reporterStatus}
                    </div>
                    <div className="text-[11px] text-emerald-700 dark:text-emerald-400">
                      {rep.timing}
                    </div>
                  </td>
                  <td className="max-w-xs px-3 py-3 truncate text-slate-600 dark:text-slate-300">
                    {rep.detail}
                  </td>
                  <td className="pl-3 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                    <select
                      value={rep.status}
                      onChange={(e) => onUpdateStatus(rep.id, e.target.value as ReportStatus)}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold dark:border-slate-700 dark:bg-slate-800"
                    >
                      <option value="Diterima">Diterima</option>
                      <option value="Dalam triase">Dalam triase</option>
                      <option value="Diteruskan ke Itjen">Diteruskan ke Itjen</option>
                      <option value="Diteruskan ke Ombudsman">Diteruskan ke Ombudsman</option>
                      <option value="Diteruskan ke KPK-APH">Diteruskan ke KPK-APH</option>
                      <option value="Selesai">Selesai</option>
                    </select>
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
