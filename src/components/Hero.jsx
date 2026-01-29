import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Shuffle from './Shuffle';

// Import all hero images from assets
import hero1 from "../assets/heroimages/Aritficial Intelligence.jpeg";
import hero2 from "../assets/heroimages/banking and Finance.jpeg";
import hero3 from "../assets/heroimages/Capital market.jpeg";
import hero4 from "../assets/heroimages/Data management.jpeg";
import hero5 from "../assets/heroimages/software Dev.jpeg";

// Hero slides array with all images
const heroSlides = [hero1, hero2, hero3, hero4, hero5];

// Carousel data with neon tech images and corresponding content
const carouselData = [
  {
    id: 1,
    title: 'Artificial Intelligence Solutions',
    titleParts: [{ text: 'Artificial Intelligence', isCyan: true }, { text: ' Solutions', isCyan: false }],
    subtitle: 'Transform your business with intelligent automation. Harness the power of AI and machine learning to unlock insights, optimize operations, and drive innovation across your enterprise.',
    description: 'Artificial Intelligence',
    floatingElements: ['AI-Powered Insights', 'Smart Automation'],
    features: ['Predictive Analytics', 'Neural Networks', 'Intelligent Automation']
  },
  {
    id: 2,
    title: 'Banking & Finance Excellence',
    titleParts: [{ text: 'Banking & Finance', isCyan: true }, { text: ' Excellence', isCyan: false }],
    subtitle: 'We strengthen your financial operations. Innovative banking solutions that empower your organization to achieve strategic objectives with secure, compliant, and scalable technology.',
    description: 'Banking & Finance',
    floatingElements: ['Secure Banking', 'Compliance Ready'],
    features: ['Transaction Security', 'Fraud Detection', 'Regulatory Compliance']
  },
  {
    id: 3,
    title: 'Capital Markets Innovation',
    titleParts: [{ text: 'Capital Markets', isCyan: true }, { text: ' Innovation', isCyan: false }],
    subtitle: 'Elevate your market performance with cutting-edge solutions. Real-time data analytics and intelligent trading systems designed to maximize returns and minimize risk in capital markets.',
    description: 'Capital Markets',
    floatingElements: ['Real-time Analytics', 'Market Intelligence'],
    features: ['High-Frequency Trading', 'Risk Management', 'Portfolio Optimization']
  },
  {
    id: 4,
    title: 'Data Management Mastery',
    titleParts: [{ text: 'Data Management', isCyan: true }, { text: ' Mastery', isCyan: false }],
    subtitle: 'We strengthen your data ecosystem. Innovative data management solutions that empower organizations to harness information strategically and drive sustainable digital transformation.',
    description: 'Data Management',
    floatingElements: ['Data Integration', 'Analytics Ready'],
    features: ['Data Warehousing', 'ETL Pipelines', 'Big Data Processing']
  },
  {
    id: 5,
    title: 'Software Development Excellence',
    titleParts: [{ text: 'Software Development', isCyan: true }, { text: ' Excellence', isCyan: false }],
    subtitle: 'Build digital excellence with our development expertise. Innovative software solutions that empower your organization to achieve technological leadership and accelerate growth in competitive markets.',
    description: 'Software Development',
    floatingElements: ['Custom Development', 'Cloud-Native Apps'],
    features: ['Full-Stack Solutions', 'Cloud Integration', 'DevOps Automation']
  }
];

