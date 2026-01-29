import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import teamGif from '../assets/team.gif';
import growthGif from '../assets/growth.gif';
import flexibilityGif from '../assets/flexibility.gif';
import innovationGif from '../assets/innovation.gif';
import diversityGif from '../assets/diversity.gif';
import rocketGif from '../assets/rocket.gif';

const WorkCulturePage = () => {
  const coreValues = [
    {
      title: 'Collaborative Environment',
      description: 'Work with highly talented and inspired team of professionals who share your passion for innovation.',
      gif: teamGif
    },
    {
      title: 'Growth Opportunities',
      description: 'Learn various skills and shape your future career in a competitive work environment.',
      gif: growthGif
    },
    {
      title: 'Flexible Work',
      description: 'Enjoy flexible working arrangements with access to modern technologies and tools.',
      gif: flexibilityGif
    },
    {
      title: 'Innovation First',
      description: 'We foster a culture of continuous innovation and encourage creative thinking at all levels.',
      gif: innovationGif
    }
  ];

  const cultureHighlights = [
    'Enjoy the experience and the challenge of working with likeminded, highly talented professionals',
    'Learn various skills to shape your future career',
    'High-growth opportunities and chance to be part of a futuristic organization',
    'Mix of intellectually driven self-starters in an entrepreneur environment',
    'Diverse perspectives and inclusive workplace culture',
    'Work-life balance with flexible arrangements'
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageBanner 
        title="Our Work Culture" 
        subtitle="Be part of a dynamic team that values innovation, collaboration, and excellence."
      />

      {/* Core Values Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-cyan-900 mb-4">
              What Defines Our <span className="bg-gradient-to-r from-cyan-600 to-cyan-700 bg-clip-text text-transparent">Culture</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-cyan-700/70 max-w-2xl mx-auto">Core values that shape how we work together every day</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {coreValues.map((value, idx) => (
              <div
                key={idx}
                className="group relative"
                style={{ animation: `fadeInUp 0.6s ease-out ${idx * 0.15}s both` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative bg-white/10 backdrop-blur-xl rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-3 border border-white/30 hover:border-white/50 hover:bg-white/20 p-8">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 mb-6 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300">
                    <img src={value.gif} alt={value.title} className="w-full h-full object-contain" />
                  </div>
                  <h3 className="text-xl font-bold text-cyan-900 mb-3 group-hover:text-cyan-600 transition-colors">{value.title}</h3>
                  <p className="text-cyan-700/70 leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Highlights Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-cyan-900 mb-4">
              Why You'll <span className="bg-gradient-to-r from-cyan-600 to-cyan-700 bg-clip-text text-transparent">Love It Here</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-cyan-700/70 max-w-2xl mx-auto">Experience a workplace where you can truly thrive</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {cultureHighlights.map((highlight, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-white to-cyan-50 rounded-2xl shadow-lg border-2 border-cyan-200 p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex items-start gap-4 group"
                style={{ animation: `fadeInUp 0.6s ease-out ${idx * 0.1}s both` }}
              >
                <CheckCircle className="text-cyan-600 flex-shrink-0 mt-1" size={24} />
                <p className="text-lg text-cyan-900 font-semibold group-hover:text-cyan-600 transition-colors">{highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Values Info Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-cyan-900 mb-4">
              Our <span className="bg-gradient-to-r from-cyan-600 to-cyan-700 bg-clip-text text-transparent">People</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-cyan-700/70 max-w-2xl mx-auto">We're a diverse team united by shared values</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Talent-Driven',
                desc: 'We attract the best minds across different tech disciplines and expertise levels',
                gif: diversityGif
              },
              {
                title: 'Innovation-Focused',
                desc: 'Continuous learning and exploration of new technologies is encouraged',
                gif: innovationGif
              },
              {
                title: 'Growth-Oriented',
                desc: 'Career development and skill advancement are core to our mission',
                gif: rocketGif
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-white to-cyan-50 rounded-3xl shadow-xl border-2 border-cyan-200 p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
                style={{ animation: `fadeInUp 0.6s ease-out ${idx * 0.15}s both` }}
              >
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 mb-6 group-hover:scale-110 transition-transform">
                  <img src={item.gif} alt={item.title} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-2xl font-bold text-cyan-900 mb-3 group-hover:text-cyan-600 transition-colors">{item.title}</h3>
                <p className="text-cyan-700/70 leading-relaxed text-lg">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-cyan-600 to-cyan-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Ready to Join Our Team?</h2>
          <p className="text-lg text-cyan-100 mb-10 max-w-2xl mx-auto">Explore current opportunities and be part of something extraordinary</p>
          <Link
            to="/careers/jobs-at-gagellan"
            className="inline-flex items-center gap-3 bg-white text-cyan-600 font-bold px-8 py-4 rounded-xl hover:bg-cyan-50 transition-all transform hover:scale-105 shadow-xl"
          >
            Apply Jobs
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

export default WorkCulturePage;
