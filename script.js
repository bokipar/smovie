
const MOVIGATO = "https://movigato.lol/";

const movies = [
  {
    title: "Avengers: Doomsday",
    year: "2026",
    genre: "Акција",
    url: "https://movigato.lol/title/movie/1003596"
  },
  {
    title: "Dune: Part Three",
    year: "2026",
    genre: "Научна фантастика",
    url: "https://movigato.lol/title/movie/1170608"
  },
  {
    title: "The Hunger Games: Sunrise on the Reaping",
    year: "2026",
    genre: "Авантура",
    url: "https://movigato.lol/title/movie/1300968"
  },
  {
    title: "Digger",
    year: "2026",
    genre: "Комедија",
    url: "https://movigato.lol/title/movie/1248832"
  },
  {
    title: "Ebenezer",
    year: "2026",
    genre: "Фантазија",
    url: "https://movigato.lol/title/movie/1567605"
  }
];

function openMovigato() {
  location.href = MOVIGATO;
}

function open2026() {
  location.href = MOVIGATO + "movies?year=2026";
}

function openSeries() {
  location.href = MOVIGATO + "series";
}

function openMovie(url) {
  location.href = url;
}

function renderMovies() {
  const query = document
    .getElementById("search")
    .value.toLowerCase();

  const grid = document.getElementById("movieGrid");
  const empty = document.getElementById("empty");

  grid.innerHTML = "";

  const filtered = movies.filter(movie =>
    (movie.title + " " + movie.genre)
      .toLowerCase()
      .includes(query)
  );

  filtered.forEach(movie => {
    const card = document.createElement("div");
    card.className = "movie";
    card.tabIndex = 0;

    const title = document.createElement("h3");
    title.textContent = movie.title;

    const info = document.createElement("p");
    info.textContent = movie.year + " • " + movie.genre;

    const button = document.createElement("button");
    button.textContent = "ГЛЕДАЈ";

    button.onclick = () => openMovie(movie.url);
    card.onclick = () => openMovie(movie.url);

    card.onkeydown = event => {
      if (event.key === "Enter") {
        openMovie(movie.url);
      }
    };

    card.append(title, info, button);
    grid.appendChild(card);
  });

  empty.hidden = filtered.length > 0;
}

// Часовник
function updateClock() {
  document.getElementById("clock").textContent =
    new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit"
    });
}

updateClock();
setInterval(updateClock, 30000);
renderMovies();

// Навигација со далечинско
function getFocusableElements() {
  return [...document.querySelectorAll(
    'button, a, input, .movie'
  )].filter(el =>
    el.offsetParent !== null &&
    !el.disabled
  );
}

document.addEventListener("keydown", event => {
  const key = event.key;

  // OK / Enter
  if (
    key === "Enter" ||
    key === " " ||
    key === "Go" ||
    key === "Accept"
  ) {
    const active = document.activeElement;

    if (
      active &&
      active.matches("button, a, .movie")
    ) {
      event.preventDefault();
      active.click();
    }

    return;
  }

  const directions = {
    ArrowUp: "up",
    ArrowDown: "down",
    ArrowLeft: "left",
    ArrowRight: "right"
  };

  const direction = directions[key];
  if (!direction) return;

  event.preventDefault();

  const elements = getFocusableElements();
  const current = document.activeElement;

  if (!elements.includes(current)) {
    elements[0]?.focus();
    return;
  }

  const a = current.getBoundingClientRect();
  const ax = a.left + a.width / 2;
  const ay = a.top + a.height / 2;

  let best = null;
  let bestScore = Infinity;

  elements.forEach(el => {
    if (el === current) return;

    const r = el.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;

    const dx = x - ax;
    const dy = y - ay;

    let primary;
    let secondary;

    if (direction === "right") {
      if (dx <= 5) return;
      primary = dx;
      secondary = Math.abs(dy);
    } else if (direction === "left") {
      if (dx >= -5) return;
      primary = -dx;
      secondary = Math.abs(dy);
    } else if (direction === "down") {
      if (dy <= 5) return;
      primary = dy;
      secondary = Math.abs(dx);
    } else {
      if (dy >= -5) return;
      primary = -dy;
      secondary = Math.abs(dx);
    }

    const score = primary + secondary * 2.5;

    if (score < bestScore) {
      bestScore = score;
      best = el;
    }
  });

  if (best) {
    best.focus();
    best.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest"
    });
  }
});
