import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';

const ECommercePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="flex items-center gap-1 text-black hover:text-cyan-600 transition-colors">
              <Home size={16} />
              <span>Home</span>
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <Link to="/consulting-services" className="text-black hover:text-cyan-600 transition-colors">
              Consulting Services
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <span className="text-gray-700 font-medium">E-Commerce</span>
          </div>
        </div>
      </div>
      
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              E-Commerce
            </h1>
            
            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <p>
                At Gagellan our E-commerce solutions are focused to provide organizations competitive edge while maintaining & optimizing their online business efforts using better & more cost effective current tools, technology and techniques for designing, deploying and maintaining robust, scalable and highly effective online presence.
              </p>

              <p>
                We offer advanced high end & secured ecommerce functionality to your existing website in order to sell online with complete integration of your web store, inventory, accounting and CRM. Built on Microsoft .Net & Java platforms our affordable, integrated solutions provide accurate real time data & transaction details throughout your organization as well as to your customers.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Our E-Commerce Solutions</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>E-Commerce Platform Selection & Implementation:</strong> Evaluate and implement the right e-commerce platform (Shopify, Magento, WooCommerce, custom solutions) aligned with your business requirements</li>
                <li><strong>Online Store Design & Development:</strong> User-centric design and development of e-commerce storefronts with responsive design, intuitive navigation, and conversion optimization</li>
                <li><strong>Payment Gateway Integration:</strong> Secure integration of payment gateways, multiple payment methods, PCI DSS compliance, and fraud prevention mechanisms</li>
                <li><strong>Inventory & Order Management:</strong> Automated inventory management, real-time stock updates, order processing, and fulfillment automation across channels</li>
                <li><strong>E-Commerce Analytics & Optimization:</strong> Performance tracking, conversion rate optimization, A/B testing, and data-driven strategies to increase sales and customer lifetime value</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Third Party Application Customization</h2>
              <p>
                As a domain expert & technology solution provider we provide customization to third party applications like IBM commerce suite, Microsoft commerce, ATG ecommerce, Interprise suite, Magento, Hybris. Our E-commerce solutions help Businesses move quickly to take advantage of new opportunities and to put your E-commerce plans into action with reduced costs in site development & deployment. This solution helps you to get your site up and running promptly, so you can start selling right away while making improvements & adding features in real time.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Business-To-Business E-Commerce</h2>
              <p>
                We enable companies to take advantage of what B2B & E-commerce has to offer in outperforming competition & reducing transactions costs, better inventory control by lessening the risk of out-of-stock products, increasing the efficiency of their acquisition processes, and the integration of individualized business processes.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Our B2B Advantage Solutions Include:</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Online collaboration and project management solutions</li>
                <li>Online solutions to provide self-service for customers, partners and suppliers</li>
                <li>Anytime, quick & accurate product updates to customers, suppliers and partners</li>
                <li>Solutions for online order placement/delivery schedules to your customers</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Business-To-Consumer E-Commerce</h2>
              <p>
                In our Business to consumer solution we encompass a variety of advanced value-added features to enable easy, user friendly & highly secured transactions.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Our Business-to-Consumer E-Commerce Solutions Include:</h3>
              
              <h4 className="text-lg font-semibold text-gray-700 mt-4">Display Catalog</h4>
              <p>Provide product details & choices to your visitors with an organized and often hierarchical but user friendly data store of product & availability.</p>

              <h4 className="text-lg font-semibold text-gray-700 mt-4">Shopping Cart</h4>
              <p>Maintain complete relationship between your visitors and the products they want and simultaneous offers & promotions with options to add and delete items. View/change the quantity ordered and then resume shopping or proceed to checkout.</p>

              <h4 className="text-lg font-semibold text-gray-700 mt-4">Smart Recommendations</h4>
              <p>Repeat customer recommendations, based on purchase history choice to increase average order value and customer satisfaction.</p>

              <h4 className="text-lg font-semibold text-gray-700 mt-4">Authentication</h4>
              <p>Customer recognition & verification for personal attention and streamlined checkout experience.</p>

              <h4 className="text-lg font-semibold text-gray-700 mt-4">Payment Options</h4>
              <p>Secured, verified & hassle free money transfer to your own accounts on buyer purchase with multiple payment method support.</p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Key Benefits</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Competitive edge through robust, scalable online presence</li>
                <li>Reduced site development & deployment costs</li>
                <li>Complete integration with inventory, accounting and CRM systems</li>
                <li>Accurate real-time data & transaction details</li>
                <li>Quick time-to-market with ready-made solutions</li>
                <li>Flexible customization on proven platforms</li>
                <li>Enhanced customer experience and satisfaction</li>
                <li>Increased sales and revenue through optimized storefronts</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ECommercePage;

