import React from 'react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle } from 'lucide-react';
import PageBanner from '../components/PageBanner';

const TermsPage = () => {
  const termsSections = [
    {
      id: 1,
      title: 'Agreement to Terms',
      subtitle: 'Your acceptance is binding',
      items: [
        'You accept and agree to be bound by these terms',
        'By accessing our website, you accept our terms',
        'If you disagree, do not use our services',
        'These terms apply to all users and visitors'
      ]
    },
    {
      id: 2,
      title: 'Use License & Restrictions',
      subtitle: 'What you can and cannot do',
      items: [
        'You may view and download content for personal use only',
        'Commercial use without permission is prohibited',
        'Do not modify or copy our materials',
        'Do not attempt to decompile or reverse engineer',
        'Do not remove copyright or proprietary notices'
      ]
    },
    {
      id: 3,
      title: 'Content Accuracy',
      subtitle: 'Information and disclaimers',
      items: [
        'Materials may contain technical or typographical errors',
        'We do not warrant accuracy, completeness, or currency',
        'We may update content without notice',
        'Errors will be corrected when discovered',
        'No obligation to update materials regularly'
      ]
    },
    {
      id: 4,
      title: 'Limitation of Liability',
      subtitle: 'Understanding our responsibilities',
      items: [
        'We are not liable for indirect or consequential damages',
        'Excluded: lost profits, data loss, or business interruption',
        'Use of our services is at your own risk',
        'We provide no warranties about service availability',
        'Maximum liability limited to amount paid by you'
      ]
    }
  ];

  const legalMetrics = [
    { metric: '100%', label: 'Terms Compliance' },
    { metric: '24/7', label: 'Support Available' },
    { metric: 'GDPR', label: 'Compliant' },
    { metric: '2024', label: 'Last Updated' }
  ];

  return (
    <>
      <Helmet>
        <title>Terms of Use | Gagellan Global Solutions</title>
        <meta name="description" content="Read our terms and conditions for using Gagellan Global Solutions website and services." />
        <meta name="keywords" content="terms of use, terms and conditions, legal" />
      </Helmet>

      <div className="min-h-screen bg-white">
        <PageBanner 
          title="Terms of Use" 
          subtitle="Please review these terms carefully before using our services."
        />

        {/* Terms Sections */}
        <section className="py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-black mb-4 font-heading">Website Terms & Conditions</h2>
              <p className="text-xl text-black/70 max-w-2xl mx-auto">
                Important information about your use of our website and services
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {termsSections.map((section) => (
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

        {/* Legal Metrics */}
        <section className="py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-black mb-4 font-heading">Our Commitment to Transparency</h2>
              <p className="text-xl text-black/70 max-w-2xl mx-auto">
                Clear standards for our platform and services
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {legalMetrics.map((item, idx) => (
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

        {/* Additional Terms */}
        <section className="py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              {/* Links & Third-Party */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/30 shadow-xl hover:bg-white/20 transition-all">
                <h2 className="text-3xl font-bold text-black mb-6">Third-Party Links & Content</h2>
                <p className="text-black/80 leading-relaxed text-lg">
                  Our website may contain links to third-party websites. Gagellan is not responsible for the content, accuracy, or practices of external sites. Your access to third-party sites is at your own risk, and we make no representations about their content or functionality.
                </p>
              </div>

              {/* Service Modifications */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/30 shadow-xl hover:bg-white/20 transition-all">
                <h2 className="text-3xl font-bold text-black mb-6">Service Modifications & Availability</h2>
                <p className="text-black/80 leading-relaxed text-lg mb-4">
                  Gagellan reserves the right to modify, suspend, or discontinue our services at any time, with or without notice. We do not guarantee continuous availability and shall not be liable for any service interruptions.
                </p>
              </div>

              {/* Governing Law */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/30 shadow-xl hover:bg-white/20 transition-all">
                <h2 className="text-3xl font-bold text-black mb-6">Governing Law & Jurisdiction</h2>
                <p className="text-black/80 leading-relaxed text-lg mb-6">
                  These terms are governed by and construed in accordance with applicable laws and regulations. Any disputes shall be subject to the exclusive jurisdiction of competent courts in the applicable jurisdiction.
                </p>
              </div>

              {/* Contact */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/30 shadow-xl hover:bg-white/20 transition-all">
                <h2 className="text-3xl font-bold text-black mb-6">Questions About These Terms?</h2>
                <p className="text-black/80 leading-relaxed text-lg mb-6">
                  If you have any questions about our terms of use, please contact us:
                </p>
                <div className="space-y-3">
                  <p className="text-lg text-black/80"><span className="font-semibold">Email:</span> sales@gagellan.com</p>
                  <p className="text-lg text-black/80"><span className="font-semibold">Phone:</span> +91-40-48501533 | +91-7093125624</p>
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

export default TermsPage;







