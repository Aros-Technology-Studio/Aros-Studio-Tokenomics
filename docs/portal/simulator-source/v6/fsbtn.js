<script>
/* Visual layer (owner's v5 file, verbatim): full-screen button in the frame bar. Presentation only. */
(function () {
  var bar = document.querySelector('.frame__bar'), frame = document.getElementById('frame');
  if (!bar || !frame || !document.fullscreenEnabled) return;
  var b = document.createElement('button');
  b.type = 'button'; b.className = 'fsbtn'; b.setAttribute('aria-label', 'Full screen'); b.title = 'Full screen';
  b.innerHTML = '<svg width="15" height="15" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 5V1h4M13 9v4H9M9 1h4v4M5 13H1V9"/></svg>';
  b.addEventListener('click', function () { if (document.fullscreenElement) document.exitFullscreen(); else frame.requestFullscreen().catch(function () {}); });
  bar.appendChild(b);
})();
</script>
