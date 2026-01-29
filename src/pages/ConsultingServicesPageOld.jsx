import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Home, X, ChevronDown, Zap, Users, Lightbulb, BarChart3 } from 'lucide-react';
import crmGif from '../assets/customer.gif';
import capitalMarketGif from '../assets/market.gif';
import digitalMarketGif from '../assets/digital-collaboration.gif';
import ecommerceGif from '../assets/online-shopping.gif';
import itServicesGif from '../assets/laptop.gif';
import financeGif from '../assets/business-finance.gif';
import projectGif from '../assets/project-management.gif';
import riskGif from '../assets/strategic-consulting.gif';
import supplyChainGif from '../assets/conveyor-belt.gif';
import treasuryGif from '../assets/business-finance.gif';
import briefcaseGif from '../assets/business-finance.gif';
import handshakeGif from '../assets/team.gif';
import targetGif from '../assets/growth.gif';
import chartGif from '../assets/growth.gif';
import automotiveGif from '../assets/delivery-truck.gif';
import bankingGif from '../assets/market.gif';
import educationGif from '../assets/mortarboard.gif';
import oilGasGif from '../assets/gas.gif';
import healthGif from '../assets/team.gif';
import manufacturingGif from '../assets/building.gif';
import expertiseGif from '../assets/strategic-consulting.gif';
import teamGif from '../assets/project-management.gif';
import resultsGif from '../assets/conveyor-belt.gif';
import agilityGif from '../assets/laptop.gif';

