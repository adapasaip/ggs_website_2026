import React from "react";
import aboutBannerImg from "../assets/headerbanners/about us no bg.png";

const PageBanner = ({ title, subtitle, bannerImage }) => {
  const displayImage = bannerImage || aboutBannerImg;
  return (
    <div className="relative w-full bg-gradient-to-r from-cyan-600 to-teal-600 overflow-hidden">

      {/* Right Side Image */}
     <img
  src={displayImage}
  alt="Banner"
  className="hidden md:block absolute right-0 top-1/2 -translate-y-[40%] h-[85%] max-w-[42%] object-contain pointer-events-none"
/>


      {/* Text Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-5 max-w-xl">
          {title}
        </h1>

        {subtitle && (
          <p className="text-white/90 text-lg md:text-xl max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

    </div>
  );
};

export default PageBanner;
