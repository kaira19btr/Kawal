import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Mail,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { KawalLogo } from '../components/KawalLogo';
import { KawalScenicBackdrop } from '../components/KawalScenicBackdrop';
import { GradientButton } from '../components/ui/gradient-button';
import { ROLE_PROFILES } from '../data/mockData';
import { UserRole } from '../types';
import { soundEffects } from '../utils/soundEffects';

interface LoginViewProps {
  onLoginSuccess: (role: UserRole) => void;
  onBackLanding: () => void;
  onOpenLogoPhilosophy: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  onLoginSuccess,
  onBackLanding,
  onOpenLogoPhilosophy,
}) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('panitia_ptn');
  const currentProfile = ROLE_PROFILES.find((r) => r.role === selectedRole) || ROLE_PROFILES[0];

  const [email, setEmail] = useState(currentProfile.email);
  const [pin, setPin] = useState(currentProfile.pin);
  const [error, setError] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const handleSelectRole = (role: UserRole) => {
    const prof = ROLE_PROFILES.find((r) => r.role === role);
    setSelectedRole(role);
    if (prof) {
      setEmail(prof.email);
      setPin(prof.pin);
    }
    setError('');
  };

  const triggerAuthFlow = (targetRole: UserRole) => {
    setError('');
    setIsAuthenticating(true);
    soundEffects.playLogin();
    setTimeout(() => {
      setIsAuthenticating(false);
      onLoginSuccess(targetRole);
    }, 1350);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Masukkan alamat email demo yang valid (contoh: panitia@kawal.demo).');
      return;
    }
    if (pin.trim() !== '1234') {
      setError('PIN simulasi tidak cocok. Gunakan PIN demo standar: 1234.');
      return;
    }
    triggerAuthFlow(selectedRole);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden p-4 sm:p-6">
      <KawalScenicBackdrop variant="login" />

      <div className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 shadow-2xl backdrop-blur-xl dark:border-white/20 dark:bg-slate-900/90 lg:grid-cols-12">
        {/* Left brand & context aside */}
        <div className="flex flex-col justify-between bg-gradient-to-br from-[#0e1b3a]/90 to-[#135c61]/85 p-7 text-white lg:col-span-5">
          <div>
            <button
              type="button"
              onClick={onBackLanding}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/20"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali ke Beranda
            </button>

            <div className="mt-7 flex flex-col items-start">
              <KawalLogo
                size="xl"
                variant="dark"
                isAuthenticating={isAuthenticating}
                onClick={onOpenLogoPhilosophy}
              />
              {isAuthenticating && (
                <div className="mt-3 inline-flex items-center gap-2 rounded-xl border border-cyan-300/40 bg-cyan-400/20 px-3.5 py-1.5 text-xs font-bold text-cyan-100 shadow-lg backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5 animate-spin text-amber-300" />
                  <span>Memindai Identitas 2FA &amp; Mengunci Sesi RBAC...</span>
                </div>
              )}
            </div>

            <h1 className="mt-5 font-display text-2xl font-extrabold leading-tight">
              Masuk ke Simulasi Siklus KAWAL
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-slate-200">
              Pilih salah satu dari enam aktor tata kelola untuk melihat sudut pandang data, hak akses menu RBAC, serta alur keterhubungan antar-pilar P1–P5 &amp; Pengunci.
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-white/15 bg-black/25 p-4 text-xs">
            <div className="flex items-center gap-2 font-bold text-amber-300">
              <ShieldCheck className="h-4 w-4" />
              Simulasi Lokal Tanpa Koneksi Eksternal
            </div>
            <p className="mt-1 text-[11px] text-slate-300">
              Seluruh kredensial bersifat fiktif untuk demonstrasi arsitektur. PIN demo untuk semua peran: <strong className="font-mono text-white">1234</strong>.
            </p>
          </div>
        </div>

        {/* Right form & role selector */}
        <div className="bg-white p-6 text-slate-900 dark:bg-slate-900 dark:text-slate-100 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-xl font-extrabold">Pilih Peran Simulasi (6 Aktor)</h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Klik kartu peran untuk mengisi formulir otomatis atau tekan langsung tombol <strong>Masuk Demo</strong>.
          </p>

          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {ROLE_PROFILES.map((rp) => {
              const active = rp.role === selectedRole;
              return (
                <div
                  key={rp.role}
                  className={`flex flex-col justify-between rounded-2xl border p-3 transition ${
                    active
                      ? 'border-amber-400 bg-amber-50/70 ring-1 ring-amber-400/60 dark:border-amber-400/70 dark:bg-amber-950/25'
                      : 'border-slate-200 bg-slate-50/70 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectRole(rp.role)}
                    className="text-left"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                        {rp.title}
                      </span>
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: rp.badgeColor }}
                      />
                    </div>
                    <div className="mt-0.5 truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {rp.institution}
                    </div>
                  </button>

                  <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-slate-200/70 pt-2 dark:border-slate-700/70">
                    <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                      {rp.email}
                    </span>
                    <button
                      type="button"
                      disabled={isAuthenticating}
                      onClick={() => {
                        handleSelectRole(rp.role);
                        triggerAuthFlow(rp.role);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#101d3b] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#1a3166] disabled:opacity-50 dark:bg-teal-600 dark:hover:bg-teal-500"
                    >
                      <UserCheck className="h-3 w-3" />
                      Masuk Demo
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active profile description */}
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center gap-1.5 font-bold text-teal-700 dark:text-teal-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Profil Aktif: {currentProfile.actorName} ({currentProfile.region})
            </div>
            <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
              {currentProfile.description}
            </p>
          </div>

          {/* Simulated email + PIN validation form */}
          <form onSubmit={handleFormSubmit} className="mt-4 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300"
                >
                  Email Akun Pribadi
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="login-pin"
                  className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300"
                >
                  PIN Autentikasi Ganda (Demo: 1234)
                </label>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    id="login-pin"
                    type="password"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 dark:border-rose-500/40 dark:bg-rose-950/40 dark:text-rose-300">
                {error}
              </div>
            )}

            <GradientButton type="submit" disabled={isAuthenticating} className="w-full">
              {isAuthenticating
                ? 'Mengautentikasi Peran & Memuat Modul...'
                : `Masuk sebagai ${currentProfile.title}`}
            </GradientButton>
          </form>
        </div>
      </div>
    </div>
  );
};
