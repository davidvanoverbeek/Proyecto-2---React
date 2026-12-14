import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

import './MovieCard.css';

function MovieCard({ movie }) {
  const { toggleFavorite, isFavorite } = useFavorites();

  const favorite = isFavorite(movie.id);

  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://placehold.co/500x750?text=No+Image';

  return (
    <article className="movie-card">
      <div className="movie-image-container">
        <Link to={`/pelicula/${movie.id}`}>
          <img
            src={imageUrl}
            alt={`Póster de ${movie.title}`}
            loading="lazy"
          />
        </Link>

        <div className="movie-rating">
          <Star size={15} fill="#ffc107" color="#ffc107" />
          <span>
            {typeof movie.vote_average === 'number'
              ? movie.vote_average.toFixed(1)
              : 'N/A'}
          </span>
        </div>

        <button
          type="button"
          className={`favorite-button ${favorite ? 'selected' : ''}`}
          onClick={() => toggleFavorite(movie)}
          aria-label={
            favorite
              ? `Quitar ${movie.title} de favoritos`
              : `Añadir ${movie.title} a favoritos`
          }
          aria-pressed={favorite}
        >
          <Heart
            size={20}
            fill={favorite ? '#e50914' : 'none'}
          />
        </button>
      </div>

      <Link to={`/pelicula/${movie.id}`}>
        <div className="movie-info">
          <h3>{movie.title}</h3>

          <p>
            {movie.release_date
              ? movie.release_date.slice(0, 4)
              : 'Sin fecha'}
          </p>
        </div>
      </Link>
    </article>
  );
}

export default memo(MovieCard);