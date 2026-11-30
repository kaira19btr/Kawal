import React, { useState } from 'react';
import { X, Download, ShieldAlert, Search, KeyRound } from 'lucide-react';
import { DecisionLog } from '../types';
import { exportCsv } from '../lib/utils';

interface AuditLogModalProps {
  open: boolean;
  logs: DecisionLog[];
  onClose: () => void;
}

export const AuditLogModal: React.FC<AuditLogModalProps> = ({ open, logs, onClose }) => {
  const [search, setSearch] = useState('');
  const [onlyAnomaly, setOnlyAnomaly] = useState(false);

  if (!open) return null;

  const filtered = logs.filter((l) => {
    if (onlyAnomaly && !l.postHashAnomaly) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      l.actor.toLowerCase().includes(q) ||
      l.ptnName.toLowerCase().includes(q) ||
      l.action.toLowerCase().includes(q) ||
      l.detail.toLowerCase().includes(q)
    );
  });

  const handleExport = () => {
    exportCsv(
      'kawal-log-keputusan.csv',
      ['ID', 'Waktu', 'Pelaku', 'Peran', 'PTN', 'Aksi', 'Detail', 'Autentikasi', 'Anomali Pasca-Hash'],
      filtered.map((l) => [
        l.id,
        l.timestamp,
        l.actor,
        l.actorRole,
        l.ptnName,
        l.action,
        l.detail,
        l.authMethod,
        l.postHashAnomaly ? 'YA' : 'TIDAK',
      ])
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[88vh] w-full max-w-4xl flex-col rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Pilar 1 · Akun Pribadi, 2FA, & Jejak Kronologis
            </p>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Log Keputusan & Perubahan Sistem ({filtered.length})
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Download className="h-3.5 w-3.5" />
              Ekspor CSV
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup log"
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-6 py-3 dark:border-slate-800">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter pelaku, PTN, aksi..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/30 dark:text-rose-200">
            <input
              type="checkbox"
              checked={onlyAnomaly}
              onChange={(e) => setOnlyAnomaly(e.target.checked)}
              className="rounded"
            />
            Hanya Anomali Pasca-Hash
          </label>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-2.5">
            {filtered.map((log) => (
              <div
                key={log.id}
                className={`rounded-xl border p-3.5 text-xs ${
                  log.postHashAnomaly
                    ? 'border-rose-300 bg-rose-50/80 dark:border-rose-500/40 dark:bg-rose-950/30'
                    : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-800/50'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      {log.id}
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">{log.action}</span>
                    {log.postHashAnomaly && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white">
                        <ShieldAlert className="h-3 w-3" />
                        Perubahan Setelah Hash
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {log.timestamp}
                  </span>
                </div>
                <p className="mt-1.5 text-slate-700 dark:text-slate-300">{log.detail}</p>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                  <span>
                    <strong>Pelaku:</strong> {log.actor}
                  </span>
                  <span>·</span>
                  <span>
                    <strong>PTN:</strong> {log.ptnName}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                    <KeyRound className="h-3 w-3" />
                    {log.authMethod}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
