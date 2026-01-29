import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Target, Lightbulb, Award, TrendingUp, Globe, Zap, ChevronRight, Home } from 'lucide-react';
import ConsultingBannerBackground from '../components/ConsultingBannerBackground';

const AboutPage = () => {
  const values = [
    {
      icon: Target,
      title: 'Customer Focus',
      description: 'We prioritize client success and build lasting partnerships based on trust and transparency'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Constantly exploring cutting-edge technologies and methodologies to deliver excellence'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to delivering high-quality services that exceed expectations in every engagement'
    },
    {
      icon: Zap,
      title: 'Integrity',
      description: 'Operating with honesty, fairness, and accountability in all business relationships'
    }
  ];

  const stats = [
    { icon: Users, label: '1000+', value: 'Team Members' },
    { icon: TrendingUp, label: '200+', value: 'Active Clients' },
    { icon: Globe, label: '25+', value: 'Countries' },
    { icon: Award, label: '20+', value: 'Years Experience' }
  ];

  const offices = [
    { city: 'Hyderabad', region: 'India', employees: '500+' },
    { city: 'Gandhinagar', region: 'India', employees: '300+' },
    { city: 'Chennai', region: 'India', employees: '200+' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50/30 to-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800 text-white py-12 md:py-16 lg:py-20 relative overflow-hidden">
        <ConsultingBannerBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 font-heading text-white">About Gagellan</h1>
          <p className="text-lg text-white/90 max-w-3xl">
            Transforming businesses through innovative IT solutions and strategic consulting since establishment
          </p>
        </div>
      </section>

      {/* Company Story Section */}
      <section className="py-20 bg-gradient-to-br from-white via-gray-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-heading font-bold mb-16 text-center text-black">Our Story</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-black/80 text-lg leading-relaxed">
                Gagellan is a global IT and business consulting firm dedicated to helping organizations overcome complex challenges and achieve sustainable growth through technology and strategic consulting.
              </p>
              <p className="text-black/80 text-lg leading-relaxed">
                With offices across multiple cities and a diverse team of experts, we bring global perspectives and local expertise to every engagement. Our integrated global delivery model combines offshore efficiency with onsite excellence.
              </p>
              <p className="text-black/80 text-lg leading-relaxed">
                We believe in building lasting partnerships with our clients, understanding their unique challenges, and delivering measurable results that drive real business value.
              </p>
            </div>
            <div className="space-y-4">
              {[
                { title: 'Global Reach', desc: 'Serving clients across multiple continents with local expertise' },
                { title: 'Expert Team', desc: 'Top talent with decades of combined experience across industries' },
                { title: 'Innovation First', desc: 'Leveraging cutting-edge technologies and best practices' },
                { title: 'Client Success', desc: 'Your success is our success - we measure ourselves by your results' }
              ].map((item, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/30 shadow-lg hover:bg-white/20 hover:shadow-2xl transition-all duration-300 hover:border-white/40">
                  <h3 className="text-xl font-heading font-bold text-black mb-2 group-hover:text-cyan-600 transition-colors">{item.title}</h3>
                  <p className="text-black/70">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 bg-gradient-to-br from-white via-gray-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold mb-4 text-black">Our Core Values</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <Link key={idx} to="/our-values" className="group">
                  <div className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-white/30 shadow-xl hover:bg-white/20 hover:shadow-2xl transition-all duration-300 hover:border-white/40 hover:transform hover:-translate-y-2 text-center h-full">
                    <div className="bg-gradient-to-br from-gray-600 to-cyan-700 w-16 h-16 rounded-lg flex items-center justify-center flex-shrink-0 mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="text-white" size={32} />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-black mb-3 group-hover:text-cyan-600 transition-colors">{value.title}</h3>
                    <p className="text-black/70">{value.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="py-20 bg-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Our Offices</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Global presence with local expertise
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {offices.map((office, idx) => (
              <div key={idx} className="bg-white rounded-xl p-8 border-2 border-cyan-200 shadow-lg hover:shadow-xl transition-all text-center">
                <div className="text-5xl mb-4">🏢</div>
                <h3 className="text-2xl font-heading font-bold text-black mb-2">{office.city}</h3>
                <p className="text-cyan-600 font-semibold mb-3">{office.region}</p>
                <p className="text-black/70">{office.employees} employees</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Pages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-black mb-12 text-center font-heading">Explore More</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Our Services', link: '/services', icon: '🚀' },
              { title: 'Our Values', link: '/our-values', icon: '💡' },
              { title: 'Careers', link: '/careers', icon: '👥' }
            ].map((item, idx) => (
              <Link
                key={idx}
                to={item.link}
                className="bg-white rounded-xl p-8 border-2 border-cyan-200 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 text-center group"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h4 className="text-xl font-heading font-bold text-black group-hover:text-cyan-600 transition-colors">
                  {item.title}
                </h4>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;







