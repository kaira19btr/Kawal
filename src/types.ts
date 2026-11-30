export type ViewMode = 'landing' | 'login' | 'app';

export type UserRole =
  | 'panitia_ptn'
  | 'kemdiktisaintek'
  | 'inspektorat_jenderal'
  | 'ombudsman'
  | 'pemantau_mahasiswa'
  | 'peserta_ortu';

export type AppModule =
  // TAHAP 1: SEBELUM SELEKSI (KAWAL Hulu)
  | 'pra_seleksi'
  | 'lawan_perantara'
  | 'lapor_aman'
  // TAHAP 2: SAAT PENETAPAN (KAWAL Kunci)
  | 'kunci_diskresi'
  | 'hash_simulator'
  // TAHAP 3: SETELAH PENGUMUMAN (KAWAL Uji)
  | 'auditabilitas'
  | 'peta_risiko'
  | 'pengawasan_publik'
  // GOVERNANCE
  | 'pengunci_tindak_lanjut'
  | 'monev'
  | 'whistleblowing'
  | 'persetujuan'
  | 'manajemen_pengguna'
  | 'privasi_data';

export type ReportCategory =
  | 'Keluhan layanan'
  | 'Permintaan uang'
  | 'Dugaan kolusi';

export type ReportStatus =
  | 'Diterima'
  | 'Dalam triase'
  | 'Diteruskan ke Itjen'
  | 'Diteruskan ke Ombudsman'
  | 'Diteruskan ke KPK-APH'
  | 'Selesai';

export type TriageRoute =
  | 'Belum ditentukan'
  | 'Administratif (Itjen)'
  | 'Maladministrasi (Ombudsman RI)'
  | 'Dugaan Pidana (KPK/APH)';

export type ExceptionCategory =
  | 'Reguler'
  | 'Afirmasi'
  | 'Prestasi'
  | 'Disabilitas';

export type RiskLevel = 'Rendah' | 'Sedang' | 'Tinggi';

export interface RoleProfile {
  role: UserRole;
  title: string;
  shortLabel: string;
  actorName: string;
  institution: string;
  region: string;
  email: string;
  pin: string;
  description: string;
  badgeColor: string;
  allowedModules: AppModule[];
  defaultModule: AppModule;
}

export interface ProdiQuota {
  prodi: string;
  kuotaTotal: number;
  kuotaMandiri: number;
  afirmasiMinPersen: number; // min 20% per Pasal 7 Permendiktisaintek 3/2026
  bobotUtbk: number;
  bobotInternal: number;
  batasPorsiPengecualian: number; // % batas diumumkan pra-seleksi Pasal 32 ayat 3
  sekatSumbanganAktif: boolean;
  ipiRentang: string;
}

export interface PTNProfile {
  id: string;
  code: string;
  name: string; // Fictional name
  city: string;
  province: string;
  status: 'PTN-BH' | 'PTN-BLU' | 'PTN-Satker';
  hasKedokteran: boolean;
  lat: number;
  lng: number;
  kuotaMandiri: number;
  afirmasiPersen: number;
  batasPengecualianPersen: number;
  hashStatus: 'Belum Diumumkan' | 'Terkunci & Diumumkan' | 'Anomali Terdeteksi';
  hashDigest: string;
  hashAnnouncedAt: string | null;
  prodis: ProdiQuota[];
}

export interface ParticipantRecord {
  id: string;
  name: string; // Fictional name
  ptnId: string;
  ptnName: string;
  prodi: string;
  jalur: ExceptionCategory;
  skorUtbk: number; // Eksternal / UTBK
  skorInternal1: number; // Penilai acak 1 tanpa identitas & tanpa info IPI
  skorInternal2: number; // Penilai acak 2 tanpa identitas & tanpa info IPI
  bobotUtbk: number;
  skorAkhir: number;
  rankProdi: number;
  accepted: boolean;
  exceptionCategory: '-' | 'Afirmasi' | 'Prestasi' | 'Disabilitas';
  exceptionReason?: string;
  exceptionEvidence?: string;
  exceptionReviewer?: string;
  ipiDipilihSetelahLulus: boolean;
  sekatSumbanganVerified: boolean;
  lastModifiedBy: string;
  lastModifiedAt: string;
  postHashEdited?: boolean;
}

export interface DecisionLog {
  id: string;
  timestamp: string;
  actor: string;
  actorRole: UserRole;
  ptnId: string;
  ptnName: string;
  action: string;
  detail: string;
  authMethod: '2FA Token' | 'SSO + OTP' | 'Sistem Otomatis';
  postHashAnomaly: boolean;
}

