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
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000';
const SEND_EMAIL_ENDPOINT = '/api/email/send';

/**
 * Send email via backend SMTP service
 * @param {string} emailType - Type of email (sales, careers, contact)
 * @param {object} formData - Form data to send
 * @returns {Promise}
 */
export const sendEmail = async (emailType, formData) => {
  const recipientEmail = EMAIL_ENDPOINTS[emailType];
  
  if (!recipientEmail) {
    throw new Error(`Invalid email type: ${emailType}`);
  }

  try {
    // Send to backend API
    const response = await fetch(`${API_BASE_URL}${SEND_EMAIL_ENDPOINT}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        emailType,
        recipientEmail,
        formData,
        senderEmail: formData.email,
        senderName: formData.name
      })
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
      data: result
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
