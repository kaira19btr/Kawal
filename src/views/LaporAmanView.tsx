import React, { useState } from 'react';
import {
  MessageSquarePlus,
  Search,
  ShieldCheck,
  Clock,
  Scale,
  Lock,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { AppModule, PTNProfile, ReportCategory, ReportItem } from '../types';
import { ModuleNarrativeBanner } from '../components/ModuleNarrativeBanner';
import { AnimatedCounter } from '../components/AnimatedCounter';

interface LaporAmanViewProps {
  ptns: PTNProfile[];
  reports: ReportItem[];
  onSubmitReport: (payload: {
    ptnId: string;
    category: ReportCategory;
    timing: 'Sebelum pengumuman' | 'Sesudah pengumuman';
    detail: string;
    evidenceSummary: string;
    participantCode: string;
  }) => ReportItem;
  onSelectReport: (report: ReportItem) => void;
  onNavigate: (m: AppModule) => void;
  onOpenMetricModal: (title: string, value: string, explanation: string, basis: string) => void;
}

export const LaporAmanView: React.FC<LaporAmanViewProps> = ({
  ptns,
  reports,
  onSubmitReport,
  onSelectReport,
  onNavigate,
  onOpenMetricModal,
}) => {
  const [ptnId, setPtnId] = useState(ptns[0]?.id || 'PTN-01');
  const [category, setCategory] = useState<ReportCategory>('Permintaan uang');
  const [timing, setTiming] = useState<'Sebelum pengumuman' | 'Sesudah pengumuman'>('Sebelum pengumuman');
  const [participantCode, setParticipantCode] = useState('KW-2027-101');
  const [detail, setDetail] = useState('');
  const [evidenceSummary, setEvidenceSummary] = useState('');
  const [lastCreated, setLastCreated] = useState<ReportItem | null>(null);
  const [trackingQuery, setTrackingQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!detail.trim() || detail.trim().length < 12) return;
    const created = onSubmitReport({
      ptnId,
      category,
      timing,
      detail: detail.trim(),
      evidenceSummary: evidenceSummary.trim() || 'Tangkapan layar & kronologi awal pelapor',
      participantCode: participantCode.trim() || 'ANONIM-TERBATAS',
    });
    setLastCreated(created);
    setTrackingQuery(created.id);
    setDetail('');
    setEvidenceSummary('');
  };

  const trackedMatches = reports.filter((r) => {
    const q = trackingQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      r.id.toLowerCase().includes(q) ||
      r.ptnName.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <ModuleNarrativeBanner module="lapor_aman" onNavigate={onNavigate} />

      {/* Legal Certainty Card: KPK - Kejaksaan Joint Guideline */}
      <div className="grid gap-4 lg:grid-cols-3">
        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Pelapor Pemerasan (Sebelum Pengumuman)',
              'Pasal 12 huruf e UU Tipikor',
              'Berdasarkan Pedoman Bersama KPK–Kejaksaan, orang tua yang dimintai uang dan melapor sebelum pengumuman kelulusan diperlakukan sebagai pelapor (bukan pelaku suap). Batas waktu ini mencegah klaim pasca-pengumuman bila anaknya tidak lulus.',
              'Pilar 4 Policy Brief KAWAL · Pedoman KPK–Kejaksaan'
            )
          }
          className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-left transition hover:border-emerald-400 dark:border-emerald-500/30 dark:bg-emerald-950/25"
        >
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
            <Scale className="h-4 w-4" />
            Pelapor Pemerasan (Sebelum Pengumuman)
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Berdasarkan Pedoman Bersama KPK–Kejaksaan, orang tua yang dimintai uang dan melapor <strong>sebelum pengumuman</strong> diperlakukan sebagai <strong>pelapor</strong> (Pasal 12 huruf e UU Tipikor). Batas waktu ini mencegah orang tua yang anaknya gagal mengaku diperas setelahnya.
          </p>
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Saksi Pelaku & Perlindungan LPSK',
              'Pasal 10A UU 31/2014',
              'Pemberi suap kolusif yang secara aktif membantu mengungkap jaringan percaloan atau penerimaan suap diproses sebagai saksi pelaku (justice collaborator) dengan kemungkinan keringanan hukum dan perlindungan LPSK.',
              'Pasal 10A UU 31/2014 & Pilar 4 KAWAL'
            )
          }
          className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-left transition hover:border-amber-400 dark:border-amber-500/30 dark:bg-amber-950/25"
        >
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
            <ShieldCheck className="h-4 w-4" />
            Saksi Pelaku &amp; LPSK (Pasal 10A UU 31/2014)
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Pemberi suap kolusif yang membantu mengungkap perkara diproses sebagai <strong>saksi pelaku</strong> dengan kemungkinan keringanan sesuai Pasal 10A UU 31/2014, serta berhak atas perlindungan LPSK sesuai kriterianya.
          </p>
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'SLA Triase Kanal P4 & Masking Identitas',
              'Maks. 5 Hari Kerja',
              'Kanal dibuka sejak pendaftaran dengan 3 kategori terstruktur (keluhan layanan, permintaan uang, dugaan kolusi), nomor pelacakan unik, pembatasan identitas pelapor di sistem PTN, dan triase maksimal 5 hari kerja.',
              'Pilar 4 & Tabel 5 Indikator Pelaporan KAWAL'
            )
          }
          className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 text-left transition hover:border-indigo-400 dark:border-indigo-500/30 dark:bg-indigo-950/25"
        >
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
            <Clock className="h-4 w-4" />
            Triase ≤<AnimatedCounter target={5} /> Hari Kerja &amp; Pembatasan Identitas
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Kanal dibuka sejak pendaftaran dengan <AnimatedCounter target={3} /> kategori terstruktur, nomor pelacakan unik, pembatasan akses identitas pelapor di sistem PTN, dan triase maksimal <AnimatedCounter target={5} /> hari kerja oleh Inspektorat Jenderal.
          </p>
        </button>
      </div>

      {/* Form + Live Tracker */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div className="flex items-center gap-2 text-teal-700 dark:text-teal-400">
            <MessageSquarePlus className="h-4 w-4" />
            <span className="text-xs font-extrabold uppercase tracking-wider">
              Kirim Laporan Baru (Simulasi E2E)
            </span>
          </div>
          <h3 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
            Formulir Kanal Lapor Aman P4
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Laporan baru otomatis masuk ke Meja Triase Itjen dan memperbarui sinyal risiko P4.
          </p>

          <form onSubmit={handleSubmit} className="mt-4 space-y-3 text-xs">
            <div>
              <label className="mb-1 block font-bold text-slate-700 dark:text-slate-300">
                PTN Tujuan Laporan
              </label>
              <select
                value={ptnId}
                onChange={(e) => setPtnId(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              >
                {ptns.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.city})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block font-bold text-slate-700 dark:text-slate-300">
                  Kategori Laporan (3 Jenis P4)
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ReportCategory)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                >
                  <option value="Permintaan uang">Permintaan uang</option>
                  <option value="Dugaan kolusi">Dugaan kolusi</option>
                  <option value="Keluhan layanan">Keluhan layanan</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700 dark:text-slate-300">
                  Waktu Pelaporan
                </label>
                <select
                  value={timing}
                  onChange={(e) =>
                    setTiming(e.target.value as 'Sebelum pengumuman' | 'Sesudah pengumuman')
                  }
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                >
                  <option value="Sebelum pengumuman">Sebelum pengumuman</option>
                  <option value="Sesudah pengumuman">Sesudah pengumuman</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block font-bold text-slate-700 dark:text-slate-300">
                Kode Peserta / Identitas Terbatas (Disamarkan di Sistem)
              </label>
              <input
                type="text"
                value={participantCode}
                onChange={(e) => setParticipantCode(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 font-mono dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            <div>
              <label className="mb-1 block font-bold text-slate-700 dark:text-slate-300">
                Kronologi Kejadian (min. 12 karakter)
              </label>
              <textarea
                rows={3}
                required
                value={detail}
                onChange={(e) => setDetail(e.target.value)}
                placeholder="Contoh: Dihubungi oknum yang meminta transfer ke rekening pribadi untuk kelulusan..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            <div>
              <label className="mb-1 block font-bold text-slate-700 dark:text-slate-300">
                Ringkasan Bukti Pendukung
              </label>
              <input
                type="text"
                value={evidenceSummary}
                onChange={(e) => setEvidenceSummary(e.target.value)}
                placeholder="Tangkapan layar chat, nomor rekening non-PTN, rekaman..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#101d3b] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#1a3164] dark:bg-amber-400 dark:text-slate-950"
            >
              <Send className="h-3.5 w-3.5" />
              Kirim Laporan &amp; Dapatkan Nomor Pelacakan
            </button>
          </form>

          {lastCreated && (
            <div className="mt-4 rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 text-xs text-emerald-900 dark:border-emerald-500/40 dark:bg-emerald-950/30 dark:text-emerald-200">
              <div className="flex items-center gap-1.5 font-extrabold">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Laporan Tercatat! Nomor Pelacakan:{' '}
                <span className="font-mono">{lastCreated.id}</span>
              </div>
              <p className="mt-1">
                Status hukum: <strong>{lastCreated.reporterStatus}</strong>. Batas triase:{' '}
                <strong>5 hari kerja</strong>.
              </p>
            </div>
          )}
        </div>

        {/* Live Report Status Tracker */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Pelacak Status &amp; Riwayat Kanal P4 (<AnimatedCounter target={trackedMatches.length} duration={500} />)
              </h3>
              <p className="text-xs text-slate-500">
                Klik baris laporan mana pun untuk memeriksa klasifikasi hukum &amp; status triase.
              </p>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={trackingQuery}
                onChange={(e) => setTrackingQuery(e.target.value)}
                placeholder="Cari nomor LAP-2027..."
                className="rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          </div>

          <div className="mt-4 max-h-[430px] overflow-y-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800">
                  <th className="py-2.5 pr-3">ID Lacak</th>
                  <th className="px-3 py-2.5">Kategori &amp; Waktu</th>
                  <th className="px-3 py-2.5">PTN</th>
                  <th className="px-3 py-2.5">Status Triase</th>
                  <th className="pl-3 py-2.5 text-right">SLA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {trackedMatches.map((r) => (
                  <tr
                    key={r.id}
                    onClick={() => onSelectReport(r)}
                    className="cursor-pointer transition hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <td className="py-3 pr-3 font-mono font-bold text-indigo-700 dark:text-indigo-300">
                      <div className="flex items-center gap-1">
                        <Lock className="h-3 w-3 text-slate-400" />
                        {r.id}
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="font-bold text-slate-900 dark:text-white">{r.category}</div>
                      <div className="text-[11px] text-slate-500">{r.timing}</div>
                    </td>
                    <td className="px-3 py-3 text-slate-700 dark:text-slate-300">{r.ptnName}</td>
                    <td className="px-3 py-3">
                      <span
                        className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-bold ${
                          r.status === 'Diteruskan ke KPK-APH'
                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                            : r.status === 'Diteruskan ke Ombudsman'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                            : r.status === 'Selesai'
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                            : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300'
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="pl-3 py-3 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">
                      {r.daysElapsed}/{r.slaDeadlineDays} hk
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
