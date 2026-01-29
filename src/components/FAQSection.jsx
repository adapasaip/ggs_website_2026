import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQSection = () => {
  const [openQuestion, setOpenQuestion] = useState(null);

  const faqCategories = [
    {
      id: 1,
      title: 'Installation & Setup',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
      questions: [
        'How do I set up your solution?',
        'Can the installation be done remotely, or is on-site installation required?',
        'Which type of server do you need for installation and configuration?'
      ]
    },
    {
      id: 2,
      title: 'Technical Support',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop',
      questions: [
        'How can I get technical support?',
        'What are your technical support hours? Do you provide 24/7 support?',
        'I am experiencing an issue with call quality. What should I do?'
      ]
    },
    {
      id: 3,
      title: 'Services & Solutions',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
      questions: [
        'What type of Contact Center Solutions do you offer?',
        'Do you provide custom Asterisk solutions?',
        'What are the benefits of using your service?'
      ]
    },
    {
      id: 4,
      title: 'Customization & Integration',
      image: 'https://images.unsplash.com/photo-1633356713697-37e1e67cd359?w=600&h=400&fit=crop',
      questions: [
        'Can I integrate your solutions with my existing systems?',
        'Do you support third-party software integrations?',
        'Can I request custom features?'
      ]
    }
  ];

  const toggleQuestion = (categoryId, index) => {
    const key = `${categoryId}-${index}`;
    setOpenQuestion(openQuestion === key ? null : key);
  };

  return (
    <section className="py-28 bg-gradient-to-b from-white via-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-24">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-primary-400/20 flex items-center justify-center">
              <HelpCircle size={24} className="text-primary-500" />
            </div>
            <span className="text-lg font-heading font-bold text-primary-600 uppercase tracking-wider">Support Center</span>
            <div className="w-12 h-12 rounded-full bg-primary-300/20 flex items-center justify-center">
              <HelpCircle size={24} className="text-primary-500" />
            </div>
          </div>
          <h2 className="text-5xl md:text-6xl font-heading font-bold text-black mb-6">Got Questions? We're Here to Help</h2>
          <p className="text-lg text-black/60 font-medium">Explore our comprehensive guides and find answers to your most common questions</p>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-16">
          {faqCategories.map((category, catIdx) => (
            <div
              key={category.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${
                catIdx % 2 === 1 ? 'lg:auto-cols-reverse' : ''
              }`}
            >
              {/* Image Section */}
              <div
                className={`animate-slide-up ${
                  catIdx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                }`}
                style={{animationDelay: `${catIdx * 0.1}s`}}
              >
                <div className="glass-card rounded-3xl overflow-hidden shadow-2xl border-2 border-cyan-200/50 hover:shadow-3xl transition-all duration-500 h-full">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-96 object-cover hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/600x400?text=${category.title}`;
                    }}
                  />
                </div>
              </div>

              {/* FAQ Questions */}
              <div
                className={`space-y-4 animate-slide-up ${
                  catIdx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                }`}
                style={{animationDelay: `${catIdx * 0.1 + 0.05}s`}}
              >
                <div className="mb-8">
                  <h3 className="text-3xl md:text-4xl font-heading font-bold text-black mb-2">
                    {category.title}
                  </h3>
                  <div className="w-16 h-1 bg-gradient-to-r from-primary-600 to-primary-400 rounded-full"></div>
                </div>

                {category.questions.map((question, qIdx) => {
                  const questionKey = `${category.id}-${qIdx}`;
                  const isOpen = openQuestion === questionKey;

                  return (
                    <div
                      key={qIdx}
                      className="glass-card rounded-2xl border-2 border-cyan-200/40 hover:border-cyan-300/60 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 animate-entry"
                      style={{animationDelay: `${catIdx * 0.1 + qIdx * 0.05}s`}}
                    >
                      <button
                        onClick={() => toggleQuestion(category.id, qIdx)}
                        className="w-full p-6 flex items-start justify-between hover:bg-cyan-100/30 transition-all duration-500 group text-left"
                      >
                        <span className="text-base md:text-lg font-heading font-semibold text-black group-hover:text-primary-600 transition-colors duration-500 pr-4">
                          {question}
                        </span>
                        <ChevronDown
                          size={24}
                          className={`text-primary-600 flex-shrink-0 transition-all duration-500 group-hover:scale-125 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-6 pb-6 border-t-2 border-cyan-200/40 animate-in fade-in slide-in-from-top-2 duration-500">
                          <p className="text-black/80 text-base font-medium leading-relaxed">
                            Get expert support for {question.toLowerCase()} with our dedicated team. We're here to ensure your implementation goes smoothly and you get maximum value from our solutions.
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

        {/* CTA Section */}
        <div className="mt-28 p-12 md:p-16 glass-card rounded-3xl text-center border-2 border-cyan-200/50 hover:shadow-3xl hover:border-primary-300 transition-all duration-500 bg-gradient-to-br from-primary-600 to-primary-700 glow-gray-lg animate-slide-up">
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Still have questions?
          </h3>
          <p className="text-primary-100 text-lg mb-10 max-w-2xl mx-auto">
            Our expert support team is ready to help you find the perfect solution for your business needs.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-4 bg-white text-primary-600 font-heading font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all uppercase"
          >
            Contact Support
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

