import { useEffect, useState } from "react";
import { fetchFilms } from "../api/ghibliApi";
import FilmCard from "../components/FilmCard";
import Navbar from "../components/Navbar";
import "../styles/films.css";

export default function Home() {
  const [films, setFilms] = useState([]);

  useEffect(() => {
    fetchFilms().then(data => setFilms(data));
  }, []);

  return (
    <>
      <Navbar />

      <div className="page">
        <h1 className="title">Colección Studio Ghibli</h1>
        <p className="subtitle">
          Historias suaves, viajes tranquilos, mundos que respiran.  
          Elige una película y déjate llevar
        </p>

        <div className="grid">
          {films.map(film => (
            <FilmCard key={film.id} film={film} />
          ))}
        </div>
      </div>
    </>
  );
}
