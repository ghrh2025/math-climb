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
// ---- College mode (/college): a second lock behind the family passcode, for the parent only. Signs out after 12 hours. ----
// The parent code is chosen in the app (family passcode + new code), stored only as a salted HMAC in D1 (kv row "college_auth"). Same form resets it.
// 8 misses in a row lock it for 5 minutes. Progress is its own kv row ("college"), never mixed with the kids'.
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
  return { v: 1, items, days };
}
async function collegeRoute(request, env, path) {
  if (!env.DB) return new Response('no db', { status: 500 });
  const auth = await kvGet(env, 'college_auth') || {};
  const sign = exp => hmac(env.SESSION_SECRET, 'college:' + exp + ':' + auth.h);
  const post = request.method === 'POST';
  if (post && path === '/college/logout') return J({ ok: true }, 200, { 'set-cookie': 'college_auth=; Max-Age=0; Path=/college; HttpOnly; Secure; SameSite=Lax' });
  if (post && (path === '/college/login' || path === '/college/setup')) {
    if ((auth.until || 0) > Date.now()) return J({ error: 'Too many tries. Wait 5 minutes, then try again.' }, 429);
    let b = {}; try { b = obj(await request.json()); } catch {}
    const code = String(b.code || '').trim(), setup = path === '/college/setup';
    if (setup && code.length < 4) return J({ error: 'Use at least 4 characters for the parent code.' }, 400);
    if (setup && same(await hmac('cmp', code), await hmac('cmp', env.PASSCODE))) return J({ error: 'Pick something different from the family passcode.' }, 400);
    const ok = setup ? same(await hmac('cmp', String(b.family || '')), await hmac('cmp', env.PASSCODE))
      : !!auth.h && same(auth.h, await hmac(env.SESSION_SECRET, 'code:' + auth.salt + ':' + code));
    if (!ok) {
      auth.fails = (auth.fails || 0) + 1; if (auth.fails >= 8) { auth.fails = 0; auth.until = Date.now() + 300000; }
      await kvPut(env, 'college_auth', auth); await new Promise(r => setTimeout(r, 600));
      return J({ error: setup ? 'That is not the family passcode.' : 'Not quite, try again.' }, 401);
    }
    if (setup) { auth.salt = crypto.randomUUID(); auth.h = await hmac(env.SESSION_SECRET, 'code:' + auth.salt + ':' + code); }
    if (setup || auth.fails) { auth.fails = 0; auth.until = 0; await kvPut(env, 'college_auth', auth); }
    const exp = String(Date.now() + 12 * 3600000);
    return J({ ok: true }, 200, { 'set-cookie': `college_auth=${exp}.${await sign(exp)}; Max-Age=43200; Path=/college; HttpOnly; Secure; SameSite=Lax` });
  }
  const m = /(?:^|;\s*)college_auth=(\d+)\.([0-9a-f]+)/.exec(request.headers.get('cookie') || '');
  const inside = !!auth.h && !!m && Number(m[1]) > Date.now() && same(m[2], await sign(m[1]));
  if (!inside) {
    if (request.method === 'GET' && (path === '/college' || path === '/college/')) return new Response(COLLEGE_LOGIN(!auth.h), { status: 401, headers: { 'content-type': 'text/html;charset=utf-8', 'cache-control': 'no-store' } });
    return new Response('Unauthorized', { status: 401 });
  }
  if (path === '/college/api/state') {
    if (request.method === 'GET') return J({ data: await kvGet(env, 'college') });
    if (request.method !== 'PUT') return new Response('method not allowed', { status: 405 });
    const text = await request.text(); if (text.length > 900000) return new Response('too large', { status: 413 });
    let inc; try { inc = JSON.parse(text); } catch { return new Response('bad json', { status: 400 }); }
    const merged = mergeCollege(await kvGet(env, 'college'), inc); await kvPut(env, 'college', merged); return J({ data: merged });
  }
  const res = await env.ASSETS.fetch(new Request(new URL(path === '/college/' ? '/college' : path, request.url), { headers: request.headers }));
  const out = new Response(res.body, res); out.headers.set('cache-control', 'no-store'); return out;
}
const COLLEGE_LOGIN = first => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>College mode</title><meta name="apple-mobile-web-app-capable" content="yes">
<style>:root{color-scheme:light dark}body{font-family:system-ui;background:light-dark(#EEF4FB,#121A2C);color:light-dark(#1B2547,#E9EEFB);display:flex;min-height:100vh;align-items:center;justify-content:center;margin:0}
form{background:light-dark(#fff,#1A2338);padding:28px;border-radius:18px;border:2px solid light-dark(#C6D3E7,#2D3A58);width:min(360px,calc(100vw - 32px));box-sizing:border-box}form[hidden]{display:none}h2{margin:0 0 6px}p{margin:0 0 8px;line-height:1.4}
label{display:block;font-weight:700;margin-top:12px}input,button{font:inherit;font-size:18px;padding:12px;width:100%;box-sizing:border-box;margin-top:6px;border-radius:12px;border:2px solid light-dark(#C6D3E7,#2D3A58)}
button{background:#1F5FA8;color:#fff;border:0;font-weight:700;margin-top:14px;cursor:pointer}.e{color:light-dark(#B0322A,#F07A72);min-height:1.3em;margin:8px 0 0}.l{background:none;color:inherit;font-size:15px;font-weight:400;text-decoration:underline;margin-top:4px;padding:8px}a{display:block;text-align:center;color:inherit;font-size:15px;margin-top:4px}</style></head><body>
<form id="a"${first ? ' hidden' : ''}><h2>College mode</h2><p>Parent sign in</p><label for="c">Parent code</label><input id="c" type="password" autocomplete="current-password"><p class="e" role="alert"></p><button>Sign in</button><button type="button" class="l" id="fg">Forgot the parent code?</button><a href="/">Back to Brain Climb</a></form>
<form id="b"${first ? '' : ' hidden'}><h2>${first ? 'Set your parent code' : 'New parent code'}</h2><p>This keeps the kids out of college mode.</p><label for="f">Family passcode</label><input id="f" type="password" autocomplete="off"><label for="n">New parent code</label><input id="n" type="password" autocomplete="new-password"><p class="e" role="alert"></p><button>Save and open</button><a href="/">Back to Brain Climb</a></form>
<script>const $=i=>document.getElementById(i);async function go(form,url,body){const e=form.querySelector('.e');e.textContent='';try{const r=await fetch(url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});if(r.ok)return location.reload();e.textContent=(await r.json()).error||'Something went wrong.'}catch(x){e.textContent='No connection. Try again.'}}
$('a').onsubmit=e=>{e.preventDefault();go($('a'),'/college/login',{code:$('c').value})};$('b').onsubmit=e=>{e.preventDefault();go($('b'),'/college/setup',{family:$('f').value,code:$('n').value})};$('fg').onclick=()=>{$('a').hidden=true;$('b').hidden=false};</script></body></html>`;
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
      if (/^\/+college/i.test(path)) return collegeRoute(request, env, path);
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
