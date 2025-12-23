import { fetchMovies, searchMovies, searchPeople, IMAGE_URL } from "./api.js";

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const moviesColumnHeader = document.querySelector("#movie-column h2");
const peopleColumnHeader = document.querySelector("#people-column h2");
const topRatedBtn = document.getElementById("top-rated-btn");
const popularBtn = document.getElementById("popular-btn");
const errorDiv = document.getElementById("error-message");

function createMovieCard(movie, showDescription = false) {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <img src="${movie.poster_path ? IMAGE_URL + movie.poster_path : './img/placeholder.moviecard.png'}" alt="${movie.title}">
    <h3>${movie.title}</h3>
    <p>Released: ${movie.release_date || "Unknown"}</p>
    ${showDescription ? `<p>${movie.overview || "No description available."}</p>` : ""}
  `;

  return card;
}

function createPersonCard(person) {
  const card = document.createElement("div");
  card.className = "card";

  let knownForList = "";
if (person.known_for) {
  knownForList = _.take(person.known_for, 3)
    .map(item => `${item.media_type === "movie" ? 'Movie' : 'TV'}: ${item.title || item.name}`)
    .join("<br>");
}

  card.innerHTML = `
    <img src="${person.profile_path ? IMAGE_URL + person.profile_path : './img/placeholder.personcard.png'}" alt="${person.name}">
    <h3>${person.name}</h3>
    <p>Known for: ${person.known_for_department || "Unknown"}</p>
    <p>${knownForList}</p>
  `;

  return card;
}

searchForm.addEventListener("submit", async function (event) {
  event.preventDefault();
  await search();
});

async function search() {
  clearResults();

  topRatedBtn.classList.remove("active");
  popularBtn.classList.remove("active");

  const query = searchInput.value.trim();
  if (!query) return;

  try {
    const movieData = await searchMovies(query);
    const personData = await searchPeople(query);

    const filteredMovies = movieData.results;
    const filteredPeople = personData.results;

    if (filteredMovies.length === 0 && filteredPeople.length === 0) {
      showError(
        "Oops! Your search did not have a match 💔 Try another spelling or a different word!"
      );
      return;
    }

    if (filteredMovies.length > 0) {
      moviesColumnHeader.classList.remove("hidden");
    } else {
      moviesColumnHeader.classList.add("hidden");
    }

    if (filteredPeople.length > 0) {
      peopleColumnHeader.classList.remove("hidden");
    } else {
      peopleColumnHeader.classList.add("hidden");
    }

    const moviesRows = document.querySelector("#movie-column .rows");
    const peopleRows = document.querySelector("#people-column .rows");

    filteredMovies.forEach(function (movie) {
      const card = createMovieCard(movie, true);
      moviesRows.appendChild(card);
    });

    filteredPeople.forEach(function (person) {
      const card = createPersonCard(person);
      peopleRows.appendChild(card);
    });
  } catch (error) {
    showError("Sorry! Something went wrong 😭 Try again later.");
  }
}

function setActiveButton(clickedBtn) {
  topRatedBtn.classList.remove("active");
  popularBtn.classList.remove("active");
  clickedBtn.classList.add("active");
}

topRatedBtn.addEventListener("click", async function () {
  searchInput.value = "";
  clearResults();
  setActiveButton(topRatedBtn);
  try {
    const data = await fetchMovies("top_rated");
    displayMovies(data.results, true);
  } catch (error) {
    showError("Sorry! Something went wrong 😭 Try again later.");
  }
});

popularBtn.addEventListener("click", async function () {
  searchInput.value = "";
  clearResults();
  setActiveButton(popularBtn);
  try {
    const data = await fetchMovies("popular");
    displayMovies(data.results, true);
  } catch (error) {
    showError("Sorry! Something went wrong 😭 Try again later.");
  }
});

function displayMovies(movies, isTop10 = false) {
  const list = isTop10 ? _.take(movies, 10) : movies;
  const moviesRows = document.querySelector("#movie-column .rows");
  moviesRows.innerHTML = "";
  list.forEach(function (movie) {
    const card = createMovieCard(movie);
    moviesRows.appendChild(card);
  });
}

function clearResults() {
  errorDiv.classList.add("hidden");
  errorDiv.textContent = "";

  moviesColumnHeader.classList.add("hidden");
  peopleColumnHeader.classList.add("hidden");

  document.querySelector("#movie-column .rows").innerHTML = "";
  document.querySelector("#people-column .rows").innerHTML = "";
}

function showError(message) {
  errorDiv.textContent = message;
  errorDiv.classList.remove("hidden");
}
