document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu: keyboard-operable checkbox toggle, kept in sync for screen readers
(function () {
  var toggle = document.getElementById('nav-toggle');
  if (!toggle) return;
  function sync() { toggle.setAttribute('aria-expanded', toggle.checked ? 'true' : 'false'); }
  toggle.addEventListener('change', sync);
  document.querySelectorAll('.menu a').forEach(function (link) {
    link.addEventListener('click', function () { toggle.checked = false; sync(); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.checked) { toggle.checked = false; sync(); toggle.focus(); }
  });
})();

// Pre-select the booking form from links like index.html?program=vert&format=group#book
(function () {
  var params = new URLSearchParams(location.search);
  [['program', 'f-program'], ['format', 'f-format']].forEach(function (pair) {
    var value = params.get(pair[0]);
    var select = document.getElementById(pair[1]);
    if (!value || !select) return;
    if (select.querySelector('option[value="' + CSS.escape(value) + '"]')) select.value = value;
  });
})();

// Live character counter for the enquiry message
(function () {
  var box = document.getElementById('f-msg');
  var count = document.getElementById('f-msg-count');
  if (!box || !count) return;
  function update() { count.textContent = box.value.length + ' / ' + box.maxLength; }
  box.addEventListener('input', update);
  update();
})();

// Rotating photo carousel: fades to the next image every few seconds
(function () {
  var root = document.getElementById('carousel');
  if (!root) return;
  var slides = root.querySelectorAll('.slide');
  var dotsBox = document.getElementById('carousel-dots');
  if (slides.length < 2) return;
  var HOLD_MS = 4500, current = 0, timer = null, dots = [];

  slides.forEach(function (_, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Show photo ' + (i + 1));
    b.addEventListener('click', function () { show(i); restart(); });
    dotsBox.appendChild(b);
    dots.push(b);
  });
  dotsBox.removeAttribute('aria-hidden');

  function show(i) {
    slides[current].classList.remove('is-active');
    current = (i + slides.length) % slides.length;
    slides[current].classList.add('is-active');
    dots.forEach(function (d, n) { d.setAttribute('aria-current', n === current ? 'true' : 'false'); });
  }
  function start() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer = setInterval(function () { show(current + 1); }, HOLD_MS);
  }
  function stop() { clearInterval(timer); timer = null; }
  function restart() { stop(); start(); }

  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', function () { if (!timer) start(); });
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : (timer || start()); });
  show(0);
  start();
})();

// "The athlete is me": copy the booker's name into the athlete fields and lock them
(function () {
  var same = document.getElementById('f-same');
  if (!same) return;
  var pairs = [['f-pfirst', 'f-afirst'], ['f-plast', 'f-alast']].map(function (p) {
    return [document.getElementById(p[0]), document.getElementById(p[1])];
  });
  function apply() {
    pairs.forEach(function (p) {
      if (same.checked) p[1].value = p[0].value;
      p[1].readOnly = same.checked;
    });
  }
  same.addEventListener('change', apply);
  pairs.forEach(function (p) { p[0].addEventListener('input', function () { if (same.checked) p[1].value = p[0].value; }); });
})();
