import Cookies from 'js-cookie';
import { getVisitorId } from '../tracking/visitorId.js';

/**
 * Visitor Tracking Utility
 * DPDP-compliant anonymous behavior tracking
 * Tracks: searches, page visits, time spent, service interests
 * All data is anonymized with session IDs only
 */

// Check if user has given consent for analytics
const hasAnalyticsConsent = () => {
  const analyticsEnabled = Cookies.get('gagellan_analytics_enabled');
  return analyticsEnabled === 'true';
};

// Get consent status
const getConsentStatus = () => {
  return {
    status: Cookies.get('gagellan_consent_status') || 'not-set',
    analyticsEnabled: Cookies.get('gagellan_analytics_enabled') === 'true',
    personalizationEnabled: Cookies.get('gagellan_personalization_enabled') === 'true',
    consentDate: Cookies.get('gagellan_consent_date') || null,
  };
};

// Get tracking data from localStorage
const getTrackingData = () => {
  try {
    const data = localStorage.getItem('gagellan_tracking_data');
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error retrieving tracking data:', error);
    return null;
  }
};

// Initialize or retrieve tracking data
const initializeTrackingData = () => {
  let trackingData = getTrackingData();
  
  if (!trackingData) {
    trackingData = {
      visitorId: getVisitorId(),
      startTime: new Date().toISOString(),
      searches: [],
      pageVisits: [],
      servicesInterest: [],
      industriesInterest: [],
      totalTimeSpent: 0,
      lastActivityTime: new Date().getTime(),
    };
  }
  
  return trackingData;
};

// Save tracking data to localStorage
const saveTrackingData = (data) => {
  try {
    localStorage.setItem('gagellan_tracking_data', JSON.stringify(data));
  } catch (error) {
    console.error('Error saving tracking data:', error);
  }
};

// Log search query
const logSearch = (searchQuery) => {
  if (!hasAnalyticsConsent()) {
    console.log('Analytics not consented - search not tracked');
    return false;
  }

  const trackingData = initializeTrackingData();
  
  if (searchQuery && searchQuery.trim()) {
    trackingData.searches.push({
      query: searchQuery,
      timestamp: new Date().toISOString(),
    });
    
    saveTrackingData(trackingData);
    
    // Optional: Send to backend for logging
    logToBackend('search', {
      query: searchQuery,
      timestamp: new Date().toISOString(),
    });
    
    return true;
  }
  
  return false;
};

// Log page visit
const logPageVisit = (pageName, pageUrl) => {
  if (!hasAnalyticsConsent()) {
    return false;
  }

  const trackingData = initializeTrackingData();
  
  trackingData.pageVisits.push({
    pageName,
    pageUrl,
    timestamp: new Date().toISOString(),
  });
  
  trackingData.lastActivityTime = new Date().getTime();
  saveTrackingData(trackingData);
  
  logToBackend('page_visit', {
    pageName,
    pageUrl,
    timestamp: new Date().toISOString(),
  });
  
  return true;
};

// Log service interest
const logServiceInterest = (serviceName, serviceId) => {
  if (!hasAnalyticsConsent()) {
    return false;
  }

  const trackingData = initializeTrackingData();
  
  const existingInterest = trackingData.servicesInterest.find(
    (s) => s.serviceId === serviceId
  );
  
  if (existingInterest) {
    existingInterest.viewCount += 1;
    existingInterest.lastViewed = new Date().toISOString();
  } else {
    trackingData.servicesInterest.push({
      serviceName,
      serviceId,
      viewCount: 1,
      firstViewed: new Date().toISOString(),
      lastViewed: new Date().toISOString(),
    });
  }
  
  trackingData.lastActivityTime = new Date().getTime();
  saveTrackingData(trackingData);
  
  logToBackend('service_interest', {
    serviceName,
    serviceId,
    timestamp: new Date().toISOString(),
  });
  
  return true;
};

// Log industry interest
const logIndustryInterest = (industryName, industryId) => {
  if (!hasAnalyticsConsent()) {
    return false;
  }

  const trackingData = initializeTrackingData();
  
  const existingInterest = trackingData.industriesInterest.find(
    (i) => i.industryId === industryId
  );
  
  if (existingInterest) {
    existingInterest.viewCount += 1;
    existingInterest.lastViewed = new Date().toISOString();
  } else {
    trackingData.industriesInterest.push({
      industryName,
      industryId,
      viewCount: 1,
      firstViewed: new Date().toISOString(),
      lastViewed: new Date().toISOString(),
    });
  }
  
  trackingData.lastActivityTime = new Date().getTime();
  saveTrackingData(trackingData);
  
  logToBackend('industry_interest', {
    industryName,
    industryId,
    timestamp: new Date().toISOString(),
  });
  
  return true;
};

// Send page-specific time update to backend
const logPageTimeSpent = (pageName, pageUrl, timeSpentSeconds) => {
  if (!hasAnalyticsConsent() || !pageName) {
    return false;
  }
  
  const payload = {
    visitor_id: getVisitorId(),
    eventType: 'page_time_spent',
    eventData: {
      pageName,
      pageUrl,
      timeSpent: timeSpentSeconds,
      timestamp: new Date().toISOString(),
    },
    userAgent: navigator.userAgent,
    timestamp: new Date().toISOString(),
    timeSpent: timeSpentSeconds,
  };
  
  // Send to backend
  fetch('http://localhost:5000/api/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).catch(error => console.error('Failed to log page time to backend:', error));
  
  return true;
};

// Track time spent on page
const updateTimeSpent = (seconds) => {
  if (!hasAnalyticsConsent()) {
    return false;
  }

  const trackingData = initializeTrackingData();
  trackingData.totalTimeSpent += seconds;
  trackingData.lastActivityTime = new Date().getTime();
  saveTrackingData(trackingData);
  
  return true;
};

// Send data to backend
const logToBackend = (eventType, eventData) => {
  if (!hasAnalyticsConsent()) {
    return false;
  }
  
  const payload = {
    visitor_id: getVisitorId(),
    eventType,
    eventData,
    userAgent: navigator.userAgent,
    timestamp: new Date().toISOString(),
  };
  
  // Send to your backend
  fetch('http://localhost:5000/api/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).catch(error => console.error('Failed to log to backend:', error));
  
  return true;
};

// Export all tracking data (for debugging/testing)
const exportTrackingData = () => {
  if (!hasAnalyticsConsent()) {
    console.log('Analytics not consented');
    return null;
  }
  
  const trackingData = getTrackingData();
  return trackingData;
};

// Clear all tracking data and reset
const clearTrackingData = () => {
  localStorage.removeItem('gagellan_tracking_data');
  Cookies.remove('gagellan_session_id');
  return true;
};

// Withdraw consent and clear data
const withdrawConsent = () => {
  Cookies.set('gagellan_consent_status', 'withdrawn', { expires: 365 });
  Cookies.set('gagellan_analytics_enabled', 'false', { expires: 365 });
  Cookies.set('gagellan_personalization_enabled', 'false', { expires: 365 });
  
  clearTrackingData();
  
  // Dispatch event
  window.dispatchEvent(new Event('gagellan:consent-withdrawn'));
  
  return true;
};

export const visitorTracking = {
  getVisitorId,
  hasAnalyticsConsent,
  getConsentStatus,
  getTrackingData,
  initializeTrackingData,
  saveTrackingData,
  logSearch,
  logPageVisit,
  logServiceInterest,
  logIndustryInterest,
  updateTimeSpent,
  logPageTimeSpent,
  exportTrackingData,
  clearTrackingData,
  withdrawConsent,
};

export default visitorTracking;
