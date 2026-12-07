// Acceso a la API pública de ESPN (gratis, sin token, accesible desde el navegador)

const SITE = 'https://site.api.espn.com/apis/site/v2/sports/soccer';
const STANDINGS = 'https://site.api.espn.com/apis/v2/sports/soccer';

export const LEAGUES = [
  { slug: 'eng.1', name: 'Premier League' },
  { slug: 'esp.1', name: 'LaLiga' },
  { slug: 'ger.1', name: 'Bundesliga' },
  { slug: 'ita.1', name: 'Serie A' },
  { slug: 'fra.1', name: 'Ligue 1' },
  { slug: 'por.1', name: 'Primeira Liga' },
  { slug: 'ned.1', name: 'Eredivisie' },
  { slug: 'sco.1', name: 'Scottish Premiership' },
  { slug: 'tur.1', name: 'Süper Lig' },
  { slug: 'arg.1', name: 'Liga Argentina' },
  { slug: 'bra.1', name: 'Brasileirão' },
  { slug: 'mex.1', name: 'Liga MX' },
  { slug: 'usa.1', name: 'MLS' },
  { slug: 'crc.1', name: 'Primera División CR' },
  { slug: 'ksa.1', name: 'Saudi Pro League' },
  { slug: 'jpn.1', name: 'J1 League' },
  { slug: 'chn.1', name: 'Superliga China' },
  { slug: 'aus.1', name: 'A-League' },
  { slug: 'tha.1', name: 'Thai League 1' },
  { slug: 'ind.1', name: 'Indian Super League' },
  { slug: 'mys.1', name: 'Superliga Malasia' },
  { slug: 'idn.1', name: 'Superliga Indonesia' },
  { slug: 'sgp.1', name: 'Premier League Singapur' }
];
export const CUPS = [
  { slug: 'uefa.champions', name: 'Champions League' },
  { slug: 'uefa.europa', name: 'Europa League' },
  { slug: 'afc.champions', name: 'AFC Champions League Elite' },
  { slug: 'afc.cup', name: 'AFC Champions League Two' }
];

export interface Team {
  id: string;
  name: string;
  short: string;
  logo: string | null;
  slug: string | null; // liga nacional
  league: string | null;
  cups: string[];
  rank: number | null;
  points: number | null;
  played: number | null;
  leagueGoalsAvg: number | null; // goles por equipo y partido en su liga
}

export interface MatchStats {
  shots: number | null;
  shotsOnTarget: number | null;
  corners: number | null;
  fouls: number | null;
  yellows: number | null;
  reds: number | null;
  possession: number | null;
}

export interface Match {
  id: string;
  slug: string;
  date: Date;
  completed: boolean;
  isHome: boolean;
  opponent: string;
  opponentId: string;
  myGoals: number | null;
  rivGoals: number | null;
  venue: string | null;
  competition: string;
  // Estadísticas del partido (solo partidos terminados con detalle descargado)
  mine?: MatchStats | null;
  theirs?: MatchStats | null;
}

export interface TeamData {
  team: Team;
  upcoming: Match[];
  results: Match[]; // más recientes primero
  loadedAt: number;
}

// ---------------------------------------------------------------------------
// Peticiones
// ---------------------------------------------------------------------------
async function getJson(url: string): Promise<any> {
  let lastErr: unknown = null;
  // Un reintento con parámetro distinto: la caché de ESPN a veces responde sin cabecera CORS
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const sep = url.includes('?') ? '&' : '?';
      const res = await fetch(attempt === 0 ? url : `${url}${sep}_=${Date.now()}`);
      if (!res.ok) throw new Error(`ESPN respondió ${res.status}`);
      return await res.json();
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error('No se pudo conectar con ESPN');
}

function readCache<T>(key: string, maxAgeMs: number): T | null {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || 'null');
    if (raw && Date.now() - raw.savedAt < maxAgeMs) return raw.value as T;
  } catch {
    // caché corrupta o no disponible
  }
  return null;
}

