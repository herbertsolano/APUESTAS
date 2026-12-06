import React from 'react';
import type { H2HGame, Team } from '../lib/espn';
import { detailFor, sideFor, type Profile } from '../lib/stats';
import { fmtDate } from '../lib/format';
import { Card, FormDots, NoData, StatRow, TeamBadge } from './ui';

interface Props {
  home: Team;
  away: Team;
  homeP: Profile;
  awayP: Profile;
  h2h: H2HGame[];
  h2hLoading: boolean;
  hypothetical: boolean;
}

export default function Comparison({ home, away, homeP, awayP, h2h, h2hLoading, hypothetical }: Props) {
  const hs = sideFor(homeP, true);
  const as = sideFor(awayP, false);
  const hd = detailFor(homeP, true);
  const ad = detailFor(awayP, false);
  return (
    <div className="space-y-6">
      <Card title="Cara a cara · cada equipo en su condición (local / visitante)">
        <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3 min-w-0">
            <TeamBadge team={home} />
            <div className="min-w-0">
              <div className="font-black text-white truncate">{home.name}</div>
              <div className="text-[11px] text-slate-400">
                Local · {home.rank ? `${home.rank}º · ` : ''}
                {home.points ?? '—'} pts
              </div>
              <FormDots form={homeP.form} />
            </div>
          </div>
          <span className="text-slate-500 font-black">VS</span>
          <div className="flex items-center gap-3 min-w-0 justify-end text-right">
            <div className="min-w-0">
              <div className="font-black text-white truncate">{away.name}</div>
              <div className="text-[11px] text-slate-400">
                Visitante · {away.rank ? `${away.rank}º · ` : ''}
                {away.points ?? '—'} pts
              </div>
              <FormDots form={awayP.form} />
            </div>
            <TeamBadge team={away} />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <StatRow label="Partidos en esta condición" left={hs.n} right={as.n} digits={0} />
          <StatRow label="Balance" left={hs.w} right={as.w} leftText={hs.record} rightText={as.record} />
          <StatRow label="Goles a favor / partido" left={hs.gf} right={as.gf} />
          <StatRow label="Goles en contra / partido" left={hs.ga} right={as.ga} lowerIsBetter />
          <StatRow label="Remates / partido" left={hd.shotsFor} right={ad.shotsFor} digits={1} />
          <StatRow label="Remates a puerta / partido" left={hd.sotFor} right={ad.sotFor} digits={1} />
          <StatRow label="Remates recibidos / partido" left={hd.shotsAgainst} right={ad.shotsAgainst} digits={1} lowerIsBetter />
          <StatRow label="Córners a favor / partido" left={hd.cornersFor} right={ad.cornersFor} digits={1} />
          <StatRow label="Córners concedidos / partido" left={hd.cornersAgainst} right={ad.cornersAgainst} digits={1} lowerIsBetter />
          <StatRow label="Posesión media (%)" left={hd.possession} right={ad.possession} digits={0} />
          <StatRow label="Faltas cometidas / partido" left={hd.fouls} right={ad.fouls} digits={1} lowerIsBetter />
          <StatRow label="Amarillas / partido" left={hd.yellowsFor} right={ad.yellowsFor} digits={1} lowerIsBetter />
        </div>
        <p className="text-[11px] text-slate-500">
          Goles y balance: temporada actual (hasta 20 partidos). Remates, córners, posesión, faltas y tarjetas: últimos
          partidos con estadísticas publicadas por ESPN. "—" = sin datos.
        </p>
      </Card>

      <Card title="Enfrentamientos directos">
        {hypothetical ? (
          <NoData>Partido hipotético: el historial directo solo se muestra para partidos programados.</NoData>
        ) : h2hLoading ? (
          <NoData>Cargando historial...</NoData>
        ) : h2h.length === 0 ? (
          <NoData>ESPN no tiene enfrentamientos previos entre estos equipos.</NoData>
        ) : (
          <div className="space-y-2">
            {h2h.map((g, i) => (
              <div
                key={i}
                className="flex flex-wrap items-center justify-between gap-2 bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2.5 text-sm"
              >
                <span className="text-xs text-slate-400">{fmtDate(g.date)}</span>
                <span className="font-bold text-white">
                  {g.home} <span className="text-emerald-300">{g.homeGoals} - {g.awayGoals}</span> {g.away}
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
