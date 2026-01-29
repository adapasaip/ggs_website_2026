/**
 * Form Validation Utilities
 * Provides validation functions for form fields
 */

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) return { valid: false, error: 'Email is required' };
  if (!emailRegex.test(email)) return { valid: false, error: 'Please enter a valid email address' };
  return { valid: true };
};

export const validatePhone = (phone) => {
  // Phone regex for common formats
  const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
  if (!phone) return { valid: false, error: 'Phone number is required' };
  if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
    return { valid: false, error: 'Please enter a valid phone number (e.g., +1 (555) 123-4567)' };
  }
  return { valid: true };
};

export const validateName = (name) => {
  if (!name || name.trim().length === 0) return { valid: false, error: 'Full name is required' };
  if (name.trim().length < 2) return { valid: false, error: 'Name must be at least 2 characters' };
  if (name.trim().length > 100) return { valid: false, error: 'Name must not exceed 100 characters' };
  if (!/^[a-zA-Z\s'-]+$/.test(name)) return { valid: false, error: 'Name can only contain letters, spaces, hyphens, and apostrophes' };
  return { valid: true };
};

export const validateSubject = (subject) => {
  if (!subject || subject.trim().length === 0) return { valid: false, error: 'Subject is required' };
  if (subject.trim().length < 5) return { valid: false, error: 'Subject must be at least 5 characters' };
  if (subject.trim().length > 200) return { valid: false, error: 'Subject must not exceed 200 characters' };
  return { valid: true };
};

export const validateMessage = (message) => {
  if (!message || message.trim().length === 0) return { valid: false, error: 'Message is required' };
  if (message.trim().length < 10) return { valid: false, error: 'Message must be at least 10 characters' };
  if (message.trim().length > 5000) return { valid: false, error: 'Message must not exceed 5000 characters' };
  return { valid: true };
};

export const validateExperience = (experience) => {
  const validLevels = ['0-2', '2-5', '5-10', '10+'];
  if (!experience || !validLevels.includes(experience)) {
    return { valid: false, error: 'Please select a valid experience level' };
  }
  return { valid: true };
};

export const validateResume = (resume) => {
  if (!resume || resume.trim().length === 0) return { valid: false, error: 'Resume/CV is required' };
  if (resume.trim().length < 20) return { valid: false, error: 'Resume must be at least 20 characters' };
  if (resume.trim().length > 10000) return { valid: false, error: 'Resume must not exceed 10000 characters' };
  return { valid: true };
};

export const validateCoverLetter = (coverLetter) => {
  // Cover letter is optional
  if (!coverLetter) return { valid: true };
  if (coverLetter.trim().length > 5000) return { valid: false, error: 'Cover letter must not exceed 5000 characters' };
  return { valid: true };
};

export const validateCompany = (company) => {
  // Company is optional
  if (!company) return { valid: true };
  if (company.trim().length > 100) return { valid: false, error: 'Company name must not exceed 100 characters' };
  return { valid: true };
};

/**
 * Validate entire contact form
 */
export const validateContactForm = (formData) => {
  const errors = {};

  const nameValidation = validateName(formData.name);
  if (!nameValidation.valid) errors.name = nameValidation.error;

  const emailValidation = validateEmail(formData.email);
  if (!emailValidation.valid) errors.email = emailValidation.error;

  const phoneValidation = validatePhone(formData.phone);
  if (!phoneValidation.valid) errors.phone = phoneValidation.error;

  const companyValidation = validateCompany(formData.company);
  if (!companyValidation.valid) errors.company = companyValidation.error;

  const subjectValidation = validateSubject(formData.subject);
  if (!subjectValidation.valid) errors.subject = subjectValidation.error;

  const messageValidation = validateMessage(formData.message);
  if (!messageValidation.valid) errors.message = messageValidation.error;

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Validate entire job application form
 */
export const validateJobApplicationForm = (formData) => {
  const errors = {};

  const nameValidation = validateName(formData.name);
  if (!nameValidation.valid) errors.name = nameValidation.error;

  const emailValidation = validateEmail(formData.email);
  if (!emailValidation.valid) errors.email = emailValidation.error;

  const phoneValidation = validatePhone(formData.phone);
  if (!phoneValidation.valid) errors.phone = phoneValidation.error;

  const experienceValidation = validateExperience(formData.experience);
  if (!experienceValidation.valid) errors.experience = experienceValidation.error;

  const resumeValidation = validateResume(formData.resume);
  if (!resumeValidation.valid) errors.resume = resumeValidation.error;

  const coverLetterValidation = validateCoverLetter(formData.coverLetter);
  if (!coverLetterValidation.valid) errors.coverLetter = coverLetterValidation.error;

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
};

export default {
  validateEmail,
  validatePhone,
  validateName,
  validateSubject,
  validateMessage,
  validateExperience,
  validateResume,
  validateCoverLetter,
  validateCompany,
  validateContactForm,
  validateJobApplicationForm
};
