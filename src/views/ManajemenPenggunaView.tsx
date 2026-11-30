import React, { useState } from 'react';
import { UserCog, KeyRound, RefreshCw, Plus, CheckCircle2 } from 'lucide-react';
import { AppModule, SystemOperator, UserRole } from '../types';
import { ModuleNarrativeBanner } from '../components/ModuleNarrativeBanner';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { ROLE_PROFILES } from '../data/mockData';

interface ManajemenPenggunaViewProps {
  operators: SystemOperator[];
  onToggle2FA: (id: string) => void;
  onToggleActive: (id: string) => void;
  onAddOperator: (payload: {
    name: string;
    email: string;
    role: UserRole;
    institution: string;
  }) => void;
  onNavigate: (m: AppModule) => void;
  onOpenMetricModal: (title: string, value: string, explanation: string, basis: string) => void;
}

export const ManajemenPenggunaView: React.FC<ManajemenPenggunaViewProps> = ({
  operators,
  onToggle2FA,
  onToggleActive,
  onAddOperator,
  onNavigate,
  onOpenMetricModal,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('panitia_ptn');
  const [institution, setInstitution] = useState('Universitas Cendekia Nusantara');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onAddOperator({
      name: `${name.trim()} (Fiktif)`,
      email: email.trim(),
      role,
      institution: institution.trim(),
    });
    setName('');
    setEmail('');
  };

  const twoFaCount = operators.filter((o) => o.twoFactorEnabled).length;

  return (
    <div className="space-y-6">
      <ModuleNarrativeBanner module="manajemen_pengguna" onNavigate={onNavigate} />

      <div className="grid gap-4 sm:grid-cols-3">
        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Akun Pribadi Operator (Tanpa Akun Bersama)',
              `${operators.length} Akun Terdaftar`,
              'Setiap penilai, penelaah pengecualian, hingga pejabat pengawas wajib memakai akun pribadi agar seluruh perubahan skor atau persetujuan pengecualian terikat pada individu yang dapat diaudit.',
              'Pilar 1 Kunci Diskresi KAWAL (Akun Pribadi & Log Perubahan)'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-teal-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-500/50"
        >
          <div className="text-xs font-bold text-slate-500">Total Akun Pribadi Terdaftar</div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums">
            <AnimatedCounter target={operators.length} suffix=" Akun" />
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            Tanpa akun bersama (shared account) · Klik detail
          </div>
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Kepatuhan Autentikasi Ganda (2FA)',
              `${twoFaCount}/${operators.length} Akun Aktif 2FA`,
              'Autentikasi ganda mencegah pengambilalihan akun panitia atau penelaah menjelang rapat penetapan kelulusan ketika risiko perubahan data tidak sah paling tinggi.',
              'Pilar 1 Kunci Diskresi & Standar Keamanan Akses RBAC'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500/50"
        >
          <div className="text-xs font-bold text-slate-500">Kepatuhan Autentikasi Ganda (2FA)</div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-emerald-700 dark:text-emerald-400">
            <AnimatedCounter target={twoFaCount} />/
            <AnimatedCounter target={operators.length} />
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            Pilar 1 mewajibkan akun pribadi + 2FA · Klik detail
          </div>
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenMetricModal(
              'Rotasi Acak Penelaah Pengecualian',
              'Aktif Setiap Siklus',
              'Komposisi penelaah berkas pengecualian dirotasi secara acak berkala sehingga tidak ada tim tetap yang dapat dinegosiasikan atau ditekan untuk meloloskan pengecualian di luar batas kuota.',
              'Fišar dkk. (2021) · Rujukan Bukti Pilar 1 Policy Brief KAWAL'
            )
          }
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/50"
        >
          <div className="text-xs font-bold text-slate-500">Kebijakan Rotasi Penelaah</div>
          <div className="mt-1 text-base font-extrabold text-indigo-700 dark:text-indigo-300">
            Rotasi Acak Berkala
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            Menurunkan risiko kolusi tim tetap (Fišar dkk., 2021) · Klik detail
          </div>
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-8">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
            <UserCog className="h-4 w-4 text-indigo-600" />
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Direktori Akun RBAC &amp; Status Autentikasi Ganda
            </h3>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800">
                  <th className="py-2.5 pr-3">Pejabat / Aktor</th>
                  <th className="px-3 py-2.5">Peran &amp; Instansi</th>
                  <th className="px-3 py-2.5">Grup Rotasi</th>
                  <th className="px-3 py-2.5">2FA</th>
                  <th className="pl-3 py-2.5 text-right">Status Akun</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {operators.map((op) => (
                  <tr key={op.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3 pr-3">
                      <div className="font-bold text-slate-900 dark:text-white">{op.name}</div>
                      <div className="font-mono text-[11px] text-slate-500">{op.email}</div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="font-semibold">
                        {ROLE_PROFILES.find((r) => r.role === op.role)?.title || op.role}
                      </div>
                      <div className="text-[11px] text-slate-500">{op.institution}</div>
                    </td>
                    <td className="px-3 py-3">
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-300">
                        <RefreshCw className="h-3 w-3 text-teal-600" />
                        {op.rotationGroup}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <button
                        type="button"
                        onClick={() => onToggle2FA(op.id)}
                        className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold ${
                          op.twoFactorEnabled
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                        }`}
                      >
                        <KeyRound className="h-3 w-3" />
                        {op.twoFactorEnabled ? '2FA Aktif' : 'Non-2FA'}
                      </button>
                    </td>
                    <td className="pl-3 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onToggleActive(op.id)}
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                          op.active
                            ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-300'
                            : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {op.active && <CheckCircle2 className="h-3 w-3" />}
                        {op.active ? 'Aktif' : 'Nonaktif'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            Tambah Akun Operator Simulasi
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Setiap operator baru memperoleh akun pribadi dengan autentikasi ganda aktif.
          </p>

          <form onSubmit={handleCreate} className="mt-4 space-y-3 text-xs">
            <div>
              <label className="mb-1 block font-bold">Nama Operator</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Drs. Ahmad Fauzi"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="mb-1 block font-bold">Email Dinas / Kampus</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="operator@kawal.demo"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="mb-1 block font-bold">Peran RBAC</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              >
                {ROLE_PROFILES.map((rp) => (
                  <option key={rp.role} value={rp.role}>
                    {rp.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block font-bold">Instansi</label>
              <input
                type="text"
                required
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#101d3b] px-4 py-2.5 font-bold text-white hover:bg-[#1a3164] dark:bg-teal-600"
            >
              <Plus className="h-4 w-4" />
              Daftarkan Akun Pribadi
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
