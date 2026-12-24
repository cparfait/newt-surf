// Duel à deux sur la télé : deux moitiés d'écran, un seul salon, un téléphone chacun
(function () {
  var $ = function (i) { return document.getElementById(i); }, NM = ['Newt', 'Moka'], F = [$('f1'), $('f2')], ws, room = '', key = '', back = 700;
  var ph = 'load', slot = [0, 0], rdy = [false, false], keys = false, wins = [0, 0], out = null, city = 'bretagne', all = [], last = {}, names = {}, cT = 0;
  try { room = sessionStorage.getItem('newt-room') || ''; key = sessionStorage.getItem('newt-key') || ''; } catch (e) { }
  var N = function (i) { try { return F[i].contentWindow.NEWT; } catch (e) { return null; } };
  function show(i, v) { $(i).classList.toggle('gone', !v); }
  function tell(t) { $('link').textContent = t || ''; show('link', !!t); }
  function who(i) { return names[slot[i]] || NM[i]; }
  // chargement l'un après l'autre, plus doux pour la télé
  tell('Newt et Moka mettent leurs roulettes…');
  F[0].src = '/duo?p=1';
  var ld = setInterval(function () { if (!F[1].src && F[0].contentWindow && F[0].contentWindow.READY) F[1].src = '/duo?p=2'; if (F[1].src && F[1].contentWindow && F[1].contentWindow.READY) { clearInterval(ld); tell(''); ph = 'lobby'; ui(); } }, 250);
  function both(f) { for (var i = 0; i < 2; i++) if (N(i)) f(N(i), i); }
  function ui() {
    var lob = ph === 'lobby' || ph === 'end'; show('mid', ph === 'lobby' && !(rdy[0] && rdy[1]));
    for (var i = 0; i < 2; i++) { var t = $('t' + (i + 1)); t.classList.toggle('ok', rdy[i]); show('t' + (i + 1), lob); show('r' + (i + 1), ph === 'end' || (ph === 'play' && N(i) && N(i).get().st === 'over')); t.textContent = !slot[i] && !keys ? NM[i] + ' attend son joueur' : rdy[i] ? who(i) + ' est prêt' : who(i) + ' : appuie sur Prêt'; }
    $('mp').textContent = slot[0] && slot[1] ? 'Appuyez tous les deux sur Prêt' : 'Chacun scanne avec son téléphone. Au clavier : barre d’espace.'; snap();
  }
  function seat(id) { if (slot.indexOf(id) >= 0) return; var i = !slot[0] ? 0 : !slot[1] ? 1 : -1; if (i >= 0) { slot[i] = id; rdy[i] = false; } }
  function setCity(c) { if (!N(0) || !N(0).cities().some(function (x) { return x[0] === c; })) return; city = c; if (ph === 'end') { ph = 'lobby'; rdy = [false, false]; } both(function (n) { n.choose(c); }); ui(); }
  function count() {
    if (ph === 'count') return; ph = 'count'; ui(); var k = 3, seed = Math.floor(Math.random() * 1e9); both(function (n, i) { F[i].contentWindow.NEWT_SEED = seed; n.audio(); if (n.get().st !== 'menu') n.menu(); });
    show('cnt', true); $('cnt').textContent = k; cT = setInterval(function () { k--; if (k > 0) { $('cnt').textContent = k; return; } clearInterval(cT); show('cnt', false); rdy = [false, false]; ph = 'play'; out = null; both(function (n) { n.start(); }); ui(); }, 850);
  }
  function lobby() { clearInterval(cT); show('cnt', false); ph = 'lobby'; rdy = [false, false]; both(function (n) { n.menu(); }); ui(); }
  function pause(v) { both(function (n) { var g = n.get(); if (g.st === 'play' && g.p !== v) n.pause(v); }); }
  function act(m) {
    var i = slot.indexOf(m.id); if (m.a === 'name') { names[m.id] = String(m.v || '').slice(0, 12); return ui(); }
    if (m.a === 'solo') { location.href = '/tv'; return; } if (i < 0 || ph === 'load') return;
    if (/^[lrud]$/.test(m.a)) { if (ph === 'play') N(i).act(m.a); return; }
    if (m.a === 'pause' && ph === 'play') { var p = N(0).get().p || N(1).get().p; pause(!p); return snap(); }
    if (ph !== 'lobby' && ph !== 'end') return;
    if (m.a === 'city') setCity(m.v); else if (m.a === 'menu') lobby();
    else if (m.a === 'go') { rdy[i] = !rdy[i]; ui(); if (rdy[0] && rdy[1]) count(); }
  }
  function finish() {
    var a = N(0).get(), b = N(1).get(); ph = 'end'; rdy = [false, false]; out = a.sco === b.sco ? -1 : a.sco > b.sco ? 0 : 1; if (out >= 0) wins[out]++;
    [a, b].forEach(function (g, i) { var r = $('r' + (i + 1)); r.textContent = out < 0 ? 'Égalité !' : out === i ? 'Gagné !' : 'Perdu…'; var s = document.createElement('small'); s.textContent = g.sco.toLocaleString('fr-FR') + ' points · ' + wins[i] + ' victoire' + (wins[i] > 1 ? 's' : ''); r.appendChild(s); }); ui();
  }
  function snap() {
    if (!ws || ws.readyState !== 1 || !N(0) || !N(1)) return;
    all.forEach(function (id) {
      var i = slot.indexOf(id), j = i < 0 ? 0 : i, g = N(j).get(), o = N(1 - j).get(), st = ph === 'play' ? (g.st === 'menu' ? 'play' : g.st) : ph === 'end' ? 'over' : 'menu';
      var m = { t: 's', to: id, st: st, city: city, sco: g.sco, nb: g.nb, dist: g.dist, lives: g.lives, m: g.m, mi: g.mi, p: g.p, big: g.big, ot: '', cs: N(0).cities(), drv: i < 0 ? slot[0] || -1 : id,
        duel: { me: i, nm: NM[j], ph: ph, rdy: rdy[j], or: rdy[1 - j], ok: !!(slot[0] && slot[1]) || keys, on: who(1 - j), os: o.sco, oe: o.st === 'over' } };
      if (st === 'over') m.ot = ph === 'end' ? (out < 0 ? 'Égalité avec ' + who(1 - j) : out === j ? 'Gagné contre ' + who(1 - j) + ' !' : who(1 - j) + ' l’emporte cette fois') : who(1 - j) + ' roule encore…';
      var s = JSON.stringify(m); if (last[id] !== s) { last[id] = s; ws.send(s); }
    });
  }
  function open() {
    ws = new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws?r=tv&room=' + room + '&key=' + key);
    ws.onmessage = function (e) {
      var m = JSON.parse(e.data);
      if (m.t === 'room') { room = m.code; key = m.key; back = 700; last = {}; try { sessionStorage.setItem('newt-room', room); sessionStorage.setItem('newt-key', key); } catch (x) { }
        all = m.ids || []; slot = slot.map(function (s) { return all.indexOf(s) >= 0 ? s : 0; }); all.forEach(seat); var u = location.origin + '/m/' + room, q = qrcode(0, 'M'); q.addData(u); q.make(); $('qc').innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); $('code').textContent = room; if (ph !== 'load') tell(''); ui(); }
      else if (m.t === 'join') { if (all.indexOf(m.id) < 0) all.push(m.id); delete last[m.id]; seat(m.id); if (ph === 'play' && slot[0] && slot[1]) tell(''); ui(); }
      else if (m.t === 'left') { all = all.filter(function (x) { return x !== m.id; }); delete names[m.id]; var i = slot.indexOf(m.id); if (i >= 0) { slot[i] = 0; rdy[i] = false; if (ph === 'count') lobby(); if (ph === 'play' && N(i).get().st === 'play') { pause(true); tell(NM[i] + ' a perdu sa manette : rouvre la page sur le téléphone, puis touche pause'); } all.forEach(seat); } ui(); }
      else if (m.t === 'a') { if (m.a === 'pause') tell(''); act(m); }
    };
    ws.onclose = function () { if (ph === 'play') pause(true); tell('Connexion perdue, nouvel essai…'); setTimeout(open, back); back = Math.min(back * 1.6, 8000); };
  }
  // à deux sur un clavier : ZQSD (ou WASD) et flèches
  var K = { z: [0, 'u'], w: [0, 'u'], q: [0, 'l'], a: [0, 'l'], s: [0, 'd'], d: [0, 'r'], ArrowUp: [1, 'u'], ArrowLeft: [1, 'l'], ArrowDown: [1, 'd'], ArrowRight: [1, 'r'] };
  addEventListener('keydown', function (e) {
    both(function (n) { n.audio(); }); var k = K[e.key] || K[e.key.toLowerCase()]; if (ph === 'play' && k) { e.preventDefault(); if (!e.repeat) N(k[0]).act(k[1]); return; }
    if (e.key === 'p' && ph === 'play') return pause(!N(0).get().p && !N(1).get().p);
    if (e.key === ' ') { e.preventDefault(); if (ph === 'lobby' || ph === 'end') { keys = true; count(); } } if (e.key === 'Escape') { if (ph === 'end') lobby(); else if (ph === 'lobby') location.href = '/tv'; }
  });
  addEventListener('pointerdown', function () { both(function (n) { n.audio(); }); });
  setInterval(function () {
    if (ph === 'play') { var a = N(0).get(), b = N(1).get(); if (a.st === 'over' && b.st === 'over') return finish(); [a, b].forEach(function (g, i) { var r = $('r' + (i + 1)), o = g.st === 'over'; if (o && r.classList.contains('gone')) { r.textContent = g.sco.toLocaleString('fr-FR'); show('r' + (i + 1), true); } }); } snap();
  }, 120);
  if (navigator.wakeLock) { var wl = function () { if (!document.hidden) navigator.wakeLock.request('screen').catch(function () { }); }; wl(); document.addEventListener('visibilitychange', wl); }
  window.DUEL = { get: function () { return { ph: ph, slot: slot, rdy: rdy, out: out, wins: wins, g: [N(0) && N(0).get(), N(1) && N(1).get()] }; } };
  open();
})();
