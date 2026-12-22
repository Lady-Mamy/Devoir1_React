import { useState } from "react";
import FilmList from "../components/FilmList.jsx";

function Films({ films, ...actions }) {
  const [recherche, setRecherche] = useState("");

  const resultats = films.filter((film) =>
    film.titre.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
        <h2 className="mb-2">Liste des films</h2>
        <span className="text-secondary">{resultats.length} film(s)</span>
      </div>

      <div className="input-group mb-4">
        <span className="input-group-text"><i className="bi bi-search"></i></span>
        <input
          type="search"
          className="form-control"
          placeholder="Rechercher un film par son titre..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <button className="btn btn-outline-secondary" onClick={() => setRecherche("")}>
          Effacer
        </button>
      </div>

      {resultats.length === 0 && <p>Aucun film trouvé.</p>}
      <FilmList films={resultats} {...actions} />
    </div>
  );
}
export default Films;
