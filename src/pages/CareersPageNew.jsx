import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, DollarSign, ArrowRight } from 'lucide-react';
import ConsultingBannerBackground from '../components/ConsultingBannerBackground';
import balanceGif from '../assets/work-life-balance.gif';
import innovationGif from '../assets/innovation.gif';
import diversityGif from '../assets/diversity.gif';
import growthGif from '../assets/growth.gif';
import heartbeatGif from '../assets/heartbeat.gif';
import performanceGif from '../assets/performance.gif';
import flexibilityGif from '../assets/flexibility.gif';
import businessFinanceGif from '../assets/business-finance.gif';
import calendarGif from '../assets/calendar.gif';
import talentGif from '../assets/talent.gif';
import careerGif from '../assets/career.gif';
import laptopGif from '../assets/laptop.gif';
import projectManagementGif from '../assets/project-management.gif';

const CareersPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const jobOpenings = [
    {
      id: 1,
      title: 'Senior Software Engineer',
      category: 'engineering',
      department: 'Technology',
      gif: laptopGif,
      location: 'USA',
      salary: '$120K - $160K',
      description: 'Build scalable solutions for enterprise clients'
    },
    {
      id: 2,
      title: 'Solutions Architect',
      category: 'engineering',
      department: 'Technology',
      gif: projectManagementGif,
      location: 'Global',
      salary: '$130K - $170K',
      description: 'Design enterprise solutions for complex requirements'
    },
    {
      id: 3,
      title: 'Business Consultant',
      category: 'consulting',
      department: 'Consulting',
      gif: talentGif,
      location: 'UK',
      salary: '$100K - $140K',
      description: 'Guide clients on digital transformation initiatives'
    },
    {
      id: 4,
      title: 'Project Manager',
      category: 'consulting',
      department: 'Consulting',
      gif: projectManagementGif,
      location: 'USA',
      salary: '$90K - $130K',
      description: 'Lead client engagements and delivery teams'
    },
    {
      id: 5,
      title: 'Data Scientist',
      category: 'engineering',
      department: 'Analytics',
      gif: performanceGif,
      location: 'USA',
      salary: '$110K - $150K',
      description: 'Build AI/ML models for data-driven insights'
    },
    {
      id: 6,
      title: 'Sales Manager',
      category: 'business',
      department: 'Business Development',
      gif: careerGif,
      location: 'USA',
      salary: '$80K - $120K',
      description: 'Build relationships and grow our client portfolio'
    }
  ];

  const cultureValues = [
    { icon: null, gif: balanceGif, title: 'Work-Life Balance', description: 'We believe in flexibility with 100% remote work options and flexible hours' },
    { icon: null, gif: innovationGif, title: 'Innovation Culture', description: 'Encouraged to experiment, learn, and implement cutting-edge solutions daily' },
    { icon: null, gif: diversityGif, title: 'Global Diversity', description: 'Work with talented professionals from 25+ countries in a truly diverse environment' },
    { icon: null, gif: growthGif, title: 'Career Growth', description: 'Clear career paths with mentoring, training, and continuous development programs' }
  ];

  const benefits = [
    { title: 'Competitive Salary', description: 'Market-competitive compensation with annual reviews and performance bonuses', gif: businessFinanceGif },
    { title: 'Health & Wellness', description: 'Comprehensive health insurance, fitness allowance, and mental wellness programs', gif: heartbeatGif },
    { title: 'Professional Growth', description: 'Certification reimbursement, training budget, and conference attendance support', gif: performanceGif },
    { title: 'Flexible Work', description: 'Work from anywhere with flexible hours, remote-first culture, and no core hours', gif: flexibilityGif },
    { title: 'Leave & Time Off', description: '20+ paid vacation days, sick leave, parental leave, and wellness days', gif: calendarGif },
    { title: 'Equity & Bonuses', description: 'Stock options for eligible roles and performance-based bonus programs', gif: talentGif }
  ];

  const filteredJobs = activeCategory === 'all' 
    ? jobOpenings 
    : jobOpenings.filter(job => job.category === activeCategory);

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800">
        <ConsultingBannerBackground />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 font-heading">
            Join Our Team
          </h1>
          <p className="text-xl text-cyan-50 max-w-3xl mx-auto">
            Grow your career with Gagellan and work alongside talented professionals in a flexible, innovative environment
          </p>
        </div>
      </section>

      {/* Culture Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Our Culture & Values</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              We're building a workplace where people can do their best work
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cultureValues.map((value, idx) => {
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border-2 border-cyan-200 p-8 text-center"
                >
                  <div className="w-16 h-16 rounded-lg flex items-center justify-center flex-shrink-0 mx-auto mb-4">
                    <img src={value.gif} alt={value.title} className="w-full h-full object-contain" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-black mb-3">{value.title}</h3>
                  <p className="text-black/80">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Why Join Gagellan?</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Comprehensive benefits package designed for your wellbeing and growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-8 border-2 border-cyan-200 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 transform"
              >
                <div className="w-12 h-12 flex items-center justify-center mb-4">
                  <img src={benefit.gif} alt={benefit.title} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-xl font-heading font-bold text-black mb-3">{benefit.title}</h3>
                <p className="text-black/80">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Employee Testimonials Section */}
      <section className="py-20 bg-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">What Our Team Says</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Hear from the people who make Gagellan great
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Rama Rao',
                role: 'Director & Chief Technology Officer',
                text: 'At Gagellan, we don’t just build technology, we engineer scalable solutions that solve real business challenges. Our focus on innovation, performance, and security empowers teams to deliver exceptional value to clients globally.'
              },
              {
                name: 'Mr. Mahendra',
                role: 'Chief Strategy Officer – Marketing',
                text: 'Our growth is driven by customer-centric strategies and data-driven marketing. Gagellan’s culture of collaboration and creativity allows us to build strong brands and long-term partnerships across industries.'
              },
              {
                name: 'Mr. Ramamurthi Nagarajan',
                role: 'Director & Adviser – Gagellan Global Solutions',
                text: 'Gagellan’s strength lies in its vision and people. By combining domain expertise with operational excellence, we consistently deliver impactful solutions that help businesses stay ahead in a competitive digital landscape.'
              }
            ].map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-8 border-2 border-cyan-200 shadow-lg hover:shadow-xl transition-all"
              >
                <p className="text-black/80 mb-6 italic">"{testimonial.text}"</p>
                <div className="border-t border-cyan-200 pt-6">
                  <p className="font-heading font-bold text-black">{testimonial.name}</p>
                  <p className="text-cyan-600 text-sm font-semibold">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default CareersPage;







