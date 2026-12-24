'use strict';
// Newt Surf : pages du jeu + relais temps réel entre la télé et les téléphones.
const http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib'), crypto = require('crypto');
const { WebSocketServer } = require('ws');
const PORT = +process.env.PORT || 8095, LOCAL = process.argv.includes('--local'), HOST = process.env.HOST || (LOCAL ? '0.0.0.0' : '127.0.0.1');
const PUB = path.join(__dirname, 'public');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.mp3': 'audio/mpeg' };
const DATA = process.env.NEWT_DATA || (process.env.STATE_DIRECTORY || '').split(':')[0] || path.join(__dirname, 'data');

// Tout est chargé en mémoire au démarrage : seuls ces fichiers peuvent être servis.
const files = new Map();
(function load(dir, url) {
  for (const n of fs.readdirSync(dir)) {
    const f = path.join(dir, n);
    if (fs.statSync(f).isDirectory()) { load(f, url + n + '/'); continue; }
    const body = fs.readFileSync(f), ext = path.extname(n);
    files.set(url + n, { body, type: MIME[ext] || 'application/octet-stream', gz: ext === '.woff2' || ext === '.png' ? null : zlib.gzipSync(body, { level: 9 }), tag: '"' + crypto.createHash('sha1').update(body).digest('hex').slice(0, 16) + '"' });
  }
})(PUB, '/');
const ROUTES = { '/': '/index.html', '/tv': '/index.html', '/tv/': '/index.html', '/m': '/m.html', '/m/': '/m.html', '/duel': '/duel.html', '/duel/': '/duel.html', '/duo': '/index.html', '/tournoi': '/tournoi.html', '/tournoi/': '/tournoi.html' };

