import React, { useState, useEffect } from 'react';
import { Users, CheckCircle, Award, Zap } from 'lucide-react';

const StatCounter = ({ end, label, icon: Icon, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start > end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, duration]);

  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-4">
        <Icon size={32} className="text-cyan-600" />
      </div>
      <div className="text-5xl md:text-6xl font-heading font-bold text-cyan-600 mb-2">
        {count}
        {end === 98 ? '%' : end > 50 ? '+' : ''}
      </div>
      <p className="text-lg text-black/70 font-semibold">{label}</p>
    </div>
  );
};

const StatsSection = () => {
  const stats = [
    { end: 20, label: 'Years of Excellence', icon: Award },
    { end: 200, label: 'Happy Clients', icon: Users },
    { end: 500, label: 'Projects Delivered', icon: CheckCircle },
    { end: 98, label: 'Client Satisfaction', icon: Zap }
  ];

  return (
    <section className="py-28 bg-gradient-to-r from-gray-600 to-cyan-700 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
            Trusted by Industry Leaders
          </h2>
          <p className="text-xl text-cyan-100 max-w-2xl mx-auto">
            Proven track record of delivering exceptional results and driving real business value
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-white">
              <StatCounter
                end={stat.end}
                label={stat.label}
                icon={stat.icon}
                duration={2500}
              />
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-cyan-400 opacity-30 my-16"></div>

        {/* Bottom CTA */}
        <div className="text-center">
          <p className="text-cyan-100 text-lg mb-8">
            Ready to join hundreds of companies transforming their business?
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-4 bg-white text-cyan-600 font-heading font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all uppercase"
          >
            Start Your Transformation
          </a>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;

