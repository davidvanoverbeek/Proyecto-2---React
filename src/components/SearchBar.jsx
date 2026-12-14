import { useForm } from 'react-hook-form';

function SearchBar({ onSearch }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      query: '',
    },
    mode: "onSubmit",
  });

  const submitForm = ({ query }) => {
    return onSearch(query.trim());
  };

  return (
    <form onSubmit={handleSubmit(submitForm)} className="search-form">
      <div className="search-input-container">
        <input
          type="text"
          placeholder="Buscar películas..."
          {...register('query', {
            required: 'Escribe el nombre de una película.',
            minLength: {
              value: 2,
              message: 'Escribe al menos 2 caracteres.',
            },
          })}
        />

        {errors.query && (
          <p className="form-error">{errors.query.message}</p>
        )}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Buscando...' : 'Buscar'}
      </button>
    </form>
  );
}

export default SearchBar;