const ConsultingServicesPage = () => {
  const [selectedIndustry, setSelectedIndustry] = useState(null);
  const [selectedService, setSelectedService] = useState('Capital Market Solutions');
  const [expandedSections, setExpandedSections] = useState({});

  const industryDetails = {
    'Automotive': {
      title: 'Automotive',
      content: `The automotive industry is facing interesting and challenging times. As global oil prices continue to escalate, regulations and compliance norms become stringent and consumers continuously demand better features and functionalities. Under such tight constraints, automotive OEMs and Tier 1s are moving from High Cost Centers to Low Cost Centers (HCCs to LCCs) in a bid to build better products, faster and at lower costs. At the same time, dampening demand in developed countries is forcing OEMs and suppliers to consider investing in emerging economies.

The challenge is to become truly global. OEMs and Tier 1s will need to centralize purchase, globalize product development, blend product architectures and manage global inventory – not to mention build and manage a global work force.

To enable this, automotive OEMs and tier 1s need a domain champion with extensive experience in the automotive eco-system and with the ability to innovate faster and reduce manufacturing overheads.

Enterprises rely on us to become truly global. They are able to seamlessly build an integrated enterprise across geographies and economies by leveraging our in depth expertise on the automotive vertical. The technology team can benefit greatly from our skill sets by building products and solutions more aligned to the consumer. We are driving innovation to every subsystem of the automobile and our handpicked team of industry's best gives us a massive competitive advantage as a technology vendor.

By leveraging our proven industry experience, our partners are able to build a 360 degree overview of every functional part of the enterprise. This end to end visibility into all suppliers, partners, employees, etc makes the enterprise an integrated business unit that enjoys the business benefits of globalization without risking profits.

Gagellan Global Solutions leads to business process improvement, greater operational efficiencies, better productivity, improved response time and increase in customer satisfaction and naturally, greater profitability. We have repeatedly delighted our clients around the Asia Pacific Region across all business industry segments through our cutting edge IT services and consulting services and outsourcing services.`
    },
    'Education': {
      title: 'Education',
      content: `Gagellan helps provide E-Learning & Infrastructure solutions required by schools and children in a safe environment that will protect from internet vulnerability of each school children.

We provide AI-based solutions to make e-Textbooks platforms that transforms books print into a digital format with multimedia features for engaging e-learning experiences. Our services effectively whether in the classroom or for school or management requires more than just buying devices. An effective technology program includes consideration not only for hardware and software but infrastructure, professional development, vision, and a great deal of curriculum work.

Gagellan and partner companies specialize in e-learning content development, instructional design, educational design, project management, LMS implementation, research, and training evaluations.

Our services in educational technology is used properly the focus of students and teachers is not the technology but the learning it facilitates. For technology to be an effective educational tool it must be available and accessible when students need it.

Our company consultancy services specialize in design, planning development, evaluation, and implementation of E-Learning & Infrastructure solutions and development solutions across education & other sectors.

Key Advantages:
• Our solution helps each school easily provide requisite documents in case of regulatory compliance from education ministry's
• Gagellan Solutions can help your school effectively implement technology
• Gagellan Solutions provides educational institutions with consulting for the management, training, and evaluation of their information technology
• Our solutions technology-driven innovative analytical tools and instruments can help in solving educational administrative problems
• Our services support the best utilisation of education technology to support scientific foundation and new discoveries
• A strong team of Domain experts from Education industry which can easily align with the technical teams to provide path breaking & feasible solutions`
    },
    'Health and Life Services': {
      title: 'Health and Life Services',
      content: `The healthcare and life services industry is undergoing significant transformation with digital innovation, regulatory compliance, and quality improvement being paramount concerns. Healthcare organizations face complex challenges including patient data security, interoperability of systems, compliance with healthcare regulations, and the need to improve patient outcomes while managing costs.

Enterprises rely on us to deliver comprehensive healthcare solutions. They are able to seamlessly build integrated healthcare systems across multiple facilities and geographies by leveraging our in-depth expertise in the healthcare vertical. Our technology team brings specialized knowledge in healthcare workflows, clinical operations, and patient management systems.

Gagellan Global Solutions leads to improved patient care, better operational efficiencies, enhanced data security, faster response times and increased patient satisfaction. We provide end-to-end health IT solutions including EHR systems, hospital management, healthcare analytics, and telemedicine platforms.

By leveraging our proven industry experience, our healthcare partners are able to build a comprehensive overview of every functional aspect of their operations. This end-to-end visibility into patient data, resources, staff, and compliance requirements makes the healthcare enterprise an integrated unit that delivers better outcomes while maintaining profitability and regulatory compliance.`
    },
    'Manufacturing': {
      title: 'Manufacturing',
      content: `Today's collaborative Manufacturing Industries need to implement enterprise-wide solutions that enable Business Profitability and Growth. We help Manufacturing Companies leverage on past and future IT investments to capture new business opportunities and share more product information with partners, suppliers and customers.

At Gagellan Global Solutions, Manufacturing Industry is a focus vertical in the Automotive, Industrials and Hi-Tech Domains. We partner with Global Manufacturing Corporations in bringing products faster to their target markets. We help customers globalize their processes & systems efficiently through a unique blend of Domain-Intensive Technology, process expertise and uncompromising quality standards.

We combine Industry specific knowledge with Technology expertise to create accelerated solutions that deliver real, tangible value for Manufacturing Business. We ensure that our solutions help our clients to achieve new levels of Efficiency, Productivity and Profitability.

Our exceptional strengths are manifested through development of our proprietary Business Intelligence tools, an established center of excellence of the Oracle Apps practice and the focused SAP practice. We also provide consulting expertise projects in Supply Chain Management (SCM), Product Lifecycle Management (PLM), Manufacturing Execution Systems (MES), etc.

Key Solutions:
• ERP Audits and Risk Management
• Compliance Consultancy Services
• Activity Based Costing
• Process and Discreet Manufacturing solutions
• Defect and cycle time reduction
• Customized application development management aligned to your Business processes

Securing and expanding your market position in the Manufacturing sector requires strong processes and IT implementation frameworks. Optimizing your Business processes and Technology Environment, Gagellan Global Solutions plans, builds and implements cost-effective, integrated solutions that maximize your ROI.`
    },
    'Banking and Financial Services': {
      title: 'Banking and Financial Services',
      content: `Banks and financial institutions today face an environment marked by rapid consolidation, rising customer expectations, increasing regulatory requirements and fierce competition. In this dynamic scenario, creating, leveraging and retaining value from customer relationships and maintaining profitably pose crucial challenges.

The dynamic business scenario in the Banking and Financial Services marketplace offers just the kind of challenge that Gagellan Global Solutions enjoys. We believe that in an era of fiercer competition, banks can still improve their performance and bottom line by carefully allocating technology funds for measurable returns on investment.

With wide level of Domain experience, Gagellan Global Solutions focused on ensuring that our services and solutions are aligned with your business goals of enterprise agility, business vigour and operational excellence. The concrete benefits that your enterprise stands to gain are reduced operational risk, enhanced employee productivity, streamlined processes and a single comprehensive view of customers across various distribution channels. To gain and retain market share, we provide you with the means to maximize operational efficiencies by building new products and services to leverage technology across the entire organization.

Our Services Include:
• Application development and management services
• SOA consulting services
• Packaged software implementation, integration
• Technology infrastructure and business intelligence services
• J2EE and .NET products

Migration & Reengineering Services:
• Cross vendor and same vendor migration spanning across platform/DB upgrade
• Application/UI reengineering

Legacy Modernisation Services:
• Platforms and applications including IBM mainframes and AS/400 to open systems

Risk & Compliance Solutions:
• AML (Anti-Money Laundering)
• SOX compliance
• Credit/Operational risk
• Basel II - Credit/Operational risk

Business Intelligence:
• Domain-specific solutions for banking, wealth management, Insurance

Application Services:
• Application development, maintenance services
• Package implementation for core banking
• Asset liability management
• Risk management
• Reinsurance and other peripheral applications

Gagellan Global Solutions works as your Total Solutions Partner helping ensure that you contain costs and expand revenue streams by assessing, designing, retooling, building and managing business applications, processes and technology.`
    },
    'Oil & Gas Sector': {
      title: 'Oil & Gas Sector',
      content: `In these volatile global scenarios for energy markets, stakes are getting bigger & more challenging for the biggest Oil and Gas firms around the world contributed by:

• Large capital at higher risks due to highly volatile pricing & coupled with low margins
• Stringent & often changing regulatory guidelines make the operations even more complex
• Hugely varied crude qualities and extensive supply chain requirements make managing refinery operations even more complex & needing critical control at every stage
• The extremely large amount of data needed to be processed & stored makes qualitative reporting and analysis a tough task at management levels

Gagellan Global Solutions helps Oil and Gas firms address complexity through solutions which can effectively collect data from oil wells to retail outlets, integrate different parts of value chain to gain transparency and provide tools and solutions to effectively analyze data.

Helping Gagellan address complexity is a team of technologists working with the domain experts in the areas of analytics, enterprise resource planning, product engineering services and portals and content management solutions to leverage technology for meeting the business goals.

Key Advantages:

• Experience of working with world's largest retail firms to bring their best practices to Oil and Gas retail outlets
• A unique energy trading practice working closely with financial experts to bring financial services best practice to energy trading
• A strong domain team with experience working in refineries, Oil and Gas retail and energy trading
• Strong presence and relationship with Oil and Gas firms in India, Middle East and Southeast Asia, unique among all the offshore firms
• A strong team of Domain experts from Oil & refinery industry which can easily align with the technical teams to provide path breaking & feasible solutions

Our Solutions Address:
• Data collection and integration from wells to retail outlets
• Supply chain transparency and optimization
• Refinery operations management and control
• Energy trading platforms
• Analytics and business intelligence for energy markets
• Regulatory compliance and reporting
• Asset management and lifecycle optimization`
    }
  };

  const consultingServices = [
    {
      title: 'Customer Relationship Management',
      category: 'CRM',
      gif: crmGif,
      description: 'Optimize customer relationships by integrating marketing, sales, and service in an organized way',
      link: '/consultingservices/crm',
      fullDescription: 'Our CRM solutions enable organizations to manage customer interactions, streamline processes, and boost profitability. We help you consolidate customer data, automate workflows, and gain actionable insights to improve customer satisfaction and retention.',
      subtopics: {
        'CRM Strategy & Assessment': 'We evaluate your current customer management processes, identify gaps, and design a CRM roadmap aligned with your business objectives and customer lifecycle needs.',
        'Implementation & Integration': 'End-to-end implementation of CRM platforms with seamless integration to your existing systems, including data migration, customization, and user training.',
        'Sales & Marketing Automation': 'Automate sales pipelines, marketing campaigns, and lead nurturing processes to increase conversion rates and reduce sales cycles.',
        'Customer Analytics': 'Leverage CRM data to generate 360-degree customer views, predictive analytics, and actionable business intelligence for targeted marketing and retention strategies.',
        'Support & Optimization': 'Ongoing support, system optimization, and continuous improvement to maximize ROI and ensure effective adoption across your organization.'
      }
    },
    {
      title: 'Capital Market Solutions',
      category: 'Capital Market',
      gif: capitalMarketGif,
      description: 'End-to-end trade pricing, capture and processing platform solutions',
      link: '/consultingservices/capitalmarket',
      fullDescription: 'We provide complete end-to-end trade pricing, capture and processing solutions catering to institutional banking businesses using modern trading platforms and technologies.',
      subtopics: {
        'Trade Lifecycle Management': 'Comprehensive trade pricing, capture, processing platform, catering for the institutional banking business using Murex, Calypso, SunGard Front Arena, MISYS Kondor for trading processes.',
        'Risk Management & Compliance': 'Risk Management & Compliance solutions including PRL and Cash Management, confirmations and settlements, and accounting modules.',
        'Pre-Trade & Post-Trade Solutions': 'Pre-Trade and Post-Trade Solution encompasses the whole pre-trade sequences and triggering of post-trade workflows with real-time integrations.',
        'Front Office Functions': 'Front Office Function & Trade Management Solutions providing upstream and downstream interfaces for real-time and end of day operations.',
        'Upstream & Downstream Integrations': 'Real-time and end-of-day integrations connecting all components of your trading infrastructure for seamless operations.'
      }
    },
    {
      title: 'Digital Marketing',
      category: 'Marketing',
      gif: digitalMarketGif,
      description: 'SEO, SEM, and content management solutions for digital transformation',
      link: '/consultingservices/digitalmarketing',
      fullDescription: 'Transform your digital presence with our comprehensive digital marketing services. We combine SEO, SEM, content strategy, and analytics to drive measurable business growth.',
      subtopics: {
        'Search Engine Optimization (SEO)': 'Strategic SEO optimization to improve organic visibility, keyword rankings, and drive qualified traffic to your digital properties.',
        'Search Engine Marketing (SEM)': 'Data-driven SEM campaigns with Google Ads, Bing, and other platforms to maximize ROI and achieve your conversion targets.',
        'Content Management Solutions': 'Strategic content creation, management, and distribution across multiple channels to establish thought leadership and engage your audience.',
        'Social Media Marketing': 'Comprehensive social media strategies, content creation, community management, and paid social campaigns to build brand awareness.',
        'Analytics & Reporting': 'Advanced analytics, dashboards, and reporting to track campaign performance, optimize budgets, and demonstrate marketing ROI.'
      }
    },
    {
      title: 'E-Commerce Solutions',
      category: 'E-Commerce',
      gif: ecommerceGif,
      description: 'Competitive e-commerce solutions with secure online business integration',
      link: '/consultingservices/ecommerce',
      fullDescription: 'Build a powerful e-commerce presence with our end-to-end solutions. From platform selection to integration, we enable secure, scalable online businesses.',
      subtopics: {
        'E-Commerce Platform Selection & Implementation': 'Evaluate and implement the right e-commerce platform (Shopify, Magento, WooCommerce, custom solutions) aligned with your business requirements.',
        'Online Store Design & Development': 'User-centric design and development of e-commerce storefronts with responsive design, intuitive navigation, and conversion optimization.',
        'Payment Gateway Integration': 'Secure integration of payment gateways, multiple payment methods, PCI DSS compliance, and fraud prevention mechanisms.',
        'Inventory & Order Management': 'Automated inventory management, real-time stock updates, order processing, and fulfillment automation across channels.',
        'E-Commerce Analytics & Optimization': 'Performance tracking, conversion rate optimization, A/B testing, and data-driven strategies to increase sales and customer lifetime value.'
      }
    },
    {
      title: 'IT Consulting Services',
      category: 'IT',
      gif: itServicesGif,
      description: 'Integrated IT solutions for business, technology and process management',
      link: '/consultingservices/itservices',
      fullDescription: 'Comprehensive IT consulting to align technology with business strategy. We help organizations optimize infrastructure, processes, and digital capabilities.',
      subtopics: {
        'IT Strategy & Roadmap': 'Develop comprehensive IT strategies aligned with business objectives, digital transformation goals, and technology trends.',
        'Infrastructure Assessment & Optimization': 'Evaluate current IT infrastructure, identify optimization opportunities, and recommend solutions for improved performance and efficiency.',
        'Cloud Migration & Management': 'Plan and execute cloud migration strategies, select appropriate cloud platforms, and manage cloud infrastructure effectively.',
        'Cybersecurity & Compliance': 'Implement robust security frameworks, compliance solutions, and risk management practices to protect your digital assets.',
        'Digital Transformation': 'Guide your organization through digital transformation initiatives including process automation, analytics, and emerging technologies.'
      }
    },
    {
      title: 'Finance Management',
      category: 'Finance',
      gif: financeGif,
      description: 'Transform financial management with better insight into financials and planning',
      link: '/consultingservices/financemanagement',
      fullDescription: 'Our finance management solutions provide real-time insights into financial performance and enable data-driven decision-making across your organization.',
      subtopics: {
        'Financial Planning & Analysis': 'Develop comprehensive financial plans, budgeting frameworks, and forecasting models for strategic financial management.',
        'ERP & Accounting System Implementation': 'Implement enterprise resource planning and accounting systems (SAP, Oracle, NetSuite) tailored to your financial processes.',
        'Management Accounting & Reporting': 'Design and implement management accounting frameworks, KPIs, and reporting dashboards for financial visibility.',
        'Cost Management & Optimization': 'Identify cost reduction opportunities, optimize spending, and improve financial efficiency across operations.',
        'Treasury & Cash Management': 'Optimize cash flow, liquidity management, working capital optimization, and treasury operations.'
      }
    },
    {
      title: 'Project Management',
      category: 'Projects',
      gif: projectGif,
      description: 'Programme management office with controlled project execution and delivery',
      link: '/consultingservices/projectmanagement',
      fullDescription: 'Establish and optimize your Program Management Office (PMO) for controlled project execution and successful delivery on time and within budget.',
      subtopics: {
        'PMO Establishment & Optimization': 'Design and establish Program Management Office structures, governance frameworks, and processes aligned with your organization.',
        'Project Planning & Scheduling': 'Comprehensive project planning, resource allocation, scheduling, and baseline management for successful project execution.',
        'Risk & Issue Management': 'Identify, analyze, and mitigate project risks; manage issues and changes effectively to ensure project success.',
        'Portfolio Management': 'Strategic portfolio management, project selection criteria, prioritization, and optimization for maximum business value.',
        'Project Team Development': 'Project management training, competency development, and best practices implementation for continuous improvement.'
      }
    },
    {
      title: 'Risk Management',
      category: 'Risk',
      gif: riskGif,
      description: 'Comprehensive risk management framework and Basel II compliance services',
      link: '/consultingservices/riskmanagement',
      fullDescription: 'Implement comprehensive risk management frameworks and ensure regulatory compliance (Basel II, Basel III) to protect your organization.',
      subtopics: {
        'Enterprise Risk Management Framework': 'Design and implement comprehensive ERM frameworks aligned with ISO 31000 and regulatory requirements.',
        'Credit & Operational Risk': 'Assess and manage credit risk, operational risk, and implement mitigation strategies specific to your industry.',
        'Basel II & III Compliance': 'Implement Basel II/III compliance requirements, capital adequacy calculations, and regulatory reporting.',
        'Risk Analytics & Reporting': 'Advanced risk analytics, scenario modeling, stress testing, and comprehensive risk reporting dashboards.',
        'Compliance & Governance': 'Establish compliance frameworks, governance structures, and processes to meet regulatory requirements and industry standards.'
      }
    },
    {
      title: 'Supply Chain Management',
      category: 'Supply Chain',
      gif: supplyChainGif,
      description: 'Optimize supply chain with planning, logistics, and procurement solutions',
      link: '/consultingservices/supplychainmanagement',
      fullDescription: 'Optimize your entire supply chain with advanced planning, logistics, procurement, and visibility solutions to improve efficiency and reduce costs.',
      subtopics: {
        'Supply Chain Strategy & Design': 'Evaluate current supply chain structure, identify optimization opportunities, and design an optimized supply chain network.',
        'Demand Planning & Forecasting': 'Implement advanced demand planning and forecasting solutions to balance inventory and meet customer demand effectively.',
        'Procurement Optimization': 'Streamline procurement processes, supplier management, contract negotiations, and cost reduction initiatives.',
        'Logistics & Distribution': 'Optimize warehouse operations, distribution networks, transportation management, and last-mile delivery efficiency.',
        'Supply Chain Visibility & Analytics': 'Implement supply chain visibility solutions, analytics, and dashboards for real-time tracking and optimization.'
      }
    },
    {
      title: 'Treasury Management',
      category: 'Treasury',
      gif: treasuryGif,
      description: 'Cash flow, liquidity, and treasury operations management',
      link: '/consultingservices/treasurymanagement',
      fullDescription: 'Optimize treasury operations with comprehensive cash management, liquidity solutions, and financial risk management.',
      subtopics: {
        'Cash Flow Management': 'Implement cash flow forecasting, monitoring, and optimization strategies to maintain optimal liquidity.',
        'Liquidity Management': 'Develop liquidity strategies, manage working capital, and ensure adequate cash reserves for operational needs.',
        'Treasury Operations Automation': 'Automate treasury operations including payments, collections, reconciliation, and reporting.',
        'Foreign Exchange & Market Risk': 'Develop FX strategies, hedge market risks, and manage financial exposures across global operations.',
        'Treasury Analytics & Reporting': 'Comprehensive treasury dashboards, analytics, and reporting for financial visibility and decision-making.'
      }
    },
  ];

  const consultingApproaches = [
    {
      gif: briefcaseGif,
      title: 'Strategy Consulting',
      description: 'Business strategy, market analysis, and competitive positioning'
    },
    {
      gif: handshakeGif,
      title: 'Organizational Design',
      description: 'Organization structure, process optimization, and change management'
    },
    {
      gif: targetGif,
      title: 'Operations Consulting',
      description: 'Operational efficiency, cost reduction, and performance improvement'
    },
    {
      gif: chartGif,
      title: 'Technology Strategy',
      description: 'Technology roadmap, digital transformation, and IT strategy'
    },
    {
      gif: crmGif,
      title: 'Customer Experience',
      description: 'Customer journey mapping, experience design, and engagement strategies'
    },
    {
      gif: financeGif,
      title: 'Financial Consulting',
      description: 'Financial planning, budgeting, and performance management'
    },
  ];

  const consultingMethodology = [
    {
      phase: 'Discovery & Assessment',
      icon: '🔍',
      steps: [
        'Comprehensive business process review',
        'Current state analysis and gap identification',
        'Stakeholder interviews and workshops',
        'Competitive analysis and market positioning',
        'Risk assessment and opportunity identification'
      ]
    },
    {
      phase: 'Strategy & Planning',
      icon: '📋',
      steps: [
        'Strategic roadmap development',
        'Solution architecture design',
        'Resource planning and allocation',
        'Risk mitigation strategy',
        'Timeline and milestone definition'
      ]
    },
    {
      phase: 'Implementation & Execution',
      icon: '🚀',
      steps: [
        'Solution design and configuration',
        'Data migration and integration',
        'Testing and quality assurance',
        'User training and change management',
        'Go-live support and optimization'
      ]
    },
    {
      phase: 'Optimization & Support',
      icon: '✨',
      steps: [
        'Performance monitoring and optimization',
        'Continuous process improvement',
        'Ongoing technical support',
        'User adoption tracking',
        'ROI measurement and reporting'
      ]
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-cyan-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="flex items-center gap-1 text-cyan-600 hover:text-cyan-700 transition-colors">
              <Home size={16} />
              <span>Home</span>
            </Link>
            <ChevronRight size={16} className="text-cyan-400" />
            <span className="text-cyan-700 font-medium">Consulting Services</span>
          </div>
        </div>
      </div>

      {/* Main Content with Sidebar */}
      <div className="bg-gradient-to-br from-gray-50 to-white min-h-[calc(100vh-200px)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Left Sidebar Navigation */}
            <div className="lg:col-span-1">
              <div className="bg-white/50 backdrop-blur-xl rounded-lg shadow-lg overflow-hidden sticky top-24 border border-cyan-200/30">
                {/* By Industry Section */}
                <div className="border-b border-gray-200">
                  <button
                    onClick={() => setExpandedSections(prev => ({ ...prev, byIndustry: !prev.byIndustry }))}
                    className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-4 flex items-center justify-between transition-colors backdrop-blur-xl border border-cyan-400/30 hover:border-cyan-300/50"
                  >
                    <span>By Industry</span>
                    <ChevronDown size={18} className={`transition-transform ${expandedSections.byIndustry ? 'rotate-180' : ''}`} />
                  </button>
                  {expandedSections.byIndustry && (
                    <div className="py-2">
                      {['Automotive', 'Banking and Financial Services', 'Education', 'Oil & Gas Sector', 'Health and Life Services', 'Manufacturing'].map((industry) => (
                        <button
                          key={industry}
                          onClick={() => {
                            setSelectedService(null);
                            setSelectedIndustry(industry);
                          }}
                          className="w-full text-left px-6 py-2 text-cyan-600 hover:bg-cyan-50/50 hover:backdrop-blur-sm transition-colors text-sm font-medium border-l-4 border-cyan-600 font-semibold"
                        >
                          {industry}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* By Domain Section */}
                <div>
                  <button
                    onClick={() => setExpandedSections(prev => ({ ...prev, byDomain: !prev.byDomain }))}
                    className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-4 flex items-center justify-between transition-colors backdrop-blur-xl border border-cyan-400/30 hover:border-cyan-300/50"
                  >
                    <span>By Domain</span>
                    <ChevronDown size={18} className={`transition-transform ${expandedSections.byDomain ? 'rotate-180' : ''}`} />
                  </button>
                  {expandedSections.byDomain && (
                    <div className="py-2">
                      {consultingServices.map((service) => (
                        <button
                          key={service.title}
                          onClick={() => {
                            setSelectedIndustry(null);
                            setSelectedService(service.title);
                          }}
                          className={`w-full text-left px-6 py-2 transition-colors text-sm font-medium border-l-4 font-semibold ${
                            selectedService === service.title
                              ? 'bg-cyan-100/50 text-cyan-700 border-cyan-600 backdrop-blur-sm'
                              : 'text-cyan-600 hover:bg-cyan-50/50 border-transparent hover:border-cyan-600 hover:backdrop-blur-sm'
                          }`}
                        >
                          {service.title}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Content Area */}
            <div className="lg:col-span-3">
              {/* Show Industry Details */}
              {selectedIndustry && industryDetails[selectedIndustry] ? (
                <div className="bg-white/80 backdrop-blur-md rounded-lg shadow-lg overflow-hidden border border-cyan-200/30">
                  <div className="bg-gradient-to-r from-cyan-600 to-cyan-700 px-8 py-6">
                    <h1 className="text-4xl md:text-5xl font-bold text-white">{selectedIndustry}</h1>
                  </div>
                  
                  <div className="px-8 py-8">
                    <div className="prose max-w-none text-gray-700 space-y-6">
                      {industryDetails[selectedIndustry].content.split('\n\n').map((paragraph, idx) => (
                        <div key={idx}>
                          {paragraph.includes('•') ? (
                            <ul className="list-none space-y-3">
                              {paragraph.split('\n').map((item, i) => (
                                item.startsWith('•') ? (
                                  <li key={i} className="flex gap-3">
                                    <span className="text-cyan-600 flex-shrink-0 mt-1 font-bold">▹</span>
                                    <span className="text-gray-700">{item.replace('•', '').trim()}</span>
                                  </li>
                                ) : null
                              ))}
                            </ul>
                          ) : (
                            <p className="text-gray-700 leading-relaxed">{paragraph}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                // Show Service Details or Default
                selectedService && consultingServices.find(s => s.title === selectedService) ? (
                  <div className="bg-white/80 backdrop-blur-md rounded-lg shadow-lg overflow-hidden border border-cyan-200/30">
                    <div className="bg-gradient-to-r from-cyan-600 to-cyan-700 px-8 py-8 flex items-center gap-6">
                      <div className="w-20 h-20 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <img src={consultingServices.find(s => s.title === selectedService)?.gif} alt={selectedService} className="w-16 h-16 object-contain" />
                      </div>
                      <div>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{selectedService}</h1>
                        <p className="text-white/90 text-base">{consultingServices.find(s => s.title === selectedService)?.category}</p>
                      </div>
                    </div>
                    
                    <div className="px-8 py-10">
                      {/* Overview */}
                      <div className="mb-10">
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Overview</h2>
                        <p className="text-gray-700 leading-relaxed mb-6">
                          {consultingServices.find(s => s.title === selectedService)?.fullDescription}
                        </p>
                        <p className="text-gray-700 leading-relaxed">
                          {consultingServices.find(s => s.title === selectedService)?.description}
                        </p>
                      </div>

                      {/* Subtopics as Accordion */}
                      <div className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-6">Service Components</h2>
                        <div className="space-y-4">
                          {Object.entries(consultingServices.find(s => s.title === selectedService)?.subtopics || {}).map(([topic, details], idx) => (
                            <div key={idx} className="border border-cyan-200/50 rounded-lg overflow-hidden hover:border-cyan-400/50 transition-colors">
                              <button
                                onClick={() => {
                                  const currentKey = selectedService + 'subtopic' + idx;
                                  const isCurrentlyOpen = expandedSections[currentKey];
                                  setExpandedSections(isCurrentlyOpen ? {} : { [currentKey]: true });
                                }}
                                className="w-full bg-gradient-to-r from-cyan-50/50 to-cyan-100/50 hover:from-cyan-100 hover:to-cyan-150 backdrop-blur-xl px-6 py-4 flex items-center justify-between transition-all group"
                              >
                                <div className="text-left">
                                  <span className="font-semibold text-gray-900 group-hover:text-cyan-700 transition-colors text-base">{topic}</span>
                                </div>
                                <ChevronDown 
                                  size={24} 
                                  className={`text-cyan-600 flex-shrink-0 transition-transform duration-300 ${expandedSections[selectedService + 'subtopic' + idx] ? 'rotate-180' : ''}`}
                                />
                              </button>
                              {expandedSections[selectedService + 'subtopic' + idx] && (
                                <div className="px-6 py-6 bg-white/60 text-gray-700 border-t border-cyan-200/30">
                                  <p className="leading-relaxed text-base">{details}</p>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Key Benefits */}
                      <div className="bg-gradient-to-r from-cyan-50/50 to-cyan-100/50 rounded-lg p-8 border border-cyan-200/50 backdrop-blur-sm">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Key Benefits</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex gap-3">
                            <span className="text-cyan-600 flex-shrink-0 mt-1 font-bold text-xl">✓</span>
                            <span className="text-gray-700">Measurable business outcomes and ROI</span>
                          </div>
                          <div className="flex gap-3">
                            <span className="text-cyan-600 flex-shrink-0 mt-1 font-bold text-xl">✓</span>
                            <span className="text-gray-700">Expert team with deep domain knowledge</span>
                          </div>
                          <div className="flex gap-3">
                            <span className="text-cyan-600 flex-shrink-0 mt-1 font-bold text-xl">✓</span>
                            <span className="text-gray-700">Customized solutions aligned to your needs</span>
                          </div>
                          <div className="flex gap-3">
                            <span className="text-cyan-600 flex-shrink-0 mt-1 font-bold text-xl">✓</span>
                            <span className="text-gray-700">Implementation support & ongoing optimization</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  // Default View
                  <div className="bg-white/80 backdrop-blur-md rounded-lg shadow-lg overflow-hidden border border-cyan-200/30">
                    <div className="bg-gradient-to-r from-cyan-600 to-cyan-700 px-8 py-6">
                      <h1 className="text-4xl md:text-5xl font-bold text-white">Our Consulting Services</h1>
                    </div>
                    
                    <div className="px-8 py-8">
                      <p className="text-gray-700 mb-8 text-base">
                        Select a service or industry from the navigation menu to view detailed information. We provide comprehensive consulting solutions across multiple domains and industries to help your business achieve its strategic objectives.
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {consultingServices.slice(0, 4).map((service, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSelectedService(service.title)}
                            className="text-left p-6 bg-cyan-500/20 backdrop-blur-xl border border-cyan-300/40 hover:border-cyan-400/60 rounded-lg hover:shadow-lg transition-all hover:scale-105 hover:bg-cyan-500/30"
                          >
                            <h3 className="font-semibold text-gray-900 mb-2 text-base">{service.title}</h3>
                            <p className="text-sm text-gray-700">{service.description}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Consulting Approach Section */}}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Consulting Approach</h2>
              <p className="text-gray-700 text-base max-w-3xl mx-auto">
                A proven 4-phase methodology designed to deliver measurable results and sustainable value
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {consultingMethodology.map((phase, idx) => (
                <div
                  key={idx}
                  className="relative"
                >
                  {/* Connection Line */}
                  {idx < consultingMethodology.length - 1 && (
                    <div className="hidden lg:block absolute top-24 left-full w-6 h-1 bg-gradient-to-r from-cyan-500 to-transparent"></div>
                  )}

                  <div className="bg-white/40 backdrop-blur-xl border border-white/60 hover:border-cyan-300/80 rounded-xl p-6 h-full transition-all hover:shadow-2xl hover:-translate-y-2 hover:bg-white/50">
                    <div className="flex items-center gap-3 mb-4">
                      <div>
                        <img src={[briefcaseGif, handshakeGif, targetGif, chartGif][idx]} alt={phase.phase} className="w-12 h-12 object-contain" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">{phase.phase}</h3>
                    </div>
                    
                    <ul className="space-y-3">
                      {phase.steps.map((step, stepIdx) => (
                        <li key={stepIdx} className="flex gap-3">
                          <span className="text-cyan-600 flex-shrink-0 font-bold">•</span>
                          <span className="text-sm text-gray-700">{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Gagellan Section */}
        <section className="py-16 bg-gradient-to-br from-cyan-900/5 to-cyan-800/5 border-t border-cyan-200/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">Why Choose Gagellan</h2>
              <p className="text-gray-700 text-base">Delivering excellence through expertise, experience, and innovation</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white/40 backdrop-blur-xl border border-white/60 hover:border-cyan-300/80 rounded-xl p-8 hover:shadow-2xl transition-all hover:-translate-y-2 hover:bg-white/50 group">
                <div className="mb-4">
                  <img src={expertiseGif} alt="Industry Expertise" className="w-12 h-12 object-contain group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Industry Expertise</h3>
                <p className="text-gray-700 text-sm leading-relaxed">20+ years of proven experience across diverse industries with deep domain knowledge and best practices</p>
              </div>

              <div className="bg-white/40 backdrop-blur-xl border border-white/60 hover:border-cyan-300/80 rounded-xl p-8 hover:shadow-2xl transition-all hover:-translate-y-2 hover:bg-white/50 group">
                <div className="mb-4">
                  <img src={teamGif} alt="Expert Team" className="w-12 h-12 object-contain group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Expert Team</h3>
                <p className="text-gray-700 text-sm leading-relaxed">Highly skilled consultants, architects, and engineers with certifications and real-world experience</p>
              </div>

              <div className="bg-white/40 backdrop-blur-xl border border-white/60 hover:border-cyan-300/80 rounded-xl p-8 hover:shadow-2xl transition-all hover:-translate-y-2 hover:bg-white/50 group">
                <div className="mb-4">
                  <img src={resultsGif} alt="Proven Results" className="w-12 h-12 object-contain group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Proven Results</h3>
                <p className="text-gray-700 text-sm leading-relaxed">95% client satisfaction rate with documented ROI improvements and successful implementations</p>
              </div>

              <div className="bg-white/40 backdrop-blur-xl border border-white/60 hover:border-cyan-300/80 rounded-xl p-8 hover:shadow-2xl transition-all hover:-translate-y-2 hover:bg-white/50 group">
                <div className="mb-4">
                  <img src={agilityGif} alt="Agile Approach" className="w-12 h-12 object-contain group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Agile Approach</h3>
                <p className="text-gray-700 text-sm leading-relaxed">Flexible, adaptive methodology that responds to changing business needs and delivers rapid results</p>
              </div>
            </div>
          </div>
        </section>
      </div>
  );
};

export default ConsultingServicesPage;
