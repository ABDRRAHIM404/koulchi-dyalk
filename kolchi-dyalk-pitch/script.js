// Kolchi Dyalk — pitch : diaporama 10 slides
// Une slide visible à la fois, Précédent / Suivant, flèches clavier,
// points de navigation, compteur 1/10, et mode "Voir tout" (défilement).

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

  // Mode défilement : toutes les slides visibles, pour mobile et lecture continue
  viewToggle.addEventListener('click', function () {
    scrollView = !scrollView;
    deck.classList.toggle('scroll-view', scrollView);
    viewToggle.textContent = scrollView ? 'Mode diaporama' : 'Voir tout';
    document.querySelector('.controls').style.display = scrollView ? 'none' : 'flex';
    document.querySelector('.hint').style.display = scrollView ? 'none' : 'block';
    if (!scrollView) show(current);
  });

  show(0);
})();
