import React, { useState } from 'react';
import {
  Ban,
  Building2,
  CheckCircle2,
  CreditCard,
  GraduationCap,
  ShieldAlert,
  Sparkles,
  AlertTriangle,
} from 'lucide-react';
import { AppModule, BimbelPartner, UserRole } from '../types';
import { ModuleNarrativeBanner } from '../components/ModuleNarrativeBanner';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { QUIZ_QUESTIONS } from '../data/mockData';

interface LawanPerantaraViewProps {
  bimbelPartners: BimbelPartner[];
  currentRole: UserRole;
  onUpdatePartnerStatus: (id: string, status: BimbelPartner['status']) => void;
  onNavigate: (m: AppModule) => void;
  onToast: (msg: string, isError?: boolean) => void;
  onOpenMetricModal: (title: string, value: string, explanation: string, basis: string) => void;
}

export const LawanPerantaraView: React.FC<LawanPerantaraViewProps> = ({
  bimbelPartners,
  currentRole,
  onUpdatePartnerStatus,
  onNavigate,
  onToast,
  onOpenMetricModal,
}) => {
  const [vaCheckCode, setVaCheckCode] = useState('8810-2027-0101-UCN');
  const [vaResult, setVaResult] = useState<'valid' | 'invalid' | null>('valid');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const handleCheckVa = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = vaCheckCode.trim().toUpperCase();
    // Official PTN Virtual Account rule in simulation: starts with 8810- and ends with PTN code
    if (cleaned.startsWith('8810-') && cleaned.length >= 14) {
      setVaResult('valid');
      onToast('Akun Virtual terverifikasi resmi atas nama PTN.');
    } else {
      setVaResult('invalid');
      onToast('Peringatan: Rekening tidak sesuai kanal resmi PTN! Laporkan ke P4.', true);
    }
  };

  const canManagePartners =
    currentRole === 'kemdiktisaintek' ||
    currentRole === 'panitia_ptn' ||
    currentRole === 'inspektorat_jenderal';

  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = QUIZ_QUESTIONS.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-6">
      <ModuleNarrativeBanner module="lawan_perantara" onNavigate={onNavigate} />

      {/* Official anti-brokerage declaration banner */}
      <div className="rounded-2xl border border-emerald-300 bg-gradient-to-r from-[#101d3b] via-[#193366] to-[#125d62] p-6 text-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400/20 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-200">
              <Ban className="h-3.5 w-3.5" />
              Pernyataan Resmi Pengumuman &amp; Surat Kelulusan (P5)
            </div>
            <h2 className="mt-2 font-display text-2xl font-extrabold">
              Tidak Ada Jalur Berbayar. IPI Dipilih Setelah Lulus.
            </h2>
            <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-slate-200">
              Pembayaran biaya pendidikan hanya sah melalui <strong>Akun Virtual atas nama PTN</strong>. Bank mitra menandai pembayaran yang tidak sesuai tagihan resmi, dan setiap permintaan uang di luar kanal resmi harus dilaporkan ke Kanal P4.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('lapor_aman')}
            className="shrink-0 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-amber-300"
          >
            Laporkan Penawaran Calo →
          </button>
        </div>
      </div>

      {/* 2-col: Virtual Account Verifier & Kemendikdasmen / School Rule */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-teal-700 dark:text-teal-400">
            <CreditCard className="h-4 w-4" />
            <span className="text-xs font-extrabold uppercase tracking-wider">
              Verifikator Kanal Pembayaran Resmi PTN
            </span>
          </div>
          <h3 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
            Uji Kode Virtual Account &amp; Penanda Bank Mitra
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Akun virtual tidak menghentikan pembayaran tunai, tetapi membuat setiap permintaan di luar kanal resmi mudah dikenali sebagai tidak sah. (Format resmi uji coba diawali <code className="font-mono font-bold">8810-</code>).
          </p>

          <form onSubmit={handleCheckVa} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <input
              type="text"
              value={vaCheckCode}
              onChange={(e) => setVaCheckCode(e.target.value)}
              placeholder="Contoh resmi: 8810-2027-0101-UCN atau coba rekening pribadi..."
              className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs dark:border-slate-700 dark:bg-slate-800"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#101d3b] px-4 py-2 text-xs font-bold text-white hover:bg-[#1b3161] dark:bg-teal-600"
            >
              Verifikasi VA
            </button>
          </form>

          <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
            <button
              type="button"
              onClick={() => {
                setVaCheckCode('8810-2027-0101-UCN');
                setVaResult('valid');
              }}
              className="rounded-lg border border-slate-200 px-2.5 py-1 font-semibold hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              Contoh Sah (VA PTN)
            </button>
            <button
              type="button"
              onClick={() => {
                setVaCheckCode('BCA-0091283-PRIBADI');
                setVaResult('invalid');
              }}
              className="rounded-lg border border-rose-200 px-2.5 py-1 font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-500/30 dark:text-rose-300"
            >
              Contoh Tidak Sah (Rekening Pribadi)
            </button>
          </div>

          {vaResult === 'valid' && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-950/30 dark:text-emerald-200">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <div>
                <strong>Kanal Resmi PTN Terverifikasi:</strong> Tagihan atas nama PTN setelah pengumuman kelulusan dan pemilihan IPI selesai.
              </div>
            </div>
          )}
          {vaResult === 'invalid' && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-300 bg-rose-50 p-3 text-xs text-rose-900 dark:border-rose-500/30 dark:bg-rose-950/30 dark:text-rose-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <div>
                <strong>Tanda Bahaya Transaksi Ilegal:</strong> Rekening berada di luar kanal resmi PTN. Segera teruskan bukti ke Kanal Lapor Aman P4 sebelum pengumuman!
              </div>
            </div>
          )}
        </div>

        {/* Education & Kemendikdasmen Policy */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <GraduationCap className="h-4 w-4" />
            <span className="text-xs font-extrabold uppercase tracking-wider">
              Sekolah, Norma Deskriptif &amp; Alumni ke SMA
            </span>
          </div>
          <h3 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
            Keterlibatan Kemendikdasmen &amp; Modul "Kursi Kampus Bukan Komoditas"
          </h3>
          <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            <button
              type="button"
              onClick={() =>
                onOpenMetricModal(
                  'Larangan Percaloan Guru & Sekolah (Kemendikdasmen)',
                  'Wajib Lapor ke P4',
                  'Merujuk dugaan keterlibatan pengepul berprofesi guru dalam perkara 2026, Kemendikdasmen dan dinas pendidikan menegaskan percaloan sebagai pelanggaran disiplin dan kode etik serta mewajibkan sekolah meneruskan tawaran ke Kanal P4.',
                  'Pilar 5 Lawan Pasar Perantara Policy Brief KAWAL'
                )
              }
              className="block w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-800/50"
            >
              <strong>1. Larangan Percaloan Guru &amp; Sekolah:</strong> Merujuk dugaan keterlibatan pengepul berprofesi guru dalam perkara 2026, Kemendikdasmen dan dinas pendidikan menegaskan percaloan sebagai pelanggaran disiplin dan kode etik serta mewajibkan sekolah meneruskan setiap tawaran ke Kanal P4.
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenMetricModal(
                  'Pesan Norma Deskriptif — Kursi Kampus Bukan Komoditas',
                  'Norma Mayoritas Jujur',
                  'Merujuk Köbis dkk. (2019) & Erlich & Gans-Morse (2025), pesan menekankan bahwa sebagian besar orang tua menolak membayar dan setiap permintaan uang ditindak. Menyoroti maraknya korupsi tanpa konteks penindakan justru berisiko membuat praktik tersebut tampak wajar.',
                  'Pilar 5 Policy Brief KAWAL (hlm. 8–9)'
                )
              }
              className="block w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-800/50"
            >
              <strong>2. Pesan Norma Deskriptif (Köbis dkk., 2019; Erlich &amp; Gans-Morse, 2025):</strong> Modul <em>"Kursi Kampus Bukan Komoditas"</em> menekankan bahwa <strong>sebagian besar orang tua menolak membayar</strong> dan setiap permintaan uang ditindak. Pesan yang menonjolkan maraknya korupsi justru berisiko membuat praktik itu tampak wajar.
            </button>
          </div>
        </div>
      </div>

      {/* Voluntary Bimbel & Consultant Integrity Commitments */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800 sm:flex-row sm:items-center">
          <div>
            <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
              <Building2 className="h-4 w-4 text-teal-600" />
              Direktori Komitmen Integritas Mitra Bimbel &amp; Konsultan (Sukarela)
            </h3>
            <p className="text-xs text-slate-500">
              Sebagai insentif, anggota asosiasi yang menandatangani komitmen dicantumkan sebagai mitra informasi resmi di laman PTN; aduan diverifikasi sebelum status dicabut.
            </p>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800">
                <th className="py-3 pr-4">Lembaga (Fiktif)</th>
                <th className="px-3 py-3">Kota</th>
                <th className="px-3 py-3">Tanggal Pakta</th>
                <th className="px-3 py-3">Status Mitra</th>
                <th className="px-3 py-3">Catatan Verifikasi</th>
                {canManagePartners && <th className="pl-3 py-3 text-right">Aksi Verifikasi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {bimbelPartners.map((bp) => (
                <tr
                  key={bp.id}
                  onClick={() =>
                    onOpenMetricModal(
                      `Mitra Bimbel / Konsultan — ${bp.name}`,
                      bp.status,
                      `Kota: ${bp.city}. Tanggal pakta komitmen sukarela: ${bp.signedAt}. Catatan verifikasi: ${bp.notes}`,
                      'Pilar 5 Komitmen Integritas Mitra Bimbel Policy Brief KAWAL'
                    )
                  }
                  className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40"
                >
                  <td className="py-3 pr-4 font-bold text-slate-900 dark:text-white">{bp.name}</td>
                  <td className="px-3 py-3">{bp.city}</td>
                  <td className="px-3 py-3 font-mono">{bp.signedAt}</td>
                  <td className="px-3 py-3">
                    <span
                      className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-bold ${
                        bp.status === 'Mitra Informasi Resmi'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                          : bp.status === 'Dalam Verifikasi Aduan'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                          : 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                      }`}
                    >
                      {bp.status}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-slate-600 dark:text-slate-300">{bp.notes}</td>
                  {canManagePartners && (
                    <td className="pl-3 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                      <select
                        value={bp.status}
                        onChange={(e) =>
                          onUpdatePartnerStatus(bp.id, e.target.value as BimbelPartner['status'])
                        }
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold dark:border-slate-700 dark:bg-slate-800"
                      >
                        <option value="Mitra Informasi Resmi">Mitra Informasi Resmi</option>
                        <option value="Dalam Verifikasi Aduan">Dalam Verifikasi Aduan</option>
                        <option value="Dicabut">Dicabut (Setelah Verifikasi)</option>
                      </select>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive Module Quiz: Kursi Kampus Bukan Komoditas */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              <Sparkles className="h-3.5 w-3.5" />
              Kuis Interaktif Modul "Kursi Kampus Bukan Komoditas"
            </div>
            <h3 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
              Uji Pemahaman Norma &amp; Mekanisme Pencegahan
            </h3>
          </div>
          <span className="rounded-xl bg-slate-100 px-3 py-1 font-mono text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-amber-300">
            Skor: <AnimatedCounter target={correctCount} duration={500} />/
            <AnimatedCounter target={QUIZ_QUESTIONS.length} duration={500} /> (
            <AnimatedCounter target={answeredCount} duration={500} /> dijawab)
          </span>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {QUIZ_QUESTIONS.map((q, qIdx) => {
            const chosen = quizAnswers[q.id];
            const hasAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">
                    {qIdx + 1}. {q.question}
                  </div>
                  <div className="mt-3 space-y-2">
                    {q.options.map((opt, oIdx) => {
                      const selected = chosen === oIdx;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                          }
                          className={`w-full rounded-xl border p-2.5 text-left transition ${
                            selected
                              ? oIdx === q.correctIndex
                                ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                                : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200'
                              : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {hasAnswered && (
                  <div
                    className={`mt-3 rounded-lg p-2.5 text-[11px] leading-relaxed ${
                      isCorrect
                        ? 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                        : 'bg-amber-500/15 text-amber-900 dark:text-amber-200'
                    }`}
                  >
                    <strong>{isCorrect ? 'Tepat! ' : 'Penjelasan: '}</strong>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
