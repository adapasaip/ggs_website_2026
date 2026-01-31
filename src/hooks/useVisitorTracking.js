import { useEffect, useCallback, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { visitorTracking } from '../utils/visitorTracking.js';

/**
 * useVisitorTracking Hook
 * Manages visitor tracking and analytics
 * Tracks: page visits, time spent, search queries, service/industry interests
 * All tracking is DPDP-compliant and anonymous
 */
const useVisitorTracking = () => {
  const location = useLocation();
  const pageStartTimeRef = useRef(Date.now());
  const currentPageNameRef = useRef('');
  const currentPageUrlRef = useRef('');

  // Send page time when leaving a page
  const sendPageTimeSpent = useCallback(() => {
    if (currentPageNameRef.current) {
      const timeSpentSeconds = Math.floor((Date.now() - pageStartTimeRef.current) / 1000);
      visitorTracking.logPageTimeSpent(
        currentPageNameRef.current,
        currentPageUrlRef.current,
        timeSpentSeconds
      );
    }
  }, []);

  // Track time spent on current page - send time when leaving
  useEffect(() => {
    if (!visitorTracking.hasAnalyticsConsent()) {
      return;
    }

    // Reset page timer on route change
    pageStartTimeRef.current = Date.now();

    // Send accumulated time when leaving this page
    return () => {
      sendPageTimeSpent();
    };
  }, [location.pathname, sendPageTimeSpent]);

  // Log page visit when route changes
  useEffect(() => {
    if (visitorTracking.hasAnalyticsConsent()) {
      // Map URL paths to product page names
      const pathToPageMap = {
        '/': 'Home',
        '/cloud-solutions': 'Cloud Solutions',
        '/data-management': 'Data Management & Analytics',
        '/artificial-intelligence': 'Artificial Intelligence & ML',
        '/blockchain': 'Blockchain Solutions',
        '/cybersecurity': 'Cybersecurity & Compliance',
        '/infrastructure': 'Infrastructure Management',
        // Product detail pages
        '/products/cloud-solutions': 'Cloud Solutions',
        '/products/data-management': 'Data Management & Analytics',
        '/products/ai-ml': 'Artificial Intelligence & ML',
        '/products/blockchain': 'Blockchain Solutions',
        '/products/cybersecurity': 'Cybersecurity & Compliance',
        '/products/infrastructure': 'Infrastructure Management',
        '/products/erp': 'ERP Solutions',
        '/products/business-intelligence': 'Business Intelligence',
      };
      
      const pageName = pathToPageMap[location.pathname] || location.pathname.replace(/\//g, ' ').trim();
      currentPageNameRef.current = pageName;
      currentPageUrlRef.current = location.pathname;
      visitorTracking.logPageVisit(pageName, location.pathname);
    }
  }, [location]);

  // Listen for consent changes
  useEffect(() => {
    const handleConsentGiven = () => {
      console.log('Consent given - tracking enabled');
    };

    const handleConsentWithdrawn = () => {
      console.log('Consent withdrawn - clearing tracking data');
      visitorTracking.clearTrackingData();
    };

    window.addEventListener('gagellan:consent-given', handleConsentGiven);
    window.addEventListener('gagellan:consent-withdrawn', handleConsentWithdrawn);

    return () => {
      window.removeEventListener('gagellan:consent-given', handleConsentGiven);
      window.removeEventListener('gagellan:consent-withdrawn', handleConsentWithdrawn);
    };
  }, []);

  // Track search query
  const trackSearch = useCallback((query) => {
    return visitorTracking.logSearch(query);
  }, []);

  // Track service interest
  const trackServiceInterest = useCallback((serviceName, serviceId) => {
    return visitorTracking.logServiceInterest(serviceName, serviceId);
  }, []);

  // Track industry interest
  const trackIndustryInterest = useCallback((industryName, industryId) => {
    return visitorTracking.logIndustryInterest(industryName, industryId);
  }, []);

  // Get current tracking data
  const getTrackingData = useCallback(() => {
    return visitorTracking.getTrackingData();
  }, []);

  // Get consent status
  const getConsentStatus = useCallback(() => {
    return visitorTracking.getConsentStatus();
  }, []);


  // Withdraw consent
  const withdrawConsent = useCallback(() => {
    return visitorTracking.withdrawConsent();
  }, []);

  return {
    trackSearch,
    trackServiceInterest,
    trackIndustryInterest,
    updateTimeSpent: visitorTracking.updateTimeSpent,
    getTrackingData,
    getConsentStatus,
    withdrawConsent,
    hasAnalyticsConsent: visitorTracking.hasAnalyticsConsent(),
  };
};

export default useVisitorTracking;
