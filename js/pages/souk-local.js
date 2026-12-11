// js/pages/souk-local.js : page Souk Local (TA-25)
// La page répond à « Où trouver ce produit aujourd'hui ? » :
// 1. L'utilisateur choisit une catégorie ou cherche un produit
//    (français, darija en lettres latines ou arabes, arabe, tachelhit).
// 2. On montre les lieux où le trouver, ouverts aujourd'hui d'abord,
//    avec les produits dedans et un bouton Google Maps.
// Pas de vendeurs, pas d'avis, pas de prix — sauf la bouteille de gaz (50 DH, prix fixe).
// Les autres produits affichent « Prix varié ».

// ===================== DONNÉES (en dur, pas de base de données pour l'instant) =====================

// Les lieux de Belfaa. joursOuverts : 0 = dimanche, 1 = lundi, ... 6 = samedi.
// Pour changer un lieu (nom, adresse, photo, lien Maps), on modifie juste sa ligne ici.
var LIEUX = [
  {
    id: "souk-el-had",
    nom: "Souk El Had",
    sousTitre: "سوق الأحد — بلفاع",
    adresse: "2CXR+5RJ, Belfaa",
    horaires: "Dimanche uniquement",
    joursOuverts: [0],
    note: "Emplacement variable à l'intérieur du souk chaque dimanche.",
    image: "../assets/images/souk-local/souk-el-had.webp",
    icone: "i-carrot",
    maps: "https://maps.app.goo.gl/tu4ytU5VicUVjAGL6"
  },
  {
    id: "marche-poisson",
    nom: "Marché aux poissons",
    sousTitre: "سوق السمك — Fish Market",
    adresse: "2CXQ+JPR, P30, Belfaa",
    horaires: "Lundi à samedi — fermé le dimanche",
    joursOuverts: [1, 2, 3, 4, 5, 6],
    note: "Marché quotidien (fermé le dimanche). Poisson frais posé sur la glace, vendu au poids.",
    image: "../assets/images/souk-local/marche-poisson.webp",
    icone: "i-poisson",
    maps: "https://maps.app.goo.gl/uPDhseNJ5aZ2hAKQ6"
  },
  {
    // Emplacement exact pas encore confirmé : nom, adresse et lien Maps à mettre à jour ici.
    id: "marche-quotidien",
    nom: "Marché quotidien & commerces de proximité",
    sousTitre: "",
    adresse: "Belfaa (emplacement exact à confirmer)",
    horaires: "Lundi à samedi",
    joursOuverts: [1, 2, 3, 4, 5, 6],
    note: "Produits alimentaires du quotidien, boucheries et dépôts (hors légumes/fruits principaux).",
    image: null,
    icone: "i-spice",
    maps: "https://www.google.com/maps/search/?api=1&query=Belfaa%2C+Chtouka+A%C3%AFt+Baha"
  }
];

