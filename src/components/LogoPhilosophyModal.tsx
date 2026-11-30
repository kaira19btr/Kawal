import React from 'react';
import { X, Shield, KeyRound, Eye, Users, MessageSquareWarning, Ban, Lock } from 'lucide-react';
import { KawalLogo } from './KawalLogo';

interface LogoPhilosophyModalProps {
  open: boolean;
  onClose: () => void;
}

const SYMBOL_ITEMS = [
  {
    icon: Shield,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10 border-cyan-500/20',
    title: 'Perisai Kaca Berlapis & Jaring Hash',
    desc: 'Melambangkan perlindungan hukum dan penguncian digital (SHA-256) atas keputusan kelulusan agar setiap perubahan pasca-penetapan meninggalkan jejak yang dapat dibuktikan.',
  },
  {
    icon: KeyRound,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20',
    title: 'Kursi Emas di Pusat Jendela Terang',
    desc: 'Menggambarkan 186.164 kursi seleksi mandiri PTN (29,2% daya tampung 2026) sebagai amanah publik — Kursi Kampus Bukan Komoditas.',
  },
  {
    icon: Eye,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
    title: 'Centang Verifikasi Hijau Zamrud',
    desc: 'Keputusan kelulusan hanya sah bila lolos sekat sumbangan, berada dalam batas pengecualian pra-seleksi, dan dapat diaudit lintas pihak.',
  },
];

const PILLAR_NODES = [
  { color: '#27e0ff', label: 'P1 · Kunci Diskresi (R1)', detail: 'Skor UTBK, 2 penilai anonim tanpa info IPI, hash SHA-256.' },
  { color: '#9b75ff', label: 'P2 · Auditabilitas Hasil (R2)', detail: 'Data 3 lapis (UU PDP 27/2022) & Skor Risiko 4 sinyal.' },
  { color: '#20d6b2', label: 'P3 · Wadah Pengawasan (R4)', detail: 'Konsorsium mahasiswa lintas kampus & Ombudsman RI.' },
  { color: '#ffbd42', label: 'P4 · Aman Melapor (R3)', detail: 'Triase ≤5 hari kerja, kepastian sebelum pengumuman.' },
  { color: '#ed68d4', label: 'P5 · Lawan Perantara (R5)', detail: 'Virtual account PTN, komitmen bimbel, norma deskriptif.' },
];

export const LogoPhilosophyModal: React.FC<LogoPhilosophyModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="logo-philosophy-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup modal filosofi logo"
          className="absolute right-4 top-4 rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-col items-center gap-4 border-b border-slate-200 pb-6 text-center dark:border-slate-800 sm:flex-row sm:text-left">
          <div className="rounded-2xl bg-gradient-to-br from-[#101d3b] via-[#1c3264] to-[#125d6b] p-4 shadow-lg">
            <KawalLogo size="lg" variant="dark" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400">
              Filosofi Identitas Visual KAWAL
            </p>
            <h2 id="logo-philosophy-title" className="mt-1 text-2xl font-extrabold tracking-tight">
              Satu Perisai, Lima Nodus Orbit, Satu Amanah
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Logo KAWAL dirancang sebagai metafora arsitektur <em>Beyond Rules</em>: menjaga kursi PTN di tengah jendela yang terang melalui penguncian kriptografis dan pengawasan lima sektor yang saling terhubung.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3">
          {SYMBOL_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/50"
              >
                <div className={`rounded-lg border p-2 ${item.bg}`}>
                  <Icon className={`h-5 w-5 ${item.color}`} />
                </div>
                <div>
                  <h3 className="text-sm font-bold">{item.title}</h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Lock className="h-3.5 w-3.5 text-amber-500" />
            Lima Nodus Orbit — Siklus Akuntabilitas Terkunci
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {PILLAR_NODES.map((node) => (
              <div
                key={node.label}
                className="flex items-start gap-2.5 rounded-lg border border-slate-200/80 bg-white p-2.5 dark:border-slate-700/70 dark:bg-slate-900/60"
              >
                <span
                  className="mt-1 h-3 w-3 shrink-0 rounded-full ring-2 ring-white/50"
                  style={{ backgroundColor: node.color }}
                />
                <div>
                  <div className="text-xs font-bold">{node.label}</div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">{node.detail}</div>
                </div>
              </div>
            ))}
            <div className="flex items-start gap-2.5 rounded-lg border border-amber-300/60 bg-amber-50/70 p-2.5 dark:border-amber-500/30 dark:bg-amber-950/30">
              <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
              <div>
                <div className="text-xs font-bold text-amber-900 dark:text-amber-200">
                  Pengunci: Triase Tunggal
                </div>
                <div className="text-[11px] text-amber-800/90 dark:text-amber-300/90">
                  Itjen (administratif), Ombudsman (maladministrasi), KPK/APH (pidana), & kuota bersyarat.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-200 pt-4 dark:border-slate-800">
          <span className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <MessageSquareWarning className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            <Ban className="h-4 w-4 text-rose-500" />
            Kursi kampus PTN adalah amanah publik, bukan komoditas.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#101d3b] px-4 py-2 text-xs font-bold text-white hover:bg-[#1a2f5e] dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
