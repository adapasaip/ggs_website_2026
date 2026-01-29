import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Star } from 'lucide-react';
import PageBanner from '../components/PageBanner';

const PartnersPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeTier, setActiveTier] = useState('gold');

  const partners = [
    { 
      name: 'Microsoft', 
      category: 'Cloud & Enterprise Solutions',
      image: '/images/microsoft.jpg',
      type: 'cloud'
    },
    { 
      name: 'Altova', 
      category: 'XML & Data Integration',
      image: '/images/altova_partners.jpg',
      type: 'data'
    },
    { 
      name: 'Cristie Software', 
      category: 'Data Protection & Backup',
      image: '/images/cristie1_partners.jpg',
      type: 'security'
    },
    { 
      name: 'RedHat', 
      category: 'Open Source & Cloud',
      image: '/images/redhat_partners.jpg',
      type: 'cloud'
    },
    { 
      name: 'Dell', 
      category: 'Infrastructure & Hardware',
      image: '/images/dell_partners.png',
      type: 'infrastructure'
    },
    { 
      name: 'Dell EMC', 
      category: 'Storage & Data Center',
      image: '/images/dellemc1_partners.png',
      type: 'infrastructure'
    },
    {
      name: 'Ingram Micro',
      category: 'Global IT Distribution',
      image: '/images/partners_ingram.png',
      type: 'distribution'
    },
    {
      name: 'Adobe Solution Partner',
      category: 'Creative & Digital Solutions',
      image: '/images/partners_adobe.png',
      type: 'creative'
    },
    {
      name: 'Redington',
      category: 'Seamless Partnerships',
      image: '/images/partners_redington.jpg',
      type: 'distribution'
    },
    {
      name: 'Linux',
      category: 'Open Source Platform',
      image: '/images/partners_linux.jpg',
      type: 'open-source'
    }
  ];

  const filteredPartners = activeCategory === 'all' 
    ? partners 
    : partners.filter(p => p.type === activeCategory);

  const partnerTiers = [
    {
      name: 'Gold Partner',
      active: activeTier === 'gold',
      benefits: [
        'Priority access to new technologies and innovations',
        'Dedicated partner account manager',
        'Marketing and co-selling support',
        'Joint go-to-market initiatives',
        'Priority technical support (4-hour response)',
        'Quarterly business reviews',
        '15% revenue share on referred opportunities'
      ]
    },
    {
      name: 'Silver Partner',
      active: activeTier === 'silver',
      benefits: [
        'Access to partner portal and resources',
        'Standard technical support (24-hour response)',
        'Monthly newsletter and updates',
        'Partner events and training',
        'Co-marketing opportunities',
        '10% revenue share on referred opportunities',
        'Annual partner summit invitation'
      ]
    },
    {
      name: 'Bronze Partner',
      active: activeTier === 'bronze',
      benefits: [
        'Partner registration and identification',
        'Access to partner resources library',
        'Standard technical support',
        'Marketing materials and collateral',
        'Partner events access',
        '5% revenue share on referred opportunities',
        'Quarterly updates and communications'
      ]
    }
  ];

  const partnerSuccessStories = [
    {
      title: 'Cloud Architecture Excellence',
      partner: 'Cloud Provider Partnership',
      result: '50+ successful cloud migrations',
      metric: '$100M+ in client value delivered'
    },
    {
      title: 'Integrated Security Solutions',
      partner: 'Security Technology Alliance',
      result: 'Zero-incident record across 200+ deployments',
      metric: '99.99% uptime guarantee maintained'
    },
    {
      title: 'Data Integration Platform',
      partner: 'Data Management Ecosystem',
      result: 'Unified data platform for 75+ enterprises',
      metric: '300% faster data integration'
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageBanner 
        title="Strategic Partnerships" 
        subtitle="We partner with industry leaders to deliver comprehensive solutions to our clients"
      />

      {/* Strategic Partners / Partner Categories */}
      <section className="py-16 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-cyan-600 uppercase tracking-wide">OUR ECOSYSTEM</span>
            <h2 className="text-5xl md:text-6xl font-heading font-bold text-black mt-4 mb-6">Strategic Partners</h2>
            <p className="text-xl text-black/70 max-w-3xl mx-auto">Leading technology providers across key solution areas</p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {['all', 'cloud', 'data', 'security', 'infrastructure'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-3 rounded-lg font-semibold uppercase text-sm tracking-wide transition-all ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-cyan-600 to-cyan-700 text-white shadow-lg'
                    : 'bg-white/10 backdrop-blur-xl text-cyan-600 border border-white/30 hover:border-white/50'
                }`}
              >
                {cat === 'all' ? 'All Partners' : cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>

          {/* Partners Grid */}
          <div className="flex flex-wrap justify-center gap-6">
            {filteredPartners.map((partner, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/30 hover:border-white/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col w-full sm:w-1/2 lg:w-1/4 px-2" style={{maxWidth: '280px'}}>
                <div className="h-48 bg-gradient-to-br from-white/5 to-white/10 flex items-center justify-center overflow-hidden p-8">
                  <img 
                    src={partner.image} 
                    alt={partner.name}
                    className="max-w-full max-h-full object-contain opacity-90 hover:opacity-100 transition-opacity"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-heading font-bold text-black text-center mb-2">{partner.name}</h3>
                  <p className="text-cyan-600 font-semibold mb-6 text-center text-sm uppercase tracking-wide">{partner.category}</p>
                  <div className="flex items-center gap-2 text-cyan-600 justify-center mt-auto">
                    <Star size={18} fill="currentColor" />
                    <span className="text-black font-medium">Strategic Partner</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Tiers */}
      <section className="py-16 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-cyan-600 uppercase tracking-wide">PARTNER PROGRAMS</span>
            <h2 className="text-5xl md:text-6xl font-heading font-bold text-black mt-4 mb-6">Partnership Tiers</h2>
            <p className="text-xl text-black/70 max-w-3xl mx-auto">Choose the partnership level that best suits your business</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
            {partnerTiers.map((tier, index) => (
              <div key={index} className={`rounded-2xl border p-12 transition-all cursor-pointer ${
                tier.active 
                  ? 'bg-white/10 backdrop-blur-xl border-white/30 shadow-2xl hover:bg-white/20' 
                  : 'bg-white/10 backdrop-blur-xl border-white/30 hover:border-white/50 hover:shadow-xl'
              }`} onClick={() => setActiveTier(tier.name.split(' ')[0].toLowerCase())}>
                <h3 className="text-2xl font-heading font-bold text-black mb-8">{tier.name}</h3>
                <ul className="space-y-4">
                  {tier.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex gap-3 items-start">
                      <CheckCircle size={20} className="text-cyan-600 flex-shrink-0 mt-1" />
                      <span className="text-black/70">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Success Stories */}
      <section className="py-16 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-cyan-600 uppercase tracking-wide">JOINT ACHIEVEMENTS</span>
            <h2 className="text-5xl md:text-6xl font-heading font-bold text-black mt-4 mb-6">Partnership Success</h2>
            <p className="text-xl text-black/70 max-w-3xl mx-auto">Real outcomes from our collaborative partnerships</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {partnerSuccessStories.map((story, idx) => {
              // Use a different gif for each card
              const gifs = [
                '/images/ggsicons/innovation.gif',
                '/images/ggsicons/personal-data.gif',
                '/images/ggsicons/data-collection.gif',
              ];
              const gif = gifs[idx % gifs.length];
              return (
                <div key={idx} className="bg-white/10 backdrop-blur-xl rounded-2xl p-10 border border-white/30 hover:bg-white/20 hover:shadow-2xl transition-all">
                  <div className="w-12 h-12 flex items-center justify-center mb-6">
                    <img src={gif} alt="Animated Icon" className="w-12 h-12 object-contain" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-black mb-3">{story.title}</h3>
                  <p className="text-cyan-600 font-semibold text-sm mb-6 uppercase">{story.partner}</p>
                  <div className="space-y-3 border-t border-white/30 pt-6">
                    <div>
                      <p className="text-xs font-semibold text-black/60 uppercase mb-1">Result</p>
                      <p className="text-black font-semibold">{story.result}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-cyan-600 uppercase mb-1">Impact</p>
                      <p className="text-black font-semibold text-lg">{story.metric}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What We Deliver */}
      <section className="py-12 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl md:text-6xl font-heading font-bold text-black mb-12">What We Deliver Together</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white/10 backdrop-blur-xl p-12 rounded-2xl border border-white/30 hover:bg-white/20 transition-all">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 flex items-center justify-center">
                  <img src={'/images/ggsicons/implementation.gif'} alt="Integration Icon" className="w-12 h-12 object-contain" />
                </div>
                <h3 className="text-3xl font-heading font-bold text-black">Integration Services</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex gap-3 items-start">
                  <img src={'/images/ggsicons/check.gif'} alt="Check" className="w-6 h-6 object-contain flex-shrink-0" />
                  <span className="text-black/70 text-lg">Seamless technology integration and implementation</span>
                </li>
                <li className="flex gap-3 items-start">
                  <img src={'/images/ggsicons/check.gif'} alt="Check" className="w-6 h-6 object-contain flex-shrink-0" />
                  <span className="text-black/70 text-lg">Customized solution architecture and design</span>
                </li>
                <li className="flex gap-3 items-start">
                  <img src={'/images/ggsicons/check.gif'} alt="Check" className="w-6 h-6 object-contain flex-shrink-0" />
                  <span className="text-black/70 text-lg">End-to-end project management</span>
                </li>
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur-xl p-12 rounded-2xl border border-white/30 hover:bg-white/20 transition-all">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 flex items-center justify-center">
                  <img src={'/images/ggsicons/24-hour-service.gif'} alt="Support Icon" className="w-12 h-12 object-contain" />
                </div>
                <h3 className="text-3xl font-heading font-bold text-black">Support & Excellence</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex gap-3 items-start">
                  <img src={'/images/ggsicons/check.gif'} alt="Check" className="w-6 h-6 object-contain flex-shrink-0" />
                  <span className="text-black/70 text-lg">24/7 technical support and monitoring</span>
                </li>
                <li className="flex gap-3 items-start">
                  <img src={'/images/ggsicons/check.gif'} alt="Check" className="w-6 h-6 object-contain flex-shrink-0" />
                  <span className="text-black/70 text-lg">Proactive maintenance and optimization</span>
                </li>
                <li className="flex gap-3 items-start">
                  <img src={'/images/ggsicons/check.gif'} alt="Check" className="w-6 h-6 object-contain flex-shrink-0" />
                  <span className="text-black/70 text-lg">Comprehensive training and knowledge transfer</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Opportunities */}
      <section className="py-28 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/10 backdrop-blur-xl text-black rounded-2xl p-16 border border-white/30 relative overflow-hidden hover:bg-white/20 transition-all">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl"></div>
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Become Our Partner</h2>
              <p className="text-lg text-black/70 mb-12 leading-relaxed max-w-2xl">
                We are constantly looking for innovative organizations to partner with. If you believe your technology or services complement our offerings, we would love to discuss partnership opportunities.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-cyan-700 text-white font-heading font-bold py-4 px-10 rounded-xl hover:shadow-2xl hover:scale-105 transition-all text-lg uppercase"
              >
                Partner With Us <ArrowRight size={24} />
              </Link>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
};

export default PartnersPage;