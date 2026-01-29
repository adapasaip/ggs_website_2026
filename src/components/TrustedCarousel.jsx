import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const TrustedCarousel = () => {
  const clients = [
    { 
      name: 'EA', 
      category: 'Technology & Gaming',
      image: '/images/EA.jpg',
      type: 'client'
    },
    { 
      name: 'HP Invent', 
      category: 'Technology & Hardware',
      image: '/images/Hp_invent.png',
      type: 'client'
    },
    { 
      name: 'Dell', 
      category: 'Infrastructure & Servers',
      image: '/images/Dell.png',
      type: 'client'
    },
    { 
      name: 'Microsoft', 
      category: 'Cloud & Enterprise',
      image: '/images/microsoft.jpg',
      type: 'both'
    },
    { 
      name: 'Symantec', 
      category: 'Security & Compliance',
      image: '/images/Symantec.png',
      type: 'client'
    },
    { 
      name: 'Fujitsu', 
      category: 'IT Services & Technology',
      image: '/images/Fujitsu.gif',
      type: 'client'
    },
    { 
      name: 'Altova', 
      category: 'XML & Data Integration',
      image: '/images/altova_partners.jpg',
      type: 'partner'
    },
    { 
      name: 'Cristie Software', 
      category: 'Data Protection & Backup',
      image: '/images/cristie1_partners.jpg',
      type: 'partner'
    },
    { 
      name: 'RedHat', 
      category: 'Open Source & Cloud',
      image: '/images/redhat_partners.jpg',
      type: 'partner'
    },
    { 
      name: 'Dell EMC', 
      category: 'Storage & Data Center',
      image: '/images/dellemc1_partners.png',
      type: 'partner'
    },
  ];

  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    let animationFrame;
    let currentScroll = 0;

    const animate = () => {
      currentScroll += 0.08;
      if (currentScroll > 100) {
        currentScroll = 0;
      }
      setScrollPosition(currentScroll);
      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-heading font-bold text-black text-center mb-16">Trusted by Industry Leaders</h2>
        
        <div className="relative">
          {/* Left Gradient Fade */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
          
          {/* Right Gradient Fade */}
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

          {/* Carousel Container */}
          <div className="overflow-hidden py-4">
            <div
              className="flex gap-8"
              style={{
                transform: `translateX(calc(-${scrollPosition}% * 2))`,
                transition: 'none',
              }}
            >
              {/* First set of logos */}
              {clients.map((item, idx) => (
                <div
                  key={`carousel-1-${idx}`}
                  className="flex-shrink-0 w-56 h-40 bg-white rounded-xl p-6 border-2 border-cyan-100 hover:border-cyan-400 hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-center group hover:bg-cyan-50 cursor-pointer"
                >
                  <div className="h-24 flex items-center justify-center mb-3">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="max-w-full max-h-24 object-contain opacity-85 group-hover:opacity-100 transition-opacity duration-300"
                      onError={(e) => {
                        e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="60"%3E%3Crect fill="%23f0f0f0" width="100" height="60"/%3E%3C/svg%3E';
                      }}
                    />
                  </div>
                  <p className="text-xs text-cyan-600 font-semibold text-center line-clamp-2 leading-tight">{item.category}</p>
                </div>
              ))}

              {/* Second set of logos (for infinite scroll effect) */}
              {clients.map((item, idx) => (
                <div
                  key={`carousel-2-${idx}`}
                  className="flex-shrink-0 w-56 h-40 bg-white rounded-xl p-6 border-2 border-cyan-100 hover:border-cyan-400 hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-center group hover:bg-cyan-50 cursor-pointer"
                >
                  <div className="h-24 flex items-center justify-center mb-3">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="max-w-full max-h-24 object-contain opacity-85 group-hover:opacity-100 transition-opacity duration-300"
                      onError={(e) => {
                        e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="60"%3E%3Crect fill="%23f0f0f0" width="100" height="60"/%3E%3C/svg%3E';
                      }}
                    />
                  </div>
                  <p className="text-xs text-cyan-600 font-semibold text-center line-clamp-2 leading-tight">{item.category}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <p className="text-black/70 text-lg mb-6">Trusted by enterprises worldwide to deliver exceptional results</p>
            <Link 
              to="/partners" 
              className="inline-flex items-center gap-2 px-8 py-3 bg-cyan-600 text-white font-semibold rounded-lg hover:shadow-xl hover:scale-105 transition-all hover:bg-cyan-700"
            >
              View All Partners & Clients →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedCarousel;

