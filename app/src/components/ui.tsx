import React, { useState } from 'react';
import type { Team } from '../lib/espn';
import type { Outcome } from '../lib/stats';

export function Card({
  title,
  right,
  children,
  className = ''
}: {
  title?: React.ReactNode;
  right?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`bg-[#111827]/95 border border-slate-800/90 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl ${className}`}
    >
      {(title || right) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {title && (
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">{title}</h3>
          )}
          {right && <div className="text-xs text-slate-400">{right}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

// Escudo del equipo; si la imagen no carga, muestra la abreviatura
export function TeamBadge({ team, size = 'md' }: { team: Pick<Team, 'logo' | 'short' | 'name'> | null; size?: 'sm' | 'md' }) {
  const [failed, setFailed] = useState(false);
  const box = size === 'sm' ? 'w-7 h-7 rounded-lg text-[10px]' : 'w-12 h-12 rounded-2xl text-sm';
  if (team?.logo && !failed) {
    return (
      <img
        src={team.logo}
        alt=""
        className={`${box} object-contain bg-white/95 p-1 flex-shrink-0`}
        onError={() => setFailed(true)}
        loading="lazy"
      />
    );
  }
  return (
    <div className={`${box} flex items-center justify-center font-black text-white bg-slate-700 flex-shrink-0`}>
      {team?.short || '?'}
    </div>
  );
}

export function Gauge({ percentage, label, sublabel }: { percentage: number; label: string; sublabel: string }) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.max(0, Math.min(100, percentage));
  return (
    <div className="flex flex-col items-center justify-center bg-slate-950/80 border border-slate-800/90 rounded-2xl p-4">
      <div className="relative w-24 h-24">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={radius} stroke="#1E293B" strokeWidth="9" fill="none" />
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="#10B981"
            strokeWidth="9"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - (pct / 100) * circumference}
            className="transition-all duration-700"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-lg font-black text-white">
          {Math.round(pct)}%
        </div>
      </div>
      <div className="mt-2 text-sm font-bold text-white text-center">{label}</div>
      <div className="text-[11px] text-slate-400 text-center">{sublabel}</div>
    </div>
  );
}

// Fila comparativa con barra proporcional; "lowerIsBetter" para goles encajados, faltas, etc.
export function StatRow({
  label,
  left,
  right,
  digits = 2,
  lowerIsBetter = false,
  leftText,
  rightText
}: {
  label: string;
  left: number | null;
  right: number | null;
  digits?: number;
  lowerIsBetter?: boolean;
  leftText?: string;
  rightText?: string;
}) {
  const l = left ?? 0;
  const r = right ?? 0;
  const sum = l + r || 1;
  const pctL = left === null || right === null ? 50 : Math.min(88, Math.max(12, Math.round((l / sum) * 100)));
  const leftWins = left !== null && right !== null && (lowerIsBetter ? l < r : l > r);
  const rightWins = left !== null && right !== null && (lowerIsBetter ? r < l : r > l);
  const show = (v: number | null, t?: string) => t ?? (v === null ? '—' : v.toFixed(digits));
  return (
    <div className="bg-slate-950/75 border border-slate-800/80 rounded-xl p-3 space-y-2">
      <div className="grid grid-cols-12 items-center gap-2 text-xs">
        <div className={`col-span-3 font-black text-left ${leftWins ? 'text-emerald-300' : 'text-slate-200'}`}>
          {show(left, leftText)}
        </div>
        <div className="col-span-6 text-center text-slate-400 font-semibold">{label}</div>
        <div className={`col-span-3 font-black text-right ${rightWins ? 'text-sky-300' : 'text-slate-200'}`}>
          {show(right, rightText)}
        </div>
      </div>
      <div className="w-full h-2 rounded-full overflow-hidden flex bg-slate-900 p-0.5 gap-0.5">
        <div className="h-full bg-emerald-400 rounded-l-full transition-all duration-500" style={{ width: `${pctL}%` }} />
        <div className="h-full bg-sky-400 rounded-r-full transition-all duration-500" style={{ width: `${100 - pctL}%` }} />
      </div>
    </div>
  );
}

const OUTCOME_COLORS: Record<Outcome, string> = {
  G: 'bg-emerald-500 text-slate-950',
  E: 'bg-amber-400 text-slate-950',
  P: 'bg-rose-500 text-white'
};

export function OutcomeDot({ o, size = 'sm' }: { o: Outcome; size?: 'sm' | 'md' }) {
  const box = size === 'sm' ? 'w-5 h-5 text-[10px]' : 'w-7 h-7 text-xs';
  return (
    <span className={`${box} rounded-full font-black flex items-center justify-center flex-shrink-0 ${OUTCOME_COLORS[o]}`}>
      {o}
    </span>
  );
}

export function FormDots({ form }: { form: Outcome[] }) {
  if (!form.length) return <span className="text-[11px] text-slate-500">Sin partidos</span>;
  return (
    <span className="inline-flex gap-1" title="Últimos 5 partidos (más reciente a la izquierda)">
      {form.map((f, i) => (
        <OutcomeDot key={i} o={f} />
      ))}
    </span>
  );
}

export function NoData({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-xs text-slate-400 bg-slate-950/60 border border-slate-800 rounded-xl p-3">{children}</div>
  );
}