const Hero = ({ _title, _subtitle, _backgroundImage, cta = true, ctaText = "Get in Touch with Us", ctaLink = "/contact" }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance carousel every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };
  return (
    <div className="relative w-full min-h-screen bg-white flex items-center justify-center overflow-hidden pt-20">
      {/* Enhanced Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-gray-500 to-gray-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-morph" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full mix-blend-multiply filter blur-3xl opacity-8 animate-morph" style={{animationDelay: '2s'}} />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-8 animate-morph" style={{animationDelay: '4s'}} />
      </div>

      {/* Decorative grid lines */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(37, 99, 235, 0.1)" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-12 sm:py-20 grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10 items-start lg:items-center">
        {/* Left Content Section - Dynamic */}
        <div className="lg:col-span-1 animate-fade-in order-2 lg:order-1" key={currentSlide}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-4 sm:mb-6 px-3 sm:px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full animate-slide-up border-2 border-cyan-300 hover:border-cyan-500 transition-all hover:shadow-lg hover:shadow-gray-300/30 text-xs sm:text-sm">
            <Sparkles size={14} className="animate-spin flex-shrink-0" style={{animationDuration: '3s'}} />
            <span className="font-semibold truncate">{carouselData[currentSlide].description}</span>
          </div>

          {/* Main Title - Changes with slide */}
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-5xl font-heading font-bold mb-3 sm:mb-5 leading-tight animate-slide-up text-black transition-all duration-500">
            {carouselData[currentSlide].titleParts?.map((part, idx) => 
              part.isCyan ? (
                <Shuffle
                  key={idx}
                  text={part.text}
                  shuffleDirection="right"
                  duration={0.35}
                  animationMode="evenodd"
                  shuffleTimes={1}
                  ease="power3.out"
                  stagger={0.03}
                  threshold={0.1}
                  triggerOnce={true}
                  triggerOnHover={false}
                  respectReducedMotion={true}
                  loop={false}
                  className="text-cyan-600 hover:text-cyan-500 transition-colors"
                  style={{ display: 'inline-block' }}
                />
              ) : (
                <span key={idx} className="text-black">{part.text}</span>
              )
            )}
          </h1>

          {/* Subtitle - Changes with slide */}
          <p className="text-sm sm:text-base md:text-lg text-gray-700 font-medium mb-6 sm:mb-10 leading-relaxed animate-slide-up transition-all duration-500" style={{animationDelay: '0.1s'}}>
            {carouselData[currentSlide].subtitle}
          </p>

          {/* CTA Buttons */}
          {cta && (
            <div className="flex flex-col sm:flex-row gap-3 animate-slide-up" style={{animationDelay: '0.2s'}}>
              <Link
                to={ctaLink}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-gray-600 to-cyan-700 text-white font-heading font-bold rounded-xl text-sm sm:text-base hover:shadow-2xl hover:scale-105 transition-all duration-500 shadow-lg hover:from-cyan-700 hover:to-cyan-800 hover:animate-glow-pulse"
              >
                {ctaText}
                <ArrowRight size={16} className="hover:translate-x-1 transition-transform hidden sm:block" />
              </Link>
              <button className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 border-2 border-cyan-600 text-cyan-600 font-heading font-bold rounded-xl text-sm sm:text-base hover:bg-cyan-50 hover:shadow-lg hover:scale-105 transition-all duration-500 hover:animate-pulse-ring">
                Learn More
              </button>
            </div>
          )}
        </div>

        {/* Center: Features Column - Dynamic */}
        <div className="hidden lg:flex flex-col gap-4 sm:gap-5 animate-slide-up transition-all duration-500 order-3" style={{animationDelay: '0.3s'}} key={`features-${currentSlide}`}>
          {carouselData[currentSlide].features.map((feature, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 rounded-2xl shadow-lg border-2 border-cyan-300 hover:shadow-xl hover:scale-105 transition-all duration-500 hover:-translate-y-1 bg-white hover:bg-cyan-50 hover:border-cyan-500 animate-scale-pop"
              style={{animationDelay: `${idx * 0.1}s`}}
            >
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 bg-cyan-600 rounded-full mt-1 animate-pulse flex-shrink-0"></div>
                <div className="min-w-0">
                  <p className="text-black font-bold text-xs sm:text-sm truncate">{feature}</p>
                  <p className="text-gray-600 text-xs">Advanced technology</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Carousel with Floating Elements */}
        <div className="lg:col-span-1 relative animate-slide-right flex justify-center" style={{animationDelay: '0.4s'}}>
          {/* Carousel Container */}
          <div className="relative w-full max-w-md">
            {/* Slide Indicators - Positioned Above Image */}
            <div className="absolute -top-14 left-1/2 -translate-x-1/2 z-20 flex gap-2 px-3 py-2 rounded-full backdrop-blur-md">
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 hover:animate-scale-pop ${
                      index === currentSlide
                        ? 'bg-cyan-600 w-7'
                        : 'bg-gray-300 hover:bg-cyan-400'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
            </div>

            {/* Image Carousel */}
            <div className="hero-image-box bg-gradient-to-br from-gray-100 to-gray-200 aspect-square flex items-center justify-center rounded-3xl overflow-hidden relative shadow-2xl border-4 border-cyan-300 hover:shadow-2xl hover:shadow-gray-400/50 transition-all mt-4">
              {heroSlides.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 animate-blur-in ${
                    index === currentSlide ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <img
                    src={slide}
                    alt={carouselData[index].title}
                    className="w-full h-full object-cover"
                  />
                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/65 to-black/75"></div>
                </div>
              ))}

            {/* Floating Elements Overlay - Top Right with responsive positioning */}
            <div className="absolute -right-6 top-4 sm:top-8 animate-float hover:animate-heartbeat z-30">
                <div className="p-3 sm:p-4 rounded-2xl shadow-2xl border-2 border-cyan-300 hover:shadow-2xl hover:border-cyan-500 transition-all duration-500 hover:-translate-y-1 hover:scale-105 backdrop-blur-md bg-white/90 w-40 sm:w-48 hover:bg-cyan-50">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 bg-cyan-600 rounded-full animate-pulse flex-shrink-0"></div>
                    <span className="text-black font-bold text-xs sm:text-sm">
                      {carouselData[currentSlide].floatingElements[0]}
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Elements Overlay - Bottom Right */}
              <div className="absolute -right-6 bottom-4 sm:bottom-8 animate-float hover:animate-heartbeat z-30" style={{animationDelay: '1s'}} >
                <div className="p-3 sm:p-4 rounded-2xl shadow-2xl border-2 border-cyan-300 hover:shadow-2xl hover:border-cyan-500 transition-all duration-500 hover:-translate-y-1 hover:scale-105 backdrop-blur-md bg-white/90 w-40 sm:w-48 hover:bg-cyan-50">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 bg-cyan-600 rounded-full animate-pulse flex-shrink-0"></div>
                    <span className="text-black font-bold text-xs sm:text-sm">
                      {carouselData[currentSlide].floatingElements[1]}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;



