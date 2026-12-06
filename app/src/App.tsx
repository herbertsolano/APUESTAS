import React, { useState, useEffect, useMemo, useCallback } from 'react';

// ============================================================================
// ICONOS SVG NATIVOS (COMPATIBLES AL 100% CON REACT 18.2.0 SIN CONFLICTOS $$typeof)
// ============================================================================
function IconBase({ children, className = 'w-4 h-4' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const RefreshCw = ({ className }) => (
  <IconBase className={className}>
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
    <path d="M8 16H3v5" />
  </IconBase>
);

const Settings = ({ className }) => (
  <IconBase className={className}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </IconBase>
);

const Sliders = ({ className }) => (
  <IconBase className={className}>
    <line x1="4" y1="21" x2="4" y2="14" />
    <line x1="4" y1="10" x2="4" y2="3" />
    <line x1="12" y1="21" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12" y2="3" />
    <line x1="20" y1="21" x2="20" y2="16" />
    <line x1="20" y1="12" x2="20" y2="3" />
    <line x1="1" y1="14" x2="7" y2="14" />
    <line x1="9" y1="8" x2="15" y2="8" />
    <line x1="17" y1="16" x2="23" y2="16" />
  </IconBase>
);

const RotateCcw = ({ className }) => (
  <IconBase className={className}>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </IconBase>
);

const BarChart3 = ({ className }) => (
  <IconBase className={className}>
    <path d="M3 3v18h18" />
    <path d="M18 17V9" />
    <path d="M13 17V5" />
    <path d="M8 17v-3" />
  </IconBase>
);

const Radio = ({ className }) => (
  <IconBase className={className}>
    <circle cx="12" cy="12" r="2" />
    <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14" />
  </IconBase>
);

const History = ({ className }) => (
  <IconBase className={className}>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
    <path d="M12 7v5l4 2" />
  </IconBase>
);

const Copy = ({ className }) => (
  <IconBase className={className}>
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </IconBase>
);

const Check = ({ className }) => (
  <IconBase className={className}>
    <polyline points="20 6 9 17 4 12" />
  </IconBase>
);

const Terminal = ({ className }) => (
  <IconBase className={className}>
    <polyline points="4 17 10 11 4 5" />
    <line x1="12" y1="19" x2="20" y2="19" />
  </IconBase>
);

const Calendar = ({ className }) => (
  <IconBase className={className}>
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </IconBase>
);

const MapPin = ({ className }) => (
  <IconBase className={className}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </IconBase>
);

const Layers = ({ className }) => (
  <IconBase className={className}>
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </IconBase>
);

const Search = ({ className }) => (
  <IconBase className={className}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </IconBase>
);

const ArrowLeftRight = ({ className }) => (
  <IconBase className={className}>
    <path d="M8 3 4 7l4 4" />
    <path d="M4 7h16" />
    <path d="m16 21 4-4-4-4" />
    <path d="M20 17H4" />
  </IconBase>
);

const Home = ({ className }) => (
  <IconBase className={className}>
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </IconBase>
);

const Plane = ({ className }) => (
  <IconBase className={className}>
    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
  </IconBase>
);

const Target = ({ className }) => (
  <IconBase className={className}>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </IconBase>
);

// ============================================================================
// 1. CONFIGURACIÓN SPORTMONKS API V3 Y PROXY SERVERLESS
// ============================================================================
const SPORTMONKS_BASE_URL = 'https://api.sportmonks.com/v3/football';
const DEFAULT_SPORTMONKS_TOKEN = '';

const SERVERLESS_PROXY_SNIPPET = `export default async function handler(req, res) {
  const token = process.env.SPORTMONKS_API_TOKEN || req.query.api_token;
  const { path = '' } = req.query;
  const targetUrl = new URL(\`https://api.sportmonks.com/v3/football\${path}\`);

  Object.entries(req.query).forEach(([key, val]) => {
    if (key !== 'path') targetUrl.searchParams.set(key, val);
  });
  targetUrl.searchParams.set('api_token', token);

  const response = await fetch(targetUrl.toString());
  const data = await response.json();
  res.setHeader('Access-Control-Allow-Origin', '*');
  return res.status(response.status).json(data);
}`;

// ============================================================================
// 1b. DATOS REALES GRATIS DESDE ESPN (sin token, accesible desde el navegador)
// ============================================================================
const ESPN_BASE_URL = 'https://site.api.espn.com/apis/site/v2/sports/soccer';

// Ligas nacionales: slug de ESPN -> nombre de liga usado en la app
const ESPN_LEAGUES = [
  { slug: 'eng.1', league: 'Premier League' },
  { slug: 'esp.1', league: 'LaLiga' },
  { slug: 'ger.1', league: 'Bundesliga' },
  { slug: 'ita.1', league: 'Serie A' },
  { slug: 'fra.1', league: 'Ligue 1' },
  { slug: 'por.1', league: 'Primeira Liga' },
  { slug: 'ned.1', league: 'Eredivisie' },
  { slug: 'sco.1', league: 'Scottish Premiership' },
  { slug: 'tur.1', league: 'Süper Lig' },
  { slug: 'arg.1', league: 'Liga Argentina' },
  { slug: 'bra.1', league: 'Brasileirão' },
  { slug: 'mex.1', league: 'Liga MX' },
  { slug: 'usa.1', league: 'MLS' },
  { slug: 'crc.1', league: 'Primera División Costa Rica' }
];
// Competiciones europeas: se consultan además de la liga si el equipo participa
const ESPN_CUPS = ['uefa.champions', 'uefa.europa'];

// Nombres de la base local que ESPN escribe distinto
const ESPN_NAME_ALIASES = {
  'Inter de Milán': 'Internazionale',
  'Bayern München': 'Bayern Munich',
  'Olympique Lyonnais': 'Lyon',
  'Olympique de Marseille': 'Marseille',
  'Paris Saint-Germain': 'Paris Saint-Germain',
  'Deportivo La Coruña': 'Deportivo La Coruña',
  'Wolverhampton': 'Wolverhampton Wanderers',
  'Brighton': 'Brighton & Hove Albion'
};

const ESPN_INDEX_KEY = 'radar_espn_index_v1';

const ESPN_STANDINGS_URL = 'https://site.api.espn.com/apis/v2/sports/soccer';

// Petición a ESPN con un reintento (la caché de ESPN a veces devuelve respuestas sin cabecera CORS)
async function espnFetch(path, base = ESPN_BASE_URL) {
  let lastErr = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const sep = path.includes('?') ? '&' : '?';
      const url = attempt === 0 ? `${base}${path}` : `${base}${path}${sep}_=${Date.now()}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`ESPN respondió ${res.status}`);
      return await res.json();
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr;
}

// Índice de todos los equipos de las ligas soportadas (se guarda 24 h en el navegador)
let espnIndexPromise = null;
function loadEspnIndex() {
  if (espnIndexPromise) return espnIndexPromise;
  espnIndexPromise = (async () => {
    try {
      const cached = JSON.parse(localStorage.getItem(ESPN_INDEX_KEY) || 'null');
      if (cached && Date.now() - cached.savedAt < 24 * 60 * 60 * 1000 && cached.teams?.length) {
        return cached.teams;
      }
    } catch {
      // Ignorar caché corrupta
    }
    const all = [...ESPN_LEAGUES.map((l) => l.slug), ...ESPN_CUPS];
    // Se usa la clasificación (más fiable desde el navegador que el listado /teams)
    const results = await Promise.allSettled(
      all.map((slug) => espnFetch(`/${slug}/standings`, ESPN_STANDINGS_URL))
    );
    const teams = [];
    results.forEach((r, i) => {
      if (r.status !== 'fulfilled') return;
      const slug = all[i];
      const leagueInfo = ESPN_LEAGUES.find((l) => l.slug === slug);
      const groups = r.value?.children?.length ? r.value.children : [r.value];
      const entries = groups.flatMap((g) => g?.standings?.entries || []);
      entries.forEach(({ team }) => {
        if (!team?.id) return;
        const existing = teams.find((t) => t.id === team.id);
        if (existing) {
          if (!leagueInfo) existing.cups.push(slug);
          else if (!existing.slug) Object.assign(existing, { slug, league: leagueInfo.league });
          return;
        }
        teams.push({
          id: team.id,
          name: team.displayName,
          short: team.abbreviation,
          color: team.color ? `#${team.color}` : null,
          logo: team.logos?.[0]?.href || null,
          slug: leagueInfo ? slug : null,
          league: leagueInfo ? leagueInfo.league : null,
          cups: leagueInfo ? [] : [slug]
        });
      });
    });
    if (teams.length === 0) {
      espnIndexPromise = null;
      throw new Error('No se pudo conectar con ESPN');
    }
    try {
      localStorage.setItem(ESPN_INDEX_KEY, JSON.stringify({ savedAt: Date.now(), teams }));
    } catch {
      // Ignorar si excede cuota
    }
    return teams;
  })();
  return espnIndexPromise;
}

// Busca un equipo de ESPN por nombre (primero coincidencia exacta, luego parcial)
function findEspnTeam(index, name, preferredLeague = null) {
  const target = ESPN_NAME_ALIASES[name] || name;
  const nt = normalizeTeamName(target);
  const withLeague = index.filter((t) => t.slug);
  const pool = preferredLeague
    ? [...withLeague.filter((t) => t.league === preferredLeague), ...withLeague, ...index]
    : [...withLeague, ...index];
  return (
    pool.find((t) => normalizeTeamName(t.name) === nt) ||
    pool.find((t) => teamNamesMatch(t.name, target)) ||
    null
  );
}

