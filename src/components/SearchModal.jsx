import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SearchInput from './SearchInput';
import SearchResults from './SearchResults';

/**
 * SearchModal Component
 * Animated overlay modal containing search interface
 * Features smooth animations and proper focus management
 */
const SearchModal = ({
  isOpen,
  onClose,
  query,
  onQueryChange,
  results,
  isLoading,
  selectedIndex,
  onKeyDown,
  onResultSelect,
  onViewAllResults
}) => {
  const searchInputRef = React.useRef(null);

  // Handle backdrop click
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = 'auto';
      };
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{
              duration: 0.25,
              ease: 'easeOut'
            }}
            className="fixed inset-x-4 top-20 z-50 flex items-start justify-center pointer-events-none"
            role="dialog"
            aria-modal="true"
            aria-label="Search modal"
          >
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full pointer-events-auto overflow-hidden">
              {/* Search Container */}
              <div className="flex flex-col max-h-[60vh] md:max-h-[70vh]">
                {/* Input Section */}
                <SearchInput
                  ref={searchInputRef}
                  query={query}
                  onQueryChange={onQueryChange}
                  onClose={onClose}
                  onKeyDown={onKeyDown}
                  isLoading={isLoading}
                  placeholder="Search services, industries, solutions..."
                />

                {/* Results Section */}
                <SearchResults
                  results={results}
                  isLoading={isLoading}
                  query={query}
                  selectedIndex={selectedIndex}
                  onKeyDown={onKeyDown}
                  onResultSelect={onResultSelect}
                  onViewAllResults={onViewAllResults}
                />
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SearchModal;
