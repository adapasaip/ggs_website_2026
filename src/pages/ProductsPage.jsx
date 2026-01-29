import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Home, ChevronRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import ConsultingBannerBackground from '../components/ConsultingBannerBackground';
import PageBanner from '../components/PageBanner';
import productsBannerImg from '../assets/headerbanners/products no bg.png';
import cloudGif from '../assets/cloud.gif';
import databaseGif from '../assets/data-collection.gif';
import brainGif from '../assets/artificial-intelligence.gif';
import blockchainGif from '../assets/blockchain.gif';
import shieldGif from '../assets/service-tools.gif';
import gearGif from '../assets/project-management.gif';
import buildingGif from '../assets/building.gif';
import reportGif from '../assets/report.gif';
import eyeGif from '../assets/eye-vision.gif';
import boxGif from '../assets/box.gif';

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'products');

  useEffect(() => {
    const tab = searchParams.get('tab') || 'products';
    setActiveTab(tab);
  }, [searchParams]);

  const ourProducts = [
    {
      title: 'AI SmartGate Solution',
      icon: '',
      gif: eyeGif,
      route: '/products/ai-smartgate',
      description: 'An AI-powered access control and security automation platform built for gated communities, enterprises, warehouses, and industrial facilities—designed to deliver faster entry, stronger security, and smarter operations.',
      features: [
        'Automated license plate recognition and identity verification',
        'Real-time surveillance, monitoring, and actionable analytics',
        'Enhanced security with minimal manual intervention',
        'High-speed entry and exit processing to reduce congestion',
        'Improved operational efficiency and compliance'
      ]
    },
    {
      title: 'Bikanelite Warehouse Management System',
      icon: '',
      gif: boxGif,
      route: '/products/bikanelite-wms',
      description: 'A next-generation warehouse intelligence platform that automates inventory tracking, optimizes logistics workflows, and enables real-time operational visibility — including AI-based cotton box scanning for accurate stock validation.',
      features: [
        'Real-time inventory monitoring with high-accuracy cotton box scanning',
        'Automated box detection, counting, and stock verification using computer vision',
        'Smart warehouse workflow automation and order processing',
        'AI-driven demand forecasting and inventory planning',
        'Reduced operational costs, shrinkage, and manual errors',
        'End-to-end supply chain visibility with actionable analytics'
      ]
    },
    {
      title: 'Medical Match (Powered by MedMarch AI)',
      icon: '',
      gif: brainGif,
      route: '/products/medical-match',
      description: 'The Future of Healthcare Connection. Efficiency saves lives. MedMarch AI is our premier solution for bridging the gap between patient needs and medical availability, which mainly focusing on the Hospitals and Health Centres.',
      features: [
        'Smart Matching: AI algorithms that instantly match patients with the correct specialists based on symptoms from the hospital/medical centres',
        'Resource Optimization: Helps hospitals manage specialists schedules and proactive support for patients and specialist and staff scheduling efficiently',
        'Data-Driven Care: Reduces wait times and improves patient outcomes through intelligent routing',
        'Seamless Integration: Compatible with existing hospital management systems',
        'Real-time Analytics: Track matching accuracy and patient satisfaction metrics',
        'Scalable Solution: Designed to support single facilities or entire healthcare networks'
      ]
    }
  ];

  const productSolutions = [
    {
      title: 'Cloud Solutions',
      gif: cloudGif,
      description: 'Our Cloud Solutions enable enterprises to accelerate digital transformation with secure, scalable, and high-performance cloud architectures across AWS, Microsoft Azure, and Google Cloud. We help organizations seamlessly migrate legacy systems, modernize applications, and optimize cloud workloads to improve agility and reduce operational costs.\n\nBy implementing cloud-native architectures and intelligent automation, businesses achieve faster time-to-market, improved application availability, and enhanced disaster recovery capabilities. Our multi-cloud and hybrid cloud strategies provide vendor flexibility, eliminate dependency risks, and ensure seamless integration with existing enterprise systems.',
      route: '/products/cloud-solutions'
    },
    {
      title: 'Data Management & Analytics',
      gif: databaseGif,
      description: 'Our Data Management and Analytics solutions help enterprises convert raw data into high-value business intelligence. We design robust data pipelines, centralized data platforms, and real-time analytics frameworks that empower organizations to make faster, smarter decisions.\n\nWith advanced reporting, predictive analytics, and data visualization, leadership teams gain complete visibility into operational performance, customer behavior, and market trends. This allows businesses to improve forecasting accuracy, optimize business processes, and unlock new revenue opportunities.',
      route: '/products/data-management'
    },
    {
      title: 'Artificial Intelligence & ML',
      gif: brainGif,
      description: 'Our AI and Machine Learning solutions help enterprises automate complex workflows, enhance customer experiences, and achieve operational excellence. We develop intelligent systems that deliver predictive insights, real-time automation, and scalable AI-powered applications across multiple business functions.\n\nBy embedding AI into core operations, organizations can reduce manual workloads, minimize human error, and improve business responsiveness. From computer vision and NLP to predictive analytics and recommendation engines, our solutions are built to generate measurable business value.',
      route: '/products/ai-ml'
    },
    {
      title: 'Blockchain Solutions',
      gif: blockchainGif,
      description: 'Our enterprise blockchain solutions deliver secure, transparent, and tamper-proof digital ecosystems for high-trust business environments. We design blockchain platforms that enable smart contracts, decentralized applications, and secure data sharing across multiple stakeholders.\n\nBy leveraging distributed ledger technology, businesses can eliminate intermediaries, improve transaction speed, and enhance compliance transparency. This results in stronger data integrity, reduced fraud risk, and improved operational trust.',
      route: '/products/blockchain'
    },
    {
      title: 'Cybersecurity & Compliance',
      gif: shieldGif,
      description: 'Our cybersecurity solutions protect enterprise infrastructure, digital assets, and sensitive data from evolving cyber threats. We implement advanced security frameworks including threat detection, vulnerability management, identity access control, and regulatory compliance monitoring.\n\nWith continuous monitoring and proactive security strategies, organizations can prevent data breaches, reduce downtime risks, and maintain customer trust. Our compliance-driven approach ensures alignment with global regulatory standards and industry best practices.',
      route: '/products/cybersecurity'
    },
    {
      title: 'Infrastructure Management',
      gif: gearGif,
      description: 'Our Infrastructure Management services ensure enterprise IT environments remain stable, secure, and highly available. We provide proactive monitoring, performance optimization, and system maintenance to support mission-critical business operations.\n\nBy leveraging automation and predictive maintenance, businesses can reduce downtime, improve system reliability, and lower operational overhead. This enables IT teams to focus on innovation while we manage infrastructure complexity.',
      route: '/products/infrastructure'
    },
    {
      title: 'Enterprise Resource Planning (ERP)',
      gif: buildingGif,
      description: 'Our ERP solutions unify enterprise operations by integrating finance, HR, supply chain, sales, and operations into a centralized digital platform. We help organizations streamline workflows, improve process transparency, and enhance business control.\n\nWith real-time reporting and automated business processes, leadership teams gain actionable insights into enterprise performance. Our scalable ERP systems adapt to business growth and evolving operational requirements.',
      route: '/products/erp'
    },
    {
      title: 'Business Intelligence & Reporting',
      gif: reportGif,
      description: 'Our Business Intelligence and Reporting platforms deliver real-time dashboards, automated reporting, and advanced data visualization capabilities. These tools empower decision-makers to track KPIs, monitor business performance, and identify strategic opportunities.\n\nBy transforming complex datasets into clear insights, organizations can optimize operations, improve profitability, and make faster, data-driven decisions.',
      route: '/products/business-intelligence'
    }
  ];

  return (
    <div className="min-h-screen pt-16 bg-white">
      <PageBanner
        title="Products & Solutions"
        subtitle="Enterprise-grade products and solutions designed to transform your business and drive measurable results"
        bannerImage={productsBannerImg}
      />

      {/* Tab Navigation - Enhanced Design */}
      <section className="bg-gradient-to-b from-gray-50 to-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-6 py-6 justify-center">
            {/* Our Products Tab */}
            <button
              onClick={() => {
                setActiveTab('products');
                setSearchParams({ tab: 'products' });
              }}
              className={`px-8 py-3 font-semibold text-base rounded-lg transition-all duration-300 ease-in-out ${
                activeTab === 'products'
                  ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30 scale-105'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-cyan-600'
              }`}
            >
              Our Products
            </button>

            {/* Product Solutions Tab */}
            <button
              onClick={() => {
                setActiveTab('solutions');
                setSearchParams({ tab: 'solutions' });
              }}
              className={`px-8 py-3 font-semibold text-base rounded-lg transition-all duration-300 ease-in-out ${
                activeTab === 'solutions'
                  ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30 scale-105'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-cyan-600'
              }`}
            >
              Product Solutions
            </button>
          </div>
        </div>
      </section>

      {/* Our Products Tab Content */}
      {activeTab === 'products' && (
        <section className="py-20 bg-gradient-to-br from-cyan-50 via-white to-blue-50 relative overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-300/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-200/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-heading font-bold text-cyan-900 mb-4">Our Products</h2>
              <p className="text-lg text-cyan-700 max-w-3xl mx-auto">
                Advanced AI-powered solutions designed for enterprise success
              </p>
            </div>

            <div className="flex flex-col gap-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto w-full">
                {ourProducts.map((product, idx) => (
                  <Link
                    key={idx}
                    to={product.route}
                    className="group cursor-pointer no-underline h-full"
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    <div className="h-full backdrop-blur-lg bg-white/60 border border-cyan-200/60 rounded-2xl p-6 transition-all duration-500 ease-out hover:bg-white/80 hover:border-cyan-400/80 hover:shadow-2xl hover:shadow-cyan-300/20 hover:-translate-y-2 flex flex-col hover:scale-105">
                      {/* Icon container with GIF */}
                      <div className="mb-4 h-20 w-20 rounded-xl bg-gradient-to-br from-cyan-100/50 to-blue-100/50 border border-cyan-300/40 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mx-auto overflow-hidden">
                        <img src={product.gif} alt={product.title} className="w-full h-full object-contain" />
                      </div>

                      <h3 className="text-lg sm:text-xl font-heading font-bold text-cyan-900 group-hover:text-cyan-700 transition-colors mb-2 text-center leading-tight">
                        {product.title}
                      </h3>
                      <p className="text-cyan-700 text-xs sm:text-sm leading-relaxed flex-grow mb-4 line-clamp-2">
                        {product.description.substring(0, 100)}...
                      </p>
                      
                      <div className="inline-flex items-center justify-center gap-2 text-cyan-600 font-semibold group-hover:gap-3 transition-all group-hover:text-cyan-700 mx-auto mt-auto">
                        Explore <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

             {/* Gagellan Infra Store Card - Full Width Rectangular */}
<div className="group cursor-pointer max-w-5xl mx-auto w-full">
  <a 
    href="https://store.gagellan.com/" 
    target="_blank" 
    rel="noopener noreferrer"
    className="no-underline block"
  >
    <div className="h-full backdrop-blur-lg bg-white/60 border border-cyan-200/60 rounded-2xl p-8 transition-all duration-500 ease-out hover:bg-white/80 hover:border-cyan-400/80 hover:shadow-2xl hover:shadow-cyan-300/20 hover:-translate-y-2 flex flex-col hover:scale-105 text-center">
      
      {/* Centered Title */}
      <h3 className="text-3xl font-heading font-bold text-cyan-900 group-hover:text-cyan-700 transition-colors mb-4 leading-tight">
        Gagellan Infra Store
      </h3>

      {/* Centered Description */}
      <p className="text-cyan-700 text-base leading-relaxed flex-grow mb-8 max-w-3xl mx-auto">
        A centralized marketplace for enterprise-grade cloud infrastructure, IT hardware, software tools, and deployment-ready solutions. Gagellan Infra Store enables businesses to procure, deploy, and scale technology faster with secure and trusted products.
      </p>

      {/* Centered Button */}
      <div className="flex justify-center">
        <button className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-600 to-cyan-700 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-600/50 transition-all group-hover:gap-3 hover:scale-105">
          Explore Store <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

    </div>
  </a>
</div>

            </div>
          </div>
        </section>
      )}

      {/* Product Solutions Tab Content */}
      {activeTab === 'solutions' && (
        <section className="py-20 bg-gradient-to-br from-cyan-50 via-white to-blue-50 relative overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-300/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-200/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-heading font-bold text-cyan-900 mb-4">Product Solutions</h2>
              <p className="text-lg text-cyan-700 max-w-3xl mx-auto">
                Comprehensive solutions across key technology domains
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {productSolutions.map((solution, index) => (
                <Link
                  to={solution.route}
                  key={index}
                  className="group no-underline cursor-pointer h-full"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="h-full backdrop-blur-lg bg-white/60 border border-cyan-200/60 rounded-2xl p-4 sm:p-6 lg:p-8 transition-all duration-500 ease-out hover:bg-white/80 hover:border-cyan-400/80 hover:shadow-2xl hover:shadow-cyan-300/20 hover:-translate-y-2 flex flex-col hover:scale-105">
                    {/* Icon container with GIF */}
                    <div className="mb-4 sm:mb-6 h-16 sm:h-20 w-16 sm:w-20 rounded-xl bg-gradient-to-br from-cyan-100/50 to-blue-100/50 border border-cyan-300/40 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mx-auto overflow-hidden flex-shrink-0">
                      <img src={solution.gif} alt={solution.title} className="w-full h-full object-contain" />
                    </div>
                    
                    <h3 className="text-base sm:text-lg font-heading font-bold mb-2 sm:mb-3 text-cyan-900 group-hover:text-cyan-700 transition-colors leading-tight text-center">
                      {solution.title}
                    </h3>
                    <p className="text-cyan-700 text-xs sm:text-sm leading-relaxed flex-grow mb-4 sm:mb-6 line-clamp-3">
                      {solution.description.split('\n\n')[0]}
                    </p>
                    <div className="inline-flex items-center justify-center gap-2 text-cyan-600 font-semibold group-hover:gap-3 transition-all group-hover:text-cyan-700 mx-auto">
                      Explore <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-cyan-600 to-cyan-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-white mb-4 sm:mb-6 leading-tight">Ready to Transform Your Business?</h2>
          <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 leading-relaxed">
            Partner with us to leverage our innovative products and solutions to unlock new business opportunities
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-cyan-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold hover:bg-cyan-50 transition-all group text-sm sm:text-base"
            >
              Get Started <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/case-studies"
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold hover:bg-white/10 transition-all text-sm sm:text-base"
            >
              View Case Studies
            </Link>
          </div>
        </div>
      </section>

      <style>{`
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
      `}</style>
    </div>
  );
};

export default ProductsPage;
