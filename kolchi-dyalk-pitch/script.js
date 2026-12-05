// Kolchi Dyalk — pitch : diaporama 14 slides
// Une slide visible à la fois, sans défilement : elle remplit l'écran.
// Précédent / Suivant, flèches clavier, points de navigation, compteur 1/14,
// glisser (swipe) sur mobile, et mode "Voir tout" (défilement).
// Transitions : fondu + glissement latéral selon la direction,
// et entrées animées des blocs (.rise) à chaque changement de slide.

(function () {
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var deck = document.getElementById('deck');
  var counter = document.getElementById('counter');
  var prevBtn = document.getElementById('prevBtn');
  var nextBtn = document.getElementById('nextBtn');
  var dotsWrap = document.getElementById('dots');
  var viewToggle = document.getElementById('viewToggle');
  var current = 0;
  var scrollView = false;

  var dots = slides.map(function (slide, i) {
    var dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'dot';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', 'Slide ' + (i + 1) + ' : ' + (slide.getAttribute('data-title') || ''));
    dot.addEventListener('click', function () { show(i); });
    dotsWrap.appendChild(dot);
    return dot;
  });

  function show(i) {
    if (i < 0) i = 0;
    if (i >= slides.length) i = slides.length - 1;
    // Direction de la transition : la nouvelle slide entre par la droite
    // quand on avance, par la gauche quand on recule.
    deck.classList.toggle('dir-prev', i < current);
    deck.classList.toggle('dir-next', i >= current);
    current = i;
    slides.forEach(function (slide, idx) {
      slide.classList.toggle('active', idx === current);
    });
    dots.forEach(function (dot, idx) {
      dot.classList.toggle('active', idx === current);
    });
    counter.textContent = (current + 1) + ' / ' + slides.length;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === slides.length - 1;
    if (!scrollView) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  prevBtn.addEventListener('click', function () { show(current - 1); });
  nextBtn.addEventListener('click', function () { show(current + 1); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  // Glisser (swipe) sur mobile
  var touchX = null;
  deck.addEventListener('touchstart', function (e) {
    touchX = e.changedTouches[0].clientX;
  }, { passive: true });
  deck.addEventListener('touchend', function (e) {
    if (touchX === null || scrollView) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (dx < -50) show(current + 1);
    if (dx > 50) show(current - 1);
    touchX = null;
  }, { passive: true });

  // Mode "Voir tout" : toutes les slides visibles, page défilante
  viewToggle.addEventListener('click', function () {
    scrollView = !scrollView;
    document.body.classList.toggle('scroll-view', scrollView);
    deck.classList.toggle('scroll-view', scrollView);
    viewToggle.textContent = scrollView ? 'Mode diaporama' : 'Voir tout';
    if (!scrollView) show(current);
  });

  show(0);
})();
