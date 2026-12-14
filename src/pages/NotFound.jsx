import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>

      <h2>¡Vaya! Página no encontrada</h2>

      <p>
        Parece que la página que buscas no existe o ha sido movida.
      </p>

      <Link to="/" className="back-home">
        Volver al inicio
      </Link>
    </section>
  );
}

export default NotFound;