import React from 'react';
import {
  X,
  AlertTriangle,
  ShieldCheck,
  FileText,
  Clock,
  Scale,
  ArrowRight,
  Lock,
} from 'lucide-react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
} from 'recharts';
import {
  ModalState,
  ParticipantRecord,
  ReportItem,
  RiskBreakdown,
  TriageRoute,
  UserRole,
} from '../types';
import { ROADMAP_TABLE4, POLICY_OPTIONS_TABLE3 } from '../data/mockData';

interface DetailModalsProps {
  modal: ModalState;
  currentRole: UserRole;
  onClose: () => void;
  onRouteReport?: (reportId: string, route: TriageRoute) => void;
}

export const DetailModals: React.FC<DetailModalsProps> = ({
  modal,
  currentRole,
  onClose,
  onRouteReport,
}) => {
  if (!modal.type) return null;

  if (modal.type === 'data_conflict') {
    const participant = modal.payload?.participant as ParticipantRecord | undefined;
    const reasonNote = (modal.payload?.note as string) || 'Perbandingan skor dengan status kelulusan dalam program studi dan jalur yang sama.';
    if (!participant) return null;

    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <div
          className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2.5 text-rose-600 dark:text-rose-400">
            <AlertTriangle className="h-5 w-5" />
            <span className="text-xs font-extrabold uppercase tracking-wider">
              Detail Sinyal Diskrepansi Skor vs Status
            </span>
          </div>
          <h3 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">
            {participant.id} · {participant.name}
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            {participant.ptnName} — {participant.prodi} ({participant.jalur})
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-slate-500">Skor UTBK Eksternal ({participant.bobotUtbk}%)</div>
              <div className="mt-1 font-mono text-lg font-bold tabular-nums text-slate-900 dark:text-white">
                {participant.skorUtbk}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-slate-500">Skor Gabungan Akhir</div>
              <div className="mt-1 font-mono text-lg font-bold tabular-nums text-indigo-600 dark:text-indigo-400">
                {participant.skorAkhir} (Peringkat #{participant.rankProdi})
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-slate-500">Penilai Internal 1 & 2 (Anonim)</div>
              <div className="mt-1 font-mono text-sm font-bold text-slate-800 dark:text-slate-200">
                {participant.skorInternal1} / {participant.skorInternal2}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-slate-500">Status Penetapan</div>
              <div
                className={`mt-1 text-sm font-extrabold ${
                  participant.accepted ? 'text-emerald-600' : 'text-rose-600'
                }`}
              >
                {participant.accepted ? 'DITERIMA' : 'TIDAK DITERIMA'}
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900 dark:border-amber-500/30 dark:bg-amber-950/30 dark:text-amber-200">
            <strong>Analisis Sinyal P2:</strong> {reasonNote}
            {participant.postHashEdited && (
              <div className="mt-1.5 font-bold text-rose-700 dark:text-rose-300">
                • Terdeteksi perubahan status setelah sidik digital SHA-256 diumumkan.
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between text-[11px] text-slate-500">
            <span>Sekat Sumbangan IPI: {participant.sekatSumbanganVerified ? 'Aktif (Terpisah)' : 'Perlu Cek'}</span>
            <span>Diubah terakhir: {participant.lastModifiedAt}</span>
          </div>
        </div>
      </div>
    );
  }

  if (modal.type === 'exception_detail') {
    const participant = modal.payload?.participant as ParticipantRecord | undefined;
    if (!participant) return null;

    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <div
          className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <Lock className="h-5 w-5" />
            <span className="text-xs font-extrabold uppercase tracking-wider">
              Pilar 1 · Jejak Pengecualian Berkategori (Pasal 32 ayat 3)
            </span>
          </div>
          <h3 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">
            {participant.id} · Kategori {participant.exceptionCategory}
          </h3>
          <p className="text-xs text-slate-500">
            {participant.ptnName} — {participant.prodi}
          </p>

          <div className="mt-4 space-y-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="font-bold text-slate-700 dark:text-slate-200">Alasan Resmi</div>
              <p className="mt-1 text-slate-600 dark:text-slate-300">
                {participant.exceptionReason || 'Tidak menggunakan kategori pengecualian (Reguler murni).'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="font-bold text-slate-700 dark:text-slate-200">Bukti Terlampir</div>
              <p className="mt-1 font-mono text-slate-700 dark:text-slate-300">
                {participant.exceptionEvidence || 'N/A'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="font-bold text-slate-700 dark:text-slate-200">Penelaah Terotasi Acak</div>
              <p className="mt-1 text-slate-600 dark:text-slate-300">
                {participant.exceptionReviewer || 'Otomatis Sistem P1 (Tanpa Penelaah Pengecualian)'}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (modal.type === 'grievance_detail') {
    const report = modal.payload?.report as ReportItem | undefined;
    if (!report) return null;
    const canTriage = currentRole === 'inspektorat_jenderal' || currentRole === 'kemdiktisaintek';

    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <div
          className="relative w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-amber-100 px-2.5 py-1 font-mono text-xs font-bold text-amber-900 dark:bg-amber-500/20 dark:text-amber-300">
              {report.id}
            </span>
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              {report.category}
            </span>
            <span className="rounded-lg bg-teal-100 px-2.5 py-1 text-xs font-bold text-teal-800 dark:bg-teal-500/20 dark:text-teal-300">
              {report.timing}
            </span>
          </div>

          <h3 className="mt-3 text-lg font-extrabold text-slate-900 dark:text-white">
            {report.ptnName}
          </h3>
          <p className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
            {report.detail}
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
              <div className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-200">
                <Scale className="h-3.5 w-3.5 text-indigo-500" />
                Klasifikasi Pedoman KPK–Kejaksaan
              </div>
              <div className="mt-1 text-slate-600 dark:text-slate-300">{report.reporterStatus}</div>
              <div className="mt-1 text-[11px] text-emerald-700 dark:text-emerald-400">
                Identitas pelapor: {report.identityMasked ? 'Dibatasi & Tersamarkan' : 'Terbuka ke Penyidik'} · LPSK:{' '}
                {report.lpskProtection ? 'Memenuhi Kriteria' : 'Layanan Standar'}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
              <div className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-200">
                <Clock className="h-3.5 w-3.5 text-amber-500" />
                Tenggat Triase (SLA ≤{report.slaDeadlineDays} Hari Kerja)
              </div>
              <div className="mt-1 font-mono text-slate-800 dark:text-slate-200">
                Hari ke-{report.daysElapsed} dari {report.slaDeadlineDays} hari kerja
              </div>
              <div className="mt-1 text-[11px] text-slate-500">
                Rute: <strong>{report.triageRoute}</strong> ({report.status})
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-800/40">
            <span className="font-bold">Ringkasan Bukti:</span> {report.evidenceSummary}
          </div>

          {canTriage && onRouteReport && (
            <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
              <div className="mb-2 text-xs font-bold text-slate-700 dark:text-slate-200">
                Arahkan Triase Inspektorat Jenderal:
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onRouteReport(report.id, 'Administratif (Itjen)');
                    onClose();
                  }}
                  className="rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
                >
                  Administratif → Itjen
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onRouteReport(report.id, 'Maladministrasi (Ombudsman RI)');
                    onClose();
                  }}
                  className="rounded-xl bg-amber-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-700"
                >
                  Maladministrasi → Ombudsman
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onRouteReport(report.id, 'Dugaan Pidana (KPK/APH)');
                    onClose();
                  }}
                  className="rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700"
                >
                  Dugaan Pidana → KPK/APH
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (modal.type === 'region_radar') {
    const risk = modal.payload?.risk as RiskBreakdown | undefined;
    if (!risk) return null;

    const radarData = [
      { signal: '1. Inversi Skor', value: risk.s1Inversi },
      { signal: '2. Porsi Pengecualian', value: risk.s2PorsiPengecualian },
      { signal: '3. Anomali Log/Hash', value: risk.s3AnomaliLog },
      { signal: '4. Aduan Uang P4', value: risk.s4PermintaanUang },
    ];

    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <div
          className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>

          <p className="text-[11px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
            Pilar 2 · Profil 4 Sinyal Skor Risiko
          </p>
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
            {risk.ptnName} — Skor {risk.totalScore}/100 ({risk.level})
          </h3>

          <div className="mt-3 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#94a3b8" strokeOpacity={0.35} />
                <PolarAngleAxis dataKey="signal" tick={{ fill: '#64748b', fontSize: 11 }} />
                <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                <Radar
                  name={risk.ptnName}
                  dataKey="value"
                  stroke="#0d9488"
                  fill="#14b8a6"
                  fillOpacity={0.4}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800/60">
              Inversi terdeteksi: <strong className="font-mono">{risk.inversionsCount} pasangan</strong>
            </div>
            <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800/60">
              Pengecualian:{' '}
              <strong className="font-mono">
                {risk.exceptionCount}/{risk.exceptionCap} batas
              </strong>
            </div>
            <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800/60">
              Perubahan pasca-hash: <strong className="font-mono">{risk.postHashChangesCount}</strong>
            </div>
            <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800/60">
              Aduan uang aktif: <strong className="font-mono">{risk.moneyReportsCount}</strong>
            </div>
          </div>

          <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-[11px] text-slate-600 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300">
            <strong>Disclaimer Metodologis (P2):</strong> Skor Risiko Integritas Seleksi hanya menentukan urutan prioritas pemeriksaan pengawas, bukan sebagai tuduhan pelanggaran.
          </p>
        </div>
      </div>
    );
  }

  if (modal.type === 'metric_detail') {
    const title = (modal.payload?.title as string) || 'Detail Metrik';
    const value = (modal.payload?.value as string) || '-';
    const basis = (modal.payload?.basis as string) || '';
    const explanation = (modal.payload?.explanation as string) || '';

    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <div
          className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400">
            <FileText className="h-4 w-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Rincian Indikator</span>
          </div>
          <h3 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">{title}</h3>
          <div className="mt-3 rounded-xl bg-slate-100 p-4 font-mono text-2xl font-extrabold text-slate-900 dark:bg-slate-800 dark:text-amber-300">
            {value}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {explanation}
          </p>
          {basis && (
            <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] text-slate-600 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300">
              <strong>Rujukan Naskah:</strong> {basis}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (modal.type === 'roadmap_guide') {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <div
          className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400">
            <ShieldCheck className="h-5 w-5" />
            <span className="text-xs font-extrabold uppercase tracking-wider">
              Tabel 3 & Tabel 4 Policy Brief KAWAL
            </span>
          </div>
          <h3 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
            Peta Jalan Uji Coba 2027–2028 & Perbandingan Opsi Kebijakan
          </h3>

          <div className="mt-4 space-y-2.5">
            {ROADMAP_TABLE4.map((st) => (
              <div
                key={st.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-800/60"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-extrabold text-slate-900 dark:text-white">
                    {st.tahap} ({st.periode})
                  </span>
                  <span className="rounded-md bg-teal-500/15 px-2 py-0.5 font-bold text-teal-700 dark:text-teal-300">
                    {st.status} · {st.progress}%
                  </span>
                </div>
                <p className="mt-1 text-slate-700 dark:text-slate-300">{st.kegiatan}</p>
                <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <strong>Instrumen & Pelaku:</strong> {st.instrumenDanPelaku}
                </div>
              </div>
            ))}
          </div>

          <h4 className="mt-5 text-sm font-extrabold text-slate-900 dark:text-white">
            Mengapa Opsi D (KAWAL) Dipilih? (Tabel 3)
          </h4>
          <div className="mt-2 space-y-2 text-xs">
            {POLICY_OPTIONS_TABLE3.map((opt) => (
              <div
                key={opt.opsi}
                className={`flex items-start justify-between gap-3 rounded-xl border p-3 ${
                  opt.dipilih
                    ? 'border-emerald-400 bg-emerald-50/70 dark:border-emerald-500/40 dark:bg-emerald-950/30'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">{opt.opsi}</div>
                  <div className="mt-0.5 text-slate-600 dark:text-slate-300">{opt.kelemahan}</div>
                </div>
                <span className="shrink-0 rounded-md bg-slate-200/70 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                  {opt.akarDitutup}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#101d3b] px-4 py-2 text-xs font-bold text-white dark:bg-amber-400 dark:text-slate-950"
            >
              Lanjutkan Eksplorasi <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
