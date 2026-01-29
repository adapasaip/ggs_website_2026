import React from 'react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle } from 'lucide-react';
import PageBanner from '../components/PageBanner';

const DisclaimerPage = () => {
  const disclaimerSections = [
    {
      id: 1,
      title: 'Compliance & Agreement',
      subtitle: 'Accepting our policies',
      items: [
        'By accessing this site you agree to our terms',
        'Your continued use implies acceptance',
        'Disagreement means you should not access',
        'All terms are binding and enforceable'
      ]
    },
    {
      id: 2,
      title: 'Collection of Information',
      subtitle: 'What information we gather',
      items: [
        'We only collect information you voluntarily submit',
        'We recognize IP address and browser information',
        'We track date/time stamps and click patterns',
        'We collect domain names and country/state data'
      ]
    },
    {
      id: 3,
      title: 'Information Security',
      subtitle: 'Protecting your data',
      items: [
        'All personal data is classified as Confidential',
        'Unauthorized access is strictly prevented',
        'Multiple security layers protect your information',
        'Regular audits ensure data protection standards'
      ]
    },
    {
      id: 4,
      title: 'Your Rights & Protection',
      subtitle: 'Complete control over your data',
      items: [
        'You control what information you share',
        'No commercial sale of your data',
        'Data is never shared without permission',
        'You have rights to access and delete your data'
      ]
    }
  ];

  const disclaimerMetrics = [
    { metric: '100%', label: 'Data Confidentiality' },
    { metric: 'Zero', label: 'Commercial Sales' },
    { metric: '24/7', label: 'Data Protection' },
    { metric: 'ISO 27001', label: 'Certified' }
  ];

  return (
    <>
      <Helmet>
        <title>Disclaimers | Gagellan Global Solutions</title>
        <meta name="description" content="Review important disclaimers and privacy commitments from Gagellan Global Solutions." />
        <meta name="keywords" content="disclaimers, privacy compliance, data protection" />
      </Helmet>

      <div className="min-h-screen bg-white">
        <PageBanner 
          title="Disclaimers" 
          subtitle="Important information about your privacy and our data protection practices."
        />

        {/* Disclaimer Sections */}
        <section className="py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-black mb-4 font-heading">Privacy & Data Protection Principles</h2>
              <p className="text-xl text-black/70 max-w-2xl mx-auto">
                Understanding our commitment to your information security
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {disclaimerSections.map((section) => (
                <div key={section.id} className="bg-white/10 backdrop-blur-xl rounded-2xl p-10 border border-white/30 shadow-xl hover:bg-white/20 hover:shadow-2xl transition-all hover:-translate-y-2">
                  <h3 className="text-2xl font-bold text-black mb-2">{section.title}</h3>
                  <p className="text-cyan-600 font-semibold mb-6">{section.subtitle}</p>

                  <ul className="space-y-4">
                    {section.items.map((item, idx) => (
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

        {/* Protection Metrics */}
        <section className="py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-black mb-4 font-heading">Our Data Protection Commitment</h2>
              <p className="text-xl text-black/70 max-w-2xl mx-auto">
                Industry-leading standards for your information security
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {disclaimerMetrics.map((item, idx) => (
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

        {/* Additional Disclaimers */}
        <section className="py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              {/* Use of Information */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/30 shadow-xl hover:bg-white/20 transition-all">
                <h2 className="text-3xl font-bold text-black mb-6">Use of Information</h2>
                <p className="text-black/80 leading-relaxed text-lg">
                  We will not sell, share, or rent your personal information for commercial purposes to any other organization. All information collected is used solely to improve our services and provide you with better support.
                </p>
              </div>

              {/* Third-Party Links */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/30 shadow-xl hover:bg-white/20 transition-all">
                <h2 className="text-3xl font-bold text-black mb-6">Links to Third-Party Websites</h2>
                <p className="text-black/80 leading-relaxed text-lg">
                  Our website may contain links to third-party sites. Gagellan has no control over, and is not responsible for, the content, privacy policies, or reliability of external websites. Access to linked sites is entirely at your own risk.
                </p>
              </div>

              {/* Policy Changes */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/30 shadow-xl hover:bg-white/20 transition-all">
                <h2 className="text-3xl font-bold text-black mb-6">Changes to Our Policies</h2>
                <p className="text-black/80 leading-relaxed text-lg mb-4">
                  Gagellan reserves the right to modify or amend our Privacy Policy and Disclaimers at any time at our sole discretion. Changes are effective immediately upon posting to the website.
                </p>
                <p className="text-black/80 leading-relaxed text-lg">
                  Your continued usage of this site signifies your acceptance of any updates to our policies. We encourage you to review these disclaimers periodically to stay informed about how we protect your information.
                </p>
              </div>

              {/* Contact Information */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/30 shadow-xl hover:bg-white/20 transition-all">
                <h2 className="text-3xl font-bold text-black mb-6">Questions or Concerns?</h2>
                <p className="text-black/80 leading-relaxed text-lg mb-6">
                  If you have any questions about these disclaimers, our privacy practices, or your interaction with Gagellan, please contact us:
                </p>
                <div className="space-y-3">
                  <p className="text-lg text-black/80"><span className="font-semibold">Email:</span> sales@gagellan.com</p>
                  <p className="text-lg text-black/80"><span className="font-semibold">Phone:</span> +91-40-48501533 | +91-7093125624</p>
                  <p className="text-lg text-black/80"><span className="font-semibold">Website:</span> www.gagellan.com</p>
                </div>
              </div>

              {/* Last Updated */}
              <div className="text-center pt-6">
                <p className="text-gray-600 text-sm">
                  Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default DisclaimerPage;
