import React from 'react';
import { Link } from 'react-router-dom';

// Generic placeholder page component
const GenericPage = ({ title, subtitle, breadcrumb, content, backLink = '/about' }) => {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 dark:from-dark-800 dark:to-dark-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-gray-100 mb-4">
            <Link to={backLink} className="hover:text-white transition-colors">{breadcrumb}</Link>
          </nav>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 font-heading">{title}</h1>
          <p className="text-xl text-gray-100 max-w-3xl">{subtitle}</p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <div dangerouslySetInnerHTML={{ __html: content }} />
          </div>
        </div>
      </section>


    </div>
  );
};

export default GenericPage;






