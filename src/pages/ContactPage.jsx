import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, Globe, ArrowRight, AlertCircle } from 'lucide-react';
import SEOHelmet from '../components/SEOHelmet';
import { seoConfig } from '../config/seoConfig';
import PageBanner from '../components/PageBanner';
import contactBannerImg from '../assets/headerbanners/contact no bg.png';
import mailGif from '../assets/email.gif';
import phoneGif from '../assets/telephone.gif';
import chatGif from '../assets/live-chat.gif';
import buildingGif from '../assets/building.gif';
import rocketGif from '../assets/rocket.gif'; 
import talentGif from '../assets/talent.gif';
import performanceGif from '../assets/performance.gif';
import businessHoursGif from '../assets/24-hour-service.gif';
import globalPresenceGif from '../assets/global-solution.gif';
import { saveFormDataToJSON } from '../utils/formStorage';

const ContactPage = () => {
  const pageSEO = seoConfig.pages.contact;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',  
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setIsLoading(true);

    // Validation
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    // Log form data to console
    console.log('Contact Form Submitted:', formData);

    // Save form data to localStorage
    saveFormDataToJSON('contact', formData);

    try {
      // Send to backend API
      const response = await fetch(
        `${process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000'}/api/contact`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        // Show success message and reset form
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });

        // Reset success message after 5 seconds
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        setErrors({
          submit: result.message || 'Failed to send message. Please try again.',
        });
      }
    } catch (error) {
      console.error('Error sending contact form:', error);
      setErrors({
        submit: 'Error sending message. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const contactMethods = [
    {
      gif: mailGif,
      title: 'Email Us',
      description: 'Get a response within 24 hours',
      contact: 'sales@gagellan.com',
      link: 'mailto:sales@gagellan.com'
    },
    {
      gif: phoneGif,
      title: 'Call Us',
      description: 'Available during business hours',
      contact: '+91-40-48501533 / +91-7093125624',
      link: 'tel:+914048501533'
    },
    {
      gif: chatGif,
      title: 'Live Chat',
      description: 'Chat with our support team',
      contact: 'www.gagellan.com',
      link: '#'
    }
  ];

  const offices = [
    {
      city: 'Hyderabad',
      company: 'Gagellan Global Solutions',
      address: 'Plot 17 & 18, Flat No: 202, Sai Lakshmi Residency, Lakeview Colony, Pragathi Nagar, Kukatpally, Hyderabad - 500090',
      phone: ['+91-40-48501533', '+91-7093125624'],
      email: 'sales@gagellan.com',
      gif: buildingGif
    },
    {
      city: 'Gandhinagar',
      company: 'Gagellan Global Solutions',
      address: 'Block-B, Flat-704, Suraj Residency, Near Bhoomi Park, Vavol, Gandhinagar - 382016',
      phone: ['+91-7093125624'],
      email: 'sales@gagellan.com',
      gif: buildingGif
    },
    {
      city: 'Chennai',
      company: 'Gagellan Global Solutions',
      address: 'T1, Narangi Flats, Govindan Road, West Mambalam, Chennai – 600033',
      phone: ['+91-7093125624'],
      email: 'sales@gagellan.com',
      gif: buildingGif
    }
  ];

  return (
    <>
      <SEOHelmet
        title={pageSEO.title}
        description={pageSEO.description}
        keywords={pageSEO.keywords}
        canonical={pageSEO.canonical}
        ogImage={pageSEO.image}
        ogType={pageSEO.type}
      />
      <div className="min-h-screen bg-white">
      <PageBanner 
        title="Let's Connect" 
        subtitle="Have a question or project in mind? We'd love to hear from you. Get in touch with our team today."
        bannerImage={contactBannerImg}
      />

      {/* Quick Contact Methods */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-cyan-900 mb-4">
              Multiple Ways to <span className="bg-gradient-to-r from-cyan-600 to-cyan-700 bg-clip-text text-transparent">Reach Us</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-cyan-700/70 max-w-2xl mx-auto">Choose the method that works best for you</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {contactMethods.map((method, idx) => {
              return (
                <a
                  key={idx}
                  href={method.link}
                  className="group relative"
                  style={{ animation: `fadeInUp 0.6s ease-out ${idx * 0.15}s both` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative bg-white/10 backdrop-blur-xl rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-3 border border-white/30 hover:border-white/50 hover:bg-white/20 p-6 sm:p-8 text-center">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center flex-shrink-0 mx-auto mb-5 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300">
                      <img src={method.gif} alt={method.title} className="w-full h-full object-contain" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-cyan-900 mb-2 group-hover:text-cyan-600 transition-colors">{method.title}</h3>
                    <p className="text-xs sm:text-sm text-cyan-700/70 mb-4">{method.description}</p>
                    <p className="font-bold text-cyan-600 text-sm sm:text-base group-hover:text-cyan-700 transition-colors">{method.contact}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-white to-cyan-50 rounded-3xl shadow-2xl border-2 border-cyan-200 p-8 sm:p-12 hover:shadow-3xl transition-all duration-300" style={{ animation: 'fadeInUp 0.8s ease-out' }}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-2 h-8 bg-gradient-to-b from-cyan-600 to-cyan-700 rounded-full"></div>
                  <h2 className="text-3xl sm:text-4xl font-black text-cyan-900">Send Us a Message</h2>
                </div>
                <p className="text-cyan-700/70 mb-8 text-base">We're here to help. Get in touch with our team today.</p>

                {submitted && (
                  <div className="mb-8 p-4 sm:p-6 bg-green-50 border-2 border-green-200 rounded-xl flex items-start gap-3 animate-pulse">
                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={24} />
                    <div>
                      <p className="font-semibold text-green-800">Thank you for reaching out!</p>
                      <p className="text-green-700 text-sm">We'll get back to you within 24 hours.</p>
                    </div>
                  </div>
                )}

                {errors.submit && (
                  <div className="mb-8 p-4 sm:p-6 bg-red-50 border-2 border-red-200 rounded-xl flex items-start gap-3">
                    <AlertCircle className="text-red-600 flex-shrink-0 mt-1" size={24} />
                    <div>
                      <p className="font-semibold text-red-800">Error</p>
                      <p className="text-red-700 text-sm">{errors.submit}</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="group">
                      <label className="block text-sm font-bold text-cyan-900 mb-3 flex items-center gap-2">Full Name <span className="text-red-500">*</span></label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-5 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all placeholder:text-cyan-700/40 hover:border-cyan-300 bg-white/80 text-cyan-900 ${
                          errors.name ? 'border-red-500 bg-red-50' : 'border-cyan-200'
                        }`}
                        placeholder="Your name"
                      />
                      {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
                    </div>

                    <div className="group">
                      <label className="block text-sm font-bold text-cyan-900 mb-3 flex items-center gap-2">Email <span className="text-red-500">*</span></label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-5 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all placeholder:text-cyan-700/40 hover:border-cyan-300 bg-white/80 text-cyan-900 ${
                          errors.email ? 'border-red-500 bg-red-50' : 'border-cyan-200'
                        }`}
                        placeholder="your@email.com"
                      />
                      {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="group">
                      <label className="block text-sm font-bold text-cyan-900 mb-3">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`w-full px-5 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all placeholder:text-cyan-700/40 hover:border-cyan-300 bg-white/80 text-cyan-900 ${
                          errors.phone ? 'border-red-500 bg-red-50' : 'border-cyan-200'
                        }`}
                        placeholder="+1 (555) 000-0000"
                      />
                      {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone}</p>}
                    </div>

                    <div className="group">
                      <label className="block text-sm font-bold text-black mb-3 flex items-center gap-2">Subject <span className="text-red-500">*</span></label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className={`w-full px-5 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all placeholder:text-black/40 hover:border-cyan-300 bg-white/80 text-black ${
                          errors.subject ? 'border-red-500 bg-red-50' : 'border-cyan-200'
                        }`}
                        placeholder="How can we help?"
                      />
                      {errors.subject && <p className="text-red-600 text-xs mt-1">{errors.subject}</p>}
                    </div>
                  </div>

                  <div className="group">
                    <label className="block text-sm font-bold text-black mb-3 flex items-center gap-2">Message <span className="text-red-500">*</span></label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="6"
                      className={`w-full px-5 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all resize-none placeholder:text-black/40 hover:border-cyan-300 ${
                        errors.message ? 'border-red-500 bg-red-50' : 'border-cyan-200 bg-white'
                      } text-black`}
                      placeholder="Tell us about your project..."
                    ></textarea>
                    {errors.message && <p className="text-red-600 text-xs mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full group font-bold py-4 rounded-full hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3 text-base sm:text-lg uppercase ${
                      isLoading 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-cyan-400 hover:bg-cyan-500 text-white'
                    }`}
                  >
                    {isLoading ? (
                      <>
                        <span className="animate-spin inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full"></span>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message <Send size={20} className="group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Info Sidebar */}
            <div className="space-y-6"  style={{ animation: 'fadeInUp 0.8s ease-out 0.2s both' }}>
              {/* Business Hours */}
              <div className="bg-white rounded-xl shadow-lg border-2 border-cyan-200 p-8 hover:shadow-xl transition-all">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 flex items-center justify-center flex-shrink-0">
                    <img src={businessHoursGif} alt="Business Hours" className="w-full h-full object-contain" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-black">Business Hours</h3>
                </div>
                <div className="space-y-3 text-sm text-black/80">
                  <p><span className="font-semibold text-black">Mon - Fri:</span> 9:00 AM - 6:00 PM IST</p>
                  <p><span className="font-semibold text-black">Saturday:</span> 10:00 AM - 6:00 PM IST</p>
                  <p><span className="font-semibold text-black">Sunday:</span> Closed</p>
                </div>
              </div>

              {/* Global Presence */}
              <div className="bg-white rounded-xl shadow-lg border-2 border-cyan-200 p-8 hover:shadow-xl transition-all">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 flex items-center justify-center flex-shrink-0">
                    <img src={globalPresenceGif} alt="Global Presence" className="w-full h-full object-contain" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-black">Global Presence</h3>
                </div>
                <p className="text-black/80 mb-4">Operating across 3 major cities with international reach</p>
                <Link to="/careers" className="inline-flex items-center gap-2 text-cyan-600 font-semibold hover:text-cyan-700 transition-all group">
                  Join our team <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Our Locations</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Visit us at any of our global offices
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {offices.map((office, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border-2 border-cyan-200"
              >
                <div className="p-8 border-b-2 border-cyan-200 text-center bg-gradient-to-r from-cyan-50 to-gray-50">
                  <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <img src={office.gif} alt={office.city} className="w-full h-full object-contain" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-black mb-2">{office.city}</h3>
                  <p className="text-cyan-600 font-semibold text-sm">{office.company}</p>
                </div>

                <div className="p-8 space-y-6">
                  <div className="flex gap-3 items-start">
                    <MapPin className="text-cyan-600 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <p className="text-sm text-black/70 font-semibold mb-1">Address</p>
                      <p className="text-black/80 text-sm leading-relaxed">{office.address}</p>
                    </div>
                  </div>

                  <div className="flex gap-3 items-start">
                    <Phone className="text-cyan-600 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <p className="text-sm text-black/70 font-semibold mb-1">Phone</p>
                      {office.phone.map((num, idx) => (
                        <a
                          key={idx}
                          href={`tel:${num}`}
                          className="text-black/80 text-sm block hover:text-cyan-600 transition-colors"
                        >
                          {num}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 items-start">
                    <Mail className="text-cyan-600 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <p className="text-sm text-black/70 font-semibold mb-1">Email</p>
                      <a
                        href={`mailto:${office.email}`}
                        className="text-black/80 text-sm hover:text-cyan-600 transition-colors"
                      >
                        {office.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Us Map Section */}
<section className="py-20 bg-gradient-to-b from-gray-900 to-gray-800">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <h2 className="text-4xl font-bold mb-12 text-white flex items-center gap-3">
      <span className="w-1 h-10 bg-gradient-to-b from-cyan-500 to-cyan-600 rounded"></span>
      Visit Us
    </h2>

    {/* Single Combined Map */}
    <div className="relative overflow-hidden rounded-2xl border border-cyan-600/30">
      {/* Fade Gradient Overlay - Bottom */}

      <div className="absolute top-[48px] left-0 w-full h-[26px] bg-[#2f3437] z-10"></div>

      {/* MAP */}
      <iframe
        title="Gagellan Offices Map"
        src="https://www.google.com/maps/d/embed?mid=1xBOLM-agPuKRrkk4N_iqlm1WMSx5Slg&ehbc=2E312F"
        className="w-full h-[450px]"
        loading="lazy"
        style={{ border: 0 }}
      ></iframe>

    </div>



   

    

  </div>
</section>




      {/* Related Pages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-black mb-12 text-center font-heading">Explore More</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Our Services', link: '/services', gif: rocketGif },
              { title: 'Careers', link: '/careers', gif: talentGif },
              { title: 'About Us', link: '/about', gif: performanceGif }
            ].map((item, idx) => (
              <Link
                key={idx}
                to={item.link}
                className="bg-white rounded-2xl p-8 border-2 border-cyan-200 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 text-center group"
              >
                <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300">
                  <img src={item.gif} alt={item.title} className="w-full h-full object-contain" />
                </div>
                <h4 className="text-xl font-heading font-bold text-black group-hover:text-cyan-600 transition-colors">
                  {item.title}
                </h4>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      </div>
    </>
  );
};

export default ContactPage;