// Les catégories. Pour en ajouter une : copier un bloc, changer id/nom/sous/icone/lieux/alias.
// lieux = où on trouve cette catégorie. alias = mots de recherche (français, darija, arabe, tachelhit).
var CATEGORIES = [
  {
    id: "legumes-fruits",
    nom: "Légumes & Fruits",
    sous: "الخضرة، الفواكه، النعناع",
    icone: "i-carrot",
    lieux: ["souk-el-had", "marche-quotidien"],
    alias: ["legumes", "fruits", "khodra", "khadra", "الخضرة", "الفواكه", "menthe", "na3na3", "النعناع", "herbes", "coriandre", "persil", "tomates", "oranges"]
  },
  {
    id: "alimentation-epices",
    nom: "Alimentation Générale & Épices",
    sous: "مواد غذائية، العطرية، البوطة (50 DH)",
    icone: "i-spice",
    lieux: ["souk-el-had", "marche-quotidien"],
    alias: ["alimentation", "epices", "3atriya", "العطرية", "مواد غذائية", "gaz", "bota", "bouta", "lbota", "البوطة", "miel", "3sel", "العسل", "huile", "zit", "الزيت", "argan", "farine", "d9i9", "الدقيق", "atay", "أتاي", "sucre", "sokar", "السكر", "epicerie", "hanout"]
  },
  {
    id: "viandes-volaille",
    nom: "Viandes & Volaille",
    sous: "اللحم، الدجاج، الغنم، الديك الرومي",
    icone: "i-viande",
    lieux: ["souk-el-had", "marche-quotidien"],
    alias: ["viande", "lham", "اللحم", "poulet", "djaj", "الدجاج", "boeuf", "mouton", "ghanam", "الغنم", "agneau", "dindon", "dinde", "bibi", "الديك الرومي", "boucherie", "aksum"]
  },
  {
    id: "poisson",
    nom: "Poisson",
    sous: "الحوت / سوق السمك",
    icone: "i-poisson",
    lieux: ["marche-poisson", "souk-el-had"],
    alias: ["poisson", "hout", "الحوت", "سوق السمك", "sardines", "sardine", "dorade", "maquereau", "aslm"]
  },
  {
    id: "animaux",
    nom: "Animaux (Vivants)",
    sous: "البهائم والدجاج الحي — Dimanche uniquement",
    icone: "i-animal",
    lieux: ["souk-el-had"],
    alias: ["animaux", "bahaïm", "البهائم", "poulets vivants", "moutons", "vaches", "chevres", "الدجاج الحي"]
  },
  {
    id: "aliments-betail",
    nom: "Aliments Bétail & Céréales",
    sous: "العلف، الشعير، النخالة، السيكاليم",
    icone: "i-betail",
    lieux: ["souk-el-had", "marche-quotidien"],
    alias: ["aliments betail", "3elf", "l3elf", "العلف", "orge", "chair", "الشعير", "nkhala", "النخالة", "sicalim", "السيكاليم", "mais", "foin", "luzerne", "cereales"]
  },
  {
    id: "outils-construction",
    nom: "Outils de Construction",
    sous: "ماتريال البني والدروكري",
    icone: "i-outils",
    lieux: ["souk-el-had", "marche-quotidien"],
    alias: ["outils", "construction", "materiel", "ماتريال البني", "الدروكري", "droguerie", "quincaillerie", "ciment", "briques", "peinture", "fer"]
  },
  {
    id: "charbon",
    nom: "Charbon",
    sous: "الفاخر",
    icone: "i-charbon",
    lieux: ["souk-el-had", "marche-quotidien"],
    alias: ["charbon", "fakher", "lfakher", "الفاخر"]
  }
];

