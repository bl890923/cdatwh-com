/* v20 · 全站交互 */
(function () {
  /* 根域名 301 到 www：仅当访问的是裸域时跳转 */
  (function () {
    var h = location.hostname;
    if (h === 'cdswgg.cn') {
      location.replace('https://www.cdswgg.cn' + location.pathname + location.search + location.hash);
    }
  })();

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    /* 英雄区幻灯：整屏淡入 + 文案同步 */
    document.querySelectorAll('.hero').forEach(function (hero) {
      var slides = hero.querySelectorAll('.hero__sl');
      if (slides.length < 2) return;
      var dots = hero.querySelectorAll('.hero__dots button');
      var kick = hero.querySelector('.hero__kick');
      var h1 = hero.querySelector('h1');
      var lede = hero.querySelector('.hero__lede');
      var i = 0, timer = null;

      function show(n) {
        i = (n + slides.length) % slides.length;
        slides.forEach(function (s, k) { s.classList.toggle('is-on', k === i); });
        dots.forEach(function (d, k) { d.classList.toggle('on', k === i); });
        var el = slides[i].querySelector('img');
        if (!el) return;
        var kk = el.getAttribute('data-kick');
        var hh = el.getAttribute('data-h1');
        var ll = el.getAttribute('data-lede');
        if (kk && kick) kick.innerHTML = '<i></i>' + kk;
        if (hh && h1) {
          h1.style.opacity = 0;
          h1.style.transform = 'translateY(10px)';
          h1.style.transition = 'opacity .45s ease,transform .45s ease';
          setTimeout(function () {
            h1.innerHTML = hh;
            h1.style.opacity = 1;
            h1.style.transform = 'none';
          }, 220);
        }
        if (ll && lede) {
          lede.style.opacity = 0;
          lede.style.transition = 'opacity .5s ease';
          setTimeout(function () { lede.textContent = ll; lede.style.opacity = 1; }, 260);
        }
      }

      function play() {
        clearInterval(timer);
        timer = setInterval(function () { show(i + 1); }, 6200);
      }
      dots.forEach(function (d, k) {
        d.addEventListener('click', function () { show(k); play(); });
      });
      hero.addEventListener('mouseenter', function () { clearInterval(timer); });
      hero.addEventListener('mouseleave', play);
      play();
    });

    /* 滚动入场 */
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
      document.querySelectorAll('.rv,.pick,.svc,.card,.ccard,.tile,.shot').forEach(function (el) {
        el.classList.add('rv'); io.observe(el);
      });
    }

    /* 手机菜单：点项后收起 */
    document.querySelectorAll('.mnu nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        var d = a.closest('details');
        if (d) d.removeAttribute('open');
      });
    });
    document.addEventListener('click', function (e) {
      document.querySelectorAll('details.mnu[open]').forEach(function (d) {
        if (!d.contains(e.target)) d.removeAttribute('open');
      });
    });

    /* 看图 */
    var lb = document.createElement('div');
    lb.className = 'lb';
    lb.innerHTML = '<b>点击任意处关闭 / ESC</b><img alt=""><span></span>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector('img');
    var lbCap = lb.querySelector('span');

    document.querySelectorAll('.shot').forEach(function (f) {
      f.addEventListener('click', function () {
        var img = f.querySelector('img');
        var full = f.getAttribute('data-full') || (img ? img.src : '');
        lbImg.src = full;
        lbCap.textContent = f.getAttribute('data-title') || '';
        lb.classList.add('on');
        document.documentElement.style.overflow = 'hidden';
      });
    });
    function close() {
      lb.classList.remove('on');
      document.documentElement.style.overflow = '';
    }
    lb.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  });
})();
