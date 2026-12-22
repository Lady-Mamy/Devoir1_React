export default function FilmCard({ film, estFavori, basculerFavori, supprimerFilm }) {
  return (
    <div className="card h-100">
      <img src={film.image} className="card-img-top" alt={film.titre} />
      <div className="card-body">
        <h5 className="card-title">{film.titre}</h5>
        <p className="small text-muted mb-1">{film.realisateur}</p>
        <p className="small mb-1">
          {film.annee} · {film.genre}
        </p>
        <p className="small mb-0">⭐ {film.note}/10</p>
      </div>
      <div className="card-footer bg-white border-0 d-flex justify-content-between gap-2">
        <button className="btn btn-outline-danger btn-sm" onClick={() => basculerFavori(film.id)}>
          {estFavori ? "❤️ Favori" : "💔 Favori"}
        </button>
        <button className="btn btn-danger btn-sm" onClick={() => supprimerFilm(film.id)}>
          🗑 Supprimer
        </button>
      </div>
    </div>
  );
}
