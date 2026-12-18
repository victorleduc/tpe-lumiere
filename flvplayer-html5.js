(function () {
  var css = [
    '.flvm-root{position:relative;width:640px;height:480px;background:#665ec3;user-select:none;-webkit-user-select:none;box-sizing:border-box;font-family:Arial,Helvetica,sans-serif;line-height:normal;text-align:left;}',
    '.flvm-root *{box-sizing:border-box;}',
    '.flvm-bg{position:relative;width:100%;height:100%;border-radius:5px;background:linear-gradient(180deg,#54509d 0%,#8685e2 100%);overflow:hidden;}',
    '.flvm-vidwrap{position:absolute;left:5px;top:5px;right:5px;bottom:5px;background:#000000;overflow:hidden;cursor:pointer;}',
    '.flvm-vid{display:block;width:100%;height:100%;object-fit:contain;background:#000000;}',
    '.flvm-iconplay{position:absolute;left:50%;top:50%;margin-left:-25px;margin-top:-25px;width:50px;height:50px;border-radius:10px;background:rgba(0,0,0,0.5);cursor:pointer;display:flex;align-items:center;justify-content:center;}',
    '.flvm-iconplay.is-hidden{display:none;}',
    '.flvm-bar{position:absolute;left:5px;right:5px;bottom:5px;height:20px;background:#b4b4ff;display:flex;align-items:center;z-index:2;}',
    '.flvm-btn{width:26px;height:20px;border:0;padding:0;margin:0;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;flex:0 0 26px;outline:none;}',
    '.flvm-btn svg path,.flvm-btn svg rect,.flvm-btn svg polygon{fill:#55519d;}',
    '.flvm-btn svg .flvm-stroke{fill:none;stroke:#55519d;}',
    '.flvm-btn:hover svg path,.flvm-btn:hover svg rect,.flvm-btn:hover svg polygon{fill:#e37721;}',
    '.flvm-btn:hover svg .flvm-stroke{fill:none;stroke:#e37721;}',
    '.flvm-stop.is-disabled{opacity:0.3;cursor:default;}',
    '.flvm-stop.is-disabled:hover svg rect{fill:#55519d;}',
    '.flvm-sep{width:2px;height:16px;flex:0 0 2px;background:linear-gradient(90deg,rgba(204,204,204,0.5) 0 1px,rgba(102,102,102,0.5) 1px 2px);}',
    '.flvm-time{width:58px;height:20px;line-height:20px;text-align:center;font-size:11px;color:#55519d;flex:0 0 58px;cursor:pointer;}',
    '.flvm-slider{position:relative;flex:1 1 auto;height:20px;margin:0 10px;cursor:pointer;}',
    '.flvm-track{position:absolute;left:0;right:0;top:9px;height:2px;background:linear-gradient(180deg,rgba(102,102,102,0.25) 0 1px,rgba(204,204,204,0.25) 1px 2px);}',
    '.flvm-loading{position:absolute;left:0;top:10px;height:2px;width:0;background:rgba(0,0,0,0.75);pointer-events:none;}',
    '.flvm-thumb{position:absolute;left:0;top:5px;width:20px;height:10px;border-radius:4px;background:linear-gradient(180deg,#55519d 20%,#6868be 60%);cursor:pointer;}',
    '.flvm-thumb:hover,.flvm-thumb.is-drag{background:#e37721;}',
    '.flvm-root:fullscreen{width:100vw;height:100vh;background:#000000;}',
    '.flvm-root:fullscreen .flvm-bg{border-radius:0;}'
  ].join('');

  function injectCss() {
    if (document.getElementById('flvplayer-html5-css')) return;
    var s = document.createElement('style');
    s.id = 'flvplayer-html5-css';
    s.textContent = css;
    document.head.appendChild(s);
  }

  function fmt(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var s = Math.floor(sec);
    var h = Math.floor(s / 3600) % 24;
    var m = Math.floor((s % 3600) / 60);
    s = s % 60;
    return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function initPlayer(container) {
    if (container.getAttribute('data-flvplayer-ready') === '1') return;
    container.setAttribute('data-flvplayer-ready', '1');
    injectCss();
    var src = container.getAttribute('data-src') || 'experience3.mp4';
    container.classList.add('flvm-root');
    container.innerHTML =
      '<div class="flvm-bg">' +
        '<div class="flvm-vidwrap">' +
          '<video class="flvm-vid" preload="auto" playsinline src="' + src + '"></video>' +
          '<div class="flvm-iconplay" title="Lecture">' +
            '<svg width="50" height="50" viewBox="0 0 50 50"><polygon points="14,14 14,36 36,25" fill="#ffffff"/></svg>' +
          '</div>' +
        '</div>' +
        '<div class="flvm-bar">' +
          '<button type="button" class="flvm-btn flvm-play" title="Lecture / Pause" aria-label="Lecture">' +
            '<svg class="flvm-ico-play" width="6" height="8" viewBox="0 0 6 8"><polygon points="0,0 0,8 6,4"/></svg>' +
            '<svg class="flvm-ico-pause" width="8" height="8" viewBox="0 0 8 8" style="display:none"><rect x="0" y="0" width="3" height="8"/><rect x="5" y="0" width="3" height="8"/></svg>' +
          '</button>' +
          '<div class="flvm-sep"></div>' +
          '<button type="button" class="flvm-btn flvm-stop is-disabled" title="Stop" aria-label="Stop">' +
            '<svg width="8" height="8" viewBox="0 0 8 8"><rect x="0" y="0" width="8" height="8"/></svg>' +
          '</button>' +
          '<div class="flvm-sep"></div>' +
          '<div class="flvm-time" title="Temps">00:00:00</div>' +
          '<div class="flvm-sep"></div>' +
          '<div class="flvm-slider">' +
            '<div class="flvm-track"></div>' +
            '<div class="flvm-loading"></div>' +
            '<div class="flvm-thumb"></div>' +
          '</div>' +
          '<div class="flvm-sep"></div>' +
          '<button type="button" class="flvm-btn flvm-fs" title="Plein écran" aria-label="Plein écran">' +
            '<svg width="14" height="14" viewBox="-1 -1 14 14">' +
              '<rect class="flvm-stroke" x="0" y="0" width="12" height="12" stroke-width="1"/>' +
              '<polyline class="flvm-stroke" points="6,4 9,4 9,7" stroke-width="1.8" stroke-linecap="square" stroke-linejoin="miter"/>' +
              '<line class="flvm-stroke" x1="9" y1="4" x2="4" y2="9" stroke-width="1.8" stroke-linecap="square"/>' +
            '</svg>' +
          '</button>' +
        '</div>' +
      '</div>';

    var vid = container.querySelector('.flvm-vid');
    var vidWrap = container.querySelector('.flvm-vidwrap');
    var iconPlay = container.querySelector('.flvm-iconplay');
    var btnPlay = container.querySelector('.flvm-play');
    var icoPlay = container.querySelector('.flvm-ico-play');
    var icoPause = container.querySelector('.flvm-ico-pause');
    var btnStop = container.querySelector('.flvm-stop');
    var btnFs = container.querySelector('.flvm-fs');
    var timeEl = container.querySelector('.flvm-time');
    var slider = container.querySelector('.flvm-slider');
    var loadingBar = container.querySelector('.flvm-loading');
    var thumb = container.querySelector('.flvm-thumb');

    var stopped = true;
    var showRemaining = false;
    var dragging = false;

    function updateUi() {
      var playing = !vid.paused && !vid.ended;
      icoPlay.style.display = playing ? 'none' : 'block';
      icoPause.style.display = playing ? 'block' : 'none';
      iconPlay.classList.toggle('is-hidden', playing);
      btnStop.classList.toggle('is-disabled', stopped && !playing);

      var dur = vid.duration;
      var cur = vid.currentTime || 0;
      if (showRemaining && dur && isFinite(dur)) {
        timeEl.textContent = '-' + fmt(Math.max(0, dur - cur));
      } else {
        timeEl.textContent = fmt(cur);
      }

      if (!dragging) {
        var maxLeft = Math.max(0, slider.clientWidth - 20);
        var ratio = dur && isFinite(dur) ? Math.min(1, Math.max(0, cur / dur)) : 0;
        thumb.style.left = Math.round(ratio * maxLeft) + 'px';
      }

      if (dur && isFinite(dur) && vid.buffered && vid.buffered.length > 0) {
        var end = vid.buffered.end(vid.buffered.length - 1);
        loadingBar.style.width = Math.min(100, (end / dur) * 100).toFixed(1) + '%';
      }
    }

    function togglePlay() {
      if (vid.paused || vid.ended) {
        stopped = false;
        vid.play();
      } else {
        vid.pause();
      }
      updateUi();
    }

    function toggleFullscreen() {
      var fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      if (fsEl) {
        if (document.exitFullscreen) document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      } else if (container.requestFullscreen) {
        container.requestFullscreen();
      } else if (container.webkitRequestFullscreen) {
        container.webkitRequestFullscreen();
      } else if (vid.webkitEnterFullscreen) {
        vid.webkitEnterFullscreen();
      }
    }

    btnPlay.addEventListener('click', togglePlay);
    vidWrap.addEventListener('click', togglePlay);
    vidWrap.addEventListener('dblclick', toggleFullscreen);
    btnFs.addEventListener('click', toggleFullscreen);

    btnStop.addEventListener('click', function () {
      if (stopped && vid.paused) return;
      vid.pause();
      vid.currentTime = 0;
      stopped = true;
      updateUi();
    });

    timeEl.addEventListener('click', function () {
      showRemaining = !showRemaining;
      updateUi();
    });

    function seekFromEvent(e) {
      if (!vid.duration || !isFinite(vid.duration)) return;
      var rect = slider.getBoundingClientRect();
      var maxLeft = Math.max(1, rect.width - 20);
      var x = Math.min(maxLeft, Math.max(0, e.clientX - rect.left - 10));
      thumb.style.left = Math.round(x) + 'px';
      vid.currentTime = (x / maxLeft) * vid.duration;
      stopped = false;
      updateUi();
    }

    slider.addEventListener('mousedown', function (e) {
      dragging = true;
      thumb.classList.add('is-drag');
      seekFromEvent(e);
    });
    document.addEventListener('mousemove', function (e) {
      if (dragging) seekFromEvent(e);
    });
    document.addEventListener('mouseup', function () {
      if (dragging) {
        dragging = false;
        thumb.classList.remove('is-drag');
      }
    });

    document.addEventListener('fullscreenchange', updateUi);
    window.addEventListener('resize', updateUi);
    vid.addEventListener('play', updateUi);
    vid.addEventListener('pause', updateUi);
    vid.addEventListener('timeupdate', updateUi);
    vid.addEventListener('progress', updateUi);
    vid.addEventListener('loadedmetadata', updateUi);
    vid.addEventListener('ended', function () {
      stopped = true;
      updateUi();
    });
    updateUi();
  }

  function boot() {
    var els = document.querySelectorAll('[data-flvplayer]');
    for (var i = 0; i < els.length; i++) initPlayer(els[i]);
  }
  window.initFlvPlayers = boot;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
