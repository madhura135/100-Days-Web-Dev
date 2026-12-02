let movieName = document.getElementById("Title");
let movieYear = document.getElementById("Year");
let movieReleased = document.getElementById("Released");
let movieRuntime = document.getElementById("Runtime");
let movieGenre = document.getElementById("Genre");
let movieDirector = document.getElementById("Director");
let movieWriter = document.getElementById("Writer");
let movieActors = document.getElementById("Actors");
let movieLanguage = document.getElementById("Language");
let movieAwards = document.getElementById("Awards");
let moviePlot = document.getElementById("Plot");

// MISTAKE 2: Two issues on this line:
// (a) Input boxes use `.value`, not `.textContent`.
// (b) Reading it here only runs once when the page loads (when the box is empty). You must read `.value` inside `fetchMovie` when the button is clicked!

let btn = document.getElementById("btn");
let right = document.getElementById("right");

btn.addEventListener("click", fetchMovie);

// MISTAKE 3: `rrr` is hardcoded here instead of using the user's input (`titleInp`).
// Also, build this URL inside `fetchMovie` so it grabs the latest text typed into the search box.

// MISTAKE 4: Because `fetchMovie` is passed directly to `addEventListener`,
// JavaScript automatically passes the click `Event` object as the first argument (`api` becomes the PointerEvent, NOT your URL string!).
//  Remove `api` from the parentheses `()`.
function fetchMovie() {
  let titleInp = document.getElementById("searchInp").value;
  let api = `https://www.omdbapi.com/?t=${titleInp}&apikey=5573ebc3`;
  let data = fetch(api)
    .then((data) => {
      // MISTAKE 5: Missing `return`! Because you used curly braces `{ }`,
      // `data.json()` is not passed to the next `.then()`, making `movie`
      // undefined in the next block. Use `return data.json();`.
      return data.json();
    })
    .then((movie) => {
      movieName.innerText = movie.Title;
      movieYear.innerText = movie.Year;
      movieReleased.innerText = movie.Released;
      movieRuntime.innerText = movie.Runtime;
      movieGenre.innerText = movie.Genre;
      movieDirector.innerText = movie.Director;
      movieWriter.innerText = movie.Writer;
      movieActors.innerText = movie.Actors;
      movieLanguage.innerText = movie.Language;
      movieAwards.innerText = movie.Awards;
      moviePlot.innerText = movie.Plot;

      right.innerHTML = ""; // Clears any previous poster before adding a new one
      let img = document.createElement("img");
      img.setAttribute("id", "Poster");
      img.setAttribute("alt", "Movie Poster");
      img.setAttribute("src", movie.Poster);
      right.appendChild(img);
    });
}
