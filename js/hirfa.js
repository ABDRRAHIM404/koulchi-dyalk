let artisans = [
  {
    id: 1,
    name: "Maâlem Brahim Ouhssain",
    category: "Menuiserie",
    zone: "Belfaa Centre",
    experience: 15,
    phone: "0661123456",
    description: "Menuiserie bois & MDF : cuisines équipées, portes, placards sur mesure et décoration traditionnelle."
  },
  {
    id: 2,
    name: "Maâlem Youssef Amzil",
    category: "Plomberie",
    zone: "Ait Bouih",
    experience: 9,
    phone: "0662987654",
    description: "Installation sanitaire, réparation rapide de fuites d'eau, chauffe-eau solaire et équipement salle de bain."
  },
  {
    id: 3,
    name: "Maâlem Rachid Id-Bihi",
    category: "Peinture",
    zone: "Kouhaiz",
    experience: 12,
    phone: "0663456789",
    description: "Peinture décorative moderne (Khayal, Stucco, Ambra), enduit et ravalement de façades à Belfaa."
  },
  {
    id: 4,
    name: "Maâlem Karim Tazi",
    category: "Électricité",
    zone: "Oukhrib",
    experience: 8,
    phone: "0664112233",
    description: "Électricité bâtiment et agricole, dépannage 7j/7, installation caméras et pompes immergées."
  },
  {
    id: 5,
    name: "Maâlem Lahcen Bouziane",
    category: "Maçonnerie",
    zone: "El Koudiate",
    experience: 20,
    phone: "0665445566",
    description: "Construction générale, pose de zellige et marbre, étanchéité des terrasses et rénovation."
  },
  {
    id: 6,
    name: "Maâlem Hamza El-Malki",
    category: "Aluminium & Fer",
    zone: "Belfaa Centre",
    experience: 7,
    phone: "0666778899",
    description: "Fenêtres et portes en aluminium, rideaux métalliques électriques et ferronnerie moderne."
  }
];

const grid = document.getElementById("artisansGrid");
const searchInput = document.getElementById("searchInput");
const zoneFilter = document.getElementById("zoneFilter");
const catButtons = document.querySelectorAll(".cat-btn");
const resultsCount = document.getElementById("resultsCount");

const modal = document.getElementById("registerModal");
const openModalBtn = document.getElementById("openRegisterModal");
const closeModalBtn = document.getElementById("closeModal");
const artisanForm = document.getElementById("artisanForm");

let currentCategory = "all";

function renderArtisans(list) {
  grid.innerHTML = "";
  resultsCount.textContent = `${list.length} artisan(s)`;

  if (list.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding:40px; color:#5b564c;">Aucun artisan trouvé pour cette recherche à Belfaa.</p>`;
    return;
  }

  list.forEach((item) => {
    const cleanPhone = item.phone.replace(/\s+/g, "");
    const waPhone = cleanPhone.replace(/^0/, "212");

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div>
        <div class="card-header">
          <span class="job-badge">${item.category}</span>
          <span class="exp-badge">★ ${item.experience} ans d'exp.</span>
        </div>
        <h3>${item.name}</h3>
        <div class="zone-text">📍 ${item.zone}, Belfaa</div>
        <p class="desc-text">${item.description}</p>
      </div>

      <div class="card-buttons">
        <a href="tel:${cleanPhone}" class="btn-call-pill">Téléphone</a>
        <a href="https://wa.me/${waPhone}?text=Salam%20${encodeURIComponent(item.name)},%20j'ai%20trouvé%20votre%20profil%20sur%20Kolchi%20Dyalk%20(Hirfa)." target="_blank" class="btn-wa-pill">WhatsApp</a>
      </div>
    `;
    grid.appendChild(card);
  });
}

function filterArtisans() {
  const query = searchInput.value.toLowerCase().trim();
  const zone = zoneFilter.value;

  const filtered = artisans.filter((a) => {
    const matchCat = currentCategory === "all" || a.category === currentCategory;
    const matchZone = zone === "all" || a.zone === zone;
    const matchText =
      a.name.toLowerCase().includes(query) ||
      a.category.toLowerCase().includes(query) ||
      a.description.toLowerCase().includes(query);

    return matchCat && matchZone && matchText;
  });

  renderArtisans(filtered);
}

catButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    catButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    filterArtisans();
  });
});

searchInput.addEventListener("input", filterArtisans);
zoneFilter.addEventListener("change", filterArtisans);

openModalBtn.addEventListener("click", () => (modal.style.display = "flex"));
closeModalBtn.addEventListener("click", () => (modal.style.display = "none"));
window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});

artisanForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const newArtisan = {
    id: Date.now(),
    name: document.getElementById("newName").value,
    category: document.getElementById("newCategory").value,
    zone: document.getElementById("newZone").value,
    experience: document.getElementById("newExp").value,
    phone: document.getElementById("newPhone").value,
    description: document.getElementById("newDesc").value
  };

  artisans.unshift(newArtisan);
  filterArtisans();
  artisanForm.reset();
  modal.style.display = "none";
});

renderArtisans(artisans);