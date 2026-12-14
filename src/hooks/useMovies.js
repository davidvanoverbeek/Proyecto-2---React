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

    const fetchMovies = async () => {

      try {

        setLoading(true);
        setError(null);

        const [popular, trending] = await Promise.all([
          getPopularMovies(),
          getTrendingMovies()
        ]);

        setPopularMovies(popular.results);
        setTrendingMovies(trending.results);

      } catch (error) {

        setError(error.message);

      } finally {

        setLoading(false);

      }

    };

    fetchMovies();

  }, []);

  return {
    popularMovies,
    trendingMovies,
    loading,
    error
  };

}

export default useMovies;