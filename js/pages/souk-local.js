// js/pages/souk-local.js : page Souk Local (TA-25)
// 1. Annonces en dur (pas de base de données pour l'instant) : des lieux, pas des vendeurs
// 2. Recherche par nom de produit + filtres par catégorie
// 3. Fenêtre « Voir le lieu » : le lieu, sa zone, le lien Google Maps
// 4. Le lien Souk Local est marqué actif dans le menu quand le header arrive

// Les annonces : un produit, le lieu où le trouver, sa catégorie, sa photo.
// Pas de prix sur les produits dont le prix change (légumes, fruits, miel…) :
// le prix ne s'affiche que sur les produits à prix fixe (ex : la bouteille de gaz).
var ANNONCES = [
  { nom: "Miel de thym 500g", detail: "Pur & naturel", lieu: "Coopérative féminine", zone: "Souk Belfaa", categorie: "Miel", image: "../assets/images/souk-local/miel-thym.webp", icone: "i-pot", prix: null },
  { nom: "Oranges Navel 5kg", detail: "Fraîchement cueillies", lieu: "Marché central de Belfaa", zone: "Étal 07", categorie: "Agrumes", image: "../assets/images/souk-local/oranges-navel.webp", icone: "i-bowl", prix: null },
  { nom: "Huile d'argan 250ml", detail: "Pressée à froid", lieu: "Coopérative Argan Belfaa", zone: "Étal 12", categorie: "Argan", image: "../assets/images/souk-local/huile-argan.webp", icone: "i-oil", prix: null },
  { nom: "Tomates cerise 1kg", detail: "Récoltées ce matin", lieu: "Ferme coopérative Al Khir", zone: "Point de collecte Belfaa", categorie: "Légumes", image: "../assets/images/souk-local/tomates-cerise.webp", icone: "i-carrot", prix: null },
  { nom: "Ras el Hanout 100g", detail: "Mélange artisanal", lieu: "Échoppe Épices du Sud", zone: "Souk Belfaa, Étal 03", categorie: "Épices", image: "../assets/images/souk-local/ras-el-hanout.webp", icone: "i-spice", prix: null },
  { nom: "Bouteille de gaz butane 12kg", detail: "", lieu: "Station Service Takadoum", zone: "Belfaa", categorie: "Autres", image: "../assets/images/souk-local/bouteille-gaz.webp", icone: "i-gear", prix: "50 DH" }
];

// La catégorie choisie (Tous au départ) et les éléments de la page
var categorieChoisie = "Tous";
var champRecherche = document.querySelector("#recherche");
var grille = document.querySelector("#grille-annonces");
var compte = document.querySelector("#nombre-annonces");
var messageVide = document.querySelector("#aucune-annonce");