export interface ReportItem {
  id: string; // Tracking ID e.g., LAP-2027-001
  participantCode: string;
  ptnId: string;
  ptnName: string;
  category: ReportCategory;
  detail: string;
  timing: 'Sebelum pengumuman' | 'Sesudah pengumuman';
  reporterStatus: 'Pelapor (Pasal 12e Pemerasan)' | 'Saksi Pelaku (Pasal 10A UU 31/2014)' | 'Pelapor Layanan';
  status: ReportStatus;
  triageRoute: TriageRoute;
  createdAt: string;
  slaDeadlineDays: number; // max 5 hari kerja
  daysElapsed: number;
  identityMasked: boolean;
  evidenceSummary: string;
  lpskProtection: boolean;
}

export interface ConsortiumFinding {
  id: string;
  ptnId: string;
  ptnName: string;
  observerCampus: string; // Cross-campus, never home campus
  observerCode: string;
  conflictDeclarationSigned: boolean;
  kpkTrainingBatch: string;
  creditRecognition: string; // SKS berkredit
  area: 'Pra-Seleksi' | 'Data Lapis Publik' | 'Tindak Lanjut' | 'Kanal P5';
  title: string;
  summary: string;
  severity: 'Rendah' | 'Sedang' | 'Tinggi';
  submittedToOmbudsman: boolean;
  ombudsmanRef: string;
  createdAt: string;
  status: 'Ditelaah Konsorsium' | 'Diajukan ke Ombudsman RI' | 'Rekomendasi Terbit';
}

export interface ApprovalQueueItem {
  id: string;
  title: string;
  ptnId: string;
  ptnName: string;
  type: 'Pembukaan Log Penuh' | 'Eskalasi KPK-APH' | 'Investigasi Anomali Pasca-Hash' | 'Pembatasan Kuota Mandiri';
  requestedBy: string;
  createdAt: string;
  urgency: 'Kritis' | 'Tinggi' | 'Normal';
  reason: string;
  legalBasis: string;
  status: 'Menunggu Persetujuan' | 'Disetujui' | 'Ditolak';
  decidedBy?: string;
  decidedAt?: string;
}

export interface BimbelPartner {
  id: string;
  name: string; // Fictional
  city: string;
  commitmentSigned: boolean;
  signedAt: string;
  status: 'Mitra Informasi Resmi' | 'Dalam Verifikasi Aduan' | 'Dicabut';
  verifiedComplaints: number;
  notes: string;
}

export interface SystemOperator {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  institution: string;
  twoFactorEnabled: boolean;
  active: boolean;
  rotationGroup: string;
  lastActive: string;
}

export interface RiskBreakdown {
  ptnId: string;
  ptnName: string;
  totalScore: number; // 0..100, ordering examination priority only, NOT an accusation
  level: RiskLevel;
  s1Inversi: number; // 0..100
  s2PorsiPengecualian: number; // 0..100
  s3AnomaliLog: number; // 0..100
  s4PermintaanUang: number; // 0..100
  inversionsCount: number;
  exceptionCount: number;
  exceptionCap: number;
  postHashChangesCount: number;
  moneyReportsCount: number;
}

export interface PTNRapor {
  ptnId: string;
  ptnName: string;
  status: 'PTN-BH' | 'PTN-BLU' | 'PTN-Satker';
  kepatuhanP1: number;
  kepatuhanP2: number;
  kepatuhanP3: number;
  kepatuhanP4: number;
  kepatuhanP5: number;
  skorTotal: number;
  predikat: 'Patuh Penuh' | 'Perlu Perbaikan' | 'Kuota Bersyarat Aktif';
  tindakLanjutAgregat: string;
  kuotaBersyarat2028: string;
}

export interface MonitoringIndicator {
  id: string;
  dimensi: 'Jejak' | 'Diskresi' | 'Deteksi' | 'Konsekuensi' | 'Pelaporan' | 'Kepercayaan';
  indikator: string;
  pertanyaan: string;
  baseline2026: number;
  targetUjiCoba2027: number;
  capaianSimulasi: number;
  unit: string;
}

export interface RoadmapStage {
  id: string;
  tahap: string;
  periode: string;
  kegiatan: string;
  instrumenDanPelaku: string;
  status: 'Selesai Desain' | 'Aktif Uji Coba' | 'Terjadwal';
  progress: number;
}

export interface ModalState {
  type:
    | 'logo_philosophy'
    | 'technical_architecture'
    | 'audit_log'
    | 'data_conflict'
    | 'grievance_detail'
    | 'exception_detail'
    | 'region_radar'
    | 'metric_detail'
    | 'roadmap_guide'
    | null;
  payload?: Record<string, unknown>;
}
