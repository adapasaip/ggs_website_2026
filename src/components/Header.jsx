import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Search as SearchIcon } from 'lucide-react';
import SearchBar from './SearchBar';
import Search from './Search';
const gagellanLogo = '/images/logo/gagellan-logo.png';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setShowMobileSearch(false);
  }, [location]);

  // Navigation links
  const navigationLinks = [
    { label: "Home", path: "/" },
    { label: "Services", path: "/services" },
    { label: "Industries", path: "/industries" },
    { label: "About", path: "/about", hasDropdown: true },
    { label: "Case Studies", path: "/case-studies" },
    { label: "Careers", path: "/careers", hasDropdown: true },
    { label: "Contact", path: "/contact", hasDropdown: true },
  ];

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white shadow-2xl border-b-2 border-cyan-500/30'
          : 'bg-white/95 backdrop-blur-md border-b border-cyan-500/20'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <button
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center group flex-shrink-0 animate-fade-in hover:scale-110 transition-transform duration-300 bg-none border-none cursor-pointer p-0"
          >
            <div className="h-10 w-auto flex items-center">
              <img 
                src={gagellanLogo} 
                alt="Gagellan Logo" 
                className="h-8 w-auto max-h-10 object-contain drop-shadow-md"
                style={{ minWidth: '60px', maxWidth: '140px' }}
                loading="eager"
              />
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navigationLinks.map((link, index) => (
              <Link
                key={link.label}
                to={link.path}
                className={`px-4 py-1.5 text-sm font-semibold rounded-lg transition-all duration-500 animate-slide-up font-sans flex items-center gap-1 ${
                  location.pathname === link.path
                    ? 'text-white bg-cyan-600 border-2 border-cyan-700 hover:shadow-lg hover:shadow-blue-500/50'
                    : 'text-black hover:text-white hover:bg-cyan-500 border-2 border-transparent'
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {link.label}
                {link.hasDropdown && <ChevronDown size={14} className="ml-1" />}
              </Link>
            ))}
          </div>

          {/* Desktop Search & CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <SearchBar placeholder="Search solutions, services..." />
            <Link 
              to="/contact" 
              className="inline-flex items-center justify-center px-7 py-3 bg-gradient-to-r from-blue-600 to-cyan-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-500 font-heading uppercase tracking-wider hover:animate-glow-pulse"
            >
              Get in Touch with Us
            </Link>
          </div>

          {/* Mobile Search & Menu Buttons */}
          <div className="lg:hidden flex items-center gap-1">
            <button
              onClick={() => setShowMobileSearch(!showMobileSearch)}
              className="p-2.5 hover:bg-cyan-100 rounded-lg transition-all text-cyan-600 hover:text-cyan-700 active:scale-95"
              aria-label="Search"
            >
              <SearchIcon size={22} strokeWidth={2.5} />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 hover:bg-cyan-100 rounded-lg transition-all text-gray-800 hover:text-cyan-600 active:scale-95 hover:animate-swing"
              aria-label="Menu"
            >
              {isOpen ? <X size={22} strokeWidth={2.5} /> : <Menu size={22} strokeWidth={2.5} />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {showMobileSearch && (
          <div className="lg:hidden border-t border-cyan-500/20 py-3 mb-2 animate-slide-down">
            <SearchBar placeholder="Search solutions, services..." />
          </div>
        )}

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden pb-4 border-t-2 border-cyan-500/30 bg-white animate-slide-down">
            <div className="space-y-1 mt-3">
              {navigationLinks.map((link, index) => (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`block px-3 sm:px-4 py-2 sm:py-3 rounded-lg transition-all duration-300 font-semibold font-sans text-sm sm:text-base flex items-center gap-2 animate-slide-left ${
                    location.pathname === link.path
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-700 text-white'
                      : 'text-black hover:bg-cyan-100 hover:text-cyan-600'
                  }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {link.label}
                  {link.hasDropdown && <ChevronDown size={14} className="ml-1" />}
                </Link>
              ))}
            </div>
            <Link
              to="/contact"
              className="block mx-3 sm:mx-4 mt-4 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-600 to-cyan-700 text-white font-semibold font-sans rounded-lg text-center text-sm sm:text-base shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-scale-pop"
            >
              Contact
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
