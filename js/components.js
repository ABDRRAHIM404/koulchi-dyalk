// js/components.js : scripts des composants partagés (header, navbar, footer)
// 1. Charge le header et le footer dans la page (voir README, méthode facile)
// 2. Ligne orange qui glisse sous les liens du menu
// 3. Ferme le menu mobile quand on touche un lien dedans

// Charge un composant dans la page
// place : l'endroit vide dans la page (ex : "#site-header")
// file : le fichier du composant (ex : "../components/header.html")
function loadComponent(place, file) {
  var spot = document.querySelector(place);
  if (!spot) {
    return;
  }
  fetch(file)
    .then(function (response) { return response.text(); })
    .then(function (html) {
      var page = new DOMParser().parseFromString(html, "text/html");
      spot.innerHTML = page.body.innerHTML;
      // Le menu vient d'arriver : la ligne peut glisser, et le menu mobile peut se fermer
      setupNavLine();
      setupMobileMenu();
    })
    .catch(function () {
      console.log("Composant non chargé : " + file + " (ouvrir la page avec Live Server)");
    });
}

// Ligne orange qui glisse sous les liens du menu au survol
function setupNavLine() {
  var nav = document.querySelector(".main-nav");
  var navLine = document.querySelector(".nav-line");
  if (!nav || !navLine) {
    return;
  }
  var navLinks = nav.querySelectorAll(".nav-link");
  // Quand la souris arrive sur un lien : la ligne glisse sous ce lien
  navLinks.forEach(function (link) {
    link.addEventListener("mouseenter", function () {
      // Si la ligne est cachée, elle apparaît directement sous ce lien,
      // sans glisser depuis un autre lien (ou depuis le bord)
      if (navLine.style.opacity !== "1") {
        navLine.style.transition = "none";
        navLine.style.left = link.offsetLeft + "px";
        navLine.style.width = link.offsetWidth + "px";
        void navLine.offsetWidth;
        navLine.style.transition = "";
      } else {
        // La ligne est déjà visible : elle glisse jusqu'à ce lien
        navLine.style.left = link.offsetLeft + "px";
        navLine.style.width = link.offsetWidth + "px";
      }
      navLine.style.opacity = "1";
    });
  });
  // Quand la souris quitte le menu : la ligne disparaît
  nav.addEventListener("mouseleave", function () {
    navLine.style.opacity = "0";
  });
}

// Ferme le menu mobile quand on touche un lien dedans
// (le menu est un <details> : il reste ouvert tant qu'on ne retire pas « open »)
function setupMobileMenu() {
  var mobileMenu = document.querySelector(".mobile-menu");
  if (!mobileMenu) {
    return;
  }
  var mobileLinks = mobileMenu.querySelectorAll("nav a");
  mobileLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      mobileMenu.removeAttribute("open");
    });
  });
}

// Charge le header et le footer, si la page a un emplacement vide pour eux
// Le chemin du fichier est écrit dans la page :
// <div id="site-header" data-file="../components/header.html"></div>
var headerSpot = document.querySelector("#site-header");
if (headerSpot) {
  loadComponent("#site-header", headerSpot.dataset.file);
}
var footerSpot = document.querySelector("#site-footer");
if (footerSpot) {
  loadComponent("#site-footer", footerSpot.dataset.file);
}

// Si le menu est déjà dans la page (ex : index.html), la ligne glisse tout de suite
setupNavLine();
setupMobileMenu();
