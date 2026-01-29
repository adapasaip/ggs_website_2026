import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search as SearchIcon, X } from 'lucide-react';
import { searchContent } from '../utils/searchIndex';
import SearchDropdown from './SearchDropdown';

/**
 * SearchBar Component
 * IBM-style autocomplete search bar with dropdown suggestions
 * 
 * Features:
 * - Instant search suggestions (after 2 characters)
 * - Dropdown with top 8 relevant results
 * - Fuzzy matching with typo tolerance
 * - Keyboard navigation (Arrow Up/Down, Enter, ESC)
 * - Click to navigate directly to result pages
 * - Close on outside click
 * - 300ms debounce for performance
 * - Full-word highlighting of matches
 * - React Router integration for proper navigation
 */
const SearchBar = ({ placeholder = 'Search' }) => {
  // State management
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  // Refs
  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const debounceTimerRef = useRef(null);
  const navigate = useNavigate();

  /**
   * Perform the actual search with Fuse.js
   * Uses 'dropdown' mode for optimized dropdown behavior
   */
  const performSearch = useCallback((searchQuery) => {
    if (searchQuery.trim().length < 2) {
      setResults([]);
      setIsLoading(false);
      setSelectedIndex(-1);
      setIsOpen(false);
      return;
    }

    setIsLoading(true);
    setSelectedIndex(-1);

    // Clear previous timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    // Set new debounce timer (300ms)
    debounceTimerRef.current = setTimeout(() => {
      try {
        const searchResults = searchContent(searchQuery, 8, 'dropdown');
        setResults(searchResults);
        setIsOpen(true);
      } catch (error) {
        console.error('Search error:', error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    }, 300);
  }, []);

  /**
   * Handle input change
   */
  const handleQueryChange = useCallback((newQuery) => {
    setQuery(newQuery);
    if (newQuery.trim().length === 0) {
      setResults([]);
      setIsOpen(false);
      setSelectedIndex(-1);
    } else {
      performSearch(newQuery);
    }
  }, [performSearch]);

  /**
   * Handle result selection - navigate to result path using React Router
   * Closes dropdown and navigates to the full route path
   */
  const handleResultSelect = useCallback((result) => {
    if (result && result.path) {
      handleClose();
      // Navigate using React Router for proper routing to nested routes
      navigate(result.path);
    }
  }, [navigate]);

  /**
   * Keyboard navigation handler
   * Arrow Down/Up: Navigate results
   * Enter: Open selected result
   * Escape: Close dropdown
   */
  const handleKeyDown = useCallback((e) => {
    if (!isOpen || results.length === 0) {
      if (e.key === 'Escape') {
        handleClose();
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex((prev) => {
          const newIndex = prev + 1;
          return newIndex < results.length ? newIndex : prev;
        });
        break;

      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
        break;

      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && results[selectedIndex]) {
          handleResultSelect(results[selectedIndex]);
        }
        break;

      case 'Escape':
        e.preventDefault();
        handleClose();
        break;

      default:
        break;
    }
  }, [isOpen, results, selectedIndex, handleResultSelect]);

  /**
   * Handle keyboard down on result items
   */
  const handleResultKeyDown = useCallback((e, index, result) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex((prev) => {
          const newIndex = prev + 1;
          return newIndex < results.length ? newIndex : prev;
        });
        break;

      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
        break;

      case 'Enter':
        e.preventDefault();
        handleResultSelect(result);
        break;

      case 'Escape':
        e.preventDefault();
        handleClose();
        break;

      default:
        break;
    }
  }, [results.length, handleResultSelect]);

  /**
   * Close dropdown and reset state
   */
  const handleClose = useCallback(() => {
    setIsOpen(false);
    setSelectedIndex(-1);

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
  }, []);

  /**
   * Clear search
   */
  const handleClear = useCallback(() => {
    setQuery('');
    setResults([]);
    setIsOpen(false);
    setSelectedIndex(-1);
    inputRef.current?.focus();
  }, []);

  /**
   * Handle outside click to close dropdown
   */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        handleClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen, handleClose]);

  /**
   * Cleanup on unmount
   */
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="relative w-full max-w-md" ref={containerRef}>
      {/* Search Input Container */}
      <div className="relative">
        {/* Input */}
        <div className="flex items-center gap-3 px-4 py-2 rounded-lg border-2 border-gray-300 bg-white focus-within:border-cyan-600 focus-within:shadow-lg transition-all duration-200 hover:border-gray-400">
          <SearchIcon
            size={18}
            className="text-white flex-shrink-0 pointer-events-none"
            aria-hidden="true"
          />

          <input
            ref={inputRef}
            type="text"
            placeholder={placeholder}
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => query.length >= 2 && results.length > 0 && setIsOpen(true)}
            className="flex-1 outline-none text-sm bg-transparent focus:bg-transparent transition-colors placeholder-black text-black"
            aria-label="Search site content"
            aria-autocomplete="list"
            aria-controls="search-dropdown"
            aria-expanded={isOpen}
            autoComplete="off"
            spellCheck="false"
            disabled={isLoading}
          />

          {/* Clear button */}
          {query && !isLoading && (
            <button
              onClick={handleClear}
              className="p-1 hover:bg-white/20 rounded-lg transition-colors text-white/70 hover:text-white flex-shrink-0"
              aria-label="Clear search"
              type="button"
            >
              <X size={16} />
            </button>
          )}

          {/* Loading indicator */}
          {isLoading && (
            <div className="w-4 h-4 border-2 border-cyan-600 border-t-transparent rounded-full animate-spin flex-shrink-0" />
          )}
        </div>

        {/* Dropdown Suggestions */}
        <SearchDropdown
          id="search-dropdown"
          results={results}
          isLoading={isLoading}
          query={query}
          selectedIndex={selectedIndex}
          isOpen={isOpen}
          onKeyDown={handleResultKeyDown}
          onResultSelect={handleResultSelect}
          maxResults={8}
        />
      </div>

      {/* Keyboard help text (optional - can be removed) */}
      {isOpen && results.length > 0 && (
        <div className="mt-2 text-xs text-gray-500 text-center">
          ↑ ↓ to navigate • <kbd className="px-2 py-0.5 bg-gray-100 rounded">Enter</kbd> to select • <kbd className="px-2 py-0.5 bg-gray-100 rounded">ESC</kbd> to close
        </div>
      )}
    </div>
  );
};

export default SearchBar;
