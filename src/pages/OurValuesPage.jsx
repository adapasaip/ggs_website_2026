import React from 'react';
import { CheckCircle } from 'lucide-react';
import integrityGif from '../assets/innovation.gif';
import respectGif from '../assets/team.gif';
import growthGif from '../assets/growth.gif';
import successGif from '../assets/performance.gif';
import PageBanner from '../components/PageBanner';

const OurValuesPage = () => {
  const values = [
    {
      id: 1,
      title: 'Integrity & Ethics',
      gif: integrityGif,
      items: [
        'Honest and transparent communication',
        'Strong ethical standards',
        'Accountability in all actions',
        'Long-term trust building'
      ]
    },
    {
      id: 2,
      title: 'Respect & Inclusion',
      gif: respectGif,
      items: [
        'Diverse perspectives valued',
        'Inclusive workplace culture',
        'Mutual respect and dignity',
        'Equal opportunities for all'
      ]
    },
    {
      id: 3,
      title: 'Growth & Innovation',
      gif: growthGif,
      items: [
        'Continuous learning mindset',
        'Embracing new technologies',
        'Supporting career development',
        'Encouraging experimentation'
      ]
    },
    {
      id: 4,
      title: 'Success & Collaboration',
      gif: successGif,
      items: [
        'Shared goals and vision',
        'Team-oriented approach',
        'Celebrating achievements together',
        'Supporting each other\'s success'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageBanner 
        title="Our Core Values" 
        subtitle="The principles that guide every decision we make and shape our company culture."
      />

      {/* Values Grid Section */}
      <section className="py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">What We Stand For</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Our values define our identity and drive our commitment to excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value) => (
              <div key={value.id} className="bg-white/10 backdrop-blur-xl rounded-2xl p-10 border border-white/30 shadow-xl hover:bg-white/20 hover:shadow-2xl transition-all hover:-translate-y-2">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-16 h-16 flex-shrink-0">
                    <img src={value.gif} alt={value.title} className="w-12 h-12 object-contain" />
                  </div>
                  <h3 className="text-2xl font-bold text-black">{value.title}</h3>
                </div>

                <ul className="space-y-4">
                  {value.items.map((item, idx) => (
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

      {/* Commitment Section */}
      <section className="py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/30 shadow-xl hover:bg-white/20 transition-all">
            <h2 className="text-3xl font-bold text-black mb-6">Our Commitment</h2>
            <p className="text-black/80 leading-relaxed text-lg mb-6">
              Every value we espouse is more than words on paper—it's a commitment we live by every single day. From our leadership to our newest team members, our values guide how we interact with clients, support one another, and contribute to the broader technology community.
            </p>
            <p className="text-black/80 leading-relaxed text-lg">
              We believe that a company built on strong values attracts the best talent, builds lasting client relationships, and creates positive change in the world. This is the Gagellan way.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurValuesPage;
