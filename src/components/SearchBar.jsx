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
  });

  const submitForm = ({ query }) => {
    return onSearch(query.trim());
  };

  return (
    <form onSubmit={handleSubmit(submitForm)} className="search-form">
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

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Buscando...' : 'Buscar'}
      </button>

      {errors.query && (
        <p className="form-error">{errors.query.message}</p>
      )}
    </form>
  );
}

export default SearchBar;