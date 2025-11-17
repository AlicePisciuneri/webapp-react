//tutte le import necessarie

import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

//funzione per ottenere il nome del file immagine
function getImageFileName(title) {
    return title.toLowerCase().replace(/ /g, "_") + ".jpg";
}
// Componente principale
export default function MovieDetailPage() {

    // 1. Recupero l'ID dalla URL
    const { id } = useParams();

    // 2. Creo lo stato per salvare il film
    const [movie, setMovie] = useState(null);

    // 3. Quando la pagina si carica  chiamata al backend
    useEffect(() => {
        axios
            .get("http://localhost:3000/movies/" + id)
            .then((res) => {
                setMovie(res.data);    // salvo il film nello stato
            })
            .catch((err) => {
                console.error("Errore nel dettaglio film:", err);
            });
    }, [id]);


    // 4. Stato iniziale: nessun dato  mostro loader
    if (!movie) {
        return <p className="container py-4">Caricamento...</p>;
    }


    // 5. Quando i dati ci sono  MOSTRO LA PAGINA DETTAGLIO
    return (
        <div className="container py-4">

            <h1 className="mb-3">{movie.title}</h1>

            <p><strong>Genere:</strong> {movie.genre}</p>
            <p><strong>Anno:</strong> {movie.release_year}</p>
            <p><strong>Regista:</strong> {movie.director}</p>

            <p className="mt-3">{movie.abstract}</p>

            {/* Immagine grande */}
            <img
                src={"http://localhost:3000/" + getImageFileName(movie.title)}
                alt={movie.title}
                className="img-fluid mt-3"
            />

        </div>
    );


}