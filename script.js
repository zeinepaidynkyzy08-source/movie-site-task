const API_KEY = "4d7fb5f83ae091c2f273e27b02e26c91";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

const container = document.getElementById("movies");

async function getUpcoming() {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&language=en-US`
  );
  const data = await res.json();
  showMovies(data.results);
}

async function searchMovie(query) {
  const res = await fetch(
    `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`
  );
  const data = await res.json();
  showMovies(data.results);
}

async function showMovies(movies) {
  container.innerHTML = "";

  for (let movie of movies) {
    const actors = await getActors(movie.id);

    const div = document.createElement("div");
    div.classList.add("movie");
    div.innerHTML = `
      <img src="${IMG_URL + movie.poster_path}">
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <p>Release: ${movie.release_date}</p>
        <p>Actors: ${actors}</p>
        <button onclick="addToFav(${movie.id}, '${movie.title}', '${movie.poster_path}')">
           Favorite
        </button>
      </div>
    `;
    container.appendChild(div);
  }
}

async function getActors(id) {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}`
  );
  const data = await res.json();
  return data.cast.slice(0, 3).map(a => a.name).join(", ");
}

function addToFav(id, title, poster) {
  let fav = JSON.parse(localStorage.getItem("fav")) || [];
  fav.push({ id, title, poster });
  localStorage.setItem("fav", JSON.stringify(fav));
  alert("Added to favorites!");
}

function showFav() {
  var fav = JSON.parse(localStorage.getItem("fav"));
  if (!fav) {
    fav = [];
  }

  container.innerHTML = "";

  for (var i = 0; i < fav.length; i++) {
    var movie = fav[i];

    var div = document.createElement("div");
    div.className = "movie";

    var img = document.createElement("img");
    img.src = IMG_URL + movie.poster;

    var info = document.createElement("div");
    info.className = "movie-info";

    var title = document.createElement("h3");
    title.innerText = movie.title;

    var btn = document.createElement("button");
    btn.innerText = "Remove";
    btn.onclick = function(index) {
      return function() {
        removeFromFav(index);
      }
    }(i);

    info.appendChild(title);
    info.appendChild(btn);

    div.appendChild(img);
    div.appendChild(info);

    container.appendChild(div);
  }
}

function removeFromFav(index) {
  var data = localStorage.getItem("fav");
  var fav = JSON.parse(data);

  // ошыру фильмды
  fav.splice(index, 1);

  // кайтп сактау
  localStorage.setItem("fav", JSON.stringify(fav));

  // обновить страницу
  showFav();
}