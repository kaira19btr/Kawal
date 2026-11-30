import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Bell,
  History,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  LogOut,
  Menu,
  X,
  AlertTriangle,
  ArrowRight,
  Compass,
  AudioLines,
} from 'lucide-react';
import {
  AppModule,
  DecisionLog,
  ParticipantRecord,
  PTNProfile,
  ReportItem,
  RoleProfile,
} from '../types';
import { MODULE_NARRATIVES } from './ModuleNarrativeBanner';
import { AnimatedCounter } from './AnimatedCounter';
import { SOUND_THEME_META, SoundTheme, soundEffects } from '../utils/soundEffects';

interface HeaderProps {
  currentRole: RoleProfile;
  currentModule: AppModule;
  sidebarCollapsed: boolean;
  isDark: boolean;
  isMuted: boolean;
  ptns: PTNProfile[];
  participants: ParticipantRecord[];
  reports: ReportItem[];
  logs: DecisionLog[];
  postHashAlertCount: number;
  pendingHitlCount: number;
  onOpenMobileSidebar: () => void;
  onToggleTheme: () => void;
  onToggleMute: () => void;
  onNavigate: (m: AppModule) => void;
  onOpenAuditLog: () => void;
  onStartGuidedDemo: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRole,
  currentModule,
  isDark,
  isMuted,
  ptns,
  participants,
  reports,
  logs,
  postHashAlertCount,
  pendingHitlCount,
  onOpenMobileSidebar,
  onToggleTheme,
  onToggleMute,
  onNavigate,
  onOpenAuditLog,
  onStartGuidedDemo,
  onLogout,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [soundMenuOpen, setSoundMenuOpen] = useState(false);
  const [soundTheme, setSoundTheme] = useState<SoundTheme>(() => soundEffects.getTheme());

  // Ctrl+K shortcut for global search
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setNotifOpen(false);
        setSoundMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { modules: [], ptns: [], reports: [], participants: [] };

    const allowed = new Set(currentRole.allowedModules);
    const modules = (Object.keys(MODULE_NARRATIVES) as AppModule[])
      .filter((m) => allowed.has(m))
      .filter(
        (m) =>
          MODULE_NARRATIVES[m].pilar.toLowerCase().includes(q) ||
          MODULE_NARRATIVES[m].tahap.toLowerCase().includes(q) ||
          m.toLowerCase().includes(q)
      )
      .slice(0, 4);

    const matchedPtns = ptns
      .filter((p) => p.name.toLowerCase().includes(q) || p.city.toLowerCase().includes(q))
      .slice(0, 4);

