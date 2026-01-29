import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const Breadcrumb = () => {
  const location = useLocation();
  const pathSegments = location.pathname.split('/').filter(Boolean);

  // Format path segment to readable text
  const formatSegment = (segment) => {
    return segment
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  // Build breadcrumb items
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
  ];

  let currentPath = '';
  pathSegments.forEach((segment) => {
    currentPath += `/${segment}`;
    breadcrumbItems.push({
      label: formatSegment(segment),
      path: currentPath,
    });
  });

  // Don't show breadcrumb on home page
  if (pathSegments.length === 0) {
    return null;
  }

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center gap-2 text-sm">
          <Link to="/" className="flex items-center gap-1 text-black hover:text-cyan-600 transition-colors">
            <Home size={16} />
            <span>Home</span>
          </Link>

          {pathSegments.map((segment, idx) => {
            const path = `/${pathSegments.slice(0, idx + 1).join('/')}`;
            const isLast = idx === pathSegments.length - 1;

            return (
              <div key={path} className="flex items-center gap-2">
                <ChevronRight size={16} className="text-gray-400" />
                {isLast ? (
                  <span className="text-black font-semibold">
                    {formatSegment(segment)}
                  </span>
                ) : (
                  <Link
                    to={path}
                    className="text-black hover:text-cyan-600 transition-colors"
                  >
                    {formatSegment(segment)}
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Breadcrumb;



