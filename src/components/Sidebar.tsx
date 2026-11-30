import React from 'react';
import {
  ClipboardCheck,
  Ban,
  MessageSquarePlus,
  Lock,
  Fingerprint,
  Layers,
  Activity,
  Users,
  GitMerge,
  LineChart,
  Inbox,
  CheckSquare,
  UserCog,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Cpu,
  RotateCcw,
} from 'lucide-react';
import { AppModule, RoleProfile, UserRole } from '../types';
import { ROLE_PROFILES } from '../data/mockData';
import { KawalLogo } from './KawalLogo';
import { cn } from '../lib/utils';

interface SidebarProps {
  currentRole: RoleProfile;
  currentModule: AppModule;
  collapsed: boolean;
  mobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onSelectModule: (m: AppModule) => void;
  onSwitchRole: (r: UserRole) => void;
  onOpenLogoPhilosophy: () => void;
  onOpenArchitecture: () => void;
  onResetDemo: () => void;
  pendingHitlCount: number;
  pendingTriageCount: number;
}

interface NavGroup {
  label: string;
  items: Array<{
    id: AppModule;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }>;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentRole,
  currentModule,
  collapsed,
  mobileOpen,
  onToggleCollapse,
  onCloseMobile,
  onSelectModule,
  onSwitchRole,
  onOpenLogoPhilosophy,
  onOpenArchitecture,
  onResetDemo,
  pendingHitlCount,
  pendingTriageCount,
}) => {
  const navGroups: NavGroup[] = [
    {
      label: 'TAHAP 1: SEBELUM SELEKSI (KAWAL HULU)',
      items: [
        { id: 'pra_seleksi', label: 'Pra-Seleksi & Kuota', icon: ClipboardCheck },
        { id: 'lawan_perantara', label: 'Lawan Perantara (P5)', icon: Ban },
        { id: 'lapor_aman', label: 'Kanal Lapor Aman (P4)', icon: MessageSquarePlus },
      ],
    },
    {
      label: 'TAHAP 2: SAAT PENETAPAN (KAWAL KUNCI)',
      items: [
        { id: 'kunci_diskresi', label: 'Kunci Diskresi (P1)', icon: Lock },
        { id: 'hash_simulator', label: 'Simulator Hash SHA-256', icon: Fingerprint },
      ],
    },
    {
      label: 'TAHAP 3: SETELAH PENGUMUMAN (KAWAL UJI)',
      items: [
        { id: 'auditabilitas', label: 'Auditabilitas Hasil (P2)', icon: Layers },
        { id: 'peta_risiko', label: 'Skor Risiko & Audit', icon: Activity },
        { id: 'pengawasan_publik', label: 'Pengawasan Publik (P3)', icon: Users },
      ],
    },
    {
      label: 'GOVERNANCE & PENGUNCI',
      items: [
        {
          id: 'pengunci_tindak_lanjut',
          label: 'Pengunci Tindak Lanjut',
          icon: GitMerge,
          badge: pendingTriageCount > 0 ? pendingTriageCount : undefined,
        },
        { id: 'monev', label: 'Monitoring & Evaluasi', icon: LineChart },
        { id: 'whistleblowing', label: 'Whistleblowing & Aduan', icon: Inbox },
        {
          id: 'persetujuan',
          label: 'Antrean Persetujuan',
          icon: CheckSquare,
          badge: pendingHitlCount > 0 ? pendingHitlCount : undefined,
        },
        { id: 'manajemen_pengguna', label: 'Manajemen Pengguna', icon: UserCog },
        { id: 'privasi_data', label: 'Privasi & Tata Kelola', icon: ShieldCheck },
      ],
    },
  ];

  const allowedSet = new Set(currentRole.allowedModules);

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/60 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex flex-col border-r border-slate-800/80 bg-[#0d1832] text-slate-200 transition-all duration-200',
          collapsed ? 'w-[76px]' : 'w-[272px]',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Top brand lockup */}
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-3.5">
          <div className="flex items-center overflow-hidden">
            <KawalLogo
              size="sm"
              variant="dark"
              showWordmark={!collapsed}
              onClick={onOpenLogoPhilosophy}
            />
          </div>
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
            className="hidden rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white lg:inline-flex"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        {/* Role switcher inside sidebar */}
        {!collapsed && (
          <div className="border-b border-white/10 px-3 py-3">
            <label
              htmlFor="sidebar-role-switcher"
              className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400"
            >
              Sudut Pandang Peran (RBAC)
            </label>
            <select
              id="sidebar-role-switcher"
              value={currentRole.role}
              onChange={(e) => onSwitchRole(e.target.value as UserRole)}
              className="w-full rounded-xl border border-white/15 bg-white/8 px-2.5 py-2 text-xs font-semibold text-white focus:border-amber-400"
            >
              {ROLE_PROFILES.map((rp) => (
                <option key={rp.role} value={rp.role} className="bg-slate-900 text-white">
                  {rp.title}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Navigation groups */}
        <nav className="flex-1 space-y-4 overflow-y-auto px-2.5 py-4" aria-label="Menu Modul KAWAL">
          {navGroups.map((group) => {
            const visibleItems = group.items.filter((item) => allowedSet.has(item.id));
            if (visibleItems.length === 0) return null;

            return (
              <div key={group.label}>
                {!collapsed && (
                  <div className="mb-1.5 px-2.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    {group.label}
                  </div>
                )}
                <div className="space-y-1">
                  {visibleItems.map((item) => {
                    const Icon = item.icon;
                    const active = currentModule === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onSelectModule(item.id);
                          onCloseMobile();
                        }}
                        title={collapsed ? item.label : undefined}
                        className={cn(
                          'flex w-full items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-all',
                          active
                            ? 'bg-gradient-to-r from-amber-400/20 via-teal-400/15 to-transparent text-white ring-1 ring-amber-400/40'
                            : 'text-slate-300 hover:bg-white/8 hover:text-white',
                          collapsed && 'justify-center px-2'
                        )}
                      >
                        <span className="flex items-center gap-2.5 truncate">
                          <Icon
                            className={cn(
                              'h-4 w-4 shrink-0',
                              active ? 'text-amber-300' : 'text-slate-400'
                            )}
                          />
                          {!collapsed && <span className="truncate">{item.label}</span>}
                        </span>
                        {!collapsed && item.badge !== undefined && (
                          <span className="rounded-md bg-amber-400/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-300">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Footer actions */}
        <div className="space-y-1.5 border-t border-white/10 p-2.5">
          <button
            type="button"
            onClick={onOpenArchitecture}
            title="Arsitektur Teknis KAWAL"
            className={cn(
              'flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white',
              collapsed && 'justify-center px-2'
            )}
          >
            <Cpu className="h-4 w-4 shrink-0 text-cyan-300" />
            {!collapsed && <span>Arsitektur Teknis</span>}
          </button>
          <button
            type="button"
            onClick={onResetDemo}
            title="Reset Data Demo"
            className={cn(
              'flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/15 hover:text-rose-200',
              collapsed && 'justify-center px-2'
            )}
          >
            <RotateCcw className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Reset Data Demo</span>}
          </button>
        </div>
      </aside>
    </>
  );
};
