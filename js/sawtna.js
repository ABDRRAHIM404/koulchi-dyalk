/* Sawtna : fil de publications (problèmes / idées), style groupe Facebook */
(function () {
  "use strict";

  var CLE = "kolchi-sawtna-posts";
  var filActif = new URLSearchParams(location.search).get("fil") === "idee" ? "idee" : "probleme";
  var typeChoisi = "probleme";
  var photoData = "";

  /* Publications d'exemple (reprises des priorités de la communauté) */
  var exemples = [
    { id: "ex1", type: "probleme", titre: "Accumulation des déchets", description: "Les déchets s'accumulent près du marché, surtout après le dimanche.", lieu: "Belfaa centre", photo: "../assets/images/sawtna/déchets.png", votes: 180, auteur: "Communauté Belfaa", date: "Exemple" },
    { id: "ex2", type: "probleme", titre: "Mauvais état des routes", description: "Plusieurs trous dangereux sur la route principale, attention aux motos.", lieu: "Route de Belfaa", photo: "../assets/images/sawtna/prblm.png", votes: 120, auteur: "Communauté Belfaa", date: "Exemple" },
    { id: "ex3", type: "probleme", titre: "Manque d'éclairage", description: "Des rues entières sans lumière le soir, ce n'est pas rassurant.", lieu: "Quartiers de Belfaa", photo: "", votes: 95, auteur: "Communauté Belfaa", date: "Exemple" },
    { id: "ex4", type: "idee", titre: "Créer un espace vert", description: "Un petit jardin public avec des arbres et des bancs pour les familles.", lieu: "Belfaa centre", photo: "../assets/images/sawtna/espacevert.png", votes: 160, auteur: "Communauté Belfaa", date: "Exemple" },
    { id: "ex5", type: "idee", titre: "Améliorer le transport local", description: "Plus de départs le matin pour les élèves et les travailleurs.", lieu: "Belfaa", photo: "", votes: 130, auteur: "Communauté Belfaa", date: "Exemple" },
    { id: "ex6", type: "idee", titre: "Construire une bibliothèque", description: "Un espace de lecture et d'étude pour les jeunes de Belfaa.", lieu: "Belfaa", photo: "../assets/images/sawtna/espacerobotique.png", votes: 90, auteur: "Communauté Belfaa", date: "Exemple" }
  ];

  function charger() {
    try {
      var brut = localStorage.getItem(CLE);
      if (brut) return JSON.parse(brut);
    } catch (e) { /* stockage indisponible */ }
    return exemples.slice();
  }

  function sauver(posts) {
    try { localStorage.setItem(CLE, JSON.stringify(posts)); } catch (e) { /* plein */ }
  }

  var posts = charger();
  var zone = document.getElementById("fil-posts");
  var vide = document.getElementById("fil-vide");
  if (!zone) return;

  function echapper(t) {
    return String(t || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function afficher() {
    var liste = posts.filter(function (p) { return p.type === filActif; });
    vide.hidden = liste.length > 0;
    zone.innerHTML = liste.map(function (p) {
      var badge = p.type === "probleme"
        ? '<span class="post-badge badge-probleme">⚠ Problème</span>'
        : '<span class="post-badge badge-idee">💡 Idée</span>';
      var photo = p.photo ? '<img class="post-photo" src="' + echapper(p.photo) + '" alt="" loading="lazy">' : "";
      var lieu = p.lieu ? '<span class="post-lieu">📍 ' + echapper(p.lieu) + "</span>" : "";
      return '<article class="post">' +
        '<header class="post-haut"><span class="post-avatar" aria-hidden="true">' + echapper((p.auteur || "H").slice(0, 1)) + "</span>" +
        '<div class="post-meta"><strong>' + echapper(p.auteur || "Habitant de Belfaa") + "</strong>" +
        "<small>" + echapper(p.date || "") + "</small></div>" + badge + "</header>" +
        "<h3>" + echapper(p.titre) + "</h3>" +
        (p.description ? "<p>" + echapper(p.description) + "</p>" : "") +
        lieu + photo +
        '<footer class="post-actions">' +
        '<button type="button" class="post-vote" data-vote="' + echapper(p.id) + '">👍 Soutenir · <strong>' + p.votes + "</strong></button>" +
        "</footer></article>";
    }).join("");

    zone.querySelectorAll("[data-vote]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var post = posts.find(function (p) { return p.id === btn.dataset.vote; });
        if (post) { post.votes += 1; sauver(posts); afficher(); }
      });
    });
  }

  /* Onglets Problèmes / Idées */
  document.querySelectorAll(".fil-onglet").forEach(function (onglet) {
    onglet.addEventListener("click", function () {
      document.querySelectorAll(".fil-onglet").forEach(function (o) { o.classList.remove("actif"); });
      onglet.classList.add("actif");
      filActif = onglet.dataset.fil;
      afficher();
    });
  });

  /* Composer : petit input qui s'ouvre */
  var ouvrir = document.getElementById("composer-ouvrir");
  var form = document.getElementById("composer-form");
  var annuler = document.getElementById("composer-annuler");
  var erreur = document.getElementById("composer-erreur");
  var apercu = document.getElementById("composer-apercu");

  function fermer() {
    form.hidden = true;
    ouvrir.hidden = false;
    form.reset();
    photoData = "";
    apercu.hidden = true;
    erreur.hidden = true;
  }

  ouvrir.addEventListener("click", function () {
    ouvrir.hidden = true;
    form.hidden = false;
    document.getElementById("composer-titre").focus();
  });
  annuler.addEventListener("click", fermer);

  document.querySelectorAll(".composer-type").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".composer-type").forEach(function (b) { b.classList.remove("actif"); });
      btn.classList.add("actif");
      typeChoisi = btn.dataset.type;
    });
  });

  document.getElementById("composer-photo-input").addEventListener("change", function (e) {
    var fichier = e.target.files && e.target.files[0];
    if (!fichier) return;
    var lecteur = new FileReader();
    lecteur.onload = function () {
      /* Photo reduite avant sauvegarde (stockage navigateur limite) */
      var img = new Image();
      img.onload = function () {
        var max = 900;
        var ratio = Math.min(1, max / Math.max(img.width, img.height));
        var canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * ratio);
        canvas.height = Math.round(img.height * ratio);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        photoData = canvas.toDataURL("image/jpeg", 0.82);
        apercu.src = photoData;
        apercu.hidden = false;
      };
      img.src = lecteur.result;
    };
    lecteur.readAsDataURL(fichier);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var titre = document.getElementById("composer-titre").value.trim();
    if (!titre) {
      erreur.textContent = "Écrivez un titre pour votre publication.";
      erreur.hidden = false;
      return;
    }
    posts.unshift({
      id: "p" + Date.now(),
      type: typeChoisi,
      titre: titre,
      description: document.getElementById("composer-description").value.trim(),
      lieu: document.getElementById("composer-lieu").value.trim(),
      photo: photoData,
      votes: 0,
      auteur: "Habitant de Belfaa",
      date: "À l'instant"
    });
    sauver(posts);
    filActif = typeChoisi;
    document.querySelectorAll(".fil-onglet").forEach(function (o) {
      o.classList.toggle("actif", o.dataset.fil === filActif);
    });
    fermer();
    afficher();
  });

  document.querySelectorAll(".fil-onglet").forEach(function (o) {
    o.classList.toggle("actif", o.dataset.fil === filActif);
  });
  afficher();
})();
