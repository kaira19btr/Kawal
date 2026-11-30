import React from 'react';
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
import { LineChart, ShieldCheck, CheckCircle2, Info } from 'lucide-react';
import { AppModule } from '../types';
import { ModuleNarrativeBanner } from '../components/ModuleNarrativeBanner';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { INITIAL_INDICATORS_TABLE5, ROADMAP_TABLE4 } from '../data/mockData';

interface MonevViewProps {
  onNavigate: (m: AppModule) => void;
  onOpenMetricModal: (title: string, value: string, explanation: string, basis: string) => void;
}

const MITIGATIONS = [
  {
    risiko: 'Identifikasi ulang peserta dari data publik',
    mitigasi: 'Penggabungan pita skor apabila berisi kurang dari lima peserta (UU 27/2022).',
  },
  {
    risiko: 'Pergeseran manipulasi ke tahap pembentukan skor',
    mitigasi: 'Skor utama memakai UTBK/tes eksternal dan komponen internal dinilai 2 penilai acak tanpa identitas & tanpa info IPI.',
  },
  {
    risiko: 'Pergeseran manipulasi ke tahap daftar ulang / pindah prodi',
    mitigasi: 'Log kronologis mencakup seluruh perubahan status pasca-penetapan dan perubahan prodi.',
  },
  {
    risiko: 'Sinyal palsu & laporan beriktikad buruk',
    mitigasi: 'Skor risiko hanya menentukan prioritas pemeriksaan; laporan diverifikasi bukti sebelum penindakan.',
  },
  {
    risiko: 'Resistensi PTN & pergantian pimpinan',
    mitigasi: 'Uji coba sukarela diikuti kuota bersyarat; penginstitusionalan dalam Permendiktisaintek, Ombudsman eksternal, & rapor tahunan.',
  },
];

export const MonevView: React.FC<MonevViewProps> = ({ onNavigate, onOpenMetricModal }) => {
  const percentIndicators = INITIAL_INDICATORS_TABLE5.filter((i) => i.unit === '%');

  return (
    <div className="space-y-6">
      <ModuleNarrativeBanner module="monev" onNavigate={onNavigate} />

      {/* Table 5 KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {INITIAL_INDICATORS_TABLE5.map((ind) => (
          <button
            key={ind.id}
            type="button"
            onClick={() =>
              onOpenMetricModal(
                `${ind.dimensi} — ${ind.indikator}`,
                `${ind.capaianSimulasi} ${ind.unit}`,
                `Pertanyaan kunci: "${ind.pertanyaan}". Baseline 2026: ${ind.baseline2026} ${ind.unit} → Target Uji Coba 2027: ${ind.targetUjiCoba2027} ${ind.unit}.`,
                'Tabel 5 Indikator Pemantauan Policy Brief KAWAL (hlm. 11–12)'
              )
            }
            className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-400">
              <span>{ind.dimensi}</span>
              <span className="font-normal text-slate-500">{ind.pertanyaan}</span>
            </div>
            <div className="mt-1.5 font-mono text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white">
              <AnimatedCounter
                target={ind.capaianSimulasi}
                decimals={Number.isInteger(ind.capaianSimulasi) ? 0 : 1}
              />{' '}
              <span className="text-xs font-semibold text-slate-500">{ind.unit}</span>
            </div>
            <div className="mt-1 text-xs font-medium text-slate-700 dark:text-slate-300">
              {ind.indikator}
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2 text-[11px] text-slate-500 dark:border-slate-800">
              <span>
                Baseline 2026:{' '}
                <AnimatedCounter
                  target={ind.baseline2026}
                  decimals={Number.isInteger(ind.baseline2026) ? 0 : 1}
                />
              </span>
              <span>
                Target 2027:{' '}
                <AnimatedCounter
                  target={ind.targetUjiCoba2027}
                  decimals={Number.isInteger(ind.targetUjiCoba2027) ? 0 : 1}
                />
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Chart + Evaluation Method Note */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            <LineChart className="h-4 w-4" />
            Perbandingan Baseline 2026 vs Simulasi KAWAL vs Target 2027 (%)
          </div>
          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={percentIndicators}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                <XAxis dataKey="dimensi" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="baseline2026" name="Baseline 2026 (%)" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="capaianSimulasi" name="Simulasi KAWAL (%)" fill="#0d9488" radius={[4, 4, 0, 0]} />
                <Bar dataKey="targetUjiCoba2027" name="Target Uji Coba (%)" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <Info className="h-4 w-4" />
              Desain Evaluasi Empiris (Halaman 12)
            </div>
            <h3 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
              Metodologi Difference-in-Differences &amp; Interpretasi Laporan
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <li className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
                <strong>1. Jumlah Laporan Bukan Ukuran Tunggal:</strong> Kenaikan laporan pada awal implementasi dapat berarti kanal makin dipercaya, bukan berarti korupsi meningkat.
              </li>
              <li className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
                <strong>2. Uji Dampak Kuasi-Eksperimental:</strong> Bila data sebelum intervensi dan PTN pembanding tersedia, dampak diuji dengan desain <em>difference-in-differences</em>; jika tidak, dilaporkan secara deskriptif tanpa klaim sebab-akibat.
              </li>
            </ul>
          </div>
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-950/30 dark:text-emerald-200">
            <strong>Kaitan SDGs:</strong> Mendukung Target 4.3 (akses setara pendidikan tinggi), Target 16.5 (pengurangan suap), dan Target 16.6 (lembaga yang akuntabel).
          </div>
        </div>
      </div>

      {/* Table 4 Roadmap & Risk Mitigation */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            Peta Jalan 4 Tahap (Tabel 4 · 2027–2028)
          </h3>
          <div className="mt-4 space-y-3">
            {ROADMAP_TABLE4.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() =>
                  onOpenMetricModal(
                    `${st.tahap} (${st.periode})`,
                    `${st.status} · ${st.progress}%`,
                    `${st.kegiatan} Instrumen & pelaku: ${st.instrumenDanPelaku}.`,
                    'Tabel 4 Peta Jalan Implementasi Policy Brief KAWAL'
                  )
                }
                className="block w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-left text-xs transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-extrabold">
                    {st.tahap} ({st.periode})
                  </span>
                  <span className="font-mono font-bold text-teal-700 dark:text-teal-300">
                    <AnimatedCounter target={st.progress} suffix="%" />
                  </span>
                </div>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{st.kegiatan}</p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                  <div
                    className="h-full rounded-full bg-teal-600"
                    style={{ width: `${st.progress}%` }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
            Matriks Risiko Utama &amp; Mitigasi (Halaman 12)
          </div>
          <div className="mt-4 space-y-2.5 text-xs">
            {MITIGATIONS.map((m) => (
              <button
                key={m.risiko}
                type="button"
                onClick={() =>
                  onOpenMetricModal(
                    `Mitigasi Risiko: ${m.risiko}`,
                    'Kendali Rancangan KAWAL',
                    m.mitigasi,
                    'Matriks Risiko & Mitigasi Policy Brief KAWAL (hlm. 12)'
                  )
                }
                className="block w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                  <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                  {m.risiko}
                </div>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{m.mitigasi}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
