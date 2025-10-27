// SearchBar component m3a style zwina w functional
// Kayt3awd 3la styled-components li 3tana user
import { useState } from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar() {
  // State bach n7afezo 3la l value dyal input
  const [searchValue, setSearchValue] = useState('');

  // Function bach n7eydo l input
  const handleReset = () => {
    setSearchValue('');
  };

  return (
    <form className="relative w-full group" onSubmit={(e) => e.preventDefault()}>
      {/* Icon dyal search */}
      <button
        type="button"
        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors"
      >
        <Search className="h-5 w-5" />
      </button>

      {/* Input field */}
      <input
        type="text"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        placeholder="Rechercher..."
        className="w-full h-10 pl-11 pr-11 rounded-full border-2 border-border bg-background
                   focus:outline-none focus:border-primary transition-all
                   placeholder:text-muted-foreground text-foreground"
      />

      {/* Reset button - kayban ila ktebna chi haja */}
      {searchValue && (
        <button
          type="button"
          onClick={handleReset}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground 
                     hover:text-foreground transition-all hover:bg-accent rounded-full p-1"
        >
          <X className="h-4 w-4" />
        </button>
      )}

      {/* Animated border bottom */}
      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full
                      scale-x-0 group-focus-within:scale-x-100 transition-transform origin-center" />
    </form>
  );
}
