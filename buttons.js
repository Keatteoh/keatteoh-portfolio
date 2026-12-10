// Button micro-interaction: cursor spotlight on hover, ripple from the click point.
document.addEventListener('pointermove', function (e) {
  var b = e.target.closest && e.target.closest('.btn');
  if (!b) return;
  var r = b.getBoundingClientRect();
  b.style.setProperty('--mx', (e.clientX - r.left) + 'px');
  b.style.setProperty('--my', (e.clientY - r.top) + 'px');
});
document.addEventListener('pointerdown', function (e) {
  var b = e.target.closest && e.target.closest('.btn');
  if (!b || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2;
  var s = document.createElement('span');
  s.className = 'ripple';
  s.setAttribute('aria-hidden', 'true');
  s.style.cssText = 'position:absolute;pointer-events:none;width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left - d / 2) + 'px;top:' + (e.clientY - r.top - d / 2) + 'px';
  b.appendChild(s);
  s.addEventListener('animationend', function () { s.remove(); });
});

// Email links: also copy the address, since many browsers have no mail app set up for mailto.
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href^="mailto:"]');
  if (!a || !navigator.clipboard) return;
  var addr = a.getAttribute('href').slice(7).split('?')[0];
  navigator.clipboard.writeText(addr).then(function () {
    var t = document.querySelector('.toast');
    if (!t) {
      t = document.createElement('div');
      t.className = 'toast';
      t.setAttribute('role', 'status');
      document.body.appendChild(t);
    }
    t.textContent = 'Email copied: ' + addr;
    t.classList.add('show');
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }).catch(function () {});
});
