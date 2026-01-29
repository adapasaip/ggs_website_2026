import React, { useEffect, useRef } from 'react';

export const AnimatedHeroBanner = ({ title, subtitle, variant = 'primary' }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      container.style.setProperty('--mouse-x', x);
      container.style.setProperty('--mouse-y', y);
    };

    container.addEventListener('mousemove', handleMouseMove);
    return () => container.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24"
      style={{
        background: variant === 'primary' 
          ? 'linear-gradient(135deg, #1a3a52 0%, #2a5a7a 50%, #1a3a52 100%)'
          : variant === 'secondary'
          ? 'linear-gradient(135deg, #1a3a52 0%, #00d4aa 50%, #1a3a52 100%)'
          : 'linear-gradient(135deg, #1a3a52 0%, #f4a261 50%, #1a3a52 100%)',
      }}
    >
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(0, 212, 170, 0.8), transparent)',
            left: 'calc(var(--mouse-x, 0.5) * 100px - 192px)',
            top: 'calc(var(--mouse-y, 0.5) * 100px - 192px)',
            transition: 'all 0.3s ease-out',
          }}
        />
        <div
          className="absolute w-72 h-72 rounded-full blur-3xl opacity-15"
          style={{
            background: 'radial-gradient(circle, rgba(244, 162, 97, 0.8), transparent)',
            right: 'calc(var(--mouse-x, 0.5) * 80px - 144px)',
            bottom: 'calc(var(--mouse-y, 0.5) * 80px - 144px)',
            transition: 'all 0.4s ease-out',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-6 inline-block">
          <span className="inline-block bg-secondary-500/30 backdrop-blur-md text-secondary-200 px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider border border-secondary-400/30">
            ✨ Modern Design Experience
          </span>
        </div>

        <h1 className="text-7xl md:text-8xl font-black text-white mb-8 leading-tight drop-shadow-2xl">
          {title}
        </h1>

        <p className="text-2xl text-primary-100 font-medium max-w-3xl mx-auto mb-12 leading-relaxed drop-shadow-lg">
          {subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button className="group px-10 py-5 bg-gradient-to-r from-secondary-500 to-secondary-600 text-white font-bold rounded-2xl hover:shadow-2xl hover:scale-105 transition-all uppercase text-lg flex items-center justify-center gap-3">
            Get in Touch with Us
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
          <button className="px-10 py-5 border-2 border-white text-white font-bold rounded-2xl hover:bg-white/10 backdrop-blur-sm transition-all uppercase text-lg">
            Learn More
          </button>
        </div>
      </div>

      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-5">
        <div className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(0deg, transparent 24%, rgba(255,255,255,.05) 25%, rgba(255,255,255,.05) 26%, transparent 27%, transparent 74%, rgba(255,255,255,.05) 75%, rgba(255,255,255,.05) 76%, transparent 77%, transparent),
              linear-gradient(90deg, transparent 24%, rgba(255,255,255,.05) 25%, rgba(255,255,255,.05) 26%, transparent 27%, transparent 74%, rgba(255,255,255,.05) 75%, rgba(255,255,255,.05) 76%, transparent 77%, transparent)
            `,
            backgroundSize: '50px 50px',
            animation: 'slide 20s linear infinite',
          }}
        />
      </div>

      <style>{`
        @keyframes slide {
          0% { transform: translateX(0); }
          100% { transform: translateX(50px); }
        }
      `}</style>
    </div>
  );
};