// Les produits, rangés par catégorie. prixFixe seulement quand le prix ne change pas
// (la bouteille de gaz) ; sinon la page affiche « Prix varié ».
var PRODUITS = [
  // Légumes & Fruits
  { nom: "Tomates cerise", categorie: "legumes-fruits", image: "../assets/images/souk-local/tomates-cerise.webp", icone: "i-carrot", alias: ["tomates", "maticha", "مطيشة"] },
  { nom: "Oranges Navel", categorie: "legumes-fruits", image: "../assets/images/souk-local/oranges-navel.webp", icone: "i-carrot", alias: ["oranges", "limoun", "الليمون", "agrumes"] },
  { nom: "Menthe fraîche", categorie: "legumes-fruits", image: null, icone: "i-carrot", alias: ["menthe", "na3na3", "النعناع"] },
  { nom: "Coriandre", categorie: "legumes-fruits", image: null, icone: "i-carrot", alias: ["coriandre", "9osbor", "القزبر"] },
  { nom: "Persil", categorie: "legumes-fruits", image: null, icone: "i-carrot", alias: ["persil", "ma3dnous", "المعدنوس"] },
  { nom: "Pommes de terre", categorie: "legumes-fruits", image: null, icone: "i-carrot", alias: ["pommes de terre", "batata", "بطاطا"] },
  { nom: "Oignons", categorie: "legumes-fruits", image: null, icone: "i-carrot", alias: ["oignons", "basla", "البصلة"] },
  { nom: "Citrons", categorie: "legumes-fruits", image: null, icone: "i-carrot", alias: ["citrons", "hamed", "الحامض"] },
  // Alimentation Générale & Épices
  { nom: "Bouteille de gaz 12 kg", categorie: "alimentation-epices", prixFixe: "50 DH", image: "../assets/images/souk-local/bouteille-gaz.webp", icone: "i-gaz", alias: ["gaz", "bota", "bouta", "lbota", "البوطة", "butane"] },
  { nom: "Miel de thym", categorie: "alimentation-epices", image: "../assets/images/souk-local/miel-thym.webp", icone: "i-spice", alias: ["miel", "3sel", "العسل", "tament"] },
  { nom: "Huile d'argan", categorie: "alimentation-epices", image: "../assets/images/souk-local/huile-argan.webp", icone: "i-spice", alias: ["argan", "huile", "zit argan"] },
  { nom: "Ras el Hanout", categorie: "alimentation-epices", image: "../assets/images/souk-local/ras-el-hanout.webp", icone: "i-spice", alias: ["ras el hanout", "epices", "3atriya", "العطرية"] },
  { nom: "Huile de table", categorie: "alimentation-epices", image: null, icone: "i-spice", alias: ["huile", "zit", "الزيت"] },
  { nom: "Huile d'olive", categorie: "alimentation-epices", image: null, icone: "i-spice", alias: ["huile olive", "zit zitoun", "زيت الزيتون"] },
  { nom: "Farine", categorie: "alimentation-epices", image: null, icone: "i-spice", alias: ["farine", "d9i9", "الدقيق"] },
  { nom: "Thé", categorie: "alimentation-epices", image: null, icone: "i-spice", alias: ["atay", "أتاي"] },
  { nom: "Sucre", categorie: "alimentation-epices", image: null, icone: "i-spice", alias: ["sucre", "sokar", "السكر"] },
  // Viandes & Volaille
  { nom: "Poulet", categorie: "viandes-volaille", image: null, icone: "i-viande", alias: ["poulet", "djaj", "الدجاج", "tayazit"] },
  { nom: "Bœuf", categorie: "viandes-volaille", image: null, icone: "i-viande", alias: ["boeuf", "lham bagri", "لحم البقر"] },
  { nom: "Mouton / Agneau", categorie: "viandes-volaille", image: null, icone: "i-viande", alias: ["mouton", "agneau", "ghanam", "الغنم", "lham"] },
  { nom: "Dindon", categorie: "viandes-volaille", image: null, icone: "i-viande", alias: ["dindon", "dinde", "bibi", "الديك الرومي"] },
  // Poisson
  { nom: "Sardines", categorie: "poisson", image: null, icone: "i-poisson", alias: ["sardines", "sardine", "السردين"] },
  { nom: "Dorade", categorie: "poisson", image: null, icone: "i-poisson", alias: ["dorade", "الدنيس"] },
  { nom: "Maquereau", categorie: "poisson", image: null, icone: "i-poisson", alias: ["maquereau", "كابايلا"] },
  { nom: "Poisson frais du jour", categorie: "poisson", image: null, icone: "i-poisson", alias: ["poisson", "hout", "الحوت"] },
  // Animaux (vivants)
  { nom: "Poulets vivants", categorie: "animaux", image: null, icone: "i-animal", alias: ["poulets vivants", "djaj hay", "الدجاج الحي"] },
  { nom: "Moutons", categorie: "animaux", image: null, icone: "i-animal", alias: ["moutons", "ghanam", "الغنم"] },
  { nom: "Vaches", categorie: "animaux", image: null, icone: "i-animal", alias: ["vaches", "bagra", "البقر"] },
  { nom: "Chèvres", categorie: "animaux", image: null, icone: "i-animal", alias: ["chevres", "ma3za", "المعز"] },
  // Aliments Bétail & Céréales
  { nom: "Orge (chaïr)", categorie: "aliments-betail", image: null, icone: "i-betail", alias: ["orge", "chair", "الشعير"] },
  { nom: "Son de blé (nkhala)", categorie: "aliments-betail", image: null, icone: "i-betail", alias: ["nkhala", "النخالة"] },
  { nom: "Sicalim (aliment composé)", categorie: "aliments-betail", image: null, icone: "i-betail", alias: ["sicalim", "السيكاليم", "aliment compose"] },
  { nom: "Maïs", categorie: "aliments-betail", image: null, icone: "i-betail", alias: ["mais", "dra", "الذرة"] },
  { nom: "Foin / Luzerne", categorie: "aliments-betail", image: null, icone: "i-betail", alias: ["foin", "luzerne", "fsa", "الفصة"] },
  // Outils de Construction
  { nom: "Ciment", categorie: "outils-construction", image: null, icone: "i-outils", alias: ["ciment", "sima", "السيما"] },
  { nom: "Briques", categorie: "outils-construction", image: null, icone: "i-outils", alias: ["briques", "yajour", "الياجور"] },
  { nom: "Fer à béton", categorie: "outils-construction", image: null, icone: "i-outils", alias: ["fer", "hadid", "الحديد"] },
  { nom: "Peinture", categorie: "outils-construction", image: null, icone: "i-outils", alias: ["peinture", "sbagha", "الصباغة"] },
  { nom: "Quincaillerie", categorie: "outils-construction", image: null, icone: "i-outils", alias: ["quincaillerie", "droguerie", "الدروكري"] },
  // Charbon
  { nom: "Charbon de bois", categorie: "charbon", image: null, icone: "i-charbon", alias: ["charbon", "fakher", "lfakher", "الفاخر"] },
  { nom: "Charbon en sac", categorie: "charbon", image: null, icone: "i-charbon", alias: ["charbon sac", "fakher", "الفاخر"] }
];

