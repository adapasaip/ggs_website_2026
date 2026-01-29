import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Zap, Users, BookOpen, CheckCircle, Home, ChevronRight } from 'lucide-react';
import ConsultingBannerBackground from '../components/ConsultingBannerBackground';

const EducationSolutionsPage = () => {
  const features = [
    {
      icon: BookOpen,
      title: 'E-Learning Platforms',
      description: 'Modern, interactive platforms designed for engaging online learning experiences'
    },
    {
      icon: Shield,
      title: 'Security & Compliance',
      description: 'Strengthen security and ensure compliance with education regulations and standards'
    },
    {
      icon: Zap,
      title: 'Enhanced Flexibility',
      description: 'Flexible learning models supporting diverse educational needs and schedules'
    },
    {
      icon: Users,
      title: 'Student & Teacher Support',
      description: 'Tools and resources to inspire students and enhance teacher productivity'
    }
  ];

  const benefits = [
    'Flexible learning schedules',
    'Enhanced security measures',
    'Improved student engagement',
    'Teacher efficiency tools',
    'Real-time collaboration',
    'Performance analytics'
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="flex items-center gap-1 text-black hover:text-cyan-600 transition-colors">
              <Home size={16} />
              <span>Home</span>
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <Link to="/industries" className="text-black hover:text-cyan-600 transition-colors">
              Industries
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <span className="text-gray-700 font-medium">Education & EdTech</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800">
        <ConsultingBannerBackground />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 font-heading">
            E-Learning Digital Transformation
          </h1>
          <p className="text-xl text-cyan-50 max-w-3xl mx-auto">
            Strengthen security, enhance learning and drive school efficiencies
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-black mb-8 font-heading">Transform Education</h2>
            <p className="text-lg text-black/80 leading-relaxed mb-6">
              Education is evolving around E-learning to inspire students and teachers to achieve IT flexibility, enhance security, and drive school efficiencies. Our comprehensive solutions support the digital transformation of educational institutions.
            </p>
            <ul className="space-y-4">
              {benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle size={24} className="text-cyan-600 flex-shrink-0 mt-0.5" />
                  <span className="text-black/80 text-lg">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-black mb-16 text-center font-heading">Our Solutions</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div key={idx} className="bg-white rounded-xl p-8 border-2 border-cyan-200 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2">
                  <div className="bg-gradient-to-br from-gray-600 to-cyan-700 rounded-lg p-3 w-fit mb-4">
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-black mb-3">{feature.title}</h3>
                  <p className="text-black/80">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-black mb-12 font-heading">Impact on Education</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-black mb-6">For Students</h3>
              <p className="text-black/80 leading-relaxed mb-6">
                Personalized learning experiences with flexible schedules and interactive tools that boost engagement and achievement.
              </p>
              <ul className="space-y-3">
                {['Self-paced learning', 'Interactive content', 'Personalized feedback'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-black/80">
                    <CheckCircle size={20} className="text-cyan-600 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-black mb-6">For Institutions</h3>
              <p className="text-black/80 leading-relaxed mb-6">
                Streamlined operations, enhanced security, and data-driven insights to improve overall educational outcomes.
              </p>
              <ul className="space-y-3">
                {['Operational efficiency', 'Enhanced security', 'Performance analytics'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-black/80">
                    <CheckCircle size={20} className="text-cyan-600 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default EducationSolutionsPage;

