import React from 'react';
import { Check } from 'lucide-react';

const PricingCard = ({ plan, features, highlighted = false }) => {
  return (
    <div
      className={`rounded-3xl p-10 transition-all duration-500 border-2 hover:shadow-3xl hover:scale-110 hover:-translate-y-4 ${
        highlighted
          ? 'bg-gradient-to-br from-primary-600 to-primary-700 text-white shadow-3xl glow-gray-lg border-primary-400'
          : 'glass-card border-cyan-200/50 hover:border-cyan-300/60'
      }`}
    >
      {highlighted && (
        <div className="inline-block mb-6 px-4 py-2 bg-white/30 backdrop-blur-md rounded-full text-sm font-bold tracking-wider uppercase border border-white/50">
          Most Popular
        </div>
      )}

      <h3 className={`font-heading font-bold text-3xl mb-4 ${highlighted ? 'text-white' : 'text-black'}`}>
        {plan}
      </h3>

      <div className="flex items-baseline gap-2 mb-8">
        <span className={`text-5xl font-heading font-bold ${highlighted ? 'text-white' : 'text-primary-600'}`}>
          Custom
        </span>
        <span className={`text-lg font-medium ${highlighted ? 'text-white/80' : 'text-black'}`}>
          Pricing
        </span>
      </div>

      <ul className="space-y-4 mb-10">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-4 group">
            <Check
              size={24}
              className={`flex-shrink-0 group-hover:scale-125 transition-transform duration-500 ${highlighted ? 'text-white' : 'text-primary-600'}`}
            />
            <span className={`${highlighted ? 'text-white/95' : 'text-black'} font-medium`}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <button
        className={`w-full py-4 rounded-2xl font-heading font-bold uppercase tracking-wider transition-all duration-500 hover:scale-105 ${
          highlighted
            ? 'bg-white text-primary-600 hover:bg-gray-100 hover:shadow-2xl'
            : 'bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:shadow-2xl glow-gray-md'
        }`}
      >
        Get Started
      </button>
    </div>
  );
};

const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      features: ['Basic IT Support', 'Email Support', 'Monthly Reporting', 'Standard SLA'],
    },
    {
      name: 'Professional',
      features: [
        'Advanced IT Solutions',
        'Priority Support',
        'Custom Reporting',
        '99.5% SLA',
        'Dedicated Account Manager',
      ],
      highlighted: true,
    },
    {
      name: 'Enterprise',
      features: [
        'Full-Stack Solutions',
        '24/7 Support',
        'Custom Analytics',
        '99.9% SLA',
        'Dedicated Team',
        'Consultation Services',
      ],
    },
  ];

  return (
    <section className="section-py bg-gradient-to-b from-gray-50 via-white to-gray-50">
      <div className="container-max">
        <div className="section-header">
          <h2 className="section-title">Pricing Plans</h2>
          <p className="section-subtitle">
            Flexible solutions tailored to your business needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {plans.map((plan, index) => (
            <div key={index} className="animate-entry" style={{animationDelay: `${index * 0.15}s`}}>
              <PricingCard plan={plan.name} features={plan.features} highlighted={plan.highlighted} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;



