import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

import { Star, Heart, Calendar, Clock, ArrowLeft } from 'lucide-react';

import { getMovieDetails } from '../services/movieService';

import { useFavorites } from '../context/FavoritesContext';

import Loader from '../components/Loader';

function MovieDetails() {

  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { toggleFavorite, isFavorite } = useFavorites();

  useEffect(() => {

    const fetchDetails = async () => {

      try {

        setLoading(true);
        setError(null);

        const data = await getMovieDetails(id);

        setMovie(data);

      } catch (error) {

        setError(error.message);

      } finally {

        setLoading(false);

      }

    };

    fetchDetails();

  }, [id]);

  if (loading) {
    return <Loader />;
  }

  if (error || !movie) {
    return (
      <div className="error-message">
        <h2>No hemos podido encontrar esta película.</h2>
        <p>{error}</p>
        <Link to="/explorar">Volver a explorar</Link>
      </div>
    );
  }

  const favorite = isFavorite(movie.id);

  const backdrop = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : '';

  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://placehold.co/500x750?text=No+Image';

  return (

    <div className="details-page">

      <div
        className="details-backdrop"
        style={{
          backgroundImage: backdrop
            ? `linear-gradient(to right, #101014 20%, rgba(16,16,20,0.65)), linear-gradient(to top, #101014, transparent), url(${backdrop})`
            : 'none'
        }}
      >

        <div className="details-container">

          <Link to="/explorar" className="back-button">
            <ArrowLeft size={18} />
            Volver
          </Link>

          <div className="details-content">

            <img
              className="details-poster"
              src={poster}
              alt={movie.title}
            />

            <div className="details-info">

              <h1>{movie.title}</h1>

              {movie.tagline && (
                <p className="movie-tagline">
                  {movie.tagline}
                </p>
              )}

              <div className="details-metadata">

                <span>
                  <Calendar size={16} />
                  {movie.release_date || 'Sin fecha'}
                </span>

                <span>
                  <Clock size={16} />
                  {movie.runtime ? `${movie.runtime} min` : 'Sin duración'}
                </span>

                <span>
                  <Star size={16} color="#ffc107" />
                  {movie.vote_average?.toFixed(1)}
                </span>

              </div>

              <h3>Sinopsis</h3>

              <p className="movie-overview">
                {movie.overview || 'No hay descripción disponible.'}
              </p>

              <div className="movie-genres">

                {movie.genres?.map((genre) => (
                  <span key={genre.id}>
                    {genre.name}
                  </span>
                ))}

              </div>

              <button
                className="details-favorite-button"
                onClick={() => toggleFavorite(movie)}
              >

                <Heart
                  size={20}
                  fill={favorite ? 'white' : 'none'}
                />

                {favorite
                  ? 'Eliminar de favoritos'
                  : 'Añadir a favoritos'}

              </button>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default MovieDetails;