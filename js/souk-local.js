// js/pages/souk-local.js : page Souk Local (TA-25)
// La page répond à « Où trouver ce produit aujourd'hui ? » :
// 1. L'utilisateur choisit une catégorie ou cherche un produit
//    (français, darija en lettres latines, tachelhit — interface en français).
// 2. On montre les lieux où le trouver, ouverts aujourd'hui d'abord,
//    et par distance si le GPS est activé, avec les produits dedans
//    et un bouton Google Maps.
// Pas de vendeurs, pas d'avis, pas de prix — sauf la bouteille de gaz (50 DH, prix fixe).
// Les autres produits affichent « Prix varié ».

// ===================== DONNÉES (en dur, pas de base de données pour l'instant) =====================

// Les lieux de Belfaa. joursOuverts : 0 = dimanche, 1 = lundi, ... 6 = samedi.
// lat/lng servent au tri par distance quand l'utilisateur active le GPS.
// Pour changer un lieu (nom, adresse, coordonnées, photo, lien Maps), on modifie sa ligne ici.
var LIEUX = [
  {
    id: "souk-el-had",
    nom: "Souk El Had",
    adresse: "2CXR+5RJ, Belfaa",
    horaires: "Dimanche uniquement",
    joursOuverts: [0],
    lat: 30.0479643,
    lng: -9.5579747,
    note: "Emplacement variable à l'intérieur du souk chaque dimanche.",
    image: "../assets/images/souk-local/souk-el-had.webp",
    icone: "i-carrot",
    maps: "https://maps.app.goo.gl/tu4ytU5VicUVjAGL6"
  },
  {
    id: "marche-poisson",
    nom: "Marché aux poissons",
    adresse: "2CXQ+JPR, P30, Belfaa",
    horaires: "Lundi à samedi — fermé le dimanche",
    joursOuverts: [1, 2, 3, 4, 5, 6],
    // Coordonnées approximatives (route P30) : à confirmer avec le point exact.
    lat: 30.0468,
    lng: -9.5635,
    note: "Marché quotidien (fermé le dimanche). Poisson frais posé sur la glace, vendu au poids.",
    image: "../assets/images/souk-local/marche-poisson.webp",
    icone: "i-poisson",
    maps: "https://maps.app.goo.gl/uPDhseNJ5aZ2hAKQ6"
  },
  {
    // Boutique d'alimentation (point donne par l'equipe, pas de fiche Google Maps).
    id: "bouddi",
    nom: "Bouddi — Produits alimentaires",
    adresse: "2CXQ+GGW, Belfaa",
    horaires: "Lundi à samedi (à confirmer)",
    joursOuverts: [1, 2, 3, 4, 5, 6],
    lat: 30.048872,
    lng: -9.561164,
    note: "Produits alimentaires du quotidien.",
    image: "../assets/images/souk-local/boutique-bouddi.webp",
    icone: "i-spice",
    maps: "https://maps.app.goo.gl/BosvbEmPASRFFey48"
  },
  {
    // Boutique d'alimentation (point donne par l'equipe, pas de fiche Google Maps).
    id: "gezro",
    nom: "Gezro — Marché alimentaire",
    adresse: "2CXQ+9V6, Belfaa",
    horaires: "Lundi à samedi (à confirmer)",
    joursOuverts: [1, 2, 3, 4, 5, 6],
    lat: 30.048414,
    lng: -9.560353,
    note: "Produits alimentaires du quotidien.",
    image: "../assets/images/souk-local/boutique-gezro.webp",
    icone: "i-spice",
    maps: "https://maps.app.goo.gl/kNwcoWHQtoW1EZyL8"
  },
  {
    // Superette avec fiche Google Maps : ouverte tous les jours, 9h-22h.
    id: "superette-boujmiaa",
    nom: "Superette Boujmiaa",
    adresse: "2CWP+QG3, Belfaa",
    horaires: "Tous les jours, 9h – 22h",
    joursOuverts: [0, 1, 2, 3, 4, 5, 6],
    lat: 30.0468994,
    lng: -9.563711,
    note: "Supérette — produits alimentaires du quotidien.",
    image: "../assets/images/souk-local/boutique-boujmiaa.webp",
    icone: "i-spice",
    maps: "https://maps.app.goo.gl/t53NHJYzS7S56VZ5A"
  },
  {
    // Emplacement exact pas encore confirmé : nom, adresse, coordonnées et lien Maps à mettre à jour ici.
    id: "marche-quotidien",
    nom: "Marché quotidien & commerces de proximité",
    adresse: "Belfaa (emplacement exact à confirmer)",
    horaires: "Lundi à samedi",
    joursOuverts: [1, 2, 3, 4, 5, 6],
    lat: 30.04971,
    lng: -9.56481,
    note: "Produits alimentaires du quotidien, boucheries et dépôts (hors légumes et fruits principaux).",
    image: null,
    icone: "i-spice",
    maps: "https://www.google.com/maps/search/?api=1&query=Belfaa%2C+Chtouka+A%C3%AFt+Baha"
  }
];

