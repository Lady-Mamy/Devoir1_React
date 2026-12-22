import FilmList from "../components/FilmList.jsx";

export default function Favoris({ films, favoris, basculerFavori, supprimerFilm }) {
  const filmsFavoris = films.filter((film) => favoris.includes(film.id));

  return (
    <div>
      <h2 className="mb-4">Mes films favoris</h2>
      {filmsFavoris.length === 0 && <p>Aucun favori pour le moment.</p>}
      <FilmList
        films={filmsFavoris}
        favoris={favoris}
        basculerFavori={basculerFavori}
        supprimerFilm={supprimerFilm}
      />
    </div>
  );
}