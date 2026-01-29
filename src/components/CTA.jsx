import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getIcon } from '../utils/iconImports';

const CTA = ({ title = "Ready to Transform Your Business?", subtitle = "Let's work together to achieve your goals", buttonText = "Get in Touch with Us", buttonLink = "/contact" }) => {
  return (
    <section className="section-padding bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white overflow-hidden relative glow-gray-lg">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-float" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float" style={{animationDelay: '2s'}} />
        <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float" style={{animationDelay: '4s'}} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="animate-slide-up">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-8">
            {title}
          </h2>
          <p className="text-xl text-white/95 font-medium mb-12 max-w-3xl mx-auto leading-relaxed">
            {subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16" style={{animationDelay: '0.1s'}}>
            <Link
              to={buttonLink}
              className="inline-flex items-center justify-center gap-2 px-7 py-2.5 bg-white text-primary-600 font-heading font-bold uppercase tracking-wider rounded-lg hover:bg-gray-100 hover:shadow-2xl hover:scale-110 transition-all duration-500 shadow-lg group glow-gray-lg text-sm"
            >
              {buttonText}
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-500" />
            </Link>
            <button className="inline-flex items-center justify-center gap-2 px-7 py-2.5 border-2 border-white text-white font-heading font-bold uppercase tracking-wider rounded-lg hover:bg-white/20 hover:shadow-lg hover:scale-105 transition-all duration-500 text-sm">
              Schedule a Demo
            </button>
          </div>

          {/* Benefits List */}
          <div className="grid md:grid-cols-3 gap-8 mt-20 pt-16 border-t-2 border-white/30" style={{animationDelay: '0.2s'}}>
            {[
              { text: 'Proven Track Record', icon: 'performance.gif' },
              { text: '24/7 Support', icon: '24-hour-service.gif' },
              { text: 'Custom Solutions', icon: 'strategic-consulting.gif' }
            ].map((benefit, idx) => (
              <div key={idx} className="flex items-center justify-center gap-4 group hover:scale-125 hover-lift transition-all duration-500 glass-card-dark p-6 rounded-2xl border-2 border-white/20 hover:border-white/40">
                <img
                  src={getIcon(benefit.icon)}
                  alt={benefit.text}
                  className="w-8 h-8 object-contain group-hover:scale-125 transition-transform duration-500"
                />
                <span className="font-heading font-bold text-lg">{benefit.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;