// Les catégories, avec leur photo. Pour en ajouter une : copier un bloc,
// changer id/nom/sous/image/lieux/alias. lieux = où on trouve cette catégorie.
// alias = mots de recherche (français, darija en lettres latines, tachelhit).
var CATEGORIES = [
  {
    id: "legumes-fruits",
    nom: "Légumes & Fruits",
    sous: "Menthe, herbes, légumes et fruits de saison",
    image: "../assets/images/souk-local/tomates-cerise.webp",
    icone: "i-carrot",
    lieux: ["souk-el-had", "marche-quotidien"],
    alias: ["legumes", "fruits", "khodra", "khadra", "menthe", "na3na3", "herbes", "coriandre", "persil", "tomates", "oranges"]
  },
  {
    id: "alimentation-epices",
    nom: "Alimentation générale & épices",
    sous: "Épices, miel, huile et bouteille de gaz",
    image: "../assets/images/souk-local/miel-thym.webp",
    icone: "i-spice",
    lieux: ["bouddi", "gezro", "superette-boujmiaa", "souk-el-had"],
    alias: ["alimentation", "epices", "3atriya", "gaz", "bota", "bouta", "lbota", "miel", "3sel", "huile", "zit", "argan", "farine", "d9i9", "atay", "sucre", "sokar", "epicerie", "hanout"]
  },
  {
    id: "viandes-volaille",
    nom: "Viandes & volaille",
    sous: "Poulet, bœuf, mouton, dindon",
    image: "../assets/images/souk-local/categorie-viandes.webp",
    icone: "i-viande",
    lieux: ["souk-el-had", "marche-quotidien"],
    alias: ["viande", "lham", "poulet", "djaj", "boeuf", "mouton", "ghanam", "agneau", "dindon", "dinde", "bibi", "boucherie", "aksum"]
  },
  {
    id: "poisson",
    nom: "Poisson",
    sous: "Sardines et poisson frais du jour",
    image: "../assets/images/souk-local/marche-poisson.webp",
    icone: "i-poisson",
    lieux: ["marche-poisson", "souk-el-had"],
    alias: ["poisson", "hout", "sardines", "sardine", "dorade", "maquereau", "aslm"]
  },
  {
    id: "animaux",
    nom: "Animaux",
    sous: "Poulets, moutons, vaches — dimanche uniquement",
    image: "../assets/images/souk-local/categorie-animaux.webp",
    icone: "i-animal",
    lieux: ["souk-el-had"],
    alias: ["animaux", "bahaim", "poulets vivants", "moutons", "vaches", "chevres"]
  },
  {
    id: "aliments-betail",
    nom: "Aliments bétail & céréales",
    sous: "Orge, son, sicalim, maïs, foin",
    image: "../assets/images/souk-local/categorie-betail.webp",
    icone: "i-betail",
    lieux: ["souk-el-had", "marche-quotidien"],
    alias: ["aliments betail", "3elf", "l3elf", "orge", "chair", "nkhala", "sicalim", "mais", "foin", "luzerne", "cereales"]
  },
  {
    id: "outils-construction",
    nom: "Outils de construction",
    sous: "Ciment, briques, fer, quincaillerie",
    image: "../assets/images/souk-local/categorie-outils.webp",
    icone: "i-outils",
    lieux: ["souk-el-had", "marche-quotidien"],
    alias: ["outils", "construction", "materiel", "droguerie", "quincaillerie", "ciment", "briques", "peinture", "fer"]
  },
  {
    id: "charbon",
    nom: "Charbon",
    sous: "Charbon de bois, en sac ou au détail",
    image: "../assets/images/souk-local/categorie-charbon.webp",
    icone: "i-charbon",
    lieux: ["souk-el-had", "marche-quotidien"],
    alias: ["charbon", "fakher", "lfakher"]
  }
];

