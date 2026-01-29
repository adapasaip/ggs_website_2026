import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const TestimonialsSection = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const testimonials = [
    {
      name: 'John Anderson',
      role: 'CTO, Tech Innovation Inc',
      company: 'Tech Innovation Inc',
      content: 'Gagellan transformed our entire cloud infrastructure. Their team\'s expertise and dedication resulted in 40% cost reduction and improved performance across all systems.',
      rating: 5,
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'
    },
    {
      name: 'Sarah Mitchell',
      role: 'CEO, Global Finance Corp',
      company: 'Global Finance Corp',
      content: 'Working with Gagellan on our digital transformation was seamless. They delivered on time, within budget, and exceeded our expectations in every aspect.',
      rating: 5,
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
    },
    {
      name: 'Michael Chen',
      role: 'Director of Operations, Enterprise Solutions',
      company: 'Enterprise Solutions',
      content: 'Their AI and machine learning solutions gave us competitive advantage. The team\'s professionalism and technical depth are unmatched in the industry.',
      rating: 5,
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael'
    },
    {
      name: 'Emily Rodriguez',
      role: 'VP Product, Digital Ventures',
      company: 'Digital Ventures',
      content: 'Outstanding support and exceptional results. Gagellan\'s consulting services helped us streamline operations and increase productivity by 35%.',
      rating: 5,
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily'
    },
  ];

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-28 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-sm font-semibold text-cyan-600 uppercase tracking-wide">CLIENT SUCCESS</span>
          <h2 className="mt-4 text-5xl md:text-6xl font-heading font-bold text-black mb-6">What Our Clients Say</h2>
          <p className="text-xl text-black/70 max-w-3xl mx-auto">Trusted by industry leaders who have experienced transformative results</p>
        </div>

        <div className="relative">
          {/* Carousel Container */}
          <div className="overflow-hidden">
            <div className="flex transition-transform duration-500 ease-out" style={{transform: `translateX(-${activeSlide * 100}%)`}}>
              {testimonials.map((testimonial, idx) => (
                <div key={idx} className="w-full flex-shrink-0 px-4">
                  <div className="bg-white rounded-2xl p-10 border-2 border-cyan-100 shadow-lg">
                    {/* Rating */}
                    <div className="flex gap-1 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-xl text-black/80 leading-relaxed mb-8 italic">"{testimonial.content}"</p>

                    {/* Client Info */}
                    <div className="flex items-center gap-4 pt-8 border-t-2 border-cyan-100">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full"
                      />
                      <div>
                        <p className="font-heading font-bold text-black text-lg">{testimonial.name}</p>
                        <p className="text-cyan-600 font-semibold">{testimonial.role}</p>
                        <p className="text-black/60 text-sm">{testimonial.company}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-12">
            <button
              onClick={prevSlide}
              className="p-3 rounded-full bg-gradient-to-r from-gray-600 to-cyan-700 text-white hover:shadow-lg transition-all hover:scale-110"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextSlide}
              className="p-3 rounded-full bg-gradient-to-r from-gray-600 to-cyan-700 text-white hover:shadow-lg transition-all hover:scale-110"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  idx === activeSlide
                    ? 'bg-cyan-600 w-8'
                    : 'bg-cyan-200 hover:bg-cyan-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

