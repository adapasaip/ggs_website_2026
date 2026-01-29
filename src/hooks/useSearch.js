import { useState, useEffect, useRef, useCallback } from 'react';
import { searchContent } from '../utils/searchIndex';

/**
 * useSearch Hook
 * Manages search state, debouncing, and keyboard navigation
 * Extracted for reusability across different search implementations
 */
export const useSearch = (debounceDelay = 300) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [isOpen, setIsOpen] = useState(false);

  const debounceTimerRef = useRef(null);

  /**
   * Perform the actual search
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

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      try {
        const searchResults = searchContent(searchQuery, 10);
        setResults(searchResults);
      } catch (error) {
        console.error('Search error:', error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    }, debounceDelay);
  }, [debounceDelay]);

  /**
   * Update query and trigger search
   */
  const handleQueryChange = useCallback((newQuery) => {
    setQuery(newQuery);
    performSearch(newQuery);
  }, [performSearch]);

  /**
   * Navigate to previous result
   */
  const selectPrevious = useCallback(() => {
    setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
  }, []);

  /**
   * Navigate to next result
   */
  const selectNext = useCallback(() => {
    setSelectedIndex((prev) => {
      const newIndex = prev + 1;
      return newIndex < results.length ? newIndex : prev;
    });
  }, [results.length]);

  /**
   * Get currently selected result
   */
  const getSelectedResult = useCallback(() => {
    return selectedIndex >= 0 ? results[selectedIndex] : null;
  }, [results, selectedIndex]);

  /**
   * Close search and reset state
   */
  const close = useCallback(() => {
    setIsOpen(false);
    setQuery('');
    setResults([]);
    setSelectedIndex(-1);

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
  }, []);

  /**
   * Open search
   */
  const open = useCallback(() => {
    setIsOpen(true);
  }, []);

  /**
   * Clear search results without closing
   */
  const clear = useCallback(() => {
    setQuery('');
    setResults([]);
    setSelectedIndex(-1);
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

  return {
    // State
    query,
    results,
    isLoading,
    isOpen,
    selectedIndex,

    // Actions
    handleQueryChange,
    selectNext,
    selectPrevious,
    getSelectedResult,
    open,
    close,
    clear,

    // Utils
    setSelectedIndex,
    setIsOpen,
    setResults
  };
};

export default useSearch;