// Les produits, rangés par catégorie, avec leur photo quand elle existe
// (sinon la photo de la catégorie s'affiche). prixFixe seulement quand le
// prix ne change pas (la bouteille de gaz) ; sinon « Prix varié ».
var PRODUITS = [
  // Légumes & Fruits
  { nom: "Tomates cerise", categorie: "legumes-fruits", image: "../assets/images/souk-local/tomates-cerise.webp", icone: "i-carrot", alias: ["tomates", "maticha"] },
  { nom: "Oranges Navel", categorie: "legumes-fruits", image: "../assets/images/souk-local/oranges-navel.webp", icone: "i-carrot", alias: ["oranges", "limoun", "agrumes"] },
  { nom: "Menthe fraîche", categorie: "legumes-fruits", image: null, icone: "i-carrot", alias: ["menthe", "na3na3"] },
  { nom: "Coriandre", categorie: "legumes-fruits", image: null, icone: "i-carrot", alias: ["coriandre", "9osbor"] },
  { nom: "Persil", categorie: "legumes-fruits", image: null, icone: "i-carrot", alias: ["persil", "ma3dnous"] },
  { nom: "Pommes de terre", categorie: "legumes-fruits", image: null, icone: "i-carrot", alias: ["pommes de terre", "batata"] },
  { nom: "Oignons", categorie: "legumes-fruits", image: null, icone: "i-carrot", alias: ["oignons", "basla"] },
  { nom: "Citrons", categorie: "legumes-fruits", image: null, icone: "i-carrot", alias: ["citrons", "hamed"] },
  // Alimentation générale & épices
  { nom: "Bouteille de gaz 12 kg", categorie: "alimentation-epices", prixFixe: "50 DH", image: "../assets/images/souk-local/bouteille-gaz.webp", icone: "i-gaz", alias: ["gaz", "bota", "bouta", "lbota", "butane"] },
  { nom: "Miel de thym", categorie: "alimentation-epices", image: "../assets/images/souk-local/miel-thym.webp", icone: "i-spice", alias: ["miel", "3sel", "tament"] },
  { nom: "Huile d'argan", categorie: "alimentation-epices", image: "../assets/images/souk-local/huile-argan.webp", icone: "i-spice", alias: ["argan", "huile", "zit argan"] },
  { nom: "Ras el Hanout", categorie: "alimentation-epices", image: "../assets/images/souk-local/ras-el-hanout.webp", icone: "i-spice", alias: ["ras el hanout", "epices", "3atriya"] },
  { nom: "Huile de table", categorie: "alimentation-epices", image: null, icone: "i-spice", alias: ["huile", "zit"] },
  { nom: "Huile d'olive", categorie: "alimentation-epices", image: null, icone: "i-spice", alias: ["huile olive", "zit zitoun"] },
  { nom: "Farine", categorie: "alimentation-epices", image: null, icone: "i-spice", alias: ["farine", "d9i9"] },
  { nom: "Thé", categorie: "alimentation-epices", image: null, icone: "i-spice", alias: ["atay"] },
  { nom: "Sucre", categorie: "alimentation-epices", image: null, icone: "i-spice", alias: ["sucre", "sokar"] },
  // Viandes & volaille
  { nom: "Poulet", categorie: "viandes-volaille", image: null, icone: "i-viande", alias: ["poulet", "djaj", "tayazit"] },
  { nom: "Bœuf", categorie: "viandes-volaille", image: null, icone: "i-viande", alias: ["boeuf", "lham bagri"] },
  { nom: "Mouton / Agneau", categorie: "viandes-volaille", image: null, icone: "i-viande", alias: ["mouton", "agneau", "ghanam", "lham"] },
  { nom: "Dindon", categorie: "viandes-volaille", image: null, icone: "i-viande", alias: ["dindon", "dinde", "bibi"] },
  // Poisson
  { nom: "Sardines", categorie: "poisson", image: null, icone: "i-poisson", alias: ["sardines", "sardine"] },
  { nom: "Dorade", categorie: "poisson", image: null, icone: "i-poisson", alias: ["dorade"] },
  { nom: "Maquereau", categorie: "poisson", image: null, icone: "i-poisson", alias: ["maquereau"] },
  { nom: "Poisson frais du jour", categorie: "poisson", image: null, icone: "i-poisson", alias: ["poisson", "hout"] },
  // Animaux (vivants)
  { nom: "Poulets vivants", categorie: "animaux", image: null, icone: "i-animal", alias: ["poulets vivants", "djaj hay"] },
  { nom: "Moutons", categorie: "animaux", image: null, icone: "i-animal", alias: ["moutons", "ghanam"] },
  { nom: "Vaches", categorie: "animaux", image: null, icone: "i-animal", alias: ["vaches", "bagra"] },
  { nom: "Chèvres", categorie: "animaux", image: null, icone: "i-animal", alias: ["chevres", "ma3za"] },
  // Aliments bétail & céréales
  { nom: "Orge (chaïr)", categorie: "aliments-betail", image: null, icone: "i-betail", alias: ["orge", "chair"] },
  { nom: "Son de blé (nkhala)", categorie: "aliments-betail", image: null, icone: "i-betail", alias: ["nkhala"] },
  { nom: "Sicalim (aliment composé)", categorie: "aliments-betail", image: null, icone: "i-betail", alias: ["sicalim", "aliment compose"] },
  { nom: "Maïs", categorie: "aliments-betail", image: null, icone: "i-betail", alias: ["mais", "dra"] },
  { nom: "Foin / Luzerne", categorie: "aliments-betail", image: null, icone: "i-betail", alias: ["foin", "luzerne", "fsa"] },
  // Outils de construction
  { nom: "Ciment", categorie: "outils-construction", image: null, icone: "i-outils", alias: ["ciment", "sima"] },
  { nom: "Briques", categorie: "outils-construction", image: null, icone: "i-outils", alias: ["briques", "yajour"] },
  { nom: "Fer à béton", categorie: "outils-construction", image: null, icone: "i-outils", alias: ["fer", "hadid"] },
  { nom: "Peinture", categorie: "outils-construction", image: null, icone: "i-outils", alias: ["peinture", "sbagha"] },
  { nom: "Quincaillerie", categorie: "outils-construction", image: null, icone: "i-outils", alias: ["quincaillerie", "droguerie"] },
  // Charbon
  { nom: "Charbon de bois", categorie: "charbon", image: null, icone: "i-charbon", alias: ["charbon", "fakher", "lfakher"] },
  { nom: "Charbon en sac", categorie: "charbon", image: null, icone: "i-charbon", alias: ["charbon sac", "fakher"] }
];

