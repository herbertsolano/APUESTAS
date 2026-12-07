// Modelo de Poisson para goles, córners, remates y tarjetas
import { DEFAULT_LEAGUE_GOALS, detailFor, sideFor, type Profile, type SideStats } from './stats';

export interface ModelInputs {
  lambdaHome: number;
  lambdaAway: number;
  cornersHome: number | null;
  cornersAway: number | null;
  shotsHome: number | null;
  shotsAway: number | null;
  sotHome: number | null;
  sotAway: number | null;
  yellowsTotal: number | null;
  foulsTotal: number | null;
}

export interface ModelOutput {
  pctHome: number;
  pctDraw: number;
  pctAway: number;
  over15: number;
  over25: number;
  over35: number;
  btts: number;
  topScores: { home: number; away: number; pct: number }[];
  cornersTotal: number | null;
  corners10: number | null;
  shotsTotal: number | null;
  yellows4: number | null;
  yellows5: number | null;
}

function pmf(k: number, lambda: number): number {
  if (lambda <= 0) return k === 0 ? 1 : 0;
  let p = Math.exp(-lambda);
  for (let i = 1; i <= k; i++) p *= lambda / i;
  return p;
}

// P(X >= k) en porcentaje (0-100)
export function atLeast(k: number, lambda: number): number {
  let cdf = 0;
  for (let i = 0; i < k; i++) cdf += pmf(i, lambda);
  return Math.max(0, Math.min(100, (1 - cdf) * 100));
}

// Redondeo que siempre suma 100 (método del mayor resto)
function roundTo100(values: number[]): number[] {
  const total = values.reduce((a, b) => a + b, 0) || 1;
  const raw = values.map((v) => (v / total) * 100);
  const floors = raw.map(Math.floor);
  let rest = 100 - floors.reduce((a, b) => a + b, 0);
  raw
    .map((v, i) => ({ i, r: v - floors[i] }))
    .sort((a, b) => b.r - a.r)
    .forEach(({ i }) => {
      if (rest > 0) {
        floors[i]++;
        rest--;
      }
    });
  return floors;
}

const mean2 = (a: number | null, b: number | null) =>
  a !== null && b !== null ? (a + b) / 2 : a ?? b ?? null;

// Ventaja de jugar en casa: reparto típico de goles local/visitante en el fútbol europeo
const HOME_FACTOR = 1.12;
const AWAY_FACTOR = 0.88;

// Fuerza relativa (1 = media de su liga), suavizada hacia 1 cuando hay pocos partidos
function strength(value: number | null, n: number, reference: number): number {
  if (value === null || n === 0 || reference <= 0) return 1;
  const k = n / (n + 4);
  return k * (value / reference) + (1 - k);
}

// Goles esperados (modelo multiplicativo tipo Maher / Dixon-Coles):
// ataque del equipo × defensa del rival × media de goles de la liga en esa condición
function expectedGoals(attacker: SideStats, attackerLeague: number, defender: SideStats, defenderLeague: number, homeSide: boolean) {
  const f = homeSide ? HOME_FACTOR : AWAY_FACTOR;
  const attack = strength(attacker.gf, attacker.n, attackerLeague * f);
  const defense = strength(defender.ga, defender.n, defenderLeague * f);
  const base = ((attackerLeague + defenderLeague) / 2) * f;
  return attack * defense * base;
}

// Nivel relativo de cada liga (1 = Premier League), aproximado a partir del coeficiente UEFA.
// Solo importa cuando se enfrentan equipos de ligas distintas (Champions, Europa League).
const LEAGUE_QUALITY: Record<string, number> = {
  'eng.1': 1.0,
  'esp.1': 0.96,
  'ita.1': 0.93,
  'ger.1': 0.92,
  'fra.1': 0.86,
  'por.1': 0.78,
  'ned.1': 0.76,
  'tur.1': 0.7,
  'sco.1': 0.66,
  'bra.1': 0.8,
  'arg.1': 0.74,
  'mex.1': 0.68,
  'usa.1': 0.66,
  'crc.1': 0.5,
  'ksa.1': 0.72,
  'jpn.1': 0.7,
  'chn.1': 0.6,
  'aus.1': 0.6,
  'tha.1': 0.55,
  'ind.1': 0.45,
  'mys.1': 0.48,
  'idn.1': 0.45,
  'sgp.1': 0.4
};
const DEFAULT_QUALITY = 0.7;

