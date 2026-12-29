
* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: #090909;
  color: white;
  font-family: Arial, sans-serif;
  font-size: 20px;
}

header {
  background: #111;
  padding: 22px 4%;
  display: flex;
  align-items: center;
  gap: 35px;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 10;
}

.logo {
  color: #e50914;
  font-size: 34px;
  font-weight: bold;
  text-decoration: none;
}

nav {
  display: flex;
  gap: 30px;
}

nav a {
  color: white;
  text-decoration: none;
  font-size: 22px;
}

#clock {
  color: #aaa;
  font-size: 20px;
}

.hero {
  min-height: 440px;
  padding: 65px 6%;
  background: linear-gradient(90deg, #000, #300909);
}

.hero h1 {
  font-size: clamp(38px, 5vw, 66px);
  line-height: 1.15;
}

.hero p {
  color: #ccc;
  font-size: 23px;
}

.tag {
  color: #e50914 !important;
  font-weight: bold;
  letter-spacing: 3px;
}

button {
  background: #e50914;
  color: white;
  border: none;
  border-radius: 7px;
  padding: 18px 28px;
  font-size: 21px;
  font-weight: bold;
  cursor: pointer;
  margin: 10px 8px 10px 0;
}

button.secondary {
  background: #444;
}

.search,
#movies,
#series {
  padding: 30px 4%;
}

h2 {
  font-size: 30px;
}

.search input {
  padding: 18px;
  width: min(500px, 100%);
  background: #202020;
  border: 2px solid #555;
  border-radius: 7px;
  color: white;
  font-size: 21px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 22px;
  margin-top: 25px;
}

.movie {
  min-height: 270px;
  padding: 24px;
  border-radius: 10px;
  background: linear-gradient(145deg, #702020, #171717);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  cursor: pointer;
  border: 2px solid #333;
  transition: transform 0.15s;
}

.movie h3 {
  font-size: 24px;
}

.movie p {
  color: #ccc;
}

button:focus,
a:focus,
.movie:focus,
input:focus {
  outline: 5px solid white;
  outline-offset: 5px;
  transform: scale(1.04);
}

.movie:focus {
  border-color: white;
  background: linear-gradient(145deg, #a52a2a, #252525);
}

footer {
  padding: 30px;
  text-align: center;
  color: #777;
  background: #111;
}

@media (min-width: 1200px) {
  .grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (max-width: 700px) {
  header {
    flex-wrap: wrap;
  }

  nav {
    order: 3;
    width: 100%;
  }

  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
