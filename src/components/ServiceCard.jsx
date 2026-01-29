import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getIcon } from '../utils/iconImports';

const ServiceCard = ({ service, index }) => {
  return (
    <div className="group h-full border-2 border-cyan-300 hover:border-cyan-600 hover:shadow-2xl hover:shadow-gray-400/30 hover:scale-110 transition-all duration-500 flex flex-col overflow-hidden hover:-translate-y-4 rounded-3xl bg-white hover:bg-gradient-to-br hover:from-gray-50 hover:to-white animate-scale-pop" style={{animationDelay: `${index * 100}ms`}}>
      {/* Image Container */}
      <div className="relative h-48 mb-6 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
        {service.icon ? (
          <img
            src={getIcon(service.icon)}
            alt={service.title}
            className="w-24 h-24 object-contain group-hover:scale-125 transition-transform duration-700 animate-bounce-custom"
          />
        ) : (
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700 group-hover:animate-blur-in"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Badge */}
        <div className="absolute top-4 right-4 px-4 py-2 bg-gradient-to-r from-gray-600 to-cyan-700 text-white text-xs font-bold rounded-full shadow-lg hover:shadow-xl hover:animate-glow-pulse">
          {index + 1}
        </div>
      </div>

      {/* Content */}
      <div className="flex-grow flex flex-col px-6 pb-6">
        <h3 className="text-2xl font-heading font-bold text-black mb-3 group-hover:text-cyan-600 transition-all duration-500 group-hover:animate-slide-left">
          {service.title}
        </h3>
        <p className="text-gray-700 text-sm mb-6 flex-grow leading-relaxed group-hover:text-black transition-colors">
          {service.description}
        </p>
      </div>

      {/* CTA */}
      <div className="px-6 pb-6 pt-0 border-t-2 border-cyan-300 group-hover:border-cyan-500 transition-colors">
        <Link
          to={service.link}
          className="inline-flex items-center gap-2 text-cyan-600 font-bold hover:text-cyan-700 group/link transition-all duration-500 hover:animate-swing"
        >
          Explore
          <ArrowRight size={18} className="group-hover/link:translate-x-2 transition-transform duration-500" />
        </Link>
      </div>
    </div>
  );
};

const ServiceGrid = ({ services = [] }) => {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in">
          <div className="badge-primary mb-6 justify-center inline-block mx-auto px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full border-2 border-cyan-300">
            <span className="font-semibold">✨ Our Expertise</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-black mb-6 hover:text-cyan-600 transition-colors">Our Services</h2>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto font-medium">
            Comprehensive solutions designed to transform your business and drive innovation
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-gray-600 to-gray-400 mx-auto mt-8 rounded-full"></div>
        </div>

        {/* Grid */}
        <div className="grid-responsive">
          {services.map((service, index) => (
            <ServiceCard key={service.link} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceGrid;



