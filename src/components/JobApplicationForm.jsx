import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { validateJobApplicationForm } from '../utils/formValidation';
import { saveFormDataToJSON } from '../utils/formStorage';

const JobApplicationForm = ({ jobTitle = 'Application' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    jobTitle: jobTitle,
    experience: '',
    resume: '',
    coverLetter: '',
  });
  const [file, setFile] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  console.log("✅ JobApplicationForm rendered");


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!allowedTypes.includes(selectedFile.type)) {
        setErrors({ ...errors, file: 'Only PDF and Word documents are allowed' });
        setFile(null);
      } else if (selectedFile.size > 10 * 1024 * 1024) {
        setErrors({ ...errors, file: 'File size must be less than 10MB' });
        setFile(null);
      } else {
        setFile(selectedFile);
        setErrors({ ...errors, file: '' });
      }
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('handleSubmit fired', formData, file);
    setErrors({});
    setSubmitting(true);

    // Validate form
    const validation = validateJobApplicationForm(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitting(false);
      return;
    }

    // Save form data to JSON
    saveFormDataToJSON('job_application', formData);

    try {
      // Create FormData for multipart file upload
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('phone', formData.phone);
      formDataToSend.append('jobTitle', formData.jobTitle);
      formDataToSend.append('experience', formData.experience);
      formDataToSend.append('resume', formData.resume);
      formDataToSend.append('coverLetter', formData.coverLetter);
      
      if (file) {
        formDataToSend.append('attachment', file);
      }
      const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';
      console.log('Submitting to:', `${BACKEND_URL}/api/careers`);

      // Send to backend API
      const response = await fetch(
        `${BACKEND_URL}/api/careers`,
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
          name: '',
          email: '',
          phone: '',
          jobTitle: jobTitle,
          experience: '',
          resume: '',
          coverLetter: '',
        });
        setFile(null);

        // Reset success message after 5 seconds
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        setErrors({
          submit: result.message || 'Failed to submit application. Please try again.',
        });
      }
    } catch (error) {
      console.error('Error sending job application:', error);
      setErrors({
        submit: 'Error submitting application. Please try again later.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-teal-700 mb-3">
            Ready to Apply?
          </h1>
          <p className="text-lg text-gray-600">Submit your application and let's start the conversation</p>
        </div>

        {submitted ? (
          <div className="text-center p-12 bg-gradient-to-br from-green-50 to-cyan-50 rounded-2xl border-2 border-green-200 shadow-lg">
            <div className="mb-4 flex justify-center">
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle size={64} className="text-green-600" />
              </div>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-2">Application Submitted!</h3>
            <p className="text-gray-700 mb-4 text-lg">
              Thank you for applying. Your application has been sent successfully. We'll review it and get back to you within 2-3 business days.
            </p>
            <p className="text-sm text-gray-600">
              We typically respond within 2-3 business days.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg border-2 border-cyan-200 p-8 sm:p-10 space-y-8">

            {/* Error Alert */}
            {errors.submit && (
              <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded">
                <p className="text-red-700 font-medium">{errors.submit}</p>
              </div>
            )}

            {/* Two Column Grid - Name and Last Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm font-bold text-gray-900 mb-2">
                  First Name <span className="text-cyan-600">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your first name"
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
                    errors.name
                      ? 'border-red-500 focus:border-red-600 bg-red-50'
                      : 'border-cyan-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100'
                  }`}
                />
                {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="lastName" className="block text-sm font-bold text-gray-900 mb-2">
                  Last Name <span className="text-cyan-600">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Your last name"
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-all border-cyan-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100`}
                />
              </div>
            </div>

            {/* Two Column Grid - Email and Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  placeholder="your.email@example.com"
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
                    errors.email
                      ? 'border-red-500 focus:border-red-600 bg-red-50'
                      : 'border-cyan-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100'
                  }`}
                />
                {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-bold text-gray-900 mb-2">
                  Phone Number <span className="text-cyan-600">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
                    errors.phone
                      ? 'border-red-500 focus:border-red-600 bg-red-50'
                      : 'border-cyan-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100'
                  }`}
                />
                {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone}</p>}
              </div>
            </div>

            {/* Two Column Grid - Expertise and Experience */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="experience" className="block text-sm font-bold text-gray-900 mb-2">
                  Area of Expertise <span className="text-cyan-600">*</span>
                </label>
                <select
                  id="experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
                    errors.experience
                      ? 'border-red-500 focus:border-red-600 bg-red-50'
                      : 'border-cyan-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100'
                  }`}
                >
                  <option value="">Select your expertise</option>
                  <option value="IT Services">IT Services</option>
                  <option value="Consulting">Consulting</option>
                  <option value="Business Analysis">Business Analysis</option>
                  <option value="Development">Development</option>
                  <option value="Other">Other</option>
                </select>
                {errors.experience && <p className="text-red-600 text-xs mt-1">{errors.experience}</p>}
              </div>

              <div>
                <label htmlFor="yearsExperience" className="block text-sm font-bold text-gray-900 mb-2">
                  Years of Experience <span className="text-cyan-600">*</span>
                </label>
                <select
                  id="yearsExperience"
                  name="yearsExperience"
                  value={formData.experience}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
                    errors.experience
                      ? 'border-red-500 focus:border-red-600 bg-red-50'
                      : 'border-cyan-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100'
                  }`}
                >
                  <option value="">Select experience level</option>
                  <option value="0-2">0-2 Years</option>
                  <option value="2-5">2-5 Years</option>
                  <option value="5-10">5-10 Years</option>
                  <option value="10+">10+ Years</option>
                </select>
                {errors.experience && <p className="text-red-600 text-xs mt-1">{errors.experience}</p>}
              </div>
            </div>

            {/* Resume/CV */}
            <div>
              <label htmlFor="resume" className="block text-sm font-bold text-gray-900 mb-2">
                Resume / CV Summary <span className="text-cyan-600">*</span> 
                <span className="float-right text-xs text-gray-500 font-normal">{formData.resume.length}/10000</span>
              </label>
              <textarea
                id="resume"
                name="resume"
                value={formData.resume}
                onChange={handleChange}
                placeholder="Paste your resume content or provide a brief summary of your qualifications"
                rows="5"
                className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-all resize-none ${
                  errors.resume
                    ? 'border-red-500 focus:border-red-600 bg-red-50'
                    : 'border-cyan-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100'
                }`}
              />
              {errors.resume && <p className="text-red-600 text-xs mt-1">{errors.resume}</p>}
            </div>

            {/* Cover Letter */}
            <div>
              <label htmlFor="coverLetter" className="block text-sm font-bold text-gray-900 mb-2">
                Cover Letter / Why You're Interested
                <span className="float-right text-xs text-gray-500 font-normal">{formData.coverLetter.length}/5000</span>
              </label>
              <textarea
                id="coverLetter"
                name="coverLetter"
                value={formData.coverLetter}
                onChange={handleChange}
                placeholder="Tell us why you're interested in this position and what you can bring to our team"
                rows="5"
                className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-all resize-none ${
                  errors.coverLetter
                    ? 'border-red-500 focus:border-red-600 bg-red-50'
                    : 'border-cyan-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100'
                }`}
              />
              {errors.coverLetter && <p className="text-red-600 text-xs mt-1">{errors.coverLetter}</p>}
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">
                Upload Resume <span className="text-cyan-600">*</span>
              </label>
              <div className="border-2 border-dashed border-cyan-300 rounded-lg p-6 text-center hover:border-cyan-400 transition-colors cursor-pointer relative">
                <input
                  type="file"
                  id="resume-upload"
                  className="hidden"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                />
                <label htmlFor="resume-upload" className="cursor-pointer block">
                  <button
                    type="button"
                    onClick={() => document.getElementById('resume-upload').click()}
                    className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-1.5 rounded-lg font-semibold transition-colors inline-block mb-2 text-sm"
                  >
                    Choose File
                  </button>
                </label>
                {file ? (
                  <p className="text-sm text-green-600 font-medium">✓ {file.name}</p>
                ) : (
                  <p className="text-xs text-gray-600">or drag and drop (PDF, DOC, DOCX)</p>
                )}
              </div>
              {errors.file && <p className="text-red-600 text-xs mt-1">{errors.file}</p>}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className={`w-full font-bold py-2.5 rounded-lg transition-all shadow-lg hover:shadow-xl text-base ${
                submitting
                  ? 'bg-teal-400 text-white cursor-not-allowed'
                  : 'bg-teal-600 text-white hover:bg-teal-700'
              }`}
            >
              {submitting ? 'Submitting...' : 'Submit Application'}
            </button>

            <p className="text-xs text-gray-500 text-center">
              Fields marked with <span className="text-cyan-600 font-bold">*</span> are required
            </p>
        </form>
        )}
      </div>
    </div>
  );
};

export default JobApplicationForm;