// Descarga calendario y resultados reales de un equipo en su liga y copas europeas
async function fetchEspnTeamData(espnTeam) {
  const slugs = [espnTeam.slug, ...(espnTeam.cups || [])].filter(Boolean);
  const requests = slugs.flatMap((slug) => [
    espnFetch(`/${slug}/teams/${espnTeam.id}/schedule?fixture=true`),
    espnFetch(`/${slug}/teams/${espnTeam.id}/schedule`)
  ]);
  const responses = await Promise.allSettled(requests);
  if (responses.every((r) => r.status !== 'fulfilled')) {
    throw new Error('ESPN no respondió');
  }
  const seen = new Set();
  const events = [];
  responses.forEach((r) => {
    if (r.status !== 'fulfilled') return;
    (r.value?.events || []).forEach((ev) => {
      if (seen.has(ev.id)) return;
      seen.add(ev.id);
      events.push(ev);
    });
  });

  const parsed = events
    .map((ev) => {
      const comp = ev.competitions?.[0];
      const comps = comp?.competitors || [];
      const me = comps.find((c) => String(c.team?.id) === String(espnTeam.id));
      const riv = comps.find((c) => String(c.team?.id) !== String(espnTeam.id));
      if (!me || !riv) return null;
      const score = (c) => {
        const v = c.score?.value ?? c.score;
        return v === undefined || v === null || v === '' ? null : Number(v);
      };
      return {
        id: ev.id,
        date: new Date(ev.date),
        state: comp?.status?.type?.state, // 'pre' | 'in' | 'post'
        completed: !!comp?.status?.type?.completed,
        isHome: me.homeAway === 'home',
        opponent: riv.team?.displayName || 'Rival',
        opponentId: riv.team?.id,
        myGoals: score(me),
        rivGoals: score(riv),
        venue: comp?.venue?.fullName || null,
        competition: ev.league?.name || ev.seasonType?.name || espnTeam.league
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  return {
    upcoming: parsed.filter((m) => !m.completed && m.state !== 'post'),
    results: parsed.filter((m) => m.completed && m.myGoals !== null && m.rivGoals !== null)
  };
}

// Calcula medias reales de goles, balance y forma a partir de resultados terminados
function applyEspnResultsToTeam(baseObj, results) {
  if (!results.length) return baseObj;
  const recent = [...results].reverse();
  const agg = (list) => {
    const n = list.length;
    const gf = list.reduce((s, m) => s + m.myGoals, 0);
    const ga = list.reduce((s, m) => s + m.rivGoals, 0);
    const w = list.filter((m) => m.myGoals > m.rivGoals).length;
    const d = list.filter((m) => m.myGoals === m.rivGoals).length;
    // Suavizado hacia la media típica (1.35 goles) para muestras pequeñas
    const k = n / (n + 3);
    const smooth = (v) => Number((k * v + (1 - k) * 1.35).toFixed(2));
    return {
      n,
      gf: n ? Number((gf / n).toFixed(2)) : null,
      ga: n ? Number((ga / n).toFixed(2)) : null,
      xgFor: n ? smooth(gf / n) : null,
      xgAgainst: n ? smooth(ga / n) : null,
      record: `${w}G - ${d}E - ${n - w - d}P`,
      w,
      d
    };
  };
  const home = agg(results.filter((m) => m.isHome));
  const away = agg(results.filter((m) => !m.isHome));
  const side = (base, a) =>
    a.n > 0
      ? { ...base, gf: a.gf, ga: a.ga, xgFor: a.xgFor, xgAgainst: a.xgAgainst, record: a.record }
      : base;
  return {
    ...baseObj,
    points: (home.w + away.w) * 3 + home.d + away.d,
    played: results.length,
    home: side(baseObj.home, home),
    away: side(baseObj.away, away),
    recentForm: recent.slice(0, 8).map((m) => ({
      date: formatMatchDateES(m.date, '').replace(/ · $/, ''),
      opponent: m.opponent,
      isHome: m.isHome,
      score: m.isHome ? `${m.myGoals} - ${m.rivGoals}` : `${m.rivGoals} - ${m.myGoals}`,
      outcome: m.myGoals > m.rivGoals ? 'G' : m.myGoals === m.rivGoals ? 'E' : 'P',
      shots: '—',
      corners: '—',
      xg: m.myGoals
    }))
  };
}

// ============================================================================
// 2. CATÁLOGO DE ÁRBITROS INTERNACIONALES Y DE LIGAS EUROPEAS
// ============================================================================
const REFEREES = [
  {
    id: 'sanchez_martinez',
    name: 'José María Sánchez Martínez',
    avgFouls: 28.3,
    avgYellows: 5.8,
    over25YellowsPct: 100,
    over35YellowsPct: 83,
    style: 'Estricto · Corta rápido el juego táctico'
  },
  {
    id: 'gil_manzano',
    name: 'Jesús Gil Manzano',
    avgFouls: 26.8,
    avgYellows: 5.4,
    over25YellowsPct: 100,
    over35YellowsPct: 80,
    style: 'Severo en protestas y entradas a destiempo'
  },
  {
    id: 'hernandez_hernandez',
    name: 'Alejandro Hernández Hernández',
    avgFouls: 27.5,
    avgYellows: 5.6,
    over25YellowsPct: 88,
    over35YellowsPct: 75,
    style: 'Alto volumen de tarjetas en segundas partes'
  },
  {
    id: 'martinez_munuera',
    name: 'Juan Martínez Munuera',
    avgFouls: 24.9,
    avgYellows: 4.6,
    over25YellowsPct: 85,
    over35YellowsPct: 68,
    style: 'Dialogante · Deja seguir más la ley de la ventaja'
  },
  {
    id: 'alberola_rojas',
    name: 'Javier Alberola Rojas',
    avgFouls: 22.4,
    avgYellows: 3.9,
    over25YellowsPct: 71,
    over35YellowsPct: 52,
    style: 'Permisivo · Promedio bajo de amonestaciones'
  },
  {
    id: 'munuera_montero',
    name: 'José Luis Munuera Montero',
    avgFouls: 25.6,
    avgYellows: 4.9,
    over25YellowsPct: 86,
    over35YellowsPct: 71,
    style: 'Equilibrado · Controla transiciones con amarilla'
  },
  {
    id: 'oliver',
    name: 'Michael Oliver (Premier League)',
    avgFouls: 22.9,
    avgYellows: 4.1,
    over25YellowsPct: 79,
    over35YellowsPct: 61,
    style: 'Premier League · Ritmo alto y pocas interrupciones'
  },
  {
    id: 'taylor',
    name: 'Anthony Taylor (Premier League)',
    avgFouls: 24.4,
    avgYellows: 4.7,
    over25YellowsPct: 85,
    over35YellowsPct: 68,
    style: 'Premier League · Firme en duelos físicos y áreas'
  },
  {
    id: 'zwayer',
    name: 'Felix Zwayer (Bundesliga)',
    avgFouls: 26.4,
    avgYellows: 5.3,
    over25YellowsPct: 93,
    over35YellowsPct: 78,
    style: 'Bundesliga · Severo en faltas tácticas'
  },
  {
    id: 'orsato',
    name: 'Daniele Orsato / Élite Serie A',
    avgFouls: 26.1,
    avgYellows: 5.1,
    over25YellowsPct: 90,
    over35YellowsPct: 74,
    style: 'Serie A · Control disciplinario estricto'
  },
  {
    id: 'turpin',
    name: 'Clément Turpin (Ligue 1 / UEFA)',
    avgFouls: 24.7,
    avgYellows: 4.5,
    over25YellowsPct: 86,
    over35YellowsPct: 69,
    style: 'Ligue 1 · Control estricto en áreas y protestas'
  },
  {
    id: 'marciniak',
    name: 'Szymon Marciniak (UEFA Élite)',
    avgFouls: 23.8,
    avgYellows: 4.3,
    over25YellowsPct: 84,
    over35YellowsPct: 65,
    style: 'UEFA · Permite contacto físico y continuidad'
  }
];

// ============================================================================
// 3. BASE DE DATOS DE 52 CLUBES + PRÓXIMO PARTIDO OFICIAL (LOCAL O VISITANTE)
// ============================================================================
const INITIAL_TEAMS_DB = {
  // ---------------- PREMIER LEAGUE ----------------
  'Liverpool': {
    id: 8, league: 'Premier League', short: 'LIV', color: '#DC2626', points: 35, played: 14,
    starPlayer: 'Mohamed Salah / Luis Díaz',
    home: { gf: 2.57, ga: 0.71, xgFor: 2.49, xgAgainst: 0.82, shotsFor: 18.5, shotsOnTarget: 7.0, shotsAgainst: 8.8, cornersFor: 7.3, cornersAgainst: 3.6, foulsCommitted: 10.1, yellowCards: 1.5, record: '6G - 1E - 0P' },
    away: { gf: 2.29, ga: 1.00, xgFor: 2.21, xgAgainst: 1.08, shotsFor: 16.1, shotsOnTarget: 6.1, shotsAgainst: 11.2, cornersFor: 6.1, cornersAgainst: 4.5, foulsCommitted: 10.8, yellowCards: 1.8, record: '5G - 1E - 1P' },
    nextMatch: { opponent: 'Everton', isHome: false, date: 'Sáb 05/12/2026 · 06:30', stadium: 'Goodison Park', competition: 'Premier League · J15', refId: 'oliver', note: 'Derbi de Merseyside a domicilio en Goodison Park.' }
  },
  'Everton': {
    id: 13, league: 'Premier League', short: 'EVE', color: '#1D4ED8', points: 14, played: 14,
    starPlayer: 'Dominic Calvert-Lewin / Dwight McNeil',
    home: { gf: 1.29, ga: 1.29, xgFor: 1.26, xgAgainst: 1.34, shotsFor: 11.8, shotsOnTarget: 4.0, shotsAgainst: 13.4, cornersFor: 5.1, cornersAgainst: 5.6, foulsCommitted: 12.6, yellowCards: 2.2, record: '2G - 3E - 2P' },
    away: { gf: 0.86, ga: 1.71, xgFor: 0.94, xgAgainst: 1.65, shotsFor: 9.7, shotsOnTarget: 3.2, shotsAgainst: 15.6, cornersFor: 4.0, cornersAgainst: 6.4, foulsCommitted: 13.1, yellowCards: 2.4, record: '1G - 2E - 4P' },
    nextMatch: { opponent: 'Liverpool', isHome: true, date: 'Sáb 05/12/2026 · 06:30', stadium: 'Goodison Park', competition: 'Premier League · J15', refId: 'oliver', note: 'Recibe al líder en el Derbi de Merseyside.' }
  },
  'Manchester City': {
    id: 9, league: 'Premier League', short: 'MCI', color: '#38BDF8', points: 34, played: 14,
    starPlayer: 'Erling Haaland / Phil Foden',
    home: { gf: 2.71, ga: 0.86, xgFor: 2.58, xgAgainst: 0.88, shotsFor: 19.4, shotsOnTarget: 7.2, shotsAgainst: 7.9, cornersFor: 7.8, cornersAgainst: 3.1, foulsCommitted: 8.9, yellowCards: 1.4, record: '6G - 1E - 0P' },
    away: { gf: 2.14, ga: 1.00, xgFor: 2.18, xgAgainst: 1.05, shotsFor: 16.8, shotsOnTarget: 6.3, shotsAgainst: 9.8, cornersFor: 6.6, cornersAgainst: 4.0, foulsCommitted: 9.6, yellowCards: 1.6, record: '5G - 0E - 2P' },
    nextMatch: { opponent: 'West Ham United', isHome: false, date: 'Sáb 05/12/2026 · 09:00', stadium: 'London Stadium', competition: 'Premier League · J15', refId: 'taylor', note: 'Salida a Londres tras promediar 2.14 goles como visitante.' }
  },
  'West Ham United': {
    id: 1, league: 'Premier League', short: 'WHU', color: '#7C2D12', points: 17, played: 14,
    starPlayer: 'Jarrod Bowen / Mohammed Kudus',
    home: { gf: 1.43, ga: 1.57, xgFor: 1.38, xgAgainst: 1.52, shotsFor: 12.6, shotsOnTarget: 4.3, shotsAgainst: 14.5, cornersFor: 5.2, cornersAgainst: 5.8, foulsCommitted: 11.9, yellowCards: 2.1, record: '3G - 1E - 3P' },
    away: { gf: 1.14, ga: 1.86, xgFor: 1.12, xgAgainst: 1.79, shotsFor: 10.8, shotsOnTarget: 3.6, shotsAgainst: 16.1, cornersFor: 4.4, cornersAgainst: 6.5, foulsCommitted: 12.4, yellowCards: 2.3, record: '2G - 1E - 4P' },
    nextMatch: { opponent: 'Manchester City', isHome: true, date: 'Sáb 05/12/2026 · 09:00', stadium: 'London Stadium', competition: 'Premier League · J15', refId: 'taylor', note: 'Prueba de máxima exigencia en casa ante el City.' }
  },
  'Arsenal': {
    id: 19, league: 'Premier League', short: 'ARS', color: '#EF4444', points: 33, played: 14,
    starPlayer: 'Bukayo Saka / Martin Ødegaard',
    home: { gf: 2.43, ga: 0.71, xgFor: 2.34, xgAgainst: 0.78, shotsFor: 17.6, shotsOnTarget: 6.6, shotsAgainst: 8.2, cornersFor: 7.5, cornersAgainst: 3.3, foulsCommitted: 10.4, yellowCards: 1.7, record: '6G - 1E - 0P' },
    away: { gf: 1.86, ga: 0.86, xgFor: 1.82, xgAgainst: 0.94, shotsFor: 14.5, shotsOnTarget: 5.4, shotsAgainst: 10.5, cornersFor: 6.2, cornersAgainst: 4.4, foulsCommitted: 11.2, yellowCards: 1.9, record: '4G - 2E - 1P' },
    nextMatch: { opponent: 'Manchester United', isHome: true, date: 'Dom 06/12/2026 · 10:30', stadium: 'Emirates Stadium', competition: 'Premier League · J15', refId: 'oliver', note: 'Clásico inglés en el Emirates con promedio de 7.5 córners locales.' }
  },
  'Manchester United': {
    id: 14, league: 'Premier League', short: 'MUN', color: '#B91C1C', points: 23, played: 14,
    starPlayer: 'Bruno Fernandes / Alejandro Garnacho',
    home: { gf: 1.71, ga: 1.14, xgFor: 1.68, xgAgainst: 1.18, shotsFor: 14.9, shotsOnTarget: 5.3, shotsAgainst: 11.8, cornersFor: 6.0, cornersAgainst: 4.7, foulsCommitted: 11.4, yellowCards: 2.1, record: '4G - 1E - 2P' },
    away: { gf: 1.29, ga: 1.43, xgFor: 1.34, xgAgainst: 1.46, shotsFor: 12.6, shotsOnTarget: 4.4, shotsAgainst: 14.2, cornersFor: 5.0, cornersAgainst: 5.6, foulsCommitted: 12.0, yellowCards: 2.3, record: '2G - 4E - 1P' },
    nextMatch: { opponent: 'Arsenal', isHome: false, date: 'Dom 06/12/2026 · 10:30', stadium: 'Emirates Stadium', competition: 'Premier League · J15', refId: 'oliver', note: 'Visita al Emirates Stadium en uno de los duelos de la jornada.' }
  },
  'Chelsea': {
    id: 18, league: 'Premier League', short: 'CHE', color: '#2563EB', points: 28, played: 14,
    starPlayer: 'Cole Palmer / Nicolas Jackson',
    home: { gf: 2.14, ga: 1.14, xgFor: 2.08, xgAgainst: 1.12, shotsFor: 16.4, shotsOnTarget: 6.0, shotsAgainst: 10.6, cornersFor: 6.4, cornersAgainst: 4.3, foulsCommitted: 11.6, yellowCards: 2.2, record: '4G - 2E - 1P' },
    away: { gf: 2.00, ga: 1.29, xgFor: 1.92, xgAgainst: 1.25, shotsFor: 14.8, shotsOnTarget: 5.5, shotsAgainst: 12.1, cornersFor: 5.5, cornersAgainst: 4.9, foulsCommitted: 12.1, yellowCards: 2.4, record: '4G - 2E - 1P' },
    nextMatch: { opponent: 'Tottenham Hotspur', isHome: false, date: 'Dom 06/12/2026 · 10:30', stadium: 'Tottenham Hotspur Stadium', competition: 'Premier League · J15', refId: 'taylor', note: 'Derbi de Londres con altísima proyección de goles.' }
  },
  'Tottenham Hotspur': {
    id: 6, league: 'Premier League', short: 'TOT', color: '#334155', points: 24, played: 14,
    starPlayer: 'Son Heung-min / Dominic Solanke',
    home: { gf: 2.29, ga: 1.29, xgFor: 2.19, xgAgainst: 1.22, shotsFor: 17.2, shotsOnTarget: 6.4, shotsAgainst: 10.9, cornersFor: 7.1, cornersAgainst: 4.2, foulsCommitted: 11.3, yellowCards: 2.0, record: '5G - 0E - 2P' },
    away: { gf: 1.57, ga: 1.57, xgFor: 1.54, xgAgainst: 1.51, shotsFor: 13.8, shotsOnTarget: 5.0, shotsAgainst: 13.5, cornersFor: 5.7, cornersAgainst: 5.1, foulsCommitted: 11.9, yellowCards: 2.2, record: '3G - 0E - 4P' },
    nextMatch: { opponent: 'Chelsea', isHome: true, date: 'Dom 06/12/2026 · 10:30', stadium: 'Tottenham Hotspur Stadium', competition: 'Premier League · J15', refId: 'taylor', note: 'Derbi londinense en casa donde promedia 2.29 goles a favor.' }
  },
  'Aston Villa': {
    id: 15, league: 'Premier League', short: 'AVL', color: '#991B1B', points: 25, played: 14,
    starPlayer: 'Ollie Watkins / Morgan Rogers',
    home: { gf: 1.86, ga: 1.14, xgFor: 1.78, xgAgainst: 1.09, shotsFor: 14.6, shotsOnTarget: 5.2, shotsAgainst: 10.4, cornersFor: 6.1, cornersAgainst: 4.3, foulsCommitted: 11.8, yellowCards: 2.1, record: '4G - 2E - 1P' },
    away: { gf: 1.43, ga: 1.57, xgFor: 1.39, xgAgainst: 1.48, shotsFor: 12.1, shotsOnTarget: 4.3, shotsAgainst: 13.2, cornersFor: 4.9, cornersAgainst: 5.4, foulsCommitted: 12.4, yellowCards: 2.3, record: '3G - 2E - 2P' },
    nextMatch: { opponent: 'Newcastle United', isHome: false, date: 'Sáb 05/12/2026 · 11:30', stadium: 'St. James\' Park', competition: 'Premier League · J15', refId: 'oliver', note: 'Salida exigente a St. James\' Park en duelo directo europeo.' }
  },
  'Newcastle United': {
    id: 20, league: 'Premier League', short: 'NEW', color: '#1E293B', points: 24, played: 14,
    starPlayer: 'Alexander Isak / Anthony Gordon',
    home: { gf: 1.86, ga: 1.00, xgFor: 1.84, xgAgainst: 1.02, shotsFor: 15.3, shotsOnTarget: 5.5, shotsAgainst: 10.1, cornersFor: 6.5, cornersAgainst: 4.1, foulsCommitted: 11.5, yellowCards: 2.0, record: '4G - 2E - 1P' },
    away: { gf: 1.29, ga: 1.43, xgFor: 1.32, xgAgainst: 1.41, shotsFor: 12.2, shotsOnTarget: 4.2, shotsAgainst: 13.4, cornersFor: 5.0, cornersAgainst: 5.3, foulsCommitted: 12.1, yellowCards: 2.2, record: '3G - 1E - 3P' },
    nextMatch: { opponent: 'Aston Villa', isHome: true, date: 'Sáb 05/12/2026 · 11:30', stadium: 'St. James\' Park', competition: 'Premier League · J15', refId: 'oliver', note: 'Fuerte como local en St. James\' Park con 6.5 córners de media.' }
  },

  // ---------------- BUNDESLIGA ----------------
  'Bayern München': {
    id: 503, league: 'Bundesliga', short: 'BAY', color: '#DC2626', points: 33, played: 13,
    starPlayer: 'Harry Kane / Jamal Musiala',
    home: { gf: 3.14, ga: 0.71, xgFor: 2.96, xgAgainst: 0.74, shotsFor: 20.6, shotsOnTarget: 8.1, shotsAgainst: 7.2, cornersFor: 7.9, cornersAgainst: 2.8, foulsCommitted: 9.1, yellowCards: 1.3, record: '6G - 1E - 0P' },
    away: { gf: 2.83, ga: 1.00, xgFor: 2.68, xgAgainst: 0.98, shotsFor: 18.4, shotsOnTarget: 7.2, shotsAgainst: 9.4, cornersFor: 6.8, cornersAgainst: 3.6, foulsCommitted: 9.8, yellowCards: 1.5, record: '4G - 2E - 0P' },
    nextMatch: { opponent: 'VfB Stuttgart', isHome: true, date: 'Sáb 05/12/2026 · 08:30', stadium: 'Allianz Arena', competition: 'Bundesliga · J14', refId: 'zwayer', note: 'Derbi del sur de Alemania con promedio superior a 3 goles locales.' }
  },
  'VfB Stuttgart': {
    id: 3319, league: 'Bundesliga', short: 'VFB', color: '#EF4444', points: 22, played: 13,
    starPlayer: 'Deniz Undav / Enzo Millot',
    home: { gf: 2.14, ga: 1.29, xgFor: 2.02, xgAgainst: 1.25, shotsFor: 15.8, shotsOnTarget: 5.7, shotsAgainst: 11.2, cornersFor: 6.1, cornersAgainst: 4.4, foulsCommitted: 11.1, yellowCards: 1.8, record: '4G - 2E - 1P' },
    away: { gf: 1.50, ga: 1.67, xgFor: 1.48, xgAgainst: 1.62, shotsFor: 13.1, shotsOnTarget: 4.6, shotsAgainst: 14.0, cornersFor: 4.9, cornersAgainst: 5.5, foulsCommitted: 11.8, yellowCards: 2.0, record: '2G - 2E - 2P' },
    nextMatch: { opponent: 'Bayern München', isHome: false, date: 'Sáb 05/12/2026 · 08:30', stadium: 'Allianz Arena', competition: 'Bundesliga · J14', refId: 'zwayer', note: 'Visita al líder de la Bundesliga en el Allianz Arena.' }
  },
  'Bayer Leverkusen': {
    id: 3321, league: 'Bundesliga', short: 'B04', color: '#B91C1C', points: 27, played: 13,
    starPlayer: 'Florian Wirtz / Victor Boniface',
    home: { gf: 2.43, ga: 1.14, xgFor: 2.35, xgAgainst: 1.02, shotsFor: 17.8, shotsOnTarget: 6.6, shotsAgainst: 9.5, cornersFor: 6.9, cornersAgainst: 3.5, foulsCommitted: 9.9, yellowCards: 1.6, record: '5G - 1E - 1P' },
    away: { gf: 2.00, ga: 1.17, xgFor: 1.96, xgAgainst: 1.15, shotsFor: 15.6, shotsOnTarget: 5.8, shotsAgainst: 11.1, cornersFor: 5.9, cornersAgainst: 4.2, foulsCommitted: 10.5, yellowCards: 1.8, record: '3G - 3E - 0P' },
    nextMatch: { opponent: 'Eintracht Frankfurt', isHome: false, date: 'Sáb 05/12/2026 · 11:30', stadium: 'Deutsche Bank Park', competition: 'Bundesliga · J14', refId: 'zwayer', note: 'Salida de alto ritmo ofensivo ante el Eintracht Frankfurt.' }
  },
  'Eintracht Frankfurt': {
    id: 366, league: 'Bundesliga', short: 'SGE', color: '#1E293B', points: 26, played: 13,
    starPlayer: 'Omar Marmoush / Hugo Ekitiké',
    home: { gf: 2.29, ga: 1.14, xgFor: 2.15, xgAgainst: 1.12, shotsFor: 16.2, shotsOnTarget: 6.0, shotsAgainst: 10.8, cornersFor: 6.0, cornersAgainst: 4.3, foulsCommitted: 11.2, yellowCards: 1.9, record: '5G - 1E - 1P' },
    away: { gf: 1.83, ga: 1.33, xgFor: 1.74, xgAgainst: 1.35, shotsFor: 13.9, shotsOnTarget: 5.1, shotsAgainst: 12.6, cornersFor: 5.1, cornersAgainst: 5.0, foulsCommitted: 11.7, yellowCards: 2.1, record: '3G - 1E - 2P' },
    nextMatch: { opponent: 'Bayer Leverkusen', isHome: true, date: 'Sáb 05/12/2026 · 11:30', stadium: 'Deutsche Bank Park', competition: 'Bundesliga · J14', refId: 'zwayer', note: 'Duelo directo en zona Champions de la Bundesliga.' }
  },
  'Borussia Dortmund': {
    id: 68, league: 'Bundesliga', short: 'BVB', color: '#EAB308', points: 25, played: 13,
    starPlayer: 'Serhou Guirassy / Julian Brandt',
    home: { gf: 2.57, ga: 1.00, xgFor: 2.38, xgAgainst: 1.04, shotsFor: 17.1, shotsOnTarget: 6.4, shotsAgainst: 10.2, cornersFor: 6.5, cornersAgainst: 4.0, foulsCommitted: 10.7, yellowCards: 1.8, record: '6G - 1E - 0P' },
    away: { gf: 1.33, ga: 1.83, xgFor: 1.41, xgAgainst: 1.72, shotsFor: 12.9, shotsOnTarget: 4.6, shotsAgainst: 13.8, cornersFor: 5.1, cornersAgainst: 5.3, foulsCommitted: 11.5, yellowCards: 2.0, record: '1G - 3E - 2P' },
    nextMatch: { opponent: 'RB Leipzig', isHome: true, date: 'Dom 06/12/2026 · 10:30', stadium: 'Signal Iduna Park', competition: 'Bundesliga · J14', refId: 'zwayer', note: 'Invicto en el Signal Iduna Park (6G - 1E - 0P).' }
  },
  'RB Leipzig': {
    id: 277, league: 'Bundesliga', short: 'RBL', color: '#E11D48', points: 24, played: 13,
    starPlayer: 'Loïs Openda / Benjamin Šeško',
    home: { gf: 2.00, ga: 1.00, xgFor: 1.94, xgAgainst: 1.06, shotsFor: 15.5, shotsOnTarget: 5.7, shotsAgainst: 10.8, cornersFor: 5.8, cornersAgainst: 4.3, foulsCommitted: 11.4, yellowCards: 1.9, record: '4G - 2E - 1P' },
    away: { gf: 1.67, ga: 1.33, xgFor: 1.62, xgAgainst: 1.36, shotsFor: 13.7, shotsOnTarget: 4.9, shotsAgainst: 12.6, cornersFor: 5.0, cornersAgainst: 4.9, foulsCommitted: 12.0, yellowCards: 2.1, record: '3G - 1E - 2P' },
    nextMatch: { opponent: 'Borussia Dortmund', isHome: false, date: 'Dom 06/12/2026 · 10:30', stadium: 'Signal Iduna Park', competition: 'Bundesliga · J14', refId: 'zwayer', note: 'Visita al muro amarillo en Dortmund.' }
  },

  // ---------------- SERIE A ----------------
  'Inter de Milán': {
    id: 2930, league: 'Serie A', short: 'INT', color: '#0284C7', points: 34, played: 14,
    starPlayer: 'Lautaro Martínez / Marcus Thuram',
    home: { gf: 2.43, ga: 0.86, xgFor: 2.38, xgAgainst: 0.84, shotsFor: 17.4, shotsOnTarget: 6.4, shotsAgainst: 8.9, cornersFor: 6.8, cornersAgainst: 3.5, foulsCommitted: 10.6, yellowCards: 1.6, record: '5G - 2E - 0P' },
    away: { gf: 2.29, ga: 0.71, xgFor: 2.19, xgAgainst: 0.88, shotsFor: 15.8, shotsOnTarget: 5.8, shotsAgainst: 10.2, cornersFor: 5.9, cornersAgainst: 4.1, foulsCommitted: 11.1, yellowCards: 1.8, record: '5G - 2E - 0P' },
    nextMatch: { opponent: 'AS Roma', isHome: true, date: 'Sáb 05/12/2026 · 11:00', stadium: 'Stadio Giuseppe Meazza (San Siro)', competition: 'Serie A · J15', refId: 'orsato', note: 'Partidazo en San Siro con el Inter invicto en casa.' }
  },
  'AS Roma': {
    id: 37, league: 'Serie A', short: 'ROM', color: '#991B1B', points: 21, played: 14,
    starPlayer: 'Paulo Dybala / Artem Dovbyk',
    home: { gf: 1.57, ga: 1.14, xgFor: 1.54, xgAgainst: 1.09, shotsFor: 14.2, shotsOnTarget: 4.9, shotsAgainst: 10.9, cornersFor: 5.6, cornersAgainst: 4.2, foulsCommitted: 12.2, yellowCards: 2.2, record: '4G - 1E - 2P' },
    away: { gf: 1.14, ga: 1.43, xgFor: 1.21, xgAgainst: 1.38, shotsFor: 11.8, shotsOnTarget: 4.0, shotsAgainst: 13.1, cornersFor: 4.6, cornersAgainst: 5.1, foulsCommitted: 12.8, yellowCards: 2.4, record: '2G - 2E - 3P' },
    nextMatch: { opponent: 'Inter de Milán', isHome: false, date: 'Sáb 05/12/2026 · 11:00', stadium: 'Stadio Giuseppe Meazza (San Siro)', competition: 'Serie A · J15', refId: 'orsato', note: 'Salida compleja a San Siro ante el líder de Serie A.' }
  },
  'AC Milan': {
    id: 113, league: 'Serie A', short: 'MIL', color: '#DC2626', points: 25, played: 14,
    starPlayer: 'Rafael Leão / Christian Pulisic',
    home: { gf: 2.00, ga: 0.86, xgFor: 1.95, xgAgainst: 0.95, shotsFor: 16.1, shotsOnTarget: 5.8, shotsAgainst: 10.1, cornersFor: 6.2, cornersAgainst: 4.0, foulsCommitted: 11.2, yellowCards: 1.9, record: '4G - 2E - 1P' },
    away: { gf: 1.57, ga: 1.29, xgFor: 1.58, xgAgainst: 1.26, shotsFor: 13.9, shotsOnTarget: 4.9, shotsAgainst: 12.4, cornersFor: 5.2, cornersAgainst: 4.8, foulsCommitted: 11.8, yellowCards: 2.1, record: '3G - 2E - 2P' },
    nextMatch: { opponent: 'Atalanta', isHome: false, date: 'Sáb 05/12/2026 · 13:45', stadium: 'Gewiss Stadium', competition: 'Serie A · J15', refId: 'orsato', note: 'Derbi lombardo en Bérgamo ante uno de los ataques más goleadores.' }
  },
  'Atalanta': {
    id: 708, league: 'Serie A', short: 'ATA', color: '#1D4ED8', points: 31, played: 14,
    starPlayer: 'Ademola Lookman / Mateo Retegui',
    home: { gf: 2.57, ga: 1.00, xgFor: 2.42, xgAgainst: 0.98, shotsFor: 18.1, shotsOnTarget: 6.7, shotsAgainst: 9.6, cornersFor: 6.9, cornersAgainst: 3.8, foulsCommitted: 11.4, yellowCards: 1.8, record: '6G - 0E - 1P' },
    away: { gf: 2.00, ga: 1.14, xgFor: 1.94, xgAgainst: 1.12, shotsFor: 15.2, shotsOnTarget: 5.6, shotsAgainst: 11.4, cornersFor: 5.8, cornersAgainst: 4.5, foulsCommitted: 12.0, yellowCards: 2.0, record: '4G - 1E - 2P' },
    nextMatch: { opponent: 'AC Milan', isHome: true, date: 'Sáb 05/12/2026 · 13:45', stadium: 'Gewiss Stadium', competition: 'Serie A · J15', refId: 'orsato', note: 'En casa promedia 2.57 goles a favor por partido.' }
  },
  'Juventus': {
    id: 625, league: 'Serie A', short: 'JUV', color: '#334155', points: 28, played: 14,
    starPlayer: 'Dušan Vlahović / Kenan Yıldız',
    home: { gf: 1.71, ga: 0.57, xgFor: 1.69, xgAgainst: 0.68, shotsFor: 14.8, shotsOnTarget: 5.2, shotsAgainst: 8.1, cornersFor: 5.9, cornersAgainst: 3.4, foulsCommitted: 11.0, yellowCards: 1.8, record: '4G - 3E - 0P' },
    away: { gf: 1.57, ga: 0.71, xgFor: 1.52, xgAgainst: 0.82, shotsFor: 13.2, shotsOnTarget: 4.6, shotsAgainst: 9.8, cornersFor: 5.1, cornersAgainst: 4.1, foulsCommitted: 11.6, yellowCards: 2.0, record: '3G - 4E - 0P' },
    nextMatch: { opponent: 'Napoli', isHome: true, date: 'Dom 06/12/2026 · 13:45', stadium: 'Allianz Stadium', competition: 'Serie A · J15', refId: 'orsato', note: 'Choque táctico entre las dos mejores defensas de Italia.' }
  },
  'Napoli': {
    id: 597, league: 'Serie A', short: 'NAP', color: '#0EA5E9', points: 32, played: 14,
    starPlayer: 'Khvicha Kvaratskhelia / Romelu Lukaku',
    home: { gf: 2.00, ga: 0.71, xgFor: 1.92, xgAgainst: 0.79, shotsFor: 15.9, shotsOnTarget: 5.7, shotsAgainst: 8.7, cornersFor: 6.3, cornersAgainst: 3.6, foulsCommitted: 10.8, yellowCards: 1.7, record: '6G - 0E - 1P' },
    away: { gf: 1.57, ga: 0.71, xgFor: 1.54, xgAgainst: 0.88, shotsFor: 13.6, shotsOnTarget: 4.8, shotsAgainst: 10.6, cornersFor: 5.3, cornersAgainst: 4.4, foulsCommitted: 11.4, yellowCards: 1.9, record: '4G - 2E - 1P' },
    nextMatch: { opponent: 'Juventus', isHome: false, date: 'Dom 06/12/2026 · 13:45', stadium: 'Allianz Stadium', competition: 'Serie A · J15', refId: 'orsato', note: 'Visita a Turín encajando solo 0.71 goles fuera de casa.' }
  },

  // ---------------- LIGUE 1 ----------------
  'Paris Saint-Germain': {
    id: 591, league: 'Ligue 1', short: 'PSG', color: '#1D4ED8', points: 36, played: 14,
    starPlayer: 'Ousmane Dembélé / Bradley Barcola',
    home: { gf: 2.86, ga: 0.71, xgFor: 2.79, xgAgainst: 0.76, shotsFor: 19.8, shotsOnTarget: 7.6, shotsAgainst: 7.8, cornersFor: 7.4, cornersAgainst: 3.0, foulsCommitted: 9.0, yellowCards: 1.3, record: '6G - 1E - 0P' },
    away: { gf: 2.43, ga: 0.86, xgFor: 2.36, xgAgainst: 0.92, shotsFor: 17.2, shotsOnTarget: 6.5, shotsAgainst: 9.6, cornersFor: 6.3, cornersAgainst: 3.8, foulsCommitted: 9.7, yellowCards: 1.5, record: '5G - 2E - 0P' },
    nextMatch: { opponent: 'AS Monaco', isHome: false, date: 'Sáb 05/12/2026 · 14:00', stadium: 'Stade Louis II', competition: 'Ligue 1 · J15', refId: 'turpin', note: 'Duelo en la cumbre de la Ligue 1 en el Principado.' }
  },
  'AS Monaco': {
    id: 6789, league: 'Ligue 1', short: 'ASM', color: '#DC2626', points: 29, played: 14,
    starPlayer: 'Aleksandr Golovin / Maghnes Akliouche',
    home: { gf: 2.14, ga: 0.86, xgFor: 2.05, xgAgainst: 0.92, shotsFor: 16.3, shotsOnTarget: 5.9, shotsAgainst: 9.8, cornersFor: 6.4, cornersAgainst: 3.9, foulsCommitted: 11.4, yellowCards: 1.9, record: '5G - 1E - 1P' },
    away: { gf: 1.71, ga: 1.14, xgFor: 1.66, xgAgainst: 1.18, shotsFor: 14.1, shotsOnTarget: 5.0, shotsAgainst: 11.7, cornersFor: 5.3, cornersAgainst: 4.7, foulsCommitted: 12.1, yellowCards: 2.1, record: '4G - 1E - 2P' },
    nextMatch: { opponent: 'Paris Saint-Germain', isHome: true, date: 'Sáb 05/12/2026 · 14:00', stadium: 'Stade Louis II', competition: 'Ligue 1 · J15', refId: 'turpin', note: 'Recibe al PSG en el Stade Louis II.' }
  },
  'Olympique de Marseille': {
    id: 44, league: 'Ligue 1', short: 'OM', color: '#0284C7', points: 27, played: 14,
    starPlayer: 'Mason Greenwood / Adrien Rabiot',
    home: { gf: 2.00, ga: 1.14, xgFor: 1.94, xgAgainst: 1.10, shotsFor: 15.9, shotsOnTarget: 5.7, shotsAgainst: 10.4, cornersFor: 6.2, cornersAgainst: 4.1, foulsCommitted: 11.8, yellowCards: 2.0, record: '4G - 2E - 1P' },
    away: { gf: 1.86, ga: 1.00, xgFor: 1.79, xgAgainst: 1.08, shotsFor: 14.4, shotsOnTarget: 5.2, shotsAgainst: 11.5, cornersFor: 5.4, cornersAgainst: 4.6, foulsCommitted: 12.3, yellowCards: 2.2, record: '4G - 1E - 2P' },
    nextMatch: { opponent: 'Olympique Lyonnais', isHome: true, date: 'Dom 06/12/2026 · 13:45', stadium: 'Stade Vélodrome', competition: 'Ligue 1 · J15', refId: 'turpin', note: 'Choc des Olympiques en el Vélodrome de Marsella.' }
  },
  'Olympique Lyonnais': {
    id: 79, league: 'Ligue 1', short: 'OL', color: '#2563EB', points: 24, played: 14,
    starPlayer: 'Alexandre Lacazette / Rayan Cherki',
    home: { gf: 1.86, ga: 1.29, xgFor: 1.81, xgAgainst: 1.24, shotsFor: 15.2, shotsOnTarget: 5.4, shotsAgainst: 11.3, cornersFor: 5.9, cornersAgainst: 4.4, foulsCommitted: 11.5, yellowCards: 1.9, record: '4G - 1E - 2P' },
    away: { gf: 1.43, ga: 1.43, xgFor: 1.45, xgAgainst: 1.42, shotsFor: 13.0, shotsOnTarget: 4.5, shotsAgainst: 13.2, cornersFor: 4.8, cornersAgainst: 5.2, foulsCommitted: 12.1, yellowCards: 2.1, record: '3G - 2E - 2P' },
    nextMatch: { opponent: 'Olympique de Marseille', isHome: false, date: 'Dom 06/12/2026 · 13:45', stadium: 'Stade Vélodrome', competition: 'Ligue 1 · J15', refId: 'turpin', note: 'Visita de máxima rivalidad al Stade Vélodrome.' }
  },

  // ---------------- PRIMEIRA LIGA / EREDIVISIE / CHAMPIONS ----------------
  'Benfica': {
    id: 605, league: 'Primeira Liga', short: 'SLB', color: '#DC2626', points: 31, played: 13,
    starPlayer: 'Ángel Di María / Vangelis Pavlidis',
    home: { gf: 2.71, ga: 0.57, xgFor: 2.58, xgAgainst: 0.69, shotsFor: 18.9, shotsOnTarget: 7.1, shotsAgainst: 7.6, cornersFor: 7.5, cornersAgainst: 3.0, foulsCommitted: 10.5, yellowCards: 1.7, record: '6G - 1E - 0P' },
    away: { gf: 2.00, ga: 0.83, xgFor: 1.95, xgAgainst: 0.91, shotsFor: 15.8, shotsOnTarget: 5.9, shotsAgainst: 9.7, cornersFor: 6.2, cornersAgainst: 3.9, foulsCommitted: 11.2, yellowCards: 1.9, record: '4G - 0E - 2P' },
    nextMatch: { opponent: 'Sporting CP', isHome: true, date: 'Sáb 05/12/2026 · 14:30', stadium: 'Estádio da Luz', competition: 'Primeira Liga · J14', refId: 'marciniak', note: 'Derbi de Lisboa en Da Luz por el liderato de Portugal.' }
  },
  'Sporting CP': {
    id: 58, league: 'Primeira Liga', short: 'SCP', color: '#16A34A', points: 34, played: 13,
    starPlayer: 'Viktor Gyökeres / Pedro Gonçalves',
    home: { gf: 3.00, ga: 0.57, xgFor: 2.84, xgAgainst: 0.66, shotsFor: 19.6, shotsOnTarget: 7.5, shotsAgainst: 7.3, cornersFor: 7.7, cornersAgainst: 2.9, foulsCommitted: 10.2, yellowCards: 1.6, record: '7G - 0E - 0P' },
    away: { gf: 2.50, ga: 0.83, xgFor: 2.39, xgAgainst: 0.89, shotsFor: 16.9, shotsOnTarget: 6.4, shotsAgainst: 9.4, cornersFor: 6.4, cornersAgainst: 3.7, foulsCommitted: 10.9, yellowCards: 1.8, record: '4G - 1E - 1P' },
    nextMatch: { opponent: 'Benfica', isHome: false, date: 'Sáb 05/12/2026 · 14:30', stadium: 'Estádio da Luz', competition: 'Primeira Liga · J14', refId: 'marciniak', note: 'Visita el Estádio da Luz promediando 2.50 goles a domicilio.' }
  },
  'FC Porto': {
    id: 652, league: 'Primeira Liga', short: 'POR', color: '#1D4ED8', points: 30, played: 13,
    starPlayer: 'Samu Omorodion / Pepê',
    home: { gf: 2.43, ga: 0.57, xgFor: 2.31, xgAgainst: 0.72, shotsFor: 17.4, shotsOnTarget: 6.4, shotsAgainst: 8.2, cornersFor: 6.9, cornersAgainst: 3.3, foulsCommitted: 11.1, yellowCards: 1.9, record: '6G - 1E - 0P' },
    away: { gf: 1.83, ga: 1.00, xgFor: 1.79, xgAgainst: 1.04, shotsFor: 14.6, shotsOnTarget: 5.3, shotsAgainst: 10.5, cornersFor: 5.6, cornersAgainst: 4.2, foulsCommitted: 11.8, yellowCards: 2.1, record: '3G - 2E - 1P' },
    nextMatch: { opponent: 'PSV Eindhoven', isHome: true, date: 'Mié 09/12/2026 · 14:00', stadium: 'Estádio do Dragão', competition: 'UEFA Champions League', refId: 'marciniak', note: 'Cruce europeo de alto voltaje ofensivo en Oporto.' }
  },
  'PSV Eindhoven': {
    id: 682, league: 'Eredivisie', short: 'PSV', color: '#EF4444', points: 36, played: 14,
    starPlayer: 'Luuk de Jong / Malik Tillman',
    home: { gf: 3.29, ga: 0.71, xgFor: 3.05, xgAgainst: 0.78, shotsFor: 20.4, shotsOnTarget: 7.9, shotsAgainst: 7.9, cornersFor: 7.8, cornersAgainst: 3.1, foulsCommitted: 9.4, yellowCards: 1.3, record: '7G - 0E - 0P' },
    away: { gf: 2.57, ga: 1.00, xgFor: 2.44, xgAgainst: 1.04, shotsFor: 17.5, shotsOnTarget: 6.6, shotsAgainst: 10.1, cornersFor: 6.5, cornersAgainst: 3.9, foulsCommitted: 10.1, yellowCards: 1.5, record: '5G - 0E - 2P' },
    nextMatch: { opponent: 'FC Porto', isHome: false, date: 'Mié 09/12/2026 · 14:00', stadium: 'Estádio do Dragão', competition: 'UEFA Champions League', refId: 'marciniak', note: 'Visita Oporto tras anotar 2.57 goles por partido fuera.' }
  },
  'Ajax': {
    id: 610, league: 'Eredivisie', short: 'AJA', color: '#DC2626', points: 32, played: 14,
    starPlayer: 'Brian Brobbey / Kenneth Taylor',
    home: { gf: 2.43, ga: 0.86, xgFor: 2.32, xgAgainst: 0.89, shotsFor: 17.6, shotsOnTarget: 6.5, shotsAgainst: 8.8, cornersFor: 6.8, cornersAgainst: 3.5, foulsCommitted: 10.3, yellowCards: 1.6, record: '6G - 1E - 0P' },
    away: { gf: 1.86, ga: 1.14, xgFor: 1.81, xgAgainst: 1.15, shotsFor: 14.8, shotsOnTarget: 5.4, shotsAgainst: 11.2, cornersFor: 5.6, cornersAgainst: 4.4, foulsCommitted: 11.0, yellowCards: 1.8, record: '4G - 1E - 2P' },
    nextMatch: { opponent: 'Feyenoord', isHome: true, date: 'Dom 06/12/2026 · 07:30', stadium: 'Johan Cruyff ArenA', competition: 'Eredivisie · J15', refId: 'marciniak', note: 'De Klassieker en Ámsterdam.' }
  },
  'Feyenoord': {
    id: 618, league: 'Eredivisie', short: 'FEY', color: '#B91C1C', points: 29, played: 14,
    starPlayer: 'Santiago Giménez / Igor Paixão',
    home: { gf: 2.29, ga: 1.00, xgFor: 2.19, xgAgainst: 0.98, shotsFor: 16.9, shotsOnTarget: 6.2, shotsAgainst: 9.4, cornersFor: 6.6, cornersAgainst: 3.7, foulsCommitted: 10.8, yellowCards: 1.7, record: '5G - 1E - 1P' },
    away: { gf: 2.00, ga: 1.14, xgFor: 1.92, xgAgainst: 1.12, shotsFor: 15.1, shotsOnTarget: 5.5, shotsAgainst: 11.0, cornersFor: 5.8, cornersAgainst: 4.3, foulsCommitted: 11.3, yellowCards: 1.9, record: '4G - 2E - 1P' },
    nextMatch: { opponent: 'Ajax', isHome: false, date: 'Dom 06/12/2026 · 07:30', stadium: 'Johan Cruyff ArenA', competition: 'Eredivisie · J15', refId: 'marciniak', note: 'Clásico neerlandés a domicilio en Ámsterdam.' }
  },

  // ---------------- LALIGA (20 CLUBES) ----------------
  'FC Barcelona': {
    id: 83, league: 'LaLiga', short: 'BAR', color: '#A50044', points: 39, played: 15,
    starPlayer: 'Lamine Yamal / Robert Lewandowski',
    home: { gf: 3.13, ga: 1.00, xgFor: 2.85, xgAgainst: 0.95, shotsFor: 18.8, shotsOnTarget: 7.4, shotsAgainst: 8.6, cornersFor: 6.9, cornersAgainst: 3.2, foulsCommitted: 9.8, yellowCards: 1.4, record: '7G - 0E - 1P' },
    away: { gf: 3.71, ga: 1.14, xgFor: 2.95, xgAgainst: 1.25, shotsFor: 17.6, shotsOnTarget: 6.9, shotsAgainst: 10.4, cornersFor: 6.1, cornersAgainst: 4.5, foulsCommitted: 10.6, yellowCards: 1.7, record: '7G - 0E - 0P' },
    nextMatch: { opponent: 'Celta de Vigo', isHome: true, date: 'Sáb 05/12/2026 · 14:00', stadium: 'Spotify Camp Nou', competition: 'LaLiga · J15', refId: 'martinez_munuera', note: 'Promedia 3.13 goles a favor como local esta campaña.' },
    upcomingFixtures: [
      { opponent: 'Málaga', isHome: false, date: 'Sáb 12/12/2026 · 11:30', stadium: 'La Rosaleda', competition: 'LaLiga · J16', refId: 'alberola_rojas', note: 'Visita La Rosaleda tras golear 3.71 goles de media fuera.' },
      { opponent: 'Real Sociedad', isHome: true, date: 'Sáb 19/12/2026 · 14:00', stadium: 'Spotify Camp Nou', competition: 'LaLiga · J17', refId: 'hernandez_hernandez', note: 'Cierre del año en casa ante una Real Sociedad vulnerable atrás.' },
      { opponent: 'Espanyol', isHome: false, date: 'Dom 03/01/2027 · 13:00', stadium: 'RCDE Stadium', competition: 'LaLiga · J18', refId: 'sanchez_martinez', note: 'Derbi catalán en Cornellà de alta intensidad.' },
      { opponent: 'Osasuna', isHome: false, date: 'Dom 10/01/2027 · 13:00', stadium: 'El Sadar', competition: 'LaLiga · J19', refId: 'munuera_montero', note: 'Cierre de la primera vuelta en El Sadar.' }
    ]
  },
  'Celta de Vigo': {
    id: 459, league: 'LaLiga', short: 'CEL', color: '#38BDF8', points: 18, played: 14,
    starPlayer: 'Iago Aspas / Borja Iglesias',
    home: { gf: 1.57, ga: 1.43, xgFor: 1.48, xgAgainst: 1.39, shotsFor: 12.4, shotsOnTarget: 4.3, shotsAgainst: 13.1, cornersFor: 5.1, cornersAgainst: 5.2, foulsCommitted: 12.6, yellowCards: 2.1, record: '3G - 2E - 2P' },
    away: { gf: 1.14, ga: 1.86, xgFor: 1.18, xgAgainst: 1.78, shotsFor: 10.2, shotsOnTarget: 3.6, shotsAgainst: 15.8, cornersFor: 4.1, cornersAgainst: 6.4, foulsCommitted: 13.4, yellowCards: 2.3, record: '2G - 1E - 4P' },
    nextMatch: { opponent: 'FC Barcelona', isHome: false, date: 'Sáb 05/12/2026 · 14:00', stadium: 'Spotify Camp Nou', competition: 'LaLiga · J15', refId: 'martinez_munuera', note: 'Visita el Spotify Camp Nou tras conceder 15.8 remates por salida.' },
    upcomingFixtures: [
      { opponent: 'Mallorca', isHome: true, date: 'Dom 13/12/2026 · 11:30', stadium: 'Abanca-Balaídos', competition: 'LaLiga · J16', refId: 'munuera_montero', note: 'Regresa a Balaídos frente al bloque sólido del Mallorca.' },
      { opponent: 'Sevilla', isHome: false, date: 'Dom 20/12/2026 · 11:30', stadium: 'Ramón Sánchez-Pizjuán', competition: 'LaLiga · J17', refId: 'gil_manzano', note: 'Salida al Sánchez-Pizjuán antes del parón navideño.' }
    ]
  },
  'Real Madrid': {
    id: 3468, league: 'LaLiga', short: 'RMA', color: '#F59E0B', points: 36, played: 15,
    starPlayer: 'Kylian Mbappé / Vinícius Jr.',
    home: { gf: 2.63, ga: 0.88, xgFor: 2.52, xgAgainst: 0.92, shotsFor: 18.2, shotsOnTarget: 6.8, shotsAgainst: 9.1, cornersFor: 6.8, cornersAgainst: 3.4, foulsCommitted: 9.2, yellowCards: 1.3, record: '7G - 0E - 1P' },
    away: { gf: 2.57, ga: 0.86, xgFor: 2.64, xgAgainst: 1.08, shotsFor: 17.4, shotsOnTarget: 6.7, shotsAgainst: 10.9, cornersFor: 6.1, cornersAgainst: 3.3, foulsCommitted: 8.5, yellowCards: 1.5, record: '5G - 0E - 2P' },
    nextMatch: { opponent: 'Athletic Club', isHome: false, date: 'Dom 06/12/2026 · 09:15', stadium: 'San Mamés', competition: 'LaLiga · J15', refId: 'sanchez_martinez', note: 'Salida exigente a San Mamés promediando 2.57 goles fuera.' },
    upcomingFixtures: [
      { opponent: 'Osasuna', isHome: true, date: 'Dom 13/12/2026 · 14:00', stadium: 'Santiago Bernabéu', competition: 'LaLiga · J16', refId: 'gil_manzano', note: 'Vuelve al Santiago Bernabéu promediando 2.63 goles en casa.' },
      { opponent: 'Deportivo La Coruña', isHome: false, date: 'Dom 20/12/2026 · 14:00', stadium: 'Abanca-Riazor', competition: 'LaLiga · J17', refId: 'munuera_montero', note: 'Visita Riazor para cerrar el año liguero.' },
      { opponent: 'Getafe', isHome: true, date: 'Dom 03/01/2027 · 13:00', stadium: 'Santiago Bernabéu', competition: 'LaLiga · J18', refId: 'gil_manzano', note: 'Derbi madrileño ante el equipo con más faltas de la liga.' },
      { opponent: 'Levante', isHome: true, date: 'Dom 10/01/2027 · 13:00', stadium: 'Santiago Bernabéu', competition: 'LaLiga · J19', refId: 'alberola_rojas', note: 'Cierre de la primera vuelta en el Bernabéu.' }
    ]
  },
  'Athletic Club': {
    id: 13258, league: 'LaLiga', short: 'ATH', color: '#EF4444', points: 25, played: 14,
    starPlayer: 'Nico Williams / Oihan Sancet',
    home: { gf: 1.86, ga: 0.86, xgFor: 1.79, xgAgainst: 0.94, shotsFor: 14.9, shotsOnTarget: 5.2, shotsAgainst: 9.8, cornersFor: 6.4, cornersAgainst: 3.9, foulsCommitted: 13.8, yellowCards: 2.2, record: '5G - 1E - 1P' },
    away: { gf: 1.14, ga: 1.43, xgFor: 1.21, xgAgainst: 1.45, shotsFor: 11.3, shotsOnTarget: 3.9, shotsAgainst: 13.4, cornersFor: 4.6, cornersAgainst: 5.6, foulsCommitted: 14.2, yellowCards: 2.4, record: '2G - 3E - 2P' },
    nextMatch: { opponent: 'Real Madrid', isHome: true, date: 'Dom 06/12/2026 · 09:15', stadium: 'San Mamés', competition: 'LaLiga · J15', refId: 'sanchez_martinez', note: 'Solo encaja 0.86 goles por encuentro en San Mamés.' }
  },
  'Atlético Madrid': {
    id: 7980, league: 'LaLiga', short: 'ATM', color: '#DC2626', points: 34, played: 15,
    starPlayer: 'Julián Álvarez / Antoine Griezmann',
    home: { gf: 2.13, ga: 0.75, xgFor: 1.98, xgAgainst: 0.85, shotsFor: 15.6, shotsOnTarget: 5.7, shotsAgainst: 9.4, cornersFor: 6.2, cornersAgainst: 3.8, foulsCommitted: 12.4, yellowCards: 2.1, record: '6G - 1E - 1P' },
    away: { gf: 1.57, ga: 1.14, xgFor: 1.51, xgAgainst: 1.19, shotsFor: 12.9, shotsOnTarget: 4.6, shotsAgainst: 11.8, cornersFor: 5.1, cornersAgainst: 4.8, foulsCommitted: 13.1, yellowCards: 2.3, record: '4G - 3E - 0P' },
    nextMatch: { opponent: 'Sevilla', isHome: true, date: 'Sáb 05/12/2026 · 11:30', stadium: 'Riyadh Air Metropolitano', competition: 'LaLiga · J15', refId: 'gil_manzano', note: 'Fuerte en el Metropolitano con 6 victorias en 8 partidos.' }
  },
  'Sevilla': {
    id: 676, league: 'LaLiga', short: 'SEV', color: '#DC2626', points: 19, played: 14,
    starPlayer: 'Dodi Lukébakio / Isaac Romero',
    home: { gf: 1.43, ga: 1.43, xgFor: 1.39, xgAgainst: 1.38, shotsFor: 13.1, shotsOnTarget: 4.4, shotsAgainst: 12.9, cornersFor: 5.4, cornersAgainst: 4.9, foulsCommitted: 14.0, yellowCards: 2.4, record: '3G - 2E - 2P' },
    away: { gf: 1.00, ga: 1.86, xgFor: 1.06, xgAgainst: 1.81, shotsFor: 10.4, shotsOnTarget: 3.4, shotsAgainst: 15.5, cornersFor: 4.2, cornersAgainst: 6.1, foulsCommitted: 14.5, yellowCards: 2.5, record: '2G - 2E - 3P' },
    nextMatch: { opponent: 'Atlético Madrid', isHome: false, date: 'Sáb 05/12/2026 · 11:30', stadium: 'Riyadh Air Metropolitano', competition: 'LaLiga · J15', refId: 'gil_manzano', note: 'Salida exigente al Metropolitano.' }
  },
  'Villarreal': {
    id: 3477, league: 'LaLiga', short: 'VIL', color: '#EAB308', points: 26, played: 14,
    starPlayer: 'Álex Baena / Ayoze Pérez',
    home: { gf: 2.00, ga: 1.14, xgFor: 1.92, xgAgainst: 1.18, shotsFor: 15.4, shotsOnTarget: 5.6, shotsAgainst: 11.4, cornersFor: 6.0, cornersAgainst: 4.3, foulsCommitted: 12.1, yellowCards: 2.0, record: '5G - 1E - 1P' },
    away: { gf: 1.43, ga: 1.57, xgFor: 1.45, xgAgainst: 1.52, shotsFor: 12.6, shotsOnTarget: 4.4, shotsAgainst: 14.2, cornersFor: 4.9, cornersAgainst: 5.5, foulsCommitted: 12.8, yellowCards: 2.1, record: '3G - 1E - 3P' },
    nextMatch: { opponent: 'Real Betis', isHome: true, date: 'Dom 06/12/2026 · 11:30', stadium: 'Estadio de la Cerámica', competition: 'LaLiga · J15', refId: 'hernandez_hernandez', note: 'Duelo directo por puestos europeos en La Cerámica.' }
  },
  'Real Betis': {
    id: 485, league: 'LaLiga', short: 'BET', color: '#15803D', points: 24, played: 14,
    starPlayer: 'Giovani Lo Celso / Vitor Roque',
    home: { gf: 1.71, ga: 1.29, xgFor: 1.65, xgAgainst: 1.24, shotsFor: 14.2, shotsOnTarget: 4.8, shotsAgainst: 11.9, cornersFor: 5.8, cornersAgainst: 4.4, foulsCommitted: 12.5, yellowCards: 2.1, record: '4G - 2E - 1P' },
    away: { gf: 1.29, ga: 1.57, xgFor: 1.32, xgAgainst: 1.51, shotsFor: 11.7, shotsOnTarget: 4.0, shotsAgainst: 13.8, cornersFor: 4.7, cornersAgainst: 5.4, foulsCommitted: 13.2, yellowCards: 2.2, record: '2G - 4E - 1P' },
    nextMatch: { opponent: 'Villarreal', isHome: false, date: 'Dom 06/12/2026 · 11:30', stadium: 'Estadio de la Cerámica', competition: 'LaLiga · J15', refId: 'hernandez_hernandez', note: 'Visita La Cerámica tras puntuar en 6 de sus 7 salidas.' }
  },
  'Real Sociedad': {
    id: 594, league: 'LaLiga', short: 'RSO', color: '#2563EB', points: 21, played: 15,
    starPlayer: 'Mikel Oyarzabal / Take Kubo',
    home: { gf: 1.25, ga: 1.88, xgFor: 1.38, xgAgainst: 1.42, shotsFor: 14.6, shotsOnTarget: 4.9, shotsAgainst: 12.4, cornersFor: 6.1, cornersAgainst: 5.4, foulsCommitted: 12.9, yellowCards: 2.1, record: '4G - 0E - 4P' },
    away: { gf: 1.14, ga: 1.29, xgFor: 1.24, xgAgainst: 1.31, shotsFor: 11.8, shotsOnTarget: 4.1, shotsAgainst: 13.0, cornersFor: 4.9, cornersAgainst: 5.5, foulsCommitted: 13.5, yellowCards: 2.2, record: '2G - 3E - 2P' },
    nextMatch: { opponent: 'Valencia', isHome: true, date: 'Sáb 05/12/2026 · 09:15', stadium: 'Reale Arena (Anoeta)', competition: 'LaLiga · J15', refId: 'munuera_montero', note: 'Busca hacerse fuerte en Anoeta frente al Valencia.' }
  },
  'Valencia': {
    id: 214, league: 'LaLiga', short: 'VAL', color: '#F97316', points: 16, played: 14,
    starPlayer: 'Hugo Duro / Pepelu',
    home: { gf: 1.14, ga: 1.57, xgFor: 1.22, xgAgainst: 1.49, shotsFor: 12.3, shotsOnTarget: 4.0, shotsAgainst: 13.6, cornersFor: 5.2, cornersAgainst: 5.1, foulsCommitted: 13.6, yellowCards: 2.3, record: '3G - 1E - 3P' },
    away: { gf: 0.71, ga: 1.86, xgFor: 0.88, xgAgainst: 1.76, shotsFor: 9.5, shotsOnTarget: 3.1, shotsAgainst: 15.9, cornersFor: 4.0, cornersAgainst: 6.3, foulsCommitted: 14.1, yellowCards: 2.4, record: '1G - 3E - 3P' },
    nextMatch: { opponent: 'Real Sociedad', isHome: false, date: 'Sáb 05/12/2026 · 09:15', stadium: 'Reale Arena (Anoeta)', competition: 'LaLiga · J15', refId: 'munuera_montero', note: 'Visita Anoeta buscando sumar su segundo triunfo fuera.' }
  },
  'Osasuna': {
    id: 4591, league: 'LaLiga', short: 'OSA', color: '#DC2626', points: 20, played: 14,
    starPlayer: 'Ante Budimir / Bryan Zaragoza',
    home: { gf: 1.57, ga: 1.14, xgFor: 1.46, xgAgainst: 1.22, shotsFor: 12.8, shotsOnTarget: 4.4, shotsAgainst: 12.1, cornersFor: 5.3, cornersAgainst: 4.8, foulsCommitted: 14.1, yellowCards: 2.3, record: '4G - 2E - 1P' },
    away: { gf: 0.86, ga: 1.71, xgFor: 0.94, xgAgainst: 1.68, shotsFor: 9.4, shotsOnTarget: 3.1, shotsAgainst: 15.4, cornersFor: 3.9, cornersAgainst: 6.2, foulsCommitted: 14.6, yellowCards: 2.5, record: '1G - 3E - 3P' },
    nextMatch: { opponent: 'Alavés', isHome: true, date: 'Dom 06/12/2026 · 07:00', stadium: 'El Sadar', competition: 'LaLiga · J15', refId: 'sanchez_martinez', note: 'Derbi regional en El Sadar de alta intensidad física.' }
  },
  'Alavés': {
    id: 2975, league: 'LaLiga', short: 'ALA', color: '#1D4ED8', points: 19, played: 14,
    starPlayer: 'Carlos Vicente / Kike García',
    home: { gf: 1.43, ga: 1.14, xgFor: 1.35, xgAgainst: 1.21, shotsFor: 12.1, shotsOnTarget: 4.1, shotsAgainst: 12.6, cornersFor: 4.9, cornersAgainst: 5.0, foulsCommitted: 14.4, yellowCards: 2.5, record: '3G - 2E - 2P' },
    away: { gf: 1.00, ga: 1.86, xgFor: 1.05, xgAgainst: 1.79, shotsFor: 9.8, shotsOnTarget: 3.4, shotsAgainst: 15.3, cornersFor: 3.9, cornersAgainst: 6.2, foulsCommitted: 14.8, yellowCards: 2.6, record: '2G - 2E - 3P' },
    nextMatch: { opponent: 'Osasuna', isHome: false, date: 'Dom 06/12/2026 · 07:00', stadium: 'El Sadar', competition: 'LaLiga · J15', refId: 'sanchez_martinez', note: 'Salida a Pamplona con alto promedio de faltas y amarillas.' }
  },
  'Rayo Vallecano': {
    id: 377, league: 'LaLiga', short: 'RAY', color: '#EF4444', points: 18, played: 14,
    starPlayer: 'Isi Palazón / Sergio Camello',
    home: { gf: 1.43, ga: 1.29, xgFor: 1.41, xgAgainst: 1.28, shotsFor: 13.5, shotsOnTarget: 4.5, shotsAgainst: 12.5, cornersFor: 5.6, cornersAgainst: 4.7, foulsCommitted: 14.7, yellowCards: 2.5, record: '3G - 2E - 2P' },
    away: { gf: 1.00, ga: 2.00, xgFor: 1.08, xgAgainst: 1.92, shotsFor: 10.6, shotsOnTarget: 3.5, shotsAgainst: 16.1, cornersFor: 4.3, cornersAgainst: 6.2, foulsCommitted: 15.2, yellowCards: 2.6, record: '2G - 1E - 4P' },
    nextMatch: { opponent: 'Getafe', isHome: true, date: 'Sáb 05/12/2026 · 14:00', stadium: 'Estadio de Vallecas', competition: 'LaLiga · J15', refId: 'gil_manzano', note: 'Derbi del sur de Madrid en Vallecas con alta proyección de tarjetas.' }
  },
  'Getafe': {
    id: 106, league: 'LaLiga', short: 'GET', color: '#2563EB', points: 17, played: 14,
    starPlayer: 'Borja Mayoral / Luis Milla',
    home: { gf: 1.38, ga: 0.96, xgFor: 1.38, xgAgainst: 0.98, shotsFor: 8.6, shotsOnTarget: 2.7, shotsAgainst: 11.1, cornersFor: 4.0, cornersAgainst: 5.2, foulsCommitted: 16.4, yellowCards: 2.9, record: '3G - 2E - 2P' },
    away: { gf: 0.86, ga: 1.57, xgFor: 0.92, xgAgainst: 1.52, shotsFor: 8.4, shotsOnTarget: 2.6, shotsAgainst: 14.9, cornersFor: 3.4, cornersAgainst: 5.9, foulsCommitted: 17.1, yellowCards: 3.1, record: '1G - 3E - 3P' },
    nextMatch: { opponent: 'Elche', isHome: true, date: 'Sáb 05/12/2026 · 14:00', stadium: 'Coliseum', competition: 'LaLiga · J15', refId: 'munuera_montero', note: 'Duelo directo en el Coliseum con alta intensidad física.' }
  },
  'Espanyol': {
    id: 528, league: 'LaLiga', short: 'ESP', color: '#3B82F6', points: 16, played: 14,
    starPlayer: 'Javi Puado / Joan García',
    home: { gf: 1.29, ga: 1.43, xgFor: 1.22, xgAgainst: 1.48, shotsFor: 11.2, shotsOnTarget: 3.7, shotsAgainst: 14.5, cornersFor: 4.5, cornersAgainst: 6.0, foulsCommitted: 13.7, yellowCards: 2.4, record: '3G - 1E - 3P' },
    away: { gf: 0.71, ga: 1.86, xgFor: 0.84, xgAgainst: 1.82, shotsFor: 8.8, shotsOnTarget: 2.9, shotsAgainst: 16.4, cornersFor: 3.6, cornersAgainst: 6.7, foulsCommitted: 14.3, yellowCards: 2.5, record: '1G - 3E - 3P' },
    nextMatch: { opponent: 'Málaga', isHome: true, date: 'Dom 06/12/2026 · 11:30', stadium: 'RCDE Stadium', competition: 'LaLiga · J15', refId: 'alberola_rojas', note: 'Duelo directo por la permanencia en el RCDE Stadium.' }
  },
  'Málaga': {
    id: 522, league: 'LaLiga', short: 'MAL', color: '#0EA5E9', points: 14, played: 14,
    starPlayer: 'Antoñito Cordero / Dioni',
    home: { gf: 1.14, ga: 1.43, xgFor: 1.12, xgAgainst: 1.49, shotsFor: 11.0, shotsOnTarget: 3.5, shotsAgainst: 14.2, cornersFor: 4.4, cornersAgainst: 5.8, foulsCommitted: 13.9, yellowCards: 2.4, record: '2G - 3E - 2P' },
    away: { gf: 0.71, ga: 2.14, xgFor: 0.85, xgAgainst: 2.05, shotsFor: 8.9, shotsOnTarget: 2.8, shotsAgainst: 16.9, cornersFor: 3.5, cornersAgainst: 6.9, foulsCommitted: 14.5, yellowCards: 2.6, record: '1G - 2E - 4P' },
    nextMatch: { opponent: 'Espanyol', isHome: false, date: 'Dom 06/12/2026 · 11:30', stadium: 'RCDE Stadium', competition: 'LaLiga · J15', refId: 'alberola_rojas', note: 'Visita Cornellà buscando mejorar sus números fuera de La Rosaleda.' }
  },
  'Deportivo La Coruña': {
    id: 1099, league: 'LaLiga', short: 'DEP', color: '#1D4ED8', points: 15, played: 14,
    starPlayer: 'Yeremay Hernández / Lucas Pérez',
    home: { gf: 1.29, ga: 1.71, xgFor: 1.25, xgAgainst: 1.64, shotsFor: 11.9, shotsOnTarget: 3.9, shotsAgainst: 14.6, cornersFor: 4.8, cornersAgainst: 5.7, foulsCommitted: 13.1, yellowCards: 2.1, record: '2G - 2E - 3P' },
    away: { gf: 0.86, ga: 2.00, xgFor: 0.92, xgAgainst: 1.91, shotsFor: 9.5, shotsOnTarget: 3.0, shotsAgainst: 16.2, cornersFor: 3.8, cornersAgainst: 6.5, foulsCommitted: 13.8, yellowCards: 2.3, record: '1G - 2E - 4P' },
    nextMatch: { opponent: 'Levante', isHome: true, date: 'Sáb 05/12/2026 · 11:30', stadium: 'Abanca-Riazor', competition: 'LaLiga · J15', refId: 'munuera_montero', note: 'Partido clave en Riazor entre dos equipos con partidos abiertos.' }
  },
  'Levante': {
    id: 3457, league: 'LaLiga', short: 'LEV', color: '#991B1B', points: 13, played: 14,
    starPlayer: 'Carlos Álvarez / José Luis Morales',
    home: { gf: 1.29, ga: 1.86, xgFor: 1.21, xgAgainst: 1.75, shotsFor: 11.4, shotsOnTarget: 3.8, shotsAgainst: 15.1, cornersFor: 4.6, cornersAgainst: 5.9, foulsCommitted: 13.5, yellowCards: 2.2, record: '2G - 2E - 3P' },
    away: { gf: 0.86, ga: 2.14, xgFor: 0.91, xgAgainst: 2.02, shotsFor: 9.1, shotsOnTarget: 3.0, shotsAgainst: 16.8, cornersFor: 3.7, cornersAgainst: 6.6, foulsCommitted: 14.2, yellowCards: 2.4, record: '1G - 2E - 4P' },
    nextMatch: { opponent: 'Deportivo La Coruña', isHome: false, date: 'Sáb 05/12/2026 · 11:30', stadium: 'Abanca-Riazor', competition: 'LaLiga · J15', refId: 'munuera_montero', note: 'Visita Riazor con alta media de goles totales en sus encuentros.' }
  },
  'Elche': {
    id: 1096, league: 'LaLiga', short: 'ELC', color: '#16A34A', points: 12, played: 14,
    starPlayer: 'Mourad / Nico Castro',
    home: { gf: 1.14, ga: 1.86, xgFor: 1.15, xgAgainst: 1.89, shotsFor: 11.1, shotsOnTarget: 3.8, shotsAgainst: 15.7, cornersFor: 4.5, cornersAgainst: 6.1, foulsCommitted: 13.0, yellowCards: 2.0, record: '2G - 1E - 4P' },
    away: { gf: 0.96, ga: 1.38, xgFor: 0.96, xgAgainst: 1.38, shotsFor: 11.1, shotsOnTarget: 3.8, shotsAgainst: 8.6, cornersFor: 3.8, cornersAgainst: 6.1, foulsCommitted: 13.0, yellowCards: 2.2, record: '1G - 2E - 4P' },
    nextMatch: { opponent: 'Getafe', isHome: false, date: 'Sáb 05/12/2026 · 14:00', stadium: 'Coliseum', competition: 'LaLiga · J15', refId: 'munuera_montero', note: 'Visita el Coliseum ante el equipo que más faltas comete en LaLiga.' }
  },
  'Racing Santander': {
    id: 3473, league: 'LaLiga', short: 'RAC', color: '#16A34A', points: 14, played: 14,
    starPlayer: 'Andrés Martín / Iñigo Vicente',
    home: { gf: 1.29, ga: 1.71, xgFor: 1.24, xgAgainst: 1.68, shotsFor: 11.8, shotsOnTarget: 3.9, shotsAgainst: 14.8, cornersFor: 4.7, cornersAgainst: 5.8, foulsCommitted: 13.6, yellowCards: 2.2, record: '2G - 2E - 3P' },
    away: { gf: 0.86, ga: 2.29, xgFor: 0.90, xgAgainst: 2.15, shotsFor: 9.2, shotsOnTarget: 2.9, shotsAgainst: 17.0, cornersFor: 3.7, cornersAgainst: 6.7, foulsCommitted: 14.1, yellowCards: 2.4, record: '1G - 2E - 4P' },
    nextMatch: { opponent: 'Elche', isHome: false, date: 'Dom 06/12/2026 · 09:15', stadium: 'Martínez Valero', competition: 'LaLiga · J15', refId: 'alberola_rojas', note: 'Visita al Elche en duelo directo de la zona baja.' }
  },

  // ---------------- CLUBES ADICIONALES EUROPA & AMÉRICA ----------------
  'Girona': {
    id: 231, league: 'LaLiga', short: 'GIR', color: '#DC2626', points: 22, played: 14,
    starPlayer: 'Bryan Gil / Abel Ruiz',
    home: { gf: 1.86, ga: 1.14, xgFor: 1.78, xgAgainst: 1.12, shotsFor: 14.8, shotsOnTarget: 5.3, shotsAgainst: 10.6, cornersFor: 6.1, cornersAgainst: 4.2, foulsCommitted: 11.5, yellowCards: 1.9, record: '4G - 2E - 1P' },
    away: { gf: 1.29, ga: 1.43, xgFor: 1.31, xgAgainst: 1.40, shotsFor: 12.2, shotsOnTarget: 4.2, shotsAgainst: 13.1, cornersFor: 4.9, cornersAgainst: 5.3, foulsCommitted: 12.2, yellowCards: 2.1, record: '2G - 2E - 3P' },
    nextMatch: { opponent: 'Real Madrid', isHome: true, date: 'Sáb 12/12/2026 · 14:00', stadium: 'Estadi Montilivi', competition: 'LaLiga · J16', refId: 'martinez_munuera', note: 'Recibe al Real Madrid en Montilivi con estilo ofensivo.' }
  },
  'Mallorca': {
    id: 645, league: 'LaLiga', short: 'MLL', color: '#B91C1C', points: 21, played: 14,
    starPlayer: 'Vedat Muriqi / Sergi Darder',
    home: { gf: 1.29, ga: 0.86, xgFor: 1.26, xgAgainst: 0.94, shotsFor: 11.9, shotsOnTarget: 4.1, shotsAgainst: 10.4, cornersFor: 5.2, cornersAgainst: 4.3, foulsCommitted: 13.8, yellowCards: 2.3, record: '4G - 2E - 1P' },
    away: { gf: 1.00, ga: 1.29, xgFor: 1.04, xgAgainst: 1.32, shotsFor: 10.1, shotsOnTarget: 3.4, shotsAgainst: 13.5, cornersFor: 4.2, cornersAgainst: 5.5, foulsCommitted: 14.3, yellowCards: 2.4, record: '2G - 1E - 4P' },
    nextMatch: { opponent: 'Celta de Vigo', isHome: false, date: 'Dom 13/12/2026 · 11:30', stadium: 'Abanca-Balaídos', competition: 'LaLiga · J16', refId: 'munuera_montero', note: 'Salida a Balaídos tras encajar solo 0.86 goles en casa.' }
  },
  'Brighton': {
    id: 78, league: 'Premier League', short: 'BHA', color: '#0284C7', points: 24, played: 14,
    starPlayer: 'Kaoru Mitoma / João Pedro',
    home: { gf: 2.00, ga: 1.29, xgFor: 1.94, xgAgainst: 1.21, shotsFor: 16.2, shotsOnTarget: 5.9, shotsAgainst: 11.4, cornersFor: 6.6, cornersAgainst: 4.4, foulsCommitted: 11.0, yellowCards: 1.8, record: '4G - 3E - 0P' },
    away: { gf: 1.57, ga: 1.57, xgFor: 1.51, xgAgainst: 1.54, shotsFor: 13.6, shotsOnTarget: 4.9, shotsAgainst: 13.8, cornersFor: 5.4, cornersAgainst: 5.2, foulsCommitted: 11.7, yellowCards: 2.0, record: '3G - 0E - 4P' },
    nextMatch: { opponent: 'Fulham', isHome: false, date: 'Sáb 05/12/2026 · 09:00', stadium: 'Craven Cottage', competition: 'Premier League · J15', refId: 'oliver', note: 'Visita Craven Cottage invicto como local pero irregular fuera.' }
  },
  'Fulham': {
    id: 11, league: 'Premier League', short: 'FUL', color: '#334155', points: 22, played: 14,
    starPlayer: 'Raúl Jiménez / Alex Iwobi',
    home: { gf: 1.71, ga: 1.29, xgFor: 1.66, xgAgainst: 1.24, shotsFor: 14.8, shotsOnTarget: 5.2, shotsAgainst: 11.6, cornersFor: 6.1, cornersAgainst: 4.5, foulsCommitted: 11.4, yellowCards: 2.0, record: '4G - 1E - 2P' },
    away: { gf: 1.29, ga: 1.43, xgFor: 1.28, xgAgainst: 1.41, shotsFor: 12.1, shotsOnTarget: 4.3, shotsAgainst: 13.4, cornersFor: 5.0, cornersAgainst: 5.3, foulsCommitted: 12.0, yellowCards: 2.1, record: '2G - 3E - 2P' },
    nextMatch: { opponent: 'Brighton', isHome: true, date: 'Sáb 05/12/2026 · 09:00', stadium: 'Craven Cottage', competition: 'Premier League · J15', refId: 'oliver', note: 'Duelo atractivo en Londres con media alta de córners.' }
  },
  'Nottingham Forest': {
    id: 63, league: 'Premier League', short: 'NFO', color: '#DC2626', points: 25, played: 14,
    starPlayer: 'Chris Wood / Morgan Gibbs-White',
    home: { gf: 1.57, ga: 0.86, xgFor: 1.52, xgAgainst: 0.96, shotsFor: 13.4, shotsOnTarget: 4.7, shotsAgainst: 10.8, cornersFor: 5.5, cornersAgainst: 4.4, foulsCommitted: 11.9, yellowCards: 2.1, record: '4G - 2E - 1P' },
    away: { gf: 1.43, ga: 1.14, xgFor: 1.36, xgAgainst: 1.22, shotsFor: 11.6, shotsOnTarget: 4.1, shotsAgainst: 13.2, cornersFor: 4.6, cornersAgainst: 5.4, foulsCommitted: 12.4, yellowCards: 2.2, record: '3G - 2E - 2P' },
    nextMatch: { opponent: 'Manchester United', isHome: false, date: 'Sáb 05/12/2026 · 11:30', stadium: 'Old Trafford', competition: 'Premier League · J15', refId: 'taylor', note: 'Visita Old Trafford siendo una de las revelaciones de Inglaterra.' }
  },
  'Lazio': {
    id: 43, league: 'Serie A', short: 'LAZ', color: '#38BDF8', points: 28, played: 14,
    starPlayer: 'Valentín Castellanos / Mattia Zaccagni',
    home: { gf: 2.14, ga: 1.00, xgFor: 2.02, xgAgainst: 0.98, shotsFor: 16.4, shotsOnTarget: 6.0, shotsAgainst: 9.8, cornersFor: 6.5, cornersAgainst: 3.9, foulsCommitted: 11.6, yellowCards: 2.0, record: '5G - 1E - 1P' },
    away: { gf: 1.57, ga: 1.29, xgFor: 1.51, xgAgainst: 1.26, shotsFor: 13.5, shotsOnTarget: 4.8, shotsAgainst: 12.2, cornersFor: 5.2, cornersAgainst: 4.8, foulsCommitted: 12.2, yellowCards: 2.2, record: '4G - 0E - 3P' },
    nextMatch: { opponent: 'Napoli', isHome: false, date: 'Dom 06/12/2026 · 13:45', stadium: 'Stadio Diego Armando Maradona', competition: 'Serie A · J15', refId: 'orsato', note: 'Duelo directo de la parte alta de la Serie A en Nápoles.' }
  },
  'Fiorentina': {
    id: 109, league: 'Serie A', short: 'FIO', color: '#7C3AED', points: 28, played: 14,
    starPlayer: 'Moise Kean / Albert Guðmundsson',
    home: { gf: 2.00, ga: 0.86, xgFor: 1.94, xgAgainst: 0.92, shotsFor: 15.8, shotsOnTarget: 5.7, shotsAgainst: 9.5, cornersFor: 6.3, cornersAgainst: 3.8, foulsCommitted: 11.4, yellowCards: 1.9, record: '5G - 1E - 1P' },
    away: { gf: 1.71, ga: 1.00, xgFor: 1.62, xgAgainst: 1.08, shotsFor: 13.8, shotsOnTarget: 4.9, shotsAgainst: 11.6, cornersFor: 5.3, cornersAgainst: 4.6, foulsCommitted: 12.0, yellowCards: 2.1, record: '4G - 1E - 2P' },
    nextMatch: { opponent: 'Bologna', isHome: true, date: 'Dom 06/12/2026 · 08:00', stadium: 'Stadio Artemio Franchi', competition: 'Serie A · J15', refId: 'orsato', note: 'Derbi de los Apeninos en Florencia.' }
  },
  'Bologna': {
    id: 8513, league: 'Serie A', short: 'BOL', color: '#991B1B', points: 22, played: 14,
    starPlayer: 'Riccardo Orsolini / Santiago Castro',
    home: { gf: 1.57, ga: 1.00, xgFor: 1.54, xgAgainst: 1.02, shotsFor: 14.1, shotsOnTarget: 4.9, shotsAgainst: 10.2, cornersFor: 5.7, cornersAgainst: 4.1, foulsCommitted: 11.9, yellowCards: 2.0, record: '3G - 3E - 1P' },
    away: { gf: 1.29, ga: 1.43, xgFor: 1.25, xgAgainst: 1.38, shotsFor: 11.8, shotsOnTarget: 4.1, shotsAgainst: 12.8, cornersFor: 4.7, cornersAgainst: 5.0, foulsCommitted: 12.5, yellowCards: 2.2, record: '2G - 3E - 2P' },
    nextMatch: { opponent: 'Fiorentina', isHome: false, date: 'Dom 06/12/2026 · 08:00', stadium: 'Stadio Artemio Franchi', competition: 'Serie A · J15', refId: 'orsato', note: 'Visita Florencia con alta posesión y presión tras pérdida.' }
  },
  'Lille': {
    id: 690, league: 'Ligue 1', short: 'LIL', color: '#DC2626', points: 26, played: 14,
    starPlayer: 'Jonathan David / Edon Zhegrova',
    home: { gf: 2.00, ga: 0.86, xgFor: 1.92, xgAgainst: 0.90, shotsFor: 15.6, shotsOnTarget: 5.6, shotsAgainst: 9.6, cornersFor: 6.2, cornersAgainst: 3.8, foulsCommitted: 11.1, yellowCards: 1.8, record: '5G - 1E - 1P' },
    away: { gf: 1.43, ga: 1.14, xgFor: 1.41, xgAgainst: 1.16, shotsFor: 13.1, shotsOnTarget: 4.6, shotsAgainst: 11.9, cornersFor: 5.1, cornersAgainst: 4.7, foulsCommitted: 11.7, yellowCards: 2.0, record: '3G - 2E - 2P' },
    nextMatch: { opponent: 'AS Monaco', isHome: true, date: 'Dom 06/12/2026 · 10:00', stadium: 'Stade Pierre-Mauroy', competition: 'Ligue 1 · J15', refId: 'turpin', note: 'Choque directo por el podio de la Ligue 1.' }
  },
  'Celtic': {
    id: 53, league: 'Scottish Premiership', short: 'CEL', color: '#16A34A', points: 38, played: 14,
    starPlayer: 'Kyogo Furuhashi / Nicolas Kühn',
    home: { gf: 3.14, ga: 0.43, xgFor: 2.95, xgAgainst: 0.58, shotsFor: 20.4, shotsOnTarget: 8.0, shotsAgainst: 6.8, cornersFor: 8.2, cornersAgainst: 2.6, foulsCommitted: 8.8, yellowCards: 1.2, record: '7G - 0E - 0P' },
    away: { gf: 2.57, ga: 0.71, xgFor: 2.41, xgAgainst: 0.79, shotsFor: 17.8, shotsOnTarget: 6.8, shotsAgainst: 8.9, cornersFor: 7.0, cornersAgainst: 3.4, foulsCommitted: 9.5, yellowCards: 1.4, record: '6G - 1E - 0P' },
    nextMatch: { opponent: 'Rangers', isHome: true, date: 'Dom 06/12/2026 · 07:00', stadium: 'Celtic Park', competition: 'Scottish Premiership', refId: 'marciniak', note: 'Old Firm Derby en Celtic Park.' }
  },
  'Rangers': {
    id: 62, league: 'Scottish Premiership', short: 'RAN', color: '#1D4ED8', points: 29, played: 14,
    starPlayer: 'Cyriel Dessers / Václav Černý',
    home: { gf: 2.29, ga: 0.71, xgFor: 2.18, xgAgainst: 0.78, shotsFor: 17.5, shotsOnTarget: 6.4, shotsAgainst: 8.4, cornersFor: 7.2, cornersAgainst: 3.2, foulsCommitted: 10.6, yellowCards: 1.8, record: '6G - 1E - 0P' },
    away: { gf: 1.57, ga: 1.14, xgFor: 1.54, xgAgainst: 1.12, shotsFor: 14.2, shotsOnTarget: 5.1, shotsAgainst: 10.9, cornersFor: 5.8, cornersAgainst: 4.3, foulsCommitted: 11.4, yellowCards: 2.1, record: '3G - 2E - 2P' },
    nextMatch: { opponent: 'Celtic', isHome: false, date: 'Dom 06/12/2026 · 07:00', stadium: 'Celtic Park', competition: 'Scottish Premiership', refId: 'marciniak', note: 'Visita Celtic Park en el clásico escocés.' }
  },
  'Galatasaray': {
    id: 34, league: 'Süper Lig', short: 'GAL', color: '#DC2626', points: 37, played: 14,
    starPlayer: 'Victor Osimhen / Mauro Icardi',
    home: { gf: 2.86, ga: 0.86, xgFor: 2.72, xgAgainst: 0.89, shotsFor: 19.2, shotsOnTarget: 7.3, shotsAgainst: 8.7, cornersFor: 7.4, cornersAgainst: 3.3, foulsCommitted: 10.9, yellowCards: 1.9, record: '6G - 1E - 0P' },
    away: { gf: 2.43, ga: 1.00, xgFor: 2.31, xgAgainst: 1.02, shotsFor: 16.8, shotsOnTarget: 6.3, shotsAgainst: 10.4, cornersFor: 6.2, cornersAgainst: 4.1, foulsCommitted: 11.5, yellowCards: 2.1, record: '6G - 0E - 1P' },
    nextMatch: { opponent: 'Fenerbahçe', isHome: false, date: 'Dom 06/12/2026 · 11:00', stadium: 'Şükrü Saracoğlu', competition: 'Süper Lig · J15', refId: 'marciniak', note: 'Derbi Intercontinental de Estambul a domicilio.' }
  },
  'Fenerbahçe': {
    id: 88, league: 'Süper Lig', short: 'FEN', color: '#EAB308', points: 34, played: 14,
    starPlayer: 'Edin Džeko / Dušan Tadić',
    home: { gf: 2.57, ga: 0.71, xgFor: 2.46, xgAgainst: 0.76, shotsFor: 18.4, shotsOnTarget: 6.9, shotsAgainst: 8.2, cornersFor: 7.1, cornersAgainst: 3.1, foulsCommitted: 11.2, yellowCards: 2.0, record: '6G - 0E - 1P' },
    away: { gf: 2.14, ga: 0.86, xgFor: 2.05, xgAgainst: 0.91, shotsFor: 15.9, shotsOnTarget: 5.9, shotsAgainst: 9.8, cornersFor: 6.0, cornersAgainst: 3.9, foulsCommitted: 11.8, yellowCards: 2.2, record: '5G - 1E - 1P' },
    nextMatch: { opponent: 'Galatasaray', isHome: true, date: 'Dom 06/12/2026 · 11:00', stadium: 'Şükrü Saracoğlu', competition: 'Süper Lig · J15', refId: 'marciniak', note: 'Recibe al Galatasaray en el gran derbi de Turquía.' }
  },
  'Boca Juniors': {
    id: 587, league: 'Liga Argentina', short: 'BOC', color: '#1D4ED8', points: 42, played: 24,
    starPlayer: 'Edinson Cavani / Miguel Merentiel',
    home: { gf: 1.83, ga: 0.67, xgFor: 1.76, xgAgainst: 0.74, shotsFor: 15.2, shotsOnTarget: 5.5, shotsAgainst: 8.9, cornersFor: 6.4, cornersAgainst: 3.5, foulsCommitted: 12.8, yellowCards: 2.3, record: '8G - 3E - 1P' },
    away: { gf: 1.17, ga: 1.17, xgFor: 1.19, xgAgainst: 1.15, shotsFor: 11.6, shotsOnTarget: 4.0, shotsAgainst: 12.4, cornersFor: 4.8, cornersAgainst: 5.1, foulsCommitted: 13.6, yellowCards: 2.5, record: '4G - 3E - 5P' },
    nextMatch: { opponent: 'River Plate', isHome: true, date: 'Dom 06/12/2026 · 14:00', stadium: 'La Bombonera', competition: 'Superclásico Argentino', refId: 'marciniak', note: 'Superclásico en La Bombonera con alta intensidad.' }
  },
  'River Plate': {
    id: 10002, league: 'Liga Argentina', short: 'RIV', color: '#DC2626', points: 44, played: 24,
    starPlayer: 'Miguel Borja / Franco Mastantuono',
    home: { gf: 2.08, ga: 0.58, xgFor: 1.98, xgAgainst: 0.69, shotsFor: 16.8, shotsOnTarget: 6.2, shotsAgainst: 8.1, cornersFor: 7.0, cornersAgainst: 3.1, foulsCommitted: 11.4, yellowCards: 1.9, record: '9G - 2E - 1P' },
    away: { gf: 1.33, ga: 1.00, xgFor: 1.35, xgAgainst: 1.04, shotsFor: 12.9, shotsOnTarget: 4.6, shotsAgainst: 11.2, cornersFor: 5.3, cornersAgainst: 4.6, foulsCommitted: 12.3, yellowCards: 2.2, record: '4G - 5E - 3P' },
    nextMatch: { opponent: 'Boca Juniors', isHome: false, date: 'Dom 06/12/2026 · 14:00', stadium: 'La Bombonera', competition: 'Superclásico Argentino', refId: 'marciniak', note: 'Visita La Bombonera en el Superclásico del fútbol argentino.' }
  },
  'Flamengo': {
    id: 1024, league: 'Brasileirão', short: 'FLA', color: '#DC2626', points: 68, played: 36,
    starPlayer: 'Pedro / Giorgian de Arrascaeta',
    home: { gf: 2.11, ga: 0.78, xgFor: 2.04, xgAgainst: 0.82, shotsFor: 16.9, shotsOnTarget: 6.3, shotsAgainst: 9.0, cornersFor: 6.8, cornersAgainst: 3.6, foulsCommitted: 11.6, yellowCards: 2.0, record: '13G - 3E - 2P' },
    away: { gf: 1.56, ga: 1.06, xgFor: 1.51, xgAgainst: 1.09, shotsFor: 13.8, shotsOnTarget: 5.0, shotsAgainst: 11.5, cornersFor: 5.5, cornersAgainst: 4.7, foulsCommitted: 12.2, yellowCards: 2.2, record: '8G - 4E - 6P' },
    nextMatch: { opponent: 'Palmeiras', isHome: true, date: 'Dom 06/12/2026 · 13:00', stadium: 'Maracanã', competition: 'Brasileirão · J37', refId: 'marciniak', note: 'Choque de gigantes brasileños en el Maracanã.' }
  },
  'Palmeiras': {
    id: 3422, league: 'Brasileirão', short: 'PAL', color: '#15803D', points: 70, played: 36,
    starPlayer: 'Estêvão / Raphael Veiga',
    home: { gf: 2.17, ga: 0.67, xgFor: 2.09, xgAgainst: 0.74, shotsFor: 17.2, shotsOnTarget: 6.4, shotsAgainst: 8.6, cornersFor: 7.1, cornersAgainst: 3.4, foulsCommitted: 11.3, yellowCards: 1.9, record: '14G - 2E - 2P' },
    away: { gf: 1.50, ga: 0.94, xgFor: 1.48, xgAgainst: 0.98, shotsFor: 13.6, shotsOnTarget: 4.9, shotsAgainst: 11.1, cornersFor: 5.4, cornersAgainst: 4.5, foulsCommitted: 12.0, yellowCards: 2.1, record: '8G - 4E - 6P' },
    nextMatch: { opponent: 'Flamengo', isHome: false, date: 'Dom 06/12/2026 · 13:00', stadium: 'Maracanã', competition: 'Brasileirão · J37', refId: 'marciniak', note: 'Visita el Maracanã defendiendo el liderato del Brasileirão.' }
  },

  // ---------------- RESTO COMPLETO DE EQUIPOS POR LIGA ----------------
  // Premier League (20 clubes completos)
  'Bournemouth': {
    id: 52, league: 'Premier League', short: 'BOU', color: '#DC2626', points: 21, played: 14,
    starPlayer: 'Evanilson / Antoine Semenyo',
    home: { gf: 1.71, ga: 1.14, xgFor: 1.65, xgAgainst: 1.12, shotsFor: 15.1, shotsOnTarget: 5.3, shotsAgainst: 11.4, cornersFor: 6.2, cornersAgainst: 4.5, foulsCommitted: 12.0, yellowCards: 2.1, record: '4G - 1E - 2P' },
    away: { gf: 1.29, ga: 1.57, xgFor: 1.26, xgAgainst: 1.51, shotsFor: 12.3, shotsOnTarget: 4.2, shotsAgainst: 13.9, cornersFor: 5.0, cornersAgainst: 5.6, foulsCommitted: 12.6, yellowCards: 2.3, record: '2G - 2E - 3P' },
    nextMatch: { opponent: 'Ipswich Town', isHome: false, date: 'Dom 06/12/2026 · 08:00', stadium: 'Portman Road', competition: 'Premier League · J15', refId: 'taylor', note: 'Visita Portman Road con estilo vertical y alta presión.' }
  },
  'Brentford': {
    id: 236, league: 'Premier League', short: 'BRE', color: '#EF4444', points: 23, played: 14,
    starPlayer: 'Bryan Mbeumo / Yoane Wissa',
    home: { gf: 2.43, ga: 1.29, xgFor: 2.21, xgAgainst: 1.22, shotsFor: 15.8, shotsOnTarget: 5.9, shotsAgainst: 11.8, cornersFor: 6.0, cornersAgainst: 4.6, foulsCommitted: 10.9, yellowCards: 1.8, record: '6G - 1E - 0P' },
    away: { gf: 1.00, ga: 1.86, xgFor: 1.08, xgAgainst: 1.79, shotsFor: 10.9, shotsOnTarget: 3.8, shotsAgainst: 15.4, cornersFor: 4.4, cornersAgainst: 6.1, foulsCommitted: 11.6, yellowCards: 2.0, record: '1G - 1E - 5P' },
    nextMatch: { opponent: 'Newcastle United', isHome: true, date: 'Sáb 05/12/2026 · 09:00', stadium: 'Gtech Community Stadium', competition: 'Premier League · J15', refId: 'oliver', note: 'Invicto en casa (6G-1E) promediando 2.43 goles.' }
  },
  'Crystal Palace': {
    id: 51, league: 'Premier League', short: 'CRY', color: '#1D4ED8', points: 13, played: 14,
    starPlayer: 'Eberechi Eze / Jean-Philippe Mateta',
    home: { gf: 1.14, ga: 1.29, xgFor: 1.24, xgAgainst: 1.25, shotsFor: 12.6, shotsOnTarget: 4.2, shotsAgainst: 12.2, cornersFor: 5.3, cornersAgainst: 4.9, foulsCommitted: 12.1, yellowCards: 2.1, record: '2G - 2E - 3P' },
    away: { gf: 0.86, ga: 1.57, xgFor: 0.96, xgAgainst: 1.54, shotsFor: 10.4, shotsOnTarget: 3.5, shotsAgainst: 14.3, cornersFor: 4.3, cornersAgainst: 5.8, foulsCommitted: 12.7, yellowCards: 2.3, record: '1G - 2E - 4P' },
    nextMatch: { opponent: 'Manchester City', isHome: true, date: 'Sáb 05/12/2026 · 09:00', stadium: 'Selhurst Park', competition: 'Premier League · J15', refId: 'taylor', note: 'Recibe al Manchester City en Selhurst Park.' }
  },
  'Ipswich Town': {
    id: 116, league: 'Premier League', short: 'IPS', color: '#2563EB', points: 11, played: 14,
    starPlayer: 'Liam Delap / Omari Hutchinson',
    home: { gf: 1.14, ga: 1.57, xgFor: 1.12, xgAgainst: 1.54, shotsFor: 11.2, shotsOnTarget: 3.8, shotsAgainst: 14.1, cornersFor: 4.6, cornersAgainst: 5.7, foulsCommitted: 12.8, yellowCards: 2.3, record: '1G - 3E - 3P' },
    away: { gf: 0.86, ga: 2.00, xgFor: 0.91, xgAgainst: 1.92, shotsFor: 9.4, shotsOnTarget: 3.1, shotsAgainst: 16.2, cornersFor: 3.8, cornersAgainst: 6.5, foulsCommitted: 13.4, yellowCards: 2.5, record: '1G - 2E - 4P' },
    nextMatch: { opponent: 'Bournemouth', isHome: true, date: 'Dom 06/12/2026 · 08:00', stadium: 'Portman Road', competition: 'Premier League · J15', refId: 'taylor', note: 'Busca su segundo triunfo en casa en Portman Road.' }
  },
  'Leicester City': {
    id: 42, league: 'Premier League', short: 'LEI', color: '#1D4ED8', points: 13, played: 14,
    starPlayer: 'Jamie Vardy / Facundo Buonanotte',
    home: { gf: 1.29, ga: 1.57, xgFor: 1.21, xgAgainst: 1.52, shotsFor: 11.6, shotsOnTarget: 4.0, shotsAgainst: 14.4, cornersFor: 4.8, cornersAgainst: 5.8, foulsCommitted: 12.3, yellowCards: 2.2, record: '2G - 2E - 3P' },
    away: { gf: 1.00, ga: 2.00, xgFor: 0.98, xgAgainst: 1.94, shotsFor: 9.8, shotsOnTarget: 3.3, shotsAgainst: 16.5, cornersFor: 4.0, cornersAgainst: 6.6, foulsCommitted: 12.9, yellowCards: 2.4, record: '1G - 2E - 4P' },
    nextMatch: { opponent: 'Brighton', isHome: true, date: 'Dom 06/12/2026 · 08:00', stadium: 'King Power Stadium', competition: 'Premier League · J15', refId: 'oliver', note: 'Partido abierto en el King Power Stadium.' }
  },
  'Southampton': {
    id: 65, league: 'Premier League', short: 'SOU', color: '#DC2626', points: 8, played: 14,
    starPlayer: 'Tyler Dibling / Cameron Archer',
    home: { gf: 1.00, ga: 1.71, xgFor: 1.08, xgAgainst: 1.65, shotsFor: 11.4, shotsOnTarget: 3.7, shotsAgainst: 14.8, cornersFor: 4.7, cornersAgainst: 5.9, foulsCommitted: 12.5, yellowCards: 2.3, record: '1G - 1E - 5P' },
    away: { gf: 0.71, ga: 2.14, xgFor: 0.84, xgAgainst: 2.04, shotsFor: 9.2, shotsOnTarget: 3.0, shotsAgainst: 16.8, cornersFor: 3.7, cornersAgainst: 6.7, foulsCommitted: 13.1, yellowCards: 2.5, record: '1G - 1E - 5P' },
    nextMatch: { opponent: 'Aston Villa', isHome: false, date: 'Sáb 05/12/2026 · 09:00', stadium: 'Villa Park', competition: 'Premier League · J15', refId: 'oliver', note: 'Complicada salida a Villa Park.' }
  },
  'Wolverhampton': {
    id: 29, league: 'Premier League', short: 'WOL', color: '#F59E0B', points: 11, played: 14,
    starPlayer: 'Matheus Cunha / Jørgen Strand Larsen',
    home: { gf: 1.43, ga: 1.86, xgFor: 1.35, xgAgainst: 1.76, shotsFor: 12.2, shotsOnTarget: 4.3, shotsAgainst: 14.6, cornersFor: 5.0, cornersAgainst: 5.7, foulsCommitted: 12.7, yellowCards: 2.4, record: '2G - 1E - 4P' },
    away: { gf: 1.14, ga: 2.14, xgFor: 1.11, xgAgainst: 2.01, shotsFor: 10.5, shotsOnTarget: 3.6, shotsAgainst: 16.3, cornersFor: 4.2, cornersAgainst: 6.4, foulsCommitted: 13.3, yellowCards: 2.5, record: '1G - 1E - 5P' },
    nextMatch: { opponent: 'West Ham United', isHome: false, date: 'Lun 07/12/2026 · 14:00', stadium: 'London Stadium', competition: 'Premier League · J15', refId: 'taylor', note: 'Partidos de los Wolves promedian más de 3.3 goles.' }
  },

  // Bundesliga (18 clubes completos)
  'SC Freiburg': {
    id: 3543, league: 'Bundesliga', short: 'SCF', color: '#DC2626', points: 22, played: 13,
    starPlayer: 'Vincenzo Grifo / Ritsu Doan',
    home: { gf: 1.86, ga: 1.00, xgFor: 1.78, xgAgainst: 1.04, shotsFor: 14.8, shotsOnTarget: 5.3, shotsAgainst: 10.6, cornersFor: 5.9, cornersAgainst: 4.2, foulsCommitted: 10.8, yellowCards: 1.7, record: '4G - 1E - 2P' },
    away: { gf: 1.17, ga: 1.50, xgFor: 1.21, xgAgainst: 1.46, shotsFor: 11.9, shotsOnTarget: 4.1, shotsAgainst: 13.4, cornersFor: 4.8, cornersAgainst: 5.3, foulsCommitted: 11.5, yellowCards: 1.9, record: '2G - 3E - 1P' },
    nextMatch: { opponent: 'TSG Hoffenheim', isHome: false, date: 'Dom 06/12/2026 · 10:30', stadium: 'PreZero Arena', competition: 'Bundesliga · J14', refId: 'zwayer', note: 'Visita Sinsheim buscando consolidarse en zona europea.' }
  },
  'Borussia Mönchengladbach': {
    id: 683, league: 'Bundesliga', short: 'BMG', color: '#16A34A', points: 20, played: 13,
    starPlayer: 'Tim Kleindienst / Alassane Pléa',
    home: { gf: 2.00, ga: 1.14, xgFor: 1.91, xgAgainst: 1.16, shotsFor: 15.2, shotsOnTarget: 5.5, shotsAgainst: 11.3, cornersFor: 5.8, cornersAgainst: 4.4, foulsCommitted: 11.1, yellowCards: 1.8, record: '4G - 1E - 2P' },
    away: { gf: 1.17, ga: 1.67, xgFor: 1.22, xgAgainst: 1.61, shotsFor: 12.1, shotsOnTarget: 4.2, shotsAgainst: 14.1, cornersFor: 4.7, cornersAgainst: 5.4, foulsCommitted: 11.8, yellowCards: 2.0, record: '2G - 1E - 3P' },
    nextMatch: { opponent: 'Borussia Dortmund', isHome: true, date: 'Sáb 05/12/2026 · 11:30', stadium: 'Borussia-Park', competition: 'Bundesliga · J14', refId: 'zwayer', note: 'Borussen-Derby de alta intensidad ofensiva.' }
  },
  'VfL Wolfsburg': {
    id: 510, league: 'Bundesliga', short: 'WOB', color: '#16A34A', points: 20, played: 13,
    starPlayer: 'Mohamed Amoura / Jonas Wind',
    home: { gf: 1.86, ga: 1.29, xgFor: 1.76, xgAgainst: 1.26, shotsFor: 14.4, shotsOnTarget: 5.1, shotsAgainst: 11.7, cornersFor: 5.5, cornersAgainst: 4.6, foulsCommitted: 11.9, yellowCards: 2.0, record: '3G - 2E - 2P' },
    away: { gf: 1.67, ga: 1.33, xgFor: 1.58, xgAgainst: 1.38, shotsFor: 13.1, shotsOnTarget: 4.7, shotsAgainst: 12.8, cornersFor: 4.9, cornersAgainst: 5.1, foulsCommitted: 12.4, yellowCards: 2.2, record: '3G - 0E - 3P' },
    nextMatch: { opponent: 'Mainz 05', isHome: true, date: 'Dom 06/12/2026 · 08:30', stadium: 'Volkswagen Arena', competition: 'Bundesliga · J14', refId: 'zwayer', note: 'Duelo directo de la zona media-alta.' }
  },
  'Mainz 05': {
    id: 794, league: 'Bundesliga', short: 'M05', color: '#DC2626', points: 19, played: 13,
    starPlayer: 'Jonathan Burkardt / Nadiem Amiri',
    home: { gf: 1.57, ga: 1.14, xgFor: 1.52, xgAgainst: 1.15, shotsFor: 13.8, shotsOnTarget: 4.8, shotsAgainst: 11.4, cornersFor: 5.4, cornersAgainst: 4.5, foulsCommitted: 12.3, yellowCards: 2.1, record: '3G - 2E - 2P' },
    away: { gf: 1.50, ga: 1.33, xgFor: 1.44, xgAgainst: 1.36, shotsFor: 12.4, shotsOnTarget: 4.3, shotsAgainst: 12.9, cornersFor: 4.7, cornersAgainst: 5.2, foulsCommitted: 12.8, yellowCards: 2.3, record: '2G - 2E - 2P' },
    nextMatch: { opponent: 'VfL Wolfsburg', isHome: false, date: 'Dom 06/12/2026 · 08:30', stadium: 'Volkswagen Arena', competition: 'Bundesliga · J14', refId: 'zwayer', note: 'Visita Wolfsburgo tras mostrar gran pegada fuera.' }
  },
  'Werder Bremen': {
    id: 82, league: 'Bundesliga', short: 'SVW', color: '#15803D', points: 19, played: 13,
    starPlayer: 'Marvin Ducksch / Mitchell Weiser',
    home: { gf: 1.57, ga: 1.43, xgFor: 1.51, xgAgainst: 1.39, shotsFor: 13.6, shotsOnTarget: 4.7, shotsAgainst: 12.3, cornersFor: 5.3, cornersAgainst: 4.7, foulsCommitted: 11.6, yellowCards: 1.9, record: '3G - 2E - 2P' },
    away: { gf: 1.50, ga: 1.67, xgFor: 1.42, xgAgainst: 1.62, shotsFor: 12.1, shotsOnTarget: 4.2, shotsAgainst: 13.8, cornersFor: 4.6, cornersAgainst: 5.4, foulsCommitted: 12.2, yellowCards: 2.1, record: '2G - 2E - 2P' },
    nextMatch: { opponent: 'VfL Bochum', isHome: false, date: 'Sáb 05/12/2026 · 08:30', stadium: 'Vonovia Ruhrstadion', competition: 'Bundesliga · J14', refId: 'zwayer', note: 'Salida a Bochum ante el colista.' }
  },
  'Union Berlin': {
    id: 1079, league: 'Bundesliga', short: 'FCU', color: '#B91C1C', points: 17, played: 13,
    starPlayer: 'Benedict Hollerbach / Kevin Vogt',
    home: { gf: 1.29, ga: 0.86, xgFor: 1.26, xgAgainst: 0.94, shotsFor: 12.2, shotsOnTarget: 4.1, shotsAgainst: 10.8, cornersFor: 5.1, cornersAgainst: 4.3, foulsCommitted: 12.6, yellowCards: 2.1, record: '3G - 2E - 2P' },
    away: { gf: 0.83, ga: 1.33, xgFor: 0.91, xgAgainst: 1.34, shotsFor: 10.1, shotsOnTarget: 3.4, shotsAgainst: 13.2, cornersFor: 4.2, cornersAgainst: 5.3, foulsCommitted: 13.1, yellowCards: 2.3, record: '1G - 3E - 2P' },
    nextMatch: { opponent: 'VfB Stuttgart', isHome: false, date: 'Sáb 05/12/2026 · 08:30', stadium: 'MHPArena', competition: 'Bundesliga · J14', refId: 'zwayer', note: 'Bloque defensivo sólido que promedia pocos goles.' }
  },
  'FC Augsburg': {
    id: 90, league: 'Bundesliga', short: 'FCA', color: '#DC2626', points: 16, played: 13,
    starPlayer: 'Phillip Tietz / Alexis Claude-Maurice',
    home: { gf: 1.57, ga: 1.29, xgFor: 1.48, xgAgainst: 1.28, shotsFor: 13.1, shotsOnTarget: 4.5, shotsAgainst: 12.1, cornersFor: 5.0, cornersAgainst: 4.8, foulsCommitted: 12.9, yellowCards: 2.2, record: '3G - 2E - 2P' },
    away: { gf: 0.83, ga: 2.00, xgFor: 0.92, xgAgainst: 1.91, shotsFor: 10.2, shotsOnTarget: 3.4, shotsAgainst: 15.1, cornersFor: 4.0, cornersAgainst: 5.9, foulsCommitted: 13.5, yellowCards: 2.4, record: '1G - 2E - 3P' },
    nextMatch: { opponent: 'Eintracht Frankfurt', isHome: false, date: 'Sáb 05/12/2026 · 08:30', stadium: 'Deutsche Bank Park', competition: 'Bundesliga · J14', refId: 'zwayer', note: 'Visita Frankfurt tras conceder 2.00 goles por salida.' }
  },
  'TSG Hoffenheim': {
    id: 2726, league: 'Bundesliga', short: 'TSG', color: '#2563EB', points: 14, played: 13,
    starPlayer: 'Andrej Kramarić / Adam Hložek',
    home: { gf: 1.71, ga: 1.71, xgFor: 1.62, xgAgainst: 1.64, shotsFor: 14.2, shotsOnTarget: 5.0, shotsAgainst: 13.6, cornersFor: 5.4, cornersAgainst: 5.1, foulsCommitted: 12.1, yellowCards: 2.0, record: '3G - 1E - 3P' },
    away: { gf: 1.00, ga: 1.83, xgFor: 1.08, xgAgainst: 1.78, shotsFor: 11.4, shotsOnTarget: 3.9, shotsAgainst: 14.8, cornersFor: 4.4, cornersAgainst: 5.7, foulsCommitted: 12.7, yellowCards: 2.2, record: '1G - 1E - 4P' },
    nextMatch: { opponent: 'SC Freiburg', isHome: true, date: 'Dom 06/12/2026 · 10:30', stadium: 'PreZero Arena', competition: 'Bundesliga · J14', refId: 'zwayer', note: 'Derbi de Baden-Württemberg con tendencia a goles.' }
  },
  'FC St. Pauli': {
    id: 353, league: 'Bundesliga', short: 'STP', color: '#78350F', points: 11, played: 13,
    starPlayer: 'Johannes Eggestein / Jackson Irvine',
    home: { gf: 1.00, ga: 1.14, xgFor: 1.08, xgAgainst: 1.18, shotsFor: 11.4, shotsOnTarget: 3.8, shotsAgainst: 12.2, cornersFor: 4.7, cornersAgainst: 4.9, foulsCommitted: 12.4, yellowCards: 2.1, record: '2G - 1E - 4P' },
    away: { gf: 0.83, ga: 1.67, xgFor: 0.91, xgAgainst: 1.62, shotsFor: 9.8, shotsOnTarget: 3.2, shotsAgainst: 14.3, cornersFor: 4.0, cornersAgainst: 5.6, foulsCommitted: 13.0, yellowCards: 2.3, record: '1G - 1E - 4P' },
    nextMatch: { opponent: 'Bayer Leverkusen', isHome: false, date: 'Sáb 05/12/2026 · 08:30', stadium: 'BayArena', competition: 'Bundesliga · J14', refId: 'zwayer', note: 'Exigente visita al BayArena.' }
  },
  '1. FC Heidenheim': {
    id: 2831, league: 'Bundesliga', short: 'HDH', color: '#DC2626', points: 10, played: 13,
    starPlayer: 'Marvin Pieringer / Paul Wanner',
    home: { gf: 1.29, ga: 1.71, xgFor: 1.24, xgAgainst: 1.66, shotsFor: 11.8, shotsOnTarget: 4.0, shotsAgainst: 14.1, cornersFor: 4.8, cornersAgainst: 5.4, foulsCommitted: 12.5, yellowCards: 2.1, record: '2G - 1E - 4P' },
    away: { gf: 1.00, ga: 2.00, xgFor: 1.02, xgAgainst: 1.92, shotsFor: 10.1, shotsOnTarget: 3.4, shotsAgainst: 15.4, cornersFor: 4.1, cornersAgainst: 6.0, foulsCommitted: 13.1, yellowCards: 2.3, record: '1G - 0E - 5P' },
    nextMatch: { opponent: 'Bayern München', isHome: false, date: 'Sáb 05/12/2026 · 08:30', stadium: 'Allianz Arena', competition: 'Bundesliga · J14', refId: 'zwayer', note: 'Visita al Bayern en Múnich.' }
  },
  'Holstein Kiel': {
    id: 2834, league: 'Bundesliga', short: 'KIE', color: '#1D4ED8', points: 8, played: 13,
    starPlayer: 'Shuto Machino / Steven Skrzybski',
    home: { gf: 1.14, ga: 2.00, xgFor: 1.12, xgAgainst: 1.91, shotsFor: 11.1, shotsOnTarget: 3.7, shotsAgainst: 15.2, cornersFor: 4.4, cornersAgainst: 5.8, foulsCommitted: 12.8, yellowCards: 2.2, record: '1G - 2E - 4P' },
    away: { gf: 1.00, ga: 2.33, xgFor: 0.98, xgAgainst: 2.18, shotsFor: 9.6, shotsOnTarget: 3.2, shotsAgainst: 16.6, cornersFor: 3.8, cornersAgainst: 6.4, foulsCommitted: 13.4, yellowCards: 2.4, record: '1G - 0E - 5P' },
    nextMatch: { opponent: 'RB Leipzig', isHome: true, date: 'Sáb 05/12/2026 · 08:30', stadium: 'Holstein-Stadion', competition: 'Bundesliga · J14', refId: 'zwayer', note: 'Recibe al RB Leipzig con defensa vulnerable.' }
  },
  'VfL Bochum': {
    id: 1087, league: 'Bundesliga', short: 'BOC', color: '#2563EB', points: 5, played: 13,
    starPlayer: 'Philipp Hofmann / Moritz Broschinski',
    home: { gf: 1.00, ga: 2.14, xgFor: 1.06, xgAgainst: 1.98, shotsFor: 11.3, shotsOnTarget: 3.8, shotsAgainst: 15.5, cornersFor: 4.6, cornersAgainst: 5.9, foulsCommitted: 13.2, yellowCards: 2.4, record: '1G - 1E - 5P' },
    away: { gf: 0.67, ga: 2.50, xgFor: 0.82, xgAgainst: 2.31, shotsFor: 9.1, shotsOnTarget: 2.9, shotsAgainst: 17.2, cornersFor: 3.7, cornersAgainst: 6.6, foulsCommitted: 13.8, yellowCards: 2.6, record: '0G - 1E - 5P' },
    nextMatch: { opponent: 'Werder Bremen', isHome: true, date: 'Sáb 05/12/2026 · 08:30', stadium: 'Vonovia Ruhrstadion', competition: 'Bundesliga · J14', refId: 'zwayer', note: 'Busca salir del fondo de la tabla en casa.' }
  },

  // Serie A (20 clubes completos)
  'Udinese': {
    id: 346, league: 'Serie A', short: 'UDI', color: '#334155', points: 20, played: 14,
    starPlayer: 'Lorenzo Lucca / Florian Thauvin',
    home: { gf: 1.43, ga: 1.14, xgFor: 1.38, xgAgainst: 1.16, shotsFor: 12.9, shotsOnTarget: 4.4, shotsAgainst: 11.8, cornersFor: 5.2, cornersAgainst: 4.6, foulsCommitted: 12.5, yellowCards: 2.2, record: '4G - 0E - 3P' },
    away: { gf: 1.14, ga: 1.57, xgFor: 1.12, xgAgainst: 1.51, shotsFor: 10.8, shotsOnTarget: 3.7, shotsAgainst: 13.9, cornersFor: 4.4, cornersAgainst: 5.5, foulsCommitted: 13.1, yellowCards: 2.4, record: '2G - 2E - 3P' },
    nextMatch: { opponent: 'Monza', isHome: false, date: 'Lun 07/12/2026 · 13:45', stadium: 'U-Power Stadium', competition: 'Serie A · J15', refId: 'orsato', note: 'Visita Monza buscando volver a sumar de a tres.' }
  },
  'Torino': {
    id: 613, league: 'Serie A', short: 'TOR', color: '#7C2D12', points: 18, played: 14,
    starPlayer: 'Ché Adams / Nikola Vlašić',
    home: { gf: 1.14, ga: 1.14, xgFor: 1.18, xgAgainst: 1.12, shotsFor: 12.1, shotsOnTarget: 4.1, shotsAgainst: 11.4, cornersFor: 4.9, cornersAgainst: 4.5, foulsCommitted: 12.8, yellowCards: 2.3, record: '3G - 1E - 3P' },
    away: { gf: 1.14, ga: 1.43, xgFor: 1.12, xgAgainst: 1.41, shotsFor: 10.6, shotsOnTarget: 3.6, shotsAgainst: 13.5, cornersFor: 4.3, cornersAgainst: 5.3, foulsCommitted: 13.4, yellowCards: 2.5, record: '2G - 2E - 3P' },
    nextMatch: { opponent: 'Genoa', isHome: false, date: 'Sáb 05/12/2026 · 08:00', stadium: 'Luigi Ferraris', competition: 'Serie A · J15', refId: 'orsato', note: 'Salida física a Génova.' }
  },
  'Empoli': {
    id: 398, league: 'Serie A', short: 'EMP', color: '#2563EB', points: 17, played: 14,
    starPlayer: 'Lorenzo Colombo / Sebastiano Esposito',
    home: { gf: 0.86, ga: 0.86, xgFor: 0.96, xgAgainst: 0.98, shotsFor: 10.8, shotsOnTarget: 3.6, shotsAgainst: 11.6, cornersFor: 4.5, cornersAgainst: 4.7, foulsCommitted: 12.6, yellowCards: 2.2, record: '2G - 3E - 2P' },
    away: { gf: 1.00, ga: 1.14, xgFor: 1.02, xgAgainst: 1.21, shotsFor: 9.8, shotsOnTarget: 3.3, shotsAgainst: 13.2, cornersFor: 4.0, cornersAgainst: 5.4, foulsCommitted: 13.2, yellowCards: 2.4, record: '2G - 2E - 3P' },
    nextMatch: { opponent: 'Hellas Verona', isHome: false, date: 'Dom 06/12/2026 · 08:00', stadium: 'Marcantonio Bentegodi', competition: 'Serie A · J15', refId: 'orsato', note: 'Equipo de marcadores muy cerrados.' }
  },
  'Parma': {
    id: 397, league: 'Serie A', short: 'PAR', color: '#EAB308', points: 15, played: 14,
    starPlayer: 'Dennis Man / Ange-Yoan Bonny',
    home: { gf: 1.57, ga: 1.57, xgFor: 1.48, xgAgainst: 1.52, shotsFor: 13.4, shotsOnTarget: 4.7, shotsAgainst: 13.2, cornersFor: 5.2, cornersAgainst: 5.0, foulsCommitted: 11.8, yellowCards: 2.0, record: '2G - 2E - 3P' },
    away: { gf: 1.14, ga: 1.57, xgFor: 1.16, xgAgainst: 1.54, shotsFor: 11.2, shotsOnTarget: 3.9, shotsAgainst: 14.4, cornersFor: 4.4, cornersAgainst: 5.6, foulsCommitted: 12.4, yellowCards: 2.2, record: '1G - 4E - 2P' },
    nextMatch: { opponent: 'Inter de Milán', isHome: false, date: 'Vie 04/12/2026 · 11:30', stadium: 'San Siro', competition: 'Serie A · J15', refId: 'orsato', note: 'Visita San Siro con propuesta ofensiva.' }
  },
  'Cagliari': {
    id: 344, league: 'Serie A', short: 'CAG', color: '#991B1B', points: 14, played: 14,
    starPlayer: 'Roberto Piccoli / Nadir Zortea',
    home: { gf: 1.29, ga: 1.57, xgFor: 1.24, xgAgainst: 1.49, shotsFor: 12.4, shotsOnTarget: 4.2, shotsAgainst: 13.5, cornersFor: 5.0, cornersAgainst: 5.1, foulsCommitted: 12.7, yellowCards: 2.3, record: '2G - 2E - 3P' },
    away: { gf: 0.86, ga: 1.71, xgFor: 0.92, xgAgainst: 1.66, shotsFor: 10.1, shotsOnTarget: 3.4, shotsAgainst: 14.8, cornersFor: 4.1, cornersAgainst: 5.8, foulsCommitted: 13.3, yellowCards: 2.5, record: '1G - 3E - 3P' },
    nextMatch: { opponent: 'Fiorentina', isHome: false, date: 'Dom 06/12/2026 · 05:30', stadium: 'Stadio Artemio Franchi', competition: 'Serie A · J15', refId: 'orsato', note: 'Salida a Florencia.' }
  },
  'Genoa': {
    id: 107, league: 'Serie A', short: 'GEN', color: '#B91C1C', points: 14, played: 14,
    starPlayer: 'Andrea Pinamonti / Morten Frendrup',
    home: { gf: 1.00, ga: 1.57, xgFor: 1.08, xgAgainst: 1.48, shotsFor: 11.4, shotsOnTarget: 3.8, shotsAgainst: 13.6, cornersFor: 4.7, cornersAgainst: 5.2, foulsCommitted: 12.9, yellowCards: 2.3, record: '1G - 4E - 2P' },
    away: { gf: 0.86, ga: 1.71, xgFor: 0.91, xgAgainst: 1.65, shotsFor: 9.7, shotsOnTarget: 3.2, shotsAgainst: 14.9, cornersFor: 3.9, cornersAgainst: 5.9, foulsCommitted: 13.5, yellowCards: 2.5, record: '2G - 1E - 4P' },
    nextMatch: { opponent: 'Torino', isHome: true, date: 'Sáb 05/12/2026 · 08:00', stadium: 'Luigi Ferraris', competition: 'Serie A · J15', refId: 'orsato', note: 'Busca su segundo triunfo en Marassi.' }
  },
  'Lecce': {
    id: 7790, league: 'Serie A', short: 'LEC', color: '#EAB308', points: 13, played: 14,
    starPlayer: 'Nikola Krstović / Patrick Dorgu',
    home: { gf: 0.86, ga: 1.43, xgFor: 0.98, xgAgainst: 1.39, shotsFor: 11.2, shotsOnTarget: 3.7, shotsAgainst: 13.4, cornersFor: 4.6, cornersAgainst: 5.2, foulsCommitted: 12.6, yellowCards: 2.2, record: '2G - 2E - 3P' },
    away: { gf: 0.43, ga: 1.86, xgFor: 0.74, xgAgainst: 1.78, shotsFor: 8.9, shotsOnTarget: 2.8, shotsAgainst: 15.6, cornersFor: 3.7, cornersAgainst: 6.1, foulsCommitted: 13.2, yellowCards: 2.4, record: '1G - 2E - 4P' },
    nextMatch: { opponent: 'AS Roma', isHome: false, date: 'Sáb 05/12/2026 · 13:45', stadium: 'Stadio Olimpico', competition: 'Serie A · J15', refId: 'orsato', note: 'Visita el Olímpico de Roma con baja media goleadora fuera.' }
  },
  'Hellas Verona': {
    id: 1123, league: 'Serie A', short: 'VER', color: '#1D4ED8', points: 12, played: 14,
    starPlayer: 'Casper Tengstedt / Darko Lazović',
    home: { gf: 1.29, ga: 2.00, xgFor: 1.22, xgAgainst: 1.88, shotsFor: 11.6, shotsOnTarget: 4.0, shotsAgainst: 14.8, cornersFor: 4.7, cornersAgainst: 5.6, foulsCommitted: 13.4, yellowCards: 2.5, record: '3G - 0E - 4P' },
    away: { gf: 1.00, ga: 2.29, xgFor: 0.98, xgAgainst: 2.12, shotsFor: 9.8, shotsOnTarget: 3.3, shotsAgainst: 16.2, cornersFor: 3.9, cornersAgainst: 6.3, foulsCommitted: 14.0, yellowCards: 2.7, record: '1G - 0E - 6P' },
    nextMatch: { opponent: 'Empoli', isHome: true, date: 'Dom 06/12/2026 · 08:00', stadium: 'Marcantonio Bentegodi', competition: 'Serie A · J15', refId: 'orsato', note: 'Recibe al Empoli en duelo clave.' }
  },
  'Como': {
    id: 268, league: 'Serie A', short: 'COM', color: '#0284C7', points: 11, played: 14,
    starPlayer: 'Nico Paz / Patrick Cutrone',
    home: { gf: 1.29, ga: 1.57, xgFor: 1.32, xgAgainst: 1.48, shotsFor: 12.8, shotsOnTarget: 4.4, shotsAgainst: 13.1, cornersFor: 5.1, cornersAgainst: 4.9, foulsCommitted: 12.1, yellowCards: 2.1, record: '2G - 2E - 3P' },
    away: { gf: 0.86, ga: 1.86, xgFor: 0.96, xgAgainst: 1.76, shotsFor: 10.6, shotsOnTarget: 3.6, shotsAgainst: 14.7, cornersFor: 4.2, cornersAgainst: 5.7, foulsCommitted: 12.7, yellowCards: 2.3, record: '0G - 3E - 4P' },
    nextMatch: { opponent: 'Venezia', isHome: false, date: 'Dom 06/12/2026 · 11:00', stadium: 'Pier Luigi Penzo', competition: 'Serie A · J15', refId: 'orsato', note: 'Duelo directo de recién ascendidos.' }
  },
  'Monza': {
    id: 3451, league: 'Serie A', short: 'MON', color: '#DC2626', points: 10, played: 14,
    starPlayer: 'Milan Đurić / Daniel Maldini',
    home: { gf: 0.86, ga: 1.43, xgFor: 0.94, xgAgainst: 1.38, shotsFor: 10.9, shotsOnTarget: 3.6, shotsAgainst: 13.4, cornersFor: 4.5, cornersAgainst: 5.1, foulsCommitted: 12.5, yellowCards: 2.2, record: '0G - 4E - 3P' },
    away: { gf: 0.86, ga: 1.29, xgFor: 0.92, xgAgainst: 1.32, shotsFor: 9.8, shotsOnTarget: 3.3, shotsAgainst: 14.1, cornersFor: 4.0, cornersAgainst: 5.5, foulsCommitted: 13.1, yellowCards: 2.4, record: '1G - 3E - 3P' },
    nextMatch: { opponent: 'Udinese', isHome: true, date: 'Lun 07/12/2026 · 13:45', stadium: 'U-Power Stadium', competition: 'Serie A · J15', refId: 'orsato', note: 'Busca su primera victoria local de la temporada.' }
  },
  'Venezia': {
    id: 2630, league: 'Serie A', short: 'VEN', color: '#F97316', points: 9, played: 14,
    starPlayer: 'Joel Pohjanpalo / Gaetano Oristanio',
    home: { gf: 1.14, ga: 1.57, xgFor: 1.12, xgAgainst: 1.52, shotsFor: 11.4, shotsOnTarget: 3.8, shotsAgainst: 13.9, cornersFor: 4.6, cornersAgainst: 5.3, foulsCommitted: 12.4, yellowCards: 2.2, record: '2G - 1E - 4P' },
    away: { gf: 0.71, ga: 2.00, xgFor: 0.84, xgAgainst: 1.91, shotsFor: 9.2, shotsOnTarget: 3.0, shotsAgainst: 15.8, cornersFor: 3.8, cornersAgainst: 6.1, foulsCommitted: 13.0, yellowCards: 2.4, record: '0G - 2E - 5P' },
    nextMatch: { opponent: 'Como', isHome: true, date: 'Dom 06/12/2026 · 11:00', stadium: 'Pier Luigi Penzo', competition: 'Serie A · J15', refId: 'orsato', note: 'Partido vital por la salvación en Venecia.' }
  },

  // Ligue 1 (18 clubes completos)
  'OGC Nice': {
    id: 450, league: 'Ligue 1', short: 'NIC', color: '#DC2626', points: 23, played: 14,
    starPlayer: 'Evann Guessand / Jérémie Boga',
    home: { gf: 1.86, ga: 0.86, xgFor: 1.78, xgAgainst: 0.92, shotsFor: 14.8, shotsOnTarget: 5.3, shotsAgainst: 10.2, cornersFor: 5.9, cornersAgainst: 4.1, foulsCommitted: 11.4, yellowCards: 1.9, record: '4G - 2E - 1P' },
    away: { gf: 1.43, ga: 1.29, xgFor: 1.38, xgAgainst: 1.28, shotsFor: 12.6, shotsOnTarget: 4.4, shotsAgainst: 12.5, cornersFor: 4.9, cornersAgainst: 4.9, foulsCommitted: 12.0, yellowCards: 2.1, record: '2G - 3E - 2P' },
    nextMatch: { opponent: 'Le Havre', isHome: true, date: 'Sáb 05/12/2026 · 12:00', stadium: 'Allianz Riviera', competition: 'Ligue 1 · J15', refId: 'turpin', note: 'Invicto en el Allianz Riviera esta campaña.' }
  },
  'RC Lens': {
    id: 271, league: 'Ligue 1', short: 'RCL', color: '#EAB308', points: 22, played: 14,
    starPlayer: 'M\'Bala Nzola / Florian Sotoca',
    home: { gf: 1.43, ga: 0.86, xgFor: 1.48, xgAgainst: 0.90, shotsFor: 14.6, shotsOnTarget: 5.1, shotsAgainst: 10.1, cornersFor: 6.1, cornersAgainst: 4.0, foulsCommitted: 12.2, yellowCards: 2.1, record: '3G - 2E - 2P' },
    away: { gf: 1.14, ga: 1.00, xgFor: 1.18, xgAgainst: 1.08, shotsFor: 12.2, shotsOnTarget: 4.2, shotsAgainst: 11.9, cornersFor: 5.0, cornersAgainst: 4.8, foulsCommitted: 12.8, yellowCards: 2.3, record: '3G - 2E - 2P' },
    nextMatch: { opponent: 'Montpellier', isHome: true, date: 'Dom 06/12/2026 · 08:00', stadium: 'Stade Bollaert-Delelis', competition: 'Ligue 1 · J15', refId: 'turpin', note: 'Defensa sólida que encaja menos de 1 gol por partido.' }
  },
  'AJ Auxerre': {
    id: 3682, league: 'Ligue 1', short: 'AJA', color: '#2563EB', points: 20, played: 14,
    starPlayer: 'Gaëtan Perrin / Hamed Traorè',
    home: { gf: 1.86, ga: 1.14, xgFor: 1.74, xgAgainst: 1.16, shotsFor: 13.9, shotsOnTarget: 4.9, shotsAgainst: 11.8, cornersFor: 5.4, cornersAgainst: 4.6, foulsCommitted: 11.7, yellowCards: 1.9, record: '5G - 0E - 2P' },
    away: { gf: 1.14, ga: 1.86, xgFor: 1.12, xgAgainst: 1.79, shotsFor: 10.8, shotsOnTarget: 3.7, shotsAgainst: 14.8, cornersFor: 4.3, cornersAgainst: 5.8, foulsCommitted: 12.3, yellowCards: 2.1, record: '1G - 2E - 4P' },
    nextMatch: { opponent: 'Paris Saint-Germain', isHome: true, date: 'Vie 04/12/2026 · 14:00', stadium: 'Stade de l\'Abbé-Deschamps', competition: 'Ligue 1 · J15', refId: 'turpin', note: 'Fuerte en casa (5G-2P) ante el líder PSG.' }
  },
  'Stade de Reims': {
    id: 3513, league: 'Ligue 1', short: 'SDR', color: '#DC2626', points: 19, played: 14,
    starPlayer: 'Keito Nakamura / Junya Ito',
    home: { gf: 1.57, ga: 1.29, xgFor: 1.49, xgAgainst: 1.26, shotsFor: 13.6, shotsOnTarget: 4.8, shotsAgainst: 12.1, cornersFor: 5.3, cornersAgainst: 4.7, foulsCommitted: 11.9, yellowCards: 2.0, record: '3G - 2E - 2P' },
    away: { gf: 1.29, ga: 1.43, xgFor: 1.25, xgAgainst: 1.41, shotsFor: 11.7, shotsOnTarget: 4.1, shotsAgainst: 13.5, cornersFor: 4.5, cornersAgainst: 5.3, foulsCommitted: 12.5, yellowCards: 2.2, record: '2G - 2E - 3P' },
    nextMatch: { opponent: 'RC Strasbourg', isHome: false, date: 'Dom 06/12/2026 · 10:00', stadium: 'Stade de la Meinau', competition: 'Ligue 1 · J15', refId: 'turpin', note: 'Duelo equilibrado en Alsacia.' }
  },
  'Toulouse FC': {
    id: 289, league: 'Ligue 1', short: 'TFC', color: '#7C3AED', points: 18, played: 14,
    starPlayer: 'Zakaria Aboukhlal / Joshua King',
    home: { gf: 1.43, ga: 1.14, xgFor: 1.41, xgAgainst: 1.12, shotsFor: 13.2, shotsOnTarget: 4.6, shotsAgainst: 11.5, cornersFor: 5.2, cornersAgainst: 4.5, foulsCommitted: 11.8, yellowCards: 2.0, record: '3G - 1E - 3P' },
    away: { gf: 1.00, ga: 1.29, xgFor: 1.06, xgAgainst: 1.28, shotsFor: 11.1, shotsOnTarget: 3.8, shotsAgainst: 13.1, cornersFor: 4.4, cornersAgainst: 5.2, foulsCommitted: 12.4, yellowCards: 2.2, record: '2G - 2E - 3P' },
    nextMatch: { opponent: 'AS Monaco', isHome: false, date: 'Sáb 05/12/2026 · 10:00', stadium: 'Stade Louis II', competition: 'Ligue 1 · J15', refId: 'turpin', note: 'Visita el Principado ante el Mónaco.' }
  },
  'Stade Brestois': {
    id: 266, league: 'Ligue 1', short: 'SB29', color: '#DC2626', points: 17, played: 14,
    starPlayer: 'Ludovic Ajorque / Romain Del Castillo',
    home: { gf: 1.71, ga: 1.29, xgFor: 1.62, xgAgainst: 1.24, shotsFor: 13.8, shotsOnTarget: 4.9, shotsAgainst: 11.9, cornersFor: 5.5, cornersAgainst: 4.6, foulsCommitted: 12.1, yellowCards: 2.1, record: '4G - 1E - 2P' },
    away: { gf: 1.00, ga: 2.00, xgFor: 1.04, xgAgainst: 1.89, shotsFor: 10.6, shotsOnTarget: 3.6, shotsAgainst: 14.9, cornersFor: 4.2, cornersAgainst: 5.8, foulsCommitted: 12.7, yellowCards: 2.3, record: '1G - 1E - 5P' },
    nextMatch: { opponent: 'Lille', isHome: false, date: 'Vie 04/12/2026 · 12:00', stadium: 'Stade Pierre-Mauroy', competition: 'Ligue 1 · J15', refId: 'turpin', note: 'Salida exigente a Lille.' }
  },
  'RC Strasbourg': {
    id: 686, league: 'Ligue 1', short: 'RCS', color: '#0284C7', points: 16, played: 14,
    starPlayer: 'Emanuel Emegha / Andrey Santos',
    home: { gf: 1.86, ga: 1.57, xgFor: 1.74, xgAgainst: 1.51, shotsFor: 13.9, shotsOnTarget: 4.9, shotsAgainst: 13.2, cornersFor: 5.3, cornersAgainst: 5.0, foulsCommitted: 12.3, yellowCards: 2.1, record: '3G - 2E - 2P' },
    away: { gf: 1.29, ga: 2.14, xgFor: 1.24, xgAgainst: 1.98, shotsFor: 11.2, shotsOnTarget: 3.9, shotsAgainst: 15.4, cornersFor: 4.3, cornersAgainst: 5.9, foulsCommitted: 12.9, yellowCards: 2.3, record: '1G - 2E - 4P' },
    nextMatch: { opponent: 'Stade de Reims', isHome: true, date: 'Dom 06/12/2026 · 10:00', stadium: 'Stade de la Meinau', competition: 'Ligue 1 · J15', refId: 'turpin', note: 'Partidos de Estrasburgo promedian más de 3.4 goles.' }
  },
  'Stade Rennais': {
    id: 598, league: 'Ligue 1', short: 'SRFC', color: '#DC2626', points: 15, played: 14,
    starPlayer: 'Arnaud Kalimuendo / Ludovic Blas',
    home: { gf: 1.71, ga: 1.14, xgFor: 1.65, xgAgainst: 1.12, shotsFor: 14.2, shotsOnTarget: 5.0, shotsAgainst: 11.4, cornersFor: 5.6, cornersAgainst: 4.4, foulsCommitted: 11.8, yellowCards: 2.0, record: '4G - 1E - 2P' },
    away: { gf: 0.71, ga: 1.86, xgFor: 0.88, xgAgainst: 1.76, shotsFor: 10.4, shotsOnTarget: 3.5, shotsAgainst: 14.6, cornersFor: 4.2, cornersAgainst: 5.7, foulsCommitted: 12.4, yellowCards: 2.2, record: '0G - 2E - 5P' },
    nextMatch: { opponent: 'FC Nantes', isHome: false, date: 'Dom 06/12/2026 · 10:00', stadium: 'Stade de la Beaujoire', competition: 'Ligue 1 · J15', refId: 'turpin', note: 'Derbi bretón en Nantes.' }
  },
  'AS Saint-Étienne': {
    id: 678, league: 'Ligue 1', short: 'ASSE', color: '#16A34A', points: 14, played: 14,
    starPlayer: 'Zuriko Davitashvili / Lucas Stassin',
    home: { gf: 1.29, ga: 1.29, xgFor: 1.22, xgAgainst: 1.31, shotsFor: 11.8, shotsOnTarget: 4.0, shotsAgainst: 13.1, cornersFor: 4.8, cornersAgainst: 5.1, foulsCommitted: 12.5, yellowCards: 2.2, record: '4G - 0E - 3P' },
    away: { gf: 0.57, ga: 2.57, xgFor: 0.78, xgAgainst: 2.34, shotsFor: 9.1, shotsOnTarget: 2.9, shotsAgainst: 16.8, cornersFor: 3.7, cornersAgainst: 6.5, foulsCommitted: 13.1, yellowCards: 2.4, record: '0G - 2E - 5P' },
    nextMatch: { opponent: 'Olympique de Marseille', isHome: true, date: 'Dom 06/12/2026 · 13:45', stadium: 'Stade Geoffroy-Guichard', competition: 'Ligue 1 · J15', refId: 'turpin', note: 'Clásico francés en el Chaudron.' }
  },
  'FC Nantes': {
    id: 59, league: 'Ligue 1', short: 'FCN', color: '#EAB308', points: 13, played: 14,
    starPlayer: 'Moses Simon / Matthis Abline',
    home: { gf: 1.14, ga: 1.43, xgFor: 1.16, xgAgainst: 1.39, shotsFor: 11.9, shotsOnTarget: 4.1, shotsAgainst: 13.2, cornersFor: 4.9, cornersAgainst: 5.0, foulsCommitted: 12.4, yellowCards: 2.2, record: '1G - 3E - 3P' },
    away: { gf: 1.00, ga: 1.57, xgFor: 1.02, xgAgainst: 1.54, shotsFor: 10.2, shotsOnTarget: 3.5, shotsAgainst: 14.4, cornersFor: 4.1, cornersAgainst: 5.7, foulsCommitted: 13.0, yellowCards: 2.4, record: '1G - 4E - 2P' },
    nextMatch: { opponent: 'Stade Rennais', isHome: true, date: 'Dom 06/12/2026 · 10:00', stadium: 'Stade de la Beaujoire', competition: 'Ligue 1 · J15', refId: 'turpin', note: 'Derbi bretón en casa.' }
  },
  'Angers SCO': {
    id: 3683, league: 'Ligue 1', short: 'SCO', color: '#1E293B', points: 13, played: 14,
    starPlayer: 'Himad Abdelli / Esteban Lepaul',
    home: { gf: 1.14, ga: 1.71, xgFor: 1.12, xgAgainst: 1.64, shotsFor: 11.2, shotsOnTarget: 3.8, shotsAgainst: 14.2, cornersFor: 4.5, cornersAgainst: 5.5, foulsCommitted: 12.2, yellowCards: 2.1, record: '1G - 2E - 4P' },
    away: { gf: 1.00, ga: 1.57, xgFor: 0.98, xgAgainst: 1.52, shotsFor: 9.8, shotsOnTarget: 3.3, shotsAgainst: 14.8, cornersFor: 3.9, cornersAgainst: 5.8, foulsCommitted: 12.8, yellowCards: 2.3, record: '2G - 2E - 3P' },
    nextMatch: { opponent: 'Olympique Lyonnais', isHome: true, date: 'Sáb 05/12/2026 · 14:00', stadium: 'Stade Raymond-Kopa', competition: 'Ligue 1 · J15', refId: 'turpin', note: 'Recibe al Olympique de Lyon.' }
  },
  'Le Havre': {
    id: 1055, league: 'Ligue 1', short: 'HAC', color: '#38BDF8', points: 12, played: 14,
    starPlayer: 'Abdoulaye Touré / Emmanuel Sabbi',
    home: { gf: 0.86, ga: 1.86, xgFor: 0.94, xgAgainst: 1.76, shotsFor: 10.6, shotsOnTarget: 3.5, shotsAgainst: 14.6, cornersFor: 4.3, cornersAgainst: 5.7, foulsCommitted: 12.7, yellowCards: 2.3, record: '2G - 0E - 5P' },
    away: { gf: 0.71, ga: 2.00, xgFor: 0.82, xgAgainst: 1.91, shotsFor: 9.1, shotsOnTarget: 2.9, shotsAgainst: 15.9, cornersFor: 3.7, cornersAgainst: 6.2, foulsCommitted: 13.3, yellowCards: 2.5, record: '2G - 0E - 5P' },
    nextMatch: { opponent: 'OGC Nice', isHome: false, date: 'Sáb 05/12/2026 · 12:00', stadium: 'Allianz Riviera', competition: 'Ligue 1 · J15', refId: 'turpin', note: 'Salida a Niza con baja producción ofensiva.' }
  },
  'Montpellier': {
    id: 3512, league: 'Ligue 1', short: 'MHSC', color: '#F97316', points: 9, played: 14,
    starPlayer: 'Téji Savanier / Arnaud Nordin',
    home: { gf: 1.29, ga: 2.14, xgFor: 1.21, xgAgainst: 1.96, shotsFor: 11.8, shotsOnTarget: 4.0, shotsAgainst: 15.1, cornersFor: 4.7, cornersAgainst: 5.7, foulsCommitted: 13.2, yellowCards: 2.5, record: '2G - 1E - 4P' },
    away: { gf: 0.57, ga: 2.43, xgFor: 0.78, xgAgainst: 2.24, shotsFor: 9.2, shotsOnTarget: 3.0, shotsAgainst: 16.6, cornersFor: 3.8, cornersAgainst: 6.4, foulsCommitted: 13.8, yellowCards: 2.7, record: '0G - 1E - 6P' },
    nextMatch: { opponent: 'RC Lens', isHome: false, date: 'Dom 06/12/2026 · 08:00', stadium: 'Stade Bollaert-Delelis', competition: 'Ligue 1 · J15', refId: 'turpin', note: 'Visita Lens siendo la defensa más goleada de Francia.' }
  },

  // Primeira Liga & Eredivisie (Principales clubes completos)
  'SC Braga': {
    id: 284, league: 'Primeira Liga', short: 'SCB', color: '#DC2626', points: 25, played: 13,
    starPlayer: 'Ricardo Horta / Bruma',
    home: { gf: 2.00, ga: 0.86, xgFor: 1.92, xgAgainst: 0.91, shotsFor: 16.2, shotsOnTarget: 5.9, shotsAgainst: 9.4, cornersFor: 6.4, cornersAgainst: 3.8, foulsCommitted: 11.4, yellowCards: 2.0, record: '4G - 2E - 1P' },
    away: { gf: 1.67, ga: 1.00, xgFor: 1.58, xgAgainst: 1.06, shotsFor: 13.9, shotsOnTarget: 4.9, shotsAgainst: 11.2, cornersFor: 5.4, cornersAgainst: 4.5, foulsCommitted: 12.0, yellowCards: 2.2, record: '4G - 0E - 2P' },
    nextMatch: { opponent: 'Vitória Guimarães', isHome: true, date: 'Dom 06/12/2026 · 14:30', stadium: 'Estádio Municipal de Braga', competition: 'Primeira Liga · J14', refId: 'marciniak', note: 'Derbi del Miño de altísima intensidad.' }
  },
  'Vitória Guimarães': {
    id: 237, league: 'Primeira Liga', short: 'VSC', color: '#334155', points: 22, played: 13,
    starPlayer: 'Tiago Silva / Nélson Oliveira',
    home: { gf: 1.71, ga: 0.86, xgFor: 1.64, xgAgainst: 0.92, shotsFor: 14.8, shotsOnTarget: 5.2, shotsAgainst: 9.8, cornersFor: 5.8, cornersAgainst: 4.0, foulsCommitted: 12.1, yellowCards: 2.2, record: '4G - 2E - 1P' },
    away: { gf: 1.17, ga: 1.17, xgFor: 1.19, xgAgainst: 1.16, shotsFor: 12.1, shotsOnTarget: 4.2, shotsAgainst: 12.2, cornersFor: 4.8, cornersAgainst: 4.9, foulsCommitted: 12.7, yellowCards: 2.4, record: '2G - 2E - 2P' },
    nextMatch: { opponent: 'SC Braga', isHome: false, date: 'Dom 06/12/2026 · 14:30', stadium: 'Estádio Municipal de Braga', competition: 'Primeira Liga · J14', refId: 'marciniak', note: 'Derbi del Miño a domicilio.' }
  },
  'FC Twente': {
    id: 622, league: 'Eredivisie', short: 'TWE', color: '#DC2626', points: 28, played: 14,
    starPlayer: 'Sem Steijn / Sam Lammers',
    home: { gf: 2.14, ga: 0.86, xgFor: 2.02, xgAgainst: 0.90, shotsFor: 16.4, shotsOnTarget: 6.0, shotsAgainst: 9.2, cornersFor: 6.5, cornersAgainst: 3.6, foulsCommitted: 10.6, yellowCards: 1.7, record: '5G - 2E - 0P' },
    away: { gf: 1.57, ga: 1.14, xgFor: 1.51, xgAgainst: 1.16, shotsFor: 13.6, shotsOnTarget: 4.8, shotsAgainst: 11.8, cornersFor: 5.3, cornersAgainst: 4.6, foulsCommitted: 11.2, yellowCards: 1.9, record: '3G - 2E - 2P' },
    nextMatch: { opponent: 'AZ Alkmaar', isHome: true, date: 'Sáb 05/12/2026 · 11:45', stadium: 'De Grolsch Veste', competition: 'Eredivisie · J15', refId: 'marciniak', note: 'Invicto en casa en la Eredivisie.' }
  },
  'AZ Alkmaar': {
    id: 604, league: 'Eredivisie', short: 'AZ', color: '#B91C1C', points: 26, played: 14,
    starPlayer: 'Troy Parrott / Ruben van Bommel',
    home: { gf: 2.00, ga: 1.00, xgFor: 1.94, xgAgainst: 0.98, shotsFor: 15.9, shotsOnTarget: 5.7, shotsAgainst: 9.8, cornersFor: 6.2, cornersAgainst: 3.9, foulsCommitted: 10.8, yellowCards: 1.7, record: '4G - 1E - 2P' },
    away: { gf: 1.71, ga: 1.14, xgFor: 1.62, xgAgainst: 1.14, shotsFor: 13.8, shotsOnTarget: 4.9, shotsAgainst: 11.4, cornersFor: 5.4, cornersAgainst: 4.5, foulsCommitted: 11.4, yellowCards: 1.9, record: '4G - 1E - 2P' },
    nextMatch: { opponent: 'FC Twente', isHome: false, date: 'Sáb 05/12/2026 · 11:45', stadium: 'De Grolsch Veste', competition: 'Eredivisie · J15', refId: 'marciniak', note: 'Choque directo por el top-4 neerlandés.' }
  },
  'FC Utrecht': {
    id: 624, league: 'Eredivisie', short: 'UTR', color: '#DC2626', points: 31, played: 14,
    starPlayer: 'Paxten Aaronson / Noah Ohio',
    home: { gf: 2.00, ga: 1.00, xgFor: 1.89, xgAgainst: 1.02, shotsFor: 15.2, shotsOnTarget: 5.5, shotsAgainst: 10.4, cornersFor: 5.9, cornersAgainst: 4.1, foulsCommitted: 11.2, yellowCards: 1.8, record: '5G - 1E - 1P' },
    away: { gf: 1.86, ga: 1.14, xgFor: 1.74, xgAgainst: 1.16, shotsFor: 13.6, shotsOnTarget: 4.8, shotsAgainst: 11.9, cornersFor: 5.1, cornersAgainst: 4.7, foulsCommitted: 11.8, yellowCards: 2.0, record: '4G - 2E - 1P' },
    nextMatch: { opponent: 'PSV Eindhoven', isHome: true, date: 'Dom 06/12/2026 · 05:15', stadium: 'Stadion Galgenwaard', competition: 'Eredivisie · J15', refId: 'marciniak', note: 'Revelación de la Eredivisie recibiendo al líder PSV.' }
  },

  // Scottish Premiership & Süper Lig
  'Aberdeen': {
    id: 273, league: 'Scottish Premiership', short: 'ABE', color: '#DC2626', points: 32, played: 14,
    starPlayer: 'Pape Habib Guèye / Jamie McGrath',
    home: { gf: 2.14, ga: 0.86, xgFor: 2.01, xgAgainst: 0.91, shotsFor: 16.1, shotsOnTarget: 5.8, shotsAgainst: 9.6, cornersFor: 6.4, cornersAgainst: 3.8, foulsCommitted: 11.2, yellowCards: 1.9, record: '6G - 1E - 0P' },
    away: { gf: 1.57, ga: 1.29, xgFor: 1.48, xgAgainst: 1.28, shotsFor: 13.2, shotsOnTarget: 4.6, shotsAgainst: 12.1, cornersFor: 5.1, cornersAgainst: 4.8, foulsCommitted: 11.8, yellowCards: 2.1, record: '4G - 1E - 2P' },
    nextMatch: { opponent: 'Hearts', isHome: false, date: 'Dom 06/12/2026 · 09:00', stadium: 'Tynecastle Park', competition: 'Scottish Premiership', refId: 'marciniak', note: 'Gran campaña de Aberdeen peleando la parte alta.' }
  },
  'Hearts': {
    id: 314, league: 'Scottish Premiership', short: 'HEA', color: '#7C2D12', points: 14, played: 14,
    starPlayer: 'Lawrence Shankland / Blair Spittal',
    home: { gf: 1.29, ga: 1.29, xgFor: 1.26, xgAgainst: 1.24, shotsFor: 12.8, shotsOnTarget: 4.4, shotsAgainst: 11.8, cornersFor: 5.3, cornersAgainst: 4.6, foulsCommitted: 12.1, yellowCards: 2.1, record: '2G - 2E - 3P' },
    away: { gf: 0.86, ga: 1.71, xgFor: 0.92, xgAgainst: 1.65, shotsFor: 10.4, shotsOnTarget: 3.5, shotsAgainst: 14.2, cornersFor: 4.2, cornersAgainst: 5.6, foulsCommitted: 12.7, yellowCards: 2.3, record: '1G - 2E - 4P' },
    nextMatch: { opponent: 'Aberdeen', isHome: true, date: 'Dom 06/12/2026 · 09:00', stadium: 'Tynecastle Park', competition: 'Scottish Premiership', refId: 'marciniak', note: 'Recibe al Aberdeen en Edimburgo.' }
  },
  'Beşiktaş': {
    id: 554, league: 'Süper Lig', short: 'BJK', color: '#1E293B', points: 25, played: 14,
    starPlayer: 'Ciro Immobile / Rafa Silva',
    home: { gf: 2.00, ga: 0.86, xgFor: 1.92, xgAgainst: 0.90, shotsFor: 16.2, shotsOnTarget: 5.9, shotsAgainst: 9.4, cornersFor: 6.4, cornersAgainst: 3.7, foulsCommitted: 11.4, yellowCards: 2.0, record: '5G - 1E - 1P' },
    away: { gf: 1.43, ga: 1.29, xgFor: 1.38, xgAgainst: 1.26, shotsFor: 13.1, shotsOnTarget: 4.6, shotsAgainst: 12.2, cornersFor: 5.1, cornersAgainst: 4.8, foulsCommitted: 12.0, yellowCards: 2.2, record: '2G - 3E - 2P' },
    nextMatch: { opponent: 'Trabzonspor', isHome: true, date: 'Sáb 05/12/2026 · 10:00', stadium: 'Tüpraş Stadyumu', competition: 'Süper Lig · J15', refId: 'marciniak', note: 'Clásico turco en Estambul.' }
  },
  'Trabzonspor': {
    id: 688, league: 'Süper Lig', short: 'TS', color: '#7C2D12', points: 19, played: 14,
    starPlayer: 'Simon Banza / Edin Višća',
    home: { gf: 1.71, ga: 1.14, xgFor: 1.64, xgAgainst: 1.12, shotsFor: 14.6, shotsOnTarget: 5.1, shotsAgainst: 10.8, cornersFor: 5.8, cornersAgainst: 4.3, foulsCommitted: 11.9, yellowCards: 2.1, record: '3G - 3E - 1P' },
    away: { gf: 1.14, ga: 1.57, xgFor: 1.12, xgAgainst: 1.51, shotsFor: 11.6, shotsOnTarget: 4.0, shotsAgainst: 13.8, cornersFor: 4.5, cornersAgainst: 5.4, foulsCommitted: 12.5, yellowCards: 2.3, record: '1G - 4E - 2P' },
    nextMatch: { opponent: 'Beşiktaş', isHome: false, date: 'Sáb 05/12/2026 · 10:00', stadium: 'Tüpraş Stadyumu', competition: 'Süper Lig · J15', refId: 'marciniak', note: 'Visita Estambul frente al Beşiktaş.' }
  },

  // Liga Argentina & Brasileirão (Clubes principales)
  'Racing Club': {
    id: 10008, league: 'Liga Argentina', short: 'RAC', color: '#0284C7', points: 43, played: 24,
    starPlayer: 'Adrián Martínez / Juan Fernando Quintero',
    home: { gf: 2.00, ga: 0.67, xgFor: 1.91, xgAgainst: 0.74, shotsFor: 16.4, shotsOnTarget: 6.0, shotsAgainst: 8.6, cornersFor: 6.8, cornersAgainst: 3.3, foulsCommitted: 11.8, yellowCards: 2.0, record: '8G - 3E - 1P' },
    away: { gf: 1.42, ga: 1.00, xgFor: 1.38, xgAgainst: 1.04, shotsFor: 13.1, shotsOnTarget: 4.7, shotsAgainst: 11.4, cornersFor: 5.4, cornersAgainst: 4.5, foulsCommitted: 12.4, yellowCards: 2.2, record: '5G - 1E - 6P' },
    nextMatch: { opponent: 'Independiente', isHome: true, date: 'Dom 06/12/2026 · 14:00', stadium: 'Cilindro de Avellaneda', competition: 'Clásico de Avellaneda', refId: 'marciniak', note: 'Clásico de Avellaneda en el Cilindro.' }
  },
  'Independiente': {
    id: 10005, league: 'Liga Argentina', short: 'IND', color: '#DC2626', points: 36, played: 24,
    starPlayer: 'Gabriel Ávalos / Felipe Loyola',
    home: { gf: 1.33, ga: 0.67, xgFor: 1.31, xgAgainst: 0.72, shotsFor: 13.4, shotsOnTarget: 4.6, shotsAgainst: 9.2, cornersFor: 5.6, cornersAgainst: 3.8, foulsCommitted: 12.9, yellowCards: 2.4, record: '6G - 5E - 1P' },
    away: { gf: 0.92, ga: 1.00, xgFor: 0.96, xgAgainst: 1.02, shotsFor: 10.8, shotsOnTarget: 3.7, shotsAgainst: 11.8, cornersFor: 4.5, cornersAgainst: 4.8, foulsCommitted: 13.5, yellowCards: 2.6, record: '3G - 4E - 5P' },
    nextMatch: { opponent: 'Racing Club', isHome: false, date: 'Dom 06/12/2026 · 14:00', stadium: 'Cilindro de Avellaneda', competition: 'Clásico de Avellaneda', refId: 'marciniak', note: 'Clásico de Avellaneda como visitante.' }
  },
  'Vélez Sarsfield': {
    id: 10012, league: 'Liga Argentina', short: 'VEL', color: '#1D4ED8', points: 48, played: 24,
    starPlayer: 'Braian Romero / Claudio Aquino',
    home: { gf: 2.08, ga: 0.50, xgFor: 1.96, xgAgainst: 0.62, shotsFor: 16.8, shotsOnTarget: 6.2, shotsAgainst: 7.9, cornersFor: 7.1, cornersAgainst: 3.0, foulsCommitted: 11.5, yellowCards: 1.9, record: '10G - 2E - 0P' },
    away: { gf: 1.25, ga: 0.83, xgFor: 1.24, xgAgainst: 0.89, shotsFor: 12.6, shotsOnTarget: 4.4, shotsAgainst: 10.6, cornersFor: 5.2, cornersAgainst: 4.3, foulsCommitted: 12.2, yellowCards: 2.1, record: '4G - 4E - 4P' },
    nextMatch: { opponent: 'River Plate', isHome: true, date: 'Sáb 05/12/2026 · 16:00', stadium: 'José Amalfitani', competition: 'Liga Argentina · J25', refId: 'marciniak', note: 'Líder invicto como local (10G-2E-0P).' }
  },
  'Botafogo': {
    id: 1020, league: 'Brasileirão', short: 'BOT', color: '#1E293B', points: 73, played: 36,
    starPlayer: 'Luiz Henrique / Igor Jesus',
    home: { gf: 2.11, ga: 0.61, xgFor: 2.04, xgAgainst: 0.68, shotsFor: 16.8, shotsOnTarget: 6.2, shotsAgainst: 8.4, cornersFor: 6.9, cornersAgainst: 3.3, foulsCommitted: 11.4, yellowCards: 1.9, record: '13G - 3E - 2P' },
    away: { gf: 1.56, ga: 0.83, xgFor: 1.52, xgAgainst: 0.89, shotsFor: 13.8, shotsOnTarget: 5.0, shotsAgainst: 10.6, cornersFor: 5.5, cornersAgainst: 4.4, foulsCommitted: 12.1, yellowCards: 2.1, record: '9G - 4E - 5P' },
    nextMatch: { opponent: 'São Paulo', isHome: true, date: 'Dom 06/12/2026 · 13:00', stadium: 'Nilton Santos', competition: 'Brasileirão · J37', refId: 'marciniak', note: 'Líder del Brasileirão buscando asegurar el título en casa.' }
  },
  'São Paulo': {
    id: 1033, league: 'Brasileirão', short: 'SAO', color: '#DC2626', points: 59, played: 36,
    starPlayer: 'Lucas Moura / Jonathan Calleri',
    home: { gf: 1.72, ga: 0.78, xgFor: 1.66, xgAgainst: 0.82, shotsFor: 15.1, shotsOnTarget: 5.4, shotsAgainst: 9.2, cornersFor: 6.1, cornersAgainst: 3.8, foulsCommitted: 11.8, yellowCards: 2.0, record: '11G - 3E - 4P' },
    away: { gf: 1.11, ga: 1.17, xgFor: 1.14, xgAgainst: 1.16, shotsFor: 11.8, shotsOnTarget: 4.1, shotsAgainst: 12.1, cornersFor: 4.8, cornersAgainst: 4.9, foulsCommitted: 12.4, yellowCards: 2.2, record: '6G - 5E - 7P' },
    nextMatch: { opponent: 'Botafogo', isHome: false, date: 'Dom 06/12/2026 · 13:00', stadium: 'Nilton Santos', competition: 'Brasileirão · J37', refId: 'marciniak', note: 'Visita al líder Botafogo en Río de Janeiro.' }
  },
  'Internacional': {
    id: 1029, league: 'Brasileirão', short: 'INT', color: '#DC2626', points: 65, played: 36,
    starPlayer: 'Alan Patrick / Rafael Borré',
    home: { gf: 1.89, ga: 0.72, xgFor: 1.81, xgAgainst: 0.78, shotsFor: 15.8, shotsOnTarget: 5.7, shotsAgainst: 8.9, cornersFor: 6.4, cornersAgainst: 3.6, foulsCommitted: 11.6, yellowCards: 2.0, record: '12G - 4E - 2P' },
    away: { gf: 1.33, ga: 0.94, xgFor: 1.31, xgAgainst: 0.98, shotsFor: 12.6, shotsOnTarget: 4.4, shotsAgainst: 11.2, cornersFor: 5.0, cornersAgainst: 4.5, foulsCommitted: 12.2, yellowCards: 2.2, record: '6G - 7E - 5P' },
    nextMatch: { opponent: 'Flamengo', isHome: false, date: 'Dom 06/12/2026 · 13:00', stadium: 'Maracanã', competition: 'Brasileirão · J37', refId: 'marciniak', note: 'Duelo directo de la parte alta en el Maracanã.' }
  }
};

/**
 * Convierte textos de fecha como "Sáb 05/12/2026 · 06:30" o "2026-12-05 · 06:30"
 * en una marca de tiempo real (Date) para saber si el partido ya se jugó.
 */
function sportmonksFixtureDate(fx) {
  if (fx?.starting_at_timestamp) return new Date(fx.starting_at_timestamp * 1000);
  if (fx?.starting_at) return new Date(fx.starting_at.replace(' ', 'T') + 'Z');
  return null;
}

function normalizeTeamName(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\b(fc|cf|ac|as|sc|ssc|afc|cd|rc|ud|sd|ogc|club|de|cp)\b/g, '')
    .replace(/[^a-z0-9]/g, '');
}

function teamNameTokens(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !['fc', 'cf', 'ac', 'as', 'sc', 'ssc', 'afc', 'cd', 'rc', 'ud', 'sd', 'ogc', 'club', 'de', 'cp'].includes(w));
}

// Coinciden si el nombre completo es igual o si todas las palabras del más corto
// aparecen como palabras completas en el más largo ("Brighton" ~ "Brighton & Hove Albion",
// pero "Lens" no coincide con "Alajuelense")
function teamNamesMatch(a, b) {
  const na = normalizeTeamName(a);
  const nb = normalizeTeamName(b);
  if (!na || !nb) return false;
  if (na === nb) return true;
  const ta = teamNameTokens(a);
  const tb = teamNameTokens(b);
  const [short, long] = ta.length <= tb.length ? [ta, tb] : [tb, ta];
  return short.length > 0 && short.every((w) => long.includes(w));
}

function parseMatchDateToDateObj(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return null;

  // Formato DD/MM/YYYY · HH:MM
  const dmyMatch = /(\d{1,2})\/(\d{1,2})\/(\d{4})(?:.*?(\d{1,2}):(\d{2}))?/.exec(dateStr);
  if (dmyMatch) {
    const day = Number(dmyMatch[1]);
    const month = Number(dmyMatch[2]) - 1;
    const year = Number(dmyMatch[3]);
    const hour = dmyMatch[4] !== undefined ? Number(dmyMatch[4]) : 23;
    const minute = dmyMatch[5] !== undefined ? Number(dmyMatch[5]) : 59;
    return new Date(year, month, day, hour, minute);
  }

  // Formato ISO YYYY-MM-DD · HH:MM
  const isoMatch = /(\d{4})-(\d{1,2})-(\d{1,2})(?:.*?(\d{1,2}):(\d{2}))?/.exec(dateStr);
  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const month = Number(isoMatch[2]) - 1;
    const day = Number(isoMatch[3]);
    const hour = isoMatch[4] !== undefined ? Number(isoMatch[4]) : 23;
    const minute = isoMatch[5] !== undefined ? Number(isoMatch[5]) : 59;
    return new Date(year, month, day, hour, minute);
  }

  return null;
}

