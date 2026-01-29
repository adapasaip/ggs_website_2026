/**
 * SEO Configuration for Gagellan Website
 * Centralized metadata for all pages
 */

export const seoConfig = {
  baseURL: 'https://gagellan.com',
  siteName: 'Gagellan',
  
  pages: {
    home: {
      title: 'Gagellan – AI-Powered IT Solutions & Digital Transformation',
      description: 'Transform your business with Gagellan\'s cutting-edge AI, blockchain, and analytics solutions. Expert consulting for digital transformation.',
      keywords: 'AI solutions, blockchain, digital transformation, IT consulting, analytics',
      canonical: 'https://gagellan.com/',
      image: 'https://gagellan.com/images/logo/gagellan-og.png',
      type: 'website',
    },
    about: {
      title: 'About Gagellan – Leading IT Solutions Provider',
      description: 'Learn about Gagellan\'s mission, team, and expertise in delivering innovative AI, blockchain, and digital solutions.',
      keywords: 'about gagellan, IT company, digital solutions, innovation',
      canonical: 'https://gagellan.com/about',
      image: 'https://gagellan.com/images/logo/gagellan-og.png',
      type: 'website',
    },
    services: {
      title: 'Our Services – AI, Blockchain & Digital Solutions',
      description: 'Explore Gagellan\'s comprehensive suite of services including AI development, blockchain integration, analytics, and consulting.',
      keywords: 'IT services, AI development, blockchain solutions, digital consulting',
      canonical: 'https://gagellan.com/services',
      image: 'https://gagellan.com/images/logo/gagellan-og.png',
      type: 'website',
    },
    contact: {
      title: 'Contact Gagellan – Get in Touch Today',
      description: 'Contact Gagellan for AI, blockchain, and digital transformation solutions. Our team is ready to help.',
      keywords: 'contact gagellan, support, consultation, get in touch',
      canonical: 'https://gagellan.com/contact',
      image: 'https://gagellan.com/images/logo/gagellan-og.png',
      type: 'website',
    },
    careers: {
      title: 'Careers at Gagellan – Join Our Team',
      description: 'Build your career with Gagellan. We\'re hiring talented professionals in tech, consulting, and innovation.',
      keywords: 'jobs, careers, hiring, employment, technology jobs',
      canonical: 'https://gagellan.com/careers',
      image: 'https://gagellan.com/images/logo/gagellan-og.png',
      type: 'website',
    },
    aiml: {
      title: 'AI & Machine Learning Solutions – Gagellan',
      description: 'Leverage cutting-edge AI and machine learning for intelligent automation and data-driven insights.',
      keywords: 'AI solutions, machine learning, artificial intelligence, automation',
      canonical: 'https://gagellan.com/aiml',
      image: 'https://gagellan.com/images/logo/gagellan-og.png',
      type: 'website',
    },
    blockchain: {
      title: 'Blockchain Solutions – Gagellan',
      description: 'Enterprise blockchain implementation, development, and consulting for secure, transparent operations.',
      keywords: 'blockchain, crypto solutions, smart contracts, distributed ledger',
      canonical: 'https://gagellan.com/blockchain',
      image: 'https://gagellan.com/images/logo/gagellan-og.png',
      type: 'website',
    },
    analytics: {
      title: 'Business Analytics & Data Intelligence – Gagellan',
      description: 'Transform raw data into actionable insights with Gagellan\'s advanced analytics and business intelligence solutions.',
      keywords: 'business analytics, data analytics, business intelligence, BI',
      canonical: 'https://gagellan.com/analytics',
      image: 'https://gagellan.com/images/logo/gagellan-og.png',
      type: 'website',
    },
    banking: {
      title: 'Banking & FinTech Solutions – Gagellan',
      description: 'Next-generation banking solutions including digital payment systems, lending platforms, and financial technology.',
      keywords: 'fintech, banking solutions, digital payments, financial technology',
      canonical: 'https://gagellan.com/banking',
      image: 'https://gagellan.com/images/logo/gagellan-og.png',
      type: 'website',
    },
    consulting: {
      title: 'Business Consulting Services – Gagellan',
      description: 'Strategic consulting for digital transformation, technology strategy, and organizational development.',
      keywords: 'consulting, business strategy, digital transformation, strategy',
      canonical: 'https://gagellan.com/consulting',
      image: 'https://gagellan.com/images/logo/gagellan-og.png',
      type: 'website',
    },
  },

  // Structured data for rich snippets
  organization: {
    name: 'Gagellan',
    url: 'https://gagellan.com',
    logo: 'https://gagellan.com/images/logo/gagellan-logo.png',
    description: 'AI-Powered IT Solutions & Digital Transformation Partner',
    sameAs: [
      'https://www.linkedin.com/company/gagellan',
      'https://twitter.com/gagellan',
      'https://www.facebook.com/gagellan',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-555-123-4567',
      contactType: 'Customer Service',
    },
  },

  // Google Analytics ID
  googleAnalyticsId: 'G-WT9QDMSW4G',
};

/**
 * Helper function to get page SEO config
 * @param {string} pageName - Page identifier (e.g., 'home', 'about', 'services')
 * @returns {object} SEO configuration for the page
 */
export const getPageSEO = (pageName) => {
  return seoConfig.pages[pageName] || seoConfig.pages.home;
};

/**
 * Generate structured data for Organization
 */
export const getOrganizationStructuredData = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    ...seoConfig.organization,
  };
};

/**
 * Generate breadcrumb structured data
 */
export const getBreadcrumbStructuredData = (items) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${seoConfig.baseURL}${item.url}`,
    })),
  };
};
