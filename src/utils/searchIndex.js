import Fuse from 'fuse.js';

/**
 * Comprehensive search index for the Gagellan website
 * Uses Fuse.js for powerful client-side full-text search with ranking
 */

// Comprehensive site content database
export const siteContent = [
  // IT SERVICES
  {
    id: 'it-services-main',
    title: 'IT Services',
    category: 'Services',
    type: 'service',
    path: '/it-services',
    description: 'Comprehensive IT solutions tailored to your business needs',
    content: 'IT Services professional services outsourcing managed services infrastructure solutions system integration IT consulting',
    keywords: ['IT', 'services', 'infrastructure', 'system integration', 'consulting', 'managed services', 'outsourcing', 'solutions']
  },
  {
    id: 'blockchain-services',
    title: 'Blockchain Solutions',
    category: 'Services',
    type: 'service',
    path: '/blockchain',
    description: 'Secure and transparent blockchain solutions for enterprises',
    content: 'Blockchain development smart contracts cryptocurrency distributed ledger DLT Web3 enterprise blockchain',
    keywords: ['blockchain', 'cryptocurrency', 'smart contracts', 'DLT', 'Web3', 'distributed ledger', 'security']
  },
  {
    id: 'ai-ml-services',
    title: 'Artificial Intelligence & Machine Learning',
    category: 'Services',
    type: 'service',
    path: '/ai-machine-learning',
    description: 'Smart AI solutions for intelligent automation and decision making',
    content: 'Artificial intelligence machine learning deep learning natural language processing NLP computer vision AI automation predictive analytics',
    keywords: ['AI', 'machine learning', 'deep learning', 'NLP', 'automation', 'predictive', 'neural networks', 'artificial intelligence']
  },
  {
    id: 'cloud-solutions',
    title: 'Cloud Solutions',
    category: 'Services',
    type: 'service',
    path: '/cloud-solutions',
    description: 'Multi-cloud platform for enterprise workloads and scalability',
    content: 'Cloud computing AWS Azure Google Cloud migration cloud infrastructure cloud-native DevOps containerization microservices',
    keywords: ['cloud', 'AWS', 'Azure', 'GCP', 'cloud computing', 'migration', 'microservices', 'containerization', 'DevOps']
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics & Big Data',
    category: 'Services',
    type: 'service',
    path: '/data-analytics',
    description: 'Transform data into actionable insights with analytics platform',
    content: 'Big data analytics data warehousing business intelligence BI analytics dashboard reporting data mining data science',
    keywords: ['data', 'analytics', 'big data', 'BI', 'business intelligence', 'dashboard', 'warehousing', 'data science']
  },

  // IT SERVICES DETAIL ROUTES
  {
    id: 'itservices-ai',
    title: 'Artificial Intelligence',
    category: 'Services',
    type: 'service',
    path: '/itservices/artificialintelligence',
    description: 'AI and machine learning solutions for enterprise',
    content: 'Artificial intelligence AI machine learning deep learning neural networks automation',
    keywords: ['AI', 'artificial intelligence', 'machine learning', 'deep learning']
  },
  {
    id: 'itservices-bi',
    title: 'Business Intelligence',
    category: 'Services',
    type: 'service',
    path: '/itservices/businessintelligence',
    description: 'Business intelligence and analytics platform',
    content: 'Business intelligence BI analytics reporting dashboards insights',
    keywords: ['business intelligence', 'BI', 'analytics', 'reporting', 'dashboards']
  },
  {
    id: 'itservices-blockchain',
    title: 'Blockchain Technology',
    category: 'Services',
    type: 'service',
    path: '/itservices/blockchain',
    description: 'Enterprise blockchain and distributed ledger solutions',
    content: 'Blockchain distributed ledger technology DLT cryptocurrency smart contracts',
    keywords: ['blockchain', 'DLT', 'distributed ledger', 'cryptocurrency', 'smart contracts']
  },
  {
    id: 'itservices-cloud',
    title: 'Cloud Computing',
    category: 'Services',
    type: 'service',
    path: '/itservices/cloud',
    description: 'AWS, Azure, and Google Cloud solutions',
    content: 'Cloud computing AWS Azure GCP cloud infrastructure cloud services',
    keywords: ['cloud', 'AWS', 'Azure', 'GCP', 'cloud computing', 'cloud infrastructure']
  },
  {
    id: 'itservices-erp',
    title: 'Enterprise Resource Planning',
    category: 'Services',
    type: 'service',
    path: '/itservices/erp',
    description: 'ERP systems and enterprise solutions',
    content: 'ERP enterprise resource planning SAP Oracle business systems',
    keywords: ['ERP', 'enterprise resource planning', 'SAP', 'Oracle', 'business systems']
  },
  {
    id: 'itservices-reporting',
    title: 'Reporting & Analytics',
    category: 'Services',
    type: 'service',
    path: '/itservices/reporting',
    description: 'Advanced reporting and data analytics solutions',
    content: 'Reporting analytics data visualization dashboards insights',
    keywords: ['reporting', 'analytics', 'visualization', 'dashboards', 'data analysis']
  },
  {
    id: 'banking-industry',
    title: 'Banking & Financial Services',
    category: 'Industries',
    type: 'industry',
    path: '/industries/banking',
    description: 'IT Excellence for Banking Efficiencies with specialized solutions',
    content: 'Banking financial services fintech payments compliance regulatory risk management fraud detection core banking',
    keywords: ['banking', 'fintech', 'payments', 'compliance', 'financial', 'regulatory', 'banking solutions']
  },
  {
    id: 'education-industry',
    title: 'Education Solutions',
    category: 'Industries',
    type: 'industry',
    path: '/industries/education',
    description: 'E-Learning Digital Transformation for educational institutions',
    content: 'Education EdTech e-learning learning management system LMS digital campus online education student information system',
    keywords: ['education', 'EdTech', 'e-learning', 'LMS', 'digital campus', 'students', 'learning']
  },
  {
    id: 'healthcare-industry',
    title: 'Healthcare & Life Sciences',
    category: 'Industries',
    type: 'industry',
    path: '/industries/health-life',
    description: 'Digital health solutions for better patient care and compliance',
    content: 'Healthcare HIPAA EHR EMR patient management medical records telemedicine healthcare IT clinical workflow',
    keywords: ['healthcare', 'medical', 'patient', 'HIPAA', 'EHR', 'telemedicine', 'health IT']
  },
  {
    id: 'manufacturing-industry',
    title: 'Manufacturing & IoT',
    category: 'Industries',
    type: 'industry',
    path: '/industries/manufacturing',
    description: 'Manufacturing solutions with Industry 4.0 and IoT integration',
    content: 'Manufacturing Industry 4.0 IoT sensors automation supply chain production planning enterprise resource planning ERP',
    keywords: ['manufacturing', 'Industry 4.0', 'IoT', 'production', 'automation', 'supply chain', 'sensors']
  },
  {
    id: 'retail-industry',
    title: 'Retail & E-Commerce',
    category: 'Industries',
    type: 'industry',
    path: '/industries/ecommerce',
    description: 'E-Commerce and omnichannel retail solutions for customer engagement',
    content: 'Retail e-commerce omnichannel CRM customer experience point of sale inventory management merchandising',
    keywords: ['retail', 'e-commerce', 'omnichannel', 'CRM', 'sales', 'customer', 'shopping']
  },
  {
    id: 'energy-industry',
    title: 'Energy & Utilities',
    category: 'Industries',
    type: 'industry',
    path: '/industries/energy',
    description: 'Energy management and utility solutions for sustainable operations',
    content: 'Energy utilities smart grid renewable energy power management distribution SCADA grid management',
    keywords: ['energy', 'utilities', 'power', 'renewable', 'smart grid', 'sustainability']
  },

  // PRODUCTS & SOLUTIONS
  {
    id: 'product-cloud',
    title: 'Cloud Platform',
    category: 'Products',
    type: 'product',
    path: '/products',
    description: 'Enterprise-grade cloud solutions for AWS, Azure, and Google Cloud',
    content: 'Cloud platform infrastructure-as-a-service IaaS platform-as-a-service PaaS software-as-a-service SaaS',
    keywords: ['cloud', 'platform', 'infrastructure', 'SaaS', 'PaaS', 'IaaS', 'cloud services']
  },
  {
    id: 'product-analytics',
    title: 'Analytics Platform',
    category: 'Products',
    type: 'product',
    path: '/products',
    description: 'Real-time analytics and data insights platform for enterprises',
    content: 'Analytics platform data visualization real-time insights reporting dashboards analytics engine',
    keywords: ['analytics', 'insights', 'reporting', 'visualization', 'platform', 'real-time', 'dashboard']
  },
  {
    id: 'product-ai',
    title: 'AI Intelligence Suite',
    category: 'Products',
    type: 'product',
    path: '/products',
    description: 'Comprehensive AI and ML platform for intelligent automation',
    content: 'AI platform machine learning models AI as a service AutoML neural networks deep learning',
    keywords: ['AI', 'machine learning', 'intelligence', 'automation', 'models', 'neural networks']
  },

  // CAPITAL MARKET - CRITICAL
  {
    id: 'capital-market',
    title: 'Capital Market',
    category: 'Industries',
    type: 'industry',
    path: '/industries/capital-market',
    description: 'Advanced solutions for capital market operations and trading systems',
    content: 'Capital market trading securities stock exchange derivatives fixed income equity market operations settlement',
    keywords: ['capital market', 'trading', 'securities', 'stocks', 'derivatives', 'exchange', 'financial markets']
  },

  // CONSULTING SERVICES DETAIL ROUTES - BY DOMAIN
  {
    id: 'consulting-crm',
    title: 'CRM & Customer Experience',
    category: 'Consulting',
    type: 'consulting',
    path: '/consultingservices/crm',
    description: 'Customer Relationship Management and customer experience solutions',
    content: 'CRM customer relationship management Salesforce dynamics customer experience loyalty programs',
    keywords: ['CRM', 'customer', 'relationship', 'experience', 'loyalty', 'Salesforce']
  },
  {
    id: 'consulting-capital-market',
    title: 'Capital Market Solutions',
    category: 'Consulting',
    type: 'consulting',
    path: '/consultingservices/capitalmarket',
    description: 'Capital market trading and securities solutions',
    content: 'Capital market trading securities stock exchange derivatives fixed income equity',
    keywords: ['capital market', 'trading', 'securities', 'stocks', 'derivatives', 'exchange']
  },
  {
    id: 'consulting-digital-marketing',
    title: 'Digital Marketing Solutions',
    category: 'Consulting',
    type: 'consulting',
    path: '/consultingservices/digitalmarketing',
    description: 'Digital marketing strategies and solutions for brand growth',
    content: 'Digital marketing SEO SEM social media marketing content marketing email marketing',
    keywords: ['digital marketing', 'SEO', 'social media', 'content', 'marketing automation']
  },
  {
    id: 'consulting-ecommerce',
    title: 'E-Commerce Solutions',
    category: 'Consulting',
    type: 'consulting',
    path: '/consultingservices/ecommerce',
    description: 'E-commerce platforms and omnichannel retail solutions',
    content: 'E-commerce online shopping omnichannel retail platform payment gateway',
    keywords: ['e-commerce', 'online store', 'omnichannel', 'retail', 'shopping']
  },
  {
    id: 'consulting-it-services',
    title: 'IT Services Consulting',
    category: 'Consulting',
    type: 'consulting',
    path: '/consultingservices/itservices',
    description: 'Comprehensive IT services and infrastructure solutions',
    content: 'IT services infrastructure network systems hardware software technical support',
    keywords: ['IT services', 'infrastructure', 'network', 'systems', 'support']
  },
  {
    id: 'consulting-finance',
    title: 'Finance & Accounting Management',
    category: 'Consulting',
    type: 'consulting',
    path: '/consultingservices/financemanagement',
    description: 'Financial management and accounting solutions',
    content: 'Finance accounting bookkeeping general ledger financial reporting',
    keywords: ['finance', 'accounting', 'financial', 'bookkeeping', 'audit', 'reporting']
  },
  {
    id: 'consulting-project-management',
    title: 'Project Management Solutions',
    category: 'Consulting',
    type: 'consulting',
    path: '/consultingservices/projectmanagement',
    description: 'Enterprise project management and delivery solutions',
    content: 'Project management PMO portfolio management agile scrum delivery',
    keywords: ['project', 'management', 'PMO', 'agile', 'delivery', 'planning']
  },
  {
    id: 'consulting-risk-management',
    title: 'Risk Management & Compliance',
    category: 'Consulting',
    type: 'consulting',
    path: '/consultingservices/riskmanagement',
    description: 'Enterprise risk management and regulatory compliance solutions',
    content: 'Risk management compliance audit controls GDPR regulatory governance',
    keywords: ['risk management', 'compliance', 'audit', 'GDPR', 'regulatory']
  },
  {
    id: 'consulting-supply-chain',
    title: 'Supply Chain Management',
    category: 'Consulting',
    type: 'consulting',
    path: '/consultingservices/supplychainmanagement',
    description: 'Optimize supply chain with logistics and distribution solutions',
    content: 'Supply chain logistics distribution procurement inventory warehouse',
    keywords: ['supply chain', 'logistics', 'distribution', 'inventory', 'procurement']
  },
  {
    id: 'consulting-treasury',
    title: 'Treasury Management Solutions',
    category: 'Consulting',
    type: 'consulting',
    path: '/consultingservices/treasurymanagement',
    description: 'Treasury and liquidity management solutions',
    content: 'Treasury management cash flow liquidity investment working capital',
    keywords: ['treasury', 'cash management', 'liquidity', 'investment', 'working capital']
  },

  // CONSULTING SERVICES BY INDUSTRY - EXPANDED
  {
    id: 'industry-automotive',
    title: 'Automotive Industry Solutions',
    category: 'Industries',
    type: 'industry',
    path: '/industries/automotive',
    description: 'IT and consulting solutions for automotive manufacturers',
    content: 'Automotive manufacturing supply chain quality control production planning ERP inventory',
    keywords: ['automotive', 'manufacturing', 'supply chain', 'vehicles', 'production', 'cars']
  },
  {
    id: 'industry-energy',
    title: 'Energy & Utilities',
    category: 'Industries',
    type: 'industry',
    path: '/industries/energy',
    description: 'Solutions for energy and utility companies',
    content: 'Energy utilities power grid smart grid renewable energy solar wind distribution',
    keywords: ['energy', 'utilities', 'power', 'renewable', 'smart grid', 'solar']
  },

  // PARTNERS & CLIENTS
  {
    id: 'partners-main',
    title: 'Partners',
    category: 'Company',
    type: 'page',
    path: '/partners',
    description: 'Explore our strategic technology partners and partnerships',
    content: 'Partners strategic partnerships technology partners business partners solutions providers technology vendors integrations partnerships alliances',
    keywords: ['partners', 'partnerships', 'strategic partners', 'vendors', 'integrations', 'alliances', 'technology partners']
  },
  {
    id: 'clients-main',
    title: 'Clients',
    category: 'Company',
    type: 'page',
    path: '/clients',
    description: 'Our valued clients and success stories across industries',
    content: 'Clients enterprises corporate clients Fortune 500 business clients customer success stories testimonials industry leaders client stories',
    keywords: ['clients', 'customers', 'enterprises', 'corporate', 'success stories', 'testimonials', 'case studies']
  },

  // PAGES & COMPANY
  {
    id: 'about-us',
    title: 'About Gagellan',
    category: 'Company',
    type: 'page',
    path: '/about',
    description: 'Learn about Gagellan and our commitment to excellence',
    content: 'About Gagellan company mission vision values team expertise experience innovation partnerships',
    keywords: ['about', 'Gagellan', 'company', 'mission', 'vision', 'team', 'experience']
  },
  {
    id: 'contact-us',
    title: 'Contact Us',
    category: 'Company',
    type: 'page',
    path: '/contact',
    description: 'Get in touch with our team for inquiries and support',
    content: 'Contact information address email phone support offices locations headquarters',
    keywords: ['contact', 'support', 'email', 'phone', 'office', 'location', 'get in touch']
  },
  {
    id: 'careers',
    title: 'Join Our Team',
    category: 'Company',
    type: 'page',
    path: '/careers',
    description: 'Explore career opportunities and join Gagellan',
    content: 'Careers jobs employment opportunities job openings applications benefits culture work environment apply now hiring recruitment positions roles available vacancies apply today',
    keywords: ['careers', 'jobs', 'employment', 'hiring', 'opportunities', 'team', 'work', 'apply', 'recruitment', 'positions', 'vacancies']
  },
  {
    id: 'case-studies',
    title: 'Case Studies',
    category: 'Company',
    type: 'page',
    path: '/case-studies',
    description: 'Explore our successful projects and client success stories',
    content: 'Case studies projects success stories client testimonials results impact portfolio',
    keywords: ['case studies', 'projects', 'success', 'portfolio', 'results', 'testimonials']
  },
  // CASE STUDIES DETAIL ROUTES
  {
    id: 'case-study-capital-market',
    title: 'Capital Market Solutions Case Study',
    category: 'Company',
    type: 'case-study',
    path: '/case-studies/capital-market',
    description: 'Successful capital market trading system implementation',
    content: 'Case study capital market trading securities implementation success',
    keywords: ['case study', 'capital market', 'trading', 'success', 'implementation']
  },
  {
    id: 'case-study-digital-marketing',
    title: 'Digital Marketing Case Study',
    category: 'Company',
    type: 'case-study',
    path: '/case-studies/digital-marketing',
    description: 'Digital marketing transformation and growth success story',
    content: 'Case study digital marketing transformation growth success ROI',
    keywords: ['case study', 'digital marketing', 'transformation', 'success', 'ROI']
  },
  {
    id: 'case-study-regulatory-reporting',
    title: 'Regulatory Reporting Case Study',
    category: 'Company',
    type: 'case-study',
    path: '/case-studies/regulatory-reporting',
    description: 'Enterprise regulatory reporting automation and compliance',
    content: 'Case study regulatory reporting compliance automation success',
    keywords: ['case study', 'regulatory', 'reporting', 'compliance', 'automation']
  },
  {
    id: 'management-team',
    title: 'Management Team',
    category: 'Company',
    type: 'page',
    path: '/about/management',
    description: 'Meet our leadership and executive team',
    content: 'Management executives leadership team directors executives experience expertise Rama Rao CEO Ramamurthi Advisory Jaya Praharshita UX Mahendra Chief Strategy Officer Marketing',
    keywords: ['management', 'leadership', 'executives', 'team', 'directors', 'CEO', 'Mahendra', 'marketing', 'strategy']
  },
  {
    id: 'mahendra-executive',
    title: 'Mr. Mahendra - Chief Strategy Officer',
    category: 'Team',
    type: 'page',
    path: '/about/management',
    description: 'Chief Strategy Officer in Marketing & Director of Marketing & Sales',
    content: 'Mr. Mahendra Chief Strategy Officer Marketing Sales Investor Relations Corporate Affairs Banking Finance Supply Chain Fortune 50 ERP implementation',
    keywords: ['Mahendra', 'Chief Strategy Officer', 'marketing', 'sales', 'investor relations', 'corporate affairs', 'banking', 'finance', 'supply chain']
  },
  {
    id: 'our-values',
    title: 'Our Values',
    category: 'Company',
    type: 'page',
    path: '/about/our-values',
    description: 'Core values that drive our company culture and decisions',
    content: 'Values integrity innovation excellence partnership customer-focused responsibility ethics',
    keywords: ['values', 'ethics', 'integrity', 'innovation', 'excellence', 'culture', 'principles']
  },
  {
    id: 'our-vision',
    title: 'Our Vision',
    category: 'Company',
    type: 'page',
    path: '/about/our-vision',
    description: 'Our vision for the future and strategic direction',
    content: 'Vision future goals mission strategy growth expansion global presence market leadership vision statement company vision future vision innovation technology transformation digital future goals aspirations',
    keywords: ['vision', 'goals', 'future', 'strategy', 'leadership', 'growth', 'innovation', 'mission', 'expansion', 'digital transformation']
  },
  {
    id: 'work-culture',
    title: 'Work Culture',
    category: 'Company',
    type: 'page',
    path: '/careers/work-culture',
    description: 'Discover our vibrant company culture and work environment',
    content: 'Culture collaboration teamwork work environment remote flexible benefits wellness employee satisfaction work culture company culture team environment culture values collaboration inclusive diverse',
    keywords: ['culture', 'work environment', 'collaboration', 'team', 'benefits', 'wellness', 'work culture', 'employee', 'diversity']
  },
  {
    id: 'flexible-work',
    title: 'Flexible Work Programs',
    category: 'Company',
    type: 'page',
    path: '/careers/flexible-work',
    description: 'Learn about our flexible work and remote opportunities',
    content: 'Flexible work remote working work-life balance hybrid schedule remote teams distributed work from anywhere flexible schedule work-life balance remote job opportunities',
    keywords: ['flexible', 'remote', 'work-from-home', 'hybrid', 'schedule', 'telecommute', 'work-life balance', 'distributed']
  },

  // CONSULTING SERVICES BY DOMAIN - PAGE ENTRY
  {
    id: 'consulting-services-main',
    title: 'Consulting Services',
    category: 'Services',
    type: 'service',
    path: '/consulting-services',
    description: 'Professional consulting services across multiple domains and industries',
    content: 'Consulting services business consulting enterprise solutions strategy implementation',
    keywords: ['consulting', 'business consulting', 'services', 'strategy', 'implementation']
  },
];

