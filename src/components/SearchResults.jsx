import React, { useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ExternalLink, Search as SearchIcon } from 'lucide-react';

/**
 * Utility to highlight full word matches only (case-insensitive, word boundaries)
 * Only highlights complete words that match the search query token
 * Prevents partial character matching and broken fragments
 */
const highlightMatches = (text, matches, searchQuery = '') => {
  if (!text || !searchQuery) return text;

  // Extract unique search terms from query (split by spaces)
  const queryTerms = searchQuery.toLowerCase().split(/\s+/).filter(t => t.length > 0);
  if (queryTerms.length === 0) return text;

  // Find all word positions in the text using word boundaries
  const wordIndices = [];
  const wordRegex = /\b\w+\b/g;
  let wordMatch;
  
  while ((wordMatch = wordRegex.exec(text)) !== null) {
    wordIndices.push({
      word: wordMatch[0],
      start: wordMatch.index,
      end: wordMatch.index + wordMatch[0].length - 1
    });
  }

  // Find words that match any query term (case-insensitive, full word match)
  const highlightRegions = [];
  wordIndices.forEach((item) => {
    if (queryTerms.some(term => item.word.toLowerCase() === term)) {
      highlightRegions.push([item.start, item.end]);
    }
  });

  if (highlightRegions.length === 0) return text;

  // Sort and merge overlapping regions
  highlightRegions.sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const [start, end] of highlightRegions) {
    if (merged.length > 0) {
      const lastRegion = merged[merged.length - 1];
      if (start <= lastRegion[1] + 1) {
        lastRegion[1] = Math.max(lastRegion[1], end);
      } else {
        merged.push([start, end]);
      }
    } else {
      merged.push([start, end]);
    }
  }

  // Build highlighted text with word boundaries
  const parts = [];
  let lastIndex = 0;

  merged.forEach(([start, end]) => {
    if (start > lastIndex) {
      parts.push(text.substring(lastIndex, start));
    }
    parts.push(
      <mark key={`${start}-${end}`} className="bg-yellow-300 font-semibold">
        {text.substring(start, end + 1)}
      </mark>
    );
    lastIndex = end + 1;
  });

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return parts;
};

/**
 * SearchResults Component
 * Displays search results with ranking, highlighting, and category badges
 * 
 * NAVIGATION BEHAVIOR:
 * - Entire result card is clickable
 * - Uses React Router for navigation to full route paths
 * - Preserves search highlighting while navigating
 * - Supports nested routes like /consulting-services/by-domain/treasury-management
 */
const SearchResults = ({
  results,
  isLoading,
  query,
  onResultSelect,
  selectedIndex = -1,
  onKeyDown,
  onViewAllResults
}) => {
  const navigate = useNavigate();
  const hasResults = results && results.length > 0;

  /**
   * Handle result card click - navigate to result path
   */
  const handleResultClick = useCallback((result) => {
    if (result && result.path) {
      onResultSelect?.(result);
      navigate(result.path);
    }
  }, [navigate, onResultSelect]);

  // Category color mapping
  const categoryColors = useMemo(() => ({
    'Services': 'bg-blue-100 text-blue-700',
    'Industries': 'bg-purple-100 text-purple-700',
    'Products': 'bg-green-100 text-green-700',
    'Company': 'bg-orange-100 text-orange-700',
    'Consulting': 'bg-pink-100 text-pink-700'
  }), []);

  return (
    <div className="overflow-y-auto flex-1 max-h-96 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
      {isLoading && (
        <div className="p-8 text-center text-gray-500 flex flex-col items-center justify-center">
          <div className="animate-spin inline-block w-6 h-6 border-3 border-cyan-600 border-t-transparent rounded-full mb-3" />
          <p className="font-medium">Searching...</p>
          <p className="text-sm text-gray-400 mt-1">Finding the best matches</p>
        </div>
      )}

      {!isLoading && !query && (
        <div className="p-8 text-center text-gray-400 flex flex-col items-center justify-center h-64">
          <SearchIcon size={40} className="mb-3 text-cyan-300" />
          <p className="font-medium">Start searching</p>
          <p className="text-sm mt-1">Type to find services, products, and pages</p>
        </div>
      )}

      {!isLoading && query && !hasResults && (
        <div className="p-8 text-center text-gray-500 h-64 flex flex-col items-center justify-center">
          <p className="font-medium text-lg mb-2">No results found</p>
          <p className="text-sm">for "<span className="font-semibold text-gray-700">{query}</span>"</p>
          <p className="text-xs text-gray-400 mt-3">Try different keywords or be more specific</p>
        </div>
      )}

      {!isLoading && hasResults && (
        <div className="divide-y divide-gray-200">
          {results.map((result, index) => (
            <button
              key={result.id}
              onClick={() => handleResultClick(result)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleResultClick(result);
                } else {
                  onKeyDown?.(e, index, result);
                }
              }}
              className={`w-full p-4 transition-all duration-150 text-left group focus:outline-none ${
                selectedIndex === index
                  ? 'bg-cyan-50 border-l-4 border-cyan-600'
                  : 'hover:bg-gray-50 border-l-4 border-transparent'
              }`}
              role="option"
              aria-selected={selectedIndex === index}
              type="button"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  {/* Title with highlighting */}
                  <h3 className="font-semibold text-gray-900 group-hover:text-cyan-600 transition-colors text-sm md:text-base break-words">
                    {highlightMatches(result.title, result.matches?.filter(m => m.key === 'title'), query)}
                  </h3>

                  {/* Description with highlighting */}
                  {result.description && (
                    <p className="text-xs md:text-sm text-gray-600 mt-1 line-clamp-2 group-hover:text-gray-700 transition-colors">
                      {highlightMatches(result.description, result.matches?.filter(m => m.key === 'description'), query)}
                    </p>
                  )}

                  {/* Category badge only */}
                  <div className="flex items-center gap-2 mt-2">
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        categoryColors[result.category] || 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {result.category}
                    </span>
                  </div>
                </div>

                {/* External link icon */}
                <ExternalLink
                  size={18}
                  className="text-gray-300 group-hover:text-cyan-600 flex-shrink-0 transition-colors hidden sm:block mt-1"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      )}

      {/* View All Results Button */}
      {!isLoading && hasResults && (
        <div className="border-t border-gray-200 p-4 text-center bg-gray-50 hover:bg-gray-100 transition-colors">
          <button
            onClick={onViewAllResults}
            className="text-sm font-semibold text-cyan-600 hover:text-cyan-700 transition-colors"
          >
            View All Results →
          </button>
        </div>
      )}
    </div>
  );
};

// Add default export for SearchIcon
SearchResults.SearchIcon = () => <SearchIcon className="w-10 h-10 text-cyan-300" />;

export default SearchResults;