function quality(p: Profile): number {
  return LEAGUE_QUALITY[p.data.team.slug || ''] ?? DEFAULT_QUALITY;
}

// Entradas del modelo a partir de los perfiles reales de ambos equipos
export function inputsFromProfiles(home: Profile, away: Profile): ModelInputs {
  const hs = sideFor(home, true);
  const as = sideFor(away, false);
  const hd = detailFor(home, true);
  const ad = detailFor(away, false);
  const hl = home.data.team.leagueGoalsAvg ?? DEFAULT_LEAGUE_GOALS;
  const al = away.data.team.leagueGoalsAvg ?? DEFAULT_LEAGUE_GOALS;
  // Ajuste por nivel de liga: un equipo que domina una liga más débil rinde menos ante uno de una más fuerte
  const qRatio = quality(home) / quality(away);
  const lambdaHome = expectedGoals(hs, hl, as, al, true) * qRatio;
  const lambdaAway = expectedGoals(as, al, hs, hl, false) / qRatio;
  const totalYellowsHome = hd.yellowsFor !== null && hd.yellowsAgainst !== null ? hd.yellowsFor + hd.yellowsAgainst : null;
  const totalYellowsAway = ad.yellowsFor !== null && ad.yellowsAgainst !== null ? ad.yellowsFor + ad.yellowsAgainst : null;
  return {
    lambdaHome: Number(lambdaHome.toFixed(2)),
    lambdaAway: Number(lambdaAway.toFixed(2)),
    cornersHome: mean2(hd.cornersFor, ad.cornersAgainst),
    cornersAway: mean2(ad.cornersFor, hd.cornersAgainst),
    shotsHome: mean2(hd.shotsFor, ad.shotsAgainst),
    shotsAway: mean2(ad.shotsFor, hd.shotsAgainst),
    sotHome: hd.sotFor,
    sotAway: ad.sotFor,
    yellowsTotal: mean2(totalYellowsHome, totalYellowsAway),
    foulsTotal: hd.fouls !== null && ad.fouls !== null ? hd.fouls + ad.fouls : null
  };
}

export function runModel(i: ModelInputs): ModelOutput {
  let pH = 0;
  let pD = 0;
  let pA = 0;
  let o15 = 0;
  let o25 = 0;
  let o35 = 0;
  let btts = 0;
  const scores: { home: number; away: number; pct: number }[] = [];
  for (let h = 0; h <= 10; h++) {
    for (let a = 0; a <= 10; a++) {
      const p = pmf(h, i.lambdaHome) * pmf(a, i.lambdaAway);
      if (h > a) pH += p;
      else if (h === a) pD += p;
      else pA += p;
      if (h + a >= 2) o15 += p;
      if (h + a >= 3) o25 += p;
      if (h + a >= 4) o35 += p;
      if (h > 0 && a > 0) btts += p;
      scores.push({ home: h, away: a, pct: p * 100 });
    }
  }
  const [pctHome, pctDraw, pctAway] = roundTo100([pH, pD, pA]);
  const corners = i.cornersHome !== null && i.cornersAway !== null ? i.cornersHome + i.cornersAway : null;
  const shots = i.shotsHome !== null && i.shotsAway !== null ? i.shotsHome + i.shotsAway : null;
  return {
    pctHome,
    pctDraw,
    pctAway,
    over15: o15 * 100,
    over25: o25 * 100,
    over35: o35 * 100,
    btts: btts * 100,
    topScores: scores.sort((a, b) => b.pct - a.pct).slice(0, 3),
    cornersTotal: corners,
    corners10: corners !== null ? atLeast(10, corners) : null,
    shotsTotal: shots,
    yellows4: i.yellowsTotal !== null ? atLeast(4, i.yellowsTotal) : null,
    yellows5: i.yellowsTotal !== null ? atLeast(5, i.yellowsTotal) : null
  };
}
