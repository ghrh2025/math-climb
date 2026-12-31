// Passcode gate for Brain Climb. Everything except the Home Screen icons and manifest needs the cookie. Fails closed if secrets are missing.
const enc = new TextEncoder();
async function hmac(secret, msg) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(msg)));
  return [...sig].map(b => b.toString(16).padStart(2, '0')).join('');
}
function same(a, b) { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }
async function authed(request, env) {
  if (!env.PASSCODE || !env.SESSION_SECRET) return false;
  const m = /(?:^|;\s*)mathclimb_auth=(\d+)\.([0-9a-f]+)/.exec(request.headers.get('cookie') || '');
  if (!m || Number(m[1]) < Date.now()) return false;
  return same(m[2], await hmac(env.SESSION_SECRET, 'exp:' + m[1]));
}
const LOGIN = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Brain Climb</title><meta name="apple-mobile-web-app-title" content="Brain Climb"><meta name="apple-mobile-web-app-capable" content="yes"><link rel="apple-touch-icon" href="/icon-180.png"><link rel="manifest" href="/manifest.webmanifest">
<style>body{font-family:system-ui;background:#f4f7f5;display:flex;min-height:100vh;align-items:center;justify-content:center;margin:0}
form{background:#fff;padding:28px;border-radius:16px;box-shadow:0 2px 12px #0002;text-align:center;width:min(320px,90vw)}
input,button{font-size:18px;padding:12px;width:100%;box-sizing:border-box;margin-top:12px;border-radius:10px;border:1px solid #bbb}
button{background:#2ea44f;color:#fff;border:0;font-weight:700}#e{color:#c0392b;min-height:1.2em;margin-top:8px}</style></head>
<body><form id="f"><h2>Brain Climb</h2><div>Enter the family passcode</div>
<input id="c" type="password" autocomplete="current-password" autofocus><div id="e"></div><button>Open</button></form>
<script>f.onsubmit=async e=>{e.preventDefault();const r=await fetch('/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({code:c.value})});
if(r.ok)location.reload();else{e.textContent='';document.getElementById('e').textContent='Not quite, try again';c.value='';}}</script></body></html>`;
// ---- cross-device sync: one JSON blob per app in D1, merged so no device can erase another's stars ----
function mergeState(kind, a, b) {
  a = a && typeof a === 'object' ? a : {}; b = b && typeof b === 'object' ? b : {};
  if (kind === 'habla') {
    const out = { ...a };
    for (const k of Object.keys(b)) { if (!out[k] || ((b[k] && b[k].stars) || 0) > ((out[k] && out[k].stars) || 0)) out[k] = b[k]; }
    return out;
  }
  /* gone: ids of removed or combined players, so an old copy on another device can't bring them back */
  const gone = [...new Set([...(a.gone || []), ...(b.gone || [])])];
  const out = { ...a, ...b, gone, players: (a.players || []).filter(x => !gone.includes(x.id)) };
  /* college_<id>: +time = on, -time = off; the latest choice wins */
  for (const k of Object.keys(a)) if (k.startsWith('college_') && Math.abs(a[k]) > Math.abs(out[k] || 0)) out[k] = a[k];
  /* w_<id>: a K-12 player's subjects and path length; the latest choice wins */
  for (const k of Object.keys(a)) if (k.startsWith('w_') && a[k] && !(out[k] && out[k].t >= a[k].t)) out[k] = a[k];
  for (const q of (b.players || [])) {
    if (gone.includes(q.id)) continue;
    const i = out.players.findIndex(x => x.id === q.id || x.name === q.name);
    if (i < 0) out.players.push(q); else if ((q.stars || 0) >= (out.players[i].stars || 0)) out.players[i] = q;
  }
  return out;
}
async function syncRoute(request, env, app) {
  if (!env.DB) return new Response('no db', { status: 500 });
  const hdr = { 'content-type': 'application/json', 'cache-control': 'no-store' };
  const row = await env.DB.prepare('SELECT data FROM kv WHERE app = ?').bind(app).first();
  const cur = row ? JSON.parse(row.data) : null;
  if (request.method === 'GET') return new Response(JSON.stringify({ data: cur }), { headers: hdr });
  if (request.method === 'PUT') {
    const text = await request.text();
    if (text.length > 900000) return new Response('too large', { status: 413 });
    let inc; try { inc = JSON.parse(text); } catch { return new Response('bad json', { status: 400 }); }
    const merged = mergeState(app, cur, inc);
    await env.DB.prepare('INSERT INTO kv (app, data, updated_at) VALUES (?, ?, ?) ON CONFLICT (app) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at')
      .bind(app, JSON.stringify(merged), new Date().toISOString()).run();
    return new Response(JSON.stringify({ data: merged }), { headers: hdr });
  }
  return new Response('method not allowed', { status: 405 });
}
// ---- College mode (/college?p=<player id>): opens from the profile of any player who has it turned on. Behind the family passcode, no second code. ----
// Progress is one kv row per player ("college:<id>"), never mixed with the kids'. Gregory's is the original row, "college". Same rule in college.html.
const J = (o, status = 200, h = {}) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...h } });
async function kvGet(env, app) { const row = await env.DB.prepare('SELECT data FROM kv WHERE app = ?').bind(app).first(); return row ? JSON.parse(row.data) : null; }
async function kvPut(env, app, o) {
  await env.DB.prepare('INSERT INTO kv (app, data, updated_at) VALUES (?, ?, ?) ON CONFLICT (app) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at')
    .bind(app, JSON.stringify(o), new Date().toISOString()).run();
}
const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
/* items: key -> [box, due day, times seen, times right]; the copy seen more often wins. days: day number -> questions answered. */
function mergeCollege(a, b) {
  a = obj(a); b = obj(b); const items = { ...obj(a.items) }, days = { ...obj(a.days) };
  for (const [k, v] of Object.entries(obj(b.items))) if (Array.isArray(v) && (!items[k] || v[2] >= items[k][2])) items[k] = v;
  for (const [k, v] of Object.entries(obj(b.days))) days[k] = Math.max(days[k] || 0, Number(v) || 0);
  /* off: subject or unit id -> +time = turned off, -time = turned back on; the latest choice wins */
  const off = { ...obj(a.off) }; for (const [k, v] of Object.entries(obj(b.off))) if (Number(v) && Math.abs(v) > Math.abs(off[k] || 0)) off[k] = Number(v);
  /* w: subject id -> [questions in the daily mix, time chosen]; the latest choice wins */
  const w = { ...obj(a.w) }; for (const [k, v] of Object.entries(obj(b.w))) if (Array.isArray(v) && [1, 2, 4].includes(v[0]) && Number(v[1]) > (w[k] ? w[k][1] : 0)) w[k] = [v[0], Number(v[1])];
  return { v: 1, items, days, off, w };
}
async function collegeRoute(request, env, path, url) {
  if (!env.DB) return new Response('no db', { status: 500 });
  const pid = url.searchParams.get('p') || '';
  if (path === '/college/api/state') {
    const who = obj(await kvGet(env, 'mathclimb')), pl = (who.players || []).find(x => x.id === pid);
    if (!pl) return J({ error: 'unknown player' }, 404);
    const key = /^gregory$/i.test(String(pl.name).trim()) ? 'college' : 'college:' + pid;
    if (request.method === 'GET') return J({ data: await kvGet(env, key) });
    if (request.method !== 'PUT') return new Response('method not allowed', { status: 405 });
    const text = await request.text(); if (text.length > 900000) return new Response('too large', { status: 413 });
    let inc; try { inc = JSON.parse(text); } catch { return new Response('bad json', { status: 400 }); }
    const merged = mergeCollege(await kvGet(env, key), inc); await kvPut(env, key, merged); return J({ data: merged });
  }
  const page = path === '/college' || path === '/college/';
  if (page && !pid) return Response.redirect(url.origin + '/', 302);
  const res = await env.ASSETS.fetch(new Request(new URL(page ? '/college' : path, request.url), { headers: request.headers }));
  const out = new Response(res.body, res); out.headers.set('cache-control', 'no-store'); return out;
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    /* Brain Climb moved to brain-climb.*.workers.dev (Dec 2026). Old-address page loads go to the new one; the new
       address hands requests back to this Worker, so its host is brain-climb and this never loops. */
    if (url.hostname.startsWith('math-climb.') && request.method === 'GET' && (request.headers.get('accept') || '').includes('text/html'))
      return Response.redirect('https://' + url.hostname.replace(/^math-climb\./, 'brain-climb.') + url.pathname + url.search, 302);
    if (url.pathname === '/login' && request.method === 'POST') {
      let code = ''; try { code = String((await request.json()).code || ''); } catch {}
      const ok = env.PASSCODE && env.SESSION_SECRET && same(await hmac('cmp', code), await hmac('cmp', env.PASSCODE));
      if (!ok) { await new Promise(r => setTimeout(r, 600)); return new Response('no', { status: 401 }); }
      const exp = String(Date.now() + 365 * 86400000);
      const sig = await hmac(env.SESSION_SECRET, 'exp:' + exp);
      return new Response('ok', { headers: { 'set-cookie': `mathclimb_auth=${exp}.${sig}; Max-Age=31536000; Path=/; HttpOnly; Secure; SameSite=Lax` } });
    }
    // Home Screen icon and manifest hold no kid data; iOS fetches them without the cookie, so serve them before the gate.
    if (['/icon-180.png', '/icon-512.png', '/icon.svg', '/manifest.webmanifest'].includes(url.pathname)) return env.ASSETS.fetch(request);
    if (await authed(request, env)) {
      let path = url.pathname; try { path = decodeURIComponent(path); } catch {}
      if (/^\/+college/i.test(path)) return collegeRoute(request, env, path, url);
      if (url.pathname === '/api/sync') return syncRoute(request, env, 'mathclimb');
      if (url.pathname === '/api/habla') { /* read-only: Habla's stars and finished topics, imported once per kid into the Español world */
        if (!env.HABLA_DB) return new Response(JSON.stringify({ data: null }), { headers: { 'content-type': 'application/json' } });
        const row = await env.HABLA_DB.prepare('SELECT data FROM kv WHERE app = ?').bind('habla').first();
        return new Response(JSON.stringify({ data: row ? JSON.parse(row.data) : null }), { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
      }
      return env.ASSETS.fetch(request);
    }
    const wantsPage = (request.headers.get('accept') || '').includes('text/html');
    return wantsPage ? new Response(LOGIN, { status: 401, headers: { 'content-type': 'text/html;charset=utf-8', 'cache-control': 'no-store' } })
                     : new Response('Unauthorized', { status: 401 });
  }
};
