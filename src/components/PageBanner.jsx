import React from 'react';
import ConsultingBannerBackground from './ConsultingBannerBackground';

const PageBanner = ({ title, subtitle, icon: Icon, breadcrumbs }) => {
  return (
    <div className="relative w-full bg-cyan-600 flex items-center justify-center overflow-hidden">
      <ConsultingBannerBackground />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4 text-white leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg md:text-xl text-white/95 max-w-3xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default PageBanner;

