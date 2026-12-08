/* Drontec – comportamiento del sitio: tema claro/oscuro, menú en celular y video */
(function () {
  var root = document.documentElement;

  function setTheme(t) {
    root.setAttribute('data-theme', t);
    try { localStorage.setItem('drontec-theme', t); } catch (e) {}
  }
  document.addEventListener('click', function (ev) {
    var tgl = ev.target.closest('[data-toggle-theme]');
    if (tgl) {
      setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
      return;
    }
    if (ev.target.closest('[data-open-menu]')) { document.body.classList.add('menu-open'); return; }
    if (ev.target.closest('[data-close-menu]')) { document.body.classList.remove('menu-open'); return; }
    var link = ev.target.closest('.menu a');
    if (link) document.body.classList.remove('menu-open');
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') document.body.classList.remove('menu-open');
  });

  /* Tarjeta de resumen: aparece al abrir un grupo del menú (Marco Teórico, Análisis Estructurado, Orientado a Objetos). */
  var ICONS = {};
  function openCard(sum) {
    var $ = function (id) { return document.getElementById(id); };
    $('pvTitle').textContent = sum.getAttribute('data-title');
    $('pvSub').textContent = sum.getAttribute('data-sub');
    $('pvDesc').textContent = sum.getAttribute('data-desc');
    $('pvGo').setAttribute('href', sum.getAttribute('data-href'));
    var chips = $('pvChips'); chips.innerHTML = '';
    (sum.getAttribute('data-chips') || '').split('|').forEach(function (c) {
      if (!c) return; var s = document.createElement('span'); s.textContent = c; chips.appendChild(s);
    });
    var ic = $('pvIco'); ic.className = 'ico ' + sum.getAttribute('data-ico');
    var svg = sum.querySelector('.ico svg'); ic.innerHTML = svg ? svg.outerHTML : '';
    document.body.classList.add('pv-open');
  }
  document.addEventListener('click', function (ev) {
    var sum = ev.target.closest('.menu summary[data-title]');
    if (sum && !sum.parentNode.open) { openCard(sum); }
    if (ev.target.closest('[data-close-card]') || ev.target.closest('#pvGo')) { document.body.classList.remove('pv-open'); }
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') document.body.classList.remove('pv-open');
  });
  /* Al entrar con #sección, abrir el botón de detalle si el ancla está dentro de uno. */
  function openFor(hash) {
    if (!hash) return; var el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!el) return; var d = el.closest('details.more'); if (d) d.open = true;
  }
  window.addEventListener('hashchange', function () { openFor(location.hash); });

  /* Portada: el dron sigue suavemente al puntero (solo con mouse y sin "reducir movimiento"). */
  var scn = document.getElementById('scene');
  if (scn && window.matchMedia && !matchMedia('(prefers-reduced-motion: reduce)').matches && matchMedia('(hover: hover)').matches) {
    var hero = scn.closest('.hero') || scn;
    hero.addEventListener('mousemove', function (ev) {
      var r = hero.getBoundingClientRect();
      scn.style.setProperty('--px', ((ev.clientX - r.left) / r.width - 0.5).toFixed(3));
      scn.style.setProperty('--py', ((ev.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    hero.addEventListener('mouseleave', function () { scn.style.setProperty('--px', 0); scn.style.setProperty('--py', 0); });
  }

  /* Videos: cada caja con data-youtube="enlace" incrusta su reproductor y activa su botón "Abrir en YouTube". */
  document.querySelectorAll('[data-youtube]').forEach(function (box) {
    var url = (box.getAttribute('data-youtube') || '').trim();
    var m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
    if (!m) return;
    box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + m[1] +
      '?rel=0" title="Video del proyecto Drontec" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
    var key = box.getAttribute('data-video');
    var btn = key && document.querySelector('[data-yt-link="' + key + '"]');
    if (btn) { btn.href = 'https://youtu.be/' + m[1]; btn.hidden = false; }
  });
})();

/* Resaltar el cuadro de la sección a la que se llega y poner en negrilla su enlace del menú */
(function () {
  function mark() {
    var id = decodeURIComponent((location.hash || '').slice(1));
    document.querySelectorAll('.doc>article.blk.hit').forEach(function (b) { b.classList.remove('hit'); });
    document.querySelectorAll('.menu .sub a.on').forEach(function (a) { a.classList.remove('on'); });
    if (!id) return;
    var el = document.getElementById(id); if (!el) return;
    var blk = el.closest('.doc>article.blk'); if (blk) blk.classList.add('hit');
    var page = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.menu .sub a').forEach(function (a) {
      if (a.getAttribute('href') === page + '#' + id) {
        a.classList.add('on');
        var g = a.closest('details'); while (g) { g.open = true; g = g.parentElement && g.parentElement.closest('details'); }
      }
    });
  }
  window.addEventListener('hashchange', mark);
  document.addEventListener('click', function (ev) { if (ev.target.closest('.menu .sub a')) setTimeout(mark, 30); });
  mark();
})();

/* Videos del sitio: vienen en partes de 3,5 MB (límite de subida) y aquí se vuelven a unir */
document.querySelectorAll('.videobox video[data-parts]').forEach(function (v) {
  var box = v.closest('.videobox'), name = v.getAttribute('data-name'), n = +v.getAttribute('data-parts');
  var pct = box.querySelector('.vload b'), loaded = 0, parts = new Array(n);
  function fail() { box.classList.add('novid'); }
  function part(i) {
    var url = 'videos/' + name + '.part' + (i < 10 ? '0' : '') + i;
    return fetch(url).then(function (r) { if (!r.ok) throw new Error(url); return r.arrayBuffer(); })
      .then(function (b) { parts[i] = b; loaded++; if (pct) pct.textContent = Math.round(loaded * 100 / n) + '%'; });
  }
  var jobs = []; for (var i = 0; i < n; i++) jobs.push(part(i));
  Promise.all(jobs).then(function () {
    var url = URL.createObjectURL(new Blob(parts, { type: 'video/mp4' }));
    v.src = url; box.classList.add('ready');
    var dl = document.querySelector('[data-dl="' + name + '"]'); if (dl) { dl.href = url; dl.hidden = false; }
  }).catch(fail);
});
