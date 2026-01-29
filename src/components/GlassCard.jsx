import React from 'react';

export const GlassCard = ({ children, className = '' }) => {
  return (
    <div className={`group glass-card rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 hover:-translate-y-3 border-2 border-cyan-200/50 hover:border-cyan-300/60 ${className}`}>
      {children}
    </div>
  );
};

