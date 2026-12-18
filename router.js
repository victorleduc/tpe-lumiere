(function () {
  var routes = null;
  var cache = {};

  window.hideShow = function (id_div) {
    var el = document.getElementById(id_div);
    var img = document.getElementById('image' + id_div);
    if (!el) return;
    if (el.style.display === 'block') {
      el.style.display = 'none';
      if (img) img.src = '/images/arrow-down.png';
    } else {
      el.style.display = 'block';
      if (img) img.src = '/images/arrow-up.png';
    }
  };

  function normalizePath(p) {
    if (!p || p === '/index.html' || p === '/index-2.html') return '/';
    if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
    if (p.endsWith('.html') && !p.startsWith('/pages/')) p = p.slice(0, -5);
    return p || '/';
  }

  function syncMenu(path) {
    var nav = document.getElementById('navigation');
    if (!nav) return;
    var section = '';
    var parts = path.split('/').filter(Boolean);
    if (parts.length >= 2) section = parts[0];

    var toggles = nav.querySelectorAll('li.toggleSubMenu');
    for (var i = 0; i < toggles.length; i++) {
      var li = toggles[i];
      var sub = li.querySelector('ul.subMenu');
      var sec = li.getAttribute('data-section') || '';
      if (section && sec === section) {
        li.classList.add('open');
        if (sub) sub.style.display = 'block';
      } else {
        li.classList.remove('open');
        if (sub) sub.style.display = 'none';
      }
    }

    var links = nav.querySelectorAll('a[href]');
    for (var j = 0; j < links.length; j++) {
      var a = links[j];
      var href = a.getAttribute('href');
      if (href && normalizePath(href) === path) {
        a.style.textDecoration = 'underline';
      } else {
        a.style.textDecoration = '';
      }
    }
  }

  function loadRoutes() {
    if (routes) return Promise.resolve(routes);
    return fetch('/routes.json')
      .then(function (r) { return r.json(); })
      .then(function (data) {
        routes = data;
        return routes;
      });
  }

  function fetchFragment(file) {
    if (cache[file]) return Promise.resolve(cache[file]);
    return fetch(file)
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      })
      .then(function (html) {
        cache[file] = html;
        return html;
      });
  }

  function pauseVideosInRight() {
    var right = document.getElementById('right');
    if (!right) return;
    var vids = right.querySelectorAll('video');
    for (var i = 0; i < vids.length; i++) {
      try { vids[i].pause(); } catch (e) {}
    }
  }

  function scrollToTarget(hash) {
    if (hash && hash.length > 1) {
      var target = document.getElementById(hash.slice(1)) || document.querySelector('a[name="' + hash.slice(1) + '"]');
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }

  function navigate(urlStr, push) {
    var u;
    try { u = new URL(urlStr, window.location.origin); } catch (e) { return false; }
    if (u.origin !== window.location.origin) return false;

    var cleanPath = normalizePath(u.pathname);
    return loadRoutes().then(function (map) {
      var info = map[cleanPath];
      if (!info) {
        window.location.href = u.href;
        return;
      }
      var right = document.getElementById('right');
      if (!right) return;

      return fetchFragment(info.file).then(function (html) {
        pauseVideosInRight();
        right.setAttribute('data-section', info.section || '');
        right.innerHTML = html;
        document.title = info.title;
        if (push) {
          history.pushState({ path: cleanPath }, '', cleanPath + (u.hash || ''));
        }
        syncMenu(cleanPath);
        if (window.initFlvPlayers) {
          window.initFlvPlayers();
        }
        scrollToTarget(u.hash);
      });
    }).catch(function () {
      window.location.href = u.href;
    });
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var el = e.target;
    while (el && el.tagName !== 'A' && el.tagName !== 'AREA') {
      el = el.parentElement;
    }
    if (!el) return;
    var href = el.getAttribute('href');
    if (!href || href === '' || href.startsWith('#') || href.startsWith('javascript:') || href.startsWith('mailto:')) return;
    if (el.getAttribute('target') === '_blank') return;
    var u;
    try { u = new URL(href, window.location.href); } catch (err) { return; }
    if (u.origin !== window.location.origin) return;
    if (/\.(mp3|mp4|flv|swf|png|jpe?g|gif|ico|woff2|xml|txt|css|js)$/i.test(u.pathname)) return;
    e.preventDefault();
    if (normalizePath(u.pathname) === normalizePath(window.location.pathname)) {
      if (u.hash) scrollToTarget(u.hash);
      return;
    }
    navigate(u.href, true);
  });

  window.addEventListener('popstate', function () {
    navigate(window.location.href, false);
  });

  function onReady() {
    var cur = normalizePath(window.location.pathname);
    syncMenu(cur);
    loadRoutes();
  }

  if (window.jQuery) {
    window.jQuery(document).ready(onReady);
  } else if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady);
  } else {
    onReady();
  }
})();
