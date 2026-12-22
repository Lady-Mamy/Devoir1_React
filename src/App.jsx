import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar.jsx";
import Accueil from "./pages/Accueil.jsx";
import Films from "./pages/Films.jsx";
import AjouterFilm from "./pages/AjouterFilm.jsx";
import Favoris from "./pages/Favoris.jsx";
import { BrowserRouter } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function App() {
  const [films, setFilms] = useState([
    {
      id: 1,
      titre: "Inception",
      realisateur: "Christopher Nolan",
      annee: 2010,
      genre: "science fiction",
      note: 9,
      image: "https://placehold.co/300x400?text=Inception",
    },
    {
      id: 2,
      titre: "Titanic",
      realisateur: "James Cameron",
      annee: 1997,
      genre: "Romance",
      note: 8,
      image: "https://placehold.co/300x400?text=Titanic",
    },
    {
      id: 3,
      titre: "Avatar",
      realisateur: "James Cameron",
      annee: 2009,
      genre: "science fiction",
      note: 9,
      image: "https://placehold.co/300x400?text=Avatar",
    },
    {
      id: 4,
      titre: "The Dark Knight",
      realisateur: "Christopher Nolan",
      annee: 2010,
      genre: "action",
      note: 10,
      image: "https://placehold.co/300x400?text=The+Dark+Knight"
    },
    {
      id: 5,
      titre: "Gladiator",
      realisateur: "Ridley Scott",
      annee: 2010,
      genre: "action",
      note: 8,
      image: "https://placehold.co/300x400?text=Gladiator",
    },
  ]);
  //fav
  const [favoris, setFavoris] = useState([]);

  function ajouterFilm(film) {
    setFilms([...films, { ...film, id: Date.now() }]);
  }

  function basculerFavori(id) {
    if (favoris.includes(id)) {
      setFavoris(favoris.filter((f) => f !== id));
    } else {
      setFavoris([...favoris, id]);
    }
  }

  function supprimerFilm(id) {
    const index = films.findIndex((film) => film.id === id);
    setFilms([...films.slice(0, index), ...films.slice(index + 1)]);
    setFavoris(favoris.filter((f) => f !== id));
  }

  const actions = { favoris, basculerFavori, supprimerFilm };

  return (
    <div className="bg-light min-vh-100 d-flex flex-column">
      <Navbar nombreFavoris={favoris.length} />
      <main className="container py-4 flex-grow-1">
        <Routes>
          <Route path="/" element={<Accueil total={films.length} />} />
          <Route path="/films" element={<Films films={films} {...actions} />} />
          <Route
            path="/ajouter"
            element={<AjouterFilm onAjouter={ajouterFilm} />}
          />
          <Route
            path="/favoris"
            element={<Favoris films={films} {...actions} />}
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
