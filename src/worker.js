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
