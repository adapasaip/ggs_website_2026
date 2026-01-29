import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, Server } from 'lucide-react';

const serviceIcons = {
  'IT Services': Server,
  'Managed Services': Users,
  'Human Resources': Users,
};

const ServicesGridLayout = ({ services = [] }) => {
  const getIcon = (title) => {
    const IconComponent = serviceIcons[title] || Briefcase;
    return <IconComponent size={64} className="text-white" />;
  };

  return (
    <section className="py-16 md:py-24 bg-light dark:bg-dark-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Services List */}
        <div className="mb-16">
          <div className="space-y-3 flex flex-col items-center md:items-start">
            {services.map((service, index) => (
              <h3 key={index} className="text-xl md:text-2xl font-semibold text-dark-900 dark:text-white uppercase tracking-wide">
                {service.title}
              </h3>
            ))}
          </div>
        </div>

        {/* Services Grid with Icons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {services.map((service, index) => {
            const colors = ['bg-cyan-500', 'bg-orange-500', 'bg-green-500'];
            return (
              <div key={service.id} className="flex flex-col items-center text-center">
                {/* Circular Icon */}
                <div className={`${colors[index % colors.length]} rounded-full w-32 h-32 flex items-center justify-center mb-6`}>
                  {getIcon(service.title)}
                </div>

                {/* Service Title */}
                <h3 className="text-xl font-bold text-dark-900 dark:text-white mb-3">
                  {service.title.toUpperCase()}
                </h3>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Read More Link */}
                <Link
                  to={service.link}
                  className="inline-block px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors dark:hover:bg-primary-600"
                >
                  Read More
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesGridLayout;



