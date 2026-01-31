import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { getIcon } from '../utils/iconImports';
import { validateContactForm } from '../utils/formValidation';
import { saveFormDataToJSON } from '../utils/formStorage';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    // Validate form
    const validation = validateContactForm(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    // Log form data to console
    console.log('Contact Form Submitted:', formData);

    // Save form data to JSON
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
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          subject: '',
          message: '',
        });

        // Reset success message after 5 seconds
        setTimeout(() => setSubmitted(false), 4000);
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
    }
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-slate-50 via-white to-cyan-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-teal-700 mb-3">
            Send Us a Message
          </h2>
          <p className="text-lg text-gray-600">We're here to help. Get in touch with our team today.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <h3 className="text-3xl font-bold text-gray-900 mb-8">Get In Touch</h3>

            <div className="space-y-8">
              {/* Email */}
              <div className="flex gap-4 p-4 rounded-lg hover:bg-cyan-50 transition-colors">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-cyan-100 to-teal-100">
                    <svg className="h-6 w-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                  <a href="mailto:contact@gagellan.com" className="text-cyan-600 hover:text-cyan-700 font-medium">
                    contact@gagellan.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4 p-4 rounded-lg hover:bg-cyan-50 transition-colors">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-cyan-100 to-teal-100">
                    <svg className="h-6 w-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 00.948.684l1.498 4.493a1 1 0 00.502.756l2.048 1.024a11.04 11.04 0 01-5.693 5.92l-1.024-2.048a1 1 0 00-.756-.502l-4.493-1.498a1 1 0 00-.684-.948V5z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Phone</h4>
                  <a href="tel:+15551234567" className="text-cyan-600 hover:text-cyan-700 font-medium">
                    +1 (555) 123-4567
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex gap-4 p-4 rounded-lg hover:bg-cyan-50 transition-colors">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-cyan-100 to-teal-100">
                    <svg className="h-6 w-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Address</h4>
                  <p className="text-gray-600 leading-relaxed">
                    123 Tech Street<br />
                    Tech City, TC 12345<br />
                    United States
                  </p>
                </div>
              </div>

              {/* Response Time */}
              <div className="mt-8 p-5 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg border-l-4 border-cyan-600">
                <p className="text-sm text-gray-700">
                  <span className="font-bold text-gray-900">Response Time:</span><br />
                  We typically respond within 2 business hours.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-white rounded-2xl shadow-xl border-2 border-green-200">
                <div className="mb-4 flex justify-center">
                  <div className="p-3 bg-green-100 rounded-full">
                    <CheckCircle size={64} className="text-green-600" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">Thank You!</h3>
                <p className="text-gray-700 mb-4 text-lg">
                  Your message has been sent successfully. We'll get back to you within 2 business hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl shadow-lg border-2 border-cyan-200 p-8 sm:p-10 space-y-6"
              >

                {/* Error Alert */}
                {errors.submit && (
                  <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded">
                    <p className="text-red-700 font-medium">{errors.submit}</p>
                  </div>
                )}

                {/* Name and Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold text-gray-900 mb-2">
                      Full Name <span className="text-cyan-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border-2 rounded-lg transition-all focus:outline-none ${
                        errors.name 
                          ? 'border-red-500 focus:border-red-600 bg-red-50' 
                          : 'border-cyan-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100'
                      }`}
                      placeholder="Your name"
                    />
                    {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-gray-900 mb-2">
                      Email Address <span className="text-cyan-600">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border-2 rounded-lg transition-all focus:outline-none ${
                        errors.email 
                          ? 'border-red-500 focus:border-red-600 bg-red-50' 
                          : 'border-cyan-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100'
                      }`}
                      placeholder="your@email.com"
                    />
                    {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>

                {/* Phone and Subject */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-gray-900 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border-2 rounded-lg transition-all focus:outline-none ${
                        errors.phone 
                          ? 'border-red-500 focus:border-red-600 bg-red-50' 
                          : 'border-cyan-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100'
                      }`}
                      placeholder="+1 (555) 000-0000"
                    />
                    {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-bold text-gray-900 mb-2">
                      Subject <span className="text-cyan-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border-2 rounded-lg transition-all focus:outline-none ${
                        errors.subject 
                          ? 'border-red-500 focus:border-red-600 bg-red-50' 
                          : 'border-cyan-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100'
                      }`}
                      placeholder="How can we help?"
                    />
                    {errors.subject && <p className="text-red-600 text-xs mt-1">{errors.subject}</p>}
                  </div>
                </div>

                {/* Company */}
                <div>
                  <label htmlFor="company" className="block text-sm font-bold text-gray-900 mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 rounded-lg transition-all focus:outline-none ${
                      errors.company 
                        ? 'border-red-500 focus:border-red-600 bg-red-50' 
                        : 'border-cyan-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100'
                    }`}
                    placeholder="Your company name"
                  />
                  {errors.company && <p className="text-red-600 text-xs mt-1">{errors.company}</p>}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-gray-900 mb-2">
                    Message <span className="text-cyan-600">*</span>
                    <span className="float-right text-xs text-gray-500 font-normal">{formData.message.length}/5000</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    className={`w-full px-4 py-3 border-2 rounded-lg transition-all focus:outline-none resize-none ${
                      errors.message 
                        ? 'border-red-500 focus:border-red-600 bg-red-50' 
                        : 'border-cyan-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100'
                    }`}
                    placeholder="Tell us about your inquiry..."
                  />
                  {errors.message && <p className="text-red-600 text-xs mt-1">{errors.message}</p>}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-teal-600 text-white font-bold py-2.5 rounded-lg hover:bg-teal-700 transition-all shadow-lg hover:shadow-xl text-base flex items-center justify-center gap-2"
                >
                  <Send size={18} />
                  SEND MESSAGE
                </button>

                <p className="text-xs text-gray-500 text-center">
                  Fields marked with <span className="text-cyan-600 font-bold">*</span> are required
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;


