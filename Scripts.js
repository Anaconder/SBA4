const API_URL = "https://api.thedogapi.com/v1";
const API_KEY = "live_pQellNj2keLOlItgfemy9HtGFqARIocql8yTRRH7NH835JNyAxnxFwkxsIw5FMOH"; // replace with your Dog API key

const dogContainer = document.getElementById("dogImages");
const favContainer = document.getElementById("favDogs");
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");

// ---- API FUNCTIONS ----
async function fetchDogs(limit = 6) {
  const res = await fetch(`${API_URL}/images/search?limit=${limit}`, {
    headers: { "x-api-key": API_KEY }
  });
  return res.json();
}

async function searchBreeds(query) {
  const res = await fetch(`${API_URL}/breeds/search?q=${query}`, {
    headers: { "x-api-key": API_KEY }
  });
  return res.json();
}

async function addFavorite(imageId) {
  const res = await fetch(`${API_URL}/favourites`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": API_KEY
    },
    body: JSON.stringify({ image_id: imageId })
  });
  return res.json();
}

async function getFavorites() {
  const res = await fetch(`${API_URL}/favourites`, {
    headers: { "x-api-key": API_KEY }
  });
  return res.json();
}

async function deleteFavorite(favId) {
  const res = await fetch(`${API_URL}/favourites/${favId}`, {
    method: "DELETE",
    headers: { "x-api-key": API_KEY }
  });
  return res.json();
}

// ---- UI FUNCTIONS ----
function renderDogs(dogs) {
  dogContainer.innerHTML = "";
  dogs.forEach(dog => {
    const card = document.createElement("div");
    card.innerHTML = `
      <img src="${dog.url}" alt="dog"/>
      <button>Add to Favorites</button>
    `;
    card.querySelector("button").addEventListener("click", async () => {
      await addFavorite(dog.id);
      loadFavorites();
    });
    dogContainer.appendChild(card);
  });
}

function renderFavorites(favs) {
  favContainer.innerHTML = "";
  favs.forEach(fav => {
    const card = document.createElement("div");
    card.innerHTML = `
      <img src="${fav.image.url}" alt="dog"/>
      <button>Remove</button>
    `;
    card.querySelector("button").addEventListener("click", async () => {
      await deleteFavorite(fav.id);
      loadFavorites();
    });
    favContainer.appendChild(card);
  });
}

// ---- MAIN FUNCTIONS ----
async function loadDogs() {
  const dogs = await fetchDogs();
  renderDogs(dogs);
}

async function loadFavorites() {
  const favs = await getFavorites();
  renderFavorites(favs);
}

// ---- SEARCH ----
searchBtn.addEventListener("click", async () => {
  const query = searchInput.value.trim();
  if (!query) return;
  const breeds = await searchBreeds(query);
  alert(breeds.length ? `Found ${breeds[0].name}` : "No breed found!");
});

// ---- INIT ----
loadDogs();
loadFavorites();
