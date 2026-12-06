import React from 'react';
import type { Match, Team } from '../lib/espn';
import type { Profile } from '../lib/stats';
import { fmtDate } from '../lib/format';
import { FormDots, NoData } from './ui';

export default function History({ teams }: { teams: { team: Team; profile: Profile; tag: string }[] }) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {teams.map(({ team, profile, tag }) => (
        <div key={team.id} className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-black text-white">
                {team.name} · <span className="text-slate-400 font-semibold">{tag}</span>
              </h3>
              <p className="text-[11px] text-slate-400">
                {team.league || 'Competición internacional'} · Local ({profile.home.record}) · Visita ({profile.away.record})
              </p>
            </div>
            <FormDots form={profile.form} />
          </div>
          {profile.data.results.length === 0 ? (
            <NoData>Todavía no hay resultados de esta temporada.</NoData>
          ) : (
            <div className="space-y-2">
              {profile.data.results.slice(0, 10).map((m) => (
                <Row key={m.id} m={m} team={team} />
              ))}
            </div>
          )}
        </div>
      ))}
    </section>
  );
}

function Row({ m, team }: { m: Match; team: Team }) {
  const outcome = (m.myGoals ?? 0) > (m.rivGoals ?? 0) ? 'G' : m.myGoals === m.rivGoals ? 'E' : 'P';
  const homeName = m.isHome ? team.name : m.opponent;
  const awayName = m.isHome ? m.opponent : team.name;
  const hg = m.isHome ? m.myGoals : m.rivGoals;
  const ag = m.isHome ? m.rivGoals : m.myGoals;
  return (
    <div className="bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2.5 flex items-center justify-between gap-3">
      <div className="min-w-0 space-y-0.5">
        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <span
            className={`px-1.5 py-0.5 rounded font-black uppercase ${
              m.isHome ? 'bg-emerald-500/15 text-emerald-300' : 'bg-sky-500/15 text-sky-300'
            }`}
          >
            {m.isHome ? 'Local' : 'Visita'}
          </span>
          <span className="text-slate-400">{fmtDate(m.date)}</span>
          <span className="text-slate-500 truncate">{m.competition}</span>
        </div>
        <div className="text-sm font-bold text-white truncate">
          {homeName} <span className="text-emerald-300">{hg} - {ag}</span> {awayName}
        </div>
        {m.mine && (
          <div className="text-[11px] text-slate-400">
            Remates {m.mine.shots ?? '—'} · Córners {m.mine.corners ?? '—'} · Amarillas {m.mine.yellows ?? '—'}
            {m.mine.possession !== null ? ` · Posesión ${Math.round(m.mine.possession)}%` : ''}
          </div>
        )}
      </div>
      <span
        className={`w-7 h-7 rounded-full text-xs font-black flex items-center justify-center flex-shrink-0 ${
          outcome === 'G' ? 'bg-emerald-500 text-slate-950' : outcome === 'E' ? 'bg-amber-400 text-slate-950' : 'bg-rose-500 text-white'
        }`}
      >
        {outcome}
      </span>
    </div>
  );
}
