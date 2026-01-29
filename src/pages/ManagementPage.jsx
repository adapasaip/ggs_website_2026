import React, { useState } from 'react';
import PageBanner from '../components/PageBanner';
import innovationGif from '../assets/innovation.gif';
import teamGif from '../assets/team.gif';
import performanceGif from '../assets/performance.gif';
import jayaImage from '../assets/managemant&techteam/jaya.jpg';
import ramaraoImage from '../assets/managemant&techteam/ramarao.jpg';
import nagarjanImage from '../assets/managemant&techteam/nagarjan.jpeg';

const ManagementPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null);
  const team = [
    {
      id: 1,
      name: 'Rama Rao',
      title: 'Director & Chief Technology Officer',
      initials: 'RR',
      image: ramaraoImage,
      priority: 1,
      bio: (
        <>
          <p className="mb-4">
            Rama Rao is a highly accomplished technology leader with over <strong>27 years of experience</strong> in <strong>IT Project Management</strong> and <strong>Digital Transformation</strong> across both public and private sector organizations. He brings deep expertise in <strong>Strategic Program Leadership</strong>, <strong>Enterprise Technology Architecture</strong>, <strong>Business Analysis</strong>, and <strong>Regulatory-Aligned IT Governance</strong>, consistently delivering technology initiatives that balance innovation, compliance, scalability, and long-term business value.
          </p>
          <p className="mb-4">
            He has extensive hands-on experience in <strong>Cloud Architecture</strong> and <strong>Solution Architecture</strong>, <strong>Infrastructure Solutions</strong>, and <strong>Data Center Design and Build Programs</strong>, enabling organizations to establish secure, scalable, and high-performance technology foundations. His expertise also spans emerging technologies such as <strong>Blockchain (Ethereum and Hyperledger)</strong> and <strong>Data Science</strong>, supporting the development of future-ready and data-driven digital ecosystems.
          </p>
          <p className="mb-4">
            As <strong>Director & Chief Technology Officer at Gagellan</strong>, Rama Rao leads the company's technology vision and execution strategy. He ensures that digital initiatives are closely aligned with business objectives, operational sustainability, and evolving global technology trends, helping organizations modernize with confidence, resilience, and measurable impact.
          </p>
          <p className="mb-4 font-semibold text-teal-600">Global Project & Industry Experience</p>
          <p className="mb-4">
            Over the course of his career, Rama Rao has successfully led and delivered complex, large-scale technology programs for globally recognized enterprises, including: <strong>Standard Chartered Bank</strong>, <strong>Citibank</strong>, <strong>Westpac Banking Corporation</strong>, <strong>DBS Bank</strong>, <strong>Apple Inc.</strong>, <strong>Hewlett Packard</strong>, <strong>Dell Japan</strong>, <strong>Sony Electronics</strong>, <strong>Volvo East Asia</strong>, and <strong>Singapore Telecommunications (Singtel)</strong>.
          </p>
          <p>
            His cross-industry experience spans <strong>Banking & Financial Services</strong>, <strong>Capital Markets</strong>, <strong>Risk Management</strong>, <strong>Telecommunications</strong>, <strong>Manufacturing</strong>, and <strong>Digital Enterprises</strong>, providing him with a strong ability to align advanced technology solutions with diverse business and regulatory environments.
          </p>
        </>
      )
    },
    {
      id: 2,
      name: 'Mr. Ramamurthi Nagarajan',
      title: 'Director & Adviser to Gagellan Global Solutions',
      initials: 'RN',
      image: nagarjanImage,
      priority: 3,
      bio: (
        <>
          <p className="mb-4">
            A <strong>Fintech</strong> and <strong>digital transformation expert</strong> with <strong>25+ years of experience</strong>, Ramamurthi is <strong>founder and CEO of The New Gen Info (Singapore)</strong>, bringing global perspective with deep Indian market insights. He specializes in <strong>AI</strong>, <strong>Machine Learning</strong>, <strong>NLP</strong>, and <strong>Agentic AI</strong> applied to financial services.
          </p>
          <p className="mb-4">
            <strong>Key Expertise:</strong> <strong>Fintech & Digital Transformation</strong>, <strong>AI/ML/NLP implementation</strong>, <strong>Regtech (regulatory compliance automation)</strong>, and <strong>Insurtech solutions</strong>. Ramamurthi has led large-scale IT programs for major financial institutions and pioneered digital transformation initiatives focusing on <strong>AI-driven process optimization</strong>.
          </p>
          <p>
            Holding certifications in <strong>Enterprise Design Thinking for AI</strong> and <strong>AI Agents</strong>, his strategic vision and technical expertise make him invaluable for innovation-driven financial sector growth.
          </p>
        </>
      )
    },
    {
      id: 3,
      name: 'Jaya Praharshita',
      title: 'Director of Design & UX',
      initials: 'JP',
      image: jayaImage,
      priority: 4,
      bio: (
        <>
          <p>
            Jaya Praharshita leads <strong>Gagellan's design and user experience initiatives</strong>. Her leadership has elevated <strong>Gagellan's design standards</strong> across all product offerings.
          </p>
        </>
      )
    },
    {
      id: 4,
      name: 'Mr. Mahendra',
      title: 'Chief Strategy Officer in Marketing',
      initials: 'MM',
      image: require('../assets/managemant&techteam/mahender.jpeg'),
      priority: 2,
      bio: (
        <>
          <p className="mb-4">
            <strong>Chief Strategy Officer</strong> and <strong>Director of Marketing & Sales</strong>, Mahendra heads <strong>Investor Relations & Corporate Affairs at Gagellan</strong>. Since joining <strong>Gagellan Singapore in 2016</strong>, he has championed strategic initiatives including market expansion into <strong>Banking & Finance</strong> and <strong>Supply Chain Solutions</strong>.
          </p>
          <p>
            Bringing <strong>Fortune 50 experience</strong> in <strong>ERP</strong> and <strong>Banking implementations</strong>, he has successfully led multinational franchises and served as <strong>Global Sales & Marketing Director</strong> for manufacturing firms. With an <strong>MBA</strong> and proven acumen in business strategy execution, Mahendra drives <strong>Gagellan's market positioning and growth</strong>.
          </p>
        </>
      )
    }
  ];

  const philosophyPillars = [
    {
      icon: innovationGif,
      title: 'Innovation First',
      description: 'We foster a culture of continuous innovation and encourage creative thinking at all levels.'
    },
    {
      icon: teamGif,
      title: 'People-Centric',
      description: 'Our teams are our greatest asset. We invest in their growth, well-being, and career development.'
    },
    {
      icon: performanceGif,
      title: 'Results-Driven',
      description: 'We set ambitious goals and empower our teams to achieve excellence through collaboration.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageBanner 
        title="Our Leadership" 
        subtitle="Visionary leaders driving innovation and excellence at Gagellan"
      />

      {/* Executive Team Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-3 sm:mb-4 font-heading">Executive Team</h2>
            <p className="text-sm sm:text-base md:text-xl text-black/70 max-w-2xl mx-auto">
              Experienced professionals leading Gagellan with vision, expertise, and commitment to excellence
            </p>
          </div>

          <div className="space-y-12 md:space-y-16">
            {team.sort((a, b) => (a.priority || 999) - (b.priority || 999)).map((member, idx) => (
              <div key={member.id} className={`flex flex-col ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} items-start md:items-center gap-6 md:gap-8 lg:gap-12`}>
                {/* Avatar Box */}
                <div className="flex-shrink-0 w-full sm:w-auto flex justify-center sm:justify-start">
                  <div 
                    onClick={() => member.image && setSelectedImage(member.image)}
                    className={`w-40 h-40 sm:w-48 sm:h-48 rounded-3xl bg-gradient-to-br from-teal-500 via-teal-600 to-teal-700 flex items-center justify-center shadow-lg hover:shadow-2xl hover:scale-105 transition-all cursor-pointer overflow-hidden`}
                  >
                    {member.image ? (
                      <img src={member.image} alt={member.name} className="w-full h-full object-cover object-top rounded-3xl hover:brightness-110 transition-all" />
                    ) : (
                      <span className="text-5xl sm:text-6xl font-bold text-white">{member.initials}</span>
                    )}
                  </div>
                </div>
                
                {/* Content Card */}
                <div className="flex-grow bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all w-full">
                  <h3 className="text-xl sm:text-2xl font-bold text-black mb-1">{member.name}</h3>
                  <p className="text-teal-600 font-semibold text-xs sm:text-sm mb-4">{member.title}</p>
                  <div className="text-gray-700 leading-relaxed text-xs sm:text-sm line-clamp-4 [&_p]:mb-2">
                    {typeof member.bio === 'string' ? member.bio : member.bio}
                  </div>
                  <button 
                    onClick={() => setSelectedMember(member)}
                    className="mt-4 sm:mt-6 px-4 sm:px-6 py-1.5 sm:py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs sm:text-sm rounded-lg transition-colors"
                  >
                    Know More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Philosophy Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-3 sm:mb-4 font-heading">Leadership Philosophy</h2>
            <p className="text-sm sm:text-base md:text-xl text-black/70 max-w-2xl mx-auto">
              The principles that guide our leadership and strategic direction
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {philosophyPillars.map((pillar, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 sm:p-8 md:p-10 border border-white/30 shadow-xl hover:bg-white/20 hover:shadow-2xl transition-all hover:-translate-y-2">
                <div className="mb-4 sm:mb-6">
                  <img src={pillar.icon} alt={pillar.title} className="w-12 sm:w-14 md:w-16 h-12 sm:h-14 md:h-16 object-contain" />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-black mb-3 sm:mb-4">{pillar.title}</h3>
                <p className="text-xs sm:text-sm md:text-base text-black/80 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 sm:p-10 md:p-12 border border-white/30 shadow-xl hover:bg-white/20 transition-all">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-4 sm:mb-6">Our Commitment</h2>
            <p className="text-black/80 leading-relaxed text-sm sm:text-base md:text-lg mb-4 sm:mb-6">
              Our leadership team is committed to fostering a culture of innovation, excellence, and continuous improvement. We believe in empowering our teams, delivering exceptional value to our clients, and driving sustainable growth for all stakeholders.
            </p>
            <p className="text-black/80 leading-relaxed text-sm sm:text-base md:text-lg">
              With decades of combined experience across diverse industries and technologies, we are positioned to lead Gagellan into its next phase of growth and transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-md w-full"
          >
            <img src={selectedImage} alt="Preview" className="w-full h-auto object-cover" />
            <div className="p-6 text-center">
              <p className="text-gray-600 text-sm">Click outside to close</p>
            </div>
          </div>
        </div>
      )}

      {/* Member Info Modal */}
      {selectedMember && (
        <div 
          onClick={() => setSelectedMember(null)}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-4 sm:p-6 md:p-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-6">
                {selectedMember.image ? (
                  <img src={selectedMember.image} alt={selectedMember.name} className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover object-top flex-shrink-0" />
                ) : (
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-teal-500 via-teal-600 to-teal-700 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl sm:text-3xl font-bold text-white">{selectedMember.initials}</span>
                  </div>
                )}
                <div className="flex-1">
                  <h2 className="text-2xl sm:text-3xl font-bold text-black mb-1 sm:mb-2">{selectedMember.name}</h2>
                  <p className="text-teal-600 font-semibold text-xs sm:text-base">{selectedMember.title}</p>
                </div>
              </div>
              
              <div className="border-t border-gray-200 pt-4 sm:pt-6">
                <div className="text-gray-700 leading-relaxed text-xs sm:text-sm [&_p]:mb-3 [&_strong]:text-teal-600 [&_strong]:font-bold">
                  {typeof selectedMember.bio === 'string' ? selectedMember.bio : selectedMember.bio}
                </div>
              </div>

              <div className="mt-6 sm:mt-8 flex gap-3 sm:gap-4">
                <button 
                  onClick={() => setSelectedMember(null)}
                  className="flex-1 px-4 sm:px-6 py-2 sm:py-3 bg-gray-200 hover:bg-gray-300 text-black font-semibold text-xs sm:text-base rounded-lg transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagementPage;
