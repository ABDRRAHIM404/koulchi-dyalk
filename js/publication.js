// js/publication.js : page Publier (pages/publication.html)
// Validation, aperçu immédiat et sauvegarde locale (en attendant le serveur)

function montrerMessagePub(texte, succes) {
  var message = document.querySelector("#pub-message");
  message.textContent = texte;
  message.className = "page-simple-message " + (succes ? "page-simple-message-succes" : "page-simple-message-erreur");
  message.hidden = false;
}

document.querySelector("#formulaire-publication").addEventListener("submit", function (evenement) {
  evenement.preventDefault();
  var champs = {
    type: document.querySelector("#pub-type"),
    titre: document.querySelector("#pub-titre"),
    categorie: document.querySelector("#pub-categorie"),
    lieu: document.querySelector("#pub-lieu"),
    horaires: document.querySelector("#pub-horaires"),
    description: document.querySelector("#pub-description"),
    contact: document.querySelector("#pub-contact")
  };
  var requis = ["type", "titre", "categorie", "lieu", "description"];
  var premierVide = null;
  requis.forEach(function (nom) {
    var vide = champs[nom].value.trim() === "";
    champs[nom].classList.toggle("page-simple-champ-erreur", vide);
    if (vide && !premierVide) premierVide = champs[nom];
  });
  if (premierVide) {
    montrerMessagePub("Complétez les champs obligatoires marqués en rouge.", false);
    premierVide.focus();
    return;
  }

  var publication = {
    type: champs.type.value,
    titre: champs.titre.value.trim(),
    categorie: champs.categorie.value.trim(),
    lieu: champs.lieu.value.trim(),
    horaires: champs.horaires.value.trim(),
    description: champs.description.value.trim(),
    contact: champs.contact.value.trim(),
    date: new Date().toISOString()
  };

  // Sauvegarde locale : visible ensuite dans Mon profil
  var liste = [];
  try { liste = JSON.parse(localStorage.getItem("kolchi-publications") || "[]"); } catch (e) { liste = []; }
  liste.unshift(publication);
  localStorage.setItem("kolchi-publications", JSON.stringify(liste));

  // Aperçu immédiat
  var contenu = document.querySelector("#pub-apercu-contenu");
  contenu.innerHTML = "";
  var badge = document.createElement("span");
  badge.className = "pub-apercu-type";
  badge.textContent = publication.type;
  contenu.appendChild(badge);
  [["Titre", publication.titre], ["Catégorie", publication.categorie], ["Lieu", publication.lieu],
   ["Horaires", publication.horaires], ["Description", publication.description], ["Contact", publication.contact]
  ].forEach(function (ligne) {
    if (!ligne[1]) return;
    var p = document.createElement("p");
    var fort = document.createElement("strong");
    fort.textContent = ligne[0] + " : ";
    p.appendChild(fort);
    p.appendChild(document.createTextNode(ligne[1]));
    contenu.appendChild(p);
  });
  document.querySelector("#pub-apercu").hidden = false;
  montrerMessagePub("Merci ! Votre publication est enregistrée. Notre équipe la vérifiera avant sa mise en ligne.", true);
  evenement.target.reset();
});
