import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Zap,
  TrendingUp,
  Users,
  Shield,
  CheckCircle,
} from 'lucide-react';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { FloatingElement } from '../components/FloatingElement';
import { ScrollAnimatedElement } from '../components/ScrollAnimatedElement';
import { TrustedCarousel, Products, CaseStudiesSection } from '../components';
import Shuffle from '../components/Shuffle';
import MagnetLines from '../components/MagnetLines';
import InteractiveSolutionsSection from '../components/InteractiveSolutionsSection';
import FeaturesParticleBackground from '../components/FeaturesParticleBackground';
import FeaturesAnimationBackground from '../components/FeaturesAnimationBackground';
import thunderGif from '../assets/thunder.gif';
import heartbeatGif from '../assets/heartbeat.gif';
import growthGif from '../assets/growth.gif';
import helpdeskGif from '../assets/helpdesk.gif';
import aiImage from '../assets/heroimages/Aritficial Intelligence.jpeg';
import bankingImage from '../assets/heroimages/banking and Finance.jpeg';
import capitalMarketImage from '../assets/heroimages/Capital market.jpeg';
import softwareDevelopmentImage from '../assets/heroimages/software Dev.jpeg';
import supplyChainImage from '../assets/heroimages/Data management.jpeg';
import aiGif from '../assets/artificial-intelligence.gif';
import blockchainGif from '../assets/blockchain.gif';
import analyticsGif from '../assets/analytics.gif';
import cloudGif from '../assets/cloud.gif';
import innovationGif from '../assets/innovation.gif';

// Carousel data for hero
const heroCarouselData = [
  {
    id: 1,
    image: aiImage,
    title: 'Artificial Intelligence Solutions',
    titlePart1: 'We Strengthen Your ',
    titleHighlight: 'Solutions',
    titlePart2: '.',
    subtitle: 'Transform your business with intelligent automation. Harness the power of AI and machine learning to unlock insights, optimize operations, and drive innovation across your enterprise.',
    floatingElements: ['AI-Powered Insights', 'Smart Automation'],
  },
  {
    id: 2,
    image: bankingImage,
    title: 'Banking & Finance Excellence',
    titlePart1: 'We Strengthen Your ',
    titleHighlight: 'Finance',
    titlePart2: '.',
    subtitle: 'We strengthen your financial operations. Innovative banking solutions that empower your organization to achieve strategic objectives with secure, compliant, and scalable technology.',
    floatingElements: ['Secure Banking', 'Compliance Ready'],
  },
  {
    id: 3,
    image: capitalMarketImage,
    title: 'Capital Markets Innovation',
    titlePart1: 'We Strengthen Your ',
    titleHighlight: 'Markets',
    titlePart2: '.',
    subtitle: 'Elevate your market performance with cutting-edge solutions. Real-time data analytics and intelligent trading systems designed to maximize returns and minimize risk in capital markets.',
    floatingElements: ['Real-time Analytics', 'Market Intelligence'],
  },
  {
    id: 4,
    image: softwareDevelopmentImage,
    title: 'Software Development Excellence',
    titlePart1: 'We Strengthen Your ',
    titleHighlight: 'Development',
    titlePart2: '.',
    subtitle: 'Build digital excellence with our development expertise. Innovative software solutions that empower your organization to achieve technological leadership and accelerate growth in competitive markets.',
    floatingElements: ['Custom Development', 'Cloud-Native Apps'],
  },
  {
    id: 5,
    image: supplyChainImage,
    title: 'Data Management Mastery',
    titlePart1: 'We Strengthen Your ',
    titleHighlight: 'Data',
    titlePart2: '.',
    subtitle: 'We strengthen your data ecosystem. Innovative data management solutions that empower organizations to harness information strategically and drive sustainable digital transformation.',
    floatingElements: ['Data Integration', 'Analytics Ready'],
  },
];