function writeCache(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify({ savedAt: Date.now(), value }));
  } catch {
    // sin espacio o modo privado
  }
}

// ---------------------------------------------------------------------------
// Índice de equipos (a partir de las clasificaciones, que son fiables desde el navegador)
// ---------------------------------------------------------------------------
const INDEX_KEY = 'radar_espn_index_v5';
let indexPromise: Promise<Team[]> | null = null;

function statValue(entry: any, name: string): number | null {
  const s = (entry?.stats || []).find((x: any) => x.name === name || x.type === name);
  return s && s.value !== undefined ? Number(s.value) : null;
}

export function loadTeamIndex(force = false): Promise<Team[]> {
  if (indexPromise && !force) return indexPromise;
  indexPromise = (async () => {
    if (!force) {
      const cached = readCache<Team[]>(INDEX_KEY, 12 * 60 * 60 * 1000);
      if (cached?.length) return cached;
    }
    const all = [...LEAGUES, ...CUPS];
    const responses = await Promise.allSettled(all.map((l) => getJson(`${STANDINGS}/${l.slug}/standings`)));
    const teams: Team[] = [];
    // Goles y partidos por liga, para la media de goles por equipo y partido
    const totals: Record<string, { goals: number; games: number }> = {};
    responses.forEach((r, i) => {
      if (r.status !== 'fulfilled') return;
      const comp = all[i];
      const isLeague = LEAGUES.some((l) => l.slug === comp.slug);
      const groups = r.value?.children?.length ? r.value.children : [r.value];
      groups
        .flatMap((g: any) => g?.standings?.entries || [])
        .forEach((entry: any) => {
          const gf = statValue(entry, 'pointsFor');
          const gp = statValue(entry, 'gamesPlayed');
          if (gf !== null && gp) {
            totals[comp.slug] = totals[comp.slug] || { goals: 0, games: 0 };
            totals[comp.slug].goals += gf;
            totals[comp.slug].games += gp;
          }
          const t = entry.team;
          if (!t?.id) return;
          const id = String(t.id);
          let team = teams.find((x) => x.id === id);
          if (!team) {
            team = {
              id,
              name: t.displayName,
              short: t.abbreviation || t.displayName.slice(0, 3).toUpperCase(),
              logo: t.logos?.[0]?.href || null,
              slug: null,
              league: null,
              cups: [],
              rank: null,
              points: null,
              played: null,
              leagueGoalsAvg: null
            };
            teams.push(team);
          }
          if (isLeague && !team.slug) {
            team.slug = comp.slug;
            team.league = comp.name;
            team.rank = statValue(entry, 'rank');
            team.points = statValue(entry, 'points');
            team.played = statValue(entry, 'gamesPlayed');
          } else if (!isLeague && !team.cups.includes(comp.slug)) {
            team.cups.push(comp.slug);
          }
        });
    });
    teams.forEach((t) => {
      const tot = t.slug ? totals[t.slug] : null;
      t.leagueGoalsAvg = tot && tot.games >= 20 ? tot.goals / tot.games : null;
    });

    if (teams.length === 0) {
      indexPromise = null;
      throw new Error('No se pudo conectar con ESPN. Revisa tu conexión e inténtalo de nuevo.');
    }
    teams.sort((a, b) => a.name.localeCompare(b.name));
    writeCache(INDEX_KEY, teams);
    return teams;
  })();
  return indexPromise;
}

// ---------------------------------------------------------------------------
// Calendario y resultados de un equipo
// ---------------------------------------------------------------------------
function parseScore(c: any): number | null {
  const v = c?.score?.value ?? c?.score;
  if (v === undefined || v === null || v === '') return null;
  const n = Number(typeof v === 'object' ? v.value : v);
  return Number.isFinite(n) ? n : null;
}

