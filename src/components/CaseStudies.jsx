import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Download } from 'lucide-react';
import { getIcon } from '../utils/iconImports';

const CaseStudyCard = ({ caseStudy, _index }) => {
  return (
    <div className="group card-hover flex flex-col">
      {/* Image/Icon */}
      <div className="relative h-48 mb-4 rounded-lg overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
        {caseStudy.icon ? (
          <img
            src={getIcon(caseStudy.icon)}
            alt={caseStudy.title}
            className="w-20 h-20 object-contain group-hover:scale-125 transition-transform duration-700"
          />
        ) : (
          <img
            src={caseStudy.image}
            alt={caseStudy.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-600/10 to-cyan-800/20 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Category Badge */}
      <div className="mb-3">
        <span className="inline-block px-3 py-1 bg-cyan-100 text-cyan-700 text-xs font-semibold rounded-full">
          {caseStudy.category}
        </span>
      </div>

      {/* Content */}
      <div className="flex-grow">
        <h3 className="font-heading font-bold text-lg text-black mb-2 group-hover:text-cyan-600 transition-colors">
          {caseStudy.title}
        </h3>
        <p className="text-black text-xs mb-4">
          {caseStudy.description}
        </p>
      </div>

      {/* CTA */}
      <div className="flex gap-2 pt-4">
        <Link
          to={caseStudy.link}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors font-semibold text-xs"
        >
          <FileText size={16} />
          View Case
        </Link>
        {caseStudy.pdf && (
          <a
            href={caseStudy.pdf}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center px-4 py-2 bg-gray-100 text-black rounded-lg hover:bg-gray-200 transition-colors"
            title="Download PDF"
          >
            <Download size={16} />
          </a>
        )}
      </div>
    </div>
  );
};

const CaseStudies = ({ caseStudies = [] }) => {
  return (
    <section className="py-16 md:py-24 bg-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-header">
          <h2 className="section-title">Case Studies</h2>
          <p className="section-subtitle">
            Real-world examples of how we've delivered results for our clients
          </p>
        </div>

        <div className="grid-cols-responsive">
          {caseStudies.map((caseStudy, index) => (
            <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;