// eslint-disable-next-line no-unused-vars
// Innovative Solution Card Component
const InnovativeSolutionCard = ({ title, description, features, link, icon }) => {
  return (
    <Link to={link}>
      <div className="group relative h-full">
        <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" style={{
          backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))`
        }}></div>
        
        <div className="relative h-full backdrop-blur-xl bg-gradient-to-br from-cyan-50/80 to-blue-50/80 border border-cyan-300/50 group-hover:border-cyan-500/70 rounded-2xl p-6 md:p-8 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-300/30 transform group-hover:-translate-y-2">
          {/* Icon */}
          <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-500">
            {icon}
          </div>
          
          {/* Title */}
          <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-gray-900 mb-3 group-hover:text-cyan-700 transition-colors">
            {title}
          </h3>
          
          {/* Description */}
          <p className="text-gray-700 text-sm md:text-base mb-4 leading-relaxed">
            {description}
          </p>
          
          {/* Features */}
          <ul className="space-y-2 mb-6">
            {features.map((feature, idx) => (
              <li key={idx} className="flex items-center gap-2 text-gray-600 text-xs md:text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
                {feature}
              </li>
            ))}
          </ul>
          
          {/* Learn More Button */}
          <button className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-cyan-600 to-cyan-500 text-white font-semibold rounded-lg group-hover:shadow-xl transition-all text-xs">
            Learn More
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </Link>
  );
};

const HomePageModern = () => {
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  // Auto-advance hero carousel every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroCarouselData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToHeroSlide = (index) => {
    setCurrentHeroSlide(index);
  };

  useEffect(() => {
    const handleScroll = () => {
      // Scroll tracking for future animations
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // const servicesGrid = [
  //   {
  //     icon: Cpu,
  //     title: 'IT Services',
  //     description:
  //       'Enterprise solutions including ERP, Business Intelligence, Cloud Services',
  //     link: '/it-services',
  //     color: 'from-cyan-700 to-cyan-800',
  //     delay: 0,
  //   },
  //   {
  //     icon: Target,
  //     title: 'Consulting Services',
  //     description:
  //       'Strategic consulting across industries to drive digital transformation',
  //     link: '/consulting-services',
  //     color: 'from-blue-600 to-cyan-700',
  //     delay: 1,
  //   },
  //   {
  //     icon: Brain,
  //     title: 'AI & Blockchain',
  //     description: 'Transform your business with AI, ML, Blockchain solutions',
  //     link: '/ai-ml',
  //     color: 'from-cyan-800 to-cyan-900',
  //     delay: 2,
  //   },
  //   {
  //     icon: Shield,
  //     title: 'Cybersecurity',
  //     description: 'Protect your organization with advanced security solutions',
  //     link: '/cybersecurity',
  //     color: 'from-cyan-700 to-cyan-800',
  //     delay: 3,
  //   },
  // ];

  const features = [
    {
      icon: Zap,
      gif: thunderGif,
      title: 'Lightning Fast',
      description: 'Optimized performance for enterprise scale',
    },
    {
      icon: Shield,
      gif: heartbeatGif,
      title: 'Secure & Reliable',
      description: '99.9% uptime guarantee with SOC2 compliance',
    },
    {
      icon: TrendingUp,
      gif: growthGif,
      title: 'Growth Focused',
      description: 'Solutions designed to scale with your business',
    },
    {
      icon: Users,
      gif: helpdeskGif,
      title: 'Expert Support',
      description: '24/7 dedicated support from industry experts',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-cyan-100 to-cyan-50 overflow-hidden">
      <AnimatedBackground variant="primary" />

      {/* Modern Hero Section - Full Background Slideshow - REDUCED HEIGHT */}
      <div className="relative w-full min-h-[50vh] pt-24 md:pt-28 pb-8 md:pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden flex items-center justify-center" style={{ animation: 'fadeInDown 0.8s ease-out' }}>
        {/* Full Background Slideshow */}
        <div className="absolute inset-0 z-0">
          {heroCarouselData.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentHeroSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={slide.image}
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'%3E%3Crect fill='%231a2332' width='1200' height='800'/%3E%3C/svg%3E`;
                }}
              />
              {/* Subtle gradient overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/40 via-slate-800/30 to-slate-900/25"></div>
            </div>
          ))}
        </div>

        {/* Animated blobs with darker theme */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute -top-40 right-0 w-80 h-80 bg-slate-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" style={{animationDelay: '0s'}}></div>
          <div className="absolute -bottom-40 left-1/3 w-80 h-80 bg-slate-700 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob" style={{animationDelay: '2s'}}></div>
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
            {/* Main Heading with Shuffle Animation on Last Word */}
            <div style={{ animation: 'fadeInLeft 0.8s ease-out' }} key={currentHeroSlide}>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-4 md:mb-6 max-w-4xl leading-tight">
                We Strengthen Your{' '}
                <Shuffle
                  text={heroCarouselData[currentHeroSlide].titleHighlight}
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
                  className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-cyan-200 bg-clip-text text-transparent"
                  style={{ fontFamily: "'Press Start 2P', cursive" }}
                  colorFrom="rgb(34, 211, 238)"
                  colorTo="rgb(165, 243, 252)"
                />
                .
              </h1>

              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-100 mb-8 md:mb-10 max-w-3xl mx-auto lg:mx-0 leading-relaxed font-light tracking-wide">
                {heroCarouselData[currentHeroSlide].subtitle}
              </p>
            </div>

            {/* CTA Button */}
            <div style={{ animation: 'fadeInUp 0.8s ease-out 0.2s backwards' }}>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 md:px-7 py-2 md:py-2.5 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-semibold rounded-lg hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 transition-all hover:from-cyan-600 hover:to-cyan-700 whitespace-nowrap text-sm md:text-base"
              >
                Let's Connect
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Slide Indicators - Positioned Above Carousel */}
        <div className="absolute top-20 md:top-24 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {heroCarouselData.map((_, index) => (
            <button
              key={index}
              onClick={() => goToHeroSlide(index)}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                index === currentHeroSlide
                  ? 'bg-cyan-400 w-3 h-3 md:w-4 md:h-4 shadow-lg shadow-cyan-400/50'
                  : 'bg-white/30 w-2.5 h-2.5 md:w-3 md:h-3 hover:bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* We Specialize In Section - REDESIGNED */}
      <section className="w-full py-16 md:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-cyan-50 via-white to-cyan-50 relative overflow-hidden border-t border-cyan-200 scroll-mt-20">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 left-1/4 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob" style={{animationDelay: '0s'}}></div>
          <div className="absolute -bottom-40 right-0 w-96 h-96 bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-cyan-900 mb-4">
              We{' '}
              <span className="bg-gradient-to-r from-cyan-600 via-cyan-500 to-cyan-400 bg-clip-text text-transparent">
                Specialize In
              </span>
            </h2>
            <p className="text-gray-700 text-sm sm:text-base md:text-lg max-w-3xl mx-auto">
              Cutting-edge technologies and solutions designed to transform your organization
            </p>
          </div>

          {/* Specialization Cards Grid - 5 columns responsive */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
            {/* AI Solutions */}
            <Link to="/itservices/artificialintelligence" className="group h-full no-underline">
              <div className="bg-gradient-to-br from-white/80 to-cyan-50/60 backdrop-blur-xl p-6 md:p-8 rounded-2xl hover:bg-white/95 transition-all duration-500 border border-cyan-200/60 shadow-lg hover:shadow-2xl hover:border-cyan-400/80 h-full flex flex-col hover:transform hover:-translate-y-2">
                <div className="w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0 mb-4 bg-gradient-to-br from-cyan-100 to-cyan-50 group-hover:scale-110 transition-transform overflow-hidden">
                  <img src={aiGif} alt="AI" className="w-full h-full object-contain" loading="lazy" />
                </div>
                <p className="text-xs font-semibold text-cyan-600 uppercase tracking-wider mb-2">Artificial Intelligence</p>
                <h3 className="text-base md:text-lg font-heading font-bold mb-3 text-cyan-900 group-hover:text-cyan-600 transition-colors">AI Solutions</h3>
                <p className="text-cyan-700/70 text-sm leading-relaxed flex-grow">Advanced AI and machine learning models for intelligent automation</p>
                <div className="inline-flex items-center gap-2 text-cyan-600 font-semibold mt-4 group-hover:gap-3 transition-all group-hover:text-cyan-700">
                  Explore <ArrowRight size={16} />
                </div>
              </div>
            </Link>

            {/* Blockchain */}
            <Link to="/itservices/blockchain" className="group h-full no-underline">
              <div className="bg-gradient-to-br from-white/80 to-cyan-50/60 backdrop-blur-xl p-6 md:p-8 rounded-2xl hover:bg-white/95 transition-all duration-500 border border-cyan-200/60 shadow-lg hover:shadow-2xl hover:border-cyan-400/80 h-full flex flex-col hover:transform hover:-translate-y-2">
                <div className="w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0 mb-4 bg-gradient-to-br from-cyan-100 to-cyan-50 group-hover:scale-110 transition-transform overflow-hidden">
                  <img src={blockchainGif} alt="Blockchain" className="w-full h-full object-contain" loading="lazy" />
                </div>
                <p className="text-xs font-semibold text-cyan-600 uppercase tracking-wider mb-2">Web3 & Crypto</p>
                <h3 className="text-base md:text-lg font-heading font-bold mb-3 text-cyan-900 group-hover:text-cyan-600 transition-colors">Blockchain</h3>
                <p className="text-cyan-700/70 text-sm leading-relaxed flex-grow">Decentralized solutions and smart contracts for next-generation apps</p>
                <div className="inline-flex items-center gap-2 text-cyan-600 font-semibold mt-4 group-hover:gap-3 transition-all group-hover:text-cyan-700">
                  Explore <ArrowRight size={16} />
                </div>
              </div>
            </Link>

            {/* Business Intelligence */}
            <Link to="/itservices/businessintelligence" className="group h-full no-underline">
              <div className="bg-gradient-to-br from-white/80 to-cyan-50/60 backdrop-blur-xl p-6 md:p-8 rounded-2xl hover:bg-white/95 transition-all duration-500 border border-cyan-200/60 shadow-lg hover:shadow-2xl hover:border-cyan-400/80 h-full flex flex-col hover:transform hover:-translate-y-2">
                <div className="w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0 mb-4 bg-gradient-to-br from-cyan-100 to-cyan-50 group-hover:scale-110 transition-transform overflow-hidden">
                  <img src={analyticsGif} alt="Analytics" className="w-full h-full object-contain" loading="lazy" />
                </div>
                <p className="text-xs font-semibold text-cyan-600 uppercase tracking-wider mb-2">Data & Analytics</p>
                <h3 className="text-base md:text-lg font-heading font-bold mb-3 text-cyan-900 group-hover:text-cyan-600 transition-colors">BI Solutions</h3>
                <p className="text-cyan-700/70 text-sm leading-relaxed flex-grow">Transform data into actionable business intelligence insights</p>
                <div className="inline-flex items-center gap-2 text-cyan-600 font-semibold mt-4 group-hover:gap-3 transition-all group-hover:text-cyan-700">
                  Explore <ArrowRight size={16} />
                </div>
              </div>
            </Link>

            {/* Cloud Solutions */}
            <Link to="/itservices/cloud" className="group h-full no-underline">
              <div className="bg-gradient-to-br from-white/80 to-cyan-50/60 backdrop-blur-xl p-6 md:p-8 rounded-2xl hover:bg-white/95 transition-all duration-500 border border-cyan-200/60 shadow-lg hover:shadow-2xl hover:border-cyan-400/80 h-full flex flex-col hover:transform hover:-translate-y-2">
                <div className="w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0 mb-4 bg-gradient-to-br from-cyan-100 to-cyan-50 group-hover:scale-110 transition-transform overflow-hidden">
                  <img src={cloudGif} alt="Cloud" className="w-full h-full object-contain" loading="lazy" />
                </div>
                <p className="text-xs font-semibold text-cyan-600 uppercase tracking-wider mb-2">Cloud Infrastructure</p>
                <h3 className="text-base md:text-lg font-heading font-bold mb-3 text-cyan-900 group-hover:text-cyan-600 transition-colors">Cloud</h3>
                <p className="text-cyan-700/70 text-sm leading-relaxed flex-grow">Scalable cloud infrastructure and multi-cloud strategy solutions</p>
                <div className="inline-flex items-center gap-2 text-cyan-600 font-semibold mt-4 group-hover:gap-3 transition-all group-hover:text-cyan-700">
                  Explore <ArrowRight size={16} />
                </div>
              </div>
            </Link>

            {/* Generative AI */}
            <Link to="/generative-ai" className="group h-full no-underline">
              <div className="bg-gradient-to-br from-white/80 to-cyan-50/60 backdrop-blur-xl p-6 md:p-8 rounded-2xl hover:bg-white/95 transition-all duration-500 border border-cyan-200/60 shadow-lg hover:shadow-2xl hover:border-cyan-400/80 h-full flex flex-col hover:transform hover:-translate-y-2">
                <div className="w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0 mb-4 bg-gradient-to-br from-cyan-100 to-cyan-50 group-hover:scale-110 transition-transform overflow-hidden">
                  <img src={innovationGif} alt="Innovation" className="w-full h-full object-contain" loading="lazy" />
                </div>
                <p className="text-xs font-semibold text-cyan-600 uppercase tracking-wider mb-2">LLMs & GPT</p>
                <h3 className="text-base md:text-lg font-heading font-bold mb-3 text-cyan-900 group-hover:text-cyan-600 transition-colors">Gen AI</h3>
                <p className="text-cyan-700/70 text-sm leading-relaxed flex-grow">Enterprise generative AI solutions powered by modern language models</p>
                <div className="inline-flex items-center gap-2 text-cyan-600 font-semibold mt-4 group-hover:gap-3 transition-all group-hover:text-cyan-700">
                  Explore <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Solutions Built for Impact - Interactive Section */}
      <section className="w-full py-12 md:py-20 px-4 sm:px-6 lg:px-8 bg-white backdrop-blur-xl relative overflow-hidden border-t border-gray-200 scroll-mt-20" style={{ animation: 'fadeInUp 0.8s ease-out' }}>
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 left-0 w-80 h-80 bg-gray-200 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob" style={{animationDelay: '4s'}}></div>
          <div className="absolute -bottom-40 right-1/4 w-80 h-80 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob" style={{animationDelay: '6s'}}></div>
        </div>
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <InteractiveSolutionsSection />
        </div>
      </section>

      {/* Floating Solutions Section 1 - BLACK Section 3 */}
      <section className="w-full py-20 md:py-40 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 backdrop-blur-lg relative border-t border-white/10 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 right-1/4 w-80 h-80 bg-slate-700 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" style={{animationDelay: '2s'}}></div>
          <div className="absolute -bottom-40 left-0 w-80 h-80 bg-slate-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" style={{animationDelay: '4s'}}></div>
        </div>
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-start lg:items-center">
            {/* Floating Elements - Hidden on mobile/tablet - Diagonal Layout */}
            <div className="hidden lg:block relative w-full h-auto" style={{minHeight: '500px'}}>
              <FloatingElement delay={0} distance={30}>
                <div className="absolute top-8 left-0 backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 sm:p-8 w-64 sm:w-80 text-white shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
                 <div className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-3">
  We Make{" "}
  <span className="inline-block bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent italic font-bold px-1">
  IT