/**
 * Formatea una fecha JS al formato legible "Sáb 12/12/2026 · 14:00"
 */
function formatMatchDateES(dateObj, hourStr = '14:00') {
  const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const dayName = days[dateObj.getDay()];
  const dd = String(dateObj.getDate()).padStart(2, '0');
  const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
  const yyyy = dateObj.getFullYear();
  return `${dayName} ${dd}/${mm}/${yyyy} · ${hourStr}`;
}

/**
 * Construye la secuencia de los próximos partidos oficiales de cualquier club,
 * filtrando automáticamente los encuentros cuya fecha real ya pasó o fueron marcados como jugados.
 */
function buildUpcomingSchedule(teamName, teamsDb, completedMatchKeys = []) {
  const teamInfo = teamsDb[teamName];
  if (!teamInfo) return [];

  // Partidos reales descargados de Sportmonks: no se mezclan con partidos inventados
  if (Array.isArray(teamInfo.liveFixtures) && teamInfo.liveFixtures.length > 0) {
    const cutoff = Date.now() - 2 * 60 * 60 * 1000;
    const live = teamInfo.liveFixtures.filter(
      (fx) =>
        !completedMatchKeys.includes(fx.matchKey) && (!fx.kickoffTs || fx.kickoffTs >= cutoff)
    );
    if (live.length > 0) {
      return live.slice(0, 5).map((item, idx) => ({
        ...item,
        stepLabel: idx === 0 ? 'Próx. #1' : `Sig. #${idx + 1}`
      }));
    }
  }

  const first = teamInfo.nextMatch;
  const rawSchedule = [
    {
      matchKey: `${teamName}|${first.opponent}|${first.date}`,
      ...first
    }
  ];

  // 1. Priorizar calendario oficial real del equipo si está definido
  const presetFixtures = Array.isArray(teamInfo.upcomingFixtures)
    ? teamInfo.upcomingFixtures
    : [];

  presetFixtures.forEach((fx) => {
    const key = `${teamName}|${fx.opponent}|${fx.date}`;
    if (!rawSchedule.some((r) => r.matchKey === key)) {
      rawSchedule.push({
        matchKey: key,
        ...fx
      });
    }
  });

  const sameLeagueRivals = Object.keys(teamsDb).filter(
    (k) =>
      k !== teamName &&
      !rawSchedule.some((r) => r.opponent === k) &&
      teamsDb[k].league === teamInfo.league
  );
  const fallbackRivals = Object.keys(teamsDb).filter(
    (k) =>
      k !== teamName &&
      !rawSchedule.some((r) => r.opponent === k) &&
      !sameLeagueRivals.includes(k)
  );
  const pool = [...sameLeagueRivals, ...fallbackRivals];

  // Generar jornadas adicionales futuras (cada 7 días desde el último encuentro en cola)
  const lastSeed = rawSchedule[rawSchedule.length - 1] || first;
  const baseDateObj = parseMatchDateToDateObj(lastSeed.date) || new Date();
  const refPool = ['sanchez_martinez', 'oliver', 'zwayer', 'orsato', 'turpin', 'marciniak'];

  for (let i = 0; i < 12; i++) {
    const rivalName = pool[i % Math.max(1, pool.length)] || first.opponent;
    const isHome = i % 2 === 0 ? !lastSeed.isHome : lastSeed.isHome;
    const rivalInfo = teamsDb[rivalName];
    const refId = refPool[(teamName.length + i) % refPool.length];

    const futureDate = new Date(baseDateObj.getTime() + (i + 1) * 7 * 24 * 60 * 60 * 1000);
    const now = new Date();
    if (futureDate.getTime() < now.getTime()) {
      const daysUntilWeekend = (6 - now.getDay() + 7) % 7 || 7;
      futureDate.setTime(now.getTime() + (daysUntilWeekend + i * 7) * 24 * 60 * 60 * 1000);
    }

    const formattedDate = formatMatchDateES(futureDate, i % 2 === 0 ? '14:00' : '11:30');
    const matchKey = `${teamName}|${rivalName}|${formattedDate}`;

    rawSchedule.push({
      matchKey,
      opponent: rivalName,
      isHome,
      date: formattedDate,
      stadium: isHome
        ? `${teamName} Stadium`
        : rivalInfo?.nextMatch?.isHome
        ? rivalInfo.nextMatch.stadium
        : `Estadio de ${rivalName}`,
      competition: `${teamInfo.league} · Partido de ejemplo`,
      refId,
      note: isHome
        ? `${teamName} juega en casa ante ${rivalName}.`
        : `Salida a domicilio para ${teamName} frente a ${rivalName}.`
    });
  }

  // Filtrar automáticamente partidos ya jugados (por botón manual o porque su fecha + 2h ya pasó en la vida real)
  const nowCutoff = Date.now() - 2 * 60 * 60 * 1000;
  const activeUpcoming = rawSchedule.filter((item) => {
    if (completedMatchKeys.includes(item.matchKey)) return false;
    const parsed = parseMatchDateToDateObj(item.date);
    if (parsed && parsed.getTime() < nowCutoff) return false;
    return true;
  });

  const finalSlice = (activeUpcoming.length > 0 ? activeUpcoming : rawSchedule).slice(0, 5);
  return finalSlice.map((item, idx) => ({
    ...item,
    stepLabel: idx === 0 ? 'Próx. #1' : `Sig. #${idx + 1}`
  }));
}

