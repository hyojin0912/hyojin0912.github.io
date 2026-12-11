/* Hyojin Son — colour theme and photo viewer. No dependencies. */
(function () {
  'use strict';

  var root = document.documentElement;
  var ko = root.getAttribute('lang') === 'ko';

  /* ---------- theme ---------- */

  var themebtn = document.getElementById('themebtn');
  if (themebtn) {
    themebtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  /* ---------- photo viewer ---------- */

  var opener = document.getElementById('photos');
  if (!opener) { return; }

  var base = opener.getAttribute('data-base') || 'img/photos/';
  var files = ['01.jpg', '02.jpg', '03.jpg', '04.jpg'];
  var box, main, img, prev, next, dots = [];
  var at = 0;
  var last = null;

  function circle(cls, fn, label) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = cls;
    b.setAttribute('aria-label', label);
    b.appendChild(document.createElement('img'));
    b.addEventListener('click', fn);
    return b;
  }

  function build() {
    box = document.createElement('div');
    box.className = 'pv';
    box.hidden = true;
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', ko ? '사진' : 'Photos');

    var x = document.createElement('button');
    x.type = 'button';
    x.className = 'pv-x';
    x.innerHTML = '&times;';
    x.setAttribute('aria-label', ko ? '닫기' : 'Close');
    x.addEventListener('click', close);

    prev = circle('pv-side pv-prev', function () { go(-1); }, ko ? '이전 사진' : 'Previous photo');
    next = circle('pv-side pv-next', function () { go(1); }, ko ? '다음 사진' : 'Next photo');

    img = document.createElement('img');
    img.className = 'pv-img';
    img.alt = '';
    main = document.createElement('div');
    main.className = 'pv-main';
    main.appendChild(img);

    var stage = document.createElement('div');
    stage.className = 'pv-stage';
    stage.appendChild(prev);
    stage.appendChild(main);
    stage.appendChild(next);

    var strip = document.createElement('div');
    strip.className = 'pv-dots';
    files.forEach(function (f, i) {
      var d = document.createElement('button');
      d.type = 'button';
      d.setAttribute('aria-label', (ko ? '사진 ' : 'Photo ') + (i + 1));
      d.addEventListener('click', function () { show(i); });
      strip.appendChild(d);
      dots.push(d);
    });

    box.appendChild(x);
    box.appendChild(stage);
    box.appendChild(strip);

    box.addEventListener('click', function (e) {
      if (e.target === box || e.target === stage) { close(); }
    });

    var x0 = null;
    box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (x0 === null) { return; }
      var dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 40) { go(dx < 0 ? 1 : -1); }
    });

    document.addEventListener('keydown', function (e) {
      if (!box || box.hidden) { return; }
      if (e.key === 'Escape') { close(); }
      if (e.key === 'ArrowLeft') { go(-1); }
      if (e.key === 'ArrowRight') { go(1); }
    });

    document.body.appendChild(box);
  }

  function at_(i) { return (i + files.length) % files.length; }

  function paint() {
    img.src = base + files[at];
    img.alt = (ko ? '손효진 사진 ' : 'Photo of Hyojin Son ') + (at + 1);
    prev.firstChild.src = base + 't' + files[at_(at - 1)];
    next.firstChild.src = base + 't' + files[at_(at + 1)];
    dots.forEach(function (d, n) {
      d.setAttribute('aria-current', n === at ? 'true' : 'false');
    });
  }

  function show(i) {
    i = at_(i);
    if (i === at && img.src) { return; }
    at = i;
    main.classList.add('turning');
    window.setTimeout(function () {
      paint();
      main.classList.remove('turning');
    }, 160);
  }

  function go(step) { show(at + step); }

  function open() {
    if (!box) { build(); }
    last = document.activeElement;
    at = 0;
    paint();
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    box.querySelector('.pv-x').focus();
  }

  function close() {
    box.hidden = true;
    document.body.style.overflow = '';
    if (last && last.focus) { last.focus(); }
  }

  opener.addEventListener('click', open);
})();
