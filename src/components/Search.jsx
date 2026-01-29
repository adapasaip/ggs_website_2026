import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { searchContent } from '../utils/searchIndex';
import SearchModal from './SearchModal';

/**
 * Search Component
 * Main search container that manages the search experience
 * Handles modal state, debounced search, keyboard navigation, and result selection
 * Supports both modal preview and full search results page
 * 
 * ROUTING BEHAVIOR:
 * - Direct result selection navigates to result.path immediately
 * - Uses React Router's useNavigate for reliable URL navigation
 * - Supports nested routes like /it-services/domains/capital-market
 * - Preserves search highlighting in results
 */
const Search = () => {
  // State management
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  // Refs
  const searchRef = useRef(null);
  const debounceTimerRef = useRef(null);
  const navigate = useNavigate();

  /**
   * Debounced search handler (300ms)
   */
  const performSearch = useCallback((searchQuery) => {
    if (searchQuery.trim().length === 0) {
      setResults([]);
      setIsLoading(false);
      setSelectedIndex(-1);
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
        const searchResults = searchContent(searchQuery, 10, 'modal');
        setResults(searchResults);
      } catch (error) {
        console.error('Search error:', error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    }, 300);
  }, []);

  /**
   * Handle query change
   */
  const handleQueryChange = useCallback((newQuery) => {
    setQuery(newQuery);
    performSearch(newQuery);
  }, [performSearch]);

  /**
   * Handle result selection - navigate to result path using React Router
   * Closes modal and directly navigates to the full route path
   */
  const handleResultSelect = useCallback((result) => {
    if (result && result.path) {
      handleClose();
      // Navigate using React Router for proper routing
      navigate(result.path);
    }
  }, [navigate]);

  /**
   * Navigate to search results page with query
   */
  const handleViewAllResults = useCallback(() => {
    if (query.trim().length > 0) {
      handleClose();
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  }, [query, navigate]);

  /**
   * Handle keyboard navigation
   * Arrow keys: navigate results
   * Enter: open selected result or view all results
   * Escape: close modal
   */
  const handleKeyDown = useCallback((e, index, result) => {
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
        } else if (results.length > 0) {
          // If Enter is pressed without selection, open first result
          handleResultSelect(results[0]);
        }
        break;

      case 'Escape':
        e.preventDefault();
        handleClose();
        break;

      default:
        break;
    }
  }, [results, selectedIndex, handleResultSelect]);

  /**
   * Close modal and reset state
   */
  const handleClose = useCallback(() => {
    setIsOpen(false);
    setQuery('');
    setResults([]);
    setSelectedIndex(-1);

    // Clear debounce timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
  }, []);

  /**
   * Open modal
   */
  const handleOpen = useCallback(() => {
    setIsOpen(true);
  }, []);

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
    <>
      {/* Search Trigger Button */}
      <div ref={searchRef}>
        <button
          onClick={handleOpen}
          className="p-2 hover:bg-cyan-50 rounded-lg transition-all duration-200 group"
          aria-label="Search"
          title="Search (Ctrl+K)"
        >
          <SearchIcon
            size={20}
            className="text-cyan-600 group-hover:scale-110 transition-transform"
          />
        </button>
      </div>

      {/* Search Modal */}
      <SearchModal
        isOpen={isOpen}
        onClose={handleClose}
        query={query}
        onQueryChange={handleQueryChange}
        results={results}
        isLoading={isLoading}
        selectedIndex={selectedIndex}
        onKeyDown={handleKeyDown}
        onResultSelect={handleResultSelect}
        onViewAllResults={handleViewAllResults}
      />
    </>
  );
};

export default Search;