function parseEvent(ev: any, slug: string, teamId: string): Match | null {
  const comp = ev.competitions?.[0];
  const comps = comp?.competitors || [];
  const me = comps.find((c: any) => String(c.team?.id) === teamId);
  const riv = comps.find((c: any) => String(c.team?.id) !== teamId);
  if (!me || !riv) return null;
  return {
    id: String(ev.id),
    slug,
    date: new Date(ev.date),
    completed: !!comp?.status?.type?.completed,
    isHome: me.homeAway === 'home',
    opponent: riv.team?.displayName || 'Rival',
    opponentId: String(riv.team?.id),
    myGoals: parseScore(me),
    rivGoals: parseScore(riv),
    venue: comp?.venue?.fullName || null,
    competition: compName(slug, ev.league?.name)
  };
}

function compName(slug: string, fallback?: string): string {
  return [...LEAGUES, ...CUPS].find((l) => l.slug === slug)?.name || fallback || slug;
}

const teamCache = new Map<string, TeamData>();

export async function loadTeamData(team: Team, force = false): Promise<TeamData> {
  const cached = teamCache.get(team.id);
  if (!force && cached && Date.now() - cached.loadedAt < 15 * 60 * 1000) return cached;

  const slugs = [team.slug, ...team.cups].filter(Boolean) as string[];
  const requests = slugs.flatMap((slug) => [
    getJson(`${SITE}/${slug}/teams/${team.id}/schedule?fixture=true`).then((d) => ({ slug, d })),
    getJson(`${SITE}/${slug}/teams/${team.id}/schedule`).then((d) => ({ slug, d }))
  ]);
  const responses = await Promise.allSettled(requests);
  if (responses.every((r) => r.status !== 'fulfilled')) {
    throw new Error(`ESPN no devolvió el calendario de ${team.name}`);
  }
  const byId = new Map<string, Match>();
  responses.forEach((r) => {
    if (r.status !== 'fulfilled') return;
    (r.value.d?.events || []).forEach((ev: any) => {
      const m = parseEvent(ev, r.value.slug, team.id);
      if (m && !byId.has(m.id)) byId.set(m.id, m);
    });
  });
  const all = [...byId.values()].sort((a, b) => a.date.getTime() - b.date.getTime());
  const results = all.filter((m) => m.completed && m.myGoals !== null && m.rivGoals !== null).reverse();
  const upcoming = all.filter((m) => !m.completed && m.date.getTime() > Date.now() - 3 * 60 * 60 * 1000);

  // Estadísticas detalladas de los últimos partidos (remates, córners, tarjetas...)
  await Promise.allSettled(results.slice(0, 8).map((m) => attachMatchStats(m, team.id)));

  const data = { team, upcoming, results, loadedAt: Date.now() };
  teamCache.set(team.id, data);
  return data;
}

// ---------------------------------------------------------------------------
// Detalle de partido: estadísticas, cuotas y cara a cara
// ---------------------------------------------------------------------------
const STATS_KEY = 'radar_match_stats_v1';

