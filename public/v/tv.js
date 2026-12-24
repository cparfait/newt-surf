(function () {
  var isTv = /^\/tv\/?$/.test(location.pathname), $ = function (i) { return document.getElementById(i); };
  if (window.NEWT_DUO) return;
  function row(l) { // boutons propres au site : classement, télé, duel
    var d = document.createElement('div'); d.className = 'duo web'; var b = document.createElement('button'); b.innerHTML = '<b>Classement</b>'; b.onclick = function () { NET.open(true); }; d.appendChild(b);
    var a = document.createElement('a'); a.href = l[0]; var t = document.createElement('b'); t.textContent = l[1]; a.appendChild(t); if (l[2]) { var m = document.createElement('small'); m.textContent = l[2]; a.appendChild(m); } d.appendChild(a); if (l[3]) { var c = document.createElement('a'); c.href = l[3]; c.style.gridColumn = '1 / -1'; c.innerHTML = '<b>Tournoi de 2 à 8 joueurs</b>'; d.appendChild(c); } document.querySelector('#menu .panel').insertBefore(d, document.querySelector('#menu .hint'));
  }
  if (!isTv) addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); if ($('inst')) return; var p = document.createElement('button'); p.id = 'inst'; p.textContent = 'Mettre Newt sur l’écran d’accueil';
    p.onclick = function () { e.prompt(); p.remove(); }; document.querySelector('#menu .panel').appendChild(p); document.querySelector('#menu .hint').remove();
  });
  if (!isTv) { row(matchMedia('(pointer:coarse)').matches ? ['/m', 'Jouer sur la télé', location.host + '/tv'] : ['/tv', 'Jouer sur la télé', location.host + '/tv']); return; }
  row(['/duel', 'Duel à deux', '', '/tournoi']);
  document.body.classList.add('tv');
  document.body.insertAdjacentHTML('beforeend', '<div id="qr" class="gone"><div id="qc"></div>Scanne pour jouer<b id="code"></b><small id="url"></small></div><div id="link" class="gone" role="status"></div>');
  var ws, room = '', key = '', pads = 0, drv = 0, last = '', auto = false, back = 700, hintT = 0, names = {};
  try { room = sessionStorage.getItem('newt-room') || ''; key = sessionStorage.getItem('newt-key') || ''; } catch (e) { }
  function tell(t, ms) { var l = $('link'); clearTimeout(hintT); if (!t) { l.classList.add('gone'); return; } l.textContent = t; l.classList.remove('gone'); if (ms) hintT = setTimeout(idle, ms); }
  // sans appui sur la télécommande, la plupart des navigateurs refusent le son
  function idle() { if (window.NEWT && !NEWT.sound) tell('Appuie sur OK sur la télécommande pour avoir le son'); else tell(''); }
  function qr() {
    var url = location.origin + '/m/' + room, q = qrcode(0, 'M'); q.addData(url); q.make();
    $('qc').innerHTML = q.createSvgTag({ cellSize: 4, margin: 8, scalable: true }); $('code').textContent = room; $('url').textContent = 'ou ' + location.host + '/m';
  }
  function show() { var g = window.NEWT && NEWT.get(); $('qr').classList.toggle('gone', !room || (pads > 0 && g && g.st !== 'menu')); }
  function snap(force) {
    if (!window.NEWT) return; var g = NEWT.get(); g.t = 's'; g.drv = drv; g.cs = NEWT.cities(); var n = window.NET ? NET.get() : {}; g.ask = n.ask; g.rk = n.rk; var j = JSON.stringify(g);
    if ((force || j !== last) && ws && ws.readyState === 1) { last = j; ws.send(j); } show();
  }
  function take(id) { drv = id; if (window.NET) { NET.drop(); if (names[id]) NET.name(names[id]); } }
  function act(m) {
    if (!window.NEWT) return;
    if (!drv && NEWT.get().st !== 'menu') { drv = m.id; if (m.a !== 'name' && names[drv] && window.NET) NET.name(names[drv]); }
    if (m.a === 'name') { names[m.id] = m.v; if (m.id === drv && window.NET) NET.name(m.v); return snap(); }
    if (!window.NEWT) return; var g = NEWT.get(), mine = !drv || drv === m.id;
    if (m.a === 'go') { if (g.st === 'play' && !mine) return; take(m.id); NEWT.start(); setTimeout(idle, 600); }
    else if (g.st === 'play' && !mine) return;
    else if (m.a === 'daily') { take(m.id); NEWT.daily(); setTimeout(idle, 600); }
    else if (m.a === 'duel') { location.href = '/duel'; return; }
    else if (m.a === 'tour') { location.href = '/tournoi'; return; }
    else if (m.a === 'shop') NEWT.shop(m.v);
    else if (m.a === 'tab' || m.a === 'pick' || m.a === 'buy') NEWT.shop(m.a, m.v);
    else if (m.a === 'menu') NEWT.menu();
    else if (m.a === 'city') { if (g.st !== 'play' && NEWT.cities().some(function (c) { return c[0] === m.v; })) NEWT.choose(m.v); }
    else if (m.a === 'pause') NEWT.pause();
    else if (/^[lrud]$/.test(m.a)) NEWT.act(m.a);
    snap();
  }
  function halt() { if (window.NEWT && NEWT.get().st === 'play') { if (!NEWT.get().p) NEWT.pause(true); auto = true; } }
  function open() {
    ws = new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws?r=tv&room=' + room + '&key=' + key);
    ws.onmessage = function (e) {
      var m = JSON.parse(e.data);
      if (m.t === 'room') { room = m.code; key = m.key; pads = m.n; back = 700; try { sessionStorage.setItem('newt-room', room); sessionStorage.setItem('newt-key', key); } catch (x) { } qr(); if (drv && (m.ids || []).indexOf(drv) < 0) { drv = 0; halt(); } snap(true); idle(); }
      else if (m.t === 'join') { pads = m.n; snap(true); tell(auto ? 'Manette connectée : touche pause pour reprendre' : 'Manette connectée', auto ? 0 : 2500); }
      else if (m.t === 'left') { pads = m.n; if (m.id === drv) { drv = 0; if (NEWT.get().st === 'play') { if (!NEWT.get().p) NEWT.pause(true); auto = true; tell('Manette déconnectée : rouvre la page sur le téléphone'); } } snap(true); }
      else if (m.t === 'a') act(m);
      else if (m.t === 'full') tell('Trop de parties en cours, réessaie dans un instant');
    };
    ws.onclose = function () { if (drv) halt(); tell('Connexion perdue, nouvel essai…'); setTimeout(open, back); back = Math.min(back * 1.6, 8000); };
  }
  function wake() { if (window.NEWT) NEWT.audio(); setTimeout(idle, 250); }
  addEventListener('keydown', wake, true); addEventListener('pointerdown', wake, true);
  addEventListener('keydown', function (e) { // télécommande : flèches pour naviguer dans les menus
    if (!window.NEWT || NEWT.get().st === 'play' || !/^Arrow/.test(e.key) || e.target.type === 'range') return;
    var b = [].slice.call(document.querySelectorAll(NEWT.get().st === 'over' ? '#over button' : '.scr:not(.off) button,.scr:not(.off) a')), i = b.indexOf(document.activeElement);
    e.preventDefault(); b[i < 0 ? b.length - 1 : (i + (/Right|Down/.test(e.key) ? 1 : b.length - 1)) % b.length].focus();
  });
  setInterval(function () { if (!window.NEWT) return; var g = NEWT.get(); if (auto && !g.p) { auto = false; idle(); } snap(); }, 120);
  if (navigator.wakeLock) { var wl = function () { if (!document.hidden) navigator.wakeLock.request('screen').catch(function () { }); }; wl(); document.addEventListener('visibilitychange', wl); }
  open();
})();
