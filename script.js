// Movie Tracker - simple beginner-friendly JavaScript

const movies = [
    { id: 1, title: "The Grand Adventure", year: 2024, genre: "Adventure", status: "Watched", poster: "poster-1" },
    { id: 2, title: "Ocean of Dreams", year: 2023, genre: "Drama", status: "Watchlist", poster: "poster-2" },
    { id: 3, title: "The Golden Hour", year: 2022, genre: "Romance", status: "Watched", poster: "poster-3" },
    { id: 4, title: "Beyond the Stars", year: 2025, genre: "Sci-Fi", status: "Watchlist", poster: "poster-4" },
    { id: 5, title: "A Quiet Mystery", year: 2021, genre: "Mystery", status: "Watched", poster: "poster-5" },
    { id: 6, title: "The Green Valley", year: 2024, genre: "Family", status: "Watchlist", poster: "poster-6" }
];

// Get the main HTML elements.
const views = document.querySelectorAll(".view");
const navButtons = document.querySelectorAll(".nav-btn");

// Show one page and highlight its navigation button.
function showView(viewName) {
    views.forEach(view => view.classList.remove("active"));
    document.getElementById(viewName).classList.add("active");

    navButtons.forEach(button => {
        button.classList.toggle("active", button.dataset.view === viewName);
    });
}

// Navigation buttons.
navButtons.forEach(button => {
    button.addEventListener("click", () => showView(button.dataset.view));
});

// Buttons that take the user to another page.
document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => showView(button.dataset.go));
});

// Light and dark theme buttons.
document.getElementById("lightBtn").addEventListener("click", () => {
    document.body.classList.remove("dark");
});

document.getElementById("darkBtn").addEventListener("click", () => {
    document.body.classList.add("dark");
});

// Make one movie card.
function makeMovieCard(movie) {
    const nextStatus = movie.status === "Watchlist" ? "Watched" : "Watchlist";
    const buttonText = movie.status === "Watchlist" ? "Mark as watched" : "Add to watchlist";

    return `
        <article class="movie-card">
            <div class="movie-poster ${movie.poster}">
                <span>${movie.title}</span>
            </div>
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <div class="movie-meta">${movie.year} · ${movie.genre}</div>
                <span class="movie-status">${movie.status}</span>
                <button class="movie-action" data-movie-id="${movie.id}">${buttonText}</button>
            </div>
        </article>
    `;
}

// Show a list of movies inside a section.
function showMovies(list, sectionId) {
    const section = document.getElementById(sectionId);

    if (list.length === 0) {
        section.innerHTML = '<p class="empty-message">No movies here yet.</p>';
        return;
    }

    section.innerHTML = list.map(makeMovieCard).join("");
}

// Refresh the four movie sections and the numbers on the home page.
function updatePage() {
    const watchlist = movies.filter(movie => movie.status === "Watchlist");
    const watched = movies.filter(movie => movie.status === "Watched");

    showMovies(movies, "homeMovies");
    showMovies(movies, "allMovies");
    showMovies(watchlist, "watchlistMovies");
    showMovies(watched, "watchedMovies");

    document.getElementById("totalCount").textContent = movies.length;
    document.getElementById("watchlistCount").textContent = watchlist.length;
    document.getElementById("watchedCount").textContent = watched.length;
    document.getElementById("resultCount").textContent = movies.length + " movies";
}

// Movie action buttons: switch a movie between Watchlist and Watched.
document.addEventListener("click", event => {
    const button = event.target.closest(".movie-action");
    if (!button) return;

    const movie = movies.find(item => item.id === Number(button.dataset.movieId));
    movie.status = movie.status === "Watchlist" ? "Watched" : "Watchlist";
    updatePage();
});

// Search movies by title.
document.getElementById("searchInput").addEventListener("input", event => {
    const word = event.target.value.toLowerCase();
    const results = movies.filter(movie => movie.title.toLowerCase().includes(word));

    showMovies(results, "allMovies");
    document.getElementById("resultCount").textContent = results.length + " movies";
});

// Start the website on the Home page.
updatePage();
showView("home");
