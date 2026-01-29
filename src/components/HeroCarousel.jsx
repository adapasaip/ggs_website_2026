import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Shuffle from './Shuffle';

const HeroCarousel = ({ slides = [] }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  const handleSlideChange = (newSlide) => {
    setCurrentSlide(newSlide);
    setAutoplay(false);
  };

  useEffect(() => {
    if (!autoplay) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 10000); // 10 seconds to allow text animation to complete
    return () => clearInterval(interval);
  }, [slides.length, autoplay]);

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setAutoplay(false);
  };

  const goToPrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setAutoplay(false);
  };

  const goToSlide = (index) => {
    handleSlideChange(index);
  };

  if (!slides || slides.length === 0) {
    return null;
  }

  const slide = slides[currentSlide];

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(3, 105, 161, 0.8) 0%, rgba(7, 89, 133, 0.8) 100%), url('${slide.backgroundImage}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-screen flex items-center justify-center">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left side - Large title with Shuffle effect */}
            <div className="text-white animate-fade-in">
              <div key={currentSlide} className="min-h-[200px] lg:min-h-[280px]">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading leading-tight">
                  {slide.titlePart1}
                  <Shuffle
                    text={slide.titleHighlight}
                    tag="span"
                    shuffleDirection="right"
                    duration={0.7}
                    shuffleTimes={1}
                    animationMode="evenodd"
                    ease="power3.out"
                    stagger={0.05}
                    triggerOnce={false}
                    triggerOnHover={false}
                    respectReducedMotion={true}
                    autoPlay={true}
                    className="text-yellow-400"
                    style={{ fontFamily: "'Press Start 2P', cursive" }}
                  />
                  {slide.titlePart2}
                </h1>
              </div>
            </div>

            {/* Right side - Content */}
            <div className="text-white animate-fade-in animation-delay-200">
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6 text-white/95">
                {slide.subtitle}
              </h2>
              <p className="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed font-light">
                {slide.description}
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-all duration-300 group shadow-lg hover:shadow-xl"
              >
                {slide.cta}
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={goToPrevSlide}
        className="absolute left-8 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all duration-300 group backdrop-blur-md border border-white/30 hover:border-white/60"
        aria-label="Previous slide"
      >
        <ChevronLeft size={28} className="group-hover:scale-110 transition-transform" />
      </button>

      <button
        onClick={goToNextSlide}
        className="absolute right-8 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all duration-300 group backdrop-blur-md border border-white/30 hover:border-white/60"
        aria-label="Next slide"
      >
        <ChevronRight size={28} className="group-hover:scale-110 transition-transform" />
      </button>

      {/* Carousel Indicators - Enhanced */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-20 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 hover:border-white/40 transition-all">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer hover:scale-125 ${
              index === currentSlide 
                ? 'bg-cyan-400 w-8 shadow-lg shadow-cyan-400/50' 
                : 'bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20 animate-bounce-slow">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
};

export default HeroCarousel;


