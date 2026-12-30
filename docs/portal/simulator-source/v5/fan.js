/* v5 · topic cards as a fan: scroll left or right, the centred card stands up straight.
   Cards, their names and their order are the 15 November ones; only the layout changes. */
(function () {
  var host = document.getElementById('cards');
  if (!host) return;
  var wrap = document.createElement('div'); wrap.className = 'v5fan';
  host.parentNode.insertBefore(wrap, host); wrap.appendChild(host);
  var mk = function (dir, label, path) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'v5fan__arrow v5fan__arrow--' + dir; b.setAttribute('aria-label', label);
    b.innerHTML = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="' + path + '"/></svg>';
    b.addEventListener('click', function () { host.scrollBy({left: (dir === 'prev' ? -1 : 1) * step(), behavior: 'smooth'}); });
    wrap.appendChild(b); return b;
  };
  var step = function () { var c = host.querySelector('.card'); return c ? c.getBoundingClientRect().width * 0.62 : 200; };
  mk('prev', 'Previous topics', 'M11 3 5 9l6 6'); mk('next', 'Next topics', 'm7 3 6 6-6 6');
  var raf = 0;
  var layout = function () {
    raf = 0;
    var box = host.getBoundingClientRect(), mid = box.left + box.width / 2;
    host.querySelectorAll('.card').forEach(function (c) {
      var r = c.getBoundingClientRect(), d = (r.left + r.width / 2 - mid) / (r.width * 0.62);
      var a = Math.max(-4, Math.min(4, d));
      c.style.setProperty('--rot', (a * 7).toFixed(2) + 'deg');
      c.style.setProperty('--lift', (Math.abs(a) * Math.abs(a) * 7 + Math.abs(a) * 6).toFixed(1) + 'px');
      c.style.setProperty('--sc', (1 - Math.min(0.16, Math.abs(a) * 0.05)).toFixed(3));
      c.style.zIndex = String(100 - Math.round(Math.abs(a) * 10));
      c.classList.toggle('is-centre', Math.abs(d) < 0.5);
    });
  };
  var queue = function () { if (!raf) raf = requestAnimationFrame(layout); };
  host.addEventListener('scroll', queue, {passive: true});
  addEventListener('resize', queue);
  // a vertical wheel moves the fan sideways
  host.addEventListener('wheel', function (e) { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { host.scrollLeft += e.deltaY; e.preventDefault(); } }, {passive: false});
  new MutationObserver(function () { queue(); }).observe(host, {childList: true});
  queue();
})();
