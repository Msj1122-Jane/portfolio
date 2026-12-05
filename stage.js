/* 马仕瑾 · 作品集 v4 · 横向翻页交互（复刻 Readymag 节奏） */
(function () {
  var deck = document.getElementById('deck');
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var dots = document.getElementById('hudDots');
  var page = document.getElementById('hudPage');
  var bar = document.getElementById('hudProgress');
  var menu = document.getElementById('menuPanel');
  if (!deck || !slides.length) return;

  var total = slides.length;
  var current = 0;
  var lock = false;
  var mobile = function () { return window.matchMedia('(max-width:900px)').matches; };

  /* 导航点 */
  slides.forEach(function (_, i) {
    var b = document.createElement('b');
    b.title = '第 ' + (i + 1) + ' 屏';
    b.addEventListener('click', function () { go(i); });
    dots.appendChild(b);
  });
  var dotEls = Array.prototype.slice.call(dots.children);

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function sync(i) {
    current = Math.max(0, Math.min(total - 1, i));
    dotEls.forEach(function (d, k) { d.classList.toggle('on', k === current); });
    if (page) page.textContent = pad(current + 1) + ' / ' + pad(total);
    if (bar) bar.style.width = ((current + 1) / total * 100) + '%';
    slides.forEach(function (s, k) { s.classList.toggle('active', k === current); });
    var h = '#p' + (current + 1);
    if (location.hash !== h) history.replaceState(null, '', h);
  }

  function go(i) {
    i = Math.max(0, Math.min(total - 1, i));
    if (mobile()) {
      slides[i].scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      deck.scrollTo({ left: i * deck.clientWidth, behavior: 'smooth' });
    }
    sync(i);
  }
  window.goSlide = go;

  /* 滚轮：一次一屏，带节流 */
  deck.addEventListener('wheel', function (e) {
    if (mobile()) return;
    e.preventDefault();
    if (lock) return;
    var d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(d) < 4) return;
    lock = true;
    go(current + (d > 0 ? 1 : -1));
    setTimeout(function () { lock = false; }, 720);
  }, { passive: false });

  /* 键盘 */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); go(current + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(current - 1); }
    else if (e.key === 'Home') { e.preventDefault(); go(0); }
    else if (e.key === 'End') { e.preventDefault(); go(total - 1); }
    else if (e.key === 'Escape') { closeMenu(); }
  });

  /* 滚动同步（触控板 / 拖拽 / 移动端纵向） */
  var ticking = false;
  deck.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var i = mobile()
        ? Math.round(deck.scrollTop / (slides[0].offsetHeight || 1))
        : Math.round(deck.scrollLeft / (deck.clientWidth || 1));
      if (i !== current) sync(i);
      ticking = false;
    });
  }, { passive: true });

  /* 菜单 */
  function openMenu() { menu.classList.remove('hidden'); }
  function closeMenu() { menu.classList.add('hidden'); }
  var menuBtn = document.getElementById('menuBtn');
  if (menuBtn) menuBtn.addEventListener('click', openMenu);
  var menuClose = document.getElementById('menuClose');
  if (menuClose) menuClose.addEventListener('click', closeMenu);
  menu.querySelectorAll('a[data-go]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      closeMenu();
      setTimeout(function () { go(parseInt(a.dataset.go, 10)); }, 60);
    });
  });

  /* hash 直达 */
  var m = location.hash.match(/^#p(\d+)$/);
  var start = m ? Math.max(0, Math.min(total - 1, parseInt(m[1], 10) - 1)) : 0;

  /* 初始化 */
  sync(start);
  window.addEventListener('load', function () {
    if (start > 0) go(start);
    else slides[0].classList.add('active');
  });
  /* 无 load 兜底 */
  setTimeout(function () { slides[start].classList.add('active'); }, 300);
})();