// Enlève les accents et met en minuscules, pour que « epices » trouve « Épices »
function normaliser(texte) {
  return texte.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

// Une carte d'annonce : photo du produit (chargement paresseux), badge Prix varié ou Prix fixe,
// nom, détail, prix seulement s'il est fixe, lieu, bouton « Voir le lieu »
function creerCarte(annonce, index) {
  var carte = document.createElement("article");
  carte.className = "souk-carte";
  var badge = annonce.prix
    ? '<span class="souk-badge souk-badge-fixe">Prix fixe</span>'
    : '<span class="souk-badge">Prix varié</span>';
  var detail = annonce.detail
    ? '<p class="souk-carte-detail">' + annonce.detail + "</p>"
    : "";
  var prix = annonce.prix
    ? '<p class="souk-carte-prix">' + annonce.prix + "</p>"
    : "";
  // La photo ne charge que quand la carte arrive à l'écran (loading="lazy") ;
  // sans photo, on garde la tuile sauge avec icône.
  var visuel = annonce.image
    ? '<img src="' + annonce.image + '" alt="' + annonce.nom + '" loading="lazy">'
    : '<svg aria-hidden="true"><use href="#' + annonce.icone + '"/></svg>';
  carte.innerHTML =
    '<div class="souk-carte-visuel">' + badge + visuel + '</div>' +
    '<div class="souk-carte-corps"><h3>' + annonce.nom + "</h3>" + detail + prix +
    '<p class="souk-carte-lieu"><svg aria-hidden="true"><use href="#i-pin"/></svg>' +
    annonce.lieu + " • " + annonce.zone + "</p>" +
    '<button type="button" class="button button-outline voir-lieu" data-index="' + index + '">Voir le lieu</button></div>';
  return carte;
}

// Affiche les annonces qui correspondent à la catégorie et à la recherche
function afficherAnnonces() {
  var recherche = normaliser(champRecherche.value.trim());
  var visibles = ANNONCES.filter(function (annonce) {
    var bonneCategorie = categorieChoisie === "Tous" || annonce.categorie === categorieChoisie;
    // La recherche regarde le nom du produit et sa catégorie (« épices » trouve le Ras el Hanout)
    var bonNom = recherche === "" ||
      normaliser(annonce.nom).indexOf(recherche) !== -1 ||
      normaliser(annonce.categorie).indexOf(recherche) !== -1;
    return bonneCategorie && bonNom;
  });
  grille.innerHTML = "";
  visibles.forEach(function (annonce) {
    grille.appendChild(creerCarte(annonce, ANNONCES.indexOf(annonce)));
  });
  compte.textContent = visibles.length + (visibles.length > 1 ? " annonces" : " annonce");
  messageVide.hidden = visibles.length !== 0;
}

// La recherche filtre pendant qu'on tape, et aussi quand on touche Rechercher
champRecherche.addEventListener("input", afficherAnnonces);
document.querySelector("#bouton-rechercher").addEventListener("click", afficherAnnonces);

// Les puces de catégories : une seule active à la fois
document.querySelectorAll(".souk-puce").forEach(function (puce) {
  puce.addEventListener("click", function () {
    document.querySelectorAll(".souk-puce").forEach(function (autre) {
      autre.classList.remove("souk-puce-active");
    });
    puce.classList.add("souk-puce-active");
    categorieChoisie = puce.dataset.categorie;
    afficherAnnonces();
  });
});

// Fenêtre « Voir le lieu » : nom du lieu, zone, lien Google Maps
var fenetre = document.querySelector("#fenetre-lieu");
function ouvrirLieu(index) {
  var annonce = ANNONCES[index];
  document.querySelector("#lieu-nom").textContent = annonce.lieu;
  document.querySelector("#lieu-zone").innerHTML =
    '<svg aria-hidden="true"><use href="#i-pin"/></svg>' + annonce.zone;
  document.querySelector("#lieu-carte").href =
    "https://www.google.com/maps?q=" +
    encodeURIComponent(annonce.lieu + ", " + annonce.zone + ", Belfaa");
  fenetre.hidden = false;
  document.querySelector("#fermer-lieu").focus();
}
function fermerLieu() {
  fenetre.hidden = true;
}
// Un seul écouteur sur la grille : il attrape tous les boutons « Voir le lieu »
grille.addEventListener("click", function (evenement) {
  var bouton = evenement.target.closest(".voir-lieu");
  if (bouton) {
    ouvrirLieu(Number(bouton.dataset.index));
  }
});
// Fermer : le bouton ×, un clic sur le fond sombre, ou la touche Échap
document.querySelector("#fermer-lieu").addEventListener("click", fermerLieu);
fenetre.addEventListener("click", function (evenement) {
  if (evenement.target === fenetre) {
    fermerLieu();
  }
});
document.addEventListener("keydown", function (evenement) {
  if (evenement.key === "Escape" && !fenetre.hidden) {
    fermerLieu();
  }
});

// Le lien Souk Local est marqué actif dans le menu (le header arrive après la page,
// donc on attend son chargement avant de marquer le lien)
function marquerMenuActif() {
  var entete = document.querySelector("#site-header");
  if (!entete) {
    return;
  }
  function marquer() {
    var liens = entete.querySelectorAll('a[href$="souk-local.html"]');
    liens.forEach(function (lien) {
      lien.setAttribute("aria-current", "page");
      if (lien.classList.contains("nav-link")) {
        lien.classList.add("nav-link-active");
      }
    });
    return liens.length > 0;
  }
  if (marquer()) {
    return;
  }
  var observateur = new MutationObserver(function () {
    if (marquer()) {
      observateur.disconnect();
    }
  });
  observateur.observe(entete, { childList: true, subtree: true });
}
marquerMenuActif();

// Premier affichage : toutes les annonces
afficherAnnonces();
