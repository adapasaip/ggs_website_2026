import React, { useState, useEffect } from 'react';
import { X, Shield, BarChart3, Zap } from 'lucide-react';
import Cookies from 'js-cookie';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { getVisitorId } from '../tracking/visitorId';
import { getSessionTime } from '../tracking/timeTracker';
/**
 * CookieConsent Component
 * DPDP-compliant cookie consent banner for India
 * Tracks: searches, time spent, interests, visitor behavior
 * All data is anonymized and requires explicit consent
 */
const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [email, setEmail] = useState('');
  const [emailSubmitting, setEmailSubmitting] = useState(false);
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [emailError, setEmailError] = useState('');

  useEffect(() => {
    // Check if user has already given consent
    const consentStatus = Cookies.get('gagellan_consent_status');
    sessionStorage.setItem('session_start', Date.now().toString());

    // Show banner if no consent or consent expired (1 year)
    if (!consentStatus) {
      setShowBanner(true);
    }
  }, []);

  const handleAcceptAll = async() => {
    // Set consent cookies
    Cookies.set('gagellan_consent_status', 'accepted', { expires: 365 });
    const data = {
      visitor_id: getVisitorId(),
      email: email || null,
      session_time: getSessionTime(),
      page: window.location.pathname,
      consent: true,
      timestamp: new Date().toISOString()
    };
    await axios.post('http://localhost:5000/api/track', data);
    Cookies.set('gagellan_consent_date', new Date().toISOString(), { expires: 365 });
    Cookies.set('gagellan_analytics_enabled', 'true', { expires: 365 });
    Cookies.set('gagellan_personalization_enabled', 'true', { expires: 365 });

    // Dispatch custom event for tracking to start
    window.dispatchEvent(new Event('gagellan:consent-given'));

    setShowBanner(false);
    setShowDetails(false);
  };

  const handleRejectAll = () => {
    // Set rejection cookies
    Cookies.set('gagellan_consent_status', 'rejected', { expires: 365 });
    Cookies.set('gagellan_consent_date', new Date().toISOString(), { expires: 365 });
    Cookies.set('gagellan_analytics_enabled', 'false', { expires: 365 });
    Cookies.set('gagellan_personalization_enabled', 'false', { expires: 365 });

    setShowBanner(false);
    setShowDetails(false);
  };

  const handleCustomizeConsent = () => {
    // Set minimal consent (essential only)
    Cookies.set('gagellan_consent_status', 'partial', { expires: 365 });
    Cookies.set('gagellan_consent_date', new Date().toISOString(), { expires: 365 });
    Cookies.set('gagellan_analytics_enabled', 'false', { expires: 365 });
    Cookies.set('gagellan_personalization_enabled', 'false', { expires: 365 });

    setShowBanner(false);
    setShowDetails(false);
  };

  const handleEmailSubmit = async () => {
  setEmailError('');

  if (!email) return;

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!isValidEmail) {
    setEmailError('Please enter a valid email address');
    return;
  }

  try {
    setEmailSubmitting(true);

    await fetch('/api/collect-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        source: 'cookie-banner',
        consent: true,
        timestamp: new Date().toISOString(),
      }),
    });

    setEmailSubmitted(true);
  } catch (err) {
    setEmailError('Something went wrong. Please try again.');
  } finally {
    setEmailSubmitting(false);
  }
};

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
  };

  return (
    <AnimatePresence>
      {showBanner && (
        <>
          {/* Backdrop - subtle for small widget */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            onClick={() => setShowBanner(false)}
          />

          {/* Cookie Widget - Bottom Right Corner - Responsive */}
          <motion.div
            initial={{ opacity: 0, y: 50, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, x: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="fixed bottom-4 left-4 right-4 sm:bottom-6 sm:right-6 sm:left-auto z-50 w-auto sm:w-96 max-h-[85vh] sm:max-h-screen overflow-y-auto"
          >
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl border border-slate-700/50 shadow-2xl overflow-hidden">
              {/* Accent Bar */}
              <div className="h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400" />

              <div className="p-4 sm:p-5">
                {/* Close Button */}
                <button
                  onClick={() => setShowBanner(false)}
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg transition-all duration-200"
                >
                  <X size={18} />
                </button>

                <motion.div variants={containerVariants} initial="hidden" animate="visible">
                  {!showDetails ? (
                    <>
                      {/* Header Section - Compact */}
                      <motion.div variants={itemVariants} className="mb-3 sm:mb-4">
                        <div className="flex items-start gap-2 sm:gap-3">
                          <div className="p-2 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg flex-shrink-0">
                            <Shield size={18} className="text-cyan-400" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h2 className="text-base sm:text-lg font-bold text-white leading-tight">Privacy Notice</h2>
                            <p className="text-xs text-slate-400 mt-0.5">We use cookies with your consent</p>
                          </div>
                        </div>
                      </motion.div>

                      {/* Content Section - Compact */}
                      <motion.div variants={itemVariants} className="mb-3 sm:mb-4 bg-slate-700/30 backdrop-blur-sm p-3 rounded-lg border border-slate-600/50">
                        <p className="text-xs text-slate-300 leading-relaxed mb-2">
                          We use cookies to understand how you interact with our website. All data is anonymized and complies with DPDP Act.
                        </p>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs text-slate-300">
                            <div className="w-1 h-1 bg-cyan-400 rounded-full" />
                            <span>Fully DPDP compliant</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-slate-300">
                            <div className="w-1 h-1 bg-cyan-400 rounded-full" />
                            <span>Analytics are optional</span>
                          </div>
                        </div>
                      </motion.div>

                      {/* Email Input Section - Compact */}
                      <motion.div variants={itemVariants} className="mb-4 bg-slate-700/30 backdrop-blur-sm p-3 rounded-lg border border-slate-600/50">
                        {!emailSubmitted ? (
                          <>
                            <p className="text-xs text-slate-300 mb-2">
                              Optional: Get product updates via email
                            </p>

                            <input 
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="you@example.com"
                              className="w-full px-3 py-2 text-xs rounded-md bg-slate-800 border border-slate-600 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
                            />
                            {emailError && (
                              <p className="text-[10px] text-red-400 mt-1">{emailError}</p>
                            )}

                            <button
                              onClick={handleEmailSubmit}
                              disabled={emailSubmitting || !email}
                              className="mt-2 w-full px-3 py-2 text-xs rounded-md bg-cyan-600 hover:bg-cyan-700 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                              {emailSubmitting ? 'Submitting…' : 'Submit Email'}
                            </button>
      
                            <p className="text-[10px] text-slate-400 mt-1">
                              By submitting, you agree to receive updates. Unsubscribe anytime.
                            </p>
                    </>
                  ) : (
                    <p className="text-xs text-green-400 font-medium text-center">
                      ✓ Email saved successfully
                    </p>
                  )}
                      </motion.div>

                      {/* Buttons Section - Compact */}
                      <motion.div variants={itemVariants} className="flex flex-col gap-2">
                        <button
                          onClick={handleRejectAll}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white font-medium transition-all duration-300 bg-slate-700/30 hover:bg-slate-700/50"
                        >
                          Reject
                        </button>

                        <div className="flex gap-2">
                          <button
                            onClick={() => setShowDetails(true)}
                            className="flex-1 px-3 py-2 text-xs rounded-lg border border-cyan-500/50 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 hover:text-cyan-200 font-medium transition-all duration-300"
                          >
                            Settings
                          </button>

                          <button
                            onClick={handleAcceptAll}
                            className="flex-1 px-3 py-2 text-xs rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
                          >
                            Accept
                          </button>
                        </div>
                      </motion.div>

                      {/* Footer Link - Compact */}
                      <motion.p variants={itemVariants} className="text-xs text-slate-400 mt-3 text-center">
                        See{' '}
                        <a href="/privacy" className="text-cyan-400 hover:text-cyan-300 transition-colors font-medium">
                          Privacy Policy
                        </a>
                      </motion.p>
                    </>
                  ) : (
                    <>
                      {/* Detailed Settings - Compact */}
                      <motion.div variants={itemVariants} className="mb-4">
                        <button
                          onClick={() => setShowDetails(false)}
                          className="text-cyan-400 hover:text-cyan-300 text-xs font-medium mb-2 transition-colors"
                        >
                          ← Back
                        </button>
                        <h2 className="text-base font-bold text-white">Cookie Settings</h2>
                      </motion.div>

                      {/* Settings Cards - Compact */}
                      <motion.div variants={itemVariants} className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                        {/* Essential Cookies */}
                        <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-3 hover:border-green-500/30 transition-colors">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <div className="flex items-center gap-2">
                              <div className="p-1 bg-green-500/20 rounded">
                                <Zap size={12} className="text-green-400" />
                              </div>
                              <h3 className="font-bold text-xs text-white">Essential</h3>
                              <span className="text-xs bg-green-500/20 text-green-300 px-2 py-0.5 rounded-full font-medium">Always On</span>
                            </div>
                          </div>
                          <p className="text-xs text-slate-400 ml-6">Required for functionality</p>
                        </div>

                        {/* Analytics & Personalization */}
                        <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-3 hover:border-cyan-500/30 transition-colors">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <div className="flex items-center gap-2">
                              <div className="p-1 bg-cyan-500/20 rounded">
                                <BarChart3 size={12} className="text-cyan-400" />
                              </div>
                              <h3 className="font-bold text-xs text-white">Analytics</h3>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input type="checkbox" className="sr-only peer" defaultChecked={false} />
                              <div className="w-8 h-5 bg-slate-600 peer-focus:outline-none peer-focus:ring-1 peer-focus:ring-cyan-500 rounded-full peer peer-checked:after:translate-x-3 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-cyan-500"></div>
                            </label>
                          </div>
                          <p className="text-xs text-slate-400 ml-6">Anonymous tracking (optional)</p>
                        </div>

                        {/* Privacy Notice - Compact */}
                        <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-lg p-2">
                          <p className="text-xs text-slate-300 leading-relaxed">
                            <strong>DPDP:</strong> No personal data without consent. Fully anonymized.
                          </p>
                        </div>
                      </motion.div>

                      {/* Buttons Section */}
                      <motion.div variants={itemVariants} className="flex flex-col gap-2">
                        <button
                          onClick={() => setShowDetails(false)}
                          className="w-full px-4 py-2 text-xs rounded-lg border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white font-medium transition-all duration-300 bg-slate-700/30 hover:bg-slate-700/50"
                        >
                          Back
                        </button>

                        <button
                          onClick={handleCustomizeConsent}
                          className="w-full px-4 py-2 text-xs rounded-lg border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white font-medium transition-all duration-300 bg-slate-700/30 hover:bg-slate-700/50"
                        >
                          Only Essential
                        </button>

                        <button
                          onClick={handleAcceptAll}
                          className="w-full px-4 py-2 text-xs rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
                        >
                          Accept All
                        </button>
                      </motion.div>
                    </>
                  )}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;