/* ---------- Classement ---------- */
const CITIES = ['paris', 'tokyo', 'ny', 'sf', 'lisboa', 'bretagne', 'roma'], FILE = path.join(DATA, 'scores.json'), KEEP = 100;
let boards = {}, secret = crypto.randomBytes(24).toString('hex'), dirty = null, diskOk = true;
try { fs.mkdirSync(DATA, { recursive: true }); } catch (e) { }
try { const o = JSON.parse(fs.readFileSync(FILE, 'utf8')); boards = o.boards || {}; secret = o.secret || secret; }
catch (e) { if (e.code !== 'ENOENT') { console.error('Classement illisible, je repars de zéro (copie gardée) : ' + e.message); try { fs.renameSync(FILE, FILE + '.' + Date.now()); } catch (x) { } } }
function save() {
  clearTimeout(dirty); dirty = null;
  try { fs.writeFileSync(FILE + '.tmp', JSON.stringify({ secret, boards }), { mode: 0o600 }); if (process.getuid && process.getuid() === 0) { const o = fs.statSync(DATA); fs.chownSync(FILE + '.tmp', o.uid, o.gid); } fs.renameSync(FILE + '.tmp', FILE); diskOk = true; }
  catch (e) { if (diskOk) console.error('Classement non enregistré : ' + e.message); diskOk = false; }
}
const later = () => { if (!dirty) dirty = setTimeout(save, 1500); };
const clean = n => String(n || '').normalize('NFC').replace(/[^\p{L}\p{N} '’.-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 12).trim();
// effacer un nom : node server.js --effacer NOM (service arrêté)
{ const i = process.argv.indexOf('--effacer'); if (i > 0) { const n = clean(process.argv[i + 1]).toLowerCase(); let k = 0; for (const b of Object.keys(boards)) { const l = boards[b].length; boards[b] = boards[b].filter(e => e.n.toLowerCase() !== n); k += l - boards[b].length; } save(); console.log(k + ' ligne(s) effacée(s)'); process.exit(0); } }
save();
const sign = t => crypto.createHmac('sha256', secret).update(t).digest('hex').slice(0, 24), used = new Map(), hits = new Map();
const ip = req => { const a = req.socket.remoteAddress || '', f = String(req.headers['x-forwarded-for'] || '').split(',').pop().trim(); return f && /^(::1|(::ffff:)?(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.))/.test(a) ? f : a; };
const dayOk = d => /^\d{4}-\d\d-\d\d$/.test(d) && Math.abs(Date.parse(d + 'T12:00:00Z') - Date.now()) < 1.6 * 864e5;
const key = (c, d) => c === 'jour' ? (dayOk(d) ? 'j:' + d : null) : CITIES.includes(c) ? c : null;
function api(req, res, p, u) {
  const out = (c, o) => { res.writeHead(c, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }); res.end(JSON.stringify(o)); };
  const who = ip(req), h = hits.get(who) || 0; hits.set(who, h + 1); if (h > 90) return out(429, { err: 'trop de demandes' });
  if (p === '/api/top' && req.method === 'GET') { const k = key(u.get('c'), u.get('d')); return k ? out(200, { l: (boards[k] || []).slice(0, 10).map(e => ({ n: e.n, s: e.s, m: e.m })) }) : out(400, { err: 'ville inconnue' }); }
  if (p === '/api/run' && req.method === 'GET') { const t = Date.now() + '.' + crypto.randomBytes(6).toString('hex'); return out(200, { k: t + '.' + sign(t) }); }
  if (p !== '/api/score' || req.method !== 'POST') return out(404, { err: 'inconnu' });
  try { if (req.headers.origin && new URL(req.headers.origin).host !== (req.headers['x-forwarded-host'] || req.headers.host)) return out(403, { err: 'origine' }); } catch (e) { return out(403, { err: 'origine' }); }
  let body = ''; req.on('data', d => { body += d; if (body.length > 1000) req.destroy(); });
  req.on('end', () => {
    let o; try { o = JSON.parse(body); } catch (e) { return out(400, { err: 'illisible' }); }
    if (!o || typeof o !== 'object') return out(400, { err: 'illisible' });
    const [t0, rnd, sg] = String(o.k || '').split('.'), t = t0 + '.' + rnd, el = (Date.now() - t0) / 1000, k = key(o.c, o.d), n = clean(o.n), s = Math.floor(+o.s), m = Math.floor(+o.m);
    if (!k || !n) return out(400, { err: 'nom ou ville' });
    // garde-fous : partie réellement lancée ici, durée et points plausibles, une seule inscription
    if (sg !== sign(t) || used.has(t) || !(el > 3 && el < 7200) || !(s >= 0 && m >= 0) || m > el * 37 + 60 || s > m * 130 + 4000) return out(422, { err: 'score refusé' });
    used.set(t, Date.now());
    const b = boards[k] = boards[k] || [], old = b.find(e => e.n.toLowerCase() === n.toLowerCase());
    if (!old || s > old.s) { if (old) b.splice(b.indexOf(old), 1); let i = b.findIndex(e => e.s < s); if (i < 0) i = b.length; b.splice(i, 0, { n, s, m, t: Date.now() }); b.length = Math.min(b.length, KEEP); later(); }
    const at = b.findIndex(e => e.n.toLowerCase() === n.toLowerCase());
    out(200, { rank: at < 0 ? 0 : at + 1, best: !old || s > old.s, of: b.length, l: b.slice(0, 5).map(e => ({ n: e.n, s: e.s })) });
  });
}
setInterval(() => hits.clear(), 60000).unref();
setInterval(() => { const t = Date.now(); used.forEach((v, k) => { if (t - v > 72e5) used.delete(k); }); for (const k of Object.keys(boards)) if (k.startsWith('j:') && t - Date.parse(k.slice(2)) > 4 * 864e5) { delete boards[k]; later(); } }, 600000).unref();

const server = http.createServer((req, res) => {
  const p = req.url.split('?')[0];
  if (p.startsWith('/api/')) return api(req, res, p, new URLSearchParams(req.url.split('?')[1] || ''));
  // l'aboiement de Newt, si le fichier a été déposé dans le dossier de données
  if (p === '/v/aboiement.mp3') return fs.readFile(path.join(DATA, 'aboiement.mp3'), (e, d) => { res.writeHead(e ? 204 : 200, { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'no-cache' }); res.end(e ? undefined : d); });
  if (p === '/health') { res.writeHead(200, { 'Content-Type': 'text/plain' }); return res.end('ok'); }
  const f = (req.method === 'GET' || req.method === 'HEAD') && files.get(/^\/m\/[A-Za-z]{4}\/?$/.test(p) ? '/m.html' : ROUTES[p] || p);
  if (!f) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Page introuvable'); }
  const h = {
    'Content-Type': f.type, ETag: f.tag, Vary: 'Accept-Encoding', 'Cache-Control': 'no-cache',
    'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer',
    'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' ws: wss:; frame-ancestors 'self'"
  };
  if (req.headers['if-none-match'] === f.tag) { res.writeHead(304, h); return res.end(); }
  const gz = f.gz && /\bgzip\b/.test(req.headers['accept-encoding'] || '');
  if (gz) h['Content-Encoding'] = 'gzip';
  const body = gz ? f.gz : f.body;
  h['Content-Length'] = body.length;
  res.writeHead(200, h); res.end(req.method === 'HEAD' ? undefined : body);
});

/* ---------- Salons ---------- */
const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ', rooms = new Map(), MAXROOMS = 500, MAXPADS = 16;
const newCode = () => { let c; do { c = ''; for (let i = 0; i < 4; i++) c += ABC[crypto.randomBytes(1)[0] % ABC.length]; } while (rooms.has(c)); return c; };
const send = (ws, o) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(o)); };
const PAD = new Set(['l', 'r', 'u', 'd', 'go', 'menu', 'city', 'pause', 'name', 'daily', 'shop', 'tab', 'pick', 'buy', 'duel', 'solo', 'tour', 'me', 'add', 'del', 'rds', 'skip']);

const wss = new WebSocketServer({ noServer: true, maxPayload: 8192, perMessageDeflate: false });
server.on('upgrade', (req, sock, head) => {
  const u = new URL(req.url, 'http://x');
  let ok = u.pathname === '/ws';
  // seules les pages de ce site peuvent se connecter
  try { ok = ok && (!req.headers.origin || new URL(req.headers.origin).host === (req.headers['x-forwarded-host'] || req.headers.host)); } catch (e) { ok = false; }
  if (!ok || wss.clients.size > 2000) { sock.end('HTTP/1.1 403 Forbidden\r\n\r\n'); return; }
  wss.handleUpgrade(req, sock, head, ws => (u.searchParams.get('r') === 'tv' ? tv : pad)(ws, u.searchParams));
});

