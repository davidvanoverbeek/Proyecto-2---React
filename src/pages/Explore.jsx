import { useState, useEffect } from 'react';

import { searchMovies, getPopularMovies } from '../services/movieService';

import MovieGrid from '../components/MovieGrid';
import SearchBar from '../components/SearchBar';
import Loader from '../components/Loader';

function Explore() {

  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searched, setSearched] = useState(false);

  // Cargar películas populares inicialmente
  useEffect(() => {

    const fetchMovies = async () => {

      try {

        const data = await getPopularMovies();

        setMovies(data.results);

      } catch (error) {

        setError(error.message);

      } finally {

        setLoading(false);

      }

    };

    fetchMovies();

  }, []);

  // Buscar películas
  const handleSearch = async () => {

    if (!query.trim()) {
      return;
    }

    try {

      setLoading(true);
      setError(null);
      setSearched(true);

      const data = await searchMovies(query);

      setMovies(data.results);

    } catch (error) {

      setError(error.message);

    } finally {

      setLoading(false);

    }

  };

  return (

    <section className="explore-page">

      <div className="explore-header">

        <h1>Explora películas</h1>

        <p>
          Encuentra tu próxima película favorita.
        </p>

        <SearchBar
          query={query}
          setQuery={setQuery}
          onSearch={handleSearch}
        />

      </div>

      <div className="movies-section">

        <h2>
          {searched ? 'Resultados de búsqueda' : 'Películas populares'}
        </h2>

        {loading ? (

          <Loader />

        ) : error ? (

          <p className="error-message">{error}</p>

        ) : movies.length > 0 ? (

          <MovieGrid movies={movies} />

        ) : (

          <p className="no-results">
            No hemos encontrado películas.
          </p>

        )}

      </div>

    </section>

  );

}

export default Explore;