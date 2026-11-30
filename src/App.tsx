import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, AlertTriangle, RotateCcw, X } from 'lucide-react';
import {
  AppModule,
  ApprovalQueueItem,
  BimbelPartner,
  ConsortiumFinding,
  DecisionLog,
  ModalState,
  ParticipantRecord,
  PTNProfile,
  PTNRapor,
  ReportCategory,
  ReportItem,
  ReportStatus,
  SystemOperator,
  TriageRoute,
  UserRole,
  ViewMode,
} from './types';
import {
  buildInitialParticipants,
  buildInitialReports,
  INITIAL_APPROVAL_QUEUE,
  INITIAL_BIMBEL_PARTNERS,
  INITIAL_CONSORTIUM_FINDINGS,
  INITIAL_DECISION_LOGS,
  INITIAL_OPERATORS,
  INITIAL_PTNS,
  INITIAL_RAPOR_PTN,
  ROLE_PROFILES,
} from './data/mockData';
import { soundEffects } from './utils/soundEffects';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { SiklusKawalTracker } from './components/SiklusKawalTracker';
import { LogoPhilosophyModal } from './components/LogoPhilosophyModal';
import { TechnicalArchitectureModal } from './components/TechnicalArchitectureModal';
import { AuditLogModal } from './components/AuditLogModal';
import { DetailModals } from './components/DetailModals';
import { GUIDED_STEPS, GuidedDemoOverlay } from './components/GuidedDemoOverlay';
import { KawalScenicBackdrop } from './components/KawalScenicBackdrop';

// Views
import { LandingView } from './views/LandingView';
import { LoginView } from './views/LoginView';
import { PraSeleksiView } from './views/PraSeleksiView';
import { LawanPerantaraView } from './views/LawanPerantaraView';
import { LaporAmanView } from './views/LaporAmanView';
import { KunciDiskresiView } from './views/KunciDiskresiView';
import { HashSimulatorView } from './views/HashSimulatorView';
import { AuditabilitasView } from './views/AuditabilitasView';
import { PetaRisikoView } from './views/PetaRisikoView';
import { PengawasanPublikView } from './views/PengawasanPublikView';
import { PengunciTindakLanjutView } from './views/PengunciTindakLanjutView';
import { MonevView } from './views/MonevView';
import { WhistleblowingView } from './views/WhistleblowingView';
import { PersetujuanView } from './views/PersetujuanView';
import { ManajemenPenggunaView } from './views/ManajemenPenggunaView';
import { PrivasiDataView } from './views/PrivasiDataView';

