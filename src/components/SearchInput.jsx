import React, { useEffect, useRef } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';

/**
 * SearchInput Component
 * Handles the search input field with auto-focus and keyboard support
 * Supports ESC to close, Enter/Arrow keys for navigation
 */
const SearchInput = React.forwardRef(
  (
    {
      query,
      onQueryChange,
      onClose,
      onKeyDown,
      isLoading,
      placeholder = 'Search products, services, solutions...'
    },
    ref
  ) => {
    const inputRef = useRef(null);

    // Auto-focus when component mounts
    useEffect(() => {
      // Use forwarded ref if provided, otherwise use local ref
      const targetRef = ref?.current || inputRef.current;
      if (targetRef) {
        targetRef.focus();
      }
    }, [ref]);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
        return;
      }

      // Delegate other key events to parent
      if (onKeyDown) {
        onKeyDown(e);
      }
    };

    return (
      <div className="flex items-center gap-3 p-4 border-b border-gray-200 bg-white">
        <SearchIcon
          size={20}
          className="text-cyan-600 flex-shrink-0 pointer-events-none"
          aria-hidden="true"
        />

        <input
          ref={ref || inputRef}
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 outline-none text-base bg-transparent focus:bg-transparent transition-colors placeholder-black text-black"
          aria-label="Search site content"
          autoComplete="off"
          spellCheck="false"
          disabled={isLoading}
        />

        {/* Clear button */}
        {query && !isLoading && (
          <button
            onClick={() => onQueryChange('')}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors text-gray-400 hover:text-gray-600"
            aria-label="Clear search"
            type="button"
          >
            <X size={18} />
          </button>
        )}

        {/* Close button */}
        <button
          onClick={onClose}
          className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Close search"
          type="button"
        >
          <X size={20} className="text-gray-400" />
        </button>
      </div>
    );
  }
);

SearchInput.displayName = 'SearchInput';

export default SearchInput;
