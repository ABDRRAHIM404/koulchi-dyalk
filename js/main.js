// js/main.js : scripts de la page d'accueil (index.html)
// Pour l'instant : la vidéo hero (TEST) et les boucles photos des services

// Une seule vidéo hero en boucle (720p, 10 s, 2,3 Mo)
// Sur téléphone, la vidéo ne se charge pas : c'est l'affiche (poster) qui s'affiche
var heroVideo = document.getElementById("hero-video");

// Arrête la vidéo quand on descend et qu'on ne voit plus le hero, reprend quand on remonte
var heroSection = document.querySelector(".hero");
if (heroVideo && heroSection && "IntersectionObserver" in window) {
  var heroObserver = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) {
      heroVideo.play();
    } else {
      heroVideo.pause();
    }
  });
  heroObserver.observe(heroSection);
}

// Boucle des photos d'une carte service : une photo toutes les 3 secondes, avec le nom de sa catégorie
function loopPhotosService(cardId) {
  var photos = document.querySelectorAll("#" + cardId + " .service-photo");
  var label = document.querySelector("#" + cardId + " .service-category");
  var index = 0;
  if (photos.length > 1 && label) {
    setInterval(function () {
      photos[index].classList.remove("service-photo-active");
      index = (index + 1) % photos.length;
      photos[index].classList.add("service-photo-active");
      label.textContent = photos[index].getAttribute("data-category");
    }, 3000);
  }
}
loopPhotosService("souk");
loopPhotosService("hirfa");
