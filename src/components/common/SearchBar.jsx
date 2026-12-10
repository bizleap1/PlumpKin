import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';

export default function SearchBar({
  initialValue = '',
  onSearch,
  placeholder = 'Search gentle body wash, lotion, gift sets...',
  className = '',
  autoFocus = false,
}) {
  const [query, setQuery] = useState(initialValue);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (onSearch) {
      onSearch(trimmed);
    } else {
      navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
    }
  };

  return (
    <form onSubmit={handleSubmit} role="search" className={`relative flex items-center ${className}`}>
      <label htmlFor="plumpkin-search-input" className="sr-only">
        Search PlumpKin products
      </label>
      <Search
        className="pointer-events-none absolute left-3.5 h-4 w-4 text-warm-cocoa/60"
        aria-hidden="true"
      />
      <input
        id="plumpkin-search-input"
        type="search"
        value={query}
        autoFocus={autoFocus}
        onChange={(e) => {
          setQuery(e.target.value);
          if (onSearch) onSearch(e.target.value);
        }}
        placeholder={placeholder}
        className="w-full rounded-btn border border-warm-cocoa/20 bg-white py-2.5 pl-10 pr-10 font-sans text-sm text-warm-cocoa placeholder:text-warm-cocoa/45 focus:border-natural-green focus:outline-none"
      />
      {query && (
        <button
          type="button"
          onClick={() => {
            setQuery('');
            if (onSearch) onSearch('');
          }}
          aria-label="Clear search"
          className="absolute right-3 text-warm-cocoa/60 hover:text-warm-cocoa"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </form>
  );
}
