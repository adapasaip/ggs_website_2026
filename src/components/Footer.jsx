import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Check, Globe } from 'lucide-react';
import { FaFacebook, FaLinkedin, FaXTwitter, FaInstagram } from 'react-icons/fa6';
import FeaturesAnimationBackground from './FeaturesAnimationBackground';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const companyLinks = [
    { label: 'About Us', path: '/about' },
  ];

  const aboutUsLinks = [
    { label: 'Consulting Services', path: '/consulting-services' },
    { label: 'IT Services', path: '/it-services' },
    { label: 'Partners', path: '/partners' },
    { label: 'Careers', path: '/careers' },
  ];

  const servicesList = [
    { label: 'Cloud Solutions', path: '/itservices/cloud' },
    { label: 'Artificial Intelligence', path: '/itservices/artificialintelligence' },
    { label: 'Blockchain Solutions', path: '/itservices/blockchain' },
    { label: 'Business Intelligence', path: '/itservices/businessintelligence' },
    { label: 'ERP Solutions', path: '/itservices/erp' },
    { label: 'DevOps', path: '/devops' },
    { label: 'Consulting Services', path: '/consulting-services' },
  ];

  const contactInfo = [
    { icon: Phone, text: '+91-40-48501533', href: 'tel:+914048501533' },
    { icon: Phone, text: '+91-7093125624', href: 'tel:+917093125624' },
    { icon: Mail, text: 'sales@gagellan.com', href: 'mailto:sales@gagellan.com' },
    { icon: Globe, text: 'www.gagellan.com', href: 'https://www.gagellan.com' },
  ];

  const officeLocations = [
    {
      city: 'Hyderabad',
      country: 'India',
      coordinates: '17.3850,78.4867',
      address: 'Plot 17 & 18, Flat No: 202, Sai Lakshmi Residency, Lakeview Colony, Pragathi Nagar, Kukatpally, Hyderabad - 500090',
      phone: '+91-40-48501533',
      phone2: '+91-7093125624',
      email: 'sales@gagellan.com'
    },
    {
      city: 'Gandhinagar',
      country: 'India',
      coordinates: '23.2156,72.6369',
      address: 'Block-B, Flat-704, Suraj Residency, Near Bhoomi Park, Vavol, Gandhinagar - 382016',
      phone: '+91-7093125624',
      email: 'sales@gagellan.com'
    },
    {
      city: 'Chennai',
      country: 'India',
      coordinates: '13.0827,80.2707',
      address: 'T1, Narangi Flats, Govindan Road, West Mambalam, Chennai – 600033',
      phone: '+91-7093125624',
      email: 'sales@gagellan.com'
    }
  ];

  const socialMedia = [
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/gagellan/',
      icon: FaFacebook,
      bgColor: '#1877F2',
      hoverColor: '#0A66C2',
      title: 'Follow us on Facebook'
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/company/gagellanggs',
      icon: FaLinkedin,
      bgColor: '#0A66C2',
      hoverColor: '#004182',
      title: 'Connect on LinkedIn'
    },
    {
      name: 'Twitter',
      url: 'https://x.com/gagellanbiz',
      icon: FaXTwitter,
      bgColor: '#000000',
      hoverColor: '#222222',
      title: 'Follow us on Twitter/X'
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/_gagellan/',
      icon: FaInstagram,
      bgColor: '#E4405F',
      hoverColor: '#D13584',
      title: 'Follow us on Instagram'
    }
  ];

  return (
<footer
  className="text-gray-100 relative overflow-hidden"
  style={{
    background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
    borderTop: '2px solid rgba(6, 182, 212, 0.5)'
  }}
>
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <FeaturesAnimationBackground containerId="footer-animation-particles" />
      </div>

      {/* Header Bar */}
      <div className="bg-gradient-to-r from-cyan-600 via-cyan-500 to-cyan-600 h-1 shadow-lg relative z-10"></div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
        .footer-link-item {
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .footer-link-item:hover {
          padding-left: 0.5rem;
          color: #06b6d4;
          text-shadow: 0 0 8px rgba(6, 182, 212, 0.3);
        }
        .footer-bottom-link {
          transition: all 0.3s ease;
          color: #cbd5e1;
          position: relative;
        }
        .footer-bottom-link:hover {
          color: #06b6d4;
          text-shadow: 0 0 10px rgba(6, 182, 212, 0.5);
        }
      `}</style>

      {/* Main Footer Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Company Info Section */}
          <div className="mb-12 animate-fadeInUp">
            <h3 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-300">
              
            </h3>
            <p className="text-gray-300 max-w-md mb-6">
            </p>
          </div>

          {/* Main Grid - Company, Services, Products, Social */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mb-12 w-full\">
            
            {/* Company Links - About Us */}
            <div className="animate-fadeInUp p-6 rounded-xl border border-cyan-500/30 hover:border-cyan-400/70 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-500 bg-gradient-to-br from-slate-800/60 to-slate-900/60 flex flex-col h-full backdrop-blur-sm" style={{ animationDelay: '0.4s' }}>
              <h3 className="text-lg font-bold mb-4 text-cyan-300 flex items-center gap-2">
                <span className="w-1 h-5 bg-gradient-to-b from-cyan-600 to-cyan-700 rounded"></span>
                About Us
              </h3>
              <ul className="space-y-3 flex-grow">
                {companyLinks.map((link, idx) => (
                  <li key={idx}>
                    <Link
                      to={link.path}
                      className="footer-link-item text-gray-300 hover:text-cyan-300 text-sm font-medium"
                    >
                      <Check size={14} className="text-cyan-400 flex-shrink-0" />
                      {link.label}
                    </Link>
                  </li>
                ))}
                {aboutUsLinks.map((link, idx) => (
                  <li key={`about-${idx}`}>
                    <Link
                      to={link.path}
                      className="footer-link-item text-gray-300 hover:text-cyan-300 text-sm font-medium"
                    >
                      <Check size={14} className="text-cyan-400 flex-shrink-0" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links */}
            <div className="animate-fadeInUp p-6 rounded-xl border border-cyan-500/30 hover:border-cyan-400/70 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-500 bg-gradient-to-br from-slate-800/60 to-slate-900/60 flex flex-col h-full backdrop-blur-sm" style={{ animationDelay: '0.5s' }}>
              <h3 className="text-lg font-bold mb-4 text-cyan-300 flex items-center gap-2">
                <span className="w-1 h-5 bg-gradient-to-b from-cyan-600 to-cyan-700 rounded"></span>
                Services
              </h3>
              <ul className="space-y-3 flex-grow">
                {servicesList.slice(0, 5).map((service, idx) => (
                  <li key={idx}>
                    <Link
                      to={service.path}
                      className="footer-link-item text-gray-300 hover:text-cyan-300 text-sm font-medium"
                    >
                      <Check size={14} className="text-cyan-400 flex-shrink-0" />
                      {service.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products Links */}
            <div className="animate-fadeInUp p-6 rounded-xl border border-cyan-500/30 hover:border-cyan-400/70 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-500 bg-gradient-to-br from-slate-800/60 to-slate-900/60 flex flex-col h-full backdrop-blur-sm" style={{ animationDelay: '0.6s' }}>
              <h3 className="text-lg font-bold mb-4 text-cyan-300 flex items-center gap-2">
                <span className="w-1 h-5 bg-gradient-to-b from-cyan-600 to-cyan-700 rounded"></span>
                Products
              </h3>
              <ul className="space-y-3 flex-grow">
                <li>
                  <Link to="/products/ai-smartgate" className="footer-link-item text-gray-300 hover:text-cyan-300 text-sm font-medium">
                    <Check size={14} className="text-cyan-400 flex-shrink-0" />
                    AI SmartGate Solution
                  </Link>
                </li>
                <li>
                  <Link to="/products/bikanelite-wms" className="footer-link-item text-gray-300 hover:text-cyan-300 text-sm font-medium">
                    <Check size={14} className="text-cyan-400 flex-shrink-0" />
                    Bikanelite WMS
                  </Link>
                </li>
                <li>
                  <Link to="/products/medical-match" className="footer-link-item text-gray-300 hover:text-cyan-300 text-sm font-medium">
                    <Check size={14} className="text-cyan-400 flex-shrink-0" />
                    Medical Match
                  </Link>
                </li>
                <li>
                  <Link to="https://store.gagellan.com/" className="footer-link-item text-gray-300 hover:text-cyan-300 text-sm font-medium">
                    <Check size={14} className="text-cyan-400 flex-shrink-0" />
                    Gagellan Infra Store
                  </Link>
                </li>
              </ul>
            </div>

            {/* Connect With Us */}
            <div className="animate-fadeInUp p-6 rounded-xl border border-cyan-500/30 hover:border-cyan-400/70 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-500 bg-gradient-to-br from-slate-800/60 to-slate-900/60 flex flex-col h-full backdrop-blur-sm" style={{ animationDelay: '0.7s' }}>
              <h3 className="text-lg font-bold mb-6 text-cyan-300 flex items-center gap-2">
                <span className="w-1 h-5 bg-gradient-to-b from-cyan-600 to-cyan-700 rounded"></span>
                Connect
              </h3>
              <div className="flex gap-3 flex-wrap justify-center">
                {socialMedia.map((social, idx) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={idx}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-lg bg-slate-700/60 hover:bg-gradient-to-br hover:from-cyan-600 hover:to-cyan-500 text-cyan-300 hover:text-white transition-all duration-300 transform hover:scale-110 flex items-center justify-center group border border-cyan-500/40 hover:border-cyan-400"
                      title={social.title}
                    >
                      <IconComponent size={18} />
                    </a>
                  );
                })}
              </div>
              <p className="text-xs text-gray-400 mt-6 text-center">Follow us on social media for updates and news</p>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-cyan-500/30 my-12"></div>

          {/* Footer Bottom */}
          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-6 text-xs sm:text-sm text-gray-400">
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 order-2 sm:order-1">
              <Link to="/privacy" className="footer-bottom-link">Privacy Policy</Link>
              <span className="text-cyan-400/50 hidden sm:inline">•</span>
              <Link to="/terms" className="footer-bottom-link">Terms of Use</Link>
              <span className="text-cyan-400/50 hidden sm:inline">•</span>
              <Link to="/disclaimers" className="footer-bottom-link">Disclaimers</Link>
            </div>

            <div className="order-1 sm:order-2 text-center">
              <p className="text-gray-400 text-xs sm:text-sm font-medium">
                © {currentYear} <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-300">Gagellan</span> Global Solutions. All Rights Reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