/**
 * Crea un perfil estadístico coherente al vuelo si el usuario busca un club
 * que aún no está en la lista precargada.
 */
function createCustomTeamProfile(teamName, teamsDb) {
  const clean = teamName.trim();
  const short =
    clean
      .replace(/[^a-zA-Z0-9]/g, '')
      .slice(0, 3)
      .toUpperCase() || 'CLB';

  const existingKeys = Object.keys(teamsDb);
  const opponent =
    existingKeys[(clean.length * 7) % Math.max(1, existingKeys.length)] || 'Real Madrid';
  const isHome = clean.length % 2 === 0;

  const now = new Date();
  const daysUntilSat = (6 - now.getDay() + 7) % 7 || 7;
  const nextSat = new Date(now.getTime() + daysUntilSat * 24 * 60 * 60 * 1000);
  const formattedDate = formatMatchDateES(nextSat, '14:00');

  return {
    id: null,
    league: 'Internacional / Clubes',
    short,
    color: '#0284C7',
    points: 24,
    played: 14,
    starPlayer: `Figura de ${clean}`,
    home: {
      gf: 1.75,
      ga: 1.05,
      xgFor: 1.68,
      xgAgainst: 1.08,
      shotsFor: 14.5,
      shotsOnTarget: 5.1,
      shotsAgainst: 10.6,
      cornersFor: 5.9,
      cornersAgainst: 4.3,
      foulsCommitted: 11.6,
      yellowCards: 2.0,
      record: '4G - 2E - 1P'
    },
    away: {
      gf: 1.35,
      ga: 1.35,
      xgFor: 1.34,
      xgAgainst: 1.32,
      shotsFor: 12.2,
      shotsOnTarget: 4.3,
      shotsAgainst: 12.8,
      cornersFor: 4.9,
      cornersAgainst: 5.1,
      foulsCommitted: 12.2,
      yellowCards: 2.2,
      record: '3G - 1E - 3P'
    },
    nextMatch: {
      opponent,
      isHome,
      date: formattedDate,
      stadium: isHome ? `Estadio de ${clean}` : `Estadio de ${opponent}`,
      competition: 'Partido de ejemplo',
      refId: 'marciniak',
      note: isHome
        ? `${clean} actúa como local frente a ${opponent}.`
        : `${clean} visita a ${opponent} en su próximo compromiso.`
    }
  };
}

