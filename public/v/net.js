// Classement en ligne
(function () {
  if (window.NEWT_DUO) return;
  var $ = function (i) { return document.getElementById(i); }, isTv = /^\/tv\/?$/.test(location.pathname), me = '', tok = '', last = null, rank = '', busy = false;
  var CITY = { bretagne: 'Bretagne', paris: 'Paris', tokyo: 'Tokyo', ny: 'New York', sf: 'San Francisco', lisboa: 'Lisbonne', roma: 'Rome', jour: 'Défi du jour' };
  if (!isTv) try { me = localStorage.getItem('newt-nom') || ''; } catch (e) { }
  function day() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function nb(n) { return n.toLocaleString('fr-FR'); }
  function list(box, l, mark) { box.textContent = ''; var o = el('ol', 'tops'); l.forEach(function (e, i) { var li = el('li', mark && e.n.toLowerCase() === mark.toLowerCase() ? 'me' : ''); li.appendChild(el('i', '', i + 1)); li.appendChild(el('span', '', e.n)); li.appendChild(el('b', '', nb(e.s))); o.appendChild(li); }); box.appendChild(o); }
  // ---- fin de partie
  var over = document.querySelector('#over .panel'), box = el('div'); box.id = 'lb'; over.insertBefore(box, $('re'));
  function form() {
    box.textContent = ''; if (isTv) { box.appendChild(el('p', 'res', last && last.rec ? 'Nouveau record ! Signe-le sur le téléphone' : 'Entre ton pseudo sur le téléphone pour le classement')); return; }
    var f = el('form', 'nom'), i = el('input'), b = el('button', '', 'Inscrire'); i.maxLength = 12; i.placeholder = 'Ton pseudo'; i.setAttribute('aria-label', 'Ton pseudo'); i.autocomplete = 'nickname';
    i.value = me; i.addEventListener('keydown', function (e) { e.stopPropagation(); }); i.addEventListener('touchmove', function (e) { e.stopPropagation(); });
    f.appendChild(i); f.appendChild(b); f.onsubmit = function (e) { e.preventDefault(); name(i.value); }; box.appendChild(f);
  }
  function name(v) { v = String(v || '').replace(/\s+/g, ' ').trim().slice(0, 12); if (!v) return; me = v; if (!isTv) try { localStorage.setItem('newt-nom', v); } catch (e) { } if (last) { if (last.rec) { last.rec = false; if (NEWT.sign) NEWT.sign(v); } send(); } }
  function L0() { return last && last.rec; }
  function send() {
    if (busy || !last) return; if (!me || L0()) return form(); if (!last.k) { box.textContent = ''; return; }
    var L = last, todo = [L.city]; if (L.dj) todo.push('jour'); busy = true;
    fetch('/api/score', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ k: L.k, n: me, c: L.dj ? 'jour' : L.city, d: L.d, s: L.sco, m: L.dist }) })
      .then(function (r) { return r.ok ? r.json() : null; }).then(function (o) {
        busy = false; if (last !== L) return; last = null; if (!o) { box.textContent = ''; return; }
        rank = (o.rank ? (o.rank === 1 ? '1er' : o.rank + 'e') + ' ' : 'Hors du top 100 ') + (L.dj ? 'du défi du jour' : (L.city === 'bretagne' ? 'en ' : 'à ') + CITY[L.city]); list(box, o.l, me); box.insertBefore(el('p', 'res', me + ' : ' + rank), box.firstChild);
      }).catch(function () { busy = false; box.textContent = ''; box.appendChild(el('p', 'res', 'Classement injoignable pour le moment')); });
  }
  addEventListener('newt-start', function () { if (last && me && !busy) { last.rec = false; send(); } tok = ''; last = null; rank = ''; box.textContent = ''; fetch('/api/run').then(function (r) { return r.json(); }).then(function (o) { tok = o.k; }).catch(function () { }); });
  addEventListener('newt-over', function (e) { var d = e.detail; if (d.sco < 300) return; last = { k: tok, city: d.city, sco: d.sco, dist: d.dist, dj: d.dj, d: day(), rec: d.rec }; send(); });
  // ---- page des scores
  var pg = el('div', 'scr off'); pg.id = 'tops'; pg.innerHTML = '<div class="shd"><button id="tpx" aria-label="Retour au menu"><svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><span class="ttl">Classement</span></div><div class="panel"><div id="tpl"></div><div class="cities" id="tpc"></div></div>'; $('menu').parentNode.insertBefore(pg, $('over'));
  Object.keys(CITY).forEach(function (c) { var b = el('button', '', CITY[c]); b.dataset.c = c; b.onclick = function () { top(c); }; $('tpc').appendChild(b); });
  function top(c) {
    [].forEach.call($('tpc').children, function (b) { b.setAttribute('aria-pressed', b.dataset.c === c); }); var t = $('tpl');
    fetch('/api/top?c=' + c + '&d=' + day()).then(function (r) { return r.json(); }).then(function (o) { if (o.l && o.l.length) list(t, o.l, me); else { t.textContent = ''; t.appendChild(el('p', 'res', 'Personne pour l’instant. La première place est à prendre !')); } }).catch(function () { t.textContent = ''; t.appendChild(el('p', 'res', 'Classement injoignable pour le moment')); });
  }
  function open(v) { pg.classList.toggle('off', !v); $('menu').classList.toggle('off', v); if (v) { top(NEWT.get().city); $('tpx').focus({ preventScroll: true }); } }
  $('tpx').onclick = function () { open(false); };
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pg.classList.contains('off')) open(false); });
  addEventListener('newt-start', function () { pg.classList.add('off'); });
  window.NET = { name: name, drop: function () { me = ''; }, open: open, get: function () { return { ask: !!last && (!me || !!last.rec) && !busy, rec: !!last && !!last.rec, rk: rank }; } };
})();
