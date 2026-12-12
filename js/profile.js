// js/profile.js : page Mon profil (user/profile.html)
// Paramètres sauvegardés localement, publications locales, ancre #reglages

// Publications envoyées depuis la page Publier (stockage local)
(function afficherPublications() {
  var liste = [];
  try { liste = JSON.parse(localStorage.getItem("kolchi-publications") || "[]"); } catch (e) { liste = []; }
  if (!liste.length) return;
  var zone = document.querySelector("#profil-publications");
  zone.innerHTML = "";
  liste.forEach(function (pub) {
    var bloc = document.createElement("div");
    bloc.className = "profil-publication";
    var titre = document.createElement("h3");
    titre.textContent = pub.titre;
    var details = document.createElement("p");
    details.textContent = pub.type + " · " + pub.categorie + " · " + pub.lieu;
    bloc.appendChild(titre);
    bloc.appendChild(details);
    zone.appendChild(bloc);
  });
})();

// Paramètres : charger les valeurs sauvegardées
var reglages = {};
try { reglages = JSON.parse(localStorage.getItem("kolchi-reglages") || "{}"); } catch (e) { reglages = {}; }
if (reglages.nom) document.querySelector("#reglages-nom").value = reglages.nom;
if (reglages.email) document.querySelector("#reglages-email").value = reglages.email;
if (reglages.quartier) document.querySelector("#reglages-quartier").value = reglages.quartier;
document.querySelector("#reglages-notifications").checked = !!reglages.notifications;
document.querySelector("#reglages-dimanche").checked = !!reglages.dimanche;
if (reglages.nom) document.querySelector("#profil-nom-affiche").textContent = reglages.nom;
if (reglages.quartier) document.querySelector("#profil-quartier-affiche").textContent = reglages.quartier + ", Belfaa";

// Paramètres : enregistrer
document.querySelector("#formulaire-reglages").addEventListener("submit", function (evenement) {
  evenement.preventDefault();
  var email = document.querySelector("#reglages-email");
  var emailOk = email.value.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  email.classList.toggle("page-simple-champ-erreur", !emailOk);
  var message = document.querySelector("#reglages-message");
  if (!emailOk) {
    message.textContent = "Entrez une adresse e-mail valide.";
    message.className = "page-simple-message page-simple-message-erreur";
    message.hidden = false;
    email.focus();
    return;
  }
  var valeurs = {
    nom: document.querySelector("#reglages-nom").value.trim(),
    email: email.value.trim(),
    quartier: document.querySelector("#reglages-quartier").value.trim(),
    notifications: document.querySelector("#reglages-notifications").checked,
    dimanche: document.querySelector("#reglages-dimanche").checked
  };
  localStorage.setItem("kolchi-reglages", JSON.stringify(valeurs));
  if (valeurs.nom) document.querySelector("#profil-nom-affiche").textContent = valeurs.nom;
  if (valeurs.quartier) document.querySelector("#profil-quartier-affiche").textContent = valeurs.quartier + ", Belfaa";
  message.textContent = "Paramètres enregistrés.";
  message.className = "page-simple-message page-simple-message-succes";
  message.hidden = false;
});

// Arrivée directe sur #reglages : défilement doux vers les paramètres
if (window.location.hash === "#reglages") {
  var cible = document.querySelector("#reglages");
  var doux = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  cible.scrollIntoView({ behavior: doux ? "smooth" : "auto" });
}
