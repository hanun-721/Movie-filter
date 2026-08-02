const movies = [
  { title: "Inception", year: 2010, rating: 8.8, genre: "Sci-Fi" },
  { title: "Titanic", year: 1997, rating: 7.9, genre: "Romance" },
  { title: "Avatar", year: 2009, rating: 7.8, genre: "Sci-Fi" },
  { title: "The Dark Knight", year: 2008, rating: 9.0, genre: "Action" },
  { title: "Avengers: Endgame", year: 2019, rating: 8.4, genre: "Action" },
  { title: "Frozen", year: 2013, rating: 7.4, genre: "Animation" },
  { title: "Toy Story", year: 1995, rating: 8.3, genre: "Animation" },
  { title: "Coco", year: 2017, rating: 8.4, genre: "Animation" },
  { title: "Interstellar", year: 2014, rating: 8.7, genre: "Sci-Fi" },
  { title: "Joker", year: 2019, rating: 8.4, genre: "Drama" },
  { title: "Spider-Man: No Way Home", year: 2021, rating: 8.2, genre: "Action" },
  { title: "Black Panther", year: 2018, rating: 7.3, genre: "Action" },
  { title: "Finding Nemo", year: 2003, rating: 8.2, genre: "Animation" },
  { title: "The Lion King", year: 1994, rating: 8.5, genre: "Animation" },
  { title: "Aladdin", year: 1992, rating: 8.0, genre: "Animation" },
  { title: "Moana", year: 2016, rating: 7.6, genre: "Animation" },
  { title: "The Matrix", year: 1999, rating: 8.7, genre: "Sci-Fi" },
  { title: "Iron Man", year: 2008, rating: 7.9, genre: "Action" },
  { title: "Up", year: 2009, rating: 8.3, genre: "Animation" },
  { title: "Shrek", year: 2001, rating: 7.9, genre: "Comedy" }
];
function displayMovies(movieList) {
  const movieListElement = document.getElementById("movie-list");

  movieListElement.innerHTML = movieList
    .map(movie => `
      <div class="movie-card">
        <h2>${movie.title}</h2>
        <p>Year: ${movie.year}</p>
        <p>Rating: ⭐ ${movie.rating}</p>
        <p>Genre: ${movie.genre}</p>
      </div>
    `)
    .join("");
    
}
displayMovies(movies);
const searchInput = document.getElementById("search");

searchInput.addEventListener("input", function () {
  const searchText = searchInput.value.toLowerCase();

  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(searchText)
  );

  displayMovies(filteredMovies);
});
const genreSelect = document.getElementById("genre");

genreSelect.addEventListener("change", function () {
  const selectedGenre = genreSelect.value;

  if (selectedGenre === "All") {
    displayMovies(movies);
  } else {
    const filteredMovies = movies.filter(movie =>
      movie.genre === selectedGenre
    );

    displayMovies(filteredMovies);
  }
});
const topRatedButton = document.getElementById("topRated");

topRatedButton.addEventListener("click", function () {
  const sortedMovies = [...movies].sort((a, b) => b.rating - a.rating);

  displayMovies(sortedMovies);
});