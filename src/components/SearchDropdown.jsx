import React, { useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ExternalLink, Zap, Search as SearchIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Utility to highlight full word matches only (case-insensitive, word boundaries)
 * Only highlights complete words that match the search query token
 * Prevents partial character matching and broken fragments
 */
const highlightMatches = (text, matches, searchQuery = '', highlightClass = 'bg-yellow-300') => {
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
      <mark key={`${start}-${end}`} className={`${highlightClass} font-semibold rounded`}>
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
 * SearchDropdown Component
 * IBM-style autocomplete dropdown showing instant suggestions
 * 
 * Features:
 * - Instant search suggestions while typing
 * - Top 8 results limited dropdown
 * - Keyboard navigation (Arrow Up/Down, Enter, ESC)
 * - Click to navigate directly to result paths
 * - Close on outside click
 * - Relevant result ranking with category badges
 * - React Router integration for proper routing
 */
const SearchDropdown = ({
  results = [],
  isLoading = false,
  query = '',
  selectedIndex = -1,
  onKeyDown,
  onResultSelect,
  isOpen = false,
  maxResults = 8
}) => {
  const navigate = useNavigate();
  const hasResults = results && results.length > 0;

  /**
   * Handle result click - navigate to result path
   */
  const handleResultClick = useCallback((result) => {
    if (result && result.path) {
      onResultSelect?.(result);
      navigate(result.path);
    }
  }, [navigate, onResultSelect]);

  // Category color mapping
  const categoryColors = useMemo(() => ({
    'Services': 'bg-blue-100 text-blue-700 border-l-4 border-blue-500',
    'Industries': 'bg-purple-100 text-purple-700 border-l-4 border-purple-500',
    'Products': 'bg-green-100 text-green-700 border-l-4 border-green-500',
    'Company': 'bg-orange-100 text-orange-700 border-l-4 border-orange-500',
    'Consulting': 'bg-pink-100 text-pink-700 border-l-4 border-pink-500'
  }), []);

  // Limit results to maxResults
  const displayResults = results.slice(0, maxResults);

  if (!isOpen) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.15 }}
        className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 z-40 max-h-96 overflow-hidden flex flex-col"
        role="listbox"
        aria-label="Search suggestions"
      >
        {/* Loading State */}
        {isLoading && (
          <div className="p-6 text-center text-gray-500 flex flex-col items-center justify-center min-h-48">
            <div className="animate-spin inline-block w-5 h-5 border-3 border-cyan-600 border-t-transparent rounded-full mb-2" />
            <p className="font-medium text-sm">Searching...</p>
          </div>
        )}

        {/* Empty Query State */}
        {!isLoading && !query && (
          <div className="p-6 text-center text-gray-400 flex flex-col items-center justify-center min-h-32">
            <SearchIcon size={32} className="mb-2 text-cyan-300 opacity-50" />
            <p className="font-medium text-sm">Start typing to search</p>
          </div>
        )}

        {/* No Results State */}
        {!isLoading && query && !hasResults && (
          <div className="p-6 text-center text-gray-500 min-h-32 flex flex-col items-center justify-center">
            <p className="font-medium text-sm mb-1">No results found</p>
            <p className="text-xs text-gray-400">for "<span className="font-semibold text-gray-600">{query}</span>"</p>
          </div>
        )}

        {/* Results List */}
        {!isLoading && hasResults && (
          <>
            <div className="overflow-y-auto flex-1 max-h-80 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
              <div className="divide-y divide-gray-100">
                {displayResults.map((result, index) => (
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
                    className={`w-full p-3 transition-all duration-150 text-left group focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-inset ${
                      selectedIndex === index
                        ? 'bg-cyan-50'
                        : 'hover:bg-gray-50'
                    }`}
                    role="option"
                    aria-selected={selectedIndex === index}
                    tabIndex={selectedIndex === index ? 0 : -1}
                    type="button"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        {/* Title with highlighting */}
                        <h4 className="font-semibold text-gray-900 group-hover:text-cyan-600 transition-colors text-sm break-words line-clamp-1">
                          {highlightMatches(result.title, result.matches?.filter(m => m.key === 'title'), query, 'bg-yellow-300')}
                        </h4>

                        {/* Description - truncated */}
                        {result.description && (
                          <p className="text-xs text-gray-600 mt-0.5 line-clamp-1 group-hover:text-gray-700 transition-colors">
                            {highlightMatches(result.description, result.matches?.filter(m => m.key === 'description'), query, 'bg-yellow-200')}
                          </p>
                        )}

                        {/* Category badge */}
                        <div className="flex items-center gap-1.5 mt-1.5">
                          <span
                            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                              categoryColors[result.category] || 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {result.category}
                          </span>
                          {result.rank === 1 && (
                            <span className="text-xs flex items-center gap-0.5 text-amber-600 font-semibold">
                              <Zap size={10} /> Best match
                            </span>
                          )}
                        </div>
                      </div>

                      {/* External link icon */}
                      <ExternalLink
                        size={16}
                        className="text-gray-300 group-hover:text-cyan-600 flex-shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Results Count Footer */}
            <div className="border-t border-gray-100 px-3 py-2 bg-gray-50 text-xs text-gray-600 text-center">
              {displayResults.length === 1
                ? '1 result'
                : `${displayResults.length} results`
              }
              {results.length > maxResults && ` (${results.length} total)`}
            </div>
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default SearchDropdown;
