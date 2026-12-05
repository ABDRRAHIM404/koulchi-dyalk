// js/components.js : scripts des composants partagés (header, navbar, footer)
// Pour l'instant, un seul script : la ligne orange qui glisse sous les liens du menu

// Le menu et la ligne orange qui glisse
var nav = document.querySelector(".main-nav");
var navLine = document.querySelector(".nav-line");

// Si la page n'a pas de menu, on ne fait rien
if (nav && navLine) {
  // Tous les liens du menu
  var navLinks = nav.querySelectorAll(".nav-link");
  // Quand la souris arrive sur un lien : la ligne glisse sous ce lien
  navLinks.forEach(function (link) {
    link.addEventListener("mouseenter", function () {
      navLine.style.left = link.offsetLeft + "px";
      navLine.style.width = link.offsetWidth + "px";
      navLine.style.opacity = "1";
    });
  });
  // Quand la souris quitte le menu : la ligne disparaît
  nav.addEventListener("mouseleave", function () {
    navLine.style.opacity = "0";
  });
}
