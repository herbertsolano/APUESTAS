import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CUPS,
  LEAGUES,
  loadMatchDetail,
  loadTeamData,
  loadTeamIndex,
  type Match,
  type MatchDetail,
  type Team,
  type TeamData
} from './lib/espn';
import { buildProfile, detailFor } from './lib/stats';
import { inputsFromProfiles, runModel, type ModelInputs } from './lib/model';
import { searchTeams } from './lib/names';
import { fmtDate, fmtTime } from './lib/format';
import {
  ArrowLeftRight,
  BarChart3,
  Calendar,
  History as HistoryIcon,
  Home,
  Layers,
  MapPin,
  Plane,
  RefreshCw,
  RotateCcw,
  Search,
  Sliders
} from './components/icons';
import { NoData, TeamBadge } from './components/ui';
import Prediction from './components/Prediction';
import Comparison from './components/Comparison';
import History from './components/History';

const LAST_TEAM_KEY = 'radar_last_team';
const DEFAULT_TEAM = 'Real Madrid';

type Tab = 'previa' | 'comparativa' | 'historial';

function readLastTeam(): string | null {
  try {
    return localStorage.getItem(LAST_TEAM_KEY);
  } catch {
    return null;
  }
}

// Equipo mínimo para rivales que no están en el índice (p. ej. de otra liga en una copa)
function stubTeam(m: Match): Team {
  return {
    id: m.opponentId,
    name: m.opponent,
    short: m.opponent.slice(0, 3).toUpperCase(),
    logo: null,
    slug: m.slug,
    league: null,
    cups: [],
    rank: null,
    points: null,
    played: null,
    leagueGoalsAvg: null
  };
}

