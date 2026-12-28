
const API_KEY = "PUT_YOUR_TMDB_API_KEY_HERE";

const API = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p/w500";

async function getContent(type = "movie", category = "popular") {
    const grid = document.getElementById("movieGrid");

    grid.innerHTML = "<p>Loading content...</p>";

    try {
        const response = await fetch(
            `${API}/${type}/${category}?api_key=${API_KEY}&language=en-US&page=1`
        );

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        grid.innerHTML = data.results.map(item => {
            const title = item.title || item.name;
            const year = (item.release_date || item.first_air_date || "")
                .slice(0, 4);

            return `
                <div class="movie">
                    <img src="${IMG}${item.poster_path || ""}"
                         alt="${title}">

                    <div class="movie-info">
                        <h3>${title}</h3>
                        <p>${year} • ⭐ ${item.vote_average.toFixed(1)}</p>

                        <button onclick="showDetails(${item.id}, '${type}')">
                            View Details
                        </button>
                    </div>
                </div>
            `;
        }).join("");

    } catch (error) {
        grid.innerHTML = "<p>Could not load content.</p>";
    }
}

async function searchMovies(query) {
    if (!query.trim()) {
        getContent("movie");
        return;
    }

    const response = await fetch(
        `${API}/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
    );

    const data = await response.json();

    const grid = document.getElementById("movieGrid");

    grid.innerHTML = data.results.map(item => {
        if (!item.poster_path) return "";

        const title = item.title || item.name;

        return `
            <div class="movie">
                <img src="${IMG}${item.poster_path}" alt="${title}">
                <div class="movie-info">
                    <h3>${title}</h3>
                    <p>${item.media_type}</p>
                </div>
            </div>
        `;
    }).join("");
}

async function showDetails(id, type) {
    window.location.href =
        `details.html?id=${id}&type=${type}`;
}

getContent("movie");
