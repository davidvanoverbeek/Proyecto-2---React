import { useState, useEffect } from 'react';
import { getPopularMovies, searchMovies } from '../services/movieService';
import SearchBar from '../components/SearchBar';
import MovieGrid from '../components/MovieGrid';
import Loader from '../components/Loader';

function Explore() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const fetchPopularMovies = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getPopularMovies();
        setMovies(data.results);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPopularMovies();
  }, []);

  const handleSearch = async (query) => {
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
    <section className="page-container">
      <h1>Explorar películas</h1>

      <p>Encuentra tu próxima película favorita.</p>

      <SearchBar onSearch={handleSearch} />

      {loading && <Loader />}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && movies.length > 0 && (
        <>
          <h2>
            {searched ? 'Resultados de búsqueda' : 'Películas populares'}
          </h2>

          <MovieGrid movies={movies} />
        </>
      )}

      {!loading && !error && movies.length === 0 && (
        <p>No se han encontrado películas.</p>
      )}
    </section>
  );
}

export default Explore;