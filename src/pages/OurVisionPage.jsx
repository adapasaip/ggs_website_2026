import React from 'react';
import { CheckCircle } from 'lucide-react';
import innovationGif from '../assets/innovation.gif';
import globalGif from '../assets/global-solution.gif';
import launchGif from '../assets/launch.gif';
import talentGif from '../assets/talent.gif';
import PageBanner from '../components/PageBanner';

const OurVisionPage = () => {
  const visionPillars = [
    {
      id: 1,
      title: 'Innovation & Technology',
      gif: innovationGif,
      items: [
        'Embrace emerging technologies',
        'Foster breakthrough ideas',
        'Drive digital transformation',
        'Create intelligent solutions'
      ]
    },
    {
      id: 2,
      title: 'Global Partnership',
      gif: globalGif,
      items: [
        'Build genuine relationships',
        'Collaborate globally',
        'Serve clients worldwide',
        'Partner for transformation'
      ]
    },
    {
      id: 3,
      title: 'Sustainable Growth',
      gif: launchGif,
      items: [
        'Invest in people development',
        'Expand capabilities strategically',
        'Enter new markets thoughtfully',
        'Create value for all stakeholders'
      ]
    },
    {
      id: 4,
      title: 'World-Class Talent',
      gif: talentGif,
      items: [
        'Develop industry leaders',
        'Create learning programs',
        'Empower innovators',
        'Build exceptional teams'
      ]
    }
  ];

  const visionMetrics = [
    { metric: '50+', label: 'Countries in Our Vision' },
    { metric: '100%', label: 'AI-Ready Solutions' },
    { metric: '500+', label: 'Innovation Leaders' },
    { metric: '2030', label: 'Our Target Year' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageBanner 
        title="Our Vision" 
        subtitle="Shaping the future of enterprise technology and AI solutions for global markets."
      />

      {/* Vision Pillars Section */}
      <section className="py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Vision Pillars</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              The foundation of our strategic direction and global ambition
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {visionPillars.map((pillar) => (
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

      {/* Vision Metrics Section */}
      <section className="py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Our Strategic Vision</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Bold targets that define our path to becoming a world-class enterprise solutions provider
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {visionMetrics.map((item, idx) => (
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

      {/* Vision Commitment Section */}
      <section className="py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/30 shadow-xl hover:bg-white/20 transition-all">
            <h2 className="text-3xl font-bold text-black mb-6">Our Commitment to the Vision</h2>
            <p className="text-black/80 leading-relaxed text-lg mb-6">
              Our vision is more than aspirational—it is actionable. We are committed to building an AI-powered enterprise solutions platform that transforms how organizations make decisions, manage risks, and capture opportunities in an increasingly complex global marketplace.
            </p>
            <p className="text-black/80 leading-relaxed text-lg">
              By combining cutting-edge technology with world-class talent and unwavering commitment to our clients' success, we are positioned to lead the next generation of enterprise innovation. This is our vision, and we are building it every day.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurVisionPage;