</span>


  Work for You
</div>




                  <p className="text-cyan-100 text-xs sm:text-sm leading-relaxed">
                    Our customized IT solutions & delivery model help expedite
                    IT management & organizational integration for you
                  </p>
                </div>
              </FloatingElement>

              <FloatingElement delay={1} distance={25}>
                <div className="absolute top-72 right-0 backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 sm:p-8 w-64 sm:w-80 text-white shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
                  <div className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-3">
                    We Encrypt your Business
                  </div>
                  <p className="text-cyan-100 text-xs sm:text-sm leading-relaxed">
                    We provide smart business solutions using Artificial
                    Intelligence, Machine Learning, Big Data and secure your
                    business solutions with our Blockchain solutions
                  </p>
                </div>
              </FloatingElement>
            </div>

            {/* Content */}
            <div className="space-y-6 md:space-y-8 lg:order-2">
              <div>
                <h2 className="text-section-heading text-white mb-3 md:mb-4">
                  Business Solutions{' '}
                  <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">
                    Engineered
                  </span>{' '}
                  for Growth
                </h2>
                <p className="text-hero-subtitle text-white/80 leading-relaxed">
                  We combine cutting-edge technology with industry expertise to
                  deliver solutions that drive efficiency, security, and growth.
                </p>
              </div>

              <div className="space-y-3 md:space-y-4">
                <div className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-12 sm:w-14 h-12 sm:h-14 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110">
                    <CheckCircle className="text-white" size={22} />
                  </div>
                  <div>
                    <h3 className="text-label-heading text-white mb-1">
                      Customized Solutions
                    </h3>
                    <p className="text-caption text-white/70">
                      Tailored to your unique business needs and challenges
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-12 sm:w-14 h-12 sm:h-14 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110">
                    <CheckCircle className="text-white" size={22} />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base md:text-lg font-bold text-white mb-1">
                      Advanced Technology
                    </h3>
                    <p className="text-xs sm:text-sm md:text-base text-white/70">
                      AI, ML, and Blockchain for maximum security and efficiency
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-12 sm:w-14 h-12 sm:h-14 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110">
                    <CheckCircle className="text-white" size={22} />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base md:text-lg font-bold text-white mb-1">
                      Enterprise Security
                    </h3>
                    <p className="text-xs sm:text-sm md:text-base text-white/70">
                      Bank-grade encryption and compliance with industry
                      standards
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - WHITE Section 2 */}
      <section className="w-full py-12 md:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden border-y border-cyan-200/30 scroll-mt-20" style={{ background: 'linear-gradient(180deg, #E9FBFA 0%, #FFFFFF 100%)' }}>
        {/* MagnetLines Background Effect */}
        <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
          <MagnetLines
            rows={6}
            columns={8}
            containerSize="100%"
            lineColor="#06b6d4"
            lineWidth="2px"
            lineHeight="25px"
            baseAngle={0}
            className="w-full h-full"
            style={{ maxWidth: '1280px' }}
          />
        </div>
        
        <FeaturesAnimationBackground />
        
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {features.map((feature, idx) => {
              // Alternate colors: blue, white, light blue, light blue
              const colorSchemes = [
                { card: 'bg-white border-cyan-200 hover:border-cyan-400' },
                { card: 'bg-gradient-to-br from-gray-50 to-white border-gray-300 hover:border-cyan-300' },
                { card: 'bg-cyan-50 border-cyan-200 hover:border-cyan-400' },
                { card: 'bg-cyan-50 border-cyan-200 hover:border-cyan-400' },
              ];
              const currentColor = colorSchemes[idx % colorSchemes.length];
              
              return (
                <ScrollAnimatedElement
                  key={idx}
                  animation="scroll-fade-in"
                  delay={idx * 100}
                  threshold={0.2}
                >
                  <div
                    className={`group glass-card backdrop-blur-2xl border-2 ${currentColor.card} p-5 sm:p-6 md:p-7 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 transform cursor-pointer rounded-2xl`}
                  >
                    <div className="w-12 sm:w-14 h-12 sm:h-14 mb-3 sm:mb-4 group-hover:scale-110 transition-transform flex-shrink-0 flex items-center justify-center">
                      <img src={feature.gif} alt={feature.title} className="w-full h-full object-contain" loading="lazy" />
                    </div>
                    <h3 className="text-sm sm:text-base md:text-lg font-bold mb-1.5 group-hover:text-cyan-600 transition-colors text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="text-xs sm:text-sm md:text-base text-gray-700 group-hover:text-gray-900 transition-colors">
                      {feature.description}
                    </p>
                  </div>
                </ScrollAnimatedElement>
              );
            })}
          </div>
        </div>
      </section>

      {/* Floating Solutions Section 2 - LIGHT BLUE Section 4 */}
      <section className="w-full py-20 md:py-40 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-cyan-50 via-cyan-100 to-cyan-50 backdrop-blur-xl relative overflow-hidden border-t border-cyan-200 scroll-mt-20">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 right-0 w-80 h-80 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-blob" style={{animationDelay: '1s'}}></div>
          <div className="absolute -bottom-40 left-1/4 w-80 h-80 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-blob" style={{animationDelay: '3s'}}></div>
        </div>
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-start lg:items-center">
            {/* Content */}
            <div className="space-y-6 md:space-y-8 order-2 lg:order-1">
              <div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-3 md:mb-4 leading-tight">
                  Digital Transformation{' '}
                  <span className="bg-gradient-to-r from-cyan-600 to-cyan-600 bg-clip-text text-transparent">
                    Redefined
                  </span>
                </h2>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed">
                  Power your enterprise with intelligent, secure, and scalable digital solutions that optimize supply chain operations, enhance banking performance, and accelerate digital transformation.
                </p>
              </div>

              <div className="space-y-3 md:space-y-4">
                <div className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-12 sm:w-14 h-12 sm:h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110">
                    <CheckCircle className="text-white" size={22} />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-900 mb-1">
                      Supply Chain Management
                    </h3>
                    <p className="text-xs sm:text-sm md:text-base text-gray-700">
                     Real-time tracking and monitoring of inventory, shipments, and supplier performance across the entire supply chain.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-12 sm:w-14 h-12 sm:h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110">
                    <CheckCircle className="text-white" size={22} />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-900 mb-1">
                      Banking Excellence
                    </h3>
                    <p className="text-xs sm:text-sm md:text-base text-gray-700">
                      Enhanced customer relationships while maintaining
                      profitability and growth
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-12 sm:w-14 h-12 sm:h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110">
                    <CheckCircle className="text-white" size={22} />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-900 mb-1">
                      Organizational Integration
                    </h3>
                    <p className="text-xs sm:text-sm md:text-base text-gray-700">
                      Seamless digital transformation with minimal disruption
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements - Hidden on mobile/tablet */}
            <div className="hidden lg:block relative w-full order-1 lg:order-2 z-20" style={{minHeight: '500px'}}>
              <FloatingElement delay={0} distance={30}>
                <div className="absolute top-6 right-0 backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 sm:p-8 w-64 sm:w-80 shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 z-30">
                  <div className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-3 text-gray-900">
                    Supply Chain Management
                  </div>
                  <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
                    Our Supply Chain Management solutions optimize the entire supply chain from procurement through delivery. We help organizations enhance visibility, reduce costs, improve efficiency, and strengthen supplier relationships across complex, multi-tier supply networks.
                  </p>
                </div>
              </FloatingElement>

              <FloatingElement delay={1} distance={25}>
                <div className="absolute top-96 left-0 backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 sm:p-8 w-64 sm:w-80 shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 z-30">
                  <div className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-3 text-gray-900">
                    IT Excellence for Banking
                  </div>
                  <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
                    In this globally volatile & dynamic banking scenario we
                    create solutions that enhance customer relationships along
                    with maintaining profitability & growth, holding crucial
                    organizational significance
                  </p>
                </div>
              </FloatingElement>

              {/* Animated circles */}
              <div className="absolute inset-0">
                <div className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full bg-cyan-400 mix-blend-multiply filter blur-3xl opacity-25 animate-blob" style={{animationDelay: '0s'}}></div>
                <div
                  className="absolute bottom-1/3 left-1/4 w-64 h-64 rounded-full bg-cyan-500 mix-blend-multiply filter blur-3xl opacity-25 animate-blob"
                  style={{ animationDelay: '2s' }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Existing Components */}
      <TrustedCarousel />
      <Products />
      <CaseStudiesSection />

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(20px, -50px) scale(1.1);
          }
          50% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          75% {
            transform: translate(50px, 50px) scale(1.05);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animate-shimmer {
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 1000px 100%;
          animation: shimmer 2s infinite;
        }

        /* Smooth scroll behavior for all links */
        html {
          scroll-behavior: smooth;
        }

        /* Mobile-first responsive utilities */
        @media (max-width: 640px) {
          .text-balance {
            text-wrap: balance;
          }
        }
      `}</style>
    </div>
  );
};

export default HomePageModern;


