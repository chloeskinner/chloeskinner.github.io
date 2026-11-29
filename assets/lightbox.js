(function () {
  var figs = Array.prototype.slice.call(document.querySelectorAll('.gal figure'));
  if (!figs.length) return;
  var ov = document.createElement('div');
  ov.className = 'lb'; ov.hidden = true;
  ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Photo viewer');
  ov.innerHTML = '<div class="polaroid"><img alt=""><p class="pcap"></p></div>' +
    '<button class="lb-x" aria-label="Close">\u00d7</button>' +
    '<button class="lb-p" aria-label="Previous photo">\u2039</button>' +
    '<button class="lb-n" aria-label="Next photo">\u203a</button>';
  document.body.appendChild(ov);
  var img = ov.querySelector('img'), cap = ov.querySelector('.pcap'), i = 0, last = null;
  function show(n) {
    i = (n + figs.length) % figs.length;
    var im = figs[i].querySelector('img'), c = figs[i].querySelector('figcaption');
    img.src = im.currentSrc || im.src; img.alt = im.alt;
    cap.innerHTML = c ? c.innerHTML : '';
  }
  function open(n) { last = document.activeElement; show(n); ov.hidden = false; document.body.style.overflow = 'hidden'; ov.querySelector('.lb-x').focus(); }
  function close() { ov.hidden = true; document.body.style.overflow = ''; if (last) last.focus(); }
  figs.forEach(function (f, k) {
    f.style.cursor = 'zoom-in';
    f.addEventListener('click', function () { open(k); });
    f.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(k); } });
  });
  ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
  ov.querySelector('.lb-x').onclick = close;
  ov.querySelector('.lb-p').onclick = function () { show(i - 1); };
  ov.querySelector('.lb-n').onclick = function () { show(i + 1); };
  document.addEventListener('keydown', function (e) {
    if (ov.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
})();
