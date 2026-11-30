import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ShieldCheck,
  Search,
  Building2,
  GraduationCap,
  Percent,
  Lock,
  AlertTriangle,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { AppModule, PTNProfile } from '../types';
import { ModuleNarrativeBanner } from '../components/ModuleNarrativeBanner';
import { AnimatedCounter } from '../components/AnimatedCounter';

interface PraSeleksiViewProps {
  ptns: PTNProfile[];
  onNavigate: (m: AppModule) => void;
  onOpenMetricModal: (title: string, value: string, explanation: string, basis: string) => void;
}

export const PraSeleksiView: React.FC<PraSeleksiViewProps> = ({
  ptns,
  onNavigate,
  onOpenMetricModal,
}) => {
  const [selectedPtnId, setSelectedPtnId] = useState<string>(ptns[0]?.id || 'PTN-01');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const filteredPtns = useMemo(() => {
    return ptns.filter((p) => {
      if (statusFilter !== 'ALL' && p.status !== statusFilter) return false;
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.province.toLowerCase().includes(q)
      );
    });
  }, [ptns, statusFilter, search]);

  const selectedPtn = ptns.find((p) => p.id === selectedPtnId) || ptns[0];
  const totalKuotaMandiri = ptns.reduce((acc, p) => acc + p.kuotaMandiri, 0);
  const avgAfirmasi = Math.round(
    ptns.reduce((acc, p) => acc + p.afirmasiPersen, 0) / Math.max(1, ptns.length)
  );
  const avgBatasPengecualian = Math.round(
    ptns.reduce((acc, p) => acc + p.batasPengecualianPersen, 0) / Math.max(1, ptns.length)
  );

  const chartData = ptns.map((p) => ({
    name: p.code,
    kuotaMandiri: p.kuotaMandiri,
    afirmasi: p.afirmasiPersen,
    batasPengecualian: p.batasPengecualianPersen,
  }));

  return (
    <div className="space-y-6">
      <ModuleNarrativeBanner module="pra_seleksi" onNavigate={onNavigate} />

      {/* Clickable KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'PTN Uji Coba Tahap I–II (2027)',
              `${ptns.length} PTN`,
              'Tahap I (Jan–Apr 2027) memilih 3–5 PTN sukarela dengan status beragam (PTN-BH, PTN-BLU, PTN-Satker), termasuk program studi kedokteran.',
              'Tabel 4 Peta Jalan Policy Brief KAWAL'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>PTN Uji Coba (2027)</span>
            <Building2 className="h-4 w-4 text-teal-600" />
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white">
            <AnimatedCounter target={ptns.length} /> Kampus
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            <AnimatedCounter target={ptns.filter((p) => p.hasKedokteran).length} /> kampus memiliki Prodi Kedokteran
          </div>
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Total Daya Tampung Mandiri Uji Coba',
              `${totalKuotaMandiri.toLocaleString('id-ID')} Kursi`,
              'Secara nasional jalur mandiri menampung 186.164 dari 638.278 kursi PTN 2026 (29,2%). Pada 5 PTN uji coba ini kuota diumumkan per prodi sebelum pendaftaran.',
              'Panitia SNPMB 2026 & Pasal 32 Permendiktisaintek 3/2026'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Kuota Mandiri Uji Coba</span>
            <GraduationCap className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white">
            <AnimatedCounter target={totalKuotaMandiri} />
          </div>
          <div className="mt-1 text-[11px] text-slate-500">Diumumkan terbuka per prodi</div>
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Rerata Alokasi Afirmasi Kurang Mampu',
              `${avgAfirmasi}%`,
              'Pasal 7 Permendiktisaintek 3/2026 mewajibkan PTN menerima minimal 20% calon mahasiswa kurang mampu. Seluruh PTN uji coba memenuhi ambang minimal.',
              'Pasal 7 Permendiktisaintek Nomor 3 Tahun 2026'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Afirmasi (Min. 20% Pasal 7)</span>
            <Percent className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-emerald-700 dark:text-emerald-400">
            <AnimatedCounter target={avgAfirmasi} suffix="%" />
          </div>
          <div className="mt-1 text-[11px] text-slate-500">Seluruh PTN ≥ 20% kuota afirmasi</div>
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Batas Porsi Pengecualian Pra-Seleksi',
              `Maks. ${avgBatasPengecualian}%`,
              'Pasal 32 ayat (3) mewajibkan batas porsi pengecualian ditetapkan oleh PTN sendiri dalam pengumuman pra-seleksi sehingga diawasi publik sejak awal.',
              'Pasal 32 ayat (3) Permendiktisaintek 3/2026 & P1 KAWAL'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Rerata Batas Pengecualian</span>
            <ShieldCheck className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-amber-600 dark:text-amber-400">
            <AnimatedCounter target={avgBatasPengecualian} suffix="%" />
          </div>
          <div className="mt-1 text-[11px] text-slate-500">Ditetapkan sebelum seleksi (Pasal 32 ayat 3)</div>
        </button>
      </div>

      {/* Interactive PTN Readiness Matrix + Chart row */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="mb-4 flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Kesiapan Pra-Seleksi 5 PTN Uji Coba KAWAL 2027
                  </h3>
                  <p className="text-xs text-slate-500">
                    Pilih kampus untuk meninjau rincian kuota prodi, bobot UTBK, dan rentang IPI.
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-teal-500/10 px-2.5 py-1 text-[11px] font-bold text-teal-700 dark:text-teal-300">
                  <Lock className="h-3.5 w-3.5" />
                  Tahap I–II
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {ptns.map((p, idx) => {
                  const isSelected = p.id === selectedPtn?.id;
                  const isLastOdd = idx === ptns.length - 1 && ptns.length % 2 === 1;
                  const hasAnomaly = p.hashStatus === 'Anomali Terdeteksi';
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedPtnId(p.id)}
                      className={`rounded-xl border p-3.5 text-left transition ${
                        isLastOdd ? 'sm:col-span-2' : ''
                      } ${
                        isSelected
                          ? 'border-teal-500 bg-teal-50/70 ring-1 ring-teal-500/40 dark:border-teal-400 dark:bg-teal-950/35'
                          : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:bg-slate-800/80'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                            <span className="font-mono text-teal-700 dark:text-teal-300">{p.code}</span>
                            <span aria-hidden="true">·</span>
                            <span>{p.status}</span>
                            {p.hasKedokteran && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-indigo-600 dark:text-indigo-300">Ada Kedokteran</span>
                              </>
                            )}
                          </div>
                          <div className="mt-0.5 truncate text-sm font-extrabold text-slate-900 dark:text-white">
                            {p.name}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {p.city}, {p.province}
                          </div>
                        </div>
                        <span
                          className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold ${
                            hasAnomaly
                              ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                              : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                          }`}
                        >
                          {hasAnomaly ? (
                            <AlertTriangle className="h-3 w-3" />
                          ) : (
                            <CheckCircle2 className="h-3 w-3" />
                          )}
                          {hasAnomaly ? 'Anomali' : 'Terkunci'}
                        </span>
                      </div>

                      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-200/80 pt-2.5 text-[11px] dark:border-slate-700/80">
                        <div>
                          <div className="text-slate-500">Kuota</div>
                          <div className="font-mono font-bold tabular-nums text-slate-900 dark:text-white">
                            <AnimatedCounter target={p.kuotaMandiri} />
                          </div>
                        </div>
                        <div>
                          <div className="text-slate-500">Afirmasi</div>
                          <div className="font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                            <AnimatedCounter target={p.afirmasiPersen} suffix="%" />
                          </div>
                        </div>
                        <div>
                          <div className="text-slate-500">Pengecualian</div>
                          <div className="font-mono font-bold tabular-nums text-amber-600 dark:text-amber-400">
                            Maks. <AnimatedCounter target={p.batasPengecualianPersen} suffix="%" />
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300">
              <strong>Prinsip Pra-Seleksi (Pasal 32 ayat 3):</strong> Seluruh kampus uji coba memublikasikan kuota prodi, syarat afirmasi ≥20%, dan batas porsi pengecualian sebelum hari pertama pendaftaran.
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Perbandingan Afirmasi (%) vs Batas Pengecualian (%)
              </h3>
              <p className="text-xs text-slate-500">
                Diumumkan terbuka sebelum pendaftaran untuk pengawasan publik &amp; konsorsium.
              </p>
              <div className="mt-4 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="afirmasi" name="Afirmasi (%)" fill="#10b981" radius={[6, 6, 0, 0]} />
                    <Bar
                      dataKey="batasPengecualian"
                      name="Batas Pengecualian (%)"
                      fill="#f59e0b"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50/70 p-3 text-xs text-teal-900 dark:border-teal-500/30 dark:bg-teal-950/30 dark:text-teal-200">
              <strong>Sekat Sumbangan Aktif:</strong> Pilihan IPI baru dibuka setelah peserta dinyatakan lulus dan tidak ditampilkan kepada penilai wawancara/portofolio.
            </div>
          </div>
        </div>
      </div>

      {/* Interactive PTN & Prodi Pre-Selection Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Pengumuman Pra-Seleksi per PTN &amp; Program Studi
            </h3>
            <p className="text-xs text-slate-500">
              Klik baris PTN untuk memeriksa rincian prodi, bobot UTBK vs internal, dan rentang IPI pasca-kelulusan.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari kampus/kota..."
                className="rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="ALL">Semua Status</option>
              <option value="PTN-BH">PTN-BH</option>
              <option value="PTN-BLU">PTN-BLU</option>
              <option value="PTN-Satker">PTN-Satker</option>
            </select>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800">
                <th className="py-3 pr-4">PTN Uji Coba (Fiktif)</th>
                <th className="px-3 py-3">Status</th>
                <th className="px-3 py-3">Kedokteran</th>
                <th className="px-3 py-3 text-right">Kuota Mandiri</th>
                <th className="px-3 py-3 text-right">Afirmasi</th>
                <th className="px-3 py-3 text-right">Batas Pengecualian</th>
                <th className="pl-3 py-3">Status Hash Pra-Rapat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredPtns.map((p) => {
                const selected = p.id === selectedPtn.id;
                return (
                  <tr
                    key={p.id}
                    onClick={() => setSelectedPtnId(p.id)}
                    className={`cursor-pointer transition ${
                      selected
                        ? 'bg-teal-50/70 dark:bg-teal-950/30'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <td className="py-3 pr-4">
                      <div className="font-bold text-slate-900 dark:text-white">{p.name}</div>
                      <div className="text-[11px] text-slate-500">
                        {p.city}, {p.province}
                      </div>
                    </td>
                    <td className="px-3 py-3 font-semibold">{p.status}</td>
                    <td className="px-3 py-3">
                      {p.hasKedokteran ? (
                        <span className="rounded-md bg-indigo-100 px-2 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                          Ada Kedokteran
                        </span>
                      ) : (
                        <span className="text-slate-400">Non-Kedokteran</span>
                      )}
                    </td>
                    <td className="px-3 py-3 text-right font-mono font-bold tabular-nums">
                      {p.kuotaMandiri.toLocaleString('id-ID')}
                    </td>
                    <td className="px-3 py-3 text-right font-mono font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                      {p.afirmasiPersen}%
                    </td>
                    <td className="px-3 py-3 text-right font-mono font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                      Maks. {p.batasPengecualianPersen}%
                    </td>
                    <td className="pl-3 py-3">
                      <span
                        className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                          p.hashStatus === 'Anomali Terdeteksi'
                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                        }`}
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        {p.hashStatus}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Selected PTN Prodi detail cards */}
        {selectedPtn && (
          <div className="mt-5 border-t border-slate-200 pt-5 dark:border-slate-800">
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Rincian Pengumuman Pra-Seleksi — {selectedPtn.name}
            </h4>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              {selectedPtn.prodis.map((pr) => (
                <button
                  key={pr.prodi}
                  type="button"
                  onClick={() =>
                    onOpenMetricModal(
                      `${pr.prodi} — ${selectedPtn.name}`,
                      `${pr.kuotaMandiri} / ${pr.kuotaTotal} Kursi Mandiri`,
                      `Bobot skor: ${pr.bobotUtbk}% UTBK/eksternal dan ${pr.bobotInternal}% komponen internal (dinilai 2 penilai acak tanpa identitas & tanpa info IPI). Afirmasi min. ${pr.afirmasiMinPersen}%, batas pengecualian maks. ${pr.batasPorsiPengecualian}%. Rentang IPI: ${pr.ipiRentang} (dipilih setelah lulus).`,
                      'Pasal 7 & Pasal 32 Permendiktisaintek 3/2026'
                    )
                  }
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-left text-xs transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div className="font-extrabold text-slate-900 dark:text-white">{pr.prodi}</div>
                  <div className="mt-2 space-y-1 text-slate-600 dark:text-slate-300">
                    <div className="flex justify-between">
                      <span>Kuota Mandiri:</span>
                      <strong className="font-mono tabular-nums">
                        <AnimatedCounter target={pr.kuotaMandiri} duration={600} /> /{' '}
                        <AnimatedCounter target={pr.kuotaTotal} duration={600} /> kursi
                      </strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Bobot UTBK vs Internal:</span>
                      <strong className="font-mono tabular-nums">
                        <AnimatedCounter target={pr.bobotUtbk} duration={600} suffix="%" /> /{' '}
                        <AnimatedCounter target={pr.bobotInternal} duration={600} suffix="%" />
                      </strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Afirmasi &amp; Batas Pengecualian:</span>
                      <strong className="font-mono tabular-nums">
                        ≥<AnimatedCounter target={pr.afirmasiMinPersen} duration={600} suffix="%" /> / ≤
                        <AnimatedCounter target={pr.batasPorsiPengecualian} duration={600} suffix="%" />
                      </strong>
                    </div>
                  </div>
                  <div className="mt-2.5 border-t border-slate-200 pt-2 text-[11px] text-teal-700 dark:border-slate-700 dark:text-teal-300">
                    IPI: {pr.ipiRentang}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
