import { useState, useEffect } from 'react';

import {
  getPopularMovies,
  getTrendingMovies
} from '../services/movieService';

function useMovies() {

  const [popularMovies, setPopularMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    const controller = new AbortController();

    const fetchMovies = async () => {

      try {

        setLoading(true);
        setError(null);

        const [popular, trending] = await Promise.all([
          getPopularMovies(controller.signal),
          getTrendingMovies(controller.signal)
        ]);

        setPopularMovies(popular.results);
        setTrendingMovies(trending.results);

      } catch (error) {

        if (error.name !== 'AbortError') {
          setError(error.message);
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }

    };

    fetchMovies();

    return () => {
      controller.abort();
    };

  }, []);

  return {
    popularMovies,
    trendingMovies,
    loading,
    error
  };

}

export default useMovies;