/**
 * Actualiza dinámicamente puntos, balance (G-E-P), medias de goles/xG e historial
 * cuando el usuario simula que el partido actual ya se disputó.
 */
function applySimulatedResultToTeam(teamObj, isHome, goalsFor, goalsAgainst, opponentName, dateStr) {
  const splitKey = isHome ? 'home' : 'away';
  const split = teamObj[splitKey];
  const prevPlayed = Math.max(1, teamObj.played || 14);
  const splitGames = Math.max(1, Math.round(prevPlayed / 2));
  const nextSplitGames = splitGames + 1;

  const won = goalsFor > goalsAgainst;
  const drew = goalsFor === goalsAgainst;
  const ptsAdded = won ? 3 : drew ? 1 : 0;

  // Actualizar balance G-E-P de la condición
  const recordMatch = /(\d+)G\s*-\s*(\d+)E\s*-\s*(\d+)P/.exec(split.record || '');
  let g = recordMatch ? Number(recordMatch[1]) : 4;
  let e = recordMatch ? Number(recordMatch[2]) : 1;
  let p = recordMatch ? Number(recordMatch[3]) : 2;
  if (won) g += 1;
  else if (drew) e += 1;
  else p += 1;

  // Recalcular promedios ponderados con el nuevo encuentro
  const newGf = Number(((split.gf * splitGames + goalsFor) / nextSplitGames).toFixed(2));
  const newGa = Number(((split.ga * splitGames + goalsAgainst) / nextSplitGames).toFixed(2));
  const matchXgFor = Number((goalsFor * 0.72 + split.xgFor * 0.28).toFixed(2));
  const matchXgAgainst = Number((goalsAgainst * 0.72 + split.xgAgainst * 0.28).toFixed(2));
  const newXgFor = Number(((split.xgFor * splitGames + matchXgFor) / nextSplitGames).toFixed(2));
  const newXgAgainst = Number(
    ((split.xgAgainst * splitGames + matchXgAgainst) / nextSplitGames).toFixed(2)
  );

  const newEntry = {
    date: `${dateStr.split('·')[0].trim()} (Sim)`,
    opponent: opponentName,
    isHome,
    score: isHome ? `${goalsFor} - ${goalsAgainst}` : `${goalsAgainst} - ${goalsFor}`,
    outcome: won ? 'G' : drew ? 'E' : 'P',
    shots: `${Math.round(split.shotsFor + (goalsFor - split.gf) * 1.4)}`,
    corners: `${Math.round(split.cornersFor)}`,
    xg: matchXgFor
  };

  const existingForm = Array.isArray(teamObj.recentForm) ? teamObj.recentForm : [];

  return {
    ...teamObj,
    points: (teamObj.points || 0) + ptsAdded,
    played: prevPlayed + 1,
    recentForm: [newEntry, ...existingForm],
    [splitKey]: {
      ...split,
      gf: newGf,
      ga: newGa,
      xgFor: newXgFor,
      xgAgainst: newXgAgainst,
      record: `${g}G - ${e}E - ${p}P`
    }
  };
}

