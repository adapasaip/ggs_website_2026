import React from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import locationGif from '../assets/building.gif';
import wifiGif from '../assets/digital-collaboration.gif';
import videoGif from '../assets/computer-headset-settings.gif';
import balanceGif from '../assets/work-life-balance.gif';
import diversityGif from '../assets/diversity.gif';
import autonomyGif from '../assets/rocket.gif';
import growthGif from '../assets/growth.gif';
import teamGif from '../assets/team.gif';

const FlexibleWorkPage = () => {
  const benefits = [
    {
      gif: locationGif,
      title: 'Work Anywhere',
      description: 'Remote work flexibility with the freedom to work from anywhere in the world'
    },
    {
      gif: wifiGif,
      title: 'Modern Technology',
      description: 'Access to cutting-edge tools and infrastructure for seamless collaboration'
    },
    {
      gif: videoGif,
      title: 'Real-Time Collaboration',
      description: 'Instant communication with team members across all time zones'
    },
    {
      gif: balanceGif,
      title: 'Work-Life Balance',
      description: 'Flexible schedules designed to help you balance professional and personal goals'
    }
  ];

  const cultureValues = [
    {
      title: 'Inclusivity',
      description: 'We celebrate diverse backgrounds and perspectives from all team members',
      gif: diversityGif
    },
    {
      title: 'Autonomy',
      description: 'Trust in your abilities with independence to make decisions and lead projects',
      gif: autonomyGif
    },
    {
      title: 'Growth',
      description: 'Continuous learning and development opportunities to advance your career',
      gif: growthGif
    },
    {
      title: 'Collaboration',
      description: 'Work together with a supportive team that values every contribution',
      gif: teamGif
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageBanner 
        title="Flexible Work" 
        subtitle="Work your way. We provide the freedom and tools to succeed on your terms."
      />

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-cyan-900 mb-4">
              Why Choose <span className="bg-gradient-to-r from-cyan-600 to-cyan-700 bg-clip-text text-transparent">Flexible Work</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-cyan-700/70 max-w-2xl mx-auto">Experience the benefits of working with flexibility and autonomy</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="group relative"
                style={{ animation: `fadeInUp 0.6s ease-out ${idx * 0.15}s both` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative bg-white/10 backdrop-blur-xl rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-3 border border-white/30 hover:border-white/50 hover:bg-white/20 p-8">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 mb-6 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300">
                    <img src={benefit.gif} alt={benefit.title} className="w-full h-full object-contain" />
                  </div>
                  <h3 className="text-xl font-bold text-cyan-900 mb-3 group-hover:text-cyan-600 transition-colors">{benefit.title}</h3>
                  <p className="text-cyan-700/70 leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Values Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-cyan-900 mb-4">
              Our <span className="bg-gradient-to-r from-cyan-600 to-cyan-700 bg-clip-text text-transparent">Culture Values</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-cyan-700/70 max-w-2xl mx-auto">Core principles that define how we work together</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-10">
            {cultureValues.map((value, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-white to-cyan-50 rounded-3xl shadow-xl border-2 border-cyan-200 p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
                style={{ animation: `fadeInUp 0.6s ease-out ${idx * 0.15}s both` }}
              >
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <img src={value.gif} alt={value.title} className="w-full h-full object-contain" />
                  </div>
                  <h3 className="text-2xl font-bold text-cyan-900 group-hover:text-cyan-600 transition-colors">{value.title}</h3>
                </div>
                <p className="text-cyan-700/70 leading-relaxed text-lg">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-cyan-600 to-cyan-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Ready to Join Us?</h2>
          <p className="text-lg text-cyan-100 mb-10 max-w-2xl mx-auto">Explore career opportunities where flexibility meets excellence</p>
          <Link
            to="/careers/jobs-at-gagellan"
            className="inline-flex items-center gap-3 bg-white text-cyan-600 font-bold px-8 py-4 rounded-xl hover:bg-cyan-50 transition-all transform hover:scale-105 shadow-xl"
          >
            Apply
            <span>→</span>
          </Link>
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

export default FlexibleWorkPage;
