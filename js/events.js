
// ======================================
// 1. RECHERCHE DES OPPORTUNITÉS
// ======================================

const opSearch = document.getElementById("op-search");

const opCards = document.querySelectorAll(".op-listing");

const opNoResult = document.getElementById("op-no-result");

function searchOpportunities() {

    const searchValue = opSearch.value.toLowerCase().trim();

    let visibleCount = 0;

    opCards.forEach(card => {

        const cardText = card.textContent.toLowerCase();

        if (cardText.includes(searchValue)) {

            card.style.display = "block";
            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    // Afficher un message si aucun résultat
    if (visibleCount === 0) {

        opNoResult.hidden = false;

    } else {

        opNoResult.hidden = true;

    }

}

// Déclencher la recherche à chaque saisie
if (opSearch) {
    opSearch.addEventListener("input", searchOpportunities);
}


// ======================================
// 2. NAVIGATION DES CATÉGORIES
// ======================================

// Les catégories sont maintenant des liens HTML.
// Aucune fonction JavaScript n'est nécessaire ici.


// ======================================
// 3. ANIMATION DES CARTES
// ======================================

opCards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-5px)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0)";
    });

});

