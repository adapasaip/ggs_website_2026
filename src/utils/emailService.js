/**
 * Email Service Configuration
 * Handles form submissions via backend SMTP service
 */

const EMAIL_ENDPOINTS = {
  sales: 'websales@gagellan.com',
  careers: 'webcareers@gagellan.com',
  contact: 'websales@gagellan.com'
};


// API endpoint for sending emails (your backend server)
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
const ENDPOINT_MAP = {
  sales: '/api/contact',
  contact: '/api/contact',
  careers: '/api/careers',
};

/**
 * Send email via backend SMTP service
 * @param {string} emailType - Type of email (sales, careers, contact)
 * @param {object} formData - Form data to send
 * @returns {Promise}
 */
export const sendEmail = async (emailType, formData) => {
  const recipientEmail = EMAIL_ENDPOINTS[emailType];
  const endpoint = ENDPOINT_MAP[emailType];

  if (!recipientEmail || !endpoint) {
    throw new Error(`Invalid email type: ${emailType}`);
  }

  try {
    // Prepare payload for each endpoint
    let payload;
    if (endpoint === '/api/contact') {
      payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        subject: formData.subject,
        message: formData.message,
      };
    } else if (endpoint === '/api/careers') {
      // Careers form expects multipart/form-data, so this should be handled in the form, not here
      // Here, we assume JSON for fallback/testing only
      payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        jobTitle: formData.jobTitle,
        experience: formData.experience,
        resume: formData.resume,
        coverLetter: formData.coverLetter,
      };
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.error || 'Failed to send email');
    }

    return {
      success: true,
      message: `Email sent successfully to ${recipientEmail}`,
      data: result,
    };
  } catch (error) {
    console.error('Email sending error:', error);
    throw error;
  }
};

/**
 * Create a mailto link for fallback
 * @param {string} emailType - Type of email (sales, careers, contact)
 * @param {object} formData - Form data
 * @returns {string} mailto URL
 */
export const createMailtoLink = (emailType, formData) => {
  const recipientEmail = EMAIL_ENDPOINTS[emailType];
  
  let subject = `New ${emailType} Inquiry`;
  let body = `
Name: ${formData.name || ''}
Email: ${formData.email || ''}
Phone: ${formData.phone || ''}
Company: ${formData.company || ''}
Subject: ${formData.subject || ''}

Message:
${formData.message || ''}
  `.trim();

  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

export default {
  EMAIL_ENDPOINTS,
  sendEmail,
  createMailtoLink
};
