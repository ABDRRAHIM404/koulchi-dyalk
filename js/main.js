// js/main.js : scripts de la page d'accueil (index.html)
// Pour l'instant : la vidéo hero (TEST) et les boucles photos des services

// Sur téléphone, pas de vidéo : seule l'affiche (poster) s'affiche
var heroIsPhone = window.matchMedia("(max-width: 780px)").matches;

// L'utilisateur a demandé moins de mouvement : on ne lance rien tout seul
var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!heroIsPhone) {
  // Liste des 4 vidéos hero, dans l'ordre
  // 1 = 19-29 s (10 s), 2 = 3:57-4:09 (12 s), 3 = 6:11-6:21 (10 s), 4 = 6:37-6:49 (12 s)
  var heroVideos = [
    "assets/videos/hero-belfaa-loop-720.mp4",
    "assets/videos/hero-belfaa-2-720.mp4",
    "assets/videos/hero-belfaa-3-720.mp4",
    "assets/videos/hero-belfaa-4-720.mp4"
  ];

  // Les 2 balises vidéo du hero : une joue, l'autre prépare la suivante
  var heroVideoA = document.getElementById("hero-video-a");
  var heroVideoB = document.getElementById("hero-video-b");

  // Vidéo qui joue maintenant, et vidéo qui prépare la suivante
  var heroActive = heroVideoA;
  var heroStandby = heroVideoB;

  // Numéro de la vidéo qui joue (0 = première), et numéro de la suivante
  var heroVideoIndex = 0;
  var heroNextIndex = 1;

  // Vrai pendant le passage d'une vidéo à l'autre (1 seconde)
  var heroSwitching = false;

  // Vrai quand les vidéos du hero sont en pause (bouton pause, ou mouvement réduit)
  var heroPaused = reduceMotion;

  // Passe à la vidéo suivante, en fondu
  function heroNextVideo() {
    if (heroSwitching) {
      return;
    }
    heroSwitching = true;
    var heroOld = heroActive;
    var heroNew = heroStandby;
    // Lance la vidéo suivante (si elle n'est pas prête, on réessaie après 500 ms)
    var heroPlay = heroNew.play();
    if (heroPlay && heroPlay.catch) {
      heroPlay.catch(function () {
        setTimeout(function () { if (!heroPaused) { heroNew.play(); } }, 500);
      });
    }
    // La nouvelle vidéo passe au-dessus et apparaît en fondu (1 seconde)
    heroNew.classList.add("hero-video-active");
    // Après le fondu, on cache l'ancienne vidéo et on prépare la vidéo d'après
    setTimeout(function () {
      heroOld.classList.remove("hero-video-active");
      heroOld.pause();
      heroActive = heroNew;
      heroStandby = heroOld;
      heroVideoIndex = heroNextIndex;
      heroNextIndex = heroNextIndex + 1;
      if (heroNextIndex >= heroVideos.length) {
        heroNextIndex = 0;
      }
      heroStandby.preload = "auto";
      heroStandby.src = heroVideos[heroNextIndex];
      heroStandby.load();
      heroSwitching = false;
    }, 1000);
  }

  // Quand la vidéo qui joue est presque finie (1 seconde avant la fin), on passe à la suivante
  function heroCheckEnd(video) {
    if (video === heroActive && video.duration && video.currentTime > video.duration - 1) {
      heroNextVideo();
    }
  }

  // Surveille les 2 vidéos : quand l'une est presque finie, on passe à la suivante
  heroVideoA.addEventListener("timeupdate", function () { heroCheckEnd(heroVideoA); });
  heroVideoB.addEventListener("timeupdate", function () { heroCheckEnd(heroVideoB); });

  // Sécurité pour la boucle : si une vidéo se termine sans que le passage
  // 1 seconde avant la fin l'ait attrapé, on passe quand même à la suivante
  heroVideoA.addEventListener("ended", function () { if (heroVideoA === heroActive) { heroNextVideo(); } });
  heroVideoB.addEventListener("ended", function () { if (heroVideoB === heroActive) { heroNextVideo(); } });

  // Démarre la 1re vidéo au chargement (pas d'autoplay sur la balise,
  // sinon la vidéo A démarrait toute seule à chaque nouveau fichier)
  // Sauf si l'utilisateur a demandé moins de mouvement : on montre l'affiche
  if (!heroPaused) {
    heroVideoA.play();
  }
  // Charge la 2e vidéo pendant que la 1re joue (une après l'autre, pas tout en même temps)
  heroStandby.src = heroVideos[1];
  heroStandby.load();

  // Arrête la vidéo quand on descend et qu'on ne voit plus le hero, reprend quand on remonte
  var heroSection = document.querySelector(".hero");
  if (heroSection && "IntersectionObserver" in window) {
    var heroObserver = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        // Ne reprend que si l'utilisateur n'a pas mis pause
        if (!heroPaused) {
          heroActive.play();
        }
      } else {
        heroVideoA.pause();
        heroVideoB.pause();
      }
    });
    heroObserver.observe(heroSection);
  }

  // Bouton pause du hero : arrête / reprend les vidéos
  var heroMotionButton = document.getElementById("hero-motion-btn");
  function heroSetPaused(paused) {
    heroPaused = paused;
    if (paused) {
      heroVideoA.pause();
      heroVideoB.pause();
    } else {
      heroActive.play();
    }
    if (heroMotionButton) {
      heroMotionButton.textContent = paused ? "Lecture" : "Pause";
      heroMotionButton.setAttribute("aria-pressed", paused ? "true" : "false");
    }
  }
  if (heroMotionButton) {
    heroMotionButton.addEventListener("click", function () { heroSetPaused(!heroPaused); });
    // État de départ : en pause si mouvement réduit, sinon en lecture
    heroMotionButton.textContent = heroPaused ? "Lecture" : "Pause";
    heroMotionButton.setAttribute("aria-pressed", heroPaused ? "true" : "false");
  }
}

