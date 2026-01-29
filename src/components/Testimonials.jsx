import React from 'react';
import { Star, Quote } from 'lucide-react';
import { getIcon } from '../utils/iconImports';

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="glass-card hover:shadow-3xl hover:scale-110 transition-all duration-500 flex flex-col h-full group relative overflow-hidden rounded-3xl border-2 border-cyan-200/50 hover:border-cyan-300/60 hover:-translate-y-4 glow-gray-lg p-8">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary-200 to-transparent opacity-0 group-hover:opacity-100 rounded-full -mr-20 -mt-20 transition-opacity duration-500" />

      {/* Quote Icon */}
      <Quote size={40} className="text-primary-400 mb-6 group-hover:text-primary-600 transition-colors duration-500 relative z-10 hover-rotate-scale" />

      {/* Rating */}
      <div className="flex gap-1 mb-6 relative z-10">
        {[...Array(testimonial.rating || 5)].map((_, i) => (
          <Star key={i} size={18} className="text-yellow-400 hover:scale-125 transition-transform duration-300" fill="currentColor" />
        ))}
      </div>

      {/* Content */}
      <p className="text-black font-medium mb-8 flex-grow italic text-sm leading-relaxed relative z-10">
        "{testimonial.content}"
      </p>

      {/* Divider */}
      <div className="divider my-6 relative z-10" />

      {/* Author */}
      <div className="flex items-center gap-4 relative z-10 group/author">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-16 h-16 rounded-full object-cover border-2 border-primary-300 group-hover/author:border-primary-500 transition-all duration-500 hover-scale-and-lift"
        />
        <div>
          <p className="font-bold text-black text-sm">{testimonial.name}</p>
          <p className="text-black text-xs">{testimonial.title}</p>
          <p className="text-primary-600 text-xs font-semibold mt-1">{testimonial.company}</p>
        </div>
      </div>
    </div>
  );
};

const Testimonials = ({ testimonials = [] }) => {
  return (
    <section className="section-padding bg-gradient-to-b from-white via-gray-50 to-white">
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-24 animate-fade-in">
          <div className="badge-primary mb-8 justify-center inline-block mx-auto">
            <span className="text-primary-700">💬 Success Stories</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-black mb-8">Client Testimonials</h2>
          <p className="text-black text-lg max-w-2xl mx-auto font-medium">
            Hear from our satisfied clients about their transformative experience working with us
          </p>
          <div className="divider mx-auto w-32 mt-8"></div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {testimonials.map((testimonial, index) => (
            <div key={testimonial.id} className="animate-entry" style={{animationDelay: `${index * 0.1}s`}}>
              <TestimonialCard testimonial={testimonial} />
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 pt-20 border-t-2 border-cyan-200 grid md:grid-cols-3 gap-8 animate-fade-in" style={{animationDelay: '0.2s'}}>
          <div className="text-center group glass-card hover:shadow-3xl transition-all duration-500 p-8 rounded-3xl hover:scale-110 hover:-translate-y-4 glow-gray-lg border-2 border-cyan-200/50">
            <img
              src={getIcon('experience.gif')}
              alt="Rating"
              className="w-12 h-12 object-contain mx-auto mb-4 group-hover:scale-125 transition-transform duration-500"
            />
            <p className="text-5xl font-heading font-bold text-primary-600 group-hover:text-primary-700 transition-colors duration-500 mb-3">4.9/5</p>
            <p className="text-black font-semibold">Average Rating</p>
          </div>
          <div className="text-center group glass-card hover:shadow-3xl transition-all duration-500 p-8 rounded-3xl hover:scale-110 hover:-translate-y-4 glow-gray-lg border-2 border-cyan-200/50">
            <img
              src={getIcon('team.gif')}
              alt="Happy Clients"
              className="w-12 h-12 object-contain mx-auto mb-4 group-hover:scale-125 transition-transform duration-500"
            />
            <p className="text-5xl font-heading font-bold text-primary-600 group-hover:text-primary-700 transition-colors duration-500 mb-3">200+</p>
            <p className="text-black font-semibold">Happy Clients</p>
          </div>
          <div className="text-center group glass-card hover:shadow-3xl transition-all duration-500 p-8 rounded-3xl hover:scale-110 hover:-translate-y-4 glow-gray-lg border-2 border-cyan-200/50">
            <img
              src={getIcon('performance.gif')}
              alt="Satisfaction Rate"
              className="w-12 h-12 object-contain mx-auto mb-4 group-hover:scale-125 transition-transform duration-500"
            />
            <p className="text-5xl font-heading font-bold text-primary-600 group-hover:text-primary-700 transition-colors duration-500 mb-3">98%</p>
            <p className="text-black font-semibold">Satisfaction Rate</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;