export default function App() {
  const [index, setIndex] = useState<Team[] | null>(null);
  const [indexError, setIndexError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(readLastTeam());
  const [teamData, setTeamData] = useState<Record<string, TeamData>>({});
  const [teamErrors, setTeamErrors] = useState<Record<string, string>>({});
  const [fixtureIdx, setFixtureIdx] = useState(0);
  const [rivalOverride, setRivalOverride] = useState<string | null>(null);
  const [inverted, setInverted] = useState(false);
  const [details, setDetails] = useState<Record<string, MatchDetail | null>>({});
  const [tab, setTab] = useState<Tab>('previa');
  const [editorOpen, setEditorOpen] = useState(false);
  const [manual, setManual] = useState<Partial<ModelInputs>>({});
  const [query, setQuery] = useState('');
  const [leagueFilter, setLeagueFilter] = useState<string>('all');
  const [refreshing, setRefreshing] = useState(false);

  // ---------------------------------------------------------------- índice
  useEffect(() => {
    loadTeamIndex()
      .then(setIndex)
      .catch((err) => setIndexError(err.message));
  }, []);

  const teamsById = useMemo(() => new Map((index || []).map((t) => [t.id, t])), [index]);

  // Equipo inicial: el último consultado o uno por defecto
  useEffect(() => {
    if (!index) return;
    if (!selectedId || !teamsById.has(selectedId)) {
      const def = index.find((t) => t.name === DEFAULT_TEAM) || index[0];
      setSelectedId(def?.id || null);
    }
  }, [index, selectedId, teamsById]);

  const team = selectedId ? teamsById.get(selectedId) || null : null;

  // ---------------------------------------------------------------- datos de equipos
  const fetchTeam = useCallback(async (t: Team, force = false) => {
    try {
      const data = await loadTeamData(t, force);
      setTeamData((prev) => ({ ...prev, [t.id]: data }));
      setTeamErrors((prev) => {
        const next = { ...prev };
        delete next[t.id];
        return next;
      });
    } catch (err: any) {
      setTeamErrors((prev) => ({ ...prev, [t.id]: err?.message || 'Error al cargar datos' }));
    }
  }, []);

  useEffect(() => {
    if (!team) return;
    try {
      localStorage.setItem(LAST_TEAM_KEY, team.id);
    } catch {
      // sin almacenamiento
    }
    if (!teamData[team.id]) fetchTeam(team);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [team?.id]);

  const data = team ? teamData[team.id] : undefined;
  const fixture: Match | null = data?.upcoming[fixtureIdx] || null;

  // Rival: el del partido programado o el elegido para simular
  const opponent: Team | null = useMemo(() => {
    if (rivalOverride) return teamsById.get(rivalOverride) || null;
    if (!fixture) return null;
    return teamsById.get(fixture.opponentId) || stubTeam(fixture);
  }, [rivalOverride, fixture, teamsById]);

  useEffect(() => {
    if (opponent && !teamData[opponent.id]) fetchTeam(opponent);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opponent?.id]);

  const hypothetical = !!rivalOverride || inverted || !fixture;
  const teamIsHome = (fixture && !rivalOverride ? fixture.isHome : true) !== inverted;
  const home = teamIsHome ? team : opponent;
  const away = teamIsHome ? opponent : team;

  // Cuotas y cara a cara del partido programado
  useEffect(() => {
    if (!fixture || details[fixture.id] !== undefined) return;
    loadMatchDetail(fixture.slug, fixture.id)
      .then((d) => setDetails((prev) => ({ ...prev, [fixture.id]: d })))
      .catch(() => setDetails((prev) => ({ ...prev, [fixture.id]: null })));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fixture?.id]);
  const detail = fixture ? details[fixture.id] : null;

  // ---------------------------------------------------------------- modelo
  const homeP = useMemo(() => (home && teamData[home.id] ? buildProfile(teamData[home.id]) : null), [home, teamData]);
  const awayP = useMemo(() => (away && teamData[away.id] ? buildProfile(teamData[away.id]) : null), [away, teamData]);
  const baseInputs = useMemo(() => (homeP && awayP ? inputsFromProfiles(homeP, awayP) : null), [homeP, awayP]);
  const inputs = useMemo(() => (baseInputs ? { ...baseInputs, ...manual } : null), [baseInputs, manual]);
  const model = useMemo(() => (inputs ? runModel(inputs) : null), [inputs]);

  // ---------------------------------------------------------------- acciones
  const selectTeam = (id: string) => {
    setSelectedId(id);
    setFixtureIdx(0);
    setRivalOverride(null);
    setInverted(false);
    setManual({});
    setQuery('');
  };

  const resetScenario = () => {
    setRivalOverride(null);
    setInverted(false);
    setManual({});
  };

  const refresh = async () => {
    if (!team) return;
    setRefreshing(true);
    const tasks: Promise<unknown>[] = [fetchTeam(team, true)];
    if (opponent) tasks.push(fetchTeam(opponent, true));
    if (fixture) {
      tasks.push(
        loadMatchDetail(fixture.slug, fixture.id)
          .then((d) => setDetails((prev) => ({ ...prev, [fixture.id]: d })))
          .catch(() => undefined)
      );
    }
    await Promise.allSettled(tasks);
    setRefreshing(false);
  };

  // ---------------------------------------------------------------- búsqueda
  const results = useMemo(() => (index && query.trim() ? searchTeams(index, query, 8) : []), [index, query]);
  const directory = useMemo(
    () =>
      (index || []).filter((t) =>
        leagueFilter === 'all' ? !!t.slug : t.slug === leagueFilter || t.cups.includes(leagueFilter)
      ),
    [index, leagueFilter]
  );
  const rivalOptions = useMemo(() => {
    if (!index || !team) return [];
    const same = index.filter((t) => t.id !== team.id && t.slug && t.slug === team.slug);
    const rest = index.filter((t) => t.id !== team.id && t.slug && t.slug !== team.slug);
    return [...same, ...rest];
  }, [index, team]);

  const loadingMatch = !!team && (!data || (opponent && !teamData[opponent.id] && !teamErrors[opponent.id]));
  const error = indexError || (team && teamErrors[team.id]) || (opponent && teamErrors[opponent.id]) || null;

  // ================================================================ render
  return (
    <div className="min-h-screen bg-[#060A12] text-slate-100 font-sans pb-14">
      {/* Cabecera */}
      <header className="sticky top-0 z-30 bg-[#060A12]/95 backdrop-blur-md border-b border-slate-800/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-sky-500 text-slate-950 font-black text-sm flex items-center justify-center flex-shrink-0">
              RP
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-black tracking-tight text-white">Radar de Partidos</h1>
              <p className="text-[11px] text-slate-400">Datos reales de ESPN · {LEAGUES.length} ligas y copas de la UEFA y la AFC</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {team && (
              <span className="hidden sm:inline-flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs font-bold text-white">
                <TeamBadge team={team} size="sm" />
                {team.name}
              </span>
            )}
            <button
              type="button"
              onClick={refresh}
              disabled={refreshing || !team}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/25 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              {refreshing ? 'Actualizando...' : 'Actualizar'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Buscador */}
        <section className="bg-gradient-to-br from-slate-900 via-[#0B1424] to-slate-900 border border-sky-500/40 rounded-3xl p-5 space-y-4">
          <div className="relative">
            <label htmlFor="team-search" className="block text-sm font-black text-sky-300 mb-2">
              Busca un equipo y te mostramos su próximo partido
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="team-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && results[0]) selectTeam(results[0].id);
                  if (e.key === 'Escape') setQuery('');
                }}
                placeholder={index ? 'Ej.: Barcelona, Saprissa, Boca, Inter...' : 'Cargando equipos...'}
                disabled={!index}
                autoComplete="off"
                className="w-full bg-slate-950 border border-slate-700 rounded-2xl pl-10 pr-4 py-3 text-base font-semibold text-white placeholder-slate-500 focus:outline-none focus:border-sky-400"
              />
            </div>
            {query.trim() && index && (
              <div className="absolute z-20 left-0 right-0 mt-2 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden">
                {results.length === 0 ? (
                  <div className="p-3 text-xs text-slate-400">No se encontró "{query}" en las ligas disponibles.</div>
                ) : (
                  results.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => selectTeam(t.id)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-slate-800 focus:bg-slate-800 focus:outline-none"
                    >
                      <TeamBadge team={t} size="sm" />
                      <span className="font-bold text-sm text-white">{t.name}</span>
                      <span className="text-[11px] text-slate-400 ml-auto">{t.league || 'Copa europea'}</span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center gap-3 pt-3 border-t border-slate-800/80">
            <div className="flex flex-wrap gap-1.5">
              {[{ slug: 'all', name: 'Todas' }, ...LEAGUES, ...CUPS].map((l) => (
                <button
                  key={l.slug}
                  type="button"
                  onClick={() => setLeagueFilter(l.slug)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                    leagueFilter === l.slug
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  {l.name}
                </button>
              ))}
            </div>
            <select
              aria-label="Elegir equipo de la lista"
              value={directory.some((t) => t.id === selectedId) ? selectedId || '' : ''}
              onChange={(e) => e.target.value && selectTeam(e.target.value)}
              className="lg:ml-auto lg:w-72 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm font-bold text-white focus:outline-none focus:border-emerald-400"
            >
              <option value="">Elegir de la lista ({directory.length})</option>
              {directory.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
        </section>

        {error && (
          <div className="bg-rose-500/10 border border-rose-500/50 rounded-2xl p-4 text-sm text-rose-100 flex flex-wrap items-center justify-between gap-3">
            <span>{error}</span>
            <button
              type="button"
              onClick={() => (indexError ? window.location.reload() : refresh())}
              className="px-3 py-1.5 rounded-lg bg-rose-500/20 border border-rose-400/50 text-xs font-bold"
            >
              Reintentar
            </button>
          </div>
        )}

        {!index && !indexError && <NoData>Cargando equipos desde ESPN...</NoData>}

        {team && data && (
          <>
            {/* Partido */}
            <section className="bg-gradient-to-br from-[#0F172A] via-[#0B1220] to-[#0F172A] border border-slate-800/90 rounded-3xl p-5 sm:p-7 space-y-5">
              {data.upcoming.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold uppercase text-slate-400">Próximos:</span>
                  {data.upcoming.slice(0, 6).map((m, i) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setFixtureIdx(i);
                        resetScenario();
                      }}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border ${
                        i === fixtureIdx && !rivalOverride
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                          : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      {fmtDate(m.date).slice(4, 9)} · {m.isHome ? 'vs' : 'en'} {m.opponent}
                    </button>
                  ))}
                </div>
              )}

              {!fixture && !rivalOverride ? (
                <NoData>
                  {team.name} no tiene partidos programados en ESPN (puede estar en pausa o eliminado del torneo). Elige un
                  rival abajo para simular un partido.
                </NoData>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-extrabold uppercase">
                        {hypothetical ? 'Partido hipotético' : fixture?.competition}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-black uppercase border ${
                          teamIsHome
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                            : 'bg-sky-500/20 text-sky-300 border-sky-400/40'
                        }`}
                      >
                        {teamIsHome ? <Home className="w-3.5 h-3.5" /> : <Plane className="w-3.5 h-3.5" />}
                        {team.name} juega de {teamIsHome ? 'local' : 'visitante'}
                      </span>
                    </div>
                    {!hypothetical && fixture && (
                      <span className="text-xs text-slate-400 inline-flex flex-wrap items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {fmtDate(fixture.date)} · {fmtTime(fixture.date)} (tu hora)
                        {fixture.venue && (
                          <>
                            <MapPin className="w-3.5 h-3.5 ml-1" />
                            {fixture.venue}
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-11 items-center gap-4">
                    <TeamSide t={home} isHome highlight={home?.id === team.id} />
                    <div className="md:col-span-3 text-center text-2xl sm:text-3xl font-black text-white">VS</div>
                    <TeamSide t={away} isHome={false} highlight={away?.id === team.id} />
                  </div>
                </>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-800/80">
                {(fixture || rivalOverride) && (
                  <button
                    type="button"
                    onClick={() => setInverted((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-950 text-sky-300 border border-slate-700 hover:border-sky-400/50"
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5" />
                    Invertir local / visita
                  </button>
                )}
                {(fixture || rivalOverride) && (
                  <button
                    type="button"
                    onClick={() => setEditorOpen((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-950 text-amber-300 border border-slate-700 hover:border-amber-400/50"
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    {editorOpen ? 'Cerrar ajustes' : 'Ajustar el modelo'}
                  </button>
                )}
                {rivalOverride || inverted || Object.keys(manual).length > 0 ? (
                  <button
                    type="button"
                    onClick={resetScenario}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-950 text-slate-300 border border-slate-700"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Volver al partido real
                  </button>
                ) : null}
                <label className="sm:ml-auto flex items-center gap-2 text-xs text-slate-400">
                  Simular rival:
                  <select
                    value={rivalOverride || ''}
                    onChange={(e) => setRivalOverride(e.target.value || null)}
                    className="bg-slate-950 border border-slate-700 rounded-xl px-2 py-2 text-xs font-bold text-sky-300 max-w-[13rem]"
                  >
                    <option value="">{fixture ? `${fixture.opponent} (real)` : 'Elige un rival'}</option>
                    {rivalOptions.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} · {t.league}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </section>

            {/* Ajustes manuales del modelo */}
            {editorOpen && inputs && baseInputs && (
              <section className="bg-slate-900 border border-amber-400/40 rounded-2xl p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-black text-amber-300">Ajustar el modelo</h3>
                  <span className="text-[11px] text-slate-400">
                    Cambia un valor si sabes algo que los datos no reflejan (bajas, rotaciones...).
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {(
                    [
                      ['lambdaHome', `Goles esperados ${home?.short}`, 0.1],
                      ['lambdaAway', `Goles esperados ${away?.short}`, 0.1],
                      ['cornersHome', `Córners ${home?.short}`, 0.5],
                      ['cornersAway', `Córners ${away?.short}`, 0.5],
                      ['yellowsTotal', 'Amarillas totales', 0.5]
                    ] as [keyof ModelInputs, string, number][]
                  ).map(([key, label, step]) => (
                    <label key={key} className="text-xs text-slate-300 space-y-1">
                      <span className="block font-semibold">{label}</span>
                      <input
                        type="number"
                        min={0}
                        step={step}
                        value={inputs[key] === null ? '' : Number(Number(inputs[key]).toFixed(2))}
                        placeholder="sin datos"
                        onChange={(e) => {
                          const v = e.target.value === '' ? null : Math.max(0, Number(e.target.value));
                          setManual((prev) => ({ ...prev, [key]: v }));
                        }}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2 py-2 text-base text-white focus:outline-none focus:border-amber-400"
                      />
                      <span className="block text-[10px] text-slate-500">
                        Datos: {baseInputs[key] === null ? 'sin datos' : Number(baseInputs[key]).toFixed(2)}
                      </span>
                    </label>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setManual({})}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-800 text-slate-200 hover:bg-slate-700"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Volver a los datos reales
                </button>
              </section>
            )}

            {/* Pestañas */}
            {(fixture || rivalOverride) && (
              <div className="flex flex-wrap gap-1.5 bg-slate-900 p-1 rounded-2xl border border-slate-800 w-fit">
                {(
                  [
                    ['previa', 'Previa', BarChart3],
                    ['comparativa', 'Cara a cara', Layers],
                    ['historial', 'Últimos partidos', HistoryIcon]
                  ] as [Tab, string, React.ComponentType<{ className?: string }>][]
                ).map(([key, label, Icon]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTab(key)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold ${
                      tab === key ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </button>
                ))}
              </div>
            )}

            {loadingMatch && (fixture || rivalOverride) && <NoData>Cargando datos de {opponent?.name}...</NoData>}

            {home && away && homeP && awayP && inputs && model && (
              <>
                {tab === 'previa' && (
                  <Prediction
                    home={home}
                    away={away}
                    inputs={inputs}
                    model={model}
                    odds={detail?.odds || null}
                    oddsLoading={!!fixture && details[fixture.id] === undefined}
                    hypothetical={hypothetical}
                    detailMatches={{ home: detailFor(homeP, true).n, away: detailFor(awayP, false).n }}
                  />
                )}
                {tab === 'comparativa' && (
                  <Comparison
                    home={home}
                    away={away}
                    homeP={homeP}
                    awayP={awayP}
                    h2h={detail?.h2h || []}
                    h2hLoading={!!fixture && details[fixture.id] === undefined}
                    hypothetical={hypothetical}
                  />
                )}
                {tab === 'historial' && (
                  <History
                    teams={[
                      { team, profile: team.id === home.id ? homeP : awayP, tag: 'equipo buscado' },
                      { team: opponent as Team, profile: team.id === home.id ? awayP : homeP, tag: 'rival' }
                    ]}
                  />
                )}
              </>
            )}

            {/* Sin rival: mostrar al menos el historial del equipo */}
            {!fixture && !rivalOverride && (
              <History teams={[{ team, profile: buildProfile(data), tag: 'últimos partidos' }]} />
            )}
          </>
        )}

        {team && !data && !teamErrors[team.id] && <NoData>Cargando partidos de {team.name}...</NoData>}

        <footer className="text-[11px] text-slate-500 pt-4 border-t border-slate-800/80">
          Datos: API pública de ESPN (no oficial). Las probabilidades salen de un modelo estadístico y no tienen en cuenta
          lesiones ni alineaciones. Juega con responsabilidad.
        </footer>
      </main>
    </div>
  );
}

function TeamSide({ t, isHome, highlight }: { t: Team | null; isHome: boolean; highlight: boolean }) {
  const ring = highlight
    ? isHome
      ? 'bg-emerald-500/10 border-emerald-500/40'
      : 'bg-sky-500/10 border-sky-500/40'
    : 'bg-slate-950/60 border-slate-800/80';
  return (
    <div
      className={`md:col-span-4 flex items-center gap-3.5 p-3.5 rounded-2xl border ${ring} ${
        isHome ? '' : 'md:flex-row-reverse md:text-right'
      }`}
    >
      <TeamBadge team={t} />
      <div className="min-w-0">
        <div className="text-lg sm:text-xl font-black text-white truncate">{t?.name || 'Cargando...'}</div>
        <div className="text-xs text-slate-400">
          {isHome ? 'Local' : 'Visitante'}
          {t?.rank ? ` · ${t.rank}º en ${t.league}` : ''}
          {t?.points !== null && t?.points !== undefined ? ` · ${t.points} pts` : ''}
        </div>
      </div>
    </div>
  );
}
