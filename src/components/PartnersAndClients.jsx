import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Users as UsersIcon } from 'lucide-react';

const PartnersAndClients = () => {
  const [activeTab, setActiveTab] = useState('clients');

  const clients = [
    { 
      name: 'EA', 
      category: 'Technology & Gaming',
      image: '/images/EA.jpg'
    },
    { 
      name: 'HP Invent', 
      category: 'Technology & Hardware',
      image: '/images/Hp_invent.png'
    },
    { 
      name: 'Dell', 
      category: 'Infrastructure & Servers',
      image: '/images/Dell.png'
    },
    { 
      name: 'Microsoft', 
      category: 'Cloud & Enterprise',
      image: '/images/microsoft.jpg'
    },
    { 
      name: 'Symantec', 
      category: 'Security & Compliance',
      image: '/images/Symantec.png'
    },
    { 
      name: 'Fujitsu', 
      category: 'IT Services & Technology',
      image: '/images/Fujitsu.gif'
    },
  ];

  const partners = [
    { 
      name: 'Microsoft', 
      category: 'Cloud & Enterprise Solutions',
      image: '/images/microsoft.jpg'
    },
    { 
      name: 'Altova', 
      category: 'XML & Data Integration',
      image: '/images/altova_partners.jpg'
    },
    { 
      name: 'Cristie Software', 
      category: 'Data Protection & Backup',
      image: '/images/cristie1_partners.jpg'
    },
    { 
      name: 'RedHat', 
      category: 'Open Source & Cloud',
      image: '/images/redhat_partners.jpg'
    },
    { 
      name: 'Dell', 
      category: 'Infrastructure & Hardware',
      image: '/images/dell_partners.png'
    },
    { 
      name: 'Dell EMC', 
      category: 'Storage & Data Center',
      image: '/images/dellemc1_partners.png'
    },
    // New partner logos
    {
      name: 'Ingram Micro',
      category: 'Global IT Distribution',
      image: '/images/partners_ingram.png'
    },
    {
      name: 'Adobe Solution Partner',
      category: 'Creative & Digital Solutions',
      image: '/images/partners_adobe.png'
    },
    {
      name: 'Redington',
      category: 'Seamless Partnerships',
      image: '/images/partners_redington.png'
    },
    {
      name: 'Linux',
      category: 'Open Source Platform',
      image: '/images/partners_linux.png'
    },
  ];

  const displayItems = activeTab === 'clients' ? clients : partners;

  return (
    <section className="py-28 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-80 h-80 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-cyan-600 uppercase tracking-wide">OUR NETWORK</span>
          <h2 className="mt-4 text-5xl md:text-6xl font-heading font-bold text-black mb-6">Partners & Clients</h2>
          <p className="text-xl text-black/70 max-w-3xl mx-auto">Trusted by leading global organizations and strategic partners worldwide</p>
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center gap-4 mb-16">
          <button
            onClick={() => setActiveTab('clients')}
            className={`flex items-center gap-2 px-8 py-4 rounded-xl font-heading font-semibold text-lg uppercase transition-all duration-300 ${
              activeTab === 'clients'
                ? 'bg-gradient-to-r from-gray-600 to-cyan-700 text-white shadow-lg'
                : 'bg-cyan-50 text-cyan-600 border-2 border-cyan-200 hover:border-cyan-400'
            }`}
          >
            <UsersIcon size={24} />
            Clients
          </button>
          <button
            onClick={() => setActiveTab('partners')}
            className={`flex items-center gap-2 px-8 py-4 rounded-xl font-heading font-semibold text-lg uppercase transition-all duration-300 ${
              activeTab === 'partners'
                ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-lg'
                : 'bg-emerald-50 text-emerald-600 border-2 border-emerald-200 hover:border-emerald-400'
            }`}
          >
            <Building2 size={24} />
            Partners
          </button>
        </div>

        {/* Grid Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {displayItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border-2 border-cyan-100"
            >
              <div className="h-48 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="max-w-full max-h-full object-contain opacity-85 hover:opacity-100 transition-opacity"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="100"%3E%3Crect fill="%23f0f0f0" width="200" height="100"/%3E%3C/svg%3E';
                  }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-heading font-bold text-black mb-2">{item.name}</h3>
                <p className="text-cyan-600 font-semibold mb-4">{item.category}</p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center">
          <Link
            to={activeTab === 'clients' ? '/clients' : '/partners'}
            className="inline-flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-gray-600 to-cyan-700 text-white font-heading font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all text-lg uppercase"
          >
            View All {activeTab === 'clients' ? 'Clients' : 'Partners'} <ArrowRight size={24} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PartnersAndClients;

