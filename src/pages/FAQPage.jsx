import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Home, ChevronRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import ConsultingBannerBackground from '../components/ConsultingBannerBackground';
import implementationGif from '../assets/implementation.gif';
import supportGif from '../assets/helpdesk.gif';
import solutionGif from '../assets/service-tools.gif';
import integrationGif from '../assets/digital-collaboration.gif';

const FAQPage = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqCategories = [
    {
      id: 1,
      title: 'Installation & Setup',
      gif: implementationGif,
      questions: [
        { question: 'How do I set up your solution?', answer: 'Our setup process is straightforward and guided. We provide step-by-step documentation and video tutorials to help you get started quickly.' },
        { question: 'Can the installation be done remotely?', answer: 'Yes, we offer both remote and on-site installation options depending on your preferences and requirements.' },
        { question: 'Which servers do I need?', answer: 'The server requirements depend on your deployment size. Our support team will help you determine the right configuration.' }
      ]
    },
    {
      id: 2,
      title: 'Technical Support',
      gif: supportGif,
      questions: [
        { question: 'How can I get technical support?', answer: 'Contact our support team via email, phone, or live chat. We provide 24/7 support for critical issues.' },
        { question: 'What are your support hours?', answer: 'Monday - Friday: 9:00 AM - 6:00 PM IST. Saturday: 10:00 AM - 4:00 PM IST. Emergency support available 24/7.' },
        { question: 'How do you handle quality issues?', answer: 'We prioritize quality and have a comprehensive testing process. Any issues are addressed immediately with priority support.' }
      ]
    },
    {
      id: 3,
      title: 'Services & Solutions',
      gif: solutionGif,
      questions: [
        { question: 'What solutions do you offer?', answer: 'We provide IT Services, Consulting, Cloud Solutions, DevOps, AI/ML, Data Analytics, and custom development services.' },
        { question: 'Do you provide custom solutions?', answer: 'Yes, we specialize in customizing solutions to meet your specific business requirements and challenges.' },
        { question: 'What are the benefits?', answer: 'Our solutions drive digital transformation, improve efficiency, reduce costs, and enhance competitive advantage.' }
      ]
    },
    {
      id: 4,
      title: 'Customization & Integration',
      gif: integrationGif,
      questions: [
        { question: 'Can I integrate with existing systems?', answer: 'Absolutely. Our solutions are designed to integrate seamlessly with your existing systems and technology stack.' },
        { question: 'Do you support third-party integrations?', answer: 'Yes, we support integrations with popular third-party services and can build custom integrations as needed.' },
        { question: 'Can I request custom features?', answer: 'Yes, we welcome feature requests and work with you to develop custom features that align with your business goals.' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Frequently Asked Questions | Gagellan</title>
        <meta name="description" content="Find answers to common questions about our solutions, setup, support, and integration options." />
      </Helmet>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="flex items-center gap-1 text-black hover:text-cyan-600 transition-colors">
              <Home size={16} />
              <span>Home</span>
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <Link to="/contact" className="text-black hover:text-cyan-600 transition-colors">
              Contact
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <span className="text-gray-700 font-medium">FAQ</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800 text-white py-12 sm:py-16 md:py-20 relative overflow-hidden">
        <ConsultingBannerBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 font-heading text-white leading-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg text-white/90 max-w-3xl leading-relaxed">
            Find answers to common questions about our solutions, setup, support, and integration options. Can't find what you're looking for? Contact our support team.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-white via-cyan-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16 md:mb-20">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-3 sm:mb-4 font-heading">Got Questions? We're Here to Help</h2>
            <p className="text-sm sm:text-base md:text-lg text-black/60 font-medium max-w-2xl mx-auto">
              Explore our comprehensive guides and find answers to your most common questions
            </p>
          </div>

          {/* FAQ Categories */}
          <div className="space-y-12 sm:space-y-16 md:space-y-20">
            {faqCategories.map((category, catIdx) => (
              <div key={category.id} className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-start">
                {/* GIF Section - Alternating left-right */}
                <div className={`${catIdx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`} style={{animation: `fadeInUp 0.8s ease-out ${catIdx * 0.1}s both`}}>
                  <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl border-2 border-cyan-200 hover:shadow-2xl sm:hover:shadow-3xl transition-all duration-500 h-full group">
                    <div className="w-full h-64 sm:h-80 md:h-96 bg-gradient-to-br from-cyan-100 to-blue-100 flex items-center justify-center p-4 sm:p-6">
                      <div className="w-32 sm:w-40 md:w-48 h-32 sm:h-40 md:h-48 group-hover:scale-110 transition-transform duration-500">
                        <img
                          src={category.gif}
                          alt={category.title}
                          className="w-full h-full object-contain drop-shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* FAQ Questions */}
                <div className={`space-y-3 sm:space-y-4 md:space-y-6 ${catIdx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`} style={{animation: `fadeInUp 0.8s ease-out ${catIdx * 0.1 + 0.1}s both`}}>
                  <div className="mb-6 sm:mb-8">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-black mb-2 sm:mb-3">
                      {category.title}
                    </h3>
                    <div className="w-12 sm:w-16 h-1 bg-gradient-to-r from-cyan-600 to-cyan-400 rounded-full"></div>
                  </div>

                  {category.questions.map((item, qIdx) => {
                    const itemKey = `${category.id}-${qIdx}`;
                    const isOpen = openFAQ === itemKey;

                    return (
                      <div
                        key={qIdx}
                        className="bg-white/60 backdrop-blur-sm rounded-xl sm:rounded-2xl border-2 border-cyan-200/60 hover:border-cyan-400 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
                        style={{animation: `fadeInUp 0.6s ease-out ${catIdx * 0.1 + qIdx * 0.08}s both`}}
                      >
                        <button
                          onClick={() => setOpenFAQ(isOpen ? null : itemKey)}
                          className="w-full p-4 sm:p-5 md:p-6 flex items-start justify-between hover:bg-cyan-50/80 transition-all duration-300 text-left"
                        >
                          <span className="text-sm sm:text-base md:text-lg font-bold text-black group-hover:text-cyan-600 transition-colors duration-300 pr-3 sm:pr-4">
                            {item.question}
                          </span>
                          <ChevronDown
                            size={20}
                            className={`text-cyan-600 flex-shrink-0 transition-all duration-500 group-hover:scale-125 ${
                              isOpen ? 'rotate-180 text-cyan-700' : ''
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="px-4 sm:px-5 md:px-6 pb-4 sm:pb-5 md:pb-6 border-t-2 border-cyan-200/40 bg-cyan-50/30 animate-in fade-in slide-in-from-top-2 duration-300">
                            <p className="text-black/80 text-xs sm:text-sm md:text-base font-medium leading-relaxed">
                              {item.answer}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-cyan-600 to-cyan-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4 md:mb-6 leading-tight">Didn't find your answer?</h2>
          <p className="text-sm sm:text-base md:text-lg text-white/90 mb-6 sm:mb-8 leading-relaxed">
            Our support team is here to help. Reach out to us anytime.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-white text-cyan-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold hover:bg-cyan-50 transition-all text-sm sm:text-base"
          >
            Contact Support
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

export default FAQPage;
