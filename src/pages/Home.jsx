import useMovies from '../hooks/useMovies';

import MovieGrid from '../components/MovieGrid';
import Loader from '../components/Loader';

import { Link } from 'react-router-dom';

function Home() {

  const {
    popularMovies,
    trendingMovies,
    loading,
    error
  } = useMovies();

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="error-message">
        <h2>¡Vaya! Algo ha salido mal.</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (

    <div className="home-page">

      <section className="hero">

        <div className="hero-content">

          <span className="hero-tag">
            BIENVENIDO A MOVIEHUB
          </span>

          <h1>
            Descubre tu próxima
            <span> película favorita.</span>
          </h1>

          <p>
            Explora miles de películas, descubre nuevas historias
            y guarda tus favoritas en un solo lugar.
          </p>

          <Link to="/explorar" className="hero-button">
            Explorar películas
          </Link>

        </div>

      </section>

      <section className="movies-section">

        <div className="section-header">
          <h2>🔥 Películas en tendencia</h2>
        </div>

        <MovieGrid movies={trendingMovies} />

      </section>

      <section className="movies-section">

        <div className="section-header">
          <h2>⭐ Películas populares</h2>
        </div>

        <MovieGrid movies={popularMovies} />

      </section>

    </div>

  );

}

export default Home;