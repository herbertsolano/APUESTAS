import React from 'react';
import type { Odds, Team } from '../lib/espn';
import { atLeast, type ModelInputs, type ModelOutput } from '../lib/model';
import { fmtNum, fmtPct } from '../lib/format';
import { Card, Gauge, NoData } from './ui';

interface Props {
  home: Team;
  away: Team;
  inputs: ModelInputs;
  model: ModelOutput;
  odds: Odds | null;
  oddsLoading: boolean;
  hypothetical: boolean;
  detailMatches: { home: number; away: number };
}

export default function Prediction({ home, away, inputs, model, odds, oddsLoading, hypothetical, detailMatches }: Props) {
  const noDetail = detailMatches.home === 0 && detailMatches.away === 0;
  const detailNote = noDetail
    ? 'ESPN no publica estadísticas detalladas de esta competición.'
    : `Promedios reales de los últimos partidos con estadísticas (${home.short}: ${detailMatches.home}, ${away.short}: ${detailMatches.away}).`;

  return (
    <>
      {/* Probabilidad 1X2 */}
      <Card title="Probabilidad de resultado" right="Modelo de Poisson con goles reales">
        <div className="grid grid-cols-3 items-end gap-2">
          <div>
            <div className="text-xs sm:text-sm font-bold text-white truncate">{home.name}</div>
            <div className="text-xl sm:text-2xl font-black text-emerald-400">{model.pctHome} %</div>
          </div>
          <div className="text-center">
            <div className="text-xs sm:text-sm font-semibold text-slate-400">Empate</div>
            <div className="text-xl sm:text-2xl font-black text-slate-300">{model.pctDraw} %</div>
          </div>
          <div className="text-right">
            <div className="text-xs sm:text-sm font-bold text-white truncate">{away.name}</div>
            <div className="text-xl sm:text-2xl font-black text-sky-400">{model.pctAway} %</div>
          </div>
        </div>
        <div className="w-full h-3.5 rounded-full overflow-hidden flex bg-slate-950 gap-1">
          <div style={{ width: `${model.pctHome}%` }} className="bg-emerald-500 h-full rounded-l-full transition-all duration-500" />
          <div style={{ width: `${model.pctDraw}%` }} className="bg-slate-600 h-full transition-all duration-500" />
          <div style={{ width: `${model.pctAway}%` }} className="bg-sky-600 h-full rounded-r-full transition-all duration-500" />
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          Marcadores más probables:
          {model.topScores.map((s) => (
            <span key={`${s.home}-${s.away}`} className="px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 font-bold">
              {s.home}-{s.away} <span className="text-slate-400 font-normal">({fmtPct(s.pct)})</span>
            </span>
          ))}
        </div>
      </Card>

      {/* Goles */}
      <Card
        title="Goles"
        right={
          <>
            Goles esperados: <strong className="text-emerald-400">{inputs.lambdaHome.toFixed(2)}</strong> ·{' '}
            <strong className="text-sky-400">{inputs.lambdaAway.toFixed(2)}</strong>
          </>
        }
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Gauge percentage={model.over15} label="2 o más goles" sublabel="Más de 1.5" />
          <Gauge percentage={model.over25} label="3 o más goles" sublabel="Más de 2.5" />
          <Gauge percentage={model.over35} label="4 o más goles" sublabel="Más de 3.5" />
          <Gauge percentage={model.btts} label="Marcan ambos" sublabel="Ambos anotan" />
        </div>
      </Card>

      {/* Cuotas vs modelo */}
      <OddsCard home={home} away={away} inputs={inputs} model={model} odds={odds} loading={oddsLoading} hypothetical={hypothetical} />

      {/* Remates */}
      <Card title="Remates" right={detailNote}>
        {inputs.shotsHome === null || inputs.shotsAway === null ? (
          <NoData>No hay datos de remates para estos equipos.</NoData>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs font-semibold text-slate-400">{home.name}</div>
                <div className="text-lg sm:text-xl font-black text-white">{fmtNum(inputs.shotsHome)} remates</div>
                <div className="text-xs text-slate-400">{fmtNum(inputs.sotHome)} a puerta (media propia)</div>
              </div>
              <div className="text-right">
                <div className="text-xs font-semibold text-slate-400">{away.name}</div>
                <div className="text-lg sm:text-xl font-black text-white">{fmtNum(inputs.shotsAway)} remates</div>
                <div className="text-xs text-slate-400">{fmtNum(inputs.sotAway)} a puerta (media propia)</div>
              </div>
            </div>
            <Highlight label="Remates totales esperados" value={`≈ ${fmtNum(model.shotsTotal, 0)}`} />
          </>
        )}
      </Card>

      {/* Córners */}
      <Card title="Córners" right={detailNote}>
        {model.cornersTotal === null ? (
          <NoData>No hay datos de córners para estos equipos.</NoData>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs font-semibold text-slate-400">{home.name}</div>
                <div className="text-lg sm:text-xl font-black text-white">{fmtNum(inputs.cornersHome)} esperados</div>
              </div>
              <div className="text-right">
                <div className="text-xs font-semibold text-slate-400">{away.name}</div>
                <div className="text-lg sm:text-xl font-black text-white">{fmtNum(inputs.cornersAway)} esperados</div>
              </div>
            </div>
            <Highlight
              label={`Probabilidad de 10 o más córners (total esperado ≈ ${fmtNum(model.cornersTotal)})`}
              value={fmtPct(model.corners10)}
            />
          </>
        )}
      </Card>

      {/* Disciplina */}
      <Card title="Disciplina" right={detailNote}>
        {model.yellows4 === null ? (
          <NoData>No hay datos de tarjetas para estos equipos.</NoData>
        ) : (
          <>
            <div className="space-y-2 text-xs sm:text-sm">
              <Line label="Faltas por partido (suma de medias)" value={`≈ ${fmtNum(inputs.foulsTotal, 0)}`} />
              <Line label="Amarillas esperadas en el partido" value={`≈ ${fmtNum(inputs.yellowsTotal)}`} />
              <Line label="Árbitro" value="ESPN no publica la designación" muted />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Highlight label="4 o más amarillas" value={fmtPct(model.yellows4)} amber />
              <Highlight label="5 o más amarillas" value={fmtPct(model.yellows5)} amber />
            </div>
          </>
        )}
      </Card>
    </>
  );
}

