import {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo
} from 'react';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {

  const [favorites, setFavorites] = useState(() => {
    try {
      const savedFavorites = localStorage.getItem('moviehub-favorites');

      return savedFavorites ? JSON.parse(savedFavorites) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      'moviehub-favorites',
      JSON.stringify(favorites)
    );
  }, [favorites]);

  const toggleFavorite = (movie) => {
    setFavorites((previousFavorites) => {
      const exists = previousFavorites.some(
        (favorite) => favorite.id === movie.id
      );

      return exists
        ? previousFavorites.filter(
            (favorite) => favorite.id !== movie.id
          )
        : [...previousFavorites, movie];
    });
  };

  const isFavorite = (movieId) => {
    return favorites.some(
      (movie) => movie.id === movieId
    );
  };

  const contextValue = useMemo(() => ({
    favorites,
    toggleFavorite,
    isFavorite
  }), [favorites]);

  return (
    <FavoritesContext.Provider value={contextValue}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error(
      'useFavorites debe utilizarse dentro de FavoritesProvider'
    );
  }

  return context;
}