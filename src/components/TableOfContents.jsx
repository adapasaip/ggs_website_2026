import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const TableOfContents = ({ items = [], title = "Contents", sticky = true }) => {
  const [expanded, setExpanded] = useState(true);
  const [activeSection, setActiveSection] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      // Update active section based on scroll position
      items.forEach((item) => {
        const element = document.getElementById(item.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top < window.innerHeight / 2) {
            setActiveSection(item.id);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [items]);

  const handleClick = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className={`${sticky ? 'lg:sticky lg:top-24' : ''} bg-gradient-to-br from-gray-50 from-gray-500 rounded-xl border-2 border-cyan-200 p-6 mb-8`}>
      {/* Header */}
      <div
        className="flex items-center justify-between cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <h3 className="heading-4 text-cyan-900 flex items-center gap-2">
          <span className="text-2xl">📑</span>
          {title}
        </h3>
        <button className="text-cyan-700 hover:text-cyan-900 transition-colors">
          {expanded ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
        </button>
      </div>

      {/* Divider */}
      <div className="divider my-4"></div>

      {/* Table of Contents Items */}
      {expanded && (
        <nav className="space-y-2 animation-slide-down">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => handleClick(item.id)}
              className={`block w-full text-left px-4 py-3 rounded-lg transition-all duration-300 font-medium ${
                activeSection === item.id
                  ? 'bg-white text-cyan-700 border-l-4 border-cyan-700 shadow-md'
                  : 'text-black hover:bg-white hover:text-cyan-700 hover:shadow-sm border-l-4 border-transparent'
              }`}
              style={{ paddingLeft: `${(item.level || 1) * 16 + 16}px` }}
            >
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  );
};

export default TableOfContents;



