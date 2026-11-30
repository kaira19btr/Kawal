import React, { useState } from 'react';
import {
  Scale,
  Users,
  FileCheck2,
  Download,
  Printer,
  Send,
  ShieldAlert,
  CheckCircle2,
} from 'lucide-react';
import {
  AppModule,
  ConsortiumFinding,
  PTNProfile,
  PTNRapor,
  UserRole,
} from '../types';
import { ModuleNarrativeBanner } from '../components/ModuleNarrativeBanner';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { exportCsv } from '../lib/utils';

interface PengawasanPublikViewProps {
  ptns: PTNProfile[];
  findings: ConsortiumFinding[];
  rapors: PTNRapor[];
  currentRole: UserRole;
  onAddFinding: (payload: {
    ptnId: string;
    observerCampus: string;
    area: ConsortiumFinding['area'];
    title: string;
    summary: string;
    severity: ConsortiumFinding['severity'];
  }) => void;
  onSubmitToOmbudsman: (findingId: string) => void;
  onNavigate: (m: AppModule) => void;
  onOpenMetricModal: (title: string, value: string, explanation: string, basis: string) => void;
}

const OBSERVER_CAMPUSES = [
  'Konsorsium Mahasiswa Lintas Kampus — Wilayah Barat',
  'Konsorsium Mahasiswa Lintas Kampus — Wilayah Tengah',
  'Konsorsium Mahasiswa Lintas Kampus — Wilayah Timur',
  'Konsorsium Mahasiswa Lintas Kampus — Sumatera',
  'Konsorsium Mahasiswa Lintas Kampus — Sulawesi',
];

