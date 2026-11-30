import React from 'react';
import {
  Lock,
  BarChart3,
  Scale,
  MessageSquarePlus,
  Ban,
  CheckCircle2,
  Compass,
  Sparkles,
} from 'lucide-react';
import { AppModule } from '../types';
import { cn } from '../lib/utils';
import { AnimatedCounter } from './AnimatedCounter';

interface SiklusKawalTrackerProps {
  currentModule: AppModule;
  onNavigate: (module: AppModule) => void;
  onOpenRoadmapGuide: () => void;
  onStartGuidedDemo: () => void;
  hashLockedCount: number;
  pendingTriageCount: number;
  pendingHitlCount: number;
}

const CYCLE_PILLARS: Array<{
  id: string;
  short: string;
  title: string;
  root: string;
  module: AppModule;
  icon: React.ComponentType<{ className?: string }>;
  stage: string;
}> = [
  {
    id: 'P5',
    short: 'P5 · Lawan Perantara',
    title: 'Hulu & Norma',
    root: 'R5',
    module: 'lawan_perantara',
    icon: Ban,
    stage: 'Sebelum',
  },
  {
    id: 'P4',
    short: 'P4 · Aman Melapor',
    title: 'Kanal Sejak Daftar',
    root: 'R3',
    module: 'lapor_aman',
    icon: MessageSquarePlus,
    stage: 'Sebelum',
  },
  {
    id: 'P1',
    short: 'P1 · Kunci Diskresi',
    title: 'Sekat & Hash SHA-256',
    root: 'R1',
    module: 'kunci_diskresi',
    icon: Lock,
    stage: 'Penetapan',
  },
  {
    id: 'P2',
    short: 'P2 · Auditabilitas',
    title: '3 Lapis & 4 Sinyal',
    root: 'R2',
    module: 'auditabilitas',
    icon: BarChart3,
    stage: 'Sesudah',
  },
  {
    id: 'P3',
    short: 'P3 · Wadah Publik',
    title: 'Konsorsium & Ombudsman',
    root: 'R4',
    module: 'pengawasan_publik',
    icon: Scale,
    stage: 'Sesudah',
  },
  {
    id: 'LOCK',
    short: 'Pengunci · Triase',
    title: 'Itjen · Ombudsman · KPK',
    root: 'R4',
    module: 'pengunci_tindak_lanjut',
    icon: CheckCircle2,
    stage: 'Pengunci',
  },
];

export const SiklusKawalTracker: React.FC<SiklusKawalTrackerProps> = ({
  currentModule,
  onNavigate,
  onOpenRoadmapGuide,
  onStartGuidedDemo,
  hashLockedCount,
  pendingTriageCount,
  pendingHitlCount,
}) => {
  return (
    <div className="mb-5 rounded-2xl border border-slate-200 bg-gradient-to-r from-[#101d3b] via-[#192f5d] to-[#12565c] p-4 text-white shadow-sm dark:border-slate-800">
      <div className="flex flex-col justify-between gap-3 border-b border-white/15 pb-3 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            Siklus Akuntabilitas KAWAL — 5 Pilar + 1 Pengunci
          </div>
          <p className="mt-0.5 text-xs text-slate-200">
            Menutup celah R1–R5 secara berurutan. Status simulasi:{' '}
            <AnimatedCounter target={hashLockedCount} />/<AnimatedCounter target={5} /> PTN hash terbit ·{' '}
            <AnimatedCounter target={pendingTriageCount} /> laporan dalam triase ·{' '}
            <AnimatedCounter target={pendingHitlCount} /> antrean persetujuan HITL.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onStartGuidedDemo}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-amber-300"
          >
            <Compass className="h-3.5 w-3.5" />
            Tur Siklus Interaktif
          </button>
          <button
            type="button"
            onClick={onOpenRoadmapGuide}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
          >
            Peta Jalan 2027–2028
          </button>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {CYCLE_PILLARS.map((item) => {
          const Icon = item.icon;
          const isActive =
            currentModule === item.module ||
            (item.id === 'P1' && currentModule === 'hash_simulator') ||
            (item.id === 'P2' && currentModule === 'peta_risiko');

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.module)}
              className={cn(
                'flex flex-col items-start rounded-xl border p-2.5 text-left transition-all',
                isActive
                  ? 'border-amber-300 bg-white/18 shadow-sm ring-1 ring-amber-300/60'
                  : 'border-white/15 bg-white/5 hover:border-white/30 hover:bg-white/12'
              )}
            >
              <div className="flex w-full items-center justify-between gap-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-200">
                  {item.stage} · {item.root}
                </span>
                <Icon className={cn('h-3.5 w-3.5', isActive ? 'text-amber-300' : 'text-slate-300')} />
              </div>
              <div className="mt-1 text-xs font-bold text-white">{item.short}</div>
              <div className="text-[11px] text-slate-300">{item.title}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
