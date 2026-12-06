(function () {
  'use strict';
  var D = window.DASH_DATA;
  var $ = function (id) { return document.getElementById(id); };
  var state = { q: '', sub: null };

  // localStorage puo' lanciare (finestra privata, dati del sito bloccati): mai fatale.
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignora */ } }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  // ---- tema -------------------------------------------------------------
  function systemDark() { return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches; }
  function applyTheme(t) {
    if (t) document.documentElement.setAttribute('data-theme', t);
    else document.documentElement.removeAttribute('data-theme');
    var dark = t ? t === 'dark' : systemDark();
    $('theme').textContent = dark ? 'Chiaro' : 'Scuro';
  }
  var theme = load('dash-theme');
  if (theme !== 'light' && theme !== 'dark') theme = null;
  applyTheme(theme);
  $('theme').addEventListener('click', function () {
    var dark = theme ? theme === 'dark' : systemDark();
    theme = dark ? 'light' : 'dark';
    save('dash-theme', theme);
    applyTheme(theme);
  });

  // ---- filtro -----------------------------------------------------------
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function matches(a) {
    if (state.sub && a.sub !== state.sub) return false;
    if (!state.q) return true;
    var hay = norm(a.name + ' ' + a.description + ' ' + a.sub);
    return state.q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
  }

  function subs() {
    var seen = {}, out = [];
    D.apps.forEach(function (a) { if (!seen[a.sub]) { seen[a.sub] = 1; out.push(a.sub); } });
    // 'Altro' sempre ultimo, il resto in ordine alfabetico
    return out.filter(function (s) { return s !== 'Altro'; }).sort().concat(seen.Altro ? ['Altro'] : []);
  }

  function renderChips() {
    var box = $('chips');
    box.textContent = '';
    var items = [[null, 'Tutte', D.apps.length]].concat(subs().map(function (s) {
      return [s, s, D.apps.filter(function (a) { return a.sub === s; }).length];
    }));
    items.forEach(function (it) {
      var b = el('button', 'chip');
      b.type = 'button';
      b.setAttribute('aria-pressed', String(state.sub === it[0]));
      b.appendChild(document.createTextNode(it[1] + ' '));
      b.appendChild(el('small', '', '(' + it[2] + ')'));
      b.addEventListener('click', function () {
        state.sub = state.sub === it[0] ? null : it[0];
        renderChips(); renderList();
      });
      box.appendChild(b);
    });
  }

  function copy(url, btn) {
    var done = function (ok) {
      btn.textContent = ok ? '✓' : '!';
      btn.setAttribute('aria-label', ok ? 'Link copiato' : 'Copia non riuscita');
      setTimeout(function () { btn.textContent = '⧉'; btn.setAttribute('aria-label', 'Copia link'); }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { done(true); }, function () { done(false); });
    } else done(false);
  }

  function card(a) {
    var c = el('div', 'card');
    c.style.setProperty('--h', String(D.hue[a.sub] != null ? D.hue[a.sub] : 230));
    var link = el('a');
    link.href = a.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    link.appendChild(el('span', 'name', a.name));
    link.appendChild(el('span', 'desc', a.description));
    link.appendChild(el('span', 'tag', a.sub));
    var cb = el('button', 'copy', '⧉');
    cb.type = 'button'; cb.title = 'Copia link'; cb.setAttribute('aria-label', 'Copia link');
    cb.addEventListener('click', function () { copy(a.url, cb); });
    c.appendChild(link); c.appendChild(cb);
    return c;
  }

  function renderList() {
    var list = $('list');
    list.textContent = '';
    var total = 0;
    D.cats.forEach(function (cat) {
      var apps = D.apps.filter(function (a) { return a.cat === cat && matches(a); });
      if (!apps.length) return;
      total += apps.length;
      var sec = el('section');
      var h = el('h2', '', cat.toUpperCase() + ' ');
      h.appendChild(el('span', '', '(' + apps.length + ')'));
      sec.appendChild(h);
      var g = el('div', 'grid');
      apps.forEach(function (a) { g.appendChild(card(a)); });
      sec.appendChild(g);
      list.appendChild(sec);
    });
    if (!total) list.appendChild(el('p', 'empty', state.q ? 'Nessuna app trovata per "' + state.q + '"' : 'Nessuna app in questa area'));
    $('hint').textContent = (state.q || state.sub) ? total + ' su ' + D.apps.length + ' app' : '';
  }

  $('q').addEventListener('input', function (e) { state.q = norm(e.target.value.trim()); renderList(); });
  $('foot').textContent = D.apps.length + ' applicazioni';

  // ---- installazione ----------------------------------------------------
  var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferred = e;
    if (!standalone) $('install').hidden = false;
  });
  window.addEventListener('appinstalled', function () { $('install').hidden = true; deferred = null; });
  $('install').addEventListener('click', function () {
    if (!deferred) return;
    deferred.prompt();
    deferred.userChoice.then(function () { deferred = null; $('install').hidden = true; });
  });
  if (!standalone && /iphone|ipad|ipod/i.test(navigator.userAgent)) $('ios').hidden = false;

  renderChips();
  renderList();
})();
