import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';

const SupplyChainManagementPage = () => {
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
            <span className="text-gray-700 font-medium">Supply Chain Management</span>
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
              Supply Chain Management
            </h1>
            
            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <p>
                We provide manufacturing organizations highly effective Supply Chain Management solutions to deal with the complex and dynamic global supply chain while expanding their value network globally for strategic growth. We help product-based companies optimize their IT investments by incorporating proven supply chain management practices into their business & operations.
              </p>

              <p>
                We enable you to enhance flexibility and market responsiveness to demand variation while effectively meeting the product demand with efficient planning & inventory availability at minimum costs. Our focus is to enable you to reduce costs, accelerate time-to-market and improve service & delivery capability. We provide specific solutions to enhance each of your business processes defined by the ever-evolving customer requirements, market dynamics, regulations and sales channels.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Planning & Demand Management</h2>
              <p>
                Our innovative demand management solutions allow you to offer enhanced customer satisfaction by emphasizing on major focus areas like:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Comprehensive forecasting & anticipating sales trends</li>
                <li>Dynamic demand & supply management to minimize inventory and associated costs</li>
                <li>Integrated supply chain visibility through collaboration across the value chain & geographies</li>
                <li>Seamless planning through process-based applications and tools</li>
                <li>Customized solutions for demand planning, procurement & supplier integration</li>
                <li>Sales and operations planning</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Logistics & Distribution</h2>
              <p>
                We offer specific solutions for organizations having diversification of their sales channels across online, reseller and retail sectors, with enhanced service levels and customer satisfaction. Our efficient inventory management solutions focus on reducing on-hand inventory costs while increasing the stock turnover & on demand availability of your products.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Warehouse Management</h3>
              <p>Provides efficient Inventory Management and use of technology such as RFID, to improve warehouse management & reporting spread over various geographies</p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Distribution & Resource Planning</h3>
              <p>Identification of distribution centers and geographic locations, demand estimation & resources planning to optimize your distribution network.</p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Multi-Channel Management</h3>
              <p>Maximizing individual channel revenues across distribution networks, and efficiently addressing channel conflicts to serve online, reseller and retail sectors.</p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Logistics Planning</h3>
              <p>Solutions dealing with transportation, shipping, freight management, warehouse picking, merge in transit & hubbing to achieve cost, volume & efficiency advantage.</p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Order Placement & Fulfillment</h2>
              <p>Our order fulfillment solutions help you avoid excessive inventory holding, poor customer service and defaulting service level agreements while successfully delivering key process requirements:</p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Quotation</h3>
              <p>Contract & detail validation, product configuration & approval, pricing and discount control, freight validation, quote generation.</p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Order Placement</h3>
              <p>Credit verification, Quote validation, contract and PO agreement, product configuration, pricing, payment terms and plan delivery scheduling</p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Order Processing & Fulfillment</h3>
              <p>Dropping to production, picking & goods issue with full traceability and control</p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Billing & Receivables</h3>
              <p>Invoice generation, revenue receivable & management, commission calculation.</p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Procurement & Inventory Management</h2>
              <p>We offer solutions to enhance supply chain reliability & efficiency while reducing costs. Our solutions help effectively manage:</p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Strategic Sourcing Capability</h3>
              <p>Selection of right & cost effective suppliers enabling long-term commitment and competitive advantage.</p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Supplier Relationship Development</h3>
              <p>Enabling product standardization and supplier quality enhancement for sustained performance.</p>

              <h3 className="text-xl font-semibold text-gray-800 mt-6">Standards & Compliance</h3>
              <p>Processes to monitor quality, safety and environmental factors in supplier networks for effective implementation of standards and regulatory compliance.</p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Key Benefits</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Reduced costs across the entire supply chain</li>
                <li>Accelerated time-to-market for new products</li>
                <li>Improved service & delivery capability</li>
                <li>Enhanced flexibility and market responsiveness</li>
                <li>Optimized inventory levels and working capital</li>
                <li>Greater supply chain visibility and transparency</li>
                <li>Improved supplier relationships and performance</li>
                <li>Better risk management and compliance</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default SupplyChainManagementPage;

