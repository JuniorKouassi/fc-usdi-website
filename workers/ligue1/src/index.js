/**
 * FC USDI — Ligue 1 Côte d'Ivoire data service.
 *
 * Source: TheSportsDB (league 5241 "Ivory Coast Ligue 1").
 * The free key only returns the top 5 of the table, so the full table is
 * computed here from every match result (round by round).
 *
 * - A cron trigger refreshes the data a few times a day.
 * - Finished rounds are stored in KV and never fetched again.
 * - GET /api/ligue1 returns { season, updatedAt, table, results, upcoming }.
 */

const LEAGUE_ID = '5241';
const MAX_ROUNDS = 40;
const PAUSE_MS = 2500;            // the free key rejects quick bursts of calls
const STALE_MS = 6 * 3600 * 1000; // refresh on a visit if the data is older than this

const sleep = ms => new Promise(r => setTimeout(r, ms));
const api = (env, path) => `https://www.thesportsdb.com/api/v1/json/${env.SPORTSDB_KEY || '123'}/${path}`;

async function getJSON(env, path) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(api(env, path), { headers: { 'User-Agent': 'fcusdi.org ligue1 widget' } });
    const text = await res.text();
    if (res.ok && text.trim().startsWith('{')) return JSON.parse(text);
    await sleep(PAUSE_MS * (attempt + 2));   // rate limited (HTML page) → wait longer and retry
  }
  throw new Error('source unavailable: ' + path);
}

/* Season string such as "2026-2027". Asked to the source, with a date fallback. */
async function currentSeason(env) {
  try {
    const j = await getJSON(env, `lookupleague.php?id=${LEAGUE_ID}`);
    const s = j && j.leagues && j.leagues[0] && j.leagues[0].strCurrentSeason;
    if (s) return s;
  } catch (_) { /* fall back below */ }
  const d = new Date();
  const y = d.getUTCMonth() >= 7 ? d.getUTCFullYear() : d.getUTCFullYear() - 1;
  return `${y}-${y + 1}`;
}

const slim = e => ({
  id: e.idEvent,
  round: Number(e.intRound) || 0,
  ts: e.strTimestamp || (e.dateEvent ? `${e.dateEvent}T${e.strTime || '00:00:00'}` : null),
  home: e.strHomeTeam, away: e.strAwayTeam,
  homeId: e.idHomeTeam, awayId: e.idAwayTeam,
  homeBadge: e.strHomeTeamBadge || null, awayBadge: e.strAwayTeamBadge || null,
  hs: e.intHomeScore === null || e.intHomeScore === '' ? null : Number(e.intHomeScore),
  as: e.intAwayScore === null || e.intAwayScore === '' ? null : Number(e.intAwayScore),
  status: e.strStatus || '',
  postponed: e.strPostponed === 'yes',
  venue: e.strVenue || ''
});

const isPlayed = m => m.hs !== null && m.as !== null && !m.postponed && /^(FT|AET|PEN|Match Finished)$/i.test(m.status || 'FT');

async function refresh(env) {
  const season = await currentSeason(env);
  const rounds = [];
  let emptyInARow = 0;
  for (let r = 1; r <= MAX_ROUNDS; r++) {
    const key = `round:${season}:${r}`;
    const stored = await env.LIGUE1.get(key, 'json');
    if (stored && stored.complete) { rounds.push(stored.matches); emptyInARow = 0; continue; }

    await sleep(PAUSE_MS);
    const j = await getJSON(env, `eventsround.php?id=${LEAGUE_ID}&r=${r}&s=${season}`);
    const matches = (j.events || []).map(slim);
    if (!matches.length) {
      if (++emptyInARow >= 2) break;   // two empty rounds in a row: end of the published calendar
      continue;
    }
    emptyInARow = 0;
    const complete = matches.every(m => isPlayed(m) || m.postponed);
    await env.LIGUE1.put(key, JSON.stringify({ complete, matches }));
    rounds.push(matches);
  }

  const all = rounds.flat();
  const data = build(season, all);
  await env.LIGUE1.put(`data:${season}`, JSON.stringify(data));
  await env.LIGUE1.put('data:latest', JSON.stringify(data));
  return data;
}

function build(season, all) {
  const teams = new Map();
  const team = (name, id, badge) => {
    if (!teams.has(name)) teams.set(name, { name, id, badge, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, games: [] });
    const t = teams.get(name);
    if (!t.badge && badge) t.badge = badge;
    return t;
  };

  for (const m of all) {
    const h = team(m.home, m.homeId, m.homeBadge);
    const a = team(m.away, m.awayId, m.awayBadge);
    if (!isPlayed(m)) continue;
    h.p++; a.p++;
    h.gf += m.hs; h.ga += m.as; a.gf += m.as; a.ga += m.hs;
    const res = m.hs > m.as ? ['W', 'L'] : m.hs < m.as ? ['L', 'W'] : ['D', 'D'];
    [[h, res[0]], [a, res[1]]].forEach(([t, r]) => {
      if (r === 'W') { t.w++; t.pts += 3; } else if (r === 'D') { t.d++; t.pts += 1; } else t.l++;
      t.games.push({ ts: m.ts || '', r });
    });
  }

  const table = [...teams.values()].map(t => {
    const form = t.games.sort((x, y) => x.ts.localeCompare(y.ts)).slice(-5).map(g => g.r).join('');
    return { name: t.name, badge: t.badge, p: t.p, w: t.w, d: t.d, l: t.l, gf: t.gf, ga: t.ga, gd: t.gf - t.ga, pts: t.pts, form };
  }).sort((x, y) => y.pts - x.pts || y.gd - x.gd || y.gf - x.gf || x.name.localeCompare(y.name, 'fr'));
  table.forEach((t, i) => { t.rank = i + 1; });

  const played = all.filter(isPlayed);
  const lastRound = played.reduce((mx, m) => Math.max(mx, m.round), 0);
  const results = played.filter(m => m.round === lastRound).sort((x, y) => (x.ts || '').localeCompare(y.ts || ''));

  const pending = all.filter(m => !isPlayed(m) && !m.postponed);
  const nextRound = pending.reduce((mn, m) => Math.min(mn, m.round), Infinity);
  const upcoming = Number.isFinite(nextRound)
    ? pending.filter(m => m.round === nextRound).sort((x, y) => (x.ts || '').localeCompare(y.ts || ''))
    : [];

  return {
    season, source: 'TheSportsDB', updatedAt: new Date().toISOString(),
    matchday: lastRound, nextMatchday: Number.isFinite(nextRound) ? nextRound : null,
    table, results, upcoming
  };
}

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS'
};

function json(body, status = 200, maxAge = 600) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': `public, max-age=${maxAge}`, ...CORS }
  });
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const url = new URL(request.url);
    if (!url.pathname.replace(/\/+$/, '').endsWith('/ligue1')) return json({ error: 'not found' }, 404, 60);

    const data = await env.LIGUE1.get('data:latest', 'json');
    if (!data) {
      // very first visit: build everything now (slow once, then cached)
      try { return json(await refresh(env)); }
      catch (err) { console.error('first refresh failed', err); return json({ error: 'unavailable' }, 503, 30); }
    }
    if (Date.now() - Date.parse(data.updatedAt) > STALE_MS && !(await env.LIGUE1.get('lock'))) {
      await env.LIGUE1.put('lock', '1', { expirationTtl: 300 });
      ctx.waitUntil(refresh(env).catch(err => console.error('refresh failed', err)));
    }
    return json(data);
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(refresh(env));
  }
};