function readStatsStore(): Record<string, any> {
  try {
    return JSON.parse(localStorage.getItem(STATS_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveStatsStore(store: Record<string, any>) {
  const keys = Object.keys(store);
  // Guardar como máximo 400 partidos (los más recientes añadidos)
  if (keys.length > 400) keys.slice(0, keys.length - 400).forEach((k) => delete store[k]);
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(store));
  } catch {
    // sin espacio
  }
}

function parseTeamStats(list: any[]): MatchStats | null {
  if (!Array.isArray(list) || list.length === 0) return null;
  const get = (name: string) => {
    const s = list.find((x) => x.name === name);
    const n = s ? Number(s.displayValue ?? s.value) : NaN;
    return Number.isFinite(n) ? n : null;
  };
  const stats = {
    shots: get('totalShots'),
    shotsOnTarget: get('shotsOnTarget'),
    corners: get('wonCorners'),
    fouls: get('foulsCommitted'),
    yellows: get('yellowCards'),
    reds: get('redCards'),
    possession: get('possessionPct')
  };
  return Object.values(stats).some((v) => v !== null) ? stats : null;
}

async function attachMatchStats(m: Match, teamId: string) {
  const store = readStatsStore();
  let entry = store[m.id];
  if (!entry) {
    const d = await getJson(`${SITE}/${m.slug}/summary?event=${m.id}`);
    entry = {};
    (d?.boxscore?.teams || []).forEach((t: any) => {
      entry[String(t.team?.id)] = parseTeamStats(t.statistics);
    });
    store[m.id] = entry;
    saveStatsStore(store);
  }
  m.mine = entry[teamId] || null;
  m.theirs = entry[m.opponentId] || null;
}

export interface Odds {
  provider: string;
  home: number | null; // cuota decimal
  draw: number | null;
  away: number | null;
  overUnderLine: number | null;
  over: number | null;
  under: number | null;
}

export interface H2HGame {
  date: Date;
  home: string;
  away: string;
  homeGoals: number | null;
  awayGoals: number | null;
}

export interface MatchDetail {
  odds: Odds | null;
  h2h: H2HGame[];
}

// Convierte cuota americana (+310 / -125) a decimal (4.10 / 1.80)
export function americanToDecimal(v: any): number | null {
  const n = Number(String(v ?? '').replace('+', ''));
  if (!Number.isFinite(n) || n === 0) return null;
  return Number((n > 0 ? 1 + n / 100 : 1 + 100 / Math.abs(n)).toFixed(2));
}

export async function loadMatchDetail(slug: string, eventId: string): Promise<MatchDetail> {
  const d = await getJson(`${SITE}/${slug}/summary?event=${eventId}`);
  const header = d?.header?.competitions?.[0];
  const homeId = String((header?.competitors || []).find((c: any) => c.homeAway === 'home')?.team?.id || '');

  let odds: Odds | null = null;
  const o = (d?.odds || d?.pickcenter || [])[0];
  if (o) {
    const ml = o.moneyline;
    const homeIsHome = String(o.homeTeamOdds?.team?.id || homeId) === homeId;
    const homeML = ml?.home?.close?.odds ?? o.homeTeamOdds?.moneyLine;
    const awayML = ml?.away?.close?.odds ?? o.awayTeamOdds?.moneyLine;
    odds = {
      provider: o.provider?.name || 'Casa de apuestas',
      home: americanToDecimal(homeIsHome ? homeML : awayML),
      draw: americanToDecimal(ml?.draw?.close?.odds ?? o.drawOdds?.moneyLine),
      away: americanToDecimal(homeIsHome ? awayML : homeML),
      overUnderLine: o.overUnder !== undefined ? Number(o.overUnder) : null,
      over: americanToDecimal(o.total?.over?.close?.odds ?? o.overOdds),
      under: americanToDecimal(o.total?.under?.close?.odds ?? o.underOdds)
    };
    if (!odds.home && !odds.away && !odds.over) odds = null;
  }

  const series = (d?.seasonseries || []).find((s: any) => s.type === 'head-to-head') || (d?.seasonseries || [])[0];
  const h2h: H2HGame[] = (series?.events || [])
    .map((ev: any) => {
      const comps = ev.competitors || [];
      const h = comps.find((c: any) => c.homeAway === 'home');
      const a = comps.find((c: any) => c.homeAway === 'away');
      if (!h || !a) return null;
      const g = (c: any) => (c.score === undefined || c.score === '' ? null : Number(c.score));
      return {
        date: new Date(ev.date),
        home: h.team?.displayName || h.team?.abbreviation,
        away: a.team?.displayName || a.team?.abbreviation,
        homeGoals: g(h),
        awayGoals: g(a)
      };
    })
    .filter((x: H2HGame | null) => x && x.homeGoals !== null && x.date.getTime() < Date.now()) as H2HGame[];

  return { odds, h2h };
}
