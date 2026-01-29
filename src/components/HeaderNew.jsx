import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown, ChevronRight, Search } from 'lucide-react';
import { motion } from 'framer-motion';

import { useTheme } from '../context/ThemeContext';
import {
  navigationLinks,
  aboutUsMenu,
  consultingServicesMenu,
  itServicesMenu,
  careersMenu,
  contactMenu,
} from '../data/navigationData';

const gagellanLogo = '/images/logo/gagellan-logo.png';

const HeaderNew = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeSubDropdown, setActiveSubDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { isDark } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      // Scroll tracking for future animations
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
    setActiveSubDropdown(null);
  }, [location]);

  const getMenuItems = (label) => {
    switch (label) {
      case 'About Us':
        return aboutUsMenu;
      case 'Consulting Services':
        return consultingServicesMenu;
      case 'IT Services':
        return itServicesMenu;
      case 'Careers':
        return careersMenu;
      case 'Contact':
        return contactMenu;
      default:
        return [];
    }
  };

  const handleLogoClick = () => {
    navigate('/');
    // Scroll to top after navigation completes
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  const renderDesktopSubmenu = (items) => {
    const hasSubmenus = items.some((item) => item.submenu);

    return (
      <div
        className={`absolute left-0 mt-0 ${
          hasSubmenus ? 'w-64' : 'w-56'
        } bg-white border border-gray-200 rounded-lg shadow-glow opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 pt-2 z-50 overflow-hidden`}
      >
        {items.map((item) => (
          <div
            key={item.label}
            className="relative group/submenu"
          >
            {item.submenu && item.items ? (
              <button
                className="w-full flex items-center justify-between px-4 py-3 text-black font-heading font-semibold transition-all duration-300 first:rounded-t-lg last:rounded-b-lg text-left"
              >
                <span>{item.label}</span>
                {item.submenu && <ChevronRight size={16} />}
              </button>
            ) : (
              <Link
                to={item.path}
                className="flex items-center justify-between px-4 py-3 text-black font-heading font-semibold transition-all duration-300 first:rounded-t-lg last:rounded-b-lg"
              >
                <span>{item.label}</span>
                {item.submenu && <ChevronRight size={16} />}
              </Link>
            )}

            {/* Sub-submenu for "By Industry" and "By Domain" */}
            {item.submenu && item.items && (
              <div
                className="absolute left-full top-0 ml-0 w-56 bg-white border border-gray-200 rounded-lg shadow-glow opacity-0 invisible group-hover/submenu:opacity-100 group-hover/submenu:visible transition-all duration-300 pt-2"
              >
                {item.items.map((subitem) => (
                  <div key={subitem.label}>
                    <Link
                      to={subitem.path}
                      className="block px-4 py-2 text-black font-heading font-semibold first:rounded-t-lg last:rounded-b-lg text-sm"
                    >
                      {subitem.label}
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 bg-white shadow-lg`}
    >
      <nav className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <button 
            onClick={handleLogoClick}
            className="flex items-center group flex-shrink-0 animate-fade-in hover:scale-110 transition-transform duration-300 z-10 bg-transparent border-none cursor-pointer"
          >
            <div className="h-8 sm:h-10 w-auto flex items-center">
              <img 
                src={gagellanLogo} 
                alt="Gagellan Logo" 
                className="h-6 sm:h-8 w-auto max-h-10 object-contain drop-shadow-md"
                style={{ minWidth: '50px', maxWidth: '140px' }}
                loading="eager"
              />
            </div>
          </button>

          {/* Desktop Navigation - Centered */}
          <div className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            {navigationLinks.map((link, index) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to={link.path}
                    className={`px-4 py-2 rounded-lg font-heading font-semibold text-sm transition-all duration-300 flex items-center gap-1 whitespace-nowrap uppercase ${
                      location.pathname === link.path
                        ? 'text-cyan-600 bg-cyan-50'
                        : 'text-black hover:text-cyan-600 hover:bg-cyan-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>

                {/* Dropdown Menu - Show for all submenu items */}
                {link.submenu && link.label !== 'IT Services' && renderDesktopSubmenu(getMenuItems(link.label))}
              </motion.div>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-1 sm:gap-3 z-10">
            {/* Search - Enhanced - Visible on all screens */}
            <div className="relative block">
              {searchOpen ? (
                <form onSubmit={handleSearch} className="flex items-center gap-1 sm:gap-1.5 bg-gradient-to-r from-cyan-50 to-cyan-100 dark:from-cyan-50 dark:to-cyan-100 rounded-full px-2.5 sm:px-4 py-1.5 sm:py-2 border-2 border-cyan-500 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in">
                  <Search size={14} className="text-cyan-600 flex-shrink-0 sm:w-4 sm:h-4 w-3 h-3" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search"
                    autoFocus
                    className="bg-transparent outline-none text-black dark:text-black placeholder-gray-500 dark:placeholder-gray-500 w-20 sm:w-40 font-medium text-xs sm:text-sm"
                  />
                </form>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-1.5 sm:p-2 bg-gradient-to-br from-cyan-100 to-cyan-200 dark:from-cyan-100 dark:to-cyan-200 hover:from-cyan-200 hover:to-cyan-300 dark:hover:from-cyan-200 dark:hover:to-cyan-300 rounded-full transition-all duration-300 text-cyan-700 hover:text-cyan-900 shadow-md hover:shadow-lg hover:scale-105 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center"
                  title="Search (Ctrl+K)"
                  aria-label="Search"
                >
                  <Search size={16} className="font-bold sm:w-5 sm:h-5 w-4 h-4" />
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-1.5 sm:p-2 hover:bg-cyan-100 dark:hover:bg-cyan-900/30 rounded-lg transition-all duration-300 text-cyan-600"
            >
              {isOpen ? <X size={20} className="sm:w-6 sm:h-6 w-5 h-5" /> : <Menu size={20} className="sm:w-6 sm:h-6 w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden pb-4 border-t border-cyan-400 bg-cyan-600 max-h-96 overflow-y-auto"
          >
            {navigationLinks.map((link) => (
              <div key={link.label}>
                {link.submenu && link.label !== 'IT Services' ? (
                  <>
                    <button
                      onClick={() =>
                        setActiveDropdown(activeDropdown === link.label ? null : link.label)
                      }
                      className="w-full text-left px-4 py-3 text-white hover:bg-cyan-700 font-heading font-semibold uppercase flex justify-between items-center transition-all duration-300"
                    >
                      {link.label}
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-300 ${
                          activeDropdown === link.label ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {/* Mobile Dropdown */}
                    {activeDropdown === link.label && (
                      <div className="bg-cyan-700 border-l-4 border-cyan-400 animate-slide-down">
                        {getMenuItems(link.label).map((item) => (
                          <div key={item.label}>
                            {item.submenu && item.items ? (
                              <>
                                <button
                                  onClick={() =>
                                    setActiveSubDropdown(
                                      activeSubDropdown === item.label ? null : item.label
                                    )
                                  }
                                  className="w-full text-left px-8 py-2 text-white hover:text-cyan-200 hover:bg-cyan-700 flex justify-between items-center text-sm font-heading font-semibold uppercase transition-all duration-300"
                                >
                                  {item.label}
                                  <ChevronDown
                                    size={14}
                                    className={`transition-transform duration-300 ${
                                      activeSubDropdown === item.label ? 'rotate-180' : ''
                                    }`}
                                  />
                                </button>

                                {/* Mobile Sub-submenu */}
                                {activeSubDropdown === item.label && (
                                  <div className="bg-cyan-700 border-l-2 border-cyan-400 animate-slide-down">
                                    {item.items.map((subitem) => (
                                      <Link
                                        key={subitem.label}
                                        to={subitem.path}
                                        onClick={() => setIsOpen(false)}
                                        className="block px-12 py-2 text-white hover:text-cyan-200 hover:bg-cyan-700 text-sm font-heading font-semibold uppercase transition-colors duration-300"
                                      >
                                        {subitem.label}
                                      </Link>
                                    ))}
                                  </div>
                                )}
                              </>
                            ) : (
                              <Link
                                to={item.path}
                                onClick={() => setIsOpen(false)}
                                className="block px-8 py-2 text-white hover:text-cyan-200 hover:bg-cyan-700 text-sm font-heading font-semibold transition-colors duration-300"
                              >
                                {item.label}
                              </Link>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 text-white hover:bg-cyan-700 hover:text-cyan-200 font-heading font-semibold uppercase transition-all duration-300"
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
          </motion.div>
        )}
      </nav>
    </header>
  );
};

export default HeaderNew;



