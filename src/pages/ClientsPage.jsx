import React, { useState } from 'react';
import { Star, Users, TrendingUp, Zap, Globe, CheckCircle, Shield, Award } from 'lucide-react';
import ConsultingBannerBackground from '../components/ConsultingBannerBackground';

const ClientsPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const clients = [
    { 
      name: 'EA', 
      category: 'Technology & Gaming',
      image: '/images/EA.jpg',
      type: 'gaming'
    },
    { 
      name: 'HP Invent', 
      category: 'Technology & Hardware',
      image: '/images/Hp_invent.png',
      type: 'technology'
    },
    { 
      name: 'Dell', 
      category: 'Infrastructure & Servers',
      image: '/images/Dell.png',
      type: 'infrastructure'
    },
    { 
      name: 'Microsoft', 
      category: 'Cloud & Enterprise',
      image: '/images/microsoft.jpg',
      type: 'cloud'
    },
    { 
      name: 'Symantec', 
      category: 'Security & Compliance',
      image: '/images/Symantec.png',
      type: 'security'
    },
    { 
      name: 'Fujitsu', 
      category: 'IT Services & Technology',
      image: '/images/Fujitsu.gif',
      type: 'technology'
    },
  ];

  const filteredClients = activeFilter === 'all' 
    ? clients 
    : clients.filter(client => client.type === activeFilter);

  const successMetrics = [
    { label: 'Active Clients', value: '200+', icon: Users },
    { label: 'Completed Projects', value: '500+', icon: Award },
    { label: 'Client Satisfaction', value: '98%', icon: Star },
    { label: 'Avg. Engagement', value: '5+ years', icon: TrendingUp },
  ];

  const industries = [
    {
      icon: Zap,
      title: 'Technology & Innovation',
      description: 'Driving digital transformation and innovation initiatives for tech leaders'
    },
    {
      icon: Globe,
      title: 'Global Enterprise',
      description: 'Supporting multinational organizations with complex IT requirements'
    },
    {
      icon: Award,
      title: 'Financial Services',
      description: 'Delivering secure, compliant solutions for banking and finance institutions'
    },
    {
      icon: TrendingUp,
      title: 'Growth Stage',
      description: 'Enabling scaling organizations with scalable and flexible solutions'
    },
  ];

  const clientStories = [
    {
      title: 'Digital Platform Modernization',
      client: 'Leading Global Tech Company',
      challenge: 'Legacy systems limiting innovation speed',
      impact: 'Reduced deployment time from 6 months to 2 weeks',
      icon: Zap
    },
    {
      title: 'Cloud Migration Initiative',
      client: 'Enterprise Financial Services',
      challenge: 'High infrastructure costs and scalability issues',
      impact: '60% reduction in IT operational costs',
      icon: Globe
    },
    {
      title: 'Security & Compliance Program',
      client: 'Healthcare Organization',
      challenge: 'Meeting complex HIPAA and data protection requirements',
      impact: 'Achieved compliance with zero security incidents',
      icon: Shield
    }
  ];

  const clientTestimonials = [
    {
      quote: 'Gagellan\'s expertise transformed our entire IT landscape. Their team understood our business and delivered solutions that truly drive value.',
      author: 'CTO',
      company: 'Global Technology Leader',
      rating: 5
    },
    {
      quote: 'Working with Gagellan has been a game-changer. They\'re not just a vendor - they\'re a true strategic partner in our digital journey.',
      author: 'VP of Operations',
      company: 'Fortune 500 Enterprise',
      rating: 5
    },
    {
      quote: 'The quality of service and level of expertise is unmatched. They consistently go above and beyond to ensure project success.',
      author: 'Director of IT',
      company: 'International Financial Corp',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Enhanced Hero Section */}
      <section className="bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800 text-white py-12 md:py-16 lg:py-28 relative overflow-hidden">
        <ConsultingBannerBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-heading font-bold mb-4 sm:mb-6 text-white">Our Clients</h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-cyan-100 max-w-3xl leading-relaxed">
            Trusted by 200+ leading global organizations. We partner with industry leaders to deliver transformative solutions that drive measurable business impact.
          </p>
        </div>
      </section>

      {/* Success Metrics - Animated Counters */}
      <section className="py-20 bg-white border-b-2 border-cyan-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {successMetrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <div key={index} className="text-center p-8 bg-cyan-50 rounded-2xl border-2 border-cyan-200 hover:border-cyan-400 hover:shadow-lg transition-all">
                  <div className="bg-gradient-to-br from-blue-600 to-cyan-700 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="text-white" size={32} />
                  </div>
                  <p className="text-5xl font-heading font-bold text-cyan-600 mb-2">{metric.value}</p>
                  <p className="text-black font-semibold text-lg">{metric.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Clients with Filtering */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-cyan-600 uppercase tracking-wide">TRUSTED PARTNERS</span>
            <h2 className="text-5xl md:text-6xl font-heading font-bold text-black mt-4 mb-6">Our Client Portfolio</h2>
            <p className="text-xl text-black/70 max-w-3xl mx-auto">Industry-leading companies across multiple sectors trust us with their most critical digital initiatives</p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {['all', 'technology', 'cloud', 'gaming', 'infrastructure', 'security'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-3 rounded-lg font-semibold uppercase text-sm tracking-wide transition-all ${
                  activeFilter === filter
                    ? 'bg-cyan-600 text-white shadow-lg'
                    : 'bg-cyan-50 text-cyan-600 border-2 border-cyan-200 hover:border-cyan-400'
                }`}
              >
                {filter === 'all' ? 'All Clients' : filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredClients.map((client, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden border-2 border-cyan-100 hover:border-cyan-400 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col">
                <div className="h-48 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center overflow-hidden p-8">
                  <img 
                    src={client.image} 
                    alt={client.name}
                    className="max-w-full max-h-full object-contain opacity-90 hover:opacity-100 transition-opacity"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-heading font-bold text-black text-center mb-2">{client.name}</h3>
                  <p className="text-cyan-600 font-semibold mb-6 text-center text-sm uppercase tracking-wide">{client.category}</p>
                  <div className="flex items-center gap-2 text-cyan-600 justify-center mt-auto">
                    <CheckCircle size={20} />
                    <span className="text-black font-medium">Industry Leader</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Success Stories */}
      <section className="py-28 bg-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-cyan-600 uppercase tracking-wide">SUCCESS STORIES</span>
            <h2 className="text-5xl md:text-6xl font-heading font-bold text-black mt-4 mb-6">Client Impact</h2>
            <p className="text-xl text-black/70 max-w-3xl mx-auto">Real transformations delivering measurable business results</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {clientStories.map((story, idx) => {
              const Icon = story.icon;
              return (
                <div key={idx} className="bg-white rounded-2xl p-10 border-2 border-cyan-200 hover:border-cyan-400 hover:shadow-2xl transition-all duration-300">
                  <div className="bg-gradient-to-br from-blue-600 to-cyan-700 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-black mb-4">{story.title}</h3>
                  <p className="text-sm text-cyan-600 font-semibold mb-4 uppercase">{story.client}</p>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-semibold text-black/60 uppercase mb-2">Challenge</p>
                      <p className="text-black/70">{story.challenge}</p>
                    </div>
                    <div className="pt-4 border-t-2 border-cyan-200">
                      <p className="text-xs font-semibold text-cyan-600 uppercase mb-2">Impact</p>
                      <p className="text-black font-semibold">{story.impact}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-heading font-bold text-black mb-6">Industries We Serve</h2>
            <p className="text-xl text-black/70 max-w-3xl mx-auto">Specialized expertise across key sectors</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <div key={index} className="bg-cyan-50 p-8 rounded-2xl border-2 border-cyan-200 hover:border-cyan-400 hover:shadow-2xl transition-all hover:-translate-y-2">
                  <div className="bg-gradient-to-br from-blue-600 to-cyan-700 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-black mb-3">{industry.title}</h3>
                  <p className="text-black/70 leading-relaxed">{industry.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-28 bg-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-cyan-600 uppercase tracking-wide">TESTIMONIALS</span>
            <h2 className="text-5xl md:text-6xl font-heading font-bold text-black mt-4 mb-6">What Our Clients Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {clientTestimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 border-2 border-cyan-200 hover:border-cyan-400 hover:shadow-2xl transition-all">
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" className="text-yellow-400" />
                  ))}
                </div>
                <p className="text-black/80 text-lg leading-relaxed mb-6 italic">"{testimonial.quote}"</p>
                <div className="border-t-2 border-cyan-200 pt-6">
                  <p className="font-semibold text-black text-lg">{testimonial.author}</p>
                  <p className="text-cyan-600 font-semibold">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Gagellan */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl md:text-6xl font-heading font-bold text-black mb-16">Why Clients Choose Gagellan</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-cyan-50 p-10 rounded-2xl border-2 border-cyan-200">
              <h3 className="text-3xl font-heading font-bold text-black mb-6">Proven Expertise</h3>
              <ul className="space-y-4">
                <li className="flex gap-4 items-start">
                  <CheckCircle className="text-cyan-600 flex-shrink-0 mt-1" size={24} />
                  <span className="text-black/70 text-lg">20+ years of IT services and consulting expertise</span>
                </li>
                <li className="flex gap-4 items-start">
                  <CheckCircle className="text-cyan-600 flex-shrink-0 mt-1" size={24} />
                  <span className="text-black/70 text-lg">Deep industry knowledge across multiple sectors</span>
                </li>
                <li className="flex gap-4 items-start">
                  <CheckCircle className="text-cyan-600 flex-shrink-0 mt-1" size={24} />
                  <span className="text-black/70 text-lg">Certified consultants and technical experts</span>
                </li>
              </ul>
            </div>
            <div className="bg-cyan-50 p-10 rounded-2xl border-2 border-cyan-200">
              <h3 className="text-3xl font-heading font-bold text-black mb-6">Comprehensive Solutions</h3>
              <ul className="space-y-4">
                <li className="flex gap-4 items-start">
                  <CheckCircle className="text-cyan-600 flex-shrink-0 mt-1" size={24} />
                  <span className="text-black/70 text-lg">End-to-end solution delivery and support</span>
                </li>
                <li className="flex gap-4 items-start">
                  <CheckCircle className="text-cyan-600 flex-shrink-0 mt-1" size={24} />
                  <span className="text-black/70 text-lg">Global partnerships with industry leaders</span>
                </li>
                <li className="flex gap-4 items-start">
                  <CheckCircle className="text-cyan-600 flex-shrink-0 mt-1" size={24} />
                  <span className="text-black/70 text-lg">Customized approaches for unique business needs</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
};

export default ClientsPage;







