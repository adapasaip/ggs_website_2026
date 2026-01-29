/**
 * Form Storage Utility
 * Saves form data to localStorage and provides download functionality as JSON
 */

const STORAGE_KEYS = {
  contact_forms: 'gagellan_contact_forms',
  job_applications: 'gagellan_job_applications'
};

/**
 * Save form data to JSON storage
 * @param {string} formType - Type of form ('contact' or 'job_application')
 * @param {object} formData - Form data to save
 */
export const saveFormDataToJSON = (formType, formData) => {
  try {
    const timestamp = new Date().toISOString();
    const entry = {
      id: `${formType}_${Date.now()}`,
      type: formType,
      timestamp,
      data: formData
    };

    let storageKey = STORAGE_KEYS.contact_forms;
    if (formType === 'job_application') {
      storageKey = STORAGE_KEYS.job_applications;
    }

    // Get existing data
    const existingData = JSON.parse(localStorage.getItem(storageKey) || '[]');
    
    // Add new entry
    existingData.push(entry);
    
    // Save back to localStorage
    localStorage.setItem(storageKey, JSON.stringify(existingData, null, 2));

    console.log(`Form data saved for ${formType}:`, entry);

    // Also attempt to auto-download (optional)
    // downloadFormDataAsJSON(formType);

    return entry;
  } catch (error) {
    console.error('Error saving form data:', error);
  }
};

/**
 * Get all saved form data of a specific type
 * @param {string} formType - Type of form ('contact' or 'job_application')
 * @returns {array} Array of form submissions
 */
export const getFormDataByType = (formType) => {
  try {
    let storageKey = STORAGE_KEYS.contact_forms;
    if (formType === 'job_application') {
      storageKey = STORAGE_KEYS.job_applications;
    }

    const data = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return data;
  } catch (error) {
    console.error('Error retrieving form data:', error);
    return [];
  }
};

/**
 * Download form data as JSON file
 * @param {string} formType - Type of form ('contact' or 'job_application')
 */
export const downloadFormDataAsJSON = (formType) => {
  try {
    const data = getFormDataByType(formType);
    
    if (data.length === 0) {
      console.warn('No form data to download');
      return;
    }

    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    link.href = url;
    link.download = `${formType}_responses_${new Date().toISOString().split('T')[0]}.json`;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);

    console.log(`Downloaded ${formType} form data`);
  } catch (error) {
    console.error('Error downloading form data:', error);
  }
};

/**
 * Export all form data as JSON
 * @returns {object} Combined object with all form data
 */
export const exportAllFormData = () => {
  return {
    contact_forms: getFormDataByType('contact'),
    job_applications: getFormDataByType('job_application'),
    exported_at: new Date().toISOString()
  };
};

/**
 * Clear all saved form data
 * @param {string} formType - Type of form to clear (or 'all' for all)
 */
export const clearFormData = (formType = 'all') => {
  try {
    if (formType === 'all') {
      localStorage.removeItem(STORAGE_KEYS.contact_forms);
      localStorage.removeItem(STORAGE_KEYS.job_applications);
      console.log('All form data cleared');
    } else {
      let storageKey = STORAGE_KEYS.contact_forms;
      if (formType === 'job_application') {
        storageKey = STORAGE_KEYS.job_applications;
      }
      localStorage.removeItem(storageKey);
      console.log(`${formType} form data cleared`);
    }
  } catch (error) {
    console.error('Error clearing form data:', error);
  }
};

const formStorageUtils = {
  saveFormDataToJSON,
  getFormDataByType,
  downloadFormDataAsJSON,
  exportAllFormData,
  clearFormData,
  STORAGE_KEYS
};

export default formStorageUtils;