// Initialize Fuse.js instances - separate for dropdown and modal
let fuseInstanceDropdown = null;
let fuseInstanceModal = null;

/**
 * Get or create Fuse.js instance for dropdown (aggressive for fast autocomplete)
 */
const getFuseInstanceDropdown = () => {
  if (!fuseInstanceDropdown) {
    fuseInstanceDropdown = new Fuse(siteContent, {
      keys: [
        { name: 'title', weight: 0.4 },
        { name: 'content', weight: 0.3 },      // Increased content weight
        { name: 'keywords', weight: 0.2 },
        { name: 'description', weight: 0.1 }
      ],
      includeScore: true,
      includeMatches: true,
      minMatchCharLength: 1,
      threshold: 0.4,                           // Reduced from 0.3 for better matching
      distance: 100,
      ignoreLocation: false,
      useExtendedSearch: true,
      shouldSort: true
    });
  }
  return fuseInstanceDropdown;
};

/**
 * Get or create Fuse.js instance for modal (balanced for thorough search)
 */
const getFuseInstanceModal = () => {
  if (!fuseInstanceModal) {
    fuseInstanceModal = new Fuse(siteContent, {
      keys: [
        { name: 'title', weight: 0.3 },
        { name: 'content', weight: 0.3 },      // Increased content weight
        { name: 'keywords', weight: 0.2 },
        { name: 'description', weight: 0.2 }
      ],
      includeScore: true,
      includeMatches: true,
      minMatchCharLength: 1,
      threshold: 0.5,                           // Increased from 0.4 for better content matching
      distance: 150,
      ignoreLocation: true,
      useExtendedSearch: true
    });
  }
  return fuseInstanceModal;
};