interface ToastItem {
  id: number;
  message: string;
  isError?: boolean;
}

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('landing');
  const [role, setRole] = useState<UserRole>('panitia_ptn');
  const [module, setModule] = useState<AppModule>('kunci_diskresi');

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('kawal_theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [isMuted, setIsMuted] = useState<boolean>(() => soundEffects.isMuted());

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Core Simulation Domain State
  const [ptns, setPtns] = useState<PTNProfile[]>(() => INITIAL_PTNS);
  const [participants, setParticipants] = useState<ParticipantRecord[]>(() =>
    buildInitialParticipants()
  );
  const [logs, setLogs] = useState<DecisionLog[]>(() => INITIAL_DECISION_LOGS);
  const [reports, setReports] = useState<ReportItem[]>(() => buildInitialReports());
  const [findings, setFindings] = useState<ConsortiumFinding[]>(() => INITIAL_CONSORTIUM_FINDINGS);
  const [approvalQueue, setApprovalQueue] = useState<ApprovalQueueItem[]>(
    () => INITIAL_APPROVAL_QUEUE
  );
  const [bimbelPartners, setBimbelPartners] = useState<BimbelPartner[]>(
    () => INITIAL_BIMBEL_PARTNERS
  );
  const [operators, setOperators] = useState<SystemOperator[]>(() => INITIAL_OPERATORS);
  const [rapors] = useState<PTNRapor[]>(() => INITIAL_RAPOR_PTN);
  const [mergeBandsUnder5, setMergeBandsUnder5] = useState(true);

  const [modalState, setModalState] = useState<ModalState>({ type: null });
  const [guidedStepIndex, setGuidedStepIndex] = useState<number | null>(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    soundEffects.bindGlobalClicks();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('kawal_theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  const currentRoleProfile = useMemo(
    () => ROLE_PROFILES.find((r) => r.role === role) || ROLE_PROFILES[0],
    [role]
  );

  const addToast = (message: string, isError = false) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, message, isError }]);
    if (isError) {
      soundEffects.playAlert();
    } else {
      soundEffects.playSuccess();
    }
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  const appendLog = (
    action: string,
    detail: string,
    ptnId = 'PTN-01',
    postHashAnomaly = false
  ) => {
    const ptnObj = ptns.find((p) => p.id === ptnId);
    const entry: DecisionLog = {
      id: `LOG-${9000 + logs.length + 1}`,
      timestamp: new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
      }) + ' WIB',
      actor: currentRoleProfile.actorName,
      actorRole: role,
      ptnId,
      ptnName: ptnObj?.name || 'Nasional',
      action,
      detail,
      authMethod: role === 'peserta_ortu' ? 'SSO + OTP' : '2FA Token',
      postHashAnomaly,
    };
    setLogs((prev) => [entry, ...prev].slice(0, 120));
  };

  const handleNavigate = (targetModule: AppModule) => {
    if (!currentRoleProfile.allowedModules.includes(targetModule)) {
      addToast(
        `Modul tidak tersedia untuk peran ${currentRoleProfile.title}. Beralihlah peran bila ingin menguji modul tersebut.`,
        true
      );
      return;
    }
    soundEffects.playTab();
    setModule(targetModule);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchRole = (nextRole: UserRole) => {
    const nextProf = ROLE_PROFILES.find((r) => r.role === nextRole) || ROLE_PROFILES[0];
    soundEffects.playRoleSwitch();
    setRole(nextRole);
    if (!nextProf.allowedModules.includes(module)) {
      setModule(nextProf.defaultModule);
    }
    addToast(`Berpindah sudut pandang ke ${nextProf.title}`);
  };

  const handleLoginSuccess = (targetRole: UserRole) => {
    const prof = ROLE_PROFILES.find((r) => r.role === targetRole) || ROLE_PROFILES[0];
    soundEffects.playLogin();
    setRole(targetRole);
    setModule(prof.defaultModule);
    setViewMode('app');
    addToast(`Selamat datang, ${prof.actorName}`);
  };

  const handleStartGuidedDemo = () => {
    const first = GUIDED_STEPS[0];
    setRole(first.role);
    setModule(first.module);
    setViewMode('app');
    setGuidedStepIndex(0);
    soundEffects.playLogin();
    addToast('Tur Siklus KAWAL Interaktif dimulai (R5 → P4 → P1 → P2 → P3 → Pengunci)');
  };

  const handleGoToGuidedStep = (idx: number) => {
    const step = GUIDED_STEPS[idx];
    if (!step) return;
    setRole(step.role);
    setModule(step.module);
    setGuidedStepIndex(idx);
    soundEffects.playTab();
  };

  const handleResetDemo = () => {
    setPtns(INITIAL_PTNS);
    setParticipants(buildInitialParticipants());
    setLogs(INITIAL_DECISION_LOGS);
    setReports(buildInitialReports());
    setFindings(INITIAL_CONSORTIUM_FINDINGS);
    setApprovalQueue(INITIAL_APPROVAL_QUEUE);
    setBimbelPartners(INITIAL_BIMBEL_PARTNERS);
    setOperators(INITIAL_OPERATORS);
    setMergeBandsUnder5(true);
    setResetConfirmOpen(false);
    addToast('Seluruh data simulasi KAWAL berhasil dikembalikan ke kondisi awal.');
  };

  // E2E Action: Submit P4 Safe Report
  const handleSubmitReport = (payload: {
    ptnId: string;
    category: ReportCategory;
    timing: 'Sebelum pengumuman' | 'Sesudah pengumuman';
    detail: string;
    evidenceSummary: string;
    participantCode: string;
  }): ReportItem => {
    const ptnObj = ptns.find((p) => p.id === payload.ptnId) || ptns[0];
    const reporterStatus: ReportItem['reporterStatus'] =
      payload.category === 'Keluhan layanan'
        ? 'Pelapor Layanan'
        : payload.timing === 'Sebelum pengumuman'
        ? 'Pelapor (Pasal 12e Pemerasan)'
        : 'Saksi Pelaku (Pasal 10A UU 31/2014)';

    const newItem: ReportItem = {
      id: `LAP-2027-${101 + reports.length}`,
      participantCode: payload.participantCode,
      ptnId: ptnObj.id,
      ptnName: ptnObj.name,
      category: payload.category,
      detail: payload.detail,
      timing: payload.timing,
      reporterStatus,
      status: 'Dalam triase',
      triageRoute: 'Belum ditentukan',
      createdAt: 'Baru saja',
      slaDeadlineDays: 5,
      daysElapsed: 1,
      identityMasked: true,
      evidenceSummary: payload.evidenceSummary,
      lpskProtection:
        payload.category !== 'Keluhan layanan' && payload.timing === 'Sebelum pengumuman',
    };

    setReports((prev) => [newItem, ...prev]);
    appendLog(
      `Laporan baru ${newItem.id} (${newItem.category})`,
      `${reporterStatus} pada ${ptnObj.name}. Masuk meja triase Itjen (maks. 5 hari kerja).`,
      ptnObj.id
    );
    addToast(`Laporan ${newItem.id} tersimpan & masuk meja triase Itjen.`);
    return newItem;
  };

  // E2E Action: Route report via Pengunci Itjen Triage
  const handleRouteReport = (reportId: string, route: TriageRoute) => {
    const statusMap: Record<TriageRoute, ReportStatus> = {
      'Belum ditentukan': 'Dalam triase',
      'Administratif (Itjen)': 'Diteruskan ke Itjen',
      'Maladministrasi (Ombudsman RI)': 'Diteruskan ke Ombudsman',
      'Dugaan Pidana (KPK/APH)': 'Diteruskan ke KPK-APH',
    };
    const nextStatus = statusMap[route];
    const target = reports.find((r) => r.id === reportId);

    setReports((prev) =>
      prev.map((r) =>
        r.id === reportId ? { ...r, triageRoute: route, status: nextStatus } : r
      )
    );

    if (target) {
      appendLog(
        `Triase ${reportId} → ${route}`,
        `Laporan ${target.category} pada ${target.ptnName} diarahkan ke ${route}.`,
        target.ptnId
      );

      if (route === 'Dugaan Pidana (KPK/APH)') {
        const hitlId = `HITL-ESC-${reportId}`;
        setApprovalQueue((prev) => {
          if (prev.some((q) => q.id === hitlId)) return prev;
          return [
            {
              id: hitlId,
              title: `Persetujuan Eskalasi ${reportId} ke KPK / Aparat Penegak Hukum`,
              ptnId: target.ptnId,
              ptnName: target.ptnName,
              type: 'Eskalasi KPK-APH',
              requestedBy: currentRoleProfile.title,
              createdAt: 'Baru saja',
              urgency: 'Kritis',
              reason: `Berkas ${target.category} (${target.reporterStatus}) membutuhkan otorisasi manusia sebelum pengiriman resmi ke KPK/APH.`,
              legalBasis: 'Pedoman Bersama KPK–Kejaksaan & Pasal 12e UU Tipikor',
              status: 'Menunggu Persetujuan',
            },
            ...prev,
          ];
        });
      }
    }

    addToast(`Laporan ${reportId} diarahkan ke ${route}.`);
  };

  // E2E Action: Lock SHA-256 baseline hash in HashSimulatorView
  const handleLockBaselineHash = (ptnId: string, hashHex: string) => {
    const now = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    }) + ' WIB';
    setPtns((prev) =>
      prev.map((p) =>
        p.id === ptnId
          ? {
              ...p,
              hashStatus: 'Terkunci & Diumumkan',
              hashDigest: hashHex,
              hashAnnouncedAt: now,
            }
          : p
      )
    );
    appendLog(
      'Penguncian Hash SHA-256 Pra-Rapat',
      `Sidik digital ${hashHex.slice(0, 16)}... diumumkan sebelum rapat penetapan.`,
      ptnId
    );
    addToast('Hash SHA-256 berhasil dikunci & diumumkan.');
  };

  // E2E Action: Mutate participant score/status in HashSimulatorView
  const handleEditParticipantScore = (
    participantId: string,
    newUtbk: number,
    newAccepted: boolean,
    isPostHash: boolean
  ) => {
    const target = participants.find((p) => p.id === participantId);
    if (!target) return;

    const internalAvg = (target.skorInternal1 + target.skorInternal2) / 2;
    const newSkorAkhir =
      Math.round(
        ((newUtbk * target.bobotUtbk) / 100 + (internalAvg * (100 - target.bobotUtbk)) / 100) * 10
      ) / 10;

    setParticipants((prev) =>
      prev.map((p) =>
        p.id === participantId
          ? {
              ...p,
              skorUtbk: newUtbk,
              skorAkhir: newSkorAkhir,
              accepted: newAccepted,
              postHashEdited: isPostHash ? true : p.postHashEdited,
              lastModifiedBy: currentRoleProfile.actorName,
              lastModifiedAt: 'Baru saja',
            }
          : p
      )
    );

    if (isPostHash) {
      setPtns((prev) =>
        prev.map((p) =>
          p.id === target.ptnId ? { ...p, hashStatus: 'Anomali Terdeteksi' } : p
        )
      );
      appendLog(
        'Perubahan setelah hash diumumkan',
        `Perubahan data ${participantId} (${target.name}) pada ${target.ptnName} setelah hash SHA-256 diumumkan.`,
        target.ptnId,
        true
      );

      const hitlId = `HITL-HASH-${target.ptnId}-${Date.now().toString().slice(-4)}`;
      setApprovalQueue((prev) => {
        if (prev.some((q) => q.ptnId === target.ptnId && q.type === 'Investigasi Anomali Pasca-Hash' && q.status === 'Menunggu Persetujuan')) {
          return prev;
        }
        return [
          {
            id: hitlId,
            title: `Investigasi Anomali Pasca-Hash & Pembukaan Log ${target.ptnName}`,
            ptnId: target.ptnId,
            ptnName: target.ptnName,
            type: 'Investigasi Anomali Pasca-Hash',
            requestedBy: 'Detector SHA-256 P1 → Sinyal 3 P2',
            createdAt: 'Baru saja',
            urgency: 'Kritis',
            reason: `Terjadi mutasi skor/kelulusan atas ${participantId} setelah sidik digital diumumkan ke publik.`,
            legalBasis: 'Pasal 32 & 42 Permendiktisaintek 3/2026',
            status: 'Menunggu Persetujuan',
          },
          ...prev,
        ];
      });
      addToast('PERHATIAN: Perubahan setelah hash diumumkan memicu alarm anomali P2 & antrean HITL!', true);
    }
  };

  const handleResetPtnHashDemo = (ptnId: string) => {
    const initialCohort = buildInitialParticipants().filter((p) => p.ptnId === ptnId);
    const initialPtn = INITIAL_PTNS.find((p) => p.id === ptnId);
    setParticipants((prev) => [
      ...prev.filter((p) => p.ptnId !== ptnId),
      ...initialCohort,
    ]);
    if (initialPtn) {
      setPtns((prev) => prev.map((p) => (p.id === ptnId ? initialPtn : p)));
    }
    addToast(`Data tabel skor & hash ${initialPtn?.name || ptnId} dipulihkan.`);
  };

  const handleRotateReviewers = () => {
    const pools = [
      'Penelaah Acak #X-09 (Rotasi Baru)',
      'Penelaah Acak #Y-14 (Rotasi Baru)',
      'Penelaah Acak #Z-03 (Rotasi Baru)',
    ];
    setParticipants((prev) =>
      prev.map((p, idx) =>
        p.exceptionCategory !== '-'
          ? { ...p, exceptionReviewer: pools[idx % pools.length] }
          : p
      )
    );
    appendLog(
      'Rotasi Acak Penelaah Pengecualian',
      'Seluruh penelaah kategori afirmasi/prestasi dirotasi acak untuk mencegah hubungan kolusif.',
      'PTN-01'
    );
    addToast('Penelaah pengecualian berhasil dirotasi acak.');
  };

  const handleAddFinding = (payload: {
    ptnId: string;
    observerCampus: string;
    area: ConsortiumFinding['area'];
    title: string;
    summary: string;
    severity: ConsortiumFinding['severity'];
  }) => {
    const ptnObj = ptns.find((p) => p.id === payload.ptnId) || ptns[0];
    const newFinding: ConsortiumFinding = {
      id: `TMN-2027-${String(findings.length + 1).padStart(3, '0')}`,
      ptnId: ptnObj.id,
      ptnName: ptnObj.name,
      observerCampus: payload.observerCampus,
      observerCode: `PM-KSL-${String(20 + findings.length).padStart(3, '0')}`,
      conflictDeclarationSigned: true,
      kpkTrainingBatch: 'Angkatan II — Pelatihan KPK & SKS Berkredit',
      creditRecognition: '2 SKS KKN/Proyek Integritas Kampus Asal',
      area: payload.area,
      title: payload.title,
      summary: payload.summary,
      severity: payload.severity,
      submittedToOmbudsman: false,
      ombudsmanRef: 'Belum Diajukan',
      createdAt: 'Hari ini',
      status: 'Ditelaah Konsorsium',
    };
    setFindings((prev) => [newFinding, ...prev]);
    appendLog(`Temuan Konsorsium ${newFinding.id}`, `${newFinding.title} (${ptnObj.name})`, ptnObj.id);
    addToast(`Temuan ${newFinding.id} dicatat setelah deklarasi konflik kepentingan.`);
  };

  const handleSubmitToOmbudsman = (findingId: string) => {
    const ref = `OMB-RI/2027/${500 + findings.length}`;
    setFindings((prev) =>
      prev.map((f) =>
        f.id === findingId
          ? {
              ...f,
              submittedToOmbudsman: true,
              ombudsmanRef: ref,
              status: 'Diajukan ke Ombudsman RI',
            }
          : f
      )
    );
    appendLog(`Pengajuan ke Ombudsman RI (${findingId})`, `Nomor registrasi eksternal ${ref} (Pasal 38 UU 37/2008).`);
    addToast(`Temuan ${findingId} resmi diajukan ke Ombudsman RI (${ref}).`);
  };

  const handleHitlDecision = (id: string, decision: 'Disetujui' | 'Ditolak') => {
    const target = approvalQueue.find((q) => q.id === id);
    setApprovalQueue((prev) =>
      prev.map((q) =>
        q.id === id
          ? {
              ...q,
              status: decision,
              decidedBy: currentRoleProfile.actorName,
              decidedAt: 'Baru saja',
            }
          : q
      )
    );
    if (target) {
      appendLog(
        `Keputusan HITL ${id}: ${decision}`,
        `${target.title} (${target.ptnName}) diputuskan oleh ${currentRoleProfile.title}.`,
        target.ptnId
      );
    }
    addToast(`Antrean ${id} berstatus: ${decision}.`);
  };

  const pendingHitlCount = approvalQueue.filter(
    (q) => q.status === 'Menunggu Persetujuan'
  ).length;
  const pendingTriageCount = reports.filter(
    (r) => r.status === 'Diterima' || r.status === 'Dalam triase'
  ).length;
  const postHashAlertCount = ptns.filter((p) => p.hashStatus === 'Anomali Terdeteksi').length;
  const hashLockedCount = ptns.filter((p) => p.hashStatus !== 'Belum Diumumkan').length;

  const openMetricModal = (
    title: string,
    value: string,
    explanation: string,
    basis: string
  ) => {
    soundEffects.playModalOpen();
    setModalState({
      type: 'metric_detail',
      payload: { title, value, explanation, basis },
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0b1325] dark:text-slate-100">
      {viewMode === 'landing' && (
        <LandingView
          ptns={ptns}
          isDark={isDark}
          onToggleTheme={() => setIsDark((d) => !d)}
          onGoLogin={() => {
            soundEffects.playTab();
            setViewMode('login');
          }}
          onStartGuidedDemo={handleStartGuidedDemo}
          onOpenLogoPhilosophy={() => {
            soundEffects.playModalOpen();
            setModalState({ type: 'logo_philosophy' });
          }}
          onOpenArchitecture={() => {
            soundEffects.playModalOpen();
            setModalState({ type: 'technical_architecture' });
          }}
          onOpenMetricModal={openMetricModal}
        />
      )}

      {viewMode === 'login' && (
        <LoginView
          onLoginSuccess={handleLoginSuccess}
          onBackLanding={() => setViewMode('landing')}
          onOpenLogoPhilosophy={() => {
            soundEffects.playModalOpen();
            setModalState({ type: 'logo_philosophy' });
          }}
        />
      )}

      {viewMode === 'app' && (
        <div className="relative flex min-h-screen">
          <KawalScenicBackdrop variant="dashboard" />
          <Sidebar
            currentRole={currentRoleProfile}
            currentModule={module}
            collapsed={sidebarCollapsed}
            mobileOpen={mobileSidebarOpen}
            onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
            onCloseMobile={() => setMobileSidebarOpen(false)}
            onSelectModule={handleNavigate}
            onSwitchRole={handleSwitchRole}
            onOpenLogoPhilosophy={() => {
              soundEffects.playModalOpen();
              setModalState({ type: 'logo_philosophy' });
            }}
            onOpenArchitecture={() => {
              soundEffects.playModalOpen();
              setModalState({ type: 'technical_architecture' });
            }}
            onResetDemo={() => setResetConfirmOpen(true)}
            pendingHitlCount={pendingHitlCount}
            pendingTriageCount={pendingTriageCount}
          />

          <div
            className={`relative z-10 flex min-w-0 flex-1 flex-col transition-all duration-200 ${
              sidebarCollapsed ? 'lg:pl-[76px]' : 'lg:pl-[272px]'
            }`}
          >
            <Header
              currentRole={currentRoleProfile}
              currentModule={module}
              sidebarCollapsed={sidebarCollapsed}
              isDark={isDark}
              isMuted={isMuted}
              ptns={ptns}
              participants={participants}
              reports={reports}
              logs={logs}
              postHashAlertCount={postHashAlertCount}
              pendingHitlCount={pendingHitlCount}
              onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
              onToggleTheme={() => setIsDark((d) => !d)}
              onToggleMute={() => setIsMuted(soundEffects.toggleMute())}
              onNavigate={handleNavigate}
              onOpenAuditLog={() => {
                soundEffects.playModalOpen();
                setModalState({ type: 'audit_log' });
              }}
              onStartGuidedDemo={handleStartGuidedDemo}
              onLogout={() => {
                setGuidedStepIndex(null);
                setViewMode('landing');
                addToast('Anda telah kembali ke beranda publik KAWAL.');
              }}
            />

            <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6">
              <SiklusKawalTracker
                currentModule={module}
                onNavigate={handleNavigate}
                onOpenRoadmapGuide={() => {
                  soundEffects.playModalOpen();
                  setModalState({ type: 'roadmap_guide' });
                }}
                onStartGuidedDemo={handleStartGuidedDemo}
                hashLockedCount={hashLockedCount}
                pendingTriageCount={pendingTriageCount}
                pendingHitlCount={pendingHitlCount}
              />

              {module === 'pra_seleksi' && (
                <PraSeleksiView
                  ptns={ptns}
                  onNavigate={handleNavigate}
                  onOpenMetricModal={openMetricModal}
                />
              )}

              {module === 'lawan_perantara' && (
                <LawanPerantaraView
                  bimbelPartners={bimbelPartners}
                  currentRole={role}
                  onUpdatePartnerStatus={(id, status) => {
                    setBimbelPartners((prev) =>
                      prev.map((b) => (b.id === id ? { ...b, status } : b))
                    );
                    appendLog(
                      `Pembaruan Mitra Bimbel ${id}`,
                      `Status mitra diubah menjadi "${status}" setelah verifikasi aduan.`
                    );
                    addToast(`Status mitra bimbel diperbarui ke ${status}.`);
                  }}
                  onNavigate={handleNavigate}
                  onToast={addToast}
                  onOpenMetricModal={openMetricModal}
                />
              )}

              {module === 'lapor_aman' && (
                <LaporAmanView
                  ptns={ptns}
                  reports={reports}
                  onSubmitReport={handleSubmitReport}
                  onSelectReport={(report) => {
                    soundEffects.playModalOpen();
                    setModalState({ type: 'grievance_detail', payload: { report } });
                  }}
                  onNavigate={handleNavigate}
                  onOpenMetricModal={openMetricModal}
                />
              )}

              {module === 'kunci_diskresi' && (
                <KunciDiskresiView
                  ptns={ptns}
                  participants={participants}
                  currentRole={role}
                  onSelectException={(participant) => {
                    soundEffects.playModalOpen();
                    setModalState({ type: 'exception_detail', payload: { participant } });
                  }}
                  onSelectConflict={(participant, note) => {
                    soundEffects.playModalOpen();
                    setModalState({ type: 'data_conflict', payload: { participant, note } });
                  }}
                  onRotateReviewers={handleRotateReviewers}
                  onNavigate={handleNavigate}
                  onOpenMetricModal={openMetricModal}
                />
              )}

              {module === 'hash_simulator' && (
                <HashSimulatorView
                  ptns={ptns}
                  participants={participants}
                  onLockBaselineHash={handleLockBaselineHash}
                  onEditParticipantScore={handleEditParticipantScore}
                  onResetPtnHashDemo={handleResetPtnHashDemo}
                  onNavigate={handleNavigate}
                  onOpenMetricModal={openMetricModal}
                />
              )}

              {module === 'auditabilitas' && (
                <AuditabilitasView
                  ptns={ptns}
                  participants={participants}
                  logs={logs}
                  reports={reports}
                  currentRole={role}
                  mergeBandsUnder5={mergeBandsUnder5}
                  onSelectConflict={(participant, note) => {
                    soundEffects.playModalOpen();
                    setModalState({ type: 'data_conflict', payload: { participant, note } });
                  }}
                  onSelectRadar={(risk) => {
                    soundEffects.playModalOpen();
                    setModalState({ type: 'region_radar', payload: { risk } });
                  }}
                  onNavigate={handleNavigate}
                  onOpenMetricModal={openMetricModal}
                />
              )}

              {module === 'peta_risiko' && (
                <PetaRisikoView
                  ptns={ptns}
                  participants={participants}
                  logs={logs}
                  reports={reports}
                  onSelectRadar={(risk) => {
                    soundEffects.playModalOpen();
                    setModalState({ type: 'region_radar', payload: { risk } });
                  }}
                  onNavigate={handleNavigate}
                  onOpenMetricModal={openMetricModal}
                />
              )}

              {module === 'pengawasan_publik' && (
                <PengawasanPublikView
                  ptns={ptns}
                  findings={findings}
                  rapors={rapors}
                  currentRole={role}
                  onAddFinding={handleAddFinding}
                  onSubmitToOmbudsman={handleSubmitToOmbudsman}
                  onNavigate={handleNavigate}
                  onOpenMetricModal={openMetricModal}
                />
              )}

              {module === 'pengunci_tindak_lanjut' && (
                <PengunciTindakLanjutView
                  ptns={ptns}
                  participants={participants}
                  logs={logs}
                  reports={reports}
                  findings={findings}
                  currentRole={role}
                  onRouteReport={handleRouteReport}
                  onSelectReport={(report) => {
                    soundEffects.playModalOpen();
                    setModalState({ type: 'grievance_detail', payload: { report } });
                  }}
                  onNavigate={handleNavigate}
                  onOpenMetricModal={openMetricModal}
                />
              )}

              {module === 'monev' && (
                <MonevView onNavigate={handleNavigate} onOpenMetricModal={openMetricModal} />
              )}

              {module === 'whistleblowing' && (
                <WhistleblowingView
                  ptns={ptns}
                  reports={reports}
                  onSelectReport={(report) => {
                    soundEffects.playModalOpen();
                    setModalState({ type: 'grievance_detail', payload: { report } });
                  }}
                  onUpdateStatus={(reportId, nextStatus) => {
                    setReports((prev) =>
                      prev.map((r) => (r.id === reportId ? { ...r, status: nextStatus } : r))
                    );
                    addToast(`Status ${reportId} diubah menjadi ${nextStatus}.`);
                  }}
                  onNavigate={handleNavigate}
                  onOpenMetricModal={openMetricModal}
                />
              )}

              {module === 'persetujuan' && (
                <PersetujuanView
                  queue={approvalQueue}
                  onDecide={handleHitlDecision}
                  onNavigate={handleNavigate}
                  onOpenMetricModal={openMetricModal}
                />
              )}

              {module === 'manajemen_pengguna' && (
                <ManajemenPenggunaView
                  operators={operators}
                  onToggle2FA={(id) => {
                    setOperators((prev) =>
                      prev.map((o) =>
                        o.id === id ? { ...o, twoFactorEnabled: !o.twoFactorEnabled } : o
                      )
                    );
                    addToast('Pengaturan 2FA operator diperbarui.');
                  }}
                  onToggleActive={(id) => {
                    setOperators((prev) =>
                      prev.map((o) => (o.id === id ? { ...o, active: !o.active } : o))
                    );
                    addToast('Status aktivasi akun diperbarui.');
                  }}
                  onAddOperator={(payload) => {
                    const newOp: SystemOperator = {
                      id: `OP-${operators.length + 1}`,
                      name: payload.name,
                      email: payload.email,
                      role: payload.role,
                      institution: payload.institution,
                      twoFactorEnabled: true,
                      active: true,
                      rotationGroup: 'Grup Rotasi Baru',
                      lastActive: 'Baru didaftarkan',
                    };
                    setOperators((prev) => [newOp, ...prev]);
                    appendLog('Registrasi Akun Operator 2FA', `${newOp.name} (${newOp.email})`);
                    addToast(`Akun pribadi ${newOp.name} berhasil ditambahkan.`);
                  }}
                  onNavigate={handleNavigate}
                  onOpenMetricModal={openMetricModal}
                />
              )}

              {module === 'privasi_data' && (
                <PrivasiDataView
                  mergeBandsUnder5={mergeBandsUnder5}
                  onToggleMergeBands={() => setMergeBandsUnder5((v) => !v)}
                  onNavigate={handleNavigate}
                  onToast={(msg) => addToast(msg)}
                  onOpenMetricModal={openMetricModal}
                />
              )}
            </main>
          </div>
        </div>
      )}

      {/* Guided Demo Overlay */}
      {viewMode === 'app' && (
        <GuidedDemoOverlay
          activeStepIndex={guidedStepIndex}
          onGoToStep={handleGoToGuidedStep}
          onClose={() => setGuidedStepIndex(null)}
        />
      )}

      {/* Global Modals */}
      <LogoPhilosophyModal
        open={modalState.type === 'logo_philosophy'}
        onClose={() => setModalState({ type: null })}
      />
      <TechnicalArchitectureModal
        open={modalState.type === 'technical_architecture'}
        onClose={() => setModalState({ type: null })}
      />
      <AuditLogModal
        open={modalState.type === 'audit_log'}
        logs={logs}
        onClose={() => setModalState({ type: null })}
      />
      <DetailModals
        modal={modalState}
        currentRole={role}
        onClose={() => setModalState({ type: null })}
        onRouteReport={handleRouteReport}
      />

      {/* Reset Confirmation Modal (No window.confirm) */}
      {resetConfirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setResetConfirmOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setResetConfirmOpen(false)}
              className="absolute right-4 top-4 rounded-lg p-1 text-slate-400 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 text-rose-600">
              <RotateCcw className="h-5 w-5" />
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Reset Seluruh Data Simulasi?
              </h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Tindakan ini mengembalikan seluruh skor peserta, hash SHA-256, laporan P4, temuan konsorsium, antrean HITL, dan log keputusan ke kondisi awal demo.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setResetConfirmOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-slate-700"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleResetDemo}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700"
              >
                Ya, Reset Data Demo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Stack */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-4 left-4 z-50 flex max-w-sm flex-col gap-2"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold text-white shadow-lg ${
              t.isError ? 'bg-rose-700' : 'bg-[#101d3b] dark:bg-teal-700'
            }`}
          >
            {t.isError ? (
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-300" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
            )}
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
