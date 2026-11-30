import {
  DecisionLog,
  ParticipantRecord,
  PTNProfile,
  ReportItem,
  RiskBreakdown,
  RiskLevel,
} from '../types';

export function cn(...inputs: Array<string | false | null | undefined>): string {
  return inputs.filter(Boolean).join(' ');
}

export function formatNumberID(val: number): string {
  return new Intl.NumberFormat('id-ID').format(val);
}

export function formatDecimalID(val: number, digits = 1): string {
  return new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(val);
}

/**
 * Computes real SHA-256 hex digest using Web Crypto API (crypto.subtle.digest).
 * Falls back cleanly if subtle crypto is unavailable in non-secure contexts.
 */
export async function sha256Hex(message: string): Promise<string> {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  // Deterministic fallback hash only if WebCrypto unavailable
  let h1 = 0xdeadbeef ^ message.length;
  let h2 = 0x41c6ce57 ^ message.length;
  for (let i = 0; i < message.length; i++) {
    const ch = message.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  const part1 = (h1 >>> 0).toString(16).padStart(8, '0');
  const part2 = (h2 >>> 0).toString(16).padStart(8, '0');
  return `${part1}${part2}${part1}${part2}${part1}${part2}${part1}${part2}`;
}

export function serializeParticipantsForHash(participants: ParticipantRecord[], ptnId?: string): string {
  const target = (ptnId ? participants.filter((p) => p.ptnId === ptnId) : participants)
    .slice()
    .sort((a, b) => a.id.localeCompare(b.id));
  return JSON.stringify(
    target.map((p) => ({
      id: p.id,
      ptnId: p.ptnId,
      prodi: p.prodi,
      jalur: p.jalur,
      skorUtbk: p.skorUtbk,
      skorInternal1: p.skorInternal1,
      skorInternal2: p.skorInternal2,
      skorAkhir: p.skorAkhir,
      accepted: p.accepted,
      exceptionCategory: p.exceptionCategory,
    }))
  );
}

/**
 * Calculates Skor Risiko Integritas Seleksi per PTN using the 4 Policy Brief P2 signals:
 * (1) Inversi dalam program studi dan kategori yang sama
 * (2) Porsi pengecualian dibandingkan batas pra-seleksi
 * (3) Anomali log (perubahan setelah hash diumumkan)
 * (4) Laporan permintaan uang dari P4
 * Disclaimer: Skor ini hanya menentukan urutan pemeriksaan, bukan tuduhan.
 */
export function calculatePtnRisk(
  ptn: PTNProfile,
  participants: ParticipantRecord[],
  logs: DecisionLog[],
  reports: ReportItem[]
): RiskBreakdown {
  const group = participants.filter((p) => p.ptnId === ptn.id);

  // S1: Inversi — pasangan diterima vs ditolak pada prodi & jalur yang sama ketika peserta ditolak berskor lebih tinggi
  let inversionsCount = 0;
  const byProdiJalur = new Map<string, ParticipantRecord[]>();
  group.forEach((p) => {
    const key = `${p.prodi}::${p.jalur}`;
    const list = byProdiJalur.get(key) || [];
    list.push(p);
    byProdiJalur.set(key, list);
  });

  byProdiJalur.forEach((cohort) => {
    const accepted = cohort.filter((c) => c.accepted);
    const rejected = cohort.filter((c) => !c.accepted);
    accepted.forEach((acc) => {
      const higherRejected = rejected.filter((rej) => rej.skorAkhir > acc.skorAkhir);
      if (higherRejected.length > 0) {
        inversionsCount += higherRejected.length;
      }
    });
  });

  // S2: Porsi pengecualian vs batas pra-seleksi
  const exceptionCount = group.filter((p) => p.exceptionCategory !== '-').length;
  const exceptionCap = Math.max(2, Math.round((group.length * ptn.batasPengecualianPersen) / 100));
  const exceptionRatio = exceptionCap > 0 ? exceptionCount / exceptionCap : 0;

  // S3: Anomali log (perubahan setelah hash diumumkan)
  const postHashChangesCount =
    logs.filter((l) => l.ptnId === ptn.id && l.postHashAnomaly).length +
    group.filter((p) => p.postHashEdited).length;

  // S4: Laporan permintaan uang dari P4 (belum selesai)
  const moneyReportsCount = reports.filter(
    (r) => r.ptnId === ptn.id && r.category === 'Permintaan uang' && r.status !== 'Selesai'
  ).length;

  const s1Inversi = Math.min(100, inversionsCount * 16);
  const s2PorsiPengecualian = Math.min(100, Math.round(exceptionRatio * 68));
  const s3AnomaliLog = Math.min(100, postHashChangesCount * 35);
  const s4PermintaanUang = Math.min(100, moneyReportsCount * 24);

  const totalScore = Math.min(
    100,
    Math.round(s1Inversi * 0.3 + s2PorsiPengecualian * 0.2 + s3AnomaliLog * 0.25 + s4PermintaanUang * 0.25)
  );

  const level: RiskLevel = totalScore >= 60 ? 'Tinggi' : totalScore >= 30 ? 'Sedang' : 'Rendah';

  return {
    ptnId: ptn.id,
    ptnName: ptn.name,
    totalScore,
    level,
    s1Inversi,
    s2PorsiPengecualian,
    s3AnomaliLog,
    s4PermintaanUang,
    inversionsCount,
    exceptionCount,
    exceptionCap,
    postHashChangesCount,
    moneyReportsCount,
  };
}

export function exportCsv(filename: string, headers: string[], rows: Array<Array<string | number | boolean>>): void {
  const escapeCell = (cell: string | number | boolean) => {
    const str = String(cell ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const csvContent = [headers.map(escapeCell).join(','), ...rows.map((r) => r.map(escapeCell).join(','))].join('\n');
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
