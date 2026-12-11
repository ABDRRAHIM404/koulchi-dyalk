// js/connexion.js : page Connexion / Inscription (pages/login.html)
// 1. Panneau coulissant Se connecter <-> Créer un compte (+ bascule mobile)
// 2. Œil afficher/masquer le mot de passe
// 3. Validation côté navigateur (démo, en attendant le vrai système de comptes)

var carte = document.querySelector("#connexion-carte");
var basculeConnexion = document.querySelector("#bascule-connexion");
var basculeInscription = document.querySelector("#bascule-inscription");

// Affiche le panneau demandé : "connexion" ou "inscription"
function montrerPanneau(panneau) {
  var inscription = panneau === "inscription";
  carte.classList.toggle("inscription-active", inscription);
  basculeConnexion.classList.toggle("connexion-bascule-actif", !inscription);
  basculeInscription.classList.toggle("connexion-bascule-actif", inscription);
  basculeConnexion.setAttribute("aria-pressed", String(!inscription));
  basculeInscription.setAttribute("aria-pressed", String(inscription));
}

document.querySelector("#aller-inscription").addEventListener("click", function () {
  montrerPanneau("inscription");
});
document.querySelector("#aller-connexion").addEventListener("click", function () {
  montrerPanneau("connexion");
});
basculeConnexion.addEventListener("click", function () {
  montrerPanneau("connexion");
});
basculeInscription.addEventListener("click", function () {
  montrerPanneau("inscription");
});

// Œil : afficher ou masquer le mot de passe
document.querySelectorAll("[data-oeil]").forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    var champ = document.querySelector("#" + bouton.dataset.oeil);
    var visible = champ.type === "password";
    champ.type = visible ? "text" : "password";
    bouton.classList.toggle("connexion-oeil-visible", visible);
    bouton.setAttribute("aria-label", visible ? "Masquer le mot de passe" : "Afficher le mot de passe");
    champ.focus();
  });
});

// Affiche un message sous le formulaire (erreur ou succès)
function montrerMessage(id, texte, succes) {
  var message = document.querySelector("#" + id);
  message.textContent = texte;
  message.className = "connexion-message " + (succes ? "connexion-message-succes" : "connexion-message-erreur");
  message.hidden = false;
}

// Vérifie un champ : retourne vrai si tout va bien, sinon marque le champ
function champValide(champ, test) {
  var ok = test(champ.value.trim());
  champ.classList.toggle("connexion-champ-erreur", !ok);
  return ok;
}

function emailValide(valeur) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valeur);
}

// Connexion (démo : aucun compte n'est encore vérifié côté serveur)
document.querySelector("#formulaire-connexion").addEventListener("submit", function (evenement) {
  evenement.preventDefault();
  var email = document.querySelector("#connexion-email");
  var motdepasse = document.querySelector("#connexion-motdepasse");
  var okEmail = champValide(email, emailValide);
  var okMotdepasse = champValide(motdepasse, function (v) { return v.length > 0; });
  if (!okEmail) {
    montrerMessage("message-connexion", "Entrez une adresse e-mail valide.", false);
    email.focus();
    return;
  }
  if (!okMotdepasse) {
    montrerMessage("message-connexion", "Entrez votre mot de passe.", false);
    motdepasse.focus();
    return;
  }
  montrerMessage("message-connexion", "La connexion arrive bientôt : les comptes ne sont pas encore activés.", true);
});

// Inscription (démo : aucun compte n'est encore créé côté serveur)
document.querySelector("#formulaire-inscription").addEventListener("submit", function (evenement) {
  evenement.preventDefault();
  var nom = document.querySelector("#inscription-nom");
  var email = document.querySelector("#inscription-email");
  var motdepasse = document.querySelector("#inscription-motdepasse");
  var okNom = champValide(nom, function (v) { return v.length >= 2; });
  var okEmail = champValide(email, emailValide);
  var okMotdepasse = champValide(motdepasse, function (v) { return v.length >= 8; });
  if (!okNom) {
    montrerMessage("message-inscription", "Entrez votre nom complet.", false);
    nom.focus();
    return;
  }
  if (!okEmail) {
    montrerMessage("message-inscription", "Entrez une adresse e-mail valide.", false);
    email.focus();
    return;
  }
  if (!okMotdepasse) {
    montrerMessage("message-inscription", "Choisissez un mot de passe d'au moins 8 caractères.", false);
    motdepasse.focus();
    return;
  }
  montrerMessage("message-inscription", "Merci " + nom.value.trim() + " ! Les inscriptions arrivent bientôt.", true);
});

// Boutons sociaux et mot de passe oublié : pas encore actifs
document.querySelectorAll("[data-social]").forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    var dansInscription = bouton.closest("#formulaire-inscription") !== null;
    montrerMessage(
      dansInscription ? "message-inscription" : "message-connexion",
      "La connexion avec " + bouton.dataset.social + " arrive bientôt.",
      true
    );
  });
});

document.querySelector("#lien-oublie").addEventListener("click", function (evenement) {
  evenement.preventDefault();
  montrerMessage("message-connexion", "La réinitialisation du mot de passe arrive bientôt.", true);
});
