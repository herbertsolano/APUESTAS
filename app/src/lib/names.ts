// Normalización y comparación de nombres de equipos

const STOP_WORDS = ['fc', 'cf', 'ac', 'as', 'sc', 'ssc', 'afc', 'cd', 'rc', 'ud', 'sd', 'ogc', 'club', 'de', 'cp'];

function strip(str: string): string {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

export function nameTokens(str: string): string[] {
  return strip(str)
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !STOP_WORDS.includes(w));
}

export function normalizeName(str: string): string {
  return nameTokens(str).join('');
}

// Coinciden si el nombre normalizado es igual, o si todas las palabras del más corto
// aparecen como palabras completas en el más largo ("Brighton" ~ "Brighton & Hove Albion",
// pero "Lens" no coincide con "Alajuelense").
export function namesMatch(a: string, b: string): boolean {
  const na = normalizeName(a);
  const nb = normalizeName(b);
  if (!na || !nb) return false;
  if (na === nb) return true;
  const ta = nameTokens(a);
  const tb = nameTokens(b);
  const [short, long] = ta.length <= tb.length ? [ta, tb] : [tb, ta];
  return short.length > 0 && short.every((w) => long.includes(w));
}

// Nombres en español que ESPN escribe distinto
export const NAME_ALIASES: Record<string, string> = {
  'inter de milan': 'Internazionale',
  inter: 'Internazionale',
  'bayern munchen': 'Bayern Munich',
  bayern: 'Bayern Munich',
  lyon: 'Lyon',
  'olympique lyonnais': 'Lyon',
  'olympique de marseille': 'Marseille',
  psg: 'Paris Saint-Germain',
  barca: 'Barcelona',
  'atletico de madrid': 'Atlético Madrid',
  atleti: 'Atlético Madrid',
  'manchester utd': 'Manchester United',
  'man united': 'Manchester United',
  'man city': 'Manchester City',
  spurs: 'Tottenham Hotspur',
  wolves: 'Wolverhampton Wanderers',
  juve: 'Juventus',
  'la liga deportiva alajuelense': 'Alajuelense',
  liga: 'Alajuelense'
};

export function applyAlias(query: string): string {
  const key = strip(query).trim();
  return NAME_ALIASES[key] || query;
}

// Busca un texto (nombre, abreviatura) en una lista de equipos; mejor coincidencia primero
// Esqueleto de consonantes: iguala variantes de transliteración (Qadisiya ~ Qadsiah, Itihad ~ Ittihad)
function skeleton(str: string): string {
  return normalizeName(str).replace(/[aeiouyh]/g, '').replace(/(.)\1+/g, '$1');
}

export function searchTeams<T extends { name: string; short?: string; league?: string }>(
  list: T[],
  query: string,
  limit = 10
): T[] {
  const q = applyAlias(query.trim());
  if (!q) return [];
  const nq = normalizeName(q);
  const sq = strip(q);
  const kq = skeleton(q);
  const scored: { t: T; score: number }[] = [];
  for (const t of list) {
    const nn = normalizeName(t.name);
    let score = 0;
    if (nn === nq) score = 100;
    else if (namesMatch(t.name, q)) score = 80;
    else if (nn.startsWith(nq)) score = 70;
    else if (nq.length >= 3 && nn.includes(nq)) score = 50;
    else if (t.short && strip(t.short) === sq) score = 60;
    else if (kq.length >= 3 && skeleton(t.name).includes(kq)) score = 30;
    if (score > 0) scored.push({ t, score });
  }
  return scored
    .sort((a, b) => b.score - a.score || a.t.name.localeCompare(b.t.name))
    .slice(0, limit)
    .map((x) => x.t);
}
