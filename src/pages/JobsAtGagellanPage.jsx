import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Briefcase, Users, Award, AlertCircle } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import teamGif from '../assets/team.gif';
import growthGif from '../assets/growth.gif';
import performanceGif from '../assets/performance.gif';
import { saveFormDataToJSON } from '../utils/formStorage';

const JobsAtGagellanPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    expertise: '',
    experience: '',
    currentOrganization: '',
    country: '',
    resume: null
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  
  const handleInputChange = (e) => {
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

  const handleFileChange = (e) => {
    setFormData(prev => ({
      ...prev,
      resume: e.target.files[0]
    }));
    // Clear file error when user selects a file
    if (errors.resume) {
      setErrors(prev => ({
        ...prev,
        resume: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setError(null);
    setIsLoading(true);

    // Validation
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.expertise) newErrors.expertise = 'Please select your expertise';
    if (!formData.experience) newErrors.experience = 'Please select your experience level';
    if (!formData.currentOrganization.trim()) newErrors.currentOrganization = 'Organization is required';
    if (!formData.country.trim()) newErrors.country = 'Country is required';
    if (!formData.resume) newErrors.resume = 'Please upload your resume';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    // Log form data to console
    console.log('Career Application Submitted:', formData);

    // Save form data to localStorage
    saveFormDataToJSON('job_application', formData);

    try {
      // Create FormData for multipart submission with file
      const formDataToSend = new FormData();
      formDataToSend.append('name', `${formData.firstName} ${formData.lastName}`);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('phone', formData.phone);
      formDataToSend.append('jobTitle', formData.expertise);
      formDataToSend.append('experience', formData.experience);
      formDataToSend.append('currentOrganization', formData.currentOrganization);
      formDataToSend.append('country', formData.country);
      formDataToSend.append('resume', formData.resume.name); // Send resume filename
      formDataToSend.append('attachment', formData.resume); // Attach the actual file

      // Send to backend API
      const response = await fetch(
        `${process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000'}/api/careers`,
        {
          method: 'POST',
          body: formDataToSend,
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        // Show success message and reset form
        setSubmitted(true);
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          expertise: '',
          experience: '',
          currentOrganization: '',
          country: '',
          resume: null
        });

        // Reset success message after 5 seconds
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        setError(result.message || 'Failed to submit application. Please try again.');
      }
    } catch (error) {
      console.error('Error sending career application:', error);
      setError('Error submitting application. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  const whyJoinReasons = [
    {
      icon: Briefcase,
      title: 'Career Growth',
      description: 'Work on cutting-edge projects with exposure to emerging technologies and innovative solutions',
      gif: growthGif
    },
    {
      icon: Users,
      title: 'Collaborative Culture',
      description: 'Be part of a diverse, talented team that values collaboration and mutual growth',
      gif: teamGif
    },
    {
      icon: Award,
      title: 'Excellence & Innovation',
      description: 'Join leaders in capital market solutions with recognition for outstanding contributions',
      gif: performanceGif
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageBanner 
        title="Jobs @ Gagellan" 
        subtitle="Explore career opportunities and be part of our mission to revolutionize capital market solutions."
      />

      {/* Why Join Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-cyan-900 mb-4">
              Why Join <span className="bg-gradient-to-r from-cyan-600 to-cyan-700 bg-clip-text text-transparent">Gagellan</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-cyan-700/70 max-w-2xl mx-auto">Discover the opportunities waiting for you</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {whyJoinReasons.map((reason, idx) => {
              return (
                <div
                  key={idx}
                  className="group relative"
                  style={{ animation: `fadeInUp 0.6s ease-out ${idx * 0.15}s both` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative bg-white/10 backdrop-blur-xl rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-3 border border-white/30 hover:border-white/50 hover:bg-white/20 p-8">
                    <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform overflow-hidden">
                      <img src={reason.gif} alt={reason.title} className="w-full h-full object-contain" />
                    </div>
                    <h3 className="text-xl font-bold text-cyan-900 mb-3 group-hover:text-cyan-600 transition-colors">{reason.title}</h3>
                    <p className="text-cyan-700/70 leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-cyan-50/20 to-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-cyan-900 mb-4">
              Ready to Apply?
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-cyan-700/70 max-w-2xl mx-auto">Submit your application and let's start the conversation</p>
          </div>

          <div className="bg-gradient-to-br from-white to-cyan-50 rounded-3xl shadow-2xl border-2 border-cyan-200 p-8 md:p-12">
            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle className="mx-auto text-green-500 mb-6" size={64} />
                <h3 className="text-2xl font-bold text-cyan-900 mb-2">Application Submitted!</h3>
                <p className="text-cyan-700/70 text-lg">Thank you for your interest. We'll review your application and contact you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {error && (
                  <div className="p-4 md:p-6 bg-red-50 border-2 border-red-200 rounded-xl flex items-start gap-3">
                    <AlertCircle className="text-red-600 flex-shrink-0 mt-1" size={24} />
                    <div>
                      <p className="font-semibold text-red-800">Error</p>
                      <p className="text-red-700 text-sm">{error}</p>
                    </div>
                  </div>
                )}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-cyan-900 mb-2">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-lg border-2 focus:border-cyan-600 focus:outline-none bg-white/50 backdrop-blur-sm text-cyan-900 placeholder-cyan-400 transition-all duration-300 hover:bg-white/70 focus:bg-white ${
                        errors.firstName ? 'border-red-500 bg-red-50' : 'border-cyan-200'
                      }`}
                      placeholder="Your first name"
                    />
                    {errors.firstName && <p className="text-red-600 text-xs mt-1">{errors.firstName}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-cyan-900 mb-2">Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-lg border-2 focus:border-cyan-600 focus:outline-none bg-white/50 backdrop-blur-sm text-cyan-900 placeholder-cyan-400 transition-all duration-300 hover:bg-white/70 focus:bg-white ${
                        errors.lastName ? 'border-red-500 bg-red-50' : 'border-cyan-200'
                      }`}
                      placeholder="Your last name"
                    />
                    {errors.lastName && <p className="text-red-600 text-xs mt-1">{errors.lastName}</p>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-cyan-900 mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-lg border-2 focus:border-cyan-600 focus:outline-none bg-white/50 backdrop-blur-sm text-cyan-900 placeholder-cyan-400 transition-all duration-300 hover:bg-white/70 focus:bg-white ${
                        errors.email ? 'border-red-500 bg-red-50' : 'border-cyan-200'
                      }`}
                      placeholder="your.email@example.com"
                    />
                    {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-cyan-900 mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-lg border-2 focus:border-cyan-600 focus:outline-none bg-white/50 backdrop-blur-sm text-cyan-900 placeholder-cyan-400 transition-all duration-300 hover:bg-white/70 focus:bg-white ${
                        errors.phone ? 'border-red-500 bg-red-50' : 'border-cyan-200'
                      }`}
                      placeholder="+1 (555) 000-0000"
                    />
                    {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-cyan-900 mb-2">Area of Expertise *</label>
                  <select
                    name="expertise"
                    value={formData.expertise}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:border-cyan-600 focus:outline-none bg-white/50 backdrop-blur-sm text-cyan-900 transition-all duration-300 hover:bg-white/70 focus:bg-white ${
                      errors.expertise ? 'border-red-500 bg-red-50' : 'border-cyan-200'
                    }`}
                  >
                    <option value="">Select your expertise</option>
                    <option value="software-development">Software Development</option>
                    <option value="data-science">Data Science</option>
                    <option value="devops">DevOps</option>
                    <option value="cloud-solutions">Cloud Solutions</option>
                    <option value="blockchain">Blockchain</option>
                    <option value="ai-ml">AI/ML</option>
                    <option value="banking">Banking Solutions</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.expertise && <p className="text-red-600 text-xs mt-1">{errors.expertise}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-cyan-900 mb-2">Years of Experience *</label>
                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:border-cyan-600 focus:outline-none bg-white/50 backdrop-blur-sm text-cyan-900 transition-all duration-300 hover:bg-white/70 focus:bg-white ${
                      errors.experience ? 'border-red-500 bg-red-50' : 'border-cyan-200'
                    }`}
                  >
                    <option value="">Select experience level</option>
                    <option value="0-2">0-2 years</option>
                    <option value="2-5">2-5 years</option>
                    <option value="5-10">5-10 years</option>
                    <option value="10+">10+ years</option>
                  </select>
                  {errors.experience && <p className="text-red-600 text-xs mt-1">{errors.experience}</p>}
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-cyan-900 mb-2">Current Organization *</label>
                    <input
                      type="text"
                      name="currentOrganization"
                      value={formData.currentOrganization}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-lg border-2 focus:border-cyan-600 focus:outline-none bg-white/50 backdrop-blur-sm text-cyan-900 placeholder-cyan-400 transition-all duration-300 hover:bg-white/70 focus:bg-white ${
                        errors.currentOrganization ? 'border-red-500 bg-red-50' : 'border-cyan-200'
                      }`}
                      placeholder="Your current organization"
                    />
                    {errors.currentOrganization && <p className="text-red-600 text-xs mt-1">{errors.currentOrganization}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-cyan-900 mb-2">Country *</label>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-lg border-2 focus:border-cyan-600 focus:outline-none bg-white/50 backdrop-blur-sm text-cyan-900 placeholder-cyan-400 transition-all duration-300 hover:bg-white/70 focus:bg-white ${
                        errors.country ? 'border-red-500 bg-red-50' : 'border-cyan-200'
                      }`}
                      placeholder="Your country"
                    />
                    {errors.country && <p className="text-red-600 text-xs mt-1">{errors.country}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-cyan-900 mb-2">Upload Resume *</label>
                  <input
                    type="file"
                    name="resume"
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx"
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:border-cyan-600 focus:outline-none bg-white/50 backdrop-blur-sm text-cyan-900 file:mr-4 file:px-3 file:py-2 file:rounded-lg file:border-0 file:cursor-pointer hover:file:bg-cyan-700 transition-all duration-300 ${
                      errors.resume ? 'border-red-500 bg-red-50 file:bg-red-600' : 'border-cyan-200 file:bg-cyan-600'
                    }`}
                  />
                  {errors.resume && <p className="text-red-600 text-xs mt-1">{errors.resume}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 transform focus:outline-none focus:ring-2 focus:ring-cyan-600 focus:ring-offset-2 ${
                    isLoading 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-cyan-600 to-cyan-700 text-white hover:shadow-2xl hover:scale-105'
                  }`}
                >
                  {isLoading ? (
                    <>
                      <span className="inline-block animate-spin mr-2">⏳</span>
                      Submitting...
                    </>
                  ) : (
                    'Submit Application'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Related Pages Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-cyan-50/30 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-cyan-900 mb-4">
              Learn More About <span className="bg-gradient-to-r from-cyan-600 to-cyan-700 bg-clip-text text-transparent">Us</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Work Culture', link: '/careers/work-culture' },
              { title: 'Flexible Work', link: '/careers/flexible-work' },
              { title: 'Career Development', link: '/careers' }
            ].map((item, idx) => (
              <Link
                key={idx}
                to={item.link}
                className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-lg border border-white/30 hover:border-white/50 hover:bg-white/20 p-8 text-center transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl group"
              >
                <h3 className="text-xl font-bold text-cyan-900 group-hover:text-cyan-600 transition-colors">{item.title}</h3>
                <p className="text-cyan-700/70 mt-2">Explore more</p>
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
  );
};

export default JobsAtGagellanPage;