// ===================== LOGIQUE (recherche, jours, distance, tri) =====================

var JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];

// Met un texte en minuscules sans accents, pour comparer les recherches
// (« BÉTAIL », « betail » et « Bétail » donnent le même résultat).
function normaliser(texte) {
  return String(texte || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

// Vrai si la recherche correspond à un des textes (nom ou alias).
// On compare mot à mot (pas de morceaux de mots : « thé » ne doit pas
// trouver « menthe », ni « son » trouver « poisson »), mais le début
// d'un mot suffit pendant la frappe (« sard » trouve « sardines »).
function correspond(requete, textes) {
  var q = normaliser(requete);
  if (!q) {
    return false;
  }
  var textesNorm = textes.map(normaliser);
  if (q.length < 3) {
    return textesNorm.indexOf(q) !== -1;
  }
  var motsRequete = q.split(" ");
  var tousMots = [];
  for (var i = 0; i < textesNorm.length; i++) {
    var t = textesNorm[i];
    if (t === q || (q.length >= 4 && t.indexOf(q) !== -1)) {
      return true;
    }
    var motsTexte = t.split(" ");
    for (var j = 0; j < motsTexte.length; j++) {
      var mot = motsTexte[j];
      tousMots.push(mot);
      if (mot === q || mot.indexOf(q) === 0) {
        return true;
      }
      // Un alias qui est un mot entier de la recherche (« gaz » dans « bouteille de gaz »).
      if (mot.length >= 3 && motsRequete.indexOf(mot) !== -1) {
        return true;
      }
    }
  }
  // Recherche en plusieurs mots : chaque mot doit se retrouver quelque part.
  if (motsRequete.length > 1) {
    return motsRequete.every(function (motRequete) {
      return motRequete.length < 3 || tousMots.some(function (mot) {
        return mot === motRequete || mot.indexOf(motRequete) === 0;
      });
    });
  }
  return false;
}

function categorieParId(id) {
  for (var i = 0; i < CATEGORIES.length; i++) {
    if (CATEGORIES[i].id === id) {
      return CATEGORIES[i];
    }
  }
  return null;
}

function lieuParId(id) {
  for (var i = 0; i < LIEUX.length; i++) {
    if (LIEUX[i].id === id) {
      return LIEUX[i];
    }
  }
  return null;
}

function produitsDeCategorie(idCategorie) {
  return PRODUITS.filter(function (produit) {
    return produit.categorie === idCategorie;
  });
}

// Recherche libre : renvoie les catégories et les produits qui correspondent.
function chercher(requete) {
  var categories = CATEGORIES.filter(function (categorie) {
    return correspond(requete, [categorie.nom, categorie.sous].concat(categorie.alias));
  });
  var produits = PRODUITS.filter(function (produit) {
    return correspond(requete, [produit.nom].concat(produit.alias));
  });
  return { categories: categories, produits: produits };
}

// Un lieu est-il ouvert ce jour-là ? (0 = dimanche ... 6 = samedi)
function estOuvert(lieu, jour) {
  return lieu.joursOuverts.indexOf(jour) !== -1;
}

// Nom du prochain jour d'ouverture (pour le badge « Fermé — Ouvre dimanche »).
function prochainJourOuvert(lieu, jour) {
  for (var decalage = 1; decalage <= 7; decalage++) {
    var candidat = (jour + decalage) % 7;
    if (estOuvert(lieu, candidat)) {
      return JOURS[candidat];
    }
  }
  return "";
}

// Distance en mètres entre deux points GPS (formule de Haversine).
function distanceMetres(lat1, lng1, lat2, lng2) {
  var rayonTerre = 6371000;
  var rad = Math.PI / 180;
  var dLat = (lat2 - lat1) * rad;
  var dLng = (lng2 - lng1) * rad;
  var a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return rayonTerre * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Distance lisible : « 850 m » ou « 1,2 km ».
function formaterDistance(metres) {
  if (metres < 1000) {
    return Math.round(metres / 10) * 10 + " m";
  }
  return (metres / 1000).toFixed(1).replace(".", ",") + " km";
}

// Construit les résultats : une entrée par lieu, avec ses produits et sa distance.
// Tri : lieux ouverts aujourd'hui d'abord ; si le GPS est activé (position),
// les plus proches d'abord dans chaque groupe.
// categoriesTrouvees : catégories entières à montrer ; produitsTrouves : produits précis.
function construireResultats(categoriesTrouvees, produitsTrouves, jour, position) {
  var parLieu = {}; // id du lieu -> { lieu, produits: [], ordre, distance }
  var ordre = 0;

  function ajouter(lieuId, produits) {
    if (!parLieu[lieuId]) {
      var lieu = lieuParId(lieuId);
      parLieu[lieuId] = {
        lieu: lieu,
        produits: [],
        ordre: ordre++,
        distance: position ? distanceMetres(position.lat, position.lng, lieu.lat, lieu.lng) : null
      };
    }
    produits.forEach(function (produit) {
      if (parLieu[lieuId].produits.indexOf(produit) === -1) {
        parLieu[lieuId].produits.push(produit);
      }
    });
  }

  // Catégories entières : tous leurs produits, dans chacun de leurs lieux.
  categoriesTrouvees.forEach(function (categorie) {
    categorie.lieux.forEach(function (lieuId) {
      ajouter(lieuId, produitsDeCategorie(categorie.id));
    });
  });
  // Produits précis : dans les lieux de leur catégorie.
  produitsTrouves.forEach(function (produit) {
    var categorie = categorieParId(produit.categorie);
    if (categorie) {
      categorie.lieux.forEach(function (lieuId) {
        ajouter(lieuId, [produit]);
      });
    }
  });

  var resultats = Object.keys(parLieu).map(function (id) {
    return parLieu[id];
  });
  resultats.sort(function (a, b) {
    var ouvertA = estOuvert(a.lieu, jour) ? 0 : 1;
    var ouvertB = estOuvert(b.lieu, jour) ? 0 : 1;
    if (ouvertA !== ouvertB) {
      return ouvertA - ouvertB;
    }
    if (position) {
      return a.distance - b.distance;
    }
    return a.ordre - b.ordre;
  });
  // Le lieu le plus proche (GPS activé) reçoit le badge « Le plus proche ».
  if (position && resultats.length > 0) {
    var plusProche = resultats[0];
    resultats.forEach(function (resultat) {
      if (resultat.distance < plusProche.distance) {
        plusProche = resultat;
      }
    });
    plusProche.plusProche = true;
  }
  return resultats;
}

// ===================== AFFICHAGE =====================

// État de la page : ce qui est affiché, le jour utilisé, la position GPS.
var etat = { mode: null, categorieId: null, requete: "" }; // mode : null, "categorie" ou "recherche"
var simulerDimanche = false; // aperçu : voir la page comme un dimanche
var positionUtilisateur = null; // { lat, lng } quand le GPS est activé

function jourAffiche() {
  return simulerDimanche ? 0 : new Date().getDay();
}

function echapper(texte) {
  return String(texte)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function iconeSvg(nom) {
  return '<svg aria-hidden="true"><use href="#' + nom + '"/></svg>';
}

// Si une photo ne charge pas, on la remplace par l'icône prévue.
function brancherImagesSecours(conteneur) {
  conteneur.querySelectorAll("img[data-icone]").forEach(function (img) {
    img.addEventListener("error", function () {
      var remplacement = document.createElement("span");
      remplacement.className = img.getAttribute("data-classe-secours") || "souk-produit-icone";
      remplacement.innerHTML = iconeSvg(img.getAttribute("data-icone"));
      img.replaceWith(remplacement);
    });
  });
}

// Les cartes des catégories, en photos (grille 4x2, 2x4 sur téléphone).
function afficherCategories() {
  var grille = document.querySelector("#grille-categories");
  grille.innerHTML = CATEGORIES.map(function (categorie) {
    var active = etat.mode === "categorie" && etat.categorieId === categorie.id;
    var photo = categorie.image
      ? '<img src="' + categorie.image + '" alt="' + echapper(categorie.nom) + '" loading="lazy" data-icone="' + categorie.icone + '" data-classe-secours="souk-categorie-photo-icone">'
      : '<span class="souk-categorie-photo-icone">' + iconeSvg(categorie.icone) + "</span>";
    return (
      '<button type="button" class="souk-categorie' + (active ? " souk-categorie-active" : "") + '"' +
      ' data-categorie="' + categorie.id + '" aria-pressed="' + active + '">' +
      '<span class="souk-categorie-photo">' + photo + "</span>" +
      '<span class="souk-categorie-texte">' +
      '<span class="souk-categorie-nom">' + echapper(categorie.nom) + "</span>" +
      '<span class="souk-categorie-sous">' + echapper(categorie.sous) + "</span>" +
      "</span></button>"
    );
  }).join("");
  brancherImagesSecours(grille);
}

// Une ligne produit dans un lieu : sa photo (ou celle de sa catégorie), nom, prix.
function ligneProduit(produit) {
  var categorie = categorieParId(produit.categorie);
  var image = produit.image || (categorie ? categorie.image : null);
  var visuel = image
    ? '<img src="' + image + '" alt="' + echapper(produit.nom) + '" loading="lazy" data-icone="' + produit.icone + '" data-classe-secours="souk-produit-icone">'
    : '<span class="souk-produit-icone">' + iconeSvg(produit.icone) + "</span>";
  var prix = produit.prixFixe
    ? '<span class="souk-prix-fixe">' + echapper(produit.prixFixe) + " (Prix fixe)</span>"
    : '<span class="souk-prix-varie">Prix varié</span>';
  return '<li class="souk-produit">' + visuel + '<span class="souk-produit-nom">' + echapper(produit.nom) + "</span>" + prix + "</li>";
}

// La ligne compacte d'un lieu : photo, nom, badges, adresse et boutons
// toujours visibles ; la note et les produits se déplient en accordéon.
// autoOuvrir : vrai quand il n'y a qu'un seul lieu (on le déplie d'office).
function carteLieu(resultat, jour, autoOuvrir) {
  var lieu = resultat.lieu;
  var ouvert = estOuvert(lieu, jour);
  var badges = ouvert
    ? '<span class="souk-badge-ouvert">● Ouvert aujourd\'hui</span>'
    : '<span class="souk-badge-ferme">● Fermé — Ouvre ' + prochainJourOuvert(lieu, jour) + "</span>";
  if (resultat.plusProche) {
    badges += '<span class="souk-badge-proche">Le plus proche</span>';
  }
  var photo = lieu.image
    ? '<img class="souk-lieu-photo" src="' + lieu.image + '" alt="' + echapper(lieu.nom) + '" loading="lazy" data-icone="' + lieu.icone + '" data-classe-secours="souk-lieu-photo-icone">'
    : '<span class="souk-lieu-photo-icone">' + iconeSvg(lieu.icone) + "</span>";
  var distance = resultat.distance !== null && resultat.distance !== undefined
    ? ' · <span class="souk-lieu-distance">à ' + formaterDistance(resultat.distance) + "</span>"
    : "";
  var classes = "souk-lieu" + (ouvert ? "" : " souk-lieu-ferme") + (autoOuvrir ? " souk-lieu-ouvert" : "");
  return (
    '<article class="' + classes + '">' +
    '<div class="souk-lieu-entete">' +
    photo +
    '<div class="souk-lieu-info">' +
    '<h3 class="souk-lieu-nom">' + echapper(lieu.nom) + "</h3>" +
    '<span class="souk-lieu-badges">' + badges + "</span>" +
    '<p class="souk-lieu-meta">' + iconeSvg("i-pin") + echapper(lieu.adresse) + distance +
    " · " + echapper(lieu.horaires) + "</p>" +
    "</div>" +
    '<div class="souk-lieu-actions">' +
    '<a class="souk-voir-lieu" href="' + lieu.maps + '" target="_blank" rel="noopener">Voir le lieu</a>' +
    '<button type="button" class="souk-lieu-toggle" aria-expanded="' + (autoOuvrir ? "true" : "false") + '">Produits &amp; infos (' +
    resultat.produits.length + ") " + iconeSvg("i-chevron") + "</button>" +
    "</div></div>" +
    '<div class="souk-lieu-corps"><div class="souk-lieu-corps-inner">' +
    '<p class="souk-lieu-note">' + echapper(lieu.note) + "</p>" +
    listeProduits(resultat.produits) +
    "</div></div></article>"
  );
}

// Liste des produits d'un lieu : 4 visibles d'abord (Miller), le reste
// se déplie avec le bouton « Voir tous les produits ».
function listeProduits(produits) {
  var visibles = produits.slice(0, 4).map(ligneProduit).join("");
  if (produits.length <= 4) {
    return '<ul class="souk-produits">' + visibles + "</ul>";
  }
  var suite = produits.slice(4).map(function (produit) {
    return ligneProduit(produit).replace('class="souk-produit"', 'class="souk-produit souk-produit-suite" hidden');
  }).join("");
  return (
    '<ul class="souk-produits">' + visibles + suite + "</ul>" +
    '<button type="button" class="souk-voir-tout" aria-expanded="false">Voir tous les produits (' +
    produits.length + ")</button>"
  );
}

// Affiche les résultats selon l'état (catégorie choisie ou recherche).
function afficherResultats() {
  var section = document.querySelector("#resultats");
  var jour = jourAffiche();

  // Jour affiché dans l'en-tête des catégories et dans la barre de filtre.
  var libelleJour = simulerDimanche
    ? "Aperçu : dimanche"
    : "Aujourd'hui : " + JOURS[new Date().getDay()];
  document.querySelector("#jour-actuel").textContent = libelleJour;
  document.querySelector("#filtre-jour").textContent = libelleJour;

  if (!etat.mode) {
    section.hidden = true;
    afficherCategories();
    return;
  }

  var categoriesTrouvees = [];
  var produitsTrouves = [];
  var libelleFiltre = "";
  if (etat.mode === "categorie") {
    var categorie = categorieParId(etat.categorieId);
    categoriesTrouvees = categorie ? [categorie] : [];
    libelleFiltre = "Catégorie : " + (categorie ? categorie.nom : "");
  } else {
    var trouves = chercher(etat.requete);
    categoriesTrouvees = trouves.categories;
    produitsTrouves = trouves.produits;
    libelleFiltre = "Recherche : « " + etat.requete + " »";
  }

  // Barre de filtre actif : pilule avec un × pour retirer.
  document.querySelector("#filtre-pilule").innerHTML =
    echapper(libelleFiltre) +
    ' <button type="button" id="retirer-filtre" aria-label="Retirer le filtre">×</button>';
  document.querySelector("#retirer-filtre").addEventListener("click", reinitialiser);

  // Avis spécial : les animaux vivants sont vendus le dimanche à Souk El Had.
  var alerte = document.querySelector("#alerte-resultats");
  var concerneAnimaux =
    (etat.mode === "categorie" && etat.categorieId === "animaux") ||
    categoriesTrouvees.some(function (c) { return c.id === "animaux"; }) ||
    produitsTrouves.some(function (p) { return p.categorie === "animaux"; });
  if (concerneAnimaux && jour !== 0) {
    alerte.textContent = "Les animaux vivants sont vendus le dimanche à Souk El Had.";
    alerte.hidden = false;
  } else {
    alerte.hidden = true;
  }

  var resultats = construireResultats(categoriesTrouvees, produitsTrouves, jour, positionUtilisateur);
  var liste = document.querySelector("#liste-lieux");
  var unSeulLieu = resultats.length === 1;
  liste.innerHTML = resultats.map(function (resultat) {
    return carteLieu(resultat, jour, unSeulLieu);
  }).join("");
  brancherImagesSecours(liste);
  document.querySelector("#aucun-resultat").hidden = resultats.length > 0;
  section.hidden = false;
  afficherCategories();
}

// Fait défiler jusqu'aux résultats (sans animation si l'utilisateur les a réduites).
function defilerVersResultats() {
  var reduire = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelector("#resultats").scrollIntoView({
    behavior: reduire ? "auto" : "smooth",
    block: "start"
  });
}

// Choisir une catégorie.
function choisirCategorie(id) {
  etat = { mode: "categorie", categorieId: id, requete: "" };
  document.querySelector("#recherche").value = "";
  afficherResultats();
  defilerVersResultats();
}

// Lancer une recherche libre.
function lancerRecherche(requete, defiler) {
  var q = requete.trim();
  if (!q) {
    reinitialiser();
    return;
  }
  etat = { mode: "recherche", categorieId: null, requete: q };
  afficherResultats();
  if (defiler) {
    defilerVersResultats();
  }
}

// Retour aux catégories (bouton « ← Toutes les catégories » ou × de la pilule).
function reinitialiser() {
  etat = { mode: null, categorieId: null, requete: "" };
  document.querySelector("#recherche").value = "";
  afficherResultats();
}

// ===================== ÉVÉNEMENTS =====================

// Clic sur une carte catégorie (délégation : les cartes sont régénérées).
document.querySelector("#grille-categories").addEventListener("click", function (evenement) {
  var carte = evenement.target.closest("[data-categorie]");
  if (carte) {
    choisirCategorie(carte.getAttribute("data-categorie"));
  }
});

// Recherche en direct pendant la frappe, avec un petit délai.
// Chaque frappe annule le délai précédent : pas d'attente, pas de saccade.
var minuteurRecherche = null;
var champRecherche = document.querySelector("#recherche");
champRecherche.addEventListener("input", function () {
  clearTimeout(minuteurRecherche);
  var valeur = champRecherche.value;
  minuteurRecherche = setTimeout(function () {
    if (valeur.trim()) {
      lancerRecherche(valeur, false);
    } else if (etat.mode === "recherche") {
      reinitialiser();
    }
  }, 150);
});
champRecherche.addEventListener("keydown", function (evenement) {
  if (evenement.key === "Enter") {
    clearTimeout(minuteurRecherche);
    lancerRecherche(champRecherche.value, true);
  }
});
document.querySelector("#bouton-rechercher").addEventListener("click", function () {
  clearTimeout(minuteurRecherche);
  lancerRecherche(champRecherche.value, true);
});

// Pilules « Populaire » : remplissent la recherche et la lancent.
document.querySelectorAll(".souk-populaire").forEach(function (pilule) {
  pilule.addEventListener("click", function () {
    var requete = pilule.getAttribute("data-recherche");
    champRecherche.value = requete;
    lancerRecherche(requete, true);
  });
});

// Retour aux catégories.
document.querySelector("#retour-categories").addEventListener("click", reinitialiser);

// Aperçu du dimanche : voir la page comme un dimanche (souk ouvert, poisson fermé).
document.querySelector("#bascule-jour").addEventListener("click", function () {
  simulerDimanche = !simulerDimanche;
  this.setAttribute("aria-pressed", simulerDimanche);
  this.textContent = simulerDimanche ? "Revenir à aujourd'hui" : "Simuler dimanche";
  afficherResultats();
});

// GPS « Près de moi » : demande la position, puis trie par distance
// (lieux ouverts d'abord) et marque le plus proche. Un second clic désactive.
document.querySelector("#bouton-gps").addEventListener("click", function () {
  var bouton = this;
  var statut = document.querySelector("#gps-statut");
  if (positionUtilisateur) {
    positionUtilisateur = null;
    bouton.setAttribute("aria-pressed", "false");
    bouton.textContent = "Près de moi";
    statut.hidden = true;
    afficherResultats();
    return;
  }
  if (!navigator.geolocation) {
    statut.textContent = "La géolocalisation n'est pas disponible sur cet appareil.";
    statut.hidden = false;
    return;
  }
  bouton.textContent = "Localisation…";
  navigator.geolocation.getCurrentPosition(
    function (position) {
      positionUtilisateur = { lat: position.coords.latitude, lng: position.coords.longitude };
      bouton.setAttribute("aria-pressed", "true");
      bouton.textContent = "Position activée";
      statut.hidden = true;
      afficherResultats();
    },
    function () {
      bouton.textContent = "Près de moi";
      statut.textContent = "Position non disponible — les lieux restent triés par ouverture.";
      statut.hidden = false;
    },
    { timeout: 8000 }
  );
});

// Accordéon des lieux : clic sur « Produits & infos (N) » ou sur l'en-tête de la
// ligne (sauf le lien « Voir le lieu », qui ouvre Google Maps).
document.querySelector("#liste-lieux").addEventListener("click", function (evenement) {
  if (evenement.target.closest(".souk-voir-lieu")) {
    return;
  }
  var voirTout = evenement.target.closest(".souk-voir-tout");
  if (voirTout) {
    var articleTout = voirTout.closest(".souk-lieu");
    var deplie = voirTout.getAttribute("aria-expanded") !== "true";
    articleTout.querySelectorAll(".souk-produit-suite").forEach(function (item) {
      item.hidden = !deplie;
    });
    voirTout.setAttribute("aria-expanded", deplie);
    voirTout.textContent = deplie
      ? "Voir moins de produits"
      : "Voir tous les produits (" + articleTout.querySelectorAll(".souk-produit").length + ")";
    return;
  }
  var entete = evenement.target.closest(".souk-lieu-entete");
  if (!entete) {
    return;
  }
  var article = entete.parentElement;
  var bouton = article.querySelector(".souk-lieu-toggle");
  var ouvert = article.classList.toggle("souk-lieu-ouvert");
  bouton.setAttribute("aria-expanded", ouvert);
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

// Premier affichage : les catégories, avec le jour d'aujourd'hui.
afficherResultats();