// ============================================================================
// 4. UTILIDADES DE PARSEO SPORTMONKS API V3
// ============================================================================
function extractSportmonksStatValue(statisticsArray, teamId, codes) {
  if (!Array.isArray(statisticsArray)) return null;
  const entry = statisticsArray.find((s) => {
    const code = s?.type?.code || '';
    return s?.participant_id === teamId && codes.includes(code);
  });
  return entry?.data?.value ?? null;
}

function computeStatsFromFinishedFixtures(fixtures, targetTeamId, baseObj) {
  if (!Array.isArray(fixtures) || fixtures.length === 0) return baseObj;

  const finished = fixtures
    .filter((fx) => fx.state_id === 5)
    .sort((a, b) => new Date(b.starting_at).getTime() - new Date(a.starting_at).getTime());

  if (finished.length === 0) return baseObj;

  let hG = 0, hGF = 0, hGA = 0, hSh = 0, hSOT = 0, hCor = 0, hFl = 0, hYl = 0, hXG = 0, hW = 0, hD = 0, hL = 0;
  let aG = 0, aGF = 0, aGA = 0, aSh = 0, aSOT = 0, aCor = 0, aFl = 0, aYl = 0, aXG = 0, aW = 0, aD = 0, aL = 0;
  const recentForm = [];

  finished.forEach((fx, idx) => {
    const parts = fx.participants || [];
    const me = parts.find((p) => p.id === targetTeamId);
    const riv = parts.find((p) => p.id !== targetTeamId);
    if (!me || !riv) return;

    const isHome = me?.meta?.location === 'home';
    const scores = fx.scores || [];
    const myG = scores.find((s) => s.participant_id === targetTeamId && s.description === 'CURRENT')?.score?.goals ?? 0;
    const rivG = scores.find((s) => s.participant_id === riv.id && s.description === 'CURRENT')?.score?.goals ?? 0;

    const stats = fx.statistics || [];
    const sh = extractSportmonksStatValue(stats, targetTeamId, ['shots-total']) ?? 13;
    const sot = extractSportmonksStatValue(stats, targetTeamId, ['shots-on-target']) ?? 4.5;
    const cor = extractSportmonksStatValue(stats, targetTeamId, ['corners']) ?? 5;
    const fl = extractSportmonksStatValue(stats, targetTeamId, ['fouls']) ?? 12;
    const yl = extractSportmonksStatValue(stats, targetTeamId, ['yellowcards']) ?? 1.8;
    const xgR = extractSportmonksStatValue(stats, targetTeamId, ['expected-goals']);
    const xg = xgR !== null ? Number(xgR) : Number((sh * 0.13).toFixed(2));

    if (idx < 8) {
      recentForm.push({
        date: fx.starting_at ? fx.starting_at.slice(0, 10) : '2026',
        opponent: riv.name || 'Rival',
        isHome,
        score: isHome ? `${myG} - ${rivG}` : `${rivG} - ${myG}`,
        outcome: myG > rivG ? 'G' : myG === rivG ? 'E' : 'P',
        shots: `${sh}`,
        corners: `${cor}`,
        xg
      });
    }

    if (isHome) {
      hG++; hGF += myG; hGA += rivG; hSh += sh; hSOT += sot; hCor += cor; hFl += fl; hYl += yl; hXG += xg;
      if (myG > rivG) hW++; else if (myG === rivG) hD++; else hL++;
    } else {
      aG++; aGF += myG; aGA += rivG; aSh += sh; aSOT += sot; aCor += cor; aFl += fl; aYl += yl; aXG += xg;
      if (myG > rivG) aW++; else if (myG === rivG) aD++; else aL++;
    }
  });

  return {
    ...baseObj,
    points: (hW + aW) * 3 + (hD + aD),
    played: finished.length,
    recentForm,
    home: hG > 0 ? {
      ...baseObj.home,
      gf: Number((hGF / hG).toFixed(2)),
      ga: Number((hGA / hG).toFixed(2)),
      xgFor: Number((hXG / hG).toFixed(2)),
      shotsFor: Number((hSh / hG).toFixed(1)),
      shotsOnTarget: Number((hSOT / hG).toFixed(1)),
      cornersFor: Number((hCor / hG).toFixed(2)),
      foulsCommitted: Number((hFl / hG).toFixed(2)),
      yellowCards: Number((hYl / hG).toFixed(1)),
      record: `${hW}G - ${hD}E - ${hL}P`
    } : baseObj.home,
    away: aG > 0 ? {
      ...baseObj.away,
      gf: Number((aGF / aG).toFixed(2)),
      ga: Number((aGA / aG).toFixed(2)),
      xgFor: Number((aXG / aG).toFixed(2)),
      shotsFor: Number((aSh / aG).toFixed(1)),
      shotsOnTarget: Number((aSOT / aG).toFixed(1)),
      cornersFor: Number((aCor / aG).toFixed(2)),
      foulsCommitted: Number((aFl / aG).toFixed(2)),
      yellowCards: Number((aYl / aG).toFixed(1)),
      record: `${aW}G - ${aD}E - ${aL}P`
    } : baseObj.away
  };
}

/**
 * Genera un historial reciente coherente para cualquier club de la base local
 * si aún no se ha descargado su log individual en vivo desde Sportmonks.
 */
function buildRecentLog(teamName, teamInfo) {
  // Solo se muestran resultados reales descargados (ESPN o Sportmonks); nunca inventados
  if (teamInfo?.liveSyncedAt || teamInfo?.resultsSyncedAt) {
    return Array.isArray(teamInfo.recentForm) ? teamInfo.recentForm : [];
  }
  return [];
}

function factorial(n) {
  if (n <= 1) return 1;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function poissonPMF(k, lambda) {
  if (lambda <= 0) return k === 0 ? 1 : 0;
  return (Math.pow(lambda, k) * Math.exp(-lambda)) / factorial(k);
}

function poissonAtLeast(threshold, lambda) {
  let cdfLess = 0;
  for (let k = 0; k < threshold; k++) {
    cdfLess += poissonPMF(k, lambda);
  }
  return Math.min(99, Math.max(1, Math.round((1 - cdfLess) * 100)));
}

function runMatchModel({
  lambdaHomeGoals,
  lambdaAwayGoals,
  homeShots,
  awayShots,
  homeSOT,
  awaySOT,
  homeCornersFor,
  homeCornersAgainst,
  awayCornersFor,
  awayCornersAgainst,
  homeFouls,
  awayFouls,
  referee
}) {
  let probHomeWin = 0;
  let probDraw = 0;
  let probAwayWin = 0;
  let probOver25 = 0;
  let probOver35 = 0;
  let probBTTS = 0;

  for (let h = 0; h <= 9; h++) {
    const pH = poissonPMF(h, lambdaHomeGoals);
    for (let a = 0; a <= 9; a++) {
      const pA = poissonPMF(a, lambdaAwayGoals);
      const pJoint = pH * pA;

      if (h > a) probHomeWin += pJoint;
      else if (h === a) probDraw += pJoint;
      else probAwayWin += pJoint;

      if (h + a >= 3) probOver25 += pJoint;
      if (h + a >= 4) probOver35 += pJoint;
      if (h >= 1 && a >= 1) probBTTS += pJoint;
    }
  }

  const total1X2 = probHomeWin + probDraw + probAwayWin || 1;
  // Redondeo que siempre suma exactamente 100 (método del mayor resto)
  const raw = [probHomeWin, probDraw, probAwayWin].map((v) => (v / total1X2) * 100);
  const floors = raw.map(Math.floor);
  let remaining = 100 - floors.reduce((a, b) => a + b, 0);
  raw
    .map((v, i) => ({ i, rest: v - floors[i] }))
    .sort((a, b) => b.rest - a.rest)
    .forEach(({ i }) => {
      if (remaining > 0) {
        floors[i] += 1;
        remaining -= 1;
      }
    });
  const [pctHome, pctDraw, pctAway] = floors;

  // 2. Remates y Tiros a Puerta
  const estTotalShots = Math.round(homeShots + awayShots);
  const prob25PlusShots = poissonAtLeast(25, homeShots + awayShots);
  const estTotalSOT = Math.round(homeSOT + awaySOT);

  // 3. Córners (cruce a favor y concedidos de cada equipo)
  const expectedHomeCorners = (homeCornersFor + awayCornersAgainst) / 2;
  const expectedAwayCorners = (awayCornersFor + homeCornersAgainst) / 2;
  const estTotalCorners = Math.round(expectedHomeCorners + expectedAwayCorners);
  const prob10PlusCorners = poissonAtLeast(10, expectedHomeCorners + expectedAwayCorners);

  // 4. Disciplina y Árbitro
  const teamsFoulsAvg = homeFouls + awayFouls;
  const estTotalFouls = Math.round(teamsFoulsAvg);

  const foulIntensityFactor = estTotalFouls / 26.5;
  const adjustedYellowLambda =
    referee.avgYellows * Math.min(1.22, Math.max(0.85, foulIntensityFactor));
  const prob4PlusYellows = Math.min(
    97,
    Math.max(
      25,
      Math.round(poissonAtLeast(4, adjustedYellowLambda) * 0.45 + referee.over25YellowsPct * 0.55)
    )
  );

  return {
    pctHome,
    pctDraw,
    pctAway,
    expectedGoalsTotal: Number((lambdaHomeGoals + lambdaAwayGoals).toFixed(2)),
    probOver25: Math.min(98, Math.max(5, Math.round(probOver25 * 100))),
    probOver35: Math.min(95, Math.max(3, Math.round(probOver35 * 100))),
    probBTTS: Math.min(96, Math.max(8, Math.round(probBTTS * 100))),
    estTotalShots,
    prob25PlusShots,
    estTotalSOT,
    expectedHomeCorners: Number(expectedHomeCorners.toFixed(1)),
    expectedAwayCorners: Number(expectedAwayCorners.toFixed(1)),
    estTotalCorners,
    prob10PlusCorners,
    estTotalFouls,
    prob4PlusYellows
  };
}

// ============================================================================
// 6. COMPONENTES VISUALES AUXILIARES
// ============================================================================
function CircularGauge({ percentage, label, sublabel, color = '#10B981' }) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center bg-slate-950/80 border border-slate-800/90 rounded-2xl p-4">
      <div className="relative w-24 h-24 flex items-center justify-center">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 92 92">
          <circle
            cx="46"
            cy="46"
            r={radius}
            fill="transparent"
            stroke="#1E293B"
            strokeWidth="8"
          />
          <circle
            cx="46"
            cy="46"
            r={radius}
            fill="transparent"
            stroke={color}
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <span className="absolute text-xl font-black text-white tracking-tight">
          {percentage}%
        </span>
      </div>
      <div className="mt-2.5 text-center">
        <div className="text-xs font-extrabold uppercase tracking-wider text-slate-100">
          {label}
        </div>
        {sublabel && <div className="text-[11px] text-slate-400 mt-0.5">{sublabel}</div>}
      </div>
    </div>
  );
}

