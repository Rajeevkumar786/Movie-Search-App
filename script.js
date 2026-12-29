const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('search');
const movieContainer = document.getElementById('movie-container');

const API_KEY = '40bbd9b4';
const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}&s=`;

const FALLBACK_POSTER =
  "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='360' viewBox='0 0 250 360'%3E%3Crect width='250' height='360' fill='%231e293b'/%3E%3Ctext x='125' y='175' text-anchor='middle' fill='%2394a3b8' font-family='sans-serif' font-size='18'%3ENo Poster%3C/text%3E%3Ctext x='125' y='202' text-anchor='middle' fill='%2364748b' font-family='sans-serif' font-size='14'%3EAvailable%3C/text%3E%3C/svg%3E";

// Display Movies
const displayMovies = (movies) => {
  movieContainer.innerHTML = '';

  movies.forEach((movie) => {
    const movieCard = document.createElement('div');
    movieCard.classList.add('movie-card');

    const img = document.createElement('img');
    img.src = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : FALLBACK_POSTER;
    img.alt = movie.Title;
    img.onerror = () => {
      img.src = FALLBACK_POSTER;
    };

    const title = document.createElement('h3');
    title.textContent = movie.Title;

    const year = document.createElement('p');
    year.innerHTML = `<strong>Year:</strong> ${movie.Year}`;

    movieCard.append(img, title, year);
    movieContainer.appendChild(movieCard);
  });
};

// Show Error Message
const showError = (message) => {
  movieContainer.innerHTML = `<p class="error">${message}</p>`;
};

// Fetch Movies
async function fetchMovies(query) {
  movieContainer.innerHTML = '<p>Searching movies...</p>';
  try {
    const response = await fetch(`${API_URL}${encodeURIComponent(query)}`);
    const data = await response.json();

    if (data.Response === 'True') {
      displayMovies(data.Search);
    } else {
      showError(data.Error || 'No movies found.');
    }
  } catch (error) {
    console.error('Error fetching data:', error);
    showError('Unable to fetch data. Please try again later.');
  }
}

const handleSearch = () => {
  const query = searchInput.value.trim();
  if (query) {
    fetchMovies(query);
  } else {
    showError('Please enter a movie name.');
  }
};

searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleSearch();
});

fetchMovies('Avengers');
