import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search as SearchIcon, ArrowLeft, Zap, ExternalLink } from 'lucide-react';
import { searchContent } from '../utils/searchIndex';

/**
 * FULL WORD HIGHLIGHT LOGIC (FROM CODE 2)
 */
const highlightMatches = (text, matches, searchQuery = '') => {
  if (!text || !searchQuery) return text;

  const queryTerms = searchQuery
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  if (!queryTerms.length) return text;

  const wordRegex = /\b\w+\b/g;
  const highlightRegions = [];

  let wordMatch;
  while ((wordMatch = wordRegex.exec(text)) !== null) {
    if (queryTerms.includes(wordMatch[0].toLowerCase())) {
      highlightRegions.push([
        wordMatch.index,
        wordMatch.index + wordMatch[0].length - 1
      ]);
    }
  }

  if (!highlightRegions.length) return text;

  highlightRegions.sort((a, b) => a[0] - b[0]);

  const merged = [];
  for (const [start, end] of highlightRegions) {
    if (merged.length && start <= merged.at(-1)[1] + 1) {
      merged.at(-1)[1] = Math.max(merged.at(-1)[1], end);
    } else {
      merged.push([start, end]);
    }
  }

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

const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const query = searchParams.get('q') || '';
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  /**
   * SIMPLE NAVIGATION (FROM CODE 2)
   */
  const handleResultClick = useCallback((result) => {
    if (result?.path) {
      navigate(result.path);
    }
  }, [navigate]);

  const categoryColors = useMemo(() => ({
    Services: 'bg-blue-100 text-blue-700 border-blue-200',
    Industries: 'bg-purple-100 text-purple-700 border-purple-200',
    Products: 'bg-green-100 text-green-700 border-green-200',
    Company: 'bg-orange-100 text-orange-700 border-orange-200',
    Consulting: 'bg-pink-100 text-pink-700 border-pink-200'
  }), []);

  const categories = useMemo(() => {
    const cats = new Set(results.map(r => r.category));
    return Array.from(cats).sort();
  }, [results]);

  useEffect(() => {
    if (!query || query.trim().length === 0) {
      setResults([]);
      return;
    }

    setIsLoading(true);

    try {
      const searchResults = searchContent(query, 50);
      setResults(searchResults);
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }, [query]);

  const filteredResults = useMemo(() => {
    if (selectedCategory === 'all') return results;
    return results.filter(r => r.category === selectedCategory);
  }, [results, selectedCategory]);

  const hasResults = filteredResults.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-white dark:from-cyan-50 dark:to-secondary-50 pt-16 sm:pt-20">

      {/* HEADER */}
      <div className="sticky top-16 z-10 border-b border-cyan-200 dark:border-cyan-200 shadow-md">
        <div className="bg-gradient-to-br from-cyan-600 via-cyan-500 to-cyan-700 dark:from-cyan-700 dark:via-cyan-600 dark:to-cyan-800">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6">

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">

              <div className="flex-1 w-full flex items-start gap-2 sm:gap-4">

                <button
                  onClick={() => navigate(-1)}
                  className="mt-0.5 sm:mt-1 p-2 sm:p-2.5 bg-white/20 hover:bg-white/30 rounded-lg transition-all duration-200 hover:scale-110 backdrop-blur-sm flex-shrink-0"
                >
                  <ArrowLeft size={18} className="sm:w-5 sm:h-5 text-white" />
                </button>

                <div className="flex-1 min-w-0">
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white drop-shadow-lg leading-tight">
                    Search Results
                  </h1>

                  {query && (
                    <p className="text-white/90 text-xs sm:text-sm md:text-base font-medium flex items-center gap-2 mt-2 flex-wrap">
                      <span className="text-white/70">for</span>
                      <span className="bg-white/20 backdrop-blur-sm px-2 sm:px-2.5 py-0.5 rounded-lg font-bold text-white border border-white/30">
                        "{query}"
                      </span>
                    </p>
                  )}
                </div>
              </div>

              {!isLoading && query && (
                <div className="w-full sm:w-auto">
                  {hasResults ? (
                    <div className="bg-white rounded-xl px-4 sm:px-5 py-3 shadow-lg text-center">
                      <span className="text-2xl sm:text-3xl font-black text-cyan-600 block">
                        {filteredResults.length}
                      </span>
                      <span className="text-xs font-bold text-gray-700">
                        result{filteredResults.length !== 1 ? 's' : ''} found
                      </span>
                    </div>
                  ) : (
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/30 text-white">
                      No results found
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="mt-3 sm:mt-4 h-px bg-gradient-to-r from-white/30 via-white/50 to-transparent" />
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">

          {/* SIDEBAR */}
          {results.length > 0 && (
            <div className="md:col-span-1">
              <div className="bg-white dark:bg-white rounded-xl border border-gray-200 dark:border-cyan-200 p-4 sm:p-6 shadow-md md:sticky md:top-32">

                <h3 className="font-bold mb-4">Filter Results</h3>

                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`w-full mb-2 px-4 py-2 rounded-lg font-semibold ${
                    selectedCategory === 'all'
                      ? 'bg-cyan-600 text-white'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  All Categories ({results.length})
                </button>

                {categories.map(category => {
                  const count = results.filter(r => r.category === category).length;
                  return (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full mb-2 px-4 py-2 rounded-lg font-semibold ${
                        selectedCategory === category
                          ? 'bg-cyan-600 text-white'
                          : 'hover:bg-gray-100'
                      }`}
                    >
                      {category} ({count})
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* RESULTS */}
          <div className={results.length ? "md:col-span-3" : "md:col-span-4"}>

            {isLoading && (
              <div className="text-center py-16">
                <div className="animate-spin w-8 h-8 border-4 border-cyan-600 border-t-transparent rounded-full mx-auto mb-3" />
                Searching...
              </div>
            )}

            {!isLoading && !query && (
              <div className="text-center py-16">
                <SearchIcon size={48} className="mx-auto mb-4 text-cyan-300" />
                <h2 className="text-xl font-bold">Start Searching</h2>
              </div>
            )}

            {!isLoading && query && !hasResults && (
              <div className="text-center py-16 bg-white rounded-xl border">
                <SearchIcon size={48} className="mx-auto mb-4 text-gray-400" />
                <h2 className="text-xl font-bold">No Results Found</h2>
              </div>
            )}

            {!isLoading && hasResults && (
              <div className="space-y-4">

                {filteredResults.map((result, index) => (

                  <button
                    key={result.id}
                    onClick={() => handleResultClick(result)}
                    className="w-full text-left block group"
                  >
                    <div className="bg-white rounded-xl border hover:border-cyan-400 hover:shadow-lg transition-all">

                      <div className="bg-gradient-to-r from-cyan-50 to-transparent p-6 border-l-4 border-l-cyan-500">

                        <div className="flex items-center gap-3 mb-4">
                          <span className="w-8 h-8 rounded-full bg-cyan-600 text-white flex items-center justify-center text-xs font-bold">
                            {index + 1}
                          </span>

                          <span className={`text-xs px-3 py-1 rounded-full border ${categoryColors[result.category]}`}>
                            {result.category}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold mb-2">
                          {highlightMatches(result.title, null, query)}
                        </h3>

                        {result.description && (
                          <p className="text-sm text-gray-700 mb-3">
                            {highlightMatches(result.description, null, query)}
                          </p>
                        )}

                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <ExternalLink size={14} />
                          {result.path}
                        </div>

                      </div>
                    </div>
                  </button>

                ))}

              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};

export default SearchResultsPage;