function ComparisonStatRow({
  label,
  leftVal = undefined,
  rightVal = undefined,
  leftDisplay,
  rightDisplay,
  invertBetter = false
}) {
  const numL = typeof leftVal === 'number' ? leftVal : 0;
  const numR = typeof rightVal === 'number' ? rightVal : 0;
  const sum = numL + numR || 1;
  const pctL = Math.min(88, Math.max(12, Math.round((numL / sum) * 100)));
  const pctR = 100 - pctL;

  const leftWins = invertBetter ? numL < numR : numL > numR;
  const rightWins = invertBetter ? numR < numL : numR > numL;

  return (
    <div className="bg-slate-950/75 border border-slate-800/80 rounded-xl p-3 space-y-2 hover:border-slate-700/80 transition-colors">
      <div className="grid grid-cols-12 items-center gap-2 text-xs">
        <div
          className={`col-span-4 font-black text-left ${
            leftWins ? 'text-emerald-300' : 'text-slate-200'
          }`}
        >
          {leftDisplay ?? leftVal}
        </div>
        <div className="col-span-4 text-center text-[11px] font-bold uppercase tracking-wide text-slate-400">
          {label}
        </div>
        <div
          className={`col-span-4 font-black text-right ${
            rightWins ? 'text-sky-300' : 'text-slate-200'
          }`}
        >
          {rightDisplay ?? rightVal}
        </div>
      </div>

      {typeof leftVal === 'number' && typeof rightVal === 'number' && (
        <div className="w-full h-2 rounded-full overflow-hidden flex bg-slate-900 p-0.5 gap-0.5">
          <div
            style={{ width: `${pctL}%` }}
            className="h-full bg-emerald-400 rounded-l-full transition-all duration-500"
          />
          <div
            style={{ width: `${pctR}%` }}
            className="h-full bg-sky-400 rounded-r-full transition-all duration-500"
          />
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 7. COMPONENTE PRINCIPAL DE LA APLICACIÓN
// ============================================================================
export default function App() {
  // Configuración API Sportmonks v3
  const [apiToken, setApiToken] = useState(() => {
    try {
      return (
        localStorage.getItem('radar_sportmonks_token') ||
        localStorage.getItem('previa90_sportmonks_token') ||
        DEFAULT_SPORTMONKS_TOKEN
      );
    } catch {
      return DEFAULT_SPORTMONKS_TOKEN;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('radar_sportmonks_token', apiToken.trim());
      localStorage.removeItem('previa90_sportmonks_token');
    } catch {
      // Ignorar errores de almacenamiento privado
    }
  }, [apiToken]);
  const [proxyPrefix, setProxyPrefix] = useState('');
  const [autoCorsProxy, setAutoCorsProxy] = useState(true);
  const [activeRouteLabel, setActiveRouteLabel] = useState('Auto-Proxy CORS');
  const [showApiPanel, setShowApiPanel] = useState(false);
  const [showSnippetModal, setShowSnippetModal] = useState(false);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  // Base de datos dinámica de clubes con persistencia en localStorage
  const [teamsDb, setTeamsDb] = useState(() => {
    try {
      const saved = localStorage.getItem('radar_teams_db_v3');
      if (saved) {
        return { ...INITIAL_TEAMS_DB, ...JSON.parse(saved) };
      }
    } catch {
      // Ignorar errores de almacenamiento privado
    }
    return INITIAL_TEAMS_DB;
  });

  // Registro de partidos marcados como "Ya se jugó" para saltar directamente al siguiente
  const [completedMatchKeys, setCompletedMatchKeys] = useState(() => {
    try {
      const saved = localStorage.getItem('radar_completed_keys_v3');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('radar_teams_db_v3', JSON.stringify(teamsDb));
    } catch {
      // Ignorar si excede cuota
    }
  }, [teamsDb]);

  useEffect(() => {
    try {
      localStorage.setItem('radar_completed_keys_v3', JSON.stringify(completedMatchKeys));
    } catch {
      // Ignorar si excede cuota
    }
  }, [completedMatchKeys]);

  // Equipo principal buscado/seleccionado por el usuario
  const [searchedTeam, setSearchedTeam] = useState('Liverpool');

  // Índice de avance de jornada (0 = próximo partido inmediato vigente según fecha real)
  const [matchStepIndex, setMatchStepIndex] = useState(0);
  const [simHomeGoals, setSimHomeGoals] = useState(1);
  const [simAwayGoals, setSimAwayGoals] = useState(2);
  const [lastAdvanceSummary, setLastAdvanceSummary] = useState(null);

  // Anulación opcional de rival o condición Local/Visitante (null = usa automáticamente su siguiente partido oficial)
  const [overrideMatch, setOverrideMatch] = useState(null);

  // Buscador de equipos (local + Sportmonks API)
  const [searchQuery, setSearchQuery] = useState('');
  const [apiSearchResults, setApiSearchResults] = useState([]);
  const [searchingApi, setSearchingApi] = useState(false);
  const [syncingTeam, setSyncingTeam] = useState(false);
  const [searchFeedback, setSearchFeedback] = useState(null);
  const [leagueFilter, setLeagueFilter] = useState('all');

  // Navegación principal: 'previa' | 'comparativa' | 'historial'
  const [activeTab, setActiveTab] = useState('previa');
  const [customMode, setCustomMode] = useState(false);

  // Ajuste de ponderación (Temporada vs Forma Reciente)

  // Estado de conexión API
  const [syncStatus, setSyncStatus] = useState({
    source: 'ready', // 'live' | 'ready' | 'sample' | 'error'
    lastSync: 'Datos de ejemplo (sin conectar a Sportmonks)',
    errorDetail: null
  });

  // Ejecutar petición a Sportmonks v3 con conmutación automática anti-CORS
  const fetchSportmonksJson = useCallback(
    async (endpointPath, queryParams = {}) => {
      const cleanBase = SPORTMONKS_BASE_URL.replace(/\/$/, '');
      const urlObj = new URL(`${cleanBase}${endpointPath}`);
      urlObj.searchParams.set('api_token', apiToken.trim());
      Object.entries(queryParams).forEach(([k, v]) => {
        urlObj.searchParams.set(k, String(v));
      });
      const targetUrl = urlObj.toString();

      const candidates = [];
      if (proxyPrefix.trim() !== '') {
        const prefix = proxyPrefix.trim();
        const customUrl =
          prefix.endsWith('?') || prefix.endsWith('=') || prefix.endsWith('/')
            ? `${prefix}${encodeURIComponent(targetUrl)}`
            : `${prefix}${targetUrl}`;
        candidates.push({ label: 'Proxy Personalizado', url: customUrl });
      } else if (autoCorsProxy) {
        candidates.push(
          {
            label: 'Proxy CORS #1 (corsproxy.io)',
            url: `https://corsproxy.io/?url=${encodeURIComponent(targetUrl)}`
          },
          {
            label: 'Proxy CORS #2 (allorigins)',
            url: `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`
          },
          {
            label: 'Proxy CORS #3 (codetabs)',
            url: `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(targetUrl)}`
          },
          { label: 'Conexión Directa', url: targetUrl }
        );
      } else {
        candidates.push({ label: 'Conexión Directa', url: targetUrl });
      }

      let lastNetworkErr = null;

      for (const candidate of candidates) {
        try {
          const res = await fetch(candidate.url);
          const rawText = await res.text();
          let json;
          try {
            json = JSON.parse(rawText);
          } catch {
            throw new Error(`El nodo ${candidate.label} no devolvió JSON válido`);
          }

          // Si recibimos respuesta JSON real de Sportmonks, guardamos la ruta funcional
          setActiveRouteLabel(candidate.label);

          if (!res.ok || json.message) {
            const apiMsg = json.message || `Error HTTP ${res.status}`;
            const err = new Error(apiMsg);
            (err as any).isApiResponse = true;
            throw err;
          }

          return { json, routeUsed: candidate.label };
        } catch (err) {
          // Si Sportmonks respondió con un mensaje de API (ej. plan o token), no seguir rotando proxies
          if (err && err.isApiResponse) {
            throw err;
          }
          lastNetworkErr = err;
        }
      }

      throw (
        lastNetworkErr ||
        new Error('No se pudo establecer conexión con ninguno de los nodos CORS.')
      );
    },
    [apiToken, proxyPrefix, autoCorsProxy]
  );

  // Coincidencias instantáneas en los equipos cargados
  const instantMatchedTeams = useMemo(() => {
    const raw = searchQuery.trim();
    if (!raw) return [];
    const normalize = (str) =>
      str
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
    const qNorm = normalize(raw);

    return Object.keys(teamsDb)
      .filter((name) => {
        const info = teamsDb[name];
        return (
          normalize(name).includes(qNorm) ||
          normalize(info?.short || '').includes(qNorm) ||
          normalize(info?.league || '').includes(qNorm)
        );
      })
      .slice(0, 10);
  }, [searchQuery, teamsDb]);

  // Seleccionar un equipo y preparar su siguiente partido vigente
  const handleSelectTeam = useCallback((teamName) => {
    setSearchedTeam(teamName);
    setMatchStepIndex(0);
    setOverrideMatch(null);
    setLastAdvanceSummary(null);
    setSearchQuery('');
    setApiSearchResults([]);
    setSearchFeedback(null);
  }, []);

  // Sincronizar estadísticas + próximo partido oficial real desde Sportmonks API v3 usando la fecha real de hoy
  const syncTeamFromSportmonks = useCallback(
    async (teamId, teamName) => {
      if (!teamName) return;
      if (!apiToken.trim()) {
        setSyncStatus({
          source: 'sample',
          lastSync: 'Sin token de Sportmonks · datos de ejemplo',
          errorDetail: null
        });
        setSearchFeedback({
          type: 'warn',
          text: 'No hay token de Sportmonks. Los partidos y estadísticas que ves son de ejemplo, no reales. Pega tu token en Configuración y pulsa "Actualizar a Hoy".'
        });
        return;
      }
      setSyncingTeam(true);

      try {
        const now = new Date();
        const isoDay = (d) =>
          `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        const todayIso = isoDay(now);
        const pastStart = isoDay(new Date(now.getTime() - 120 * 24 * 60 * 60 * 1000));
        const futureEnd = isoDay(new Date(now.getTime() + 75 * 24 * 60 * 60 * 1000));

        // Verificar que el ID guardado corresponde realmente a este equipo
        let resolvedId = null;
        let remoteName = null;
        if (teamId) {
          try {
            const byId = await fetchSportmonksJson(`/teams/${teamId}`);
            if (byId.json?.data && teamNamesMatch(byId.json.data.name, teamName)) {
              resolvedId = byId.json.data.id;
              remoteName = byId.json.data.name;
            }
          } catch (err) {
            if (err && err.isApiResponse && !/not found|no result/i.test(err.message)) throw err;
          }
        }
        if (!resolvedId) {
          const searchRes = await fetchSportmonksJson(
            `/teams/search/${encodeURIComponent(teamName)}`
          );
          const found = Array.isArray(searchRes.json?.data) ? searchRes.json.data : [];
          const best = found.find((t) => teamNamesMatch(t.name, teamName)) || found[0];
          if (best?.id) {
            resolvedId = best.id;
            remoteName = best.name;
          }
        }

        if (!resolvedId) throw new Error(`Sportmonks no encontró ningún equipo llamado "${teamName}".`);

        const pastPromise = fetchSportmonksJson(
          `/fixtures/between/${pastStart}/${todayIso}/${resolvedId}`,
          { include: 'participants;scores;statistics.type' }
        );
        const futurePromise = fetchSportmonksJson(
          `/fixtures/between/${todayIso}/${futureEnd}/${resolvedId}`,
          { include: 'participants;league;venue' }
        );

        const [{ json: pastJson, routeUsed }, { json: futureJson }] = await Promise.all([
          pastPromise,
          futurePromise
        ]);

        const existing = teamsDb[teamName] || createCustomTeamProfile(teamName, teamsDb);
        const updatedTeam = computeStatsFromFinishedFixtures(
          pastJson.data || [],
          resolvedId,
          { ...existing, id: resolvedId }
        );

        // Partidos reales que aún no se han jugado, ordenados por fecha
        const cutoff = Date.now() - 2 * 3600 * 1000;
        const upcomingList = Array.isArray(futureJson.data)
          ? futureJson.data
              .filter((fx) => {
                const d = sportmonksFixtureDate(fx);
                return (fx.state_id === 1 || !fx.state_id) && (!d || d.getTime() >= cutoff);
              })
              .sort(
                (a, b) =>
                  (sportmonksFixtureDate(a)?.getTime() || 0) - (sportmonksFixtureDate(b)?.getTime() || 0)
              )
          : [];

        const liveFixtures = [];
        upcomingList.slice(0, 5).forEach((fx) => {
          const parts = fx.participants || [];
          const me = parts.find((p) => p.id === resolvedId);
          const riv = parts.find((p) => p.id !== resolvedId);
          if (!me || !riv) return;
          const isHome = me?.meta?.location === 'home';
          const rivName = riv.name || 'Rival';
          const kickoff = sportmonksFixtureDate(fx);
          const date = kickoff
            ? formatMatchDateES(
                kickoff,
                `${String(kickoff.getHours()).padStart(2, '0')}:${String(kickoff.getMinutes()).padStart(2, '0')}`
              )
            : 'Fecha por confirmar';
          liveFixtures.push({
            matchKey: `${teamName}|${rivName}|${fx.id}`,
            fixtureId: fx.id,
            kickoffTs: kickoff ? kickoff.getTime() : null,
            opponent: rivName,
            opponentId: riv.id,
            isHome,
            date,
            stadium: fx.venue?.name || (isHome ? `Estadio de ${teamName}` : `Estadio de ${rivName}`),
            competition: fx.league?.name || updatedTeam.league,
            refId: 'marciniak',
            isLive: true,
            note: `Partido oficial confirmado por Sportmonks (${isHome ? 'Local' : 'Visitante'}).`
          });
        });

        updatedTeam.liveFixtures = liveFixtures;
        updatedTeam.liveSource = 'SPORTMONKS';
        updatedTeam.liveSyncedAt = Date.now();
        if (liveFixtures.length > 0) updatedTeam.nextMatch = liveFixtures[0];

        setTeamsDb((prev) => {
          const next = { ...prev, [teamName]: updatedTeam };
          // Los rivales reales que no estén en la base se añaden (con estadísticas estimadas)
          liveFixtures.forEach((fx) => {
            if (!next[fx.opponent]) {
              next[fx.opponent] = {
                ...createCustomTeamProfile(fx.opponent, next),
                id: fx.opponentId,
                estimatedStats: true
              };
            }
          });
          return next;
        });
        setMatchStepIndex(0);
        setOverrideMatch(null);

        const nowStr = new Date().toLocaleTimeString('es-ES', {
          hour: '2-digit',
          minute: '2-digit'
        });
        setSyncStatus({
          source: 'live',
          lastSync: `${nowStr} · ${remoteName || teamName} (${routeUsed})`,
          errorDetail: null
        });
        setSearchFeedback(
          liveFixtures.length > 0
            ? {
                type: 'ok',
                text: `Datos reales de Sportmonks: siguiente partido de ${remoteName || teamName} vs ${
                  liveFixtures[0].opponent
                } (${liveFixtures[0].isHome ? 'LOCAL' : 'VISITANTE'}) · ${liveFixtures[0].date}.`
              }
            : {
                type: 'warn',
                text: `Sportmonks no devolvió partidos próximos para ${remoteName || teamName} en los próximos 75 días. Puede que tu plan no incluya su liga.`
              }
        );
      } catch (err) {
        const detail = err?.message || 'Error desconocido';
        setSyncStatus({
          source: 'error',
          lastSync: 'Error al conectar con Sportmonks · datos de ejemplo',
          errorDetail: detail
        });
        setSearchFeedback({
          type: 'warn',
          text: `No se pudieron cargar datos reales para ${teamName}: ${detail}. Lo que ves son datos de ejemplo.`
        });
      } finally {
        setSyncingTeam(false);
      }
    },
    [fetchSportmonksJson, teamsDb, apiToken]
  );

  const completedRef = React.useRef(completedMatchKeys);
  completedRef.current = completedMatchKeys;

  // Sincronizar calendario y resultados reales desde ESPN (gratis, sin token)
  const syncTeamFromEspn = useCallback(
    async (teamName) => {
      const index = await loadEspnIndex();
      const base = teamsDb[teamName];
      const espnTeam = findEspnTeam(index, teamName, base?.league);
      if (!espnTeam) {
        return { ok: false, error: `"${teamName}" no está en las ligas que cubre ESPN` };
      }

      const { upcoming, results } = await fetchEspnTeamData(espnTeam);
      const existing = base || createCustomTeamProfile(teamName, teamsDb);
      const updatedTeam = applyEspnResultsToTeam(
        {
          ...existing,
          espnId: espnTeam.id,
          league: espnTeam.league || existing.league,
          ...(base ? {} : { short: espnTeam.short || existing.short, color: espnTeam.color || existing.color })
        },
        results
      );

      // Usar el nombre de la base local si el rival ya existe con otra grafía
      const dbKeys = Object.keys(teamsDb);
      const resolveName = (n) => {
        const nn = normalizeTeamName(n);
        const exact = dbKeys.find(
          (k) => normalizeTeamName(k) === nn || normalizeTeamName(ESPN_NAME_ALIASES[k] || '') === nn
        );
        if (exact) return exact;
        const partial = dbKeys.filter((k) => teamNamesMatch(ESPN_NAME_ALIASES[k] || k, n));
        return partial.length === 1 ? partial[0] : n;
      };

      const liveFixtures = upcoming.slice(0, 5).map((m) => {
        const opponent = resolveName(m.opponent);
        return {
          matchKey: `${teamName}|${opponent}|espn${m.id}`,
          fixtureId: m.id,
          kickoffTs: m.date.getTime(),
          opponent,
          opponentEspnId: m.opponentId,
          isHome: m.isHome,
          date: formatMatchDateES(
            m.date,
            `${String(m.date.getHours()).padStart(2, '0')}:${String(m.date.getMinutes()).padStart(2, '0')}`
          ),
          stadium: m.venue || (m.isHome ? `Estadio de ${teamName}` : `Estadio de ${opponent}`),
          competition: m.competition,
          isLive: true,
          note: `Partido real (fuente: ESPN) · ${teamName} juega de ${m.isHome ? 'local' : 'visitante'}.`
        };
      });

      updatedTeam.liveFixtures = liveFixtures;
      updatedTeam.liveSource = 'ESPN';
      updatedTeam.liveSyncedAt = Date.now();
      const pending = liveFixtures.filter((fx) => !completedRef.current.includes(fx.matchKey));
      if (pending.length > 0) updatedTeam.nextMatch = pending[0];

      // Resultados reales también del rival del próximo partido, para que la previa use datos reales
      let opponentUpdate = null;
      const first = pending[0];
      if (first) {
        const espnOpp = index.find((t) => String(t.id) === String(first.opponentEspnId));
        if (espnOpp) {
          try {
            const oppData = await fetchEspnTeamData(espnOpp);
            const oppBase =
              teamsDb[first.opponent] ||
              {
                ...createCustomTeamProfile(first.opponent, teamsDb),
                league: espnOpp.league || 'Internacional / Clubes',
                short: espnOpp.short || first.opponent.slice(0, 3).toUpperCase(),
                color: espnOpp.color || '#0284C7',
                estimatedStats: true
              };
            opponentUpdate = applyEspnResultsToTeam({ ...oppBase, espnId: espnOpp.id }, oppData.results);
          } catch {
            // Si falla el rival, se mantienen sus datos actuales
          }
        }
      }

      setTeamsDb((prev) => {
        const next = { ...prev, [teamName]: updatedTeam };
        liveFixtures.forEach((fx) => {
          if (!next[fx.opponent]) {
            const espnOpp = index.find((t) => String(t.id) === String(fx.opponentEspnId));
            next[fx.opponent] = {
              ...createCustomTeamProfile(fx.opponent, next),
              league: espnOpp?.league || 'Internacional / Clubes',
              short: espnOpp?.short || fx.opponent.slice(0, 3).toUpperCase(),
              color: espnOpp?.color || '#0284C7',
              estimatedStats: true
            };
          }
        });
        if (opponentUpdate && first) {
          next[first.opponent] = {
            ...opponentUpdate,
            resultsSyncedAt: Date.now(),
            nextMatch: next[first.opponent]?.nextMatch || opponentUpdate.nextMatch
          };
        }
        return next;
      });
      setMatchStepIndex(0);
      setOverrideMatch(null);

      const nowStr = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
      setSyncStatus({ source: 'live', lastSync: `${nowStr} · ${espnTeam.name} (ESPN)`, errorDetail: null });
      setSearchFeedback(
        pending.length > 0
          ? {
              type: 'ok',
              text: `Datos reales (ESPN): siguiente partido de ${teamName} vs ${pending[0].opponent} (${
                pending[0].isHome ? 'LOCAL' : 'VISITANTE'
              }) · ${pending[0].date} · ${pending[0].competition}.`
            }
          : {
              type: 'warn',
              text: `ESPN no tiene partidos próximos programados para ${teamName} (puede estar en pausa de temporada).`
            }
      );
      return { ok: true };
    },
    [teamsDb]
  );

  // Fuente principal ESPN; si no encuentra el equipo y hay token, prueba Sportmonks
  const syncTeam = useCallback(
    async (teamName) => {
      if (!teamName) return;
      setSyncingTeam(true);
      let result;
      try {
        result = await syncTeamFromEspn(teamName);
      } catch (err) {
        result = { ok: false, error: err?.message || 'Error al conectar con ESPN' };
      } finally {
        setSyncingTeam(false);
      }
      if (result.ok) return;
      if (apiToken.trim()) {
        await syncTeamFromSportmonks(teamsDb[teamName]?.id || null, teamName);
        return;
      }
      setSyncStatus({
        source: 'error',
        lastSync: 'Sin datos reales para este equipo · datos de ejemplo',
        errorDetail: result.error
      });
      setSearchFeedback({
        type: 'warn',
        text: `${result.error}. Lo que ves de ${teamName} son datos de ejemplo, no reales.`
      });
    },
    [syncTeamFromEspn, syncTeamFromSportmonks, apiToken, teamsDb]
  );

  // Buscar o cargar cualquier club al enviar el formulario (cero errores HTTP 401)
  const handleSearchSportmonksApi = async (e) => {
    if (e) e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;

    // 1. Si hay coincidencia exacta o parcial en la base local, seleccionarla inmediatamente
    if (instantMatchedTeams.length > 0) {
      handleSelectTeam(instantMatchedTeams[0]);
      return;
    }

    // 2. Si no está en la lista precargada, buscarlo en ESPN para usar su nombre oficial
    setSearchingApi(true);
    let espnTeam = null;
    try {
      espnTeam = findEspnTeam(await loadEspnIndex(), q);
    } catch {
      // Sin conexión con ESPN: se crea el perfil con el nombre escrito
    } finally {
      setSearchingApi(false);
    }
    const name = espnTeam?.name || q;
    if (teamsDb[name]) {
      handleSelectTeam(name);
      return;
    }
    const newProfile = {
      ...createCustomTeamProfile(name, teamsDb),
      ...(espnTeam
        ? { league: espnTeam.league || 'Internacional / Clubes', short: espnTeam.short, color: espnTeam.color || '#0284C7' }
        : {}),
      estimatedStats: true
    };
    setTeamsDb((prev) => ({ ...prev, [name]: newProfile }));
    setSearchedTeam(name);
    setMatchStepIndex(0);
    setOverrideMatch(null);
    setLastAdvanceSummary(null);
    setSearchQuery('');
    setApiSearchResults([]);
    // La descarga de sus partidos reales la lanza el efecto de cambio de equipo
    setSearchFeedback({ type: 'ok', text: `Buscando los partidos reales de ${name}...` });
  };
  // Al elegir un equipo, descargar automáticamente sus partidos reales
  // (como máximo una vez cada 6 horas por equipo).
  const syncRef = React.useRef(syncTeam);
  syncRef.current = syncTeam;
  useEffect(() => {
    const info = teamsDb[searchedTeam];
    const fresh = info?.liveSyncedAt && Date.now() - info.liveSyncedAt < 6 * 60 * 60 * 1000;
    if (!fresh) {
      syncRef.current(searchedTeam);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchedTeam]);

  // Resolver datos del equipo buscado y su secuencia de próximos partidos vigentes según la fecha real
  const activeTeamInfo = teamsDb[searchedTeam] || teamsDb['Liverpool'];
  const isLiveData = Array.isArray(activeTeamInfo.liveFixtures) && activeTeamInfo.liveFixtures.length > 0;

  const upcomingQueue = useMemo(
    () => buildUpcomingSchedule(searchedTeam, teamsDb, completedMatchKeys),
    [searchedTeam, teamsDb, completedMatchKeys]
  );

  const nextFixture = useMemo(() => {
    const queuedMatch = upcomingQueue[matchStepIndex] || upcomingQueue[0] || activeTeamInfo.nextMatch;
    const baseNext = overrideMatch || queuedMatch;
    const opponentName = teamsDb[baseNext.opponent]
      ? baseNext.opponent
      : Object.keys(teamsDb).find((k) => k !== searchedTeam) || 'Real Madrid';

    const homeTeamName = baseNext.isHome ? searchedTeam : opponentName;
    const awayTeamName = baseNext.isHome ? opponentName : searchedTeam;

    return {
      matchKey: baseNext.matchKey || `${searchedTeam}|${opponentName}|${baseNext.date}`,
      searchedTeam,
      opponentName,
      isSearchedTeamHome: baseNext.isHome,
      home: homeTeamName,
      away: awayTeamName,
      date: baseNext.date,
      stadium: baseNext.stadium,
      competition: baseNext.competition,
      refId: baseNext.refId || 'marciniak',
      note: baseNext.note
    };
  }, [searchedTeam, activeTeamInfo, upcomingQueue, matchStepIndex, overrideMatch, teamsDb]);

  const homeTeamInfo = teamsDb[nextFixture.home] || teamsDb['Liverpool'];
  const awayTeamInfo = teamsDb[nextFixture.away] || teamsDb['Everton'];

  const opponentSyncing = React.useRef(new Set());
  useEffect(() => {
    const name = nextFixture.opponentName;
    const info = teamsDb[name];
    if (!info || info.liveSyncedAt || opponentSyncing.current.has(name)) return;
    if (info.resultsSyncedAt && Date.now() - info.resultsSyncedAt < 6 * 60 * 60 * 1000) return;
    opponentSyncing.current.add(name);
    (async () => {
      try {
        const index = await loadEspnIndex();
        const espnTeam = findEspnTeam(index, name, info.league);
        if (!espnTeam) return;
        const data = await fetchEspnTeamData(espnTeam);
        setTeamsDb((prev) => ({
          ...prev,
          [name]: {
            ...applyEspnResultsToTeam({ ...prev[name], espnId: espnTeam.id }, data.results),
            resultsSyncedAt: Date.now()
          }
        }));
      } catch {
        // Sin conexión: el rival se queda sin historial real
      } finally {
        opponentSyncing.current.delete(name);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nextFixture.opponentName]);

  // Parámetros editables para el modelo de Poisson
  const [params, setParams] = useState({
    lambdaHomeGoals: 2.0,
    lambdaAwayGoals: 1.2,
    homeShots: 15.0,
    awayShots: 12.0,
    homeSOT: 5.5,
    awaySOT: 4.5,
    homeCornersFor: 6.0,
    homeCornersAgainst: 4.0,
    awayCornersFor: 5.0,
    awayCornersAgainst: 5.0,
    homeFouls: 11.0,
    awayFouls: 11.5,
    refId: 'oliver'
  });

  useEffect(() => {
    const hStats = homeTeamInfo.home;
    const aStats = awayTeamInfo.away;

    const lambdaH = Number(((hStats.xgFor + aStats.xgAgainst) / 2).toFixed(2));
    const lambdaA = Number(((aStats.xgFor + hStats.xgAgainst) / 2).toFixed(2));

    setParams({
      lambdaHomeGoals: lambdaH,
      lambdaAwayGoals: lambdaA,
      homeShots: Number(hStats.shotsFor.toFixed(1)),
      awayShots: Number(aStats.shotsFor.toFixed(1)),
      homeSOT: hStats.shotsOnTarget,
      awaySOT: aStats.shotsOnTarget,
      homeCornersFor: hStats.cornersFor,
      homeCornersAgainst: hStats.cornersAgainst,
      awayCornersFor: aStats.cornersFor,
      awayCornersAgainst: aStats.cornersAgainst,
      homeFouls: hStats.foulsCommitted,
      awayFouls: aStats.foulsCommitted,
      refId: nextFixture.refId
    });

    // Sincronizar marcador sugerido con la proyección matemática del partido
    setSimHomeGoals(Math.max(0, Math.round(lambdaH)));
    setSimAwayGoals(Math.max(0, Math.round(lambdaA)));
  }, [homeTeamInfo, awayTeamInfo, nextFixture.refId]);

  // Marcar que el partido actual ya se jugó en la vida real, actualizar medias y mostrar el siguiente directamente
  const handleAdvanceToNextMatch = () => {
    // Con datos reales no se simula el marcador: se marca como jugado y se descarga el resultado real
    if (isLiveData) {
      setCompletedMatchKeys((prev) => Array.from(new Set([...prev, nextFixture.matchKey])));
      setOverrideMatch(null);
      setMatchStepIndex(0);
      setLastAdvanceSummary(null);
      setSearchFeedback({ type: 'ok', text: 'Partido marcado como jugado. Actualizando resultados reales...' });
      syncTeam(searchedTeam);
      return;
    }
    const hGoals = Math.max(0, Math.min(12, Number(simHomeGoals) || 0));
    const aGoals = Math.max(0, Math.min(12, Number(simAwayGoals) || 0));
    const isSearchedHome = nextFixture.isSearchedTeamHome;
    const searchedGF = isSearchedHome ? hGoals : aGoals;
    const searchedGA = isSearchedHome ? aGoals : hGoals;

    const prevSplit = isSearchedHome ? activeTeamInfo.home : activeTeamInfo.away;
    const prevPoints = activeTeamInfo.points;

    const updatedSearched = applySimulatedResultToTeam(
      activeTeamInfo,
      isSearchedHome,
      searchedGF,
      searchedGA,
      nextFixture.opponentName,
      nextFixture.date
    );

    const rivalObj = teamsDb[nextFixture.opponentName];
    const updatedRival = rivalObj
      ? applySimulatedResultToTeam(
          rivalObj,
          !isSearchedHome,
          searchedGA,
          searchedGF,
          searchedTeam,
          nextFixture.date
        )
      : null;

    // Guardar este partido como ya disputado para que no vuelva a salir como próximo
    const nextCompleted = Array.from(
      new Set([...completedMatchKeys, nextFixture.matchKey])
    );
    setCompletedMatchKeys(nextCompleted);

    const nextDb = {
      ...teamsDb,
      [searchedTeam]: updatedSearched,
      ...(updatedRival ? { [nextFixture.opponentName]: updatedRival } : {})
    };
    setTeamsDb(nextDb);

    // Recalcular cola inmediata para saber cuál pasa a ser el nuevo #1
    const refreshedQueue = buildUpcomingSchedule(searchedTeam, nextDb, nextCompleted);
    const upcomingAfter = refreshedQueue[0] || upcomingQueue[1] || upcomingQueue[0];
    const nextSplitAfter = isSearchedHome ? updatedSearched.home : updatedSearched.away;

    setOverrideMatch(null);
    setMatchStepIndex(0);
    setLastAdvanceSummary({
      matchPlayed: `${nextFixture.home} ${hGoals} - ${aGoals} ${nextFixture.away}`,
      pointsChange: `${prevPoints} → ${updatedSearched.points} pts`,
      avgChange: isSearchedHome
        ? `Goles en casa: ${prevSplit.gf.toFixed(2)} → ${nextSplitAfter.gf.toFixed(2)} · xG: ${prevSplit.xgFor.toFixed(2)} → ${nextSplitAfter.xgFor.toFixed(2)}`
        : `Goles fuera: ${prevSplit.gf.toFixed(2)} → ${nextSplitAfter.gf.toFixed(2)} · xG: ${prevSplit.xgFor.toFixed(2)} → ${nextSplitAfter.xgFor.toFixed(2)}`,
      nextLabel: `${searchedTeam} ahora juega de ${
        upcomingAfter.isHome ? 'LOCAL' : 'VISITANTE'
      } vs ${upcomingAfter.opponent}`
    });
  };

  const handleResetSimulationProgress = () => {
    setTeamsDb(INITIAL_TEAMS_DB);
    setCompletedMatchKeys([]);
    setMatchStepIndex(0);
    setOverrideMatch(null);
    setLastAdvanceSummary(null);
    try {
      localStorage.removeItem('radar_teams_db_v3');
      localStorage.removeItem('radar_completed_keys_v3');
    } catch {
      // Ignorar
    }
    syncTeam(searchedTeam);
  };

  const activeReferee = useMemo(
    () => REFEREES.find((r) => r.id === params.refId) || REFEREES[0],
    [params.refId]
  );

  const model = useMemo(
    () =>
      runMatchModel({
        ...params,
        referee: activeReferee
      }),
    [params, activeReferee]
  );

  // Probabilidad específica del equipo buscado (sea Local o Visitante)
  const searchedTeamWinProb = nextFixture.isSearchedTeamHome
    ? model.pctHome
    : model.pctAway;

  const verdict = useMemo(() => {
    if (model.pctHome >= model.pctAway && model.pctHome >= model.pctDraw) {
      return { winner: nextFixture.home, prob: model.pctHome, tag: 'FAVORITO LOCAL' };
    }
    if (model.pctAway > model.pctHome && model.pctAway >= model.pctDraw) {
      return { winner: nextFixture.away, prob: model.pctAway, tag: 'FAVORITO VISITANTE' };
    }
    return { winner: 'Empate técnico', prob: model.pctDraw, tag: 'DUELO EQUILIBRADO' };
  }, [model, nextFixture]);

  const handleResetParams = () => {
    const hStats = homeTeamInfo.home;
    const aStats = awayTeamInfo.away;
    setParams({
      lambdaHomeGoals: Number((((hStats.xgFor + aStats.xgAgainst) / 2) * 1.04).toFixed(2)),
      lambdaAwayGoals: Number((((aStats.xgFor + hStats.xgAgainst) / 2) * 0.98).toFixed(2)),
      homeShots: Number(((hStats.shotsFor + aStats.shotsAgainst) / 2).toFixed(1)),
      awayShots: Number(((aStats.shotsFor + hStats.shotsAgainst) / 2).toFixed(1)),
      homeSOT: hStats.shotsOnTarget,
      awaySOT: aStats.shotsOnTarget,
      homeCornersFor: hStats.cornersFor,
      homeCornersAgainst: hStats.cornersAgainst,
      awayCornersFor: aStats.cornersFor,
      awayCornersAgainst: aStats.cornersAgainst,
      homeFouls: hStats.foulsCommitted,
      awayFouls: aStats.foulsCommitted,
      refId: nextFixture.refId
    });
  };

  const handleCopySnippet = () => {
    navigator.clipboard.writeText(SERVERLESS_PROXY_SNIPPET);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2500);
  };

  // Ligas disponibles para el filtro rápido
  const availableLeagues = useMemo(() => {
    const setL = new Set(Object.values(teamsDb as Record<string, any>).map((t) => t.league));
    return ['all', ...Array.from(setL)];
  }, [teamsDb]);

  const filteredDirectoryTeams = useMemo(() => {
    return Object.keys(teamsDb)
      .filter((name) => leagueFilter === 'all' || teamsDb[name].league === leagueFilter)
      .sort((a, b) => a.localeCompare(b));
  }, [teamsDb, leagueFilter]);

  // Historiales recientes para la pestaña 3
  const searchedTeamHistory = useMemo(
    () => buildRecentLog(searchedTeam, activeTeamInfo),
    [searchedTeam, activeTeamInfo]
  );
  const opponentHistory = useMemo(
    () =>
      buildRecentLog(
        nextFixture.opponentName,
        teamsDb[nextFixture.opponentName] || awayTeamInfo
      ),
    [nextFixture.opponentName, teamsDb, awayTeamInfo]
  );

  return (
    <div className="min-h-screen bg-[#060A12] text-slate-100 font-sans selection:bg-emerald-400 selection:text-slate-950 pb-14">
      {/* ===================================================================== */}
      {/* 1. CABECERA UNIVERSAL                                                 */}
      {/* ===================================================================== */}
      <header className="sticky top-0 z-30 bg-[#060A12]/95 backdrop-blur-md border-b border-slate-800/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            {/* Identidad */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-sky-500 text-slate-950 font-black text-sm flex items-center justify-center shadow-lg shadow-emerald-500/20">
                RP
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-base sm:text-lg font-black tracking-tight text-white">
                    Radar de Partidos · <span className="text-emerald-400">Buscador de Equipos</span>
                  </h1>
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${
                      isLiveData
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                        : 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                    }`}
                  >
                    <Radio className="w-3 h-3 animate-pulse" />
                    {isLiveData
                      ? `DATOS REALES · ${activeTeamInfo.liveSource || 'SPORTMONKS'}`
                      : syncingTeam
                      ? 'CARGANDO DATOS REALES...'
                      : 'DATOS DE EJEMPLO · NO REALES'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Partidos y resultados reales de 14 ligas, Champions y Europa League · {syncStatus.lastSync}
                </p>
              </div>
            </div>

            {/* Indicador del Equipo Activo y Botones de Configuración */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs">
                <span className="font-black text-white">{searchedTeam}</span>
                <span
                  className={`text-[10px] font-black px-2 py-0.5 rounded-md ${
                    nextFixture.isSearchedTeamHome
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                  }`}
                >
                  {nextFixture.isSearchedTeamHome ? 'PRÓX: LOCAL' : 'PRÓX: VISITANTE'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => syncTeam(searchedTeam)}
                disabled={syncingTeam}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/25 transition-all cursor-pointer disabled:opacity-50"
                title="Comprobar fecha actual y actualizar próximo encuentro"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${syncingTeam ? 'animate-spin' : ''}`} />
                {syncingTeam ? 'Actualizando...' : 'Actualizar a Hoy'}
              </button>

              <button
                type="button"
                onClick={() => setShowApiPanel(!showApiPanel)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  showApiPanel
                    ? 'bg-slate-800 text-emerald-300 border-emerald-500/40'
                    : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-slate-600'
                }`}
              >
                <Settings className="w-3.5 h-3.5" />
                Configuración
              </button>
            </div>
          </div>

          {/* PANEL DE CONFIGURACIÓN SPORTMONKS V3 */}
          {showApiPanel && (
            <div className="bg-slate-900/95 border border-slate-700/80 rounded-2xl p-4 space-y-3 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800">
                <label className="inline-flex items-center gap-2 text-xs font-bold text-emerald-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoCorsProxy}
                    onChange={(e) => setAutoCorsProxy(e.target.checked)}
                    className="accent-emerald-400 w-4 h-4 rounded cursor-pointer"
                  />
                  Auto-Proxy CORS Integrado (Evita "Failed to fetch" al consultar desde navegador)
                </label>
                <span className="text-[11px] text-amber-300/90">
                  Ojo: con el auto-proxy tu token de Sportmonks pasa por servidores públicos de terceros. Para más
                  seguridad usa tu propio proxy (ver el código de ejemplo).
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  Ruta activa: <strong className="text-sky-300">{activeRouteLabel}</strong>
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-6 space-y-1">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Sportmonks Football API v3 Token
                  </label>
                  <input
                    type="text"
                    value={apiToken}
                    onChange={(e) => setApiToken(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-emerald-300 focus:outline-none focus:border-emerald-400"
                    placeholder="Pega tu api_token de Sportmonks v3..."
                  />
                </div>

                <div className="lg:col-span-6 space-y-1">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Prefijo Proxy CORS Manual (Dejar vacío para usar Auto-Proxy)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={proxyPrefix}
                      onChange={(e) => setProxyPrefix(e.target.value)}
                      className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-sky-300 focus:outline-none focus:border-sky-400"
                      placeholder="Auto-Proxy activo (o pega tu propio proxy aquí)..."
                    />
                    <button
                      type="button"
                      onClick={() => setShowSnippetModal(!showSnippetModal)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-950 text-amber-300 border border-amber-500/40 hover:bg-slate-800 cursor-pointer flex-shrink-0"
                    >
                      <Terminal className="w-3.5 h-3.5" />
                      Proxy JS
                    </button>
                  </div>
                </div>
              </div>

              {showSnippetModal && (
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-emerald-400">
                      /api/sportmonks.js · Endpoint Serverless sin bloqueo CORS
                    </span>
                    <button
                      type="button"
                      onClick={handleCopySnippet}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-white cursor-pointer"
                    >
                      {copiedSnippet ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedSnippet ? 'Copiado' : 'Copiar'}
                    </button>
                  </div>
                  <pre className="text-[11px] font-mono text-slate-300 overflow-x-auto p-2 bg-[#05080F] rounded-lg border border-slate-900">
                    {SERVERLESS_PROXY_SNIPPET}
                  </pre>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* ===================================================================== */}
      {/* 2. CONTENIDO PRINCIPAL                                                */}
      {/* ===================================================================== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* =================================================================== */}
        {/* BUSCADOR UNIVERSAL DE EQUIPOS (PROTAGONISTA PRINCIPAL)              */}
        {/* =================================================================== */}
        {!isLiveData && !syncingTeam && (
          <div className="bg-amber-500/10 border border-amber-500/50 rounded-2xl p-4 text-sm text-amber-100 space-y-1">
            <p className="font-black text-amber-300">
              Atención: los partidos y estadísticas de {searchedTeam} son de ejemplo, no reales.
            </p>
            <p className="text-xs text-amber-100/90">
              No se pudieron cargar datos reales para este equipo, así que se muestra la base de ejemplo de la
              app. Pulsa <strong>Actualizar a Hoy</strong> para reintentar. Los datos reales vienen de ESPN (gratis)
              para las principales ligas de Europa y América; para otras ligas puedes poner un token de Sportmonks
              en <strong>Configuración</strong>.
              {syncStatus.errorDetail ? ` Último error: ${syncStatus.errorDetail}` : ''}
            </p>
          </div>
        )}

        <section className="bg-gradient-to-br from-slate-900 via-[#0B1424] to-slate-900 border border-sky-500/40 rounded-3xl p-5 shadow-2xl space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <label
                htmlFor="universal-team-search"
                className="text-xs sm:text-sm font-black uppercase tracking-wider text-sky-300 flex items-center gap-2"
              >
                <Search className="w-4 h-4 text-sky-400" />
                1. Busca Cualquier Equipo (Te mostramos su Siguiente Partido: Local o Visitante)
              </label>
              <p className="text-xs text-slate-400">
                Escribe el nombre de un club (ej. <strong className="text-slate-200">Liverpool, Bayern, Arsenal, Atlético, Inter, PSG, Betis, Sporting CP</strong>) o búscalo en Sportmonks API.
              </p>
            </div>

            <form
              onSubmit={handleSearchSportmonksApi}
              className="flex items-center gap-2 w-full lg:w-auto lg:min-w-[440px]"
            >
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="universal-team-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (!e.target.value.trim()) setApiSearchResults([]);
                  }}
                  placeholder="Escribe el equipo que quieres analizar..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-2xl pl-10 pr-9 py-3 text-sm font-semibold text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 shadow-inner"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setApiSearchResults([]);
                      setSearchFeedback(null);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>

              <button
                type="submit"
                disabled={searchingApi || !searchQuery.trim()}
                className="px-4 py-3 rounded-2xl text-xs sm:text-sm font-black bg-sky-400 hover:bg-sky-300 text-slate-950 transition-all cursor-pointer disabled:opacity-50 flex-shrink-0 shadow-lg shadow-sky-500/20"
              >
                Analizar Equipo
              </button>
            </form>
          </div>

          {/* Resultados instantáneos mientras escribes */}
          {searchQuery.trim() !== '' && (
            <div className="space-y-2 pt-2 border-t border-slate-800/90">
              {instantMatchedTeams.length > 0 ? (
                <>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    Haz clic en el equipo para ver su siguiente partido:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                    {instantMatchedTeams.map((tName) => {
                      const info = teamsDb[tName];
                      const nm = info.nextMatch;
                      return (
                        <button
                          key={tName}
                          type="button"
                          onClick={() => handleSelectTeam(tName)}
                          className="bg-slate-950/90 hover:bg-slate-900 border border-slate-800 hover:border-emerald-400/60 rounded-xl p-3 text-left transition-all cursor-pointer group"
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-black text-white group-hover:text-emerald-300 truncate">
                              {tName}
                            </span>
                            <span
                              className={`text-[9px] font-black px-1.5 py-0.5 rounded uppercase ${
                                nm.isHome
                                  ? 'bg-emerald-500/20 text-emerald-300'
                                  : 'bg-sky-500/20 text-sky-300'
                              }`}
                            >
                              {nm.isHome ? 'Local' : 'Visita'}
                            </span>
                          </div>
                          <div className="text-[10px] text-slate-400 mt-1 truncate">
                            Próx: vs <strong className="text-slate-200">{nm.opponent}</strong>
                          </div>
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            {info.league}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="text-xs text-slate-300">
                  Pulsa <strong className="text-sky-300">"Analizar Equipo"</strong> o presiona <strong className="text-white">Enter</strong> para generar al instante la previa de <strong className="text-emerald-300">"{searchQuery.trim()}"</strong>.
                </div>
              )}
            </div>
          )}

          {searchFeedback && (
            <div
              className={`text-xs px-3.5 py-2.5 rounded-xl border ${
                searchFeedback.type === 'ok'
                  ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/35'
                  : searchFeedback.type === 'warn'
                  ? 'bg-amber-500/10 text-amber-300 border-amber-500/35'
                  : 'bg-rose-500/10 text-rose-300 border-rose-500/35'
              }`}
            >
              {searchFeedback.text}
            </div>
          )}

          {/* Explorador rápido por Liga + Selector desplegable de todos los clubes */}
          <div className="pt-2 border-t border-slate-800/80 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {availableLeagues.map((lg) => (
                <button
                  key={lg}
                  type="button"
                  onClick={() => setLeagueFilter(lg)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                    leagueFilter === lg
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50'
                      : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  {lg === 'all' ? `Todas las Ligas (${Object.keys(teamsDb).length})` : lg}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 w-full lg:w-auto lg:max-w-md min-w-0">
              <span className="text-[11px] font-bold text-slate-400 flex-shrink-0">
                Selección directa ({filteredDirectoryTeams.length}):
              </span>
              <select
                value={searchedTeam}
                onChange={(e) => handleSelectTeam(e.target.value)}
                className="w-full min-w-0 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-emerald-400 cursor-pointer truncate"
              >
                {filteredDirectoryTeams.map((tName) => {
                  const nm = teamsDb[tName].nextMatch;
                  return (
                    <option key={tName} value={tName}>
                      {tName} ({nm.isHome ? 'Local' : 'Visita'} vs {nm.opponent})
                    </option>
                  );
                })}
              </select>
            </div>
          </div>
        </section>

        {/* =================================================================== */}
        {/* PESTAÑAS DE NAVEGACIÓN                                              */}
        {/* =================================================================== */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-900 p-1 rounded-2xl border border-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab('previa')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                activeTab === 'previa'
                  ? 'bg-emerald-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Previa Siguiente Partido ({searchedTeam})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('comparativa')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                activeTab === 'comparativa'
                  ? 'bg-emerald-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4" />
              Cara a Cara ({nextFixture.home} vs {nextFixture.away})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('historial')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                activeTab === 'historial'
                  ? 'bg-emerald-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <History className="w-4 h-4" />
              Últimos Partidos ({searchedTeam})
            </button>
          </div>

          {activeTab === 'previa' && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const base = overrideMatch || activeTeamInfo.nextMatch;
                  setOverrideMatch({
                    ...base,
                    isHome: !base.isHome,
                    stadium: !base.isHome
                      ? `Estadio de ${searchedTeam}`
                      : `Estadio de ${base.opponent}`,
                    note: `Simulación invertida: ${searchedTeam} jugando como ${
                      !base.isHome ? 'Local' : 'Visitante'
                    }.`
                  });
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-sky-300 border border-slate-700 hover:border-sky-400/50 transition-all cursor-pointer"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
                Invertir Local / Visita
              </button>

              <button
                type="button"
                onClick={() => setCustomMode(!customMode)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  customMode
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md'
                    : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-amber-400/50'
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                {customMode ? 'Cerrar Editor Manual' : 'Ajustar Medias / Árbitro'}
              </button>
            </div>
          )}
        </div>

        {/* =================================================================== */}
        {/* VISTA 1: PREVIA COMPLETA DEL SIGUIENTE PARTIDO                      */}
        {/* =================================================================== */}
        {activeTab === 'previa' ? (
          <>
            {/* EDITOR MANUAL OPCIONAL */}
            {customMode && (
              <section className="bg-slate-900 border border-amber-400/40 rounded-2xl p-5 shadow-2xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <h2 className="text-sm font-black uppercase tracking-wider text-amber-400 flex items-center gap-2">
                      <Sliders className="w-4 h-4" />
                      Simulador en Tiempo Real · Ajuste de Medias y Árbitro
                    </h2>
                    <p className="text-xs text-slate-400">
                      Personaliza xG, remates, córners o el árbitro designado para recalcular todas las probabilidades de Poisson.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetParams}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-800 text-slate-200 hover:bg-slate-700 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Restaurar Medias
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                  {/* xG */}
                  <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 space-y-2.5">
                    <div className="font-bold text-slate-200">Goles Esperados (xG)</div>
                    <div>
                      <div className="flex justify-between text-slate-400 mb-1">
                        <span>{nextFixture.home} (Local)</span>
                        <span className="text-emerald-400 font-bold">{params.lambdaHomeGoals}</span>
                      </div>
                      <input
                        type="range"
                        min="0.3"
                        max="4.2"
                        step="0.05"
                        value={params.lambdaHomeGoals}
                        onChange={(e) =>
                          setParams({ ...params, lambdaHomeGoals: parseFloat(e.target.value) })
                        }
                        className="w-full accent-emerald-400"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-slate-400 mb-1">
                        <span>{nextFixture.away} (Visita)</span>
                        <span className="text-sky-400 font-bold">{params.lambdaAwayGoals}</span>
                      </div>
                      <input
                        type="range"
                        min="0.3"
                        max="4.2"
                        step="0.05"
                        value={params.lambdaAwayGoals}
                        onChange={(e) =>
                          setParams({ ...params, lambdaAwayGoals: parseFloat(e.target.value) })
                        }
                        className="w-full accent-sky-400"
                      />
                    </div>
                  </div>

                  {/* Remates */}
                  <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 space-y-2.5">
                    <div className="font-bold text-slate-200">Media de Remates</div>
                    <div>
                      <div className="flex justify-between text-slate-400 mb-1">
                        <span>Remates {homeTeamInfo.short}</span>
                        <span className="text-emerald-400 font-bold">{params.homeShots}</span>
                      </div>
                      <input
                        type="range"
                        min="5"
                        max="26"
                        step="0.5"
                        value={params.homeShots}
                        onChange={(e) =>
                          setParams({ ...params, homeShots: parseFloat(e.target.value) })
                        }
                        className="w-full accent-emerald-400"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-slate-400 mb-1">
                        <span>Remates {awayTeamInfo.short}</span>
                        <span className="text-sky-400 font-bold">{params.awayShots}</span>
                      </div>
                      <input
                        type="range"
                        min="5"
                        max="26"
                        step="0.5"
                        value={params.awayShots}
                        onChange={(e) =>
                          setParams({ ...params, awayShots: parseFloat(e.target.value) })
                        }
                        className="w-full accent-sky-400"
                      />
                    </div>
                  </div>

                  {/* Córners */}
                  <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 space-y-2.5">
                    <div className="font-bold text-slate-200">Córners a Favor / Partido</div>
                    <div>
                      <div className="flex justify-between text-slate-400 mb-1">
                        <span>Córners {homeTeamInfo.short}</span>
                        <span className="text-emerald-400 font-bold">{params.homeCornersFor}</span>
                      </div>
                      <input
                        type="range"
                        min="2"
                        max="10"
                        step="0.2"
                        value={params.homeCornersFor}
                        onChange={(e) =>
                          setParams({ ...params, homeCornersFor: parseFloat(e.target.value) })
                        }
                        className="w-full accent-emerald-400"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-slate-400 mb-1">
                        <span>Córners {awayTeamInfo.short}</span>
                        <span className="text-sky-400 font-bold">{params.awayCornersFor}</span>
                      </div>
                      <input
                        type="range"
                        min="2"
                        max="10"
                        step="0.2"
                        value={params.awayCornersFor}
                        onChange={(e) =>
                          setParams({ ...params, awayCornersFor: parseFloat(e.target.value) })
                        }
                        className="w-full accent-sky-400"
                      />
                    </div>
                  </div>

                  {/* Árbitro */}
                  <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 space-y-2">
                    <div className="font-bold text-slate-200">Árbitro (elige uno; no se conoce el designado)</div>
                    <select
                      value={params.refId}
                      onChange={(e) => setParams({ ...params, refId: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-amber-400"
                    >
                      {REFEREES.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name} ({r.avgYellows} amar./p)
                        </option>
                      ))}
                    </select>
                    <div className="text-[11px] text-amber-300/90 pt-1">
                      {activeReferee.style}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* =============================================================== */}
            {/* TARJETA HERO DEL SIGUIENTE PARTIDO (LOCAL O VISITANTE)          */}
            {/* =============================================================== */}
            <section className="bg-gradient-to-br from-[#0F172A] via-[#0B1220] to-[#0F172A] border border-slate-800/90 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-5">
              {/* Barra superior estilo marcador / estado del encuentro */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-extrabold uppercase tracking-wider">
                    {nextFixture.competition}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-black uppercase border ${
                      nextFixture.isSearchedTeamHome
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                        : 'bg-sky-500/20 text-sky-300 border-sky-400/40'
                    }`}
                  >
                    {nextFixture.isSearchedTeamHome ? (
                      <>
                        <Home className="w-3.5 h-3.5" />
                        {searchedTeam} juega de LOCAL
                      </>
                    ) : (
                      <>
                        <Plane className="w-3.5 h-3.5" />
                        {searchedTeam} juega de VISITANTE
                      </>
                    )}
                  </span>
                </div>

                <span className="text-xs text-slate-400 font-medium inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  {nextFixture.date} ·
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  {nextFixture.stadium}
                </span>
              </div>

              {/* Enfrentamiento Central (Local vs Visitante) */}
              <div className="grid grid-cols-1 md:grid-cols-11 items-center gap-4">
                {/* Local */}
                <div
                  className={`md:col-span-4 flex items-center gap-3.5 p-3.5 rounded-2xl border ${
                    nextFixture.home === searchedTeam
                      ? 'bg-emerald-500/10 border-emerald-500/40'
                      : 'bg-slate-950/60 border-slate-800/80'
                  }`}
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm text-white shadow-md flex-shrink-0"
                    style={{ backgroundColor: homeTeamInfo.color }}
                  >
                    {homeTeamInfo.short}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-lg sm:text-xl font-black text-white truncate">
                        {nextFixture.home}
                      </span>
                      {nextFixture.home === searchedTeam && (
                        <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-emerald-400 text-slate-950 flex-shrink-0">
                          Buscado
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-400">
                      Local ({homeTeamInfo.home.record}) · {homeTeamInfo.points} pts
                    </div>
                  </div>
                </div>

                {/* Centro: Estado / Hora / VS */}
                <div className="md:col-span-3 flex flex-col items-center justify-center text-center py-1">
                  <span className="px-3 py-1 rounded-full bg-slate-950 border border-slate-700 text-[11px] font-black uppercase tracking-wider text-emerald-300">
                    Próximo Partido
                  </span>
                  <div className="text-2xl sm:text-3xl font-black text-white tracking-tight my-1">
                    VS
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {nextFixture.date.split('·')[1]?.trim() || ''} (hora local)
                  </div>
                </div>

                {/* Visitante */}
                <div
                  className={`md:col-span-4 flex items-center justify-between md:justify-end gap-3.5 p-3.5 rounded-2xl border ${
                    nextFixture.away === searchedTeam
                      ? 'bg-sky-500/10 border-sky-500/40'
                      : 'bg-slate-950/60 border-slate-800/80'
                  }`}
                >
                  <div className="min-w-0 md:text-right">
                    <div className="flex items-center md:justify-end gap-1.5">
                      {nextFixture.away === searchedTeam && (
                        <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-sky-400 text-slate-950 flex-shrink-0">
                          Buscado
                        </span>
                      )}
                      <span className="text-lg sm:text-xl font-black text-white truncate">
                        {nextFixture.away}
                      </span>
                    </div>
                    <div className="text-xs text-slate-400">
                      Visita ({awayTeamInfo.away.record}) · {awayTeamInfo.points} pts
                    </div>
                  </div>
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm text-white shadow-md flex-shrink-0"
                    style={{ backgroundColor: awayTeamInfo.color }}
                  >
                    {awayTeamInfo.short}
                  </div>
                </div>
              </div>

              {/* Barra de acciones rápidas (Simular que ya se jugó / cambiar rival) */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800/80">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleAdvanceToNextMatch}
                    className="inline-flex items-center gap-1.5 text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-3.5 py-2 rounded-xl font-black cursor-pointer transition-all shadow-md shadow-emerald-500/20"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Ya se jugó → Ver Siguiente Partido
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectTeam(nextFixture.opponentName)}
                    className="inline-flex items-center gap-1.5 text-xs bg-slate-950 hover:bg-slate-800 text-amber-300 border border-amber-500/30 px-3 py-2 rounded-xl font-bold cursor-pointer transition-colors"
                  >
                    <Target className="w-3.5 h-3.5 text-amber-400" />
                    Analizar a {nextFixture.opponentName} →
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-1.5 text-xs bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-xl">
                    <span className="text-slate-400 font-semibold">Simular rival:</span>
                    <select
                      value={nextFixture.opponentName}
                      onChange={(e) => {
                        const newOpp = e.target.value;
                        const base = overrideMatch || nextFixture;
                        const isHome =
                          overrideMatch !== null
                            ? overrideMatch.isHome
                            : nextFixture.isSearchedTeamHome;
                        setOverrideMatch({
                          opponent: newOpp,
                          isHome,
                          date: base.date,
                          stadium: isHome
                            ? nextFixture.stadium
                            : teamsDb[newOpp]?.nextMatch?.isHome
                            ? teamsDb[newOpp].nextMatch.stadium
                            : `Estadio de ${newOpp}`,
                          competition: base.competition,
                          refId: base.refId,
                          note: `Simulación personalizada: ${searchedTeam} (${
                            isHome ? 'Local' : 'Visitante'
                          }) frente a ${newOpp}.`
                        });
                      }}
                      className="bg-transparent font-bold text-sky-300 focus:outline-none cursor-pointer"
                    >
                      {Object.keys(teamsDb)
                        .filter((k) => k !== searchedTeam)
                        .sort((a, b) => a.localeCompare(b))
                        .map((oppName) => (
                          <option key={oppName} value={oppName} className="bg-slate-950 text-white">
                            {oppName}
                          </option>
                        ))}
                    </select>
                  </div>

                  {lastAdvanceSummary && (
                    <button
                      type="button"
                      onClick={handleResetSimulationProgress}
                      className="inline-flex items-center gap-1 text-xs bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-700 px-2.5 py-1.5 rounded-xl font-semibold cursor-pointer"
                      title="Restaurar calendario inicial"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Reiniciar jornadas
                    </button>
                  )}
                </div>
              </div>
            </section>

            {/* =============================================================== */}
            {/* CABECERA DE SECCIÓN: PREVIA DEL PARTIDO */}
            {/* =============================================================== */}
            <div className="flex items-center justify-between pt-1">
              <h2 className="text-xs sm:text-sm font-black uppercase tracking-widest text-slate-300">
                PREVIA DEL PARTIDO
              </h2>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-900 text-slate-200 border border-slate-700/90">
                Modelo Poisson
              </span>
            </div>

            {/* =============================================================== */}
            {/* TARJETA 1: PROBABILIDAD DE RESULTADO         */}
            {/* =============================================================== */}
            <section className="bg-[#111827]/95 border border-slate-800/90 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
                  PROBABILIDAD DE RESULTADO
                </h3>
                <span className="text-xs text-slate-400 font-medium">Suma 100 %</span>
              </div>

              <div className="grid grid-cols-3 items-end gap-2">
                <div className="text-left">
                  <div className="text-xs sm:text-sm font-bold text-white truncate">
                    {nextFixture.home}
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-emerald-400 mt-0.5">
                    {model.pctHome} %
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-xs sm:text-sm font-semibold text-slate-400">
                    Empate
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-slate-300 mt-0.5">
                    {model.pctDraw} %
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs sm:text-sm font-bold text-white truncate">
                    {nextFixture.away}
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-slate-200 mt-0.5">
                    {model.pctAway} %
                  </div>
                </div>
              </div>

              {/* Barra Horizontal Segmentada */}
              <div className="w-full h-3.5 rounded-full overflow-hidden flex bg-slate-950 gap-1">
                <div
                  style={{ width: `${model.pctHome}%` }}
                  className="bg-emerald-500 h-full rounded-l-full transition-all duration-500"
                  title={`${nextFixture.home}: ${model.pctHome}%`}
                />
                <div
                  style={{ width: `${model.pctDraw}%` }}
                  className="bg-slate-600 h-full transition-all duration-500"
                  title={`Empate: ${model.pctDraw}%`}
                />
                <div
                  style={{ width: `${model.pctAway}%` }}
                  className="bg-slate-800 h-full rounded-r-full transition-all duration-500"
                  title={`${nextFixture.away}: ${model.pctAway}%`}
                />
              </div>
            </section>

            {/* =============================================================== */}
            {/* TARJETA 2: GOLES ESPERADOS (xG) Y ANILLOS CIRCULARES            */}
            {/* =============================================================== */}
            <section className="bg-[#111827]/95 border border-slate-800/90 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
                  GOLES ESPERADOS
                </h3>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-400">Goles esperados (xG):</span>
                  <span className="font-bold text-white">
                    {nextFixture.home}{' '}
                    <strong className="text-emerald-400">{params.lambdaHomeGoals.toFixed(2)}</strong>
                  </span>
                  <span className="text-slate-500">vs</span>
                  <span className="font-bold text-white">
                    {nextFixture.away}{' '}
                    <strong className="text-sky-400">{params.lambdaAwayGoals.toFixed(2)}</strong>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <CircularGauge
                  percentage={model.probOver25}
                  label="3 o más goles"
                  sublabel="Más de 2.5 goles"
                  color="#10B981"
                />
                <CircularGauge
                  percentage={model.probOver35}
                  label="4 o más goles"
                  sublabel="Más de 3.5 goles"
                  color="#10B981"
                />
                <CircularGauge
                  percentage={model.probBTTS}
                  label="Marcan ambos"
                  sublabel="Ambos equipos anotan"
                  color="#10B981"
                />
              </div>
            </section>

            {/* =============================================================== */}
            {/* TARJETA 3: REMATES                */}
            {/* =============================================================== */}
            <section className="bg-[#111827]/95 border border-slate-800/90 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
                REMATES{' '}
                <span className="normal-case font-semibold text-amber-300/90">· estimación, no datos reales</span>
              </h3>

              <div className="grid grid-cols-2 gap-4 py-1">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-slate-400">{nextFixture.home}</div>
                  <div className="text-lg sm:text-xl font-black text-white">
                    {params.homeShots.toFixed(1)} remates
                  </div>
                  <div className="text-xs text-slate-400">
                    {params.homeSOT.toFixed(1)} a puerta
                  </div>
                </div>

                <div className="space-y-1 text-right">
                  <div className="text-xs font-semibold text-slate-400">{nextFixture.away}</div>
                  <div className="text-lg sm:text-xl font-black text-white">
                    {params.awayShots.toFixed(1)} remates
                  </div>
                  <div className="text-xs text-slate-400">
                    {params.awaySOT.toFixed(1)} a puerta
                  </div>
                </div>
              </div>

              <div className="bg-slate-950/90 border border-slate-800/90 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="text-slate-300">
                  Estimación:{' '}
                  <strong className="text-white font-extrabold">
                    ≈ {model.estTotalShots} remates en total
                  </strong>{' '}
                  · cerca de <strong className="text-white">{model.estTotalSOT} a puerta</strong>
                </div>
                <div className="text-slate-400">
                  Probabilidad de 25+ remates:{' '}
                  <strong className="text-white font-black text-sm">{model.prob25PlusShots} %</strong>
                </div>
              </div>
            </section>

            {/* =============================================================== */}
            {/* TARJETA 4: CÓRNERS                */}
            {/* =============================================================== */}
            <section className="bg-[#111827]/95 border border-slate-800/90 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
                CÓRNERS{' '}
                <span className="normal-case font-semibold text-amber-300/90">· estimación, no datos reales</span>
              </h3>

              <div className="grid grid-cols-2 gap-4 py-1">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-slate-400">{nextFixture.home}</div>
                  <div className="text-lg sm:text-xl font-black text-white">
                    {params.homeCornersFor.toFixed(1)} a favor
                  </div>
                  <div className="text-xs text-slate-400">
                    concede {params.homeCornersAgainst.toFixed(1)}
                  </div>
                </div>

                <div className="space-y-1 text-right">
                  <div className="text-xs font-semibold text-slate-400">{nextFixture.away}</div>
                  <div className="text-lg sm:text-xl font-black text-white">
                    {params.awayCornersFor.toFixed(1)} a favor
                  </div>
                  <div className="text-xs text-slate-400">
                    concede {params.awayCornersAgainst.toFixed(1)}
                  </div>
                </div>
              </div>

              <div className="bg-slate-950/90 border border-slate-800/90 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="text-slate-300">
                  Estimación:{' '}
                  <strong className="text-white font-extrabold">
                    ≈ {model.estTotalCorners} córners en total
                  </strong>{' '}
                  · {model.expectedHomeCorners.toFixed(1)} {nextFixture.home} ·{' '}
                  {model.expectedAwayCorners.toFixed(1)} {nextFixture.away}
                </div>
                <div className="text-slate-400">
                  Probabilidad de 10+ córners:{' '}
                  <strong className="text-white font-black text-sm">{model.prob10PlusCorners} %</strong>
                </div>
              </div>
            </section>

            {/* =============================================================== */}
            {/* TARJETA 5: DISCIPLINA Y EL ÁRBITRO*/}
            {/* =============================================================== */}
            <section className="bg-[#111827]/95 border border-slate-800/90 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
                DISCIPLINA Y EL ÁRBITRO{' '}
                <span className="normal-case font-semibold text-amber-300/90">· estimación, no datos reales</span>
              </h3>

              <div className="space-y-2.5 text-xs sm:text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-slate-400">Faltas por partido</span>
                  <span className="font-extrabold text-white">
                    {params.homeFouls.toFixed(1)} + {params.awayFouls.toFixed(1)} → ≈{' '}
                    {model.estTotalFouls}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-slate-400">Árbitro (ejemplo, no confirmado)</span>
                  <span className="font-bold text-white text-right">
                    {activeReferee.name} · ≈ {activeReferee.avgYellows.toFixed(1)} amarillas/partido{' '}
                    <span className="text-slate-400 font-normal">
                      (3+ en el {activeReferee.over25YellowsPct} % de sus partidos)
                    </span>
                  </span>
                </div>
              </div>

              <div className="bg-slate-950/90 border border-slate-800/90 rounded-xl px-4 py-3.5 flex items-center justify-between gap-3">
                <span className="text-xs sm:text-sm text-slate-300 font-medium">
                  Probabilidad de 4 o más tarjetas amarillas en el partido
                </span>
                <span className="text-lg sm:text-xl font-black text-amber-400 flex-shrink-0">
                  {model.prob4PlusYellows} %
                </span>
              </div>
            </section>
          </>
        ) : activeTab === 'comparativa' ? (
          /* =================================================================== */
          /* VISTA 2: CARA A CARA DEL PRÓXIMO PARTIDO (LOCAL VS VISITANTE)       */
          /* =================================================================== */
          <section className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center font-black text-sm text-white"
                  style={{ backgroundColor: homeTeamInfo.color }}
                >
                  {homeTeamInfo.short}
                </div>
                <div>
                  <div className="text-base font-black text-white">
                    {nextFixture.home} (Local)
                  </div>
                  <div className="text-xs text-emerald-400 font-bold">
                    {homeTeamInfo.home.record} en casa · {homeTeamInfo.points} pts
                  </div>
                </div>
              </div>

              <div className="text-center">
                <span className="text-[11px] font-black uppercase tracking-widest text-amber-400">
                  Comparativa Directa · Siguiente Partido
                </span>
                <div className="text-xs text-slate-400 mt-0.5">
                  Medias reales de {nextFixture.home} como Local vs {nextFixture.away} como Visitante
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-base font-black text-white">
                    {nextFixture.away} (Visitante)
                  </div>
                  <div className="text-xs text-sky-400 font-bold">
                    {awayTeamInfo.away.record} fuera · {awayTeamInfo.points} pts
                  </div>
                </div>
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center font-black text-sm text-white"
                  style={{ backgroundColor: awayTeamInfo.color }}
                >
                  {awayTeamInfo.short}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <ComparisonStatRow
                label="Balance en esta condición"
                leftDisplay={homeTeamInfo.home.record}
                rightDisplay={awayTeamInfo.away.record}
              />
              <ComparisonStatRow
                label="Goles a favor / partido"
                leftVal={homeTeamInfo.home.gf}
                rightVal={awayTeamInfo.away.gf}
                leftDisplay={`${homeTeamInfo.home.gf.toFixed(2)} (Local)`}
                rightDisplay={`${awayTeamInfo.away.gf.toFixed(2)} (Visita)`}
              />
              <ComparisonStatRow
                label="Goles en contra / partido"
                leftVal={homeTeamInfo.home.ga}
                rightVal={awayTeamInfo.away.ga}
                leftDisplay={`${homeTeamInfo.home.ga.toFixed(2)} (Local)`}
                rightDisplay={`${awayTeamInfo.away.ga.toFixed(2)} (Visita)`}
                invertBetter
              />
              <ComparisonStatRow
                label="Goles esperados (xG a favor)"
                leftVal={homeTeamInfo.home.xgFor}
                rightVal={awayTeamInfo.away.xgFor}
                leftDisplay={homeTeamInfo.home.xgFor.toFixed(2)}
                rightDisplay={awayTeamInfo.away.xgFor.toFixed(2)}
              />
              <ComparisonStatRow
                label="xG concedido / partido"
                leftVal={homeTeamInfo.home.xgAgainst}
                rightVal={awayTeamInfo.away.xgAgainst}
                leftDisplay={homeTeamInfo.home.xgAgainst.toFixed(2)}
                rightDisplay={awayTeamInfo.away.xgAgainst.toFixed(2)}
                invertBetter
              />
              <ComparisonStatRow
                label="Remates propios / a puerta"
                leftVal={homeTeamInfo.home.shotsFor}
                rightVal={awayTeamInfo.away.shotsFor}
                leftDisplay={`${homeTeamInfo.home.shotsFor} / ${homeTeamInfo.home.shotsOnTarget}`}
                rightDisplay={`${awayTeamInfo.away.shotsFor} / ${awayTeamInfo.away.shotsOnTarget}`}
              />
              <ComparisonStatRow
                label="Remates recibidos / partido"
                leftVal={homeTeamInfo.home.shotsAgainst}
                rightVal={awayTeamInfo.away.shotsAgainst}
                leftDisplay={homeTeamInfo.home.shotsAgainst}
                rightDisplay={awayTeamInfo.away.shotsAgainst}
                invertBetter
              />
              <ComparisonStatRow
                label="Córners a favor / concedidos"
                leftVal={homeTeamInfo.home.cornersFor}
                rightVal={awayTeamInfo.away.cornersFor}
                leftDisplay={`${homeTeamInfo.home.cornersFor} / ${homeTeamInfo.home.cornersAgainst}`}
                rightDisplay={`${awayTeamInfo.away.cornersFor} / ${awayTeamInfo.away.cornersAgainst}`}
              />
              <ComparisonStatRow
                label="Faltas cometidas / partido"
                leftVal={homeTeamInfo.home.foulsCommitted}
                rightVal={awayTeamInfo.away.foulsCommitted}
                leftDisplay={homeTeamInfo.home.foulsCommitted}
                rightDisplay={awayTeamInfo.away.foulsCommitted}
                invertBetter
              />
              <ComparisonStatRow
                label="Tarjetas amarillas / partido"
                leftVal={homeTeamInfo.home.yellowCards}
                rightVal={awayTeamInfo.away.yellowCards}
                leftDisplay={homeTeamInfo.home.yellowCards}
                rightDisplay={awayTeamInfo.away.yellowCards}
                invertBetter
              />
            </div>
          </section>
        ) : (
          /* =================================================================== */
          /* VISTA 3: ÚLTIMOS PARTIDOS DEL EQUIPO BUSCADO Y SU PRÓXIMO RIVAL     */
          /* =================================================================== */
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Historial del Equipo Buscado */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h2 className="text-sm font-black text-white">
                    {searchedTeam} · Últimos Encuentros
                  </h2>
                  <p className="text-xs text-slate-400">
                    {activeTeamInfo.league} · Local ({activeTeamInfo.home.record}) · Visita ({activeTeamInfo.away.record})
                  </p>
                </div>
                <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {activeTeamInfo.points} PTS
                </span>
              </div>

              <div className="space-y-2">
                {searchedTeamHistory.length === 0 && (
                  <div className="text-xs text-slate-400 bg-slate-950/60 border border-slate-800 rounded-xl p-3">
                    Todavía no hay resultados reales para este equipo.
                  </div>
                )}
                {searchedTeamHistory.map((m, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-950/80 border border-slate-800/90 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-black px-1.5 py-0.5 rounded uppercase ${
                            m.isHome
                              ? 'bg-emerald-500/15 text-emerald-300'
                              : 'bg-sky-500/15 text-sky-300'
                          }`}
                        >
                          {m.isHome ? 'Local' : 'Visita'}
                        </span>
                        <span className="text-slate-500">{m.date}</span>
                      </div>
                      <div className="font-bold text-white mt-1">
                        {m.isHome ? searchedTeam : m.opponent}{' '}
                        <span className="text-emerald-400 mx-1">{m.score}</span>{' '}
                        {m.isHome ? m.opponent : searchedTeam}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-[11px] text-slate-400">
                      <span>Remates: <strong className="text-slate-200">{m.shots}</strong></span>
                      <span>Córners: <strong className="text-slate-200">{m.corners}</strong></span>
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center font-black ${
                          m.outcome === 'G'
                            ? 'bg-emerald-500 text-slate-950'
                            : m.outcome === 'E'
                            ? 'bg-amber-400 text-slate-950'
                            : 'bg-rose-500 text-white'
                        }`}
                      >
                        {m.outcome}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Historial del Próximo Rival */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h2 className="text-sm font-black text-white">
                    {nextFixture.opponentName} · Últimos Encuentros (Próximo Rival)
                  </h2>
                  <p className="text-xs text-slate-400">
                    Local ({(teamsDb[nextFixture.opponentName] || awayTeamInfo).home.record}) · Visita ({(teamsDb[nextFixture.opponentName] || awayTeamInfo).away.record})
                  </p>
                </div>
                <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-sky-500/20 text-sky-300 border border-sky-500/30">
                  {(teamsDb[nextFixture.opponentName] || awayTeamInfo).points} PTS
                </span>
              </div>

              <div className="space-y-2">
                {opponentHistory.length === 0 && (
                  <div className="text-xs text-slate-400 bg-slate-950/60 border border-slate-800 rounded-xl p-3">
                    Todavía no hay resultados reales para este equipo.
                  </div>
                )}
                {opponentHistory.map((m, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-950/80 border border-slate-800/90 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-black px-1.5 py-0.5 rounded uppercase ${
                            m.isHome
                              ? 'bg-emerald-500/15 text-emerald-300'
                              : 'bg-sky-500/15 text-sky-300'
                          }`}
                        >
                          {m.isHome ? 'Local' : 'Visita'}
                        </span>
                        <span className="text-slate-500">{m.date}</span>
                      </div>
                      <div className="font-bold text-white mt-1">
                        {m.isHome ? nextFixture.opponentName : m.opponent}{' '}
                        <span className="text-sky-400 mx-1">{m.score}</span>{' '}
                        {m.isHome ? m.opponent : nextFixture.opponentName}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-[11px] text-slate-400">
                      <span>Remates: <strong className="text-slate-200">{m.shots}</strong></span>
                      <span>Córners: <strong className="text-slate-200">{m.corners}</strong></span>
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center font-black ${
                          m.outcome === 'G'
                            ? 'bg-emerald-500 text-slate-950'
                            : m.outcome === 'E'
                            ? 'bg-amber-400 text-slate-950'
                            : 'bg-rose-500 text-white'
                        }`}
                      >
                        {m.outcome}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}