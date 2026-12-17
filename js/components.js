// js/components.js : scripts des composants partagés (header, navbar, footer)
// 1. Charge le header et le footer dans la page (voir README, méthode facile)
// 2. Ligne orange qui glisse sous les liens du menu
// 3. Ferme le menu mobile quand on touche un lien dedans
// 4. Menu « Plus » : se ferme sur un lien, et garde la langue choisie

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
      var componentUrl = new URL(file, document.baseURI);
      page.body.querySelectorAll("[href], [src]").forEach(function (element) {
        ["href", "src"].forEach(function (attribute) {
          var value = element.getAttribute(attribute);
          if (value && value.charAt(0) !== "#" && !/^(?:[a-z]+:|\/)/i.test(value)) {
            element.setAttribute(attribute, new URL(value, componentUrl).href);
          }
        });
      });
      spot.innerHTML = page.body.innerHTML;
      // Le menu vient d'arriver : la ligne peut glisser, et les menus peuvent se fermer
      setupNavLine();
      setupMobileMenu();
      setupMoreMenu();
      setupMoreLanguages();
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

// Menu « Plus » : se ferme quand on touche un lien dedans
function setupMoreMenu() {
  var moreMenu = document.querySelector(".more-menu");
  if (!moreMenu) {
    return;
  }
  var moreLinks = moreMenu.querySelectorAll(".more-panel a");
  moreLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      moreMenu.removeAttribute("open");
    });
  });
}

// Langue dans les menus (menu « Plus » et menu mobile) : on marque la langue choisie
// et on la garde en mémoire (la vraie traduction arrive avec le travail multilingue, TA-12)
function setupMoreLanguages() {
  var langButtons = document.querySelectorAll("[data-lang]");
  if (langButtons.length === 0) {
    return;
  }
  var savedLang = localStorage.getItem("kolchi-lang") || "fr";
  var nomsLangues = { fr: "Français", ar: "العربية", shi: "ⵜⴰⵛⵍⵃⵉⵜ", en: "English", darija: "Darija" };
  function majEtiquetteLangue(lang) {
    document.querySelectorAll(".langue-actuelle").forEach(function (el) {
      el.textContent = nomsLangues[lang] || "Français";
    });
  }
  majEtiquetteLangue(savedLang);
  langButtons.forEach(function (button) {
    if (button.dataset.lang === savedLang) {
      button.classList.add("more-lang-active");
    } else {
      button.classList.remove("more-lang-active");
    }
    button.addEventListener("click", function () {
      langButtons.forEach(function (other) {
        other.classList.remove("more-lang-active");
      });
      button.classList.add("more-lang-active");
      localStorage.setItem("kolchi-lang", button.dataset.lang);
      majEtiquetteLangue(button.dataset.lang);
      var dropdown = button.closest(".langue-dropdown");
      if (dropdown) dropdown.removeAttribute("open");
    });
  });
}

// Charge le header et le footer, si la page a un emplacement vide pour eux
// Le chemin du fichier est écrit dans la page :
// <div id="site-header" data-file="../components/header.html"></div>
var headerSpot = document.querySelector("#site-header");
if (headerSpot && headerSpot.dataset.file) {
  loadComponent("#site-header", headerSpot.dataset.file);
}
var footerSpot = document.querySelector("#site-footer");
if (footerSpot && footerSpot.dataset.file) {
  loadComponent("#site-footer", footerSpot.dataset.file);
}

// Marque le lien du menu correspondant à la page actuelle
function setupActiveNav() {
  var page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav .nav-link, .mobile-menu nav a").forEach(function (link) {
    var href = link.getAttribute("href") || "";
    var target = href.split("#")[0].split("/").pop();
    if (target === page || (page === "index.html" && href === "#accueil")) {
      link.classList.add("nav-link-active");
      link.setAttribute("aria-current", "page");
    }
  });
}

// Si le menu est déjà dans la page (ex : index.html), la ligne glisse tout de suite
setupNavLine();
setupMobileMenu();
setupMoreMenu();
setupMoreLanguages();
setupActiveNav();

// Fermer les menus en cliquant en dehors (ou avec Échap)
document.addEventListener("click", function (evenement) {
  document.querySelectorAll(".more-menu[open], .mobile-menu[open], .langue-dropdown[open]").forEach(function (menu) {
    if (!menu.contains(evenement.target)) {
      menu.removeAttribute("open");
    }
  });
});
document.addEventListener("keydown", function (evenement) {
  if (evenement.key === "Escape") {
    document.querySelectorAll(".more-menu[open], .mobile-menu[open], .langue-dropdown[open]").forEach(function (menu) {
      menu.removeAttribute("open");
    });
  }
});