// Photos d'équipe : si GitHub ne répond pas, on enlève l'image cassée
// et les initiales (déjà dans le HTML) restent visibles
var teamPhotos = document.querySelectorAll(".team-avatar img");
teamPhotos.forEach(function (photo) {
  if (photo.complete && photo.naturalWidth === 0) {
    photo.remove();
  } else {
    photo.addEventListener("error", function () { photo.remove(); });
  }
});

// Révélation au scroll : les sections et cartes apparaissent en douceur
// quand elles entrent dans l'écran (désactivé si mouvement réduit)
(function revelationAuScroll() {
  var cibles = document.querySelectorAll(
    ".section-heading, .service-card, .mission-header, .mission-photo, " +
    ".value-card, .team-card, .contact-info, .contact-form, .contact-map"
  );
  if (!cibles.length) return;
  var mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (mouvementReduit || !("IntersectionObserver" in window)) return;

  // Décalage en cascade dans chaque groupe de cartes
  [".service-grid", ".mission-values", ".team-grid"].forEach(function (groupe) {
    var parent = document.querySelector(groupe);
    if (!parent) return;
    Array.prototype.forEach.call(parent.children, function (enfant, index) {
      enfant.style.setProperty("--reveal-delai", (index * 90) + "ms");
    });
  });

  cibles.forEach(function (cible) { cible.classList.add("reveal"); });
  var observateur = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (entree) {
      if (entree.isIntersecting) {
        entree.target.classList.add("reveal-visible");
        observateur.unobserve(entree.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  cibles.forEach(function (cible) { observateur.observe(cible); });
})();

// Services vitrine : la photo change au survol, au focus et au toucher,
// et défile toute seule toutes les 3,5 secondes si on ne touche à rien
(function vitrineServices() {
  var lignes = document.querySelectorAll(".service-ligne");
  var image = document.querySelector("#services-photo-img");
  var nom = document.querySelector("#services-photo-nom");
  if (!lignes.length || !image) return;
  var mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var indexActif = 0;
  var minuteur = null;

  function activer(index) {
    indexActif = index;
    lignes.forEach(function (ligne, i) { ligne.classList.toggle("actif", i === index); });
    var ligne = lignes[index];
    var nouvellePhoto = ligne.dataset.photo;
    nom.textContent = ligne.querySelector("strong").textContent;
    if (image.getAttribute("src") === nouvellePhoto) return;
    if (mouvementReduit) { image.src = nouvellePhoto; return; }
    image.classList.add("changement");
    setTimeout(function () {
      image.src = nouvellePhoto;
      image.onload = function () { image.classList.remove("changement"); };
      setTimeout(function () { image.classList.remove("changement"); }, 350);
    }, 220);
  }

  function relancerDefilement() {
    clearInterval(minuteur);
    if (mouvementReduit) return;
    minuteur = setInterval(function () {
      activer((indexActif + 1) % lignes.length);
    }, 3500);
  }

  lignes.forEach(function (ligne, index) {
    ligne.addEventListener("mouseenter", function () { activer(index); relancerDefilement(); });
    ligne.addEventListener("focus", function () { activer(index); relancerDefilement(); });
    ligne.addEventListener("touchstart", function () { activer(index); relancerDefilement(); }, { passive: true });
  });
  relancerDefilement();
})();

// Scroll automatique section par section : un geste = une section,
// glissement lent (1,4 s) avec easing doux. PC uniquement.
(function scrollParSection() {
  if (window.innerWidth < 901) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var sections = Array.prototype.slice.call(
    document.querySelectorAll(".hero, .services, .mission, .team, .contact, .site-footer")
  );
  if (sections.length < 2) return;
  var enCours = false;

  function positionSection(section) {
    // Centre la section dans l'écran pour qu'elle soit entièrement visible
    var haut = section.getBoundingClientRect().top + window.scrollY;
    var marge = Math.max((window.innerHeight - section.offsetHeight) / 2, 70);
    return Math.max(haut - marge, 0);
  }
  function glisserVers(cible) {
    enCours = true;
    var depart = window.scrollY;
    var distance = cible - depart;
    var duree = 1400;
    var debut = null;
    function etape(temps) {
      if (!debut) debut = temps;
      var progression = Math.min((temps - debut) / duree, 1);
      var easing = 1 - Math.pow(1 - progression, 4);
      window.scrollTo(0, depart + distance * easing);
      if (progression < 1) {
        requestAnimationFrame(etape);
      } else {
        window.scrollTo(0, cible);
        setTimeout(function () { enCours = false; }, 450);
      }
    }
    requestAnimationFrame(etape);
  }
  function sectionActuelle() {
    var y = window.scrollY + 120;
    var index = 0;
    sections.forEach(function (section, i) {
      if (positionSection(section) <= y) index = i;
    });
    return index;
  }

  window.addEventListener("wheel", function (evenement) {
    if (enCours) { evenement.preventDefault(); return; }
    if (Math.abs(evenement.deltaY) < 8) return;
    var index = sectionActuelle();
    var suivant = evenement.deltaY > 0 ? index + 1 : index - 1;
    if (suivant < 0 || suivant >= sections.length) return;
    evenement.preventDefault();
    glisserVers(positionSection(sections[suivant]));
  }, { passive: false });

  window.addEventListener("keydown", function (evenement) {
    if (enCours) return;
    var index = sectionActuelle();
    if (evenement.key === "ArrowDown" || evenement.key === "PageDown") {
      if (index + 1 < sections.length) { evenement.preventDefault(); glisserVers(positionSection(sections[index + 1])); }
    } else if (evenement.key === "ArrowUp" || evenement.key === "PageUp") {
      if (index - 1 >= 0) { evenement.preventDefault(); glisserVers(positionSection(sections[index - 1])); }
    }
  });
})();
