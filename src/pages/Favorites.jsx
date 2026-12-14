import { Heart } from 'lucide-react';

import { useFavorites } from '../context/FavoritesContext';

import MovieGrid from '../components/MovieGrid';

function Favorites() {

  const { favorites } = useFavorites();

  return (

    <section className="movies-section favorites-page">

      <div className="section-header">

        <h1>
          <Heart color="#e50914" />
          Mis películas favoritas
        </h1>

        <p>
          Aquí encontrarás todas las películas que has guardado.
        </p>

      </div>

      {favorites.length > 0 ? (

        <MovieGrid movies={favorites} />

      ) : (

        <div className="empty-favorites">

          <Heart size={55} />

          <h2>¡Todavía no tienes favoritos!</h2>

          <p>
            Explora nuestro catálogo y guarda las películas
            que más te gusten.
          </p>

        </div>

      )}

    </section>

  );

}

export default Favorites;