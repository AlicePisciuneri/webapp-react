import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

//Funzione per ottenere il nome dell’immagine in base al titolo
function getImageFileName(title) {
    // (1) titolo in minuscolo
    // (2) spazi underscore
    // (3) aggiungo estensione .jpg
    return title.toLowerCase().replace(/ /g, "_") + ".jpg";
}

export default function HomePage() {
    // Stato che contiene i film ricevuti dal backend
    const [movies, setMovies] = useState([]);

    // Chiamata AJAX al backend quando la pagina si carica
    useEffect(() => {
        axios
            .get("http://localhost:3000/movies")   // endpoint del backend
            .then((res) => {
                setMovies(res.data);                 // salvo i film nello state
            })
            .catch((err) => {
                console.error("Errore nella richiesta:", err);
            });
    }, []);

    //Render della pagina
    return (
        <div className="container py-4">

            <h1 className="mb-4">Movie List</h1>

            <div className="row g-4">

                {/*  Ciclo sui film ricevuti dal backend */}
                {movies.map((movie) => (
                    <div className="col-12 col-md-4" key={movie.id}>

                        <div className="card h-100">

                            {/* Immagine costruita dinamicamente */}
                            <img
                                src={"http://localhost:3000/" + getImageFileName(movie.title)}
                                className="card-img-top"
                                alt={movie.title}
                            />


                            <div className="card-body">
                                <h5 className="card-title">{movie.title}</h5>
                                <p className="card-text">{movie.abstract}</p>
                                <p className="text-muted">{movie.genre}</p>
                                <Link className="btn btn-primary mt-auto" to={"/movies/" + movie.id}>
                                    Vedi dettagli
                                </Link>
                            </div>

                        </div>
                    </div>
                ))}

            </div>
        </div>
    );
}