function common(ws) {
  ws.alive = true; ws.n = 0; ws.t0 = Date.now();
  ws.on('pong', () => { ws.alive = true; });
  ws.on('error', () => { });
}
function parse(ws, d) {
  const t = Date.now(); if (t - ws.t0 > 1000) { ws.t0 = t; ws.n = 0; }
  if (++ws.n > 60) return null;                       // 60 messages par seconde au plus
  try { const m = JSON.parse(d); return m && typeof m === 'object' ? m : null; } catch (e) { return null; }
}
// la clé d'un salon est signée : après un redémarrage, la télé retrouve le même code et les téléphones aussi
const roomKey = (c, rnd) => rnd + '.' + sign('salon:' + c + ':' + rnd);
const mine = (c, k) => /^[A-Z]{4}$/.test(c || '') && k === roomKey(c, String(k).split('.')[0]);
function tv(ws, q) {
  common(ws);
  let r = rooms.get(q.get('room'));
  if (!r || r.key !== q.get('key')) {
    if (rooms.size >= MAXROOMS) { send(ws, { t: 'full' }); return ws.close(); }
    const c = !r && mine(q.get('room'), q.get('key')) ? q.get('room') : newCode();
    r = { code: c, key: roomKey(c, crypto.randomBytes(8).toString('hex')), pads: new Map(), id: 0, state: null }; rooms.set(r.code, r);
  } else if (r.tv && r.tv !== ws) r.tv.close();
  r.tv = ws; r.gone = 0;
  send(ws, { t: 'room', code: r.code, key: r.key, n: r.pads.size, ids: [...r.pads.keys()] });
  r.pads.forEach(p => send(p, { t: 'tv', on: true }));
  ws.on('message', d => { const m = parse(ws, d); if (!m || r.tv !== ws) return; if (m.to) return send(r.pads.get(m.to), m); if (m.t === 's') r.state = m; r.pads.forEach(p => send(p, m)); });
  ws.on('close', () => { if (r.tv !== ws) return; r.tv = null; r.gone = Date.now(); r.pads.forEach(p => send(p, { t: 'tv', on: false })); });
}
function pad(ws, q) {
  common(ws);
  const r = rooms.get(String(q.get('room') || '').toUpperCase());
  if (!r || r.pads.size >= MAXPADS) { send(ws, { t: 'no', full: !!r }); return ws.close(); }
  const id = ++r.id; r.pads.set(id, ws);
  send(ws, { t: 'ok', id, tv: !!r.tv }); if (r.state) send(ws, r.state);
  send(r.tv, { t: 'join', id, n: r.pads.size });
  ws.on('message', d => { const m = parse(ws, d); if (m && PAD.has(m.a)) send(r.tv, { t: 'a', a: m.a, v: typeof m.v === 'string' ? m.v.slice(0, 16) : undefined, id }); });
  ws.on('close', () => { r.pads.delete(id); send(r.tv, { t: 'left', id, n: r.pads.size }); });
}
setInterval(() => {
  wss.clients.forEach(ws => { if (!ws.alive) return ws.terminate(); ws.alive = false; ws.ping(); });
  rooms.forEach((r, c) => { if (!r.tv && Date.now() - r.gone > 600000) { r.pads.forEach(p => p.close()); rooms.delete(c); } });
}, 15000);

server.on('error', e => { console.error(e.code === 'EADDRINUSE' ? 'Le port ' + PORT + ' est déjà utilisé : ferme l\'autre fenêtre du jeu.' : e.message); process.exit(1); });
server.listen(PORT, HOST, () => {
  if (!LOCAL) return console.log('Newt Surf : http://' + HOST + ':' + PORT);
  // test à la maison : affiche l'adresse à ouvrir depuis la télé
  let ips = [];
  try { const n = require('os').networkInterfaces(); for (const k of Object.keys(n)) for (const a of n[k]) if ((a.family === 'IPv4' || a.family === 4) && !a.internal) ips.push(a.address); } catch (e) { }
  ips.sort((a, b) => /^192\.168\./.test(b) - /^192\.168\./.test(a));
  console.log('\nLe jeu est lancé. Sur la télé ou l\'ordinateur branché à la télé, ouvre :\n');
  if (ips.length) ips.forEach(i => console.log('   http://' + i + ':' + PORT + '/tv'));
  else console.log('   http://ADRESSE_IP_DE_CET_APPAREIL:' + PORT + '/tv   (visible dans les réglages Wi-Fi)');
  console.log('\nPuis scanne le QR code avec un téléphone connecté au même Wi-Fi.\nPour arrêter : Ctrl + C\n');
});
process.on('SIGINT', () => { if (dirty) save(); process.exit(0); });
process.on('SIGTERM', () => { if (dirty) save(); wss.clients.forEach(w => w.close()); server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 1500); });
