import React from 'react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle } from 'lucide-react';
import PageBanner from '../components/PageBanner';

const PrivacyPage = () => {
  const privacySections = [
    {
      id: 1,
      title: 'Information We Collect',
      subtitle: 'Understanding what data we gather',
      items: [
        'Information you provide directly to us',
        'Information collected automatically through cookies',
        'Information from third parties and partners',
        'Device and usage analytics data',
        'Communication preferences and feedback'
      ]
    },
    {
      id: 2,
      title: 'How We Use Your Information',
      subtitle: 'Protecting your data with purpose',
      items: [
        'Provide, maintain, and improve our services',
        'Personalize your experience and recommendations',
        'Communicate with you about updates and offers',
        'Comply with legal and regulatory obligations',
        'Analyze trends and enhance service quality'
      ]
    },
    {
      id: 3,
      title: 'Data Protection & Security',
      subtitle: 'Your security is our priority',
      items: [
        'Implement industry-leading encryption protocols',
        'Regular security audits and compliance checks',
        'Access controls and authentication mechanisms',
        'Data breach notification procedures',
        'Secure storage and transmission standards'
      ]
    },
    {
      id: 4,
      title: 'Your Rights & Choices',
      subtitle: 'You control your data',
      items: [
        'Right to access your personal data',
        'Right to correct inaccurate information',
        'Right to delete your data (right to be forgotten)',
        'Right to restrict data processing',
        'Right to data portability and export'
      ]
    }
  ];

  const dataProtectionMetrics = [
    { metric: '100%', label: 'Data Encryption' },
    { metric: '24/7', label: 'Security Monitoring' },
    { metric: 'ISO 27001', label: 'Certified' },
    { metric: 'Zero', label: 'Data Breaches' }
  ];

  return (
    <>
      <Helmet>
        <title>Privacy Policy | Gagellan Global Solutions</title>
        <meta name="description" content="Learn how Gagellan protects your privacy and data. Read our comprehensive privacy policy." />
        <meta name="keywords" content="privacy policy, data protection, GDPR compliance" />
      </Helmet>

      <div className="min-h-screen bg-white">
        <PageBanner 
          title="Privacy Policy" 
          subtitle="Your privacy is important to us. Learn how we protect and manage your data."
        />

        {/* Privacy Pillars Section */}
        <section className="py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-black mb-4 font-heading">Privacy Protection Principles</h2>
              <p className="text-xl text-black/70 max-w-2xl mx-auto">
                How we collect, use, and protect your information
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {privacySections.map((section) => (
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

        {/* Data Protection Metrics */}
        <section className="py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-black mb-4 font-heading">Our Security Standards</h2>
              <p className="text-xl text-black/70 max-w-2xl mx-auto">
                Industry-leading protection for your data
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {dataProtectionMetrics.map((item, idx) => (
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

        {/* Additional Policies */}
        <section className="py-20 bg-gradient-to-br from-white via-cyan-50/30 to-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              {/* Cookies */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/30 shadow-xl hover:bg-white/20 transition-all">
                <h2 className="text-3xl font-bold text-black mb-6">Cookies & Tracking Technologies</h2>
                <p className="text-black/80 leading-relaxed text-lg mb-4">
                  Our website uses cookies to enhance your browsing experience and analyze site usage. You can control cookie preferences through your browser settings. We use cookies for authentication, preferences, and analytics purposes only.
                </p>
              </div>

              {/* Contact */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/30 shadow-xl hover:bg-white/20 transition-all">
                <h2 className="text-3xl font-bold text-black mb-6">Questions About Your Privacy?</h2>
                <p className="text-black/80 leading-relaxed text-lg mb-6">
                  If you have concerns about our privacy practices or wish to exercise your data rights, please contact us:
                </p>
                <div className="space-y-3">
                  <p className="text-lg text-black/80"><span className="font-semibold">Email:</span> sales@gagellan.com</p>
                  <p className="text-lg text-black/80"><span className="font-semibold">Phone:</span> +91-40-48501533 | +91-7093125624</p>
                </div>
              </div>

              {/* Policy Changes */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/30 shadow-xl hover:bg-white/20 transition-all">
                <h2 className="text-3xl font-bold text-black mb-6">Policy Updates</h2>
                <p className="text-black/80 leading-relaxed text-lg">
                  Gagellan reserves the right to modify this Privacy Policy at any time. Changes will be effective immediately upon posting. Your continued use of our website constitutes acceptance of any updates to this policy. We encourage you to review this policy periodically to stay informed about how we protect your information.
                </p>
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

export default PrivacyPage;







