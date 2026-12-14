import { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {

  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem('moviehub-favorites');

    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  // Guardar favoritos en localStorage
  useEffect(() => {
    localStorage.setItem(
      'moviehub-favorites',
      JSON.stringify(favorites)
    );
  }, [favorites]);

  // Añadir o eliminar favoritos
  const toggleFavorite = (movie) => {

    setFavorites((previousFavorites) => {

      const exists = previousFavorites.some(
        (favorite) => favorite.id === movie.id
      );

      if (exists) {
        return previousFavorites.filter(
          (favorite) => favorite.id !== movie.id
        );
      }

      return [...previousFavorites, movie];

    });

  };

  // Comprobar si una película es favorita
  const isFavorite = (movieId) => {
    return favorites.some(
      (movie) => movie.id === movieId
    );
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );

}

// Hook personalizado para consumir el contexto
export function useFavorites() {
  return useContext(FavoritesContext);
}