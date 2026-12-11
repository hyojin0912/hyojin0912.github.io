/* Hyojin Son — colour theme and photo gallery. No dependencies. */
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

  /* ---------- photo gallery ---------- */

  var opener = document.getElementById('photos');
  if (!opener) { return; }

  var base = opener.getAttribute('data-base') || 'img/photos/';
  var files = ['01.jpg', '02.jpg', '03.jpg', '04.jpg', '05.jpg'];
  var label = ko ? '사진' : 'Photo';
  var box = null;
  var big = null;
  var count = null;
  var thumbs = [];
  var at = 0;
  var last = null;

  function build() {
    box = document.createElement('div');
    box.className = 'lb';
    box.hidden = true;
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', ko ? '사진 보기' : 'Photos');

    big = document.createElement('img');
    big.className = 'lb-img';
    big.alt = '';

    count = document.createElement('p');
    count.className = 'lb-n';

    var strip = document.createElement('div');
    strip.className = 'lb-strip';
    files.forEach(function (f, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', label + ' ' + (i + 1));
      var t = document.createElement('img');
      t.src = base + 't' + f;
      t.alt = '';
      b.appendChild(t);
      b.addEventListener('click', function () { show(i); });
      strip.appendChild(b);
      thumbs.push(b);
    });

    var x = button('lb-x', '×', ko ? '닫기' : 'Close', close);
    var prev = button('lb-prev', '‹', ko ? '이전 사진' : 'Previous photo',
      function () { show(at - 1); });
    var next = button('lb-next', '›', ko ? '다음 사진' : 'Next photo',
      function () { show(at + 1); });

    box.appendChild(x);
    box.appendChild(prev);
    box.appendChild(next);
    box.appendChild(big);
    box.appendChild(count);
    box.appendChild(strip);

    box.addEventListener('click', function (e) {
      if (e.target === box) { close(); }
    });
    document.addEventListener('keydown', function (e) {
      if (box.hidden) { return; }
      if (e.key === 'Escape') { close(); }
      if (e.key === 'ArrowLeft') { show(at - 1); }
      if (e.key === 'ArrowRight') { show(at + 1); }
    });

    document.body.appendChild(box);
  }

  function button(cls, glyph, title, fn) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = cls;
    b.textContent = glyph;
    b.setAttribute('aria-label', title);
    b.addEventListener('click', fn);
    return b;
  }

  function show(i) {
    at = (i + files.length) % files.length;
    big.src = base + files[at];
    big.alt = (ko ? '손효진 사진 ' : 'Photo of Hyojin Son ') + (at + 1);
    count.textContent = (at + 1) + ' / ' + files.length;
    thumbs.forEach(function (b, n) {
      b.setAttribute('aria-current', n === at ? 'true' : 'false');
    });
  }

  function open() {
    if (!box) { build(); }
    last = document.activeElement;
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    show(0);
    box.querySelector('.lb-x').focus();
  }

  function close() {
    box.hidden = true;
    document.body.style.overflow = '';
    if (last && last.focus) { last.focus(); }
  }

  opener.addEventListener('click', open);
})();