    const matchedReports = reports
      .filter(
        (r) =>
          r.id.toLowerCase().includes(q) ||
          r.detail.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q)
      )
      .slice(0, 4);

    const matchedParticipants =
      currentRole.role === 'peserta_ortu'
        ? []
        : participants
            .filter(
              (p) =>
                p.id.toLowerCase().includes(q) ||
                p.name.toLowerCase().includes(q) ||
                p.prodi.toLowerCase().includes(q)
            )
            .slice(0, 4);

    return {
      modules,
      ptns: matchedPtns,
      reports: matchedReports,
      participants: matchedParticipants,
    };
  }, [query, currentRole, ptns, reports, participants]);

  const currentMeta = MODULE_NARRATIVES[currentModule];
  const totalNotifications = postHashAlertCount + pendingHitlCount;

  return (
    <>
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-md dark:border-slate-800 dark:bg-[#0e1830]/95 sm:px-6">
        {/* Left: mobile menu + breadcrumb */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Buka menu navigasi"
            className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>

          <div className="min-w-0">
            <div className="truncate text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
              {currentMeta.tahap}
            </div>
            <div className="truncate text-sm font-extrabold text-slate-900 dark:text-white">
              {currentMeta.pilar}
            </div>
          </div>
        </div>

        {/* Right: search, notifications, audit log, utilities */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Cari PTN, laporan, modul...</span>
            <kbd className="hidden rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-400 sm:inline">
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onStartGuidedDemo}
            title="Jalankan Tur Siklus Interaktif"
            className="hidden items-center gap-1.5 rounded-xl border border-amber-300/70 bg-amber-50 px-2.5 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300 xl:inline-flex"
          >
            <Compass className="h-3.5 w-3.5" />
            <span>Demo Terpandu</span>
          </button>

          <button
            type="button"
            onClick={onOpenAuditLog}
            title="Lihat Log Keputusan Imutabel"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <History className="h-3.5 w-3.5 text-indigo-500" />
            <span className="hidden sm:inline">
              Log (<AnimatedCounter target={logs.length} duration={600} />)
            </span>
          </button>

          {/* Notifications dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label="Notifikasi integritas"
              className="relative rounded-xl border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Bell className="h-4 w-4" />
              {totalNotifications > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-600 px-1 font-mono text-[10px] font-bold text-white">
                  <AnimatedCounter target={totalNotifications} duration={500} />
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                    Peringatan Siklus (<AnimatedCounter target={totalNotifications} duration={500} />)
                  </span>
                  <button
                    type="button"
                    onClick={() => setNotifOpen(false)}
                    className="text-xs text-slate-400 hover:text-slate-600"
                  >
                    Tutup
                  </button>
                </div>
                <div className="space-y-2 text-xs">
                  {postHashAlertCount > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        onNavigate(
                          currentRole.allowedModules.includes('hash_simulator')
                            ? 'hash_simulator'
                            : 'auditabilitas'
                        );
                      }}
                      className="flex w-full items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-2.5 text-left text-rose-900 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-950/40 dark:text-rose-200"
                    >
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                      <div>
                        <div className="font-bold">Anomali Pasca-Hash ({postHashAlertCount})</div>
                        <div className="text-[11px] opacity-90">
                          Terdeteksi perubahan skor/status setelah sidik digital diumumkan.
                        </div>
                      </div>
                    </button>
                  )}
                  {pendingHitlCount > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        if (currentRole.allowedModules.includes('persetujuan')) {
                          onNavigate('persetujuan');
                        } else {
                          onNavigate('pengawasan_publik');
                        }
                      }}
                      className="flex w-full items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-2.5 text-left text-amber-900 hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-950/40 dark:text-amber-200"
                    >
                      <Bell className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <div>
                        <div className="font-bold">Antrean Persetujuan HITL ({pendingHitlCount})</div>
                        <div className="text-[11px] opacity-90">
                          Keputusan pembukaan log penuh & eskalasi menunggu verifikasi pejabat.
                        </div>
                      </div>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="relative flex items-center">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted ? 'Aktifkan suara klik' : 'Bisukan suara klik'}
              title={isMuted ? 'Suara dimatikan' : `Suara aktif (${SOUND_THEME_META[soundTheme].label})`}
              className="rounded-l-xl border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-teal-600 dark:text-teal-400" />}
            </button>
            <button
              type="button"
              onClick={() => setSoundMenuOpen((prev) => !prev)}
              aria-label="Pilih karakter suara UI"
              title={`Karakter suara: ${SOUND_THEME_META[soundTheme].label}`}
              className="inline-flex items-center gap-1 rounded-r-xl border border-l-0 border-slate-200 bg-white px-2 py-2 text-[11px] font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <AudioLines className="h-3.5 w-3.5 text-indigo-500 dark:text-cyan-400" />
              <span className="hidden xl:inline">{SOUND_THEME_META[soundTheme].shortLabel}</span>
            </button>

            {soundMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-64 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                <div className="mb-1.5 px-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Karakter Efek Suara UI
                </div>
                <div className="space-y-1">
                  {(Object.keys(SOUND_THEME_META) as SoundTheme[]).map((key) => {
                    const meta = SOUND_THEME_META[key];
                    const active = soundTheme === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        data-silent="true"
                        onClick={() => {
                          if (isMuted) {
                            onToggleMute();
                          }
                          soundEffects.setTheme(key);
                          setSoundTheme(key);
                          setSoundMenuOpen(false);
                        }}
                        className={`w-full rounded-xl px-2.5 py-2 text-left transition ${
                          active
                            ? 'bg-teal-50 text-teal-900 ring-1 ring-teal-500/30 dark:bg-teal-500/15 dark:text-teal-200'
                            : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span>{meta.label}</span>
                          {active && (
                            <span className="text-[10px] font-extrabold text-teal-600 dark:text-teal-400">
                              Aktif
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 text-[10px] leading-snug text-slate-500 dark:text-slate-400">
                          {meta.description}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Ganti mode terang atau gelap"
            title="Mode terang / gelap"
            className="rounded-xl border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 dark:border-slate-700 dark:bg-slate-800/80 md:flex">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: currentRole.badgeColor }}
            />
            <div className="text-left leading-tight">
              <div className="text-[11px] font-bold text-slate-900 dark:text-white">
                {currentRole.shortLabel}
              </div>
              <div className="max-w-[140px] truncate text-[10px] text-slate-500 dark:text-slate-400">
                {currentRole.actorName}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            title="Keluar ke beranda publik"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-rose-50 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-rose-950/50 dark:hover:text-rose-300"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Keluar</span>
          </button>
        </div>
      </header>

      {/* Global Search Ctrl+K Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 p-4 pt-20 backdrop-blur-xs"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ketik kode laporan (LAP-2027), nama PTN, prodi, atau modul..."
                className="w-full bg-transparent text-sm text-slate-900 outline-hidden placeholder:text-slate-400 dark:text-white"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto p-3">
              {!query.trim() ? (
                <p className="p-4 text-center text-xs text-slate-500 dark:text-slate-400">
                  Mulai mengetik untuk mencari cepat di seluruh modul KAWAL sesuai hak akses peran{' '}
                  <strong>{currentRole.title}</strong>.
                </p>
              ) : (
                <div className="space-y-4">
                  {searchResults.modules.length > 0 && (
                    <div>
                      <div className="mb-1.5 px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Modul
                      </div>
                      {searchResults.modules.map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => {
                            onNavigate(m);
                            setSearchOpen(false);
                          }}
                          className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          <span className="font-semibold text-slate-800 dark:text-slate-100">
                            {MODULE_NARRATIVES[m].pilar}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.ptns.length > 0 && (
                    <div>
                      <div className="mb-1.5 px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        PTN Uji Coba
                      </div>
                      {searchResults.ptns.map((ptn) => (
                        <button
                          key={ptn.id}
                          type="button"
                          onClick={() => {
                            onNavigate(
                              currentRole.allowedModules.includes('peta_risiko')
                                ? 'peta_risiko'
                                : 'pra_seleksi'
                            );
                            setSearchOpen(false);
                          }}
                          className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          <span className="font-semibold text-slate-800 dark:text-slate-100">
                            {ptn.name} ({ptn.city})
                          </span>
                          <span className="font-mono text-[11px] text-teal-600 dark:text-teal-400">
                            {ptn.status}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.reports.length > 0 && (
                    <div>
                      <div className="mb-1.5 px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Laporan P4
                      </div>
                      {searchResults.reports.map((rep) => (
                        <button
                          key={rep.id}
                          type="button"
                          onClick={() => {
                            onNavigate(
                              currentRole.allowedModules.includes('pengunci_tindak_lanjut')
                                ? 'pengunci_tindak_lanjut'
                                : 'lapor_aman'
                            );
                            setSearchOpen(false);
                          }}
                          className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          <span className="truncate font-semibold text-slate-800 dark:text-slate-100">
                            {rep.id} · {rep.category}
                          </span>
                          <span className="shrink-0 text-[11px] text-slate-500">{rep.status}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.participants.length > 0 && (
                    <div>
                      <div className="mb-1.5 px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Peserta Simulasi
                      </div>
                      {searchResults.participants.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            onNavigate(
                              currentRole.allowedModules.includes('kunci_diskresi')
                                ? 'kunci_diskresi'
                                : 'auditabilitas'
                            );
                            setSearchOpen(false);
                          }}
                          className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          <span className="font-semibold text-slate-800 dark:text-slate-100">
                            {p.id} · {p.name} ({p.prodi})
                          </span>
                          <span className="font-mono text-[11px] text-slate-500">
                            Skor {p.skorAkhir}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.modules.length === 0 &&
                    searchResults.ptns.length === 0 &&
                    searchResults.reports.length === 0 &&
                    searchResults.participants.length === 0 && (
                      <p className="p-4 text-center text-xs text-slate-500">
                        Tidak ditemukan hasil untuk "{query}".
                      </p>
                    )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
