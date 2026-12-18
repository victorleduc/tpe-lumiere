(function () {
  var css = [
    '.dew-root{position:relative;width:240px;height:200px;background:transparent;font-family:Arial,Helvetica,sans-serif;user-select:none;-webkit-user-select:none;box-sizing:border-box;text-align:left;line-height:normal;}',
    '.dew-root *{box-sizing:border-box;}',
    '.dew-btn{position:absolute;top:2px;width:16px;height:16px;border:0;padding:0;margin:0;border-radius:3px;cursor:pointer;display:flex;align-items:center;justify-content:center;outline:none;}',
    '.dew-play{left:4px;background:linear-gradient(135deg,#7cc038 0%,#aae16f 100%);}',
    '.dew-play.is-inactive{background:#d5d5d5;cursor:default;}',
    '.dew-pause{left:24px;background:#d5d5d5;cursor:default;}',
    '.dew-pause.is-active{background:linear-gradient(135deg,#c2af2b 0%,#e6df55 100%);cursor:pointer;}',
    '.dew-stop{left:44px;background:linear-gradient(135deg,#969696 0%,#b5b5b5 100%);cursor:default;}',
    '.dew-stop.is-active{background:linear-gradient(135deg,#de6612 0%,#f1a63e 100%);cursor:pointer;}',
    '.dew-bar{position:absolute;left:63px;top:2px;width:134px;height:16px;border-radius:3px;background:#eaeaea;overflow:hidden;cursor:pointer;}',
    '.dew-prog{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#9ad858 0%,#aae16f 100%);border-radius:3px 0 0 3px;pointer-events:none;}',
    '.dew-time{position:relative;z-index:1;width:100%;height:16px;line-height:16px;font-size:11px;color:#ffffff;text-align:center;pointer-events:none;letter-spacing:0.2px;}',
    '.dew-vol{position:absolute;left:201px;top:2px;width:35px;height:16px;border-radius:3px;background:#f4f4f4;cursor:pointer;display:flex;align-items:center;justify-content:center;}',
    '.dew-list-outer{position:absolute;left:4px;top:21px;width:233px;height:175px;border-radius:4px;background:#f4f4f4;}',
    '.dew-list-inner{position:absolute;left:3px;top:3px;width:213px;height:169px;background:#ffffff;border-radius:2px;padding:1px;overflow:hidden;}',
    '.dew-track{height:16px;line-height:16px;margin-bottom:2px;padding:0 5px;border-radius:3px;background:#eaeaea;color:#666666;font-size:11px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
    '.dew-track:hover{background:#f4f4f4;color:#888888;}',
    '.dew-track.is-active{background:#aae16f;color:#555555;}',
    '.dew-track.is-active:hover{background:#aae16f;color:#555555;}',
    '.dew-scroll{position:absolute;right:4px;top:3px;width:9px;height:169px;border-radius:4px;background:#999999;border:1px solid #7c7c7c;}',
    '.dew-scroll-thumb{position:absolute;left:0;top:0;width:7px;height:17px;border-radius:3px;background:#ffffff;}'
  ].join('');

  function injectCss() {
    if (document.getElementById('dewplayer-html5-css')) return;
    var s = document.createElement('style');
    s.id = 'dewplayer-html5-css';
    s.textContent = css;
    document.head.appendChild(s);
  }

  function fmt(sec) {
    if (!isFinite(sec) || sec < 0) return '0:00';
    var s = Math.floor(sec);
    var m = Math.floor(s / 60);
    s = s % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function initPlayer(container) {
    injectCss();
    var xmlUrl = container.getAttribute('data-xml') || 'playlist.xml';
    var autostart = container.getAttribute('data-autostart') === '1';
    var autoreplay = container.getAttribute('data-autoreplay') !== 'false';
    var showtime = container.getAttribute('data-showtime') !== 'false';

    container.classList.add('dew-root');
    container.innerHTML =
      '<button type="button" class="dew-btn dew-play" title="Lecture" aria-label="Lecture">' +
        '<svg width="16" height="16" viewBox="0 0 16 16"><polygon points="5,4 5,12 12,8" fill="#fff"/></svg>' +
      '</button>' +
      '<button type="button" class="dew-btn dew-pause" title="Pause" aria-label="Pause">' +
        '<svg width="16" height="16" viewBox="0 0 16 16"><rect x="5" y="4" width="2.2" height="8" fill="#fff"/><rect x="8.8" y="4" width="2.2" height="8" fill="#fff"/></svg>' +
      '</button>' +
      '<button type="button" class="dew-btn dew-stop" title="Stop" aria-label="Stop">' +
        '<svg width="16" height="16" viewBox="0 0 16 16"><rect x="5" y="5" width="6" height="6" fill="#fff"/></svg>' +
      '</button>' +
      '<div class="dew-bar" title="Progression"><div class="dew-prog"></div><div class="dew-time"></div></div>' +
      '<div class="dew-vol" title="Volume">' +
        '<svg width="31" height="14" viewBox="0 0 31 14" class="dew-vol-svg">' +
          '<path d="M2,4.5 Q4,7 2,9.5" fill="none" stroke="#8cc540" stroke-width="1.6" stroke-linecap="round"/>' +
          '<path d="M6.5,3.8 Q9,7 6.5,10.2" fill="none" stroke="#8cc540" stroke-width="1.7" stroke-linecap="round"/>' +
          '<path d="M11,3.2 Q13.8,7 11,10.8" fill="none" stroke="#8cc540" stroke-width="1.8" stroke-linecap="round"/>' +
          '<path d="M15.8,2.6 Q19,7 15.8,11.4" fill="none" stroke="#8cc540" stroke-width="1.9" stroke-linecap="round"/>' +
          '<path d="M20.8,2 Q24.4,7 20.8,12" fill="none" stroke="#8cc540" stroke-width="2" stroke-linecap="round"/>' +
          '<path d="M26,1.4 Q30,7 26,12.6" fill="none" stroke="#8cc540" stroke-width="2.1" stroke-linecap="round"/>' +
        '</svg>' +
      '</div>' +
      '<div class="dew-list-outer">' +
        '<div class="dew-list-inner"></div>' +
        '<div class="dew-scroll"><div class="dew-scroll-thumb"></div></div>' +
      '</div>';

    var btnPlay = container.querySelector('.dew-play');
    var btnPause = container.querySelector('.dew-pause');
    var btnStop = container.querySelector('.dew-stop');
    var bar = container.querySelector('.dew-bar');
    var prog = container.querySelector('.dew-prog');
    var timeEl = container.querySelector('.dew-time');
    var volEl = container.querySelector('.dew-vol');
    var volArcs = container.querySelectorAll('.dew-vol-svg path');
    var listInner = container.querySelector('.dew-list-inner');

    var audio = new Audio();
    audio.preload = 'metadata';
    audio.volume = 1;

    var tracks = [];
    var currentIdx = -1;
    var state = 'stopped'; // 'stopped' | 'playing' | 'paused'
    var userActed = false;

    function updateUi() {
      var isPlaying = state === 'playing';
      var isPaused = state === 'paused';
      btnPlay.classList.toggle('is-inactive', isPlaying);
      btnPause.classList.toggle('is-active', isPlaying);
      btnStop.classList.toggle('is-active', isPlaying || isPaused);

      var rows = listInner.querySelectorAll('.dew-track');
      for (var i = 0; i < rows.length; i++) {
        rows[i].classList.toggle('is-active', (isPlaying || isPaused) && i === currentIdx);
      }

      if (state === 'stopped') {
        prog.style.width = '0%';
        timeEl.textContent = '';
      } else {
        var dur = audio.duration;
        var cur = audio.currentTime || 0;
        var pct = dur && isFinite(dur) ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;
        prog.style.width = pct.toFixed(2) + '%';
        if (showtime) {
          timeEl.textContent = fmt(cur) + ' | ' + (dur && isFinite(dur) ? fmt(dur) : '0:00');
        }
      }
    }

    function updateVolUi() {
      var activeCount = Math.round(audio.volume * 6);
      for (var i = 0; i < volArcs.length; i++) {
        volArcs[i].setAttribute('stroke', i < activeCount ? '#8cc540' : '#d4d4d4');
      }
    }

    function playTrack(idx, fromAuto) {
      if (!tracks.length) return;
      if (idx < 0 || idx >= tracks.length) idx = 0;
      if (currentIdx !== idx || !audio.src) {
        currentIdx = idx;
        audio.src = tracks[idx].location;
      }
      var p = audio.play();
      if (p && typeof p.then === 'function') {
        p.then(function () {
          state = 'playing';
          updateUi();
        }).catch(function () {
          if (fromAuto) {
            state = 'stopped';
            updateUi();
            armFirstInteraction();
          }
        });
      } else {
        state = 'playing';
        updateUi();
      }
    }

    function armFirstInteraction() {
      var handler = function () {
        document.removeEventListener('click', handler, true);
        document.removeEventListener('keydown', handler, true);
        if (!userActed && state === 'stopped' && tracks.length) {
          playTrack(0, false);
        }
      };
      document.addEventListener('click', handler, true);
      document.addEventListener('keydown', handler, true);
    }

    btnPlay.addEventListener('click', function () {
      userActed = true;
      if (state === 'playing') return;
      playTrack(currentIdx >= 0 ? currentIdx : 0, false);
    });

    btnPause.addEventListener('click', function () {
      userActed = true;
      if (state !== 'playing') return;
      audio.pause();
      state = 'paused';
      updateUi();
    });

    btnStop.addEventListener('click', function () {
      userActed = true;
      if (state === 'stopped') return;
      audio.pause();
      audio.currentTime = 0;
      state = 'stopped';
      updateUi();
    });

    bar.addEventListener('click', function (e) {
      userActed = true;
      if (!audio.duration || !isFinite(audio.duration)) return;
      var rect = bar.getBoundingClientRect();
      var ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      audio.currentTime = ratio * audio.duration;
      updateUi();
    });

    volEl.addEventListener('click', function (e) {
      var rect = volEl.getBoundingClientRect();
      var ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      var steps = ratio < 0.08 ? 0 : Math.ceil(ratio * 6);
      audio.volume = steps / 6;
      updateVolUi();
    });

    audio.addEventListener('timeupdate', updateUi);
    audio.addEventListener('loadedmetadata', updateUi);
    audio.addEventListener('ended', function () {
      if (currentIdx + 1 < tracks.length) {
        playTrack(currentIdx + 1, false);
      } else if (autoreplay) {
        playTrack(0, false);
      } else {
        state = 'stopped';
        updateUi();
      }
    });

    fetch(xmlUrl)
      .then(function (r) { return r.text(); })
      .then(function (txt) {
        var doc = new DOMParser().parseFromString(txt, 'application/xml');
        var nodes = doc.querySelectorAll('track');
        for (var i = 0; i < nodes.length; i++) {
          var loc = nodes[i].querySelector('location');
          var tit = nodes[i].querySelector('title');
          if (loc && loc.textContent) {
            tracks.push({
              location: (function(u){ return (u.indexOf('/') === 0 || /^https?:\/\//i.test(u)) ? u : '/' + u; })(loc.textContent.trim()),
              title: tit && tit.textContent ? tit.textContent.trim() : loc.textContent.trim()
            });
          }
        }
        listInner.innerHTML = '';
        tracks.forEach(function (t, i) {
          var row = document.createElement('div');
          row.className = 'dew-track';
          row.textContent = t.title;
          row.addEventListener('click', function () {
            userActed = true;
            playTrack(i, false);
          });
          listInner.appendChild(row);
        });
        updateVolUi();
        updateUi();
        if (autostart && tracks.length) {
          playTrack(0, true);
        }
      });
  }

  function boot() {
    var els = document.querySelectorAll('[data-dewplayer]');
    for (var i = 0; i < els.length; i++) initPlayer(els[i]);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
