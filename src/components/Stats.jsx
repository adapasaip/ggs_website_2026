import React from 'react';
import { TrendingUp, Target, Users, Zap } from 'lucide-react';
import { getIcon } from '../utils/iconImports';

const StatCard = ({ stat, index }) => {
  const iconFiles = ['growth.gif', 'performance.gif', 'team.gif', 'thunder.gif'];
  const selectedIcon = iconFiles[index] || 'growth.gif';

  return (
    <div className="group card-modern hover:shadow-elegant hover:scale-110 transition-all duration-300 p-8 flex flex-col items-center text-center h-full">
      {/* Icon Background */}
      <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-gradient-to-br group-hover:from-blue-200 group-hover:to-blue-100 transition-all duration-300">
        <img
          src={getIcon(selectedIcon)}
          alt={stat.label}
          className="w-12 h-12 object-contain group-hover:scale-125 transition-transform duration-500"
        />
      </div>
      
      {/* Value */}
      <div className="text-5xl font-heading font-bold text-cyan-800 group-hover:text-cyan-900 mb-3 transition-colors">
        {stat.value}
      </div>

      {/* Label */}
      <p className="text-black font-bold text-lg group-hover:text-black transition-colors">
        {stat.label}
      </p>

      {/* Description */}
      {stat.description && (
        <p className="text-black text-sm mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {stat.description}
        </p>
      )}
    </div>
  );
};

const Stats = ({ stats = [] }) => {
  const defaultStats = stats.length > 0 ? stats : [
    { value: '20+', label: 'Years', description: 'Of Industry Experience' },
    { value: '500+', label: 'Projects', description: 'Successfully Delivered' },
    { value: '200+', label: 'Clients', description: 'Active Partnerships' },
    { value: '98%', label: 'Satisfaction', description: 'Client Satisfaction Rate' },
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-white to-white">
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="badge-modern mb-4 justify-center">
            <span className="text-cyan-900 font-bold">📊 By The Numbers</span>
          </div>
          <h2 className="heading-2 mb-4">Our Track Record</h2>
          <p className="text-black text-lg max-w-2xl mx-auto">
            Proven excellence and consistent success across diverse industries and projects
          </p>
          <div className="divider mx-auto w-16 mt-6"></div>
        </div>

        {/* Stats Grid */}
        <div className="grid-responsive">
          {defaultStats.map((stat, index) => (
            <StatCard 
              key={index} 
              stat={stat} 
              index={index}
              icon={[TrendingUp, Target, Users, Zap][index] || TrendingUp}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;