export const PengawasanPublikView: React.FC<PengawasanPublikViewProps> = ({
  ptns,
  findings,
  rapors,
  currentRole,
  onAddFinding,
  onSubmitToOmbudsman,
  onNavigate,
  onOpenMetricModal,
}) => {
  const [ptnId, setPtnId] = useState(ptns[0]?.id || 'PTN-01');
  const [observerCampus, setObserverCampus] = useState(OBSERVER_CAMPUSES[1]);
  const [area, setArea] = useState<ConsortiumFinding['area']>('Data Lapis Publik');
  const [severity, setSeverity] = useState<ConsortiumFinding['severity']>('Sedang');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [conflictDeclared, setConflictDeclared] = useState(true);

  const canCreateFinding =
    currentRole === 'pemantau_mahasiswa' ||
    currentRole === 'ombudsman' ||
    currentRole === 'kemdiktisaintek';

  const handleSubmitFinding = (e: React.FormEvent) => {
    e.preventDefault();
    if (!conflictDeclared || !title.trim() || !summary.trim()) return;
    onAddFinding({
      ptnId,
      observerCampus,
      area,
      title: title.trim(),
      summary: summary.trim(),
      severity,
    });
    setTitle('');
    setSummary('');
  };

  const handleExportRapor = () => {
    exportCsv(
      'kawal-rapor-transparansi-ptn.csv',
      ['PTN', 'Status', 'P1', 'P2', 'P3', 'P4', 'P5', 'Total', 'Predikat', 'Tindak Lanjut Agregat'],
      rapors.map((r) => [
        r.ptnName,
        r.status,
        r.kepatuhanP1,
        r.kepatuhanP2,
        r.kepatuhanP3,
        r.kepatuhanP4,
        r.kepatuhanP5,
        r.skorTotal,
        r.predikat,
        r.tindakLanjutAgregat,
      ])
    );
  };

  return (
    <div className="space-y-6">
      <ModuleNarrativeBanner module="pengawasan_publik" onNavigate={onNavigate} />

      {/* Legal & Governance Anchors for P3 */}
      <div className="grid gap-4 md:grid-cols-3">
        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Jangkar Eksternal — Ombudsman RI',
              'Pasal 38 UU 37/2008',
              'Ombudsman RI berada di luar kementerian dan rekomendasinya wajib dilaksanakan oleh PTN maupun kementerian sesuai Pasal 38 UU Nomor 37 Tahun 2008. Temuan konsorsium diajukan resmi sebagai laporan eksternal.',
              'Pilar 3 Wadah Pengawasan Publik Policy Brief KAWAL'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-amber-400 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            <Scale className="h-4 w-4" />
            Jangkar Ombudsman RI
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Ombudsman RI berada di luar kementerian dan rekomendasinya <strong>wajib dilaksanakan</strong> sesuai <strong>Pasal 38 UU 37/2008</strong>. Temuan konsorsium diajukan resmi sebagai laporan eksternal.
          </p>
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Konsorsium Pemantau Lintas Kampus',
              'Pelatihan KPK & SKS',
              'Pemantau mahasiswa dilarang memantau kampus asalnya sendiri, tidak mengakses data pribadi peserta, wajib menandatangani deklarasi bebas konflik kepentingan, dilatih KPK, dan diakui sebagai kegiatan berkredit SKS.',
              'Pilar 3 Policy Brief KAWAL'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-violet-400 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-400">
            <Users className="h-4 w-4" />
            Aturan Konsorsium Lintas Kampus
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Pemantau dilarang memantau kampus asal, tidak mengakses data pribadi peserta, wajib deklarasi bebas konflik kepentingan, mengikuti pelatihan KPK, &amp; diakui sebagai kegiatan berkredit (SKS).
          </p>
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Daya Paksa Kuota Mandiri Bersyarat',
              'Tahap IV (2028)',
              'Revisi Permendiktisaintek 3/2026 mengatur kuota mandiri bersyarat kepatuhan: PTN yang tidak memenuhi standar minimal siklus akuntabilitas KAWAL dibatasi kuota mandirinya pada tahun seleksi berikutnya.',
              'Pengunci & Tahap IV Peta Jalan Policy Brief KAWAL'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-emerald-400 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <FileCheck2 className="h-4 w-4" />
            Daya Paksa Kuota Bersyarat
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Revisi Permendiktisaintek 3/2026 (Tahap IV 2028) mengatur <strong>kuota mandiri bersyarat</strong>: PTN yang tidak memenuhi standar minimal KAWAL dibatasi kuota mandirinya pada tahun berikutnya.
          </p>
        </button>
      </div>

      {/* Annual Transparency Rapor Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Rapor Transparansi Seleksi Mandiri Tahunan per PTN (P3)
            </h3>
            <p className="text-xs text-slate-500">
              Menilai kepatuhan pra-seleksi, data lapis publik P2, dan status tindak lanjut agregat.
            </p>
          </div>
          <div className="no-print flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportRapor}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800"
            >
              <Download className="h-3.5 w-3.5" />
              Ekspor CSV
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#101d3b] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#1a2f5e] dark:bg-teal-600"
            >
              <Printer className="h-3.5 w-3.5" />
              Cetak Rapor
            </button>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800">
                <th className="py-2.5 pr-3">PTN Uji Coba</th>
                <th className="px-2 py-2.5 text-right">P1</th>
                <th className="px-2 py-2.5 text-right">P2</th>
                <th className="px-2 py-2.5 text-right">P3</th>
                <th className="px-2 py-2.5 text-right">P4</th>
                <th className="px-2 py-2.5 text-right">P5</th>
                <th className="px-2 py-2.5 text-right">Skor</th>
                <th className="px-3 py-2.5">Predikat &amp; Kuota Bersyarat</th>
                <th className="pl-2 py-2.5">Status Tindak Lanjut Agregat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {rapors.map((r) => (
                <tr
                  key={r.ptnId}
                  onClick={() =>
                    onOpenMetricModal(
                      `Rapor Transparansi — ${r.ptnName}`,
                      `Skor Total ${r.skorTotal} (${r.predikat})`,
                      `Rincian kepatuhan: P1=${r.kepatuhanP1}, P2=${r.kepatuhanP2}, P3=${r.kepatuhanP3}, P4=${r.kepatuhanP4}, P5=${r.kepatuhanP5}. Implikasi kuota bersyarat 2028: ${r.kuotaBersyarat2028}. Tindak lanjut agregat: ${r.tindakLanjutAgregat}.`,
                      'Rapor Transparansi Tahunan Pilar 3 KAWAL'
                    )
                  }
                  className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40"
                >
                  <td className="py-3 pr-3">
                    <div className="font-bold text-slate-900 dark:text-white">{r.ptnName}</div>
                    <div className="text-[11px] text-slate-500">{r.status}</div>
                  </td>
                  <td className="px-2 py-3 text-right font-mono tabular-nums">
                    <AnimatedCounter target={r.kepatuhanP1} duration={600} />
                  </td>
                  <td className="px-2 py-3 text-right font-mono tabular-nums">
                    <AnimatedCounter target={r.kepatuhanP2} duration={600} />
                  </td>
                  <td className="px-2 py-3 text-right font-mono tabular-nums">
                    <AnimatedCounter target={r.kepatuhanP3} duration={600} />
                  </td>
                  <td className="px-2 py-3 text-right font-mono tabular-nums">
                    <AnimatedCounter target={r.kepatuhanP4} duration={600} />
                  </td>
                  <td className="px-2 py-3 text-right font-mono tabular-nums">
                    <AnimatedCounter target={r.kepatuhanP5} duration={600} />
                  </td>
                  <td className="px-2 py-3 text-right font-mono font-extrabold tabular-nums">
                    <AnimatedCounter target={r.skorTotal} duration={650} />
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-bold ${
                        r.predikat === 'Patuh Penuh'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                          : r.predikat === 'Perlu Perbaikan'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                          : 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                      }`}
                    >
                      {r.predikat}
                    </span>
                    <div className="mt-0.5 text-[10px] text-slate-500">{r.kuotaBersyarat2028}</div>
                  </td>
                  <td className="pl-2 py-3 text-[11px] text-slate-600 dark:text-slate-300">
                    {r.tindakLanjutAgregat}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Findings List + New Finding Form */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            Daftar Temuan Konsorsium Pemantau (<AnimatedCounter target={findings.length} duration={500} />)
          </h3>
          <p className="text-xs text-slate-500">
            Hanya menerbitkan temuan berbasis data yang telah ditelaah; temuan dapat langsung diajukan ke Ombudsman RI.
          </p>

          <div className="mt-4 max-h-[420px] space-y-3 overflow-y-auto pr-1">
            {findings.map((f) => (
              <div
                key={f.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-800/50"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-violet-700 dark:text-violet-300">
                      {f.id}
                    </span>
                    <span className="rounded bg-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-800 dark:bg-slate-700 dark:text-slate-200">
                      {f.area}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                        f.severity === 'Tinggi'
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                      }`}
                    >
                      {f.severity}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                    {f.status}
                  </span>
                </div>

                <h4 className="mt-2 font-extrabold text-slate-900 dark:text-white">
                  {f.ptnName} — {f.title}
                </h4>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{f.summary}</p>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-2 text-[11px] text-slate-500 dark:border-slate-700">
                  <span>
                    {f.observerCode} ({f.observerCampus}) · {f.creditRecognition}
                  </span>
                  {!f.submittedToOmbudsman ? (
                    canCreateFinding && (
                      <button
                        type="button"
                        onClick={() => onSubmitToOmbudsman(f.id)}
                        className="rounded-lg bg-amber-500 px-2.5 py-1 font-bold text-slate-950 hover:bg-amber-400"
                      >
                        Ajukan ke Ombudsman RI →
                      </button>
                    )
                  ) : (
                    <span className="inline-flex items-center gap-1 font-mono font-bold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Ref: {f.ombudsmanRef}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add Consortium Finding with Conflict of Interest Check */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-violet-600 dark:text-violet-400">
            <ShieldAlert className="h-4 w-4" />
            Kirim Temuan Berbasis Data (UU 14/2008 &amp; UU 25/2009)
          </div>
          <h3 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
            Formulir Telaah Pemantau Lintas Kampus
          </h3>

          {!canCreateFinding ? (
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
              Penginputan temuan konsorsium hanya dibuka untuk peran <strong>Pemantau Mahasiswa</strong>, <strong>Ombudsman RI</strong>, dan <strong>Kemdiktisaintek</strong>.
            </div>
          ) : (
            <form onSubmit={handleSubmitFinding} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-bold">Kampus Asal Pemantau (Lintas Kampus)</label>
                <select
                  value={observerCampus}
                  onChange={(e) => setObserverCampus(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                >
                  {OBSERVER_CAMPUSES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block font-bold">PTN Sasaran Pemantauan</label>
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

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-bold">Area Telaah</label>
                  <select
                    value={area}
                    onChange={(e) => setArea(e.target.value as ConsortiumFinding['area'])}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                  >
                    <option value="Pra-Seleksi">Pra-Seleksi</option>
                    <option value="Data Lapis Publik">Data Lapis Publik</option>
                    <option value="Tindak Lanjut">Tindak Lanjut</option>
                    <option value="Kanal P5">Kanal P5</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold">Tingkat Temuan</label>
                  <select
                    value={severity}
                    onChange={(e) =>
                      setSeverity(e.target.value as ConsortiumFinding['severity'])
                    }
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                  >
                    <option value="Rendah">Rendah</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Tinggi">Tinggi</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block font-bold">Judul Temuan</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Selisih batas pengecualian prodi..."
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="mb-1 block font-bold">Ringkasan Bukti Data Publik</label>
                <textarea
                  rows={3}
                  required
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Jelaskan ketidaksesuaian berbasis data publik P2 atau dokumen pra-seleksi..."
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <label className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-500/30 dark:bg-emerald-950/25">
                <input
                  type="checkbox"
                  checked={conflictDeclared}
                  onChange={(e) => setConflictDeclared(e.target.checked)}
                  className="mt-0.5"
                />
                <span>
                  Saya menyatakan <strong>tidak berasal dari kampus sasaran</strong> dan telah menandatangani deklarasi bebas konflik kepentingan (pelatihan KPK berkredit).
                </span>
              </label>

              <button
                type="submit"
                disabled={!conflictDeclared}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#101d3b] px-4 py-2.5 font-bold text-white hover:bg-[#1a2f5e] disabled:opacity-50 dark:bg-violet-600"
              >
                <Send className="h-3.5 w-3.5" />
                Catat Temuan Konsorsium
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
