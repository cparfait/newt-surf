// Tournoi sur la télé : 2 à 8 joueurs, chacun son tour, même descente pour tous, podium à la fin
(function () {
  var $ = function (i) { return document.getElementById(i); }, F = $('f'), ws, room = '', key = '', back = 700, MAX = 8, CAP = 120;
  var COL = ['#ff5a3c', '#3fa9f5', '#4fd08a', '#ffc64a', '#b58cff', '#ff8fb8', '#2ec4b6', '#f4a261'];
  var HAT = ['casq', 'paris', 'cow', 'ny', 'mage', 'fleurs', 'sf', 'lisboa'];
  var DEC = ['feu', 'mer', 'dam', 'past', 'croq', 'nuit', 'mer', 'croq'];
  var all = [], names = {}, last = {}, cs = [], cT = 0, el = 0, t0 = 0, turnAt = 0, gone = {}, cfT = 0;
  // tout ce qui doit survivre à un rechargement de la page
  var S = { ph: 'load', pl: [], q: [], qi: 0, rd: 1, rds: 1, c: '', cv: [], seed: 0, n: 0, res: null };
  try { room = sessionStorage.getItem('newt-room') || ''; key = sessionStorage.getItem('newt-key') || ''; } catch (e) { }
  function N() { try { return F.contentWindow.NEWT; } catch (e) { return null; } }
  function keep() { try { sessionStorage.setItem('newt-tour', JSON.stringify(S)); } catch (e) { } }
  function show(i, v) { $(i).classList.toggle('gone', !v); }
  function tell(t) { $('link').textContent = t || ''; show('link', !!t); }
  function fr(n) { return n.toLocaleString('fr-FR'); }
  function ord(n) { return n === 1 ? '1er' : n + 'e'; }
  function kid(p, t, x, c) { var e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; p.appendChild(e); return e; }
  function tot(p) { return p.s.reduce(function (a, b) { return a + b; }, 0); }
  function on(p) { return all.indexOf(p.pad) >= 0; }
  function by(k) { return S.pl.filter(function (p) { return p.k === k; })[0]; }
  function cur() { return by(S.q[S.qi]); }
  function live() { return S.ph === 'turn' || S.ph === 'count' || S.ph === 'play'; }
  function board() { var l = S.pl.slice().sort(function (a, b) { return tot(b) - tot(a); }); l.forEach(function (p, i) { p.r = i && tot(l[i - 1]) === tot(p) ? l[i - 1].r : i + 1; }); return l; }
  function cn(c) { var f = cs.filter(function (x) { return x[0] === c; })[0]; return f ? f[1] : ''; }
  function tint(e, p) { e.style.background = COL[p.i]; }
  // score à battre : le meilleur de la manche, sinon rien
  function beat() { var b = null; S.pl.forEach(function (p) { var v = p.s[S.rd - 1]; if (v > 0 && (!b || v > b[1])) b = [p.n, v]; }); return b; }

  function rank(ul, l, c) { ul.textContent = ''; l.forEach(function (p) { var li = kid(ul, 'li', null, c === p.k ? 'cur' : ''); kid(li, 'span', p.s.length ? p.r : '–'); tint(kid(li, 'i', null, 'b'), p); kid(li, 'span', p.n, 'n'); kid(li, 'span', fr(tot(p))); }); }
  function ui() {
    if (S.ph === 'load') return;
    var c = cur(), l = board(); show('lob', S.ph === 'lobby'); show('trn', S.ph === 'turn'); show('bar', S.ph === 'play' || S.ph === 'count'); show('tm', S.ph === 'play'); show('fin', S.ph === 'end');
    if (S.ph === 'lobby') {
      $('set').textContent = (S.rds > 1 ? S.rds + ' manches, une ville par manche' : 'Une manche') + (S.c ? ', départ : ' + cn(S.c) : ', ville surprise') + '.';
      $('pl').textContent = ''; S.pl.forEach(function (p) { var li = kid($('pl'), 'li'); tint(kid(li, 'i', null, 'b'), p); kid(li, 'span', p.n, 'n'); li.style.opacity = on(p) ? '' : .45; });
      for (var i = S.pl.length; i < Math.max(4, S.pl.length + S.pl.length % 2); i++) { var v = kid($('pl'), 'li', null, 'vide'); kid(v, 'i'); kid(v, 'span', 'Place libre'); }
      $('go').textContent = S.pl.length < 2 ? 'Il faut au moins deux joueurs.' : 'Lancez le tournoi depuis un téléphone.';
    } else if (S.ph === 'turn' && c) {
      $('la').textContent = S.res ? S.res : 'Premier départ'; $('wh').textContent = 'À toi, ' + c.n + ' !';  $('wh').style.fontSize = c.n.length > 9 ? '4.8vw' : '';
      $('sub').textContent = on(c) ? 'Touche « Partir ! » sur ' + (c.x ? 'le téléphone de ' + ((S.pl.filter(function (p) { return p.tok === c.tok && !p.x; })[0] || {}).n || 'ton hôte') : 'ton téléphone') : 'Rouvre la manette sur ton téléphone';
      $('rt').textContent = (S.rds > 1 ? 'Manche ' + S.rd + ' sur ' + S.rds + ' · ' : '') + cn(S.cv[S.rd - 1]); rank($('rk'), l, c.k);
    } else if (S.ph === 'play' || S.ph === 'count') {
      var b = beat(); tint($('bb'), c); $('bn').textContent = c.n; $('bt').textContent = b ? 'À battre : ' + b[0] + ', ' + fr(b[1]) : 'Premier à passer';
    }
    keep(); snap();
  }

  /* ---------- déroulement ---------- */
  function free() { for (var i = 0; i < MAX; i++) if (!S.pl.some(function (p) { return p.i === i; })) return i; return -1; }
  function join(id, tok, name, x) {
    var i = free(); if (i < 0) return null; if (!(S.ph === 'lobby' || S.ph === 'load' || (live() && S.rd === 1))) return null;
    var k = ++S.n, p = { k: k, i: i, tok: tok, pad: id, n: name || 'Joueur ' + (i + 1), x: x ? 1 : 0, s: [], r: 0 }; S.pl.push(p); if (live()) S.q.push(k); return p;
  }
  function drop(p) { S.pl.splice(S.pl.indexOf(p), 1); }
  function launch() {
    S.pl.slice().forEach(function (p) { if (!on(p)) drop(p); }); if (S.pl.length < 2) return ui();
    var o = cs.map(function (c) { return c[0]; }).filter(function (c) { return c !== S.c; }).sort(function () { return Math.random() - .5; }); S.cv = (S.c ? [S.c] : []).concat(o).slice(0, S.rds);
    S.pl.forEach(function (p) { p.s = []; }); S.rd = 1; S.res = null; S.q = S.pl.map(function (p) { return p.k; }); round();
  }
  function round() { S.qi = 0; S.seed = Math.floor(Math.random() * 1e9); turn(); }
  function turn() {
    S.ph = 'turn'; turnAt = Date.now(); var n = N(); clearInterval(cT); show('cnt', false);
    n.look({ h: HAT[cur().i], d: DEC[cur().i] }); if (n.get().st !== 'menu') n.menu(); if (n.get().city !== S.cv[S.rd - 1]) n.choose(S.cv[S.rd - 1]); ui();
  }
  function count() {
    S.ph = 'count'; ui(); N().audio(); var k = 3; show('cnt', true); $('cnt').textContent = k;
    cT = setInterval(function () { if (--k > 0) { $('cnt').textContent = k; return; } clearInterval(cT); show('cnt', false); F.contentWindow.NEWT_SEED = S.seed; el = 0; t0 = Date.now(); S.ph = 'play'; N().start(); ui(); }, 800);
  }
  function done(sco, sk) {
    var c = cur(); c.s[S.rd - 1] = sco; board(); clearInterval(cT); tell('');
    S.res = sk && !sco ? c.n + ' passe son tour.' : c.n + ' : ' + fr(sco) + ' points, ' + (c.r === 1 ? 'en tête !' : ord(c.r) + ' pour l’instant.'); S.qi++;
    if (S.qi < S.q.length) return turn();
    if (S.rd < S.rds) { S.rd++; S.q = board().reverse().map(function (p) { return p.k; }); S.res += ' Place à la manche ' + S.rd + ' !'; return round(); } // le premier du classement part en dernier
    podium();
  }
  function podium() {
    S.ph = 'end'; var l = board(), w = l.filter(function (p) { return p.r === 1; }), n = N(); n.look({ h: 'cour', d: 'or' }); n.menu();
    $('wt').textContent = w.length > 1 ? 'Égalité au sommet !' : w[0].n + ' remporte le tournoi !'; $('pod').textContent = '';
    [1, 0, 2].forEach(function (i) {
      var d = kid($('pod'), 'div', null, 'st'), p = l[i]; if (!p) return;
      if (p.r === 1) d.innerHTML = '<svg viewBox="0 0 40 28"><path d="M3 25 1 6l10 8L20 1l9 13 10-8-2 19z" fill="#ffc64a" stroke="#2a1420" stroke-width="2" stroke-linejoin="round"/></svg>';
      kid(d, 'div', p.n, 'n f'); kid(d, 'p', fr(tot(p)) + ' points'); kid(d, 'div', p.r, 'k f');
    });
    show('rst', l.length > 3); $('pod').classList.toggle('side', l.length > 3); rank($('r2'), l.slice(3)); ui(); party();
  }
  function party() { // confettis
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; var c = $('cf'), g = c.getContext('2d'), W = c.width = 960, H = c.height = 540, P = [], z = Date.now(); cancelAnimationFrame(cfT);
    for (var i = 0; i < 130; i++) P.push([Math.random() * W, -Math.random() * H * 1.6, 60 + Math.random() * 90, Math.random() * 6.3, COL[i % 8], 5 + Math.random() * 6]);
    (function f() { var t = (Date.now() - z) / 1000; g.clearRect(0, 0, W, H); if (S.ph !== 'end' || t > 16) return; P.forEach(function (p) { var y = p[1] + p[2] * t; if (y > H) return; g.save(); g.translate(p[0] + Math.sin(t * 2 + p[3]) * 18, y); g.rotate(p[3] + t * 2); g.scale(1, Math.cos(t * 5 + p[3])); g.fillStyle = p[4]; g.fillRect(-p[5] / 2, -p[5] / 3, p[5], p[5] * .66); g.restore(); }); cfT = requestAnimationFrame(f); })();
  }
  function lobby() { S.ph = 'lobby'; S.res = null; S.q = []; S.pl.forEach(function (p) { p.s = []; }); N().look(null); N().menu(); if (S.c) N().choose(S.c); all.forEach(function (id) { if (gone[id]) enroll(id); }); ui(); }
  function pause(v) { var n = N(), g = n && n.get(); if (g && g.st === 'play' && g.p !== v) n.pause(v); }
  function canSkip() { var c = cur(); return !!c && ((S.ph === 'turn' && (!on(c) || Date.now() - turnAt > 15000)) || (S.ph === 'play' && !on(c))); }

  /* ---------- téléphones ---------- */
  function enroll(id) { // un téléphone qui revient retrouve ses joueurs
    var tok = gone[id], l = S.pl.filter(function (p) { return p.tok === tok; }); if (!tok) return;
    l.forEach(function (p) { p.pad = id; }); if (!l.length) join(id, tok, names[id]);
  }
  function act(m) {
    var c = cur(), my = c && c.pad === m.id, v = String(m.v || '').replace(/\s+/g, ' ').trim();
    if (m.a === 'me') { if (!/^[a-z0-9]{8,14}$/.test(v)) return; gone[m.id] = v; enroll(m.id); if (S.ph === 'play' && cur() && cur().pad === m.id) tell(N().get().p ? 'Manette retrouvée : touche pause pour reprendre' : ''); return ui(); }
    if (m.a === 'name') { names[m.id] = v.slice(0, 12); S.pl.forEach(function (p) { if (p.pad === m.id && !p.x && names[m.id]) p.n = names[m.id]; }); return ui(); }
    if (S.ph === 'load') return;
    if (/^[lrud]$/.test(m.a)) { if (S.ph === 'play' && my) N().act(m.a); return; }
    if (m.a === 'pause') { if (S.ph === 'play' && my) { tell(''); N().pause(); snap(); } return; }
    if (m.a === 'skip') { if (canSkip()) { if (S.ph === 'play') { var g = N().get(); N().stop(); done(g.sco, true); } else done(0, true); } return; }
    if (m.a === 'solo' && (S.ph === 'lobby' || S.ph === 'end')) { try { sessionStorage.removeItem('newt-tour'); } catch (e) { } location.href = '/tv'; return; }
    if (m.a === 'go') { if (S.ph === 'lobby') launch(); else if (S.ph === 'end') lobby(); else if (S.ph === 'turn' && my && Date.now() - turnAt > 900) count(); return; }
    if (S.ph !== 'lobby') return;
    if (m.a === 'add' && gone[m.id]) { if (v) join(m.id, gone[m.id], v.slice(0, 12), true); }
    else if (m.a === 'del') { var p = by(+v); if (p && p.x && p.pad === m.id) drop(p); }
    else if (m.a === 'rds') S.rds = Math.max(1, Math.min(3, +v || 1));
    else if (m.a === 'city') { S.c = cs.some(function (x) { return x[0] === v; }) ? v : ''; if (S.c) N().choose(S.c); }
    ui();
  }
  function snap() {
    if (!ws || ws.readyState !== 1 || !N() || S.ph === 'load') return; var g = N().get(), c = cur(), l = S.ph === 'lobby' ? S.pl : board(), b = beat(), sk = live() && canSkip();
    all.forEach(function (id) {
      var my = live() && c && c.pad === id, w = 0; if (live()) for (var i = S.qi; i < S.q.length; i++) if (by(S.q[i]).pad === id) { w = i - S.qi; if (w) break; }
      var m = { t: 's', to: id, st: my && S.ph === 'play' ? (g.st === 'crash' ? 'crash' : 'play') : 'menu', drv: my ? id : -1, cs: cs,
        tour: { ph: S.ph, mine: my, cur: live() && c ? c.n : '', cn: live() ? cn(S.cv[S.rd - 1]) : '', rd: S.rd, rds: S.rds, c: S.c, wait: w, skip: sk, beat: b ? b[0] + ', ' + fr(b[1]) : '', pl: l.map(function (p) { return { k: p.k, n: p.n, t: tot(p), r: p.s.length ? p.r : 0, me: p.pad === id, x: p.x, on: on(p) }; }) } };
      if (my && S.ph === 'play') { m.sco = g.sco; m.nb = g.nb; m.dist = g.dist; m.lives = g.lives; m.m = g.m; m.p = g.p; m.mi = clock() + (b ? ' · À battre : ' + fr(b[1]) : ''); }
      var s = JSON.stringify(m); if (last[id] !== s) { last[id] = s; ws.send(s); }
    });
  }
  function clock() { var r = Math.max(0, Math.ceil(CAP - el)); return Math.floor(r / 60) + ':' + ('0' + r % 60).slice(-2); }
  function open() {
    ws = new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws?r=tv&room=' + room + '&key=' + key);
    ws.onmessage = function (e) {
      var m = JSON.parse(e.data);
      if (m.t === 'room') {
        room = m.code; key = m.key; back = 700; last = {}; all = m.ids || []; try { sessionStorage.setItem('newt-room', room); sessionStorage.setItem('newt-key', key); } catch (x) { }
        var q = qrcode(0, 'M'); q.addData(location.origin + '/m/' + room); q.make(); $('qc').innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); $('code').textContent = room; $('qu').textContent = 'ou ' + location.host + '/m'; if (S.ph !== 'load') { tell(''); ui(); }
      } else if (m.t === 'join') { if (all.indexOf(m.id) < 0) all.push(m.id); delete last[m.id]; }
      else if (m.t === 'left') {
        all = all.filter(function (x) { return x !== m.id; }); delete names[m.id]; delete gone[m.id]; var c = cur(); if (S.ph === 'play' && c && c.pad === m.id) { pause(true); tell(c.n + ' a perdu sa manette : rouvre la page sur le téléphone'); }
        setTimeout(function () { if (S.ph === 'lobby') { S.pl.slice().forEach(function (p) { if (p.pad === m.id) drop(p); }); ui(); } }, 25000); if (S.ph !== 'load') ui();
      } else if (m.t === 'a') act(m);
      else if (m.t === 'full') tell('Trop de parties en cours, réessaie dans un instant');
    };
    ws.onclose = function () { if (S.ph === 'play') pause(true); tell('Connexion perdue, nouvel essai…'); setTimeout(open, back); back = Math.min(back * 1.6, 8000); };
  }

  /* ---------- télé ---------- */
  addEventListener('keydown', function (e) {
    var n = N(); if (!n || S.ph === 'load') return; n.audio(); var a = { ArrowUp: 'u', ArrowDown: 'd', ArrowLeft: 'l', ArrowRight: 'r' }[e.key];
    if (S.ph === 'play') { if (a || e.key === ' ') { e.preventDefault(); if (!e.repeat) n.act(a || 'u'); } else if (e.key === 'p') n.pause(); return; }
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (e.repeat) return; if (S.ph === 'lobby') launch(); else if (S.ph === 'end') lobby(); else if (S.ph === 'turn' && Date.now() - turnAt > 900) count(); }
    if (e.key === 'Escape' && (S.ph === 'lobby' || S.ph === 'end')) act({ a: 'solo' });
  });
  addEventListener('pointerdown', function () { if (N()) N().audio(); });
  setInterval(function () {
    var t = Date.now(), d = (t - t0) / 1000; t0 = t; if (S.ph === 'load' || !N()) return;
    if (S.ph === 'play') {
      var g = N().get(); if (g.st === 'over') return done(g.sco); if (!g.p) el += Math.min(d, .5); if (el >= CAP) { N().stop(); return done(N().get().sco); }
      $('tm').textContent = clock(); $('tm').classList.toggle('fin', CAP - el <= 10);
    } snap();
  }, 120);
  if (navigator.wakeLock) { var wl = function () { if (!document.hidden) navigator.wakeLock.request('screen').catch(function () { }); }; wl(); document.addEventListener('visibilitychange', wl); }
  window.TOUR = { get: function () { return { S: S, all: all, el: el, g: N() && N().get() }; }, cap: function (n) { CAP = n; } };
  tell('Newt met ses roulettes…'); F.src = '/duo?t=1';
  var ld = setInterval(function () {
    if (!(F.contentWindow && F.contentWindow.READY)) return; clearInterval(ld); tell(''); cs = N().cities(); var o = null; try { o = JSON.parse(sessionStorage.getItem('newt-tour')); } catch (e) { }
    if (o && o.pl && o.pl.length) { S = o; all.forEach(enroll); if (live0(o.ph)) return turn(); if (o.ph === 'end') return podium(); } S.ph = 'lobby'; ui();
  }, 200);
  function live0(p) { return p === 'turn' || p === 'count' || p === 'play'; }
  open();
})();
