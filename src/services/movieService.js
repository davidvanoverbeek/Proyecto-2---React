const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const BASE_URL = 'https://api.themoviedb.org/3';

const OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json'
  }
};

// Obtener películas populares
export const getPopularMovies = async () => {
  const response = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=es-ES`,
    OPTIONS
  );

  if (!response.ok) {
    throw new Error('Error al obtener películas populares');
  }

  return response.json();
};

// Obtener películas en tendencia
export const getTrendingMovies = async () => {
  const response = await fetch(
    `${BASE_URL}/trending/movie/week?api_key=${API_KEY}&language=es-ES`,
    OPTIONS
  );

  if (!response.ok) {
    throw new Error('Error al obtener tendencias');
  }

  return response.json();
};

// Buscar películas
export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&language=es-ES&query=${encodeURIComponent(query)}`,
    OPTIONS
  );

  if (!response.ok) {
    throw new Error('Error al buscar películas');
  }

  return response.json();
};

// Obtener detalles de una película
export const getMovieDetails = async (id) => {
  const response = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=es-ES`,
    OPTIONS
  );

  if (!response.ok) {
    throw new Error('Error al obtener los detalles');
  }

  return response.json();
};