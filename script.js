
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

// Philips TV - навигација со далечинско
document.addEventListener("keydown", function(event) {
  const keyMap = {
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    13: "Enter"
  };

  const key = event.key || keyMap[event.keyCode];

  const elements = Array.from(
    document.querySelectorAll(
      'button, a, input, .movie'
    )
  ).filter(el =>
    el.offsetWidth > 0 &&
    el.offsetHeight > 0
  );

  if (!elements.length) return;

  let current = elements.indexOf(document.activeElement);

  if (key === "Enter") {
    if (current >= 0) {
      event.preventDefault();
      elements[current].click();
    }
    return;
  }

  if (
    !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(key)
  ) return;

  event.preventDefault();

  if (current === -1) {
    elements[0].focus();
    return;
  }

  const rect = elements[current].getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  let candidates = elements
    .map(el => {
      const r = el.getBoundingClientRect();
      return {
        el,
        x: r.left + r.width / 2,
        y: r.top + r.height / 2
      };
    })
    .filter(item => item.el !== elements[current]);

  candidates = candidates.filter(item => {
    if (key === "ArrowRight") return item.x > x + 5;
    if (key === "ArrowLeft") return item.x < x - 5;
    if (key === "ArrowDown") return item.y > y + 5;
    if (key === "ArrowUp") return item.y < y - 5;
    return false;
  });

  candidates.sort((a, b) => {
    const distance = item =>
      Math.hypot(item.x - x, item.y - y);

    return distance(a) - distance(b);
  });

  if (candidates.length) {
    candidates[0].el.focus();
    candidates[0].el.scrollIntoView({
      block: "nearest",
      behavior: "smooth"
    });
  }
});

      inline: "nearest"
    });
  }
});
