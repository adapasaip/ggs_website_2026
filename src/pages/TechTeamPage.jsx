import React, { useState } from 'react';
import PageBanner from '../components/PageBanner';
import saiImage from '../assets/managemant&techteam/sai.jpeg';
import charithasriImage from '../assets/managemant&techteam/charithasri.jpeg';
import harshitaImage from '../assets/managemant&techteam/harshitha.jpeg';
import kavanImage from '../assets/managemant&techteam/kavan.jpeg';
const TechTeamPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null);
  const team = [
    {
      id: 1,
      name: 'Sai Prithvi',
      title: 'Full Stack Development Engineer',
      initials: 'SP',
      image: saiImage,
      bio: (
        <>
<p>
  Sai Prithvi is a <strong>high-impact full stack development engineer</strong> with extensive experience in building <strong>scalable web applications</strong> and <strong>enterprise-grade platforms</strong>. His expertise spans <strong>frontend frameworks</strong>, <strong>backend system architecture</strong>, and <strong>API-driven development</strong>, making him a key contributor to delivering <strong>high-performance digital solutions at Gagellan</strong>.
</p>

        </>
      )
    },
    {
      id: 2,
      name: 'Charitha Sri Valla',
      title: 'Full Stack Development Engineer',
      initials: 'CV',
      image: charithasriImage,
      bio: (
        <>
<p>
  Charitha Sri Valla is a <strong>results-driven full stack development engineer</strong> known for delivering <strong>end-to-end product solutions</strong> with a strong focus on <strong>clean architecture</strong> and <strong>performance optimization</strong>. Her expertise includes <strong>modern web technologies</strong>, <strong>system scalability</strong>, and <strong>agile development practices</strong>, enabling her to drive <strong>engineering excellence across mission-critical projects</strong>.
</p>

        </>
      )
    },
    {
      id: 3,
      name: 'Harshitha Vellanki',
      title: 'Full Stack Development Engineer',
      initials: 'HV',
      image: harshitaImage,
      bio: (
        <>
<p>
  Harshitha Vellanki is a <strong>quality-focused full stack development engineer</strong> specializing in building <strong>reliable backend services</strong> and <strong>seamless frontend integrations</strong>. Her strengths include <strong>application testing strategies</strong>, <strong>performance validation</strong>, and <strong>secure system design</strong>, ensuring the delivery of <strong>production-ready solutions that meet enterprise standards</strong>.
</p>

        </>
      )
    },
    {
      id: 4,
      name: 'Kavan Hiteshbhai',
      title: 'Full Stack Development Engineer',
      initials: 'KH',
      image: kavanImage,
      bio: (
        <>
<p>
  Kavan is a <strong>user-experience-driven full stack development engineer</strong> with expertise in creating <strong>responsive interfaces</strong> and <strong>highly optimized application workflows</strong>. His skill set covers <strong>modern UI frameworks</strong>, <strong>RESTful API integrations</strong>, and <strong>frontend performance optimization</strong>, helping deliver <strong>visually refined and technically robust digital products</strong>.
</p>

        </>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageBanner 
        title="Our Tech Team" 
        subtitle="Talented engineers and architects powering innovation at Gagellan"
      />

      {/* Technical Team Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-3 sm:mb-4 font-heading">Technical Leadership</h2>
            <p className="text-sm sm:text-base md:text-xl text-black/70 max-w-2xl mx-auto">
              Experienced professionals dedicated to building robust, scalable, and innovative technical solutions
            </p>
          </div>

          <div className="space-y-12 md:space-y-16">
            {team.map((member, idx) => (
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

      {/* Technical Excellence Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-3 sm:mb-4 font-heading">Technical Excellence</h2>
            <p className="text-sm sm:text-base md:text-xl text-black/70 max-w-2xl mx-auto">
              Our commitment to building world-class technical solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 sm:p-8 md:p-10 border border-white/30 shadow-xl hover:bg-white/20 hover:shadow-2xl transition-all hover:-translate-y-2">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-black mb-3 sm:mb-4">Innovation & Architecture</h3>
              <p className="text-xs sm:text-sm md:text-base text-black/80 leading-relaxed">We design scalable, resilient architectures that leverage cutting-edge technologies and best practices to deliver high-performance solutions for enterprise clients.</p>
            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 sm:p-8 md:p-10 border border-white/30 shadow-xl hover:bg-white/20 hover:shadow-2xl transition-all hover:-translate-y-2">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-black mb-3 sm:mb-4">Quality & Reliability</h3>
              <p className="text-xs sm:text-sm md:text-base text-black/80 leading-relaxed">Our rigorous testing and quality assurance processes ensure every solution meets the highest standards of reliability, performance, and user experience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 sm:p-10 md:p-12 border border-white/30 shadow-xl hover:bg-white/20 transition-all">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-4 sm:mb-6">Our Technical Vision</h2>
            <p className="text-black/80 leading-relaxed text-sm sm:text-base md:text-lg mb-4 sm:mb-6">
              Our technical team is dedicated to leveraging the latest technologies to solve complex business problems. We believe in continuous learning, innovation, and delivering solutions that create tangible value for our clients and partners.
            </p>
            <p className="text-black/80 leading-relaxed text-sm sm:text-base md:text-lg">
              From cloud infrastructure to AI-powered applications, our team brings deep technical expertise and a passion for building solutions that drive business transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && typeof selectedImage === 'string' && !selectedImage.includes('/') && (
        <div 
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-gradient-to-br from-teal-500 via-teal-600 to-teal-700 rounded-2xl shadow-2xl overflow-hidden max-w-md w-full"
          >
            <div className="w-full h-64 flex items-center justify-center">
              <span className="text-7xl font-bold text-white">{selectedImage}</span>
            </div>
            <div className="p-6 text-center bg-white">
              <p className="text-gray-600 text-sm">Click outside to close</p>
            </div>
          </div>
        </div>
      )}

      {/* Full Image Modal */}
      {selectedImage && typeof selectedImage === 'string' && selectedImage.includes('/') && (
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

export default TechTeamPage;
