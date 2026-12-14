import { Search } from 'lucide-react';

function SearchBar({ query, setQuery, onSearch }) {

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch();
  };

  return (

    <form className="search-form" onSubmit={handleSubmit}>

      <Search size={20} />

      <input
        type="text"
        placeholder="Buscar películas..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      <button type="submit">
        Buscar
      </button>

    </form>

  );

}

export default SearchBar;