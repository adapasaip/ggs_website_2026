import { useEffect, useCallback, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { visitorTracking } from '../utils/visitorTracking';

/**
 * useVisitorTracking Hook
 * Manages visitor tracking and analytics
 * Tracks: page visits, time spent, search queries, service/industry interests
 * All tracking is DPDP-compliant and anonymous
 */
const useVisitorTracking = () => {
  const location = useLocation();
  const pageStartTimeRef = useRef(Date.now());
  const trackingIntervalRef = useRef(null);

  // Track time spent on current page every 30 seconds
  useEffect(() => {
    if (!visitorTracking.hasAnalyticsConsent()) {
      return;
    }

    // Reset page timer on route change
    pageStartTimeRef.current = Date.now();

    // Set up interval to track time spent
    trackingIntervalRef.current = setInterval(() => {
      const timeSpentSeconds = Math.floor((Date.now() - pageStartTimeRef.current) / 1000);
      if (timeSpentSeconds > 0) {
        visitorTracking.updateTimeSpent(timeSpentSeconds);
      }
    }, 30000); // Update every 30 seconds

    return () => {
      if (trackingIntervalRef.current) {
        clearInterval(trackingIntervalRef.current);
      }
    };
  }, [location.pathname]);

  // Log page visit when route changes
  useEffect(() => {
    if (visitorTracking.hasAnalyticsConsent()) {
      const pageName = location.pathname === '/' ? 'Home' : location.pathname.replace(/\//g, ' ').trim();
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

  // Get session ID
  const getSessionId = useCallback(() => {
    return visitorTracking.getSessionId();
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
    getSessionId,
    withdrawConsent,
    hasAnalyticsConsent: visitorTracking.hasAnalyticsConsent(),
  };
};

export default useVisitorTracking;
