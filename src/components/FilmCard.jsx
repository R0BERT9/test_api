export default function FilmCard({ film }) {
  return (
    <div className="card">
      <img src={film.image} alt={film.title} className="card-img" />
      
      <div className="card-body">
        <h3 className="card-title">{film.title}</h3>

        <p className="card-year">
          {film.release_date} · {film.director}
        </p>

        {/* Puntuación agregada aquí */}
        <p className="card-score">⭐ {film.rt_score}/100</p>

        <p className="card-desc">
          {film.description.slice(0, 120)}
        </p>
      </div>
    </div>
  );
}
