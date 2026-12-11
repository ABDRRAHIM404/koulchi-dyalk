// js/aide.js : page Aide (pages/aide.html)
// Une seule question ouverte à la fois, pour garder la page lisible

document.querySelectorAll(".aide-question").forEach(function (question) {
  question.addEventListener("toggle", function () {
    if (!question.open) return;
    document.querySelectorAll(".aide-question").forEach(function (autre) {
      if (autre !== question) autre.open = false;
    });
  });
});