/**
 * Search the site content using Fuse.js
 * @param {string} query - Search query
 * @param {number} limit - Maximum number of results
 * @param {string} mode - 'dropdown' or 'modal' to select appropriate Fuse instance
 * @returns {Array} - Array of search results with scores and matches
 */
export const searchContent = (query, limit = 10, mode = 'modal') => {
  if (!query || query.trim().length === 0) {
    return [];
  }

  // Use appropriate Fuse instance based on mode
  const fuse = mode === 'dropdown' ? getFuseInstanceDropdown() : getFuseInstanceModal();
  
  // Perform search
  const results = fuse.search(query, { limit });

  // Filter low quality matches (score > 0.8 indicates poor match - more lenient now)
  const filteredResults = results.filter(r => r.score < 0.8);

  // Transform results with ranking and match highlighting info
  return filteredResults.map((result, index) => ({
    id: result.item.id,
    title: result.item.title,
    description: result.item.description,
    category: result.item.category,
    type: result.item.type,
    path: result.item.path,
    score: result.score, // Lower score = better match
    rank: index + 1,
    matches: result.matches // Preserve match information for highlighting
  }));
};

/**
 * Get search suggestions based on partial query
 * Useful for search autocomplete/suggestions
 */
export const getSearchSuggestions = (query, limit = 5) => {
  if (!query || query.trim().length < 2) {
    return [];
  }

  const results = searchContent(query, limit);
  return results.map(r => r.title);
};

/**
 * Clear the Fuse instance cache (useful for testing or dynamic content updates)
 */
export const clearSearchCache = () => {
  fuseInstanceDropdown = null;
  fuseInstanceModal = null;
};

export default { searchContent, getSearchSuggestions, clearSearchCache };