function Line({ label, value, muted = false }: { label: string; value: string; muted?: boolean }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="text-slate-400">{label}</span>
      <span className={muted ? 'text-slate-500' : 'font-extrabold text-white'}>{value}</span>
    </div>
  );
}

function Highlight({ label, value, amber = false }: { label: string; value: string; amber?: boolean }) {
  return (
    <div className="bg-slate-950/90 border border-slate-800/90 rounded-xl px-4 py-3 flex items-center justify-between gap-3">
      <span className="text-xs sm:text-sm text-slate-300">{label}</span>
      <span className={`text-lg sm:text-xl font-black flex-shrink-0 ${amber ? 'text-amber-400' : 'text-emerald-400'}`}>
        {value}
      </span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Cuotas reales de la casa de apuestas comparadas con el modelo
// ---------------------------------------------------------------------------
function OddsCard({
  home,
  away,
  inputs,
  model,
  odds,
  loading,
  hypothetical
}: {
  home: Team;
  away: Team;
  inputs: ModelInputs;
  model: ModelOutput;
  odds: Odds | null;
  loading: boolean;
  hypothetical: boolean;
}) {
  if (hypothetical) {
    return (
      <Card title="Cuotas vs modelo">
        <NoData>Partido hipotético: no hay cuotas reales para este cruce.</NoData>
      </Card>
    );
  }
  if (loading) {
    return (
      <Card title="Cuotas vs modelo">
        <NoData>Cargando cuotas...</NoData>
      </Card>
    );
  }
  if (!odds) {
    return (
      <Card title="Cuotas vs modelo">
        <NoData>ESPN todavía no publica cuotas para este partido.</NoData>
      </Card>
    );
  }

  const line = odds.overUnderLine ?? 2.5;
  const overModel = atLeast(Math.floor(line) + 1, inputs.lambdaHome + inputs.lambdaAway);
  const groups = [
    [
      { label: `Gana ${home.name}`, model: model.pctHome, odd: odds.home },
      { label: 'Empate', model: model.pctDraw, odd: odds.draw },
      { label: `Gana ${away.name}`, model: model.pctAway, odd: odds.away }
    ],
    [
      { label: `Más de ${line} goles`, model: overModel, odd: odds.over },
      { label: `Menos de ${line} goles`, model: 100 - overModel, odd: odds.under }
    ]
  ];

  const rows = groups.flatMap((g) => {
    // Probabilidad implícita sin el margen de la casa (normalizada dentro del mercado)
    const sum = g.reduce((s, x) => s + (x.odd ? 1 / x.odd : 0), 0);
    const complete = g.every((x) => x.odd);
    return g
      .filter((x) => x.odd)
      .map((x) => {
        const implied = complete && sum > 0 ? (1 / (x.odd as number) / sum) * 100 : (1 / (x.odd as number)) * 100;
        return { ...x, implied, edge: x.model - implied };
      });
  });

  return (
    <Card title="Cuotas vs modelo" right={`Cuotas de ${odds.provider} vía ESPN`}>
      <div className="overflow-x-auto">
        <table className="w-full text-xs sm:text-sm">
          <thead>
            <tr className="text-slate-400 text-left">
              <th className="py-2 pr-2 font-semibold">Mercado</th>
              <th className="py-2 px-2 font-semibold text-right">Cuota</th>
              <th className="py-2 px-2 font-semibold text-right">Prob. casa</th>
              <th className="py-2 px-2 font-semibold text-right">Prob. modelo</th>
              <th className="py-2 pl-2 font-semibold text-right">Cuota justa</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const value = r.edge >= 8;
              return (
                <tr key={r.label} className="border-t border-slate-800">
                  <td className="py-2 pr-2 text-slate-200 font-semibold">
                    {r.label}
                    {value && (
                      <span className="ml-2 px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-black uppercase">
                        Posible valor
                      </span>
                    )}
                  </td>
                  <td className="py-2 px-2 text-right font-black text-white whitespace-nowrap">{r.odd?.toFixed(2)}</td>
                  <td className="py-2 px-2 text-right text-slate-300 whitespace-nowrap">{fmtPct(r.implied)}</td>
                  <td className={`py-2 px-2 text-right font-bold whitespace-nowrap ${value ? 'text-emerald-300' : 'text-slate-200'}`}>
                    {fmtPct(r.model)}
                  </td>
                  <td className="py-2 pl-2 text-right text-slate-300 whitespace-nowrap">
                    {r.model > 0 ? (100 / r.model).toFixed(2) : '—'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-slate-500">
        "Posible valor" = el modelo da al menos 8 puntos más de probabilidad que la casa. El modelo solo usa goles y no
        conoce lesiones, alineaciones ni motivación; úsalo como referencia, no como garantía. Apuesta con responsabilidad.
      </p>
    </Card>
  );
}
