/* 马仕瑾 · 个人作品集 v3 · 交互 */

/* 顶栏滚动描边 */
(function () {
  var bar = document.getElementById('topbar');
  if (!bar) return;
  var onScroll = function () {
    bar.classList.toggle('stuck', (window.scrollY || document.documentElement.scrollTop) > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* 轻量淡入：只在 JS 正常执行时加上，失败也不影响内容显示 */
(function () {
  var targets = document.querySelectorAll('.w-card, .c-card, .sk, .case-box, .edu-box, .avail, .contact-big, .clip-list li');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  targets.forEach(function (el, i) {
    el.classList.add('reveal');
    el.style.setProperty('--d', ((i % 6) * 0.045) + 's');
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
  targets.forEach(function (el) { io.observe(el); });
})();

/* 剪报栏目筛选 */
(function () {
  var box = document.getElementById('filter');
  var list = document.getElementById('clipList');
  var note = document.getElementById('fNote');
  if (!box || !list) return;
  var NOTE = {
    all: '西南民族大学官微 / 图书馆公众号 / 成都合众公益发展中心',
    person: '人物专访与群像 · 写具体的人',
    event: '活动、节气与年俗 · 写场景',
    news: '消息与资讯 · 写事实'
  };
  var btns = box.querySelectorAll('.fbtn');
  var items = list.querySelectorAll('li');
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.dataset.f;
      btns.forEach(function (x) { x.classList.toggle('is-on', x === b); });
      if (note) note.textContent = NOTE[f] || NOTE.all;
      items.forEach(function (li) {
        var hit = f === 'all' || li.dataset.cat === f;
        li.classList.toggle('hide', !hit);
      });
    });
  });
})();
