// Perfil estadístico de un equipo calculado solo con datos reales
import type { Match, TeamData } from './espn';

export interface SideStats {
  n: number;
  gf: number | null; // goles a favor por partido (real)
  ga: number | null; // goles en contra por partido (real)
  w: number;
  d: number;
  l: number;
  record: string;
}

export interface DetailStats {
  n: number; // partidos con estadísticas detalladas
  shotsFor: number | null;
  shotsAgainst: number | null;
  sotFor: number | null;
  cornersFor: number | null;
  cornersAgainst: number | null;
  fouls: number | null;
  yellowsFor: number | null;
  yellowsAgainst: number | null;
  possession: number | null;
}

export interface Profile {
  data: TeamData;
  home: SideStats;
  away: SideStats;
  all: SideStats;
  detailHome: DetailStats;
  detailAway: DetailStats;
  detailAll: DetailStats;
  form: Outcome[]; // últimos 5, más reciente primero
}

export const DEFAULT_LEAGUE_GOALS = 1.35; // goles por equipo y partido si no se conoce la liga

const avg = (xs: (number | null | undefined)[]) => {
  const v = xs.filter((x): x is number => typeof x === 'number' && Number.isFinite(x));
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
};

function side(list: Match[]): SideStats {
  const n = list.length;
  const gfSum = list.reduce((s, m) => s + (m.myGoals ?? 0), 0);
  const gaSum = list.reduce((s, m) => s + (m.rivGoals ?? 0), 0);
  const w = list.filter((m) => (m.myGoals ?? 0) > (m.rivGoals ?? 0)).length;
  const d = list.filter((m) => m.myGoals === m.rivGoals).length;
  return {
    n,
    gf: n ? gfSum / n : null,
    ga: n ? gaSum / n : null,
    w,
    d,
    l: n - w - d,
    record: `${w}G - ${d}E - ${n - w - d}P`
  };
}

function detail(list: Match[]): DetailStats {
  const withStats = list.filter((m) => m.mine);
  return {
    n: withStats.length,
    shotsFor: avg(withStats.map((m) => m.mine?.shots)),
    shotsAgainst: avg(withStats.map((m) => m.theirs?.shots)),
    sotFor: avg(withStats.map((m) => m.mine?.shotsOnTarget)),
    cornersFor: avg(withStats.map((m) => m.mine?.corners)),
    cornersAgainst: avg(withStats.map((m) => m.theirs?.corners)),
    fouls: avg(withStats.map((m) => m.mine?.fouls)),
    yellowsFor: avg(withStats.map((m) => m.mine?.yellows)),
    yellowsAgainst: avg(withStats.map((m) => m.theirs?.yellows)),
    possession: avg(withStats.map((m) => m.mine?.possession))
  };
}

export type Outcome = 'G' | 'E' | 'P';

export const outcome = (m: Match): Outcome =>
  (m.myGoals ?? 0) > (m.rivGoals ?? 0) ? 'G' : m.myGoals === m.rivGoals ? 'E' : 'P';

export function buildProfile(data: TeamData): Profile {
  // Goles: resultados de la temporada actual (máx. 20 últimos partidos)
  const recent = data.results.slice(0, 20);
  return {
    data,
    home: side(recent.filter((m) => m.isHome)),
    away: side(recent.filter((m) => !m.isHome)),
    all: side(recent),
    detailHome: detail(recent.filter((m) => m.isHome)),
    detailAway: detail(recent.filter((m) => !m.isHome)),
    detailAll: detail(recent),
    form: recent.slice(0, 5).map(outcome)
  };
}

// Estadísticas detalladas de una condición (local/visitante); si hay pocas, usa todas
export function detailFor(p: Profile, isHome: boolean): DetailStats {
  const d = isHome ? p.detailHome : p.detailAway;
  return d.n >= 3 ? d : p.detailAll;
}

export function sideFor(p: Profile, isHome: boolean): SideStats {
  return isHome ? p.home : p.away;
}
