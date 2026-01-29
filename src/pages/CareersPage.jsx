import React from 'react';
import { CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEOHelmet from '../components/SEOHelmet';
import { seoConfig } from '../config/seoConfig';
import PageBanner from '../components/PageBanner';
import careersBannerImg from '../assets/headerbanners/careers no bg.png';
import JobApplicationForm from '../components/JobApplicationForm';
import rocketGif from '../assets/rocket.gif';
import mortarboardGif from '../assets/mortarboard.gif';
import growthGif from '../assets/growth.gif';
import heartbeatGif from '../assets/heartbeat.gif';
import flexibilityGif from '../assets/flexibility.gif';
import performanceGif from '../assets/performance.gif';
import talentGif from '../assets/talent.gif';
import teamGif from '../assets/team.gif';
import innovationGif from '../assets/innovation.gif';
import buildingGif from '../assets/building.gif';
import corporateCultureGif from '../assets/corporate-culture.gif';
import emailGif from '../assets/email.gif';

const CareersPage = () => {
  const pageSEO = seoConfig.pages.careers;
  const careerPillars = [
    {
      id: 1,
      title: 'Career Growth',
      gif: rocketGif,
      items: [
        'Clear advancement pathways',
        'Leadership opportunities',
        'Strategic skill development',
        'International exposure'
      ]
    },
    {
      id: 2,
      title: 'Learning & Development',
      gif: mortarboardGif,
      items: [
        'Premium learning platforms',
        'Certification programs',
        'Expert mentorship',
        'Knowledge sharing culture'
      ]
    },
    {
      id: 3,
      title: 'Work-Life Balance',
      gif: flexibilityGif,
      items: [
        'Flexible work arrangements',
        'Remote work options',
        'Wellness programs',
        'Health benefits coverage'
      ]
    },
    {
      id: 4,
      title: 'World-Class Talent',
      gif: talentGif,
      items: [
        'Work with industry experts',
        'Diverse team composition',
        'Collaborative culture',
        'Innovation-focused teams'
      ]
    }
  ];

  const benefitMetrics = [
    { metric: '100%', label: 'Flexible Work Options' },
    { metric: '50+', label: 'Learning Programs' },
    { metric: '99%', label: 'Team Satisfaction' },
    { metric: '500+', label: 'Team Members Growing' }
  ];

  return (
    <>
      <SEOHelmet
        title={pageSEO.title}
        description={pageSEO.description}
        keywords={pageSEO.keywords}
        canonical={pageSEO.canonical}
        ogImage={pageSEO.image}
        ogType={pageSEO.type}
      />
      <div className="min-h-screen bg-white">
      <PageBanner
        title="Careers at Gagellan"
        subtitle="Build your future with us and grow your career alongside talented professionals in a flexible, innovative environment."
        bannerImage={careersBannerImg}
        
      />
      {/* Career Pillars Section */}
      <section className="py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Why Join Gagellan</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Build a meaningful career with growth opportunities and a supportive community
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8\">
            {careerPillars.map((pillar) => (
              <div key={pillar.id} className="bg-white/10 backdrop-blur-xl rounded-2xl p-10 border border-white/30 shadow-xl hover:bg-white/20 hover:shadow-2xl transition-all hover:-translate-y-2">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-16 h-16 flex-shrink-0">
                    <img src={pillar.gif} alt={pillar.title} className="w-12 h-12 object-contain" />
                  </div>
                  <h3 className="text-2xl font-bold text-black">{pillar.title}</h3>
                </div>

                <ul className="space-y-4">
                  {pillar.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle size={20} className="text-cyan-600 flex-shrink-0 mt-1" />
                      <span className="text-black/80 text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Benefits Metrics Section */}
      <section className="py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Our Benefits Promise</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Comprehensive rewards that support your professional and personal success
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {benefitMetrics.map((item, idx) => (
              <div key={idx} className="text-center bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-white/30 shadow-xl hover:bg-white/20 hover:shadow-2xl transition-all">
                <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-cyan-700 mb-3">
                  {item.metric}
                </p>
                <p className="text-black/70 text-lg">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Commitment Section */}
      <section className="py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/30 shadow-xl hover:bg-white/20 transition-all">
            <h2 className="text-3xl font-bold text-black mb-6">Your Career Journey at Gagellan</h2>
            <p className="text-black/80 leading-relaxed text-lg mb-6">
              We are committed to fostering an environment where talented professionals can thrive. Whether you're starting your career or transitioning to the next level, Gagellan offers the resources, mentorship, and opportunities to achieve your goals.
            </p>
            <p className="text-black/80 leading-relaxed text-lg">
              Join a team of innovators dedicated to transforming enterprise technology. Together, we're building solutions that matter and creating careers that inspire.
            </p>
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section className="py-20 bg-gradient-to-b from-white via-cyan-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Apply Now</h2>
            <p className="text-lg text-black/70">Submit your application and join our innovative team. We review applications within 2-3 business days.</p>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-xl border-2 border-cyan-100">
            <JobApplicationForm jobTitle="Position at Gagellan" />
          </div>
        </div>
      </section>



      {/* Explore More Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-black mb-12 text-center font-heading">Explore More</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'About Us', link: '/about-us', gif: buildingGif },
              { title: 'Our Culture', link: '/work-culture', gif: corporateCultureGif },
              { title: 'Contact Us', link: '/contact', gif: emailGif }
            ].map((item, idx) => (
              <Link
                key={idx}
                to={item.link}
                className="bg-white rounded-2xl p-8 border-2 border-cyan-200 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 text-center group"
              >
                <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300">
                  <img src={item.gif} alt={item.title} className="w-full h-full object-contain" />
                </div>
                <h4 className="text-xl font-heading font-bold text-black group-hover:text-cyan-600 transition-colors">
                  {item.title}
                </h4>
              </Link>
            ))}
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
    </>
  );
};

export default CareersPage;