// ===================== LOGIQUE (recherche, jours, tri) =====================

var JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];

// Met un texte en minuscules sans accents, pour comparer les recherches
// ("BÉTAIL", "betail" et "Bétail" donnent le même résultat).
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

// Construit les résultats : une entrée par lieu, avec ses produits,
// triée lieux ouverts aujourd'hui d'abord.
// categoriesTrouvees : catégories entières à montrer ; produitsTrouves : produits précis.
function construireResultats(categoriesTrouvees, produitsTrouves, jour) {
  var parLieu = {}; // id du lieu -> { lieu, produits: [], ordre }
  var ordre = 0;

  function ajouter(lieuId, produits) {
    if (!parLieu[lieuId]) {
      parLieu[lieuId] = { lieu: lieuParId(lieuId), produits: [], ordre: ordre++ };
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
  // Ouverts d'abord ; à égalité, l'ordre d'arrivée est gardé.
  resultats.sort(function (a, b) {
    var ouvertA = estOuvert(a.lieu, jour) ? 0 : 1;
    var ouvertB = estOuvert(b.lieu, jour) ? 0 : 1;
    return ouvertA - ouvertB || a.ordre - b.ordre;
  });
  return resultats;
}

// ===================== AFFICHAGE =====================

// État de la page : ce qui est affiché, et le jour utilisé pour ouvert/fermé.
var etat = { mode: null, categorieId: null, requete: "" }; // mode : null, "categorie" ou "recherche"
var etatPrecedent = null; // pour le bouton « Annuler »
var simulerDimanche = false; // aperçu : voir la page comme un dimanche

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

// Les cartes des catégories (grille 4x2 sur ordinateur, 2x4 sur téléphone).
function afficherCategories() {
  var grille = document.querySelector("#grille-categories");
  grille.innerHTML = CATEGORIES.map(function (categorie) {
    var active = etat.mode === "categorie" && etat.categorieId === categorie.id;
    return (
      '<button type="button" class="souk-categorie' + (active ? " souk-categorie-active" : "") + '"' +
      ' data-categorie="' + categorie.id + '" aria-pressed="' + active + '">' +
      '<span class="souk-categorie-icone">' + iconeSvg(categorie.icone) + "</span>" +
      '<span class="souk-categorie-nom">' + echapper(categorie.nom) + "</span>" +
      '<span class="souk-categorie-sous">' + echapper(categorie.sous) + "</span>" +
      "</button>"
    );
  }).join("");
}

// Une ligne produit dans un lieu : photo (paresseuse) ou icône, nom, prix.
function ligneProduit(produit) {
  var visuel = produit.image
    ? '<img src="' + produit.image + '" alt="' + echapper(produit.nom) + '" loading="lazy" data-icone="' + produit.icone + '">'
    : '<span class="souk-produit-icone">' + iconeSvg(produit.icone) + "</span>";
  var prix = produit.prixFixe
    ? '<span class="souk-prix-fixe">' + echapper(produit.prixFixe) + " (Prix fixe)</span>"
    : '<span class="souk-prix-varie">Prix varié</span>';
  return '<li class="souk-produit">' + visuel + '<span class="souk-produit-nom">' + echapper(produit.nom) + "</span>" + prix + "</li>";
}

// La carte d'un lieu : photo, nom, badge ouvert/fermé, note, produits, bouton Maps.
// Au-delà de 4 produits, le reste se déplie avec « Voir tout ».
function carteLieu(resultat, jour) {
  var lieu = resultat.lieu;
  var ouvert = estOuvert(lieu, jour);
  var badge = ouvert
    ? '<span class="souk-badge-ouvert">● Ouvert aujourd\'hui</span>'
    : '<span class="souk-badge-ferme">● Fermé — Ouvre ' + prochainJourOuvert(lieu, jour) + "</span>";
  var visuel = lieu.image
    ? '<img src="' + lieu.image + '" alt="' + echapper(lieu.nom) + '" loading="lazy" data-icone="' + lieu.icone + '">'
    : '<span class="souk-lieu-visuel-icone">' + iconeSvg(lieu.icone) + "</span>";
  var premiers = resultat.produits.slice(0, 4);
  var suite = resultat.produits.slice(4);
  var html =
    '<article class="souk-lieu' + (ouvert ? "" : " souk-lieu-ferme") + '">' +
    '<div class="souk-lieu-visuel">' + visuel + "</div>" +
    '<div class="souk-lieu-corps">' +
    '<div class="souk-lieu-entete"><h3 class="souk-lieu-nom">' + echapper(lieu.nom) +
    (lieu.sousTitre ? ' <span dir="auto">' + echapper(lieu.sousTitre) + "</span>" : "") +
    "</h3>" + badge + "</div>" +
    '<p class="souk-lieu-adresse">' + iconeSvg("i-pin") + echapper(lieu.adresse) + "</p>" +
    '<p class="souk-lieu-horaires">' + iconeSvg("i-horloge") + echapper(lieu.horaires) + "</p>" +
    '<p class="souk-lieu-note">' + echapper(lieu.note) + "</p>" +
    '<ul class="souk-produits">' + premiers.map(ligneProduit).join("") + "</ul>";
  if (suite.length > 0) {
    html +=
      '<div class="souk-produits-suite"><ul>' + suite.map(ligneProduit).join("") + "</ul></div>" +
      '<button type="button" class="souk-deplier" aria-expanded="false">Voir tout (' +
      resultat.produits.length + " produits) " + iconeSvg("i-chevron") + "</button>";
  }
  html +=
    '<div class="souk-lieu-actions"><a class="button" href="' + lieu.maps +
    '" target="_blank" rel="noopener">Itinéraire Google Maps</a></div>' +
    "</div></article>";
  return html;
}

// Si une photo ne charge pas, on la remplace par l'icône du lieu/produit.
function brancherImagesSecours(conteneur) {
  conteneur.querySelectorAll("img[data-icone]").forEach(function (img) {
    img.addEventListener("error", function () {
      var remplacement = document.createElement("span");
      remplacement.className = img.closest(".souk-lieu-visuel") ? "souk-lieu-visuel-icone" : "souk-produit-icone";
      remplacement.innerHTML = iconeSvg(img.getAttribute("data-icone"));
      img.replaceWith(remplacement);
    });
  });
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

  // Alerte spéciale : les animaux vivants, dimanche uniquement.
  var alerte = document.querySelector("#alerte-resultats");
  var concerneAnimaux =
    (etat.mode === "categorie" && etat.categorieId === "animaux") ||
    categoriesTrouvees.some(function (c) { return c.id === "animaux"; }) ||
    produitsTrouves.some(function (p) { return p.categorie === "animaux"; });
  if (concerneAnimaux && jour !== 0) {
    alerte.textContent = "Disponible uniquement le dimanche à Souk El Had.";
    alerte.hidden = false;
  } else {
    alerte.hidden = true;
  }

  var resultats = construireResultats(categoriesTrouvees, produitsTrouves, jour);
  var liste = document.querySelector("#liste-lieux");
  liste.innerHTML = resultats.map(function (resultat) {
    return carteLieu(resultat, jour);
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

// Pilule « Annuler » : visible quelques secondes après un retrait de filtre.
var minuteurAnnuler = null;
function montrerAnnuler() {
  var pilule = document.querySelector("#pilule-annuler");
  pilule.hidden = false;
  clearTimeout(minuteurAnnuler);
  minuteurAnnuler = setTimeout(function () {
    pilule.hidden = true;
    etatPrecedent = null;
  }, 4500);
}
function cacherAnnuler() {
  clearTimeout(minuteurAnnuler);
  document.querySelector("#pilule-annuler").hidden = true;
}

// Choisir une catégorie.
function choisirCategorie(id) {
  etat = { mode: "categorie", categorieId: id, requete: "" };
  document.querySelector("#recherche").value = "";
  cacherAnnuler();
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
  cacherAnnuler();
  afficherResultats();
  if (defiler) {
    defilerVersResultats();
  }
}

// Retour aux catégories (avec possibilité d'annuler).
function reinitialiser() {
  if (etat.mode) {
    etatPrecedent = etat;
    etat = { mode: null, categorieId: null, requete: "" };
    document.querySelector("#recherche").value = "";
    afficherResultats();
    montrerAnnuler();
  }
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

// Retour aux catégories + bouton Annuler.
document.querySelector("#retour-categories").addEventListener("click", reinitialiser);
document.querySelector("#bouton-annuler").addEventListener("click", function () {
  if (etatPrecedent) {
    etat = etatPrecedent;
    etatPrecedent = null;
    if (etat.mode === "recherche") {
      champRecherche.value = etat.requete;
    }
    cacherAnnuler();
    afficherResultats();
    defilerVersResultats();
  }
});

// Aperçu du dimanche : voir la page comme un dimanche (souk ouvert, poisson fermé).
document.querySelector("#bascule-jour").addEventListener("click", function () {
  simulerDimanche = !simulerDimanche;
  this.setAttribute("aria-pressed", simulerDimanche);
  this.textContent = simulerDimanche ? "Revenir à aujourd'hui" : "Simuler dimanche";
  afficherResultats();
});

// Boutons « Voir tout » dans les cartes des lieux (délégation).
document.querySelector("#liste-lieux").addEventListener("click", function (evenement) {
  var bouton = evenement.target.closest(".souk-deplier");
  if (!bouton) {
    return;
  }
  var suite = bouton.parentElement.querySelector(".souk-produits-suite");
  if (!bouton.getAttribute("data-libelle")) {
    bouton.setAttribute("data-libelle", bouton.firstChild.textContent);
  }
  var ouvert = suite.classList.toggle("souk-produits-suite-ouvert");
  bouton.setAttribute("aria-expanded", ouvert);
  bouton.firstChild.textContent = ouvert ? "Voir moins " : bouton.getAttribute("data-libelle");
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
