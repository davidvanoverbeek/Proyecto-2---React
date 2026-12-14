import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import './MovieCard.css';

function MovieCard({ movie }) {

  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://placehold.co/500x750?text=No+Image'

  return (
    <article className="movie-card">

      <Link to={`/pelicula/${movie.id}`}>

        <div className="movie-image-container">

          <img
            src={imageUrl}
            alt={movie.title}
            loading="lazy"
          />

          <div className="movie-rating">
            <Star size={15} fill="#ffc107" color="#ffc107" />
            <span>{movie.vote_average?.toFixed(1) || 'N/A'}</span>
          </div>

        </div>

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
  )
}

export default MovieCard