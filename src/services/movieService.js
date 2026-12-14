const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const BASE_URL = 'https://api.themoviedb.org/3';

const OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
  },
};

// Función general para realizar peticiones a TMDB
const fetchFromTMDB = async (endpoint, signal) => {
  if (!API_KEY) {
    throw new Error(
      'No se ha encontrado la API Key de TMDB. Revisa tu archivo .env'
    );
  }

  const separator = endpoint.includes('?') ? '&' : '?';

  const response = await fetch(
    `${BASE_URL}${endpoint}${separator}api_key=${API_KEY}`,
    {
      ...OPTIONS,
      signal,
    }
  );

  if (!response.ok) {
    throw new Error(
      `Error al consultar TMDB (${response.status})`
    );
  }

  return response.json();
};

// Obtener películas populares
export const getPopularMovies = (signal) => {
  return fetchFromTMDB(
    '/movie/popular?language=es-ES',
    signal
  );
};

// Obtener películas en tendencia
export const getTrendingMovies = (signal) => {
  return fetchFromTMDB(
    '/trending/movie/week?language=es-ES',
    signal
  );
};

// Buscar películas
export const searchMovies = (query, signal) => {
  const params = new URLSearchParams({
    language: 'es-ES',
    query: query,
  });

  return fetchFromTMDB(
    `/search/movie?${params.toString()}`,
    signal
  );
};

// Obtener detalles de una película
export const getMovieDetails = (id, signal) => {
  return fetchFromTMDB(
    `/movie/${id}?language=es-ES`,
    signal
  );
};